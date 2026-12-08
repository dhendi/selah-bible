import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Check, Columns2, Share2, Sparkles } from 'lucide-react';
import {
  GOSPEL_HARMONY_EVENTS,
  type GospelParallelAccount,
} from '../../data/gospelHarmony';
import { useChapterData } from '../../data/bookLoader';
import { useStudyStore } from '../../store/useStudyStore';
import { shareWithNativeFallback } from '../../native/capacitorBridge';
import { GeoTimelinePills } from './GeoTimelinePills';

const GOSPEL_BADGE_COLORS: Record<GospelParallelAccount['gospel'], string> = {
  Matthew: 'bg-[#F3E9D2] text-[#8B3A2B] border-[#D6CCBA]',
  Mark: 'bg-[#EBF2ED] text-[#285842] border-[#C3D6C8]',
  Luke: 'bg-[#EEF2F7] text-[#35537A] border-[#C8D4E4]',
  John: 'bg-[#F5ECF4] text-[#6B4E71] border-[#DBC9DF]',
};

const GospelColumnCard: React.FC<{
  account: GospelParallelAccount;
  onOpenReader: (chapterId: string, verseNumber: number) => void;
}> = ({ account, onOpenReader }) => {
  const { chapterData, isLoading } = useChapterData(account.chapterId);

  const excerptVerses =
    chapterData?.verses.filter(
      (v) => v.verseNumber >= account.startVerse && v.verseNumber <= account.endVerse
    ) ?? [];

  return (
    <article className="rounded-2xl border border-[#E2DACB] bg-[#FAF7F2] p-4 flex flex-col justify-between space-y-3">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-full border text-[0.6875rem] font-bold uppercase tracking-wider ${
              GOSPEL_BADGE_COLORS[account.gospel]
            }`}
          >
            {account.gospel}
          </span>
          <button
            type="button"
            onClick={() => onOpenReader(account.chapterId, account.startVerse)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B3A2B] hover:underline cursor-pointer"
          >
            <BookOpen className="w-3 h-3" />
            <span>{account.refLabel}</span>
          </button>
        </div>

        {/* Unique eyewitness angle */}
        <div className="rounded-xl bg-[#F4EFE4] border border-[#E2DACB] p-2.5 text-xs text-[#3B3935] leading-relaxed">
          <span className="font-bold text-[#8B3A2B]">Unique detail: </span>
          {account.uniqueDetail}
        </div>

        {/* Actual Scripture verses */}
        <div className="max-h-56 overflow-y-auto pr-1 space-y-1.5 font-serif text-xs sm:text-[13px] text-[#24221E] leading-relaxed">
          {isLoading && excerptVerses.length === 0 ? (
            <p className="italic text-[#76746E]">Loading {account.refLabel}…</p>
          ) : (
            excerptVerses.map((v) => (
              <p key={v.verseNumber}>
                <sup className="font-sans font-bold text-[#8B3A2B] mr-1">{v.verseNumber}</sup>
                {v.text}
              </p>
            ))
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onOpenReader(account.chapterId, account.startVerse)}
        className="w-full py-1.5 rounded-lg border border-[#D8CCB6] bg-white hover:bg-[#F3EDE0] text-xs font-semibold text-[#24221E] cursor-pointer"
      >
        Read Full Chapter ({account.refLabel}) →
      </button>
    </article>
  );
};

export const GospelHarmonyView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { navigateToPassage } = useStudyStore();
  const [selectedEventId, setSelectedEventId] = useState(GOSPEL_HARMONY_EVENTS[0].id);
  const [sharedSheet, setSharedSheet] = useState(false);
  const activeEvent =
    GOSPEL_HARMONY_EVENTS.find((e) => e.id === selectedEventId) ?? GOSPEL_HARMONY_EVENTS[0];

  const handleShareHarmonySheet = async () => {
    const lines = [
      `Bituin 4-Gospel Group Study · ${activeEvent.title} (${activeEvent.era})`,
      activeEvent.synthesisNote,
      activeEvent.accounts
        .map((a) => `${a.gospel} (${a.refLabel}): ${a.uniqueDetail}`)
        .join('\n'),
      'Group Question: What unique detail from one Gospel stood out most to you today, and why?',
    ];
    await shareWithNativeFallback({
      title: `4-Gospel Study · ${activeEvent.title}`,
      text: lines.join('\n\n'),
    });
    setSharedSheet(true);
    window.setTimeout(() => setSharedSheet(false), 2400);
  };

  return (
    <div className="space-y-4 pb-6">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B3A2B] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Explore</span>
        </button>
        <div className="inline-flex items-center gap-1 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
          <Columns2 className="w-3.5 h-3.5" />
          <span>4-Gospel Harmony</span>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E2DACB] bg-[#FAF7F2] p-4 space-y-2">
        <h2 className="text-lg sm:text-xl font-serif font-bold text-[#24221E]">
          Compare Matthew, Mark, Luke &amp; John
        </h2>
        <p className="text-xs text-[#6F6B64] leading-relaxed">
          Select any shared event in Jesus’ life to read the parallel Gospel passages side by side and spot what each eyewitness emphasizes.
        </p>

        {/* Event Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-1 no-scrollbar">
          {GOSPEL_HARMONY_EVENTS.map((ev) => {
            const active = ev.id === activeEvent.id;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEventId(ev.id)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#24221E] text-[#FBF8F1]'
                    : 'bg-[#EFE8DA] text-[#5C5852] hover:bg-[#E4DAC7]'
                }`}
              >
                {ev.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Synthesis Banner */}
      <div className="rounded-2xl border-l-4 border-l-[#8B3A2B] bg-[#F3E9D2]/55 border border-[#E2DACB] p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-serif font-bold text-[#24221E]">
            {activeEvent.title}
          </h3>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8B3A2B]">
              <Sparkles className="w-3 h-3" />
              <span>{activeEvent.era}</span>
            </span>
            <button
              type="button"
              onClick={handleShareHarmonySheet}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#D8CCB6] hover:bg-[#FAF7F2] text-[11px] font-semibold text-[#285842] cursor-pointer"
            >
              {sharedSheet ? <Check className="w-3 h-3" /> : <Share2 className="w-3 h-3" />}
              <span>{sharedSheet ? 'Copied!' : 'Group Sheet'}</span>
            </button>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-[#3B3935] leading-relaxed">
          {activeEvent.synthesisNote}
        </p>
        <GeoTimelinePills
          bookId={activeEvent.accounts[0]?.bookId || 'MAT'}
          chapterId={activeEvent.accounts[0]?.chapterId || 'MAT-3'}
          title={activeEvent.title}
          text={activeEvent.synthesisNote}
        />
      </div>

      {/* Side-by-Side Gospel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {activeEvent.accounts.map((acct) => (
          <GospelColumnCard
            key={`${activeEvent.id}-${acct.bookId}`}
            account={acct}
            onOpenReader={(cid, vNum) => navigateToPassage(cid, vNum)}
          />
        ))}
      </div>
    </div>
  );
};
