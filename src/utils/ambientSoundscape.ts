export type AmbientSoundMode = 'none' | 'rain' | 'stream' | 'night';

/**
 * Lightweight Web Audio synthesizer generating soothing, seamless ambient
 * backgrounds (rain, mountain stream, warm night crickets/pad) with zero MP3 bloat.
 */
class AmbientSoundscapeEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private lfoOsc: OscillatorNode | null = null;
  private mode: AmbientSoundMode = 'none';
  private volume = 0.25;
  private fadeTimeout: number | null = null;

  private clearFadeTimeout() {
    if (this.fadeTimeout !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.fadeTimeout);
      this.fadeTimeout = null;
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private buildNoiseBuffer(ctx: AudioContext, seconds = 3): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Warm pink/brown-leaning noise for gentle rain & water
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.1848) * 0.11));
    }
    return buffer;
  }

  public start(mode: AmbientSoundMode, volume = this.volume) {
    this.clearFadeTimeout();
    this.volume = Math.max(0, Math.min(1, volume));
    if (mode === 'none') {
      this.stop();
      return;
    }
    if (this.mode === mode && this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.getEffectiveGain(mode), this.ctx.currentTime, 0.2);
      return;
    }

    this.teardownGraph();
    this.mode = mode;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(
      Math.max(0.001, this.getEffectiveGain(mode)),
      ctx.currentTime + 0.8
    );
    master.connect(ctx.destination);
    this.masterGain = master;

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = this.buildNoiseBuffer(ctx, 4);
    noiseSrc.loop = true;

    const filter = ctx.createBiquadFilter();

    if (mode === 'rain') {
      filter.type = 'lowpass';
      filter.frequency.value = 1150;
      filter.Q.value = 0.6;
      noiseSrc.connect(filter);
      filter.connect(master);
      noiseSrc.start();
      this.activeNodes.push(noiseSrc, filter);
    } else if (mode === 'stream') {
      filter.type = 'bandpass';
      filter.frequency.value = 620;
      filter.Q.value = 0.9;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.16;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 210;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      this.lfoOsc = lfo;

      noiseSrc.connect(filter);
      filter.connect(master);
      noiseSrc.start();
      this.activeNodes.push(noiseSrc, filter, lfoGain);
    } else {
      // 'night' -> gentle evening breeze + warm soft 110 Hz / 165 Hz ambient drone
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      noiseSrc.connect(filter);
      filter.connect(master);
      noiseSrc.start();

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = 110;
      const oscGain1 = ctx.createGain();
      oscGain1.gain.value = 0.14;
      osc1.connect(oscGain1);
      oscGain1.connect(master);
      osc1.start();

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.value = 164.81;
      const oscGain2 = ctx.createGain();
      oscGain2.gain.value = 0.08;
      osc2.connect(oscGain2);
      oscGain2.connect(master);
      osc2.start();

      this.activeNodes.push(noiseSrc, filter, osc1, oscGain1, osc2, oscGain2);
    }
  }

  private getEffectiveGain(mode: AmbientSoundMode): number {
    const scale = mode === 'night' ? 0.35 : mode === 'stream' ? 0.45 : 0.4;
    return Math.max(0.001, this.volume * scale);
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && this.mode !== 'none') {
      this.masterGain.gain.setTargetAtTime(
        this.getEffectiveGain(this.mode),
        this.ctx.currentTime,
        0.15
      );
    }
  }

  public fadeOutAndStop(durationMs = 2600) {
    this.clearFadeTimeout();
    if (!this.masterGain || !this.ctx || this.mode === 'none') {
      this.stop();
      return;
    }
    const sec = Math.max(0.3, durationMs / 1000);
    this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, sec / 3);
    this.fadeTimeout = window.setTimeout(() => {
      this.stop();
    }, durationMs);
  }

  private teardownGraph() {
    if (this.lfoOsc) {
      try {
        this.lfoOsc.stop();
      } catch {
        // ignore
      }
      this.lfoOsc.disconnect();
      this.lfoOsc = null;
    }
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as AudioBufferSourceNode).stop === 'function') {
          (node as AudioBufferSourceNode).stop();
        }
      } catch {
        // ignore
      }
      try {
        node.disconnect();
      } catch {
        // ignore
      }
    }
    this.activeNodes = [];
    if (this.masterGain) {
      this.masterGain.disconnect();
      this.masterGain = null;
    }
  }

  public stop() {
    this.clearFadeTimeout();
    this.mode = 'none';
    this.teardownGraph();
  }
}

export const ambientSoundscape = new AmbientSoundscapeEngine();
