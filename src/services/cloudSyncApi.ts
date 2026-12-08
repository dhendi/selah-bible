import type { SelahStudyBackup } from '../store/useStudyStore';

const API_BASE =
  (import.meta.env.VITE_SPONSORSHIP_API_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://selah-sponsorship.dhendpanda.workers.dev';

const CLOUD_SYNC_META_KEY = 'selah_cloud_sync_meta_v1';
const CLOUD_SYNC_SESSION_PIN_KEY = 'selah_cloud_sync_session_pin_v1';
const PBKDF2_ITERATIONS = 100_000;

export const MIN_RECOVERY_PIN_LENGTH = 8;

export interface CloudSyncMeta {
  syncCode: string;
  lastSyncedAt: string;
}

export interface SelahEncryptedBackupEnvelope {
  v: 1 | 2;
  alg: 'AES-256-GCM';
  kdf: 'PBKDF2-SHA256';
  iterations: number;
  salt: string;
  iv: string;
  ciphertext: string;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

/**
 * Derives a domain-separated authentication credential sent to the server.
 * The raw user passphrase never leaves the device and cannot be recovered from this value.
 */
async function deriveServerAuthCredential(passphrase: string): Promise<string> {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    throw new Error('WebCrypto is unavailable in this browser.');
  }
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(`selah-zk-auth-v2:${passphrase}`),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: new TextEncoder().encode('selah-zk-auth-credential-salt-v2'),
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function deriveAesKey(
  passphrase: string,
  salt: Uint8Array,
  iterations: number,
  domainVersion: 1 | 2 = 2
): Promise<CryptoKey> {
  const prefix = domainVersion === 2 ? 'selah-e2ee-v2:' : 'selah-e2ee-v1:';
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(`${prefix}${passphrase}`),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  const saltCopy = new Uint8Array(salt).buffer;
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: saltCopy,
      iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptBackupPayload(
  passphrase: string,
  payload: SelahStudyBackup
): Promise<SelahEncryptedBackupEnvelope> {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    throw new Error('WebCrypto encryption is unavailable in this browser.');
  }
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt, PBKDF2_ITERATIONS, 2);
  const plaintext = new TextEncoder().encode(JSON.stringify(payload));
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    plaintext
  );
  return {
    v: 2,
    alg: 'AES-256-GCM',
    kdf: 'PBKDF2-SHA256',
    iterations: PBKDF2_ITERATIONS,
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(new Uint8Array(encrypted)),
  };
}

function isEncryptedEnvelope(value: unknown): value is SelahEncryptedBackupEnvelope {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    (v.v === 1 || v.v === 2) &&
    v.alg === 'AES-256-GCM' &&
    v.kdf === 'PBKDF2-SHA256' &&
    typeof v.iterations === 'number' &&
    typeof v.salt === 'string' &&
    typeof v.iv === 'string' &&
    typeof v.ciphertext === 'string'
  );
}

export async function decryptBackupPayload(
  passphrase: string,
  envelope: SelahEncryptedBackupEnvelope
): Promise<unknown> {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    throw new Error('WebCrypto decryption is unavailable in this browser.');
  }
  try {
    const salt = base64ToBytes(envelope.salt);
    const iv = new Uint8Array(base64ToBytes(envelope.iv));
    const ciphertext = new Uint8Array(base64ToBytes(envelope.ciphertext));
    const key = await deriveAesKey(
      passphrase,
      salt,
      envelope.iterations,
      envelope.v === 2 ? 2 : 1
    );
    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      ciphertext
    );
    return JSON.parse(new TextDecoder().decode(decrypted)) as unknown;
  } catch {
    throw new Error('Could not decrypt backup. Verify your Recovery Passphrase.');
  }
}

