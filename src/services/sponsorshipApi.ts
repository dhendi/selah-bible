import type {
  AdminAnalyticsRow,
  PublicSponsorshipFeed,
  SponsorProfile,
  SponsoredEvent,
  SponsoredStudy,
  SponsorshipTier,
} from '../types/sponsorship';

const CACHE_KEY = 'selah_sponsorship_feed_v2';
const API_BASE =
  (import.meta.env.VITE_SPONSORSHIP_API_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://selah-sponsorship.dhendpanda.workers.dev';

function getNextSaturdayIso(hourLocal: number, minuteLocal: number): string {
  const now = new Date();
  const daysUntilSaturday = (6 - now.getDay() + 7) % 7;
  const target = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + daysUntilSaturday,
    hourLocal,
    minuteLocal,
    0,
  );
  if (target.getTime() < now.getTime()) {
    target.setDate(target.getDate() + 7);
  }
  return target.toISOString();
}

export const PERMANENT_PRIMARY_SPONSOR: SponsorProfile = {
  id: 'sp-faith-filipino-adventist',
  slug: 'faith-filipino-adventist-church',
  name: 'Faith Filipino Adventist Church',
  category: 'church',
  denomination: 'Seventh-day Adventist',
  address: '89 Centre Ave, Toronto, ON',
  shortDescription:
    'A welcoming Seventh-day Adventist church family in Toronto, ON gathering every Saturday for Worship (9:30 AM) and Bible Study (11:00 AM).',
  fullDescription:
    'At Faith Filipino Adventist Church (89 Centre Ave, Toronto, ON), our mission is simple: to help people find and follow Jesus. Built on grace, compassion, and the love of Christ, we offer gatherings for every stage of life—from infants to seniors—and welcome everyone every Saturday for Worship Service at 9:30 AM and Bible Study at 11:00 AM.',
  missionStatement:
    'To help people find and follow Jesus in a welcoming church family built on grace, compassion, and the love of Christ.',
  ministryPrograms: [
    'Every Saturday · Worship Service at 9:30 AM',
    'Every Saturday · Bible Study at 11:00 AM',
    'Programs & Fellowship for All Ages (Infants to Seniors)',
    'Toronto Community Outreach & Bible Studies',
  ],
  websiteUrl: 'https://faithfilipinoadventist.ca/',
  publicContactEmail: 'faithfilipinoadventist@gmail.com',
  publicContactPhone: '647-884-2788',
  socialLinks: {},
  tierId: 'tier-featured',
  tierName: 'Permanent Founding Sponsor',
  tierSlug: 'permanent-founding-sponsor',
  isPaidSponsor: true,
  isFeaturedExplore: true,
  isSpotlight: true,
};

export const PERMANENT_SATURDAY_EVENT: SponsoredEvent = {
  id: 'evt-faith-filipino-saturday-gathering',
  sponsorId: PERMANENT_PRIMARY_SPONSOR.id,
  sponsorName: PERMANENT_PRIMARY_SPONSOR.name,
  sponsorSlug: PERMANENT_PRIMARY_SPONSOR.slug,
  isPaidSponsor: true,
  title: 'Every Saturday · Sabbath Worship & Bible Study',
  description:
    'Join Faith Filipino Adventist Church every Saturday in Toronto for Worship Service at 9:30 AM and Bible Study at 11:00 AM. All ages and visitors are warmly welcome.',
  eventType: 'service',
  startsAt: getNextSaturdayIso(9, 30),
  endsAt: getNextSaturdayIso(12, 30),
  locationText: '89 Centre Ave, Toronto, ON · Worship 9:30 AM · Bible Study 11:00 AM',
  registrationUrl: 'https://faithfilipinoadventist.ca/',
  expiresAt: '2030-12-31T23:59:59Z',
};

function withPermanentSponsor(feed: PublicSponsorshipFeed): PublicSponsorshipFeed {
  const otherPartners = (feed.partners || []).filter(
    (p) => p.id !== PERMANENT_PRIMARY_SPONSOR.id && p.slug !== PERMANENT_PRIMARY_SPONSOR.slug,
  );
  const otherEvents = (feed.events || []).filter(
    (e) => e.id !== PERMANENT_SATURDAY_EVENT.id,
  );
  return {
    ...feed,
    spotlight: PERMANENT_PRIMARY_SPONSOR,
    partners: [PERMANENT_PRIMARY_SPONSOR, ...otherPartners],
    events: [PERMANENT_SATURDAY_EVENT, ...otherEvents],
  };
}

