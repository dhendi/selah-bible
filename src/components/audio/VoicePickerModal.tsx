import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Sparkles, Square, Volume2, X } from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import {
  KOKORO_VOICE_URI,
  createNaturalUtterance,
  formatShortVoiceLabel,
  getActiveVoiceDisplayName,
  getRankedEnglishVoices,
  getVoiceQualityBadge,
  pickBestNaturalVoice,
} from '../../utils/speechVoice';

interface VoicePickerModalProps {
  open: boolean;
  onClose: () => void;
  /** Shows the free pre-recorded Kokoro story narrator option when true */
  includeStoryKokoroOption?: boolean;
}

const SAMPLE_VERSE = 'The Lord is my shepherd; I shall not want.';

export const VoicePickerModal: React.FC<VoicePickerModalProps> = ({
  open,
  onClose,
  includeStoryKokoroOption = false,
}) => {
  const { preferences, updatePreferences } = useStudyStore();
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() =>
    getRankedEnglishVoices(),
  );
  const [previewingId, setPreviewingId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const syncVoices = () => setVoices(getRankedEnglishVoices());
    window.speechSynthesis.addEventListener?.('voiceschanged', syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoices);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setPreviewingId(null);
    };
  }, [open]);

  if (!open) return null;

  const currentURI = preferences.preferredVoiceURI || '';
  const bestAuto = pickBestNaturalVoice();

  const stopPreview = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPreviewingId(null);
  };

  const handlePreviewVoice = (voiceURI: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (previewingId === voiceURI) {
      stopPreview();
      return;
    }
    window.speechSynthesis.cancel();
    setPreviewingId(voiceURI);
    const utt = createNaturalUtterance(SAMPLE_VERSE, {
      rate: preferences.audioSpeechRate || 1.0,
      preferredVoiceURI: voiceURI || undefined,
    });
    utt.onend = () => setPreviewingId(null);
    utt.onerror = () => setPreviewingId(null);
    window.speechSynthesis.speak(utt);
  };

  const handleSelectVoice = (voiceURI: string) => {
    updatePreferences({ preferredVoiceURI: voiceURI });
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
        aria-label="Choose Read-Aloud Voice"
      >
        {/* Header */}
        <div className="flex-shrink-0 px-5 pt-4 pb-3 border-b border-[#E8E2D7] bg-[#FAF7F2]">
          <div className="w-12 h-1.5 bg-[#DED7CB] rounded-full mx-auto mb-3 sm:hidden" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-[#8B3A2B]" />
              <h3 className="text-base font-bold text-[#2C2C2A]">Choose Free Voice</h3>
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
          <p className="text-[0.6875rem] text-[#76746E] mt-1">
            Built-in browser &amp; open-source voices only — always free, no Gemini TTS.
          </p>
        </div>

        {/* Voice Speed Quick Strip */}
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

        {/* Scrollable Voice List */}
        <div
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-3 space-y-2"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {/* Auto Best Free Natural Voice */}
          <div
            className={`flex items-center justify-between gap-2 p-3 rounded-2xl border transition-all ${
              currentURI === ''
                ? 'bg-[#EBF2ED] border-[#7A9A82] shadow-xs'
                : 'bg-white border-[#E5DFD5] hover:border-[#C9BFA9]'
            }`}
          >
            <button
              type="button"
              onClick={() => handleSelectVoice('')}
              className="flex-1 text-left flex items-start gap-2.5 cursor-pointer min-w-0"
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  currentURI === ''
                    ? 'bg-[#285842] text-white'
                    : 'border border-[#C9BFA9] bg-[#FAF7F2]'
                }`}
              >
                {currentURI === '' && <Check className="w-3 h-3" />}
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#2C2C2A] flex items-center gap-1.5 flex-wrap">
                  <span>Auto (Best Free Voice)</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#285842]/10 text-[#285842] text-[0.625rem] font-semibold">
                    Recommended
                  </span>
                </div>
                <div className="text-[0.6875rem] text-[#76746E] truncate mt-0.5">
                  {bestAuto ? `Currently using ${formatShortVoiceLabel(bestAuto)}` : 'Best natural device voice'}
                </div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => handlePreviewVoice('__auto_preview__')}
              aria-label="Preview Auto voice"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#EBE5DA] border border-[#DED7CB] text-[0.6875rem] font-semibold text-[#8B3A2B] cursor-pointer shrink-0"
            >
              {previewingId === '__auto_preview__' ? (
                <>
                  <Square className="w-3 h-3 fill-current" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3 h-3" />
                  <span>Test</span>
                </>
              )}
            </button>
          </div>

          {/* Optional Free Kokoro Pre-Recorded Story Narrator (never Gemini TTS) */}
          {includeStoryKokoroOption && (
            <div
              className={`flex items-center justify-between gap-2 p-3 rounded-2xl border transition-all ${
                currentURI === KOKORO_VOICE_URI
                  ? 'bg-[#EBF2ED] border-[#7A9A82] shadow-xs'
                  : 'bg-white border-[#E5DFD5] hover:border-[#C9BFA9]'
              }`}
            >
              <button
                type="button"
                onClick={() => handleSelectVoice(KOKORO_VOICE_URI)}
                className="flex-1 text-left flex items-start gap-2.5 cursor-pointer min-w-0"
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    currentURI === KOKORO_VOICE_URI
                      ? 'bg-[#285842] text-white'
                      : 'border border-[#C9BFA9] bg-[#FAF7F2]'
                  }`}
                >
                  {currentURI === KOKORO_VOICE_URI && <Check className="w-3 h-3" />}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2C2C2A] flex items-center gap-1.5 flex-wrap">
                    <Sparkles className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0" />
                    <span>Kokoro Story Studio</span>
                    <span className="px-1.5 py-0.5 rounded-full bg-[#8B3A2B]/10 text-[#8B3A2B] text-[0.625rem] font-semibold">
                      Free Open-Source · 51 Stories
                    </span>
                  </div>
                  <div className="text-[0.6875rem] text-[#76746E] mt-0.5">
                    Uses free Kokoro recordings when available, else your best device voice.
                  </div>
                </div>
              </button>
            </div>
          )}

          {/* Individual Free Device & Browser Voices */}
          <div className="pt-1 pb-0.5 px-1 text-[0.625rem] font-bold uppercase tracking-wider text-[#76746E]">
            Free Device &amp; Browser Voices ({voices.length})
          </div>

          {voices.length === 0 ? (
            <div className="p-4 rounded-2xl bg-[#F3EFE6] border border-[#E5DFD5] text-xs text-[#6F6B64] text-center">
              No extra browser voices detected yet. Selah will use your device’s default free voice automatically.
            </div>
          ) : (
            voices.map((v) => {
              const selected = currentURI === v.voiceURI || currentURI === v.name;
              const badge = getVoiceQualityBadge(v);
              const isPreviewing = previewingId === v.voiceURI;
              return (
                <div
                  key={v.voiceURI}
                  className={`flex items-center justify-between gap-2 p-2.5 rounded-2xl border transition-all ${
                    selected
                      ? 'bg-[#EBF2ED] border-[#7A9A82] shadow-xs'
                      : 'bg-white border-[#E5DFD5] hover:border-[#C9BFA9]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectVoice(v.voiceURI)}
                    className="flex-1 text-left flex items-start gap-2.5 cursor-pointer min-w-0"
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        selected
                          ? 'bg-[#285842] text-white'
                          : 'border border-[#C9BFA9] bg-[#FAF7F2]'
                      }`}
                    >
                      {selected && <Check className="w-3 h-3" />}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#2C2C2A] truncate">
                        {formatShortVoiceLabel(v)}
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                        <span className="text-[0.625rem] text-[#76746E]">{v.lang}</span>
                        <span
                          className={`px-1.5 py-0.2 rounded-full text-[0.6rem] font-semibold ${
                            badge === 'Natural'
                              ? 'bg-[#EBF2ED] text-[#285842]'
                              : 'bg-[#F3EFE6] text-[#6F6B64]'
                          }`}
                        >
                          {badge} · Free
                        </span>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePreviewVoice(v.voiceURI)}
                    aria-label={`Preview ${formatShortVoiceLabel(v)}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#EBE5DA] border border-[#DED7CB] text-[0.6875rem] font-semibold text-[#8B3A2B] cursor-pointer shrink-0"
                  >
                    {isPreviewing ? (
                      <>
                        <Square className="w-3 h-3 fill-current" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3 h-3" />
                        <span>Test</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#E8E2D7] bg-[#FAF7F2]">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-[#285842] hover:bg-[#1F4634] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

interface VoicePickerTriggerProps {
  /** Shows the free pre-recorded Kokoro story narrator option inside the picker */
  includeStoryKokoroOption?: boolean;
  /** Compact inline styling suitable for sticky reader toolbars */
  variant?: 'pill' | 'inline';
  className?: string;
}

/**
 * Button showing the active free non-Gemini voice and opening VoicePickerModal.
 */
export const VoicePickerTrigger: React.FC<VoicePickerTriggerProps> = ({
  includeStoryKokoroOption = false,
  variant = 'pill',
  className = '',
}) => {
  const { preferences } = useStudyStore();
  const [open, setOpen] = useState(false);
  const [, setVoiceTick] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const onVoicesChanged = () => setVoiceTick((t) => t + 1);
    window.speechSynthesis.addEventListener?.('voiceschanged', onVoicesChanged);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoicesChanged);
    };
  }, []);

  const voiceLabel = getActiveVoiceDisplayName(preferences.preferredVoiceURI);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Choose free read-aloud voice (${voiceLabel})`}
        title={`Voice: ${voiceLabel} (free, non-Gemini)`}
        className={
          variant === 'inline'
            ? `flex items-center gap-1 text-[0.6875rem] font-semibold text-[#666158] hover:text-[#24221E] transition-colors cursor-pointer ${className}`
            : `inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full border border-[#DED7CB] bg-[#FAF7F2] hover:bg-[#F3EFE6] text-xs font-semibold text-[#484642] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${className}`
        }
      >
        <span>{variant === 'inline' ? 'Voice' : voiceLabel}</span>
        <ChevronDown className="w-3 h-3 text-[#8B3A2B] shrink-0" />
      </button>

      <VoicePickerModal
        open={open}
        onClose={() => setOpen(false)}
        includeStoryKokoroOption={includeStoryKokoroOption}
      />
    </>
  );
};
