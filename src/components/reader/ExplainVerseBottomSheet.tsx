import React, { useEffect, useState } from 'react';
import {
  X,
  BookOpen,
  Heart,
  MapPin,
  Clock,
  Share2,
  PenLine,
  Users,
  Landmark,
  Link2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { getExplanationForVerse } from '../../data/seedVerseExplanations';
import { getDeepContextForVerse } from '../../data/crossReferences';
import { getCachedChapter, useChapterData } from '../../data/bookLoader';
import {
  fetchOrGenerateDeepDive,
  findPreGeneratedDeepDive,
  getCachedDeepDive,
  type DeepDiveResult,
} from '../../services/deepDiveApi';
import { getFurtherReadingContext } from '../../data/deepDiveFurtherReading';
import { buildLocalDeepDiveMarkdown } from '../../data/localDeepDiveFallback';
import { OliveSprigDivider } from '../ui/HandcraftedOrnaments';
import { DeepDiveFurtherReading } from './DeepDiveFurtherReading';
import { DeepDiveMarkdown } from './DeepDiveMarkdown';
import { VerseAiQaPanel } from './VerseAiQaPanel';
import { VerseScramblePuzzle } from '../explore/KidFamilyActivityCard';

interface VerseDeepDiveExpanderProps {
  verseId: string;
  bookId: string;
  verseRef: string;
  verseText: string;
  summary: string;
  surroundingContext: string;
  onJumpChapter: (chapterId: string, verseNumber?: number) => void;
}

const VerseDeepDiveExpander: React.FC<VerseDeepDiveExpanderProps> = ({
  verseId,
  bookId,
  verseRef,
  verseText,
  summary,
  surroundingContext,
  onJumpChapter,
}) => {
  const cacheKey = `verse:${verseId}`;
  const [result, setResult] = useState<DeepDiveResult | null>(() => getCachedDeepDive(cacheKey));
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chapterId = verseId.split(':')[0] || undefined;
  const furtherReading = getFurtherReadingContext({ bookId, chapterId });

  useEffect(() => {
    if (result) return;
    let cancelled = false;
    void findPreGeneratedDeepDive('verse', cacheKey).then((hit) => {
      if (!cancelled && hit) {
        setResult(hit);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [result, cacheKey]);

  const builtInFallbackMarkdown = buildLocalDeepDiveMarkdown({
    kind: 'verse',
    title: verseRef,
    scriptureRange: verseRef,
    bookId,
    verseId,
    verseText,
    surroundingContext,
  });

  const handleToggle = () => {
    if (!result) {
      setResult({
        cacheKey,
        kind: 'verse',
        title: verseRef,
        markdown: builtInFallbackMarkdown,
        cached: true,
        createdAt: new Date().toISOString(),
        fromLocalCache: true,
      });
      setExpanded(true);
      return;
    }
    setExpanded((prev) => !prev);
  };

  const handleEnhanceWithAi = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOrGenerateDeepDive({
        cacheKey,
        kind: 'verse',
        title: verseRef,
        scriptureRange: verseRef,
        summary,
        passageText: `${verseRef}: "${verseText}"\n\nContext:\n${surroundingContext}`,
        forceRefresh: true,
      });
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Live AI expansion is temporarily busy; showing built-in study.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-4 rounded-xl border border-[#D6CCBA] bg-[#F4EFE4] p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B3A2B]">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>Full Historical &amp; Theological Deep Dive</span>
          </div>
          <p className="text-[11px] text-[#5C5852] mt-0.5 leading-snug">
            Historical accuracy, archaeological evidence, cross-Biblical meaning &amp; hard questions.
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          className="px-3 py-1.5 rounded-lg bg-[#24221E] text-[#FBF8F1] text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          {expanded && result ? (
            <>
              <span>Hide Study</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              <span>Read Full Study</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      {expanded && error && (
        <div className="text-xs text-[#8B3A2B] bg-white/80 border border-[#E2DACB] rounded-lg p-3">
          {error}
        </div>
      )}

      {expanded && result && (
        <>
          <DeepDiveMarkdown markdown={result.markdown} compact />
          <DeepDiveFurtherReading
            bundle={furtherReading}
            onJumpChapter={onJumpChapter}
            compact
          />
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleEnhanceWithAi}
              disabled={loading}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#8B3A2B] hover:underline disabled:opacity-50 cursor-pointer"
            >
              {loading && <Loader2 className="w-3 h-3 animate-spin" />}
              <span>{loading ? 'Expanding commentary…' : 'Expand with live AI study notes'}</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export const ExplainVerseBottomSheet: React.FC = () => {
  const {
    activeExplainVerseId,
    closeExplainDrawer,
    isKidsMode,
    setKidsMode,
    preferences,
    navigateToMapPin,
    navigateToTimelineEra,
    navigateToPassage,
    openShareModal,
    openJournalSheet,
    isSelahPlus,
    openSelahPlusModal,
  } = useStudyStore();

  const [previewCrossRefId, setPreviewCrossRefId] = useState<string | null>(null);
  const { chapterData } = useChapterData(activeExplainVerseId || '');
  const { chapterData: previewChapterData, isLoading: isLoadingPreview } = useChapterData(
    previewCrossRefId || ''
  );

  if (!activeExplainVerseId) return null;

  const chapPart = activeExplainVerseId.split(':')[0];
  const resolvedChapter = chapterData || getCachedChapter(chapPart);
  const explanation = getExplanationForVerse(activeExplainVerseId, resolvedChapter);
  const deepContext = getDeepContextForVerse(activeExplainVerseId);
  const historicalContext = explanation.historicalContext || deepContext.historicalContext;
  const crossReferences = explanation.crossReferences || deepContext.crossReferences;

  const previewVerseObj = (() => {
    if (!previewCrossRefId) return undefined;
    const [pChap, pVerseStr] = previewCrossRefId.split(':');
    const pNum = Number(pVerseStr || '1');
    const pChapData = previewChapterData || getCachedChapter(pChap);
    return pChapData?.verses.find((v) => v.verseNumber === pNum);
  })();

  // Locate actual verse object to grab text & illustrationId + surrounding context for AI Q&A
  let verseText = '';
  let illustrationId = 'ill-creation';
  let bookId = 'GEN';
  let surroundingContext = '';

  if (resolvedChapter) {
    const found = resolvedChapter.verses.find(
      (v) =>
        v.id === activeExplainVerseId ||
        `${v.bookId}-${v.chapterNumber}:${v.verseNumber}` === activeExplainVerseId
    );
    if (found) {
      verseText = found.text;
      illustrationId = found.illustrationId;
      bookId = found.bookId;
      const nearby = resolvedChapter.verses.filter(
        (v) => Math.abs(v.verseNumber - found.verseNumber) <= 2
      );
      surroundingContext = nearby.map((v) => `${v.verseNumber}. ${v.text}`).join('\n');
    }
  }

  const fontClass = preferences.isDyslexicFont
    ? 'font-dyslexic'
    : 'font-sans';

  const bodyFontSize = Math.max(14, Math.min(preferences.fontSize - 2, 24));

  const handleMapClick = () => {
    closeExplainDrawer();
    if (activeExplainVerseId.startsWith('EXO')) {
      navigateToMapPin('loc-wilderness-sin');
    } else if (activeExplainVerseId.startsWith('RUT')) {
      navigateToMapPin('loc-bethlehem');
    } else if (/^(MAT|MRK|LUK|JHN)-/.test(activeExplainVerseId)) {
      navigateToMapPin('loc-nazareth');
    } else if (/^(ACT|HEB|JAS)-/.test(activeExplainVerseId)) {
      navigateToMapPin('loc-jerusalem');
    } else if (/^ROM-/.test(activeExplainVerseId)) {
      navigateToMapPin('loc-rome');
    } else if (/^(1CO|2CO)-/.test(activeExplainVerseId)) {
      navigateToMapPin('loc-corinth');
    } else if (/^(EPH|1TI|2TI|1JN|2JN|3JN)-/.test(activeExplainVerseId)) {
      navigateToMapPin('loc-ephesus');
    } else if (/^PHP-/.test(activeExplainVerseId)) {
      navigateToMapPin('loc-philippi');
    } else if (/^(GAL|COL|PHM)-/.test(activeExplainVerseId)) {
      navigateToMapPin('loc-antioch');
    } else if (/^REV-/.test(activeExplainVerseId)) {
      navigateToMapPin('loc-patmos');
    } else if (/^(1TH|2TH|TIT|1PE|2PE|JUD)-/.test(activeExplainVerseId)) {
      navigateToMapPin('loc-athens');
    } else {
      navigateToMapPin('loc-eden');
    }
  };

  const handleTimelineClick = () => {
    closeExplainDrawer();
    if (activeExplainVerseId.startsWith('EXO')) {
      navigateToTimelineEra('era-exodus');
    } else if (activeExplainVerseId.startsWith('RUT')) {
      navigateToTimelineEra('era-judges');
    } else if (/^(MAT|MRK|LUK|JHN)-/.test(activeExplainVerseId)) {
      navigateToTimelineEra('era-jesus');
    } else if (/^(ACT|ROM|1CO|2CO|GAL|EPH|PHP|COL|1TH|2TH|1TI|2TI|TIT|PHM|HEB|JAS|1PE|2PE|1JN|2JN|3JN|JUD|REV)-/.test(activeExplainVerseId)) {
      navigateToTimelineEra('era-church');
    } else {
      navigateToTimelineEra('era-creation');
    }
  };

  const handleShareClick = () => {
    openShareModal({
      verseRef: explanation.verseRef,
      verseText: verseText || explanation.whatThisMeans,
      illustrationId,
    });
  };

  const handleReflectClick = () => {
    openJournalSheet({
      verseRef: explanation.verseRef,
      bookId,
      snapshotText: isKidsMode
        ? explanation.kidFriendlySummary
        : explanation.whatThisMeans.split('.')[0] + '.',
      illustrationId,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-auto">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#2C2C2A]/35 backdrop-blur-[2px] animate-fade-in"
        onClick={closeExplainDrawer}
        aria-label="Close explanation drawer"
      />

      {/* Drawer Content */}
      <div
        className={`relative w-full max-w-lg bg-[#FAF7F2] rounded-t-[32px] shadow-2xl border-t border-[#E8E2D7] p-5 pb-8 z-10 animate-slide-up max-h-[88vh] overflow-y-auto ${fontClass}`}
        role="dialog"
        aria-modal="true"
      >
        {/* Drag Handle */}
        <div className="w-12 h-1.5 bg-[#DED7CB] rounded-full mx-auto mb-4" />

        {/* Drawer Header + Standard / Kids & Family Toggle Pill */}
        <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E8E2D7] mb-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#7A9A82]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Simple Explanation</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#EBF2ED] border border-[#7A9A82]/40 text-[0.625rem] font-semibold text-[#285842]">
                {isSelahPlus ? 'Selah+ Unlimited' : 'Free Forever'}
              </span>
            </div>
            <h3 className="text-xl font-serif font-bold text-[#2C2C2A] mt-0.5">
              {explanation.verseRef}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {/* Compact Toggle Pill: Standard | Kids & Family */}
            <div className="bg-[#F3EFE6] p-0.5 rounded-full border border-[#E5DFD5] flex items-center text-[0.6875rem] font-semibold">
              <button
                onClick={() => setKidsMode(false)}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  !isKidsMode
                    ? 'bg-[#7A9A82] text-white shadow-xs'
                    : 'text-[#76746E] hover:text-[#2C2C2A]'
                }`}
              >
                Standard
              </button>
              <button
                onClick={() => setKidsMode(true)}
                className={`px-2.5 py-1 rounded-full flex items-center gap-1 transition-all cursor-pointer ${
                  isKidsMode
                    ? 'bg-[#C88A6B] text-white shadow-xs'
                    : 'text-[#76746E] hover:text-[#2C2C2A]'
                }`}
              >
                <Users className="w-3 h-3" />
                <span>Kids & Family</span>
              </button>
            </div>

            <button
              onClick={closeExplainDrawer}
              className="p-1.5 rounded-full text-[#76746E] hover:text-[#2C2C2A] hover:bg-[#F3EFE6]"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body Content: Kids & Family View vs Standard Two-Part View */}
        {isKidsMode ? (
          <div className="space-y-4 mb-5 animate-fade-in">
            <div className="bg-[#FAECE5]/60 rounded-3xl p-4 border border-[#ECCDC0]">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B07456] mb-2">
                <Heart className="w-4 h-4 fill-[#B07456]" />
                <span>Storytime for Kids & Family</span>
              </div>
              <p
                className="text-[#2C2C2A] leading-relaxed"
                style={{ fontSize: `${bodyFontSize + 1}px`, lineHeight: preferences.lineHeight }}
              >
                {explanation.kidFriendlySummary}
              </p>
            </div>

            <div className="bg-[#EBF2ED] rounded-2xl p-4 border border-[#C3D6C8]">
              <p
                className="text-[#285842] leading-relaxed"
                style={{ fontSize: `${bodyFontSize}px`, lineHeight: preferences.lineHeight }}
              >
                <strong className="font-bold">Try this together today: </strong>
                {explanation.tryThisAction}
              </p>
            </div>

            <VerseScramblePuzzle
              key={`kid-verse-puzzle-${activeExplainVerseId}`}
              label="Kid Mode Verse Scramble"
              sentence={verseText || explanation.kidFriendlySummary}
              reference={explanation.verseRef}
            />
          </div>
        ) : (
          <div className="space-y-4 mb-5 animate-fade-in">
            {/* Part 1: What This Means */}
            <div className="artisan-card p-4">
              <h4 className="text-xs font-serif font-bold uppercase tracking-[0.16em] text-[#5A7D63] mb-1.5 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                1. What This Means
              </h4>
              <p
                className="text-[#24221E] leading-relaxed"
                style={{ fontSize: `${bodyFontSize}px`, lineHeight: preferences.lineHeight }}
              >
                {explanation.whatThisMeans}
              </p>
            </div>

            {/* Part 2: Historical & Cultural Context (Selah+) */}
            {isSelahPlus && historicalContext && (
              <div className="artisan-card p-4 border-l-4 border-l-[#B8863B]/70">
                <h4 className="text-xs font-serif font-bold uppercase tracking-[0.16em] text-[#8B6224] mb-1.5 flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5" />
                  2. Historical &amp; Cultural Context
                </h4>
                <p
                  className="text-[#3B3935] leading-relaxed"
                  style={{ fontSize: `${bodyFontSize}px`, lineHeight: preferences.lineHeight }}
                >
                  {historicalContext}
                </p>
              </div>
            )}

            {/* Part 3: Cross-Reference Chains (Selah+) */}
            {isSelahPlus && crossReferences.length > 0 && (
              <div className="artisan-card p-4">
                <h4 className="text-xs font-serif font-bold uppercase tracking-[0.16em] text-[#8B3A2B] mb-2.5 flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5" />
                  {historicalContext ? '3. How Scripture Connects' : '2. How Scripture Connects'}
                </h4>
                <div className="space-y-2">
                  {crossReferences.map((xref) => {
                    const isOpen = previewCrossRefId === xref.verseId;
                    const [xrefChap, xrefVerse] = xref.verseId.split(':');
                    return (
                      <div
                        key={xref.verseId}
                        className="rounded-[3px] bg-[#FAF7F2] border border-[#E2DACB] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewCrossRefId(isOpen ? null : xref.verseId)
                          }
                          className="w-full text-left p-2.5 hover:bg-[#F2EAD9] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-serif font-bold text-xs text-[#8B3A2B]">
                              {xref.verseRef}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[0.65rem] font-semibold text-[#666158]">
                              {isOpen ? (
                                <>
                                  <span>Hide</span>
                                  <ChevronUp className="w-3 h-3" />
                                </>
                              ) : (
                                <>
                                  <span>Preview verse</span>
                                  <ChevronDown className="w-3 h-3" />
                                </>
                              )}
                            </span>
                          </div>
                          <p className="text-xs text-[#4A463F] mt-1 leading-snug">
                            {xref.connectionNote}
                          </p>
                        </button>

                        {isOpen && (
                          <div className="px-3 pb-3 pt-2 border-t border-dashed border-[#D8CCB6] bg-[#F4EFE4]/70 space-y-2">
                            <p className="font-serif italic text-xs text-[#24221E] leading-relaxed">
                              {previewVerseObj
                                ? `“${previewVerseObj.text}”`
                                : isLoadingPreview
                                  ? 'Loading verse text…'
                                  : 'Open passage to read in full.'}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setPreviewCrossRefId(null);
                                closeExplainDrawer();
                                navigateToPassage(xrefChap, Number(xrefVerse || '1'));
                              }}
                              className="inline-flex items-center gap-1 text-[0.6875rem] font-semibold text-[#8B3A2B] hover:underline cursor-pointer"
                            >
                              <span>Open {xref.verseRef} in Bible</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <OliveSprigDivider className="my-2" />

            {/* Part 4: The Lesson For You */}
            <div className="artisan-card p-4 space-y-3">
              <div>
                <h4 className="text-xs font-serif font-bold uppercase tracking-[0.16em] text-[#B07456] mb-1.5 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5" />
                  The Lesson For You
                </h4>
                <p
                  className="text-[#24221E] leading-relaxed"
                  style={{ fontSize: `${bodyFontSize}px`, lineHeight: preferences.lineHeight }}
                >
                  {explanation.lessonForYou}
                </p>
              </div>

              {/* Bold "Try this today:" action prompt */}
              <div className="bg-[#EBF2ED] rounded-[3px] p-3 border border-[#C3D6C8]">
                <p
                  className="text-[#285842] leading-relaxed"
                  style={{ fontSize: `${Math.max(12, bodyFontSize - 1)}px` }}
                >
                  <strong className="font-bold">Try this today: </strong>
                  {explanation.tryThisAction}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Deep Dives, Historical Context & AI Q&A (Selah+ Premium) */}
        {isSelahPlus ? (
          <>
            {!isKidsMode && (
              <VerseDeepDiveExpander
                key={activeExplainVerseId}
                verseId={activeExplainVerseId}
                bookId={bookId}
                verseRef={explanation.verseRef}
                verseText={verseText || explanation.whatThisMeans}
                summary={explanation.whatThisMeans}
                surroundingContext={surroundingContext}
                onJumpChapter={(cid, v) => {
                  closeExplainDrawer();
                  navigateToPassage(cid, v);
                }}
              />
            )}

            <VerseAiQaPanel
              key={explanation.verseRef}
              verseRef={explanation.verseRef}
              verseText={verseText || explanation.whatThisMeans}
              surroundingContext={surroundingContext}
              bookId={bookId}
              illustrationId={illustrationId}
            />
          </>
        ) : (
          <div className="mb-4 rounded-2xl border border-[#D6CCBA] bg-[#F4EFE4] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B3A2B]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Go Deeper with Selah+</span>
              </div>
              <p className="text-xs text-[#4A463F] leading-relaxed">
                Unlock Historical &amp; Cultural Context, Cross-Reference Chains, Full Theological Deep Dives, and AI Verse Q&amp;A.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openSelahPlusModal('deepDive')}
              className="px-3.5 py-2 rounded-xl bg-[#8B3A2B] hover:bg-[#742E21] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Unlock Selah+</span>
            </button>
          </div>
        )}

        {/* Reflect in Journal Primary Action */}
        <button
          onClick={handleReflectClick}
          className="w-full py-3 rounded-[3px] bg-[#24221E] hover:bg-[#3A3731] text-[#FBF8F1] font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-[2px_2px_0px_#C8B99F] mb-4 cursor-pointer"
        >
          <PenLine className="w-4 h-4 text-[#E4C28D]" />
          <span>Reflect in Journal</span>
        </button>

        {/* Horizontal Connected Quick Links Pills */}
        <div>
          <div className="text-[0.6875rem] font-semibold uppercase tracking-wider text-[#76746E] mb-2">
            Connected Links
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={handleMapClick}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F3EFE6] hover:bg-[#EBE5DA] border border-[#E5DFD5] text-xs font-medium text-[#2C2C2A] whitespace-nowrap cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C88A6B]" />
              <span>Interactive Map Pin</span>
            </button>

            <button
              onClick={handleTimelineClick}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F3EFE6] hover:bg-[#EBE5DA] border border-[#E5DFD5] text-xs font-medium text-[#2C2C2A] whitespace-nowrap cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-[#7A9A82]" />
              <span>Timeline Era</span>
            </button>

            <button
              onClick={handleShareClick}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F3EFE6] hover:bg-[#EBE5DA] border border-[#E5DFD5] text-xs font-medium text-[#2C2C2A] whitespace-nowrap cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#5D7CA8]" />
              <span>Share Verse Card</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
