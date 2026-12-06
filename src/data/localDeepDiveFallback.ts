import type { BibleStory, ChapterData } from '../types/bible';
import { getChapterDeepDive, getChapterWordStudies, getStoryDeepDive } from './chapterDeepDives';
import { getDeepContextForVerse } from './crossReferences';
import { SEED_BOOKS } from './seedBooks';
import { getExplanationForVerse } from './seedVerseExplanations';
import { getCachedChapter } from './bookLoader';

export function buildLocalDeepDiveMarkdown(opts: {
  kind: 'story' | 'chapter' | 'verse';
  title: string;
  scriptureRange: string;
  bookId: string;
  verseId?: string;
  verseText?: string;
  surroundingContext?: string;
  chapter?: ChapterData;
  story?: BibleStory;
}): string {
  const { kind, title, scriptureRange, bookId, verseId, verseText, surroundingContext, chapter, story } =
    opts;
  const bookMeta = SEED_BOOKS.find((b) => b.id === bookId);
  const resolvedChapter = chapter || (verseId ? getCachedChapter(verseId) : undefined);

  if (kind === 'story' && story) {
    const storyDive = getStoryDeepDive(story);
    const beatWalkthrough = story.beats
      .map((b) => `- **Scene ${b.beatNumber} — ${b.title} (${b.scriptureRefs[0]?.label || story.scriptureRange})**: ${b.narrative}`)
      .join('\n');
    const lessonsList = story.lessonsLearned
      .map((l) => `- **${l.title}**: ${l.description}`)
      .join('\n');

    return [
      `## 1. Historical Context & Setting\n${storyDive.authorAndSetting}`,
      `## 2. Historical Accuracy & Archaeological Evidence\n${storyDive.historicalReliability || 'Grounded within verifiable ancient Near Eastern / Greco-Roman geography, customs, and manuscript witnesses.'}`,
      `## 3. Thorough Walk-Through & Explanation\n${beatWalkthrough}`,
      `## 4. What It Means & Connection to Christ\n${storyDive.gospelConnection || 'Points forward to God’s faithful covenant love revealed in Jesus Christ.'}\n\n${lessonsList}`,
      `## 5. Common Misunderstandings & Hard Questions\n- **How should readers approach this passage carefully?** Keep the surrounding chapter context (${story.scriptureRange}) in view rather than isolating a single sentence, and notice how God’s redemptive character remains consistent throughout the narrative.\n- **Reflection question:** ${story.reflectionPrompt}`,
      `## 6. Living It Out Today\n${story.reflectionPrompt} Carry one takeaway from **${title}** into prayer and practical kindness today.`,
    ].join('\n\n');
  }

  if (kind === 'chapter' && resolvedChapter) {
    const chapDive = getChapterDeepDive(resolvedChapter);
    const words = getChapterWordStudies(resolvedChapter);
    const outlineWalk = chapDive.outline
      .map((o) => `- **${o.range} · ${o.heading}**: ${o.summary}`)
      .join('\n');
    const wordNote =
      words.length > 0
        ? `\n\nKey original-language words in this chapter include ${words
            .slice(0, 3)
            .map((w) => `**${w.title}** (${w.originalLanguageTerm})`)
            .join(', ')}.`
        : '';

    return [
      `## 1. Historical Context & Setting\n${chapDive.authorAndSetting}`,
      `## 2. Historical Accuracy & Archaeological Evidence\n${chapDive.historicalReliability || ''}`,
      `## 3. Thorough Walk-Through & Explanation\n${resolvedChapter.bigPictureText}\n\n${outlineWalk}${wordNote}`,
      `## 4. What It Means & Connection to Christ\n${chapDive.gospelConnection || ''}\n\n**Key Themes:** ${chapDive.keyThemes.join(' · ')}.`,
      `## 5. Common Misunderstandings & Hard Questions\n${chapDive.discussionQuestions.map((q) => `- ${q}`).join('\n')}`,
      `## 6. Living It Out Today\n${chapDive.discussionQuestions[chapDive.discussionQuestions.length - 1] || `Spend a few unhurried minutes praying through ${title}.`}`,
    ].join('\n\n');
  }

  // Verse-level structured historical + theological deep dive built from local biblical data
  const exp = verseId ? getExplanationForVerse(verseId, resolvedChapter) : null;
  const deepCtx = verseId ? getDeepContextForVerse(verseId) : null;
  const chapDive = resolvedChapter ? getChapterDeepDive(resolvedChapter) : null;
  const words = resolvedChapter ? getChapterWordStudies(resolvedChapter).slice(0, 3) : [];

  const historicalSetting = [
    deepCtx?.historicalContext,
    chapDive?.authorAndSetting,
    bookMeta ? `${bookMeta.title} (${bookMeta.era}, ${bookMeta.genreLabel}) — ${bookMeta.bigPictureText}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  const reliability =
    chapDive?.historicalReliability ||
    (bookMeta?.testament === 'NT'
      ? `${scriptureRange} sits squarely in verifiable 1st-century Mediterranean history—supported by early Greek papyri and uncial codices (such as P52, Codex Sinaiticus, and Codex Vaticanus) alongside first-century historical witnesses.`
      : `${scriptureRange} reflects authentic ancient Near Eastern customs, royal chronicles, and language preserved with striking fidelity across the Dead Sea Scrolls and Masoretic manuscripts.`);

  const crossRefText =
    deepCtx?.crossReferences && deepCtx.crossReferences.length > 0
      ? `\n\n**How Scripture Echoes This Verse:**\n${deepCtx.crossReferences
          .map((r) => `- **${r.verseRef}**: ${r.connectionNote}`)
          .join('\n')}`
      : '';

  const wordText =
    words.length > 0
      ? `\n\n**Original Language Notes in ${resolvedChapter?.bookName || bookMeta?.title || 'Context'}:**\n${words
          .map((w) => `- **${w.title}** (${w.originalLanguageTerm}): ${w.shortDefinition}`)
          .join('\n')}`
      : '';

  const walkthrough = [
    verseText ? `> “${verseText}” — *${scriptureRange}*` : '',
    exp?.whatThisMeans || `In context within ${scriptureRange}, this statement anchors the wider message of the surrounding passage.`,
    surroundingContext
      ? `**Immediate Context:**\n${surroundingContext
          .split('\n')
          .slice(0, 4)
          .join(' ')}`
      : '',
    wordText,
  ]
    .filter(Boolean)
    .join('\n\n');

  const meaningAndChrist = [
    chapDive?.gospelConnection ||
      (bookMeta?.testament === 'NT'
        ? `Reveals the character, Lordship, and saving grace of Jesus Christ for His people.`
        : `Foreshadows God’s covenant faithfulness culminating in Jesus the Messiah.`),
    crossRefText,
  ]
    .filter(Boolean)
    .join('\n\n');

  return [
    `## 1. Historical Context & Setting\n${historicalSetting || `Written for God's covenant community within ${bookMeta?.era || 'biblical history'}.`}`,
    `## 2. Historical Accuracy & Archaeological Evidence\n${reliability}`,
    `## 3. Thorough Walk-Through & Explanation\n${walkthrough}`,
    `## 4. What It Means & Connection to Christ\n${meaningAndChrist}`,
    `## 5. Common Misunderstandings & Hard Questions\n- **Don't pull the verse out of its paragraph:** Always read the 2–3 verses before and after ${scriptureRange} so the promise, command, or lament stays true to its original speaker and audience.${chapDive?.discussionQuestions?.[0] ? `\n- **Reflect closely:** ${chapDive.discussionQuestions[0]}` : ''}`,
    `## 6. Living It Out Today\n${exp?.lessonForYou || ''}\n\n${exp?.tryThisAction ? `**Try this today:** ${exp.tryThisAction}` : ''}`.trim(),
  ].join('\n\n');
}
