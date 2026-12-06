import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Camera,
  ExternalLink,
  Globe,
  HeartHandshake,
  Images,
  Link2,
  Mail,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  addPhotosToPartnerAlbum,
  clearPartnerCoverPhoto,
  clearPartnerProfilePhoto,
  createPartnerAlbum,
  deletePartnerAlbum,
  deletePhotoFromPartnerAlbum,
  setPartnerCoverPhoto,
  setPartnerProfilePhoto,
  updatePartnerLinks,
  usePartnerSocialProfile,
} from '../../utils/partnerProfileStore';
import { downloadSabbathIcs, getNextSaturdayService } from '../../utils/sabbathSchedule';
import type {
  SponsoredEvent,
  SponsoredStudy,
  SponsorProfile,
} from '../../types/sponsorship';
import {
  resolveMediaUrl,
  safeExternalHref,
  trackSponsorMetric,
} from '../../services/sponsorshipApi';
import { BookplateCorners, OliveSprigDivider } from '../ui/HandcraftedOrnaments';

interface SponsorProfileModalProps {
  partner: SponsorProfile | null;
  events: SponsoredEvent[];
  studies: SponsoredStudy[];
  onClose: () => void;
  onOpenChapter?: (chapterId: string) => void;
}

const CATEGORY_LABELS: Record<SponsorProfile['category'], string> = {
  church: 'Church',
  ministry: 'Ministry',
  publisher: 'Publisher',
  school: 'Bible School',
  business: 'Faith Business',
  community: 'Community',
};

const PROGRAM_ICONS = [BookOpen, Users, HeartHandshake, Sparkles];