export const DEFAULT_SPONSORSHIP_FEED: PublicSponsorshipFeed = {
  source: 'fallback',
  scriptureOfTheWeek: {
    id: 'sotw-psalm-119-105',
    reference: 'Psalm 119:105',
    chapterId: 'PSA-119',
    verseStart: 105,
    verseEnd: 105,
    verseText: 'Thy word is a lamp unto my feet, and a light unto my path.',
    reflection:
      'Scripture rarely illuminates ten miles down the road at once—it gives faithful light for the very next step. Slow down today and let one clear verse steady your footing.',
    sponsorId: PERMANENT_PRIMARY_SPONSOR.id,
    sponsorName: PERMANENT_PRIMARY_SPONSOR.name,
    sponsorSlug: PERMANENT_PRIMARY_SPONSOR.slug,
    sponsorLabel: `Supported by ${PERMANENT_PRIMARY_SPONSOR.name}`,
    isPaidSponsor: true,
  },
  spotlight: PERMANENT_PRIMARY_SPONSOR,
  partners: [
    PERMANENT_PRIMARY_SPONSOR,
    {
      id: 'sp-grace-chapel',
      slug: 'grace-heritage-fellowship',
      name: 'Grace Heritage Fellowship',
      category: 'church',
      denomination: 'Protestant / Non-Denominational',
      shortDescription:
        'A neighborhood Scripture-teaching church supporting weekly family Bible literacy and local mercy outreach.',
      fullDescription:
        'Grace Heritage Fellowship gathers weekly for verse-by-verse teaching, choral hymn singing, and neighborhood care. Through Selah, we help keep ad-free Scripture reading accessible for families and students.',
      missionStatement:
        'Equipping households to read, sing, and practice Scripture together every day.',
      ministryPrograms: [
        'Sunday Morning Worship & Verse-by-Verse Teaching',
        'Wednesday Evening Psalms & Prayer',
        'Youth Scripture Memory Fellowship',
        'Neighborhood Food & Care Pantry',
      ],
      websiteUrl: 'https://example.org/grace-heritage',
      livestreamUrl: 'https://example.org/grace-heritage/live',
      publicContactEmail: 'hello@graceheritage.example.org',
      socialLinks: {
        youtube: 'https://youtube.com',
        instagram: 'https://instagram.com',
      },
      tierId: 'tier-featured',
      tierName: 'Featured Ministry Partner',
      tierSlug: 'featured-ministry-partner',
      isPaidSponsor: true,
      isFeaturedExplore: true,
      isSpotlight: true,
    },
    {
      id: 'sp-living-word-academy',
      slug: 'living-word-christian-academy',
      name: 'Living Word Christian Academy',
      category: 'school',
      denomination: 'Interdenominational Christian',
      shortDescription:
        'K-12 classical Christian school encouraging daily Bible reading and character formation.',
      fullDescription:
        'Living Word Christian Academy partners with parents to nurture thoughtful readers of Scripture, classic literature, and sacred music.',
      missionStatement: 'Forming joyful learners rooted in the Word of God.',
      ministryPrograms: [
        'Morning Chapel & Hymnal Singing',
        'Family Bible Reading Challenge',
        'Classical Humanities & Scripture',
      ],
      websiteUrl: 'https://example.org/living-word-academy',
      publicContactEmail: 'admissions@livingword.example.org',
      socialLinks: {
        facebook: 'https://facebook.com',
      },
      tierId: 'tier-community',
      tierName: 'Community Supporter',
      tierSlug: 'community-supporter',
      isPaidSponsor: false,
      isFeaturedExplore: false,
      isSpotlight: false,
    },
  ],
  events: [
    {
      id: 'evt-psalms-hymn-night',
      sponsorId: 'sp-grace-chapel',
      sponsorName: 'Grace Heritage Fellowship',
      sponsorSlug: 'grace-heritage-fellowship',
      isPaidSponsor: true,
      title: 'Evening of Psalms & Classic Hymns',
      description:
        'An unhurried evening of congregational hymn singing, responsive Psalm reading, and prayer open to neighbors and visiting families.',
      eventType: 'service',
      startsAt: '2026-12-13T18:00:00Z',
      endsAt: '2026-12-13T19:30:00Z',
      locationText: 'Main Sanctuary · 410 Cedar Ave',
      onlineUrl: 'https://example.org/grace-heritage/live',
      registrationUrl: 'https://example.org/grace-heritage/hymn-night',
      expiresAt: '2027-12-31T23:59:59Z',
    },
    {
      id: 'evt-family-bible-openhouse',
      sponsorId: 'sp-living-word-academy',
      sponsorName: 'Living Word Christian Academy',
      sponsorSlug: 'living-word-christian-academy',
      isPaidSponsor: false,
      title: 'Family Scripture & Storybook Morning',
      description:
        'Interactive Bible storytelling morning for elementary families, complete with take-home family reading guides.',
      eventType: 'community',
      startsAt: '2026-12-19T10:00:00Z',
      endsAt: '2026-12-19T12:00:00Z',
      locationText: 'Academy Library Hall',
      registrationUrl: 'https://example.org/living-word-academy/events',
      expiresAt: '2027-12-31T23:59:59Z',
    },
  ],
};

