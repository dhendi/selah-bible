import type { ChapterData, EntityCard } from '../types/bible';
import { SEED_BOOKS } from './seedBooks';
import { SEED_ENTITIES } from './seedEntities';
import { enrichVerseLinks } from './wordLens';
import { getWordStudyForChapter } from './wordOfTheDay';

export interface ChapterOutlineStep {
  range: string;
  heading: string;
  summary: string;
}

export interface ChapterDeepDive {
  chapterId: string;
  authorAndSetting: string;
  outline: ChapterOutlineStep[];
  keyThemes: string[];
  discussionQuestions: string[];
}

const CURATED_CHAPTER_DEEP_DIVES: Record<string, ChapterDeepDive> = {
  'GEN-1': {
    chapterId: 'GEN-1',
    authorAndSetting:
      'Traditionally attributed to Moses during Israel’s wilderness journey (~1446–1406 BC), Genesis 1–2 answers ancient Near Eastern creation myths by revealing one good, sovereign Creator who speaks order and life into being.',
    outline: [
      { range: 'vv. 1–2', heading: 'In the Beginning', summary: 'God creates the heavens and earth; the Spirit hovers over the deep waters.' },
      { range: 'vv. 3–13', heading: 'Days 1–3: Forming Realms', summary: 'Light, sky, dry land, and vegetation are separated into ordered spaces.' },
      { range: 'vv. 14–25', heading: 'Days 4–6a: Filling Realms', summary: 'Sun, moon, stars, sea creatures, birds, and land animals fill those realms.' },
      { range: 'vv. 26–31', heading: 'Days 6b: Humanity in God’s Image', summary: 'Male and female are crowned as God’s image-bearers and stewards over a "very good" world.' },
    ],
    keyThemes: ['Creation by God’s Word', 'Order out of Chaos', 'Imago Dei (Image of God)', 'Goodness of Creation'],
    discussionQuestions: [
      'Why does Genesis 1 repeat "and God saw that it was good" six times before calling creation "very good"?',
      'What changes in your daily view of people when you remember every person carries God’s image (v. 27)?',
    ],
  },
  'PSA-23': {
    chapterId: 'PSA-23',
    authorAndSetting:
      'Composed by David—who spent his youth guarding sheep in Judea’s rocky hills—Psalm 23 blends two intimate portraits of God: the faithful Shepherd in the pasture and the generous Host at the banquet table.',
    outline: [
      { range: 'vv. 1–3', heading: 'The Shepherd’s Provision', summary: 'Green pastures, still waters, and restored soul—God leads for His name’s sake.' },
      { range: 'v. 4', heading: 'Through the Darkest Valley', summary: 'The pronoun shifts from "He" to "You"—fear disappears because the Shepherd walks beside us.' },
      { range: 'vv. 5–6', heading: 'The Gracious Host', summary: 'Anointed head, overflowing cup, and goodness and mercy pursuing us all our days.' },
    ],
    keyThemes: ['Shepherd’s Presence', 'Fearless Trust', 'Covenant Mercy (Hesed)', 'Eternal Home'],
    discussionQuestions: [
      'Why do you think David switches from talking *about* God ("He leads me") in vv. 1–3 to talking *to* God ("You are with me") in v. 4?',
      'Which image speaks to your week more right now: "still waters" or "a table in the presence of enemies"?',
    ],
  },
  'PSA-91': {
    chapterId: 'PSA-91',
    authorAndSetting:
      'An anonymous temple psalm of trust (often paired with Moses’ Psalm 90), spoken as a blessing over anyone taking refuge in God’s sanctuary.',
    outline: [
      { range: 'vv. 1–4', heading: 'Shelter Under His Wings', summary: 'Dwelling in the Most High’s secret place like a young bird sheltered beneath protective wings.' },
      { range: 'vv. 5–13', heading: 'Peace Day & Night', summary: 'Freedom from terror at night and noon, with angels guarding the believer’s path.' },
      { range: 'vv. 14–16', heading: 'God’s Own Promise', summary: 'God Himself speaks in the first person: "Because he loves Me, I will rescue him."' },
    ],
    keyThemes: ['Refuge & Shelter', 'Spiritual Protection', 'Quiet Confidence'],
    discussionQuestions: [
      'What is the difference between visiting God’s shelter in an emergency versus "dwelling" there (v. 1)?',
      'How does God’s personal promise in vv. 14–16 encourage you when facing uncertainty?',
    ],
  },
  'MAT-5': {
    chapterId: 'MAT-5',
    authorAndSetting:
      'Spoken on a grassy Galilean hillside overlooking the lake (~AD 30), the Sermon on the Mount opens with the Beatitudes—redefining who is truly "blessed" in God’s upside-down Kingdom.',
    outline: [
      { range: 'vv. 1–12', heading: 'The Beatitudes', summary: 'Jesus blesses the poor in spirit, the mourning, the meek, and the peacemakers.' },
      { range: 'vv. 13–16', heading: 'Salt & Light', summary: 'Ordinary followers preserve goodness and shine quiet hope in the world.' },
      { range: 'vv. 17–48', heading: 'Heart-Deep Righteousness', summary: 'Jesus fulfills the Law—moving from outward rules to inward love, honesty, and enemy-love.' },
    ],
    keyThemes: ['Kingdom Values', 'Salt & Light', 'Heart Transformation', 'Love of Enemies'],
    discussionQuestions: [
      'Which Beatitude feels most surprising or counter-cultural to you today?',
      'What does being "salt and light" look like in your family, workplace, or neighborhood this week?',
    ],
  },
  'LUK-24': {
    chapterId: 'LUK-24',
    authorAndSetting:
      'Luke’s closing chapter spans Easter Sunday morning to the Ascension—moving from stunned disbelief at the empty tomb to burning hearts on the road to Emmaus.',
    outline: [
      { range: 'vv. 1–12', heading: 'The Empty Tomb', summary: 'Women find the stone rolled away and hear: "Why do you seek the living among the dead?"' },
      { range: 'vv. 13–35', heading: 'The Road to Emmaus', summary: 'Jesus walks beside two heartbroken friends, opens Scripture, and reveals Himself in breaking bread.' },
      { range: 'vv. 36–53', heading: 'Peace, Commission & Blessing', summary: 'The risen Christ eats with His disciples, opens their minds to Scripture, and ascends in blessing.' },
    ],
    keyThemes: ['Resurrection Hope', 'Scripture Pointing to Christ', 'Breaking of Bread', 'Joyful Witness'],
    discussionQuestions: [
      'Why do you think Jesus walked and listened to Cleopas’ grief before opening the Scriptures to him?',
      'When have you sensed God walking quietly beside you before you even realized it?',
    ],
  },
  'JHN-1': {
    chapterId: 'JHN-1',
    authorAndSetting:
      'Written late in the 1st century (~AD 85–95) by the apostle John, this prologue intentionally echoes Genesis 1:1 ("In the beginning") to unveil Jesus as the eternal Word (*Logos*) who stepped into human flesh.',
    outline: [
      { range: 'vv. 1–13', heading: 'The Eternal Word & Light', summary: 'The Word was with God and was God; He gives light and the right to become God’s children.' },
      { range: 'vv. 14–18', heading: 'Grace Upon Grace', summary: 'The Word pitched His tent ("dwelt") among us, making the unseen Father known.' },
      { range: 'vv. 19–34', heading: 'Behold the Lamb of God', summary: 'John the Baptist points away from himself directly to Jesus.' },
      { range: 'vv. 35–51', heading: 'Come and See', summary: 'Early disciples—Andrew, Peter, Philip, and Nathanael—encounter Jesus personally.' },
    ],
    keyThemes: ['Divinity of Christ', 'Incarnation', 'Grace & Truth', 'Invitation ("Come and see")'],
    discussionQuestions: [
      'Why did John begin Jesus’ story before time began ("In the beginning") instead of at Bethlehem?',
      'Notice how Andrew and Philip invite friends with three simple words: "Come and see." Who can you invite gently this week?',
    ],
  },
  'JHN-3': {
    chapterId: 'JHN-3',
    authorAndSetting:
      'At night in Jerusalem, a respected religious teacher named Nicodemus visits Jesus privately—sparking a life-changing conversation about being "born from above" and God’s love for the world.',
    outline: [
      { range: 'vv. 1–15', heading: 'Born of the Spirit', summary: 'Jesus tells Nicodemus that entering God’s Kingdom requires spiritual rebirth, not just rule-keeping.' },
      { range: 'vv. 16–21', heading: 'For God So Loved the World', summary: 'God sent His Son not to condemn the world, but to rescue everyone who trusts Him.' },
      { range: 'vv. 22–36', heading: 'He Must Increase', summary: 'John the Baptist rejoices as people flock to Jesus, like the bridegroom’s friend.' },
    ],
    keyThemes: ['New Birth', 'God’s Rescuing Love', 'Light vs. Darkness', 'Humility'],
    discussionQuestions: [
      'Why do you think Nicodemus came at night—and how does Jesus meet his honest curiosity?',
      'How do John 3:16 and 3:17 together reshape how you picture God’s posture toward you?',
    ],
  },
  'ROM-8': {
    chapterId: 'ROM-8',
    authorAndSetting:
      'Written by Paul from Corinth (~AD 57) to house churches in Rome, Romans 8 is the summit of the letter—moving from "no condemnation" in v. 1 to "no separation" in v. 39.',
    outline: [
      { range: 'vv. 1–17', heading: 'Life in the Spirit', summary: 'No condemnation in Christ; the Spirit adopts us to call God "Abba, Father."' },
      { range: 'vv. 18–30', heading: 'Groaning & Future Glory', summary: 'Present suffering cannot compare with coming glory; God weaves all things for good.' },
      { range: 'vv. 31–39', heading: 'More Than Conquerors', summary: 'Nothing in heaven, earth, life, or death can separate us from God’s love in Christ.' },
    ],
    keyThemes: ['No Condemnation', 'Adoption as Children', 'Spirit’s Help in Weakness', 'Unbreakable Love'],
    discussionQuestions: [
      'Which verse in Romans 8 gives you the deepest relief today: v. 1 ("no condemnation"), v. 26 ("the Spirit helps us"), or vv. 38–39 ("nothing can separate us")?',
      'How does knowing God is *for* us (v. 31) change how you face this week’s biggest challenge?',
    ],
  },
  'PHP-4': {
    chapterId: 'PHP-4',
    authorAndSetting:
      'Paul writes from Roman custody (~AD 61) to his beloved partner church in Philippi—showing that joy, peace, and contentment come from Christ’s presence, not comfortable circumstances.',
    outline: [
      { range: 'vv. 1–3', heading: 'Stand Firm & Reconcile', summary: 'Paul urges two faithful coworkers, Euodia and Syntyche, to live in harmony.' },
      { range: 'vv. 4–9', heading: 'Prayer Over Anxiety', summary: 'Trade worry for thankful prayer, and fix your mind on whatever is true, noble, and lovely.' },
      { range: 'vv. 10–23', heading: 'Contentment in Christ', summary: 'Whether in plenty or hunger, Paul has learned the secret of strength through Christ.' },
    ],
    keyThemes: ['Joy in Hardship', 'Peace Guarding the Heart', 'Christ’s Strength', 'Generous Partnership'],
    discussionQuestions: [
      'Notice v. 6 pairs prayer *with thanksgiving*. How does thanking God before the answer arrives calm an anxious mind?',
      'What are you feeding your mind on (v. 8) this week—and what one small shift would bring more peace?',
    ],
  },
};

