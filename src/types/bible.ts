export type BiblicalGenre = 
  | 'Law' 
  | 'History' 
  | 'Poetry' 
  | 'Prophets' 
  | 'Gospels' 
  | 'Letters' 
  | 'Prophecy';

export type Testament = 'OT' | 'NT';

export type EntityType = 'person' | 'place' | 'term' | 'artifact' | 'concept';

export interface IllustrationAsset {
  id: string;
  title: string;
  category: 'narrative' | 'thematic';
  themeType: 'creation' | 'desert-manna' | 'ruth-naomi' | 'peace-pastures' | 'wisdom-scroll' | 'courage-light';
  tags: string[];
  description?: string;
}

export interface BookOverview {
  id: string; // e.g., 'GEN', 'EXO', 'RUT'
  slug: string;
  title: string;
  genre: BiblicalGenre;
  genreLabel: string;
  testament: Testament;
  summaryHook: string;
  bigPictureText: string;
  era: string;
  keyThemes: string[];
  chapterCount: number;
  illustrationType: 'creation' | 'desert-manna' | 'ruth-naomi' | 'scroll' | 'temple' | 'cross' | 'crown';
}

export interface LinkedSpan {
  entityId: string;
  spanText: string;
  startIndex?: number;
  endIndex?: number;
}

export interface Verse {
  id?: string;
  bookId: string;
  bookName: string;
  chapterNumber: number;
  verseNumber: number;
  text: string;
  translation: string;
  linkedEntities: LinkedSpan[];
  illustrationId: string; // Universal verse mapping
}

export interface ChapterData {
  bookId: string;
  bookName: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  summaryHook: string;
  bigPictureText: string;
  verses: Verse[];
  illustrationTheme: string;
  illustrationId?: string;
}

export interface StoryModule {
  id: string;
  bookId: string;
  chapterRange: string;
  chapterId: string;
  title: string;
  subtitle: string;
  bigPictureSummary: string;
  anchorVerseId: string;
  anchorVerseRef: string;
  anchorVerseText: string;
  anchorVerseNumber: number;
  illustrationId: string;
  themes: string[];
  kidFriendly: boolean;
  oneSentenceSummary: string;
}

export interface CrossReferenceLink {
  verseId: string; // e.g. 'JHN-1:1'
  verseRef: string; // e.g. 'John 1:1'
  connectionNote: string;
}

export interface VerseExplanation {
  verseId: string; // e.g. 'GEN-1:1', 'EXO-16:15', 'RUT-1:16'
  verseRef: string;
  whatThisMeans: string;
  historicalContext?: string;
  lessonForYou: string;
  tryThisAction: string;
  kidFriendlySummary: string;
  crossReferences?: CrossReferenceLink[];
}

export type CharacterRoleBadge = 'Leaders' | 'Women of Faith' | 'Prophets' | 'New Testament';

export interface CharacterLocation {
  placeName: string;
  roleInLife: string;
  coordinates: { lat: number; lng: number };
  mapPinId?: string;
}

export interface CharacterKeyChapter {
  reference: string;
  label: string;
  storyModuleId: string;
  chapterId: string;
  anchorVerseNumber?: number;
}

export interface CharacterCard {
  id: string;
  name: string;
  nameMeaning: string;
  era: string;
  roleBadge: CharacterRoleBadge;
  portraitIllustrationId: string;
  quickBio: string;
  familyTree: {
    parents: string[];
    siblings: string[];
    spouse?: string[];
    children?: string[];
  };
  locationsLived: CharacterLocation[];
  whyTheyMatter: string[];
  keyChapters: CharacterKeyChapter[];
}

export interface JournalEntry {
  id: string;
  createdAt: string;
  verseReference: string;
  passageSnapshotText: string;
  illustrationId: string;
  reactionTags: string[];
  userReflectionText: string;
  linkedToPrayerList: boolean;
  prayerAnswered: boolean;
  prayerAnsweredAt?: string;
  prayerTestimony?: string;
  bookId: string;
}

export interface MapCoordinates {
  lat: number;
  lng: number;
  regionName: string;
  routeDescription: string;
  modernCountry?: string;
  zoomLevel?: number;
}

export interface EntityCard {
  id: string;
  type: EntityType;
  title: string;
  originalLanguageTerm: string; // e.g. "Hebrew: מן (Man) · What is it?"
  transliteration?: string;
  strongsNumber?: string;
  shortDefinition: string;
  historicalContext: string;
  theologicalInsight?: string;
  timelineYear: string; // e.g. "Exodus ~1446 BC"
  timelineEra: string;
  frequencyCount?: string; // e.g. "Appears: 2,500+ times"
  mapCoordinates?: MapCoordinates;
  relatedVerseRefs: string[];
  iconSlug?: string;
  characterId?: string;
}

export interface QuizQuestion {
  id: string;
  passageId: string;
  passageRef: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  takeaway: string;
}

export interface Flashcard {
  id: string;
  verseReference: string;
  verseText: string;
  keyConcept: string;
  hebrewGreek?: string;
  hint: string;
  nextReviewDate: string; // ISO date string
  interval: number; // in days
  repetitions: number;
  easeFactor: number;
  lastScore?: number; // 0-5
}

export type HighlightColor = 'gold' | 'sage' | 'rose' | 'sky';

export interface VerseHighlight {
  verseRef: string; // e.g., 'Genesis 1:1' or 'Psalms 23:1'
  bookId: string;   // e.g., 'GEN', 'PSA'
  verseText: string;
  color: HighlightColor;
  createdAt: string;
}

