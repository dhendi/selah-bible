import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  Check,
  Compass,
  Landmark,
  Languages,
  Layers,
  Link2,
  ListTree,
  MessageCircle,
  PenLine,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { BibleStory, ChapterData } from '../../types/bible';
import { useStudyStore } from '../../store/useStudyStore';
import {
  getChapterDeepDive,
  getChapterWordStudies,
  getStoryDeepDive,
} from '../../data/chapterDeepDives';
import { getDeepContextForVerse } from '../../data/crossReferences';
import { resolvePassageFromReference } from '../../data/bookGroups';
import {
  fetchOrGenerateDeepDive,
  findPreGeneratedDeepDive,
  getCachedDeepDive,
  type DeepDiveKind,
  type DeepDiveResult,
} from '../../services/deepDiveApi';
import { HandUnderline } from '../ui/HandcraftedOrnaments';
import { getFurtherReadingContext } from '../../data/deepDiveFurtherReading';
import { buildLocalDeepDiveMarkdown } from '../../data/localDeepDiveFallback';
import { DeepDiveFurtherReading } from './DeepDiveFurtherReading';
import { DeepDiveMarkdown } from './DeepDiveMarkdown';
import { VerseAiQaPanel } from './VerseAiQaPanel';

interface ChapterDeepDiveModalProps {
  open: boolean;
  onClose: () => void;
  chapter?: ChapterData;
  story?: BibleStory;
  initialTab?: 'study' | 'guide' | 'outline' | 'words';
  illustrationId: string;
}

type ModalTab = 'study' | 'outline' | 'words';

function normalizeInitialTab(tab?: ChapterDeepDiveModalProps['initialTab']): ModalTab {
  if (tab === 'words') return 'words';
  if (tab === 'outline') return 'outline';
  return 'study';
}

interface DeepDiveBodyProps {
  onClose: () => void;
  chapter?: ChapterData;
  story?: BibleStory;
  initialTab?: ChapterDeepDiveModalProps['initialTab'];
  illustrationId: string;
  cacheKey: string;
  kind: DeepDiveKind;
  title: string;
  subtitle: string;
  scriptureRange: string;
  summaryText: string;
  passageText: string;
  bookId: string;
}

