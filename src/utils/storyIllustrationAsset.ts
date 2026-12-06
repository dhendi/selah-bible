import { SEED_ENTITIES } from '../data/seedEntities';
import { resolveEntityAsset } from './entityAsset';
import { getPortraitAsset } from './portraitAsset';

const ILLUSTRATION_URL_MAP: Record<string, { src: string; alt: string }> = {
  'ill-creation': {
    src: '/images/gen-01.webp',
    alt: 'Creation: Cosmic Dawn and New Earth',
  },
  'ill-desert-manna': {
    src: '/images/exo-16.webp',
    alt: 'Exodus 16: The Provision of Manna in the Wilderness',
  },
  'ill-ruth-naomi': {
    src: '/images/ruth-naomi.webp',
    alt: 'Ruth and Naomi walking toward Bethlehem',
  },
  'ill-peace-pastures': {
    src: '/images/peace-pastures.webp',
    alt: 'Peaceful green pastures and still waters',
  },
  'ill-wisdom-scroll': {
    src: '/images/wisdom-scroll.webp',
    alt: 'Unrolled ancient parchment scroll with inkwell, reed pen, and olive branch',
  },
  'ill-courage-light': {
    src: '/images/courage-light.webp',
    alt: 'Lit terracotta clay oil lamp resting beside a sunlit Judean foothill path',
  },
};

