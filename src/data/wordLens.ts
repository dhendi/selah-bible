export interface WordLink {
  spanText: string;
  entityId: string;
}

const CLASSIC_EQUIVALENTS: Record<string, string[]> = {
  'term-yahweh': ['LORD', 'Jehovah'],
  'term-heavens': ['heaven', 'heavens', 'firmament'],
  'term-ruach': ['Spirit', 'Ghost', 'breath', 'wind'],
  'term-loyal-love': ['mercy', 'lovingkindness', 'charity', 'steadfast love'],
};

const WORD_LENS_PATTERNS: Array<{
  pattern: RegExp;
  entityId: string;
  otOnly?: boolean;
  ntOnly?: boolean;
}> = [
  { pattern: /\bLORD\b/, entityId: 'term-yahweh' },
  { pattern: /\bYahweh\b/i, entityId: 'term-yahweh' },
  { pattern: /\bSpirit\b/, entityId: 'term-ruach' },
  { pattern: /\bGhost\b/, entityId: 'term-ruach' },
  { pattern: /\bcovenant\b/i, entityId: 'term-covenant' },
  { pattern: /\bgrace\b/i, entityId: 'term-grace' },
  { pattern: /\bfaith\b/i, entityId: 'term-faith-pistis' },
  { pattern: /\bpeace\b/i, entityId: 'term-peace-eirene' },
  { pattern: /\bhope\b/i, entityId: 'term-hope' },
  { pattern: /\blovingkindness\b/i, entityId: 'term-loyal-love' },
  { pattern: /\blove\b/i, entityId: 'term-agape-love', ntOnly: true },
  { pattern: /\bcharity\b/i, entityId: 'term-agape-love', ntOnly: true },
  { pattern: /\bwisdom\b/i, entityId: 'term-wisdom' },
  { pattern: /\brighteousness\b/i, entityId: 'term-righteousness' },
  { pattern: /\bgospel\b/i, entityId: 'term-gospel-euangelion' },
  { pattern: /\bkingdom\b/i, entityId: 'term-kingdom-of-heaven' },
  { pattern: /\bbaptism\b|\bbaptize\b/i, entityId: 'term-baptism' },
  { pattern: /\bresurrection\b/i, entityId: 'term-resurrection' },
  { pattern: /\bsabbath\b/i, entityId: 'term-sabbath' },
  { pattern: /\bpassover\b/i, entityId: 'term-passover' },
  { pattern: /\bholiness\b|\bholy\b/i, entityId: 'term-holiness' },
  { pattern: /\bprayer\b/i, entityId: 'term-prayer' },
  { pattern: /\bpraise\b/i, entityId: 'term-praise' },
  { pattern: /\baltar\b/i, entityId: 'term-altar' },
  { pattern: /\bredemption\b/i, entityId: 'term-redemption' },
  { pattern: /\bshepherd\b/i, entityId: 'term-good-shepherd', ntOnly: true },
  { pattern: /\bshepherd\b/i, entityId: 'term-psalm-shepherd', otOnly: true },
  { pattern: /\bmercy\b/i, entityId: 'term-loyal-love' },
];

const NT_BOOKS = new Set([
  'MAT', 'MRK', 'LUK', 'JHN', 'ACT', 'ROM', '1CO', '2CO', 'GAL', 'EPH', 'PHP', 'COL',
  '1TH', '2TH', '1TI', '2TI', 'TIT', 'PHM', 'HEB', 'JAS', '1PE', '2PE', '1JN', '2JN',
  '3JN', 'JUD', 'REV',
]);

/**
 * Combines curated verse entity links (plus KJV/classic wording aliases) with
 * automatic Word Lens root-word detection across all 66 books.
 */
export function enrichVerseLinks(
  text: string,
  existingLinks: WordLink[],
  bookId: string,
  useClassicAliases = false
): WordLink[] {
  const result: WordLink[] = [...existingLinks];
  const seenEntities = new Set(existingLinks.map((l) => l.entityId));
  const seenSpans = new Set(existingLinks.map((l) => l.spanText.toLowerCase()));

  if (useClassicAliases) {
    for (const link of existingLinks) {
      const aliases = CLASSIC_EQUIVALENTS[link.entityId];
      if (!aliases) continue;
      for (const alias of aliases) {
        if (!seenSpans.has(alias.toLowerCase())) {
          result.push({ spanText: alias, entityId: link.entityId });
          seenSpans.add(alias.toLowerCase());
        }
      }
    }
  }

  const isNt = NT_BOOKS.has(bookId);
  let autoAdded = 0;

  for (const rule of WORD_LENS_PATTERNS) {
    if (autoAdded >= 4) break;
    if (rule.ntOnly && !isNt) continue;
    if (rule.otOnly && isNt) continue;
    if (seenEntities.has(rule.entityId)) continue;

    const match = text.match(rule.pattern);
    if (match && match[0]) {
      const spanText = match[0];
      if (!seenSpans.has(spanText.toLowerCase())) {
        result.push({ spanText, entityId: rule.entityId });
        seenEntities.add(rule.entityId);
        seenSpans.add(spanText.toLowerCase());
        autoAdded++;
      }
    }
  }

  return result;
}
