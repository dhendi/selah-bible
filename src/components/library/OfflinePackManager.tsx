import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  HardDrive,
  Headphones,
  Loader2,
  Lock,
  Trash2,
  WifiOff,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import {
  EXTERNAL_TRANSLATIONS,
  loadTranslationBook,
  type ExternalTranslationId,
} from '../../data/translationLoader';
import { SEED_BOOKS } from '../../data/seedBooks';
import {
  SEED_BIBLE_STORIES,
  STORY_SECTIONS,
  getStorySections,
} from '../../data/seedBibleStories';
import { STORY_AUDIO_MANIFEST } from '../../data/storyAudioManifest';
import { getStoryVideoUrls } from '../../data/storyVideoManifest';
import { cacheAudioUrl } from '../../utils/offlineAudio';

const BIBLE_CACHE_NAME = 'selah-bibles-v1';
const AUDIO_CACHE_NAME = 'selah-offline-audio-v1';

interface CacheSummary {
  translationCounts: Record<string, number>;
  audioUrls: Set<string>;
  estimatedMb: string | null;
}

async function inspectOfflineCaches(): Promise<CacheSummary> {
  const translationCounts: Record<string, number> = {};
  const audioUrls = new Set<string>();
  let estimatedMb: string | null = null;

  if (typeof caches !== 'undefined') {
    try {
      const bibleCache = await caches.open(BIBLE_CACHE_NAME);
      const keys = await bibleCache.keys();
      for (const req of keys) {
        const match = req.url.match(/\/bibles\/([a-z0-9]+)\//i);
        if (match) {
          const folder = match[1].toUpperCase();
          translationCounts[folder] = (translationCounts[folder] || 0) + 1;
        }
      }
    } catch {}

    try {
      const audioCache = await caches.open(AUDIO_CACHE_NAME);
      const keys = await audioCache.keys();
      for (const req of keys) {
        audioUrls.add(req.url);
      }
    } catch {}
  }

  if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      if (typeof est.usage === 'number') {
        estimatedMb = (est.usage / (1024 * 1024)).toFixed(1);
      }
    } catch {}
  }

  return { translationCounts, audioUrls, estimatedMb };
}

