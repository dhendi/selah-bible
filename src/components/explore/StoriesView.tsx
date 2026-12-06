import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Download,
  HeartHandshake,
  Images,
  PenLine,
  Square,
  Volume2,
} from 'lucide-react';
import {
  SEED_BIBLE_STORIES,
  STORY_SECTIONS,
  getStoryPrimarySection,
  getStorySections,
} from '../../data/seedBibleStories';
import { SEED_LIFE_LESSONS, type LifeLesson } from '../../data/seedLifeLessons';
import type { StorySection } from '../../types/bible';
import { parseBookIdFromChapter } from '../../data/bookGroups';
import { useChapterData } from '../../data/bookLoader';
import { useStudyStore } from '../../store/useStudyStore';
import { assetUrl } from '../../utils/assetUrl';
import { STORY_AUDIO_MANIFEST } from '../../data/storyAudioManifest';
import { globalAudioPlayer, useAudioPlayer } from '../../store/useAudioPlayer';
import { cacheAudioUrl, isAudioCached, uncacheAudioUrl } from '../../utils/offlineAudio';
import { createNaturalUtterance } from '../../utils/speechVoice';
import { ChapterDeepDiveModal } from '../reader/ChapterDeepDiveModal';
import { StoryQuizCard } from './StoryQuizCard';

type StoryFilter = 'all' | 'lessons' | 'OT' | 'NT' | StorySection;

