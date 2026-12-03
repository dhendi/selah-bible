export function resolveQuizId(chapterId: string): string {
  if (chapterId === 'GEN-1') return 'gen-1';
  if (chapterId.startsWith('GEN-')) return 'gen-patriarchs';
  if (chapterId.startsWith('LEV-')) return 'lev-holiness';
  if (chapterId.startsWith('NUM-')) return 'num-wilderness';
  if (chapterId.startsWith('DEU-')) return 'deu-covenant';
  if (chapterId.startsWith('JOS-')) return 'jos-promised-land';
  if (chapterId.startsWith('JDG-')) return 'jdg-deliverers';
  if (chapterId.startsWith('RUT-')) return 'rut-chesed';
  if (chapterId.startsWith('1SA-')) return '1sa-kingship';
  if (chapterId.startsWith('2SA-')) return '2sa-davidic-grace';
  if (chapterId.startsWith('1KI-')) return '1ki-wisdom-prophets';
  if (chapterId.startsWith('2KI-')) return '2ki-mercy-reform';
  if (chapterId.startsWith('1CH-')) return '1ch-temple-worship';
  if (chapterId.startsWith('2CH-')) return '2ch-choir-humility';
  if (chapterId.startsWith('EZR-')) return 'ezr-return-word';
  if (chapterId.startsWith('NEH-')) return 'neh-wall-joy';
  if (chapterId.startsWith('EST-')) return 'est-hidden-providence';
  if (chapterId.startsWith('JOB-')) return 'job-suffering-whirlwind';
  if (chapterId.startsWith('PSA-')) return 'psa-praise-shepherd';
  if (chapterId.startsWith('PRO-')) return 'pro-wisdom-way';
  if (chapterId.startsWith('ECC-')) return 'ecc-season-creator';
  if (chapterId.startsWith('SNG-')) return 'sng-love-song';
  if (chapterId.startsWith('ISA-')) return 'isa-throne-servant';
  if (chapterId.startsWith('JER-')) return 'jer-covenant-cistern';
  if (chapterId.startsWith('LAM-')) return 'lam-morning-mercy';
  if (chapterId.startsWith('EZK-')) return 'ezk-bones-river';
  if (chapterId.startsWith('DAN-')) return 'dan-exile-kingdom';
  if (/^(HOS|JOL|AMO|OBA|JON|MIC|NAM|HAB|ZEP|HAG|ZEC|MAL)-/.test(chapterId)) {
    return 'minor-prophets-mercy';
  }
  if (chapterId.startsWith('MAT-')) return 'mat-sermon';
  if (chapterId.startsWith('MRK-')) return 'mrk-servant';
  if (chapterId.startsWith('LUK-')) return 'luk-grace';
  if (chapterId.startsWith('JHN-')) return 'jhn-word';
  if (chapterId.startsWith('ACT-')) return 'act-spirit';
  if (chapterId.startsWith('ROM-')) return 'rom-grace';
  if (chapterId.startsWith('1CO-') || chapterId.startsWith('2CO-')) return '1co-2co-love';
  if (/^(GAL|EPH|PHP|COL)-/.test(chapterId)) return 'gal-eph-php-col';
  if (/^(1TH|2TH|1TI|2TI|TIT|PHM)-/.test(chapterId)) return 'thess-pastoral';
  if (chapterId.startsWith('HEB-') || chapterId.startsWith('JAS-')) return 'heb-jas-faith';
  if (/^(1PE|2PE|1JN|2JN|3JN|JUD)-/.test(chapterId)) return 'pet-jn-jud';
  if (chapterId.startsWith('REV-')) return 'rev-new-creation';
  if (chapterId === 'EXO-16') return 'exo-16';
  return 'exo-sinai';
}
