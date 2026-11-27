/**
 * ============================================================
 * LUMIÈRE AMBIENT AUDIO ENGINE
 * ============================================================
 * Fully self-contained: no audio files required. Three gentle,
 * procedurally generated sound themes (soft pads, rain, piano),
 * built with the Web Audio API. Everything stays optional —
 * nothing ever plays without an explicit user action.
 */

export type SoundTheme = 'ambient' | 'rain' | 'piano';

export const SOUND_THEMES: { key: SoundTheme; label: string; hint: string }[] = [
  { key: 'ambient', label: 'Soft Piano', hint: 'Warm, slow pads' },
  { key: 'piano', label: 'Gentle Keys', hint: 'A quiet melody' },
  { key: 'rain', label: 'Gentle Rain', hint: 'Peaceful ambience' },
];

const LOOP_LENGTHS: Record<SoundTheme, number> = {
  ambient: 64,
  rain: 48,
  piano: 56,
};

const freq = (semiFromA4: number): number => 440 * Math.pow(2, semiFromA4 / 12);

/** Chord progressions in semitones from A4 (low voicings) */
const PADS: number[][] = [
  [-24, -12, -8, -5], // A minor-ish
  [-27, -15, -12, -8], // F
  [-21, -9, -5, -2], // C
  [-26, -14, -10, -7], // G-ish
];

const MELODY: number[] = [-12, -9, -7, -5, -2, 0, 3, 5, 7, 10, 12];

