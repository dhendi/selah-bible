import type { Hono } from 'hono';
import { extractBearerToken, timingSafeTokenMatch } from './auth';

type QaMode = 'study' | 'sermon' | 'family';

interface HistoryTurn {
  role: 'user' | 'assistant';
  content: string;
}

const DAILY_AI_IP_LIMIT = 40;
const AI_MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';

const DEEP_DIVE_SYSTEM_PROMPT = `You are a warm, thorough, scholarly Christian Bible teacher and historian writing an in-depth commentary for readers who want to truly understand a passage or biblical story.
Write a comprehensive, engaging, well-organized study (~900 to 1,250 words) using these exact 6 Markdown headings in order:

## 1. Historical Context & Setting
Explain when and where these events took place, who wrote or witnessed them, the political, geographic, and religious world of the original audience, and why this moment mattered then.

## 2. Historical Accuracy & Archaeological Evidence
Detail concrete historical corroborations, known rulers/chronology, ancient Near Eastern or Greco-Roman customs accurately reflected in the text, key manuscript attestation (such as the Dead Sea Scrolls, Septuagint, or early New Testament papyri where relevant), and archaeological sites or inscriptions that illuminate the setting. Be intellectually honest and specific—do not invent fake artifacts or fake citations.

## 3. Thorough Walk-Through & Explanation
Walk carefully through the passage or narrative scene by scene, unpacking key details, literary structure, cultural idioms, and why specific actions or words were chosen.

## 4. What It Means & Connection to Christ
Synthesize the core theological meaning about God's character, grace, and purpose, and trace faithfully how it connects across Scripture to Jesus Christ and salvation.

## 5. Common Misunderstandings & Hard Questions
Address 2 to 3 honest questions, tensions, or frequent misreadings readers often stumble over in this passage, answering thoughtfully and clearly.

## 6. Living It Out Today
Offer grounded, practical reflection showing how understanding this passage shapes faith, character, and daily life today.`;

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

export function registerVerseAiRoutes<T extends { Bindings: Env & { ADMIN_API_TOKEN?: string } }>(
  app: Hono<T>
) {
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

    const expectedAdmin = c.env.ADMIN_API_TOKEN || '';
    const bearer = extractBearerToken(c.req.header('Authorization'));
    const isAdmin = Boolean(expectedAdmin && bearer && (await timingSafeTokenMatch(bearer, expectedAdmin)));

    if (!isAdmin) {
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

  app.post('/api/v1/ai/deep-dive', async (c) => {
    const body = await c.req
      .json<{
        cacheKey?: unknown;
        kind?: unknown;
        title?: unknown;
        scriptureRange?: unknown;
        summary?: unknown;
        passageText?: unknown;
        forceRefresh?: unknown;
      }>()
      .catch(() => null);

    if (!body) return c.json({ error: 'Invalid JSON request body.' }, 400);

    const cacheKey =
      typeof body.cacheKey === 'string'
        ? body.cacheKey.trim().toLowerCase().slice(0, 120)
        : '';
    const rawKind = typeof body.kind === 'string' ? body.kind.trim() : 'chapter';
    const kind = rawKind === 'story' || rawKind === 'verse' ? rawKind : 'chapter';
    const title = typeof body.title === 'string' ? body.title.trim().slice(0, 140) : '';
    const scriptureRange =
      typeof body.scriptureRange === 'string' ? body.scriptureRange.trim().slice(0, 100) : '';
    const summary = typeof body.summary === 'string' ? body.summary.trim().slice(0, 1500) : '';
    const passageText =
      typeof body.passageText === 'string' ? body.passageText.trim().slice(0, 5000) : '';
    const forceRefresh = Boolean(body.forceRefresh);

    if (!cacheKey || !title || !scriptureRange) {
      return c.json({ error: 'cacheKey, title, and scriptureRange are required.' }, 400);
    }

    if (!forceRefresh) {
      const existing = await c.env.DB.prepare(
        `SELECT markdown, created_at FROM deep_dives_cache WHERE cache_key = ?`
      )
        .bind(cacheKey)
        .first<{ markdown: string; created_at: string }>();

      if (existing?.markdown) {
        return c.json({
          ok: true,
          cached: true,
          cacheKey,
          createdAt: existing.created_at,
          markdown: existing.markdown,
        });
      }
    }

    if (!c.env.AI) {
      return c.json({ error: 'Workers AI binding is not configured on this worker.' }, 503);
    }

    const expectedAdmin = c.env.ADMIN_API_TOKEN || '';
    const bearer = extractBearerToken(c.req.header('Authorization'));
    const isAdmin = Boolean(expectedAdmin && bearer && (await timingSafeTokenMatch(bearer, expectedAdmin)));

    if (!isAdmin) {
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
    }

    const userPrompt = [
      `Write a comprehensive Deep Dive study for this ${kind}:`,
      `Title: ${title}`,
      `Scripture Reference: ${scriptureRange}`,
      summary ? `Overview / Context:\n${summary}` : '',
      passageText ? `Scripture Text / Scenes:\n${passageText}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    const result = (await c.env.AI.run(AI_MODEL, {
      messages: [
        { role: 'system', content: DEEP_DIVE_SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 1800,
      temperature: 0.4,
    })) as { response?: string };

    const markdown = typeof result?.response === 'string' ? result.response.trim() : '';
    if (!markdown) {
      return c.json({ error: 'Could not generate Deep Dive commentary.' }, 502);
    }

    const now = new Date().toISOString();
    await c.env.DB.prepare(
      `INSERT INTO deep_dives_cache (cache_key, kind, title, markdown, created_at)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(cache_key) DO UPDATE SET markdown = excluded.markdown, created_at = excluded.created_at`
    )
      .bind(cacheKey, kind, title, markdown, now)
      .run();

    return c.json({
      ok: true,
      cached: false,
      cacheKey,
      createdAt: now,
      markdown,
    });
  });
}
