import type { Hono } from 'hono';
import { timingSafeTokenMatch } from './auth';

const SYNC_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const MAX_PAYLOAD_BYTES = 1_500_000;
const PBKDF2_ITERATIONS = 100_000;
const MIN_PIN_LENGTH = 8;
const MAX_PIN_LENGTH = 64;

const CREATE_DAILY_LIMIT = 5;
const AUTH_WINDOW_MS = 15 * 60_000;
const AUTH_WINDOW_LIMIT = 30;
const MAX_FAILED_ATTEMPTS = 5;
const BASE_LOCKOUT_MS = 15 * 60_000;
const EXTENDED_LOCKOUT_MS = 60 * 60_000;

interface SyncProfileRow {
  pin_salt: string;
  pin_hash: string;
  payload_json?: string;
  updated_at?: string;
  failed_attempts: number;
  locked_until: string | null;
}

function generateSyncCode(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let part1 = '';
  let part2 = '';
  for (let i = 0; i < 4; i++) {
    part1 += SYNC_ALPHABET[bytes[i] % SYNC_ALPHABET.length];
    part2 += SYNC_ALPHABET[bytes[i + 4] % SYNC_ALPHABET.length];
  }
  return `SELAH-${part1}-${part2}`;
}

function generateSalt(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashPinPbkdf2(
  pin: string,
  salt: string,
  iterations: number = PBKDF2_ITERATIONS
): Promise<string> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(pin),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: new TextEncoder().encode(`selah-sync-auth-v2:${salt}`),
      iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  const hex = Array.from(new Uint8Array(derived), (b) => b.toString(16).padStart(2, '0')).join('');
  return `pbkdf2$${iterations}$${hex}`;
}

async function verifyPinHash(pin: string, salt: string, storedHash: string): Promise<boolean> {
  if (storedHash.startsWith('pbkdf2$')) {
    const parts = storedHash.split('$');
    const iterations = Number(parts[1]);
    if (!Number.isFinite(iterations) || iterations < 10_000 || iterations > 100_000) {
      return false;
    }
    const candidate = await hashPinPbkdf2(pin, salt, iterations);
    return timingSafeTokenMatch(candidate, storedHash);
  }
  // Legacy fallback for pre-v2 SHA-256 hashes
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(`${salt}:${pin}`)
  );
  const legacyCandidate = Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, '0')
  ).join('');
  return timingSafeTokenMatch(legacyCandidate, storedHash);
}

function normalizeSyncCode(input: unknown): string {
  return typeof input === 'string' ? input.trim().toUpperCase() : '';
}

function normalizePin(input: unknown): string {
  return typeof input === 'string' ? input.trim() : '';
}

function isWeakPin(pin: string): boolean {
  if (pin.length < MIN_PIN_LENGTH || pin.length > MAX_PIN_LENGTH) return true;
  // Reject all-identical characters (e.g. "00000000" or "aaaaaaaa")
  if (/^(.)\1+$/.test(pin)) return true;
  return false;
}

function isValidEncryptedEnvelope(payload: unknown): boolean {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return false;
  const p = payload as Record<string, unknown>;
  if (
    (p.v === 1 || p.v === 2) &&
    p.alg === 'AES-256-GCM' &&
    p.kdf === 'PBKDF2-SHA256' &&
    typeof p.iterations === 'number' &&
    p.iterations >= 50_000 &&
    typeof p.salt === 'string' &&
    p.salt.length >= 16 &&
    typeof p.iv === 'string' &&
    p.iv.length >= 12 &&
    typeof p.ciphertext === 'string' &&
    p.ciphertext.length >= 16
  ) {
    return true;
  }
  return false;
}