export class AmbientEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private active: AudioNode[] = [];
  private scheduler: number | null = null;
  private lfoTimer: number | null = null;
  private theme: SoundTheme = 'ambient';
  private volume = 0.55;
  private muted = false;
  private playing = false;
  private startedAt = 0;
  private baseElapsed = 0;
  private step = 0;
  private padIndex = 0;
  private nextNoteAt = 0;

  get isPlaying() {
    return this.playing;
  }

  get loopLength() {
    return LOOP_LENGTHS[this.theme];
  }

  get elapsed(): number {
    if (!this.playing) return this.baseElapsed;
    const live = this.baseElapsed + (this.now() - this.startedAt);
    return live % this.loopLength;
  }

  private now(): number {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const Ctor: typeof AudioContext =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      this.master.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  async start(): Promise<void> {
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        /* ignore */
      }
    }
    if (this.playing) return;
    this.playing = true;
    this.startedAt = ctx.currentTime;
    this.nextNoteAt = ctx.currentTime + 0.6;
    this.buildTheme();
    this.scheduler = window.setInterval(() => this.tick(), 400);
  }

  stop(): void {
    if (!this.playing) {
      this.baseElapsed = 0;
      return;
    }
    this.baseElapsed = this.elapsed;
    this.playing = false;
    if (this.scheduler !== null) {
      clearInterval(this.scheduler);
      this.scheduler = null;
    }
    if (this.lfoTimer !== null) {
      clearInterval(this.lfoTimer);
      this.lfoTimer = null;
    }
    this.teardown();
  }

  setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.master && !this.muted) {
      this.master.gain.setTargetAtTime(this.volume, this.now(), 0.08);
    }
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master) {
      this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.now(), 0.06);
    }
  }

  setTheme(theme: SoundTheme): void {
    if (theme === this.theme) return;
    this.theme = theme;
    this.step = 0;
    this.padIndex = 0;
    this.baseElapsed = 0;
    if (this.playing) {
      this.teardown();
      this.startedAt = this.now();
      this.nextNoteAt = this.now() + 0.6;
      this.buildTheme();
    }
  }

  private teardown(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const node of this.active) {
      try {
        if (node instanceof OscillatorNode || node instanceof AudioBufferSourceNode) {
          (node as OscillatorNode).stop?.(t + 0.4);
        }
        if (node instanceof GainNode) {
          node.gain.cancelScheduledValues(t);
          node.gain.setTargetAtTime(0, t, 0.15);
        }
      } catch {
        /* already stopped */
      }
    }
    this.active = [];
  }

  private buildTheme(): void {
    if (!this.ctx || !this.master) return;
    if (this.theme === 'rain') this.buildRain();
    else if (this.theme === 'piano') this.buildPianoBed();
    else this.buildPad();
  }

  /* ---------- THEME: soft ambient pads ---------- */
  private buildPad(): void {
    const ctx = this.ctx!;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 760;
    filter.Q.value = 0.4;
    const swell = ctx.createGain();
    swell.gain.value = 0;
    swell.gain.setTargetAtTime(0.9, ctx.currentTime, 2.2);
    filter.connect(swell);
    swell.connect(this.master!);
    this.active.push(filter as unknown as AudioNode, swell);

    const chord = PADS[this.padIndex % PADS.length];
    for (const semi of chord) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq(semi);
      osc.detune.value = (Math.random() - 0.5) * 9;
      const g = ctx.createGain();
      g.gain.value = 0.16;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      this.active.push(osc, g);
    }
    // a very soft high shimmer
    const shimmer = ctx.createOscillator();
    shimmer.type = 'triangle';
    shimmer.frequency.value = freq(chord[chord.length - 1] + 12);
    const sg = ctx.createGain();
    sg.gain.value = 0.03;
    shimmer.connect(sg);
    sg.connect(filter);
    shimmer.start();
    this.active.push(shimmer, sg);

    if (this.lfoTimer !== null) clearInterval(this.lfoTimer);
    this.lfoTimer = window.setInterval(() => {
      if (!this.playing || this.theme !== 'ambient') return;
      this.padIndex = (this.padIndex + 1) % PADS.length;
      const next = PADS[this.padIndex];
      const t = ctx.currentTime;
      const oscillators = this.active.filter((n): n is OscillatorNode => n instanceof OscillatorNode);
      oscillators.slice(0, chord.length).forEach((osc, i) => {
        osc.frequency.setTargetAtTime(freq(next[i]), t, 3.5);
      });
    }, 9000);
  }

  /* ---------- THEME: gentle rain ---------- */
  private buildRain(): void {
    const ctx = this.ctx!;
    const seconds = 3;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = 0.86 * last + 0.14 * white;
      data[i] = last * 1.6;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 1400;
    band.Q.value = 0.55;

    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = 5200;

    const g = ctx.createGain();
    g.gain.value = 0;
    g.gain.setTargetAtTime(0.5, ctx.currentTime, 1.6);

    src.connect(band);
    band.connect(low);
    low.connect(g);
    g.connect(this.master!);
    src.start();
    this.active.push(src as unknown as AudioNode, band, low, g);

    // soft low rumble underneath
    const rumble = ctx.createOscillator();
    rumble.type = 'sine';
    rumble.frequency.value = 70;
    const rg = ctx.createGain();
    rg.gain.value = 0.035;
    rumble.connect(rg);
    rg.connect(this.master!);
    rumble.start();
    this.active.push(rumble, rg);

    if (this.lfoTimer !== null) clearInterval(this.lfoTimer);
    this.lfoTimer = window.setInterval(() => {
      if (!this.playing || this.theme !== 'rain') return;
      const t = ctx.currentTime;
      g.gain.setTargetAtTime(0.34 + Math.random() * 0.26, t, 1.8);
      band.frequency.setTargetAtTime(1100 + Math.random() * 900, t, 2.4);
    }, 5000);
  }

  /* ---------- THEME: gentle keys ---------- */
  private buildPianoBed(): void {
    const ctx = this.ctx!;
    const bed = ctx.createGain();
    bed.gain.value = 0.05;
    const bedFilter = ctx.createBiquadFilter();
    bedFilter.type = 'lowpass';
    bedFilter.frequency.value = 480;
    bedFilter.connect(bed);
    bed.connect(this.master!);
    this.active.push(bed, bedFilter);

    for (const semi of [-24, -17]) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq(semi);
      osc.connect(bedFilter);
      osc.start();
      this.active.push(osc);
    }
  }

  /** Called on an interval — schedules melodic events with a simple lookahead. */
  private tick(): void {
    if (!this.playing || !this.ctx) return;
    if (this.theme !== 'piano' && this.theme !== 'ambient') return;
    const interval = this.theme === 'piano' ? 1.35 : 2.4;
    if (this.ctx.currentTime >= this.nextNoteAt) {
      this.pluck(this.theme === 'ambient' ? -12 : 0, this.theme === 'piano' ? 0.085 : 0.045);
      if (this.theme === 'piano' && Math.random() < 0.4) {
        window.setTimeout(() => {
          if (this.playing) this.pluck(Math.random() < 0.5 ? -5 : 7, 0.045);
        }, 430);
      }
      this.nextNoteAt = this.ctx.currentTime + interval + Math.random() * 0.45;
    }
  }

  private pluck(offset = 0, gainLevel = 0.085): void {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const semi = MELODY[Math.floor(Math.random() * MELODY.length)] + offset;
    const osc = ctx.createOscillator();
    osc.type = this.theme === 'piano' ? 'triangle' : 'sine';
    osc.frequency.value = freq(semi);
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gainLevel, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2400;
    osc.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 2.8);
  }
}

export const ambientEngine = new AmbientEngine();
