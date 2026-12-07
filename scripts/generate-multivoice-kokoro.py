"""Generate 3 curated Kokoro narrator voices (clara, michael, george) for Selah stories & lessons
and upload MP3s concurrently to Cloudflare R2 (`selah-audio`).

Usage:
  python scripts/generate-multivoice-kokoro.py --lessons
  python scripts/generate-multivoice-kokoro.py --stories
  python scripts/generate-multivoice-kokoro.py --all
"""
from concurrent.futures import Future, ThreadPoolExecutor
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time

import lameenc
import numpy as np
from kokoro import KPipeline

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = Path(tempfile.gettempdir()) / 'selah_kokoro_multivoice'
STORY_MANIFEST_PATH = ROOT / 'src' / 'data' / 'storyAudioManifest.ts'
LESSON_MANIFEST_PATH = ROOT / 'src' / 'data' / 'lessonAudioManifest.ts'
PUBLIC_BASE = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev'
SAMPLE_RATE = 24000

VOICES: list[tuple[str, str, str]] = [
    ('clara', 'af_heart', 'a'),
    ('michael', 'am_michael', 'a'),
    ('george', 'bm_george', 'b'),
]


def load_stories() -> list[dict]:
    js = """
import { createJiti } from 'jiti';
const jiti = createJiti(import.meta.url);
const { SEED_BIBLE_STORIES } = await jiti.import('./src/data/seedBibleStories.ts');
const out = SEED_BIBLE_STORIES.map(s => ({
  id: s.id,
  title: s.title,
  subtitle: s.subtitle,
  summary: s.summary,
  beats: s.beats.map(b => ({ title: b.title, narrative: b.narrative })),
  lessonsLearned: s.lessonsLearned.map(l => ({ title: l.title, description: l.description })),
}));
console.log(JSON.stringify(out));
"""
    res = subprocess.run(
        ['node', '--input-type=module', '-e', js],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding='utf-8',
        check=True,
    )
    return json.loads(res.stdout)


def load_lessons() -> list[dict]:
    js = """
import { createJiti } from 'jiti';
const jiti = createJiti(import.meta.url);
const { SEED_LIFE_LESSONS } = await jiti.import('./src/data/seedLifeLessons.ts');
const out = SEED_LIFE_LESSONS.map(l => ({
  id: l.id,
  title: l.title,
  subtitle: l.subtitle,
  summary: l.summary,
  principles: l.principles.map(p => ({ title: p.title, body: p.body })),
  reflectionPrompt: l.reflectionPrompt,
}));
console.log(JSON.stringify(out));
"""
    res = subprocess.run(
        ['node', '--input-type=module', '-e', js],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding='utf-8',
        check=True,
    )
    return json.loads(res.stdout)


def load_story_manifest() -> dict[str, dict]:
    if not STORY_MANIFEST_PATH.exists():
        return {}
    text = STORY_MANIFEST_PATH.read_text(encoding='utf-8')
    m = re.search(
        r'export const STORY_AUDIO_MANIFEST:\s*Record<string,\s*StoryAudioEntry>\s*=\s*(\{[\s\S]*\});',
        text,
    )
    return json.loads(m.group(1)) if m else {}


def write_story_manifest(entries: dict[str, dict]) -> None:
    content = (
        "export type NarratorVoiceId = 'clara' | 'michael' | 'george';\n\n"
        "export interface StoryAudioTiming {\n"
        "  beatIndex: number;\n"
        "  startRatio: number;\n"
        "  narrStartRatio: number;\n"
        "  endRatio: number;\n"
        "}\n\n"
        "export interface StoryAudioVariant {\n"
        "  url: string;\n"
        "  durationSec: number;\n"
        "  timings: StoryAudioTiming[];\n"
        "}\n\n"
        "export interface StoryAudioEntry {\n"
        "  url: string;\n"
        "  durationSec: number;\n"
        "  voice?: string;\n"
        "  timings: StoryAudioTiming[];\n"
        "  variants?: Partial<Record<NarratorVoiceId, StoryAudioVariant>>;\n"
        "}\n\n"
        f"export const STORY_AUDIO_BASE_URL = '{PUBLIC_BASE}';\n\n"
        f"export const STORY_AUDIO_MANIFEST: Record<string, StoryAudioEntry> = {json.dumps(entries, indent=2)};\n"
    )
    STORY_MANIFEST_PATH.write_text(content, encoding='utf-8')


