import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Compass,
  Church,
  Globe,
  User,
} from 'lucide-react';
import { globalStore, useStudyStore } from './store/useStudyStore';
import { preloadDeepDiveBundle } from './services/deepDiveApi';
import { preloadLanguageContent } from './services/localeContentApi';
import { getAppLanguageMeta } from './i18n/languages';
import { useT } from './i18n/uiStrings';
import { BibleCoverLaunch } from './components/launch/BibleCoverLaunch';
import { MiniAudioPlayer } from './components/audio/MiniAudioPlayer';

const TodayScreen = lazy(() =>
  import('./components/today/TodayScreen').then((m) => ({ default: m.TodayScreen }))
);

const ContextualBottomSheet = lazy(() =>
  import('./components/reader/ContextualBottomSheet').then((m) => ({
    default: m.ContextualBottomSheet,
  }))
);
const ReaderScreen = lazy(() =>
  import('./components/reader/ReaderScreen').then((m) => ({ default: m.ReaderScreen }))
);
const StudyScreen = lazy(() =>
  import('./components/study/StudyScreen').then((m) => ({ default: m.StudyScreen }))
);
const DiscoverScreen = lazy(() =>
  import('./components/discover/DiscoverScreen').then((m) => ({ default: m.DiscoverScreen }))
);
const LibraryScreen = lazy(() =>
  import('./components/library/LibraryScreen').then((m) => ({ default: m.LibraryScreen }))
);
const ChapterPickerModal = lazy(() =>
  import('./components/reader/ChapterPickerModal').then((m) => ({
    default: m.ChapterPickerModal,
  }))
);
const ExplainVerseBottomSheet = lazy(() =>
  import('./components/reader/ExplainVerseBottomSheet').then((m) => ({
    default: m.ExplainVerseBottomSheet,
  }))
);
const SmartJournalModal = lazy(() =>
  import('./components/journal/SmartJournalModal').then((m) => ({
    default: m.SmartJournalModal,
  }))
);
const LanguagePickerModal = lazy(() =>
  import('./components/i18n/LanguagePickerModal').then((m) => ({
    default: m.LanguagePickerModal,
  }))
);
const ShareVerseModal = lazy(() =>
  import('./components/reader/ShareVerseModal').then((m) => ({ default: m.ShareVerseModal }))
);
const CharacterCardModal = lazy(() =>
  import('./components/explore/CharacterCardModal').then((m) => ({
    default: m.CharacterCardModal,
  }))
);
const TypographyDrawer = lazy(() =>
  import('./components/reader/TypographyDrawer').then((m) => ({
    default: m.TypographyDrawer,
  }))
);
const SponsorReportModal = lazy(() =>
  import('./components/partners/SponsorReportModal').then((m) => ({
    default: m.SponsorReportModal,
  }))
);
const SelahPlusModal = lazy(() =>
  import('./components/subscription/SelahPlusModal').then((m) => ({
    default: m.SelahPlusModal,
  }))
);

