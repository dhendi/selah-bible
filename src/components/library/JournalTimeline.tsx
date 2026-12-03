import React, { useState } from 'react';
import {
  Trash2,
  HeartHandshake,
  CheckCircle2,
  ArrowRight,
  Search,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import {
  PICKER_BOOK_MAP,
  parseBookIdFromChapter,
  resolvePassageFromReference,
  type BibleBookId,
} from '../../data/bookGroups';
import { StoryIllustration } from '../illustrations/StoryIllustration';
import {
  getTodaysJournalPrompt,
  JOURNAL_TEMPLATES,
  type JournalTemplateId,
} from '../../data/journalPrompts';
import { BookplateCorners, QuillEmblem } from '../ui/HandcraftedOrnaments';

export const JournalTimeline: React.FC = () => {
  const {
    journalEntries,
    togglePrayerAnswered,
    deleteJournalEntry,
    navigateToPassage,
    openJournalSheet,
    currentChapterId,
    preferences,
  } = useStudyStore();

  const [filterMode, setFilterMode] = useState<'all' | 'prayer' | 'answered' | string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fontClass = preferences.isDyslexicFont ? 'font-dyslexic' : 'font-sans';

  const curBookId = parseBookIdFromChapter(currentChapterId || 'GEN-1');
  const curChapNum = (currentChapterId || 'GEN-1').split('-')[1] || '1';
  const curBookTitle = PICKER_BOOK_MAP[curBookId]?.title || 'Genesis';
  const todaysPrompt = getTodaysJournalPrompt();

  const openStarter = (templateId: JournalTemplateId, promptText?: string) => {
    openJournalSheet({
      verseRef: `${curBookTitle} ${curChapNum}:1`,
      bookId: curBookId,
      snapshotText: `Reflecting on ${curBookTitle} ${curChapNum}.`,
      illustrationId: 'ill-creation',
      initialTemplate: templateId,
      initialPrompt: promptText,
    });
  };

  const prayerCount = journalEntries.filter((e) => e.linkedToPrayerList).length;
  const answeredCount = journalEntries.filter(
    (e) => e.linkedToPrayerList && e.prayerAnswered
  ).length;

  const filteredEntries = journalEntries.filter((entry) => {
    const matchesMode =
      filterMode === 'all'
        ? true
        : filterMode === 'prayer'
          ? entry.linkedToPrayerList
          : filterMode === 'answered'
            ? entry.linkedToPrayerList && entry.prayerAnswered
            : entry.bookId === filterMode || entry.reactionTags.includes(filterMode);

    if (!matchesMode) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      entry.userReflectionText.toLowerCase().includes(q) ||
      entry.verseReference.toLowerCase().includes(q) ||
      entry.reactionTags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const bookFilters = Array.from(new Set(journalEntries.map((e) => e.bookId))).map((bId) => ({
    id: bId,
    label: PICKER_BOOK_MAP[bId as BibleBookId]?.title || bId,
  }));

  const handleJump = (ref: string, fallbackBookId?: string) => {
    const resolved = resolvePassageFromReference(ref);
    const finalChapId =
      resolved.chapterId.startsWith('GEN-') &&
      !ref.toLowerCase().includes('genesis') &&
      fallbackBookId
        ? `${fallbackBookId}-${resolved.chapterId.split('-')[1]}`
        : resolved.chapterId;
    navigateToPassage(finalChapId, resolved.verseNumber);
  };

  return (
    <div className={`space-y-5 ${fontClass}`}>
      {/* 1. Daily Guided Reflection Prompt Card */}
      <div className="relative rounded-[4px] bg-gradient-to-br from-[#1F2F25] via-[#273B2E] to-[#1D2B22] text-[#FBF8F1] border border-[#C89B54]/55 p-4 sm:p-5 shadow-[0_2px_0_rgba(196,182,158,0.5)]">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-[0.625rem] uppercase tracking-[0.2em] text-[#E4C28D] font-semibold">
            <Sparkles className="w-3 h-3" />
            Today’s Reflection Prompt
          </span>
          <QuillEmblem className="w-4 h-4 text-[#E4C28D]/80" />
        </div>
        <p className="font-serif italic text-sm sm:text-[15.5px] text-[#FBF8F1] leading-relaxed">
          “{todaysPrompt}”
        </p>
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => openStarter('freeform', todaysPrompt)}
            className="px-3.5 py-2 rounded-[3px] bg-[#E4C28D] hover:bg-[#D7B176] text-[#1E1B18] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Write on this prompt</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <span className="text-[0.6875rem] text-[#C5D1C8]">
            {journalEntries.length} saved · {answeredCount} answered prayers
          </span>
        </div>
      </div>

      {/* 2. Guided 1-Tap Notebook Templates */}
      <div>
        <div className="text-[0.625rem] uppercase tracking-[0.18em] font-semibold text-[#8C867B] mb-2 px-0.5">
          Start With a Format
        </div>
        <div className="grid grid-cols-2 gap-2">
          {JOURNAL_TEMPLATES.filter((t) => t.id !== 'freeform').map((tpl) => (
            <button
              key={tpl.id}
              onClick={() => openStarter(tpl.id)}
              className="text-left p-3 artisan-card hover:bg-[#F2EAD9] transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-serif font-semibold text-xs sm:text-sm text-[#24221E] group-hover:text-[#8B3A2B]">
                  {tpl.label}
                </span>
                <ArrowRight className="w-3 h-3 text-[#8C867B] group-hover:text-[#8B3A2B] shrink-0" />
              </div>
              <p className="text-[0.65rem] text-[#666158] mt-0.5 line-clamp-1">
                {tpl.subtitle}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Search & Filter Bar (when entries exist) */}
      {journalEntries.length > 0 && (
        <div className="space-y-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#8C867B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes, verses, or mood tags..."
              className="w-full pl-8 pr-3 py-2 rounded-[4px] bg-[#FAF7F2] border border-[#D8CCB6] text-xs text-[#24221E] placeholder-[#8C867B] focus:outline-none focus:border-[#8B3A2B]"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {[
              { id: 'all', label: `All (${journalEntries.length})` },
              { id: 'prayer', label: `Prayers (${prayerCount})` },
              { id: 'answered', label: `Answered (${answeredCount})` },
              ...bookFilters,
            ].map((pill) => (
              <button
                key={pill.id}
                onClick={() => setFilterMode(pill.id)}
                className={`px-3 py-1 rounded-[3px] text-xs font-medium whitespace-nowrap border transition-all cursor-pointer ${
                  filterMode === pill.id
                    ? 'bg-[#24221E] text-[#FBF8F1] border-[#24221E]'
                    : 'bg-[#F3EFE6] text-[#5C5852] border-[#D8CCB6] hover:bg-[#EBE5DA]'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Answered Prayers Celebration Banner */}
      {(filterMode === 'prayer' || filterMode === 'answered') && answeredCount > 0 && (
        <div className="relative artisan-card illuminated-frame p-3.5 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#3F6349] shrink-0" />
          <div className="text-xs text-[#24221E]">
            <span className="font-serif font-bold">
              {answeredCount} Answered {answeredCount === 1 ? 'Prayer' : 'Prayers'}
            </span>{' '}
            — Look back and remember God’s faithfulness.
          </div>
        </div>
      )}

      {/* 4. Ruled Notebook Timeline */}
      {filteredEntries.length === 0 ? (
        <div className="relative artisan-card illuminated-frame p-6 text-center">
          <BookplateCorners />
          <QuillEmblem className="w-7 h-7 text-[#8B3A2B]/70 mx-auto mb-2" />
          <h4 className="text-sm font-serif font-bold text-[#24221E]">
            {journalEntries.length === 0
              ? 'Your notebook is ready for its first page'
              : 'No entries match your search or filter'}
          </h4>
          <p className="text-xs text-[#666158] mt-1 max-w-xs mx-auto leading-relaxed">
            Tap any template above—like <span className="font-semibold">S.O.A.P. Study</span> or{' '}
            <span className="font-semibold">Prayer Request</span>—or tap “Reflect in Journal” while reading.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEntries.map((entry) => (
            <article
              key={entry.id}
              className="relative artisan-card border-l-4 border-l-[#8B3A2B]/70 p-4 space-y-3"
            >
              {/* Top Meta Row */}
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-dashed border-[#D8CCB6]">
                <span className="text-[0.6875rem] font-serif italic text-[#666158]">
                  {new Date(entry.createdAt).toLocaleDateString(undefined, {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>

                <div className="flex items-center gap-1.5">
                  {entry.linkedToPrayerList && (
                    <button
                      onClick={() => togglePrayerAnswered(entry.id)}
                      className={`text-[0.625rem] font-semibold px-2.5 py-0.5 rounded-[3px] border flex items-center gap-1 transition-all cursor-pointer ${
                        entry.prayerAnswered
                          ? 'bg-[#EBF2ED] border-[#5A7D63] text-[#285842]'
                          : 'bg-[#FAECE5] border-[#D8A894] text-[#8B3A2B] hover:bg-[#F5E0D5]'
                      }`}
                      title="Toggle answered prayer status"
                    >
                      {entry.prayerAnswered ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-[#3F6349]" />
                          <span>Answered Prayer</span>
                        </>
                      ) : (
                        <>
                          <HeartHandshake className="w-3 h-3" />
                          <span>Mark Answered</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    onClick={() => deleteJournalEntry(entry.id)}
                    className="p-1 text-[#96938B] hover:text-[#8B3A2B] transition-colors cursor-pointer"
                    title="Delete journal entry"
                    aria-label="Delete journal entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Embedded "What I Read" Snapshot Card */}
              <button
                onClick={() => handleJump(entry.verseReference, entry.bookId)}
                className="w-full text-left bg-[#FAF7F2] hover:bg-[#F2EAD9] rounded-[3px] p-2.5 border border-[#E2DACB] flex gap-3 items-center transition-colors group cursor-pointer"
              >
                <div className="w-14 h-14 flex-shrink-0 rounded-[3px] overflow-hidden border border-[#D8CCB6]">
                  <StoryIllustration
                    illustrationId={entry.illustrationId}
                    className="w-full h-full"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-serif font-bold text-[#8B3A2B] inline-flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      {entry.verseReference}
                    </span>
                    <ArrowRight className="w-3 h-3 text-[#8B3A2B] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-[0.6875rem] font-serif italic text-[#5C5852] mt-0.5 line-clamp-2 leading-snug">
                    “{entry.passageSnapshotText}”
                  </p>
                </div>
              </button>

              {/* Ruled Notebook Reflection Body */}
              <div
                className="font-serif text-[#24221E] whitespace-pre-wrap px-2 py-1 rounded-[2px]"
                style={{
                  fontSize: `${Math.max(14, Math.min(preferences.fontSize - 2, 22))}px`,
                  lineHeight: '28px',
                  backgroundImage:
                    'repeating-linear-gradient(transparent, transparent 27px, rgba(214, 203, 184, 0.42) 28px)',
                }}
              >
                {entry.userReflectionText}
              </div>

              {/* Mood / Format Ink Stamps */}
              {entry.reactionTags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {entry.reactionTags.map((tag) => (
                    <span
                      key={tag}
                      className="ink-stamp text-[0.6rem] font-semibold uppercase px-2 py-0.5 text-[#666158]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
