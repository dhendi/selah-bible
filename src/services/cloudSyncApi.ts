import type { SelahStudyBackup } from '../store/useStudyStore';

const API_BASE =
  (import.meta.env.VITE_SPONSORSHIP_API_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://selah-sponsorship.dhendpanda.workers.dev';

const CLOUD_SYNC_META_KEY = 'selah_cloud_sync_meta_v1';

export interface CloudSyncMeta {
  syncCode: string;
  pin: string;
  lastSyncedAt: string;
}

export function loadCloudSyncMeta(): CloudSyncMeta | null {
  try {
    const raw = localStorage.getItem(CLOUD_SYNC_META_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CloudSyncMeta>;
    if (typeof parsed.syncCode === 'string' && typeof parsed.pin === 'string') {
      return {
        syncCode: parsed.syncCode,
        pin: parsed.pin,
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
    } else {
      localStorage.setItem(CLOUD_SYNC_META_KEY, JSON.stringify(meta));
    }
  } catch {
    // ignore storage limits
  }
}

export async function createCloudSyncProfile(
  pin: string,
  payload: SelahStudyBackup
): Promise<{ syncCode: string; updatedAt: string }> {
  const res = await fetch(`${API_BASE}/api/v1/sync/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin, payload }),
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
  saveCloudSyncMeta({ syncCode: data.syncCode, pin, lastSyncedAt: updatedAt });
  return { syncCode: data.syncCode, updatedAt };
}

export async function pushCloudSyncBackup(
  syncCode: string,
  pin: string,
  payload: SelahStudyBackup
): Promise<{ updatedAt: string }> {
  const res = await fetch(`${API_BASE}/api/v1/sync/push`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ syncCode, pin, payload }),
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
  saveCloudSyncMeta({ syncCode: syncCode.trim().toUpperCase(), pin, lastSyncedAt: updatedAt });
  return { updatedAt };
}

export async function restoreCloudSyncBackup(
  syncCode: string,
  pin: string
): Promise<{ payload: unknown; updatedAt: string }> {
  const cleanCode = syncCode.trim().toUpperCase();
  const res = await fetch(`${API_BASE}/api/v1/sync/restore`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ syncCode: cleanCode, pin }),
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
  const updatedAt = data.updatedAt || new Date().toISOString();
  saveCloudSyncMeta({ syncCode: cleanCode, pin, lastSyncedAt: updatedAt });
  return { payload: data.payload, updatedAt };
}