def load_lesson_manifest() -> dict[str, dict]:
    if not LESSON_MANIFEST_PATH.exists():
        return {}
    text = LESSON_MANIFEST_PATH.read_text(encoding='utf-8')
    m = re.search(
        r'export const LESSON_AUDIO_MANIFEST:\s*Record<string,\s*LessonAudioEntry>\s*=\s*(\{[\s\S]*\});',
        text,
    )
    return json.loads(m.group(1)) if m else {}


def write_lesson_manifest(entries: dict[str, dict]) -> None:
    content = (
        "import type { NarratorVoiceId } from './storyAudioManifest';\n\n"
        "export interface LessonAudioVariant {\n"
        "  url: string;\n"
        "  durationSec: number;\n"
        "}\n\n"
        "export type LessonAudioEntry = Partial<Record<NarratorVoiceId, LessonAudioVariant>>;\n\n"
        f"export const LESSON_AUDIO_MANIFEST: Record<string, LessonAudioEntry> = {json.dumps(entries, indent=2)};\n"
    )
    LESSON_MANIFEST_PATH.write_text(content, encoding='utf-8')


def synth_text(pipeline: KPipeline, text: str, kokoro_voice: str, speed: float = 0.96) -> np.ndarray:
    chunks = []
    for _gs, _ps, audio in pipeline(text, voice=kokoro_voice, speed=speed):
        if audio is not None and len(audio) > 0:
            chunks.append(np.asarray(audio, dtype=np.float32))
    if not chunks:
        return np.zeros(int(SAMPLE_RATE * 0.2), dtype=np.float32)
    return np.concatenate(chunks)


def pcm_to_mp3(pcm_float: np.ndarray) -> bytes:
    clipped = np.clip(pcm_float, -1.0, 1.0)
    int16 = (clipped * 32767.0).astype(np.int16)
    enc = lameenc.Encoder()
    enc.set_bit_rate(96)
    enc.set_in_sample_rate(SAMPLE_RATE)
    enc.set_channels(1)
    enc.set_quality(2)
    return enc.encode(int16.tobytes()) + enc.flush()


def upload_to_r2(local_mp3: Path, object_key: str) -> None:
    last_err: Exception | None = None
    for attempt in range(1, 4):
        try:
            subprocess.run(
                [
                    'npx',
                    'wrangler',
                    'r2',
                    'object',
                    'put',
                    f'selah-audio/{object_key}',
                    '--file',
                    str(local_mp3),
                    '--content-type',
                    'audio/mpeg',
                    '--remote',
                ],
                cwd=ROOT,
                shell=(os.name == 'nt'),
                capture_output=True,
                text=True,
                check=True,
            )
            return
        except Exception as exc:
            last_err = exc
            if attempt < 3:
                time.sleep(2 * attempt)
    raise RuntimeError(f'Failed to upload {object_key}: {last_err}')


