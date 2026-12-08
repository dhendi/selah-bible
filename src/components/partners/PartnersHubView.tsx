import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  BookOpenText,
  Calendar,
  ExternalLink,
  Globe,
  HeartHandshake,
  Lock,
  MapPin,
  PlusCircle,
  Shield,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { usePartnerImages } from '../../utils/partnerImageStore';
import type {
  PublicSponsorshipFeed,
  SponsorCategory,
  SponsoredEvent,
  SponsoredStudy,
  SponsorProfile,
} from '../../types/sponsorship';
import {
  fetchPublicSponsorshipFeed,
  fetchPublicStudies,
  resolveMediaUrl,
  safeExternalHref,
  trackSponsorMetric,
} from '../../services/sponsorshipApi';
import { SponsorProfileModal } from './SponsorProfileModal';
import { SponsorApplicationModal } from './SponsorApplicationModal';
import { AdminConsoleModal } from './AdminConsoleModal';
import { SponsorReportModal } from './SponsorReportModal';
import { PrivacyModal } from './PrivacyModal';

interface PartnersHubViewProps {
  onBack: () => void;
  initialSubTab?: 'partners' | 'events' | 'studies';
  initialPartnerSlug?: string | null;
}

const CATEGORY_FILTER_OPTIONS: Array<{ id: 'all' | SponsorCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'church', label: 'Churches' },
  { id: 'ministry', label: 'Ministries' },
  { id: 'school', label: 'Schools' },
  { id: 'publisher', label: 'Publishers' },
  { id: 'business', label: 'Businesses' },
];

