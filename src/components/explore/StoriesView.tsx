import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  HeartHandshake,
  Images,
  ListMusic,
  Lock,
  PenLine,
  Play,
  Printer,
  Search,
  Share2,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  SEED_BIBLE_STORIES,
  STORY_SECTIONS,
  getStoryPrimarySection,
  getStorySections,
  isStoryUnlocked,
} from '../../data/seedBibleStories';
import type { StorySection } from '../../types/bible';
import { parseBookIdFromChapter } from '../../data/bookGroups';
import { useChapterData } from '../../data/bookLoader';
import { useStudyStore } from '../../store/useStudyStore';
import { useLocalizedStories } from '../../services/localeContentApi';
import { assetUrl } from '../../utils/assetUrl';
import {
  STORY_AUDIO_BASE_URL,
  STORY_AUDIO_MANIFEST,
  type StoryAudioTiming,
} from '../../data/storyAudioManifest';
import { globalAudioPlayer, useAudioPlayer } from '../../store/useAudioPlayer';
import { cacheAudioUrl, isAudioCached, uncacheAudioUrl } from '../../utils/offlineAudio';
import {
  createNaturalUtterance,
  resolveNarratorVoiceId,
  type NarratorVoiceId,
} from '../../utils/speechVoice';
import { VoicePickerTrigger } from '../audio/VoicePickerModal';
import { ChapterDeepDiveModal } from '../reader/ChapterDeepDiveModal';
import { preloadDeepDiveBundle } from '../../services/deepDiveApi';
import { StoryQuizCard } from './StoryQuizCard';
import { KidFamilyActivityCard } from './KidFamilyActivityCard';
import { GeoTimelinePills } from './GeoTimelinePills';
import { AnimatedBeatMedia } from './AnimatedBeatMedia';
import { getStoryVideoUrls } from '../../data/storyVideoManifest';
import { shareWithNativeFallback } from '../../native/capacitorBridge';
import { useT } from '../../i18n/uiStrings';
import { exportPrintableStoryPdf } from '../../utils/printableStoryPdf';

type StoryAudioVariantShape = {
  url: string;
  durationSec: number;
  timings: StoryAudioTiming[];
  voice?: string;
  variants?: Partial<Record<NarratorVoiceId, { url: string; durationSec: number; timings: StoryAudioTiming[] }>>;
};

const LANG_STORY_VOICE_FILE: Record<string, string> = {
  tl: 'tl-blessica.mp3',
  fr: 'fr-denise.mp3',
  es: 'es-dalia.mp3',
  ko: 'ko-sunhi.mp3',
  'zh-CN': 'zh-cn-xiaoxiao.mp3',
  'zh-TW': 'zh-tw-hsiaochen.mp3',
  ja: 'ja-nanami.mp3',
  pt: 'pt-francisca.mp3',
  de: 'de-katja.mp3',
  it: 'it-elsa.mp3',
  ru: 'ru-svetlana.mp3',
  sw: 'sw-zuri.mp3',
  ceb: 'ceb-blessica.mp3',
};

function resolveStoryVoiceTrack(
  storyId: string,
  preferredVoiceURI?: string,
  isSelahPlus = true,
  lang = 'en',
): { url: string; durationSec: number; timings: StoryAudioTiming[] } | null {
  const entry = STORY_AUDIO_MANIFEST[storyId] as StoryAudioVariantShape | undefined;
  const langFile = LANG_STORY_VOICE_FILE[lang];
  if (langFile) {
    return {
      url: `${STORY_AUDIO_BASE_URL}/stories/${storyId}/${langFile}`,
      durationSec: entry?.durationSec ?? 0,
      timings: entry?.timings ?? [],
    };
  }
  if (!entry) return null;
  const voiceId = resolveNarratorVoiceId(preferredVoiceURI, isSelahPlus);
  const variant = entry.variants?.[voiceId];
  if (variant?.url) return variant;
  if (entry.variants) {
    const anyVariant = entry.variants.clara ?? entry.variants.michael ?? entry.variants.george;
    if (anyVariant?.url) return anyVariant;
  }
  return entry.voice && entry.url
    ? { url: entry.url, durationSec: entry.durationSec, timings: entry.timings }
    : null;
}

type StoryFilter = 'all' | 'OT' | 'NT' | StorySection;

