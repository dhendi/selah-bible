export interface GeoPinLink {
  id: string;
  label: string;
}

export interface TimelineEraLink {
  id: string;
  label: string;
}

export interface ScriptureGeoContext {
  era: TimelineEraLink;
  mapPins: GeoPinLink[];
}

const KEYWORD_PINS: Array<{ pattern: RegExp; pin: GeoPinLink }> = [
  { pattern: /\b(eden|noah|ark|flood|babel|creation)\b/i, pin: { id: 'loc-eden', label: 'Fertile Crescent' } },
  { pattern: /\b(ararat)\b/i, pin: { id: 'loc-ararat', label: 'Mt. Ararat' } },
  { pattern: /\b(abraham|sarah|ur|chaldees)\b/i, pin: { id: 'loc-ur', label: 'Ur' } },
  { pattern: /\b(bethel|jacob)\b/i, pin: { id: 'loc-bethel', label: 'Bethel' } },
  { pattern: /\b(hebron|mamre|isaac)\b/i, pin: { id: 'loc-hebron', label: 'Hebron' } },
  { pattern: /\b(joseph|goshen|egypt|pharaoh|nile|plague)\b/i, pin: { id: 'loc-goshen', label: 'Egypt / Goshen' } },
  { pattern: /\b(red sea|parting)\b/i, pin: { id: 'loc-red-sea', label: 'Red Sea' } },
  { pattern: /\b(sinai|horeb|commandment|burning bush|wilderness|manna)\b/i, pin: { id: 'loc-mount-sinai', label: 'Mt. Sinai' } },
  { pattern: /\b(jericho|rahab)\b/i, pin: { id: 'loc-jericho', label: 'Jericho' } },
  { pattern: /\b(gideon|harod)\b/i, pin: { id: 'loc-harod', label: 'Spring of Harod' } },
  { pattern: /\b(samson|sorek)\b/i, pin: { id: 'loc-sorek', label: 'Valley of Sorek' } },
  { pattern: /\b(ruth|naomi|boaz|moab)\b/i, pin: { id: 'loc-moab', label: 'Moab & Bethlehem' } },
  { pattern: /\b(goliath|elah)\b/i, pin: { id: 'loc-elah', label: 'Valley of Elah' } },
  { pattern: /\b(elijah|carmel)\b/i, pin: { id: 'loc-mount-carmel', label: 'Mt. Carmel' } },
  { pattern: /\b(elisha|samaria|naaman)\b/i, pin: { id: 'loc-samaria', label: 'Samaria' } },
  { pattern: /\b(job|uz)\b/i, pin: { id: 'loc-uz', label: 'Land of Uz' } },
  { pattern: /\b(daniel|lions|fiery furnace|esther|nebuchadnezzar|babylon|exile|shadrach)\b/i, pin: { id: 'loc-babylon', label: 'Babylon' } },
  { pattern: /\b(bethlehem|nativity|manger|christmas|shepherd)\b/i, pin: { id: 'loc-bethlehem', label: 'Bethlehem' } },
  { pattern: /\b(galilee|capernaum|nazareth|cana|storm|loaves|transfiguration|lazarus)\b/i, pin: { id: 'loc-galilee', label: 'Galilee & Capernaum' } },
  { pattern: /\b(gethsemane|olives|palm sunday|pentecost|calvary|cross|tomb|resurrection|temple|jerusalem|david|solomon)\b/i, pin: { id: 'loc-jerusalem', label: 'Jerusalem' } },
  { pattern: /\b(damascus|saul|conversion)\b/i, pin: { id: 'loc-damascus', label: 'Damascus' } },
  { pattern: /\b(antioch|barnabas)\b/i, pin: { id: 'loc-antioch', label: 'Antioch' } },
  { pattern: /\b(philippi|lydia|jailer)\b/i, pin: { id: 'loc-philippi', label: 'Philippi' } },
  { pattern: /\b(athens|mars hill|areopagus)\b/i, pin: { id: 'loc-athens', label: 'Athens' } },
  { pattern: /\b(corinth|priscilla|aquila)\b/i, pin: { id: 'loc-corinth', label: 'Corinth' } },
  { pattern: /\b(ephesus)\b/i, pin: { id: 'loc-ephesus', label: 'Ephesus' } },
  { pattern: /\b(patmos|revelation)\b/i, pin: { id: 'loc-patmos', label: 'Patmos' } },
  { pattern: /\b(rome|roman|caesar|shipwreck)\b/i, pin: { id: 'loc-rome', label: 'Rome' } },
];

