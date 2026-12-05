"""Generate exact per-verse start/end timestamps for KJV R2 MP3s using local faster-whisper ($0).

Usage:
  python -u scripts/align-kjv-verses.py GEN-1,PSA-23,JHN-1
  python -u scripts/align-kjv-verses.py   # processes all 1,189 chapters
"""
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time

from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parent.parent
KJV_DIR = ROOT / 'public' / 'bibles' / 'kjv'
TMP_DIR = Path(tempfile.gettempdir()) / 'selah_kjv_align'
PUBLIC_BASE = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev'


def norm_words(text: str) -> list[str]:
  return re.findall(r"[a-z0-9']+", text.lower())


def r2_exists(url: str) -> bool:
  res = subprocess.run(
      ['curl.exe', '-sIL', '-o', os.devnull, '-w', '%{http_code}', url],
      capture_output=True,
      text=True,
  )
  return res.stdout.strip() == '200'


def align_verses_to_words(
    verses: list[str],
    whisper_words: list[dict],
    audio_duration: float,
) -> list[dict]:
  """Monotonically align KJV verse texts to Whisper word timestamps."""
  n_w = len(whisper_words)
  if n_w == 0 or not verses:
    return []

  v_word_lists = [norm_words(v) for v in verses]
  total_v_words = max(1, sum(len(vw) for vw in v_word_lists))

  # Locate the start of verse 1 (skip spoken "Book chapter N" intro)
  v1_head = v_word_lists[0][:4]
  cursor = 0
  for i in range(min(25, n_w - len(v1_head))):
    window = [whisper_words[i + j]['w'] for j in range(len(v1_head))]
    matches = sum(1 for a, b in zip(v1_head, window) if a == b)
    if matches >= min(3, len(v1_head)):
      cursor = i
      break

  starts: list[float] = []
  cum_v_words = 0
  for idx, vw in enumerate(v_word_lists):
    if idx == 0:
      starts.append(whisper_words[cursor]['s'])
      cum_v_words += len(vw)
      continue

    expected_idx = cursor + int((cum_v_words / total_v_words) * max(1, n_w - cursor))
    expected_idx = max(cursor, min(n_w - 1, expected_idx))
    head = vw[:4]
    best_pos = expected_idx
    best_score = -1

    # Search ±18 words around expected position for the verse opening
    lo = max(cursor + 1, expected_idx - 18)
    hi = min(n_w - len(head), expected_idx + 18)
    for pos in range(lo, hi + 1):
      win = [whisper_words[pos + j]['w'] for j in range(len(head))]
      score = sum(1 for a, b in zip(head, win) if a == b)
      if score > best_score:
        best_score = score
        best_pos = pos
    if best_score < 2:
      best_pos = expected_idx

    starts.append(whisper_words[best_pos]['s'])
    cum_v_words += len(vw)

  timings = []
  for idx in range(len(verses)):
    s = round(starts[idx], 2)
    e = round(starts[idx + 1], 2) if idx + 1 < len(starts) else round(audio_duration, 2)
    if e <= s:
      e = round(s + 0.5, 2)
    timings.append({'v': idx + 1, 's': s, 'e': e})
  return timings


def align_chapter(model: WhisperModel, chapter_id: str) -> None:
  book_id, ch_str = chapter_id.upper().split('-', 1)
  json_key = f'kjv-timings/{chapter_id.lower()}.json'
  if r2_exists(f'{PUBLIC_BASE}/{json_key}'):
    print(f'  [skip] {chapter_id} already in R2')
    return

  book_path = KJV_DIR / f'{book_id}.json'
  if not book_path.exists():
    raise RuntimeError(f'Missing {book_path}')
  book_data = json.loads(book_path.read_text(encoding='utf-8'))
  verses = book_data.get(ch_str)
  if not verses:
    raise RuntimeError(f'Missing verses for {chapter_id}')

  mp3_path = TMP_DIR / f'{chapter_id.lower()}.mp3'
  mp3_url = f'{PUBLIC_BASE}/kjv/{chapter_id.lower()}.mp3'
  res = subprocess.run(['curl.exe', '-sSL', mp3_url, '-o', str(mp3_path)])
  if res.returncode != 0 or not mp3_path.exists() or mp3_path.stat().st_size < 1000:
    raise RuntimeError(f'Failed to download {mp3_url}')

  segments, info = model.transcribe(str(mp3_path), word_timestamps=True, vad_filter=True)
  w_words = []
  for seg in segments:
    for w in (seg.words or []):
      cleaned = norm_words(w.word)
      if cleaned:
        w_words.append({'w': cleaned[0], 's': w.start, 'e': w.end})

  timings = align_verses_to_words(verses, w_words, info.duration)
  out_json = TMP_DIR / f'{chapter_id.lower()}.json'
  out_json.write_text(json.dumps(timings, separators=(',', ':')), encoding='utf-8')

  subprocess.run(
      [
          'npx',
          'wrangler',
          'r2',
          'object',
          'put',
          f'selah-audio/{json_key}',
          '--file',
          str(out_json),
          '--content-type',
          'application/json',
          '--remote',
      ],
      cwd=ROOT,
      shell=(os.name == 'nt'),
      check=True,
      capture_output=True,
  )
  mp3_path.unlink(missing_ok=True)
  out_json.unlink(missing_ok=True)
  print(f'  [ok] {chapter_id}: {len(timings)} verses aligned ({info.duration:.1f}s)')


def main() -> None:
  TMP_DIR.mkdir(parents=True, exist_ok=True)
  if len(sys.argv) > 1:
    chapters = [c.strip().upper() for c in sys.argv[1].split(',') if c.strip()]
  else:
    chapters = []
    for p in sorted(KJV_DIR.glob('*.json')):
      data = json.loads(p.read_text(encoding='utf-8'))
      for ch_num in sorted(data.keys(), key=lambda x: int(x)):
        chapters.append(f'{p.stem}-{ch_num}')

  print(f'Loading faster-whisper tiny.en model for {len(chapters)} chapters...')
  model = WhisperModel('tiny.en', device='cpu', compute_type='int8')
  for ch in chapters:
    t0 = time.time()
    align_chapter(model, ch)
    print(f'    done in {time.time() - t0:.1f}s')


if __name__ == '__main__':
  main()
