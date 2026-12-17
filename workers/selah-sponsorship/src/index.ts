import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { extractBearerToken, timingSafeTokenMatch } from './auth';
import { registerCloudSyncRoutes } from './cloudSync';
import {
  detectSafeImageMime,
  isAllowedDeclaredImageMime,
  MAX_IMAGE_BYTES,
  sanitizeExternalUrl,
} from './validation';

const ALLOWED_METRICS = new Set([
  'profile_view',
  'resource_impression',
  'resource_open',
  'event_view',
  'website_click',
]);

type AppEnv = {
  Bindings: Env & { ADMIN_API_TOKEN?: string; MEDIA_BUCKET?: R2Bucket };
};

import { registerQwenVerseQaRoute } from './qwenVerseQa';

const app = new Hono<AppEnv>();

app.use('*', async (c, next) => {
  const allowedList = (c.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const corsMiddleware = cors({
    origin: (origin) => {
      if (!origin) return '*';
      return allowedList.includes(origin) ? origin : '';
    },
    allowMethods: ['GET', 'POST', 'PATCH', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
    maxAge: 86400,
  });

  return corsMiddleware(c, next);
});

app.use('*', async (c, next) => {
  const start = Date.now();
  await next();
  console.log(
    JSON.stringify({
      level: 'info',
      method: c.req.method,
      path: c.req.path,
      status: c.res.status,
      durationMs: Date.now() - start,
    })
  );
});

registerQwenVerseQaRoute(app);

app.onError((err, c) => {
  console.error(
    JSON.stringify({
      level: 'error',
      path: c.req.path,
      message: err instanceof Error ? err.message : 'Unexpected server error',
    })
  );
  return c.json({ error: 'Internal server error' }, 500);
});

async function requireAdmin(
  c: { req: { header: (name: string) => string | undefined }; env: AppEnv['Bindings']; json: (body: unknown, status?: number) => Response },
  next: () => Promise<void>
) {
  const expected = c.env.ADMIN_API_TOKEN || '';
  if (!expected) {
    return c.json({ error: 'Admin authentication is not configured' }, 503);
  }
  const provided = extractBearerToken(c.req.header('Authorization'));
  const ok = await timingSafeTokenMatch(provided, expected);
  if (!ok) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  await next();
}

async function writeAuditLog(
  db: D1Database,
  actor: string,
  action: string,
  targetType: string,
  targetId: string,
  details: Record<string, unknown>
) {
  await db
    .prepare(
      `INSERT INTO admin_audit_logs (id, actor, action, target_type, target_id, details_json)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .bind(crypto.randomUUID(), actor, action, targetType, targetId, JSON.stringify(details))
    .run();
}

function parseJsonArray<T = string>(raw: string | null | undefined): T[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function parseJsonObject(raw: string | null | undefined): Record<string, string> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function serializeSponsorRow(row: Record<string, unknown>) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    denomination: row.denomination || undefined,
    shortDescription: row.short_description,
    fullDescription: row.full_description,
    missionStatement: row.mission_statement || undefined,
    ministryPrograms: parseJsonArray<string>(row.ministry_programs_json as string | null),
    logoUrl: row.logo_url || undefined,
    websiteUrl: row.website_url,
    livestreamUrl: row.livestream_url || undefined,
    publicContactEmail: row.public_contact_email || undefined,
    publicContactPhone: row.public_contact_phone || undefined,
    socialLinks: parseJsonObject(row.social_links_json as string | null),
    tierId: row.tier_id,
    tierName: row.tier_name,
    tierSlug: row.tier_slug,
    isPaidSponsor: Boolean(row.is_paid_sponsor),
    status: row.status,
    isFeaturedExplore: Boolean(row.is_featured_explore),
    isSpotlight: Boolean(row.is_spotlight),
    sponsorshipStartsAt: row.sponsorship_starts_at || undefined,
    sponsorshipExpiresAt: row.sponsorship_expires_at || undefined,
  };
}

app.get('/api/v1/health', (c) => {
  return c.json({ ok: true, service: 'selah-sponsorship' });
});

app.get('/api/v1/public/tiers', async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT id, slug, name, is_paid, monthly_price_min_cents, monthly_price_max_cents,
            price_display, benefits_json, display_order
     FROM sponsorship_tiers
     WHERE is_active = 1
     ORDER BY display_order ASC`
  ).all();

  return c.json({
    tiers: (results || []).map((r) => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      isPaid: Boolean(r.is_paid),
      monthlyPriceMinCents: r.monthly_price_min_cents,
      monthlyPriceMaxCents: r.monthly_price_max_cents,
      priceDisplay: r.price_display,
      benefits: parseJsonArray<string>(r.benefits_json as string | null),
      displayOrder: r.display_order,
    })),
  });
});

