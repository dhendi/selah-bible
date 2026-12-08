export type AccessibilityStatus = 'yes' | 'limited' | 'no' | 'unknown';
export type DenominationSource = 'tag' | 'name' | 'unlisted';

export interface NearbyChurch {
  id: string;
  name: string;
  denomination: string;
  denominationSource: DenominationSource;
  rawDenomination?: string;
  lat: number;
  lon: number;
  distanceMiles: number;
  address?: string;
  serviceTimes?: string;
  website?: string;
  phone?: string;
  accessibilityStatus: AccessibilityStatus;
  wheelchairAccessible: boolean;
}

export interface GeoCoords {
  lat: number;
  lon: number;
  label: string;
}

interface OverpassElement {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

const OVERPASS_ENDPOINTS = [
  'https://overpass.private.coffee/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass-api.de/api/interpreter',
];

const searchCache = new Map<string, NearbyChurch[]>();

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function haversineMiles(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 3958.8;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function matchDenominationText(text: string): string | null {
  const s = text.toLowerCase().trim();
  if (!s || /^(yes|no|unknown|none|other|christian|protestant)$/.test(s)) return null;
  if (/roman[_ ]?catholic|\bcatholic\b/.test(s)) return 'Catholic';
  if (/\bbaptist\b/.test(s)) return 'Baptist';
  if (/non[-_ ]?denominational|nondenominational/.test(s)) return 'Non-Denominational';
  if (/methodist|wesleyan|united[_ ]methodist|\bame\b/.test(s)) return 'Methodist';
  if (/presbyterian|\bpca\b|\bpcusa\b/.test(s)) return 'Presbyterian';
  if (/lutheran|\belca\b|\blcms\b/.test(s)) return 'Lutheran';
  if (/pentecostal|assemblies[_ ]of[_ ]god|assembly of god|foursquare|charismatic/.test(s)) {
    return 'Pentecostal';
  }
  if (/anglican|episcopal/.test(s)) return 'Anglican / Episcopal';
  if (/orthodox/.test(s)) return 'Orthodox';
  if (/reformed|calvinist/.test(s)) return 'Reformed';
  if (/seventh[-_ ]?day|adventist/.test(s)) return 'Seventh-day Adventist';
  if (/church(es)?[_ ]of[_ ]christ|disciples[_ ]of[_ ]christ/.test(s)) return 'Church of Christ';
  if (/nazarene/.test(s)) return 'Nazarene';
  if (/evangelical|covenant/.test(s)) return 'Evangelical';
  return null;
}

export function resolveDenomination(
  rawTag?: string,
  name?: string
): { denomination: string; source: DenominationSource } {
  if (rawTag) {
    const fromTag = matchDenominationText(rawTag);
    if (fromTag) return { denomination: fromTag, source: 'tag' };
  }
  if (name) {
    const fromName = matchDenominationText(name);
    if (fromName) return { denomination: fromName, source: 'name' };
  }
  return { denomination: 'Not Listed', source: 'unlisted' };
}

export function sanitizeServiceTimes(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 140) return undefined;
  if (/^(yes|no|unknown|none|n\/a|tbd|24\/7)$/i.test(trimmed)) return undefined;
  // Must contain a time digit or recognizable day-of-week token
  if (!/\d/.test(trimmed) && !/\b(su|sun|mo|mon|tu|tue|we|wed|th|thu|fr|fri|sa|sat|sunday|saturday|daily)\b/i.test(trimmed)) {
    return undefined;
  }
  return trimmed
    .replace(/;\s*/g, ' · ')
    .replace(/\bSu\b/g, 'Sun')
    .replace(/\bMo\b/g, 'Mon')
    .replace(/\bTu\b/g, 'Tue')
    .replace(/\bWe\b/g, 'Wed')
    .replace(/\bTh\b/g, 'Thu')
    .replace(/\bFr\b/g, 'Fri')
    .replace(/\bSa\b/g, 'Sat');
}

export function normalizeAccessibility(raw?: string): AccessibilityStatus {
  const val = (raw || '').trim().toLowerCase();
  if (val === 'yes' || val === 'designated') return 'yes';
  if (val === 'limited') return 'limited';
  if (val === 'no') return 'no';
  return 'unknown';
}

function formatAddress(tags: Record<string, string>): string | undefined {
  const street = [tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' ').trim();
  const cityState = [tags['addr:city'], tags['addr:state'], tags['addr:postcode']]
    .filter(Boolean)
    .join(', ')
    .trim();
  const full = [street, cityState].filter(Boolean).join(', ');
  return full || tags['addr:full']?.trim() || undefined;
}

function sanitizeUrl(url?: string): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed || /\s/.test(trimmed)) return undefined;
  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(normalized);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return undefined;
    return parsed.toString();
  } catch {
    return undefined;
  }
}

function sanitizePhone(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return undefined;
  return trimmed;
}

