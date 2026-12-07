import { useSyncExternalStore } from 'react';
import type { StoryAudioTiming } from '../data/storyAudioManifest';
import { ambientSoundscape, type AmbientSoundMode } from '../utils/ambientSoundscape';
import { resolvePlayableAudioUrl } from '../utils/offlineAudio';

export interface AudioTrack {
  kind: 'chapter' | 'story' | 'lesson';
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  durationSec?: number;
  timings?: StoryAudioTiming[];
}

export type SleepTimerMode = 'off' | 'minutes' | 'end_of_track';

export interface AudioPlayerState {
  track: AudioTrack | null;
  queue: AudioTrack[];
  queueIndex: number;
  isPlaying: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  playbackRate: number;
  autoAdvance: boolean;
  sleepTimerMode: SleepTimerMode;
  sleepRemainingSec: number | null;
  sleepTargetMinutes: number | null;
  bedtimePanelOpen: boolean;
  ambientMode: AmbientSoundMode;
  ambientVolume: number;
}

type ChapterEndedHandler = ((chapterId: string) => void) | null;
type TrackChangedHandler = ((track: AudioTrack) => void) | null;

const SPEED_STEPS = [0.8, 1.0, 1.25, 1.5];

class GlobalAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private rafId: number | null = null;
  private sleepIntervalId: number | null = null;
  private fadeTimerId: number | null = null;
  private sleepEndsAt: number | null = null;
  private revokeCurrentUrl: (() => void) | undefined;
  private listeners = new Set<() => void>();
  private onChapterEnded: ChapterEndedHandler = null;
  private onQueueTrackChanged: TrackChangedHandler = null;
  private onErrorFallback: (() => void) | null = null;
  private playRequestSeq = 0;

  private state: AudioPlayerState = {
    track: null,
    queue: [],
    queueIndex: 0,
    isPlaying: false,
    isLoading: false,
    currentTime: 0,
    duration: 0,
    playbackRate: 1.0,
    autoAdvance: true,
    sleepTimerMode: 'off',
    sleepRemainingSec: null,
    sleepTargetMinutes: null,
    bedtimePanelOpen: false,
    ambientMode: 'none',
    ambientVolume: 0.25,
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

  private clearSleepTimers() {
    if (this.sleepIntervalId !== null && typeof window !== 'undefined') {
      window.clearInterval(this.sleepIntervalId);
      this.sleepIntervalId = null;
    }
    if (this.fadeTimerId !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.fadeTimerId);
      this.fadeTimerId = null;
    }
    this.sleepEndsAt = null;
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

  private fadeOutAndPauseForSleep() {
    this.clearSleepTimers();
    this.state.sleepTimerMode = 'off';
    this.state.sleepRemainingSec = null;
    this.state.sleepTargetMinutes = null;
    ambientSoundscape.fadeOutAndStop(2800);

    const targetAudio = this.audio;
    if (!targetAudio || targetAudio.paused) {
      this.state.ambientMode = 'none';
      this.emit();
      return;
    }

    const startVol = targetAudio.volume;
    const steps = 14;
    let step = 0;
    const stepFade = () => {
      step++;
      if (!this.audio || this.audio !== targetAudio) return;
      targetAudio.volume = Math.max(0, startVol * (1 - step / steps));
      if (step >= steps) {
        targetAudio.pause();
        targetAudio.volume = 1;
        this.state.ambientMode = 'none';
        this.emit();
        return;
      }
      this.fadeTimerId = window.setTimeout(stepFade, 180);
    };
    stepFade();
    this.emit();
  }

  public async playQueue(
    tracks: AudioTrack[],
    startIndex = 0,
    options?: {
      playbackRate?: number;
      onTrackChanged?: (track: AudioTrack) => void;
    }
  ) {
    if (tracks.length === 0) return;
    const idx = Math.max(0, Math.min(tracks.length - 1, startIndex));
    this.state.queue = tracks;
    this.state.queueIndex = idx;
    this.state.autoAdvance = true;
    this.onQueueTrackChanged = options?.onTrackChanged ?? null;
    await this.playTrack(tracks[idx], {
      playbackRate: options?.playbackRate,
      preserveQueue: true,
    });
  }

  public skipNext() {
    if (this.state.queue.length <= 1) return;
    const nextIdx = this.state.queueIndex + 1;
    if (nextIdx >= this.state.queue.length) return;
    this.state.queueIndex = nextIdx;
    const nextTrack = this.state.queue[nextIdx];
    this.onQueueTrackChanged?.(nextTrack);
    void this.playTrack(nextTrack, { preserveQueue: true });
  }

  public skipPrev() {
    if (this.state.queue.length <= 1) return;
    const prevIdx = Math.max(0, this.state.queueIndex - 1);
    if (prevIdx === this.state.queueIndex && this.audio) {
      this.seekTo(0);
      return;
    }
    this.state.queueIndex = prevIdx;
    const prevTrack = this.state.queue[prevIdx];
    this.onQueueTrackChanged?.(prevTrack);
    void this.playTrack(prevTrack, { preserveQueue: true });
  }

  public jumpToQueueIndex(idx: number) {
    if (idx < 0 || idx >= this.state.queue.length) return;
    this.state.queueIndex = idx;
    const track = this.state.queue[idx];
    this.onQueueTrackChanged?.(track);
    void this.playTrack(track, { preserveQueue: true });
  }

  public async playTrack(
    track: AudioTrack,
    options?: {
      playbackRate?: number;
      onChapterEnded?: (chapterId: string) => void;
      onErrorFallback?: () => void;
      preserveQueue?: boolean;
    }
  ) {
    const seq = ++this.playRequestSeq;
    this.cleanupAudioElement();
    this.onChapterEnded = options?.onChapterEnded ?? null;
    this.onErrorFallback = options?.onErrorFallback ?? null;
    if (!options?.preserveQueue) {
      this.onQueueTrackChanged = null;
    }

    const rate = options?.playbackRate ?? this.state.playbackRate;
    const nextQueue = options?.preserveQueue ? this.state.queue : [track];
    const nextQueueIndex = options?.preserveQueue ? this.state.queueIndex : 0;

    this.state = {
      ...this.state,
      track,
      queue: nextQueue,
      queueIndex: nextQueueIndex,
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

    if (this.state.ambientMode !== 'none') {
      ambientSoundscape.start(this.state.ambientMode, this.state.ambientVolume);
    }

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
      if (this.state.ambientMode !== 'none') {
        ambientSoundscape.start(this.state.ambientMode, this.state.ambientVolume);
      }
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

      if (this.state.sleepTimerMode === 'end_of_track') {
        this.clearSleepTimers();
        this.state.sleepTimerMode = 'off';
        this.state.sleepRemainingSec = null;
        this.state.sleepTargetMinutes = null;
        this.state.isPlaying = false;
        this.state.currentTime = 0;
        ambientSoundscape.fadeOutAndStop(2200);
        this.state.ambientMode = 'none';
        this.emit();
        return;
      }

      const finishedTrack = this.state.track;
      if (
        this.state.autoAdvance &&
        this.state.queue.length > 1 &&
        this.state.queueIndex + 1 < this.state.queue.length
      ) {
        this.skipNext();
        return;
      }

      const shouldAutoAdvanceChapter =
        this.state.autoAdvance && finishedTrack?.kind === 'chapter' && Boolean(this.onChapterEnded);
      if (shouldAutoAdvanceChapter && finishedTrack) {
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

  public setBedtimePanelOpen(open: boolean) {
    this.state.bedtimePanelOpen = open;
    this.emit();
  }

  public toggleBedtimePanel() {
    this.state.bedtimePanelOpen = !this.state.bedtimePanelOpen;
    this.emit();
  }

  public setSleepTimer(option: number | 'end_of_track' | null) {
    this.clearSleepTimers();
    if (option === null) {
      this.state.sleepTimerMode = 'off';
      this.state.sleepRemainingSec = null;
      this.state.sleepTargetMinutes = null;
      this.emit();
      return;
    }
    if (option === 'end_of_track') {
      this.state.sleepTimerMode = 'end_of_track';
      this.state.sleepRemainingSec = null;
      this.state.sleepTargetMinutes = null;
      this.emit();
      return;
    }
    const mins = Math.max(1, Math.min(1440, Math.round(option)));
    this.sleepEndsAt = Date.now() + mins * 60_000;
    this.state.sleepTimerMode = 'minutes';
    this.state.sleepRemainingSec = mins * 60;
    this.state.sleepTargetMinutes = mins;
    this.emit();

    this.startSleepCountdown();
  }

  public adjustSleepTimer(deltaMinutes: number) {
    if (this.state.sleepTimerMode !== 'minutes' || this.state.sleepRemainingSec === null) {
      if (deltaMinutes > 0) {
        this.setSleepTimer(deltaMinutes);
      }
      return;
    }
    const currentSec = this.state.sleepRemainingSec;
    const nextSec = Math.max(60, Math.min(1440 * 60, currentSec + Math.round(deltaMinutes) * 60));
    this.clearSleepTimers();
    this.sleepEndsAt = Date.now() + nextSec * 1000;
    this.state.sleepTimerMode = 'minutes';
    this.state.sleepRemainingSec = nextSec;
    this.state.sleepTargetMinutes = Math.round(nextSec / 60);
    this.emit();
    this.startSleepCountdown();
  }

  private startSleepCountdown() {
    if (typeof window !== 'undefined') {
      this.sleepIntervalId = window.setInterval(() => {
        if (!this.sleepEndsAt) return;
        const left = Math.max(0, Math.ceil((this.sleepEndsAt - Date.now()) / 1000));
        this.state.sleepRemainingSec = left;
        if (left <= 0) {
          this.fadeOutAndPauseForSleep();
        } else {
          this.emit();
        }
      }, 1000);
    }
  }

  public setAmbientMode(mode: AmbientSoundMode) {
    this.state.ambientMode = mode;
    if (mode === 'none') {
      ambientSoundscape.stop();
    } else {
      ambientSoundscape.start(mode, this.state.ambientVolume);
    }
    this.emit();
  }

  public setAmbientVolume(volume: number) {
    const clamped = Math.max(0, Math.min(1, volume));
    this.state.ambientVolume = clamped;
    ambientSoundscape.setVolume(clamped);
    this.emit();
  }

  public stop() {
    this.playRequestSeq++;
    this.clearSleepTimers();
    this.onChapterEnded = null;
    this.onErrorFallback = null;
    this.onQueueTrackChanged = null;
    this.cleanupAudioElement();
    ambientSoundscape.stop();
    this.state = {
      ...this.state,
      track: null,
      queue: [],
      queueIndex: 0,
      isPlaying: false,
      isLoading: false,
      currentTime: 0,
      duration: 0,
      sleepTimerMode: 'off',
      sleepRemainingSec: null,
      sleepTargetMinutes: null,
      bedtimePanelOpen: false,
      ambientMode: 'none',
    };
    this.emit();
  }
}

export const globalAudioPlayer = new GlobalAudioPlayer();

export function useAudioPlayer(): AudioPlayerState {
  return useSyncExternalStore(globalAudioPlayer.subscribe, globalAudioPlayer.getSnapshot);
}
