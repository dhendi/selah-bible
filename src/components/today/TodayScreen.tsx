import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  HeartHandshake,
  Images,
  MapPin,
  Moon,
  Share2,
  ShieldCheck,
  Sparkles,
  Sun,
  Video,
  Volume2,
} from 'lucide-react';
import { downloadSabbathIcs, getNextSaturdayService } from '../../utils/sabbathSchedule';
import { usePartnerImages } from '../../utils/partnerImageStore';
import { usePartnerSocialProfiles } from '../../utils/partnerProfileStore';
import { useStudyStore } from '../../store/useStudyStore';
import { FREE_DAILY_QUOTAS } from '../../services/billingAdapter';
import { MiniQuizModal } from '../quiz/MiniQuizModal';
import { SundayReadingsModal } from '../church/SundayReadingsModal';
import { ChapterDeepDiveModal } from '../reader/ChapterDeepDiveModal';
import { getWordStudyForChapter } from '../../data/wordOfTheDay';
import { resolveQuizId } from '../../data/quizResolver';
import { preloadBookForChapter, useChapterData } from '../../data/bookLoader';
import { READING_PLANS } from '../../data/readingPlans';
import { SEED_BIBLE_STORIES } from '../../data/seedBibleStories';
import { SEED_LIFE_LESSONS } from '../../data/seedLifeLessons';
import { STORY_AUDIO_MANIFEST } from '../../data/storyAudioManifest';
import { globalAudioPlayer } from '../../store/useAudioPlayer';
import { assetUrl } from '../../utils/assetUrl';
import { HandUnderline, BookplateCorners, CompassRoseEmblem, OliveSprigDivider, QuillEmblem, ScrollEmblem } from '../ui/HandcraftedOrnaments';
import { HeartMoodMatcher } from './HeartMoodMatcher';
import type { PublicSponsorshipFeed } from '../../types/sponsorship';
import {
  DEFAULT_SPONSORSHIP_FEED,
  fetchPublicSponsorshipFeed,
  safeExternalHref,
  trackSponsorMetric,
} from '../../services/sponsorshipApi';
import {
  BIBLE_BOOK_GROUPS,
  PICKER_BOOK_MAP,
  parseBookIdFromChapter,
} from '../../data/bookGroups';

const FEATURED_STORIES = [
  {
    id: 'story-david-goliath',
    title: 'David & Goliath',
    tag: 'Courage',
    image: '/images/stories/david-goliath-1.webp',
  },
  {
    id: 'story-daniel-lions',
    title: 'Daniel in the Lions’ Den',
    tag: 'Faithfulness',
    image: '/images/stories/daniel-lions-1.webp',
  },
  {
    id: 'story-good-samaritan',
    title: 'The Good Samaritan',
    tag: 'Kindness',
    image: '/images/stories/good-samaritan-1.webp',
  },
  {
    id: 'story-queen-esther',
    title: 'Queen Esther',
    tag: 'Purpose',
    image: '/images/stories/esther-1.webp',
  },
  {
    id: 'story-first-christmas',
    title: 'The First Christmas',
    tag: 'Promise',
    image: '/images/stories/christmas-1.webp',
  },
];

function getTimeGreeting(): string {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good morning';
  if (hr < 17) return 'Good afternoon';
  return 'Good evening';
}

const CURATED_SHELVES = [
  { chapId: 'GEN-1', label: 'Genesis 1', note: 'Creation & Light', testament: 'OT' },
  { chapId: 'EXO-16', label: 'Exodus 16', note: 'Bread in the Wilderness', testament: 'OT' },
  { chapId: 'PSA-23', label: 'Psalm 23', note: 'The Lord Is My Shepherd', testament: 'OT' },
  { chapId: 'ISA-53', label: 'Isaiah 53', note: 'The Suffering Servant', testament: 'OT' },
  { chapId: 'MAT-5', label: 'Matthew 5', note: 'Sermon on the Mount', testament: 'NT' },
  { chapId: 'JHN-1', label: 'John 1', note: 'The Word Made Flesh', testament: 'NT' },
  { chapId: 'ROM-8', label: 'Romans 8', note: 'Life in the Spirit', testament: 'NT' },
  { chapId: 'HEB-11', label: 'Hebrews 11', note: 'Cloud of Witnesses', testament: 'NT' },
  { chapId: 'REV-21', label: 'Revelation 21', note: 'New Heaven & Earth', testament: 'NT' },
];

const BEGINNER_ENTRY_PATHS = [
  {
    chapterId: 'JHN-1',
    tag: 'Gospels',
    title: 'The Story of Jesus',
    subtitle: 'Start in John 1 — who Jesus is & why He came',
  },
  {
    chapterId: 'PSA-23',
    tag: 'Comfort',
    title: 'Psalms for Peace',
    subtitle: 'Begin with Psalm 23 when life feels heavy',
  },
  {
    chapterId: 'PRO-3',
    tag: 'Wisdom',
    title: 'Everyday Proverbs',
    subtitle: 'Practical guidance for decisions & relationships',
  },
  {
    chapterId: 'GEN-1',
    tag: 'Origins',
    title: 'The Big Picture',
    subtitle: 'How creation, promise & hope begin',
  },
];