async function fallbackIpLocation(): Promise<GeoCoords | null> {
  try {
    const res = await fetch('https://get.geojs.io/v1/ip/geo.json');
    if (!res.ok) return null;
    const data = (await res.json()) as {
      latitude?: string;
      longitude?: string;
      city?: string;
      region?: string;
    };
    const lat = Number(data.latitude);
    const lon = Number(data.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
    const label = [data.city, data.region].filter(Boolean).join(', ') || 'Approximate Location';
    return { lat, lon, label: `${label} (approx.)` };
  } catch {
    return null;
  }
}

export function requestBrowserLocation(): Promise<GeoCoords> {
  return new Promise((resolve, reject) => {
    const handleFallbackOrReject = async (msg: string) => {
      const approx = await fallbackIpLocation();
      if (approx) {
        resolve(approx);
      } else {
        reject(new Error(msg));
      }
    };

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      void handleFallbackOrReject('Location services are not available. Enter a city or ZIP below.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          label: 'Current Location',
        });
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          reject(
            new Error(
              'Location permission was denied. Allow location access or enter a city/ZIP below.'
            )
          );
        } else {
          void handleFallbackOrReject(
            'Could not determine exact GPS location. Try entering a city or ZIP code.'
          );
        }
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  });
}

export async function geocodeLocationQuery(query: string): Promise<GeoCoords> {
  const trimmed = query.trim();
  if (!trimmed) {
    throw new Error('Enter a city, neighborhood, or ZIP code.');
  }

  // Try Nominatim first, then Photon as CORS/rate-limit fallback
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
      trimmed
    )}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (res.ok) {
      const results = (await res.json()) as Array<{
        lat: string;
        lon: string;
        display_name?: string;
      }>;
      if (results.length) {
        const first = results[0];
        const lat = Number(first.lat);
        const lon = Number(first.lon);
        if (Number.isFinite(lat) && Number.isFinite(lon)) {
          const shortLabel =
            first.display_name?.split(',').slice(0, 2).join(', ').trim() || trimmed;
          return { lat, lon, label: shortLabel };
        }
      }
    }
  } catch {
    // fall through to Photon
  }

  const photonRes = await fetch(
    `https://photon.komoot.io/api/?q=${encodeURIComponent(trimmed)}&limit=1`,
    { headers: { Accept: 'application/json' } }
  );
  if (photonRes.ok) {
    const pData = (await photonRes.json()) as {
      features?: Array<{
        geometry?: { coordinates?: [number, number] };
        properties?: { name?: string; city?: string; state?: string; country?: string };
      }>;
    };
    const feat = pData.features?.[0];
    const coords = feat?.geometry?.coordinates;
    if (coords && coords.length >= 2 && Number.isFinite(coords[1]) && Number.isFinite(coords[0])) {
      const props = feat.properties || {};
      const label =
        [props.name || props.city, props.state || props.country].filter(Boolean).join(', ') ||
        trimmed;
      return { lat: coords[1], lon: coords[0], label };
    }
  }

  throw new Error(`No location found for "${trimmed}". Try a city name or ZIP code.`);
}

export async function fetchNearbyChurches(
  lat: number,
  lon: number,
  radiusMiles: number = 10
): Promise<NearbyChurch[]> {
  const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)}:${radiusMiles}`;
  const cached = searchCache.get(cacheKey);
  if (cached) return cached;

  const radiusMeters = Math.round(radiusMiles * 1609.34);
  const query = `
[out:json][timeout:18];
(
  node["amenity"="place_of_worship"]["religion"="christian"](around:${radiusMeters},${lat},${lon});
  way["amenity"="place_of_worship"]["religion"="christian"](around:${radiusMeters},${lat},${lon});
);
out center tags 120;
`.trim();

  let data: { elements?: OverpassElement[] } | null = null;
  let lastError: unknown = null;

  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: `data=${encodeURIComponent(query)}`,
      });
      if (!res.ok) {
        lastError = new Error(`HTTP ${res.status}`);
        continue;
      }
      data = (await res.json()) as { elements?: OverpassElement[] };
      break;
    } catch (err) {
      lastError = err;
    }
  }

  if (!data) {
    throw lastError instanceof Error
      ? lastError
      : new Error('Unable to load nearby churches right now.');
  }

  const seenNames = new Set<string>();
  const churches: NearbyChurch[] = [];

  for (const el of data.elements || []) {
    const tags = el.tags || {};
    const name = tags.name?.trim();
    if (!name) continue;

    const elLat = el.lat ?? el.center?.lat;
    const elLon = el.lon ?? el.center?.lon;
    if (
      typeof elLat !== 'number' ||
      typeof elLon !== 'number' ||
      !Number.isFinite(elLat) ||
      !Number.isFinite(elLon) ||
      elLat < -90 ||
      elLat > 90 ||
      elLon < -180 ||
      elLon > 180
    ) {
      continue;
    }

    const dedupeKey = `${name.toLowerCase()}@${elLat.toFixed(3)},${elLon.toFixed(3)}`;
    if (seenNames.has(dedupeKey)) continue;
    seenNames.add(dedupeKey);

    const { denomination, source } = resolveDenomination(tags.denomination, name);
    const accessibilityStatus = normalizeAccessibility(tags.wheelchair);
    const distanceMiles = haversineMiles(lat, lon, elLat, elLon);

    churches.push({
      id: `${el.type}-${el.id}`,
      name,
      denomination,
      denominationSource: source,
      rawDenomination: tags.denomination,
      lat: elLat,
      lon: elLon,
      distanceMiles,
      address: formatAddress(tags),
      serviceTimes: sanitizeServiceTimes(tags.service_times || tags.opening_hours),
      website: sanitizeUrl(tags.website || tags['contact:website']),
      phone: sanitizePhone(tags.phone || tags['contact:phone']),
      accessibilityStatus,
      wheelchairAccessible: accessibilityStatus === 'yes',
    });
  }

  churches.sort((a, b) => a.distanceMiles - b.distanceMiles);
  searchCache.set(cacheKey, churches);
  return churches;
}
