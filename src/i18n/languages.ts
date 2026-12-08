import type { TranslationId } from '../data/translationLoader';

export type AppLanguageId =
  | 'en'
  | 'tl'
  | 'ceb'
  | 'fr'
  | 'zh-CN'
  | 'zh-TW'
  | 'ko'
  | 'es'
  | 'pt'
  | 'de'
  | 'it'
  | 'ru'
  | 'id'
  | 'vi'
  | 'ja'
  | 'sw';

export interface AppLanguageMeta {
  id: AppLanguageId;
  shortCode: string;
  nativeName: string;
  englishName: string;
  bibleTranslationId: TranslationId;
}

export const APP_LANGUAGES: AppLanguageMeta[] = [
  { id: 'en', shortCode: 'EN', nativeName: 'English', englishName: 'English', bibleTranslationId: 'WEB' },
  { id: 'tl', shortCode: 'TL', nativeName: 'Tagalog', englishName: 'Tagalog', bibleTranslationId: 'TGL' },
  { id: 'ceb', shortCode: 'CEB', nativeName: 'Bisaya / Sinugboanon', englishName: 'Bisaya / Cebuano', bibleTranslationId: 'CEB' },
  { id: 'fr', shortCode: 'FR', nativeName: 'Français', englishName: 'French', bibleTranslationId: 'LSG' },
  { id: 'zh-CN', shortCode: '简中', nativeName: '简体中文', englishName: 'Chinese (Simplified)', bibleTranslationId: 'CUVS' },
  { id: 'zh-TW', shortCode: '繁中', nativeName: '繁體中文', englishName: 'Chinese (Traditional)', bibleTranslationId: 'CUVT' },
  { id: 'ko', shortCode: 'KO', nativeName: '한국어', englishName: 'Korean', bibleTranslationId: 'KOR' },
  { id: 'es', shortCode: 'ES', nativeName: 'Español', englishName: 'Spanish', bibleTranslationId: 'RVR' },
  { id: 'pt', shortCode: 'PT', nativeName: 'Português', englishName: 'Portuguese', bibleTranslationId: 'BLJ' },
  { id: 'de', shortCode: 'DE', nativeName: 'Deutsch', englishName: 'German', bibleTranslationId: 'LUT' },
  { id: 'it', shortCode: 'IT', nativeName: 'Italiano', englishName: 'Italian', bibleTranslationId: 'RIV' },
  { id: 'ru', shortCode: 'RU', nativeName: 'Русский', englishName: 'Russian', bibleTranslationId: 'SYN' },
  { id: 'id', shortCode: 'ID', nativeName: 'Bahasa Indonesia', englishName: 'Indonesian', bibleTranslationId: 'AYT' },
  { id: 'vi', shortCode: 'VI', nativeName: 'Tiếng Việt', englishName: 'Vietnamese', bibleTranslationId: 'VIE' },
  { id: 'ja', shortCode: 'JA', nativeName: '日本語', englishName: 'Japanese', bibleTranslationId: 'JPN' },
  { id: 'sw', shortCode: 'SW', nativeName: 'Kiswahili', englishName: 'Swahili', bibleTranslationId: 'SWH' },
];

export function getAppLanguageMeta(id?: AppLanguageId): AppLanguageMeta {
  return APP_LANGUAGES.find((l) => l.id === id) ?? APP_LANGUAGES[0];
}