app.get('/api/v1/public/partners', async (c) => {
  const nowIso = new Date().toISOString();
  const { results } = await c.env.DB.prepare(
    `SELECT s.*, t.name AS tier_name, t.slug AS tier_slug
     FROM sponsors s
     JOIN sponsorship_tiers t ON t.id = s.tier_id
     WHERE s.status = 'approved'
       AND (s.sponsorship_starts_at IS NULL OR s.sponsorship_starts_at <= ?)
       AND (s.sponsorship_expires_at IS NULL OR s.sponsorship_expires_at >= ?)
     ORDER BY s.is_paid_sponsor DESC, s.is_spotlight DESC, s.name ASC`
  )
    .bind(nowIso, nowIso)
    .all();

  return c.json({
    partners: (results || []).map((r) => serializeSponsorRow(r as Record<string, unknown>)),
  });
});

app.get('/api/v1/public/partners/:slug', async (c) => {
  const slug = c.req.param('slug');
  const nowIso = new Date().toISOString();
  const row = await c.env.DB.prepare(
    `SELECT s.*, t.name AS tier_name, t.slug AS tier_slug
     FROM sponsors s
     JOIN sponsorship_tiers t ON t.id = s.tier_id
     WHERE s.slug = ? AND s.status = 'approved'
       AND (s.sponsorship_starts_at IS NULL OR s.sponsorship_starts_at <= ?)
       AND (s.sponsorship_expires_at IS NULL OR s.sponsorship_expires_at >= ?)`
  )
    .bind(slug, nowIso, nowIso)
    .first();

  if (!row) {
    return c.json({ error: 'Partner not found' }, 404);
  }

  const { results: eventRows } = await c.env.DB.prepare(
    `SELECT * FROM sponsored_events
     WHERE sponsor_id = ? AND status = 'approved' AND expires_at >= ?
     ORDER BY starts_at ASC`
  )
    .bind(row.id, nowIso)
    .all();

  return c.json({
    partner: serializeSponsorRow(row as Record<string, unknown>),
    events: (eventRows || []).map((e) => ({
      id: e.id,
      sponsorId: e.sponsor_id,
      title: e.title,
      description: e.description,
      eventType: e.event_type,
      startsAt: e.starts_at,
      endsAt: e.ends_at || undefined,
      locationText: e.location_text || undefined,
      onlineUrl: e.online_url || undefined,
      registrationUrl: e.registration_url || undefined,
      imageUrl: e.image_url || undefined,
      expiresAt: e.expires_at,
    })),
  });
});

app.get('/api/v1/public/events', async (c) => {
  const nowIso = new Date().toISOString();
  const { results } = await c.env.DB.prepare(
    `SELECT e.*, s.name AS sponsor_name, s.slug AS sponsor_slug, s.is_paid_sponsor
     FROM sponsored_events e
     JOIN sponsors s ON s.id = e.sponsor_id
     WHERE e.status = 'approved'
       AND e.expires_at >= ?
       AND s.status = 'approved'
     ORDER BY e.starts_at ASC`
  )
    .bind(nowIso)
    .all();

  return c.json({
    events: (results || []).map((e) => ({
      id: e.id,
      sponsorId: e.sponsor_id,
      sponsorName: e.sponsor_name,
      sponsorSlug: e.sponsor_slug,
      isPaidSponsor: Boolean(e.is_paid_sponsor),
      title: e.title,
      description: e.description,
      eventType: e.event_type,
      startsAt: e.starts_at,
      endsAt: e.ends_at || undefined,
      locationText: e.location_text || undefined,
      onlineUrl: e.online_url || undefined,
      registrationUrl: e.registration_url || undefined,
      imageUrl: e.image_url || undefined,
      expiresAt: e.expires_at,
    })),
  });
});

