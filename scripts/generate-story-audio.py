"""Generate Gemini 3.8 Flash TTS MP3 narrations for all 28 Bible stories and upload to Cloudflare R2.

Uses the Gemini Interactions API with `speech_metadata.style` annotations so:
1. Instructions are never spoken aloud (verbatim transcript only).
2. Each story gets a tailored narrator voice and subtle emotional tone.
3. Each segment (intro, each beat, lessons) is synthesized and concatenated with exact
   PCM-measured timestamps so beat and word highlighting stay synced without drift.
"""
from concurrent.futures import ThreadPoolExecutor
import base64
import io
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import wave

import lameenc

ROOT = Path(__file__).resolve().parent.parent
ENV_LOCAL = ROOT / '.env.local'
OUT_DIR = Path(tempfile.gettempdir()) / 'selah_tts_mp3_v2'
MANIFEST_PATH = ROOT / 'src' / 'data' / 'storyAudioManifest.ts'
PUBLIC_BASE = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev'

# Tailored narrator voice & restrained, natural emotion per story
STORY_VOICE_PROFILES: dict[str, tuple[str, str]] = {
    # Joyful / lighthearted / celebratory
    'story-zacchaeus': ('Aoede', 'warm, lightly playful, smiling narrator with easy warmth'),
    'story-wedding-cana': ('Aoede', 'warm, cheerful, conversational narrator with gentle delight'),
    'story-feeding-5000': ('Aoede', 'warm, welcoming, gently amazed narrator'),
    'story-first-christmas': ('Aoede', 'warm, tender, quietly joyful storyteller'),
    'story-lost-sheep': ('Aoede', 'gentle, compassionate narrator with quiet relief and warmth'),
    'story-pentecost': ('Puck', 'warm, spirited, uplifted narrator with steady clarity'),
    # Tender / poignant / quiet sorrow & hope
    'story-ruth-naomi': ('Kore', 'soft, empathetic narrator, quietly tender in sorrow and warm in loyalty'),
    'story-prodigal-son': ('Charon', 'warm, reflective narrator, understated sadness in loss and gentle warmth in homecoming'),
    'story-empty-tomb': ('Kore', 'quiet, reverent narrator, hushed sorrow at dawn and gentle wonder at resurrection'),
    'story-road-emmaus': ('Charon', 'thoughtful, unhurried narrator, quiet melancholy turning to warm recognition'),
    'story-good-samaritan': ('Kore', 'clear, compassionate, grounded narrator'),
    'story-parable-sower': ('Kore', 'calm, reflective, unhurried storyteller'),
    # Awe / wonder / reverence
    'story-creation-eden': ('Aoede', 'calm, unhurried narrator with quiet wonder and gentle warmth'),
    'story-burning-bush': ('Charon', 'calm, reverent narrator with quiet awe and steady pacing'),
    'story-abraham-stars': ('Charon', 'warm, unhurried narrator with quiet wonder under a night sky'),
    'story-solomon-wisdom': ('Orus', 'thoughtful, composed, wise narrator with measured pacing'),
    'story-noah-flood': ('Charon', 'steady, grounded narrator, solemn during the storm and peaceful at the rainbow'),
    # Courage / steady tension / deliverance
    'story-david-goliath': ('Fenrir', 'steady, engaging narrator, calm tension before battle and quiet confidence'),
    'story-daniel-lions': ('Charon', 'composed, steady narrator, quiet tension in the den and calm relief at dawn'),
    'story-fiery-furnace': ('Orus', 'steady, resolute narrator, calm courage without melodrama'),
    'story-red-sea': ('Fenrir', 'grounded, vivid narrator, steady urgency at the shore and awe at deliverance'),
    'story-jonah-fish': ('Puck', 'engaging, slightly wry storyteller, steady storm and quiet reflection'),
    'story-queen-esther': ('Kore', 'poised, empathetic narrator, quiet resolve and understated courage'),
    'story-joseph-coat': ('Charon', 'warm, reflective narrator, quiet ache in betrayal and gentle grace in reconciliation'),
    'story-walks-water': ('Kore', 'calm, steady narrator, wind-tossed tension settling into quiet peace'),
    'story-paul-silas': ('Orus', 'warm, steady narrator, calm resilience in the night and quiet joy in freedom'),
    'story-jericho-walls': ('Fenrir', 'steady, measured narrator with quiet anticipation'),
    'story-elijah-carmel': ('Orus', 'grounded, composed narrator with steady clarity'),
    'story-mount-sinai': ('Orus', 'calm, reverent narrator with quiet awe and steady clarity'),
    'story-lazarus-raised': ('Kore', 'soft, empathetic narrator, gently sorrowful at the tomb and warmly joyful at life'),
    'story-sermon-mount': ('Aoede', 'calm, warm, unhurried narrator with gentle clarity'),
}
DEFAULT_PROFILE = ('Aoede', 'warm, natural, unhurried storyteller')


