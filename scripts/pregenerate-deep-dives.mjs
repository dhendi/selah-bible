import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const API_URL =
  process.env.SELAH_DEEP_DIVE_API ||
  'https://selah-sponsorship.dhendpanda.workers.dev/api/v1/ai/deep-dive';

const args = process.argv.slice(2);
function getArg(flag, fallback) {
  const idx = args.indexOf(flag);
  if (idx >= 0 && idx + 1 < args.length) return args[idx + 1];
  return fallback;
}

const TARGET = getArg('--target', 'stories'); // stories | chapters | verses | all
const CONCURRENCY = Math.max(1, Math.min(10, Number(getArg('--concurrency', '5')) || 5));
const OUT_DIR = path.join(process.cwd(), 'public', 'deep-dives');
fs.mkdirSync(OUT_DIR, { recursive: true });

function readJson(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch {
    // ignore corrupt cache
  }
  return {};
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data), 'utf8');
}

async function generateItem(item, attempt = 1) {
  const headers = { 'Content-Type': 'application/json' };
  if (process.env.SELAH_ADMIN_TOKEN) {
    headers.Authorization = `Bearer ${process.env.SELAH_ADMIN_TOKEN}`;
  }
  const res = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify(item),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.markdown) {
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, 1200 * attempt));
      return generateItem(item, attempt + 1);
    }
    throw new Error(`Failed ${item.cacheKey}: HTTP ${res.status} ${data.error || ''}`);
  }
  return {
    title: item.title,
    createdAt: data.createdAt || new Date().toISOString(),
    markdown: data.markdown,
  };
}

