/**
 * Ranks and selects the most natural-sounding English voice available
 * in the user's browser or OS WebView instead of falling back to robotic
 * legacy desktop SAPI voices.
 */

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

export function scoreSpeechVoice(voice: SpeechSynthesisVoice): number {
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
    .filter((v) => v.lang.toLowerCase().startsWith('en'))
    .sort((a, b) => scoreSpeechVoice(b) - scoreSpeechVoice(a));
}

export function pickBestNaturalVoice(
  preferredVoiceURI?: string,
): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const voices = window.speechSynthesis.getVoices() || [];
  if (preferredVoiceURI) {
    const exact = voices.find((v) => v.voiceURI === preferredVoiceURI || v.name === preferredVoiceURI);
    if (exact) return exact;
  }
  const ranked = getRankedEnglishVoices();
  return ranked[0] ?? voices[0];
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