function getClientIp(c: { req: { header: (name: string) => string | undefined } }): string {
  return (
    c.req.header('CF-Connecting-IP') ||
    c.req.header('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

async function enforceIpRateLimit(
  db: D1Database,
  bucketKey: string,
  windowMs: number,
  maxRequests: number
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const now = Date.now();
  const row = await db
    .prepare(`SELECT window_start_ms, request_count FROM sync_rate_limits WHERE rate_key = ?`)
    .bind(bucketKey)
    .first<{ window_start_ms: number; request_count: number }>();

  if (!row || now - row.window_start_ms >= windowMs) {
    await db
      .prepare(
        `INSERT INTO sync_rate_limits (rate_key, window_start_ms, request_count)
         VALUES (?, ?, 1)
         ON CONFLICT(rate_key) DO UPDATE SET window_start_ms = ?, request_count = 1`
      )
      .bind(bucketKey, now, now)
      .run();
    return { allowed: true, retryAfterSec: 0 };
  }

  if (row.request_count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((row.window_start_ms + windowMs - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  await db
    .prepare(`UPDATE sync_rate_limits SET request_count = request_count + 1 WHERE rate_key = ?`)
    .bind(bucketKey)
    .run();

  return { allowed: true, retryAfterSec: 0 };
}

async function recordFailedAttempt(
  db: D1Database,
  syncCode: string,
  prevAttempts: number
): Promise<{ locked: boolean; retryAfterMinutes: number }> {
  const nextAttempts = prevAttempts + 1;
  let lockedUntil: string | null = null;
  let retryAfterMinutes = 0;

  if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
    const lockMs = nextAttempts >= 8 ? EXTENDED_LOCKOUT_MS : BASE_LOCKOUT_MS;
    lockedUntil = new Date(Date.now() + lockMs).toISOString();
    retryAfterMinutes = Math.ceil(lockMs / 60_000);
  }

  await db
    .prepare(
      `UPDATE cloud_sync_profiles SET failed_attempts = ?, locked_until = ? WHERE sync_code = ?`
    )
    .bind(nextAttempts, lockedUntil, syncCode)
    .run();

  return { locked: Boolean(lockedUntil), retryAfterMinutes };
}

async function clearFailedAttempts(db: D1Database, syncCode: string): Promise<void> {
  await db
    .prepare(
      `UPDATE cloud_sync_profiles SET failed_attempts = 0, locked_until = NULL WHERE sync_code = ?`
    )
    .bind(syncCode)
    .run();
}

export function registerCloudSyncRoutes<T extends { Bindings: Env }>(app: Hono<T>) {
  app.post('/api/v1/sync/create', async (c) => {
    const ip = getClientIp(c);
    const rate = await enforceIpRateLimit(
      c.env.DB,
      `sync-create:${ip}`,
      24 * 60 * 60_000,
      CREATE_DAILY_LIMIT
    );
    if (!rate.allowed) {
      c.header('Retry-After', String(rate.retryAfterSec));
      return c.json(
        { error: 'Too many Cloud Sync profiles created from this network today. Try again later.' },
        429
      );
    }

    const body = await c.req.json<{ pin?: unknown; payload?: unknown }>().catch(() => null);
    if (!body) return c.json({ error: 'Invalid JSON request body' }, 400);

    const pin = normalizePin(body.pin);
    if (isWeakPin(pin)) {
      return c.json(
        {
          error: `Recovery passphrase must be ${MIN_PIN_LENGTH}–${MAX_PIN_LENGTH} characters and cannot repeat a single character.`,
        },
        400
      );
    }
    if (!isValidEncryptedEnvelope(body.payload)) {
      return c.json(
        { error: 'Backup payload must be encrypted client-side before upload.' },
        400
      );
    }

    const payloadJson = JSON.stringify(body.payload);
    if (payloadJson.length > MAX_PAYLOAD_BYTES) {
      return c.json({ error: 'Backup payload exceeds 1.5 MB limit.' }, 413);
    }

    const syncCode = generateSyncCode();
    const salt = generateSalt();
    const pinHash = await hashPinPbkdf2(pin, salt);
    const now = new Date().toISOString();

    await c.env.DB.prepare(
      `INSERT INTO cloud_sync_profiles (sync_code, pin_salt, pin_hash, payload_json, created_at, updated_at, failed_attempts, locked_until)
       VALUES (?, ?, ?, ?, ?, ?, 0, NULL)`
    )
      .bind(syncCode, salt, pinHash, payloadJson, now, now)
      .run();

    return c.json({ ok: true, syncCode, updatedAt: now });
  });

  app.post('/api/v1/sync/push', async (c) => {
    const ip = getClientIp(c);
    const rate = await enforceIpRateLimit(
      c.env.DB,
      `sync-auth:${ip}`,
      AUTH_WINDOW_MS,
      AUTH_WINDOW_LIMIT
    );
    if (!rate.allowed) {
      c.header('Retry-After', String(rate.retryAfterSec));
      return c.json({ error: 'Too many sync requests. Please wait a few minutes.' }, 429);
    }

    const body = await c.req
      .json<{ syncCode?: unknown; pin?: unknown; payload?: unknown }>()
      .catch(() => null);
    if (!body) return c.json({ error: 'Invalid JSON request body' }, 400);

    const syncCode = normalizeSyncCode(body.syncCode);
    const pin = normalizePin(body.pin);
    if (!/^SELAH-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(syncCode) || !pin) {
      return c.json({ error: 'Valid Sync Code and Recovery Passphrase are required.' }, 400);
    }
    if (!isValidEncryptedEnvelope(body.payload)) {
      return c.json(
        { error: 'Backup payload must be encrypted client-side before upload.' },
        400
      );
    }

    const payloadJson = JSON.stringify(body.payload);
    if (payloadJson.length > MAX_PAYLOAD_BYTES) {
      return c.json({ error: 'Backup payload exceeds 1.5 MB limit.' }, 413);
    }

    const row = await c.env.DB.prepare(
      `SELECT pin_salt, pin_hash, failed_attempts, locked_until
       FROM cloud_sync_profiles WHERE sync_code = ?`
    )
      .bind(syncCode)
      .first<SyncProfileRow>();

    if (!row) {
      return c.json({ error: 'Sync Code not found.' }, 404);
    }

    if (row.locked_until && Date.parse(row.locked_until) > Date.now()) {
      const waitMins = Math.max(1, Math.ceil((Date.parse(row.locked_until) - Date.now()) / 60_000));
      return c.json(
        { error: `Sync Code temporarily locked after failed attempts. Try again in ${waitMins} min.` },
        429
      );
    }

    const pinValid = await verifyPinHash(pin, row.pin_salt, row.pin_hash);
    if (!pinValid) {
      const lockState = await recordFailedAttempt(c.env.DB, syncCode, row.failed_attempts || 0);
      if (lockState.locked) {
        return c.json(
          {
            error: `Too many incorrect attempts. Sync Code locked for ${lockState.retryAfterMinutes} minutes.`,
          },
          429
        );
      }
      return c.json({ error: 'Incorrect Recovery Passphrase.' }, 401);
    }

    // Upgrade legacy SHA-256 hashes to PBKDF2 upon successful authentication
    const nextHash = row.pin_hash.startsWith('pbkdf2$')
      ? row.pin_hash
      : await hashPinPbkdf2(pin, row.pin_salt);

    const now = new Date().toISOString();
    await c.env.DB.prepare(
      `UPDATE cloud_sync_profiles
       SET payload_json = ?, pin_hash = ?, updated_at = ?, failed_attempts = 0, locked_until = NULL
       WHERE sync_code = ?`
    )
      .bind(payloadJson, nextHash, now, syncCode)
      .run();

    return c.json({ ok: true, syncCode, updatedAt: now });
  });

  app.post('/api/v1/sync/restore', async (c) => {
    const ip = getClientIp(c);
    const rate = await enforceIpRateLimit(
      c.env.DB,
      `sync-auth:${ip}`,
      AUTH_WINDOW_MS,
      AUTH_WINDOW_LIMIT
    );
    if (!rate.allowed) {
      c.header('Retry-After', String(rate.retryAfterSec));
      return c.json({ error: 'Too many restore attempts. Please wait a few minutes.' }, 429);
    }

    const body = await c.req.json<{ syncCode?: unknown; pin?: unknown }>().catch(() => null);
    if (!body) return c.json({ error: 'Invalid JSON request body' }, 400);

    const syncCode = normalizeSyncCode(body.syncCode);
    const pin = normalizePin(body.pin);
    if (!/^SELAH-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(syncCode) || !pin) {
      return c.json({ error: 'Valid Sync Code and Recovery Passphrase are required.' }, 400);
    }

    const row = await c.env.DB.prepare(
      `SELECT pin_salt, pin_hash, payload_json, updated_at, failed_attempts, locked_until
       FROM cloud_sync_profiles
       WHERE sync_code = ?`
    )
      .bind(syncCode)
      .first<SyncProfileRow>();

    if (!row) {
      return c.json({ error: 'Sync Code not found.' }, 404);
    }

    if (row.locked_until && Date.parse(row.locked_until) > Date.now()) {
      const waitMins = Math.max(1, Math.ceil((Date.parse(row.locked_until) - Date.now()) / 60_000));
      return c.json(
        { error: `Sync Code temporarily locked after failed attempts. Try again in ${waitMins} min.` },
        429
      );
    }

    const pinValid = await verifyPinHash(pin, row.pin_salt, row.pin_hash);
    if (!pinValid) {
      const lockState = await recordFailedAttempt(c.env.DB, syncCode, row.failed_attempts || 0);
      if (lockState.locked) {
        return c.json(
          {
            error: `Too many incorrect attempts. Sync Code locked for ${lockState.retryAfterMinutes} minutes.`,
          },
          429
        );
      }
      return c.json({ error: 'Incorrect Recovery Passphrase.' }, 401);
    }

    if (row.failed_attempts > 0 || row.locked_until) {
      await clearFailedAttempts(c.env.DB, syncCode);
    }

    let payload: unknown = null;
    try {
      payload = JSON.parse(row.payload_json || 'null');
    } catch {
      return c.json({ error: 'Stored backup data is corrupted.' }, 500);
    }

    return c.json({ ok: true, syncCode, updatedAt: row.updated_at, payload });
  });

  app.post('/api/v1/sync/delete', async (c) => {
    const ip = getClientIp(c);
    const rate = await enforceIpRateLimit(
      c.env.DB,
      `sync-auth:${ip}`,
      AUTH_WINDOW_MS,
      AUTH_WINDOW_LIMIT
    );
    if (!rate.allowed) {
      c.header('Retry-After', String(rate.retryAfterSec));
      return c.json({ error: 'Too many requests. Please wait a few minutes.' }, 429);
    }

    const body = await c.req.json<{ syncCode?: unknown; pin?: unknown }>().catch(() => null);
    if (!body) return c.json({ error: 'Invalid JSON request body' }, 400);

    const syncCode = normalizeSyncCode(body.syncCode);
    const pin = normalizePin(body.pin);
    if (!/^SELAH-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(syncCode) || !pin) {
      return c.json({ error: 'Valid Sync Code and Recovery Passphrase are required.' }, 400);
    }

    const row = await c.env.DB.prepare(
      `SELECT pin_salt, pin_hash, failed_attempts, locked_until
       FROM cloud_sync_profiles
       WHERE sync_code = ?`
    )
      .bind(syncCode)
      .first<SyncProfileRow>();

    if (!row) {
      return c.json({ error: 'Sync Code not found.' }, 404);
    }

    if (row.locked_until && Date.parse(row.locked_until) > Date.now()) {
      const waitMins = Math.max(1, Math.ceil((Date.parse(row.locked_until) - Date.now()) / 60_000));
      return c.json(
        { error: `Sync Code temporarily locked after failed attempts. Try again in ${waitMins} min.` },
        429
      );
    }

    const pinValid = await verifyPinHash(pin, row.pin_salt, row.pin_hash);
    if (!pinValid) {
      await recordFailedAttempt(c.env.DB, syncCode, row.failed_attempts || 0);
      return c.json({ error: 'Incorrect Recovery Passphrase.' }, 401);
    }

    await c.env.DB.prepare(`DELETE FROM cloud_sync_profiles WHERE sync_code = ?`)
      .bind(syncCode)
      .run();

    return c.json({ ok: true, deleted: true, syncCode });
  });
}