app.get('/api/v1/public/home', async (c) => {
  const nowIso = new Date().toISOString();

  const [sotwRow, spotlightRow, partnerRows, eventRows] = await Promise.all([
    c.env.DB.prepare(
      `SELECT q.*, s.name AS sponsor_name, s.slug AS sponsor_slug, s.is_paid_sponsor
       FROM scripture_of_the_week q
       LEFT JOIN sponsors s ON s.id = q.sponsor_id AND s.status = 'approved'
       WHERE q.status = 'approved' AND q.active_from <= ? AND q.active_until >= ?
       ORDER BY q.active_from DESC
       LIMIT 1`
    )
      .bind(nowIso, nowIso)
      .first(),

    c.env.DB.prepare(
      `SELECT s.*, t.name AS tier_name, t.slug AS tier_slug
       FROM sponsors s
       JOIN sponsorship_tiers t ON t.id = s.tier_id
       WHERE s.status = 'approved' AND s.is_spotlight = 1
         AND (s.sponsorship_starts_at IS NULL OR s.sponsorship_starts_at <= ?)
         AND (s.sponsorship_expires_at IS NULL OR s.sponsorship_expires_at >= ?)
       ORDER BY s.is_paid_sponsor DESC, s.updated_at DESC
       LIMIT 1`
    )
      .bind(nowIso, nowIso)
      .first(),

    c.env.DB.prepare(
      `SELECT s.*, t.name AS tier_name, t.slug AS tier_slug
       FROM sponsors s
       JOIN sponsorship_tiers t ON t.id = s.tier_id
       WHERE s.status = 'approved'
         AND (s.sponsorship_starts_at IS NULL OR s.sponsorship_starts_at <= ?)
         AND (s.sponsorship_expires_at IS NULL OR s.sponsorship_expires_at >= ?)
       ORDER BY s.is_paid_sponsor DESC, s.is_spotlight DESC, s.name ASC`
    )
      .bind(nowIso, nowIso)
      .all(),

    c.env.DB.prepare(
      `SELECT e.*, s.name AS sponsor_name, s.slug AS sponsor_slug, s.is_paid_sponsor
       FROM sponsored_events e
       JOIN sponsors s ON s.id = e.sponsor_id
       WHERE e.status = 'approved' AND e.expires_at >= ? AND s.status = 'approved'
       ORDER BY e.starts_at ASC
       LIMIT 12`
    )
      .bind(nowIso)
      .all(),
  ]);

  return c.json({
    scriptureOfTheWeek: sotwRow
      ? {
          id: sotwRow.id,
          reference: sotwRow.reference,
          chapterId: sotwRow.chapter_id,
          verseStart: sotwRow.verse_start,
          verseEnd: sotwRow.verse_end,
          verseText: sotwRow.verse_text,
          reflection: sotwRow.reflection,
          sponsorId: sotwRow.sponsor_name ? sotwRow.sponsor_id : undefined,
          sponsorName: sotwRow.sponsor_name || undefined,
          sponsorSlug: sotwRow.sponsor_slug || undefined,
          sponsorLabel: sotwRow.sponsor_name ? sotwRow.sponsor_label || `Supported by ${sotwRow.sponsor_name}` : undefined,
          isPaidSponsor: Boolean(sotwRow.is_paid_sponsor),
        }
      : null,
    spotlight: spotlightRow ? serializeSponsorRow(spotlightRow as Record<string, unknown>) : null,
    partners: (partnerRows.results || []).map((r) => serializeSponsorRow(r as Record<string, unknown>)),
    events: (eventRows.results || []).map((e) => ({
      id: e.id,
      sponsorId: e.sponsor_id,
      sponsorName: e.sponsor_name,
      sponsorSlug: e.sponsor_slug,
      isPaidSponsor: Boolean(e.is_paid_sponsor),
      title: e.title,
      description: e.description,
      eventType: e.event_type,
      startsAt: e.starts_at,
      endsAt: e.ends_at || undefined,
      locationText: e.location_text || undefined,
      onlineUrl: e.online_url || undefined,
      registrationUrl: e.registration_url || undefined,
      imageUrl: e.image_url || undefined,
      expiresAt: e.expires_at,
    })),
  });
});