function resolveChapterAsset(key: string): { src: string; alt: string } | undefined {
  const genMatch = /^ill-gen-(\d+)$/.exec(key);
  if (genMatch) {
    const ch = Number(genMatch[1]);
    if (ch >= 1 && ch <= 50) {
      return {
        src: `/images/gen-${String(ch).padStart(2, '0')}.webp`,
        alt: `Genesis ${ch} illustration`,
      };
    }
  }
  const exoMatch = /^ill-exo-(\d+)$/.exec(key);
  if (exoMatch) {
    const ch = Number(exoMatch[1]);
    if (ch >= 1 && ch <= 40) {
      return {
        src: `/images/exo-${String(ch).padStart(2, '0')}.webp`,
        alt: `Exodus ${ch} illustration`,
      };
    }
  }
  const levMatch = /^ill-lev-(\d+)$/.exec(key);
  if (levMatch) {
    const ch = Number(levMatch[1]);
    if (ch >= 1 && ch <= 27) {
      return {
        src: `/images/lev-${String(ch).padStart(2, '0')}.webp`,
        alt: `Leviticus ${ch} illustration`,
      };
    }
  }
  const numMatch = /^ill-num-(\d+)$/.exec(key);
  if (numMatch) {
    const ch = Number(numMatch[1]);
    if (ch >= 1 && ch <= 36) {
      return {
        src: `/images/num-${String(ch).padStart(2, '0')}.webp`,
        alt: `Numbers ${ch} illustration`,
      };
    }
  }
  const deuMatch = /^ill-deu-(\d+)$/.exec(key);
  if (deuMatch) {
    const ch = Number(deuMatch[1]);
    if (ch >= 1 && ch <= 34) {
      return {
        src: `/images/deu-${String(ch).padStart(2, '0')}.webp`,
        alt: `Deuteronomy ${ch} illustration`,
      };
    }
  }
  const josMatch = /^ill-jos-(\d+)$/.exec(key);
  if (josMatch) {
    const ch = Number(josMatch[1]);
    if (ch >= 1 && ch <= 24) {
      return {
        src: `/images/jos-${String(ch).padStart(2, '0')}.webp`,
        alt: `Joshua ${ch} illustration`,
      };
    }
  }
  const jdgMatch = /^ill-jdg-(\d+)$/.exec(key);
  if (jdgMatch) {
    const ch = Number(jdgMatch[1]);
    if (ch >= 1 && ch <= 21) {
      return {
        src: `/images/jdg-${String(ch).padStart(2, '0')}.webp`,
        alt: `Judges ${ch} illustration`,
      };
    }
  }
  const rutMatch = /^ill-rut-(\d+)$/.exec(key);
  if (rutMatch) {
    const ch = Number(rutMatch[1]);
    if (ch >= 1 && ch <= 4) {
      return {
        src: `/images/rut-${String(ch).padStart(2, '0')}.webp`,
        alt: `Ruth ${ch} illustration`,
      };
    }
  }
  const firstSamMatch = /^ill-1sa-(\d+)$/.exec(key);
  if (firstSamMatch) {
    const ch = Number(firstSamMatch[1]);
    if (ch >= 1 && ch <= 31) {
      return {
        src: `/images/1sa-${String(ch).padStart(2, '0')}.webp`,
        alt: `1 Samuel ${ch} illustration`,
      };
    }
  }
  const secondSamMatch = /^ill-2sa-(\d+)$/.exec(key);
  if (secondSamMatch) {
    const ch = Number(secondSamMatch[1]);
    if (ch >= 1 && ch <= 24) {
      return {
        src: `/images/2sa-${String(ch).padStart(2, '0')}.webp`,
        alt: `2 Samuel ${ch} illustration`,
      };
    }
  }
  const firstKingsMatch = /^ill-1ki-(\d+)$/.exec(key);
  if (firstKingsMatch) {
    const ch = Number(firstKingsMatch[1]);
    if (ch >= 1 && ch <= 22) {
      return {
        src: `/images/1ki-${String(ch).padStart(2, '0')}.webp`,
        alt: `1 Kings ${ch} illustration`,
      };
    }
  }
  const secondKingsMatch = /^ill-2ki-(\d+)$/.exec(key);
  if (secondKingsMatch) {
    const ch = Number(secondKingsMatch[1]);
    if (ch >= 1 && ch <= 25) {
      return {
        src: `/images/2ki-${String(ch).padStart(2, '0')}.webp`,
        alt: `2 Kings ${ch} illustration`,
      };
    }
  }
  const firstChroniclesMatch = /^ill-1ch-(\d+)$/.exec(key);
  if (firstChroniclesMatch) {
    const ch = Number(firstChroniclesMatch[1]);
    if (ch >= 1 && ch <= 29) {
      return {
        src: `/images/1ch-${String(ch).padStart(2, '0')}.webp`,
        alt: `1 Chronicles ${ch} illustration`,
      };
    }
  }
  const secondChroniclesMatch = /^ill-2ch-(\d+)$/.exec(key);
  if (secondChroniclesMatch) {
    const ch = Number(secondChroniclesMatch[1]);
    if (ch >= 1 && ch <= 36) {
      return {
        src: `/images/2ch-${String(ch).padStart(2, '0')}.webp`,
        alt: `2 Chronicles ${ch} illustration`,
      };
    }
  }
  const ezraMatch = /^ill-ezr-(\d+)$/.exec(key);
  if (ezraMatch) {
    const ch = Number(ezraMatch[1]);
    if (ch >= 1 && ch <= 10) {
      return {
        src: `/images/ezr-${String(ch).padStart(2, '0')}.webp`,
        alt: `Ezra ${ch} illustration`,
      };
    }
  }
  const nehemiahMatch = /^ill-neh-(\d+)$/.exec(key);
  if (nehemiahMatch) {
    const ch = Number(nehemiahMatch[1]);
    if (ch >= 1 && ch <= 13) {
      return {
        src: `/images/neh-${String(ch).padStart(2, '0')}.webp`,
        alt: `Nehemiah ${ch} illustration`,
      };
    }
  }
  const estherMatch = /^ill-est-(\d+)$/.exec(key);
  if (estherMatch) {
    const ch = Number(estherMatch[1]);
    if (ch >= 1 && ch <= 10) {
      return {
        src: `/images/est-${String(ch).padStart(2, '0')}.webp`,
        alt: `Esther ${ch} illustration`,
      };
    }
  }
  const jobMatch = /^ill-job-(\d+)$/.exec(key);
  if (jobMatch) {
    const ch = Number(jobMatch[1]);
    if (ch >= 1 && ch <= 42) {
      return {
        src: `/images/job-${String(ch).padStart(2, '0')}.webp`,
        alt: `Job ${ch} illustration`,
      };
    }
  }
  const psalmsMatch = /^ill-psa-(\d+)$/.exec(key);
  if (psalmsMatch) {
    const ch = Number(psalmsMatch[1]);
    if (ch >= 1 && ch <= 150) {
      return {
        src: `/images/psa-${String(ch).padStart(3, '0')}.webp`,
        alt: `Psalm ${ch} illustration`,
      };
    }
  }
  const proverbsMatch = /^ill-pro-(\d+)$/.exec(key);
  if (proverbsMatch) {
    const ch = Number(proverbsMatch[1]);
    if (ch >= 1 && ch <= 31) {
      return {
        src: `/images/pro-${String(ch).padStart(2, '0')}.webp`,
        alt: `Proverbs ${ch} illustration`,
      };
    }
  }
  const eccMatch = /^ill-ecc-(\d+)$/.exec(key);
  if (eccMatch) {
    const ch = Number(eccMatch[1]);
    if (ch >= 1 && ch <= 12) {
      return {
        src: `/images/ecc-${String(ch).padStart(2, '0')}.webp`,
        alt: `Ecclesiastes ${ch} illustration`,
      };
    }
  }
  const sngMatch = /^ill-sng-(\d+)$/.exec(key);
  if (sngMatch) {
    const ch = Number(sngMatch[1]);
    if (ch >= 1 && ch <= 8) {
      return {
        src: `/images/sng-${String(ch).padStart(2, '0')}.webp`,
        alt: `Song of Solomon ${ch} illustration`,
      };
    }
  }
  const isaMatch = /^ill-isa-(\d+)$/.exec(key);
  if (isaMatch) {
    const ch = Number(isaMatch[1]);
    if (ch >= 1 && ch <= 66) {
      return {
        src: `/images/isa-${String(ch).padStart(2, '0')}.webp`,
        alt: `Isaiah ${ch} illustration`,
      };
    }
  }
  const jerMatch = /^ill-jer-(\d+)$/.exec(key);
  if (jerMatch) {
    const ch = Number(jerMatch[1]);
    if (ch >= 1 && ch <= 52) {
      return {
        src: `/images/jer-${String(ch).padStart(2, '0')}.webp`,
        alt: `Jeremiah ${ch} illustration`,
      };
    }
  }
  const lamMatch = /^ill-lam-(\d+)$/.exec(key);
  if (lamMatch) {
    const ch = Number(lamMatch[1]);
    if (ch >= 1 && ch <= 5) {
      return {
        src: `/images/lam-${String(ch).padStart(2, '0')}.webp`,
        alt: `Lamentations ${ch} illustration`,
      };
    }
  }
  const ezkMatch = /^ill-ezk-(\d+)$/.exec(key);
  if (ezkMatch) {
    const ch = Number(ezkMatch[1]);
    if (ch >= 1 && ch <= 48) {
      return {
        src: `/images/ezk-${String(ch).padStart(2, '0')}.webp`,
        alt: `Ezekiel ${ch} illustration`,
      };
    }
  }
  const danielMatch = /^ill-dan-(\d+)$/.exec(key);
  if (danielMatch) {
    const ch = Number(danielMatch[1]);
    if (ch >= 1 && ch <= 12) {
      return {
        src: `/images/dan-${String(ch).padStart(2, '0')}.webp`,
        alt: `Daniel ${ch} illustration`,
      };
    }
  }
  const hoseaMatch = /^ill-hos-(\d+)$/.exec(key);
  if (hoseaMatch) {
    const ch = Number(hoseaMatch[1]);
    if (ch >= 1 && ch <= 14) {
      return {
        src: `/images/hos-${String(ch).padStart(2, '0')}.webp`,
        alt: `Hosea ${ch} illustration`,
      };
    }
  }
  const joelMatch = /^ill-jol-(\d+)$/.exec(key);
  if (joelMatch) {
    const ch = Number(joelMatch[1]);
    if (ch >= 1 && ch <= 3) {
      return {
        src: `/images/jol-${String(ch).padStart(2, '0')}.webp`,
        alt: `Joel ${ch} illustration`,
      };
    }
  }
  const amosMatch = /^ill-amo-(\d+)$/.exec(key);
  if (amosMatch) {
    const ch = Number(amosMatch[1]);
    if (ch >= 1 && ch <= 9) {
      return {
        src: `/images/amo-${String(ch).padStart(2, '0')}.webp`,
        alt: `Amos ${ch} illustration`,
      };
    }
  }
  const obaMatch = /^ill-oba-(\d+)$/.exec(key);
  if (obaMatch) {
    const ch = Number(obaMatch[1]);
    if (ch === 1) {
      return {
        src: `/images/oba-${String(ch).padStart(2, '0')}.webp`,
        alt: `Obadiah ${ch} illustration`,
      };
    }
  }
  const jonMatch = /^ill-jon-(\d+)$/.exec(key);
  if (jonMatch) {
    const ch = Number(jonMatch[1]);
    if (ch >= 1 && ch <= 4) {
      return {
        src: `/images/jon-${String(ch).padStart(2, '0')}.webp`,
        alt: `Jonah ${ch} illustration`,
      };
    }
  }
  const micMatch = /^ill-mic-(\d+)$/.exec(key);
  if (micMatch) {
    const ch = Number(micMatch[1]);
    if (ch >= 1 && ch <= 7) {
      return {
        src: `/images/mic-${String(ch).padStart(2, '0')}.webp`,
        alt: `Micah ${ch} illustration`,
      };
    }
  }
  const namMatch = /^ill-nam-(\d+)$/.exec(key);
  if (namMatch) {
    const ch = Number(namMatch[1]);
    if (ch >= 1 && ch <= 3) {
      return {
        src: `/images/nam-${String(ch).padStart(2, '0')}.webp`,
        alt: `Nahum ${ch} illustration`,
      };
    }
  }
  const habMatch = /^ill-hab-(\d+)$/.exec(key);
  if (habMatch) {
    const ch = Number(habMatch[1]);
    if (ch >= 1 && ch <= 3) {
      return {
        src: `/images/hab-${String(ch).padStart(2, '0')}.webp`,
        alt: `Habakkuk ${ch} illustration`,
      };
    }
  }
  const zepMatch = /^ill-zep-(\d+)$/.exec(key);
  if (zepMatch) {
    const ch = Number(zepMatch[1]);
    if (ch >= 1 && ch <= 3) {
      return {
        src: `/images/zep-${String(ch).padStart(2, '0')}.webp`,
        alt: `Zephaniah ${ch} illustration`,
      };
    }
  }
  const hagMatch = /^ill-hag-(\d+)$/.exec(key);
  if (hagMatch) {
    const ch = Number(hagMatch[1]);
    if (ch >= 1 && ch <= 2) {
      return {
        src: `/images/hag-${String(ch).padStart(2, '0')}.webp`,
        alt: `Haggai ${ch} illustration`,
      };
    }
  }
  const zecMatch = /^ill-zec-(\d+)$/.exec(key);
  if (zecMatch) {
    const ch = Number(zecMatch[1]);
    if (ch >= 1 && ch <= 14) {
      return {
        src: `/images/zec-${String(ch).padStart(2, '0')}.webp`,
        alt: `Zechariah ${ch} illustration`,
      };
    }
  }
  const malMatch = /^ill-mal-(\d+)$/.exec(key);
  if (malMatch) {
    const ch = Number(malMatch[1]);
    if (ch >= 1 && ch <= 4) {
      return {
        src: `/images/mal-${String(ch).padStart(2, '0')}.webp`,
        alt: `Malachi ${ch} illustration`,
      };
    }
  }
  const matMatch = /^ill-mat-(\d+)$/.exec(key);
  if (matMatch) {
    const ch = Number(matMatch[1]);
    if (ch >= 1 && ch <= 28) {
      return {
        src: `/images/mat-${String(ch).padStart(2, '0')}.webp`,
        alt: `Matthew ${ch} illustration`,
      };
    }
  }
  const mrkMatch = /^ill-mrk-(\d+)$/.exec(key);
  if (mrkMatch) {
    const ch = Number(mrkMatch[1]);
    if (ch >= 1 && ch <= 16) {
      return {
        src: `/images/mrk-${String(ch).padStart(2, '0')}.webp`,
        alt: `Mark ${ch} illustration`,
      };
    }
  }
  const lukMatch = /^ill-luk-(\d+)$/.exec(key);
  if (lukMatch) {
    const ch = Number(lukMatch[1]);
    if (ch >= 1 && ch <= 24) {
      return {
        src: `/images/luk-${String(ch).padStart(2, '0')}.webp`,
        alt: `Luke ${ch} illustration`,
      };
    }
  }
  const jhnMatch = /^ill-jhn-(\d+)$/.exec(key);
  if (jhnMatch) {
    const ch = Number(jhnMatch[1]);
    if (ch >= 1 && ch <= 21) {
      return {
        src: `/images/jhn-${String(ch).padStart(2, '0')}.webp`,
        alt: `John ${ch} illustration`,
      };
    }
  }
  const actMatch = /^ill-act-(\d+)$/.exec(key);
  if (actMatch) {
    const ch = Number(actMatch[1]);
    if (ch >= 1 && ch <= 28) {
      return {
        src: `/images/act-${String(ch).padStart(2, '0')}.webp`,
        alt: `Acts ${ch} illustration`,
      };
    }
  }
  const romMatch = /^ill-rom-(\d+)$/.exec(key);
  if (romMatch) {
    const ch = Number(romMatch[1]);
    if (ch >= 1 && ch <= 16) {
      return {
        src: `/images/rom-${String(ch).padStart(2, '0')}.webp`,
        alt: `Romans ${ch} illustration`,
      };
    }
  }
  const cor1Match = /^ill-1co-(\d+)$/.exec(key);
  if (cor1Match) {
    const ch = Number(cor1Match[1]);
    if (ch >= 1 && ch <= 16) {
      return {
        src: `/images/1co-${String(ch).padStart(2, '0')}.webp`,
        alt: `1 Corinthians ${ch} illustration`,
      };
    }
  }
  const cor2Match = /^ill-2co-(\d+)$/.exec(key);
  if (cor2Match) {
    const ch = Number(cor2Match[1]);
    if (ch >= 1 && ch <= 13) {
      return {
        src: `/images/2co-${String(ch).padStart(2, '0')}.webp`,
        alt: `2 Corinthians ${ch} illustration`,
      };
    }
  }
  const galMatch = /^ill-gal-(\d+)$/.exec(key);
  if (galMatch) {
    const ch = Number(galMatch[1]);
    if (ch >= 1 && ch <= 6) {
      return {
        src: `/images/gal-${String(ch).padStart(2, '0')}.webp`,
        alt: `Galatians ${ch} illustration`,
      };
    }
  }
  const ephMatch = /^ill-eph-(\d+)$/.exec(key);
  if (ephMatch) {
    const ch = Number(ephMatch[1]);
    if (ch >= 1 && ch <= 6) {
      return {
        src: `/images/eph-${String(ch).padStart(2, '0')}.webp`,
        alt: `Ephesians ${ch} illustration`,
      };
    }
  }
  const phpMatch = /^ill-php-(\d+)$/.exec(key);
  if (phpMatch) {
    const ch = Number(phpMatch[1]);
    if (ch >= 1 && ch <= 4) {
      return {
        src: `/images/php-${String(ch).padStart(2, '0')}.webp`,
        alt: `Philippians ${ch} illustration`,
      };
    }
  }
  const colMatch = /^ill-col-(\d+)$/.exec(key);
  if (colMatch) {
    const ch = Number(colMatch[1]);
    if (ch >= 1 && ch <= 4) {
      return {
        src: `/images/col-${String(ch).padStart(2, '0')}.webp`,
        alt: `Colossians ${ch} illustration`,
      };
    }
  }
  const th1Match = /^ill-1th-(\d+)$/.exec(key);
  if (th1Match) {
    const ch = Number(th1Match[1]);
    if (ch >= 1 && ch <= 5) {
      return {
        src: `/images/1th-${String(ch).padStart(2, '0')}.webp`,
        alt: `1 Thessalonians ${ch} illustration`,
      };
    }
  }
  const th2Match = /^ill-2th-(\d+)$/.exec(key);
  if (th2Match) {
    const ch = Number(th2Match[1]);
    if (ch >= 1 && ch <= 3) {
      return {
        src: `/images/2th-${String(ch).padStart(2, '0')}.webp`,
        alt: `2 Thessalonians ${ch} illustration`,
      };
    }
  }
  const tim1Match = /^ill-1ti-(\d+)$/.exec(key);
  if (tim1Match) {
    const ch = Number(tim1Match[1]);
    if (ch >= 1 && ch <= 6) {
      return {
        src: `/images/1ti-${String(ch).padStart(2, '0')}.webp`,
        alt: `1 Timothy ${ch} illustration`,
      };
    }
  }
  const tim2Match = /^ill-2ti-(\d+)$/.exec(key);
  if (tim2Match) {
    const ch = Number(tim2Match[1]);
    if (ch >= 1 && ch <= 4) {
      return {
        src: `/images/2ti-${String(ch).padStart(2, '0')}.webp`,
        alt: `2 Timothy ${ch} illustration`,
      };
    }
  }
  const titMatch = /^ill-tit-(\d+)$/.exec(key);
  if (titMatch) {
    const ch = Number(titMatch[1]);
    if (ch >= 1 && ch <= 3) {
      return {
        src: `/images/tit-${String(ch).padStart(2, '0')}.webp`,
        alt: `Titus ${ch} illustration`,
      };
    }
  }
  const phmMatch = /^ill-phm-(\d+)$/.exec(key);
  if (phmMatch) {
    const ch = Number(phmMatch[1]);
    if (ch === 1) {
      return {
        src: `/images/phm-01.webp`,
        alt: `Philemon 1 illustration`,
      };
    }
  }
  const hebMatch = /^ill-heb-(\d+)$/.exec(key);
  if (hebMatch) {
    const ch = Number(hebMatch[1]);
    if (ch >= 1 && ch <= 13) {
      return {
        src: `/images/heb-${String(ch).padStart(2, '0')}.webp`,
        alt: `Hebrews ${ch} illustration`,
      };
    }
  }
  const jasMatch = /^ill-jas-(\d+)$/.exec(key);
  if (jasMatch) {
    const ch = Number(jasMatch[1]);
    if (ch >= 1 && ch <= 5) {
      return {
        src: `/images/jas-${String(ch).padStart(2, '0')}.webp`,
        alt: `James ${ch} illustration`,
      };
    }
  }
  const pet1Match = /^ill-1pe-(\d+)$/.exec(key);
  if (pet1Match) {
    const ch = Number(pet1Match[1]);
    if (ch >= 1 && ch <= 5) {
      return {
        src: `/images/1pe-${String(ch).padStart(2, '0')}.webp`,
        alt: `1 Peter ${ch} illustration`,
      };
    }
  }
  const pet2Match = /^ill-2pe-(\d+)$/.exec(key);
  if (pet2Match) {
    const ch = Number(pet2Match[1]);
    if (ch >= 1 && ch <= 3) {
      return {
        src: `/images/2pe-${String(ch).padStart(2, '0')}.webp`,
        alt: `2 Peter ${ch} illustration`,
      };
    }
  }
  const jn1Match = /^ill-1jn-(\d+)$/.exec(key);
  if (jn1Match) {
    const ch = Number(jn1Match[1]);
    if (ch >= 1 && ch <= 5) {
      return {
        src: `/images/1jn-${String(ch).padStart(2, '0')}.webp`,
        alt: `1 John ${ch} illustration`,
      };
    }
  }
  const jn2Match = /^ill-2jn-(\d+)$/.exec(key);
  if (jn2Match && Number(jn2Match[1]) === 1) {
    return {
      src: `/images/2jn-01.webp`,
      alt: `2 John 1 illustration`,
    };
  }
  const jn3Match = /^ill-3jn-(\d+)$/.exec(key);
  if (jn3Match && Number(jn3Match[1]) === 1) {
    return {
      src: `/images/3jn-01.webp`,
      alt: `3 John 1 illustration`,
    };
  }
  const judMatch = /^ill-jud-(\d+)$/.exec(key);
  if (judMatch && Number(judMatch[1]) === 1) {
    return {
      src: `/images/jud-01.webp`,
      alt: `Jude 1 illustration`,
    };
  }
  const revMatch = /^ill-rev-(\d+)$/.exec(key);
  if (revMatch) {
    const ch = Number(revMatch[1]);
    if (ch >= 1 && ch <= 22) {
      return {
        src: `/images/rev-${String(ch).padStart(2, '0')}.webp`,
        alt: `Revelation ${ch} illustration`,
      };
    }
  }
  return undefined;
}

