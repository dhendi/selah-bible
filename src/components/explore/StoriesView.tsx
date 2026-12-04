import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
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
import type { StorySection } from '../../types/bible';
import { parseBookIdFromChapter } from '../../data/bookGroups';
import { useChapterData } from '../../data/bookLoader';
import { useStudyStore } from '../../store/useStudyStore';
import { assetUrl } from '../../utils/assetUrl';
import { STORY_AUDIO_MANIFEST } from '../../data/storyAudioManifest';
import { createNaturalUtterance } from '../../utils/speechVoice';
import { ChapterDeepDiveModal } from '../reader/ChapterDeepDiveModal';
import { StoryQuizCard } from './StoryQuizCard';

type StoryFilter = 'all' | 'OT' | 'NT' | StorySection;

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
  const [activeStoryId, setActiveStoryId] = useState<string | null>(() =>
    selectedExploreItem?.startsWith('story-') ? selectedExploreItem : null,
  );
  const [isReadingAloud, setIsReadingAloud] = useState(false);
  const [activeAudioBeatIndex, setActiveAudioBeatIndex] = useState<number | null>(null);
  const [activeAudioCharRange, setActiveAudioCharRange] = useState<{
    start: number;
    end: number;
  } | null>(null);
  const [showDeepDiveModal, setShowDeepDiveModal] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const topRef = useRef<HTMLDivElement>(null);
  const audioCancelledRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioRafRef = useRef<number | null>(null);
  const lastAudioBeatRef = useRef<number | null>(null);
  const lastWordStartRef = useRef<number>(-1);
  const beatRefs = useRef<Record<number, HTMLElement | null>>({});

  const stopStoryAudio = () => {
    audioCancelledRef.current = true;
    if (audioRafRef.current !== null) {
      cancelAnimationFrame(audioRafRef.current);
      audioRafRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    lastAudioBeatRef.current = null;
    lastWordStartRef.current = -1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsReadingAloud(false);
    setActiveAudioBeatIndex(null);
    setActiveAudioCharRange(null);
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
      stopStoryAudio();
    };
  }, [activeStoryId]);

  const filteredStories = useMemo(() => {
    if (categoryFilter === 'all') return SEED_BIBLE_STORIES;
    if (categoryFilter === 'OT' || categoryFilter === 'NT') {
      return SEED_BIBLE_STORIES.filter((s) => s.testament === categoryFilter);
    }
    return SEED_BIBLE_STORIES.filter((s) => getStorySections(s).includes(categoryFilter));
  }, [categoryFilter]);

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
    setActiveStoryId(storyId);
    setExploreView('stories', storyId);
  };

  const handleBackToStories = () => {
    stopStoryAudio();
    setActiveStoryId(null);
    setExploreView('stories', null);
  };

  const toggleReadStoryAloud = () => {
    if (!activeStory || typeof window === 'undefined') return;
    if (isReadingAloud) {
      stopStoryAudio();
      return;
    }
    if (!consumeAudioSession()) return;

    audioCancelledRef.current = false;
    lastAudioBeatRef.current = null;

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

      setIsReadingAloud(true);

      const speakSegment = (segIdx: number) => {
        if (audioCancelledRef.current || segIdx >= segments.length) {
          stopStoryAudio();
          return;
        }
        const seg = segments[segIdx];
        setActiveAudioBeatIndex(seg.beatIdx);
        setActiveAudioCharRange(null);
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
            setActiveAudioCharRange({ start: relStart, end: relStart + len });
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
      // Precompute punctuation-weighted word timelines for each beat's narrative
      const beatWordTimelines = activeStory.beats.map((b) => {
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

      const audio = new Audio(manifestEntry.url);
      audio.playbackRate = preferences.audioSpeechRate || 1.0;
      audioRef.current = audio;
      lastWordStartRef.current = -1;
      setIsReadingAloud(true);

      const syncHighlight = () => {
        if (audioCancelledRef.current || audioRef.current !== audio) return;
        const duration =
          audio.duration && Number.isFinite(audio.duration)
            ? audio.duration
            : manifestEntry.durationSec;
        if (duration && duration > 0) {
          const ratio = audio.currentTime / duration;
          const hit = manifestEntry.timings.find(
            (t) => ratio >= t.startRatio && ratio < t.endRatio
          );
          const nextBeat = hit ? hit.beatIndex : null;
          if (nextBeat !== lastAudioBeatRef.current) {
            lastAudioBeatRef.current = nextBeat;
            lastWordStartRef.current = -1;
            setActiveAudioBeatIndex(nextBeat);
            if (nextBeat !== null) {
              beatRefs.current[nextBeat]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }
          if (hit && ratio >= hit.narrStartRatio) {
            const timeline = beatWordTimelines[hit.beatIndex] ?? [];
            const narrSpan = Math.max(0.0005, hit.endRatio - hit.narrStartRatio);
            const progress = Math.min(1, Math.max(0, (ratio - hit.narrStartRatio) / narrSpan));
            const word =
              timeline.find((w) => progress >= w.cumStart && progress <= w.cumEnd) ??
              timeline[timeline.length - 1];
            if (word && word.start !== lastWordStartRef.current) {
              lastWordStartRef.current = word.start;
              setActiveAudioCharRange({ start: word.start, end: word.end });
            }
          } else if (lastWordStartRef.current !== -1) {
            lastWordStartRef.current = -1;
            setActiveAudioCharRange(null);
          }
        }
        if (!audio.paused && !audio.ended) {
          audioRafRef.current = requestAnimationFrame(syncHighlight);
        }
      };

      audio.ontimeupdate = syncHighlight;
      audio.onplay = () => {
        if (audioRafRef.current !== null) cancelAnimationFrame(audioRafRef.current);
        audioRafRef.current = requestAnimationFrame(syncHighlight);
      };

      audio.onended = () => {
        stopStoryAudio();
      };

      audio.onerror = () => {
        if (!audioCancelledRef.current) {
          startWebSpeechFallback();
        }
      };

      audio.play().catch(() => {
        if (!audioCancelledRef.current) {
          startWebSpeechFallback();
        }
      });
      return;
    }

    startWebSpeechFallback();
  };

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

  return (
    <div className="space-y-4 pb-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-serif font-bold text-[#2C2C2A]">
            Famous Stories &amp; Parables
          </h2>
          <p className="text-xs text-[#76746E]">
            {SEED_BIBLE_STORIES.length} illustrated retellings organized by theme, with verse links and lessons learned.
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
          All Stories ({SEED_BIBLE_STORIES.length})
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

      {/* Grouped Section Shelves (when viewing All) OR Filtered Story Cards */}
      {categoryFilter === 'all' ? (
        <div className="space-y-6 pt-1">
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