export interface UserVerseNote {
  id: string;
  verseRef: string; // e.g. "Genesis 1:1"
  bookId: string;
  noteText: string;
  tag?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReaderPreferences {
  fontSize: number; // e.g., 18 (range 15-30)
  lineHeight: number; // e.g. 1.7 (range 1.4-2.2)
  fontFamily: 'serif' | 'sans' | 'dyslexic';
  isDyslexicFont: boolean;
  highContrast: boolean;
  sanctuaryMode?: boolean;
  highlightConnections: boolean;
  audioSpeechRate: number;
  preferredVoiceURI?: string;
  uiScale?: 'normal' | 'large' | 'xlarge';
  translationMode?: 'WEB' | 'BSB' | 'KJV' | 'ASV' | 'YLT' | 'DARBY' | 'BBE' | 'LSG' | 'CUVS' | 'CUVT' | 'TGL' | 'CEB' | 'KOR' | 'RVR' | 'BLJ' | 'LUT' | 'RIV' | 'SYN' | 'AYT' | 'VIE' | 'JPN' | 'SWH' | 'COMPARE';
  compareLeftTranslation?: 'WEB' | 'BSB' | 'KJV' | 'ASV' | 'YLT' | 'DARBY' | 'BBE' | 'LSG' | 'CUVS' | 'CUVT' | 'TGL' | 'CEB' | 'KOR' | 'RVR' | 'BLJ' | 'LUT' | 'RIV' | 'SYN' | 'AYT' | 'VIE' | 'JPN' | 'SWH';
  compareTranslation?: 'WEB' | 'BSB' | 'KJV' | 'ASV' | 'YLT' | 'DARBY' | 'BBE' | 'LSG' | 'CUVS' | 'CUVT' | 'TGL' | 'CEB' | 'KOR' | 'RVR' | 'BLJ' | 'LUT' | 'RIV' | 'SYN' | 'AYT' | 'VIE' | 'JPN' | 'SWH';
  appLanguage?: 'en' | 'tl' | 'ceb' | 'fr' | 'zh-CN' | 'zh-TW' | 'ko' | 'es' | 'pt' | 'de' | 'it' | 'ru' | 'id' | 'vi' | 'ja' | 'sw';
}

export interface UserStudyProgress {
  hasCompletedOnboarding: boolean;
  experienceLevel: 'beginner' | 'moderate' | 'deep';
  streakDays: number;
  lastActiveDate: string;
  completedQuizzes: string[]; // question ids
  quizScores: { quizId: string; score: number; total: number; date: string }[];
  readVersesCount: number;
  savedPassageBookmarks: string[];
  activePlanId?: string;
  completedPlanDays?: Record<string, number[]>;
  lastReadPassage: {
    bookId: string;
    chapterNumber: number;
    verseNumber?: number;
  };
}

export interface TimelineEra {
  id: string;
  name: string;
  approxDate: string;
  summary: string;
  color: string;
  keyEvents: { year: string; event: string; reference: string }[];
}

export interface MapLocationPin {
  id: string;
  name: string;
  ancientName: string;
  biblicalSignificance: string;
  modernLocation: string;
  xPercent: number; // 0-100 on stylized map
  yPercent: number; // 0-100 on stylized map
  era: string;
  keyPassage: string;
  region?: 'near-east' | 'mediterranean';
}

export interface BibleStoryRef {
  label: string;
  chapterId: string;
  verseNumber: number;
}

export interface BibleStoryBeat {
  id: string;
  beatNumber: number;
  title: string;
  narrative: string;
  imageUrl: string;
  imageAlt: string;
  scriptureRefs: BibleStoryRef[];
}

export interface BibleStoryLesson {
  title: string;
  description: string;
  anchorRef?: BibleStoryRef;
}

export type StorySection =
  | 'Beginnings'
  | 'Prophets & Kings'
  | "Jesus's Life"
  | 'Parables'
  | 'Miracles'
  | 'Early Church'
  | 'For Kids'
  | 'Women of Faith'
  | 'Courage & Hope';

export interface BibleStory {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  testament: Testament;
  category:
    | 'Old Testament Classics'
    | 'Parables of Jesus'
    | 'Miracles of Jesus'
    | 'Early Church & Courage';
  primarySection?: StorySection;
  sections?: StorySection[];
  scriptureRange: string;
  readingTimeMinutes: number;
  coverImageUrl: string;
  primaryChapterId: string;
  summary: string;
  beats: BibleStoryBeat[];
  lessonsLearned: BibleStoryLesson[];
  reflectionPrompt: string;
}

export type SelahPlusFeature =
  | 'stories'
  | 'deepDive'
  | 'explain'
  | 'wordLens'
  | 'audio'
  | 'studyCards'
  | 'offlineAudio'
  | 'general';

export type SelahBillingCycle = 'monthly' | 'annual';

export interface SelahSubscriptionState {
  tier: 'free' | 'selah_plus';
  billingCycle: SelahBillingCycle | null;
  provider: 'none' | 'stripe' | 'revenuecat' | 'preview';
  activatedAt?: string;
  renewsAt?: string;
  customerId?: string;
}

export interface SelahUsageMeter {
  date: string; // YYYY-MM-DD local date
  explainIds: string[];
  wordLensIds: string[];
  audioSessions: number;
}
