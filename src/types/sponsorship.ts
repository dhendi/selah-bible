export type SponsorCategory =
  | 'church'
  | 'ministry'
  | 'publisher'
  | 'school'
  | 'business'
  | 'community';

export type SponsorEventType =
  | 'service'
  | 'bible_study'
  | 'conference'
  | 'retreat'
  | 'youth'
  | 'outreach'
  | 'community';

export interface SponsorshipTier {
  id: string;
  slug: string;
  name: string;
  isPaid: boolean;
  monthlyPriceMinCents: number;
  monthlyPriceMaxCents: number;
  priceDisplay: string;
  benefits: string[];
  displayOrder: number;
}

export interface SponsorProfile {
  id: string;
  slug: string;
  name: string;
  category: SponsorCategory;
  denomination?: string;
  shortDescription: string;
  fullDescription: string;
  missionStatement?: string;
  ministryPrograms: string[];
  logoUrl?: string;
  websiteUrl: string;
  livestreamUrl?: string;
  publicContactEmail?: string;
  publicContactPhone?: string;
  address?: string;
  socialLinks: Record<string, string>;
  tierId: string;
  tierName: string;
  tierSlug: string;
  isPaidSponsor: boolean;
  isFeaturedExplore: boolean;
  isSpotlight: boolean;
  sponsorshipStartsAt?: string;
  sponsorshipExpiresAt?: string;
}

export interface ScriptureOfTheWeek {
  id: string;
  reference: string;
  chapterId: string;
  verseStart: number;
  verseEnd: number;
  verseText: string;
  reflection: string;
  sponsorId?: string;
  sponsorName?: string;
  sponsorSlug?: string;
  sponsorLabel?: string;
  isPaidSponsor?: boolean;
}

export interface SponsoredEvent {
  id: string;
  sponsorId: string;
  sponsorName: string;
  sponsorSlug: string;
  isPaidSponsor: boolean;
  title: string;
  description: string;
  eventType: SponsorEventType;
  startsAt: string;
  endsAt?: string;
  locationText?: string;
  onlineUrl?: string;
  registrationUrl?: string;
  imageUrl?: string;
  expiresAt: string;
}

export interface SponsoredStudyLesson {
  title: string;
  chapterId: string;
  reference: string;
  summary: string;
}

export interface SponsoredStudy {
  id: string;
  slug: string;
  sponsorId: string;
  sponsorName: string;
  sponsorSlug: string;
  isPaidSponsor: boolean;
  title: string;
  description: string;
  scriptureRefs: string[];
  lessons: SponsoredStudyLesson[];
}

export interface PublicSponsorshipFeed {
  scriptureOfTheWeek: ScriptureOfTheWeek | null;
  spotlight: SponsorProfile | null;
  partners: SponsorProfile[];
  events: SponsoredEvent[];
  source: 'api' | 'cache' | 'fallback';
}

export interface AdminAnalyticsRow {
  sponsor_id: string;
  sponsor_name: string;
  metric_type: string;
  total: number;
}