const DeepDiveBody: React.FC<DeepDiveBodyProps> = ({
  onClose,
  chapter,
  story,
  initialTab,
  illustrationId,
  cacheKey,
  kind,
  title,
  subtitle,
  scriptureRange,
  summaryText,
  passageText,
  bookId,
}) => {
  const {
    navigateToPassage,
    openEntitySheet,
    openJournalSheet,
    addFlashcard,
    isSelahPlus,
    openSelahPlusModal,
  } = useStudyStore();

  const [activeTab, setActiveTab] = useState<ModalTab>(() => normalizeInitialTab(initialTab));
  const [savedWordIds, setSavedWordIds] = useState<Record<string, boolean>>({});
  const [aiStudy, setAiStudy] = useState<DeepDiveResult | null>(() =>
    getCachedDeepDive(cacheKey)
  );
  const [loadingAi, setLoadingAi] = useState<boolean>(() => !getCachedDeepDive(cacheKey));
  const [aiError, setAiError] = useState<string | null>(null);

  const deepDive = useMemo(() => {
    if (story) return getStoryDeepDive(story);
    if (chapter) return getChapterDeepDive(chapter);
    return null;
  }, [story, chapter]);

  const wordStudies = useMemo(
    () => (chapter ? getChapterWordStudies(chapter) : []),
    [chapter]
  );

  const furtherReading = useMemo(
    () =>
      getFurtherReadingContext({
        bookId,
        chapterId:
          story?.primaryChapterId ||
          (chapter ? `${chapter.bookId}-${chapter.chapterNumber}` : undefined),
        story,
      }),
    [bookId, story, chapter]
  );

  const chapterCrossRefs = useMemo(() => {
    if (!chapter) return [];
    const seen = new Set<string>();
    const refs: Array<{ verseId: string; verseRef: string; connectionNote: string }> = [];
    const prefix = `${chapter.bookId}-${chapter.chapterNumber}`;
    for (const v of chapter.verses.slice(0, 12)) {
      const ctx = getDeepContextForVerse(`${prefix}:${v.verseNumber}`);
      for (const r of ctx.crossReferences) {
        if (seen.has(r.verseId)) continue;
        seen.add(r.verseId);
        refs.push(r);
        if (refs.length >= 6) return refs;
      }
    }
    return refs;
  }, [chapter]);

  const fallbackMarkdown = useMemo(
    () =>
      buildLocalDeepDiveMarkdown({
        kind,
        title,
        scriptureRange,
        bookId,
        chapter,
        story,
      }),
    [kind, title, scriptureRange, bookId, chapter, story]
  );

  useEffect(() => {
    if (aiStudy) return;
    let cancelled = false;
    findPreGeneratedDeepDive(kind, cacheKey)
      .then((hit) => {
        if (cancelled) return;
        if (hit) {
          setAiStudy(hit);
          setAiError(null);
          return;
        }
        setAiStudy({
          cacheKey,
          kind,
          title,
          markdown: fallbackMarkdown,
          cached: false,
          createdAt: new Date().toISOString(),
          fromLocalCache: true,
        });
        setAiError(null);
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingAi(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [aiStudy, cacheKey, kind, title, fallbackMarkdown]);

  const handleRefreshStudy = async () => {
    setLoadingAi(true);
    setAiError(null);
    try {
      const res = await fetchOrGenerateDeepDive({
        cacheKey,
        kind,
        title,
        scriptureRange,
        summary: summaryText,
        passageText,
        forceRefresh: true,
      });
      setAiStudy(res);
    } catch (err) {
      setAiError(
        err instanceof Error ? err.message : 'Unable to refresh the Deep Dive right now.'
      );
    } finally {
      setLoadingAi(false);
    }
  };

  const handleJumpRef = (ref: string) => {
    const resolved = resolvePassageFromReference(ref);
    if (resolved) {
      onClose();
      navigateToPassage(resolved.chapterId, resolved.verseNumber);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#FBF8F1] text-[#24221E] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} Deep Dive`}
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-20 bg-[#FBF8F1]/95 backdrop-blur-sm border-b border-[#E2DACB]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-13 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-serif font-semibold text-[#8B3A2B] uppercase tracking-[0.14em] min-w-0">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Deep Dive · {scriptureRange}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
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

      <div className="max-w-2xl mx-auto px-4 sm:px-8 pt-6 pb-24 space-y-5">
        <header>
          <div className="flex flex-wrap items-center gap-2 text-[0.625rem] uppercase tracking-[0.2em] text-[#8B3A2B] font-semibold">
            <span>{story ? 'Story Historical & Theological Study' : 'Chapter Study & Commentary'}</span>
            <span>·</span>
            <span>{scriptureRange}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#24221E] mt-1 leading-tight">
            {title}
          </h1>
          <HandUnderline className="mt-1 mb-2" />
          <p className="text-xs sm:text-sm font-serif italic text-[#5C5852] leading-relaxed">
            {subtitle}
          </p>
        </header>

        {/* 3-Tab Switcher (Compact labels cleanly fitting 360px phones) */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F4EFE4] border border-[#DDD3C1]">
          <button
            onClick={() => setActiveTab('study')}
            className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'study'
                ? 'bg-[#24221E] text-[#FBF8F1]'
                : 'text-[#5C5852] hover:text-[#24221E]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Full Study</span>
          </button>

          <button
            onClick={() => setActiveTab('outline')}
            className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'outline'
                ? 'bg-[#24221E] text-[#FBF8F1]'
                : 'text-[#5C5852] hover:text-[#24221E]'
            }`}
          >
            <ListTree className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Outline &amp; Refs</span>
          </button>

          <button
            onClick={() => setActiveTab('words')}
            className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'words'
                ? 'bg-[#24221E] text-[#FBF8F1]'
                : 'text-[#5C5852] hover:text-[#24221E]'
            }`}
          >
            <Languages className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Words ({wordStudies.length})</span>
          </button>
        </div>

        {activeTab === 'study' && (
          <div className="space-y-5">
            {/* Status + Refresh Strip */}
            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F4EFE4] border border-[#E2DACB]">
              <div className="flex items-center gap-2 text-[11px] text-[#5C5852]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#285842] shrink-0" />
                <span>
                  {loadingAi
                    ? 'Preparing historical, archaeological & theological study...'
                    : aiStudy
                      ? 'Historical context, accuracy & full commentary ready'
                      : 'Curated study overview'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleRefreshStudy}
                disabled={loadingAi}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8B3A2B] hover:text-[#24221E] disabled:opacity-50 cursor-pointer shrink-0"
                title="Regenerate Deep Dive commentary"
              >
                <RefreshCw className={`w-3 h-3 ${loadingAi ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>

            {loadingAi && !aiStudy && (
              <div className="artisan-card p-5 space-y-3 animate-pulse">
                <div className="h-3 w-48 rounded bg-[#E8DFCE]" />
                <div className="h-3 w-full rounded bg-[#EFE8DA]" />
                <div className="h-3 w-11/12 rounded bg-[#EFE8DA]" />
                <div className="h-3 w-4/5 rounded bg-[#EFE8DA]" />
                <div className="pt-2 h-3 w-52 rounded bg-[#E8DFCE]" />
                <div className="h-3 w-full rounded bg-[#EFE8DA]" />
                <div className="h-3 w-5/6 rounded bg-[#EFE8DA]" />
              </div>
            )}

            {aiError && !aiStudy && (
              <div className="artisan-card p-4 border-l-4 border-l-[#8B3A2B] space-y-2">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#8B3A2B]">
                  Offline / Curated Mode
                </div>
                <p className="text-xs text-[#5C5852] leading-relaxed">
                  {aiError} Showing Selah’s built-in historical &amp; study notes below.
                </p>
                <button
                  type="button"
                  onClick={handleRefreshStudy}
                  className="px-3 py-1.5 rounded-lg bg-[#24221E] text-[#FBF8F1] text-xs font-semibold cursor-pointer"
                >
                  Retry Full Study
                </button>
              </div>
            )}

            {aiStudy ? (
              <DeepDiveMarkdown markdown={aiStudy.markdown} />
            ) : deepDive ? (
              <div className="space-y-4">
                <section className="artisan-card p-4 sm:p-5 space-y-2 border-l-4 border-l-[#B8863B]">
                  <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B6224]">
                    <Landmark className="w-3.5 h-3.5" />
                    <span>Historical Context &amp; Setting</span>
                  </div>
                  <p className="text-sm text-[#3B3935] leading-relaxed">
                    {deepDive.authorAndSetting}
                  </p>
                </section>
                {deepDive.historicalReliability && (
                  <section className="artisan-card p-4 sm:p-5 space-y-2 border-l-4 border-l-[#285842]">
                    <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Historical Accuracy &amp; Background</span>
                    </div>
                    <p className="text-sm text-[#3B3935] leading-relaxed">
                      {deepDive.historicalReliability}
                    </p>
                  </section>
                )}
                {deepDive.gospelConnection && (
                  <section className="artisan-card p-4 sm:p-5 space-y-2 border-l-4 border-l-[#8B3A2B]">
                    <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B3A2B]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>What It Means &amp; Connection to Christ</span>
                    </div>
                    <p className="text-sm text-[#3B3935] leading-relaxed">
                      {deepDive.gospelConnection}
                    </p>
                  </section>
                )}
              </div>
            ) : null}

            {/* Read More for Context: Companion Bible Books + Historical & Reference Books */}
            <DeepDiveFurtherReading
              bundle={furtherReading}
              onJumpChapter={(chapterId, verseNumber) => {
                onClose();
                navigateToPassage(chapterId, verseNumber);
              }}
            />

            {/* Follow-up Interactive Question Panel */}
            <VerseAiQaPanel
              verseRef={`${title} (${scriptureRange})`}
              verseText={summaryText}
              surroundingContext={passageText.slice(0, 1200)}
              bookId={bookId}
              illustrationId={illustrationId}
            />
          </div>
        )}

        {activeTab === 'outline' && deepDive && (
          <div className="space-y-5">
            {/* 1. Background & Author */}
            <section className="artisan-card p-4 sm:p-5 space-y-2 border-l-4 border-l-[#B8863B]">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B6224]">
                1. Author, Audience &amp; Setting
              </div>
              <p className="text-sm text-[#3B3935] leading-relaxed">
                {deepDive.authorAndSetting}
              </p>
            </section>

            {/* 2. Historical Accuracy */}
            {deepDive.historicalReliability && (
              <section className="artisan-card p-4 sm:p-5 space-y-2 border-l-4 border-l-[#285842]">
                <div className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
                  2. Historical Reliability &amp; Evidence
                </div>
                <p className="text-sm text-[#3B3935] leading-relaxed">
                  {deepDive.historicalReliability}
                </p>
              </section>
            )}

            {/* 3. Scene / Chapter Outline */}
            <section className="artisan-card p-4 sm:p-5 space-y-3">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
                3. {story ? 'Scene-by-Scene Breakdown' : 'Chapter Outline'}
              </div>
              <div className="space-y-2.5">
                {deepDive.outline.map((step, i) => (
                  <div
                    key={`${step.range}-${i}`}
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

            {/* 4. Key Themes */}
            <section className="space-y-2">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#7A746A]">
                4. Key Themes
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

            {/* 5. Discussion & Reflection Questions */}
            <section className="artisan-card p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B3A2B]">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>5. Reflect &amp; Discuss</span>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    openJournalSheet({
                      verseRef: `${title} (${scriptureRange})`,
                      bookId,
                      snapshotText: deepDive.discussionQuestions[0] || subtitle,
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

            {/* 6. Connected Passages */}
            {chapterCrossRefs.length > 0 && (
              <section className="artisan-card p-4 sm:p-5 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
                  <Link2 className="w-3.5 h-3.5" />
                  <span>6. Connected Passages</span>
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
        )}

        {activeTab === 'words' && (
          <div className="space-y-4">
            {wordStudies.length === 0 ? (
              <div className="artisan-card p-5 text-center text-sm text-[#5C5852]">
                Open any linked passage chapter from the Reader or ask the Q&amp;A assistant on the
                Full Study tab for Hebrew and Greek word breakdowns.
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
                            entity.relatedVerseRefs?.[0] || scriptureRange,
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
};

export const ChapterDeepDiveModal: React.FC<ChapterDeepDiveModalProps> = ({
  open,
  onClose,
  chapter,
  story,
  initialTab = 'study',
  illustrationId,
}) => {
  const { isSelahPlus } = useStudyStore();
  if (!open || !isSelahPlus || (!chapter && !story)) return null;

  const kind: DeepDiveKind = story ? 'story' : 'chapter';
  const cacheKey = story
    ? `story:${story.id}`
    : `chapter:${chapter!.bookId}-${chapter!.chapterNumber}`;
  const title = story ? story.title : `${chapter!.bookName} ${chapter!.chapterNumber}`;
  const subtitle = story ? story.subtitle : chapter!.subtitle || chapter!.summaryHook;
  const scriptureRange = story
    ? story.scriptureRange
    : `${chapter!.bookName} ${chapter!.chapterNumber}`;
  const summaryText = story
    ? story.summary
    : chapter!.bigPictureText || chapter!.summaryHook || chapter!.subtitle;
  const bookId = story
    ? story.primaryChapterId.split('-')[0] || 'GEN'
    : chapter!.bookId;

  const passageText = story
    ? [
        `Story Summary: ${story.summary}`,
        ...story.beats.map(
          (b) => `Scene ${b.beatNumber} (${b.title}): ${b.narrative}`
        ),
        ...story.lessonsLearned.map((l) => `Lesson - ${l.title}: ${l.description}`),
      ].join('\n\n')
    : chapter!.verses
        .slice(0, 28)
        .map((v) => `${v.verseNumber}. ${v.text}`)
        .join('\n');

  const node = (
    <DeepDiveBody
      key={cacheKey}
      onClose={onClose}
      chapter={chapter}
      story={story}
      initialTab={initialTab}
      illustrationId={illustrationId}
      cacheKey={cacheKey}
      kind={kind}
      title={title}
      subtitle={subtitle}
      scriptureRange={scriptureRange}
      summaryText={summaryText}
      passageText={passageText}
      bookId={bookId}
    />
  );

  if (typeof document !== 'undefined') {
    return createPortal(node, document.body);
  }
  return node;
};