export const TodayScreen: React.FC = () => {
  const {
    preferences,
    progress,
    navigateToPassage,
    navigateToStory,
    navigateToLessons,
    navigateToPartners,
    setActiveTab,
    setExploreView,
    openEntitySheet,
    openShareModal,
    currentChapterId,
    setShowChapterPicker,
    setActivePlanId,
    togglePlanDayComplete,
    updatePreferences,
    isSelahPlus,
    usageMeter,
    openSelahPlusModal,
    consumeAudioSession,
  } = useStudyStore();

  const [activeQuizPassage, setActiveQuizPassage] = useState<string | null>(null);
  const [showSundayReadings, setShowSundayReadings] = useState(false);
  const [showAllPlanDays, setShowAllPlanDays] = useState(false);
  const customPartnerImages = usePartnerImages();
  const customPartnerProfiles = usePartnerSocialProfiles();
  const [sponsorshipFeed, setSponsorshipFeed] = useState<PublicSponsorshipFeed>(
    DEFAULT_SPONSORSHIP_FEED
  );

  useEffect(() => {
    let mounted = true;
    fetchPublicSponsorshipFeed().then((loaded) => {
      if (mounted) setSponsorshipFeed(loaded);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const activePlan =
    READING_PLANS.find((p) => p.id === (progress.activePlanId || 'foundations-sda-14')) ??
    READING_PLANS[0];
  const completedSet = new Set(progress.completedPlanDays?.[activePlan.id] ?? []);
  const masteredStoriesCount = new Set(
    (progress.quizScores ?? [])
      .filter((q) => q.quizId.startsWith('story-') && q.score === q.total)
      .map((q) => q.quizId),
  ).size;
  const nextDay =
    activePlan.days.find((d) => !completedSet.has(d.day)) ??
    activePlan.days[activePlan.days.length - 1];
  const planPct = Math.round((completedSet.size / activePlan.days.length) * 100);

  const activeChapter = currentChapterId || 'GEN-1';
  const bookId = parseBookIdFromChapter(activeChapter);
  const bookMeta = PICKER_BOOK_MAP[bookId];
  const groupMeta = BIBLE_BOOK_GROUPS.find((g) => g.id === bookMeta.groupId);
  const { chapterData } = useChapterData(activeChapter);
  const [showDeepDiveModal, setShowDeepDiveModal] = useState(false);

  useEffect(() => {
    preloadBookForChapter(activeChapter);
  }, [activeChapter]);

  const wordStudy = getWordStudyForChapter(activeChapter, bookMeta.testament === 'NT');

  const handleResumeReading = () => {
    navigateToPassage(activeChapter);
  };

  const chapterNum = activeChapter.split('-')[1] || '1';
  const chapterHeading = chapterData?.title?.includes(':')
    ? chapterData.title.split(':').slice(1).join(':').trim()
    : chapterData?.title || `${bookMeta.title} ${chapterNum}`;
  const openingSnippet = chapterData?.verses?.[0]?.text || '';

  return (
    <div className="min-h-full pb-36 px-5 sm:px-8 pt-6 max-w-[40rem] mx-auto text-[#24221E]">
      {/* Home Masthead: Editorial Reading Desk */}
      <header className="pb-4 mb-6">
        <div className="text-[0.625rem] uppercase tracking-[0.24em] text-[#8B3A2B] font-semibold">
          {getTimeGreeting()} ·{' '}
          {preferences.translationMode === 'COMPARE'
            ? `WEB & ${preferences.compareTranslation ?? 'KJV'}`
            : preferences.translationMode === 'BSB'
              ? 'Berean Standard Bible'
              : preferences.translationMode === 'KJV'
                ? 'King James Version'
                : preferences.translationMode === 'ASV'
                  ? 'American Standard Version'
                  : preferences.translationMode === 'YLT'
                    ? "Young's Literal Translation"
                    : preferences.translationMode === 'DARBY'
                      ? 'Darby Translation'
                      : preferences.translationMode === 'BBE'
                        ? 'Bible in Basic English'
                        : 'World English Bible'}
        </div>
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-3xl sm:text-[2.15rem] font-serif font-semibold text-[#24221E] mt-1 tracking-tight leading-none">
            The Reading Desk
          </h1>
          <button
            onClick={() => {
              setActiveTab('explore');
              setExploreView('search');
            }}
            className="text-[0.6875rem] font-medium text-[#7A746A] hover:text-[#8B3A2B] underline underline-offset-2 cursor-pointer shrink-0"
          >
            Search Bible
          </button>
        </div>
        <HandUnderline className="mt-1.5" />
      </header>

      {/* Daily Mood Matcher */}
      <HeartMoodMatcher />

      {/* 1. Full-Bleed Illustrated Hero Bookplate */}
      <section className="mb-6">
        <div className="relative artisan-card illuminated-frame overflow-hidden">
          {/* Silk Crimson Ribbon Bookmark */}
          <div
            className="ribbon-bookmark-tab absolute top-0 right-6 z-20 w-4 h-10 bg-[#8B3A2B] shadow-sm"
            aria-hidden="true"
          />

          {/* Painted Watercolor Hero Plate */}
          <div className="relative h-44 sm:h-52 w-full overflow-hidden border-b border-[#D6CBB8]">
            <img
              src={assetUrl('/images/stories/elijah-carmel-1.webp')}
              alt="Selah Illustrated Scripture"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18]/90 via-[#1E1B18]/35 to-transparent" />
            <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between gap-2 text-[#FBF8F1]">
              <div>
                <span className="inline-block px-2 py-0.5 rounded-[2px] bg-[#8B3A2B] text-[#FBF8F1] text-[0.5625rem] uppercase tracking-[0.18em] font-semibold">
                  Open To · {bookMeta.title} {chapterNum}
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-semibold mt-1.5 leading-snug drop-shadow-xs">
                  {chapterHeading}
                </h2>
              </div>
              {groupMeta && (
                <span className="text-[0.6875rem] font-serif italic text-[#E8DFCE] hidden sm:inline shrink-0">
                  {bookMeta.testament === 'OT' ? 'Old Testament' : 'New Testament'}
                </span>
              )}
            </div>
          </div>

          <div className="relative p-5 sm:p-6">
            <BookplateCorners />
            {openingSnippet && (
              <blockquote className="font-serif italic text-[14.5px] text-[#3B3935] leading-relaxed line-clamp-2">
                “{openingSnippet}”
              </blockquote>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={handleResumeReading}
                className="px-4 py-2.5 bg-[#24221E] hover:bg-[#3A3731] text-[#FBF8F1] text-xs font-medium rounded-[3px] inline-flex items-center gap-2 transition-colors cursor-pointer shadow-[2px_2px_0px_#C8B99F]"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#E4C28D]" />
                <span>Resume {bookMeta.title} {chapterNum}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setShowChapterPicker(true)}
                className="text-xs font-serif italic text-[#666158] hover:text-[#8B3A2B] underline decoration-dotted underline-offset-4 cursor-pointer"
              >
                Turn to another book →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 1a. Linen Index Study Links with Custom Woodcut Emblems */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        <button
          onClick={() => navigateToStory(null)}
          className="text-left p-3.5 artisan-card hover:bg-[#F2EAD9] transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-1.5">
            <ScrollEmblem className="w-5 h-5 text-[#8B3A2B]" />
            <span className="text-[0.5625rem] uppercase tracking-widest text-[#8C867B]">01</span>
          </div>
          <div className="font-serif font-semibold text-sm text-[#24221E] group-hover:text-[#8B3A2B]">
            Stories
          </div>
          <div className="text-[0.6875rem] font-serif italic text-[#666158]">
            {masteredStoriesCount > 0
              ? `${masteredStoriesCount}/${SEED_BIBLE_STORIES.length} mastered`
              : `${SEED_BIBLE_STORIES.length} illustrated`}
          </div>
        </button>

        <button
          onClick={() => openEntitySheet(wordStudy.entityId)}
          className="text-left p-3.5 artisan-card hover:bg-[#F2EAD9] transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-hebrew text-lg text-[#8B3A2B] font-semibold leading-none">
              {wordStudy.glyph}
            </span>
            <span className="text-[0.5625rem] uppercase tracking-widest text-[#8C867B]">02</span>
          </div>
          <div className="font-serif font-semibold text-sm text-[#24221E] group-hover:text-[#8B3A2B] truncate">
            {wordStudy.title}
          </div>
          <div className="text-[0.6875rem] font-serif italic text-[#666158] truncate">
            {wordStudy.label}
          </div>
        </button>

        <button
          onClick={() => setActiveQuizPassage(resolveQuizId(activeChapter))}
          className="text-left p-3.5 artisan-card hover:bg-[#F2EAD9] transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-1.5">
            <QuillEmblem className="w-5 h-5 text-[#3F6349]" />
            <span className="text-[0.5625rem] uppercase tracking-widest text-[#8C867B]">03</span>
          </div>
          <div className="font-serif font-semibold text-sm text-[#24221E] group-hover:text-[#8B3A2B]">
            Daily Quiz
          </div>
          <div className="text-[0.6875rem] font-serif italic text-[#666158]">3 quick questions</div>
        </button>

        <button
          onClick={() => {
            setActiveTab('explore');
            setExploreView('search');
          }}
          className="text-left p-3.5 artisan-card hover:bg-[#F2EAD9] transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-1.5">
            <CompassRoseEmblem className="w-5 h-5 text-[#666158]" />
            <span className="text-[0.5625rem] uppercase tracking-widest text-[#8C867B]">04</span>
          </div>
          <div className="font-serif font-semibold text-sm text-[#24221E] group-hover:text-[#8B3A2B]">
            Search
          </div>
          <div className="text-[0.6875rem] font-serif italic text-[#666158]">Verses &amp; topics</div>
        </button>
      </section>

      {/* 1a-bis. Church, Bible Study & Mass Companion Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
        <button
          onClick={() => setShowSundayReadings(true)}
          className="text-left p-3.5 artisan-card hover:bg-[#F2EAD9] transition-colors cursor-pointer flex items-center justify-between gap-2 group"
        >
          <div className="min-w-0">
            <span className="ink-stamp inline-block px-1.5 py-0.5 text-[0.5625rem] uppercase font-semibold text-[#8B3A2B] mb-1">
              Church &amp; Sabbath
            </span>
            <div className="font-serif font-semibold text-sm text-[#24221E] group-hover:text-[#8B3A2B]">
              Weekly Worship Readings
            </div>
            <div className="text-[0.6875rem] text-[#666158]">
              1st Reading, Psalm, Epistle &amp; Gospel
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#8B3A2B] shrink-0" />
        </button>

        <button
          onClick={() =>
            updatePreferences({
              sanctuaryMode: !preferences.sanctuaryMode,
              highContrast: !preferences.sanctuaryMode ? false : preferences.highContrast,
            })
          }
          className="text-left p-3.5 artisan-card hover:bg-[#F2EAD9] transition-colors cursor-pointer flex items-center justify-between gap-2 group"
        >
          <div className="min-w-0">
            <span className="ink-stamp inline-block px-1.5 py-0.5 text-[0.5625rem] uppercase font-semibold text-[#5A7D63] mb-1">
              Low-Glare Pew Mode
            </span>
            <div className="font-serif font-semibold text-sm text-[#24221E] group-hover:text-[#8B3A2B]">
              {preferences.sanctuaryMode ? 'Sanctuary Mode: On' : 'Sanctuary Mode: Off'}
            </div>
            <div className="text-[0.6875rem] text-[#666158]">
              Dim warm screen for dark sanctuaries
            </div>
          </div>
          {preferences.sanctuaryMode ? (
            <Sun className="w-4 h-4 text-[#E0A86E] shrink-0" />
          ) : (
            <Moon className="w-4 h-4 text-[#8B3A2B] shrink-0" />
          )}
        </button>
      </section>

      {/* 1a-ter. Dedicated Life Lessons Entry Card */}
      <section className="mb-4">
        <button
          onClick={() => navigateToLessons()}
          className="w-full text-left p-3.5 artisan-card hover:bg-[#EBF2ED]/70 border-[#C3D6C8] transition-colors cursor-pointer flex items-center justify-between gap-2 group"
        >
          <div className="min-w-0">
            <span className="inline-block px-1.5 py-0.5 rounded-[3px] bg-[#EBF2ED] border border-[#C3D6C8] text-[0.5625rem] uppercase tracking-wider font-semibold text-[#285842] mb-1">
              {SEED_LIFE_LESSONS.length} Practical Guides
            </span>
            <div className="font-serif font-semibold text-sm text-[#24221E] group-hover:text-[#285842]">
              Life Lessons · Love, Family, Peace &amp; Wisdom
            </div>
            <div className="text-[0.6875rem] text-[#666158]">
              Biblical wisdom for relationships, anxiety, parenting, work &amp; hard seasons
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#285842] shrink-0" />
        </button>
      </section>

      <OliveSprigDivider />

      {/* 1b. Scripture of the Week — Deep Forest Cloth-Bound Band */}
      {sponsorshipFeed.scriptureOfTheWeek && (
        <section className="mb-8">
          <div className="relative rounded-[4px] bg-gradient-to-br from-[#1F2F25] via-[#273B2E] to-[#1D2B22] text-[#FBF8F1] border border-[#C89B54]/55 p-5 sm:p-6 shadow-[0_3px_0_rgba(196,182,158,0.55),0_14px_28px_-14px_rgba(31,47,37,0.45)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-[0.625rem] uppercase tracking-[0.2em] text-[#E4C28D] font-semibold">
                Scripture of the Week · {sponsorshipFeed.scriptureOfTheWeek.reference}
              </span>
              {sponsorshipFeed.scriptureOfTheWeek.sponsorName && (
                <button
                  onClick={() =>
                    navigateToPartners(
                      'partners',
                      sponsorshipFeed.scriptureOfTheWeek?.sponsorSlug || null
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[3px] text-[0.625rem] font-semibold bg-[#FBF8F1]/10 border border-[#E4C28D]/40 text-[#FBF8F1] hover:bg-[#FBF8F1]/20 cursor-pointer"
                >
                  <ShieldCheck className="w-3 h-3 text-[#E4C28D]" />
                  {sponsorshipFeed.scriptureOfTheWeek.sponsorLabel ||
                    `Supported by ${sponsorshipFeed.scriptureOfTheWeek.sponsorName}`}
                </button>
              )}
            </div>

            <blockquote className="font-serif italic text-base sm:text-[17px] text-[#FBF8F1] leading-relaxed">
              “{sponsorshipFeed.scriptureOfTheWeek.verseText}”
            </blockquote>

            <p className="text-xs text-[#D5DDD7] mt-2.5 leading-relaxed">
              {sponsorshipFeed.scriptureOfTheWeek.reflection}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                onClick={() =>
                  navigateToPassage(
                    sponsorshipFeed.scriptureOfTheWeek!.chapterId,
                    sponsorshipFeed.scriptureOfTheWeek!.verseStart
                  )
                }
                className="px-3.5 py-2 rounded-[3px] bg-[#E4C28D] hover:bg-[#D7B176] text-[#1E1B18] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Open in Bible
              </button>

              <button
                onClick={() =>
                  openShareModal({
                    verseRef: sponsorshipFeed.scriptureOfTheWeek!.reference,
                    verseText: sponsorshipFeed.scriptureOfTheWeek!.verseText,
                    illustrationId: 'peace-pastures',
                  })
                }
                className="px-3.5 py-2 rounded-[3px] bg-[#FBF8F1]/10 border border-[#FBF8F1]/25 hover:bg-[#FBF8F1]/20 text-[#FBF8F1] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 2. Word Study & Daily Recall — Printed Study Notes Style */}
      <section className="grid sm:grid-cols-3 gap-4 pb-7 mb-7 border-b border-[#E2DACB]">
        {/* Lexicon Entry */}
        <button
          onClick={() => openEntitySheet(wordStudy.entityId)}
          className="text-left p-4 bg-[#F4EFE4]/60 hover:bg-[#F4EFE4] border border-[#E2DACB] transition-colors group cursor-pointer flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between text-[0.625rem] uppercase tracking-[0.16em] text-[#8C867B]">
              <span>{wordStudy.label}</span>
              <span className="font-hebrew text-base text-[#8B3A2B] font-semibold">
                {wordStudy.glyph}
              </span>
            </div>
            <div className="font-serif font-semibold text-base text-[#24221E] mt-1 group-hover:text-[#8B3A2B] transition-colors">
              {wordStudy.title}
            </div>
            <p className="text-xs text-[#666158] mt-1">
              {wordStudy.subtitle}
            </p>
          </div>
          <div className="mt-3 text-[0.6875rem] font-medium text-[#8B3A2B] inline-flex items-center gap-1">
            <span>Read lexicon note</span>
            <ArrowRight className="w-3 h-3 transform group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>

        {/* Passage Recall Check */}
        <button
          onClick={() => setActiveQuizPassage(resolveQuizId(activeChapter))}
          className="text-left p-4 bg-[#F4EFE4]/60 hover:bg-[#F4EFE4] border border-[#E2DACB] transition-colors group cursor-pointer flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between text-[0.625rem] uppercase tracking-[0.16em] text-[#8C867B]">
              <span>Active Recall</span>
              <span>3 Questions</span>
            </div>
            <div className="font-serif font-semibold text-base text-[#24221E] mt-1 group-hover:text-[#8B3A2B] transition-colors">
              Chapter Comprehension Check
            </div>
            <p className="text-xs text-[#666158] mt-1">
              Review key words, geography, and meaning from your reading.
            </p>
          </div>
          <div className="mt-3 text-[0.6875rem] font-medium text-[#8B3A2B] inline-flex items-center gap-1">
            <span>Begin short review</span>
            <ArrowRight className="w-3 h-3 transform group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>

        {/* Chapter Deep Dive & Original Words */}
        <button
          onClick={() => setShowDeepDiveModal(true)}
          disabled={!chapterData}
          className="text-left p-4 bg-[#F4EFE4]/60 hover:bg-[#F4EFE4] border border-[#E2DACB] transition-colors group cursor-pointer flex flex-col justify-between disabled:opacity-60"
        >
          <div>
            <div className="flex items-center justify-between text-[0.625rem] uppercase tracking-[0.16em] text-[#8C867B]">
              <span>Deep Dive</span>
              <Compass className="w-3.5 h-3.5 text-[#8B3A2B]" />
            </div>
            <div className="font-serif font-semibold text-base text-[#24221E] mt-1 group-hover:text-[#8B3A2B] transition-colors">
              {bookMeta.title} {chapterNum} Study Guide
            </div>
            <p className="text-xs text-[#666158] mt-1">
              Outline, themes, cross-references &amp; Hebrew/Greek roots.
            </p>
          </div>
          <div className="mt-3 text-[0.6875rem] font-medium text-[#8B3A2B] inline-flex items-center gap-1">
            <span>Open study guide</span>
            <ArrowRight className="w-3 h-3 transform group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>
      </section>

      {/* 2.5 Illustrated Bible Stories & Parables — Framed Art Plates */}
      <section className="pb-6 mb-4">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h3 className="text-xs font-serif font-semibold uppercase tracking-[0.18em] text-[#666158]">
            Painted Story Plates
          </h3>
          <button
            onClick={() => navigateToStory(null)}
            className="text-xs font-serif italic text-[#8B3A2B] hover:underline cursor-pointer inline-flex items-center gap-1"
          >
            <span>Browse all {SEED_BIBLE_STORIES.length}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="flex gap-3.5 overflow-x-auto pb-2 no-scrollbar">
          {FEATURED_STORIES.map((story) => (
            <button
              key={story.id}
              onClick={() => navigateToStory(story.id)}
              className="shrink-0 w-48 text-left artisan-card p-1.5 hover:border-[#8B3A2B]/60 transition-all cursor-pointer group"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-[2px] border border-[#D8CCB6] bg-[#EAE3D5]">
                <img
                  src={assetUrl(story.image)}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="px-1.5 pt-2 pb-1">
                <div className="text-[0.5625rem] uppercase tracking-[0.16em] text-[#8B3A2B] font-semibold">
                  {story.tag}
                </div>
                <div className="font-serif font-semibold text-xs text-[#24221E] group-hover:text-[#8B3A2B] line-clamp-1 mt-0.5">
                  {story.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <OliveSprigDivider />

      {/* 2.6 "Where Do I Start?" Approachable Entry Doors */}
      <section className="pb-6 mb-4">
        <div className="mb-3">
          <div className="text-[0.625rem] uppercase tracking-[0.2em] text-[#8B3A2B] font-semibold">
            Approachable First Steps
          </div>
          <h3 className="text-base font-serif font-semibold text-[#24221E] mt-0.5">
            New to the Bible? Start Here
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 gap-2.5">
          {BEGINNER_ENTRY_PATHS.map((door) => (
            <button
              key={door.chapterId}
              onClick={() => navigateToPassage(door.chapterId)}
              className="text-left p-3.5 artisan-card hover:bg-[#F2EAD9] transition-colors cursor-pointer group flex items-start justify-between gap-2"
            >
              <div className="min-w-0">
                <span className="ink-stamp inline-block px-1.5 py-0.5 text-[0.5625rem] uppercase font-semibold text-[#8B3A2B] mb-1">
                  {door.tag}
                </span>
                <div className="font-serif font-semibold text-sm text-[#24221E] group-hover:text-[#8B3A2B]">
                  {door.title}
                </div>
                <div className="text-[0.6875rem] text-[#666158] mt-0.5 leading-snug">
                  {door.subtitle}
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0 mt-1" />
            </button>
          ))}
        </div>
      </section>

      <OliveSprigDivider />

      {/* 2.75 Guided Reading Plans */}
      <section className="pb-7 mb-7 border-b border-[#E2DACB] space-y-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#666158]">
            Guided Reading Plans
          </h3>
          <span className="text-[0.6875rem] font-semibold text-[#7A9A82]">
            {completedSet.size}/{activePlan.days.length} days ({planPct}%)
          </span>
        </div>

        {/* Plan Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {READING_PLANS.map((plan) => {
            const isSelected = plan.id === activePlan.id;
            return (
              <button
                key={plan.id}
                onClick={() => {
                  setActivePlanId(plan.id);
                  setShowAllPlanDays(false);
                }}
                className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#24221E] text-[#FBF8F1] border-[#24221E]'
                    : 'bg-[#F4EFE4] text-[#484642] border-[#DED7CB] hover:bg-[#EAE3D5]'
                }`}
              >
                {plan.title}
              </button>
            );
          })}
        </div>

        {/* Active Plan Card */}
        <div className="bg-[#F4EFE4] border border-[#DDD3C1] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="text-[0.625rem] uppercase tracking-[0.16em] text-[#8B3A2B] font-semibold">
                {activePlan.badge} · {activePlan.title}
              </div>
              <p className="text-xs text-[#666158] mt-0.5">{activePlan.subtitle}</p>
            </div>
            {(() => {
              const planTracks = activePlan.days
                .map((d) => {
                  if (!d.storyId) return null;
                  const story = SEED_BIBLE_STORIES.find((s) => s.id === d.storyId);
                  const entry = story ? STORY_AUDIO_MANIFEST[story.id] : undefined;
                  if (!story || !entry?.url) return null;
                  return {
                    kind: 'story' as const,
                    id: story.id,
                    title: story.title,
                    subtitle: `${activePlan.title} · Day ${d.day}`,
                    url: entry.url,
                    durationSec: entry.durationSec,
                    timings: entry.timings,
                  };
                })
                .filter((t): t is NonNullable<typeof t> => Boolean(t));
              if (planTracks.length === 0) return null;
              return (
                <button
                  type="button"
                  onClick={() => {
                    if (!consumeAudioSession()) return;
                    void globalAudioPlayer.playQueue(planTracks, 0, {
                      playbackRate: preferences.audioSpeechRate || 1.0,
                    });
                    globalAudioPlayer.setSleepTimer(20);
                    globalAudioPlayer.setBedtimePanelOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#24221E] text-[#FBF8F1] hover:bg-[#3A3731] text-[0.6875rem] font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <Moon className="w-3 h-3" />
                  <span>Bedtime Queue · 20m Fade</span>
                </button>
              );
            })()}
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-[#E2DACB] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#7A9A82] transition-all duration-300"
              style={{ width: `${planPct}%` }}
            />
          </div>

          {/* Next Up / Today's Reading */}
          {nextDay && (
            <div className="bg-[#FBF8F1] border border-[#E2DACB] p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[0.625rem] uppercase tracking-[0.14em] font-bold text-[#7A9A82]">
                  {completedSet.size === activePlan.days.length
                    ? 'Plan Completed'
                    : `Day ${nextDay.day} · ${nextDay.passageLabel}`}
                </span>
                <button
                  onClick={() => togglePlanDayComplete(activePlan.id, nextDay.day)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[0.6875rem] font-semibold border transition-colors cursor-pointer ${
                    completedSet.has(nextDay.day)
                      ? 'bg-[#EBF2ED] border-[#7A9A82] text-[#285842]'
                      : 'bg-[#F4EFE4] border-[#DED7CB] text-[#484642] hover:bg-[#EAE3D5]'
                  }`}
                >
                  <Check className="w-3 h-3" />
                  <span>{completedSet.has(nextDay.day) ? 'Done' : 'Mark Read'}</span>
                </button>
              </div>
              <div className="font-serif font-semibold text-sm text-[#24221E]">
                {nextDay.title}
              </div>
              <p className="text-xs text-[#5B564D] leading-relaxed">{nextDay.reflection}</p>
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => navigateToPassage(nextDay.chapterId)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#24221E] hover:bg-[#3A3731] text-[#FBF8F1] text-xs font-medium rounded-sm transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read {nextDay.passageLabel}</span>
                  </button>
                  {nextDay.storyId && (() => {
                    const pairedStory = SEED_BIBLE_STORIES.find((s) => s.id === nextDay.storyId);
                    if (!pairedStory) return null;
                    const audioEntry = STORY_AUDIO_MANIFEST[pairedStory.id];
                    return (
                      <>
                        <button
                          onClick={() => navigateToStory(pairedStory.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#F3E9D2] hover:bg-[#EADBBF] border border-[#D6CCBA] text-[#8B3A2B] text-xs font-semibold rounded-sm transition-colors cursor-pointer"
                        >
                          <Images className="w-3.5 h-3.5" />
                          <span>Story</span>
                        </button>
                        {audioEntry?.url && (
                          <button
                            onClick={() => {
                              if (!consumeAudioSession()) return;
                              void globalAudioPlayer.playTrack(
                                {
                                  kind: 'story',
                                  id: pairedStory.id,
                                  title: pairedStory.title,
                                  subtitle: `${activePlan.title} · Day ${nextDay.day}`,
                                  url: audioEntry.url,
                                  durationSec: audioEntry.durationSec,
                                  timings: audioEntry.timings,
                                },
                                { playbackRate: preferences.audioSpeechRate || 1.0 }
                              );
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#EBF2ED] hover:bg-[#DFECE3] border border-[#C3D6C8] text-[#285842] text-xs font-semibold rounded-sm transition-colors cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Listen</span>
                          </button>
                        )}
                      </>
                    );
                  })()}
                  {nextDay.lessonId && (
                    <button
                      onClick={() => navigateToLessons(nextDay.lessonId!)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white hover:bg-[#F3EFE6] border border-[#DED7CB] text-[#484642] text-xs font-semibold rounded-sm transition-colors cursor-pointer"
                    >
                      <HeartHandshake className="w-3.5 h-3.5 text-[#8B3A2B]" />
                      <span>Lesson</span>
                    </button>
                  )}
                </div>
                <button
                  onClick={() => setShowAllPlanDays((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-serif italic text-[#8B3A2B] hover:underline cursor-pointer"
                >
                  <span>{showAllPlanDays ? 'Hide schedule' : 'All days'}</span>
                  {showAllPlanDays ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Expandable Full Schedule */}
          {showAllPlanDays && (
            <div className="max-h-60 overflow-y-auto divide-y divide-[#E2DACB] border-t border-[#E2DACB] pt-1">
              {activePlan.days.map((d) => {
                const isDone = completedSet.has(d.day);
                return (
                  <div key={d.day} className="py-2 flex items-center justify-between gap-2 text-xs">
                    <button
                      onClick={() => navigateToPassage(d.chapterId)}
                      className="flex items-baseline gap-2 min-w-0 text-left hover:text-[#8B3A2B] cursor-pointer"
                    >
                      <span className="font-semibold text-[#8C867B] w-10 shrink-0">
                        Day {d.day}
                      </span>
                      <span className={`font-serif font-semibold truncate ${isDone ? 'line-through text-[#8C867B]' : 'text-[#24221E]'}`}>
                        {d.passageLabel} — {d.title}
                      </span>
                    </button>
                    <button
                      onClick={() => togglePlanDayComplete(activePlan.id, d.day)}
                      aria-label={`Toggle Day ${d.day} complete`}
                      className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                        isDone
                          ? 'bg-[#7A9A82] border-[#7A9A82] text-white'
                          : 'bg-[#FBF8F1] border-[#D6CCBA] text-transparent hover:border-[#7A9A82]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Table of Contents Excerpt — Key Passages Across All 66 Books */}
      <section>
        <div className="flex items-baseline justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#666158]">
            Notable Chapters
          </h3>
          <button
            onClick={() => setShowChapterPicker(true)}
            className="text-xs font-serif italic text-[#8B3A2B] hover:underline cursor-pointer"
          >
            All 66 books →
          </button>
        </div>

        <div className="divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
          {CURATED_SHELVES.map((item) => {
            const isActive = activeChapter === item.chapId;
            return (
              <button
                key={item.chapId}
                onClick={() => navigateToPassage(item.chapId)}
                className={`w-full py-2.5 px-1.5 text-left flex items-baseline justify-between gap-3 transition-colors cursor-pointer ${
                  isActive ? 'bg-[#F4EFE4]' : 'hover:bg-[#F4EFE4]/60'
                }`}
              >
                <div className="flex items-baseline gap-2.5 min-w-0">
                  <span className="text-[0.625rem] font-semibold uppercase tracking-wider text-[#8C867B] w-6 flex-shrink-0">
                    {item.testament}
                  </span>
                  <span className="font-serif font-semibold text-sm text-[#24221E] truncate">
                    {item.label}
                  </span>
                </div>
                <span className="text-xs font-serif italic text-[#666158] truncate">
                  {item.note}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selah+ Companion Card (Warm, Non-Pushy Usage Meter & Upgrade) */}
      <section className="mt-8 pt-6 border-t border-[#E2DACB]">
        <div className="artisan-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[0.625rem] font-bold uppercase tracking-[0.18em] text-[#8B3A2B]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isSelahPlus ? 'Selah+ Active' : 'Selah+ · Deep Study & Audio'}</span>
            </div>
            <h3 className="font-serif font-semibold text-base text-[#24221E]">
              {isSelahPlus
                ? 'Unlimited explanations, Word Lens, Audio & Study Cards'
                : 'Free reading forever. Go deeper anytime.'}
            </h3>
            <p className="text-xs text-[#5B564D] leading-relaxed">
              {isSelahPlus
                ? 'Thank you for supporting Selah. All deep study tools and audio features are unlocked.'
                : `Today's free allowance: Explain ${usageMeter.explainIds.length}/${FREE_DAILY_QUOTAS.explain} · Word Lens ${usageMeter.wordLensIds.length}/${FREE_DAILY_QUOTAS.wordLens} · Audio ${usageMeter.audioSessions}/${FREE_DAILY_QUOTAS.audio}`}
            </p>
          </div>
          <button
            onClick={() => openSelahPlusModal('general')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
              isSelahPlus
                ? 'border border-[#D6CCBA] bg-[#F4EFE4] hover:bg-[#EDE3CE] text-[#24221E]'
                : 'bg-[#8B3A2B] hover:bg-[#742E21] text-white'
            }`}
          >
            {isSelahPlus ? 'Manage Selah+' : 'Explore Selah+'}
          </button>
        </div>
      </section>

      {/* Ministry Spotlight (Discovery Card) */}
      {sponsorshipFeed.spotlight && (
        <section className="mt-8 pt-6 border-t border-[#E2DACB]">
          <div className="rounded-xl bg-[#F4EFE4]/75 border border-[#DDD3C1] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 text-[0.625rem] uppercase tracking-[0.18em] text-[#8B3A2B] font-semibold">
                <HeartHandshake className="w-3.5 h-3.5" />
                Ministry Spotlight
              </span>
              <span className="px-2 py-0.5 rounded-full text-[0.625rem] font-semibold bg-[#EBF2ED] text-[#285842]">
                {sponsorshipFeed.spotlight.isPaidSponsor
                  ? `Sponsored · ${sponsorshipFeed.spotlight.tierName}`
                  : 'Community Spotlight'}
              </span>
            </div>

            <div className="flex items-start gap-3">
              {(customPartnerImages[sponsorshipFeed.spotlight.id] || sponsorshipFeed.spotlight.logoUrl) && (
                <img
                  src={
                    customPartnerImages[sponsorshipFeed.spotlight.id] ||
                    sponsorshipFeed.spotlight.logoUrl
                  }
                  alt={`${sponsorshipFeed.spotlight.name} logo`}
                  className="w-12 h-12 rounded-lg object-cover border border-[#DDD3C1] bg-white shrink-0"
                />
              )}
              <div className="min-w-0 flex-1">
                <h3 className="font-serif font-semibold text-base text-[#24221E]">
                  {sponsorshipFeed.spotlight.name}
                </h3>
                <p className="text-xs text-[#4A463F] mt-1 leading-relaxed">
                  {sponsorshipFeed.spotlight.shortDescription}
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                onClick={() =>
                  navigateToPartners('partners', sponsorshipFeed.spotlight!.slug)
                }
                className="px-3 py-1.5 rounded-sm bg-[#24221E] text-[#FBF8F1] text-xs font-medium hover:bg-[#3A3731] cursor-pointer"
              >
                View Ministry Profile
              </button>
              <button
                onClick={() => {
                  const sabbath = getNextSaturdayService();
                  downloadSabbathIcs({
                    title: `${sponsorshipFeed.spotlight!.name} — Sabbath Worship & Bible Study`,
                    description: sponsorshipFeed.spotlight!.shortDescription,
                    location: sponsorshipFeed.spotlight!.address || 'Toronto, ON',
                    start: sabbath.start,
                    end: sabbath.end,
                  });
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-[#FAF7F2] border border-[#DDD3C1] text-xs font-medium text-[#285842] hover:border-[#7A9A82] cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                Add to Calendar
              </button>
              {sponsorshipFeed.spotlight.address && (
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(sponsorshipFeed.spotlight.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackSponsorMetric(sponsorshipFeed.spotlight!.id, 'website_click')
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-[#FAF7F2] border border-[#DDD3C1] text-xs font-medium text-[#8B3A2B] hover:border-[#8B3A2B]"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Directions
                </a>
              )}
              {(() => {
                const customProfile = customPartnerProfiles[sponsorshipFeed.spotlight.id];
                const effectiveLivestreamUrl =
                  customProfile?.livestreamUrl || sponsorshipFeed.spotlight.livestreamUrl;
                const effectiveWebsiteUrl =
                  customProfile?.websiteUrl || sponsorshipFeed.spotlight.websiteUrl;
                return (
                  <>
                    {safeExternalHref(effectiveLivestreamUrl) && (
                      <a
                        href={safeExternalHref(effectiveLivestreamUrl)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackSponsorMetric(sponsorshipFeed.spotlight!.id, 'website_click')
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-[#FAF7F2] border border-[#DDD3C1] text-xs font-medium text-[#285842] hover:border-[#7A9A82]"
                      >
                        <Video className="w-3.5 h-3.5" />
                        Sermons / Stream
                      </a>
                    )}
                    {safeExternalHref(effectiveWebsiteUrl) && (
                      <a
                        href={safeExternalHref(effectiveWebsiteUrl)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackSponsorMetric(sponsorshipFeed.spotlight!.id, 'website_click')
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-[#FAF7F2] border border-[#DDD3C1] text-xs font-medium text-[#5C5852] hover:text-[#24221E]"
                      >
                        Website <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </>
                );
              })()}
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#E2DACB] flex flex-wrap items-center justify-between gap-2 text-[0.7rem]">
              <button
                onClick={() => navigateToPartners('partners')}
                className="font-semibold text-[#8B3A2B] hover:underline cursor-pointer"
              >
                Explore all Partners & Supporters →
              </button>
              <button
                onClick={() => navigateToPartners('events')}
                className="font-semibold text-[#285842] hover:underline cursor-pointer"
              >
                Upcoming Events →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Mini Quiz Modal if active */}
      {activeQuizPassage && (
        <MiniQuizModal
          passageId={activeQuizPassage}
          onClose={() => setActiveQuizPassage(null)}
        />
      )}
      <SundayReadingsModal
        open={showSundayReadings}
        onClose={() => setShowSundayReadings(false)}
      />
      {chapterData && (
        <ChapterDeepDiveModal
          open={showDeepDiveModal}
          onClose={() => setShowDeepDiveModal(false)}
          chapter={chapterData}
          illustrationId={chapterData.illustrationId || 'ill-creation'}
        />
      )}
    </div>
  );
};
