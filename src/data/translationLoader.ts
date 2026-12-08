import { useEffect, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';
import { extractBookId, isBookSupported } from './bookLoader';

export type ExternalTranslationId =
  | 'BSB'
  | 'KJV'
  | 'ASV'
  | 'YLT'
  | 'DARBY'
  | 'BBE'
  | 'LSG'
  | 'CUVS'
  | 'CUVT'
  | 'TGL'
  | 'CEB'
  | 'KOR'
  | 'RVR'
  | 'BLJ'
  | 'LUT'
  | 'RIV'
  | 'SYN'
  | 'AYT'
  | 'VIE'
  | 'JPN'
  | 'SWH';
export type TranslationId = 'WEB' | ExternalTranslationId;

export interface TranslationMeta {
  id: TranslationId;
  shortLabel: string;
  fullName: string;
  language: string;
  description: string;
  license: string;
}

export const TRANSLATIONS: TranslationMeta[] = [
  {
    id: 'WEB',
    shortLabel: 'WEB',
    fullName: 'World English Bible',
    language: 'English',
    description: 'Modern public-domain English',
    license: 'Public Domain',
  },
  {
    id: 'BSB',
    shortLabel: 'BSB',
    fullName: 'Berean Standard Bible',
    language: 'English',
    description: 'Clear, modern scholarly translation',
    license: 'Public Domain (CC0)',
  },
  {
    id: 'KJV',
    shortLabel: 'KJV',
    fullName: 'King James Version',
    language: 'English',
    description: 'Classic 1769 English heritage text',
    license: 'Public Domain',
  },
  {
    id: 'ASV',
    shortLabel: 'ASV',
    fullName: 'American Standard Version',
    language: 'English',
    description: 'Literal 1901 classic translation',
    license: 'Public Domain',
  },
  {
    id: 'YLT',
    shortLabel: 'YLT',
    fullName: "Young's Literal Translation",
    language: 'English',
    description: 'Ultra-literal tense & word order',
    license: 'Public Domain',
  },
  {
    id: 'DARBY',
    shortLabel: 'Darby',
    fullName: 'Darby Translation',
    language: 'English',
    description: '1890 literal study translation',
    license: 'Public Domain',
  },
  {
    id: 'BBE',
    shortLabel: 'BBE',
    fullName: 'Bible in Basic English',
    language: 'English',
    description: 'Plain 1,000-word everyday English',
    license: 'Public Domain',
  },
  {
    id: 'TGL',
    shortLabel: 'Tagalog · ASD',
    fullName: 'Ang Salita ng Diyos',
    language: 'Tagalog',
    description: 'Malinaw at modernong salin sa Tagalog',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'CEB',
    shortLabel: 'Bisaya · OCB',
    fullName: 'Ang Pulong sa Dios',
    language: 'Bisaya / Cebuano',
    description: 'Tin-aw nga modernong hubad sa Sinugboanon',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'LSG',
    shortLabel: 'Français · LSG',
    fullName: 'Louis Segond 1910',
    language: 'French',
    description: 'Traduction française classique de référence',
    license: 'Public Domain',
  },
  {
    id: 'CUVS',
    shortLabel: '中文简体 · 和合本',
    fullName: '新标点和合本 (Simplified)',
    language: 'Chinese (Simplified)',
    description: '经典中文圣经译本（简体）',
    license: 'Public Domain',
  },
  {
    id: 'CUVT',
    shortLabel: '中文繁體 · 和合本',
    fullName: '新標點和合本 (Traditional)',
    language: 'Chinese (Traditional)',
    description: '經典中文聖經譯本（繁體）',
    license: 'Public Domain',
  },
  {
    id: 'KOR',
    shortLabel: '한국어 · 개역한글',
    fullName: '한국어 성경 (KRV)',
    language: 'Korean',
    description: '고전 한국어 성경 번역',
    license: 'Public Domain',
  },
  {
    id: 'RVR',
    shortLabel: 'Español · RVR1909',
    fullName: 'Reina Valera 1909',
    language: 'Spanish',
    description: 'Traducción clásica en español',
    license: 'Public Domain',
  },
  {
    id: 'BLJ',
    shortLabel: 'Português · BLJ',
    fullName: 'Bíblia Livre',
    language: 'Portuguese',
    description: 'Tradução aberta e clara em português',
    license: 'Public Domain (CC0)',
  },
  {
    id: 'LUT',
    shortLabel: 'Deutsch · Luther',
    fullName: 'Lutherbibel 1912',
    language: 'German',
    description: 'Klassische deutsche Übersetzung',
    license: 'Public Domain',
  },
  {
    id: 'RIV',
    shortLabel: 'Italiano · Riveduta',
    fullName: 'Bibbia Riveduta 1927',
    language: 'Italian',
    description: 'Traduzione italiana classica',
    license: 'Public Domain',
  },
  {
    id: 'SYN',
    shortLabel: 'Русский · Синод.',
    fullName: 'Синодальный перевод',
    language: 'Russian',
    description: 'Классический русский перевод',
    license: 'Public Domain',
  },
  {
    id: 'AYT',
    shortLabel: 'Indonesia · AYT',
    fullName: 'Alkitab Yang Terbuka',
    language: 'Indonesian',
    description: 'Terjemahan terbuka bahasa Indonesia',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'VIE',
    shortLabel: 'Tiếng Việt · 1934',
    fullName: 'Kinh Thánh 1934',
    language: 'Vietnamese',
    description: 'Bản dịch Kinh Thánh cổ điển',
    license: 'Public Domain',
  },
  {
    id: 'JPN',
    shortLabel: '日本語 · 口語訳',
    fullName: '口語訳聖書 (1955)',
    language: 'Japanese',
    description: '読みやすい日本語口語訳',
    license: 'Public Domain',
  },
  {
    id: 'SWH',
    shortLabel: 'Kiswahili · Neno',
    fullName: 'Bibilia Takatifu (Neno)',
    language: 'Swahili',
    description: 'Tafsiri ya Kiswahili iliyo wazi',
    license: 'CC BY-SA 4.0',
  },
];

export const EXTERNAL_TRANSLATIONS = TRANSLATIONS.filter(
  (t): t is TranslationMeta & { id: ExternalTranslationId } => t.id !== 'WEB'
);

export function getTranslationMeta(id: TranslationId): TranslationMeta {
  return TRANSLATIONS.find((t) => t.id === id) ?? TRANSLATIONS[0];
}

type BookChapters = Record<string, string[]>;

const cache: Record<string, BookChapters> = {};
const inFlight: Record<string, Promise<BookChapters>> = {};
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

function cacheKey(translation: ExternalTranslationId, bookId: string) {
  return `${translation}:${bookId}`;
}

const BIBLE_CDN_BASE =
  'https://pub-b521244d963e491aa70558f42bce419f.r2.dev/bibles';
const BIBLE_CACHE_NAME = 'selah-bibles-v1';

export async function loadTranslationBook(
  translation: ExternalTranslationId,
  bookId: string
): Promise<BookChapters> {
  if (!bookId || !isBookSupported(bookId)) return {};
  const key = cacheKey(translation, bookId);
  if (cache[key]) return cache[key];

  const existing = inFlight[key];
  if (existing) return existing;

  const folder = translation.toLowerCase();
  const cdnUrl = `${BIBLE_CDN_BASE}/${folder}/${bookId}.json`;
  const localUrl = assetUrl(`/bibles/${folder}/${bookId}.json`);

  const promise = (async (): Promise<BookChapters> => {
    try {
      const cacheApi = typeof caches !== 'undefined' ? await caches.open(BIBLE_CACHE_NAME).catch(() => null) : null;
      if (cacheApi) {
        const hit = await cacheApi.match(cdnUrl);
        if (hit?.ok) {
          const data = (await hit.json()) as BookChapters;
          cache[key] = data;
          delete inFlight[key];
          notifyListeners();
          return data;
        }
      }

      let res = await fetch(cdnUrl).catch(() => null);
      if (!res || !res.ok) {
        res = await fetch(localUrl).catch(() => null);
      }
      if (!res || !res.ok) {
        throw new Error(`Failed to load ${translation} ${bookId}`);
      }
      if (cacheApi) {
        void cacheApi.put(cdnUrl, res.clone()).catch(() => {});
      }
      const data = (await res.json()) as BookChapters;
      cache[key] = data;
      delete inFlight[key];
      notifyListeners();
      return data;
    } catch {
      delete inFlight[key];
      return {};
    }
  })();

  inFlight[key] = promise;
  return promise;
}

export function useTranslationChapter(
  translation: TranslationId,
  chapterOrVerseId: string,
  enabled: boolean
): {
  verses: string[] | undefined;
  isLoading: boolean;
} {
  const [, setVersion] = useState(0);
  const bookId = extractBookId(chapterOrVerseId);
  const chapKey = chapterOrVerseId.split(':')[0];
  const chapNum = chapKey.includes('-') ? chapKey.split('-')[1] : '1';
  const extId = translation === 'WEB' ? null : translation;

  useEffect(() => {
    if (!enabled || !extId || !bookId || !isBookSupported(bookId)) return;
    const listener = () => setVersion((v) => v + 1);
    listeners.add(listener);
    if (!cache[cacheKey(extId, bookId)]) {
      void loadTranslationBook(extId, bookId);
    }
    return () => {
      listeners.delete(listener);
    };
  }, [extId, bookId, enabled]);

  if (!enabled || !extId || !bookId) {
    return { verses: undefined, isLoading: false };
  }

  const cachedBook = cache[cacheKey(extId, bookId)];
  const isLoading = Boolean(isBookSupported(bookId) && !cachedBook);
  return {
    verses: cachedBook?.[chapNum],
    isLoading,
  };
}
