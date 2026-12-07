/**
 * Ranks and selects free, natural-sounding English voices available
 * in the user's browser, OS WebView, or free open-source Kokoro narrations.
 * Paid / Gemini TTS voices are intentionally excluded.
 */

export const KOKORO_VOICE_URI = '__kokoro__';

const HIGH_QUALITY_TOKENS = [
  'natural',
  'neural',
  'online',
  'enhanced',
  'premium',
  'wavenet',
  'studio',
];

const PREFERRED_VOICE_NAMES = [
  'aria',
  'jenny',
  'ava',
  'andrew',
  'emma',
  'brian',
  'guy',
  'sonia',
  'ryan',
  'libby',
  'google us english',
  'google uk english',
  'samantha',
  'daniel',
  'karen',
  'serena',
  'moira',
  'tessa',
  'nora',
];

const ROBOTIC_VOICE_TOKENS = [
  'espeak',
  'festival',
  'microsoft david',
  'microsoft zira',
  'microsoft mark',
  'microsoft hazel',
  'microsoft george',
];

export function isGeminiVoice(voice: Pick<SpeechSynthesisVoice, 'name' | 'voiceURI'>): boolean {
  const combined = `${voice.name} ${voice.voiceURI}`.toLowerCase();
  return combined.includes('gemini');
}

export function isKokoroVoiceSelected(preferredVoiceURI?: string): boolean {
  return preferredVoiceURI === KOKORO_VOICE_URI;
}

export function scoreSpeechVoice(voice: SpeechSynthesisVoice): number {
  if (isGeminiVoice(voice)) return -1000;
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  let score = 0;

  if (lang.startsWith('en-us') || lang.startsWith('en_us')) score += 25;
  else if (lang.startsWith('en-gb') || lang.startsWith('en_gb')) score += 22;
  else if (lang.startsWith('en')) score += 15;
  else return -1000;

  for (const token of HIGH_QUALITY_TOKENS) {
    if (name.includes(token)) score += 100;
  }
  for (const preferred of PREFERRED_VOICE_NAMES) {
    if (name.includes(preferred)) score += 60;
  }
  for (const robotic of ROBOTIC_VOICE_TOKENS) {
    if (name.includes(robotic)) score -= 50;
  }

  // Cloud / network voices in Chrome & Edge are usually neural
  if (!voice.localService) score += 20;

  return score;
}

export function getRankedEnglishVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  return voices
    .filter((v) => v.lang.toLowerCase().startsWith('en') && !isGeminiVoice(v))
    .sort((a, b) => scoreSpeechVoice(b) - scoreSpeechVoice(a));
}

export function pickBestNaturalVoice(
  preferredVoiceURI?: string,
): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const voices = window.speechSynthesis.getVoices() || [];
  if (preferredVoiceURI && preferredVoiceURI !== KOKORO_VOICE_URI) {
    const exact = voices.find(
      (v) =>
        !isGeminiVoice(v) &&
        (v.voiceURI === preferredVoiceURI || v.name === preferredVoiceURI),
    );
    if (exact) return exact;
  }
  const ranked = getRankedEnglishVoices();
  return ranked[0] ?? voices.find((v) => !isGeminiVoice(v));
}

export function formatShortVoiceLabel(voice: Pick<SpeechSynthesisVoice, 'name' | 'lang'>): string {
  const cleaned = voice.name
    .replace(/^Microsoft\s+/i, '')
    .replace(/\s*Online\s*\(Natural\)/i, '')
    .replace(/\s*-\s*English\s*\([^)]+\)/i, '')
    .replace(/\s*\([^)]+\)\s*$/, '')
    .trim();
  return cleaned || voice.name;
}

export function getVoiceQualityBadge(voice: SpeechSynthesisVoice): 'Natural' | 'Device' {
  const lower = voice.name.toLowerCase();
  if (
    !voice.localService ||
    HIGH_QUALITY_TOKENS.some((tok) => lower.includes(tok)) ||
    lower.includes('google ')
  ) {
    return 'Natural';
  }
  return 'Device';
}

export function getActiveVoiceDisplayName(preferredVoiceURI?: string): string {
  if (preferredVoiceURI === KOKORO_VOICE_URI) return 'Kokoro Free';
  if (preferredVoiceURI) {
    const matched = getRankedEnglishVoices().find(
      (v) => v.voiceURI === preferredVoiceURI || v.name === preferredVoiceURI,
    );
    if (matched) return formatShortVoiceLabel(matched);
  }
  const auto = pickBestNaturalVoice();
  return auto ? `Auto (${formatShortVoiceLabel(auto)})` : 'Auto Voice';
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
  options?: { rate?: number; preferredVoiceURI?: string },
): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(formatSpokenProsody(text));
  const voice = pickBestNaturalVoice(options?.preferredVoiceURI);
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = 'en-US';
  }
  // Slightly warmer, unhurried default cadence when at 1.0
  const requestedRate = options?.rate ?? 1.0;
  utterance.rate = Math.abs(requestedRate - 1.0) < 0.01 ? 0.96 : requestedRate;
  utterance.pitch = 1.0;
  return utterance;
}