app.get('/api/v1/media/:key', async (c) => {
  const key = c.req.param('key');
  if (!/^[a-zA-Z0-9._-]+$/.test(key)) {
    return c.json({ error: 'Invalid media key' }, 400);
  }

  if (c.env.MEDIA_BUCKET) {
    const object = await c.env.MEDIA_BUCKET.get(key);
    if (object) {
      const headers = new Headers();
      object.writeHttpMetadata(headers);
      headers.set('Cache-Control', 'public, max-age=86400');
      headers.set('X-Content-Type-Options', 'nosniff');
      return new Response(object.body, { headers });
    }
  }

  const blob = await c.env.DB.prepare(
    `SELECT mime_type, data_base64 FROM media_blobs WHERE key = ?`
  )
    .bind(key)
    .first<{ mime_type: string; data_base64: string }>();

  if (!blob) {
    return c.json({ error: 'Media not found' }, 404);
  }

  const binary = Uint8Array.from(atob(blob.data_base64), (ch) => ch.charCodeAt(0));
  return new Response(binary, {
    headers: {
      'Content-Type': blob.mime_type,
      'Cache-Control': 'public, max-age=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
});

app.post('/api/v1/analytics/track', async (c) => {
  const body = await c.req.json<{ sponsorId?: string; metricType?: string }>().catch(() => null);
  if (!body?.sponsorId || !body?.metricType || !ALLOWED_METRICS.has(body.metricType)) {
    return c.json({ error: 'Invalid analytics payload' }, 400);
  }

  const sponsorExists = await c.env.DB.prepare(
    `SELECT id FROM sponsors WHERE id = ? AND status = 'approved'`
  )
    .bind(body.sponsorId)
    .first();

  if (!sponsorExists) {
    return c.json({ error: 'Sponsor not found' }, 404);
  }

  const metricDate = new Date().toISOString().slice(0, 10);
  c.executionCtx.waitUntil(
    c.env.DB.prepare(
      `INSERT INTO sponsor_analytics_daily (metric_date, sponsor_id, metric_type, total_count)
       VALUES (?, ?, ?, 1)
       ON CONFLICT (metric_date, sponsor_id, metric_type)
       DO UPDATE SET total_count = total_count + 1`
    )
      .bind(metricDate, body.sponsorId, body.metricType)
      .run()
  );

  return c.json({ recorded: true });
});

// Admin-protected endpoints (backend-enforced auth + audit trail)
app.post('/api/v1/admin/upload', requireAdmin, async (c) => {
  const form = await c.req.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) {
    return c.json({ error: 'Missing file field' }, 400);
  }
  if (!isAllowedDeclaredImageMime(file.type) || file.size > MAX_IMAGE_BYTES) {
    return c.json({ error: 'Only PNG, JPEG, or WEBP images up to 2 MB are allowed' }, 400);
  }

  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const detectedMime = detectSafeImageMime(bytes);
  if (!detectedMime) {
    return c.json({ error: 'Invalid or unsupported image signature' }, 400);
  }

  const ext = detectedMime === 'image/png' ? 'png' : detectedMime === 'image/webp' ? 'webp' : 'jpg';
  const key = `${crypto.randomUUID()}.${ext}`;

  if (c.env.MEDIA_BUCKET) {
    await c.env.MEDIA_BUCKET.put(key, buffer, {
      httpMetadata: { contentType: detectedMime },
    });
  } else {
    if (bytes.byteLength > 512 * 1024) {
      return c.json({ error: 'Without R2 enabled, uploads are capped at 512 KB' }, 400);
    }
    let binaryStr = '';
    for (let i = 0; i < bytes.length; i++) {
      binaryStr += String.fromCharCode(bytes[i]);
    }
    await c.env.DB.prepare(
      `INSERT INTO media_blobs (key, mime_type, data_base64, size_bytes) VALUES (?, ?, ?, ?)`
    )
      .bind(key, detectedMime, btoa(binaryStr), bytes.byteLength)
      .run();
  }

  await writeAuditLog(c.env.DB, 'admin', 'upload_media', 'media', key, {
    mime: detectedMime,
    bytes: file.size,
  });

  return c.json({ key, url: `/api/v1/media/${key}` }, 201);
});

app.patch('/api/v1/admin/tiers/:id', requireAdmin, async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json<{
    name?: string;
    monthlyPriceMinCents?: number;
    monthlyPriceMaxCents?: number;
    priceDisplay?: string;
    benefits?: string[];
    isActive?: boolean;
  }>();

  await c.env.DB.prepare(
    `UPDATE sponsorship_tiers
     SET name = COALESCE(?, name),
         monthly_price_min_cents = COALESCE(?, monthly_price_min_cents),
         monthly_price_max_cents = COALESCE(?, monthly_price_max_cents),
         price_display = COALESCE(?, price_display),
         benefits_json = COALESCE(?, benefits_json),
         is_active = COALESCE(?, is_active),
         updated_at = datetime('now')
     WHERE id = ?`
  )
    .bind(
      body.name ?? null,
      body.monthlyPriceMinCents ?? null,
      body.monthlyPriceMaxCents ?? null,
      body.priceDisplay ?? null,
      body.benefits ? JSON.stringify(body.benefits) : null,
      body.isActive === undefined ? null : body.isActive ? 1 : 0,
      id
    )
    .run();

  await writeAuditLog(c.env.DB, 'admin', 'update_tier', 'sponsorship_tier', id, body);
  return c.json({ ok: true });
});

app.post('/api/v1/admin/partners', requireAdmin, async (c) => {
  const body = await c.req.json<{
    slug: string;
    name: string;
    category: string;
    denomination?: string;
    shortDescription: string;
    fullDescription: string;
    missionStatement?: string;
    ministryPrograms?: string[];
    logoUrl?: string;
    websiteUrl: string;
    livestreamUrl?: string;
    publicContactEmail?: string;
    publicContactPhone?: string;
    socialLinks?: Record<string, string>;
    tierId: string;
    isPaidSponsor?: boolean;
    status?: string;
    isSpotlight?: boolean;
    sponsorshipStartsAt?: string;
    sponsorshipExpiresAt?: string;
  }>();

  const websiteUrl = sanitizeExternalUrl(body.websiteUrl);
  if (!websiteUrl || !body.name || !body.slug) {
    return c.json({ error: 'Valid name, slug, and websiteUrl are required' }, 400);
  }

  const id = `sp-${crypto.randomUUID().slice(0, 8)}`;
  const status = body.status || 'approved';
  const now = new Date().toISOString();

  await c.env.DB.prepare(
    `INSERT INTO sponsors (
      id, slug, name, category, denomination, short_description, full_description,
      mission_statement, ministry_programs_json, logo_url, website_url, livestream_url,
      public_contact_email, public_contact_phone, social_links_json, tier_id,
      is_paid_sponsor, status, is_spotlight, sponsorship_starts_at, sponsorship_expires_at,
      approved_by, approved_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      body.slug,
      body.name,
      body.category,
      body.denomination || null,
      body.shortDescription,
      body.fullDescription,
      body.missionStatement || null,
      JSON.stringify(body.ministryPrograms || []),
      body.logoUrl || null,
      websiteUrl,
      sanitizeExternalUrl(body.livestreamUrl) || null,
      body.publicContactEmail || null,
      body.publicContactPhone || null,
      JSON.stringify(body.socialLinks || {}),
      body.tierId,
      body.isPaidSponsor ? 1 : 0,
      status,
      body.isSpotlight ? 1 : 0,
      body.sponsorshipStartsAt || null,
      body.sponsorshipExpiresAt || null,
      status === 'approved' ? 'admin' : null,
      status === 'approved' ? now : null
    )
    .run();

  await writeAuditLog(c.env.DB, 'admin', 'create_partner', 'sponsor', id, {
    name: body.name,
    status,
    tierId: body.tierId,
  });

  return c.json({ id }, 201);
});

app.get('/api/v1/public/studies', async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT st.*, s.name AS sponsor_name, s.slug AS sponsor_slug, s.is_paid_sponsor
     FROM sponsored_studies st
     JOIN sponsors s ON s.id = st.sponsor_id
     WHERE st.status = 'approved' AND s.status = 'approved'
     ORDER BY st.created_at DESC`
  ).all();

  return c.json({
    studies: (results || []).map((r) => ({
      id: r.id,
      slug: r.slug,
      sponsorId: r.sponsor_id,
      sponsorName: r.sponsor_name,
      sponsorSlug: r.sponsor_slug,
      isPaidSponsor: Boolean(r.is_paid_sponsor),
      title: r.title,
      description: r.description,
      scriptureRefs: parseJsonArray<string>(r.scripture_refs_json as string | null),
      lessons: parseJsonArray<{
        title: string;
        chapterId: string;
        reference: string;
        summary: string;
      }>(r.lessons_json as string | null),
    })),
  });
});

app.post('/api/v1/public/applications', async (c) => {
  const contentType = c.req.header('Content-Type') || '';
  let orgName = '';
  let category = 'church';
  let denomination = '';
  let websiteRaw = '';
  let contactName = '';
  let contactEmail = '';
  let requestedTierId = 'tier-community';
  let shortDescription = '';
  let proposedContentNotes = '';
  let logoKey: string | null = null;

  if (contentType.includes('multipart/form-data')) {
    const form = await c.req.formData().catch(() => null);
    if (!form) return c.json({ error: 'Invalid form submission' }, 400);
    orgName = String(form.get('organizationName') || '').trim();
    category = String(form.get('category') || 'church').trim();
    denomination = String(form.get('denomination') || '').trim();
    websiteRaw = String(form.get('websiteUrl') || '').trim();
    contactName = String(form.get('contactName') || '').trim();
    contactEmail = String(form.get('contactEmail') || '').trim();
    requestedTierId = String(form.get('requestedTierId') || 'tier-community').trim();
    shortDescription = String(form.get('shortDescription') || '').trim();
    proposedContentNotes = String(form.get('proposedContentNotes') || '').trim();

    const file = form.get('logo');
    if (file instanceof File && file.size > 0) {
      if (!isAllowedDeclaredImageMime(file.type) || file.size > MAX_IMAGE_BYTES) {
        return c.json({ error: 'Logo must be PNG, JPEG, or WEBP up to 2 MB' }, 400);
      }
      const buffer = await file.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      const detectedMime = detectSafeImageMime(bytes);
      if (!detectedMime) {
        return c.json({ error: 'Invalid image file signature' }, 400);
      }
      const ext = detectedMime === 'image/png' ? 'png' : detectedMime === 'image/webp' ? 'webp' : 'jpg';
      logoKey = `app-${crypto.randomUUID()}.${ext}`;
      if (c.env.MEDIA_BUCKET) {
        await c.env.MEDIA_BUCKET.put(logoKey, buffer, { httpMetadata: { contentType: detectedMime } });
      } else {
        if (bytes.byteLength > 512 * 1024) {
          return c.json({ error: 'Logo upload is capped at 512 KB' }, 400);
        }
        let binaryStr = '';
        for (let i = 0; i < bytes.length; i++) binaryStr += String.fromCharCode(bytes[i]);
        await c.env.DB.prepare(
          `INSERT INTO media_blobs (key, mime_type, data_base64, size_bytes) VALUES (?, ?, ?, ?)`
        )
          .bind(logoKey, detectedMime, btoa(binaryStr), bytes.byteLength)
          .run();
      }
    }
  } else {
    const body = await c.req.json<Record<string, unknown>>().catch(() => null);
    if (!body) return c.json({ error: 'Invalid JSON payload' }, 400);
    orgName = String(body.organizationName || '').trim();
    category = String(body.category || 'church').trim();
    denomination = String(body.denomination || '').trim();
    websiteRaw = String(body.websiteUrl || '').trim();
    contactName = String(body.contactName || '').trim();
    contactEmail = String(body.contactEmail || '').trim();
    requestedTierId = String(body.requestedTierId || 'tier-community').trim();
    shortDescription = String(body.shortDescription || '').trim();
    proposedContentNotes = String(body.proposedContentNotes || '').trim();
  }

  const websiteUrl = sanitizeExternalUrl(websiteRaw);
  if (!orgName || !websiteUrl || !contactName || !contactEmail || !shortDescription) {
    return c.json({ error: 'Organization name, valid website URL, contact name, email, and description are required' }, 400);
  }

  const id = `app-${crypto.randomUUID().slice(0, 8)}`;
  await c.env.DB.prepare(
    `INSERT INTO sponsor_applications (
      id, organization_name, category, denomination, website_url, contact_name,
      contact_email, requested_tier_id, logo_key, short_description, proposed_content_notes, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`
  )
    .bind(
      id,
      orgName,
      category,
      denomination || null,
      websiteUrl,
      contactName,
      contactEmail,
      requestedTierId,
      logoKey,
      shortDescription,
      proposedContentNotes || null
    )
    .run();

  return c.json({ id, status: 'pending' }, 201);
});

app.get('/api/v1/admin/overview', requireAdmin, async (c) => {
  const [tiers, partners, applications, scriptures, events, studies, auditLogs] = await Promise.all([
    c.env.DB.prepare(`SELECT * FROM sponsorship_tiers ORDER BY display_order ASC`).all(),
    c.env.DB.prepare(
      `SELECT s.*, t.name AS tier_name, t.slug AS tier_slug
       FROM sponsors s LEFT JOIN sponsorship_tiers t ON t.id = s.tier_id
       ORDER BY s.created_at DESC`
    ).all(),
    c.env.DB.prepare(`SELECT * FROM sponsor_applications ORDER BY created_at DESC LIMIT 100`).all(),
    c.env.DB.prepare(`SELECT * FROM scripture_of_the_week ORDER BY created_at DESC LIMIT 50`).all(),
    c.env.DB.prepare(
      `SELECT e.*, s.name AS sponsor_name FROM sponsored_events e
       LEFT JOIN sponsors s ON s.id = e.sponsor_id
       ORDER BY e.starts_at DESC LIMIT 100`
    ).all(),
    c.env.DB.prepare(
      `SELECT st.*, s.name AS sponsor_name FROM sponsored_studies st
       LEFT JOIN sponsors s ON s.id = st.sponsor_id
       ORDER BY st.created_at DESC LIMIT 100`
    ).all(),
    c.env.DB.prepare(`SELECT * FROM admin_audit_logs ORDER BY created_at DESC LIMIT 50`).all(),
  ]);

  return c.json({
    tiers: tiers.results || [],
    partners: partners.results || [],
    applications: applications.results || [],
    scriptures: scriptures.results || [],
    events: events.results || [],
    studies: studies.results || [],
    auditLogs: auditLogs.results || [],
  });
});

app.post('/api/v1/admin/applications/:id/review', requireAdmin, async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json<{ decision?: 'approve' | 'reject'; isPaidSponsor?: boolean; tierId?: string }>();
  if (body.decision !== 'approve' && body.decision !== 'reject') {
    return c.json({ error: 'decision must be approve or reject' }, 400);
  }

  const appRow = await c.env.DB.prepare(`SELECT * FROM sponsor_applications WHERE id = ?`)
    .bind(id)
    .first<Record<string, unknown>>();
  if (!appRow) return c.json({ error: 'Application not found' }, 404);

  const now = new Date().toISOString();
  const nextStatus = body.decision === 'approve' ? 'approved' : 'rejected';

  await c.env.DB.prepare(
    `UPDATE sponsor_applications SET status = ?, reviewed_by = 'admin', reviewed_at = ? WHERE id = ?`
  )
    .bind(nextStatus, now, id)
    .run();

  let createdPartnerId: string | null = null;
  if (body.decision === 'approve') {
    createdPartnerId = `sp-${crypto.randomUUID().slice(0, 8)}`;
    const baseSlug = String(appRow.organization_name || 'partner')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40);
    const slug = `${baseSlug}-${createdPartnerId.slice(-4)}`;
    const tierId = body.tierId || (appRow.requested_tier_id as string) || 'tier-community';
    const isPaid = body.isPaidSponsor ? 1 : 0;
    const logoUrl = appRow.logo_key ? `/api/v1/media/${String(appRow.logo_key)}` : null;

    await c.env.DB.prepare(
      `INSERT INTO sponsors (
        id, slug, name, category, denomination, short_description, full_description,
        logo_url, website_url, public_contact_email, tier_id, is_paid_sponsor,
        status, sponsorship_starts_at, manual_payment_status, approved_by, approved_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'approved', ?, ?, 'admin', ?)`
    )
      .bind(
        createdPartnerId,
        slug,
        appRow.organization_name,
        appRow.category,
        appRow.denomination || null,
        appRow.short_description,
        appRow.short_description,
        logoUrl,
        appRow.website_url,
        appRow.contact_email,
        tierId,
        isPaid,
        now,
        isPaid ? 'pending' : 'n/a',
        now
      )
      .run();
  }

  await writeAuditLog(c.env.DB, 'admin', `application_${body.decision}`, 'sponsor_application', id, {
    organizationName: appRow.organization_name,
    createdPartnerId,
  });

  return c.json({ ok: true, status: nextStatus, partnerId: createdPartnerId });
});