export function loadCloudSyncMeta(): CloudSyncMeta | null {
  try {
    const raw = localStorage.getItem(CLOUD_SYNC_META_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CloudSyncMeta>;
    if (typeof parsed.syncCode === 'string' && parsed.syncCode.trim()) {
      return {
        syncCode: parsed.syncCode,
        lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCloudSyncMeta(meta: CloudSyncMeta | null): void {
  try {
    if (!meta) {
      localStorage.removeItem(CLOUD_SYNC_META_KEY);
      sessionStorage.removeItem(CLOUD_SYNC_SESSION_PIN_KEY);
    } else {
      localStorage.setItem(CLOUD_SYNC_META_KEY, JSON.stringify(meta));
    }
  } catch {
    // ignore storage limits
  }
}

export function loadSessionSyncPin(): string {
  try {
    return sessionStorage.getItem(CLOUD_SYNC_SESSION_PIN_KEY) || '';
  } catch {
    return '';
  }
}

export function saveSessionSyncPin(pin: string): void {
  try {
    if (!pin) {
      sessionStorage.removeItem(CLOUD_SYNC_SESSION_PIN_KEY);
    } else {
      sessionStorage.setItem(CLOUD_SYNC_SESSION_PIN_KEY, pin);
    }
  } catch {
    // ignore storage limits
  }
}

export async function createCloudSyncProfile(
  pin: string,
  payload: SelahStudyBackup
): Promise<{ syncCode: string; updatedAt: string }> {
  const [encrypted, authCredential] = await Promise.all([
    encryptBackupPayload(pin, payload),
    deriveServerAuthCredential(pin),
  ]);
  const res = await fetch(`${API_BASE}/api/v1/sync/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin: authCredential, payload: encrypted }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    syncCode?: string;
    updatedAt?: string;
    error?: string;
  };
  if (!res.ok || !data.syncCode) {
    throw new Error(data.error || 'Could not create Cloud Sync profile.');
  }
  const updatedAt = data.updatedAt || new Date().toISOString();
  saveCloudSyncMeta({ syncCode: data.syncCode, lastSyncedAt: updatedAt });
  saveSessionSyncPin(pin);
  return { syncCode: data.syncCode, updatedAt };
}

export async function pushCloudSyncBackup(
  syncCode: string,
  pin: string,
  payload: SelahStudyBackup
): Promise<{ updatedAt: string }> {
  const cleanCode = syncCode.trim().toUpperCase();
  const [encrypted, authCredential] = await Promise.all([
    encryptBackupPayload(pin, payload),
    deriveServerAuthCredential(pin),
  ]);
  const res = await fetch(`${API_BASE}/api/v1/sync/push`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ syncCode: cleanCode, pin: authCredential, payload: encrypted }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    updatedAt?: string;
    error?: string;
  };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Could not upload backup to cloud.');
  }
  const updatedAt = data.updatedAt || new Date().toISOString();
  saveCloudSyncMeta({ syncCode: cleanCode, lastSyncedAt: updatedAt });
  saveSessionSyncPin(pin);
  return { updatedAt };
}

export async function restoreCloudSyncBackup(
  syncCode: string,
  pin: string
): Promise<{ payload: unknown; updatedAt: string }> {
  const cleanCode = syncCode.trim().toUpperCase();
  const authCredential = await deriveServerAuthCredential(pin);
  const res = await fetch(`${API_BASE}/api/v1/sync/restore`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ syncCode: cleanCode, pin: authCredential }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    payload?: unknown;
    updatedAt?: string;
    error?: string;
  };
  if (!res.ok || !data.ok || !data.payload) {
    throw new Error(data.error || 'Could not restore from Cloud Sync.');
  }
  const payload = isEncryptedEnvelope(data.payload)
    ? await decryptBackupPayload(pin, data.payload)
    : data.payload;
  const updatedAt = data.updatedAt || new Date().toISOString();
  saveCloudSyncMeta({ syncCode: cleanCode, lastSyncedAt: updatedAt });
  saveSessionSyncPin(pin);
  return { payload, updatedAt };
}

export async function deleteCloudSyncProfile(
  syncCode: string,
  pin: string
): Promise<void> {
  const cleanCode = syncCode.trim().toUpperCase();
  const authCredential = await deriveServerAuthCredential(pin);
  const res = await fetch(`${API_BASE}/api/v1/sync/delete`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ syncCode: cleanCode, pin: authCredential }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    error?: string;
  };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Could not delete cloud backup.');
  }
  saveCloudSyncMeta(null);
}