export const OfflinePackManager: React.FC = () => {
  const { isSelahPlus, openSelahPlusModal } = useStudyStore();
  const [summary, setSummary] = useState<CacheSummary>({
    translationCounts: {},
    audioUrls: new Set<string>(),
    estimatedMb: null,
  });
  const [busyJob, setBusyJob] = useState<{
    id: string;
    done: number;
    total: number;
  } | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const refreshSummary = useCallback(() => {
    void inspectOfflineCaches().then((next) => {
      setSummary(next);
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    void inspectOfflineCaches().then((next) => {
      if (!cancelled) setSummary(next);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const audioAlbums = useMemo(() => {
    return STORY_SECTIONS.slice(0, 4).map((sec) => {
      const stories = SEED_BIBLE_STORIES.filter((s) => getStorySections(s).includes(sec.id));
      const audioUrls = stories
        .map((s) => STORY_AUDIO_MANIFEST[s.id]?.url)
        .filter((u): u is string => Boolean(u));
      const videoUrls = stories.flatMap((s) => getStoryVideoUrls(s.beats));
      return { id: sec.id, urls: audioUrls, mediaUrls: [...audioUrls, ...videoUrls] };
    });
  }, []);

  const handleDownloadTranslation = async (tId: ExternalTranslationId) => {
    if (busyJob) return;
    const allBookIds = SEED_BOOKS.map((b) => b.id);
    setBusyJob({ id: `bible:${tId}`, done: 0, total: allBookIds.length });
    setStatusNote(null);

    let done = 0;
    const concurrency = 6;
    let cursor = 0;
    async function worker() {
      while (cursor < allBookIds.length) {
        const bId = allBookIds[cursor++];
        await loadTranslationBook(tId, bId);
        done++;
        setBusyJob({ id: `bible:${tId}`, done, total: allBookIds.length });
      }
    }
    await Promise.all(Array.from({ length: concurrency }, () => worker()));
    setBusyJob(null);
    setStatusNote(`${tId} (${allBookIds.length} books) saved offline on this device.`);
    refreshSummary();
  };

  const handleRemoveTranslation = async (tId: ExternalTranslationId) => {
    if (typeof caches === 'undefined') return;
    try {
      const bibleCache = await caches.open(BIBLE_CACHE_NAME);
      const keys = await bibleCache.keys();
      const needle = `/bibles/${tId.toLowerCase()}/`;
      await Promise.all(
        keys.filter((r) => r.url.includes(needle)).map((r) => bibleCache.delete(r))
      );
      setStatusNote(`Removed cached ${tId} books.`);
      refreshSummary();
    } catch {}
  };

  const handleDownloadAudioAlbum = async (albumId: string, urls: string[]) => {
    if (!isSelahPlus) {
      openSelahPlusModal('offlineAudio');
      return;
    }
    if (busyJob || urls.length === 0) return;
    setBusyJob({ id: `audio:${albumId}`, done: 0, total: urls.length });
    setStatusNote(null);

    let done = 0;
    let cursor = 0;
    async function worker() {
      while (cursor < urls.length) {
        const url = urls[cursor++];
        await cacheAudioUrl(url);
        done++;
        setBusyJob({ id: `audio:${albumId}`, done, total: urls.length });
      }
    }
    await Promise.all(Array.from({ length: 4 }, () => worker()));
    setBusyJob(null);
    setStatusNote(`Saved ${albumId} audio & animated scenes for offline study.`);
    refreshSummary();
  };

  const handleClearOfflineAudio = async () => {
    if (typeof caches === 'undefined') return;
    try {
      await caches.delete(AUDIO_CACHE_NAME);
      setStatusNote('Cleared offline cached story audio.');
      refreshSummary();
    } catch {}
  };

  return (
    <section className="mb-6 bg-[#F3EFE6] rounded-3xl p-4 sm:p-5 border border-[#E5DFD5] space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#285842]">
            <WifiOff className="w-3.5 h-3.5" />
            <span>Offline Pack Manager</span>
          </div>
          <p className="text-xs text-[#666158] mt-0.5 leading-relaxed">
            WEB Bible, all 100 stories, 100 lessons &amp; pre-generated Deep Dives are built in. Download optional translations or story audio for flights.
          </p>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#D8CCB6] text-[11px] font-semibold text-[#5C5852]">
          <HardDrive className="w-3 h-3 text-[#8B3A2B]" />
          <span>
            {summary.estimatedMb ? `${summary.estimatedMb} MB cached` : `${summary.audioUrls.size} audio tracks`}
          </span>
        </span>
      </div>

      {/* Optional Bible Translations */}
      <div className="space-y-2">
        <div className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#76746E]">
          Optional Bible Translations (66 Books Each · ~4 MB)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {EXTERNAL_TRANSLATIONS.map((tr) => {
            const count = summary.translationCounts[tr.id] || 0;
            const isComplete = count >= SEED_BOOKS.length;
            const isWorking = busyJob?.id === `bible:${tr.id}`;
            return (
              <div
                key={tr.id}
                className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#E2DACB] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-xs font-serif font-bold text-[#24221E] truncate">
                    {tr.shortLabel} · {tr.fullName}
                  </div>
                  <div className="text-[11px] text-[#76746E]">
                    {isWorking
                      ? `Downloading ${busyJob.done}/${busyJob.total}…`
                      : `${count}/${SEED_BOOKS.length} books offline`}
                  </div>
                </div>

                {isComplete ? (
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#EBF2ED] text-[#285842] text-[11px] font-semibold">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Ready</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTranslation(tr.id)}
                      aria-label={`Remove cached ${tr.id}`}
                      className="p-1.5 rounded-lg text-[#8C867B] hover:text-[#B54A4A] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={Boolean(busyJob)}
                    onClick={() => handleDownloadTranslation(tr.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#24221E] hover:bg-[#3A3731] disabled:opacity-50 text-[#FAF7F2] text-[11px] font-semibold shrink-0 cursor-pointer"
                  >
                    {isWorking ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Download className="w-3 h-3" />
                    )}
                    <span>{isWorking ? `${busyJob.done}/${busyJob.total}` : 'Download'}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Story Audio Albums */}
      <div className="space-y-2 pt-1 border-t border-[#E5DFD5]">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#76746E]">
            <Headphones className="w-3.5 h-3.5 text-[#8B3A2B]" />
            <span>Story Audio Albums ({summary.audioUrls.size} tracks cached)</span>
          </span>
          {summary.audioUrls.size > 0 && (
            <button
              type="button"
              onClick={handleClearOfflineAudio}
              className="text-[11px] font-semibold text-[#B54A4A] hover:underline cursor-pointer"
            >
              Clear cached audio
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {audioAlbums.map((album) => {
            const cachedInAlbum = album.urls.filter((u) => summary.audioUrls.has(u)).length;
            const isComplete = album.urls.length > 0 && cachedInAlbum >= album.urls.length;
            const isWorking = busyJob?.id === `audio:${album.id}`;
            return (
              <div
                key={album.id}
                className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#E2DACB] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-xs font-serif font-bold text-[#24221E] truncate">
                    {album.id}
                  </div>
                  <div className="text-[11px] text-[#76746E]">
                    {isWorking
                      ? `Downloading ${busyJob.done}/${busyJob.total}…`
                      : `${cachedInAlbum}/${album.urls.length} stories offline`}
                  </div>
                </div>

                {isComplete ? (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#EBF2ED] text-[#285842] text-[11px] font-semibold shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Saved</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={Boolean(busyJob) || album.urls.length === 0}
                    onClick={() => handleDownloadAudioAlbum(album.id, album.mediaUrls)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F3E9D2] hover:bg-[#EADBBF] border border-[#D6CCBA] disabled:opacity-50 text-[#8B3A2B] text-[11px] font-semibold shrink-0 cursor-pointer"
                  >
                    {isWorking ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : !isSelahPlus ? (
                      <Lock className="w-3 h-3" />
                    ) : (
                      <Download className="w-3 h-3" />
                    )}
                    <span>
                      {isWorking
                        ? `${busyJob.done}/${busyJob.total}`
                        : isSelahPlus
                          ? 'Download'
                          : 'Selah+'}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {statusNote && (
        <div className="text-xs px-3 py-2 rounded-xl bg-[#EBF2ED] border border-[#C6DBC9] text-[#285842]">
          {statusNote}
        </div>
      )}
    </section>
  );
};