export const DEFAULT_SPONSORED_STUDIES: SponsoredStudy[] = [
  {
    id: 'study-walking-in-wisdom',
    slug: 'walking-in-wisdom-for-households',
    sponsorId: 'sp-grace-chapel',
    sponsorName: 'Grace Heritage Fellowship',
    sponsorSlug: 'grace-heritage-fellowship',
    isPaidSponsor: true,
    title: 'Walking in Wisdom: Household Devotions',
    description:
      'A three-part guided Scripture study exploring daily trust, wise speech, and steady perseverance for families and small groups.',
    scriptureRefs: ['PRO-3', 'JAS-1', 'PSA-119'],
    lessons: [
      {
        title: 'Lesson 1: Trusting Beyond Our Own Sight',
        chapterId: 'PRO-3',
        reference: 'Proverbs 3:5–6',
        summary:
          'Learning to bring daily decisions, anxieties, and family plans before the Lord rather than leaning solely on our own calculations.',
      },
      {
        title: 'Lesson 2: Asking for Wisdom Without Doubt',
        chapterId: 'JAS-1',
        reference: 'James 1:5–8',
        summary:
          'How God generously gives practical wisdom in trials when we ask in steady faith.',
      },
      {
        title: 'Lesson 3: One Lamp-Lit Step at a Time',
        chapterId: 'PSA-119',
        reference: 'Psalm 119:105–112',
        summary:
          'Letting daily Scripture reading shape habits of patience, truthfulness, and quiet gratitude.',
      },
    ],
  },
];

export function safeExternalHref(raw?: string): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function resolveMediaUrl(raw?: string): string | undefined {
  if (!raw) return undefined;
  if (raw.startsWith('/api/') && API_BASE) {
    return `${API_BASE}${raw}`;
  }
  return safeExternalHref(raw) || undefined;
}

export async function fetchPublicSponsorshipFeed(): Promise<PublicSponsorshipFeed> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/home`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as Omit<PublicSponsorshipFeed, 'source'>;
    const feed: PublicSponsorshipFeed = withPermanentSponsor({
      scriptureOfTheWeek: data.scriptureOfTheWeek ?? null,
      spotlight: data.spotlight ?? null,
      partners: Array.isArray(data.partners) ? data.partners : [],
      events: Array.isArray(data.events) ? data.events : [],
      source: 'api',
    });
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(feed));
    } catch {
      // Ignore storage quota errors
    }
    return feed;
  } catch {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as PublicSponsorshipFeed;
        return withPermanentSponsor({ ...parsed, source: 'cache' });
      }
    } catch {
      // Ignore malformed cache
    }
    return withPermanentSponsor(DEFAULT_SPONSORSHIP_FEED);
  }
}

export async function fetchPublicStudies(): Promise<SponsoredStudy[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/studies`);
    if (!res.ok) return DEFAULT_SPONSORED_STUDIES;
    const data = (await res.json()) as { studies?: SponsoredStudy[] };
    return Array.isArray(data.studies) ? data.studies : DEFAULT_SPONSORED_STUDIES;
  } catch {
    return DEFAULT_SPONSORED_STUDIES;
  }
}

export async function fetchSponsorshipTiers(): Promise<SponsorshipTier[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/tiers`);
    if (!res.ok) return [];
    const data = (await res.json()) as { tiers?: SponsorshipTier[] };
    return Array.isArray(data.tiers) ? data.tiers : [];
  } catch {
    return [];
  }
}

export async function submitSponsorApplication(formData: FormData): Promise<{ id: string }> {
  const res = await fetch(`${API_BASE}/api/v1/public/applications`, {
    method: 'POST',
    body: formData,
  });
  const data = (await res.json().catch(() => ({}))) as { id?: string; error?: string };
  if (!res.ok || !data.id) {
    throw new Error(data.error || `Submission failed (HTTP ${res.status})`);
  }
  return { id: data.id };
}

export function trackSponsorMetric(
  sponsorId: string | undefined,
  metricType: 'profile_view' | 'resource_impression' | 'resource_open' | 'event_view' | 'website_click'
): void {
  if (!API_BASE || !sponsorId) return;
  fetch(`${API_BASE}/api/v1/analytics/track`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sponsorId, metricType }),
    keepalive: true,
  }).catch(() => {
    // Non-blocking aggregate telemetry
  });
}

async function adminFetch<T>(path: string, token: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init?.body && !(init.body instanceof FormData)
        ? { 'Content-Type': 'application/json' }
        : {}),
      ...(init?.headers || {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (HTTP ${res.status})`);
  }
  return data;
}