const PATRIARCH_BOOKS = new Set(['GEN', 'JOB']);
const EXODUS_BOOKS = new Set(['EXO', 'LEV', 'NUM', 'DEU']);
const JUDGES_BOOKS = new Set(['JOS', 'JDG', 'RUT']);
const KINGDOM_BOOKS = new Set(['1SA', '2SA', '1KI', '2KI', '1CH', '2CH', 'PSA', 'PRO', 'ECC', 'SNG']);
const EXILE_BOOKS = new Set(['EZR', 'NEH', 'EST', 'ISA', 'JER', 'LAM', 'EZK', 'DAN', 'HOS', 'JOL', 'AMO', 'OBA', 'JON', 'MIC', 'NAM', 'HAB', 'ZEP', 'HAG', 'ZEC', 'MAL']);
const GOSPEL_BOOKS = new Set(['MAT', 'MRK', 'LUK', 'JHN']);

function resolveEraForContext(bookId?: string, chapterId?: string, combinedText = ''): TimelineEraLink {
  const b = (bookId || '').toUpperCase();
  if (b === 'GEN') {
    const chNum = Number((chapterId || '').split('-')[1] || '0');
    if ((chNum >= 1 && chNum <= 11) || /\b(creation|eden|adam|eve|noah|flood|babel)\b/i.test(combinedText)) {
      return { id: 'era-creation', label: 'Creation & Early World' };
    }
    return { id: 'era-patriarchs', label: 'The Patriarchs' };
  }
  if (PATRIARCH_BOOKS.has(b)) return { id: 'era-patriarchs', label: 'The Patriarchs' };
  if (EXODUS_BOOKS.has(b)) return { id: 'era-exodus', label: 'Exodus & Wilderness' };
  if (JUDGES_BOOKS.has(b)) return { id: 'era-judges', label: 'Conquest & Judges' };
  if (KINGDOM_BOOKS.has(b)) return { id: 'era-kingdom', label: 'United & Divided Kingdom' };
  if (EXILE_BOOKS.has(b)) return { id: 'era-exile', label: 'Exile & Return' };
  if (GOSPEL_BOOKS.has(b)) return { id: 'era-jesus', label: 'Life & Ministry of Jesus' };
  if (b) return { id: 'era-church', label: 'Early Church & Epistles' };

  if (/\b(jesus|gospel|galilee|parable|cross|tomb)\b/i.test(combinedText)) {
    return { id: 'era-jesus', label: 'Life & Ministry of Jesus' };
  }
  if (/\b(moses|exodus|sinai|passover)\b/i.test(combinedText)) {
    return { id: 'era-exodus', label: 'Exodus & Wilderness' };
  }
  return { id: 'era-church', label: 'Early Church & Epistles' };
}

export function resolveScriptureGeoLinks(params: {
  bookId?: string;
  chapterId?: string;
  title?: string;
  text?: string;
}): ScriptureGeoContext {
  const combined = `${params.title || ''} ${params.text || ''}`;
  const era = resolveEraForContext(params.bookId, params.chapterId, combined);

  const pins: GeoPinLink[] = [];
  const seen = new Set<string>();

  for (const rule of KEYWORD_PINS) {
    if (rule.pattern.test(combined) && !seen.has(rule.pin.id)) {
      seen.add(rule.pin.id);
      pins.push(rule.pin);
      if (pins.length >= 2) break;
    }
  }

  if (pins.length === 0) {
    const b = (params.bookId || '').toUpperCase();
    if (EXODUS_BOOKS.has(b)) {
      pins.push({ id: 'loc-mount-sinai', label: 'Mt. Sinai' });
    } else if (GOSPEL_BOOKS.has(b)) {
      pins.push({ id: 'loc-galilee', label: 'Sea of Galilee' });
      pins.push({ id: 'loc-jerusalem', label: 'Jerusalem' });
    } else {
      pins.push({ id: 'loc-jerusalem', label: 'Jerusalem' });
    }
  }

  return { era, mapPins: pins };
}
