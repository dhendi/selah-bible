import { useEffect, useState } from 'react';
import type { BibleStory } from '../types/bible';
import type { AppLanguageId } from '../i18n/languages';
import { SEED_BIBLE_STORIES } from '../data/seedBibleStories';
import { SEED_LIFE_LESSONS, type LifeLesson } from '../data/seedLifeLessons';

const R2_LOCALES_BASE = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev/locales';
const LOCALES_CACHE_NAME = 'bituin-locales-v1';

export interface TranslatedStoryEntry {
  title: string;
  subtitle: string;
  summary: string;
  reflectionPrompt: string;
  beats: Array<{ title: string; narrative: string }>;
  lessonsLearned: Array<{ title: string; description: string }>;
}

export interface TranslatedLessonEntry {
  topic: string;
  title: string;
  subtitle: string;
  summary: string;
  reflectionPrompt: string;
  keyVerses: Array<{ label: string; quote: string }>;
  principles: Array<{ title: string; body: string }>;
}

type StoryLocaleMap = Record<string, TranslatedStoryEntry>;
type LessonLocaleMap = Record<string, TranslatedLessonEntry>;

const storyLocaleCache: Partial<Record<AppLanguageId, StoryLocaleMap>> = {};
const lessonLocaleCache: Partial<Record<AppLanguageId, LessonLocaleMap>> = {};
const inflightStories: Partial<Record<AppLanguageId, Promise<StoryLocaleMap>>> = {};
const inflightLessons: Partial<Record<AppLanguageId, Promise<LessonLocaleMap>>> = {};

async function fetchJsonWithCache<T>(url: string): Promise<T | null> {
  try {
    if (typeof caches !== 'undefined') {
      const cache = await caches.open(LOCALES_CACHE_NAME).catch(() => null);
      if (cache) {
        const hit = await cache.match(url);
        if (hit?.ok) {
          return (await hit.json()) as T;
        }
      }
      if (typeof fetch === 'undefined') return null;
      const res = await fetch(url);
      if (!res.ok) return null;
      const clone = typeof res.clone === 'function' ? res.clone() : null;
      const data = (await res.json()) as T;
      if (cache && clone) {
        cache.put(url, clone).catch(() => {});
      }
      return data;
    }
    if (typeof fetch === 'undefined') return null;
    const res = await fetch(url);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function preloadLanguageContent(lang: AppLanguageId): Promise<void> {
  if (lang === 'en') return;
  await Promise.all([loadStoryLocale(lang), loadLessonLocale(lang)]);
}

export async function loadStoryLocale(lang: AppLanguageId): Promise<StoryLocaleMap> {
  if (lang === 'en') return {};
  if (storyLocaleCache[lang]) return storyLocaleCache[lang]!;
  if (inflightStories[lang]) return inflightStories[lang]!;

  const p = (async () => {
    const data = await fetchJsonWithCache<StoryLocaleMap>(
      `${R2_LOCALES_BASE}/${lang}/stories.json`
    );
    const map = data && typeof data === 'object' ? data : {};
    storyLocaleCache[lang] = map;
    delete inflightStories[lang];
    return map;
  })();
  inflightStories[lang] = p;
  return p;
}

export async function loadLessonLocale(lang: AppLanguageId): Promise<LessonLocaleMap> {
  if (lang === 'en') return {};
  if (lessonLocaleCache[lang]) return lessonLocaleCache[lang]!;
  if (inflightLessons[lang]) return inflightLessons[lang]!;

  const p = (async () => {
    const data = await fetchJsonWithCache<LessonLocaleMap>(
      `${R2_LOCALES_BASE}/${lang}/lessons.json`
    );
    const map = data && typeof data === 'object' ? data : {};
    lessonLocaleCache[lang] = map;
    delete inflightLessons[lang];
    return map;
  })();
  inflightLessons[lang] = p;
  return p;
}

export function useLocalizedStories(lang: AppLanguageId): BibleStory[] {
  const [loaded, setLoaded] = useState<{ lang: AppLanguageId; map: StoryLocaleMap } | null>(() =>
    lang !== 'en' && storyLocaleCache[lang] ? { lang, map: storyLocaleCache[lang]! } : null
  );

  useEffect(() => {
    if (lang === 'en') return;
    let cancelled = false;
    loadStoryLocale(lang).then((map) => {
      if (!cancelled) setLoaded({ lang, map });
    });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const localeMap = lang === 'en' ? {} : loaded?.lang === lang ? loaded.map : storyLocaleCache[lang] ?? {};
  if (lang === 'en' || Object.keys(localeMap).length === 0) {
    return SEED_BIBLE_STORIES;
  }

  return SEED_BIBLE_STORIES.map((story) => {
    const tr = localeMap[story.id];
    if (!tr) return story;
    return {
      ...story,
      title: tr.title || story.title,
      subtitle: tr.subtitle || story.subtitle,
      summary: tr.summary || story.summary,
      reflectionPrompt: tr.reflectionPrompt || story.reflectionPrompt,
      beats: story.beats.map((b, idx) => ({
        ...b,
        title: tr.beats?.[idx]?.title || b.title,
        narrative: tr.beats?.[idx]?.narrative || b.narrative,
      })),
      lessonsLearned: story.lessonsLearned.map((l, idx) => ({
        ...l,
        title: tr.lessonsLearned?.[idx]?.title || l.title,
        description: tr.lessonsLearned?.[idx]?.description || l.description,
      })),
    };
  });
}

export function useLocalizedLessons(lang: AppLanguageId): LifeLesson[] {
  const [loaded, setLoaded] = useState<{ lang: AppLanguageId; map: LessonLocaleMap } | null>(() =>
    lang !== 'en' && lessonLocaleCache[lang] ? { lang, map: lessonLocaleCache[lang]! } : null
  );

  useEffect(() => {
    if (lang === 'en') return;
    let cancelled = false;
    loadLessonLocale(lang).then((map) => {
      if (!cancelled) setLoaded({ lang, map });
    });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const localeMap = lang === 'en' ? {} : loaded?.lang === lang ? loaded.map : lessonLocaleCache[lang] ?? {};
  if (lang === 'en' || Object.keys(localeMap).length === 0) {
    return SEED_LIFE_LESSONS;
  }

  return SEED_LIFE_LESSONS.map((lesson) => {
    const tr = localeMap[lesson.id];
    if (!tr) return lesson;
    return {
      ...lesson,
      topic: tr.topic || lesson.topic,
      title: tr.title || lesson.title,
      subtitle: tr.subtitle || lesson.subtitle,
      summary: tr.summary || lesson.summary,
      reflectionPrompt: tr.reflectionPrompt || lesson.reflectionPrompt,
      keyVerses: lesson.keyVerses.map((v, idx) => ({
        ...v,
        label: tr.keyVerses?.[idx]?.label || v.label,
        quote: tr.keyVerses?.[idx]?.quote || v.quote,
      })),
      principles: lesson.principles.map((p, idx) => ({
        ...p,
        title: tr.principles?.[idx]?.title || p.title,
        body: tr.principles?.[idx]?.body || p.body,
      })),
    };
  });
}
