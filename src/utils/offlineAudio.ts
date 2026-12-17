const OFFLINE_AUDIO_CACHE = 'selah-offline-audio-v1';

export const KJV_AUDIO_BASE_URL = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev/kjv';
export const R2_AUDIO_BASE_URL = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev';
export const KJV_TIMINGS_BASE_URL = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev/kjv-timings';

const TRANSLATION_AUDIO_FOLDER: Record<string, string> = {
  KJV: 'kjv',
  TGL: 'tgl',
  LSG: 'lsg',
  RVR: 'rvr',
  KOR: 'kor',
  CUVS: 'cuvs',
  CUVT: 'cuvt',
  JPN: 'jpn',
  BLJ: 'blj',
  LUT: 'lut',
  RIV: 'riv',
  SYN: 'syn',
  SWH: 'swh',
  CEB: 'ceb',
};

const LANG_BIBLE_AUDIO_FOLDER: Record<string, string> = {
  tl: 'tgl',
  fr: 'lsg',
  es: 'rvr',
  ko: 'kor',
  'zh-CN': 'cuvs',
  'zh-TW': 'cuvt',
  ja: 'jpn',
  pt: 'blj',
  de: 'lut',
  it: 'riv',
  ru: 'syn',
  sw: 'swh',
  ceb: 'ceb',
};

export function hasStudioChapterAudio(translationMode?: string, lang?: string): boolean {
  if (translationMode && TRANSLATION_AUDIO_FOLDER[translationMode]) return true;
  if (lang && LANG_BIBLE_AUDIO_FOLDER[lang]) return true;
  return false;
}

export function getKjvChapterAudioUrl(chapterId: string): string {
  return `${KJV_AUDIO_BASE_URL}/${chapterId.toLowerCase()}.mp3`;
}

export function getChapterAudioUrl(
  chapterId: string,
  lang?: string,
  translationMode?: string,
): string {
  const transFolder = translationMode ? TRANSLATION_AUDIO_FOLDER[translationMode] : undefined;
  const langFolder = lang ? LANG_BIBLE_AUDIO_FOLDER[lang] : undefined;
  const folder = transFolder ?? langFolder;
  if (folder) {
    return `${R2_AUDIO_BASE_URL}/${folder}/${chapterId.toLowerCase()}.mp3`;
  }
  return getKjvChapterAudioUrl(chapterId);
}

export function getKjvChapterTimingsUrl(chapterId: string): string {
  return `${KJV_TIMINGS_BASE_URL}/${chapterId.toLowerCase()}.json`;
}

export async function isAudioCached(url: string): Promise<boolean> {
  if (typeof caches === 'undefined') return false;
  try {
    const cache = await caches.open(OFFLINE_AUDIO_CACHE);
    const match = await cache.match(url);
    return Boolean(match);
  } catch {
    return false;
  }
}

export async function cacheAudioUrl(url: string): Promise<boolean> {
  if (typeof caches === 'undefined') return false;
  try {
    const res = await fetch(url, { mode: 'cors' });
    if (!res.ok) return false;
    const cache = await caches.open(OFFLINE_AUDIO_CACHE);
    await cache.put(url, res);
    return true;
  } catch {
    return false;
  }
}

export async function uncacheAudioUrl(url: string): Promise<void> {
  if (typeof caches === 'undefined') return;
  try {
    const cache = await caches.open(OFFLINE_AUDIO_CACHE);
    await cache.delete(url);
  } catch {
    // ignore cache errors
  }
}

export async function resolvePlayableAudioUrl(
  url: string,
): Promise<{ src: string; revoke?: () => void }> {
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(OFFLINE_AUDIO_CACHE);
      const cached = await cache.match(url);
      if (cached) {
        const blob = await cached.blob();
        const objectUrl = URL.createObjectURL(blob);
        return {
          src: objectUrl,
          revoke: () => URL.revokeObjectURL(objectUrl),
        };
      }
    } catch {
      // fall back to network url
    }
  }
  return { src: url };
}
