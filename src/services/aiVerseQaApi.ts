export type VerseQaMode = 'study' | 'sermon' | 'family';

export interface VerseQaTurn {
  role: 'user' | 'assistant';
  content: string;
}

const API_BASE =
  (import.meta.env.VITE_SPONSORSHIP_API_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://selah-sponsorship.dhendpanda.workers.dev';

export async function askVerseAi(params: {
  verseRef: string;
  verseText: string;
  surroundingContext?: string;
  question: string;
  mode: VerseQaMode;
  history?: VerseQaTurn[];
  language?: string;
}): Promise<string> {
  const res = await fetch(`${API_BASE}/api/v1/ai/verse-qa`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      reference: params.verseRef,
      verseText: params.verseText,
      question: params.question,
      language: params.language || 'en',
    }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    answer?: string;
    error?: string;
  };
  if (!res.ok || !data.answer) {
    throw new Error(data.error || 'Could not reach the Liham Study Assistant right now.');
  }
  return data.answer;
}
