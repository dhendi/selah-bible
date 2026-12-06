export type DeepDiveKind = 'chapter' | 'story' | 'verse';

export interface DeepDiveRequest {
  cacheKey: string;
  kind: DeepDiveKind;
  title: string;
  scriptureRange: string;
  summary?: string;
  passageText?: string;
  forceRefresh?: boolean;
}

export interface DeepDiveResult {
  cacheKey: string;
  kind: DeepDiveKind;
  title: string;
  markdown: string;
  cached: boolean;
  createdAt: string;
  fromLocalCache?: boolean;
}

export interface DeepDiveSection {
  id: string;
  heading: string;
  body: string;
}

const API_BASE =
  (import.meta.env.VITE_SPONSORSHIP_API_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://selah-sponsorship.dhendpanda.workers.dev';

const LOCAL_CACHE_KEY = 'selah_deep_dive_cache_v1';
const MAX_LOCAL_ENTRIES = 60;

interface StoredDeepDiveMap {
  [cacheKey: string]: {
    kind: DeepDiveKind;
    title: string;
    markdown: string;
    createdAt: string;
    savedAt: number;
  };
}

function readLocalStore(): StoredDeepDiveMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredDeepDiveMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalStore(map: StoredDeepDiveMap) {
  if (typeof window === 'undefined') return;
  try {
    const entries = Object.entries(map)
      .sort((a, b) => (b[1]?.savedAt || 0) - (a[1]?.savedAt || 0))
      .slice(0, MAX_LOCAL_ENTRIES);
    window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getCachedDeepDive(cacheKey: string): DeepDiveResult | null {
  const store = readLocalStore();
  const hit = store[cacheKey];
  if (!hit || !hit.markdown) return null;
  return {
    cacheKey,
    kind: hit.kind,
    title: hit.title,
    markdown: hit.markdown,
    cached: true,
    createdAt: hit.createdAt,
    fromLocalCache: true,
  };
}

export async function fetchOrGenerateDeepDive(
  params: DeepDiveRequest
): Promise<DeepDiveResult> {
  if (!params.forceRefresh) {
    const local = getCachedDeepDive(params.cacheKey);
    if (local) return local;
  }

  const res = await fetch(`${API_BASE}/api/v1/ai/deep-dive`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      cacheKey: params.cacheKey,
      kind: params.kind,
      title: params.title,
      scriptureRange: params.scriptureRange,
      summary: params.summary?.slice(0, 1000),
      passageText: params.passageText?.slice(0, 4500),
      forceRefresh: Boolean(params.forceRefresh),
    }),
  });

  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    cached?: boolean;
    cacheKey?: string;
    createdAt?: string;
    markdown?: string;
    error?: string;
  };

  if (!res.ok || !data.markdown) {
    throw new Error(data.error || 'Could not load the Deep Dive study right now.');
  }

  const createdAt = data.createdAt || new Date().toISOString();
  const store = readLocalStore();
  store[params.cacheKey] = {
    kind: params.kind,
    title: params.title,
    markdown: data.markdown,
    createdAt,
    savedAt: Date.now(),
  };
  writeLocalStore(store);

  return {
    cacheKey: data.cacheKey || params.cacheKey,
    kind: params.kind,
    title: params.title,
    markdown: data.markdown,
    cached: Boolean(data.cached),
    createdAt,
    fromLocalCache: false,
  };
}

export function parseDeepDiveSections(markdown: string): DeepDiveSection[] {
  const normalized = markdown.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  const lines = normalized.split('\n');
  const sections: DeepDiveSection[] = [];
  let currentHeading = '';
  let buffer: string[] = [];

  const flush = () => {
    const body = buffer.join('\n').trim();
    if (currentHeading || body) {
      const heading = currentHeading || 'Overview';
      const id = heading
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || `section-${sections.length + 1}`;
      sections.push({ id, heading, body });
    }
    buffer = [];
  };

  for (const line of lines) {
    const h2 = line.match(/^#{1,3}\s+(.+?)\s*$/);
    if (h2) {
      if (currentHeading || buffer.some((l) => l.trim().length > 0)) {
        flush();
      }
      currentHeading = h2[1].trim();
    } else {
      buffer.push(line);
    }
  }
  flush();

  return sections;
}