app.patch('/api/v1/admin/partners/:id', requireAdmin, async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json<Record<string, unknown>>();
  const now = new Date().toISOString();

  await c.env.DB.prepare(
    `UPDATE sponsors
     SET name = COALESCE(?, name),
         short_description = COALESCE(?, short_description),
         full_description = COALESCE(?, full_description),
         tier_id = COALESCE(?, tier_id),
         is_paid_sponsor = COALESCE(?, is_paid_sponsor),
         status = COALESCE(?, status),
         is_featured_explore = COALESCE(?, is_featured_explore),
         is_spotlight = COALESCE(?, is_spotlight),
         sponsorship_starts_at = COALESCE(?, sponsorship_starts_at),
         sponsorship_expires_at = COALESCE(?, sponsorship_expires_at),
         manual_payment_status = COALESCE(?, manual_payment_status),
         renewal_status = COALESCE(?, renewal_status),
         updated_at = ?
     WHERE id = ?`
  )
    .bind(
      (body.name as string | undefined) ?? null,
      (body.shortDescription as string | undefined) ?? null,
      (body.fullDescription as string | undefined) ?? null,
      (body.tierId as string | undefined) ?? null,
      body.isPaidSponsor === undefined ? null : body.isPaidSponsor ? 1 : 0,
      (body.status as string | undefined) ?? null,
      body.isFeaturedExplore === undefined ? null : body.isFeaturedExplore ? 1 : 0,
      body.isSpotlight === undefined ? null : body.isSpotlight ? 1 : 0,
      (body.sponsorshipStartsAt as string | undefined) ?? null,
      (body.sponsorshipExpiresAt as string | undefined) ?? null,
      (body.manualPaymentStatus as string | undefined) ?? null,
      (body.renewalStatus as string | undefined) ?? null,
      now,
      id
    )
    .run();

  await writeAuditLog(c.env.DB, 'admin', 'update_partner', 'sponsor', id, body);
  return c.json({ ok: true });
});