export const StoriesView: React.FC = () => {
  const { t } = useT();
  const {
    progress,
    preferences,
    selectedExploreItem,
    setExploreView,
    navigateToPassage,
    openJournalSheet,
    isSelahPlus,
    openSelahPlusModal,
  } = useStudyStore();

  const masteredStoryIds = useMemo(
    () =>
      new Set(
        (progress.quizScores ?? [])
          .filter((q) => q.quizId.startsWith('story-') && q.score === q.total)
          .map((q) => q.quizId),
      ),
    [progress.quizScores],
  );

  const [lastStoryId, setLastStoryId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      return window.localStorage.getItem('selah_last_story_v1');
    } catch {
      return null;
    }
  });
  const [categoryFilter, setCategoryFilter] = useState<StoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStoryId, setActiveStoryId] = useState<string | null>(() =>
    selectedExploreItem?.startsWith('story-') ? selectedExploreItem : null,
  );
  const [isSpeechPlaying, setIsSpeechPlaying] = useState(false);
  const [speechAudioBeatIndex, setSpeechAudioBeatIndex] = useState<number | null>(null);
  const [speechAudioCharRange, setSpeechAudioCharRange] = useState<{
    start: number;
    end: number;
  } | null>(null);
  const [isStoryCached, setIsStoryCached] = useState(false);
  const [isCachingStory, setIsCachingStory] = useState(false);
  const [showDeepDiveModal, setShowDeepDiveModal] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const audioCancelledRef = useRef(false);
  const lastScrolledBeatRef = useRef<number | null>(null);
  const beatRefs = useRef<Record<number, HTMLElement | null>>({});
  const audioPlayer = useAudioPlayer();

  const cancelSpeechAudio = () => {
    audioCancelledRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const stopStoryAudio = () => {
    cancelSpeechAudio();
    globalAudioPlayer.stop();
    setIsSpeechPlaying(false);
    setSpeechAudioBeatIndex(null);
    setSpeechAudioCharRange(null);
  };

  const [prevExploreItem, setPrevExploreItem] = useState(selectedExploreItem);
  if (selectedExploreItem !== prevExploreItem) {
    setPrevExploreItem(selectedExploreItem);
    if (selectedExploreItem && selectedExploreItem.startsWith('story-')) {
      setActiveStoryId(selectedExploreItem);
    }
  }

  useEffect(() => {
    if (activeStoryId) {
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      void preloadDeepDiveBundle('story');
    }
    return () => {
      cancelSpeechAudio();
    };
  }, [activeStoryId]);

  useEffect(() => {
    if (!activeStoryId) return;
    const voiceTrack = resolveStoryVoiceTrack(
      activeStoryId,
      preferences.preferredVoiceURI,
      isSelahPlus,
    );
    let cancelled = false;
    const checkPromise = voiceTrack?.url ? isAudioCached(voiceTrack.url) : Promise.resolve(false);
    checkPromise.then((cached) => {
      if (!cancelled) setIsStoryCached(cached);
    });
    return () => {
      cancelled = true;
    };
  }, [activeStoryId, preferences.preferredVoiceURI, isSelahPlus]);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const localizedStories = useLocalizedStories(preferences.appLanguage ?? 'en');

  const filteredStories = useMemo(() => {
    return localizedStories.filter((s) => {
      if (categoryFilter === 'OT' || categoryFilter === 'NT') {
        if (s.testament !== categoryFilter) return false;
      } else if (categoryFilter !== 'all') {
        if (!getStorySections(s).includes(categoryFilter)) return false;
      }
      if (!trimmedQuery) return true;
      return (
        s.title.toLowerCase().includes(trimmedQuery) ||
        s.subtitle.toLowerCase().includes(trimmedQuery) ||
        s.summary.toLowerCase().includes(trimmedQuery) ||
        s.scriptureRange.toLowerCase().includes(trimmedQuery) ||
        s.category.toLowerCase().includes(trimmedQuery) ||
        s.beats.some(
          (b) =>
            b.title.toLowerCase().includes(trimmedQuery) ||
            b.narrative.toLowerCase().includes(trimmedQuery),
        ) ||
        s.lessonsLearned.some(
          (l) =>
            l.title.toLowerCase().includes(trimmedQuery) ||
            l.description.toLowerCase().includes(trimmedQuery),
        )
      );
    });
  }, [localizedStories, categoryFilter, trimmedQuery]);

  const storyAlbums = useMemo(() => {
    return STORY_SECTIONS.map((sec) => {
      const stories = localizedStories.filter((s) => getStorySections(s).includes(sec.id));
      const primaryStories = stories.filter((s) => getStoryPrimarySection(s) === sec.id);
      const secondaryStories = stories.filter((s) => getStoryPrimarySection(s) !== sec.id);
      const coverStories = [...primaryStories, ...secondaryStories].slice(0, 4);
      const masteredCount = stories.filter((s) => masteredStoryIds.has(s.id)).length;
      const totalMinutes = stories.reduce((acc, s) => acc + s.readingTimeMinutes, 0);
      return {
        ...sec,
        stories,
        coverStories,
        masteredCount,
        totalMinutes,
      };
    }).filter((a) => a.stories.length > 0);
  }, [localizedStories, masteredStoryIds]);

  const activeAlbumMeta = useMemo(() => {
    if (categoryFilter === 'all' || trimmedQuery) return null;
    if (categoryFilter === 'OT' || categoryFilter === 'NT') {
      const stories = filteredStories;
      return {
        title: categoryFilter === 'OT' ? 'Old Testament Classics' : 'New Testament Collection',
        tagline:
          categoryFilter === 'OT'
            ? 'From Creation and the Patriarchs through the Kings and Prophets in canonical order'
            : 'The life of Jesus, His parables, miracles, and the first followers in Acts',
        stories,
        coverStories: stories.slice(0, 4),
        totalMinutes: stories.reduce((acc, s) => acc + s.readingTimeMinutes, 0),
      };
    }
    const found = storyAlbums.find((a) => a.id === categoryFilter);
    if (!found) return null;
    return {
      title: found.id,
      tagline: found.tagline,
      stories: found.stories,
      coverStories: found.coverStories,
      totalMinutes: found.totalMinutes,
    };
  }, [categoryFilter, trimmedQuery, filteredStories, storyAlbums]);

  const activeStoryIndex = activeStoryId
    ? localizedStories.findIndex((s) => s.id === activeStoryId)
    : -1;
  const activeStory = activeStoryIndex >= 0 ? localizedStories[activeStoryIndex] : null;
  const { chapterData: activeChapterData } = useChapterData(activeStory?.primaryChapterId ?? '');

  const fontClass =
    preferences.isDyslexicFont || preferences.fontFamily === 'dyslexic'
      ? 'font-dyslexic'
      : preferences.fontFamily === 'sans'
        ? 'font-sans'
        : 'font-serif';

  const handleOpenStory = (storyId: string) => {
    if (!isStoryUnlocked(storyId, isSelahPlus)) {
      openSelahPlusModal('stories');
      return;
    }
    setActiveStoryId(storyId);
    setLastStoryId(storyId);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('selah_last_story_v1', storyId);
      } catch {}
    }
    setExploreView('stories', storyId);
  };

  const handleBackToStories = () => {
    cancelSpeechAudio();
    setIsSpeechPlaying(false);
    setSpeechAudioBeatIndex(null);
    setSpeechAudioCharRange(null);
    setActiveStoryId(null);
    setExploreView('stories', null);
  };

  const isGlobalStoryActive =
    Boolean(activeStory) &&
    audioPlayer.track?.kind === 'story' &&
    audioPlayer.track.id === activeStory?.id &&
    (audioPlayer.isPlaying || audioPlayer.isLoading);
  const isReadingAloud = isSpeechPlaying || isGlobalStoryActive;

  const beatWordTimelines = useMemo(() => {
    if (!activeStory) return [];
    return activeStory.beats.map((b) => {
      const text = b.narrative;
      const words: Array<{ start: number; end: number; cumStart: number; cumEnd: number }> = [];
      const regex = /\S+/g;
      let match: RegExpExecArray | null;
      let totalWeight = 0;
      const raw: Array<{ start: number; end: number; weight: number }> = [];
      while ((match = regex.exec(text)) !== null) {
        const tok = match[0];
        const start = match.index;
        const end = start + tok.length;
        let w = Math.max(2, tok.length) + 1.8;
        if (/[.!?]["”’']?$/.test(tok)) w += 5.5;
        else if (/[,;:—]["”’']?$/.test(tok)) w += 3.0;
        if (text[end] === '\n') w += 4.5;
        raw.push({ start, end, weight: w });
        totalWeight += w;
      }
      let acc = 0;
      const denom = Math.max(1, totalWeight);
      for (const item of raw) {
        const cumStart = acc / denom;
        acc += item.weight;
        const cumEnd = acc / denom;
        words.push({ start: item.start, end: item.end, cumStart, cumEnd });
      }
      return words;
    });
  }, [activeStory]);

  const globalStorySync = useMemo(() => {
    if (
      !activeStory ||
      audioPlayer.track?.kind !== 'story' ||
      audioPlayer.track.id !== activeStory.id
    ) {
      return { beatIndex: null as number | null, range: null as { start: number; end: number } | null };
    }
    const voiceTrack = resolveStoryVoiceTrack(
      activeStory.id,
      preferences.preferredVoiceURI,
      isSelahPlus,
      preferences.appLanguage,
    );
    const activeTimings = audioPlayer.track.timings ?? voiceTrack?.timings;
    const duration =
      audioPlayer.duration > 0
        ? audioPlayer.duration
        : (audioPlayer.track.durationSec ?? voiceTrack?.durationSec ?? 0);
    if (!activeTimings || !duration || duration <= 0) {
      return { beatIndex: null, range: null };
    }
    const ratio = audioPlayer.currentTime / duration;
    const hit = activeTimings.find((t) => ratio >= t.startRatio && ratio < t.endRatio);
    if (!hit) return { beatIndex: null, range: null };
    if (ratio < hit.narrStartRatio) {
      return { beatIndex: hit.beatIndex, range: null };
    }
    const timeline = beatWordTimelines[hit.beatIndex] ?? [];
    const narrSpan = Math.max(0.0005, hit.endRatio - hit.narrStartRatio);
    const progress = Math.min(1, Math.max(0, (ratio - hit.narrStartRatio) / narrSpan));
    const word =
      timeline.find((w) => progress >= w.cumStart && progress <= w.cumEnd) ??
      timeline[timeline.length - 1];
    return {
      beatIndex: hit.beatIndex,
      range: word ? { start: word.start, end: word.end } : null,
    };
  }, [activeStory, audioPlayer, beatWordTimelines, preferences.preferredVoiceURI, preferences.appLanguage, isSelahPlus]);

  const activeAudioBeatIndex = isSpeechPlaying ? speechAudioBeatIndex : globalStorySync.beatIndex;
  const activeAudioCharRange = isSpeechPlaying ? speechAudioCharRange : globalStorySync.range;

  useEffect(() => {
    if (
      globalStorySync.beatIndex !== null &&
      globalStorySync.beatIndex !== lastScrolledBeatRef.current
    ) {
      lastScrolledBeatRef.current = globalStorySync.beatIndex;
      beatRefs.current[globalStorySync.beatIndex]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    } else if (globalStorySync.beatIndex === null) {
      lastScrolledBeatRef.current = null;
    }
  }, [globalStorySync.beatIndex]);

  const toggleReadStoryAloud = () => {
    if (!activeStory || typeof window === 'undefined') return;
    if (isReadingAloud) {
      stopStoryAudio();
      return;
    }

    audioCancelledRef.current = false;

    const startWebSpeechFallback = () => {
      if (audioCancelledRef.current || !('speechSynthesis' in window)) {
        stopStoryAudio();
        return;
      }
      window.speechSynthesis.cancel();

      const segments: Array<{ text: string; beatIdx: number | null; titleOffset: number }> = [
        {
          text: `${activeStory.title}. ${activeStory.subtitle}. ${activeStory.summary}`,
          beatIdx: null,
          titleOffset: 0,
        },
        ...activeStory.beats.map((b, idx) => ({
          text: `${b.title}. ${b.narrative.replace(/\n+/g, ' ')}`,
          beatIdx: idx,
          titleOffset: `${b.title}. `.length,
        })),
        {
          text: `Lessons Learned. ${activeStory.lessonsLearned
            .map((l, idx) => `${idx + 1}. ${l.title}. ${l.description}`)
            .join(' ')}`,
          beatIdx: null,
          titleOffset: 0,
        },
      ];

      setIsSpeechPlaying(true);

      const speakSegment = (segIdx: number) => {
        if (audioCancelledRef.current || segIdx >= segments.length) {
          stopStoryAudio();
          return;
        }
        const seg = segments[segIdx];
        setSpeechAudioBeatIndex(seg.beatIdx);
        setSpeechAudioCharRange(null);
        if (seg.beatIdx !== null) {
          beatRefs.current[seg.beatIdx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        const utterance = createNaturalUtterance(seg.text, {
          rate: preferences.audioSpeechRate || 1.0,
          preferredVoiceURI: preferences.preferredVoiceURI,
          lang: preferences.appLanguage,
        });
        utterance.onboundary = (event) => {
          if (audioCancelledRef.current || seg.beatIdx === null) return;
          if (typeof event.charIndex === 'number' && event.charIndex >= seg.titleOffset) {
            const relStart = event.charIndex - seg.titleOffset;
            const len =
              typeof event.charLength === 'number' && event.charLength > 0
                ? event.charLength
                : Math.max(1, seg.text.slice(event.charIndex).search(/\s|$/) || 1);
            setSpeechAudioCharRange({ start: relStart, end: relStart + len });
          }
        };
        utterance.onend = () => speakSegment(segIdx + 1);
        utterance.onerror = () => {
          if (!audioCancelledRef.current) {
            stopStoryAudio();
          }
        };
        window.speechSynthesis.speak(utterance);
      };

      speakSegment(0);
    };

    const voiceTrack = resolveStoryVoiceTrack(
      activeStory.id,
      preferences.preferredVoiceURI,
      isSelahPlus,
      preferences.appLanguage,
    );
    if (voiceTrack?.url) {
      cancelSpeechAudio();
      audioCancelledRef.current = false;
      void globalAudioPlayer.playTrack(
        {
          kind: 'story',
          id: activeStory.id,
          title: activeStory.title,
          url: voiceTrack.url,
          durationSec: voiceTrack.durationSec,
          timings: voiceTrack.timings,
        },
        {
          playbackRate: preferences.audioSpeechRate || 1.0,
          onErrorFallback: () => {
            if (!audioCancelledRef.current) {
              startWebSpeechFallback();
            }
          },
        },
      );
      return;
    }

    globalAudioPlayer.stop();
    startWebSpeechFallback();
  };

  const handleToggleOfflineStory = async () => {
    if (!activeStory || isCachingStory) return;
    if (!isSelahPlus) {
      openSelahPlusModal('offlineAudio');
      return;
    }
    const voiceTrack = resolveStoryVoiceTrack(
      activeStory.id,
      preferences.preferredVoiceURI,
      isSelahPlus,
      preferences.appLanguage,
    );
    const videoUrls = getStoryVideoUrls(activeStory.beats);
    if (!voiceTrack?.url && videoUrls.length === 0) return;
    setIsCachingStory(true);
    try {
      if (isStoryCached) {
        await Promise.all([
          ...(voiceTrack?.url ? [uncacheAudioUrl(voiceTrack.url)] : []),
          ...videoUrls.map((vUrl) => uncacheAudioUrl(vUrl)),
        ]);
        setIsStoryCached(false);
      } else {
        const results = await Promise.all([
          ...(voiceTrack?.url ? [cacheAudioUrl(voiceTrack.url)] : []),
          ...videoUrls.map((vUrl) => cacheAudioUrl(vUrl)),
        ]);
        if (results.some(Boolean)) setIsStoryCached(true);
      }
    } finally {
      setIsCachingStory(false);
    }
  };

  const handlePrintStoryPdf = () => {
    if (!activeStory) return;
    if (!isSelahPlus) {
      openSelahPlusModal('general');
      return;
    }
    exportPrintableStoryPdf(activeStory);
  };

  const handlePlayStoriesPlaylist = (storiesList = filteredStories, startStoryId?: string) => {
    if (storiesList.length === 0) return;
    if (!isSelahPlus) {
      openSelahPlusModal('stories');
      return;
    }
    const tracks = storiesList
      .map((s) => {
        const voiceTrack = resolveStoryVoiceTrack(
          s.id,
          preferences.preferredVoiceURI,
          isSelahPlus,
          preferences.appLanguage,
        );
        if (!voiceTrack?.url) return null;
        return {
          kind: 'story' as const,
          id: s.id,
          title: s.title,
          subtitle: s.scriptureRange,
          url: voiceTrack.url,
          durationSec: voiceTrack.durationSec,
          timings: voiceTrack.timings,
        };
      })
      .filter((t): t is NonNullable<typeof t> => Boolean(t));

    if (tracks.length === 0) return;
    cancelSpeechAudio();
    audioCancelledRef.current = false;
    const startIdx = startStoryId
      ? Math.max(0, tracks.findIndex((t) => t.id === startStoryId))
      : 0;
    void globalAudioPlayer.playQueue(tracks, startIdx, {
      playbackRate: preferences.audioSpeechRate || 1.0,
      onTrackChanged: (newTrack) => {
        if (activeStoryId) {
          setActiveStoryId(newTrack.id);
        }
      },
    });
    globalAudioPlayer.setBedtimePanelOpen(true);
  };

  const [sharedGroupGuide, setSharedGroupGuide] = useState(false);

  const handleShareStoryGroupGuide = async () => {
    if (!activeStory) return;
    const text = [
      `Liham Small-Group & Family Guide · ${activeStory.title} (${activeStory.scriptureRange})`,
      activeStory.summary,
      'Key Takeaways:\n' + activeStory.lessonsLearned.map((l, i) => `${i + 1}. ${l.title} — ${l.description}`).join('\n'),
      `Discussion Question: ${activeStory.reflectionPrompt}`,
    ].join('\n\n');
    await shareWithNativeFallback({
      title: `Liham Study Guide · ${activeStory.title}`,
      text,
    });
    setSharedGroupGuide(true);
    window.setTimeout(() => setSharedGroupGuide(false), 2400);
  };

  if (activeStory && !isStoryUnlocked(activeStory.id, isSelahPlus)) {
    return (
      <div ref={topRef} className="space-y-5 pb-6">
        <button
          onClick={handleBackToStories}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3EFE6] hover:bg-[#EAE3D5] text-xs font-semibold text-[#2C2C2A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#8B3A2B]" />
          <span>{t('stories.all')}</span>
        </button>

        <div className="bg-white rounded-3xl border border-[#E5DFD5] overflow-hidden shadow-sm">
          <div className="relative aspect-[16/9] bg-[#F5EFE4]">
            <img
              src={assetUrl(activeStory.coverImageUrl)}
              alt={activeStory.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1815]/80 via-[#1A1815]/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F3E9D2] text-[#8B3A2B] text-[0.6875rem] font-bold">
                <Lock className="w-3 h-3" />
                <span>Liham+ Story</span>
              </span>
              <h2 className="text-2xl font-serif font-bold">{activeStory.title}</h2>
              <p className="text-xs text-white/85">{activeStory.scriptureRange}</p>
            </div>
          </div>
          <div className="p-5 sm:p-6 space-y-4">
            <p className="text-sm text-[#484642] leading-relaxed">{activeStory.summary}</p>
            <div className="rounded-2xl bg-[#F4EFE4] border border-[#E2DACB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-[#5B564D] leading-relaxed">
                The first 2 stories in every pack are free. Unlock all {SEED_BIBLE_STORIES.length}{' '}
                illustrated stories, animated scenes, audio voices, and quizzes with Liham+.
              </div>
              <button
                type="button"
                onClick={() => openSelahPlusModal('stories')}
                className="px-4 py-2.5 rounded-xl bg-[#8B3A2B] hover:bg-[#742E21] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Unlock with Liham+</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeStory) {
    const prevStory =
      activeStoryIndex > 0 ? localizedStories[activeStoryIndex - 1] : null;
    const nextStory =
      activeStoryIndex < localizedStories.length - 1
        ? localizedStories[activeStoryIndex + 1]
        : null;
    const primaryBookId = parseBookIdFromChapter(activeStory.primaryChapterId);

    return (
      <div ref={topRef} className="space-y-6 pb-4">
        {/* Top Action Bar (Mobile-friendly: clean nav row + balanced action toolbar) */}
        <div className="space-y-2.5 pb-3 border-b border-[#E5DFD5]">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={handleBackToStories}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3EFE6] hover:bg-[#EAE3D5] text-xs font-semibold text-[#2C2C2A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0" />
              <span>{t('stories.all')}</span>
            </button>

            <button
              onClick={() => navigateToPassage(activeStory.primaryChapterId)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#24221E] hover:bg-[#3A3731] text-[#FAF7F2] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 max-w-[62%]"
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Read {activeStory.scriptureRange}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
            <button
              onClick={toggleReadStoryAloud}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl sm:rounded-full border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isReadingAloud
                  ? 'bg-[#8B3A2B] border-[#8B3A2B] text-white'
                  : 'bg-[#FAF7F2] border-[#DED7CB] text-[#484642] hover:bg-[#F3EFE6]'
              }`}
              aria-label={isReadingAloud ? 'Stop reading story aloud' : 'Listen to story read aloud'}
            >
              {isReadingAloud ? (
                <>
                  <Square className="w-3 h-3 fill-current shrink-0" />
                  <span>Stop Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0" />
                  <span>Listen to Story</span>
                </>
              )}
            </button>

            <VoicePickerTrigger
              className="py-2 rounded-xl sm:rounded-full"
            />

            {resolveStoryVoiceTrack(activeStory.id, preferences.preferredVoiceURI, isSelahPlus)?.url && (
              <button
                onClick={handleToggleOfflineStory}
                disabled={isCachingStory}
                aria-label={isStoryCached ? 'Story saved offline' : 'Save story audio offline'}
                title={
                  isStoryCached
                    ? 'Saved for offline listening (click to remove)'
                    : 'Download story audio for offline'
                }
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl sm:rounded-full border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isStoryCached
                    ? 'bg-[#EBF2ED] border-[#7A9A82] text-[#285842]'
                    : 'bg-[#FAF7F2] border-[#DED7CB] text-[#484642] hover:bg-[#F3EFE6]'
                }`}
              >
                {isStoryCached ? (
                  <Check className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[#7A9A82] shrink-0" />
                )}
                <span>{isCachingStory ? 'Saving…' : isStoryCached ? 'Saved Offline' : 'Save Offline'}</span>
              </button>
            )}

            <button
              onClick={() => (isSelahPlus ? setShowDeepDiveModal(true) : openSelahPlusModal('deepDive'))}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl sm:rounded-full bg-[#FBF8F1] border border-[#D6CCBA] hover:border-[#8B3A2B] text-[#24221E] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0" />
              <span>Deep Dive</span>
              {!isSelahPlus && <Sparkles className="w-3 h-3 text-[#8B3A2B] shrink-0" />}
            </button>

            <button
              onClick={handlePrintStoryPdf}
              title="Export Printable Family & Sunday School PDF"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl sm:rounded-full bg-[#FBF8F1] border border-[#D6CCBA] hover:border-[#8B3A2B] text-[#24221E] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5 text-[#285842] shrink-0" />
              <span>Print PDF</span>
              {!isSelahPlus && <Sparkles className="w-3 h-3 text-[#8B3A2B] shrink-0" />}
            </button>

            <button
              type="button"
              onClick={handleShareStoryGroupGuide}
              title="Copy or Share Small-Group Discussion Guide"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl sm:rounded-full bg-[#EBF2ED] border border-[#C3D6C8] hover:bg-[#DFECE3] text-[#285842] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {sharedGroupGuide ? (
                <Check className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Share2 className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{sharedGroupGuide ? 'Copied Guide!' : 'Group Guide'}</span>
            </button>
          </div>
        </div>

        {/* Story Title & Intro */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EBF2ED] text-[#285842] text-[0.6875rem] font-bold uppercase tracking-wider">
              {activeStory.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F3EFE6] border border-[#E5DFD5] text-[#5C5852] text-[0.6875rem] font-semibold inline-flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-[#8B3A2B]" />
              {activeStory.scriptureRange}
            </span>
            <span className="text-[0.6875rem] text-[#76746E] inline-flex items-center gap-1">
              <Images className="w-3.5 h-3.5 text-[#C88A6B]" />
              {activeStory.beats.length} Illustrated Scenes
            </span>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C2C2A] leading-tight">
              {activeStory.title}
            </h2>
            <p className="text-sm font-serif italic text-[#7A6B5D] mt-1">
              {activeStory.subtitle}
            </p>
          </div>

          <p
            className={`text-[#484642] ${fontClass} bg-[#F5F1E8] border-l-3 border-[#8B3A2B] px-4 py-3 rounded-r-xl`}
            style={{
              fontSize: `${Math.max(15, preferences.fontSize - 1)}px`,
              lineHeight: preferences.lineHeight,
            }}
          >
            {activeStory.summary}
          </p>

          <GeoTimelinePills
            bookId={primaryBookId}
            chapterId={activeStory.primaryChapterId}
            title={activeStory.title}
            text={activeStory.summary}
          />
        </header>

        {/* Illustrated Scenes */}
        <div className="space-y-6">
          {activeStory.beats.map((beat, idx) => {
            const isActiveBeat = activeAudioBeatIndex === idx;
            return (
            <article
              key={beat.id}
              ref={(el) => {
                beatRefs.current[idx] = el;
              }}
              className={`bg-white/95 rounded-2xl border overflow-hidden shadow-xs transition-all ${
                isActiveBeat
                  ? 'border-[#8B3A2B] ring-2 ring-[#8B3A2B]/35 shadow-md'
                  : 'border-[#E5DFD5]'
              }`}
            >
              {/* Watercolor Scene Graphic (Beat 1 supports R2 animated loop; Beats 2+ remain calm still art) */}
              {idx === 0 ? (
                <AnimatedBeatMedia
                  key={beat.imageUrl}
                  imageUrl={beat.imageUrl}
                  imageAlt={beat.imageAlt}
                />
              ) : (
                <div className="bg-[#F5EFE4] border-b border-[#EFE9DD]">
                  <img
                    src={assetUrl(beat.imageUrl)}
                    alt={beat.imageAlt}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackApplied) {
                        img.dataset.fallbackApplied = '1';
                        img.src = assetUrl('/images/stories/creation-eden-1.webp');
                      }
                    }}
                    className="w-full aspect-[6/5] object-cover block"
                    loading="lazy"
                  />
                </div>
              )}

              {/* Scene Narrative & Scripture References */}
              <div className="p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-serif font-bold text-[#2C2C2A]">
                    {beat.title}
                  </h3>
                  {isActiveBeat && (
                    <span className="px-2 py-0.5 rounded-full bg-[#8B3A2B] text-white text-[0.625rem] font-bold uppercase tracking-wider shrink-0">
                      Reading Aloud
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  {(() => {
                    const paragraphs = beat.narrative.split('\n\n');
                    let runningOffset = 0;
                    return paragraphs.map((paragraph, pIdx) => {
                      const paraStart = runningOffset;
                      const paraEnd = paraStart + paragraph.length;
                      runningOffset = paraEnd + 1; // +1 for collapsed space when spoken
                      const hasWordHit =
                        isActiveBeat &&
                        activeAudioCharRange &&
                        activeAudioCharRange.start >= paraStart &&
                        activeAudioCharRange.start < paraEnd;
                      const localStart = hasWordHit ? activeAudioCharRange!.start - paraStart : 0;
                      const localEnd = hasWordHit
                        ? Math.min(paragraph.length, activeAudioCharRange!.end - paraStart)
                        : 0;

                      return (
                        <p
                          key={`${beat.id}-p-${pIdx}`}
                          className={`text-[#383632] ${fontClass}`}
                          style={{
                            fontSize: `${preferences.fontSize}px`,
                            lineHeight: preferences.lineHeight,
                          }}
                        >
                          {hasWordHit ? (
                            <>
                              {paragraph.slice(0, localStart)}
                              <mark className="bg-[#8B3A2B] text-white px-0.5 rounded-[2px]">
                                {paragraph.slice(localStart, localEnd)}
                              </mark>
                              {paragraph.slice(localEnd)}
                            </>
                          ) : (
                            paragraph
                          )}
                        </p>
                      );
                    });
                  })()}
                </div>

                {/* Inline Scripture Location Links */}
                <div className="pt-2 border-t border-[#F0EAE0] flex flex-wrap items-center gap-2">
                  <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#76746E]">
                    Find in Scripture:
                  </span>
                  {beat.scriptureRefs.map((ref) => (
                    <button
                      key={`${beat.id}-${ref.label}`}
                      onClick={() => navigateToPassage(ref.chapterId, ref.verseNumber)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF2ED] hover:bg-[#DCE9E0] text-[#285842] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>{ref.label}</span>
                      <ArrowRight className="w-3 h-3 opacity-70" />
                    </button>
                  ))}
                </div>
              </div>
            </article>
            );
          })}
        </div>

        {/* Lessons Learned Footer Section */}
        <section
          aria-label="Lessons Learned"
          className="bg-gradient-to-br from-[#F4EFE4] to-[#EBF2ED]/60 rounded-2xl border border-[#D8D0C1] p-5 space-y-4"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#7A9A82]/20 text-[#285842] flex items-center justify-center">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#285842]">
                Takeaways For Today
              </div>
              <h3 className="text-xl font-serif font-bold text-[#2C2C2A]">
                {t('stories.lessonsLearned')}
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            {activeStory.lessonsLearned.map((lesson, idx) => (
              <div
                key={lesson.title}
                className="bg-white/90 rounded-xl border border-[#E5DFD5] p-3.5 sm:p-4 space-y-1.5"
              >
                <div className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#8B3A2B] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="space-y-1 flex-1">
                    <h4 className="font-serif font-bold text-base text-[#2C2C2A]">
                      {lesson.title}
                    </h4>
                    <p
                      className={`text-[#484642] ${fontClass}`}
                      style={{
                        fontSize: `${Math.max(15, preferences.fontSize - 1)}px`,
                        lineHeight: preferences.lineHeight,
                      }}
                    >
                      {lesson.description}
                    </p>
                    {lesson.anchorRef && (
                      <button
                        onClick={() =>
                          navigateToPassage(
                            lesson.anchorRef!.chapterId,
                            lesson.anchorRef!.verseNumber,
                          )
                        }
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#285842] hover:underline cursor-pointer"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>Read {lesson.anchorRef.label} in Bible</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Reflection Prompt & Journal Action */}
          <div className="bg-[#FAF7F2] rounded-xl border border-[#DED7CB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#8B3A2B] flex items-center gap-1">
                <PenLine className="w-3.5 h-3.5" />
                <span>Reflect</span>
              </div>
              <p className="text-sm font-serif italic text-[#2C2C2A]">
                “{activeStory.reflectionPrompt}”
              </p>
            </div>
            <button
              onClick={() =>
                openJournalSheet({
                  verseRef: activeStory.scriptureRange,
                  bookId: primaryBookId,
                  snapshotText: `${activeStory.title} — ${activeStory.reflectionPrompt}`,
                  illustrationId: `story-${activeStory.slug}`,
                })
              }
              className="px-4 py-2 rounded-xl bg-[#7A9A82] hover:bg-[#6A8871] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer flex-shrink-0"
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>Write in Journal</span>
            </button>
          </div>
        </section>

        {/* Kid Mode & Family Discussion Activity */}
        <KidFamilyActivityCard key={`kid-family-${activeStory.id}`} story={activeStory} />

        {/* Family Trivia & Quick Check */}
        <StoryQuizCard key={activeStory.id} story={activeStory} />

        {/* Bottom Prev / Next Story Bar */}
        <div className="flex items-center justify-between gap-3 pt-2">
          {prevStory ? (
            <button
              onClick={() => handleOpenStory(prevStory.id)}
              className="flex-1 text-left p-3 rounded-xl bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#E5DFD5] transition-colors cursor-pointer"
            >
              <div className="text-[0.6875rem] text-[#76746E] flex items-center gap-1">
                <ArrowLeft className="w-3 h-3" />
                <span>Previous Story</span>
              </div>
              <div className="font-serif font-bold text-sm text-[#2C2C2A] truncate mt-0.5">
                {prevStory.title}
              </div>
            </button>
          ) : (
            <div className="flex-1" />
          )}

          {nextStory ? (
            <button
              onClick={() => handleOpenStory(nextStory.id)}
              className="flex-1 text-right p-3 rounded-xl bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#E5DFD5] transition-colors cursor-pointer"
            >
              <div className="text-[0.6875rem] text-[#76746E] flex items-center justify-end gap-1">
                <span>Next Story</span>
                <ArrowRight className="w-3 h-3" />
              </div>
              <div className="font-serif font-bold text-sm text-[#2C2C2A] truncate mt-0.5">
                {nextStory.title}
              </div>
            </button>
          ) : (
            <div className="flex-1" />
          )}
        </div>

        <ChapterDeepDiveModal
          open={showDeepDiveModal}
          onClose={() => setShowDeepDiveModal(false)}
          story={activeStory}
          chapter={activeChapterData ?? undefined}
          illustrationId={activeChapterData?.illustrationId || 'ill-creation'}
        />
      </div>
    );
  }

  const renderAlbumMosaic = (
    coverStories: (typeof SEED_BIBLE_STORIES)[number][],
    altPrefix: string,
  ) => {
    const tiles = [...coverStories];
    while (tiles.length > 0 && tiles.length < 4) {
      tiles.push(tiles[tiles.length % coverStories.length]);
    }
    return (
      <div className="grid grid-cols-2 grid-rows-2 w-full h-full gap-0.5 bg-[#E6DDD0]">
        {tiles.slice(0, 4).map((story, idx) => (
          <img
            key={`${story.id}-${idx}`}
            src={assetUrl(story.coverImageUrl)}
            alt={`${altPrefix}: ${story.title}`}
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.dataset.fallbackApplied) {
                img.dataset.fallbackApplied = '1';
                img.src = assetUrl('/images/stories/creation-eden-1.webp');
              }
            }}
            className="w-full h-full object-cover block"
            loading="lazy"
          />
        ))}
      </div>
    );
  };

  // Catalog View (All Illustrated Stories & Parables)
  const renderStoryCard = (
    story: (typeof SEED_BIBLE_STORIES)[number],
    compact = false,
    trackNumber?: number,
  ) => {
    const storySections = getStorySections(story);
    const unlocked = isStoryUnlocked(story.id, isSelahPlus);
    return (
      <button
        key={story.id}
        onClick={() => handleOpenStory(story.id)}
        className={`w-full h-full flex flex-col text-left bg-white rounded-2xl border overflow-hidden shadow-xs hover:shadow-md transition-all group cursor-pointer ${
          unlocked
            ? 'border-[#E5DFD5] hover:border-[#C8B9A6]'
            : 'border-[#E5DFD5] hover:border-[#8B3A2B]/40'
        }`}
      >
        <div className="relative bg-[#F5EFE4] shrink-0">
          <img
            src={assetUrl(story.coverImageUrl)}
            alt={story.title}
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.dataset.fallbackApplied) {
                img.dataset.fallbackApplied = '1';
                img.src = assetUrl('/images/stories/creation-eden-1.webp');
              }
            }}
            className={`w-full ${compact ? 'aspect-[16/10]' : 'aspect-[6/5] sm:aspect-[4/3]'} object-cover block group-hover:scale-[1.015] transition-transform duration-300 ${
              unlocked ? '' : 'opacity-90'
            }`}
            loading="lazy"
          />
          <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
            {trackNumber !== undefined && (
              <span className="px-2 py-0.5 rounded-full bg-[#FAF7F2]/95 text-[#2C2C2A] border border-[#E5DFD5] text-[0.625rem] font-bold tabular-nums">
                #{trackNumber}
              </span>
            )}
            {!compact && (
              <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2]/95 backdrop-blur-xs text-[0.6875rem] font-bold text-[#2C2C2A] border border-[#E5DFD5]">
                {getStoryPrimarySection(story)}
              </span>
            )}
            <span className="px-2 py-0.5 rounded-full bg-[#24221E]/85 text-[#FAF7F2] text-[0.625rem] font-semibold inline-flex items-center gap-1">
              <Images className="w-3 h-3" />
              {story.beats.length} Scenes
            </span>
            {masteredStoryIds.has(story.id) && (
              <span className="px-2 py-0.5 rounded-full bg-[#285842]/95 text-[#FAF7F2] text-[0.625rem] font-semibold inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Mastered
              </span>
            )}
          </div>
          {!isSelahPlus && (
            <span
              className={`absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[0.625rem] font-bold inline-flex items-center gap-1 shadow-xs ${
                unlocked
                  ? 'bg-[#285842] text-white'
                  : 'bg-[#FAF7F2]/95 text-[#8B3A2B] border border-[#D6CCBA]'
              }`}
            >
              {unlocked ? (
                <span>Free</span>
              ) : (
                <>
                  <Lock className="w-2.5 h-2.5" />
                  <span>Liham+</span>
                </>
              )}
            </span>
          )}
        </div>

        <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[0.6875rem] font-semibold text-[#76746E]">
              <span className="text-[#8B3A2B] font-bold uppercase tracking-wider">
                {story.scriptureRange}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {story.readingTimeMinutes} min
              </span>
            </div>

            <div>
              <h3
                className={`${compact ? 'text-base sm:text-lg' : 'text-xl'} font-serif font-bold text-[#2C2C2A] group-hover:text-[#8B3A2B] transition-colors leading-snug`}
              >
                {story.title}
              </h3>
              <p className="text-xs font-serif italic text-[#7A6B5D] mt-0.5 line-clamp-1">
                {story.subtitle}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#484642] leading-relaxed line-clamp-2">
              {story.summary}
            </p>
          </div>

          <div className="space-y-2 pt-1">
            {!compact && (
              <div className="flex flex-wrap gap-1.5">
                {storySections.map((sec) => (
                  <span
                    key={sec}
                    className="px-2 py-0.5 rounded-full bg-[#F3EFE6] text-[0.625rem] font-semibold text-[#5C5852]"
                  >
                    {sec}
                  </span>
                ))}
              </div>
            )}

            <div
              className={`flex items-center justify-between text-xs font-semibold ${
                unlocked ? 'text-[#285842]' : 'text-[#8B3A2B]'
              }`}
            >
              <span>{unlocked ? 'Read Story' : 'Unlock with Liham+'}</span>
              {unlocked ? (
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              ) : (
                <Lock className="w-3.5 h-3.5" />
              )}
            </div>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-4 pb-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div>
          <h2 className="text-lg font-serif font-bold text-[#2C2C2A]">
            Famous Stories &amp; Parables
          </h2>
          <p className="text-xs text-[#76746E]">
            {SEED_BIBLE_STORIES.length} chronological retellings organized by theme, with verse links and quizzes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handlePlayStoriesPlaylist(filteredStories)}
          disabled={filteredStories.length === 0}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#24221E] hover:bg-[#3A3731] disabled:opacity-50 text-[#FAF7F2] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto shrink-0"
        >
          <ListMusic className="w-3.5 h-3.5 text-[#E4C28D] shrink-0" />
          <span>Play Bedtime Playlist ({filteredStories.length})</span>
        </button>
      </div>

      {/* Continue Reading Last Story Banner */}
      {(() => {
        const lastStory = lastStoryId ? localizedStories.find((s) => s.id === lastStoryId) : null;
        if (!lastStory) return null;
        return (
          <button
            type="button"
            onClick={() => handleOpenStory(lastStory.id)}
            className="w-full text-left rounded-2xl border border-[#D8CCB6] bg-[#FAF7F2] hover:bg-[#F3EDE0] p-3 flex items-center justify-between gap-3 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={assetUrl(lastStory.coverImageUrl)}
                alt={lastStory.title}
                className="w-12 h-12 rounded-xl object-cover shrink-0 bg-[#EFECE5]"
              />
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A2B]">
                  Continue Reading Story
                </div>
                <div className="font-serif font-bold text-sm text-[#2C2C2A] group-hover:text-[#8B3A2B] truncate">
                  {lastStory.title} · {lastStory.scriptureRange}
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#285842] shrink-0">
              <span>Resume</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        );
      })()}

      {/* Quick Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#76746E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          inputMode="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Search ${SEED_BIBLE_STORIES.length} stories (e.g. David, parable, Luke, forgiveness)...`}
          aria-label="Search illustrated stories"
          className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#E2DACB] text-xs sm:text-sm text-[#2C2C2A] placeholder:text-[#8C867B] focus:outline-none focus:border-[#8B3A2B]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear story search"
            className="p-1 rounded-full hover:bg-[#F3EFE6] text-[#76746E] absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Thematic Section & Testament Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setCategoryFilter('all')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            categoryFilter === 'all'
              ? 'bg-[#2C2C2A] text-white'
              : 'bg-[#F3EFE6] text-[#5C5852] hover:bg-[#EAE3D5]'
          }`}
        >
          All Albums ({storyAlbums.length})
        </button>

        <button
          onClick={() => setCategoryFilter('OT')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            categoryFilter === 'OT'
              ? 'bg-[#285842] text-white'
              : 'bg-[#F3EFE6] text-[#5C5852] hover:bg-[#EAE3D5]'
          }`}
        >
          {t('stories.ot')} ({SEED_BIBLE_STORIES.filter((s) => s.testament === 'OT').length})
        </button>
        <button
          onClick={() => setCategoryFilter('NT')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            categoryFilter === 'NT'
              ? 'bg-[#285842] text-white'
              : 'bg-[#F3EFE6] text-[#5C5852] hover:bg-[#EAE3D5]'
          }`}
        >
          {t('stories.nt')} ({SEED_BIBLE_STORIES.filter((s) => s.testament === 'NT').length})
        </button>

        {STORY_SECTIONS.map((sec) => {
          const count = SEED_BIBLE_STORIES.filter((s) =>
            getStorySections(s).includes(sec.id)
          ).length;
          return (
            <button
              key={sec.id}
              onClick={() => setCategoryFilter(sec.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                categoryFilter === sec.id
                  ? 'bg-[#8B3A2B] text-white'
                  : 'bg-[#F3EFE6] text-[#5C5852] hover:bg-[#EAE3D5]'
              }`}
            >
              {sec.id} ({count})
            </button>
          );
        })}
      </div>

      {/* Illustrated Album Shelf Grid (default view) OR Open Album / Filtered Results */}
      {categoryFilter === 'all' && !trimmedQuery ? (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between text-xs text-[#6F6B64]">
            <span className="font-semibold uppercase tracking-[0.14em] text-[0.65rem] text-[#8B3A2B]">
              Pick a Story Album
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {storyAlbums.map((album) => (
              <div key={album.id} className="group flex flex-col">
                {/* Stacked sleeve top lip */}
                <div className="mx-3 h-1.5 rounded-t-xl bg-[#EAE0D0] border border-b-0 border-[#D8CCB6] transition-transform duration-200 group-hover:-translate-y-0.5" />

                {/* Album Cover Container */}
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-[#D8CCB6] bg-[#F4EFE4] shadow-sm group-hover:shadow-md group-hover:border-[#BFA98B] transition-all">
                  <button
                    type="button"
                    onClick={() => setCategoryFilter(album.id)}
                    aria-label={`Open ${album.id} album (${album.stories.length} stories)`}
                    className="w-full h-full block text-left cursor-pointer"
                  >
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                      {renderAlbumMosaic(album.coverStories, album.id)}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1815]/75 via-[#1A1815]/10 to-transparent pointer-events-none" />
                  </button>

                  {album.masteredCount > 0 && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#285842]/90 text-[#FAF7F2] text-[0.625rem] font-semibold inline-flex items-center gap-1 pointer-events-none">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      {album.masteredCount}/{album.stories.length}
                    </span>
                  )}

                  <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#FAF7F2]/92 text-[#2C2C2A] text-[0.625rem] font-bold shadow-xs pointer-events-none">
                    {album.stories.length} stories
                  </span>

                  <button
                    type="button"
                    onClick={() => handlePlayStoriesPlaylist(album.stories)}
                    aria-label={`Play ${album.id} album`}
                    title={`Play ${album.id} (${album.stories.length} stories)`}
                    className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-[#FAF7F2]/95 hover:bg-[#8B3A2B] text-[#8B3A2B] hover:text-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </button>
                </div>

                {/* Album Caption */}
                <button
                  type="button"
                  onClick={() => setCategoryFilter(album.id)}
                  className="pt-2 px-0.5 text-left cursor-pointer"
                >
                  <h3 className="text-sm sm:text-base font-serif font-bold text-[#2C2C2A] group-hover:text-[#8B3A2B] transition-colors line-clamp-1">
                    {album.id}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#76746E] line-clamp-2 leading-snug mt-0.5">
                    {album.tagline}
                  </p>
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : filteredStories.length === 0 ? (
        <div className="rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-6 text-center space-y-2">
          <p className="text-sm font-serif font-semibold text-[#2C2C2A]">
            No stories matched &ldquo;{searchQuery.trim()}&rdquo;.
          </p>
          <p className="text-xs text-[#76746E]">
            Try searching a person, book, or theme like David, Paul, parable, or faith.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategoryFilter('all');
            }}
            className="px-3.5 py-1.5 rounded-full bg-[#8B3A2B] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Search &amp; Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {activeAlbumMeta && (
            <div className="rounded-2xl border border-[#E2DACB] bg-[#FAF7F2] p-3.5 sm:p-5 space-y-3">
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B3A2B] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Story Albums</span>
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-[#D8CCB6] shrink-0 shadow-xs">
                  {renderAlbumMosaic(activeAlbumMeta.coverStories, activeAlbumMeta.title)}
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="text-[0.625rem] font-bold uppercase tracking-[0.18em] text-[#8B3A2B]">
                    Chronological Story Album
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2C2C2A] leading-tight">
                    {activeAlbumMeta.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5852] leading-relaxed">
                    {activeAlbumMeta.tagline}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handlePlayStoriesPlaylist(activeAlbumMeta.stories)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#8B3A2B] hover:bg-[#722E21] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Play Album ({activeAlbumMeta.stories.length})</span>
                    </button>
                    <span className="text-xs text-[#76746E]">
                      ~{activeAlbumMeta.totalMinutes} min read total
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {trimmedQuery && (
            <div className="text-xs text-[#666158] font-medium">
              Showing {filteredStories.length}{' '}
              {filteredStories.length === 1 ? 'story' : 'stories'} matching &ldquo;
              {searchQuery.trim()}&rdquo;
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredStories.map((story, idx) =>
              renderStoryCard(story, Boolean(activeAlbumMeta), activeAlbumMeta ? idx + 1 : undefined)
            )}
          </div>
        </div>
      )}
    </div>
  );
};