function getChapterKey(chapter: ChapterData): string {
  return `${chapter.bookId}-${chapter.chapterNumber}`;
}

export function getChapterDeepDive(chapter: ChapterData): ChapterDeepDive {
  const chapterKey = getChapterKey(chapter);
  const curated = CURATED_CHAPTER_DEEP_DIVES[chapterKey];
  if (curated) return curated;

  const bookMeta = SEED_BOOKS.find((b) => b.id === chapter.bookId);
  const totalVerses = chapter.verses.length;
  const mid = Math.max(1, Math.floor(totalVerses / 2));

  return {
    chapterId: chapterKey,
    authorAndSetting:
      bookMeta?.bigPictureText ||
      `${chapter.bookName} ${chapter.chapterNumber} unfolds part of Scripture’s unified story of God’s faithfulness and human response.`,
    outline: [
      {
        range: `vv. 1–${mid}`,
        heading: 'Opening Scene & Context',
        summary: chapter.subtitle || `Sets the stage for ${chapter.bookName} ${chapter.chapterNumber}.`,
      },
      {
        range: `vv. ${Math.min(totalVerses, mid + 1)}–${totalVerses}`,
        heading: 'Resolution & Takeaway',
        summary:
          chapter.bigPictureText ||
          `Brings forward the central promise and practical lesson of ${chapter.bookName} ${chapter.chapterNumber}.`,
      },
    ],
    keyThemes: [chapter.bookName, 'God’s Faithfulness', 'Practical Wisdom'],
    discussionQuestions: [
      `What stands out most to you about God’s character or human trust in ${chapter.bookName} ${chapter.chapterNumber}?`,
      `What is one practical way you can carry a truth from this chapter into your conversations or prayers this week?`,
    ],
  };
}