def synth_story(pipeline: KPipeline, story: dict, kokoro_voice: str) -> tuple[bytes, float, list[dict]]:
    pause_short = np.zeros(int(SAMPLE_RATE * 0.35), dtype=np.float32)
    pause_long = np.zeros(int(SAMPLE_RATE * 0.55), dtype=np.float32)

    parts: list[np.ndarray] = []
    sample_cursor = 0

    def append_audio(arr: np.ndarray) -> int:
        nonlocal sample_cursor
        parts.append(arr)
        sample_cursor += len(arr)
        return sample_cursor

    intro = f"{story['title']}. {story['subtitle']}. {story['summary']}"
    append_audio(synth_text(pipeline, intro, kokoro_voice))
    append_audio(pause_long)

    timings: list[dict] = []
    for idx, beat in enumerate(story['beats']):
        beat_start_samp = sample_cursor
        append_audio(synth_text(pipeline, f"{beat['title']}.", kokoro_voice))
        append_audio(pause_short)
        narr_start_samp = sample_cursor
        clean_nav = ' '.join(beat['narrative'].split())
        append_audio(synth_text(pipeline, clean_nav, kokoro_voice))
        beat_end_samp = sample_cursor
        append_audio(pause_long)
        timings.append({
            'beatIndex': idx,
            'start_samp': beat_start_samp,
            'narr_samp': narr_start_samp,
            'end_samp': beat_end_samp,
        })

    lessons_text = 'Lessons Learned. ' + ' '.join(
        f"{i + 1}. {l['title']}. {l['description']}"
        for i, l in enumerate(story['lessonsLearned'])
    )
    append_audio(synth_text(pipeline, lessons_text, kokoro_voice))

    full_audio = np.concatenate(parts)
    total_samples = max(1, len(full_audio))
    total_sec = round(total_samples / float(SAMPLE_RATE), 2)

    normalized_timings = [
        {
            'beatIndex': t['beatIndex'],
            'startRatio': round(t['start_samp'] / total_samples, 5),
            'narrStartRatio': round(t['narr_samp'] / total_samples, 5),
            'endRatio': round(t['end_samp'] / total_samples, 5),
        }
        for t in timings
    ]
    return pcm_to_mp3(full_audio), total_sec, normalized_timings


def synth_lesson(pipeline: KPipeline, lesson: dict, kokoro_voice: str) -> tuple[bytes, float]:
    pause_short = np.zeros(int(SAMPLE_RATE * 0.35), dtype=np.float32)
    pause_long = np.zeros(int(SAMPLE_RATE * 0.55), dtype=np.float32)
    parts: list[np.ndarray] = []

    parts.append(synth_text(pipeline, f"{lesson['title']}. {lesson['subtitle']}. {lesson['summary']}", kokoro_voice))
    parts.append(pause_long)
    for i, p in enumerate(lesson['principles']):
        parts.append(synth_text(pipeline, f"Principle {i + 1}. {p['title']}. {p['body']}", kokoro_voice))
        parts.append(pause_short)
    parts.append(pause_short)
    parts.append(synth_text(pipeline, f"Reflection. {lesson['reflectionPrompt']}", kokoro_voice))

    full_audio = np.concatenate(parts)
    total_sec = round(max(1, len(full_audio)) / float(SAMPLE_RATE), 2)
    return pcm_to_mp3(full_audio), total_sec


def run_lessons(pipelines: dict[str, KPipeline]) -> None:
    lessons = load_lessons()
    manifest = load_lesson_manifest()
    (OUT_DIR / 'lessons').mkdir(parents=True, exist_ok=True)
    total_jobs = len(lessons) * len(VOICES)
    done = 0

    with ThreadPoolExecutor(max_workers=6) as pool:
        pending_uploads: list[tuple[Future, str, str, dict]] = []

        def flush_finished(wait_all: bool = False) -> None:
            remaining = []
            for fut, lid, vid, meta in pending_uploads:
                if wait_all or fut.done():
                    fut.result()
                    manifest.setdefault(lid, {})[vid] = meta
                else:
                    remaining.append((fut, lid, vid, meta))
            pending_uploads[:] = remaining
            write_lesson_manifest(manifest)

        for idx, lesson in enumerate(lessons, 1):
            lid = lesson['id']
            entry = manifest.setdefault(lid, {})
            for vid, kv, lang in VOICES:
                done += 1
                if vid in entry and entry[vid].get('url'):
                    continue
                mp3_bytes, dur = synth_lesson(pipelines[lang], lesson, kv)
                mp3_path = OUT_DIR / 'lessons' / f'{lid}-{vid}.mp3'
                mp3_path.write_bytes(mp3_bytes)
                obj_key = f'lessons/{lid}/{vid}.mp3'
                meta = {'url': f'{PUBLIC_BASE}/{obj_key}', 'durationSec': dur}
                fut = pool.submit(upload_to_r2, mp3_path, obj_key)
                pending_uploads.append((fut, lid, vid, meta))
                if len(pending_uploads) >= 12:
                    flush_finished(wait_all=False)
            if idx % 10 == 0 or idx == len(lessons):
                flush_finished(wait_all=False)
                print(f'[lessons] {idx}/{len(lessons)} queued ({done}/{total_jobs})')

        flush_finished(wait_all=True)
    print(f'[lessons] Complete! {len(manifest)} lessons updated.')


