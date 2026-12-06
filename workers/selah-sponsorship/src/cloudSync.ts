import type { Hono } from 'hono';
import { timingSafeTokenMatch } from './auth';

const SYNC_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const MAX_PAYLOAD_BYTES = 1_500_000;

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

async function hashPin(pin: string, salt: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(`${salt}:${pin}`)
  );
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

function normalizeSyncCode(input: unknown): string {
  return typeof input === 'string' ? input.trim().toUpperCase() : '';
}

function normalizePin(input: unknown): string {
  return typeof input === 'string' ? input.trim() : '';
}

export function registerCloudSyncRoutes<T extends { Bindings: Env }>(app: Hono<T>) {
  app.post('/api/v1/sync/create', async (c) => {
    const body = await c.req.json<{ pin?: unknown; payload?: unknown }>().catch(() => null);
    if (!body) return c.json({ error: 'Invalid JSON request body' }, 400);

    const pin = normalizePin(body.pin);
    if (pin.length < 4 || pin.length > 32) {
      return c.json({ error: 'Recovery PIN must be between 4 and 32 characters.' }, 400);
    }
    if (!body.payload || typeof body.payload !== 'object') {
      return c.json({ error: 'Study backup payload is required.' }, 400);
    }

    const payloadJson = JSON.stringify(body.payload);
    if (payloadJson.length > MAX_PAYLOAD_BYTES) {
      return c.json({ error: 'Backup payload exceeds 1.5 MB limit.' }, 413);
    }

    const syncCode = generateSyncCode();
    const salt = generateSalt();
    const pinHash = await hashPin(pin, salt);
    const now = new Date().toISOString();

    await c.env.DB.prepare(
      `INSERT INTO cloud_sync_profiles (sync_code, pin_salt, pin_hash, payload_json, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
      .bind(syncCode, salt, pinHash, payloadJson, now, now)
      .run();

    return c.json({ ok: true, syncCode, updatedAt: now });
  });

  app.post('/api/v1/sync/push', async (c) => {
    const body = await c.req
      .json<{ syncCode?: unknown; pin?: unknown; payload?: unknown }>()
      .catch(() => null);
    if (!body) return c.json({ error: 'Invalid JSON request body' }, 400);

    const syncCode = normalizeSyncCode(body.syncCode);
    const pin = normalizePin(body.pin);
    if (!/^SELAH-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(syncCode) || !pin) {
      return c.json({ error: 'Valid Sync Code and Recovery PIN are required.' }, 400);
    }
    if (!body.payload || typeof body.payload !== 'object') {
      return c.json({ error: 'Study backup payload is required.' }, 400);
    }

    const payloadJson = JSON.stringify(body.payload);
    if (payloadJson.length > MAX_PAYLOAD_BYTES) {
      return c.json({ error: 'Backup payload exceeds 1.5 MB limit.' }, 413);
    }

    const row = await c.env.DB.prepare(
      `SELECT pin_salt, pin_hash FROM cloud_sync_profiles WHERE sync_code = ?`
    )
      .bind(syncCode)
      .first<{ pin_salt: string; pin_hash: string }>();

    if (!row) {
      return c.json({ error: 'Sync Code not found.' }, 404);
    }

    const candidateHash = await hashPin(pin, row.pin_salt);
    const pinValid = await timingSafeTokenMatch(candidateHash, row.pin_hash);
    if (!pinValid) {
      return c.json({ error: 'Incorrect Recovery PIN.' }, 401);
    }

    const now = new Date().toISOString();
    await c.env.DB.prepare(
      `UPDATE cloud_sync_profiles SET payload_json = ?, updated_at = ? WHERE sync_code = ?`
    )
      .bind(payloadJson, now, syncCode)
      .run();

    return c.json({ ok: true, syncCode, updatedAt: now });
  });

  app.post('/api/v1/sync/restore', async (c) => {
    const body = await c.req.json<{ syncCode?: unknown; pin?: unknown }>().catch(() => null);
    if (!body) return c.json({ error: 'Invalid JSON request body' }, 400);

    const syncCode = normalizeSyncCode(body.syncCode);
    const pin = normalizePin(body.pin);
    if (!/^SELAH-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(syncCode) || !pin) {
      return c.json({ error: 'Valid Sync Code and Recovery PIN are required.' }, 400);
    }

    const row = await c.env.DB.prepare(
      `SELECT pin_salt, pin_hash, payload_json, updated_at
       FROM cloud_sync_profiles
       WHERE sync_code = ?`
    )
      .bind(syncCode)
      .first<{ pin_salt: string; pin_hash: string; payload_json: string; updated_at: string }>();

    if (!row) {
      return c.json({ error: 'Sync Code not found.' }, 404);
    }

    const candidateHash = await hashPin(pin, row.pin_salt);
    const pinValid = await timingSafeTokenMatch(candidateHash, row.pin_hash);
    if (!pinValid) {
      return c.json({ error: 'Incorrect Recovery PIN.' }, 401);
    }

    let payload: unknown = null;
    try {
      payload = JSON.parse(row.payload_json);
    } catch {
      return c.json({ error: 'Stored backup data is corrupted.' }, 500);
    }

    return c.json({ ok: true, syncCode, updatedAt: row.updated_at, payload });
  });
}
