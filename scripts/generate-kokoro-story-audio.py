"""Generate free, open-source Kokoro TTS MP3 narrations for stories missing from storyAudioManifest.ts
and upload them to Cloudflare R2.

Because Kokoro runs 100% locally at $0, each segment (intro, beat title, beat narrative, lessons)
is synthesized separately and measured at exact sample boundaries for drift-free beat & word sync.
"""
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
OUT_DIR = Path(tempfile.gettempdir()) / 'selah_kokoro_mp3'
MANIFEST_PATH = ROOT / 'src' / 'data' / 'storyAudioManifest.ts'
PUBLIC_BASE = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev'
SAMPLE_RATE = 24000

KOKORO_VOICE_MAP: dict[str, str] = {
    'story-baptism-temptation': 'am_michael',
    'story-calling-disciples': 'af_heart',
    'story-calms-storm': 'am_michael',
    'story-transfiguration': 'af_bella',
    'story-palm-sunday': 'af_heart',
    'story-last-supper': 'af_bella',
    'story-gethsemane': 'am_michael',
    'story-the-cross': 'af_heart',
    'story-ascension': 'am_michael',
}
DEFAULT_VOICE = 'af_heart'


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


def load_existing_manifest() -> dict[str, dict]:
    text = MANIFEST_PATH.read_text(encoding='utf-8')
    m = re.search(
        r'export const STORY_AUDIO_MANIFEST:\s*Record<string,\s*StoryAudioEntry>\s*=\s*(\{[\s\S]*\});',
        text,
    )
    if not m:
        return {}
    return json.loads(m.group(1))


def write_manifest(entries: dict[str, dict]) -> None:
    content = (
        "export interface StoryAudioTiming {\n"
        "  beatIndex: number;\n"
        "  startRatio: number;\n"
        "  narrStartRatio: number;\n"
        "  endRatio: number;\n"
        "}\n\n"
        "export interface StoryAudioEntry {\n"
        "  url: string;\n"
        "  durationSec: number;\n"
        "  timings: StoryAudioTiming[];\n"
        "}\n\n"
        f"export const STORY_AUDIO_BASE_URL = '{PUBLIC_BASE}';\n\n"
        f"export const STORY_AUDIO_MANIFEST: Record<string, StoryAudioEntry> = {json.dumps(entries, indent=2)};\n"
    )
    MANIFEST_PATH.write_text(content, encoding='utf-8')


def synth_text(pipeline: KPipeline, text: str, voice: str, speed: float = 0.96) -> np.ndarray:
    chunks = []
    for _gs, _ps, audio in pipeline(text, voice=voice, speed=speed):
        if audio is not None and len(audio) > 0:
            chunks.append(np.asarray(audio, dtype=np.float32))
    if not chunks:
        return np.zeros(int(SAMPLE_RATE * 0.25), dtype=np.float32)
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


def generate_story_kokoro(pipeline: KPipeline, story: dict) -> tuple[bytes, float, list[dict]]:
    sid = story['id']
    voice = KOKORO_VOICE_MAP.get(sid, DEFAULT_VOICE)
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
    append_audio(synth_text(pipeline, intro, voice))
    append_audio(pause_long)

    timings: list[dict] = []
    for idx, beat in enumerate(story['beats']):
        beat_start_samp = sample_cursor
        append_audio(synth_text(pipeline, f"{beat['title']}.", voice))
        append_audio(pause_short)
        narr_start_samp = sample_cursor
        clean_nav = ' '.join(beat['narrative'].split())
        append_audio(synth_text(pipeline, clean_nav, voice))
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
    append_audio(synth_text(pipeline, lessons_text, voice))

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
                check=True,
            )
            return
        except Exception as exc:
            last_err = exc
            print(f'  [WARN] R2 upload attempt {attempt}/3 failed for {object_key}: {exc}')
            if attempt < 3:
                time.sleep(3 * attempt)
    raise RuntimeError(f'Failed to upload {object_key} after 3 attempts: {last_err}')


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    stories = load_stories()
    manifest = load_existing_manifest()
    missing = [s for s in stories if s['id'] not in manifest]

    if not missing:
        print('All stories already have audio in storyAudioManifest.ts!')
        return

    print(f'Loading Kokoro pipeline for {len(missing)} missing stories...')
    pipeline = KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M')

    for idx, story in enumerate(missing, 1):
        sid = story['id']
        voice = KOKORO_VOICE_MAP.get(sid, DEFAULT_VOICE)
        print(f'[{idx}/{len(missing)}] Synthesizing {sid} with Kokoro ({voice})...')
        mp3_bytes, duration_sec, timings = generate_story_kokoro(pipeline, story)
        mp3_path = OUT_DIR / f'{sid}.mp3'
        mp3_path.write_bytes(mp3_bytes)
        print(f'  -> {len(mp3_bytes) // 1024} KB MP3 ({duration_sec}s, {len(timings)} beats)')

        object_key = f'stories/{sid}.mp3'
        upload_to_r2(mp3_path, object_key)
        manifest[sid] = {
            'url': f'{PUBLIC_BASE}/{object_key}',
            'durationSec': duration_sec,
            'timings': timings,
        }
        write_manifest(manifest)

    print(f'Done! Added Kokoro audio for {len(missing)} stories ({len(manifest)} total).')


if __name__ == '__main__':
    main()
