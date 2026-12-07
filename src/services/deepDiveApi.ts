import { assetUrl } from '../utils/assetUrl';

export type DeepDiveKind = 'chapter' | 'story' | 'verse';

export interface DeepDiveRequest {
  cacheKey: string;
  kind: DeepDiveKind;
  title: string;
  scriptureRange: string;
  summary?: string;
  passageText?: string;
  forceRefresh?: boolean;
  fallbackMarkdown?: string;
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

const LOCAL_CACHE_KEY = 'selah_deep_dive_cache_v1';

interface StoredDeepDiveMap {
  [cacheKey: string]: {
    kind: DeepDiveKind;
    title: string;
    markdown: string;
    createdAt: string;
    savedAt: number;
  };
}

interface StaticBundleMap {
  [cacheKey: string]: {
    title: string;
    createdAt?: string;
    markdown: string;
  };
}

const staticBundles: Partial<Record<DeepDiveKind, StaticBundleMap>> = {};
const staticBundlePromises: Partial<Record<DeepDiveKind, Promise<StaticBundleMap>>> = {};

function inferKindFromKey(cacheKey: string): DeepDiveKind {
  if (cacheKey.startsWith('story:')) return 'story';
  if (cacheKey.startsWith('chapter:')) return 'chapter';
  return 'verse';
}

function getBundlePath(kind: DeepDiveKind): string {
  if (kind === 'story') return assetUrl('/deep-dives/stories.json');
  if (kind === 'chapter') return assetUrl('/deep-dives/chapters.json');
  return assetUrl('/deep-dives/verses.json');
}

export async function preloadDeepDiveBundle(kind: DeepDiveKind): Promise<StaticBundleMap> {
  if (staticBundles[kind]) return staticBundles[kind]!;
  if (staticBundlePromises[kind]) return staticBundlePromises[kind]!;

  const promise = (async () => {
    try {
      if (typeof fetch === 'undefined') return {};
      const res = await fetch(getBundlePath(kind));
      if (!res.ok) return {};
      const data = (await res.json()) as StaticBundleMap;
      if (data && typeof data === 'object') {
        staticBundles[kind] = data;
        return data;
      }
      return {};
    } catch {
      return {};
    } finally {
      delete staticBundlePromises[kind];
    }
  })();

  staticBundlePromises[kind] = promise;
  return promise;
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

export function getCachedDeepDive(cacheKey: string): DeepDiveResult | null {
  const store = readLocalStore();
  const hit = store[cacheKey];
  if (hit && hit.markdown) {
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

  const kind = inferKindFromKey(cacheKey);
  const preloaded = staticBundles[kind]?.[cacheKey];
  if (preloaded && preloaded.markdown) {
    return {
      cacheKey,
      kind,
      title: preloaded.title,
      markdown: preloaded.markdown,
      cached: true,
      createdAt: preloaded.createdAt || '2026-12-06T00:00:00Z',
      fromLocalCache: true,
    };
  }

  return null;
}

export async function findPreGeneratedDeepDive(
  kind: DeepDiveKind,
  cacheKey: string
): Promise<DeepDiveResult | null> {
  const local = getCachedDeepDive(cacheKey);
  if (local) return local;

  const bundle = await preloadDeepDiveBundle(kind);
  const entry = bundle[cacheKey];
  if (!entry?.markdown) return null;

  return {
    cacheKey,
    kind,
    title: entry.title,
    markdown: entry.markdown,
    cached: true,
    createdAt: entry.createdAt || '2026-12-06T00:00:00Z',
    fromLocalCache: true,
  };
}

export async function fetchOrGenerateDeepDive(
  params: DeepDiveRequest
): Promise<DeepDiveResult> {
  const preGenerated = await findPreGeneratedDeepDive(params.kind, params.cacheKey);
  if (preGenerated) return preGenerated;

  return {
    cacheKey: params.cacheKey,
    kind: params.kind,
    title: params.title,
    markdown: params.fallbackMarkdown || '',
    cached: false,
    createdAt: new Date().toISOString(),
    fromLocalCache: true,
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
      const id =
        heading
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
