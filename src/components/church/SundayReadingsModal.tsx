import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, BookOpen, Check, Moon, Share2, Sun, X } from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import {
  getSeasonalDefaultReadingSet,
  SUNDAY_LECTIONARY_SETS,
} from '../../data/sundayReadings';
import { shareWithNativeFallback } from '../../native/capacitorBridge';
import { HandUnderline, OliveSprigDivider } from '../ui/HandcraftedOrnaments';

interface SundayReadingsModalProps {
  open: boolean;
  onClose: () => void;
}

export const SundayReadingsModal: React.FC<SundayReadingsModalProps> = ({ open, onClose }) => {
  const { navigateToPassage, preferences, updatePreferences } = useStudyStore();
  const [selectedSetId, setSelectedSetId] = useState<string>(
    () => getSeasonalDefaultReadingSet().id
  );
  const [shareCopied, setShareCopied] = useState(false);

  if (!open) return null;

  const activeSet =
    SUNDAY_LECTIONARY_SETS.find((s) => s.id === selectedSetId) ?? SUNDAY_LECTIONARY_SETS[0];

  const handleShareSundaySheet = async () => {
    const lines = [
      `Bituin Weekly Worship Readings — ${activeSet.title} (${activeSet.seasonLabel})`,
      ...activeSet.readings.map((r, i) => {
        const refrain = r.psalmRefrain ? `\n   Refrain: "${r.psalmRefrain}"` : '';
        return `${i + 1}. ${r.partLabel}: ${r.reference}${refrain}`;
      }),
    ];
    const gospel = activeSet.readings[activeSet.readings.length - 1];
    const gospelLink =
      typeof window !== 'undefined' && gospel
        ? `${window.location.origin}${window.location.pathname}?read=${gospel.chapterId}:${gospel.verseStart}`
        : undefined;
    const res = await shareWithNativeFallback({
      title: `Bituin Worship Readings · ${activeSet.title}`,
      text: lines.join('\n'),
      url: gospelLink,
    });
    if (res === 'copied' || res === 'shared') {
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2200);
    }
  };

  const content = (
    <div
      className="fixed inset-0 z-[70] bg-[#FBF8F1] text-[#24221E] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Weekly Worship Readings"
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-20 bg-[#FBF8F1]/95 backdrop-blur-sm border-b border-[#E2DACB]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 min-h-[3.25rem] py-2 flex items-center justify-between gap-2">
          <div className="text-[0.6875rem] sm:text-xs font-serif font-semibold text-[#8B3A2B] uppercase tracking-[0.14em] truncate min-w-0">
            Weekly Worship Readings
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handleShareSundaySheet}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border border-[#D8CCB6] bg-[#F4EFE4] text-[0.6875rem] font-semibold text-[#24221E] cursor-pointer"
              title="Share worship readings with your church or study group"
            >
              {shareCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#285842]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#8B3A2B]" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>

            <button
              onClick={() =>
                updatePreferences({
                  sanctuaryMode: !preferences.sanctuaryMode,
                  highContrast: !preferences.sanctuaryMode ? false : preferences.highContrast,
                })
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border border-[#D8CCB6] bg-[#F4EFE4] text-[0.6875rem] font-semibold text-[#24221E] cursor-pointer"
              title="Toggle low-glare Sanctuary Mode for dark churches"
            >
              {preferences.sanctuaryMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#E0A86E]" />
                  <span>Daylight</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#8B3A2B]" />
                  <span className="hidden sm:inline">Sanctuary Mode</span>
                  <span className="sm:hidden">Sanctuary</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full border border-[#DDD3C1] bg-[#FAF7F2] text-[#666158] hover:text-[#24221E] cursor-pointer"
              aria-label="Close Sunday readings"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-5 sm:px-8 pt-6 pb-24">
        <header className="mb-5">
          <div className="text-[0.625rem] uppercase tracking-[0.22em] text-[#8B3A2B] font-semibold">
            {activeSet.seasonLabel}
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#24221E] mt-1">
            {activeSet.title}
          </h1>
          <HandUnderline className="mt-1 mb-2" />
          <p className="text-xs sm:text-sm font-serif italic text-[#5C5852]">
            {activeSet.subtitle}
          </p>
        </header>

        {/* Season / Lectionary Switcher */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 mb-5 no-scrollbar">
          {SUNDAY_LECTIONARY_SETS.map((set) => {
            const active = set.id === activeSet.id;
            return (
              <button
                key={set.id}
                onClick={() => setSelectedSetId(set.id)}
                className={`shrink-0 px-3 py-1.5 rounded-[3px] text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#24221E] text-[#FBF8F1] border-[#24221E]'
                    : 'bg-[#F4EFE4] text-[#4A463F] border-[#D8CCB6] hover:bg-[#EAE3D4]'
                }`}
              >
                {set.seasonLabel.split('·')[0].trim()}
              </button>
            );
          })}
        </div>

        {/* 4-Part Service & Mass Readings */}
        <div className="space-y-3.5">
          {activeSet.readings.map((item, idx) => (
            <button
              key={item.partLabel}
              onClick={() => {
                onClose();
                navigateToPassage(item.chapterId, item.verseStart);
              }}
              className="w-full text-left artisan-card p-4 hover:bg-[#F2EAD9] transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="ink-stamp px-2 py-0.5 text-[0.6rem] uppercase font-semibold text-[#8B3A2B]">
                  {idx + 1}. {item.partLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B3A2B]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Open</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>

              <h3 className="text-lg font-serif font-bold text-[#24221E] group-hover:text-[#8B3A2B] mt-1">
                {item.reference}
              </h3>

              {item.psalmRefrain && (
                <div className="mt-1.5 px-3 py-1.5 rounded-[3px] bg-[#EBF2ED] border border-[#C3D6C8] text-xs font-serif italic text-[#285842]">
                  Refrain: “{item.psalmRefrain}”
                </div>
              )}

              <p className="text-xs text-[#5C5852] mt-2 leading-relaxed">{item.summary}</p>
            </button>
          ))}
        </div>

        <OliveSprigDivider />

        <p className="text-center text-xs font-serif italic text-[#666158]">
          Tip: Tap <strong>Sanctuary Mode</strong> in the top bar for a low-glare screen during
          quiet Sabbath or Sunday services.
        </p>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};
