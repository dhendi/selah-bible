import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  BookmarkCheck,
  MessageSquarePlus,
  PenLine,
  Share2,
  X,
  BookOpen,
  Volume2,
  Square,
  Sparkles,
  Moon,
  Sun,
  Users,
  Compass,
  Download,
  Check,
  Copy,
  ArrowLeftRight,
  Languages,
  Images,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { useT } from '../../i18n/uiStrings';
import { globalAudioPlayer, useAudioPlayer } from '../../store/useAudioPlayer';
import {
  cacheAudioUrl,
  getChapterAudioUrl,
  getKjvChapterTimingsUrl,
  hasStudioChapterAudio,
  isAudioCached,
  uncacheAudioUrl,
} from '../../utils/offlineAudio';
import { preloadBookForChapter, useChapterData } from '../../data/bookLoader';
import {
  TRANSLATIONS,
  getTranslationMeta,
  useTranslationChapter,
  type TranslationId,
} from '../../data/translationLoader';
import { enrichVerseLinks } from '../../data/wordLens';
import { resolveQuizId } from '../../data/quizResolver';
import { SEED_STORY_MODULES } from '../../data/seedStoryModules';
import { SEED_BIBLE_STORIES } from '../../data/seedBibleStories';
import { SEED_BOOKS } from '../../data/seedBooks';
import { formatChapterTitle, getAdjacentChapters } from '../../data/bookGroups';
import type { HighlightColor, Verse } from '../../types/bible';
import { StoryIllustration } from '../illustrations/StoryIllustration';
import { AddNoteModal } from './AddNoteModal';
import { MiniQuizModal } from '../quiz/MiniQuizModal';
import { GroupStudyRecapModal } from '../church/GroupStudyRecapModal';
import { ChapterDeepDiveModal } from './ChapterDeepDiveModal';
import { triggerLightHaptic } from '../../native/capacitorBridge';
import { createNaturalUtterance } from '../../utils/speechVoice';

const POETRY_BOOKS = new Set(['JOB', 'PSA', 'PRO', 'ECC', 'SNG', 'LAM']);

const HIGHLIGHT_CARD_BG: Record<HighlightColor, string> = {
  gold: 'bg-[#FBF0C9] border-[#E5C97B]',
  sage: 'bg-[#E2EFE5] border-[#9EC2A6]',
  rose: 'bg-[#F8E4E0] border-[#DDA89E]',
  sky: 'bg-[#E3EEF7] border-[#9EC0DB]',
};

const HIGHLIGHT_CARD_BG_DARK: Record<HighlightColor, string> = {
  gold: 'bg-[#5A451B]/55 border-[#B58B3B]/60',
  sage: 'bg-[#264A34]/55 border-[#6F9B7B]/60',
  rose: 'bg-[#5D2922]/55 border-[#C97162]/60',
  sky: 'bg-[#23435E]/55 border-[#6A9AC4]/60',
};

const HIGHLIGHT_SPAN_BG: Record<HighlightColor, string> = {
  gold: 'bg-[#F7E5A3]/75',
  sage: 'bg-[#CFE6D5]/80',
  rose: 'bg-[#F3D1CA]/80',
  sky: 'bg-[#CFE3F4]/80',
};

const HIGHLIGHT_SPAN_BG_DARK: Record<HighlightColor, string> = {
  gold: 'bg-[#8A6722]/55',
  sage: 'bg-[#2E6241]/55',
  rose: 'bg-[#85362B]/55',
  sky: 'bg-[#2E577A]/55',
};

const HIGHLIGHT_OPTIONS: Array<{ color: HighlightColor; label: string; swatch: string }> = [
  { color: 'gold', label: 'Highlight gold', swatch: 'bg-[#E6B84C]' },
  { color: 'sage', label: 'Highlight sage', swatch: 'bg-[#6F9B7B]' },
  { color: 'rose', label: 'Highlight rose', swatch: 'bg-[#C97162]' },
  { color: 'sky', label: 'Highlight sky', swatch: 'bg-[#6A9AC4]' },
];

function groupVersesIntoParagraphs(verses: Verse[], bookId: string): Verse[][] {
  const isPoetry = POETRY_BOOKS.has(bookId);
  const targetSize = isPoetry ? 3 : 4;
  const paragraphs: Verse[][] = [];

  for (let i = 0; i < verses.length; i += targetSize) {
    paragraphs.push(verses.slice(i, i + targetSize));
  }
  return paragraphs;
}

