import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  ExternalLink,
  Globe,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  removePartnerCustomImage,
  savePartnerCustomImage,
  usePartnerCustomImage,
} from '../../utils/partnerImageStore';
import type {
  SponsoredEvent,
  SponsoredStudy,
  SponsorProfile,
} from '../../types/sponsorship';
import { downloadSabbathIcs, getNextSaturdayService } from '../../utils/sabbathSchedule';
import {
  resolveMediaUrl,
  safeExternalHref,
  trackSponsorMetric,
} from '../../services/sponsorshipApi';
import {
  BookplateCorners,
  HandUnderline,
  OliveSprigDivider,
} from '../ui/HandcraftedOrnaments';

interface SponsorProfileModalProps {
  partner: SponsorProfile | null;
  events: SponsoredEvent[];
  studies?: SponsoredStudy[];
  onOpenChapter?: (chapterId: string) => void;
  onClose: () => void;
}

const CATEGORY_LABELS: Record<SponsorProfile['category'], string> = {
  church: 'Church',
  ministry: 'Ministry',
  publisher: 'Publisher',
  school: 'Christian School',
  business: 'Christian Business',
  community: 'Community Partner',
};

const PROGRAM_ICONS = [BookOpen, Users, Sparkles, HeartHandshake];

export const SponsorProfileModal: React.FC<SponsorProfileModalProps> = ({
  partner,
  events,
  studies = [],
  onOpenChapter,
  onClose,
}) => {
  const [nowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!partner) return;
    trackSponsorMetric(partner.id, 'profile_view');
  }, [partner]);

  const websiteHref = safeExternalHref(partner?.websiteUrl || '');
  const livestreamHref = safeExternalHref(partner?.livestreamUrl);
  const customImage = usePartnerCustomImage(partner?.id ?? '');
  const logoSrc = customImage || resolveMediaUrl(partner?.logoUrl);
  const [uploadingImage, setUploadingImage] = useState(false);

  if (!partner) return null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingImage(true);
    try {
      await savePartnerCustomImage(partner.id, file);
    } finally {
      setUploadingImage(false);
    }
  };

  const partnerEvents = events.filter(
    (e) => e.sponsorId === partner.id && new Date(e.expiresAt).getTime() >= nowMs
  );
  const partnerStudies = studies.filter((s) => s.sponsorId === partner.id);

  const initials = partner.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  const socialEntries = Object.entries(partner.socialLinks || {}).filter(([, url]) =>
    Boolean(safeExternalHref(url))
  );

  const content = (
    <div
      className="fixed inset-0 z-[70] bg-[#FBF8F1] text-[#24221E] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${partner.name} full profile`}
    >
      {/* Sticky Top Navigation Bar */}
      <div className="sticky top-0 z-20 bg-[#FBF8F1]/95 backdrop-blur-sm border-b border-[#E2DACB]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-13 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5852] hover:text-[#24221E] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Partners</span>
          </button>

          <span className="text-xs font-serif font-semibold text-[#24221E] truncate">
            {partner.name}
          </span>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full border border-[#DDD3C1] bg-[#FAF7F2] text-[#666158] hover:text-[#24221E] cursor-pointer shrink-0"
            aria-label="Close partner profile"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Full-Width Cloth-Bound Cover Banner */}
      <div
        className={`relative h-36 sm:h-48 w-full overflow-hidden border-b-2 border-[#C89B54]/60 ${
          partner.isPaidSponsor
            ? 'bg-gradient-to-br from-[#2B211E] via-[#5C2920] to-[#7F3426]'
            : 'bg-gradient-to-br from-[#233329] via-[#3A5A46] to-[#51725D]'
        }`}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, #FBF8F1 1px, transparent 1px), radial-gradient(circle at 80% 70%, #FBF8F1 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="max-w-3xl mx-auto h-full px-5 sm:px-8 flex items-start justify-end pt-4">
          {partner.isPaidSponsor ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.6875rem] font-semibold bg-[#FBF8F1]/95 text-[#285842] shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5" />
              {partner.tierName}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.6875rem] font-semibold bg-[#FBF8F1]/95 text-[#484642] shadow-sm">
              <HeartHandshake className="w-3.5 h-3.5" />
              Community Supporter
            </span>
          )}
        </div>
      </div>

      {/* Main Profile Content */}
      <div className="max-w-3xl mx-auto px-5 sm:px-8 pb-24">
        {/* Overlapping Stamped Bookplate Emblem + Identity Header */}
        <div className="relative z-10 -mt-10 sm:-mt-12 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-end gap-4 min-w-0">
            <div className="relative shrink-0">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`${partner.name} logo`}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-[4px] object-cover border-4 border-[#FBF8F1] outline outline-1 outline-[#C8B99F] bg-white shadow-md"
                />
              ) : (
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[4px] bg-[#F4EFE4] border-4 border-[#FBF8F1] outline outline-1 outline-[#C8B99F] shadow-md flex items-center justify-center font-serif font-bold text-[#8B3A2B] text-2xl sm:text-3xl">
                  {initials}
                </div>
              )}
              <div className="mt-2 flex items-center gap-1.5">
                <label
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-[3px] bg-[#FAF7F2] hover:bg-[#F3EFE6] border border-[#D6CBB8] text-[0.6875rem] font-semibold text-[#24221E] cursor-pointer transition-colors"
                  aria-label="Upload church profile image"
                >
                  <Upload className="w-3 h-3 text-[#8B3A2B]" />
                  <span>{uploadingImage ? 'Saving…' : logoSrc ? 'Change Image' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
                {customImage && (
                  <button
                    type="button"
                    onClick={() => removePartnerCustomImage(partner.id)}
                    aria-label="Remove uploaded church image"
                    title="Remove uploaded image"
                    className="p-1 rounded-[3px] bg-[#FAF7F2] hover:bg-[#FAECE5] border border-[#D6CBB8] text-[#8B3A2B] cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            <div className="min-w-0 pt-12 sm:pt-14">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="ink-stamp px-2 py-0.5 text-[0.6rem] uppercase font-semibold text-[#8B3A2B]">
                  {CATEGORY_LABELS[partner.category]}
                </span>
                {partner.denomination && (
                  <span className="text-xs font-serif italic text-[#666158]">
                    · {partner.denomination}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#24221E] leading-tight">
                {partner.name}
              </h1>
              <HandUnderline className="mt-1" />
            </div>
          </div>
        </div>

        {/* Primary Letterpress Action Bar */}
        <div className="flex flex-wrap items-center gap-2.5 pb-6 mb-6 border-b border-dashed border-[#D6CBB8]">
          {websiteHref && (
            <a
              href={websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSponsorMetric(partner.id, 'website_click')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] bg-[#8B3A2B] hover:bg-[#743023] text-white text-xs font-semibold transition-colors shadow-[2px_2px_0px_#D6CBB8]"
            >
              <Globe className="w-4 h-4" />
              <span>Visit Website</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          )}

          {livestreamHref && (
            <a
              href={livestreamHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSponsorMetric(partner.id, 'website_click')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] bg-[#EBF2ED] hover:bg-[#DFECE3] border border-[#7A9A82]/60 text-[#285842] text-xs font-semibold transition-colors"
            >
              <Video className="w-4 h-4" />
              <span>Sermons &amp; Livestream</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          )}

          {partner.publicContactEmail && (
            <a
              href={`mailto:${partner.publicContactEmail}`}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-[3px] bg-[#FAF7F2] hover:bg-[#F3EFE6] border border-[#D6CBB8] text-[#24221E] text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#8B3A2B]" />
              <span>Email</span>
            </a>
          )}

          {partner.publicContactPhone && (
            <a
              href={`tel:${partner.publicContactPhone}`}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-[3px] bg-[#FAF7F2] hover:bg-[#F3EFE6] border border-[#D6CBB8] text-[#24221E] text-xs font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#7A9A82]" />
              <span>{partner.publicContactPhone}</span>
            </a>
          )}

          {partner.address && (
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(partner.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-[3px] bg-[#FAF7F2] hover:bg-[#F3EFE6] border border-[#D6CBB8] text-[#24221E] text-xs font-semibold transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#8B3A2B]" />
              <span>Directions · {partner.address}</span>
            </a>
          )}

          <button
            onClick={() => {
              const sabbath = getNextSaturdayService();
              downloadSabbathIcs({
                title: `${partner.name} — Sabbath Worship & Bible Study`,
                description: partner.shortDescription,
                location: partner.address || 'Toronto, ON',
                start: sabbath.start,
                end: sabbath.end,
              });
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-[3px] bg-[#EBF2ED] hover:bg-[#DCE9E0] border border-[#C6DBC9] text-[#285842] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Add Sabbath to Calendar</span>
          </button>
        </div>

        {/* About & Illuminated Mission Bookplate */}
        <section className="space-y-5 mb-6">
          <div>
            <h2 className="text-xs font-serif font-semibold uppercase tracking-[0.18em] text-[#666158] mb-2.5">
              About {partner.name}
            </h2>
            <p className="text-sm sm:text-[15.5px] font-serif leading-relaxed text-[#3B3935]">
              <span className="book-dropcap text-[2.6em]">
                {(partner.fullDescription || partner.shortDescription).charAt(0)}
              </span>
              {(partner.fullDescription || partner.shortDescription).slice(1)}
            </p>
          </div>

          {partner.missionStatement && (
            <div className="relative artisan-card illuminated-frame p-5 sm:p-6">
              <BookplateCorners />
              <p className="text-[0.625rem] uppercase tracking-[0.2em] font-semibold text-[#8B3A2B] mb-1.5">
                Our Mission
              </p>
              <p className="text-sm sm:text-base font-serif italic text-[#24221E] leading-relaxed">
                “{partner.missionStatement}”
              </p>
            </div>
          )}
        </section>

        <OliveSprigDivider />

        {/* Programs & Ministries */}
        {partner.ministryPrograms.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xs font-serif font-semibold uppercase tracking-[0.18em] text-[#666158] mb-3">
              Programs &amp; Ministries
            </h2>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {partner.ministryPrograms.map((prog, i) => {
                const Icon = PROGRAM_ICONS[i % PROGRAM_ICONS.length];
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3.5 artisan-card"
                  >
                    <div className="w-8 h-8 rounded-[3px] bg-[#F3EFE6] border border-[#D6CBB8] flex items-center justify-center text-[#8B3A2B] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-xs sm:text-sm font-serif font-medium text-[#24221E] leading-snug pt-0.5">
                      {prog}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Sponsored Studies on Selah */}
        {partnerStudies.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#666158] mb-3">
              Bible Studies &amp; Devotionals
            </h2>
            <div className="space-y-3">
              {partnerStudies.map((study) => (
                <div
                  key={study.id}
                  className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1]"
                >
                  <h3 className="font-serif font-bold text-base text-[#24221E]">
                    {study.title}
                  </h3>
                  <p className="text-xs text-[#5C5852] mt-1 leading-relaxed">
                    {study.description}
                  </p>
                  {study.lessons.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {study.lessons.map((lesson, idx) => (
                        <button
                          key={idx}
                          onClick={() => onOpenChapter?.(lesson.chapterId)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#F3EFE6] hover:bg-[#EAE3D4] border border-[#D6CBB8] text-xs font-semibold text-[#24221E] cursor-pointer"
                        >
                          <BookOpen className="w-3 h-3 text-[#8B3A2B]" />
                          <span>
                            {lesson.reference}: {lesson.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Upcoming Events — Perforated Ticket Stub Style */}
        {partnerEvents.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xs font-serif font-semibold uppercase tracking-[0.18em] text-[#666158] mb-3">
              Upcoming Events
            </h2>
            <div className="space-y-3">
              {partnerEvents.map((evt) => {
                const regHref = safeExternalHref(evt.registrationUrl);
                const startDate = new Date(evt.startsAt);
                const monthShort = startDate.toLocaleDateString(undefined, {
                  month: 'short',
                });
                const dayNum = startDate.getDate();

                return (
                  <div
                    key={evt.id}
                    className="flex items-stretch artisan-card overflow-hidden"
                  >
                    <div className="w-16 bg-[#F3EAD8] border-r border-dashed border-[#C8B99F] flex flex-col items-center justify-center shrink-0 p-2">
                      <span className="text-[0.5625rem] uppercase tracking-[0.18em] font-bold text-[#8B3A2B] leading-none">
                        {monthShort}
                      </span>
                      <span className="font-serif font-bold text-xl text-[#24221E] leading-tight mt-0.5">
                        {dayNum}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 p-4">
                      <p className="font-serif font-bold text-base text-[#24221E]">
                        {evt.title}
                      </p>
                      {evt.description && (
                        <p className="text-xs text-[#5C5852] mt-1 leading-relaxed">
                          {evt.description}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#666158] mt-2">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#8B3A2B]" />
                          {startDate.toLocaleDateString(undefined, {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                        {evt.locationText && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#5A7D63]" />
                            {evt.locationText}
                          </span>
                        )}
                      </div>
                      {regHref && (
                        <a
                          href={regHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackSponsorMetric(partner.id, 'event_view')}
                          className="inline-flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-[3px] bg-[#24221E] text-[#FBF8F1] text-xs font-semibold hover:bg-[#3A3731] transition-colors"
                        >
                          <span>Event details</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Connect & Socials Footer */}
        {(partner.publicContactEmail || socialEntries.length > 0) && (
          <section className="artisan-card p-4 sm:p-5">
            <h2 className="text-xs font-serif font-semibold uppercase tracking-[0.18em] text-[#666158] mb-3">
              Connect with {partner.name}
            </h2>
            <div className="flex flex-wrap gap-2">
              {partner.publicContactEmail && (
                <a
                  href={`mailto:${partner.publicContactEmail}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#FAF7F2] border border-[#D6CBB8] text-xs font-medium text-[#24221E] hover:border-[#8B3A2B]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#8B3A2B]" />
                  <span>{partner.publicContactEmail}</span>
                </a>
              )}
              {socialEntries.map(([platform, url]) => {
                const href = safeExternalHref(url);
                if (!href) return null;
                return (
                  <a
                    key={platform}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSponsorMetric(partner.id, 'website_click')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#FAF7F2] border border-[#D6CBB8] text-xs font-medium text-[#24221E] hover:border-[#8B3A2B] capitalize"
                  >
                    <span>{platform}</span>
                    <ExternalLink className="w-3 h-3 text-[#666158]" />
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};
