import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  Check,
  Compass,
  Languages,
  Layers,
  Link2,
  MessageCircle,
  PenLine,
  Sparkles,
  X,
} from 'lucide-react';
import type { ChapterData } from '../../types/bible';
import { useStudyStore } from '../../store/useStudyStore';
import { getChapterDeepDive, getChapterWordStudies } from '../../data/chapterDeepDives';
import { getDeepContextForVerse } from '../../data/crossReferences';
import { resolvePassageFromReference } from '../../data/bookGroups';
import { HandUnderline } from '../ui/HandcraftedOrnaments';

interface ChapterDeepDiveModalProps {
  open: boolean;
  onClose: () => void;
  chapter: ChapterData;
  initialTab?: 'guide' | 'words';
  illustrationId: string;
}

export const ChapterDeepDiveModal: React.FC<ChapterDeepDiveModalProps> = ({
  open,
  onClose,
  chapter,
  initialTab = 'guide',
  illustrationId,
}) => {
  const {
    navigateToPassage,
    openEntitySheet,
    openJournalSheet,
    addFlashcard,
    isSelahPlus,
    openSelahPlusModal,
  } = useStudyStore();

  const [activeTab, setActiveTab] = useState<'guide' | 'words'>(initialTab);
  const [savedWordIds, setSavedWordIds] = useState<Record<string, boolean>>({});

  const deepDive = useMemo(() => getChapterDeepDive(chapter), [chapter]);
  const wordStudies = useMemo(() => getChapterWordStudies(chapter), [chapter]);
  const chapterCrossRefs = useMemo(() => {
    const seen = new Set<string>();
    const refs: Array<{ verseId: string; verseRef: string; connectionNote: string }> = [];
    const prefix = `${chapter.bookId}-${chapter.chapterNumber}`;
    for (const v of chapter.verses.slice(0, 10)) {
      const ctx = getDeepContextForVerse(`${prefix}:${v.verseNumber}`);
      for (const r of ctx.crossReferences) {
        if (seen.has(r.verseId)) continue;
        seen.add(r.verseId);
        refs.push(r);
        if (refs.length >= 4) return refs;
      }
    }
    return refs;
  }, [chapter]);

  if (!open) return null;

  const passageTitle = `${chapter.bookName} ${chapter.chapterNumber}`;

  const handleJumpRef = (ref: string) => {
    const resolved = resolvePassageFromReference(ref);
    if (resolved) {
      onClose();
      navigateToPassage(resolved.chapterId, resolved.verseNumber);
    }
  };

  const content = (
    <div
      className="fixed inset-0 z-[70] bg-[#FBF8F1] text-[#24221E] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${passageTitle} Deep Dive`}
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-20 bg-[#FBF8F1]/95 backdrop-blur-sm border-b border-[#E2DACB]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-13 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-serif font-semibold text-[#8B3A2B] uppercase tracking-[0.16em]">
            <Compass className="w-3.5 h-3.5" />
            <span>Deep Dive · {passageTitle}</span>
          </div>

          <div className="flex items-center gap-2">
            {!isSelahPlus && (
              <button
                onClick={() => openSelahPlusModal('general')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-[0.6875rem] font-semibold text-[#8B3A2B] cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>Selah+</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full border border-[#DDD3C1] bg-[#FAF7F2] text-[#666158] hover:text-[#24221E] cursor-pointer"
              aria-label="Close deep dive"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-5 sm:px-8 pt-6 pb-24 space-y-6">
        <header>
          <div className="text-[0.625rem] uppercase tracking-[0.22em] text-[#8B3A2B] font-semibold">
            Chapter Study &amp; Original Words
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#24221E] mt-1">
            {passageTitle}
          </h1>
          <HandUnderline className="mt-1 mb-2" />
          <p className="text-xs sm:text-sm font-serif italic text-[#5C5852]">
            {chapter.subtitle}
          </p>
        </header>

        {/* 2-Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F4EFE4] border border-[#DDD3C1]">
          <button
            onClick={() => setActiveTab('guide')}
            className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'guide'
                ? 'bg-[#24221E] text-[#FBF8F1]'
                : 'text-[#5C5852] hover:text-[#24221E]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Chapter Study Guide</span>
          </button>

          <button
            onClick={() => setActiveTab('words')}
            className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'words'
                ? 'bg-[#24221E] text-[#FBF8F1]'
                : 'text-[#5C5852] hover:text-[#24221E]'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>Original Words ({wordStudies.length})</span>
          </button>
        </div>

        {activeTab === 'guide' ? (
          <div className="space-y-5">
            {/* 1. Background & Author */}
            <section className="artisan-card p-4 sm:p-5 space-y-2">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B3A2B]">
                1. Author, Audience &amp; Setting
              </div>
              <p className="text-sm text-[#3B3935] leading-relaxed">
                {deepDive.authorAndSetting}
              </p>
            </section>

            {/* 2. Chapter Flow / Outline */}
            <section className="artisan-card p-4 sm:p-5 space-y-3">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
                2. Chapter Outline
              </div>
              <div className="space-y-2.5">
                {deepDive.outline.map((step) => (
                  <div
                    key={step.range}
                    className="p-3 rounded-lg bg-[#F4EFE4] border border-[#E2DACB]"
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded bg-[#EBF2ED] text-[#285842] text-[0.6875rem] font-bold">
                        {step.range}
                      </span>
                      <span className="font-serif font-semibold text-sm text-[#24221E]">
                        {step.heading}
                      </span>
                    </div>
                    <p className="text-xs text-[#5B564D] mt-1 leading-relaxed">
                      {step.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Key Themes */}
            <section className="space-y-2">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#7A746A]">
                3. Key Themes
              </div>
              <div className="flex flex-wrap gap-2">
                {deepDive.keyThemes.map((theme) => (
                  <span
                    key={theme}
                    className="px-3 py-1 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-xs font-semibold text-[#8B3A2B]"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </section>

            {/* 4. Discussion & Reflection Questions */}
            <section className="artisan-card p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B3A2B]">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>4. Reflect &amp; Discuss</span>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    openJournalSheet({
                      verseRef: passageTitle,
                      bookId: chapter.bookId,
                      snapshotText: deepDive.discussionQuestions[0] || chapter.subtitle,
                      illustrationId,
                    });
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#24221E] text-[#FBF8F1] text-[0.6875rem] font-semibold cursor-pointer"
                >
                  <PenLine className="w-3 h-3 text-[#E4C28D]" />
                  <span>Journal</span>
                </button>
              </div>
              <ul className="space-y-2 text-sm text-[#3B3935]">
                {deepDive.discussionQuestions.map((q, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-lg bg-[#F4EFE4] border border-[#E2DACB] leading-relaxed"
                  >
                    {q}
                  </li>
                ))}
              </ul>
            </section>

            {/* 5. Connected Passages (Cross-References) */}
            {chapterCrossRefs.length > 0 && (
              <section className="artisan-card p-4 sm:p-5 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
                  <Link2 className="w-3.5 h-3.5" />
                  <span>5. Connected Passages</span>
                </div>
                <div className="space-y-2">
                  {chapterCrossRefs.map((ref) => (
                    <button
                      key={ref.verseId}
                      onClick={() => handleJumpRef(ref.verseRef)}
                      className="w-full text-left p-3 rounded-lg bg-[#F4EFE4] hover:bg-[#EAE3D5] border border-[#E2DACB] transition-colors cursor-pointer space-y-1"
                    >
                      <div className="text-xs font-bold text-[#285842]">
                        {ref.verseRef} →
                      </div>
                      <p className="text-xs text-[#3B3935] leading-relaxed">
                        {ref.connectionNote}
                      </p>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {wordStudies.length === 0 ? (
              <div className="artisan-card p-5 text-center text-sm text-[#5C5852]">
                No linked original-language terms found for this chapter yet—try tapping any verse
                for plain-English notes.
              </div>
            ) : (
              wordStudies.map((entity) => {
                const isSaved = Boolean(savedWordIds[entity.id]);
                return (
                  <article key={entity.id} className="artisan-card p-4 sm:p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-serif font-bold text-[#24221E]">
                          {entity.title}
                        </h3>
                        {entity.originalLanguageTerm && (
                          <div className="text-sm font-medium text-[#285842] font-hebrew mt-0.5">
                            {entity.originalLanguageTerm}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        {entity.strongsNumber && (
                          <span className="px-2 py-0.5 rounded bg-[#F3E9D2] border border-[#D6CCBA] text-[0.625rem] font-mono font-bold text-[#8B3A2B]">
                            {entity.strongsNumber}
                          </span>
                        )}
                        {entity.frequencyCount && (
                          <span className="text-[0.625rem] text-[#7A746A]">
                            {entity.frequencyCount}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-[#3B3935] leading-relaxed">
                      {entity.shortDefinition}
                    </p>

                    {entity.theologicalInsight && (
                      <div className="p-3 rounded-lg bg-[#F4EFE4] border border-[#E2DACB] text-xs text-[#4A463F] leading-relaxed">
                        {entity.theologicalInsight}
                      </div>
                    )}

                    {entity.relatedVerseRefs && entity.relatedVerseRefs.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="text-[0.625rem] font-bold uppercase tracking-[0.14em] text-[#7A746A]">
                          Where Else It Appears
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {entity.relatedVerseRefs.map((ref) => (
                            <button
                              key={ref}
                              onClick={() => handleJumpRef(ref)}
                              className="px-2.5 py-1 rounded bg-[#EBF2ED] border border-[#C3D6C8] text-[0.6875rem] font-semibold text-[#285842] hover:bg-[#DFECE3] transition-colors cursor-pointer"
                            >
                              {ref} →
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => {
                          onClose();
                          openEntitySheet(entity.id);
                        }}
                        className="px-3 py-1.5 rounded bg-[#24221E] text-[#FBF8F1] text-xs font-semibold cursor-pointer"
                      >
                        Full Word Note
                      </button>
                      <button
                        onClick={() => {
                          const ok = addFlashcard(
                            entity.relatedVerseRefs?.[0] || passageTitle,
                            entity.shortDefinition,
                            entity.title,
                            entity.theologicalInsight || entity.shortDefinition,
                            entity.originalLanguageTerm
                          );
                          if (ok) {
                            setSavedWordIds((prev) => ({ ...prev, [entity.id]: true }));
                          }
                        }}
                        className="px-3 py-1.5 rounded border border-[#D6CCBA] bg-[#F4EFE4] hover:bg-[#EDE3CE] text-xs font-semibold text-[#24221E] inline-flex items-center gap-1 cursor-pointer"
                      >
                        {isSaved ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#285842]" />
                            <span>Saved Card</span>
                          </>
                        ) : (
                          <>
                            <Layers className="w-3.5 h-3.5 text-[#8B3A2B]" />
                            <span>Save Study Card</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};
