import React from 'react';
import { ArrowRight, BookMarked, BookOpen, Library } from 'lucide-react';
import type { FurtherReadingBundle } from '../../data/deepDiveFurtherReading';

interface DeepDiveFurtherReadingProps {
  bundle: FurtherReadingBundle;
  onJumpChapter: (chapterId: string, verseNumber?: number) => void;
  compact?: boolean;
}

export const DeepDiveFurtherReading: React.FC<DeepDiveFurtherReadingProps> = ({
  bundle,
  onJumpChapter,
  compact = false,
}) => {
  return (
    <div className={compact ? 'space-y-3 pt-1' : 'space-y-4'}>
      {/* Companion Bible Books (In-App Interactive Navigation) */}
      {bundle.companionBooks.length > 0 && (
        <section className={`artisan-card ${compact ? 'p-3.5' : 'p-4 sm:p-5'} space-y-2.5 border-l-4 border-l-[#285842]`}>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>Read More for Context · Companion Books</span>
            </div>
            <p className="text-[11px] text-[#5C5852] mt-0.5 leading-snug">
              Tap any passage below to read the surrounding Scripture that illuminates this moment.
            </p>
          </div>

          <div className="space-y-2">
            {bundle.companionBooks.map((item) => (
              <button
                key={`${item.chapterId}-${item.refLabel}`}
                type="button"
                onClick={() => onJumpChapter(item.chapterId, item.verseNumber)}
                className="w-full text-left p-3 rounded-lg bg-[#F4EFE4] hover:bg-[#EAE3D5] border border-[#E2DACB] transition-colors cursor-pointer space-y-1 group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif font-bold text-xs sm:text-sm text-[#285842]">
                    {item.refLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8B3A2B] group-hover:translate-x-0.5 transition-transform shrink-0">
                    <span>Open in Bible</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
                <p className="text-xs text-[#3B3935] leading-relaxed">
                  {item.reason}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Optional Go Deeper · Primary Historical Sources & Background Scholarship */}
      {bundle.goDeeperBooks.length > 0 && (
        <section className={`artisan-card ${compact ? 'p-3.5' : 'p-4 sm:p-5'} space-y-2.5 border-l-4 border-l-[#B8863B]`}>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B6224]">
              <Library className="w-3.5 h-3.5 shrink-0" />
              <span>Go Deeper · Historical &amp; Reference Books</span>
            </div>
            <p className="text-[11px] text-[#5C5852] mt-0.5 leading-snug">
              Verified ancient historical sources and scholarly background works for further study.
            </p>
          </div>

          <div className="space-y-2">
            {bundle.goDeeperBooks.map((book) => (
              <div
                key={book.title}
                className="p-3 rounded-lg bg-[#FAF7F2] border border-[#E2DACB] space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="inline-flex items-center gap-1.5 font-serif font-bold text-xs sm:text-sm text-[#24221E]">
                    <BookMarked className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0" />
                    <span>{book.title}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-[10px] font-semibold text-[#8B6224]">
                    {book.type}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-[#6F6B64]">
                  by {book.author}
                </div>
                <p className="text-xs text-[#3B3935] leading-relaxed">
                  {book.note}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
