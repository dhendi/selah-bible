import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  LocateFixed,
  MapPin,
  Search,
  Navigation,
  Globe,
  Phone,
  Clock,
  SlidersHorizontal,
  ArrowUpDown,
  Accessibility,
  Church,
} from 'lucide-react';
import {
  fetchNearbyChurches,
  geocodeLocationQuery,
  requestBrowserLocation,
  type GeoCoords,
  type NearbyChurch,
} from '../../services/churchFinderApi';
import { useT } from '../../i18n/uiStrings';

type SortOption = 'distance' | 'name' | 'denomination';

interface ChurchFinderViewProps {
  onBack: () => void;
}

export const ChurchFinderView: React.FC<ChurchFinderViewProps> = ({ onBack }) => {
  const { t } = useT();
  const [coords, setCoords] = useState<GeoCoords | null>(null);
  const [churches, setChurches] = useState<NearbyChurch[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [cityInput, setCityInput] = useState('');
  const [radiusMiles, setRadiusMiles] = useState<number>(10);
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedDenomination, setSelectedDenomination] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('distance');
  const [onlyServiceTimes, setOnlyServiceTimes] = useState(false);
  const [onlyAccessible, setOnlyAccessible] = useState(false);

  const loadChurchesForCoords = async (target: GeoCoords, radius: number) => {
    setLoading(true);
    setError(null);
    try {
      const results = await fetchNearbyChurches(target.lat, target.lon, radius);
      setCoords(target);
      setChurches(results);
      setSelectedDenomination('All');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to fetch nearby churches right now.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUseMyLocation = async () => {
    setLoading(true);
    setError(null);
    try {
      const pos = await requestBrowserLocation();
      await loadChurchesForCoords(pos, radiusMiles);
    } catch (err) {
      setLoading(false);
      setError(err instanceof Error ? err.message : 'Could not get your location.');
    }
  };

  const handleCitySearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cityInput.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const pos = await geocodeLocationQuery(cityInput);
      await loadChurchesForCoords(pos, radiusMiles);
    } catch (err) {
      setLoading(false);
      setError(err instanceof Error ? err.message : 'Location lookup failed.');
    }
  };

  const handleRadiusChange = async (nextRadius: number) => {
    setRadiusMiles(nextRadius);
    if (coords) {
      await loadChurchesForCoords(coords, nextRadius);
    }
  };

  const denominationCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of churches) {
      counts.set(c.denomination, (counts.get(c.denomination) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [churches]);

  const filteredChurches = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    const list = churches.filter((c) => {
      if (selectedDenomination !== 'All' && c.denomination !== selectedDenomination) {
        return false;
      }
      if (onlyServiceTimes && !c.serviceTimes) return false;
      if (onlyAccessible && c.accessibilityStatus !== 'yes' && c.accessibilityStatus !== 'limited') {
        return false;
      }
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !(c.address || '').toLowerCase().includes(q) &&
        !c.denomination.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'distance') {
      sorted.sort((a, b) => a.distanceMiles - b.distanceMiles);
    } else if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'denomination') {
      sorted.sort(
        (a, b) =>
          a.denomination.localeCompare(b.denomination) ||
          a.distanceMiles - b.distanceMiles
      );
    }
    return sorted;
  }, [churches, searchFilter, selectedDenomination, sortBy, onlyServiceTimes, onlyAccessible]);

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#285842] hover:text-[#1F4534] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Explore</span>
        </button>

        {coords && (
          <span className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-[#76746E] truncate max-w-[55%]">
            <MapPin className="w-3 h-3 text-[#8B3A2B] shrink-0" />
            <span className="truncate">{coords.label}</span>
          </span>
        )}
      </div>

      {/* Location Activation & Search Card */}
      <section className="artisan-card p-4 sm:p-5 space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[0.625rem] font-bold uppercase tracking-[0.18em] text-[#8B3A2B]">
              {t('church.kicker')}
            </div>
            <h2 className="text-xl font-serif font-bold text-[#24221E] mt-0.5">
              {t('church.title')}
            </h2>
            <p className="text-xs text-[#6B6862] mt-1">
              {t('church.subtitle')}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#EBF2ED] border border-[#D4E2D8] flex items-center justify-center shrink-0">
            <Church className="w-5 h-5 text-[#285842]" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#285842] hover:bg-[#1F4534] disabled:opacity-60 text-[#FBF8F1] text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            <LocateFixed className="w-4 h-4" />
            <span>{loading && !cityInput ? 'Locating...' : t('church.turnOnLocation')}</span>
          </button>

          <form onSubmit={handleCitySearch} className="flex-1 flex gap-1.5">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#8C867B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder={t('church.cityPlaceholder')}
                className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-[#FBF8F1] border border-[#DDD3C1] text-xs text-[#24221E] placeholder:text-[#9A9388] focus:outline-none focus:border-[#285842]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !cityInput.trim()}
              className="px-3.5 py-2.5 rounded-xl bg-[#F3EFE6] hover:bg-[#EAE3D5] disabled:opacity-50 border border-[#DDD3C1] text-xs font-semibold text-[#24221E] cursor-pointer"
            >
              Go
            </button>
          </form>
        </div>

        {/* Radius Picker + Privacy Note */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#E8E2D7]">
          <div className="flex items-center gap-1.5 text-[0.6875rem] text-[#6B6862]">
            <span className="font-semibold">{t('church.radius')}</span>
            {[5, 10, 25].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRadiusChange(r)}
                className={`px-2.5 py-0.5 rounded-full text-[0.6875rem] font-semibold transition-colors cursor-pointer border ${
                  radiusMiles === r
                    ? 'bg-[#8B3A2B] text-white border-[#8B3A2B]'
                    : 'bg-[#FAF7F2] text-[#5B564D] border-[#DDD3C1] hover:bg-[#EFE9DC]'
                }`}
              >
                {r} mi
              </button>
            ))}
          </div>
          <span className="text-[0.625rem] text-[#8C867B]">
            Location is only used locally for this search.
          </span>
        </div>
      </section>

      {error && (
        <div className="p-3.5 rounded-2xl bg-[#F9ECE9] border border-[#E2B9B0] text-xs text-[#7D2B1E]">
          {error}
        </div>
      )}

      {/* Filter & Sort Controls (once churches are loaded) */}
      {coords && !loading && churches.length > 0 && (
        <section className="bg-[#F3EFE6] p-3.5 rounded-2xl border border-[#E2DACB] space-y-3">
          {/* Keyword Search + Sort */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#8C867B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Filter by church name or street..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] text-xs text-[#24221E] placeholder:text-[#9A9388] focus:outline-none focus:border-[#285842]"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#6B6862] shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort churches"
                className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] text-xs font-semibold text-[#24221E] cursor-pointer focus:outline-none focus:border-[#285842]"
              >
                <option value="distance">Sort: Closest First</option>
                <option value="name">Sort: Name (A–Z)</option>
                <option value="denomination">Sort: Denomination</option>
              </select>
            </div>
          </div>

          {/* Denomination Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0 mr-0.5" />
            <button
              type="button"
              onClick={() => setSelectedDenomination('All')}
              className={`px-2.5 py-1 rounded-full text-[0.6875rem] font-semibold whitespace-nowrap border cursor-pointer transition-colors ${
                selectedDenomination === 'All'
                  ? 'bg-[#24221E] text-[#FBF8F1] border-[#24221E]'
                  : 'bg-[#FAF7F2] text-[#5B564D] border-[#DDD3C1] hover:bg-[#EBE5DA]'
              }`}
            >
              All ({churches.length})
            </button>
            {denominationCounts.map(([denom, count]) => (
              <button
                key={denom}
                type="button"
                onClick={() => setSelectedDenomination(denom)}
                className={`px-2.5 py-1 rounded-full text-[0.6875rem] font-semibold whitespace-nowrap border cursor-pointer transition-colors ${
                  selectedDenomination === denom
                    ? 'bg-[#285842] text-white border-[#285842]'
                    : 'bg-[#FAF7F2] text-[#5B564D] border-[#DDD3C1] hover:bg-[#EBE5DA]'
                }`}
              >
                {denom} ({count})
              </button>
            ))}
          </div>

          {/* Quick Attribute Toggles + Result Count */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.6875rem]">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setOnlyServiceTimes((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-medium cursor-pointer transition-colors ${
                  onlyServiceTimes
                    ? 'bg-[#EBF2ED] border-[#285842] text-[#285842]'
                    : 'bg-[#FAF7F2] border-[#DDD3C1] text-[#6B6862]'
                }`}
              >
                <Clock className="w-3 h-3" />
                <span>Service Times Listed</span>
              </button>
              <button
                type="button"
                onClick={() => setOnlyAccessible((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-medium cursor-pointer transition-colors ${
                  onlyAccessible
                    ? 'bg-[#EBF2ED] border-[#285842] text-[#285842]'
                    : 'bg-[#FAF7F2] border-[#DDD3C1] text-[#6B6862]'
                }`}
              >
                <Accessibility className="w-3 h-3" />
                <span>Wheelchair Accessible</span>
              </button>
            </div>
            <span className="text-[#6B6862] font-semibold">
              Showing {filteredChurches.length} of {churches.length}
            </span>
          </div>
        </section>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="artisan-card p-4 space-y-2.5 animate-pulse">
              <div className="h-4 w-48 bg-[#E6DDD0] rounded" />
              <div className="h-3 w-32 bg-[#EFE8DA] rounded" />
              <div className="h-3 w-64 bg-[#EFE8DA] rounded" />
            </div>
          ))}
        </div>
      )}

      {/* Empty Search Results */}
      {coords && !loading && filteredChurches.length === 0 && (
        <div className="artisan-card p-6 text-center space-y-3">
          <p className="text-sm text-[#484642]">
            {churches.length === 0
              ? `No churches found within ${radiusMiles} miles of ${coords.label}.`
              : 'No churches match the selected filters.'}
          </p>
          <div className="flex justify-center gap-2">
            {churches.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedDenomination('All');
                  setSearchFilter('');
                  setOnlyServiceTimes(false);
                  setOnlyAccessible(false);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-[#24221E] text-[#FBF8F1] text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            )}
            {radiusMiles < 25 && (
              <button
                type="button"
                onClick={() => handleRadiusChange(25)}
                className="px-3.5 py-1.5 rounded-xl bg-[#285842] text-white text-xs font-semibold cursor-pointer"
              >
                Expand to 25 miles
              </button>
            )}
          </div>
        </div>
      )}

      {/* Church Results List */}
      {!loading && filteredChurches.length > 0 && (
        <div className="space-y-3">
          {filteredChurches.map((church) => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              church.address ? `${church.name}, ${church.address}` : `${church.lat},${church.lon}`
            )}`;
            return (
              <article
                key={church.id}
                className="artisan-card p-4 space-y-2.5 hover:border-[#C8B99F] transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-serif font-bold text-base text-[#24221E] leading-snug">
                      {church.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1">
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[0.625rem] font-semibold ${
                          church.denominationSource === 'unlisted'
                            ? 'bg-[#F3EFE6] border-[#DDD3C1] text-[#6B6862]'
                            : 'bg-[#F3E9D2] border-[#D6CCBA] text-[#8B3A2B]'
                        }`}
                      >
                        {church.denomination === 'Not Listed'
                          ? 'Denomination not listed'
                          : church.denominationSource === 'name'
                            ? `${church.denomination} (inferred)`
                            : church.denomination}
                      </span>
                      {church.accessibilityStatus === 'yes' && (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#EBF2ED] text-[0.625rem] font-semibold text-[#285842]">
                          <Accessibility className="w-2.5 h-2.5" />
                          <span>Wheelchair Accessible</span>
                        </span>
                      )}
                      {church.accessibilityStatus === 'limited' && (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#F3E9D2] text-[0.625rem] font-semibold text-[#8B6224]">
                          <Accessibility className="w-2.5 h-2.5" />
                          <span>Limited Access</span>
                        </span>
                      )}
                      {church.accessibilityStatus === 'no' && (
                        <span className="px-2 py-0.5 rounded-full bg-[#F9ECE9] text-[0.625rem] font-semibold text-[#7D2B1E]">
                          Not Wheelchair Accessible
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#EBF2ED] border border-[#D4E2D8] text-xs font-mono font-bold text-[#285842] shrink-0">
                    {church.distanceMiles < 10
                      ? church.distanceMiles.toFixed(1)
                      : Math.round(church.distanceMiles)}{' '}
                    mi
                  </span>
                </div>

                {church.address && (
                  <div className="flex items-start gap-1.5 text-xs text-[#5B564D]">
                    <MapPin className="w-3.5 h-3.5 text-[#8C867B] shrink-0 mt-0.5" />
                    <span>{church.address}</span>
                  </div>
                )}

                {church.serviceTimes ? (
                  <div className="flex items-start gap-1.5 text-xs text-[#5B564D]">
                    <Clock className="w-3.5 h-3.5 text-[#285842] shrink-0 mt-0.5" />
                    <span>{church.serviceTimes}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-[0.6875rem] text-[#8C867B]">
                    <Clock className="w-3 h-3 shrink-0" />
                    <span>Service times not listed on map — check church website</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1.5 border-t border-[#EAE2D3]">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#285842] hover:bg-[#1F4534] text-white text-xs font-semibold transition-colors"
                  >
                    <Navigation className="w-3 h-3" />
                    <span>Directions</span>
                  </a>
                  {church.website && (
                    <a
                      href={church.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#DDD3C1] text-[#24221E] text-xs font-semibold transition-colors"
                    >
                      <Globe className="w-3 h-3" />
                      <span>Website</span>
                    </a>
                  )}
                  {church.phone && (
                    <a
                      href={`tel:${church.phone}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#DDD3C1] text-[#24221E] text-xs font-semibold transition-colors"
                    >
                      <Phone className="w-3 h-3" />
                      <span>Call</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
          {filteredChurches.length > 0 && (
            <p className="text-[0.625rem] text-center text-[#8C867B] pt-1">
              Community data via OpenStreetMap—denominations, service times &amp; accessibility may be incomplete.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
