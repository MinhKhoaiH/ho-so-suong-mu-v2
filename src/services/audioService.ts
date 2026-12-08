export type SoundEffectName =
  | 'paper'
  | 'clue'
  | 'deduction'
  | 'warning'
  | 'fracture'
  | 'seal'
  | 'tick'
  | 'heartbeat';

/**
 * Hệ thống âm thanh tổng hợp thuần Web Audio API (0 file MP3 ngoài, chạy 100% offline).
 */
export class AtmosphericAudioService {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private rainNodes: { source: AudioBufferSourceNode; gain: GainNode } | null = null;
  private rainPlaying = false;

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stopAmbience();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  isAmbienceRunning(): boolean {
    return this.rainPlaying;
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch (err) {
        console.warn('[audio] Khong khoi tao duoc AudioContext:', err instanceof Error ? err.message : String(err));
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch((err: unknown) => {
        console.warn('[audio] Resume bi chan:', err instanceof Error ? err.message : String(err));
      });
    }
    return this.ctx;
  }

  toggleAmbience(): boolean {
    if (this.rainPlaying) {
      this.stopAmbience();
      return false;
    }
    return this.startAmbience();
  }

  startAmbience(): boolean {
    if (!this.enabled) return false;
    if (this.rainPlaying) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;

    try {
      const sampleRate = ctx.sampleRate;
      const bufferLen = sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferLen, sampleRate);
      const data = buffer.getChannelData(0);

      // Pink-ish filtered mist rain noise
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferLen; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.015) * 0.45;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 620;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 1.2);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      this.rainNodes = { source, gain };
      this.rainPlaying = true;
      return true;
    } catch (err) {
      console.warn('[audio] Loi phat mua nen:', err instanceof Error ? err.message : String(err));
      return false;
    }
  }

  stopAmbience(): void {
    if (!this.rainNodes) {
      this.rainPlaying = false;
      return;
    }
    try {
      this.rainNodes.source.stop();
      this.rainNodes.source.disconnect();
      this.rainNodes.gain.disconnect();
    } catch (err) {
      console.warn('[audio] Loi dung mua nen:', err instanceof Error ? err.message : String(err));
    }
    this.rainNodes = null;
    this.rainPlaying = false;
  }

  play(sfx: SoundEffectName): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    try {
      switch (sfx) {
        case 'paper':
          this.playNoiseBurst(ctx, now, 0.06, 1800, 0.04);
          break;
        case 'clue':
          this.playTone(ctx, now, 523.25, 0.14, 'triangle', 0.07);
          this.playTone(ctx, now + 0.09, 659.25, 0.24, 'sine', 0.07);
          break;
        case 'deduction':
          this.playTone(ctx, now, 440, 0.14, 'triangle', 0.07);
          this.playTone(ctx, now + 0.09, 554.37, 0.16, 'triangle', 0.07);
          this.playTone(ctx, now + 0.18, 659.25, 0.34, 'sine', 0.08);
          break;
        case 'warning':
          this.playTone(ctx, now, 220, 0.18, 'sawtooth', 0.045);
          this.playTone(ctx, now + 0.14, 185, 0.22, 'sawtooth', 0.04);
          break;
        case 'fracture':
          this.playNoiseBurst(ctx, now, 0.18, 3200, 0.09);
          this.playTone(ctx, now + 0.04, 140, 0.42, 'sawtooth', 0.07);
          this.playTone(ctx, now + 0.08, 98, 0.48, 'sine', 0.08);
          break;
        case 'seal':
          this.playTone(ctx, now, 118, 0.22, 'sine', 0.12);
          this.playNoiseBurst(ctx, now, 0.08, 700, 0.07);
          this.playTone(ctx, now + 0.16, 392, 0.32, 'triangle', 0.05);
          break;
        case 'tick':
          this.playTone(ctx, now, 980, 0.035, 'square', 0.025);
          break;
        case 'heartbeat':
          this.playTone(ctx, now, 62, 0.12, 'sine', 0.09);
          this.playTone(ctx, now + 0.18, 54, 0.16, 'sine', 0.07);
          break;
      }
    } catch (err) {
      console.warn('[audio] Loi phat SFX:', err instanceof Error ? err.message : String(err));
    }
  }

  private playTone(
    ctx: AudioContext,
    startTime: number,
    freq: number,
    duration: number,
    type: OscillatorType,
    peakGain: number,
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private playNoiseBurst(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    cutoffHz: number,
    peakGain: number,
  ): void {
    const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = Math.random() * 2 - 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = cutoffHz;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(startTime);
  }
}
