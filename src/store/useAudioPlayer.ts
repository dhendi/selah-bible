import { useSyncExternalStore } from 'react';
import type { StoryAudioTiming } from '../data/storyAudioManifest';
import { resolvePlayableAudioUrl } from '../utils/offlineAudio';

export interface AudioTrack {
  kind: 'chapter' | 'story';
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  durationSec?: number;
  timings?: StoryAudioTiming[];
}

export interface AudioPlayerState {
  track: AudioTrack | null;
  isPlaying: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  playbackRate: number;
  autoAdvance: boolean;
}

type ChapterEndedHandler = ((chapterId: string) => void) | null;

const SPEED_STEPS = [0.8, 1.0, 1.25, 1.5];

class GlobalAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private rafId: number | null = null;
  private revokeCurrentUrl: (() => void) | undefined;
  private listeners = new Set<() => void>();
  private onChapterEnded: ChapterEndedHandler = null;
  private onErrorFallback: (() => void) | null = null;
  private playRequestSeq = 0;

  private state: AudioPlayerState = {
    track: null,
    isPlaying: false,
    isLoading: false,
    currentTime: 0,
    duration: 0,
    playbackRate: 1.0,
    autoAdvance: true,
  };

  public subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  public getSnapshot = (): AudioPlayerState => this.state;

  private emit() {
    this.state = { ...this.state };
    this.listeners.forEach((l) => l());
  }

  private stopRaf() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private startRaf() {
    this.stopRaf();
    const tick = () => {
      if (!this.audio || this.audio.paused || this.audio.ended) {
        this.rafId = null;
        return;
      }
      const nextTime = this.audio.currentTime;
      const nextDur =
        this.audio.duration && Number.isFinite(this.audio.duration)
          ? this.audio.duration
          : this.state.duration;
      if (
        Math.abs(nextTime - this.state.currentTime) > 0.015 ||
        Math.abs(nextDur - this.state.duration) > 0.1
      ) {
        this.state.currentTime = nextTime;
        this.state.duration = nextDur;
        this.emit();
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private cleanupAudioElement() {
    this.stopRaf();
    if (this.audio) {
      this.audio.onplay = null;
      this.audio.onpause = null;
      this.audio.onended = null;
      this.audio.onerror = null;
      this.audio.onloadedmetadata = null;
      this.audio.ontimeupdate = null;
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
    if (this.revokeCurrentUrl) {
      this.revokeCurrentUrl();
      this.revokeCurrentUrl = undefined;
    }
  }

  public async playTrack(
    track: AudioTrack,
    options?: {
      playbackRate?: number;
      onChapterEnded?: (chapterId: string) => void;
      onErrorFallback?: () => void;
    },
  ) {
    const seq = ++this.playRequestSeq;
    this.cleanupAudioElement();
    this.onChapterEnded = options?.onChapterEnded ?? null;
    this.onErrorFallback = options?.onErrorFallback ?? null;

    const rate = options?.playbackRate ?? this.state.playbackRate;
    this.state = {
      ...this.state,
      track,
      isPlaying: false,
      isLoading: true,
      currentTime: 0,
      duration: track.durationSec ?? 0,
      playbackRate: rate,
    };
    this.emit();

    const resolved = await resolvePlayableAudioUrl(track.url);
    if (seq !== this.playRequestSeq) {
      resolved.revoke?.();
      return;
    }

    this.revokeCurrentUrl = resolved.revoke;
    const audio = new Audio(resolved.src);
    audio.playbackRate = rate;
    this.audio = audio;

    audio.onloadedmetadata = () => {
      if (seq !== this.playRequestSeq) return;
      if (audio.duration && Number.isFinite(audio.duration)) {
        this.state.duration = audio.duration;
        this.emit();
      }
    };

    audio.onplay = () => {
      if (seq !== this.playRequestSeq) return;
      this.state.isPlaying = true;
      this.state.isLoading = false;
      this.emit();
      this.startRaf();
    };

    audio.onpause = () => {
      if (seq !== this.playRequestSeq) return;
      this.stopRaf();
      this.state.isPlaying = false;
      this.state.currentTime = audio.currentTime;
      this.emit();
    };

    audio.ontimeupdate = () => {
      if (seq !== this.playRequestSeq) return;
      this.state.currentTime = audio.currentTime;
      if (audio.duration && Number.isFinite(audio.duration)) {
        this.state.duration = audio.duration;
      }
      this.emit();
    };

    audio.onended = () => {
      if (seq !== this.playRequestSeq) return;
      this.stopRaf();
      const finishedTrack = this.state.track;
      const shouldAutoAdvance =
        this.state.autoAdvance && finishedTrack?.kind === 'chapter' && Boolean(this.onChapterEnded);
      if (shouldAutoAdvance && finishedTrack) {
        const handler = this.onChapterEnded!;
        handler(finishedTrack.id);
        return;
      }
      this.state.isPlaying = false;
      this.state.currentTime = 0;
      this.emit();
    };

    audio.onerror = () => {
      if (seq !== this.playRequestSeq) return;
      const fallback = this.onErrorFallback;
      this.stop();
      fallback?.();
    };

    try {
      await audio.play();
    } catch {
      if (seq !== this.playRequestSeq) return;
      const fallback = this.onErrorFallback;
      this.stop();
      fallback?.();
    }
  }

  public togglePlayPause() {
    if (!this.audio) return;
    if (this.audio.paused) {
      void this.audio.play();
    } else {
      this.audio.pause();
    }
  }

  public seekTo(timeSec: number) {
    if (!this.audio) return;
    const maxDur =
      this.audio.duration && Number.isFinite(this.audio.duration)
        ? this.audio.duration
        : this.state.duration;
    const clamped = Math.max(0, Math.min(maxDur || 0, timeSec));
    this.audio.currentTime = clamped;
    this.state.currentTime = clamped;
    this.emit();
  }

  public cyclePlaybackRate() {
    const idx = SPEED_STEPS.findIndex((s) => Math.abs(s - this.state.playbackRate) < 0.05);
    const nextRate = SPEED_STEPS[(idx + 1) % SPEED_STEPS.length];
    this.state.playbackRate = nextRate;
    if (this.audio) {
      this.audio.playbackRate = nextRate;
    }
    this.emit();
  }

  public toggleAutoAdvance() {
    this.state.autoAdvance = !this.state.autoAdvance;
    this.emit();
  }

  public stop() {
    this.playRequestSeq++;
    this.onChapterEnded = null;
    this.onErrorFallback = null;
    this.cleanupAudioElement();
    this.state = {
      ...this.state,
      track: null,
      isPlaying: false,
      isLoading: false,
      currentTime: 0,
      duration: 0,
    };
    this.emit();
  }
}

export const globalAudioPlayer = new GlobalAudioPlayer();

export function useAudioPlayer(): AudioPlayerState {
  return useSyncExternalStore(globalAudioPlayer.subscribe, globalAudioPlayer.getSnapshot);
}