app.post('/api/v1/admin/scripture', requireAdmin, async (c) => {
  const body = await c.req.json<{
    reference: string;
    chapterId: string;
    verseStart: number;
    verseEnd: number;
    verseText: string;
    reflection: string;
    sponsorId?: string;
    sponsorLabel?: string;
    activeFrom?: string;
    activeUntil?: string;
    status?: string;
  }>();

  if (!body.reference || !body.chapterId || !body.verseText || !body.reflection) {
    return c.json({ error: 'reference, chapterId, verseText, and reflection are required' }, 400);
  }

  const id = `sotw-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  const nextWeek = new Date(Date.now() + 7 * 86400_000).toISOString();

  await c.env.DB.prepare(
    `INSERT INTO scripture_of_the_week (
      id, reference, chapter_id, verse_start, verse_end, verse_text, reflection,
      sponsor_id, sponsor_label, status, active_from, active_until, approved_by, approved_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'admin', ?)`
  )
    .bind(
      id,
      body.reference,
      body.chapterId,
      body.verseStart || 1,
      body.verseEnd || body.verseStart || 1,
      body.verseText,
      body.reflection,
      body.sponsorId || null,
      body.sponsorLabel || null,
      body.status || 'approved',
      body.activeFrom || now,
      body.activeUntil || nextWeek,
      now
    )
    .run();

  await writeAuditLog(c.env.DB, 'admin', 'create_scripture', 'scripture_of_the_week', id, {
    reference: body.reference,
    sponsorId: body.sponsorId || null,
  });

  return c.json({ id }, 201);
});

app.post('/api/v1/admin/events', requireAdmin, async (c) => {
  const body = await c.req.json<{
    sponsorId: string;
    title: string;
    description: string;
    eventType: string;
    startsAt: string;
    endsAt?: string;
    locationText?: string;
    onlineUrl?: string;
    registrationUrl?: string;
    expiresAt?: string;
    status?: string;
  }>();

  if (!body.sponsorId || !body.title || !body.description || !body.startsAt) {
    return c.json({ error: 'sponsorId, title, description, and startsAt are required' }, 400);
  }

  const id = `evt-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  const defaultExpiry = new Date(new Date(body.startsAt).getTime() + 7 * 86400_000).toISOString();

  await c.env.DB.prepare(
    `INSERT INTO sponsored_events (
      id, sponsor_id, title, description, event_type, starts_at, ends_at,
      location_text, online_url, registration_url, expires_at, status, approved_by, approved_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'admin', ?)`
  )
    .bind(
      id,
      body.sponsorId,
      body.title,
      body.description,
      body.eventType || 'community',
      body.startsAt,
      body.endsAt || null,
      body.locationText || null,
      sanitizeExternalUrl(body.onlineUrl) || null,
      sanitizeExternalUrl(body.registrationUrl) || null,
      body.expiresAt || defaultExpiry,
      body.status || 'approved',
      now
    )
    .run();

  await writeAuditLog(c.env.DB, 'admin', 'create_event', 'sponsored_event', id, {
    title: body.title,
    sponsorId: body.sponsorId,
  });

  return c.json({ id }, 201);
});

