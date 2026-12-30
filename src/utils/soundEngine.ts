// Native Web Audio API 16-bit chiptune synthesizer (zero external audio files)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    startOffset = 0,
    volume = 0.12,
    endFreq?: number,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Short crisp square-wave blip for keypad/input
  public playKey(): void {
    this.playTone(660, 0.045, 'square', 0, 0.08, 740);
  }

  // Rising 2-note arcade confirm for stage selection & UI actions
  public playSelect(): void {
    this.playTone(523.25, 0.07, 'square', 0, 0.1);
    this.playTone(783.99, 0.12, 'square', 0.07, 0.11);
  }

  // Damage hit sound: sharper urgency when hot, deeper dull thud when cold
  public playDamage(isHot: boolean): void {
    if (isHot) {
      this.playTone(340, 0.09, 'sawtooth', 0, 0.14, 170);
      this.playTone(440, 0.07, 'square', 0.06, 0.1, 220);
    } else {
      this.playTone(170, 0.14, 'sawtooth', 0, 0.15, 72);
      this.playTone(110, 0.12, 'square', 0.05, 0.11, 55);
    }
  }

  // Short buzzer tone for invalid / duplicate input
  public playInvalid(): void {
    this.playTone(150, 0.08, 'square', 0, 0.1);
    this.playTone(125, 0.1, 'sawtooth', 0.085, 0.1);
  }

  // Classic 16-bit ascending major arpeggio fanfare
  public playVictory(): void {
    const notes = [
      { f: 523.25, t: 0.0, d: 0.1 },   // C5
      { f: 659.25, t: 0.09, d: 0.1 },  // E5
      { f: 783.99, t: 0.18, d: 0.1 },  // G5
      { f: 1046.5, t: 0.27, d: 0.16 }, // C6
      { f: 783.99, t: 0.43, d: 0.09 }, // G5
      { f: 1046.5, t: 0.52, d: 0.32 }, // C6 held
    ];
    for (const n of notes) {
      this.playTone(n.f, n.d, 'square', n.t, 0.11);
      this.playTone(n.f * 0.5, n.d, 'triangle', n.t, 0.09);
    }
  }

  // Classic descending 4-note defeat jingle
  public playGameOver(): void {
    const notes = [
      { f: 392.0, t: 0.0, d: 0.18 },   // G4
      { f: 349.23, t: 0.19, d: 0.18 }, // F4
      { f: 311.13, t: 0.38, d: 0.18 }, // Eb4
      { f: 261.63, t: 0.57, d: 0.42 }, // C4
    ];
    for (const n of notes) {
      this.playTone(n.f, n.d, 'sawtooth', n.t, 0.11, n.f * 0.96);
      this.playTone(n.f * 0.5, n.d, 'triangle', n.t, 0.1);
    }
  }
}

export const soundEngine = new SoundEngine();