export const StoriesView: React.FC = () => {
  const {
    progress,
    preferences,
    selectedExploreItem,
    setExploreView,
    navigateToPassage,
    openJournalSheet,
    consumeAudioSession,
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

  const [categoryFilter, setCategoryFilter] = useState<StoryFilter>('all');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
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
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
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

  const toggleGroupCollapsed = (groupId: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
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
    }
    return () => {
      cancelSpeechAudio();
    };
  }, [activeStoryId]);

  useEffect(() => {
    if (!activeStoryId) return;
    const entry = STORY_AUDIO_MANIFEST[activeStoryId];
    if (!entry?.url) return;
    let cancelled = false;
    isAudioCached(entry.url).then((cached) => {
      if (!cancelled) setIsStoryCached(cached);
    });
    return () => {
      cancelled = true;
    };
  }, [activeStoryId]);

  const filteredStories = useMemo(() => {
    if (categoryFilter === 'lessons') return [];
    if (categoryFilter === 'all') return SEED_BIBLE_STORIES;
    if (categoryFilter === 'OT' || categoryFilter === 'NT') {
      return SEED_BIBLE_STORIES.filter((s) => s.testament === categoryFilter);
    }
    return SEED_BIBLE_STORIES.filter((s) => getStorySections(s).includes(categoryFilter));
  }, [categoryFilter]);

  const activeLessonIndex = activeLessonId
    ? SEED_LIFE_LESSONS.findIndex((l) => l.id === activeLessonId)
    : -1;
  const activeLesson = activeLessonIndex >= 0 ? SEED_LIFE_LESSONS[activeLessonIndex] : null;

  const groupedSections = useMemo(() => {
    if (categoryFilter !== 'all') return [];
    return STORY_SECTIONS.map((sec) => ({
      ...sec,
      stories: SEED_BIBLE_STORIES.filter((s) => getStoryPrimarySection(s) === sec.id),
    })).filter((g) => g.stories.length > 0);
  }, [categoryFilter]);

  const activeStoryIndex = activeStoryId
    ? SEED_BIBLE_STORIES.findIndex((s) => s.id === activeStoryId)
    : -1;
  const activeStory = activeStoryIndex >= 0 ? SEED_BIBLE_STORIES[activeStoryIndex] : null;
  const { chapterData: activeChapterData } = useChapterData(activeStory?.primaryChapterId ?? '');

  const fontClass =
    preferences.isDyslexicFont || preferences.fontFamily === 'dyslexic'
      ? 'font-dyslexic'
      : preferences.fontFamily === 'sans'
        ? 'font-sans'
        : 'font-serif';

  const handleOpenStory = (storyId: string) => {
    setActiveLessonId(null);
    setActiveStoryId(storyId);
    setExploreView('stories', storyId);
  };

  const handleOpenLesson = (lessonId: string) => {
    cancelSpeechAudio();
    setIsSpeechPlaying(false);
    setActiveStoryId(null);
    setActiveLessonId(lessonId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToStories = () => {
    cancelSpeechAudio();
    setIsSpeechPlaying(false);
    setSpeechAudioBeatIndex(null);
    setSpeechAudioCharRange(null);
    setActiveStoryId(null);
    setActiveLessonId(null);
    setExploreView('stories', null);
  };

  const toggleReadLessonAloud = (lesson: LifeLesson) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeechPlaying) {
      cancelSpeechAudio();
      setIsSpeechPlaying(false);
      return;
    }
    if (!consumeAudioSession()) return;
    globalAudioPlayer.stop();
    window.speechSynthesis.cancel();
    audioCancelledRef.current = false;
    setIsSpeechPlaying(true);

    const text = [
      `${lesson.title}. ${lesson.subtitle}. ${lesson.summary}`,
      ...lesson.principles.map((p, i) => `Principle ${i + 1}: ${p.title}. ${p.body}`),
      `Reflection: ${lesson.reflectionPrompt}`,
    ].join(' ');
    const utt = createNaturalUtterance(text, {
      rate: preferences.audioSpeechRate || 1.0,
      preferredVoiceURI: preferences.preferredVoiceURI,
    });
    utt.onend = () => setIsSpeechPlaying(false);
    utt.onerror = () => setIsSpeechPlaying(false);
    window.speechSynthesis.speak(utt);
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
    const manifestEntry = STORY_AUDIO_MANIFEST[activeStory.id];
    const duration =
      audioPlayer.duration > 0 ? audioPlayer.duration : manifestEntry?.durationSec ?? 0;
    if (!manifestEntry || !duration || duration <= 0) {
      return { beatIndex: null, range: null };
    }
    const ratio = audioPlayer.currentTime / duration;
    const hit = manifestEntry.timings.find((t) => ratio >= t.startRatio && ratio < t.endRatio);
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
  }, [activeStory, audioPlayer, beatWordTimelines]);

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
    if (!consumeAudioSession()) return;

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

    const manifestEntry = STORY_AUDIO_MANIFEST[activeStory.id];
    if (manifestEntry?.url) {
      cancelSpeechAudio();
      audioCancelledRef.current = false;
      void globalAudioPlayer.playTrack(
        {
          kind: 'story',
          id: activeStory.id,
          title: activeStory.title,
          url: manifestEntry.url,
          durationSec: manifestEntry.durationSec,
          timings: manifestEntry.timings,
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
    const entry = STORY_AUDIO_MANIFEST[activeStory.id];
    if (!entry?.url) return;
    setIsCachingStory(true);
    try {
      if (isStoryCached) {
        await uncacheAudioUrl(entry.url);
        setIsStoryCached(false);
      } else {
        const ok = await cacheAudioUrl(entry.url);
        if (ok) setIsStoryCached(true);
      }
    } finally {
      setIsCachingStory(false);
    }
  };

  if (activeLesson) {
    const prevLesson = activeLessonIndex > 0 ? SEED_LIFE_LESSONS[activeLessonIndex - 1] : null;
    const nextLesson =
      activeLessonIndex < SEED_LIFE_LESSONS.length - 1
        ? SEED_LIFE_LESSONS[activeLessonIndex + 1]
        : null;

    return (
      <div ref={topRef} className="space-y-6 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DFD5]">
          <button
            onClick={handleBackToStories}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3EFE6] hover:bg-[#EAE3D5] text-xs font-semibold text-[#2C2C2A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#8B3A2B]" />
            <span>All Stories &amp; Lessons</span>
          </button>

          <button
            onClick={() => toggleReadLessonAloud(activeLesson)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
              isSpeechPlaying
                ? 'bg-[#8B3A2B] border-[#8B3A2B] text-white'
                : 'bg-[#FAF7F2] border-[#DED7CB] text-[#484642] hover:bg-[#F3EFE6]'
            }`}
          >
            {isSpeechPlaying ? (
              <>
                <Square className="w-3 h-3 fill-current" />
                <span>Stop Audio</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#8B3A2B]" />
                <span>Listen to Lesson</span>
              </>
            )}
          </button>
        </div>

        <article className="bg-white rounded-3xl border border-[#E5DFD5] overflow-hidden shadow-xs">
          <div className="relative aspect-[16/9] bg-[#F5EFE4]">
            <img
              src={assetUrl(activeLesson.imageUrl)}
              alt={activeLesson.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#285842] text-[#FAF7F2] text-[0.6875rem] font-semibold">
                Life Lesson · {activeLesson.topic}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#24221E]/85 text-[#FAF7F2] text-[0.6875rem] font-semibold inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {activeLesson.readingTimeMinutes} min
              </span>
            </div>
          </div>

          <div className={`p-5 sm:p-6 space-y-5 ${fontClass}`}>
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C2C2A] leading-tight">
                {activeLesson.title}
              </h2>
              <p className="text-sm font-serif italic text-[#7A6B5D] mt-1">
                {activeLesson.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#3F3B34] leading-relaxed mt-3">
                {activeLesson.summary}
              </p>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#EFE9DD]">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#8B3A2B]">
                Key Scriptures
              </div>
              <div className="space-y-2">
                {activeLesson.keyVerses.map((v) => (
                  <div
                    key={v.label}
                    className="rounded-xl bg-[#FAF7F2] border border-[#E5DFD5] p-3.5 flex flex-wrap items-start justify-between gap-2"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#8B3A2B]">{v.label}</div>
                      <p className="text-sm font-serif italic text-[#2C2C2A] mt-1 leading-relaxed">
                        “{v.quote}”
                      </p>
                    </div>
                    <button
                      onClick={() => navigateToPassage(v.chapterId, v.verseNumber)}
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EBF2ED] hover:bg-[#DFECE3] text-[0.6875rem] font-semibold text-[#285842] cursor-pointer"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>Open</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#EFE9DD]">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#285842]">
                Biblical Principles for Today
              </div>
              <div className="space-y-3">
                {activeLesson.principles.map((p, idx) => (
                  <div
                    key={p.title}
                    className="rounded-xl bg-[#F4EFE4]/70 border border-[#E2DACB] p-4"
                  >
                    <div className="text-sm font-serif font-bold text-[#24221E]">
                      {idx + 1}. {p.title}
                    </div>
                    <p className="text-xs sm:text-sm text-[#484642] leading-relaxed mt-1">
                      {p.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#1F2F25] text-[#FBF8F1] p-4 sm:p-5 space-y-2.5">
              <div className="text-[0.625rem] uppercase tracking-[0.18em] text-[#E4C28D] font-bold">
                Heart Reflection
              </div>
              <p className="font-serif italic text-sm sm:text-base leading-relaxed">
                {activeLesson.reflectionPrompt}
              </p>
              <button
                onClick={() =>
                  openJournalSheet({
                    verseRef: activeLesson.keyVerses[0]?.label || activeLesson.title,
                    bookId: parseBookIdFromChapter(
                      activeLesson.keyVerses[0]?.chapterId || '1CO-13'
                    ),
                    snapshotText: activeLesson.reflectionPrompt,
                    illustrationId: 'ill-peace-pastures',
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E4C28D] hover:bg-[#D7B176] text-[#1E1B18] text-xs font-semibold cursor-pointer"
              >
                <PenLine className="w-3.5 h-3.5" />
                <span>Reflect in Journal</span>
              </button>
            </div>
          </div>
        </article>

        <div className="flex items-center justify-between gap-3 pt-2">
          {prevLesson ? (
            <button
              onClick={() => handleOpenLesson(prevLesson.id)}
              className="flex-1 text-left p-3 rounded-xl bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#E5DFD5] transition-colors cursor-pointer"
            >
              <div className="text-[0.6875rem] text-[#76746E] flex items-center gap-1">
                <ArrowLeft className="w-3 h-3" />
                <span>Previous Lesson</span>
              </div>
              <div className="font-serif font-bold text-sm text-[#2C2C2A] truncate mt-0.5">
                {prevLesson.title}
              </div>
            </button>
          ) : (
            <div className="flex-1" />
          )}

          {nextLesson ? (
            <button
              onClick={() => handleOpenLesson(nextLesson.id)}
              className="flex-1 text-right p-3 rounded-xl bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#E5DFD5] transition-colors cursor-pointer"
            >
              <div className="text-[0.6875rem] text-[#76746E] flex items-center justify-end gap-1">
                <span>Next Lesson</span>
                <ArrowRight className="w-3 h-3" />
              </div>
              <div className="font-serif font-bold text-sm text-[#2C2C2A] truncate mt-0.5">
                {nextLesson.title}
              </div>
            </button>
          ) : (
            <div className="flex-1" />
          )}
        </div>
      </div>
    );
  }

  if (activeStory) {
    const prevStory =
      activeStoryIndex > 0 ? SEED_BIBLE_STORIES[activeStoryIndex - 1] : null;
    const nextStory =
      activeStoryIndex < SEED_BIBLE_STORIES.length - 1
        ? SEED_BIBLE_STORIES[activeStoryIndex + 1]
        : null;
    const primaryBookId = parseBookIdFromChapter(activeStory.primaryChapterId);

    return (
      <div ref={topRef} className="space-y-6 pb-4">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DFD5]">
          <button
            onClick={handleBackToStories}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3EFE6] hover:bg-[#EAE3D5] text-xs font-semibold text-[#2C2C2A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#8B3A2B]" />
            <span>All Stories</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleReadStoryAloud}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                isReadingAloud
                  ? 'bg-[#8B3A2B] border-[#8B3A2B] text-white'
                  : 'bg-[#FAF7F2] border-[#DED7CB] text-[#484642] hover:bg-[#F3EFE6]'
              }`}
              aria-label={isReadingAloud ? 'Stop reading story aloud' : 'Listen to story read aloud'}
            >
              {isReadingAloud ? (
                <>
                  <Square className="w-3 h-3 fill-current" />
                  <span>Stop Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#8B3A2B]" />
                  <span>Listen to Story</span>
                </>
              )}
            </button>

            {STORY_AUDIO_MANIFEST[activeStory.id] && (
              <button
                onClick={handleToggleOfflineStory}
                disabled={isCachingStory}
                aria-label={isStoryCached ? 'Story saved offline' : 'Save story audio offline'}
                title={isStoryCached ? 'Saved for offline listening (click to remove)' : 'Download story audio for offline'}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                  isStoryCached
                    ? 'bg-[#EBF2ED] border-[#7A9A82] text-[#285842]'
                    : 'bg-[#FAF7F2] border-[#DED7CB] text-[#484642] hover:bg-[#F3EFE6]'
                }`}
              >
                {isStoryCached ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[#7A9A82]" />
                )}
                <span>{isCachingStory ? 'Saving…' : isStoryCached ? 'Offline' : 'Save'}</span>
              </button>
            )}

            <button
              onClick={() => setShowDeepDiveModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FBF8F1] border border-[#D6CCBA] hover:border-[#8B3A2B] text-[#24221E] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#8B3A2B]" />
              <span>Deep Dive</span>
            </button>

            <button
              onClick={() => navigateToPassage(activeStory.primaryChapterId)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#24221E] hover:bg-[#3A3731] text-[#FAF7F2] text-xs font-semibold transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Read {activeStory.scriptureRange}</span>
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
              {/* Watercolor Scene Graphic */}
              <div className="bg-[#F5EFE4] border-b border-[#EFE9DD]">
                <img
                  src={assetUrl(beat.imageUrl)}
                  alt={beat.imageAlt}
                  className="w-full aspect-[6/5] object-cover block"
                  loading="lazy"
                />
              </div>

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
                Lessons Learned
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

        {activeChapterData && (
          <ChapterDeepDiveModal
            open={showDeepDiveModal}
            onClose={() => setShowDeepDiveModal(false)}
            chapter={activeChapterData}
            illustrationId={activeChapterData.illustrationId || 'ill-creation'}
          />
        )}
      </div>
    );
  }

  // Catalog View (All Illustrated Stories & Parables)
  const renderStoryCard = (
    story: (typeof SEED_BIBLE_STORIES)[number],
    compact = false,
  ) => {
    const storySections = getStorySections(story);
    return (
      <button
        key={story.id}
        onClick={() => handleOpenStory(story.id)}
        className="w-full h-full flex flex-col text-left bg-white rounded-2xl border border-[#E5DFD5] overflow-hidden shadow-xs hover:shadow-md hover:border-[#C8B9A6] transition-all group cursor-pointer"
      >
        <div className="relative bg-[#F5EFE4] shrink-0">
          <img
            src={assetUrl(story.coverImageUrl)}
            alt={story.title}
            className={`w-full ${compact ? 'aspect-[16/10]' : 'aspect-[6/5] sm:aspect-[4/3]'} object-cover block group-hover:scale-[1.015] transition-transform duration-300`}
            loading="lazy"
          />
          <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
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

            <div className="flex items-center justify-between text-xs font-semibold text-[#285842]">
              <span>Read Story</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </button>
    );
  };

  const renderLessonCard = (lesson: LifeLesson, compact = false) => (
    <button
      key={lesson.id}
      onClick={() => handleOpenLesson(lesson.id)}
      className="w-full h-full flex flex-col text-left bg-white rounded-2xl border border-[#E5DFD5] overflow-hidden shadow-xs hover:shadow-md hover:border-[#7A9A82] transition-all group cursor-pointer"
    >
      <div className="relative bg-[#F5EFE4] shrink-0">
        <img
          src={assetUrl(lesson.imageUrl)}
          alt={lesson.title}
          className={`w-full ${compact ? 'aspect-[16/10]' : 'aspect-[6/5] sm:aspect-[4/3]'} object-cover block group-hover:scale-[1.015] transition-transform duration-300`}
          loading="lazy"
        />
        <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-[#285842]/95 text-[#FAF7F2] text-[0.6875rem] font-bold">
            Lesson · {lesson.topic}
          </span>
        </div>
      </div>

      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.6875rem] font-semibold text-[#76746E]">
            <span className="text-[#285842] font-bold uppercase tracking-wider">
              {lesson.keyVerses[0]?.label}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {lesson.readingTimeMinutes} min
            </span>
          </div>

          <div>
            <h3
              className={`${compact ? 'text-base sm:text-lg' : 'text-xl'} font-serif font-bold text-[#2C2C2A] group-hover:text-[#285842] transition-colors leading-snug`}
            >
              {lesson.title}
            </h3>
            <p className="text-xs font-serif italic text-[#7A6B5D] mt-0.5 line-clamp-1">
              {lesson.subtitle}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#484642] leading-relaxed line-clamp-2">
            {lesson.summary}
          </p>
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-[#285842] pt-1">
          <span>Read Lesson</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </button>
  );

  return (
    <div className="space-y-4 pb-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-serif font-bold text-[#2C2C2A]">
            Famous Stories, Parables &amp; Life Lessons
          </h2>
          <p className="text-xs text-[#76746E]">
            {SEED_BIBLE_STORIES.length} illustrated retellings and {SEED_LIFE_LESSONS.length} practical biblical lessons on love, family, peace, and hope.
          </p>
        </div>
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
          All ({SEED_BIBLE_STORIES.length + SEED_LIFE_LESSONS.length})
        </button>

        <button
          onClick={() => setCategoryFilter('lessons')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            categoryFilter === 'lessons'
              ? 'bg-[#285842] text-white'
              : 'bg-[#EBF2ED] text-[#285842] hover:bg-[#DFECE3]'
          }`}
        >
          Life Lessons ({SEED_LIFE_LESSONS.length})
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

        <button
          onClick={() => setCategoryFilter('OT')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            categoryFilter === 'OT'
              ? 'bg-[#285842] text-white'
              : 'bg-[#F3EFE6] text-[#5C5852] hover:bg-[#EAE3D5]'
          }`}
        >
          Old Testament ({SEED_BIBLE_STORIES.filter((s) => s.testament === 'OT').length})
        </button>
        <button
          onClick={() => setCategoryFilter('NT')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            categoryFilter === 'NT'
              ? 'bg-[#285842] text-white'
              : 'bg-[#F3EFE6] text-[#5C5852] hover:bg-[#EAE3D5]'
          }`}
        >
          New Testament ({SEED_BIBLE_STORIES.filter((s) => s.testament === 'NT').length})
        </button>
      </div>

      {/* Grouped Section Shelves (when viewing All) OR Filtered Story/Lesson Cards */}
      {categoryFilter === 'lessons' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SEED_LIFE_LESSONS.map((lesson) => renderLessonCard(lesson, false))}
        </div>
      ) : categoryFilter === 'all' ? (
        <div className="space-y-6 pt-1">
          <section className="rounded-2xl border border-[#C3D6C8] bg-[#EBF2ED]/50 p-3.5 sm:p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <button
                onClick={() => toggleGroupCollapsed('__lessons__')}
                className="flex-1 text-left flex items-start gap-2 cursor-pointer group"
                aria-expanded={!collapsedGroups['__lessons__']}
              >
                <span className="mt-1 text-[#285842] shrink-0">
                  {collapsedGroups['__lessons__'] ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronUp className="w-4 h-4" />
                  )}
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-serif font-bold text-[#2C2C2A] group-hover:text-[#285842] transition-colors">
                      Life Lessons
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#C3D6C8] text-[0.625rem] font-semibold text-[#285842]">
                      {SEED_LIFE_LESSONS.length} lessons
                    </span>
                  </div>
                  <p className="text-xs text-[#484642] mt-0.5">
                    Biblical wisdom for love, family, forgiveness, anxiety, prayer, and grief
                  </p>
                </div>
              </button>
              <button
                onClick={() => setCategoryFilter('lessons')}
                className="shrink-0 text-xs font-semibold text-[#285842] hover:underline cursor-pointer pt-0.5"
              >
                See all ({SEED_LIFE_LESSONS.length}) →
              </button>
            </div>

            {!collapsedGroups['__lessons__'] && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {SEED_LIFE_LESSONS.map((lesson) => renderLessonCard(lesson, true))}
              </div>
            )}
          </section>

          {groupedSections.map((group) => {
            const isCollapsed = Boolean(collapsedGroups[group.id]);
            const totalInTheme = SEED_BIBLE_STORIES.filter((s) =>
              getStorySections(s).includes(group.id)
            ).length;
            return (
              <section
                key={group.id}
                className="rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2]/60 p-3.5 sm:p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    onClick={() => toggleGroupCollapsed(group.id)}
                    className="flex-1 text-left flex items-start gap-2 cursor-pointer group"
                    aria-expanded={!isCollapsed}
                  >
                    <span className="mt-1 text-[#8B3A2B] shrink-0">
                      {isCollapsed ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronUp className="w-4 h-4" />
                      )}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-serif font-bold text-[#2C2C2A] group-hover:text-[#8B3A2B] transition-colors">
                          {group.id}
                        </h3>
                        <span className="px-2 py-0.5 rounded-full bg-[#F3EFE6] border border-[#E5DFD5] text-[0.625rem] font-semibold text-[#5C5852]">
                          {group.stories.length} {group.stories.length === 1 ? 'story' : 'stories'}
                        </span>
                      </div>
                      <p className="text-xs text-[#76746E] mt-0.5">{group.tagline}</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setCategoryFilter(group.id)}
                    className="shrink-0 text-xs font-semibold text-[#8B3A2B] hover:underline cursor-pointer pt-0.5"
                  >
                    See all ({totalInTheme}) →
                  </button>
                </div>

                {!isCollapsed && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    {group.stories.map((story) => renderStoryCard(story, true))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredStories.map((story) => renderStoryCard(story, false))}
        </div>
      )}
    </div>
  );
};