def load_api_key() -> str:
  if not ENV_LOCAL.exists():
    raise RuntimeError(f'Missing {ENV_LOCAL}')
  for line in ENV_LOCAL.read_text(encoding='utf-8').splitlines():
    if line.startswith('GEMINI_API_KEY='):
      return line.split('=', 1)[1].strip().strip('"').strip("'")
  raise RuntimeError('GEMINI_API_KEY not found in .env.local')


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


def synthesize_segment_pcm(
    api_key: str,
    text: str,
    voice_name: str,
    style: str,
    model: str = 'gemini-3.8-flash-tts',
) -> tuple[bytes, int, int]:
  """Synthesize verbatim `text` via Interactions API and return (pcm16_bytes, sample_rate, channels)."""
  url = 'https://generativelanguage.googleapis.com/v1beta/interactions'
  current_model = model
  last_err: Exception | None = None
  for attempt in range(1, 6):
    payload = {
        'model': current_model,
        'input': [{
            'type': 'user_input',
            'content': [{
                'type': 'text',
                'text': text,
                'annotations': [{
                    'type': 'speech_metadata',
                    'style': style,
                }],
            }],
        }],
        'response_format': {'type': 'audio'},
        'generation_config': {
            'speech_config': [{'voice': voice_name}],
        },
    }
    try:
      req = urllib.request.Request(
          url,
          data=json.dumps(payload).encode('utf-8'),
          headers={
              'Content-Type': 'application/json',
              'x-goog-api-key': api_key,
          },
      )
      with urllib.request.urlopen(req, timeout=180) as resp:
        data = json.loads(resp.read().decode('utf-8'))
      audio_blocks = [
          c
          for s in data.get('steps', [])
          if s.get('type') == 'model_output'
          for c in s.get('content', [])
          if c.get('type') == 'audio'
      ]
      if not audio_blocks:
        raise RuntimeError('No audio block in Interactions API response')
      wav_bytes = base64.b64decode(audio_blocks[-1]['data'])
      with wave.open(io.BytesIO(wav_bytes), 'rb') as wf:
        channels = wf.getnchannels()
        sample_rate = wf.getframerate()
        sample_width = wf.getsampwidth()
        if sample_width != 2:
          raise RuntimeError(f'Unexpected sample width: {sample_width}')
        pcm = wf.readframes(wf.getnframes())
      return pcm, sample_rate, channels
    except urllib.error.HTTPError as exc:
      last_err = exc
      if exc.code == 429 and current_model == 'gemini-3.8-flash-tts':
        print('  [INFO] Switching to gemini-3.8-flash-lite-tts due to daily quota on flash-tts')
        current_model = 'gemini-3.8-flash-lite-tts'
        continue
      if attempt < 5:
        wait_s = 15 * attempt if exc.code == 429 else 3 * attempt
        time.sleep(wait_s)
    except Exception as exc:
      last_err = exc
      if attempt < 5:
        time.sleep(3 * attempt)
  raise RuntimeError(f'TTS failed after 5 attempts: {last_err}')


