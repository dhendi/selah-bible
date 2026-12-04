"""Mirror CC0 Public Domain human-narrated KJV Bible MP3s from Internet Archive to Cloudflare R2.

Source: https://archive.org/details/kingjamesbiblemp3 (Public Domain CC0, 1,189 chapters, 64 kbps MP3)
Target: Cloudflare R2 bucket `selah-audio` under `kjv/{bookId.lower()}-{chapter}.mp3`
"""
from concurrent.futures import ThreadPoolExecutor, as_completed
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parent.parent
TMP_DIR = Path(tempfile.gettempdir()) / 'selah_kjv_mp3'
PUBLIC_BASE = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev'
ARCHIVE_ID = 'kingjamesbiblemp3'


def load_books() -> list[dict]:
  js = """
import { createJiti } from 'jiti';
const jiti = createJiti(import.meta.url);
const { SEED_BOOKS } = await jiti.import('./src/data/seedBooks.ts');
console.log(JSON.stringify(SEED_BOOKS.map(b => ({ id: b.id, chapterCount: b.chapterCount }))));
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


def fetch_archive_map() -> dict[tuple[str, int], str]:
  res = subprocess.run(
      ['curl.exe', '-sSL', f'https://archive.org/metadata/{ARCHIVE_ID}/files'],
      capture_output=True,
      text=True,
      encoding='utf-8',
      check=True,
  )
  files = json.loads(res.stdout).get('result', [])
  mapping: dict[tuple[str, int], str] = {}
  for f in files:
    name = f.get('name', '')
    if not name.endswith('.mp3') or name.endswith('_64kb.mp3') or name.endswith('_128kb.mp3'):
      continue
    m = re.match(r'^([AB]\d{2})_+(\d+)_', name)
    if m:
      mapping[(m.group(1), int(m.group(2)))] = name
  return mapping


def r2_exists(url: str) -> bool:
  res = subprocess.run(
      ['curl.exe', '-sIL', '-o', os.devnull, '-w', '%{http_code}', url],
      capture_output=True,
      text=True,
  )
  return res.stdout.strip() == '200'


def sync_chapter(task: tuple[str, str]) -> str:
  chapter_id, archive_filename = task
  object_key = f'kjv/{chapter_id}.mp3'
  public_url = f'{PUBLIC_BASE}/{object_key}'
  if r2_exists(public_url):
    return f'skip:{chapter_id}'

  local_mp3 = TMP_DIR / f'{chapter_id}.mp3'
  if not local_mp3.exists() or local_mp3.stat().st_size < 1000:
    src_url = f'https://archive.org/download/{ARCHIVE_ID}/{archive_filename}'
    for attempt in range(1, 4):
      res = subprocess.run(
          ['curl.exe', '-sSL', src_url, '-o', str(local_mp3)],
          capture_output=True,
          text=True,
      )
      if res.returncode == 0 and local_mp3.exists() and local_mp3.stat().st_size > 1000:
        break
      if attempt < 3:
        time.sleep(2 * attempt)
    else:
      raise RuntimeError(f'Failed to download {src_url}')

  for attempt in range(1, 4):
    res = subprocess.run(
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
    )
    if res.returncode == 0:
      local_mp3.unlink(missing_ok=True)
      return f'ok:{chapter_id}'
    if attempt < 3:
      time.sleep(2 * attempt)
  raise RuntimeError(f'Failed to upload {object_key}: {res.stderr}')


def main() -> None:
  TMP_DIR.mkdir(parents=True, exist_ok=True)
  books = load_books()
  archive_map = fetch_archive_map()

  filter_books = None
  if len(sys.argv) > 1:
    filter_books = {b.strip().upper() for b in sys.argv[1].split(',') if b.strip()}

  tasks: list[tuple[str, str]] = []
  for idx, book in enumerate(books, 1):
    prefix = f'A{idx:02d}' if idx <= 39 else f'B{idx - 39:02d}'
    bid = book['id']
    if filter_books and bid not in filter_books:
      continue
    for ch in range(1, book['chapterCount'] + 1):
      fname = archive_map.get((prefix, ch))
      if not fname:
        raise RuntimeError(f'Missing archive file for {bid} ({prefix}) ch {ch}')
      tasks.append((f'{bid.lower()}-{ch}', fname))

  print(f'Syncing {len(tasks)} KJV chapters to Cloudflare R2...')
  done = 0
  uploaded = 0
  skipped = 0
  with ThreadPoolExecutor(max_workers=8) as pool:
    futures = [pool.submit(sync_chapter, t) for t in tasks]
    for fut in as_completed(futures):
      res = fut.result()
      done += 1
      if res.startswith('ok:'):
        uploaded += 1
      else:
        skipped += 1
      if done % 50 == 0 or done == len(tasks):
        print(f'Progress: {done}/{len(tasks)} (uploaded={uploaded}, skipped={skipped})')


if __name__ == '__main__':
  main()
