import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CloudRain,
  HeartHandshake,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Waves,
  Wind,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { BREATH_PRAYER_CUES, GUIDED_PRAYER_TEMPLATES } from '../../data/prayerGuides';
import { PICKER_BOOK_MAP, resolvePassageFromReference, type BibleBookId } from '../../data/bookGroups';
import { ambientSoundscape, type AmbientSoundMode } from '../../utils/ambientSoundscape';
import confetti from 'canvas-confetti';

const CALM_SECONDS = 180;

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const PrayerRoomView: React.FC = () => {
  const {
    journalEntries,
    addJournalEntry,
    togglePrayerAnswered,
    updatePrayerTestimony,
    deleteJournalEntry,
    navigateToPassage,
    currentChapterId,
  } = useStudyStore();

  const [prayerFilter, setPrayerFilter] = useState<'active' | 'answered' | 'all'>('active');
  const [tagFilter, setTagFilter] = useState<string>('all');
  const [editingTestimonyId, setEditingTestimonyId] = useState<string | null>(null);
  const [testimonyDraft, setTestimonyDraft] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [newVerseRef, setNewVerseRef] = useState('');
  const [newPrayerText, setNewPrayerText] = useState('');
  const [newTag, setNewTag] = useState('Peace');
  const [expandedTemplateId, setExpandedTemplateId] = useState<string | null>(null);

  // 3-Minute Calm Breath Prayer State
  const [calmActive, setCalmActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(CALM_SECONDS);
  const [cueIndex, setCueIndex] = useState(0);
  const [soundMode, setSoundMode] = useState<AmbientSoundMode>('none');

  useEffect(() => {
    if (!calmActive) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setCalmActive(false);
          ambientSoundscape.fadeOutAndStop(1800);
          return CALM_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      window.clearInterval(id);
    };
  }, [calmActive]);

  useEffect(() => {
    return () => {
      ambientSoundscape.stop();
    };
  }, []);

  const prayers = journalEntries.filter((e) => e.linkedToPrayerList);
  const activePrayers = prayers.filter((e) => !e.prayerAnswered);
  const answeredPrayers = prayers.filter((e) => e.prayerAnswered);

  const statusFiltered =
    prayerFilter === 'active'
      ? activePrayers
      : prayerFilter === 'answered'
        ? answeredPrayers
        : prayers;

  const availableTags = Array.from(
    new Set(
      prayers.flatMap((p) => (p.reactionTags || []).filter((t) => t && t !== 'Prayer'))
    )
  );

  const visiblePrayers =
    tagFilter === 'all'
      ? statusFiltered
      : statusFiltered.filter((p) => p.reactionTags?.includes(tagFilter));

  const activeCue = BREATH_PRAYER_CUES[cueIndex % BREATH_PRAYER_CUES.length];
  const isInhalePhase = secondsLeft % 10 >= 5;

  const handleToggleCalm = () => {
    if (calmActive) {
      setCalmActive(false);
      ambientSoundscape.stop();
    } else {
      setCalmActive(true);
      if (soundMode !== 'none') {
        ambientSoundscape.start(soundMode, 0.25);
      }
    }
  };

  const handleResetCalm = () => {
    setCalmActive(false);
    setSecondsLeft(CALM_SECONDS);
    ambientSoundscape.stop();
  };

  const handleChangeSound = (mode: AmbientSoundMode) => {
    setSoundMode(mode);
    if (calmActive) {
      if (mode === 'none') ambientSoundscape.stop();
      else ambientSoundscape.start(mode, 0.25);
    }
  };

  const handleAddPrayer = (e: React.FormEvent) => {
    e.preventDefault();
    const text = newPrayerText.trim();
    if (!text) return;

    const curBook = (currentChapterId || 'PSA-23').split('-')[0] || 'PSA';
    const curBookTitle = PICKER_BOOK_MAP[curBook as BibleBookId]?.title || 'Psalms';
    const refLabel = newVerseRef.trim() || `${curBookTitle} Prayer`;

    addJournalEntry({
      verseReference: refLabel,
      passageSnapshotText: activeCue.inhale + ' — ' + activeCue.exhale,
      illustrationId: 'ill-peace-pastures',
      reactionTags: [newTag, 'Prayer'],
      userReflectionText: text,
      linkedToPrayerList: true,
      prayerAnswered: false,
      bookId: curBook,
    });

    setNewPrayerText('');
    setNewVerseRef('');
    setComposerOpen(false);
    setPrayerFilter('active');
  };

  const handleSaveTemplatePrayer = (title: string, text: string, chapterId: string) => {
    const bookId = chapterId.split('-')[0] || 'PSA';
    addJournalEntry({
      verseReference: title,
      passageSnapshotText: text,
      illustrationId: 'ill-peace-pastures',
      reactionTags: ['Guided Prayer'],
      userReflectionText: text,
      linkedToPrayerList: true,
      prayerAnswered: false,
      bookId,
    });
    setPrayerFilter('active');
  };

  const handleJumpRef = (ref: string, fallbackBook?: string) => {
    const resolved = resolvePassageFromReference(ref);
    if (resolved) {
      navigateToPassage(resolved.chapterId, resolved.verseNumber);
      return;
    }
    if (fallbackBook) {
      navigateToPassage(`${fallbackBook}-1`);
    }
  };

  return (
    <div className="space-y-5 pb-6">
      {/* 1. 3-Minute Calm Breath Prayer Studio */}
      <section className="rounded-3xl bg-gradient-to-br from-[#F3E9D2]/85 via-[#FAF7F2] to-[#EBF2ED]/85 border border-[#D8CCB6] p-4 sm:p-5 space-y-3.5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[0.625rem] font-bold uppercase tracking-[0.18em] text-[#285842]">
              <Wind className="w-3.5 h-3.5" />
              <span>3-Minute Calm Breath Prayer</span>
            </div>
            <h3 className="text-lg font-serif font-bold text-[#24221E] mt-0.5">
              Be Still With Scripture
            </h3>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#D8CCB6] text-xs font-bold tabular-nums text-[#8B3A2B]">
            {formatTimer(secondsLeft)}
          </div>
        </div>

        {/* Breathing Script Cue Card */}
        <div className="rounded-2xl bg-white/90 border border-[#E2DACB] p-4 text-center space-y-1.5">
          <div className="text-[0.625rem] font-bold uppercase tracking-[0.16em] text-[#8B3A2B]">
            {calmActive
              ? isInhalePhase
                ? 'Inhale Slowly · 5s'
                : 'Exhale Gently · 5s'
              : activeCue.ref}
          </div>
          <p className="font-serif text-base sm:text-lg font-semibold text-[#24221E]">
            &ldquo;{calmActive ? (isInhalePhase ? activeCue.inhale : activeCue.exhale) : activeCue.inhale}&rdquo;
          </p>
          <p className="text-xs italic text-[#6F6B64]">
            {calmActive ? activeCue.ref : `Exhale: “${activeCue.exhale}”`}
          </p>
          <button
            type="button"
            onClick={() => setCueIndex((i) => (i + 1) % BREATH_PRAYER_CUES.length)}
            className="text-[11px] font-semibold text-[#285842] hover:underline pt-1 cursor-pointer"
          >
            Next breath scripture →
          </button>
        </div>

        {/* Play/Pause + Ambient Background Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleCalm}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#285842] hover:bg-[#1F4533] text-[#FAF7F2] text-xs font-semibold cursor-pointer transition-colors"
            >
              {calmActive ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Begin 3-Min Prayer</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleResetCalm}
              aria-label="Reset prayer timer"
              className="p-2 rounded-full border border-[#D8CCB6] bg-white text-[#5C5852] hover:text-[#24221E] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1 flex-wrap">
            {(
              [
                { id: 'none', label: 'Quiet', icon: null },
                { id: 'rain', label: 'Rain', icon: CloudRain },
                { id: 'stream', label: 'Stream', icon: Waves },
                { id: 'night', label: 'Night', icon: Moon },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = soundMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleChangeSound(opt.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-semibold cursor-pointer ${
                    active
                      ? 'bg-[#24221E] border-[#24221E] text-[#FBF8F1]'
                      : 'bg-white border-[#D8CCB6] text-[#5C5852] hover:border-[#8B3A2B]'
                  }`}
                >
                  {Icon && <Icon className="w-3 h-3" />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Active Prayers & Answered Praise Wall */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-serif font-bold text-[#24221E]">
              Prayer List &amp; Answered Praise Wall
            </h3>
            <p className="text-xs text-[#76746E]">
              {activePrayers.length} ongoing · {answeredPrayers.length} answered praise{' '}
              {answeredPrayers.length === 1 ? 'story' : 'stories'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setComposerOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#8B3A2B] hover:bg-[#722E21] text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Prayer Request</span>
          </button>
        </div>

        {composerOpen && (
          <form
            onSubmit={handleAddPrayer}
            className="rounded-2xl border border-[#D8CCB6] bg-[#FAF7F2] p-4 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                value={newVerseRef}
                onChange={(e) => setNewVerseRef(e.target.value)}
                placeholder="Verse or focus (e.g. Psalm 23, Family)..."
                className="px-3 py-2 rounded-xl border border-[#DDD3C1] bg-white text-xs text-[#24221E] focus:outline-none focus:border-[#8B3A2B]"
              />
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {['Peace', 'Family', 'Healing', 'Wisdom', 'Thanksgiving'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setNewTag(tag)}
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                      newTag === tag
                        ? 'bg-[#285842] text-white'
                        : 'bg-[#EFE8DA] text-[#5C5852]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={3}
              value={newPrayerText}
              onChange={(e) => setNewPrayerText(e.target.value)}
              placeholder="Write your prayer request honestly before God..."
              required
              className="w-full px-3 py-2 rounded-xl border border-[#DDD3C1] bg-white text-sm text-[#24221E] focus:outline-none focus:border-[#8B3A2B]"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="px-3 py-1.5 rounded-lg border border-[#DDD3C1] text-xs font-semibold text-[#5C5852] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#24221E] text-[#FBF8F1] text-xs font-semibold cursor-pointer"
              >
                Save to Prayer Wall
              </button>
            </div>
          </form>
        )}

        {/* Filter Pills */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPrayerFilter('active')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                prayerFilter === 'active'
                  ? 'bg-[#8B3A2B] text-white'
                  : 'bg-[#EFE8DA] text-[#5C5852]'
              }`}
            >
              Ongoing ({activePrayers.length})
            </button>
            <button
              type="button"
              onClick={() => setPrayerFilter('answered')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                prayerFilter === 'answered'
                  ? 'bg-[#285842] text-white'
                  : 'bg-[#EFE8DA] text-[#5C5852]'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Answered Praise Wall ({answeredPrayers.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setPrayerFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                prayerFilter === 'all' ? 'bg-[#24221E] text-white' : 'bg-[#EFE8DA] text-[#5C5852]'
              }`}
            >
              All ({prayers.length})
            </button>
          </div>

          {availableTags.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
              <button
                type="button"
                onClick={() => setTagFilter('all')}
                className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border cursor-pointer ${
                  tagFilter === 'all'
                    ? 'bg-[#24221E] text-white border-[#24221E]'
                    : 'bg-white text-[#5C5852] border-[#DDD3C1]'
                }`}
              >
                All Topics
              </button>
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setTagFilter(tagFilter === tag ? 'all' : tag)}
                  className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border cursor-pointer ${
                    tagFilter === tag
                      ? 'bg-[#285842] text-white border-[#285842]'
                      : 'bg-white text-[#5C5852] border-[#DDD3C1]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Prayer Cards */}
        {visiblePrayers.length === 0 ? (
          <div className="rounded-2xl border border-[#E5DFD5] bg-[#F3EFE6]/70 p-6 text-center space-y-1.5">
            <HeartHandshake className="w-6 h-6 text-[#8B3A2B] mx-auto" />
            <p className="text-sm font-serif font-semibold text-[#24221E]">
              {prayerFilter === 'answered'
                ? 'No answered prayers marked yet'
                : 'Your prayer wall is quiet and ready'}
            </p>
            <p className="text-xs text-[#76746E]">
              {prayerFilter === 'answered'
                ? 'When God answers a request on your ongoing list, tap "Mark Answered" to celebrate His faithfulness here.'
                : 'Tap "Add Prayer Request" above or save a guided prayer template below.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {visiblePrayers.map((entry) => {
              const dateStr = new Date(entry.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              });
              return (
                <article
                  key={entry.id}
                  className={`rounded-2xl border p-4 space-y-2.5 transition-colors ${
                    entry.prayerAnswered
                      ? 'bg-[#EBF2ED]/70 border-[#C3D6C8]'
                      : 'bg-[#FAF7F2] border-[#E2DACB]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleJumpRef(entry.verseReference, entry.bookId)}
                      className="inline-flex items-center gap-1.5 text-xs font-serif font-bold text-[#8B3A2B] hover:underline cursor-pointer text-left"
                    >
                      <span>{entry.verseReference}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    <span className="text-[11px] text-[#76746E] shrink-0">{dateStr}</span>
                  </div>

                  <p className="text-sm text-[#24221E] leading-relaxed whitespace-pre-wrap">
                    {entry.userReflectionText}
                  </p>

                  {entry.prayerAnswered && (
                    <div className="rounded-xl bg-white/85 border border-[#C3D6C8] p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#285842]">
                        <span>How God Answered</span>
                        {entry.prayerAnsweredAt && (
                          <span className="font-normal text-[#5A7B68]">
                            {new Date(entry.prayerAnsweredAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        )}
                      </div>
                      {editingTestimonyId === entry.id ? (
                        <div className="space-y-2">
                          <textarea
                            rows={2}
                            value={testimonyDraft}
                            onChange={(e) => setTestimonyDraft(e.target.value)}
                            placeholder="Write a brief praise note on how God answered..."
                            className="w-full px-2.5 py-1.5 rounded-lg border border-[#C3D6C8] bg-white text-xs text-[#24221E] focus:outline-none focus:border-[#285842]"
                          />
                          <div className="flex justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingTestimonyId(null)}
                              className="px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#666158] cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                updatePrayerTestimony(entry.id, testimonyDraft.trim());
                                setEditingTestimonyId(null);
                              }}
                              className="px-2.5 py-1 rounded-md bg-[#285842] text-white text-[11px] font-semibold cursor-pointer"
                            >
                              Save Praise Note
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs italic text-[#285842] leading-relaxed">
                            {entry.prayerTestimony
                              ? entry.prayerTestimony
                              : 'Tap Add Note to record how God answered this prayer.'}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingTestimonyId(entry.id);
                              setTestimonyDraft(entry.prayerTestimony || '');
                            }}
                            className="text-[11px] font-semibold text-[#285842] hover:underline shrink-0 cursor-pointer"
                          >
                            {entry.prayerTestimony ? 'Edit' : 'Add Note'}
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        const wasAnswered = entry.prayerAnswered;
                        togglePrayerAnswered(entry.id);
                        if (!wasAnswered) {
                          try {
                            confetti({
                              particleCount: 50,
                              spread: 60,
                              origin: { y: 0.72 },
                              colors: ['#285842', '#E4C28D', '#8B3A2B'],
                            });
                          } catch {}
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                        entry.prayerAnswered
                          ? 'bg-[#285842] text-white'
                          : 'bg-[#F3E9D2] border border-[#D6CCBA] text-[#8B3A2B] hover:bg-[#EADBBF]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {entry.prayerAnswered ? 'Answered Praise ✓' : 'Mark Answered'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteJournalEntry(entry.id)}
                      aria-label="Delete prayer"
                      className="p-1.5 rounded-lg text-[#8C867B] hover:text-[#B54A4A] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. Guided Biblical Prayer Templates */}
      <section className="space-y-3 pt-2 border-t border-dashed border-[#D8CCB6]">
        <div>
          <h3 className="text-base font-serif font-bold text-[#24221E]">
            Guided Prayer Templates
          </h3>
          <p className="text-xs text-[#76746E]">
            Step-by-step Scripture prayers when you don’t know where to begin.
          </p>
        </div>

        <div className="space-y-2.5">
          {GUIDED_PRAYER_TEMPLATES.map((tpl) => {
            const isOpen = expandedTemplateId === tpl.id;
            return (
              <div
                key={tpl.id}
                className="rounded-2xl border border-[#E2DACB] bg-[#FAF7F2] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedTemplateId(isOpen ? null : tpl.id)}
                  className="w-full text-left p-3.5 flex items-center justify-between gap-2 hover:bg-[#F3EDE0] cursor-pointer"
                >
                  <div>
                    <div className="font-serif font-bold text-sm text-[#24221E]">
                      {tpl.title}
                    </div>
                    <div className="text-[11px] text-[#76746E]">
                      {tpl.timing} · {tpl.anchorRef}
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#8B3A2B] shrink-0">
                    {isOpen ? 'Close' : 'Pray →'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-2 border-t border-dashed border-[#E2DACB] space-y-3 bg-white/60">
                    {tpl.steps.map((step) => (
                      <div key={step.heading} className="space-y-0.5">
                        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#285842]">
                          {step.heading}
                        </div>
                        <p className="text-xs sm:text-sm text-[#3B3935] leading-relaxed">
                          {step.line}
                        </p>
                      </div>
                    ))}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => navigateToPassage(tpl.chapterId, tpl.verseNumber)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D8CCB6] bg-white text-xs font-semibold text-[#24221E] cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#285842]" />
                        <span>Read {tpl.anchorRef}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleSaveTemplatePrayer(
                            `${tpl.title} (${tpl.anchorRef})`,
                            tpl.steps.map((s) => `${s.heading}: ${s.line}`).join('\n'),
                            tpl.chapterId
                          )
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#24221E] text-[#FBF8F1] text-xs font-semibold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#E4C28D]" />
                        <span>Add to Prayer Wall</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
