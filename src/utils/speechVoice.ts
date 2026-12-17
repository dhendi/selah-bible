/**
 * Curated narrator voices backed by pre-generated studio Kokoro MP3s on R2,
 * plus internal helpers for fallback speech on uncached chapters/hymns.
 */

export type NarratorVoiceId = 'clara' | 'michael' | 'george';

export interface NarratorVoiceOption {
  id: NarratorVoiceId;
  name: string;
  subtitle: string;
  previewUrl: string;
  langHint: 'en-US' | 'en-GB';
  genderHint: 'female' | 'male';
  isPremium?: boolean;
}

export const DEFAULT_NARRATOR_VOICE: NarratorVoiceId = 'clara';

export const NARRATOR_VOICES: NarratorVoiceOption[] = [
  {
    id: 'clara',
    name: 'Clara',
    subtitle: 'Warm female voice',
    previewUrl: 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev/voices/clara.mp3',
    langHint: 'en-US',
    genderHint: 'female',
    isPremium: false,
  },
  {
    id: 'michael',
    name: 'Michael',
    subtitle: 'Calm male voice',
    previewUrl: 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev/voices/michael.mp3',
    langHint: 'en-US',
    genderHint: 'male',
    isPremium: true,
  },
  {
    id: 'george',
    name: 'George',
    subtitle: 'Classic British male',
    previewUrl: 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev/voices/george.mp3',
    langHint: 'en-GB',
    genderHint: 'male',
    isPremium: true,
  },
];

export function resolveNarratorVoiceId(
  preferredVoiceURI?: string,
  isSelahPlus = true,
): NarratorVoiceId {
  if (!isSelahPlus) return DEFAULT_NARRATOR_VOICE;
  if (
    preferredVoiceURI === 'clara' ||
    preferredVoiceURI === 'michael' ||
    preferredVoiceURI === 'george'
  ) {
    return preferredVoiceURI;
  }
  return DEFAULT_NARRATOR_VOICE;
}

export function getNarratorVoiceOption(
  preferredVoiceURI?: string,
  isSelahPlus = true,
): NarratorVoiceOption {
  const id = resolveNarratorVoiceId(preferredVoiceURI, isSelahPlus);
  return NARRATOR_VOICES.find((v) => v.id === id) ?? NARRATOR_VOICES[0];
}

export function getActiveVoiceDisplayName(
  preferredVoiceURI?: string,
  isSelahPlus = true,
): string {
  return getNarratorVoiceOption(preferredVoiceURI, isSelahPlus).name;
}

export function isGeminiVoice(voice: Pick<SpeechSynthesisVoice, 'name' | 'voiceURI'>): boolean {
  const combined = `${voice.name} ${voice.voiceURI}`.toLowerCase();
  return combined.includes('gemini');
}

const FEMALE_TOKENS = ['aria', 'jenny', 'ava', 'emma', 'sonia', 'libby', 'samantha', 'female', 'serena', 'moira', 'tessa', 'nora'];
const MALE_TOKENS = ['andrew', 'brian', 'guy', 'ryan', 'daniel', 'male', 'george', 'arthur'];

const APP_LANG_TO_BCP47: Record<string, string> = {
  en: 'en-US',
  tl: 'fil-PH',
  ceb: 'fil-PH',
  fr: 'fr-FR',
  es: 'es-MX',
  pt: 'pt-BR',
  de: 'de-DE',
  it: 'it-IT',
  ru: 'ru-RU',
  ko: 'ko-KR',
  'zh-CN': 'zh-CN',
  'zh-TW': 'zh-TW',
  ja: 'ja-JP',
  sw: 'sw-KE',
};

export function pickBestNaturalVoice(
  preferredVoiceURI?: string,
  appLang = 'en',
): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const allVoices = (window.speechSynthesis.getVoices() || []).filter((v) => !isGeminiVoice(v));
  if (allVoices.length === 0) return undefined;

  if (appLang && appLang !== 'en') {
    const bcp = (APP_LANG_TO_BCP47[appLang] || appLang).toLowerCase();
    const prefix = bcp.split('-')[0];
    const matching = allVoices.filter((v) => {
      const vl = v.lang.toLowerCase().replace('_', '-');
      return vl === bcp || vl.startsWith(`${prefix}-`) || vl === prefix || (prefix === 'fil' && vl.startsWith('tl'));
    });
    if (matching.length > 0) {
      return (
        matching.find((v) => /natural|neural/i.test(v.name) || !v.localService) ?? matching[0]
      );
    }
    return undefined;
  }

  const voices = allVoices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (voices.length === 0) return undefined;

  const target = getNarratorVoiceOption(preferredVoiceURI);
  const scored = [...voices].sort((a, b) => scoreForTarget(b, target) - scoreForTarget(a, target));
  return scored[0];
}

function scoreForTarget(v: SpeechSynthesisVoice, target: NarratorVoiceOption): number {
  const lower = v.name.toLowerCase();
  const lang = v.lang.toLowerCase();
  let score = 0;
  if (target.langHint === 'en-GB' && (lang.startsWith('en-gb') || lang.startsWith('en_gb'))) score += 30;
  if (target.langHint === 'en-US' && (lang.startsWith('en-us') || lang.startsWith('en_us'))) score += 30;
  if (lower.includes('natural') || lower.includes('neural') || !v.localService) score += 25;
  const tokens = target.genderHint === 'female' ? FEMALE_TOKENS : MALE_TOKENS;
  if (tokens.some((tok) => lower.includes(tok))) score += 40;
  return score;
}

export function formatSpokenProsody(rawText: string): string {
  return rawText
    .replace(/\n+/g, '. ')
    .replace(/—/g, ', ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function createNaturalUtterance(
  text: string,
  options?: { rate?: number; preferredVoiceURI?: string; lang?: string },
): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(formatSpokenProsody(text));
  const appLang = options?.lang || 'en';
  const voice = pickBestNaturalVoice(options?.preferredVoiceURI, appLang);
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang =
      appLang !== 'en'
        ? APP_LANG_TO_BCP47[appLang] || appLang
        : getNarratorVoiceOption(options?.preferredVoiceURI).langHint;
  }
  utterance.rate = options?.rate ?? 1.0;
  utterance.pitch = 1.0;
  return utterance;
}
