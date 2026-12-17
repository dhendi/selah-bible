import React, { useState } from 'react';
import {
  CloudRain,
  ListMusic,
  Moon,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  Waves,
  X,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { useT } from '../../i18n/uiStrings';
import { globalAudioPlayer, useAudioPlayer } from '../../store/useAudioPlayer';
import type { AmbientSoundMode } from '../../utils/ambientSoundscape';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  }
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

const SLEEP_OPTIONS: Array<{ label: string; value: number | 'end_of_track' | null }> = [
  { label: 'Off', value: null },
  { label: '10m', value: 10 },
  { label: '15m', value: 15 },
  { label: '30m', value: 30 },
  { label: '45m', value: 45 },
  { label: '1h', value: 60 },
  { label: '90m', value: 90 },
  { label: '2h', value: 120 },
  { label: 'End', value: 'end_of_track' },
];

const AMBIENT_OPTIONS: Array<{ id: AmbientSoundMode; label: string; plusOnly?: boolean }> = [
  { id: 'none', label: 'Quiet' },
  { id: 'rain', label: 'Rain', plusOnly: true },
  { id: 'stream', label: 'Stream', plusOnly: true },
  { id: 'night', label: 'Night Calm', plusOnly: true },
];

export const MiniAudioPlayer: React.FC = () => {
  const { t } = useT();
  const {
    track,
    queue,
    queueIndex,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    playbackRate,
    autoAdvance,
    sleepTimerMode,
    sleepRemainingSec,
    sleepTargetMinutes,
    bedtimePanelOpen,
    ambientMode,
    ambientVolume,
  } = useAudioPlayer();

  const { isSelahPlus, openSelahPlusModal } = useStudyStore();
  const [customHours, setCustomHours] = useState<string>('0');
  const [customMinutes, setCustomMinutes] = useState<string>('20');

  if (!track) return null;

  const safeDur = duration > 0 ? duration : 1;
  const clampedTime = Math.min(safeDur, Math.max(0, currentTime));
  const hasQueue = queue.length > 1;
  const isSleepActive = sleepTimerMode !== 'off';

  const handleSelectSleep = (opt: (typeof SLEEP_OPTIONS)[number]) => {
    globalAudioPlayer.setSleepTimer(opt.value);
    if (typeof opt.value === 'number') {
      setCustomHours(String(Math.floor(opt.value / 60)));
      setCustomMinutes(String(opt.value % 60));
    }
  };

  const handleApplyCustomSleep = (e: React.FormEvent) => {
    e.preventDefault();
    const h = Math.max(0, Math.min(24, Number.parseInt(customHours || '0', 10) || 0));
    const m = Math.max(0, Number.parseInt(customMinutes || '0', 10) || 0);
    const totalMins = Math.min(1440, h * 60 + m);
    if (totalMins <= 0) return;
    globalAudioPlayer.setSleepTimer(totalMins);
    setCustomHours(String(Math.floor(totalMins / 60)));
    setCustomMinutes(String(totalMins % 60));
  };

  const handleSelectAmbient = (opt: (typeof AMBIENT_OPTIONS)[number]) => {
    if (opt.plusOnly && !isSelahPlus) {
      openSelahPlusModal('audio');
      return;
    }
    globalAudioPlayer.setAmbientMode(opt.id);
  };

  return (
    <div
      role="region"
      aria-label="Audio Player"
      style={{ bottom: 'var(--selah-footer-h, 57px)' }}
      className="sticky z-30 mx-auto w-full max-w-4xl px-3 pb-1.5 pointer-events-none"
    >
      <div className="pointer-events-auto rounded-lg border border-[#D6CBB8] bg-[#FAF7F2]/95 backdrop-blur-md shadow-md px-3 py-2 flex flex-col gap-1.5">
        {bedtimePanelOpen && (
          <div className="pb-2 mb-1 border-b border-[#E5DFD5] space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#2C4A3E]">
                <Moon className="w-3.5 h-3.5 text-[#8B3A2B]" />
                <span>Sleep Timer &amp; Bedtime Audio</span>
              </div>
              <div className="flex items-center gap-2">
                {sleepTimerMode === 'minutes' && sleepRemainingSec !== null && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-[0.6875rem] font-bold text-[#8B3A2B] tabular-nums">
                    {formatTime(sleepRemainingSec)} left
                  </span>
                )}
                {!isSelahPlus && (
                  <button
                    type="button"
                    onClick={() => openSelahPlusModal('audio')}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-[0.625rem] font-bold text-[#8B3A2B] cursor-pointer"
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>Liham+</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[0.65rem] font-semibold text-[#6F6B64] mr-0.5">Presets:</span>
              {SLEEP_OPTIONS.map((opt) => {
                const selected =
                  (opt.value === null && sleepTimerMode === 'off') ||
                  (opt.value === 'end_of_track' && sleepTimerMode === 'end_of_track') ||
                  (typeof opt.value === 'number' &&
                    sleepTimerMode === 'minutes' &&
                    sleepTargetMinutes === opt.value);
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleSelectSleep(opt)}
                    className={`px-2 py-1 rounded-md border text-[0.6875rem] font-semibold cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#8B3A2B] border-[#8B3A2B] text-white'
                        : 'bg-white border-[#D6CBB8] text-[#24221E] hover:border-[#8B3A2B]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Custom Duration + Live +/- Adjustments */}
            <form
              onSubmit={handleApplyCustomSleep}
              className="flex flex-wrap items-center justify-between gap-2 pt-0.5"
            >
              <div className="flex items-center gap-1.5">
                <span className="text-[0.65rem] font-semibold text-[#6F6B64]">Custom:</span>
                <label className="inline-flex items-center gap-1">
                  <input
                    type="number"
                    min={0}
                    max={24}
                    inputMode="numeric"
                    value={customHours}
                    onChange={(e) => setCustomHours(e.target.value)}
                    aria-label="Custom sleep hours"
                    className="w-11 px-1.5 py-1 rounded-md border border-[#D6CBB8] bg-white text-center text-[0.6875rem] font-semibold tabular-nums text-[#24221E] focus:outline-none focus:border-[#8B3A2B]"
                  />
                  <span className="text-[0.65rem] text-[#6F6B64]">hr</span>
                </label>
                <label className="inline-flex items-center gap-1">
                  <input
                    type="number"
                    min={0}
                    max={1440}
                    inputMode="numeric"
                    value={customMinutes}
                    onChange={(e) => setCustomMinutes(e.target.value)}
                    aria-label="Custom sleep minutes"
                    className="w-12 px-1.5 py-1 rounded-md border border-[#D6CBB8] bg-white text-center text-[0.6875rem] font-semibold tabular-nums text-[#24221E] focus:outline-none focus:border-[#8B3A2B]"
                  />
                  <span className="text-[0.65rem] text-[#6F6B64]">min</span>
                </label>
                <button
                  type="submit"
                  className="px-2.5 py-1 rounded-md bg-[#24221E] hover:bg-[#3A3731] text-[#FAF7F2] text-[0.6875rem] font-semibold cursor-pointer transition-colors"
                >
                  Set
                </button>
              </div>

              {sleepTimerMode === 'minutes' && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => globalAudioPlayer.adjustSleepTimer(-5)}
                    className="px-2 py-1 rounded-md border border-[#D6CBB8] bg-white hover:border-[#8B3A2B] text-[0.6875rem] font-semibold text-[#24221E] cursor-pointer"
                  >
                    -5m
                  </button>
                  <button
                    type="button"
                    onClick={() => globalAudioPlayer.adjustSleepTimer(5)}
                    className="px-2 py-1 rounded-md border border-[#D6CBB8] bg-white hover:border-[#8B3A2B] text-[0.6875rem] font-semibold text-[#24221E] cursor-pointer"
                  >
                    +5m
                  </button>
                </div>
              )}
            </form>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[0.65rem] font-semibold text-[#6F6B64] mr-1">Ambient:</span>
              {AMBIENT_OPTIONS.map((opt) => {
                const active = ambientMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectAmbient(opt)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[0.6875rem] font-semibold cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#285842] border-[#285842] text-white'
                        : 'bg-white border-[#D6CBB8] text-[#24221E] hover:border-[#285842]'
                    }`}
                  >
                    {opt.id === 'rain' && <CloudRain className="w-3 h-3" />}
                    {opt.id === 'stream' && <Waves className="w-3 h-3" />}
                    {opt.id === 'night' && <Moon className="w-3 h-3" />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
              {ambientMode !== 'none' && (
                <input
                  type="range"
                  min={0.05}
                  max={0.8}
                  step={0.05}
                  value={ambientVolume}
                  aria-label="Ambient volume"
                  onChange={(e) => globalAudioPlayer.setAmbientVolume(Number(e.target.value))}
                  className="w-20 h-1.5 accent-[#285842] ml-auto cursor-pointer"
                />
              )}
            </div>

            {hasQueue && (
              <div className="pt-1 border-t border-[#EAE3D5] space-y-1">
                <div className="flex items-center gap-1 text-[0.65rem] font-bold uppercase tracking-wider text-[#6F6B64]">
                  <ListMusic className="w-3 h-3 text-[#8B3A2B]" />
                  <span>
                    Playlist Queue ({queueIndex + 1}/{queue.length})
                  </span>
                </div>
                <div className="max-h-28 overflow-y-auto space-y-1 pr-1">
                  {queue.slice(queueIndex, queueIndex + 6).map((qTrack, offset) => {
                    const actualIdx = queueIndex + offset;
                    const isCurrent = actualIdx === queueIndex;
                    return (
                      <button
                        key={`${qTrack.id}-${actualIdx}`}
                        type="button"
                        onClick={() => globalAudioPlayer.jumpToQueueIndex(actualIdx)}
                        className={`w-full text-left px-2 py-1 rounded text-[0.6875rem] flex items-center justify-between gap-2 cursor-pointer ${
                          isCurrent
                            ? 'bg-[#F3E9D2] font-semibold text-[#8B3A2B]'
                            : 'hover:bg-[#EFE9DC] text-[#484642]'
                        }`}
                      >
                        <span className="truncate">
                          {actualIdx + 1}. {qTrack.title}
                        </span>
                        <span className="text-[0.625rem] opacity-75 shrink-0">
                          {isCurrent ? 'Playing' : 'Play'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="space-y-1.5">
          {/* Top row: Track title + close */}
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1 flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0" />
              <span className="text-xs font-serif font-semibold text-[#24221E] truncate">
                {track.title}
              </span>
              {hasQueue && (
                <span className="text-[0.625rem] font-semibold text-[#6F6B64] shrink-0">
                  ({queueIndex + 1}/{queue.length})
                </span>
              )}
              {isLoading && (
                <span className="text-[0.625rem] text-[#7A746A] shrink-0">Loading…</span>
              )}
            </div>

            <button
              onClick={() => globalAudioPlayer.stop()}
              aria-label={t('audio.close')}
              title={t('audio.close')}
              className="p-1 rounded-sm text-[#7A746A] hover:text-[#8B3A2B] cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Controls row: Prev / Play / Next on left, Sleep / Speed / Auto-Next on right */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 shrink-0">
              {hasQueue && (
                <button
                  onClick={() => globalAudioPlayer.skipPrev()}
                  aria-label="Previous track"
                  className="p-1.5 rounded-full border border-[#D6CBB8] bg-white text-[#24221E] hover:border-[#8B3A2B] cursor-pointer shrink-0"
                >
                  <SkipBack className="w-3 h-3" />
                </button>
              )}

              <button
                onClick={() => globalAudioPlayer.togglePlayPause()}
                aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
                className="w-8 h-8 rounded-full bg-[#8B3A2B] hover:bg-[#722E21] text-[#FBF8F1] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </button>

              {hasQueue && (
                <button
                  onClick={() => globalAudioPlayer.skipNext()}
                  aria-label="Next track"
                  disabled={queueIndex + 1 >= queue.length}
                  className="p-1.5 rounded-full border border-[#D6CBB8] bg-white text-[#24221E] hover:border-[#8B3A2B] disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <SkipForward className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => globalAudioPlayer.toggleBedtimePanel()}
                aria-label="Bedtime timer, ambient sound, and playlist"
                title="Sleep Timer, Ambient Audio & Playlist"
                className={`px-2.5 py-1 rounded-full border text-[0.6875rem] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                  bedtimePanelOpen || isSleepActive || ambientMode !== 'none'
                    ? 'border-[#8B3A2B] bg-[#F3E9D2] text-[#8B3A2B]'
                    : 'border-[#D6CBB8] bg-white text-[#484642] hover:border-[#8B3A2B]'
                }`}
              >
                <Moon className="w-3 h-3 shrink-0" />
                <span className="tabular-nums">
                  {sleepTimerMode === 'minutes' && sleepRemainingSec !== null
                    ? formatTime(sleepRemainingSec)
                    : sleepTimerMode === 'end_of_track'
                      ? 'End'
                      : ambientMode !== 'none'
                        ? ambientMode === 'rain'
                          ? 'Rain'
                          : ambientMode === 'stream'
                            ? 'Stream'
                            : 'Night'
                        : 'Sleep'}
                </span>
              </button>

              <button
                onClick={() => globalAudioPlayer.cyclePlaybackRate()}
                aria-label={`Playback speed ${playbackRate}x`}
                title="Cycle playback speed"
                className="px-2.5 py-1 rounded-full border border-[#D6CBB8] bg-white text-[0.6875rem] font-semibold tabular-nums text-[#24221E] hover:border-[#8B3A2B] cursor-pointer whitespace-nowrap shrink-0"
              >
                {playbackRate}x
              </button>

              {(track.kind === 'chapter' || hasQueue) && (
                <button
                  onClick={() => globalAudioPlayer.toggleAutoAdvance()}
                  aria-label={autoAdvance ? 'Auto-advance on' : 'Auto-advance off'}
                  title={autoAdvance ? 'Auto-play next: On' : 'Auto-play next: Off'}
                  className={`px-2.5 py-1 rounded-full border text-[0.6875rem] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    autoAdvance
                      ? 'border-[#7A9A82] bg-[#EBF2ED] text-[#285842]'
                      : 'border-[#D6CBB8] bg-white text-[#7A746A]'
                  }`}
                >
                  <SkipForward className="w-3 h-3 shrink-0" />
                  <span>Auto Next</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[0.625rem] tabular-nums text-[#6F6B64] w-8 shrink-0">
            {formatTime(clampedTime)}
          </span>
          <input
            type="range"
            min={0}
            max={safeDur}
            step={0.25}
            value={clampedTime}
            aria-label="Audio progress"
            onChange={(e) => globalAudioPlayer.seekTo(Number(e.target.value))}
            className="flex-1 h-1.5 accent-[#8B3A2B] cursor-pointer"
          />
          <span className="text-[0.625rem] tabular-nums text-[#6F6B64] w-8 text-right shrink-0">
            {formatTime(duration)}
          </span>
        </div>
      </div>
    </div>
  );
};