export function getChapterWordStudies(chapter: ChapterData): EntityCard[] {
  const chapterKey = getChapterKey(chapter);
  const seen = new Set<string>();
  const matched: EntityCard[] = [];
  const isNt =
    SEED_BOOKS.find((b) => b.id === chapter.bookId)?.testament === 'NT';

  // Priority 1: Featured word for this book/chapter
  const featured = getWordStudyForChapter(chapterKey, isNt);
  if (featured.entityId && SEED_ENTITIES[featured.entityId]) {
    seen.add(featured.entityId);
    matched.push(SEED_ENTITIES[featured.entityId]);
  }

  // Priority 2: Terms & entities actually linked in the chapter's verses
  for (const v of chapter.verses) {
    const segments = enrichVerseLinks(v.text, v.linkedEntities, chapter.bookId);
    for (const seg of segments) {
      if (!seg.entityId || seen.has(seg.entityId)) continue;
      const entity = SEED_ENTITIES[seg.entityId];
      if (!entity) continue;
      // Prefer original-language terms first, then people/places
      if (entity.type === 'term' || entity.originalLanguageTerm) {
        seen.add(seg.entityId);
        matched.push(entity);
      }
      if (matched.length >= 6) return matched;
    }
  }

  // Fill up to 6 with any remaining entities in the chapter
  if (matched.length < 6) {
    for (const v of chapter.verses) {
      const segments = enrichVerseLinks(v.text, v.linkedEntities, chapter.bookId);
      for (const seg of segments) {
        if (!seg.entityId || seen.has(seg.entityId)) continue;
        const entity = SEED_ENTITIES[seg.entityId];
        if (!entity) continue;
        seen.add(seg.entityId);
        matched.push(entity);
        if (matched.length >= 6) return matched;
      }
    }
  }

  return matched;
}