def run_stories(pipelines: dict[str, KPipeline]) -> None:
    stories = load_stories()
    manifest = load_story_manifest()
    (OUT_DIR / 'stories').mkdir(parents=True, exist_ok=True)

    with ThreadPoolExecutor(max_workers=6) as pool:
        pending_uploads: list[tuple[Future, str, str, dict]] = []

        def apply_variant(sid: str, vid: str, variant: dict) -> None:
            entry = manifest.setdefault(sid, {'url': variant['url'], 'durationSec': variant['durationSec'], 'voice': 'af_heart', 'timings': variant['timings']})
            variants = entry.setdefault('variants', {})
            variants[vid] = variant
            if vid == 'clara':
                entry['url'] = variant['url']
                entry['durationSec'] = variant['durationSec']
                entry['voice'] = 'af_heart'
                entry['timings'] = variant['timings']

        def flush_finished(wait_all: bool = False) -> None:
            remaining = []
            for fut, sid, vid, variant in pending_uploads:
                if wait_all or fut.done():
                    fut.result()
                    apply_variant(sid, vid, variant)
                else:
                    remaining.append((fut, sid, vid, variant))
            pending_uploads[:] = remaining
            write_story_manifest(manifest)

        for idx, story in enumerate(stories, 1):
            sid = story['id']
            entry = manifest.get(sid, {})
            variants = entry.get('variants', {})
            changed = False

            for vid, kv, lang in VOICES:
                if vid in variants and variants[vid].get('url'):
                    continue
                # Reuse exact matching Kokoro tracks already on R2
                if entry.get('voice') == kv and entry.get('url') and entry.get('timings'):
                    apply_variant(sid, vid, {
                        'url': entry['url'],
                        'durationSec': entry['durationSec'],
                        'timings': entry['timings'],
                    })
                    changed = True
                    continue

                t0 = time.time()
                mp3_bytes, dur, timings = synth_story(pipelines[lang], story, kv)
                mp3_path = OUT_DIR / 'stories' / f'{sid}-{vid}.mp3'
                mp3_path.write_bytes(mp3_bytes)
                obj_key = f'stories/{sid}/{vid}.mp3'
                variant = {'url': f'{PUBLIC_BASE}/{obj_key}', 'durationSec': dur, 'timings': timings}
                fut = pool.submit(upload_to_r2, mp3_path, obj_key)
                pending_uploads.append((fut, sid, vid, variant))
                print(f'  [{idx}/{len(stories)}] {sid} ({vid}) {dur}s in {time.time() - t0:.1f}s ({len(mp3_bytes)//1024} KB)')
                if len(pending_uploads) >= 8:
                    flush_finished(wait_all=False)

            if changed:
                write_story_manifest(manifest)

        flush_finished(wait_all=True)
    print(f'[stories] Complete! All {len(stories)} stories have 3 Kokoro voices.')


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    do_lessons = '--lessons' in sys.argv or '--all' in sys.argv
    do_stories = '--stories' in sys.argv or '--all' in sys.argv
    if not do_lessons and not do_stories:
        print('Specify --lessons, --stories, or --all')
        sys.exit(1)

    print('Loading Kokoro pipelines (a, b)...')
    pipelines = {
        'a': KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M'),
        'b': KPipeline(lang_code='b', repo_id='hexgrad/Kokoro-82M'),
    }
    if do_lessons:
        run_lessons(pipelines)
    if do_stories:
        run_stories(pipelines)


if __name__ == '__main__':
    main()