export const SponsorProfileModal: React.FC<SponsorProfileModalProps> = ({
  partner,
  events,
  studies,
  onClose,
  onOpenChapter,
}) => {
  const [nowMs] = useState(() => Date.now());
  const socialOverride = usePartnerSocialProfile(partner?.id ?? '');
  const [activeProfileTab, setActiveProfileTab] = useState<'about' | 'albums' | 'events'>('about');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);

  // Edit links drawer state
  const [showEditLinks, setShowEditLinks] = useState(false);
  const [livestreamInput, setLivestreamInput] = useState('');
  const [websiteInput, setWebsiteInput] = useState('');
  const [facebookInput, setFacebookInput] = useState('');
  const [youtubeInput, setYoutubeInput] = useState('');
  const [instagramInput, setInstagramInput] = useState('');

  // Albums state
  const [showCreateAlbum, setShowCreateAlbum] = useState(false);
  const [albumTitle, setAlbumTitle] = useState('');
  const [albumDesc, setAlbumDesc] = useState('');
  const [albumFiles, setAlbumFiles] = useState<File[]>([]);
  const [creatingAlbum, setCreatingAlbum] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!partner) return;
    trackSponsorMetric(partner.id, 'profile_view');
  }, [partner]);

  if (!partner) return null;

  const effectiveWebsiteUrl = socialOverride.websiteUrl ?? partner.websiteUrl;
  const effectiveLivestreamUrl = socialOverride.livestreamUrl ?? partner.livestreamUrl;
  const mergedSocialLinks: Record<string, string> = {
    ...(partner.socialLinks || {}),
    ...(socialOverride.socialLinks || {}),
  };

  const websiteHref = safeExternalHref(effectiveWebsiteUrl);
  const livestreamHref = safeExternalHref(effectiveLivestreamUrl);
  const logoSrc = socialOverride.profilePhoto || resolveMediaUrl(partner.logoUrl);
  const coverSrc = socialOverride.coverPhoto || null;
  const albums = socialOverride.albums ?? [];

  const partnerEvents = events.filter(
    (e) => e.sponsorId === partner.id && new Date(e.expiresAt).getTime() >= nowMs,
  );
  const partnerStudies = studies.filter((s) => s.sponsorId === partner.id);

  const initials = partner.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  const socialEntries = Object.entries(mergedSocialLinks).filter(([, url]) =>
    Boolean(safeExternalHref(url)),
  );

  const totalPhotosCount = albums.reduce((sum, a) => sum + a.photos.length, 0);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingAvatar(true);
    try {
      await setPartnerProfilePhoto(partner.id, file);
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingCover(true);
    try {
      await setPartnerCoverPhoto(partner.id, file);
    } finally {
      setUploadingCover(false);
    }
  };

  const openLinksEditor = () => {
    setLivestreamInput(effectiveLivestreamUrl || '');
    setWebsiteInput(effectiveWebsiteUrl || '');
    setFacebookInput(mergedSocialLinks.facebook || '');
    setYoutubeInput(mergedSocialLinks.youtube || '');
    setInstagramInput(mergedSocialLinks.instagram || '');
    setShowEditLinks(true);
  };

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    const nextSocials: Record<string, string> = {};
    if (facebookInput.trim()) nextSocials.facebook = facebookInput.trim();
    if (youtubeInput.trim()) nextSocials.youtube = youtubeInput.trim();
    if (instagramInput.trim()) nextSocials.instagram = instagramInput.trim();
    updatePartnerLinks(partner.id, {
      livestreamUrl: livestreamInput.trim() || undefined,
      websiteUrl: websiteInput.trim() || undefined,
      socialLinks: nextSocials,
    });
    setShowEditLinks(false);
  };

  const handleCreateAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!albumTitle.trim() && albumFiles.length === 0) return;
    setCreatingAlbum(true);
    try {
      await createPartnerAlbum(partner.id, albumTitle, albumDesc, albumFiles);
      setAlbumTitle('');
      setAlbumDesc('');
      setAlbumFiles([]);
      setShowCreateAlbum(false);
    } finally {
      setCreatingAlbum(false);
    }
  };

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

      {/* Facebook-style Cover Photo Banner */}
      <div
        className={`relative h-44 sm:h-60 w-full overflow-hidden border-b-2 border-[#C89B54]/60 ${
          !coverSrc
            ? partner.isPaidSponsor
              ? 'bg-gradient-to-br from-[#2B211E] via-[#5C2920] to-[#7F3426]'
              : 'bg-gradient-to-br from-[#233329] via-[#3A5A46] to-[#51725D]'
            : 'bg-[#24221E]'
        }`}
      >
        {coverSrc ? (
          <img
            src={coverSrc}
            alt={`${partner.name} cover photo`}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 30%, #FBF8F1 1px, transparent 1px), radial-gradient(circle at 80% 70%, #FBF8F1 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        )}

        {/* Top-right Sponsor Badge + Bottom-right Cover Photo Controls */}
        <div className="absolute inset-0 max-w-3xl mx-auto px-4 sm:px-8 py-3 flex flex-col justify-between pointer-events-none">
          <div className="flex justify-end">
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

          <div className="flex justify-end gap-1.5 pointer-events-auto">
            <label
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#24221E]/80 hover:bg-[#24221E] text-[#FBF8F1] text-xs font-semibold backdrop-blur-xs cursor-pointer shadow-sm transition-colors"
              aria-label="Upload church cover photo"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{uploadingCover ? 'Saving…' : coverSrc ? 'Change Cover' : 'Add Cover Photo'}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleCoverUpload}
              />
            </label>
            {coverSrc && (
              <button
                type="button"
                onClick={() => clearPartnerCoverPhoto(partner.id)}
                aria-label="Remove cover photo"
                title="Remove cover photo"
                className="p-1.5 rounded-lg bg-[#24221E]/80 hover:bg-[#8B3A2B] text-[#FBF8F1] backdrop-blur-xs cursor-pointer shadow-sm transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Profile Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-8 pb-24">
        {/* Overlapping Circular Profile Avatar + Name Header */}
        <div className="relative z-10 -mt-12 sm:-mt-16 mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 min-w-0">
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 shrink-0">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`${partner.name} logo`}
                  className="w-full h-full rounded-full object-cover border-4 border-[#FBF8F1] outline outline-1 outline-[#C8B99F] bg-white shadow-md"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-[#F4EFE4] border-4 border-[#FBF8F1] outline outline-1 outline-[#C8B99F] shadow-md flex items-center justify-center font-serif font-bold text-[#8B3A2B] text-2xl sm:text-4xl">
                  {initials}
                </div>
              )}

              <label
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#FAF7F2] hover:bg-[#F3EFE6] border border-[#C8B99F] text-[#24221E] flex items-center justify-center shadow-sm cursor-pointer transition-colors"
                aria-label="Upload church profile image"
                title={uploadingAvatar ? 'Saving…' : 'Upload profile photo'}
              >
                <Camera className="w-4 h-4 text-[#8B3A2B]" />
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={handleAvatarUpload}
                />
              </label>

              {socialOverride.profilePhoto && (
                <button
                  type="button"
                  onClick={() => clearPartnerProfilePhoto(partner.id)}
                  aria-label="Remove uploaded church image"
                  title="Remove profile photo"
                  className="absolute top-0 right-0 w-6 h-6 rounded-full bg-[#FAF7F2] hover:bg-[#FAECE5] border border-[#D6CBB8] text-[#8B3A2B] flex items-center justify-center shadow-sm cursor-pointer transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="min-w-0 sm:pb-2">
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
              {partner.address && (
                <p className="text-xs text-[#666158] mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#8B3A2B] shrink-0" />
                  <span>{partner.address}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Action Strip (Livestream, Website, Directions, Calendar, Edit Links) */}
        <div className="flex flex-wrap gap-2 mb-5 pb-5 border-b border-[#E2DACB]">
          {livestreamHref && (
            <a
              href={livestreamHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSponsorMetric(partner.id, 'website_click')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B3A2B] hover:bg-[#722E21] text-[#FBF8F1] text-xs font-semibold transition-colors shadow-xs"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Watch Livestream</span>
            </a>
          )}

          {websiteHref && (
            <a
              href={websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSponsorMetric(partner.id, 'website_click')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#24221E] hover:bg-[#3A3731] text-[#FBF8F1] text-xs font-semibold transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Website</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          )}

          {partner.address && (
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(partner.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAF7F2] hover:bg-[#F3EFE6] border border-[#D6CBB8] text-[#24221E] text-xs font-semibold transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#8B3A2B]" />
              <span>Directions</span>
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
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EBF2ED] hover:bg-[#DCE9E0] border border-[#C6DBC9] text-[#285842] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Add Sabbath</span>
          </button>

          <button
            type="button"
            onClick={openLinksEditor}
            aria-label="Edit livestream and social links"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAF7F2] hover:bg-[#F3EFE6] border border-[#D6CBB8] text-[#5C5852] hover:text-[#24221E] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5 text-[#8B3A2B]" />
            <span>Edit Links</span>
          </button>
        </div>

        {/* Inline Edit Livestream & Social Links Panel */}
        {showEditLinks && (
          <form
            onSubmit={handleSaveLinks}
            className="mb-6 p-4 rounded-2xl bg-[#FAF7F2] border border-[#D6CBB8] space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-serif font-bold text-[#24221E]">
                Livestream, Website &amp; Social Links
              </h3>
              <button
                type="button"
                onClick={() => setShowEditLinks(false)}
                className="text-xs text-[#666158] hover:text-[#24221E] cursor-pointer"
              >
                Cancel
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-[#484642] mb-1">
                  Livestream URL (YouTube Live / Facebook Live)
                </label>
                <input
                  type="url"
                  value={livestreamInput}
                  onChange={(e) => setLivestreamInput(e.target.value)}
                  placeholder="https://youtube.com/@yourchurch/live"
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#DDD3C1] text-[#24221E]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#484642] mb-1">
                  Church Website URL
                </label>
                <input
                  type="url"
                  value={websiteInput}
                  onChange={(e) => setWebsiteInput(e.target.value)}
                  placeholder="https://faithfilipinoadventist.ca/"
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#DDD3C1] text-[#24221E]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#484642] mb-1">Facebook Page</label>
                <input
                  type="url"
                  value={facebookInput}
                  onChange={(e) => setFacebookInput(e.target.value)}
                  placeholder="https://facebook.com/yourchurch"
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#DDD3C1] text-[#24221E]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#484642] mb-1">YouTube Channel</label>
                <input
                  type="url"
                  value={youtubeInput}
                  onChange={(e) => setYoutubeInput(e.target.value)}
                  placeholder="https://youtube.com/@yourchurch"
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#DDD3C1] text-[#24221E]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#484642] mb-1">Instagram</label>
                <input
                  type="url"
                  value={instagramInput}
                  onChange={(e) => setInstagramInput(e.target.value)}
                  placeholder="https://instagram.com/yourchurch"
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#DDD3C1] text-[#24221E]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#8B3A2B] hover:bg-[#722E21] text-white text-xs font-semibold cursor-pointer"
              >
                Save Links
              </button>
            </div>
          </form>
        )}

        {/* Social Profile Tabs */}
        <div
          role="tablist"
          aria-label="Church profile sections"
          className="flex items-center gap-1 border-b border-[#E2DACB] mb-6"
        >
          <button
            role="tab"
            aria-selected={activeProfileTab === 'about'}
            onClick={() => setActiveProfileTab('about')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              activeProfileTab === 'about'
                ? 'border-[#8B3A2B] text-[#8B3A2B]'
                : 'border-transparent text-[#666158] hover:text-[#24221E]'
            }`}
          >
            About
          </button>
          <button
            role="tab"
            aria-selected={activeProfileTab === 'albums'}
            onClick={() => setActiveProfileTab('albums')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeProfileTab === 'albums'
                ? 'border-[#8B3A2B] text-[#8B3A2B]'
                : 'border-transparent text-[#666158] hover:text-[#24221E]'
            }`}
          >
            <Images className="w-3.5 h-3.5" />
            <span>Photos &amp; Albums</span>
            {(albums.length > 0 || totalPhotosCount > 0) && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#F3EFE6] text-[0.625rem] text-[#484642]">
                {totalPhotosCount}
              </span>
            )}
          </button>
          <button
            role="tab"
            aria-selected={activeProfileTab === 'events'}
            onClick={() => setActiveProfileTab('events')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              activeProfileTab === 'events'
                ? 'border-[#8B3A2B] text-[#8B3A2B]'
                : 'border-transparent text-[#666158] hover:text-[#24221E]'
            }`}
          >
            Events &amp; Studies
          </button>
        </div>

        {/* TAB 1: ABOUT */}
        {activeProfileTab === 'about' && (
          <>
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

            {partner.ministryPrograms.length > 0 && (
              <section className="mb-8">
                <h2 className="text-xs font-serif font-semibold uppercase tracking-[0.18em] text-[#666158] mb-3">
                  Programs &amp; Ministries
                </h2>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {partner.ministryPrograms.map((prog, i) => {
                    const Icon = PROGRAM_ICONS[i % PROGRAM_ICONS.length];
                    return (
                      <div key={i} className="flex items-start gap-3 p-3.5 artisan-card">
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

            {(partner.publicContactEmail || partner.publicContactPhone || socialEntries.length > 0) && (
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
                  {partner.publicContactPhone && (
                    <a
                      href={`tel:${partner.publicContactPhone}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#FAF7F2] border border-[#D6CBB8] text-xs font-medium text-[#24221E] hover:border-[#8B3A2B]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#7A9A82]" />
                      <span>{partner.publicContactPhone}</span>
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
          </>
        )}

        {/* TAB 2: PHOTOS & ALBUMS (Facebook-style) */}
        {activeProfileTab === 'albums' && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-serif font-bold text-[#24221E]">
                  Church Photo Albums
                </h2>
                <p className="text-xs text-[#666158]">
                  Share Sabbath worship, fellowship meals, baptisms, and community outreach moments.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateAlbum((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8B3A2B] hover:bg-[#722E21] text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create Album</span>
              </button>
            </div>

            {showCreateAlbum && (
              <form
                onSubmit={handleCreateAlbum}
                className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#D6CBB8] space-y-3 text-xs"
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#484642] mb-1">
                      Album Title *
                    </label>
                    <input
                      required
                      value={albumTitle}
                      onChange={(e) => setAlbumTitle(e.target.value)}
                      placeholder="e.g., Sabbath Fellowship & Potluck"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#DDD3C1] text-[#24221E]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#484642] mb-1">
                      Short Description
                    </label>
                    <input
                      value={albumDesc}
                      onChange={(e) => setAlbumDesc(e.target.value)}
                      placeholder="Optional note or date"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#DDD3C1] text-[#24221E]"
                    />
                  </div>
                </div>
                <div>
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#DDD3C1] hover:border-[#8B3A2B] cursor-pointer font-semibold text-[#24221E]">
                    <Images className="w-3.5 h-3.5 text-[#8B3A2B]" />
                    <span>
                      {albumFiles.length > 0
                        ? `${albumFiles.length} photo(s) selected`
                        : 'Select photos…'}
                    </span>
                    <input
                      type="file"
                      multiple
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={(e) => setAlbumFiles(Array.from(e.target.files || []))}
                    />
                  </label>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateAlbum(false)}
                    className="px-3 py-1.5 rounded-lg bg-[#F3EFE6] border border-[#DDD3C1] text-[#5C5852] font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creatingAlbum}
                    className="px-4 py-1.5 rounded-lg bg-[#8B3A2B] text-white font-semibold cursor-pointer disabled:opacity-60"
                  >
                    {creatingAlbum ? 'Uploading…' : 'Save Album'}
                  </button>
                </div>
              </form>
            )}

            {albums.length === 0 ? (
              <div className="rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] p-8 text-center space-y-2">
                <Images className="w-8 h-8 text-[#8B3A2B]/60 mx-auto" />
                <p className="text-sm font-serif font-semibold text-[#24221E]">
                  No photo albums yet
                </p>
                <p className="text-xs text-[#666158]">
                  Click <strong>Create Album</strong> above to upload Sabbath photos, youth events, or church memories.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {albums.map((album) => (
                  <div
                    key={album.id}
                    className="rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif font-bold text-base text-[#24221E]">
                          {album.title}
                        </h3>
                        <p className="text-xs text-[#666158]">
                          {album.photos.length} photo{album.photos.length === 1 ? '' : 's'}
                          {album.description ? ` · ${album.description}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#F3EFE6] border border-[#D6CBB8] text-xs font-semibold text-[#24221E] cursor-pointer">
                          <Plus className="w-3.5 h-3.5 text-[#8B3A2B]" />
                          <span>Add Photos</span>
                          <input
                            type="file"
                            multiple
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={(e) => {
                              const files = Array.from(e.target.files || []);
                              e.target.value = '';
                              if (files.length > 0) {
                                void addPhotosToPartnerAlbum(partner.id, album.id, files);
                              }
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => deletePartnerAlbum(partner.id, album.id)}
                          aria-label={`Delete album ${album.title}`}
                          className="p-1.5 rounded-lg bg-white hover:bg-[#FAECE5] border border-[#D6CBB8] text-[#8B3A2B] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {album.photos.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {album.photos.map((photo) => (
                          <div
                            key={photo.id}
                            className="relative group aspect-[4/3] rounded-xl overflow-hidden border border-[#DDD3C1] bg-white"
                          >
                            <img
                              src={photo.url}
                              alt={photo.caption || album.title}
                              onClick={() => setLightboxUrl(photo.url)}
                              className="w-full h-full object-cover cursor-pointer group-hover:scale-[1.03] transition-transform"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                deletePhotoFromPartnerAlbum(partner.id, album.id, photo.id)
                              }
                              aria-label="Remove photo"
                              className="absolute top-1.5 right-1.5 p-1 rounded-full bg-[#24221E]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 3: EVENTS & STUDIES */}
        {activeProfileTab === 'events' && (
          <>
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

            {partnerEvents.length > 0 && (
              <section className="mb-8">
                <h2 className="text-xs font-serif font-semibold uppercase tracking-[0.18em] text-[#666158] mb-3">
                  Upcoming Events
                </h2>
                <div className="space-y-3">
                  {partnerEvents.map((evt) => {
                    const regHref = safeExternalHref(evt.registrationUrl);
                    const startDate = new Date(evt.startsAt);
                    const monthShort = startDate.toLocaleDateString(undefined, { month: 'short' });
                    const dayNum = startDate.getDate();

                    return (
                      <div key={evt.id} className="flex items-stretch artisan-card overflow-hidden">
                        <div className="w-16 bg-[#F3EAD8] border-r border-dashed border-[#C8B99F] flex flex-col items-center justify-center shrink-0 p-2">
                          <span className="text-[0.5625rem] uppercase tracking-[0.18em] font-bold text-[#8B3A2B] leading-none">
                            {monthShort}
                          </span>
                          <span className="font-serif font-bold text-xl text-[#24221E] leading-tight mt-0.5">
                            {dayNum}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1 p-4">
                          <p className="font-serif font-bold text-base text-[#24221E]">{evt.title}</p>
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
          </>
        )}
      </div>

      {/* Photo Lightbox */}
      {lightboxUrl && (
        <div
          className="fixed inset-0 z-[80] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxUrl(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            aria-label="Close photo preview"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxUrl}
            alt="Church album photo"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88dvh] rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};
