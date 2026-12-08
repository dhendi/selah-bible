import React from 'react';
import { Lock, ShieldCheck, X } from 'lucide-react';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#24221E]/45 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Bituin Privacy and Data Policy"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90dvh] overflow-y-auto bg-[#FBF8F1] text-[#24221E] rounded-t-3xl sm:rounded-2xl border border-[#DDD3C1] shadow-2xl p-5 sm:p-6 pb-24 sm:pb-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#285842]" />
            <h2 className="text-lg font-serif font-bold">Privacy & About Bituin</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full border border-[#DDD3C1] bg-[#FAF7F2] text-[#666158] hover:text-[#24221E] cursor-pointer"
            aria-label="Close privacy policy"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3.5 text-xs sm:text-sm leading-relaxed text-[#3B3935]">
          <div className="p-3.5 rounded-xl bg-[#EBF2ED]/70 border border-[#7A9A82]/40">
            <div className="inline-flex items-center gap-1.5 font-semibold text-[#285842] mb-1">
              <ShieldCheck className="w-4 h-4" />
              Your Bible Reading Stays Private on Your Device
            </div>
            <p className="text-xs text-[#3B3935]">
              Your reading history, bookmarks, verse notes, journal entries, flashcards,
              and favorite hymns are stored locally on your device. Bituin does not sell
              personal data or track your private Scripture reading.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-bold text-sm text-[#24221E] mb-1">
              How Partners & Sponsors Work
            </h3>
            <p className="text-xs text-[#484642]">
              Bituin stays ad-free inside Bible chapters thanks to approved churches,
              ministries, Christian schools, and community supporters. Paid sponsorships
              and sponsored studies are always clearly labelled and reviewed by Bituin
              administrators before publication.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-bold text-sm text-[#24221E] mb-1">
              Aggregate-Only Sponsor Metrics
            </h3>
            <p className="text-xs text-[#484642]">
              When you open a public Partner Profile, Event, or Sponsored Study, Bituin
              records only an anonymous daily count (for example, +1 profile view or +1
              website click). No user IDs, IP profiles, notes, or religious affiliation
              selections are ever shared with sponsors.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-bold text-sm text-[#24221E] mb-1">
              Scripture & Hymnal Sources
            </h3>
            <p className="text-xs text-[#484642]">
              Scripture text uses the public-domain King James Version (KJV) and World
              English Bible (WEB). Classic hymns in the Hymnal section are sourced from
              verified public-domain hymn texts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
