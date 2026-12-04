import base64
import io
import json
import os
import subprocess
import sys
import time
import urllib.request
import wave
from pathlib import Path

import lameenc

ROOT = Path(__file__).resolve().parent.parent
ENV_LOCAL = ROOT / '.env.local'
OUT_DIR = Path(os.environ.get('TEMP', '/tmp')) / 'selah_tts_mp3'
OUT_DIR.mkdir(parents=True, exist_ok=True)
MANIFEST_PATH = ROOT / 'src' / 'data' / 'storyAudioManifest.ts'


def load_api_key() -> str:
  if os.environ.get('GEMINI_API_KEY'):
    return os.environ['GEMINI_API_KEY'].strip()
  if ENV_LOCAL.exists():
    for line in ENV_LOCAL.read_text(encoding='utf-8').splitlines():
      if line.startswith('GEMINI_API_KEY='):
        return line.split('=', 1)[1].strip()
  raise RuntimeError('GEMINI_API_KEY not found in env or .env.local')


def load_stories() -> list[dict]:
  # Use jiti (already in node_modules) to import TS with extensionless imports cleanly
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


def build_story_script(story: dict) -> tuple[str, list[dict]]:
  segments = []
  intro = f"{story['title']}. {story['subtitle']}. {story['summary']}"
  segments.append({'beatIndex': None, 'text': intro})
  for idx, b in enumerate(story['beats']):
    clean_nav = ' '.join(b['narrative'].split())
    segments.append({'beatIndex': idx, 'text': f"{b['title']}. {clean_nav}"})
  lessons_text = 'Lessons Learned. ' + ' '.join(
      f"{i + 1}. {l['title']}. {l['description']}"
      for i, l in enumerate(story['lessonsLearned'])
  )
  segments.append({'beatIndex': None, 'text': lessons_text})

  full_text = ' '.join(s['text'] for s in segments)
  total_chars = max(1, len(full_text))
  cursor = 0
  timings = []
  for seg in segments:
    start_ratio = cursor / total_chars
    cursor += len(seg['text']) + 1
    end_ratio = min(1.0, cursor / total_chars)
    if seg['beatIndex'] is not None:
      timings.append({
          'beatIndex': seg['beatIndex'],
          'startRatio': round(start_ratio, 4),
          'endRatio': round(end_ratio, 4),
      })
  return full_text, timings


def synthesize_wav(api_key: str, text: str, voice_name: str = 'Aoede') -> bytes:
  url = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent?key={api_key}'
  prompt = (
      'Read this Bible story aloud with a warm, gentle, natural storyteller cadence, '
      'clear pacing, and unhurried pauses between scenes:\n\n' + text
  )
  payload = {
      'contents': [{'role': 'user', 'parts': [{'text': prompt}]}],
      'generationConfig': {
          'responseModalities': ['AUDIO'],
          'speechConfig': {
              'voiceConfig': {
                  'prebuiltVoiceConfig': {'voiceName': voice_name},
              }
          },
      },
  }
  req = urllib.request.Request(
      url,
      data=json.dumps(payload).encode('utf-8'),
      headers={'Content-Type': 'application/json'},
  )
  with urllib.request.urlopen(req, timeout=180) as resp:
    data = json.loads(resp.read().decode('utf-8'))
  inline = data['candidates'][0]['content']['parts'][0]['inlineData']
  return base64.b64decode(inline['data'])


def wav_to_mp3(wav_bytes: bytes) -> tuple[bytes, float]:
  with wave.open(io.BytesIO(wav_bytes), 'rb') as wf:
    channels = wf.getnchannels()
    sample_rate = wf.getframerate()
    sample_width = wf.getsampwidth()
    n_frames = wf.getnframes()
    pcm = wf.readframes(n_frames)
  if sample_width != 2:
    raise RuntimeError(f'Unexpected sample width: {sample_width}')
  duration_sec = round(n_frames / float(sample_rate), 2)

  encoder = lameenc.Encoder()
  encoder.set_bit_rate(96)
  encoder.set_in_sample_rate(sample_rate)
  encoder.set_channels(channels)
  encoder.set_quality(2)
  mp3_data = encoder.encode(pcm) + encoder.flush()
  return bytes(mp3_data), duration_sec


def r2_object_exists(url: str) -> bool:
  req = urllib.request.Request(url, method='HEAD')
  try:
    with urllib.request.urlopen(req, timeout=10) as resp:
      return resp.status == 200
  except Exception:
    return False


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


def write_manifest(entries: dict[str, dict]) -> None:
  content = (
      "export interface StoryAudioTiming {\n"
      "  beatIndex: number;\n"
      "  startRatio: number;\n"
      "  endRatio: number;\n"
      "}\n\n"
      "export interface StoryAudioEntry {\n"
      "  url: string;\n"
      "  durationSec: number;\n"
      "  timings: StoryAudioTiming[];\n"
      "}\n\n"
      "export const STORY_AUDIO_BASE_URL = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev';\n\n"
      f"export const STORY_AUDIO_MANIFEST: Record<string, StoryAudioEntry> = {json.dumps(entries, indent=2)};\n"
  )
  MANIFEST_PATH.write_text(content, encoding='utf-8')


def main() -> None:
  api_key = load_api_key()
  stories = load_stories()
  only_id = sys.argv[1] if len(sys.argv) > 1 else None
  if only_id:
    stories = [s for s in stories if s['id'] == only_id]

  manifest: dict[str, dict] = {}
  for idx, story in enumerate(stories, 1):
    sid = story['id']
    mp3_path = OUT_DIR / f'{sid}.mp3'
    full_text, timings = build_story_script(story)

    if mp3_path.exists() and not only_id:
      print(f'[{idx}/{len(stories)}] Using cached {mp3_path.name}')
      mp3_bytes = mp3_path.read_bytes()
      duration_sec = round((len(mp3_bytes) * 8) / 96000.0, 2)
    else:
      print(f'[{idx}/{len(stories)}] Generating Gemini TTS for {sid} ({len(full_text)} chars)...')
      wav_bytes = synthesize_wav(api_key, full_text)
      mp3_bytes, duration_sec = wav_to_mp3(wav_bytes)
      mp3_path.write_bytes(mp3_bytes)
      print(f'  -> {len(mp3_bytes) // 1024} KB MP3 ({duration_sec}s)')
      time.sleep(0.5)

    object_key = f'stories/{sid}.mp3'
    public_url = f'https://pub-b521244d963e491aa70558f42bce419f.r2.dev/{object_key}'
    if only_id or not r2_object_exists(public_url):
      upload_to_r2(mp3_path, object_key)
    else:
      print(f'  -> Already in R2: {public_url}')
    manifest[sid] = {
        'url': public_url,
        'durationSec': duration_sec,
        'timings': timings,
    }
    if not only_id:
      write_manifest(manifest)

  if only_id:
    print('Single test complete:', manifest[only_id]['url'])
  else:
    print(f'All {len(manifest)} stories generated and uploaded!')


if __name__ == '__main__':
  main()