export interface AdminOverviewData {
  tiers: Array<Record<string, unknown>>;
  partners: Array<Record<string, unknown>>;
  applications: Array<Record<string, unknown>>;
  scriptures: Array<Record<string, unknown>>;
  events: Array<Record<string, unknown>>;
  studies: Array<Record<string, unknown>>;
  auditLogs: Array<Record<string, unknown>>;
}

export function fetchAdminOverview(token: string) {
  return adminFetch<AdminOverviewData>('/api/v1/admin/overview', token);
}

export function reviewApplication(
  token: string,
  id: string,
  decision: 'approve' | 'reject',
  isPaidSponsor: boolean
) {
  return adminFetch(`/api/v1/admin/applications/${id}/review`, token, {
    method: 'POST',
    body: JSON.stringify({ decision, isPaidSponsor }),
  });
}

export function updateAdminPartner(
  token: string,
  id: string,
  patch: Record<string, unknown>
) {
  return adminFetch(`/api/v1/admin/partners/${id}`, token, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export function updateAdminEventStatus(
  token: string,
  id: string,
  status: 'approved' | 'rejected' | 'expired'
) {
  return adminFetch(`/api/v1/admin/events/${id}`, token, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function updateAdminStudyStatus(
  token: string,
  id: string,
  status: 'approved' | 'rejected' | 'archived'
) {
  return adminFetch(`/api/v1/admin/studies/${id}`, token, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function updateAdminTier(
  token: string,
  id: string,
  patch: { priceDisplay?: string; isActive?: boolean }
) {
  return adminFetch(`/api/v1/admin/tiers/${id}`, token, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export function createAdminScripture(
  token: string,
  payload: {
    reference: string;
    chapterId: string;
    verseStart: number;
    verseEnd: number;
    verseText: string;
    reflection: string;
    sponsorId?: string;
    sponsorLabel?: string;
  }
) {
  return adminFetch('/api/v1/admin/scripture', token, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchAdminAnalytics(token: string, days: number) {
  return adminFetch<{ days: number; sinceDate: string; rows: AdminAnalyticsRow[] }>(
    `/api/v1/admin/analytics?days=${days}`,
    token
  );
}

export function createAdminEvent(
  token: string,
  payload: {
    sponsorId: string;
    title: string;
    description: string;
    eventType: string;
    startsAt: string;
    locationText?: string;
    onlineUrl?: string;
    registrationUrl?: string;
  }
) {
  return adminFetch<{ id: string }>('/api/v1/admin/events', token, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function createAdminStudy(
  token: string,
  payload: {
    sponsorId: string;
    title: string;
    description: string;
    scriptureRefs: string[];
    lessons: Array<{ title: string; chapterId: string; reference: string; summary: string }>;
  }
) {
  return adminFetch<{ id: string }>('/api/v1/admin/studies', token, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function rotatePartnerReportToken(token: string, partnerId: string) {
  return adminFetch<{ reportToken: string }>(
    `/api/v1/admin/partners/${partnerId}/report-token`,
    token,
    { method: 'POST' }
  );
}

export interface SponsorReportResponse {
  sponsor: {
    id: string;
    name: string;
    category: string;
    tierName: string;
    isPaidSponsor: boolean;
    sponsorshipStartsAt?: string;
    sponsorshipExpiresAt?: string;
  };
  days: number;
  sinceDate: string;
  metrics: Array<{ metric_type: string; total: number }>;
}

export async function fetchSponsorReport(
  reportToken: string,
  days = 30
): Promise<SponsorReportResponse> {
  const res = await fetch(
    `${API_BASE}/api/v1/public/sponsor-report?token=${encodeURIComponent(reportToken)}&days=${days}`
  );
  const data = (await res.json().catch(() => ({}))) as SponsorReportResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Unable to load report (HTTP ${res.status})`);
  }
  return data;
}