export function resolveStoryIllustrationAsset(
  illustrationId?: string,
  themeType?: string
): { src: string; alt: string; isPortrait?: boolean } {
  const key = illustrationId || themeType || 'ill-creation';

  if (key.startsWith('entity:')) {
    const entity = SEED_ENTITIES[key.slice('entity:'.length)];
    if (entity) {
      return resolveEntityAsset({
        type: entity.type,
        iconSlug: entity.iconSlug,
        entityId: entity.id,
        characterId: entity.characterId,
        title: entity.title,
      });
    }
  }

  if (key.startsWith('portrait-')) {
    const portrait = getPortraitAsset(key);
    if (portrait) {
      return { ...portrait, isPortrait: true };
    }
  }

  if (key.startsWith('story-')) {
    const coverMap: Record<string, { src: string; alt: string }> = {
      'story-noah-flood': { src: '/images/stories/noah-2.webp', alt: 'Noah and the Great Flood' },
      'story-david-goliath': { src: '/images/stories/david-goliath-4.webp', alt: 'David and Goliath' },
      'story-daniel-lions': { src: '/images/stories/daniel-lions-4.webp', alt: 'Daniel in the Lions Den' },
      'story-good-samaritan': { src: '/images/stories/good-samaritan-4.webp', alt: 'The Good Samaritan' },
      'story-prodigal-son': { src: '/images/stories/prodigal-son-4.webp', alt: 'The Prodigal Son' },
      'story-red-sea': { src: '/images/stories/red-sea-4.webp', alt: 'Moses and the Crossing of the Red Sea' },
      'story-jonah-fish': { src: '/images/stories/jonah-3.webp', alt: 'Jonah and the Great Fish' },
      'story-queen-esther': { src: '/images/stories/esther-4.webp', alt: 'Queen Esthers Courage' },
      'story-feeding-5000': { src: '/images/stories/feeding-5000-2.webp', alt: 'Feeding the Five Thousand' },
      'story-parable-sower': { src: '/images/stories/sower-6.webp', alt: 'The Parable of the Sower' },
      'story-joseph-coat': { src: '/images/stories/joseph-1.webp', alt: 'Joseph and His Coat of Many Colors' },
      'story-ruth-naomi': { src: '/images/stories/ruth-2.webp', alt: 'Ruth and Naomi' },
      'story-walks-water': { src: '/images/stories/walks-water-2.webp', alt: 'Jesus Walks on Water' },
      'story-lost-sheep': { src: '/images/stories/lost-sheep-4.webp', alt: 'The Lost Sheep and the Good Shepherd' },
      'story-first-christmas': { src: '/images/stories/christmas-2.webp', alt: 'The First Christmas: Birth of Jesus' },
      'story-fiery-furnace': { src: '/images/stories/fiery-furnace-5.webp', alt: 'The Fiery Furnace' },
      'story-zacchaeus': { src: '/images/stories/zacchaeus-3.webp', alt: 'Zacchaeus Climbs the Sycamore' },
      'story-paul-silas': { src: '/images/stories/paul-silas-2.webp', alt: 'Paul and Silas Sing in Prison' },
      'story-wedding-cana': { src: '/images/stories/wedding-cana-4.webp', alt: 'The Wedding at Cana' },
      'story-jericho-walls': { src: '/images/stories/jericho-walls-3.webp', alt: 'Joshua and the Walls of Jericho' },
      'story-solomon-wisdom': { src: '/images/stories/solomon-wisdom-4.webp', alt: 'Solomon Asks for Wisdom' },
      'story-elijah-carmel': { src: '/images/stories/elijah-carmel-4.webp', alt: 'Elijah on Mount Carmel' },
      'story-abraham-stars': { src: '/images/stories/abraham-stars-3.webp', alt: 'Abraham and the Starry Sky' },
      'story-road-emmaus': { src: '/images/stories/emmaus-1.webp', alt: 'The Road to Emmaus' },
      'story-creation-eden': { src: '/images/stories/creation-eden-5.webp', alt: 'Creation and the Garden of Eden' },
      'story-burning-bush': { src: '/images/stories/burning-bush-2.webp', alt: 'Moses and the Burning Bush' },
      'story-empty-tomb': { src: '/images/stories/empty-tomb-1.webp', alt: 'The Empty Tomb and Resurrection Morning' },
      'story-pentecost': { src: '/images/stories/pentecost-2.webp', alt: 'Pentecost: Wind and Tongues of Fire' },
      'story-mount-sinai': { src: '/images/stories/sinai-3.webp', alt: 'Mount Sinai and the Ten Commandments' },
      'story-lazarus-raised': { src: '/images/stories/lazarus-5.webp', alt: 'Lazarus: Come Out!' },
      'story-sermon-mount': { src: '/images/stories/sermon-mount-1.webp', alt: 'The Sermon on the Mount' },
      'story-baptism-temptation': { src: '/images/stories/baptism-jesus-1.webp', alt: 'Baptism of Jesus and Wilderness Temptation' },
      'story-calling-disciples': { src: '/images/stories/calling-disciples-1.webp', alt: 'Calling the First Disciples' },
      'story-calms-storm': { src: '/images/stories/calms-storm-1.webp', alt: 'Jesus Calms the Storm' },
      'story-transfiguration': { src: '/images/stories/transfiguration-1.webp', alt: 'The Transfiguration' },
      'story-palm-sunday': { src: '/images/stories/palm-sunday-1.webp', alt: 'Palm Sunday: The Triumphal Entry' },
      'story-last-supper': { src: '/images/stories/last-supper-1.webp', alt: 'The Last Supper and Foot Washing' },
      'story-gethsemane': { src: '/images/stories/gethsemane-1.webp', alt: 'Gethsemane: Prayer and Betrayal' },
      'story-the-cross': { src: '/images/stories/the-cross-1.webp', alt: 'The Cross and It Is Finished' },
      'story-ascension': { src: '/images/stories/ascension-1.webp', alt: 'The Ascension' },
      'story-temptation-wilderness': { src: '/images/stories/temptation-wilderness-1.webp', alt: 'Temptation in the Wilderness: 40 Days' },
      'story-nicodemus': { src: '/images/stories/nicodemus-1.webp', alt: 'Nicodemus Visits Jesus at Night' },
      'story-woman-well': { src: '/images/stories/woman-well-1.webp', alt: 'The Woman at the Well' },
      'story-paralytic-roof': { src: '/images/stories/paralytic-roof-1.webp', alt: 'Healing the Paralytic Lowered Through the Roof' },
      'story-jairus-daughter': { src: '/images/stories/jairus-daughter-1.webp', alt: "Jairus' Daughter and the Woman in the Crowd" },
      'story-centurion-faith': { src: '/images/stories/centurion-faith-1.webp', alt: "The Centurion's Faith" },
      'story-clears-temple': { src: '/images/stories/clears-temple-1.webp', alt: 'Jesus Clears the Temple' },
      'story-mary-martha': { src: '/images/stories/mary-martha-1.webp', alt: 'Mary and Martha: Choosing the Better Part' },
      'story-ten-lepers': { src: '/images/stories/ten-lepers-1.webp', alt: 'Ten Lepers Healed: One Returns' },
      'story-blind-bartimaeus': { src: '/images/stories/bartimaeus-1.webp', alt: 'Blind Bartimaeus Receives Sight' },
      'story-peter-restored': { src: '/images/stories/peter-restored-1.webp', alt: 'Breakfast by the Sea & Peter Restored' },
      'story-doubting-thomas': { src: '/images/stories/doubting-thomas-1.webp', alt: 'Thomas Sees and Believes' },
      'story-saul-damascus': { src: '/images/stories/saul-damascus-1.webp', alt: 'Saul on the Road to Damascus' },
      'story-philip-ethiopian': { src: '/images/stories/philip-ethiopian-1.webp', alt: 'Philip and the Ethiopian Official' },
      'story-stephen-faith': { src: '/images/stories/stephen-faith-1.webp', alt: 'Stephen: Full of Grace and Courage' },
      'story-peter-cornelius': { src: '/images/stories/peter-cornelius-1.webp', alt: "Peter's Vision & Cornelius" },
      'story-peter-prison-escape': { src: '/images/stories/peter-prison-1.webp', alt: "Peter's Escape from Prison" },
      'story-paul-shipwreck': { src: '/images/stories/paul-shipwreck-1.webp', alt: "Paul's Shipwreck on Malta" },
      'story-new-jerusalem': { src: '/images/stories/new-jerusalem-1.webp', alt: 'New Heaven & New Earth' },
      'story-jacob-ladder': { src: '/images/stories/jacob-ladder-1.webp', alt: "Jacob's Ladder & New Name" },
      'story-baby-moses': { src: '/images/stories/baby-moses-1.webp', alt: 'Baby Moses in the Basket' },
      'story-gideon-300': { src: '/images/stories/gideon-300-1.webp', alt: "Gideon's 300 Men" },
      'story-samuel-voice': { src: '/images/stories/samuel-voice-1.webp', alt: "Samuel Hears God's Voice" },
      'story-naaman-jordan': { src: '/images/stories/naaman-jordan-1.webp', alt: 'Naaman Healed in the Jordan' },
      'story-nehemiah-walls': { src: '/images/stories/nehemiah-walls-1.webp', alt: 'Nehemiah Rebuilds the Walls' },
      'story-job-faith': { src: '/images/stories/job-faith-1.webp', alt: "Job's Faith Through the Storm" },
      'story-parable-talents': { src: '/images/stories/talents-1.webp', alt: 'The Parable of the Talents' },
      'story-mustard-pearl': { src: '/images/stories/mustard-pearl-1.webp', alt: 'The Mustard Seed & Great Pearl' },
      'story-unforgiving-servant': { src: '/images/stories/unforgiving-servant-1.webp', alt: 'The Unforgiving Servant' },
      'story-pharisee-tax-collector': { src: '/images/stories/pharisee-tax-1.webp', alt: 'The Pharisee & Tax Collector' },
      'story-ten-bridesmaids': { src: '/images/stories/ten-bridesmaids-1.webp', alt: 'The Ten Bridesmaids' },
      'story-workers-vineyard': { src: '/images/stories/workers-vineyard-1.webp', alt: 'The Workers in the Vineyard' },
      'story-rich-fool': { src: '/images/stories/rich-fool-1.webp', alt: 'The Rich Fool' },
      'story-lost-coin': { src: '/images/stories/lost-coin-1.webp', alt: 'The Lost Coin' },
      'story-persistent-widow': { src: '/images/stories/persistent-widow-1.webp', alt: 'The Persistent Widow' },
      'story-wise-foolish-builders': { src: '/images/stories/wise-builders-1.webp', alt: 'Wise & Foolish Builders' },
      'story-wheat-weeds': { src: '/images/stories/wheat-weeds-1.webp', alt: 'The Wheat & the Weeds' },
      'story-great-banquet': { src: '/images/stories/great-banquet-1.webp', alt: 'The Great Banquet' },
      'story-rich-man-lazarus': { src: '/images/stories/rich-lazarus-1.webp', alt: 'The Rich Man & Lazarus' },
      'story-shrewd-wedding-seats': { src: '/images/stories/lowest-seat-1.webp', alt: 'The Lowest Seat at the Feast' },
      'story-two-sons': { src: '/images/stories/two-sons-1.webp', alt: 'The Two Sons in the Vineyard' },
      'story-barren-fig-tree': { src: '/images/stories/fig-tree-1.webp', alt: 'The Barren Fig Tree' },
      'story-andrew-introducer': { src: '/images/stories/andrew-1.webp', alt: 'Andrew: Bringing People to Jesus' },
      'story-james-john-thunder': { src: '/images/stories/james-john-1.webp', alt: 'James & John: Sons of Thunder' },
      'story-matthew-table': { src: '/images/stories/matthew-1.webp', alt: 'Matthew: Tax Booth to Gospel' },
      'story-philip-nathanael': { src: '/images/stories/philip-nathanael-1.webp', alt: 'Philip & Nathanael: Come and See' },
      'story-simon-zealot-judas': { src: '/images/stories/twelve-disciples-1.webp', alt: 'Twelve Ordinary Friends Called' },
      'story-barnabas-encourager': { src: '/images/stories/barnabas-1.webp', alt: 'Barnabas: Son of Encouragement' },
      'story-tower-babel': { src: '/images/stories/tower-babel-1.webp', alt: 'The Tower of Babel' },
      'story-samson-strength': { src: '/images/stories/samson-1.webp', alt: 'Samson: Strength & Second Chance' },
      'story-david-jonathan': { src: '/images/stories/david-jonathan-1.webp', alt: 'David & Jonathan: True Friends' },
      'story-elisha-widow-oil': { src: '/images/stories/widow-oil-1.webp', alt: "Elisha & the Widow's Oil" },
      'story-king-josiah-scroll': { src: '/images/stories/josiah-1.webp', alt: "King Josiah Finds God's Book" },
      'story-shadrach-prayer-hezekiah': { src: '/images/stories/hezekiah-1.webp', alt: "Hezekiah's Prayer Before God" },
      'story-sarah-laughter': { src: '/images/stories/sarah-1.webp', alt: 'Sarah: From Waiting to Laughter' },
      'story-deborah-courage': { src: '/images/stories/deborah-1.webp', alt: 'Deborah: Judge & Song of Courage' },
      'story-hannah-prayer': { src: '/images/stories/hannah-1.webp', alt: "Hannah's Prayer & Promise" },
      'story-abigail-peacemaker': { src: '/images/stories/abigail-1.webp', alt: 'Abigail: Wise Peacemaker' },
      'story-mary-magdalene': { src: '/images/stories/mary-magdalene-1.webp', alt: 'Mary Magdalene: First Witness' },
      'story-lydia-priscilla': { src: '/images/stories/lydia-priscilla-1.webp', alt: 'Lydia & Priscilla: Open Homes' },
    };
    if (coverMap[key]) return coverMap[key];
  }

  if (key.startsWith('/images/')) {
    return {
      src: key,
      alt: 'Biblical illustration',
      isPortrait: key.includes('/portrait-'),
    };
  }

  const resolved = ILLUSTRATION_URL_MAP[key] || resolveChapterAsset(key);
  if (resolved) {
    return resolved;
  }

  if (key.includes('manna') || key.includes('exodus')) {
    return ILLUSTRATION_URL_MAP['ill-desert-manna'];
  }
  if (key.includes('ruth') || key.includes('naomi')) {
    return ILLUSTRATION_URL_MAP['ill-ruth-naomi'];
  }
  if (key.includes('pasture') || key.includes('peace')) {
    return ILLUSTRATION_URL_MAP['ill-peace-pastures'];
  }
  if (key.includes('scroll') || key.includes('wisdom')) {
    return ILLUSTRATION_URL_MAP['ill-wisdom-scroll'];
  }
  if (key.includes('courage') || key.includes('light')) {
    return ILLUSTRATION_URL_MAP['ill-courage-light'];
  }

  return ILLUSTRATION_URL_MAP['ill-creation'];
}

