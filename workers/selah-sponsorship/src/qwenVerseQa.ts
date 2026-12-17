import type { Hono } from 'hono';

const DAILY_LIMIT = 3;
const DEFAULT_MODEL = 'qwen/qwen4-35b-a3b';

const dailyCounts = new Map<string, { day: string; count: number }>();

function getDayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function registerQwenVerseQaRoute(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  app: Hono<any>,
) {
  app.post('/api/v1/ai/verse-qa', async (c) => {
    const apiKey = (c.env as Record<string, string | undefined>).OPENROUTER_API_KEY;
    if (!apiKey) {
      return c.json({ error: 'Verse Q&A is not configured yet (missing OPENROUTER_API_KEY).' }, 503);
    }

    const ip = c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for') || 'unknown';
    const ua = (c.req.header('user-agent') || '').slice(0, 80);
    const clientKey = `${ip}|${ua}`;
    const today = getDayKey();

    const record = dailyCounts.get(clientKey);
    const used = record && record.day === today ? record.count : 0;
    if (used >= DAILY_LIMIT) {
      return c.json(
        {
          error: `Daily limit of ${DAILY_LIMIT} simple verse questions reached. Come back tomorrow!`,
          remaining: 0,
          limit: DAILY_LIMIT,
        },
        429,
      );
    }

    let body: { reference?: string; verseText?: string; question?: string; language?: string } = {};
    try {
      body = await c.req.json();
    } catch {
      return c.json({ error: 'Invalid JSON body' }, 400);
    }

    const reference = (body.reference || '').trim().slice(0, 80);
    const verseText = (body.verseText || '').trim().slice(0, 600);
    const question = (body.question || '').trim().slice(0, 300);
    const language = (body.language || 'en').trim().slice(0, 16);

    if (!reference || !question) {
      return c.json({ error: 'reference and question are required' }, 400);
    }

    const model = (c.env as Record<string, string | undefined>).QWEN_MODEL || DEFAULT_MODEL;
    const systemPrompt =
      'You are a concise, warm Bible study helper. Answer simple questions about the given verse in 2-4 clear sentences. Stay faithful to the text, avoid long essays or deep dives, and reply in the requested language.';

    const userPrompt = `Language: ${language}\nVerse: ${reference}${verseText ? ` — "${verseText}"` : ''}\nQuestion: ${question}`;

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://liham.app',
        'X-Title': 'Liham Bible',
      },
      body: JSON.stringify({
        model,
        max_tokens: 220,
        temperature: 0.4,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!res.ok) {
      return c.json({ error: 'AI provider returned an error' }, 502);
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const answer = data.choices?.[0]?.message?.content?.trim();
    if (!answer) {
      return c.json({ error: 'Empty response from AI provider' }, 502);
    }

    dailyCounts.set(clientKey, { day: today, count: used + 1 });

    return c.json({
      answer,
      model,
      remaining: DAILY_LIMIT - (used + 1),
      limit: DAILY_LIMIT,
    });
  });
}