export const App: React.FC = () => {
  const navRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const [urlReportToken, setUrlReportToken] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('partnerReport') || '';
  });
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);

  const {
    activeTab,
    setActiveTab,
    preferences,
    showChapterPicker,
    setShowTypographyDrawer,
  } = useStudyStore();
  const { t } = useT();
  const activeLang = getAppLanguageMeta(preferences.appLanguage);

  useEffect(() => {
    const syncChromeHeights = () => {
      if (navRef.current) {
        document.documentElement.style.setProperty(
          '--selah-nav-h',
          `${navRef.current.offsetHeight}px`
        );
      }
      if (footerRef.current) {
        document.documentElement.style.setProperty(
          '--selah-footer-h',
          `${footerRef.current.offsetHeight}px`
        );
      }
    };
    syncChromeHeights();
    const ro = new ResizeObserver(syncChromeHeights);
    if (navRef.current) ro.observe(navRef.current);
    if (footerRef.current) ro.observe(footerRef.current);

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        globalStore.closeTopOverlay();
      }
    };
    window.addEventListener('keydown', handleEsc);
    const warmupTimer = window.setTimeout(() => {
      void preloadDeepDiveBundle('story');
      void preloadDeepDiveBundle('chapter');
      void preloadDeepDiveBundle('verse');
    }, 1500);
    return () => {
      ro.disconnect();
      window.removeEventListener('keydown', handleEsc);
      window.clearTimeout(warmupTimer);
    };
  }, [preferences.uiScale]);

  useEffect(() => {
    if (preferences.appLanguage && preferences.appLanguage !== 'en') {
      void preloadLanguageContent(preferences.appLanguage);
    }
  }, [preferences.appLanguage]);

  const scaleLabel =
    preferences.uiScale === 'xlarge'
      ? 'XL Size'
      : preferences.uiScale === 'large'
        ? 'Large UI'
        : t('nav.displaySize');

  const getGlobalFontClass = () => {
    if (preferences.isDyslexicFont) return 'font-dyslexic';
    return 'font-sans';
  };

  const isReadGroup = activeTab === 'read' || activeTab === 'bible' || activeTab === 'today';
  const isStudyGroup = activeTab === 'study' || activeTab === 'stories' || activeTab === 'explore';
  const isDiscoverGroup = activeTab === 'discover';
  const isYouGroup = activeTab === 'you' || activeTab === 'library' || activeTab === 'hymnals';

  return (
    <div
      className={`min-h-[100dvh] bg-[#FBF8F1] sm:bg-[#EAE3D4] text-[#24221E] flex flex-col items-center justify-start ${getGlobalFontClass()}`}
    >
      {/* Subtle Top Book Spine Bar (Safe-area aware for native iOS/Android) */}
      <nav ref={navRef} className="w-full bg-[#FBF8F1]/95 sm:bg-[#E4DCCB]/85 backdrop-blur-xs border-b border-[#DDD3C1] px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 flex items-center justify-between text-xs text-[#666158] sticky top-0 z-40">
        <div className="max-w-3xl w-full mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-serif font-semibold text-[#24221E] text-sm flex items-center gap-2 tracking-wide">
              <span className="w-1.5 h-3.5 bg-[#8B3A2B] inline-block rounded-[1px]" />
              <span>Bituin</span>
            </span>
            {isReadGroup && (
              <div className="inline-flex items-center bg-[#F3EFE6] p-0.5 rounded-full border border-[#D6CCBA]">
                <button
                  type="button"
                  onClick={() => setActiveTab('read')}
                  className={`px-2.5 py-0.5 rounded-full text-[0.6875rem] font-semibold transition-colors cursor-pointer ${
                    activeTab !== 'today'
                      ? 'bg-[#24221E] text-[#FBF8F1]'
                      : 'text-[#5B564D] hover:text-[#24221E]'
                  }`}
                >
                  {t('nav.bible')}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('today')}
                  className={`px-2.5 py-0.5 rounded-full text-[0.6875rem] font-semibold transition-colors cursor-pointer ${
                    activeTab === 'today'
                      ? 'bg-[#24221E] text-[#FBF8F1]'
                      : 'text-[#5B564D] hover:text-[#24221E]'
                  }`}
                >
                  {t('nav.today')}
                </button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowLanguagePicker(true)}
              data-testid="quick-language-button"
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[0.6875rem] font-semibold transition-all cursor-pointer ${
                activeLang.id !== 'en'
                  ? 'bg-[#EBF2ED] border-[#7A9A82]/60 text-[#285842]'
                  : 'bg-[#FAF7F2]/80 border-[#D6CCBA] text-[#484642] hover:bg-[#FAF7F2]'
              }`}
              title={`${t('nav.language')}: ${activeLang.nativeName}`}
              aria-label={`${t('nav.language')}: ${activeLang.nativeName}`}
            >
              <Globe className="w-3.5 h-3.5 text-[#8B3A2B]" />
              <span>{activeLang.shortCode}</span>
            </button>
            <button
              onClick={() => setShowTypographyDrawer(true)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[0.6875rem] font-semibold transition-all cursor-pointer ${
                preferences.uiScale && preferences.uiScale !== 'normal'
                  ? 'bg-[#EBF2ED] border-[#7A9A82]/60 text-[#285842]'
                  : 'bg-[#FAF7F2]/80 border-[#D6CCBA] text-[#484642] hover:bg-[#FAF7F2]'
              }`}
              title="Change menu, button, and text sizes"
              aria-label="Open display size and reading comfort settings"
            >
              <span className="font-serif font-bold text-[#8B3A2B]">Aa</span>
              <span className="hidden sm:inline">{scaleLabel}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Book Page Sheet */}
      <div className="w-full flex-1 flex flex-col justify-start items-center p-0 sm:py-6 sm:px-4">
        <div className="relative w-full bg-[#FBF8F1] sm:max-w-3xl min-h-[calc(100dvh-2.5rem)] sm:min-h-[85dvh] sm:rounded-[4px] sm:border sm:border-[#D6CCBA] book-sheet flex flex-col">
          {/* Active Screen Content */}
          <div className="flex-1 w-full relative">
            <Suspense
              fallback={
                <div className="min-h-[60vh] flex items-center justify-center text-sm text-[#666158] font-serif italic">
                  {t('nav.openingPage')}
                </div>
              }
            >
              {activeTab === 'today' && <TodayScreen />}
              {(activeTab === 'read' || activeTab === 'bible') && <ReaderScreen />}
              {isStudyGroup && <StudyScreen />}
              {isDiscoverGroup && <DiscoverScreen />}
              {isYouGroup && (
                <LibraryScreen
                  initialSubTab={activeTab === 'hymnals' ? 'worship' : 'journal'}
                />
              )}
            </Suspense>
          </div>

          <MiniAudioPlayer />

          {/* 4-Tab Bible-First Bottom Navigation (Read · Study · Discover · You) */}
          <footer ref={footerRef} className="sticky bottom-0 left-0 right-0 z-30 bg-[#FBF8F1]/95 backdrop-blur-xs border-t border-[#DDD3C1] px-2 sm:px-6 pt-0 pb-[max(0.75rem,env(safe-area-inset-bottom))] grid grid-cols-4 sm:flex sm:items-center sm:justify-around select-none">
            <button
              onClick={() => setActiveTab('read')}
              className={`min-w-0 flex flex-col items-center justify-center gap-1 pt-2.5 pb-1 px-1 sm:px-4 border-t-2 transition-colors cursor-pointer ${
                isReadGroup
                  ? 'border-[#8B3A2B] text-[#24221E] font-semibold'
                  : 'border-transparent text-[#8C867B] hover:text-[#24221E]'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span className="text-[0.6875rem] font-serif tracking-wide truncate max-w-full">{t('nav.read')}</span>
            </button>

            <button
              onClick={() => setActiveTab('study')}
              className={`min-w-0 flex flex-col items-center justify-center gap-1 pt-2.5 pb-1 px-1 sm:px-4 border-t-2 transition-colors cursor-pointer ${
                isStudyGroup
                  ? 'border-[#8B3A2B] text-[#24221E] font-semibold'
                  : 'border-transparent text-[#8C867B] hover:text-[#24221E]'
              }`}
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span className="text-[0.6875rem] font-serif tracking-wide truncate max-w-full">{t('nav.study')}</span>
            </button>

            <button
              onClick={() => setActiveTab('discover')}
              className={`min-w-0 flex flex-col items-center justify-center gap-1 pt-2.5 pb-1 px-1 sm:px-4 border-t-2 transition-colors cursor-pointer ${
                isDiscoverGroup
                  ? 'border-[#8B3A2B] text-[#24221E] font-semibold'
                  : 'border-transparent text-[#8C867B] hover:text-[#24221E]'
              }`}
            >
              <Church className="w-4 h-4 shrink-0" />
              <span className="text-[0.6875rem] font-serif tracking-wide truncate max-w-full">{t('nav.discover')}</span>
            </button>

            <button
              onClick={() => setActiveTab('you')}
              className={`min-w-0 flex flex-col items-center justify-center gap-1 pt-2.5 pb-1 px-1 sm:px-4 border-t-2 transition-colors cursor-pointer ${
                isYouGroup
                  ? 'border-[#8B3A2B] text-[#24221E] font-semibold'
                  : 'border-transparent text-[#8C867B] hover:text-[#24221E]'
              }`}
            >
              <User className="w-4 h-4 shrink-0" />
              <span className="text-[0.6875rem] font-serif tracking-wide truncate max-w-full">{t('nav.you')}</span>
            </button>
          </footer>
        </div>
      </div>

      {/* Global Overlays */}
      <BibleCoverLaunch />
      <Suspense fallback={null}>
        {showChapterPicker && <ChapterPickerModal />}
        <ContextualBottomSheet />
        <ExplainVerseBottomSheet />
        <SmartJournalModal />
        <ShareVerseModal />
        <CharacterCardModal />
        <TypographyDrawer />
        <SelahPlusModal />
        <LanguagePickerModal
          open={showLanguagePicker}
          onClose={() => setShowLanguagePicker(false)}
        />
        {urlReportToken && (
          <SponsorReportModal
            open={Boolean(urlReportToken)}
            initialToken={urlReportToken}
            onClose={() => setUrlReportToken('')}
          />
        )}
      </Suspense>
    </div>
  );
};

export default App;