export const PartnersHubView: React.FC<PartnersHubViewProps> = ({
  onBack,
  initialSubTab = 'partners',
  initialPartnerSlug = null,
}) => {
  const { navigateToPassage } = useStudyStore();
  const customImages = usePartnerImages();
  const [feed, setFeed] = useState<PublicSponsorshipFeed | null>(null);
  const [studies, setStudies] = useState<SponsoredStudy[]>([]);
  const [subTab, setSubTab] = useState<'partners' | 'events' | 'studies'>(initialSubTab);
  const [categoryFilter, setCategoryFilter] = useState<'all' | SponsorCategory>('all');
  const [selectedPartner, setSelectedPartner] = useState<SponsorProfile | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [expandedStudyId, setExpandedStudyId] = useState<string | null>(null);
  const consumedSlugRef = useRef<string | null>(null);

  const reloadAll = useCallback(() => {
    fetchPublicSponsorshipFeed().then((loaded) => {
      setFeed(loaded);
      if (initialPartnerSlug && consumedSlugRef.current !== initialPartnerSlug) {
        consumedSlugRef.current = initialPartnerSlug;
        const match = loaded.partners.find((p) => p.slug === initialPartnerSlug);
        if (match) setSelectedPartner(match);
      }
    });
    fetchPublicStudies().then(setStudies);
  }, [initialPartnerSlug]);

  useEffect(() => {
    reloadAll();
  }, [reloadAll]);

  const [nowMs] = useState(() => Date.now());
  const partners = feed?.partners ?? [];
  const events = (feed?.events ?? []).filter(
    (e) => new Date(e.expiresAt).getTime() >= nowMs
  );

  const filteredPartners =
    categoryFilter === 'all'
      ? partners
      : partners.filter((p) => p.category === categoryFilter);

  const openPartnerById = (sponsorId: string) => {
    const match = partners.find((p) => p.id === sponsorId);
    if (match) setSelectedPartner(match);
  };

  return (
    <div className="space-y-4">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#666158] hover:text-[#24221E] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Explore
        </button>
        <button
          onClick={() => setShowApplyModal(true)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B3A2B] hover:underline cursor-pointer"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          Apply as Partner
        </button>
      </div>

      <div className="rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] p-4">
        <h2 className="text-lg font-serif font-bold text-[#24221E]">
          Partners & Supporters
        </h2>
        <p className="text-xs text-[#666158] mt-1 leading-relaxed">
          Churches, Christian ministries, schools, and supporters helping keep Bituin
          ad-free and focused on Scripture.
        </p>

        {/* Sub-tab Switcher */}
        <div className="mt-3 grid grid-cols-3 gap-1.5 bg-[#F3EFE6] p-1 rounded-xl border border-[#E5DFD5]">
          <button
            onClick={() => setSubTab('partners')}
            className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              subTab === 'partners'
                ? 'bg-[#FAF7F2] text-[#24221E] shadow-xs'
                : 'text-[#666158] hover:text-[#24221E]'
            }`}
          >
            Directory ({partners.length})
          </button>
          <button
            onClick={() => setSubTab('studies')}
            className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              subTab === 'studies'
                ? 'bg-[#FAF7F2] text-[#24221E] shadow-xs'
                : 'text-[#666158] hover:text-[#24221E]'
            }`}
          >
            Studies ({studies.length})
          </button>
          <button
            onClick={() => setSubTab('events')}
            className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              subTab === 'events'
                ? 'bg-[#FAF7F2] text-[#24221E] shadow-xs'
                : 'text-[#666158] hover:text-[#24221E]'
            }`}
          >
            Events ({events.length})
          </button>
        </div>
      </div>

      {/* Partners Directory */}
      {subTab === 'partners' && (
        <>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setCategoryFilter(opt.id)}
                className={`px-2.5 py-1 rounded-full text-[0.7rem] font-semibold border transition-colors cursor-pointer ${
                  categoryFilter === opt.id
                    ? 'bg-[#8B3A2B] border-[#8B3A2B] text-white'
                    : 'bg-[#FAF7F2] border-[#DDD3C1] text-[#5C5852] hover:border-[#8B3A2B]/50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {filteredPartners.length === 0 ? (
            <div className="rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] p-6 text-center text-xs text-[#666158]">
              No approved partners in this category yet.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredPartners.map((partner) => {
                const logoSrc = customImages[partner.id] || resolveMediaUrl(partner.logoUrl);
                const websiteHref = safeExternalHref(partner.websiteUrl);
                const initials = partner.name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w) => w[0]?.toUpperCase() || '')
                  .join('');

                return (
                  <article
                    key={partner.id}
                    className="rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] p-4 transition-colors hover:border-[#C5B9A5]"
                  >
                    <div className="flex items-start gap-3">
                      {logoSrc ? (
                        <img
                          src={logoSrc}
                          alt={`${partner.name} logo`}
                          className="w-11 h-11 rounded-xl object-cover border border-[#DDD3C1] bg-white shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-[#EAE3D4] border border-[#D6CCBA] flex items-center justify-center font-serif font-bold text-[#8B3A2B] text-sm shrink-0">
                          {initials}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          {partner.isPaidSponsor ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.625rem] font-semibold bg-[#EBF2ED] border border-[#7A9A82]/50 text-[#285842]">
                              <ShieldCheck className="w-2.5 h-2.5" />
                              Sponsored · {partner.tierName}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.625rem] font-semibold bg-[#F3EFE6] border border-[#DDD3C1] text-[#666158]">
                              <HeartHandshake className="w-2.5 h-2.5" />
                              Community Supporter (Free)
                            </span>
                          )}
                          <span className="text-[0.65rem] capitalize text-[#76746E]">
                            · {partner.category}
                          </span>
                        </div>

                        <h3 className="font-serif font-bold text-base text-[#24221E]">
                          {partner.name}
                        </h3>
                        <p className="text-xs text-[#484642] mt-1 leading-relaxed">
                          {partner.shortDescription}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 mt-3">
                          <button
                            onClick={() => setSelectedPartner(partner)}
                            className="px-3 py-1.5 rounded-lg bg-[#24221E] text-[#FBF8F1] text-xs font-semibold hover:bg-[#3A3730] cursor-pointer"
                          >
                            View Profile
                          </button>
                          {websiteHref && (
                            <a
                              href={websiteHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => trackSponsorMetric(partner.id, 'website_click')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F3EFE6] border border-[#DDD3C1] text-xs font-semibold text-[#5C5852] hover:text-[#24221E]"
                            >
                              <Globe className="w-3 h-3" />
                              Website
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Sponsored Bible Study Resources (Phase 3) */}
      {subTab === 'studies' && (
        <div className="space-y-3">
          {studies.length === 0 ? (
            <div className="rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] p-6 text-center text-xs text-[#666158]">
              No approved sponsored study collections yet.
            </div>
          ) : (
            studies.map((study) => {
              const isOpen = expandedStudyId === study.id;
              return (
                <article
                  key={study.id}
                  className="rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.625rem] font-semibold bg-[#EBF2ED] border border-[#7A9A82]/40 text-[#285842]">
                      <BookOpenText className="w-3 h-3" />
                      Sponsored Study · {study.sponsorName}
                    </span>
                    <button
                      onClick={() => openPartnerById(study.sponsorId)}
                      className="text-[0.68rem] font-semibold text-[#8B3A2B] hover:underline cursor-pointer"
                    >
                      Sponsor Profile
                    </button>
                  </div>

                  <h3 className="font-serif font-bold text-base text-[#24221E]">
                    {study.title}
                  </h3>
                  <p className="text-xs text-[#484642] leading-relaxed">
                    {study.description}
                  </p>

                  <button
                    onClick={() => {
                      const next = isOpen ? null : study.id;
                      setExpandedStudyId(next);
                      if (next) trackSponsorMetric(study.sponsorId, 'resource_open');
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-[#24221E] text-[#FBF8F1] text-xs font-semibold hover:bg-[#3A3730] cursor-pointer"
                  >
                    {isOpen
                      ? 'Hide Study Lessons'
                      : `Open Study (${study.lessons.length} Lessons)`}
                  </button>

                  {isOpen && (
                    <div className="pt-2 space-y-2 border-t border-[#E5DFD5]">
                      {study.lessons.map((lesson, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-[#F3EFE6]/70 border border-[#DDD3C1] space-y-1.5"
                        >
                          <div className="font-serif font-semibold text-sm text-[#24221E]">
                            {lesson.title}
                          </div>
                          <p className="text-xs text-[#484642]">{lesson.summary}</p>
                          <button
                            onClick={() => {
                              trackSponsorMetric(study.sponsorId, 'resource_impression');
                              navigateToPassage(lesson.chapterId);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B3A2B] hover:underline cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            Read {lesson.reference} in Bituin
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}

      {/* Events & Community Announcements */}
      {subTab === 'events' && (
        <div className="space-y-3">
          {events.length === 0 ? (
            <div className="rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] p-6 text-center text-xs text-[#666158]">
              No upcoming approved events right now.
            </div>
          ) : (
            events.map((evt: SponsoredEvent) => {
              const regHref = safeExternalHref(evt.registrationUrl);
              const onlineHref = safeExternalHref(evt.onlineUrl);
              const imgSrc = resolveMediaUrl(evt.imageUrl);

              return (
                <article
                  key={evt.id}
                  className="rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] overflow-hidden"
                >
                  {imgSrc && (
                    <img
                      src={imgSrc}
                      alt={evt.title}
                      className="w-full h-36 object-cover border-b border-[#DDD3C1]"
                    />
                  )}
                  <div className="p-4">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2 py-0.5 rounded-full text-[0.625rem] font-semibold uppercase tracking-wide bg-[#F3EFE6] border border-[#DDD3C1] text-[#8B3A2B]">
                        {evt.eventType.replace('_', ' ')}
                      </span>
                      {evt.isPaidSponsor && (
                        <span className="px-2 py-0.5 rounded-full text-[0.625rem] font-semibold bg-[#EBF2ED] text-[#285842]">
                          Sponsored Event
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif font-bold text-base text-[#24221E]">
                      {evt.title}
                    </h3>
                    <button
                      onClick={() => openPartnerById(evt.sponsorId)}
                      className="text-xs font-semibold text-[#8B3A2B] hover:underline mt-0.5 cursor-pointer"
                    >
                      Hosted by {evt.sponsorName}
                    </button>

                    <p className="text-xs text-[#484642] mt-2 leading-relaxed">
                      {evt.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-[0.7rem] text-[#666158] mt-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#8B3A2B]" />
                        {new Date(evt.startsAt).toLocaleString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </span>
                      {evt.locationText && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#7A9A82]" />
                          {evt.locationText}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 mt-3">
                      {regHref && (
                        <a
                          href={regHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackSponsorMetric(evt.sponsorId, 'event_view')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#8B3A2B] text-white text-xs font-semibold hover:bg-[#743023]"
                        >
                          Register / Details <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {onlineHref && (
                        <a
                          href={onlineHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackSponsorMetric(evt.sponsorId, 'website_click')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EBF2ED] border border-[#7A9A82]/50 text-[#285842] text-xs font-semibold"
                        >
                          <Video className="w-3 h-3" /> Join Online
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* Subtle Partner Admin, Sponsor Report & Privacy Triggers */}
      <div className="pt-3 flex flex-wrap items-center justify-center gap-4 text-[0.68rem] text-[#8C867B]">
        <button
          onClick={() => setShowReportModal(true)}
          className="inline-flex items-center gap-1 hover:text-[#24221E] cursor-pointer"
        >
          <BarChart3 className="w-3 h-3" />
          Sponsor Report
        </button>
        <button
          onClick={() => setShowAdminModal(true)}
          className="inline-flex items-center gap-1 hover:text-[#24221E] cursor-pointer"
        >
          <Shield className="w-3 h-3" />
          Partner Admin
        </button>
        <button
          onClick={() => setShowPrivacyModal(true)}
          className="inline-flex items-center gap-1 hover:text-[#24221E] cursor-pointer"
        >
          <Lock className="w-3 h-3" />
          Privacy & About Bituin
        </button>
      </div>

      <SponsorProfileModal
        partner={selectedPartner}
        events={events}
        studies={studies}
        onOpenChapter={(chapterId) => {
          setSelectedPartner(null);
          navigateToPassage(chapterId);
        }}
        onClose={() => setSelectedPartner(null)}
      />

      <SponsorApplicationModal
        open={showApplyModal}
        onClose={() => setShowApplyModal(false)}
      />

      <AdminConsoleModal
        open={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        onDataUpdated={reloadAll}
      />

      <SponsorReportModal
        open={showReportModal}
        onClose={() => setShowReportModal(false)}
      />

      <PrivacyModal
        open={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
      />
    </div>
  );
};
