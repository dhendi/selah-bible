import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Heart,
  HeartHandshake,
  Images,
  PenLine,
  Volume2,
  X,
} from 'lucide-react';
import { HEART_MOODS } from '../../data/heartMoods';
import { SEED_LIFE_LESSONS } from '../../data/seedLifeLessons';
import { SEED_BIBLE_STORIES, isStoryUnlocked } from '../../data/seedBibleStories';
import { STORY_AUDIO_MANIFEST } from '../../data/storyAudioManifest';
import { useStudyStore } from '../../store/useStudyStore';
import { globalAudioPlayer } from '../../store/useAudioPlayer';
import { createNaturalUtterance } from '../../utils/speechVoice';
import { assetUrl } from '../../utils/assetUrl';

const MOOD_STORAGE_KEY = 'selah_heart_checkin_v1';

function getTodayLocalDateKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function loadTodaySavedMood(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(MOOD_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { date?: string; moodId?: string };
    if (parsed.date === getTodayLocalDateKey() && typeof parsed.moodId === 'string') {
      return parsed.moodId;
    }
    return null;
  } catch {
    return null;
  }
}

function saveTodayMood(moodId: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!moodId) {
      window.localStorage.removeItem(MOOD_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(
      MOOD_STORAGE_KEY,
      JSON.stringify({ date: getTodayLocalDateKey(), moodId })
    );
  } catch {}
}

