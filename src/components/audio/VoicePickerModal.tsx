import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Lock, Sparkles, Square, Volume2, X } from 'lucide-react';
import { useT } from '../../i18n/uiStrings';
import { useStudyStore } from '../../store/useStudyStore';
import {
  NARRATOR_VOICES,
  getActiveVoiceDisplayName,
  resolveNarratorVoiceId,
  type NarratorVoiceOption,
} from '../../utils/speechVoice';

interface VoicePickerModalProps {
  open: boolean;
  onClose: () => void;
}

export const VoicePickerModal: React.FC<VoicePickerModalProps> = ({ open, onClose }) => {
  const { t } = useT();
  const { preferences, updatePreferences, isSelahPlus, openSelahPlusModal } = useStudyStore();
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stopPreview = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPreviewingId(null);
  };

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      stopPreview();
    };
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  const activeId = resolveNarratorVoiceId(preferences.preferredVoiceURI, isSelahPlus);

  const handleSelectVoice = (voice: NarratorVoiceOption) => {
    if (voice.isPremium && !isSelahPlus) {
      stopPreview();
      onClose();
      openSelahPlusModal('audio');
      return;
    }
    updatePreferences({ preferredVoiceURI: voice.id });
  };

  const handlePreviewVoice = (voice: NarratorVoiceOption) => {
    if (previewingId === voice.id) {
      stopPreview();
      return;
    }
    stopPreview();
    const audio = new Audio(voice.previewUrl);
    audio.playbackRate = preferences.audioSpeechRate || 1.0;
    audio.onended = () => {
      audioRef.current = null;
      setPreviewingId(null);
    };
    audio.onerror = () => {
      audioRef.current = null;
      setPreviewingId(null);
    };
    audioRef.current = audio;
    setPreviewingId(voice.id);
    void audio.play().catch(() => {
      stopPreview();
    });
  };

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4 pointer-events-auto">
      <div
        className="absolute inset-0 bg-[#2C2C2A]/35 backdrop-blur-xs animate-fade-in"
        onClick={onClose}
      />

      <div
        className="relative w-full max-w-md bg-[#FAF7F2] rounded-t-[28px] sm:rounded-3xl shadow-2xl border border-[#E8E2D7] z-10 animate-slide-up max-h-[85dvh] flex flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Choose Voice"
      >
        <div className="flex-shrink-0 px-5 pt-4 pb-3 border-b border-[#E8E2D7] bg-[#FAF7F2]">
          <div className="w-12 h-1.5 bg-[#DED7CB] rounded-full mx-auto mb-3 sm:hidden" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-[#8B3A2B]" />
              <h3 className="text-base font-bold text-[#2C2C2A]">Choose Voice</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#F3EFE6] text-[#76746E] cursor-pointer"
              aria-label="Close voice selector"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-shrink-0 px-5 py-2.5 bg-[#F3EFE6]/70 border-b border-[#E5DFD5] flex items-center justify-between gap-2">
          <span className="text-[0.6875rem] font-semibold text-[#5C5852]">Speed</span>
          <div className="flex items-center gap-1.5">
            {[
              { label: '0.8×', val: 0.8 },
              { label: '1.0×', val: 1.0 },
              { label: '1.15×', val: 1.15 },
            ].map((sp) => (
              <button
                key={sp.label}
                type="button"
                onClick={() => updatePreferences({ audioSpeechRate: sp.val })}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  Math.abs((preferences.audioSpeechRate || 1.0) - sp.val) < 0.05
                    ? 'bg-[#285842] text-white border-[#285842]'
                    : 'bg-[#FAF7F2] text-[#2C2C2A] border-[#D8D1C4] hover:bg-[#EAE3D5]'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 py-4 space-y-2.5">
          {NARRATOR_VOICES.map((voice) => {
            const locked = Boolean(voice.isPremium && !isSelahPlus);
            const selected = !locked && activeId === voice.id;
            const isPreviewing = previewingId === voice.id;
            return (
              <div
                key={voice.id}
                className={`flex items-center justify-between gap-2 p-3 rounded-2xl border transition-all ${
                  selected
                    ? 'bg-[#EBF2ED] border-[#7A9A82] shadow-xs'
                    : locked
                      ? 'bg-[#F8F5EE] border-[#E5DFD5] hover:border-[#D6C7B2]'
                      : 'bg-white border-[#E5DFD5] hover:border-[#C9BFA9]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectVoice(voice)}
                  className="flex-1 text-left flex items-center gap-3 cursor-pointer min-w-0"
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      selected
                        ? 'bg-[#285842] text-white'
                        : locked
                          ? 'bg-[#F3E9D2] border border-[#D6CCBA] text-[#8B3A2B]'
                          : 'border border-[#C9BFA9] bg-[#FAF7F2]'
                    }`}
                  >
                    {selected ? (
                      <Check className="w-3 h-3" />
                    ) : locked ? (
                      <Lock className="w-2.5 h-2.5" />
                    ) : null}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#2C2C2A] flex items-center gap-1.5 flex-wrap">
                      <span>{voice.name}</span>
                      {locked && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-[#8B3A2B] text-[0.6rem] font-bold">
                          <Sparkles className="w-2.5 h-2.5" />
                          Liham+
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#76746E]">{voice.subtitle}</div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handlePreviewVoice(voice)}
                  aria-label={`Test ${voice.name}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#EBE5DA] border border-[#DED7CB] text-xs font-semibold text-[#8B3A2B] cursor-pointer shrink-0"
                >
                  {isPreviewing ? (
                    <>
                      <Square className="w-3 h-3 fill-current" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Test</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex-shrink-0 px-5 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#E8E2D7] bg-[#FAF7F2]">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-[#285842] hover:bg-[#1F4634] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {t('lang.close')}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

interface VoicePickerTriggerProps {
  variant?: 'pill' | 'inline';
  className?: string;
}

export const VoicePickerTrigger: React.FC<VoicePickerTriggerProps> = ({
  variant = 'pill',
  className = '',
}) => {
  const { preferences, isSelahPlus } = useStudyStore();
  const [open, setOpen] = useState(false);
  const voiceLabel = getActiveVoiceDisplayName(preferences.preferredVoiceURI, isSelahPlus);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Choose voice (${voiceLabel})`}
        title={`Voice: ${voiceLabel}`}
        className={
          variant === 'inline'
            ? `flex items-center gap-1 text-[0.6875rem] font-semibold text-[#666158] hover:text-[#24221E] transition-colors cursor-pointer ${className}`
            : `inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full border border-[#DED7CB] bg-[#FAF7F2] hover:bg-[#F3EFE6] text-xs font-semibold text-[#484642] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${className}`
        }
      >
        <span>{variant === 'inline' ? 'Voice' : voiceLabel}</span>
        <ChevronDown className="w-3 h-3 text-[#8B3A2B] shrink-0" />
      </button>

      <VoicePickerModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};
