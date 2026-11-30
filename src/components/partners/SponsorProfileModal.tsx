import React, { useEffect } from 'react';
import {
  X,
  ExternalLink,
  Mail,
  Phone,
  Video,
  Globe,
  Calendar,
  MapPin,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';
import type { SponsoredEvent, SponsorProfile } from '../../types/sponsorship';
import {
  resolveMediaUrl,
  safeExternalHref,
  trackSponsorMetric,
} from '../../services/sponsorshipApi';

interface SponsorProfileModalProps {
  partner: SponsorProfile | null;
  events: SponsoredEvent[];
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

export const SponsorProfileModal: React.FC<SponsorProfileModalProps> = ({
  partner,
  events,
  onClose,
}) => {
  useEffect(() => {
    if (!partner) return;
    trackSponsorMetric(partner.id, 'profile_view');
  }, [partner?.id]);

  if (!partner) return null;

  const websiteHref = safeExternalHref(partner.websiteUrl);
  const livestreamHref = safeExternalHref(partner.livestreamUrl);
  const logoSrc = resolveMediaUrl(partner.logoUrl);

  const nowMs = Date.now();
  const partnerEvents = events.filter(
    (e) => e.sponsorId === partner.id && new Date(e.expiresAt).getTime() >= nowMs
  );

  const initials = partner.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#24221E]/45 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${partner.name} profile`}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90dvh] overflow-y-auto bg-[#FBF8F1] text-[#24221E] rounded-t-3xl sm:rounded-2xl border border-[#DDD3C1] shadow-2xl p-5 sm:p-6 pb-24 sm:pb-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={`${partner.name} logo`}
                className="w-12 h-12 rounded-xl object-cover border border-[#DDD3C1] bg-white shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-[#EAE3D4] border border-[#D6CCBA] flex items-center justify-center font-serif font-bold text-[#8B3A2B] text-base shrink-0">
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span className="px-2 py-0.5 rounded-full text-[0.65rem] font-semibold bg-[#F3EFE6] border border-[#DDD3C1] text-[#5C5852]">
                  {CATEGORY_LABELS[partner.category]}
                </span>
                {partner.isPaidSponsor ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.65rem] font-semibold bg-[#EBF2ED] border border-[#7A9A82]/50 text-[#285842]">
                    <ShieldCheck className="w-3 h-3" />
                    {partner.tierName}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.65rem] font-semibold bg-[#F3EFE6] border border-[#DDD3C1] text-[#666158]">
                    <HeartHandshake className="w-3 h-3" />
                    Community Supporter (Free)
                  </span>
                )}
              </div>
              <h2 className="text-lg font-serif font-bold text-[#24221E] leading-snug">
                {partner.name}
              </h2>
              {partner.denomination && (
                <p className="text-xs text-[#666158] mt-0.5">{partner.denomination}</p>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full border border-[#DDD3C1] bg-[#FAF7F2] text-[#666158] hover:text-[#24221E] cursor-pointer shrink-0"
            aria-label="Close partner profile"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Description & Mission */}
        <div className="space-y-3 text-sm leading-relaxed text-[#3B3935]">
          <p>{partner.fullDescription || partner.shortDescription}</p>

          {partner.missionStatement && (
            <div className="p-3.5 rounded-xl bg-[#F3EFE6] border border-[#E5DFD5]">
              <p className="text-[0.6875rem] uppercase tracking-wider font-semibold text-[#8B3A2B] mb-1">
                Mission
              </p>
              <p className="text-xs sm:text-sm font-serif italic text-[#2C2C2A]">
                “{partner.missionStatement}”
              </p>
            </div>
          )}

          {partner.ministryPrograms.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#666158] mb-2">
                Programs & Resources
              </h3>
              <ul className="space-y-1.5">
                {partner.ministryPrograms.map((prog, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs text-[#3B3935] bg-[#FAF7F2] border border-[#E8E1D5] rounded-lg px-3 py-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7A9A82] mt-1.5 shrink-0" />
                    <span>{prog}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Upcoming Events */}
          {partnerEvents.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#666158] mb-2">
                Upcoming Events
              </h3>
              <div className="space-y-2">
                {partnerEvents.map((evt) => {
                  const regHref = safeExternalHref(evt.registrationUrl);
                  return (
                    <div
                      key={evt.id}
                      className="p-3 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1]"
                    >
                      <p className="font-serif font-semibold text-sm text-[#24221E]">
                        {evt.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-[0.7rem] text-[#666158] mt-1">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#8B3A2B]" />
                          {new Date(evt.startsAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                        {evt.locationText && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#7A9A82]" />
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
                          className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#8B3A2B] hover:underline"
                        >
                          Event details <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Contact & Links */}
        <div className="mt-5 pt-4 border-t border-[#E5DFD5] space-y-3">
          <div className="flex flex-wrap gap-2">
            {websiteHref && (
              <a
                href={websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSponsorMetric(partner.id, 'website_click')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8B3A2B] text-white text-xs font-semibold hover:bg-[#743023] transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                Visit Website
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {livestreamHref && (
              <a
                href={livestreamHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSponsorMetric(partner.id, 'website_click')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EBF2ED] border border-[#7A9A82]/50 text-[#285842] text-xs font-semibold hover:bg-[#DFECE3] transition-colors"
              >
                <Video className="w-3.5 h-3.5" />
                Sermons / Livestream
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#666158]">
            {partner.publicContactEmail && (
              <a
                href={`mailto:${partner.publicContactEmail}`}
                className="inline-flex items-center gap-1 hover:text-[#24221E]"
              >
                <Mail className="w-3.5 h-3.5" />
                {partner.publicContactEmail}
              </a>
            )}
            {partner.publicContactPhone && (
              <a
                href={`tel:${partner.publicContactPhone}`}
                className="inline-flex items-center gap-1 hover:text-[#24221E]"
              >
                <Phone className="w-3.5 h-3.5" />
                {partner.publicContactPhone}
              </a>
            )}
            {Object.entries(partner.socialLinks || {}).map(([network, rawUrl]) => {
              const href = safeExternalHref(rawUrl);
              if (!href) return null;
              return (
                <a
                  key={network}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSponsorMetric(partner.id, 'website_click')}
                  className="inline-flex items-center gap-1 capitalize font-medium text-[#5C5852] hover:text-[#8B3A2B]"
                >
                  {network} <ExternalLink className="w-3 h-3" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
