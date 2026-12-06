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
    # Jesus's Life batch
    'story-baptism-temptation': 'am_michael',
    'story-calling-disciples': 'af_heart',
    'story-calms-storm': 'am_michael',
    'story-transfiguration': 'af_bella',
    'story-palm-sunday': 'af_heart',
    'story-last-supper': 'af_bella',
    'story-gethsemane': 'am_michael',
    'story-the-cross': 'af_heart',
    'story-ascension': 'am_michael',

    # Deep epic male narrator (am_fenrir)
    'story-temptation-wilderness': 'am_fenrir',
    'story-clears-temple': 'am_fenrir',
    'story-saul-damascus': 'am_fenrir',
    'story-paul-shipwreck': 'am_fenrir',
    'story-gideon-300': 'am_fenrir',
    'story-samson-strength': 'am_fenrir',
    'story-tower-babel': 'am_fenrir',
    'story-jacob-ladder': 'am_fenrir',

    # Warm British narrator (bm_george)
    'story-nicodemus': 'bm_george',
    'story-centurion-faith': 'bm_george',
    'story-doubting-thomas': 'bm_george',
    'story-stephen-faith': 'bm_george',
    'story-nehemiah-walls': 'bm_george',
    'story-king-josiah-scroll': 'bm_george',
    'story-parable-talents': 'bm_george',
    'story-unforgiving-servant': 'bm_george',
    'story-workers-vineyard': 'bm_george',
    'story-rich-man-lazarus': 'bm_george',

    # Warm American male narrator (am_michael)
    'story-paralytic-roof': 'am_michael',
    'story-blind-bartimaeus': 'am_michael',
    'story-peter-restored': 'am_michael',
    'story-peter-cornelius': 'am_michael',
    'story-peter-prison-escape': 'am_michael',
    'story-david-jonathan': 'am_michael',
    'story-shadrach-prayer-hezekiah': 'am_michael',
    'story-wise-foolish-builders': 'am_michael',
    'story-rich-fool': 'am_michael',
    'story-andrew-introducer': 'am_michael',
    'story-matthew-table': 'am_michael',
    'story-barnabas-encourager': 'am_michael',

    # Melodic American female narrator (af_bella)
    'story-woman-well': 'af_bella',
    'story-jairus-daughter': 'af_bella',
    'story-ten-lepers': 'af_bella',
    'story-baby-moses': 'af_bella',
    'story-samuel-voice': 'af_bella',
    'story-mustard-pearl': 'af_bella',
    'story-lost-coin': 'af_bella',
    'story-wheat-weeds': 'af_bella',
    'story-philip-nathanael': 'af_bella',
    'story-hannah-prayer': 'af_bella',

    # Soft British female narrator (bf_emma)
    'story-mary-martha': 'bf_emma',
    'story-naaman-jordan': 'bf_emma',
    'story-elisha-widow-oil': 'bf_emma',
    'story-ten-bridesmaids': 'bf_emma',
    'story-persistent-widow': 'bf_emma',
    'story-great-banquet': 'bf_emma',
    'story-sarah-laughter': 'bf_emma',
    'story-deborah-courage': 'bf_emma',
    'story-abigail-peacemaker': 'bf_emma',
    'story-mary-magdalene': 'bf_emma',
    'story-lydia-priscilla': 'bf_emma',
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
        "  voice?: string;\n"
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
    revoice_mismatched = '--revoice-mapped' in sys.argv
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    stories = load_stories()
    manifest = load_existing_manifest()

    if revoice_mismatched:
        # Synthesize missing stories PLUS any mapped story whose manifest voice != desired voice
        targets = [
            s
            for s in stories
            if (s['id'] not in manifest)
            or (
                s['id'] in KOKORO_VOICE_MAP
                and manifest[s['id']].get('voice', DEFAULT_VOICE) != KOKORO_VOICE_MAP[s['id']]
                and not (
                    # Skip the first 9 jesusLifeStories that already used their mapped voice
                    s['id']
                    in {
                        'story-baptism-temptation',
                        'story-calling-disciples',
                        'story-calms-storm',
                        'story-transfiguration',
                        'story-palm-sunday',
                        'story-last-supper',
                        'story-gethsemane',
                        'story-the-cross',
                        'story-ascension',
                    }
                )
            )
        ]
    else:
        targets = [s for s in stories if s['id'] not in manifest]

    if not targets:
        print('All target stories already match their voices in storyAudioManifest.ts!')
        return

    needed_langs = {'b' if KOKORO_VOICE_MAP.get(s['id'], DEFAULT_VOICE).startswith('b') else 'a' for s in targets}
    print(f'Loading Kokoro pipelines ({", ".join(sorted(needed_langs))}) for {len(targets)} stories...')
    pipelines: dict[str, KPipeline] = {
        lang: KPipeline(lang_code=lang, repo_id='hexgrad/Kokoro-82M')
        for lang in sorted(needed_langs)
    }

    for idx, story in enumerate(targets, 1):
        sid = story['id']
        voice = KOKORO_VOICE_MAP.get(sid, DEFAULT_VOICE)
        lang = 'b' if voice.startswith('b') else 'a'
        print(f'[{idx}/{len(targets)}] Synthesizing {sid} with Kokoro ({voice})...')
        mp3_bytes, duration_sec, timings = generate_story_kokoro(pipelines[lang], story)
        mp3_path = OUT_DIR / f'{sid}.mp3'
        mp3_path.write_bytes(mp3_bytes)
        print(f'  -> {len(mp3_bytes) // 1024} KB MP3 ({duration_sec}s, {len(timings)} beats)')

        object_key = f'stories/{sid}.mp3'
        upload_to_r2(mp3_path, object_key)
        manifest[sid] = {
            'url': f'{PUBLIC_BASE}/{object_key}',
            'durationSec': duration_sec,
            'voice': voice,
            'timings': timings,
        }
        write_manifest(manifest)

    print(f'Done! Updated Kokoro audio for {len(targets)} stories ({len(manifest)} total).')


if __name__ == '__main__':
    main()
