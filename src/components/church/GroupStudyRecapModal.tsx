import React, { useState } from 'react';
import { X, Users, Share2, Check, PenLine, Copy } from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { shareWithNativeFallback } from '../../native/capacitorBridge';

interface GroupStudyRecapModalProps {
  open: boolean;
  onClose: () => void;
  chapterId: string;
  bookId: string;
  passageTitle: string;
  selectedVerseNum?: number | null;
  selectedVerseText?: string;
  illustrationId: string;
}

export const GroupStudyRecapModal: React.FC<GroupStudyRecapModalProps> = ({
  open,
  onClose,
  chapterId,
  bookId,
  passageTitle,
  selectedVerseNum,
  selectedVerseText,
  illustrationId,
}) => {
  const { addJournalEntry } = useStudyStore();
  const [speakerOrGroup, setSpeakerOrGroup] = useState('');
  const [takeaway, setTakeaway] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!open) return null;

  const refWithVerse = selectedVerseNum ? `${passageTitle}:${selectedVerseNum}` : passageTitle;
  const readParam = selectedVerseNum ? `${chapterId}:${selectedVerseNum}` : chapterId;
  const followLink =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?read=${readParam}`
      : `?read=${readParam}`;

  const buildRecapText = () => {
    const todayLabel = new Date().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const lines = [
      `Bituin Study Recap · ${refWithVerse}`,
      speakerOrGroup.trim() ? `${speakerOrGroup.trim()} (${todayLabel})` : todayLabel,
    ];
    if (selectedVerseText) {
      lines.push(`"${selectedVerseText}"`);
    }
    if (takeaway.trim()) {
      lines.push(`Takeaway: ${takeaway.trim()}`);
    }
    lines.push(`Follow along in Bituin: ${followLink}`);
    return lines.join('\n\n');
  };

  const handleShareRecap = async () => {
    const res = await shareWithNativeFallback({
      title: `Bituin Study Recap · ${refWithVerse}`,
      text: buildRecapText(),
    });
    if (res === 'shared') {
      setFeedback('Opened share sheet!');
    } else if (res === 'copied') {
      setFeedback('Recap copied — ready to paste into WhatsApp or group chat!');
    } else {
      setFeedback('Could not copy automatically.');
    }
  };

  const handleCopyLinkOnly = async () => {
    const res = await shareWithNativeFallback({
      title: `Follow along: ${refWithVerse}`,
      text: `Join our reading in Bituin (${refWithVerse}):`,
      url: followLink,
    });
    setFeedback(
      res === 'shared'
        ? 'Shared follow-along link!'
        : res === 'copied'
          ? 'Follow-along link copied!'
          : 'Could not copy link.'
    );
  };

  const handleSaveToJournal = () => {
    const content = [
      speakerOrGroup.trim() ? `Group / Speaker: ${speakerOrGroup.trim()}` : '',
      takeaway.trim(),
    ]
      .filter(Boolean)
      .join('\n\n');

    if (!content) {
      setFeedback('Add a speaker or quick takeaway before saving.');
      return;
    }

    addJournalEntry({
      verseReference: refWithVerse,
      bookId,
      passageSnapshotText: selectedVerseText || passageTitle,
      illustrationId,
      reactionTags: ['Sermon'],
      userReflectionText: content,
      linkedToPrayerList: false,
      prayerAnswered: false,
    });
    setFeedback('Saved to your Sermon & Study Journal!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#24221E]/50 backdrop-blur-xs animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-lg bg-[#FBF8F1] text-[#24221E] border border-[#D6CCBA] rounded-t-2xl sm:rounded-xl shadow-2xl p-5 sm:p-6 space-y-4 artisan-card">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B3A2B]">
              <Users className="w-3.5 h-3.5" />
              <span>Group &amp; Sermon Notes</span>
            </div>
            <h2 className="text-xl font-serif font-semibold text-[#24221E] mt-0.5">
              {refWithVerse}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-[#D6CCBA] bg-[#F4EFE4] hover:bg-[#ECE4D4] text-[#5B564D] cursor-pointer"
            aria-label="Close group study notes"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#7A746A] mb-1">
              Pastor, Leader, or Group Name (Optional)
            </label>
            <input
              type="text"
              value={speakerOrGroup}
              onChange={(e) => setSpeakerOrGroup(e.target.value)}
              placeholder="e.g. Sunday Homily · Fr. Thomas or Wednesday Study"
              className="w-full px-3 py-2 rounded-lg bg-[#F4EFE4] border border-[#D6CCBA] text-sm text-[#24221E] placeholder:text-[#8C867B] focus:outline-none focus:border-[#8B3A2B]"
            />
          </div>

          <div>
            <label className="block text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#7A746A] mb-1">
              Key Takeaway / Study Notes
            </label>
            <textarea
              rows={3}
              value={takeaway}
              onChange={(e) => setTakeaway(e.target.value)}
              placeholder="Jot down a question, takeaway, or prayer point to share or keep..."
              className="w-full px-3 py-2 rounded-lg bg-[#F4EFE4] border border-[#D6CCBA] text-sm text-[#24221E] placeholder:text-[#8C867B] focus:outline-none focus:border-[#8B3A2B]"
            />
          </div>
        </div>

        {feedback && (
          <div className="flex items-center gap-1.5 text-xs text-[#285842] bg-[#EBF2ED] border border-[#7A9A82]/40 rounded-md px-3 py-2">
            <Check className="w-3.5 h-3.5 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            onClick={handleShareRecap}
            className="flex-1 min-w-[160px] py-2.5 px-3.5 rounded-lg bg-[#8B3A2B] hover:bg-[#742E21] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Study Recap</span>
          </button>

          <button
            onClick={handleSaveToJournal}
            className="py-2.5 px-3.5 rounded-lg bg-[#24221E] hover:bg-[#3A3731] text-[#FBF8F1] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <PenLine className="w-3.5 h-3.5 text-[#E4C28D]" />
            <span>Save Note</span>
          </button>

          <button
            onClick={handleCopyLinkOnly}
            className="py-2.5 px-3 rounded-lg border border-[#D6CCBA] bg-[#F4EFE4] hover:bg-[#EDE3CE] text-xs font-medium text-[#24221E] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-[#8B3A2B]" />
            <span>Follow Link</span>
          </button>
        </div>
      </div>
    </div>
  );
};
