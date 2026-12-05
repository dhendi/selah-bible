import React from 'react';
import { Pause, Play, SkipForward, Volume2, X } from 'lucide-react';
import { globalAudioPlayer, useAudioPlayer } from '../../store/useAudioPlayer';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const MiniAudioPlayer: React.FC = () => {
  const { track, isPlaying, isLoading, currentTime, duration, playbackRate, autoAdvance } =
    useAudioPlayer();

  if (!track) return null;

  const safeDur = duration > 0 ? duration : 1;
  const clampedTime = Math.min(safeDur, Math.max(0, currentTime));

  return (
    <div
      role="region"
      aria-label="Audio Player"
      className="sticky bottom-[57px] z-30 mx-auto w-full max-w-4xl px-3 pb-1.5 pointer-events-none"
    >
      <div className="pointer-events-auto rounded-lg border border-[#D6CBB8] bg-[#FAF7F2]/95 backdrop-blur-md shadow-md px-3 py-2 flex flex-col gap-1.5">
        <div className="flex items-center gap-2.5">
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

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <Volume2 className="w-3 h-3 text-[#8B3A2B] shrink-0" />
              <span className="text-xs font-serif font-semibold text-[#24221E] truncate">
                {track.title}
              </span>
              {isLoading && (
                <span className="text-[0.625rem] text-[#7A746A] shrink-0">Loading…</span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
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
                className="flex-1 h-1 accent-[#8B3A2B] cursor-pointer"
              />
              <span className="text-[0.625rem] tabular-nums text-[#6F6B64] w-8 text-right shrink-0">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          <button
            onClick={() => globalAudioPlayer.cyclePlaybackRate()}
            aria-label={`Playback speed ${playbackRate}x`}
            title="Cycle playback speed"
            className="px-2 py-1 rounded-sm border border-[#D6CBB8] bg-white text-[0.6875rem] font-semibold tabular-nums text-[#24221E] hover:border-[#8B3A2B] cursor-pointer shrink-0"
          >
            {playbackRate}x
          </button>

          {track.kind === 'chapter' && (
            <button
              onClick={() => globalAudioPlayer.toggleAutoAdvance()}
              aria-label={autoAdvance ? 'Auto-advance on' : 'Auto-advance off'}
              title={autoAdvance ? 'Auto-play next chapter: On' : 'Auto-play next chapter: Off'}
              className={`px-2 py-1 rounded-sm border text-[0.6875rem] font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0 transition-colors ${
                autoAdvance
                  ? 'border-[#7A9A82] bg-[#EBF2ED] text-[#285842]'
                  : 'border-[#D6CBB8] bg-white text-[#7A746A]'
              }`}
            >
              <SkipForward className="w-3 h-3" />
              <span className="hidden sm:inline">Next</span>
            </button>
          )}

          <button
            onClick={() => globalAudioPlayer.stop()}
            aria-label="Close audio player"
            className="p-1 rounded-sm text-[#7A746A] hover:text-[#8B3A2B] cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