export const ReaderScreen: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const highlightedRef = useRef<HTMLElement | null>(null);

  const {
    currentChapterId,
    setCurrentChapterId,
    preferences,
    updatePreferences,
    showVisualHookHeader,
    setShowVisualHookHeader,
    setShowTypographyDrawer,
    setShowChapterPicker,
    openEntitySheet,
    openExplainDrawer,
    openJournalSheet,
    openShareModal,
    highlightedVerseNumber,
    toggleBookmark,
    isBookmarked,
    getVerseHighlight,
    setVerseHighlight,
    setActiveTab,
    activeTab,
    navigateToStory,
    isSelahPlus,
    openSelahPlusModal,
  } = useStudyStore();
  const { t } = useT();

  const [selectedVerseNum, setSelectedVerseNum] = useState<number | null>(null);
  const [activeNoteVerse, setActiveNoteVerse] = useState<string | null>(null);
  const [isSpeechPlaying, setIsSpeechPlaying] = useState(false);
  const [speechAudioVerseNum, setSpeechAudioVerseNum] = useState<number | null>(null);
  const [speechAudioRange, setSpeechAudioRange] = useState<{ start: number; end: number } | null>(
    null,
  );
  const [exactVerseTimings, setExactVerseTimings] = useState<
    Array<{ v: number; s: number; e: number }> | null
  >(null);
  const [isChapterCached, setIsChapterCached] = useState(false);
  const [isCachingChapter, setIsCachingChapter] = useState(false);
  const audioCancelledRef = useRef(false);
  const lastScrolledVerseRef = useRef<number | null>(null);
  const audioVerseRefs = useRef<Record<number, HTMLElement | null>>({});
  const audioPlayer = useAudioPlayer();

  const cancelSpeechAudio = () => {
    audioCancelledRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const stopChapterAudio = () => {
    cancelSpeechAudio();
    globalAudioPlayer.stop();
    setIsSpeechPlaying(false);
    setSpeechAudioVerseNum(null);
    setSpeechAudioRange(null);
  };
  const [showChapterRecap, setShowChapterRecap] = useState(false);
  const [showGroupStudyModal, setShowGroupStudyModal] = useState(false);
  const [deepDiveTab, setDeepDiveTab] = useState<'guide' | 'words' | null>(null);
  const [copiedParallel, setCopiedParallel] = useState(false);

  const isPureTextMode = activeTab === 'bible';
  const translationMode = preferences.translationMode ?? 'WEB';
  const compareLeft: TranslationId = preferences.compareLeftTranslation ?? 'WEB';
  const compareTranslation: TranslationId = preferences.compareTranslation ?? 'KJV';
  const activeTranslation: TranslationId =
    translationMode === 'COMPARE' ? compareTranslation : translationMode;
  const activeMeta = getTranslationMeta(activeTranslation);
  const compareLeftMeta = getTranslationMeta(compareLeft);
  const compareMeta = getTranslationMeta(compareTranslation);
  const targetChapterId = currentChapterId || 'GEN-1';
  const { chapterData, isLoading } = useChapterData(targetChapterId);
  const { verses: leftExternalVerses, isLoading: isLoadingLeftTranslation } = useTranslationChapter(
    compareLeft,
    targetChapterId,
    translationMode === 'COMPARE' && compareLeft !== 'WEB'
  );
  const { verses: externalVerses, isLoading: isLoadingTranslation } = useTranslationChapter(
    activeTranslation,
    targetChapterId,
    activeTranslation !== 'WEB'
  );
  const matchingStory = SEED_STORY_MODULES.find((s) => s.chapterId === targetChapterId);
  const matchingIllustratedStory = useMemo(
    () =>
      SEED_BIBLE_STORIES.find(
        (s) =>
          s.primaryChapterId === targetChapterId ||
          s.beats.some((b) => b.scriptureRefs.some((r) => r.chapterId === targetChapterId))
      ),
    [targetChapterId]
  );

  const { prevChapterId, nextChapterId } = useMemo(
    () =>
      chapterData
        ? getAdjacentChapters(`${chapterData.bookId}-${chapterData.chapterNumber}`)
        : getAdjacentChapters(targetChapterId),
    [chapterData, targetChapterId]
  );

  useEffect(() => {
    if (prevChapterId) preloadBookForChapter(prevChapterId);
    if (nextChapterId) preloadBookForChapter(nextChapterId);
  }, [prevChapterId, nextChapterId]);

  const [lastSeenChapterId, setLastSeenChapterId] = useState(currentChapterId);
  if (currentChapterId !== lastSeenChapterId) {
    setLastSeenChapterId(currentChapterId);
    setSelectedVerseNum(null);
    setIsSpeechPlaying(false);
    setSpeechAudioVerseNum(null);
    setSpeechAudioRange(null);
    setExactVerseTimings(null);
  }

  useEffect(() => {
    return () => {
      cancelSpeechAudio();
    };
  }, [currentChapterId]);

  const canPlayStudioAudio = hasStudioChapterAudio(translationMode, preferences.appLanguage);

  useEffect(() => {
    if (!canPlayStudioAudio) return;
    let cancelled = false;
    isAudioCached(getChapterAudioUrl(targetChapterId, preferences.appLanguage, translationMode)).then((cached) => {
      if (!cancelled) setIsChapterCached(cached);
    });
    if (translationMode === 'KJV') {
      fetch(getKjvChapterTimingsUrl(targetChapterId))
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!cancelled && Array.isArray(data)) {
            setExactVerseTimings(data);
          }
        })
        .catch(() => {
          // Optional timing file; fall back to weighted estimation
        });
    }
    return () => {
      cancelled = true;
    };
  }, [targetChapterId, translationMode, preferences.appLanguage, canPlayStudioAudio]);

  const isGlobalChapterActive =
    audioPlayer.track?.kind === 'chapter' &&
    audioPlayer.track.id === targetChapterId &&
    (audioPlayer.isPlaying || audioPlayer.isLoading);
  const isReadingAloud = isSpeechPlaying || isGlobalChapterActive;

  const verseTimings = useMemo(() => {
    const verses = chapterData?.verses || [];
    if (verses.length === 0) return [];
    const verseItems = verses.map((v) => {
      const extText = externalVerses?.[v.verseNumber - 1];
      const text = extText || v.text;
      const words: Array<{ start: number; end: number; cumStart: number; cumEnd: number }> = [];
      const regex = /\S+/g;
      let match: RegExpExecArray | null;
      let verseWeight = 0;
      const rawWords: Array<{ start: number; end: number; w: number }> = [];
      while ((match = regex.exec(text)) !== null) {
        const tok = match[0];
        const start = match.index;
        const end = start + tok.length;
        let w = Math.max(2, tok.length) + 1.8;
        if (/[.!?]["”’']?$/.test(tok)) w += 5.0;
        else if (/[,;:—]["”’']?$/.test(tok)) w += 2.8;
        rawWords.push({ start, end, w });
        verseWeight += w;
      }
      verseWeight = Math.max(4, verseWeight + 3.0);
      let accW = 0;
      const wDenom = Math.max(1, rawWords.reduce((s, r) => s + r.w, 0));
      for (const rw of rawWords) {
        const cumStart = accW / wDenom;
        accW += rw.w;
        const cumEnd = accW / wDenom;
        words.push({ start: rw.start, end: rw.end, cumStart, cumEnd });
      }
      return { verseNumber: v.verseNumber, verseWeight, words };
    });

    const totalWeight = verseItems.reduce((sum, item) => sum + item.verseWeight, 0);

    let accV = 0;
    const vDenom = Math.max(1, totalWeight);
    const out: Array<(typeof verseItems)[number] & { startRatio: number; endRatio: number }> = [];
    for (const item of verseItems) {
      const startRatio = accV / vDenom;
      accV += item.verseWeight;
      const endRatio = accV / vDenom;
      out.push({ ...item, startRatio, endRatio });
    }
    return out;
  }, [chapterData, externalVerses]);

  const globalSync = useMemo(() => {
    if (
      audioPlayer.track?.kind !== 'chapter' ||
      audioPlayer.track.id !== targetChapterId ||
      verseTimings.length === 0
    ) {
      return { verseNum: null as number | null, range: null as { start: number; end: number } | null };
    }
    const { currentTime, duration } = audioPlayer;
    if (!duration || duration <= 0) return { verseNum: null, range: null };

    // Use exact Whisper verse timestamps if available
    if (exactVerseTimings && exactVerseTimings.length > 0) {
      const exactHit = exactVerseTimings.find(
        (t) => currentTime >= t.s && currentTime < t.e,
      );
      if (!exactHit) return { verseNum: null, range: null };
      const vItem = verseTimings.find((vt) => vt.verseNumber === exactHit.v);
      if (!vItem) return { verseNum: exactHit.v, range: null };
      const span = Math.max(0.1, exactHit.e - exactHit.s);
      const vProg = Math.min(1, Math.max(0, (currentTime - exactHit.s) / span));
      const word =
        vItem.words.find((w) => vProg >= w.cumStart && vProg <= w.cumEnd) ??
        vItem.words[vItem.words.length - 1];
      return {
        verseNum: exactHit.v,
        range: word ? { start: word.start, end: word.end } : null,
      };
    }

    const introSec = Math.min(2.3, duration * 0.04);
    if (currentTime < introSec) return { verseNum: null, range: null };
    const bodySec = Math.max(0.5, duration - introSec);
    const bodyRatio = Math.min(0.9999, Math.max(0, (currentTime - introSec) / bodySec));
    const hit =
      verseTimings.find((vt) => bodyRatio >= vt.startRatio && bodyRatio < vt.endRatio) ??
      verseTimings[verseTimings.length - 1];
    if (!hit) return { verseNum: null, range: null };
    const span = Math.max(0.0005, hit.endRatio - hit.startRatio);
    const vProg = Math.min(1, Math.max(0, (bodyRatio - hit.startRatio) / span));
    const word =
      hit.words.find((w) => vProg >= w.cumStart && vProg <= w.cumEnd) ??
      hit.words[hit.words.length - 1];
    return {
      verseNum: hit.verseNumber,
      range: word ? { start: word.start, end: word.end } : null,
    };
  }, [audioPlayer, targetChapterId, verseTimings, exactVerseTimings]);

  const activeAudioVerseNum = isSpeechPlaying ? speechAudioVerseNum : globalSync.verseNum;
  const activeAudioRange = isSpeechPlaying ? speechAudioRange : globalSync.range;

  useEffect(() => {
    if (globalSync.verseNum !== null && globalSync.verseNum !== lastScrolledVerseRef.current) {
      lastScrolledVerseRef.current = globalSync.verseNum;
      audioVerseRefs.current[globalSync.verseNum]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    } else if (globalSync.verseNum === null) {
      lastScrolledVerseRef.current = null;
    }
  }, [globalSync.verseNum]);

  const startWebSpeechFallback = (chData = chapterData) => {
    const verses = chData?.verses || [];
    if (audioCancelledRef.current || !('speechSynthesis' in window) || verses.length === 0) {
      stopChapterAudio();
      return;
    }
    window.speechSynthesis.cancel();
    setIsSpeechPlaying(true);

    const rate = preferences.audioSpeechRate || 1.0;
    const speakVerse = (idx: number) => {
      if (audioCancelledRef.current || idx >= verses.length) {
        stopChapterAudio();
        return;
      }
      const v = verses[idx];
      const extText = externalVerses?.[v.verseNumber - 1];
      const spokenText =
        translationMode !== 'WEB' && translationMode !== 'COMPARE' && extText ? extText : v.text;

      setSpeechAudioVerseNum(v.verseNumber);
      setSpeechAudioRange(null);
      audioVerseRefs.current[v.verseNumber]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });

      const utt = createNaturalUtterance(spokenText, {
        rate,
        preferredVoiceURI: preferences.preferredVoiceURI,
        lang: preferences.appLanguage,
      });
      utt.onboundary = (event) => {
        if (audioCancelledRef.current) return;
        if (typeof event.charIndex === 'number') {
          const len =
            typeof event.charLength === 'number' && event.charLength > 0
              ? event.charLength
              : Math.max(1, spokenText.slice(event.charIndex).search(/\s|$/) || 1);
          setSpeechAudioRange({ start: event.charIndex, end: event.charIndex + len });
        }
      };
      utt.onend = () => speakVerse(idx + 1);
      utt.onerror = () => {
        if (!audioCancelledRef.current) {
          stopChapterAudio();
        }
      };
      window.speechSynthesis.speak(utt);
    };

    speakVerse(0);
  };

  const playKjvChapter = (chId: string) => {
    const audioUrl = getChapterAudioUrl(chId, preferences.appLanguage, translationMode);
    const label = translationMode === 'COMPARE' ? (preferences.appLanguage || 'KJV').toUpperCase() : translationMode;
    void globalAudioPlayer.playTrack(
      {
        kind: 'chapter',
        id: chId,
        title: `${formatChapterTitle(chId)} (${label})`,
        url: audioUrl,
      },
      {
        playbackRate: preferences.audioSpeechRate || 1.0,
        onChapterEnded: (finishedId) => {
          const { nextChapterId: nextId } = getAdjacentChapters(finishedId);
          if (nextId) {
            setCurrentChapterId(nextId);
            playKjvChapter(nextId);
          } else {
            globalAudioPlayer.stop();
          }
        },
        onErrorFallback: () => {
          if (!audioCancelledRef.current && chId === targetChapterId) {
            startWebSpeechFallback();
          }
        },
      },
    );
  };

  const toggleReadChapterAloud = () => {
    if (typeof window === 'undefined' || !chapterData) return;
    if (isReadingAloud) {
      stopChapterAudio();
      return;
    }
    audioCancelledRef.current = false;

    if (canPlayStudioAudio) {
      cancelSpeechAudio();
      audioCancelledRef.current = false;
      playKjvChapter(targetChapterId);
      return;
    }

    globalAudioPlayer.stop();
    startWebSpeechFallback();
  };

  const handleToggleOfflineChapter = async () => {
    if (!canPlayStudioAudio || isCachingChapter) return;
    const url = getChapterAudioUrl(targetChapterId, preferences.appLanguage, translationMode);
    setIsCachingChapter(true);
    try {
      if (isChapterCached) {
        await uncacheAudioUrl(url);
        setIsChapterCached(false);
      } else {
        const ok = await cacheAudioUrl(url);
        if (ok) setIsChapterCached(true);
      }
    } finally {
      setIsCachingChapter(false);
    }
  };

  useEffect(() => {
    if (highlightedVerseNumber && highlightedRef.current) {
      highlightedRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setSelectedVerseNum(highlightedVerseNumber);
    }
  }, [highlightedVerseNumber, currentChapterId]);

  if (!chapterData) {
    return (
      <div
        ref={containerRef}
        className="min-h-full bg-[#FBF8F1] text-[#24221E] flex flex-col items-center justify-center px-6 py-24 text-center"
      >
        <p className="text-sm font-serif italic text-[#666158]">
          {isLoading ? 'Turning to passage…' : 'Chapter not found.'}
        </p>
      </div>
    );
  }

  const getFontFamilyClass = () => {
    if (preferences.isDyslexicFont || preferences.fontFamily === 'dyslexic') {
      return 'font-dyslexic';
    }
    if (preferences.fontFamily === 'sans') {
      return 'font-sans';
    }
    return 'font-serif';
  };

  const passageTitle = `${chapterData.bookName} ${chapterData.chapterNumber}`;

  const getDefaultVerseIdForChapter = () => {
    if (currentChapterId === 'EXO-16') return 'EXO-16:15';
    if (currentChapterId === 'RUT-1') return 'RUT-1:16';
    const firstVerse = chapterData.verses[0];
    return firstVerse?.id || `${chapterData.bookId}-${chapterData.chapterNumber}:1`;
  };

  const getChapterIllustrationId = () => {
    if (chapterData.illustrationId) return chapterData.illustrationId;
    if (currentChapterId === 'EXO-16') return 'ill-exo-16';
    if (currentChapterId === 'RUT-1') return 'ill-ruth-naomi';
    return 'ill-creation';
  };

  const turnToChapter = (chapterId: string | null) => {
    if (!chapterId) return;
    void triggerLightHaptic();
    setCurrentChapterId(chapterId);
    setSelectedVerseNum(null);
    const scrollParent = containerRef.current?.closest('.overflow-y-auto');
    if (scrollParent) {
      scrollParent.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const selectedVerse =
    selectedVerseNum !== null
      ? chapterData.verses.find((v) => v.verseNumber === selectedVerseNum) || null
      : null;

  const paragraphs = groupVersesIntoParagraphs(chapterData.verses, chapterData.bookId);
  const isPoetry = POETRY_BOOKS.has(chapterData.bookId);

  const renderSpokenVerseText = (
    text: string,
    range: { start: number; end: number } | null,
  ) => {
    if (!range) {
      return <span>{text}</span>;
    }
    const safeStart = Math.max(0, Math.min(range.start, text.length));
    const safeEnd = Math.max(safeStart, Math.min(range.end, text.length));
    return (
      <span>
        {text.slice(0, safeStart)}
        <mark className="bg-[#8B3A2B] text-[#FBF8F1] px-0.5 rounded-[2px] font-medium">
          {text.slice(safeStart, safeEnd)}
        </mark>
        {text.slice(safeEnd)}
      </span>
    );
  };

  const renderInteractiveVerse = (
    text: string,
    linkedEntities: { spanText: string; entityId: string }[],
    isKjvText = false
  ) => {
    const activeLinks = enrichVerseLinks(text, linkedEntities, chapterData.bookId, isKjvText);
    if (isPureTextMode || !preferences.highlightConnections || activeLinks.length === 0) {
      return <span>{text}</span>;
    }

    const segments: { text: string; entityId?: string }[] = [];
    let remaining = text;

    while (remaining.length > 0) {
      let earliestMatchIndex = -1;
      let matchedSpan: { spanText: string; entityId: string } | null = null;

      for (const link of activeLinks) {
        const escaped = link.spanText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const match = remaining.match(new RegExp(`\\b${escaped}\\b`, 'i'));
        const idx = match && match.index !== undefined ? match.index : -1;
        if (idx !== -1 && (earliestMatchIndex === -1 || idx < earliestMatchIndex)) {
          earliestMatchIndex = idx;
          matchedSpan = link;
        }
      }

      if (earliestMatchIndex === -1 || !matchedSpan) {
        segments.push({ text: remaining });
        break;
      }

      if (earliestMatchIndex > 0) {
        segments.push({ text: remaining.slice(0, earliestMatchIndex) });
      }

      const matchEnd = earliestMatchIndex + matchedSpan.spanText.length;
      segments.push({
        text: remaining.slice(earliestMatchIndex, matchEnd),
        entityId: matchedSpan.entityId,
      });

      remaining = remaining.slice(matchEnd);
    }

    return (
      <>
        {segments.map((seg, i) => {
          if (!seg.entityId) {
            return <span key={i}>{seg.text}</span>;
          }
          return (
            <span
              key={i}
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                openEntitySheet(seg.entityId!);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  openEntitySheet(seg.entityId!);
                }
              }}
              className="border-b border-dotted border-[#8B3A2B]/55 text-inherit hover:bg-[#EFE7D6] hover:border-[#8B3A2B] transition-colors cursor-pointer"
              title="Tap to read word & character note"
            >
              {seg.text}
            </span>
          );
        })}
      </>
    );
  };

  return (
    <div ref={containerRef} className="relative min-h-full pb-36 bg-[#FBF8F1] text-[#24221E]">
      {/* Running Book Folio Header (Positioned cleanly below App top nav bar) */}
      <header
        className="sticky z-30 bg-[#FBF8F1]/95 backdrop-blur-xs border-b border-[#E2DACB] px-3.5 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2"
        style={{ top: 'var(--selah-nav-h, 2.625rem)' }}
      >
        <button
          onClick={() => setShowChapterPicker(true)}
          className="flex items-center gap-1.5 text-sm font-serif font-semibold tracking-wide text-[#24221E] hover:text-[#8B3A2B] transition-colors cursor-pointer min-w-0"
          aria-label="Select book and chapter"
        >
          <span className="uppercase text-xs tracking-[0.12em] truncate">
            {chapterData.bookName}
          </span>
          <span className="text-[#8B3A2B] font-bold">{chapterData.chapterNumber}</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#8C867B] flex-shrink-0" />
        </button>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 max-w-full">
          {/* Quick Page Turns in Running Header */}
          <div className="flex items-center border-r border-[#E2DACB] pr-1.5 gap-0.5">
            <button
              onClick={() => turnToChapter(prevChapterId)}
              disabled={!prevChapterId}
              className="p-1 text-[#666158] hover:text-[#24221E] disabled:opacity-25 transition-colors cursor-pointer"
              title={prevChapterId ? `Previous: ${formatChapterTitle(prevChapterId)}` : 'Start of Bible'}
              aria-label="Previous chapter"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => turnToChapter(nextChapterId)}
              disabled={!nextChapterId}
              className="p-1 text-[#666158] hover:text-[#24221E] disabled:opacity-25 transition-colors cursor-pointer"
              title={nextChapterId ? `Next: ${formatChapterTitle(nextChapterId)}` : 'End of Bible'}
              aria-label="Next chapter"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Illustrated Study vs. Clean Printed Text Toggle */}
          <div className="flex items-center gap-2 text-[0.6875rem] font-medium">
            <button
              onClick={() => {
                setActiveTab('read');
                setShowVisualHookHeader(true);
              }}
              className={`pb-0.5 transition-colors cursor-pointer border-b ${
                !isPureTextMode
                  ? 'text-[#24221E] font-semibold border-[#8B3A2B]'
                  : 'text-[#8C867B] border-transparent hover:text-[#24221E]'
              }`}
            >
              {t('reader.studyMode')}
            </button>
            <button
              onClick={() => {
                setActiveTab('bible');
                setShowVisualHookHeader(false);
              }}
              className={`pb-0.5 transition-colors cursor-pointer border-b ${
                isPureTextMode
                  ? 'text-[#24221E] font-semibold border-[#8B3A2B]'
                  : 'text-[#8C867B] border-transparent hover:text-[#24221E]'
              }`}
            >
              {t('reader.cleanMode')}
            </button>
          </div>

          {/* Read Chapter Aloud */}
          <button
            onClick={toggleReadChapterAloud}
            className={`pl-1.5 border-l border-[#E2DACB] flex items-center gap-1 text-[0.6875rem] font-semibold transition-colors cursor-pointer ${
              isReadingAloud
                ? 'text-[#8B3A2B]'
                : 'text-[#666158] hover:text-[#24221E]'
            }`}
            title={isReadingAloud ? 'Stop reading chapter aloud' : 'Listen to chapter read aloud'}
            aria-label={isReadingAloud ? 'Stop audio narration' : 'Listen to chapter'}
          >
            {isReadingAloud ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span className="hidden sm:inline">Stop</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span className="hidden sm:inline">{t('reader.listen')}</span>
              </>
            )}
          </button>

          {translationMode === 'KJV' && (
            <button
              onClick={handleToggleOfflineChapter}
              disabled={isCachingChapter}
              title={isChapterCached ? 'Saved for offline listening (click to remove)' : 'Save chapter audio for offline'}
              aria-label={isChapterCached ? 'Chapter audio saved offline' : 'Save chapter audio offline'}
              className={`flex items-center gap-1 text-[0.6875rem] font-semibold transition-colors cursor-pointer ${
                isChapterCached
                  ? 'text-[#285842]'
                  : 'text-[#666158] hover:text-[#24221E]'
              }`}
            >
              {isChapterCached ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span className="hidden md:inline">
                {isCachingChapter ? 'Saving…' : isChapterCached ? 'Offline' : 'Save'}
              </span>
            </button>
          )}

          {/* Group Follow-Along & Sermon Notes */}
          <button
            onClick={() => setShowGroupStudyModal(true)}
            className="pl-1.5 border-l border-[#E2DACB] flex items-center gap-1 text-[0.6875rem] font-semibold text-[#666158] hover:text-[#24221E] transition-colors cursor-pointer"
            title="Group follow-along link & sermon notes"
            aria-label="Open group study and sermon notes"
          >
            <Users className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Group</span>
          </button>

          {/* Sanctuary / Pew Low-Glare Mode */}
          <button
            onClick={() =>
              updatePreferences({
                sanctuaryMode: !preferences.sanctuaryMode,
                highContrast: !preferences.sanctuaryMode ? false : preferences.highContrast,
              })
            }
            className="pl-1.5 border-l border-[#E2DACB] flex items-center text-[#666158] hover:text-[#24221E] transition-colors cursor-pointer"
            title={preferences.sanctuaryMode ? 'Switch to Daylight mode' : 'Sanctuary / Pew dark mode'}
            aria-label="Toggle Sanctuary low-glare mode"
          >
            {preferences.sanctuaryMode ? (
              <Sun className="w-4 h-4 text-[#E0A86E]" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={() => setShowTypographyDrawer(true)}
            className="pl-1.5 border-l border-[#E2DACB] font-serif text-sm font-semibold text-[#666158] hover:text-[#24221E] transition-colors cursor-pointer"
            title="Display & reading size"
            aria-label="Display settings"
          >
            Aa
          </button>
        </div>
      </header>

      {/* Main Book Page Body */}
      <main className="max-w-[38rem] mx-auto px-6 sm:px-8 pt-7">
        {/* Framed Watercolor Frontispiece & Chapter Headnote (Study Mode) */}
        {!isPureTextMode && showVisualHookHeader && (
          <figure className="mb-6 animate-fade-in">
            <div className="p-2 bg-[#F4EFE4] border border-[#DDD3C1] shadow-xs">
              <StoryIllustration
                illustrationId={getChapterIllustrationId()}
                className="w-full h-48 sm:h-56"
              />
            </div>
            <figcaption className="mt-2.5 text-center px-2">
              <div className="text-[0.625rem] uppercase tracking-[0.16em] text-[#8C867B]">
                {chapterData.bookName} · Chapter {chapterData.chapterNumber}
              </div>
              <p className="font-serif italic text-sm text-[#4A463F] mt-1 leading-snug">
                {chapterData.subtitle}
              </p>
            </figcaption>
          </figure>
        )}

        {/* Chapter Opening Heading & Italic Introduction */}
        <article>
          <header className="text-center mb-6 pb-4 border-b border-[#E2DACB]">
            <div className="text-[0.625rem] uppercase tracking-[0.2em] text-[#8B3A2B] font-semibold">
              {translationMode === 'COMPARE'
                ? `WEB + ${compareMeta.shortLabel} Parallel`
                : translationMode === 'WEB'
                  ? chapterData.verses[0]?.translation || 'WEB'
                  : `${activeMeta.shortLabel} · ${activeMeta.fullName}`}{' '}
              · Chapter {chapterData.chapterNumber}
            </div>
            <h1 className="text-2xl sm:text-[1.85rem] font-serif font-semibold text-[#24221E] mt-1 leading-tight">
              {chapterData.title.includes(':')
                ? chapterData.title.split(':').slice(1).join(':').trim()
                : chapterData.title}
            </h1>

            {!isPureTextMode && (chapterData.bigPictureText || chapterData.subtitle) && (() => {
              const bookIntro = SEED_BOOKS.find((b) => b.id === chapterData.bookId);
              const showBookLine =
                chapterData.chapterNumber === 1 &&
                bookIntro?.bigPictureText &&
                bookIntro.bigPictureText !== chapterData.bigPictureText;
              return (
                <div className="mt-4 text-left bg-[#F4EFE4] border border-[#DDD3C1] rounded-lg px-4 py-3 max-w-lg mx-auto">
                  <div className="text-[0.625rem] font-bold uppercase tracking-[0.16em] text-[#8B3A2B] mb-1">
                    What’s happening here
                  </div>
                  <p className="font-serif text-[13.5px] text-[#3B3935] leading-relaxed">
                    {showBookLine ? `${bookIntro!.bigPictureText} ` : ''}
                    {chapterData.bigPictureText || chapterData.subtitle}
                  </p>
                  <div className="mt-2.5 pt-2 border-t border-[#E2DACB] flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => (isSelahPlus ? setDeepDiveTab('guide') : openSelahPlusModal('deepDive'))}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FBF8F1] border border-[#D6CCBA] hover:border-[#8B3A2B] text-[0.6875rem] font-semibold text-[#24221E] transition-colors cursor-pointer"
                    >
                      <Compass className="w-3 h-3 text-[#8B3A2B]" />
                      <span>Chapter Deep Dive</span>
                      {!isSelahPlus && <Sparkles className="w-3 h-3 text-[#8B3A2B]" />}
                    </button>
                    <button
                      onClick={() => (isSelahPlus ? setDeepDiveTab('words') : openSelahPlusModal('wordLens'))}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#EBF2ED] border border-[#C3D6C8] hover:bg-[#DFECE3] text-[0.6875rem] font-semibold text-[#285842] transition-colors cursor-pointer"
                    >
                      <Languages className="w-3 h-3" />
                      <span>Original Words (Heb/Grk)</span>
                      {!isSelahPlus && <Sparkles className="w-3 h-3 text-[#8B3A2B]" />}
                    </button>
                    {matchingIllustratedStory && (
                      <button
                        onClick={() => navigateToStory(matchingIllustratedStory.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F5ECE8] border border-[#DFC6BA] hover:bg-[#EFE1DA] text-[0.6875rem] font-semibold text-[#8B3A2B] transition-colors cursor-pointer"
                      >
                        <Images className="w-3 h-3" />
                        <span>Story: {matchingIllustratedStory.title}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 text-[0.6875rem] text-[#8C867B]">
              <span>{chapterData.verses.length} Verses</span>
              {!isPureTextMode && (
                <>
                  <span>·</span>
                  <button
                    onClick={() => setShowVisualHookHeader(!showVisualHookHeader)}
                    className="hover:text-[#24221E] underline decoration-dotted underline-offset-4 cursor-pointer"
                  >
                    {showVisualHookHeader ? 'Hide plate' : 'Show plate'}
                  </button>
                </>
              )}
              <span>·</span>
              <div
                className="inline-flex flex-wrap items-center rounded-[4px] bg-[#F3EFE6] border border-[#D8CCB6] p-0.5 font-sans gap-1"
                role="group"
                aria-label="Bible translation mode"
              >
                {translationMode === 'COMPARE' ? (
                  <>
                    <select
                      aria-label="Left comparison translation"
                      value={compareLeft}
                      onChange={(e) =>
                        updatePreferences({ compareLeftTranslation: e.target.value as TranslationId })
                      }
                      className="px-2 py-0.5 rounded-[3px] text-[0.6875rem] font-semibold bg-[#FAF7F2] text-[#24221E] border border-[#E2DACB] cursor-pointer outline-none"
                    >
                      <optgroup label="English">
                        {TRANSLATIONS.filter((t) => t.language === 'English').map((t) => (
                          <option key={`left-${t.id}`} value={t.id}>
                            {t.shortLabel}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="World Languages">
                        {TRANSLATIONS.filter((t) => t.language !== 'English').map((t) => (
                          <option key={`left-${t.id}`} value={t.id}>
                            {t.shortLabel}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        updatePreferences({
                          compareLeftTranslation: compareTranslation,
                          compareTranslation: compareLeft,
                        })
                      }
                      title="Swap translations"
                      aria-label="Swap comparison translations"
                      className="p-1 rounded-[3px] text-[#666158] hover:text-[#24221E] hover:bg-[#FAF7F2] cursor-pointer"
                    >
                      <ArrowLeftRight className="w-3 h-3" />
                    </button>
                    <select
                      aria-label="Right comparison translation"
                      value={compareTranslation}
                      onChange={(e) =>
                        updatePreferences({ compareTranslation: e.target.value as TranslationId })
                      }
                      className="px-2 py-0.5 rounded-[3px] text-[0.6875rem] font-semibold bg-[#FAF7F2] text-[#24221E] border border-[#E2DACB] cursor-pointer outline-none"
                    >
                      <optgroup label="English">
                        {TRANSLATIONS.filter((t) => t.language === 'English').map((t) => (
                          <option key={`right-${t.id}`} value={t.id}>
                            {t.shortLabel}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="World Languages">
                        {TRANSLATIONS.filter((t) => t.language !== 'English').map((t) => (
                          <option key={`right-${t.id}`} value={t.id}>
                            {t.shortLabel}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </>
                ) : (
                  <select
                    aria-label="Bible translation"
                    value={translationMode}
                    onChange={(e) =>
                      updatePreferences({ translationMode: e.target.value as TranslationId })
                    }
                    className="px-2 py-0.5 rounded-[3px] text-[0.6875rem] font-semibold bg-[#FAF7F2] text-[#24221E] border border-[#E2DACB] cursor-pointer outline-none"
                  >
                    <optgroup label="English">
                      {TRANSLATIONS.filter((t) => t.language === 'English').map((t) => (
                        <option key={t.id} value={t.id}>
                          {`${t.shortLabel} — ${t.fullName}`}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="World Languages">
                      {TRANSLATIONS.filter((t) => t.language !== 'English').map((t) => (
                        <option key={t.id} value={t.id}>
                          {`${t.shortLabel} — ${t.fullName}`}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                )}
                <button
                  onClick={() =>
                    updatePreferences({
                      translationMode:
                        translationMode === 'COMPARE' ? compareLeft : 'COMPARE',
                    })
                  }
                  className={`px-2.5 py-0.5 rounded-[3px] text-[0.6875rem] font-semibold transition-colors cursor-pointer ${
                    translationMode === 'COMPARE'
                      ? 'bg-[#24221E] text-[#FBF8F1]'
                      : 'text-[#666158] hover:text-[#24221E]'
                  }`}
                >
                  {t('reader.compare')}
                </button>
              </div>
            </div>
            {(translationMode === 'COMPARE' && (isLoadingLeftTranslation || isLoadingTranslation)) ||
            (activeTranslation !== 'WEB' && isLoadingTranslation) ? (
              <p className="mt-2 text-[0.6875rem] font-serif italic text-[#8C867B]">
                Loading translation text…
              </p>
            ) : null}
          </header>

          {/* Flowing Printed Scripture Paragraphs or Parallel Compare View */}
          {translationMode === 'COMPARE' ? (
            <div
              className={`space-y-4 ${getFontFamilyClass()} text-[#24221E]`}
              style={{
                fontSize: `${preferences.fontSize}px`,
                lineHeight: preferences.lineHeight,
              }}
            >
              {chapterData.verses.map((verse) => {
                const verseRef = `${chapterData.bookName} ${verse.chapterNumber}:${verse.verseNumber}`;
                const bookmarked = isBookmarked(verseRef);
                const permanentHighlight = getVerseHighlight(verseRef);
                const isAudioActive = isReadingAloud && activeAudioVerseNum === verse.verseNumber;
                const isHighlighted = highlightedVerseNumber === verse.verseNumber;
                const isSelected = selectedVerseNum === verse.verseNumber;
                const leftText =
                  compareLeft === 'WEB'
                    ? verse.text
                    : leftExternalVerses?.[verse.verseNumber - 1];
                const compareText =
                  compareTranslation === 'WEB'
                    ? verse.text
                    : externalVerses?.[verse.verseNumber - 1];

                return (
                  <div
                    key={`${verse.chapterNumber}-${verse.verseNumber}`}
                    ref={(el) => {
                      audioVerseRefs.current[verse.verseNumber] = el;
                      if (isHighlighted) highlightedRef.current = el;
                    }}
                    onClick={() => setSelectedVerseNum(isSelected ? null : verse.verseNumber)}
                    className={`rounded-xl border p-3.5 sm:p-4 cursor-pointer transition-colors ${
                      isAudioActive
                        ? 'bg-[#F7E5A3]/45 border-[#8B3A2B] ring-2 ring-[#8B3A2B]/30'
                        : isSelected
                        ? 'bg-[#EDE3CE] border-[#CBB99B]'
                        : permanentHighlight
                          ? (preferences.sanctuaryMode
                              ? HIGHLIGHT_CARD_BG_DARK[permanentHighlight.color]
                              : HIGHLIGHT_CARD_BG[permanentHighlight.color])
                          : isHighlighted
                            ? 'bg-[#F3E9D2] border-[#DDD0B6]'
                            : 'bg-[#FAF7F2] border-[#E5DFD5] hover:bg-[#F5EFE2]/70'
                    }`}
                  >
                    <div className="flex items-baseline gap-2 mb-1.5">
                      <span className="font-sans text-xs font-bold text-[#8B3A2B]">
                        v.{verse.verseNumber}
                      </span>
                      {bookmarked && (
                        <span
                          className="inline-block w-1.5 h-1.5 rounded-full bg-[#8B3A2B]"
                          title="Bookmarked verse"
                        />
                      )}
                      <span className="font-sans text-[0.625rem] font-semibold uppercase tracking-wider text-[#8B3A2B]">
                        {compareLeftMeta.shortLabel}
                      </span>
                    </div>
                    <p className="text-[#24221E]">
                      {compareLeft === 'WEB'
                        ? isAudioActive
                          ? renderSpokenVerseText(verse.text, activeAudioRange)
                          : renderInteractiveVerse(verse.text, verse.linkedEntities)
                        : leftText
                          ? renderInteractiveVerse(leftText, verse.linkedEntities, true)
                          : `Loading ${compareLeftMeta.fullName} text…`}
                    </p>
                    <div className="mt-2.5 pt-2.5 border-t border-[#E5DFD5]">
                      <div className="font-sans text-[0.625rem] font-semibold uppercase tracking-wider text-[#7A9A82] mb-1">
                        {compareMeta.shortLabel}
                      </div>
                      <p className="text-[#4A463F]">
                        {compareText
                          ? renderInteractiveVerse(compareText, verse.linkedEntities, true)
                          : `Loading ${compareMeta.fullName} text…`}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              className={`${isPoetry ? 'space-y-4' : 'space-y-5'} ${getFontFamilyClass()} text-[#24221E]`}
              style={{
                fontSize: `${preferences.fontSize}px`,
                lineHeight: preferences.lineHeight,
              }}
            >
              {paragraphs.map((paraVerses, pIdx) => (
                <p
                  key={pIdx}
                  className={`${
                    !isPoetry && pIdx > 0 ? 'indent-5' : ''
                  } text-left sm:text-justify selection:bg-[#7A9A82]/20`}
                >
                  {pIdx === 0 && (
                    <span className="book-dropcap text-[2.85em]" aria-hidden="true">
                      {chapterData.chapterNumber}
                    </span>
                  )}
                  {paraVerses.map((verse, vIdx) => {
                    const verseRef = `${chapterData.bookName} ${verse.chapterNumber}:${verse.verseNumber}`;
                    const bookmarked = isBookmarked(verseRef);
                    const permanentHighlight = getVerseHighlight(verseRef);
                    const isAudioActive = isReadingAloud && activeAudioVerseNum === verse.verseNumber;
                    const isHighlighted = highlightedVerseNumber === verse.verseNumber;
                    const isSelected = selectedVerseNum === verse.verseNumber;
                    const isFirstVerseInChapter = pIdx === 0 && vIdx === 0;
                    const extText = externalVerses?.[verse.verseNumber - 1];
                    const isExternal =
                      translationMode !== 'WEB' && Boolean(extText);
                    const displayText = isExternal && extText ? extText : verse.text;

                    return (
                      <span
                        key={`${verse.chapterNumber}-${verse.verseNumber}`}
                        ref={(el) => {
                          audioVerseRefs.current[verse.verseNumber] = el;
                          if (isHighlighted) highlightedRef.current = el;
                        }}
                        onClick={() =>
                          setSelectedVerseNum(isSelected ? null : verse.verseNumber)
                        }
                        className={`cursor-pointer transition-colors rounded-[2px] ${
                          isAudioActive
                            ? (preferences.sanctuaryMode
                                ? 'bg-[#8A6722]/65 ring-1 ring-[#E4C28D]/60'
                                : 'bg-[#F7E5A3]/85 ring-1 ring-[#8B3A2B]/35')
                            : isSelected
                            ? 'bg-[#EDE3CE]'
                            : permanentHighlight
                              ? (preferences.sanctuaryMode
                                  ? HIGHLIGHT_SPAN_BG_DARK[permanentHighlight.color]
                                  : HIGHLIGHT_SPAN_BG[permanentHighlight.color])
                              : isHighlighted
                                ? 'bg-[#F3E9D2]'
                                : 'hover:bg-[#F3EDE0]/70'
                        }`}
                      >
                        {!isFirstVerseInChapter && (
                          <sup className="font-sans text-[0.625rem] font-semibold text-[#8B3A2B]/80 mr-1 ml-1 select-none">
                            {verse.verseNumber}
                          </sup>
                        )}
                        {bookmarked && (
                          <span
                            className="inline-block w-1.5 h-1.5 rounded-full bg-[#8B3A2B] align-middle mr-1"
                            title="Bookmarked verse"
                          />
                        )}
                        {isAudioActive
                          ? renderSpokenVerseText(displayText, activeAudioRange)
                          : renderInteractiveVerse(
                              displayText,
                              verse.linkedEntities,
                              isExternal
                            )}{' '}
                      </span>
                    );
                  })}
                </p>
              ))}
            </div>
          )}

          {/* Quiet Colophon Hint */}
          <p className="mt-7 text-center text-[0.6875rem] font-serif italic text-[#8C867B]">
            {isPureTextMode
              ? 'Tap any verse number or line to bookmark or reflect.'
              : 'Tap any verse to explain, note, or bookmark · Tap underlined words for context.'}
          </p>

          {/* Editorial Folio Page Turn (Universal Across All 66 Books) */}
          <nav
            aria-label="Chapter turn navigation"
            className="mt-8 pt-5 border-t border-[#E2DACB] flex items-center justify-between gap-4 text-sm font-serif"
          >
            <button
              onClick={() => turnToChapter(prevChapterId)}
              disabled={!prevChapterId}
              className="flex items-center gap-1.5 text-[#5B564D] hover:text-[#24221E] disabled:opacity-30 transition-colors cursor-pointer text-left"
            >
              <ChevronLeft className="w-4 h-4 text-[#8B3A2B]" />
              <span>{prevChapterId ? formatChapterTitle(prevChapterId) : 'Beginning'}</span>
            </button>

            <span className="text-[0.6875rem] tracking-[0.18em] uppercase text-[#8C867B] font-sans">
              ❦
            </span>

            <button
              onClick={() => turnToChapter(nextChapterId)}
              disabled={!nextChapterId}
              className="flex items-center gap-1.5 text-[#5B564D] hover:text-[#24221E] disabled:opacity-30 transition-colors cursor-pointer text-right"
            >
              <span>{nextChapterId ? formatChapterTitle(nextChapterId) : 'End of Bible'}</span>
              <ChevronRight className="w-4 h-4 text-[#8B3A2B]" />
            </button>
          </nav>

          {/* Quiet End-of-Chapter Study Reflection Strip */}
          {!isPureTextMode && (
            <section className="mt-8 pt-6 border-t border-[#E2DACB] text-center space-y-3">
              <div className="text-[0.625rem] font-bold uppercase tracking-[0.18em] text-[#8C867B]">
                End of {passageTitle}
              </div>
              <p className="text-xs font-serif italic text-[#5B564D] max-w-sm mx-auto">
                Pause in the margin — capture a prayer or read a verse study note before turning the page.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  onClick={() => openExplainDrawer(getDefaultVerseIdForChapter())}
                  className="px-3.5 py-2 border border-[#D6CCBA] bg-[#F4EFE4] hover:bg-[#ECE4D4] text-[#24221E] text-xs font-medium rounded-[3px] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#8B3A2B]" />
                  <span>Explain Key Verse</span>
                </button>

                <button
                  onClick={() => (isSelahPlus ? setDeepDiveTab('guide') : openSelahPlusModal('deepDive'))}
                  className="px-3.5 py-2 border border-[#D6CCBA] bg-[#F4EFE4] hover:bg-[#ECE4D4] text-[#24221E] text-xs font-medium rounded-[3px] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-[#8B3A2B]" />
                  <span>Chapter Deep Dive</span>
                  {!isSelahPlus && <Sparkles className="w-3 h-3 text-[#8B3A2B]" />}
                </button>

                <button
                  onClick={() => setShowChapterRecap(true)}
                  className="px-3.5 py-2 border border-[#7A9A82]/60 bg-[#EBF2ED] hover:bg-[#DFECE3] text-[#285842] text-xs font-semibold rounded-[3px] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>3-Insight Recap</span>
                </button>

                <button
                  onClick={() =>
                    openJournalSheet({
                      verseRef: passageTitle,
                      bookId: chapterData.bookId,
                      snapshotText:
                        matchingStory?.oneSentenceSummary || chapterData.subtitle,
                      illustrationId: getChapterIllustrationId(),
                    })
                  }
                  className="px-3.5 py-2 bg-[#24221E] hover:bg-[#3A3731] text-[#FBF8F1] text-xs font-medium rounded-[3px] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <PenLine className="w-3.5 h-3.5 text-[#E4C28D]" />
                  <span>Write in Journal</span>
                </button>
              </div>
            </section>
          )}
        </article>
      </main>

      {/* Quiet Floating Verse Selection Bar (Appears Only When User Taps a Verse) */}
      {selectedVerse && (() => {
        const vId =
          selectedVerse.id ||
          `${chapterData.bookId}-${selectedVerse.chapterNumber}:${selectedVerse.verseNumber}`;
        const vRef = `${chapterData.bookName} ${selectedVerse.chapterNumber}:${selectedVerse.verseNumber}`;
        const bookmarked = isBookmarked(vRef);
        const extSelectedText = externalVerses?.[selectedVerse.verseNumber - 1];
        const isExternalSelected =
          translationMode !== 'WEB' &&
          translationMode !== 'COMPARE' &&
          Boolean(extSelectedText);
        const leftParallelText =
          compareLeft === 'WEB'
            ? selectedVerse.text
            : leftExternalVerses?.[selectedVerse.verseNumber - 1] || selectedVerse.text;
        const rightParallelText =
          compareTranslation === 'WEB'
            ? selectedVerse.text
            : extSelectedText || selectedVerse.text;
        const parallelCombinedText = `${compareLeftMeta.shortLabel}: ${leftParallelText}\n${compareMeta.shortLabel}: ${rightParallelText}`;
        const activeVerseText =
          translationMode === 'COMPARE'
            ? parallelCombinedText
            : isExternalSelected && extSelectedText
              ? extSelectedText
              : selectedVerse.text;
        const shareVerseRef =
          translationMode === 'COMPARE'
            ? `${vRef} (${compareLeftMeta.shortLabel} & ${compareMeta.shortLabel})`
            : isExternalSelected
              ? `${vRef} (${activeMeta.shortLabel})`
              : vRef;

        const handleCopyParallelVerse = () => {
          const text = `${vRef}\n[${compareLeftMeta.shortLabel}] ${leftParallelText}\n[${compareMeta.shortLabel}] ${rightParallelText}`;
          if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
            void navigator.clipboard.writeText(text).catch(() => {});
          }
          setCopiedParallel(true);
          window.setTimeout(() => setCopiedParallel(false), 2000);
        };

        return (
          <div
            className="fixed left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-lg bg-[#24221E] text-[#FBF8F1] border border-[#3E3A33] shadow-xl rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 animate-slide-up"
            style={{
              bottom: audioPlayer.track
                ? 'calc(var(--selah-footer-h, 4.25rem) + 6.75rem)'
                : 'calc(var(--selah-footer-h, 4.25rem) + 0.75rem)',
            }}
          >
            <div className="text-xs font-serif font-semibold truncate pr-1">
              {vRef}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              <button
                onClick={() => openExplainDrawer(vId)}
                className="px-2.5 py-1 rounded-md bg-[#8B3A2B] hover:bg-[#9E4534] text-white text-[0.6875rem] font-medium flex items-center gap-1 transition-colors cursor-pointer"
              >
                <BookOpen className="w-3 h-3" />
                <span>Explain</span>
              </button>

              {translationMode === 'COMPARE' && (
                <button
                  type="button"
                  onClick={handleCopyParallelVerse}
                  title="Copy both parallel translations"
                  className="px-2 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[#FBF8F1] text-[0.6875rem] font-medium flex items-center gap-1 transition-colors cursor-pointer"
                >
                  {copiedParallel ? <Check className="w-3 h-3 text-[#7A9A82]" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedParallel ? 'Copied' : 'Copy Both'}</span>
                </button>
              )}

              <button
                onClick={() =>
                  openJournalSheet({
                    verseRef: vRef,
                    bookId: chapterData.bookId,
                    snapshotText: activeVerseText,
                    illustrationId: selectedVerse.illustrationId,
                  })
                }
                className="p-1.5 rounded-md hover:bg-white/10 text-[#E2DACB] hover:text-white transition-colors cursor-pointer"
                title="Reflect in journal"
                aria-label="Reflect in journal"
              >
                <PenLine className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveNoteVerse(vRef)}
                className="p-1.5 rounded-md hover:bg-white/10 text-[#E2DACB] hover:text-white transition-colors cursor-pointer"
                title="Add margin note"
                aria-label="Add note"
              >
                <MessageSquarePlus className="w-4 h-4" />
              </button>

              <div
                className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-white/10"
                role="group"
                aria-label="Highlight verse"
              >
                {HIGHLIGHT_OPTIONS.map((opt) => {
                  const isActiveColor = getVerseHighlight(vRef)?.color === opt.color;
                  return (
                    <button
                      key={opt.color}
                      onClick={() => {
                        void triggerLightHaptic();
                        setVerseHighlight(vRef, chapterData.bookId, activeVerseText, opt.color);
                      }}
                      className={`w-4 h-4 rounded-full ${opt.swatch} transition-transform cursor-pointer ${
                        isActiveColor
                          ? 'ring-2 ring-white scale-110'
                          : 'opacity-80 hover:opacity-100 hover:scale-105'
                      }`}
                      title={isActiveColor ? 'Remove highlight' : opt.label}
                      aria-label={isActiveColor ? 'Remove highlight' : opt.label}
                    />
                  );
                })}
              </div>

              <button
                onClick={() => {
                  void triggerLightHaptic();
                  toggleBookmark(vRef);
                }}
                className={`p-1.5 rounded-md hover:bg-white/10 transition-colors cursor-pointer ${
                  bookmarked ? 'text-[#E59D8D]' : 'text-[#E2DACB] hover:text-white'
                }`}
                title={bookmarked ? 'Remove bookmark' : 'Bookmark verse'}
                aria-label="Bookmark verse"
              >
                {bookmarked ? (
                  <BookmarkCheck className="w-4 h-4" />
                ) : (
                  <Bookmark className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={() =>
                  openShareModal({
                    verseRef: shareVerseRef,
                    verseText: activeVerseText,
                    illustrationId: selectedVerse.illustrationId,
                  })
                }
                className="p-1.5 rounded-md hover:bg-white/10 text-[#E2DACB] hover:text-white transition-colors cursor-pointer"
                title="Share verse card"
                aria-label="Share verse"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => setSelectedVerseNum(null)}
                className="p-1 rounded-md hover:bg-white/10 text-[#96938B] hover:text-white transition-colors cursor-pointer ml-0.5"
                title="Clear selection"
                aria-label="Close verse actions"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })()}

      {/* Reader-Specific Modals */}
      <AddNoteModal
        verseRef={activeNoteVerse}
        bookId={chapterData.bookId}
        onClose={() => setActiveNoteVerse(null)}
      />
      {showChapterRecap && (
        <MiniQuizModal
          passageId={resolveQuizId(targetChapterId)}
          onClose={() => setShowChapterRecap(false)}
        />
      )}
      <GroupStudyRecapModal
        open={showGroupStudyModal}
        onClose={() => setShowGroupStudyModal(false)}
        chapterId={targetChapterId}
        bookId={chapterData.bookId}
        passageTitle={passageTitle}
        selectedVerseNum={selectedVerseNum}
        selectedVerseText={selectedVerse?.text}
        illustrationId={getChapterIllustrationId()}
      />
      {deepDiveTab && (
        <ChapterDeepDiveModal
          open={Boolean(deepDiveTab)}
          onClose={() => setDeepDiveTab(null)}
          chapter={chapterData}
          initialTab={deepDiveTab}
          illustrationId={getChapterIllustrationId()}
        />
      )}
    </div>
  );
};