async function runPool(items, outFile, concurrency) {
  const existing = readJson(outFile);
  const pending = items.filter((item) => !existing[item.cacheKey]?.markdown);
  console.log(
    `[${path.basename(outFile)}] Total=${items.length}, Already present=${items.length - pending.length}, To generate=${pending.length}`,
  );
  if (pending.length === 0) return;

  let cursor = 0;
  let completed = 0;
  let failed = 0;

  async function worker() {
    while (cursor < pending.length) {
      const idx = cursor++;
      const item = pending[idx];
      try {
        const res = await generateItem(item);
        existing[item.cacheKey] = res;
        completed++;
        if (completed % 5 === 0 || completed === pending.length) {
          writeJson(outFile, existing);
        }
        if (completed % 10 === 0 || completed === pending.length) {
          console.log(
            `  [${path.basename(outFile)}] Progress ${completed + failed}/${pending.length} (ok=${completed}, fail=${failed})`,
          );
        }
      } catch (err) {
        failed++;
        console.error(`  [ERROR] ${item.cacheKey}:`, err instanceof Error ? err.message : err);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  writeJson(outFile, existing);
  const sizeKb = Math.round(fs.statSync(outFile).size / 1024);
  console.log(
    `[${path.basename(outFile)}] Done! Entries=${Object.keys(existing).length}, Size=${sizeKb} KB`,
  );
}

async function main() {
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const [{ SEED_BIBLE_STORIES }, { SEED_BOOKS }, { loadBookChapters }, { SEED_VERSE_EXPLANATIONS }] =
      await Promise.all([
        vite.ssrLoadModule('/src/data/seedBibleStories.ts'),
        vite.ssrLoadModule('/src/data/seedBooks.ts'),
        vite.ssrLoadModule('/src/data/bookLoader.ts'),
        vite.ssrLoadModule('/src/data/seedVerseExplanations.ts'),
      ]);

    const doStories = TARGET === 'stories' || TARGET === 'all';
    const doChapters = TARGET === 'chapters' || TARGET === 'all';
    const doVerses = TARGET === 'verses' || TARGET === 'all';

    if (doStories) {
      const storyItems = SEED_BIBLE_STORIES.map((s) => ({
        cacheKey: `story:${s.id}`,
        kind: 'story',
        title: s.title,
        scriptureRange: s.scriptureRange,
        summary: s.summary,
        passageText: [
          `Story Summary: ${s.summary}`,
          ...s.beats.map((b) => `Scene ${b.beatNumber} (${b.title}): ${b.narrative}`),
          ...s.lessonsLearned.map((l) => `Lesson - ${l.title}: ${l.description}`),
        ]
          .join('\n\n')
          .slice(0, 4500),
      }));
      await runPool(storyItems, path.join(OUT_DIR, 'stories.json'), CONCURRENCY);
    }

    if (doChapters) {
      const deepDiveSrc = fs.readFileSync(
        path.join(process.cwd(), 'src/data/chapterDeepDives.ts'),
        'utf8',
      );
      const curatedIds = [...deepDiveSrc.matchAll(/^\s*'([A-Z0-9]+-\d+)':\s*\{/gm)].map(
        (m) => m[1],
      );
      const chapterIdSet = new Set([
        ...curatedIds,
        ...SEED_BOOKS.map((b) => `${b.id}-1`),
        ...SEED_BIBLE_STORIES.map((s) => s.primaryChapterId),
        'PSA-23',
        'PSA-91',
        'PSA-119',
        'PSA-139',
        'ISA-53',
        'JHN-3',
        'ROM-8',
        '1CO-13',
        'HEB-11',
        'MAT-5',
        'MAT-6',
        'LUK-15',
        'ACT-2',
        'REV-21',
        'REV-22',
      ]);

      const neededBookIds = [...new Set([...chapterIdSet].map((id) => id.split('-')[0]))];
      const bookMaps = {};
      for (const bId of neededBookIds) {
        bookMaps[bId] = await loadBookChapters(bId);
      }

      const chapterItems = [...chapterIdSet]
        .map((cid) => {
          const bId = cid.split('-')[0];
          const ch = bookMaps[bId]?.[cid];
          if (!ch) return null;
          return {
            cacheKey: `chapter:${ch.bookId}-${ch.chapterNumber}`,
            kind: 'chapter',
            title: `${ch.bookName} ${ch.chapterNumber}`,
            scriptureRange: `${ch.bookName} ${ch.chapterNumber}`,
            summary: ch.bigPictureText || ch.summaryHook || ch.subtitle,
            passageText: ch.verses
              .slice(0, 28)
              .map((v) => `${v.verseNumber}. ${v.text}`)
              .join('\n')
              .slice(0, 4500),
          };
        })
        .filter(Boolean);

      await runPool(chapterItems, path.join(OUT_DIR, 'chapters.json'), CONCURRENCY);
    }

    if (doVerses) {
      const verseEntries = Object.values(SEED_VERSE_EXPLANATIONS);
      const neededBookIds = [
        ...new Set(verseEntries.map((v) => v.verseId.split(':')[0].split('-')[0])),
      ];
      const bookMaps = {};
      for (const bId of neededBookIds) {
        bookMaps[bId] = await loadBookChapters(bId);
      }

      const verseItems = verseEntries.map((exp) => {
        const [chapId, verseNumStr] = exp.verseId.split(':');
        const bId = chapId.split('-')[0];
        const ch = bookMaps[bId]?.[chapId];
        const vNum = Number(verseNumStr || '1');
        const found = ch?.verses?.find((v) => v.verseNumber === vNum);
        const nearby = ch?.verses
          ?.filter((v) => Math.abs(v.verseNumber - vNum) <= 2)
          .map((v) => `${v.verseNumber}. ${v.text}`)
          .join('\n');

        return {
          cacheKey: `verse:${exp.verseId}`,
          kind: 'verse',
          title: exp.verseRef,
          scriptureRange: exp.verseRef,
          summary: exp.whatThisMeans,
          passageText: `${exp.verseRef}: "${found?.text || exp.whatThisMeans}"\n\nContext:\n${nearby || ''}`.slice(
            0,
            4500,
          ),
        };
      });

      await runPool(verseItems, path.join(OUT_DIR, 'verses.json'), CONCURRENCY);
    }
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