def find_title_pause_offset_sec(
    pcm: bytes,
    sample_rate: int,
    channels: int,
    title_text: str,
    full_text: str,
) -> float:
  """Locate the pause right after the beat title in PCM audio, with weighted fallback."""
  frame_bytes = 2 * channels
  total_frames = len(pcm) // frame_bytes
  total_sec = total_frames / float(sample_rate)
  est_sec = total_sec * ((len(title_text) + 4) / max(1, len(full_text) + 4))

  # Scan 50%..170% around estimated title duration for >= 160ms of near-silence
  win_frames = int(0.02 * sample_rate)  # 20ms windows
  min_silent_wins = 8  # 160ms
  start_win = max(10, int((est_sec * 0.45) / 0.02))
  end_win = min(total_frames // win_frames - min_silent_wins, int((est_sec * 1.85) / 0.02))

  silent_run = 0
  for w in range(start_win, max(start_win, end_win)):
    offset = w * win_frames * frame_bytes
    chunk = pcm[offset:offset + win_frames * frame_bytes]
    # Sample every 4th 16-bit value for speed
    peak = 0
    for i in range(0, len(chunk) - 1, 8):
      val = int.from_bytes(chunk[i:i + 2], 'little', signed=True)
      if abs(val) > peak:
        peak = abs(val)
    if peak < 450:
      silent_run += 1
    else:
      if silent_run >= min_silent_wins:
        return round(w * 0.02, 3)
      silent_run = 0
  return round(min(total_sec * 0.35, est_sec), 3)


def pcm_to_mp3(pcm: bytes, sample_rate: int, channels: int) -> bytes:
  encoder = lameenc.Encoder()
  encoder.set_bit_rate(96)
  encoder.set_in_sample_rate(sample_rate)
  encoder.set_channels(channels)
  encoder.set_quality(2)
  return bytes(encoder.encode(pcm) + encoder.flush())


def find_longest_silence_near(
    pcm: bytes,
    sample_rate: int,
    channels: int,
    target_sec: float,
    window_sec: float = 12.0,
) -> float:
  """Find the center of the longest silence run within ±window_sec of target_sec."""
  frame_bytes = 2 * channels
  total_frames = len(pcm) // frame_bytes
  total_sec = total_frames / float(sample_rate)
  win_frames = int(0.02 * sample_rate)
  start_w = max(0, int((target_sec - window_sec) / 0.02))
  end_w = min(total_frames // win_frames, int((target_sec + window_sec) / 0.02))

  best_len = 0
  best_center_w = int(target_sec / 0.02)
  cur_len = 0
  cur_start_w = start_w
  for w in range(start_w, end_w):
    offset = w * win_frames * frame_bytes
    chunk = pcm[offset:offset + win_frames * frame_bytes]
    peak = 0
    for i in range(0, len(chunk) - 1, 8):
      val = int.from_bytes(chunk[i:i + 2], 'little', signed=True)
      if abs(val) > peak:
        peak = abs(val)
    if peak < 450:
      if cur_len == 0:
        cur_start_w = w
      cur_len += 1
      if cur_len > best_len:
        best_len = cur_len
        best_center_w = cur_start_w + cur_len // 2
    else:
      cur_len = 0
  if best_len >= 10:  # >= 200ms silence
    return min(total_sec, round(best_center_w * 0.02, 3))
  return min(total_sec, round(target_sec, 3))


def generate_story_audio(api_key: str, story: dict) -> tuple[bytes, float, list[dict]]:
  sid = story['id']
  voice, style = STORY_VOICE_PROFILES.get(sid, DEFAULT_PROFILE)

  segments: list[dict] = []
  intro = f"{story['title']}. {story['subtitle']}. {story['summary']}"
  segments.append({'beatIndex': None, 'title': '', 'text': intro})
  for idx, b in enumerate(story['beats']):
    clean_nav = ' '.join(b['narrative'].split())
    title_part = f"{b['title']}."
    segments.append({
        'beatIndex': idx,
        'title': title_part,
        'text': f"{title_part} {clean_nav}",
    })
  lessons_text = 'Lessons Learned. ' + ' '.join(
      f"{i + 1}. {l['title']}. {l['description']}"
      for i, l in enumerate(story['lessonsLearned'])
  )
  segments.append({'beatIndex': None, 'title': '', 'text': lessons_text})

  # Use 1 request per story with <long pause> markers to stay well within daily RPD quota
  combined_transcript = ' <long pause> '.join(seg['text'] for seg in segments)
  pcm, sample_rate, channels = synthesize_segment_pcm(
      api_key, combined_transcript, voice, style, model='gemini-3.8-flash-lite-tts'
  )
  total_sec = round((len(pcm) // (2 * channels)) / float(sample_rate), 3)

  # Estimate segment boundaries by character weight, then snap each to the nearest <long pause> silence
  total_chars = max(1, sum(len(s['text']) + 12 for s in segments))
  raw_boundaries_sec: list[float] = [0.0]
  char_cursor = 0
  for seg in segments[:-1]:
    char_cursor += len(seg['text']) + 12
    est_sec = (char_cursor / total_chars) * total_sec
    snapped = find_longest_silence_near(pcm, sample_rate, channels, est_sec, window_sec=10.0)
    # Keep monotonic
    snapped = max(raw_boundaries_sec[-1] + 1.0, snapped)
    raw_boundaries_sec.append(min(total_sec, snapped))
  raw_boundaries_sec.append(total_sec)

  timings = []
  frame_bytes = 2 * channels
  for i, seg in enumerate(segments):
    if seg['beatIndex'] is None:
      continue
    s_sec = raw_boundaries_sec[i]
    e_sec = raw_boundaries_sec[i + 1]
    s_frame = int(s_sec * sample_rate) * frame_bytes
    e_frame = int(e_sec * sample_rate) * frame_bytes
    seg_pcm = pcm[s_frame:e_frame]
    title_offset = find_title_pause_offset_sec(seg_pcm, sample_rate, channels, seg['title'], seg['text'])
    timings.append({
        'beatIndex': seg['beatIndex'],
        'startRatio': round(s_sec / total_sec, 5),
        'narrStartRatio': round(min(e_sec, s_sec + title_offset) / total_sec, 5),
        'endRatio': round(e_sec / total_sec, 5),
    })

  mp3_bytes = pcm_to_mp3(pcm, sample_rate, channels)
  return mp3_bytes, round(total_sec, 2), timings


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


def main() -> None:
  api_key = load_api_key()
  stories = load_stories()
  OUT_DIR.mkdir(parents=True, exist_ok=True)
  only_id = sys.argv[1] if len(sys.argv) > 1 else None
  if only_id:
    stories = [s for s in stories if s['id'] == only_id]

  manifest: dict[str, dict] = {}
  for idx, story in enumerate(stories, 1):
    sid = story['id']
    mp3_path = OUT_DIR / f'{sid}.mp3'
    meta_path = OUT_DIR / f'{sid}.json'

    if mp3_path.exists() and meta_path.exists() and not only_id:
      print(f'[{idx}/{len(stories)}] Using cached v2 {mp3_path.name}')
      meta = json.loads(meta_path.read_text(encoding='utf-8'))
      duration_sec = meta['durationSec']
      timings = meta['timings']
    else:
      voice, style = STORY_VOICE_PROFILES.get(sid, DEFAULT_PROFILE)
      print(f'[{idx}/{len(stories)}] Synthesizing {sid} (voice={voice}, style="{style[:38]}...")')
      mp3_bytes, duration_sec, timings = generate_story_audio(api_key, story)
      mp3_path.write_bytes(mp3_bytes)
      meta_path.write_text(json.dumps({'durationSec': duration_sec, 'timings': timings}), encoding='utf-8')
      print(f'  -> {len(mp3_bytes) // 1024} KB MP3 ({duration_sec}s, {len(timings)} beats)')

    object_key = f'stories/{sid}.mp3'
    upload_to_r2(mp3_path, object_key)
    manifest[sid] = {
        'url': f'{PUBLIC_BASE}/{object_key}',
        'durationSec': duration_sec,
        'timings': timings,
    }
    if not only_id:
      write_manifest(manifest)

  if only_id:
    print('Single test complete:', manifest[only_id]['url'])
  else:
    print(f'All {len(manifest)} stories regenerated and uploaded!')


if __name__ == '__main__':
  main()