app.patch('/api/v1/admin/events/:id', requireAdmin, async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json<{ status?: 'approved' | 'rejected' | 'expired' }>();
  if (!body.status) return c.json({ error: 'status is required' }, 400);
  const now = new Date().toISOString();

  await c.env.DB.prepare(
    `UPDATE sponsored_events SET status = ?, approved_by = 'admin', approved_at = ? WHERE id = ?`
  )
    .bind(body.status, now, id)
    .run();

  await writeAuditLog(c.env.DB, 'admin', `event_${body.status}`, 'sponsored_event', id, body);
  return c.json({ ok: true });
});

app.post('/api/v1/admin/studies', requireAdmin, async (c) => {
  const body = await c.req.json<{
    sponsorId: string;
    title: string;
    description: string;
    scriptureRefs: string[];
    lessons: Array<{ title: string; chapterId: string; reference: string; summary: string }>;
    status?: string;
  }>();

  if (!body.sponsorId || !body.title || !body.description) {
    return c.json({ error: 'sponsorId, title, and description are required' }, 400);
  }

  const id = `study-${crypto.randomUUID().slice(0, 8)}`;
  const slug = `${body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}-${id.slice(-4)}`;
  const now = new Date().toISOString();

  await c.env.DB.prepare(
    `INSERT INTO sponsored_studies (
      id, slug, sponsor_id, title, description, scripture_refs_json, lessons_json,
      status, approved_by, approved_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'admin', ?)`
  )
    .bind(
      id,
      slug,
      body.sponsorId,
      body.title,
      body.description,
      JSON.stringify(body.scriptureRefs || []),
      JSON.stringify(body.lessons || []),
      body.status || 'approved',
      now
    )
    .run();

  await writeAuditLog(c.env.DB, 'admin', 'create_study', 'sponsored_study', id, {
    title: body.title,
    sponsorId: body.sponsorId,
  });

  return c.json({ id }, 201);
});

