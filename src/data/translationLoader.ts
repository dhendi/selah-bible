import { useEffect, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';
import { extractBookId, isBookSupported } from './bookLoader';

export type ExternalTranslationId = 'BSB' | 'KJV' | 'ASV' | 'YLT' | 'DARBY' | 'BBE';
export type TranslationId = 'WEB' | ExternalTranslationId;

export interface TranslationMeta {
  id: TranslationId;
  shortLabel: string;
  fullName: string;
  description: string;
  license: string;
}

export const TRANSLATIONS: TranslationMeta[] = [
  {
    id: 'WEB',
    shortLabel: 'WEB',
    fullName: 'World English Bible',
    description: 'Modern public-domain English',
    license: 'Public Domain',
  },
  {
    id: 'BSB',
    shortLabel: 'BSB',
    fullName: 'Berean Standard Bible',
    description: 'Clear, modern scholarly translation',
    license: 'Public Domain (CC0)',
  },
  {
    id: 'KJV',
    shortLabel: 'KJV',
    fullName: 'King James Version',
    description: 'Classic 1769 English heritage text',
    license: 'Public Domain',
  },
  {
    id: 'ASV',
    shortLabel: 'ASV',
    fullName: 'American Standard Version',
    description: 'Literal 1901 classic translation',
    license: 'Public Domain',
  },
  {
    id: 'YLT',
    shortLabel: 'YLT',
    fullName: "Young's Literal Translation",
    description: 'Ultra-literal tense & word order',
    license: 'Public Domain',
  },
  {
    id: 'DARBY',
    shortLabel: 'Darby',
    fullName: 'Darby Translation',
    description: '1890 literal study translation',
    license: 'Public Domain',
  },
  {
    id: 'BBE',
    shortLabel: 'BBE',
    fullName: 'Bible in Basic English',
    description: 'Plain 1,000-word everyday English',
    license: 'Public Domain',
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
  const url = assetUrl(`/bibles/${folder}/${bookId}.json`);
  const promise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to load ${translation} ${bookId}: ${res.status}`);
      return res.json() as Promise<BookChapters>;
    })
    .then((data) => {
      cache[key] = data;
      delete inFlight[key];
      notifyListeners();
      return data;
    })
    .catch(() => {
      delete inFlight[key];
      return {};
    });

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
