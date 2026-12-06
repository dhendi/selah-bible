import type { Hono } from 'hono';

type QaMode = 'study' | 'sermon' | 'family';

interface HistoryTurn {
  role: 'user' | 'assistant';
  content: string;
}

const DAILY_AI_IP_LIMIT = 40;
const AI_MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';

const MODE_INSTRUCTIONS: Record<QaMode, string> = {
  study:
    'Provide warm, scholarly, Christ-centered biblical insight: historical/cultural background, key Hebrew or Greek nuance when helpful, 2-3 illuminating Scripture cross-references, and a concise practical takeaway.',
  sermon:
    'Structure the reply cleanly for Sermon / Bible Study Prep: include (1) Big Idea in one sentence, (2) a clear 3-point teaching outline grounded in the passage, (3) a relatable everyday illustration idea, and (4) 2 cross-references plus a closing application question.',
  family:
    'Explain gently and warmly for a family or Sunday School table: clear plain-English meaning, a vivid short illustration kids can picture, 2 open conversation questions, and a 1-sentence closing prayer.',
};

async function checkAndIncrementRateLimit(db: D1Database, ip: string): Promise<boolean> {
  const windowDate = new Date().toISOString().slice(0, 10);
  const rateKey = `ai:${ip}:${windowDate}`;
  const row = await db
    .prepare(`SELECT request_count, window_date FROM ai_rate_limits WHERE rate_key = ?`)
    .bind(rateKey)
    .first<{ request_count: number; window_date: string }>();

  if (row && row.window_date === windowDate && row.request_count >= DAILY_AI_IP_LIMIT) {
    return false;
  }

  await db
    .prepare(
      `INSERT INTO ai_rate_limits (rate_key, window_date, request_count)
       VALUES (?, ?, 1)
       ON CONFLICT(rate_key) DO UPDATE SET request_count = request_count + 1`
    )
    .bind(rateKey, windowDate)
    .run();

  return true;
}

export function registerVerseAiRoutes<T extends { Bindings: Env }>(app: Hono<T>) {
  app.post('/api/v1/ai/verse-qa', async (c) => {
    if (!c.env.AI) {
      return c.json({ error: 'Workers AI binding is not configured on this worker.' }, 503);
    }

    const body = await c.req
      .json<{
        verseRef?: unknown;
        verseText?: unknown;
        surroundingContext?: unknown;
        question?: unknown;
        mode?: unknown;
        history?: unknown;
      }>()
      .catch(() => null);

    if (!body) return c.json({ error: 'Invalid JSON request body.' }, 400);

    const verseRef = typeof body.verseRef === 'string' ? body.verseRef.trim().slice(0, 80) : '';
    const verseText = typeof body.verseText === 'string' ? body.verseText.trim().slice(0, 1200) : '';
    const surroundingContext =
      typeof body.surroundingContext === 'string' ? body.surroundingContext.trim().slice(0, 1500) : '';
    const question = typeof body.question === 'string' ? body.question.trim().slice(0, 600) : '';
    const rawMode = typeof body.mode === 'string' ? body.mode.trim() : 'study';
    const mode: QaMode = rawMode === 'sermon' || rawMode === 'family' ? rawMode : 'study';

    if (!verseRef || !question) {
      return c.json({ error: 'Verse reference and question are required.' }, 400);
    }

    const clientIp =
      c.req.header('CF-Connecting-IP') ||
      c.req.header('X-Forwarded-For')?.split(',')[0]?.trim() ||
      'unknown';

    const allowed = await checkAndIncrementRateLimit(c.env.DB, clientIp);
    if (!allowed) {
      return c.json(
        { error: 'Daily study assistant limit reached for today. Please try again tomorrow.' },
        429
      );
    }

    const cleanHistory: HistoryTurn[] = Array.isArray(body.history)
      ? body.history
          .filter(
            (h): h is HistoryTurn =>
              Boolean(h) &&
              typeof h === 'object' &&
              ((h as HistoryTurn).role === 'user' || (h as HistoryTurn).role === 'assistant') &&
              typeof (h as HistoryTurn).content === 'string'
          )
          .slice(-6)
          .map((h) => ({ role: h.role, content: h.content.slice(0, 1200) }))
      : [];

    const systemPrompt = [
      'You are Selah, a reverent, warm, Scripture-grounded Bible study and sermon-prep companion.',
      'Be faithful to the biblical text, gracious across Christian traditions, clear, and concise (under ~280 words unless asked for more).',
      'Never invent fake Bible citations or claim verses say things they do not.',
      MODE_INSTRUCTIONS[mode],
      '',
      `Active Passage: ${verseRef}`,
      verseText ? `Verse Text: "${verseText}"` : '',
      surroundingContext ? `Surrounding Chapter Context:\n${surroundingContext}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const messages = [
      { role: 'system' as const, content: systemPrompt },
      ...cleanHistory,
      { role: 'user' as const, content: question },
    ];

    const result = (await c.env.AI.run(AI_MODEL, {
      messages,
      max_tokens: 700,
      temperature: 0.45,
    })) as { response?: string };

    const answer = typeof result?.response === 'string' ? result.response.trim() : '';
    if (!answer) {
      return c.json({ error: 'No response generated. Please try again.' }, 502);
    }

    return c.json({ ok: true, mode, answer });
  });
}