app.patch('/api/v1/admin/studies/:id', requireAdmin, async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json<{ status?: 'approved' | 'rejected' | 'archived' }>();
  if (!body.status) return c.json({ error: 'status is required' }, 400);
  const now = new Date().toISOString();

  await c.env.DB.prepare(
    `UPDATE sponsored_studies SET status = ?, approved_by = 'admin', approved_at = ? WHERE id = ?`
  )
    .bind(body.status, now, id)
    .run();

  await writeAuditLog(c.env.DB, 'admin', `study_${body.status}`, 'sponsored_study', id, body);
  return c.json({ ok: true });
});

app.post('/api/v1/admin/partners/:id/report-token', requireAdmin, async (c) => {
  const id = c.req.param('id');
  const token = crypto.randomUUID();
  await c.env.DB.prepare(
    `UPDATE sponsors SET report_token = ?, updated_at = datetime('now') WHERE id = ?`
  )
    .bind(token, id)
    .run();

  await writeAuditLog(c.env.DB, 'admin', 'rotate_report_token', 'sponsor', id, {});
  return c.json({ reportToken: token });
});

app.get('/api/v1/public/sponsor-report', async (c) => {
  const token = (c.req.query('token') || '').trim();
  if (!token || token.length < 16) {
    return c.json({ error: 'Valid report token is required' }, 401);
  }

  const sponsor = await c.env.DB.prepare(
    `SELECT s.id, s.name, s.category, s.status, s.is_paid_sponsor,
            s.sponsorship_starts_at, s.sponsorship_expires_at, t.name AS tier_name
     FROM sponsors s
     JOIN sponsorship_tiers t ON t.id = s.tier_id
     WHERE s.report_token = ? AND s.status = 'approved'`
  )
    .bind(token)
    .first<Record<string, unknown>>();

  if (!sponsor) {
    return c.json({ error: 'Invalid or expired report token' }, 404);
  }

  const daysParam = Number(c.req.query('days') || '30');
  const days = Number.isFinite(daysParam) && daysParam > 0 && daysParam <= 365 ? Math.floor(daysParam) : 30;
  const sinceDate = new Date(Date.now() - days * 86400_000).toISOString().slice(0, 10);

  const { results } = await c.env.DB.prepare(
    `SELECT metric_type, SUM(total_count) AS total
     FROM sponsor_analytics_daily
     WHERE sponsor_id = ? AND metric_date >= ?
     GROUP BY metric_type`
  )
    .bind(sponsor.id, sinceDate)
    .all();

  return c.json({
    sponsor: {
      id: sponsor.id,
      name: sponsor.name,
      category: sponsor.category,
      tierName: sponsor.tier_name,
      isPaidSponsor: Boolean(sponsor.is_paid_sponsor),
      sponsorshipStartsAt: sponsor.sponsorship_starts_at || undefined,
      sponsorshipExpiresAt: sponsor.sponsorship_expires_at || undefined,
    },
    days,
    sinceDate,
    metrics: results || [],
  });
});

app.get('/api/v1/admin/analytics', requireAdmin, async (c) => {
  const daysParam = Number(c.req.query('days') || '30');
  const days = Number.isFinite(daysParam) && daysParam > 0 && daysParam <= 365 ? Math.floor(daysParam) : 30;
  const sinceDate = new Date(Date.now() - days * 86400_000).toISOString().slice(0, 10);

  const { results } = await c.env.DB.prepare(
    `SELECT a.sponsor_id, s.name AS sponsor_name, a.metric_type, SUM(a.total_count) AS total
     FROM sponsor_analytics_daily a
     JOIN sponsors s ON s.id = a.sponsor_id
     WHERE a.metric_date >= ?
     GROUP BY a.sponsor_id, s.name, a.metric_type
     ORDER BY s.name ASC`
  )
    .bind(sinceDate)
    .all();

  return c.json({ days, sinceDate, rows: results || [] });
});

app.get('/api/v1/admin/audit-logs', requireAdmin, async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT * FROM admin_audit_logs ORDER BY created_at DESC LIMIT 100`
  ).all();
  return c.json({ logs: results || [] });
});

registerCloudSyncRoutes(app);

export default app;
