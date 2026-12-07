import React, { useEffect, useRef, useState } from 'react';
import { X, Sliders, ZoomIn, Eye, Volume2, Square } from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { getNarratorVoiceOption } from '../../utils/speechVoice';
import { VoicePickerModal } from '../audio/VoicePickerModal';

export const TypographyDrawer: React.FC = () => {
  const {
    showTypographyDrawer,
    setShowTypographyDrawer,
    preferences,
    updatePreferences,
    isSelahPlus,
  } = useStudyStore();

  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [isTestingVoice, setIsTestingVoice] = useState(false);
  const testAudioRef = useRef<HTMLAudioElement | null>(null);

  const stopVoiceTest = () => {
    if (testAudioRef.current) {
      testAudioRef.current.pause();
      testAudioRef.current.currentTime = 0;
      testAudioRef.current = null;
    }
    setIsTestingVoice(false);
  };

  useEffect(() => {
    if (!showTypographyDrawer) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      stopVoiceTest();
    };
  }, [showTypographyDrawer]);

  if (!showTypographyDrawer) return null;

  const currentScale = preferences.uiScale || 'normal';

  const handleScaleSelect = (scale: 'normal' | 'large' | 'xlarge') => {
    const suggestedFontSize =
      scale === 'xlarge'
        ? Math.max(preferences.fontSize, 24)
        : scale === 'large'
          ? Math.max(preferences.fontSize, 21)
          : preferences.fontSize;
    updatePreferences({ uiScale: scale, fontSize: suggestedFontSize });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4 pointer-events-auto">
      <div
        className="absolute inset-0 bg-[#2C2C2A]/35 backdrop-blur-xs animate-fade-in"
        onClick={() => setShowTypographyDrawer(false)}
      />

      <div
        className="relative w-full max-w-lg bg-[#FAF7F2] rounded-t-[28px] sm:rounded-3xl shadow-2xl border border-[#E8E2D7] z-10 animate-slide-up max-h-[88dvh] flex flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Display Size and Reading Comfort"
      >
        {/* Fixed Header */}
        <div className="flex-shrink-0 px-5 pt-4 pb-3 border-b border-[#E8E2D7] bg-[#FAF7F2]">
          <div className="w-12 h-1.5 bg-[#DED7CB] rounded-full mx-auto mb-3 sm:hidden" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#7A9A82]" />
              <h3 className="text-base font-bold text-[#2C2C2A]">Display Size &amp; Reading Comfort</h3>
            </div>
            <button
              onClick={() => setShowTypographyDrawer(false)}
              className="p-2 rounded-full hover:bg-[#F3EFE6] text-[#76746E] cursor-pointer"
              aria-label="Close display settings"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Settings Body */}
        <div
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >

        {/* Whole-App UI & Button Size selector */}
        <div className="mb-4 bg-[#EBF2ED]/70 p-3.5 rounded-2xl border border-[#7A9A82]/35">
          <div className="flex items-center gap-2 text-xs font-bold text-[#2C2C2A] mb-1">
            <ZoomIn className="w-4 h-4 text-[#5A7D63]" />
            <span>Buttons, Menus & Whole App Size</span>
          </div>
          <p className="text-[0.6875rem] text-[#55534E] mb-3 leading-snug">
            Makes buttons, book pickers, tabs, word popups, and labels bigger & easier to tap everywhere.
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'normal', label: 'Standard', note: 'Default' },
              { id: 'large', label: 'Large', note: 'Bigger UI' },
              { id: 'xlarge', label: 'Extra Large', note: 'Easy Read' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleScaleSelect(opt.id as 'normal' | 'large' | 'xlarge')}
                className={`py-2.5 px-2 rounded-xl border text-center transition-all cursor-pointer ${
                  currentScale === opt.id
                    ? 'bg-[#5A7D63] text-white border-[#5A7D63] shadow-xs'
                    : 'bg-[#FAF7F2] text-[#2C2C2A] border-[#D8D1C4] hover:bg-[#EBE5DA]'
                }`}
              >
                <div className="text-xs font-bold">{opt.label}</div>
                <div
                  className={`text-[0.625rem] mt-0.5 ${
                    currentScale === opt.id ? 'text-white/85' : 'text-[#76746E]'
                  }`}
                >
                  {opt.note}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Live Scripture Font Size Slider + Quick Presets */}
        <div className="mb-4 bg-[#F3EFE6] p-3.5 rounded-2xl border border-[#E5DFD5]">
          <div className="flex items-center justify-between text-xs font-semibold text-[#2C2C2A] mb-2">
            <span>Bible Reading Text Size</span>
            <span className="text-[#5A7D63] font-mono">{preferences.fontSize}px</span>
          </div>
          <div className="flex items-center gap-3 mb-2.5">
            <span className="text-xs text-[#76746E] font-serif">A</span>
            <input
              type="range"
              min="15"
              max="30"
              step="1"
              value={preferences.fontSize}
              onChange={(e) => updatePreferences({ fontSize: parseInt(e.target.value, 10) })}
              className="w-full accent-[#7A9A82] cursor-pointer"
              aria-label="Bible reading text size"
            />
            <span className="text-lg text-[#2C2C2A] font-serif font-bold">A</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { label: 'Compact', px: 16 },
              { label: 'Regular', px: 18 },
              { label: 'Large', px: 22 },
              { label: 'Huge', px: 26 },
            ].map((preset) => (
              <button
                key={preset.label}
                onClick={() => updatePreferences({ fontSize: preset.px })}
                className={`min-w-0 truncate py-1.5 px-1 rounded-lg text-[0.6875rem] font-semibold border transition-all cursor-pointer ${
                  preferences.fontSize === preset.px
                    ? 'bg-[#7A9A82] text-white border-[#7A9A82]'
                    : 'bg-[#FAF7F2] text-[#2C2C2A] border-[#E5DFD5] hover:bg-[#EBE5DA]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Line Spacing selector */}
        <div className="mb-4 bg-[#F3EFE6] p-3.5 rounded-2xl border border-[#E5DFD5]">
          <div className="text-xs font-semibold text-[#2C2C2A] mb-2">Line Spacing</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Compact', val: 1.5 },
              { label: 'Standard', val: 1.8 },
              { label: 'Generous', val: 2.2 },
            ].map((option) => (
              <button
                key={option.label}
                onClick={() => updatePreferences({ lineHeight: option.val })}
                className={`min-w-0 truncate py-2 px-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                  preferences.lineHeight === option.val
                    ? 'bg-[#7A9A82] text-white border-[#7A9A82] shadow-xs'
                    : 'bg-[#FAF7F2] text-[#2C2C2A] border-[#E5DFD5] hover:bg-[#EBE5DA]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Font Family Selection */}
        <div className="mb-4 bg-[#F3EFE6] p-3.5 rounded-2xl border border-[#E5DFD5]">
          <div className="text-xs font-semibold text-[#2C2C2A] mb-2">Typeface Style</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'serif', label: 'Serif', fontClass: 'font-serif' },
              { id: 'sans', label: 'Sans-Serif', fontClass: 'font-sans' },
              { id: 'dyslexic', label: 'Easy-Read', fontClass: 'font-dyslexic font-medium' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() =>
                  updatePreferences({
                    fontFamily: item.id as any,
                    isDyslexicFont: item.id === 'dyslexic',
                  })
                }
                className={`py-2.5 px-2 rounded-xl text-xs border text-center transition-all cursor-pointer ${
                  preferences.fontFamily === item.id
                    ? 'bg-[#7A9A82] text-white border-[#7A9A82] shadow-xs'
                    : 'bg-[#FAF7F2] text-[#2C2C2A] border-[#E5DFD5] hover:bg-[#EBE5DA]'
                } ${item.fontClass}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Audio Speech Rate */}
        <div className="mb-4 bg-[#F3EFE6] p-3.5 rounded-2xl border border-[#E5DFD5]">
          <div className="text-xs font-semibold text-[#2C2C2A] mb-2">Read-Aloud Voice Speed</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: '0.8× Slower', val: 0.8 },
              { label: '1.0× Normal', val: 1.0 },
              { label: '1.15× Brisk', val: 1.15 },
            ].map((sp) => (
              <button
                key={sp.label}
                onClick={() => updatePreferences({ audioSpeechRate: sp.val })}
                className={`py-2 px-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                  Math.abs((preferences.audioSpeechRate || 1.0) - sp.val) < 0.05
                    ? 'bg-[#7A9A82] text-white border-[#7A9A82] shadow-xs'
                    : 'bg-[#FAF7F2] text-[#2C2C2A] border-[#E5DFD5] hover:bg-[#EBE5DA]'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>

        {/* Narrator Voice Selection */}
        <div className="mb-4 bg-[#F3EFE6] p-3.5 rounded-2xl border border-[#E5DFD5] flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-[#2C2C2A]">Narrator Voice</div>
            <div className="text-xs text-[#76746E]">
              {getNarratorVoiceOption(preferences.preferredVoiceURI, isSelahPlus).name} ·{' '}
              {getNarratorVoiceOption(preferences.preferredVoiceURI, isSelahPlus).subtitle}
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (isTestingVoice) {
                  stopVoiceTest();
                  return;
                }
                const voice = getNarratorVoiceOption(preferences.preferredVoiceURI, isSelahPlus);
                const audio = new Audio(voice.previewUrl);
                audio.playbackRate = preferences.audioSpeechRate || 1.0;
                audio.onended = () => {
                  testAudioRef.current = null;
                  setIsTestingVoice(false);
                };
                audio.onerror = () => {
                  testAudioRef.current = null;
                  setIsTestingVoice(false);
                };
                testAudioRef.current = audio;
                setIsTestingVoice(true);
                void audio.play().catch(() => stopVoiceTest());
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF7F2] hover:bg-[#EBE5DA] border border-[#DED7CB] text-[0.6875rem] font-semibold text-[#8B3A2B] cursor-pointer"
            >
              {isTestingVoice ? (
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
            <button
              type="button"
              onClick={() => {
                stopVoiceTest();
                setShowVoiceModal(true);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#285842] hover:bg-[#1F4634] text-[0.6875rem] font-semibold text-white cursor-pointer"
            >
              <span>Change</span>
            </button>
          </div>
        </div>

        <VoicePickerModal
          open={showVoiceModal}
          onClose={() => setShowVoiceModal(false)}
        />

        {/* Accessibility Toggles */}
        <div className="space-y-2.5">
          {/* High Contrast Ink toggle */}
          <label className="flex items-center justify-between p-3 rounded-xl bg-[#F3EFE6] border border-[#E5DFD5] cursor-pointer">
            <div className="flex items-start gap-2.5 pr-2">
              <Eye className="w-4 h-4 text-[#5A7D63] mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-xs font-semibold text-[#2C2C2A]">High-Contrast Dark Ink</div>
                <div className="text-[0.6875rem] text-[#76746E]">
                  Darkens light grey labels and borders for clearer reading
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.highContrast}
              onChange={(e) => updatePreferences({ highContrast: e.target.checked })}
              className="w-5 h-5 accent-[#7A9A82] cursor-pointer flex-shrink-0"
            />
          </label>

          {/* Sanctuary / Pew Mode (Low-Glare Dark) */}
          <label className="flex items-center justify-between p-3 rounded-xl bg-[#F3EFE6] border border-[#E5DFD5] cursor-pointer">
            <div className="pr-2">
              <div className="text-xs font-semibold text-[#2C2C2A]">Sanctuary / Pew Mode</div>
              <div className="text-[0.6875rem] text-[#76746E]">
                Low-glare warm dark screen for quiet churches, Mass, and evening reading
              </div>
            </div>
            <input
              type="checkbox"
              checked={Boolean(preferences.sanctuaryMode)}
              onChange={(e) =>
                updatePreferences({
                  sanctuaryMode: e.target.checked,
                  highContrast: e.target.checked ? false : preferences.highContrast,
                })
              }
              className="w-5 h-5 accent-[#8B3A2B] cursor-pointer flex-shrink-0"
            />
          </label>

          {/* Dyslexia mode quick switch */}
          <label className="flex items-center justify-between p-3 rounded-xl bg-[#F3EFE6] border border-[#E5DFD5] cursor-pointer">
            <div className="pr-2">
              <div className="text-xs font-semibold text-[#2C2C2A]">Dyslexia-Friendly Font (Lexend)</div>
              <div className="text-[0.6875rem] text-[#76746E]">
                Weighted base shapes and wider letter spacing
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.isDyslexicFont}
              onChange={(e) =>
                updatePreferences({
                  isDyslexicFont: e.target.checked,
                  fontFamily: e.target.checked ? 'dyslexic' : 'serif',
                })
              }
              className="w-5 h-5 accent-[#7A9A82] cursor-pointer flex-shrink-0"
            />
          </label>

          {/* Highlight Connections toggle */}
          <label className="flex items-center justify-between p-3 rounded-xl bg-[#F3EFE6] border border-[#E5DFD5] cursor-pointer">
            <div className="pr-2">
              <div className="text-xs font-semibold text-[#2C2C2A]">Mark Study Terms</div>
              <div className="text-[0.6875rem] text-[#76746E]">
                Subtle dotted ink underlines on linked words and people
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.highlightConnections}
              onChange={(e) => updatePreferences({ highlightConnections: e.target.checked })}
              className="w-5 h-5 accent-[#7A9A82] cursor-pointer flex-shrink-0"
            />
          </label>
        </div>
        </div>

        {/* Fixed Bottom Done Bar */}
        <div className="flex-shrink-0 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#E8E2D7] bg-[#FAF7F2]">
          <button
            onClick={() => setShowTypographyDrawer(false)}
            className="w-full py-2.5 rounded-xl bg-[#5A7D63] hover:bg-[#4C6B54] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