export const HeartMoodMatcher: React.FC = () => {
  const {
    preferences,
    navigateToPassage,
    navigateToStory,
    navigateToLessons,
    openJournalSheet,
    isSelahPlus,
    openSelahPlusModal,
  } = useStudyStore();

  const [selectedMoodId, setSelectedMoodId] = useState<string | null>(() => loadTodaySavedMood());
  const selectMood = (id: string | null) => {
    setSelectedMoodId(id);
    saveTodayMood(id);
  };
  const activeMood = HEART_MOODS.find((m) => m.id === selectedMoodId) ?? null;

  const matchedLesson = activeMood
    ? SEED_LIFE_LESSONS.find((l) => l.id === activeMood.lessonId) ?? null
    : null;
  const matchedStory = activeMood
    ? SEED_BIBLE_STORIES.find((s) => s.id === activeMood.storyId) ?? null
    : null;

  const handlePlayMoodAudio = () => {
    if (!activeMood) return;
    if (matchedStory && STORY_AUDIO_MANIFEST[matchedStory.id]?.url) {
      if (!isStoryUnlocked(matchedStory.id, isSelahPlus)) {
        openSelahPlusModal('stories');
        return;
      }
      const entry = STORY_AUDIO_MANIFEST[matchedStory.id];
      void globalAudioPlayer.playTrack(
        {
          kind: 'story',
          id: matchedStory.id,
          title: matchedStory.title,
          subtitle: `${activeMood.label} · ${matchedStory.scriptureRange}`,
          url: entry.url,
          durationSec: entry.durationSec,
          timings: entry.timings,
        },
        { playbackRate: preferences.audioSpeechRate || 1.0 }
      );
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = `${activeMood.verseRef}. ${activeMood.verseText} Prayer: ${activeMood.guidedPrayer}`;
      const utt = createNaturalUtterance(text, {
        rate: preferences.audioSpeechRate || 1.0,
        preferredVoiceURI: preferences.preferredVoiceURI,
      });
      window.speechSynthesis.speak(utt);
    }
  };

  return (
    <section
      className="mb-6 rounded-3xl border border-[#E2DACB] bg-gradient-to-br from-[#FAF7F2] via-[#FBF8F1] to-[#F3EDE0]/80 p-4 sm:p-5 space-y-3.5 shadow-[0_8px_24px_-16px_rgba(36,34,30,0.18)]"
      aria-label="Mood Matcher"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[0.625rem] font-bold uppercase tracking-[0.18em] text-[#285842]">
            <Heart className="w-3 h-3 fill-[#285842]/20" />
            <span>Daily Heart Check-In</span>
          </div>
          <h2 className="text-base sm:text-lg font-serif font-bold text-[#24221E] mt-0.5">
            How is your heart today?
          </h2>
        </div>
        {activeMood && (
          <button
            type="button"
            onClick={() => selectMood(null)}
            aria-label="Clear mood selection"
            className="p-1.5 rounded-full hover:bg-[#EFE7D6] text-[#7A746A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Balanced Positive & Support Mood Pills */}
      <div className="space-y-2.5">
        <div className="space-y-1.5">
          <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#285842]/80">
            Celebrate &amp; Grow
          </div>
          <div className="flex flex-wrap gap-1.5">
            {HEART_MOODS.filter((m) => m.tone === 'positive').map((mood) => {
              const isSelected = mood.id === selectedMoodId;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => selectMood(isSelected ? null : mood.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#285842] text-[#FBF8F1] shadow-xs'
                      : 'bg-[#EBF2ED]/85 hover:bg-[#DCEAD9] text-[#224735] border border-[#C7DBC9]'
                  }`}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8B3A2B]/80">
            Find Comfort &amp; Clarity
          </div>
          <div className="flex flex-wrap gap-1.5">
            {HEART_MOODS.filter((m) => m.tone === 'support').map((mood) => {
              const isSelected = mood.id === selectedMoodId;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => selectMood(isSelected ? null : mood.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#8B3A2B] text-[#FBF8F1] shadow-xs'
                      : 'bg-white/85 hover:bg-[#F3E9D2] text-[#3B3935] border border-[#E2DACB]'
                  }`}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Matched Anchor Verse + Lesson + Story + 30-Second Prayer */}
      {activeMood && (
        <div className="pt-2 border-t border-dashed border-[#D8CCB6] space-y-3 animate-fade-in">
          <div className="rounded-xl bg-[#FAF7F2] border border-[#E2DACB] p-3.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
                {activeMood.verseRef} · {activeMood.subtitle}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePlayMoodAudio}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-[0.6875rem] font-semibold text-[#8B3A2B] hover:bg-[#EADBBF] cursor-pointer"
                >
                  <Volume2 className="w-3 h-3" />
                  <span>Listen</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateToPassage(activeMood.chapterId, activeMood.verseNumber)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#24221E] text-[#FBF8F1] text-[0.6875rem] font-semibold cursor-pointer"
                >
                  <BookOpen className="w-3 h-3 text-[#E4C28D]" />
                  <span>Read</span>
                </button>
              </div>
            </div>
            <p className="font-serif italic text-sm text-[#24221E] leading-relaxed">
              &ldquo;{activeMood.verseText}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {matchedLesson && (
              <button
                type="button"
                onClick={() => navigateToLessons(matchedLesson.id)}
                className="text-left p-3 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE0] border border-[#E2DACB] transition-colors flex items-start gap-2.5 cursor-pointer group"
              >
                <HeartHandshake className="w-4 h-4 text-[#8B3A2B] shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <div className="text-[0.625rem] uppercase tracking-[0.14em] font-bold text-[#8B3A2B]">
                    Matched Life Lesson
                  </div>
                  <div className="font-serif font-bold text-xs sm:text-sm text-[#24221E] line-clamp-1">
                    {matchedLesson.title}
                  </div>
                  <div className="text-[11px] text-[#6F6B64] line-clamp-1 mt-0.5">
                    {matchedLesson.subtitle}
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}

            {matchedStory && (
              <button
                type="button"
                onClick={() => navigateToStory(matchedStory.id)}
                className="text-left p-3 rounded-xl bg-[#FAF7F2] hover:bg-[#F3EDE0] border border-[#E2DACB] transition-colors flex items-center gap-2.5 cursor-pointer group"
              >
                <img
                  src={assetUrl(matchedStory.coverImageUrl)}
                  alt={matchedStory.title}
                  className="w-11 h-11 rounded-lg object-cover shrink-0 border border-[#D8CCB6]"
                />
                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1 text-[0.625rem] uppercase tracking-[0.14em] font-bold text-[#285842]">
                    <Images className="w-2.5 h-2.5" />
                    <span>Matched Story</span>
                  </div>
                  <div className="font-serif font-bold text-xs sm:text-sm text-[#24221E] line-clamp-1">
                    {matchedStory.title}
                  </div>
                  <div className="text-[11px] text-[#6F6B64] line-clamp-1">
                    {matchedStory.scriptureRange}
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#285842] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
          </div>

          {/* 30-Second Guided Prayer + Journal Save */}
          <div className="rounded-xl bg-[#EBF2ED] border border-[#C3D6C8] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="min-w-0">
              <div className="text-[0.625rem] font-bold uppercase tracking-[0.16em] text-[#285842]">
                30-Second Guided Prayer
              </div>
              <p className="text-xs sm:text-sm text-[#224735] leading-relaxed mt-0.5">
                {activeMood.guidedPrayer}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openJournalSheet({
                  verseRef: `${activeMood.verseRef} (${activeMood.label})`,
                  bookId: activeMood.chapterId.split('-')[0] || 'PSA',
                  snapshotText: activeMood.guidedPrayer,
                  illustrationId: 'ill-peace-pastures',
                })
              }
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#285842] hover:bg-[#1F4533] text-[#FAF7F2] text-xs font-semibold shrink-0 self-start sm:self-center cursor-pointer"
            >
              <PenLine className="w-3 h-3" />
              <span>Save to Prayer Journal</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
