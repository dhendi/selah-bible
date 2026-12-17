import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  PenLine,
  Search,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  LESSON_CATEGORIES,
  SEED_LIFE_LESSONS,
  type LessonCategory,
  type LifeLesson,
} from '../../data/seedLifeLessons';
import { parseBookIdFromChapter } from '../../data/bookGroups';
import { useStudyStore } from '../../store/useStudyStore';
import { useLocalizedLessons } from '../../services/localeContentApi';
import { globalAudioPlayer, useAudioPlayer } from '../../store/useAudioPlayer';
import { assetUrl } from '../../utils/assetUrl';
import { createNaturalUtterance, resolveNarratorVoiceId } from '../../utils/speechVoice';
import { LESSON_AUDIO_MANIFEST } from '../../data/lessonAudioManifest';
import { VoicePickerTrigger } from '../audio/VoicePickerModal';
import { HandUnderline } from '../ui/HandcraftedOrnaments';
import { GeoTimelinePills } from '../explore/GeoTimelinePills';

interface LessonsViewProps {
  embedded?: boolean;
}

export const LessonsView: React.FC<LessonsViewProps> = ({ embedded = false }) => {
  const {
    preferences,
    selectedExploreItem,
    navigateToPassage,
    openJournalSheet,
    consumeAudioSession,
    isSelahPlus,
  } = useStudyStore();

  const [selectedCategory, setSelectedCategory] = useState<'all' | LessonCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(() =>
    selectedExploreItem?.startsWith('lesson-') ? selectedExploreItem : null
  );
  const [prevExploreItem, setPrevExploreItem] = useState(selectedExploreItem);
  if (selectedExploreItem !== prevExploreItem) {
    setPrevExploreItem(selectedExploreItem);
    if (selectedExploreItem && selectedExploreItem.startsWith('lesson-')) {
      setActiveLessonId(selectedExploreItem);
    }
  }
  const [isSpeechPlaying, setIsSpeechPlaying] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const topRef = useRef<HTMLDivElement>(null);
  const audioPlayer = useAudioPlayer();
  const localizedLessons = useLocalizedLessons(preferences.appLanguage ?? 'en');

  const fontClass =
    preferences.isDyslexicFont || preferences.fontFamily === 'dyslexic'
      ? 'font-dyslexic'
      : preferences.fontFamily === 'sans'
        ? 'font-sans'
        : 'font-serif';

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeechPlaying(false);
    };
  }, [activeLessonId]);

  const stopLessonAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioPlayer.track?.kind === 'lesson') {
      globalAudioPlayer.stop();
    }
    setIsSpeechPlaying(false);
  };

  const startLessonSpeechFallback = (lesson: LifeLesson) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSpeechPlaying(false);
      return;
    }
    window.speechSynthesis.cancel();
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

  const toggleReadLessonAloud = (lesson: LifeLesson) => {
    const isPlayingCurrent =
      isSpeechPlaying ||
      (audioPlayer.track?.kind === 'lesson' &&
        audioPlayer.track.id === lesson.id &&
        (audioPlayer.isPlaying || audioPlayer.isLoading));
    if (isPlayingCurrent) {
      stopLessonAudio();
      return;
    }
    if (!consumeAudioSession()) return;

    const LANG_LESSON_VOICE_FILE: Record<string, string> = {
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
    const voiceId = resolveNarratorVoiceId(preferences.preferredVoiceURI, isSelahPlus);
    const entry = LESSON_AUDIO_MANIFEST[lesson.id];
    const langFile = LANG_LESSON_VOICE_FILE[preferences.appLanguage ?? 'en'];
    const variant = langFile
      ? {
          url: `https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/${lesson.id}/${langFile}`,
          durationSec: entry?.clara?.durationSec ?? 0,
        }
      : (entry?.[voiceId] ?? entry?.clara ?? entry?.michael ?? entry?.george);
    if (variant?.url) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeechPlaying(false);
      void globalAudioPlayer.playTrack(
        {
          kind: 'lesson',
          id: lesson.id,
          title: lesson.title,
          subtitle: lesson.subtitle,
          url: variant.url,
          durationSec: variant.durationSec,
        },
        {
          playbackRate: preferences.audioSpeechRate || 1.0,
          onErrorFallback: () => startLessonSpeechFallback(lesson),
        },
      );
      return;
    }

    globalAudioPlayer.stop();
    startLessonSpeechFallback(lesson);
  };

  const handleOpenLesson = (lessonId: string) => {
    stopLessonAudio();
    setActiveLessonId(lessonId);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBackToLessons = () => {
    stopLessonAudio();
    setActiveLessonId(null);
  };

  const toggleGroupCollapsed = (groupId: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const activeLessonIndex = activeLessonId
    ? localizedLessons.findIndex((l) => l.id === activeLessonId)
    : -1;
  const activeLesson = activeLessonIndex >= 0 ? localizedLessons[activeLessonIndex] : null;

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredLessons = useMemo(() => {
    return localizedLessons.filter((lesson) => {
      if (selectedCategory !== 'all' && lesson.category !== selectedCategory) return false;
      if (!trimmedQuery) return true;
      return (
        lesson.title.toLowerCase().includes(trimmedQuery) ||
        lesson.subtitle.toLowerCase().includes(trimmedQuery) ||
        lesson.topic.toLowerCase().includes(trimmedQuery) ||
        lesson.summary.toLowerCase().includes(trimmedQuery) ||
        lesson.keyVerses.some(
          (v) =>
            v.label.toLowerCase().includes(trimmedQuery) ||
            v.quote.toLowerCase().includes(trimmedQuery),
        ) ||
        lesson.principles.some(
          (p) =>
            p.title.toLowerCase().includes(trimmedQuery) ||
            p.body.toLowerCase().includes(trimmedQuery),
        )
      );
    });
  }, [localizedLessons, selectedCategory, trimmedQuery]);

  const groupedLessons = useMemo(() => {
    return LESSON_CATEGORIES.map((cat) => ({
      ...cat,
      lessons: localizedLessons.filter((l) => l.category === cat.id),
    })).filter((g) => g.lessons.length > 0);
  }, [localizedLessons]);

  if (activeLesson) {
    const prevLesson = activeLessonIndex > 0 ? localizedLessons[activeLessonIndex - 1] : null;
    const nextLesson =
      activeLessonIndex < localizedLessons.length - 1
        ? localizedLessons[activeLessonIndex + 1]
        : null;

    return (
      <div
        ref={topRef}
        className={
          embedded
            ? 'pb-4'
            : 'min-h-full pb-36 px-4 sm:px-6 pt-6 max-w-2xl mx-auto text-[#24221E]'
        }
      >
        <div className="space-y-6 pb-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5DFD5]">
            <button
              onClick={handleBackToLessons}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3EFE6] hover:bg-[#EAE3D5] text-xs font-semibold text-[#2C2C2A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#285842] shrink-0" />
              <span>All Lessons ({SEED_LIFE_LESSONS.length})</span>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              {(() => {
                const isReadingLesson =
                  isSpeechPlaying ||
                  (audioPlayer.track?.kind === 'lesson' &&
                    audioPlayer.track.id === activeLesson.id &&
                    (audioPlayer.isPlaying || audioPlayer.isLoading));
                return (
                  <button
                    onClick={() => toggleReadLessonAloud(activeLesson)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isReadingLesson
                        ? 'bg-[#8B3A2B] border-[#8B3A2B] text-white'
                        : 'bg-[#FAF7F2] border-[#DED7CB] text-[#484642] hover:bg-[#F3EFE6]'
                    }`}
                  >
                    {isReadingLesson ? (
                      <>
                        <Square className="w-3 h-3 fill-current shrink-0" />
                        <span>Stop Audio</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0" />
                        <span>Listen to Lesson</span>
                      </>
                    )}
                  </button>
                );
              })()}
              <VoicePickerTrigger />
            </div>
          </div>

          <article className="bg-white rounded-3xl border border-[#E5DFD5] overflow-hidden shadow-xs">
            <div className="relative aspect-[16/9] bg-[#F5EFE4]">
              <img
                src={assetUrl(activeLesson.imageUrl)}
                alt={activeLesson.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#285842] text-[#FAF7F2] text-[0.6875rem] font-semibold">
                  {activeLesson.category} · {activeLesson.topic}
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
                <div className="mt-2">
                  <GeoTimelinePills
                    bookId={parseBookIdFromChapter(activeLesson.keyVerses[0]?.chapterId || 'PRO-3')}
                    chapterId={activeLesson.keyVerses[0]?.chapterId}
                    title={activeLesson.title}
                    text={activeLesson.summary}
                  />
                </div>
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
                className="flex-1 text-left p-3 rounded-xl bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#E5DFD5] transition-colors cursor-pointer min-w-0"
              >
                <div className="text-[0.6875rem] text-[#76746E] flex items-center gap-1">
                  <ArrowLeft className="w-3 h-3 shrink-0" />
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
                className="flex-1 text-right p-3 rounded-xl bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#E5DFD5] transition-colors cursor-pointer min-w-0"
              >
                <div className="text-[0.6875rem] text-[#76746E] flex items-center justify-end gap-1">
                  <span>Next Lesson</span>
                  <ArrowRight className="w-3 h-3 shrink-0" />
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
      </div>
    );
  }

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
            {lesson.topic}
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
    <div
      ref={topRef}
      className={
        embedded
          ? 'pb-4'
          : 'min-h-full pb-36 px-4 sm:px-6 pt-6 max-w-2xl mx-auto text-[#24221E]'
      }
    >
      {!embedded && (
        <header className="mb-5">
          <div className="text-[0.625rem] uppercase tracking-[0.22em] text-[#285842] font-semibold">
            Practical Scripture Wisdom
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#24221E] mt-1">
            Life Lessons
          </h1>
          <HandUnderline className="mt-1" />
          <p className="text-xs text-[#666158] mt-1.5">
            {SEED_LIFE_LESSONS.length} biblical guides for love, family, peace, character, prayer, and hard seasons.
          </p>
        </header>
      )}

      {/* Quick Search */}
      <div className="relative mb-3.5">
        <Search className="w-4 h-4 text-[#76746E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          inputMode="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search lessons (e.g. love, marriage, anxiety, anger, money)..."
          aria-label="Search life lessons"
          className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#E2DACB] text-xs text-[#2C2C2A] placeholder:text-[#8C867B] focus:outline-none focus:border-[#285842]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear lesson search"
            className="p-1 rounded-full hover:bg-[#F3EFE6] text-[#76746E] absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 no-scrollbar">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#2C2C2A] text-white'
              : 'bg-[#F3EFE6] text-[#5C5852] hover:bg-[#EAE3D5]'
          }`}
        >
          All Lessons ({SEED_LIFE_LESSONS.length})
        </button>

        {LESSON_CATEGORIES.map((cat) => {
          const count = SEED_LIFE_LESSONS.filter((l) => l.category === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#285842] text-white'
                  : 'bg-[#F3EFE6] text-[#5C5852] hover:bg-[#EAE3D5]'
              }`}
            >
              {cat.id} ({count})
            </button>
          );
        })}
      </div>

      {/* Grouped Category Shelves or Filtered/Searched Results */}
      {selectedCategory === 'all' && !trimmedQuery ? (
        <div className="space-y-6 pt-1">
          {groupedLessons.map((group) => {
            const isCollapsed = Boolean(collapsedGroups[group.id]);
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
                    <span className="mt-1 text-[#285842] shrink-0">
                      {isCollapsed ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronUp className="w-4 h-4" />
                      )}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-base font-serif font-bold text-[#2C2C2A] group-hover:text-[#285842] transition-colors">
                          {group.id}
                        </h2>
                        <span className="px-2 py-0.5 rounded-full bg-[#EBF2ED] border border-[#C3D6C8] text-[0.625rem] font-semibold text-[#285842]">
                          {group.lessons.length} lessons
                        </span>
                      </div>
                      <p className="text-xs text-[#76746E] mt-0.5">{group.tagline}</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setSelectedCategory(group.id)}
                    className="shrink-0 text-xs font-semibold text-[#285842] hover:underline cursor-pointer pt-0.5"
                  >
                    See all ({group.lessons.length}) →
                  </button>
                </div>

                {!isCollapsed && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    {group.lessons.map((lesson) => renderLessonCard(lesson, true))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ) : filteredLessons.length === 0 ? (
        <div className="rounded-2xl bg-[#F3EFE6] border border-[#E5DFD5] p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-[#2C2C2A]">
            No lessons matching “{searchQuery}”
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="text-xs font-semibold text-[#285842] hover:underline cursor-pointer"
          >
            Show all {SEED_LIFE_LESSONS.length} lessons
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredLessons.map((lesson) => renderLessonCard(lesson, false))}
        </div>
      )}
    </div>
  );
};
