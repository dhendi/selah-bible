export interface NearbyChurch {
  id: string;
  name: string;
  denomination: string;
  rawDenomination?: string;
  lat: number;
  lon: number;
  distanceMiles: number;
  address?: string;
  serviceTimes?: string;
  website?: string;
  phone?: string;
  wheelchairAccessible?: boolean;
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
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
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

export function normalizeDenomination(raw?: string, name?: string): string {
  const combined = `${raw || ''} ${name || ''}`.toLowerCase();
  if (/catholic|roman_catholic|parish of st|our lady|sacred heart|st\.\s/.test(combined) && /catholic|roman_catholic/.test(combined)) {
    return 'Catholic';
  }
  if (/roman_catholic|\bcatholic\b/.test(combined)) return 'Catholic';
  if (/baptist/.test(combined)) return 'Baptist';
  if (/non[-_ ]?denominational|nondenominational|community church|bible church|fellowship/.test(combined)) {
    return 'Non-Denominational';
  }
  if (/methodist|wesleyan|ame\b|united_methodist/.test(combined)) return 'Methodist';
  if (/presbyterian|pca\b|pcusa/.test(combined)) return 'Presbyterian';
  if (/lutheran|elca|lcms/.test(combined)) return 'Lutheran';
  if (/pentecostal|assemblies of god|foursquare|charismatic|apostolic/.test(combined)) {
    return 'Pentecostal';
  }
  if (/anglican|episcopal/.test(combined)) return 'Anglican / Episcopal';
  if (/orthodox|greek_orthodox|eastern_orthodox/.test(combined)) return 'Orthodox';
  if (/reformed|calvinist/.test(combined)) return 'Reformed';
  if (/adventist|seventh[-_ ]?day/.test(combined)) return 'Seventh-day Adventist';
  if (/church of christ|churches_of_christ|disciples of christ/.test(combined)) {
    return 'Church of Christ';
  }
  if (/nazarene/.test(combined)) return 'Nazarene';
  if (/evangelical|covenant/.test(combined)) return 'Evangelical';
  return 'Christian';
}

function formatAddress(tags: Record<string, string>): string | undefined {
  const street = [tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' ');
  const cityState = [tags['addr:city'], tags['addr:state'], tags['addr:postcode']]
    .filter(Boolean)
    .join(', ');
  const full = [street, cityState].filter(Boolean).join(', ');
  return full || tags['addr:full'] || undefined;
}

function sanitizeUrl(url?: string): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function requestBrowserLocation(): Promise<GeoCoords> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject(new Error('Location services are not available on this device.'));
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
        } else if (err.code === err.TIMEOUT) {
          reject(new Error('Location request timed out. Try again or search by city/ZIP.'));
        } else {
          reject(new Error('Could not determine your location. Try searching by city or ZIP.'));
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  });
}

export async function geocodeLocationQuery(query: string): Promise<GeoCoords> {
  const trimmed = query.trim();
  if (!trimmed) {
    throw new Error('Enter a city, neighborhood, or ZIP code.');
  }
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
    trimmed
  )}`;
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error('Could not look up that location right now.');
  }
  const results = (await res.json()) as Array<{
    lat: string;
    lon: string;
    display_name?: string;
  }>;
  if (!results.length) {
    throw new Error(`No location found for "${trimmed}". Try a city name or ZIP code.`);
  }
  const first = results[0];
  const shortLabel =
    first.display_name?.split(',').slice(0, 2).join(', ').trim() || trimmed;
  return {
    lat: Number(first.lat),
    lon: Number(first.lon),
    label: shortLabel,
  };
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
    if (typeof elLat !== 'number' || typeof elLon !== 'number') continue;

    const dedupeKey = `${name.toLowerCase()}@${elLat.toFixed(3)},${elLon.toFixed(3)}`;
    if (seenNames.has(dedupeKey)) continue;
    seenNames.add(dedupeKey);

    const distanceMiles = haversineMiles(lat, lon, elLat, elLon);
    churches.push({
      id: `${el.type}-${el.id}`,
      name,
      denomination: normalizeDenomination(tags.denomination, name),
      rawDenomination: tags.denomination,
      lat: elLat,
      lon: elLon,
      distanceMiles,
      address: formatAddress(tags),
      serviceTimes: tags.service_times || tags.opening_hours,
      website: sanitizeUrl(tags.website || tags['contact:website']),
      phone: tags.phone || tags['contact:phone'],
      wheelchairAccessible: tags.wheelchair === 'yes',
    });
  }

  churches.sort((a, b) => a.distanceMiles - b.distanceMiles);
  searchCache.set(cacheKey, churches);
  return churches;
}
