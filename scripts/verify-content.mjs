import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = process.cwd();
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('All published stories have existing cover & beat WebP assets, coverMap entries, and curated quizzes', () => {
  const storiesSrc =
    read('src/data/seedBibleStories.ts') +
    '\n' +
    read('src/data/upcomingBibleStories.ts') +
    '\n' +
    read('src/data/jesusLifeStories.ts') +
    '\n' +
    read('src/data/moreJesusStories.ts') +
    '\n' +
    read('src/data/earlyChurchStories.ts') +
    '\n' +
    read('src/data/oldTestamentClassics.ts') +
    '\n' +
    read('src/data/parableStories.ts') +
    '\n' +
    read('src/data/moreParableStories.ts') +
    '\n' +
    read('src/data/stagedParableStories.ts') +
    '\n' +
    read('src/data/discipleStories.ts') +
    '\n' +
    read('src/data/moreOtHeroStories.ts') +
    '\n' +
    read('src/data/womenOfFaithStories.ts');
  const quizzesSrc = read('src/data/storyQuizzes.ts');
  const illSrc = read('src/utils/storyIllustrationAsset.ts');

  const storyIds = [...storiesSrc.matchAll(/^\s+id:\s*'(story-[a-z0-9-]+)'/gm)].map((m) => m[1]);
  assert.ok(storyIds.length >= 28, `Expected at least 28 stories, found ${storyIds.length}`);

  const imgPaths = [...storiesSrc.matchAll(/(?:coverImageUrl|imageUrl):\s*'(\/images\/stories\/[^']+)'/g)].map(
    (m) => m[1],
  );
  assert.ok(imgPaths.length >= 28 * 7, `Expected >= 196 image refs, found ${imgPaths.length}`);

  const awaitingArtSrc =
    read('src/data/discipleStories.ts') +
    '\n' +
    read('src/data/moreOtHeroStories.ts') +
    '\n' +
    read('src/data/womenOfFaithStories.ts');
  const awaitingImgSet = new Set(
    [...awaitingArtSrc.matchAll(/(?:coverImageUrl|imageUrl):\s*'(\/images\/stories\/[^']+)'/g)].map(
      (m) => m[1],
    ),
  );

  for (const relUrl of imgPaths) {
    if (awaitingImgSet.has(relUrl)) continue;
    const diskPath = path.join(root, 'public', relUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${relUrl}`);
  }

  for (const id of storyIds) {
    assert.ok(illSrc.includes(`'${id}':`), `Missing coverMap entry in storyIllustrationAsset.ts for ${id}`);
    assert.ok(quizzesSrc.includes(`'${id}':`), `Missing curated quiz in storyQuizzes.ts for ${id}`);
  }
});

test('Curated Chapter Deep Dives cover at least 46 milestone chapters', () => {
  const deepDivesSrc = read('src/data/chapterDeepDives.ts');
  const chapterKeys = [...deepDivesSrc.matchAll(/^\s+'([1-3]?[A-Z]{2,3}-\d+)':\s*\{/gm)].map(
    (m) => m[1],
  );
  assert.ok(
    chapterKeys.length >= 46,
    `Expected at least 46 curated Chapter Deep Dives, found ${chapterKeys.length}`,
  );
});

test('Upcoming staged stories are authored and Beat 1 of Empty Tomb exists on disk', () => {
  const upcomingSrc = read('src/data/upcomingBibleStories.ts');
  assert.ok(upcomingSrc.includes("'story-empty-tomb'"), 'Missing story-empty-tomb');
  assert.ok(upcomingSrc.includes("'story-pentecost'"), 'Missing story-pentecost');
  assert.ok(
    fs.existsSync(path.join(root, 'public/images/stories/empty-tomb-1.webp')),
    'Missing empty-tomb-1.webp',
  );
});
