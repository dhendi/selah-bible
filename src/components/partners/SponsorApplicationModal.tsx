import React, { useEffect, useState } from 'react';
import { X, Upload, CheckCircle2 } from 'lucide-react';
import type { SponsorCategory, SponsorshipTier } from '../../types/sponsorship';
import {
  fetchSponsorshipTiers,
  submitSponsorApplication,
} from '../../services/sponsorshipApi';

interface SponsorApplicationModalProps {
  open: boolean;
  onClose: () => void;
}

export const SponsorApplicationModal: React.FC<SponsorApplicationModalProps> = ({
  open,
  onClose,
}) => {
  const [tiers, setTiers] = useState<SponsorshipTier[]>([]);
  const [organizationName, setOrganizationName] = useState('');
  const [category, setCategory] = useState<SponsorCategory>('church');
  const [denomination, setDenomination] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [requestedTierId, setRequestedTierId] = useState('tier-community');
  const [shortDescription, setShortDescription] = useState('');
  const [proposedContentNotes, setProposedContentNotes] = useState('');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    fetchSponsorshipTiers().then((list) => {
      if (list.length > 0) setTiers(list);
    });
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.set('organizationName', organizationName);
      fd.set('category', category);
      fd.set('denomination', denomination);
      fd.set('websiteUrl', websiteUrl);
      fd.set('contactName', contactName);
      fd.set('contactEmail', contactEmail);
      fd.set('requestedTierId', requestedTierId);
      fd.set('shortDescription', shortDescription);
      fd.set('proposedContentNotes', proposedContentNotes);
      if (logoFile) fd.set('logo', logoFile);

      const res = await submitSponsorApplication(fd);
      setSubmittedId(res.id);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#24221E]/45 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Apply to become a Bituin Partner"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90dvh] overflow-y-auto bg-[#FBF8F1] text-[#24221E] rounded-t-3xl sm:rounded-2xl border border-[#DDD3C1] shadow-2xl p-5 sm:p-6 pb-24 sm:pb-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-serif font-bold text-[#24221E]">
              Partner With Bituin
            </h2>
            <p className="text-xs text-[#666158] mt-0.5">
              All listings and sponsored resources are reviewed before publication.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full border border-[#DDD3C1] bg-[#FAF7F2] text-[#666158] hover:text-[#24221E] cursor-pointer"
            aria-label="Close application form"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedId ? (
          <div className="rounded-2xl bg-[#EBF2ED] border border-[#7A9A82]/50 p-5 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#285842] mx-auto" />
            <h3 className="font-serif font-bold text-base text-[#24221E]">
              Application Received
            </h3>
            <p className="text-xs text-[#3B3935]">
              Thank you! Reference ID <code className="font-mono">{submittedId}</code> has
              been queued for administrator review.
            </p>
            <button
              onClick={() => {
                setSubmittedId(null);
                onClose();
              }}
              className="mt-2 px-4 py-2 rounded-xl bg-[#24221E] text-[#FBF8F1] text-xs font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-[#484642] mb-1">
                Organization Name *
              </label>
              <input
                required
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                placeholder="e.g. Faith Filipino Adventist Church"
                className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] text-[#24221E]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#484642] mb-1">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as SponsorCategory)}
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] text-[#24221E]"
                >
                  <option value="church">Church</option>
                  <option value="ministry">Ministry</option>
                  <option value="school">Christian School</option>
                  <option value="publisher">Publisher</option>
                  <option value="business">Christian Business</option>
                  <option value="community">Community Group</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#484642] mb-1">
                  Denomination / Tradition
                </label>
                <input
                  value={denomination}
                  onChange={(e) => setDenomination(e.target.value)}
                  placeholder="Optional"
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] text-[#24221E]"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#484642] mb-1">
                Website URL *
              </label>
              <input
                required
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://yourorganization.org"
                className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] text-[#24221E]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#484642] mb-1">
                  Contact Name *
                </label>
                <input
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] text-[#24221E]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#484642] mb-1">
                  Contact Email *
                </label>
                <input
                  required
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] text-[#24221E]"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#484642] mb-1">
                Sponsorship Interest
              </label>
              <select
                value={requestedTierId}
                onChange={(e) => setRequestedTierId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] text-[#24221E]"
              >
                {tiers.length > 0 ? (
                  tiers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.priceDisplay})
                    </option>
                  ))
                ) : (
                  <>
                    <option value="tier-community">Community Supporter (Free)</option>
                    <option value="tier-resource">Bible Resource Sponsor</option>
                    <option value="tier-featured">Featured Ministry Partner</option>
                    <option value="tier-founding">Founding Sponsor</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#484642] mb-1">
                Short Description *
              </label>
              <textarea
                required
                rows={2}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Brief summary of your ministry, school, or resource."
                className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] text-[#24221E]"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#484642] mb-1">
                Proposed Study Resources or Events
              </label>
              <textarea
                rows={2}
                value={proposedContentNotes}
                onChange={(e) => setProposedContentNotes(e.target.value)}
                placeholder="Optional study topics, sermon series, or community events."
                className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#DDD3C1] text-[#24221E]"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#484642] mb-1">
                Organization Logo (PNG, JPEG, or WEBP, max 512 KB)
              </label>
              <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F3EFE6] border border-[#DDD3C1] cursor-pointer hover:border-[#8B3A2B]/50">
                <Upload className="w-3.5 h-3.5 text-[#8B3A2B]" />
                <span>{logoFile ? logoFile.name : 'Choose logo file…'}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-[#FDECEC] border border-[#E6B8B8] text-[#8B2B2B]">
                {errorMsg}
              </div>
            )}

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-[#F3EFE6] border border-[#DDD3C1] font-semibold text-[#5C5852] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 rounded-xl bg-[#8B3A2B] text-white font-semibold hover:bg-[#743023] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Submitting…' : 'Submit Application'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
