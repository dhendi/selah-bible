import React, { useState } from 'react';
import { X, Check, BookOpen, HeartHandshake } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStudyStore } from '../../store/useStudyStore';
import { StoryIllustration } from '../illustrations/StoryIllustration';
import {
  HEART_POSTURE_TAGS,
  JOURNAL_TEMPLATES,
  type JournalTemplateId,
} from '../../data/journalPrompts';
import { QuillEmblem } from '../ui/HandcraftedOrnaments';

export const SmartJournalModal: React.FC = () => {
  const {
    activeJournalTarget,
    closeJournalSheet,
    addJournalEntry,
    preferences,
    setActiveTab,
  } = useStudyStore();

  const [templateId, setTemplateId] = useState<JournalTemplateId>('soap');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Grateful']);
  const [reflectionText, setReflectionText] = useState('');
  const [linkToPrayer, setLinkToPrayer] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [prevJournalTarget, setPrevJournalTarget] = useState(activeJournalTarget);
  if (activeJournalTarget !== prevJournalTarget) {
    setPrevJournalTarget(activeJournalTarget);
    if (activeJournalTarget) {
      const initId = activeJournalTarget.initialTemplate ?? 'freeform';
      const tpl = JOURNAL_TEMPLATES.find((t) => t.id === initId) ?? JOURNAL_TEMPLATES[4];
      setTemplateId(tpl.id);
      setLinkToPrayer(tpl.defaultPrayerLinked);
      if (activeJournalTarget.initialPrompt) {
        setReflectionText(`Prompt: ${activeJournalTarget.initialPrompt}\n\n`);
      } else {
        setReflectionText(tpl.starterText);
      }
    }
  }

  if (!activeJournalTarget) return null;

  const fontClass = preferences.isDyslexicFont ? 'font-dyslexic' : 'font-sans';

  const applyTemplate = (id: JournalTemplateId) => {
    const tpl = JOURNAL_TEMPLATES.find((t) => t.id === id);
    if (!tpl) return;
    setTemplateId(id);
    setLinkToPrayer(tpl.defaultPrayerLinked);
    setReflectionText(tpl.starterText);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSave = () => {
    const tpl = JOURNAL_TEMPLATES.find((t) => t.id === templateId);
    const finalReflection =
      reflectionText.trim() ||
      `Remembering the message of ${activeJournalTarget.verseRef} today.`;

    const mergedTags = Array.from(
      new Set([
        ...(tpl && tpl.id !== 'freeform' ? [tpl.tagLabel] : []),
        ...(selectedTags.length > 0 ? selectedTags : ['Peaceful']),
      ])
    );

    addJournalEntry({
      verseReference: activeJournalTarget.verseRef,
      passageSnapshotText: activeJournalTarget.snapshotText,
      illustrationId: activeJournalTarget.illustrationId,
      reactionTags: mergedTags,
      userReflectionText: finalReflection,
      linkedToPrayerList: linkToPrayer,
      prayerAnswered: false,
      bookId: activeJournalTarget.bookId,
    });

    setSavedSuccess(true);
    try {
      confetti({
        particleCount: 40,
        spread: 55,
        origin: { y: 0.7 },
        colors: ['#8B3A2B', '#5A7D63', '#E4C28D'],
      });
    } catch {}

    setTimeout(() => {
      setSavedSuccess(false);
      setReflectionText('');
      setSelectedTags(['Grateful']);
      closeJournalSheet();
    }, 1100);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center pointer-events-auto">
      <div
        className="absolute inset-0 bg-[#24221E]/45 backdrop-blur-[2px] animate-fade-in"
        onClick={closeJournalSheet}
      />

      <div
        className={`relative w-full max-w-lg bg-[#FBF8F1] rounded-t-2xl sm:rounded-[6px] shadow-2xl border border-[#D8CCB6] p-5 pb-8 z-10 animate-slide-up max-h-[90vh] overflow-y-auto ${fontClass}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="w-10 h-1 bg-[#D6CBB8] rounded-full mx-auto mb-3 sm:hidden" />

        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-dashed border-[#D6CBB8] mb-4">
          <div className="flex items-center gap-2">
            <QuillEmblem className="w-5 h-5 text-[#8B3A2B]" />
            <h3 className="text-base font-serif font-bold text-[#24221E]">
              Notebook Entry
            </h3>
          </div>
          <button
            onClick={closeJournalSheet}
            className="p-1.5 rounded-[3px] hover:bg-[#F3EFE6] text-[#666158] cursor-pointer"
            aria-label="Close journal modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {savedSuccess ? (
          <div className="py-10 text-center space-y-3 animate-fade-in">
            <div className="w-14 h-14 rounded-full bg-[#EBF2ED] text-[#3F6349] flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-serif font-bold text-[#24221E]">
              Saved to Notebook!
            </h4>
            <p className="text-xs text-[#666158]">
              Revisit your reflections and answered prayers anytime in Saved.
            </p>
            <button
              onClick={() => {
                setSavedSuccess(false);
                closeJournalSheet();
                setActiveTab('library');
              }}
              className="text-xs font-semibold text-[#8B3A2B] underline cursor-pointer"
            >
              Open Saved &amp; Journal →
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Template Switcher */}
            <div>
              <div className="text-[0.625rem] uppercase tracking-[0.18em] font-semibold text-[#8C867B] mb-2">
                Choose a Format
              </div>
              <div className="flex flex-wrap gap-1.5">
                {JOURNAL_TEMPLATES.map((tpl) => {
                  const active = templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => applyTemplate(tpl.id)}
                      className={`px-2.5 py-1 rounded-[3px] text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#24221E] text-[#FBF8F1] border-[#24221E]'
                          : 'bg-[#F4EFE4] text-[#4A463F] border-[#D8CCB6] hover:bg-[#ECE3D2]'
                      }`}
                    >
                      {tpl.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Embedded "What I Read" Snapshot Card */}
            <div className="artisan-card p-3 flex gap-3 items-center">
              <div className="w-16 h-16 flex-shrink-0 rounded-[3px] overflow-hidden border border-[#D8CCB6]">
                <StoryIllustration
                  illustrationId={activeJournalTarget.illustrationId}
                  className="w-full h-full"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 text-[0.625rem] font-bold uppercase tracking-wider text-[#8B3A2B]">
                  <BookOpen className="w-3 h-3" />
                  <span>{activeJournalTarget.verseRef}</span>
                </div>
                <p className="text-xs font-serif italic text-[#4A463F] mt-1 leading-snug line-clamp-2">
                  “{activeJournalTarget.snapshotText}”
                </p>
              </div>
            </div>

            {/* Heart-Posture / Mood Stamps */}
            <div>
              <div className="text-[0.625rem] uppercase tracking-[0.18em] font-semibold text-[#8C867B] mb-2">
                Heart Posture
              </div>
              <div className="flex flex-wrap gap-1.5">
                {HEART_POSTURE_TAGS.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 rounded-[3px] text-xs font-medium border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#3F6349] text-white border-[#3F6349]'
                          : 'bg-[#FAF7F2] text-[#55534E] border-[#D8CCB6] hover:bg-[#F3EFE6]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ruled Notebook Textarea */}
            <div>
              <label className="block text-[0.625rem] uppercase tracking-[0.18em] font-semibold text-[#8C867B] mb-1.5">
                Your Page
              </label>
              <textarea
                rows={6}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Write a prayer, reflection, or what God is teaching you today..."
                className="w-full p-3.5 rounded-[4px] bg-[#FAF7F2] border border-[#D8CCB6] border-l-4 border-l-[#8B3A2B]/65 font-serif text-sm text-[#24221E] placeholder-[#8E8B83] focus:outline-none focus:border-[#8B3A2B] resize-y leading-[1.75]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(transparent, transparent 27px, rgba(214, 203, 184, 0.45) 28px)',
                  backgroundPositionY: '6px',
                }}
              />
            </div>

            {/* Prayer List Link Toggle */}
            <label className="flex items-center justify-between p-3 artisan-card cursor-pointer">
              <div className="flex items-center gap-2.5">
                <HeartHandshake className="w-4 h-4 text-[#8B3A2B]" />
                <div>
                  <div className="text-xs font-semibold text-[#24221E]">
                    Include in Prayer List
                  </div>
                  <div className="text-[0.6875rem] text-[#666158]">
                    Track ongoing &amp; answered prayers
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={linkToPrayer}
                onChange={(e) => setLinkToPrayer(e.target.checked)}
                className="w-4 h-4 accent-[#8B3A2B] cursor-pointer"
              />
            </label>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="w-full py-3 rounded-[3px] bg-[#24221E] hover:bg-[#3A3731] text-[#FBF8F1] font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-[2px_2px_0px_#C8B99F] cursor-pointer"
            >
              <Check className="w-4 h-4 text-[#E4C28D]" />
              <span>Save to Notebook</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
