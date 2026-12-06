// All sound is synthesised with the Web Audio API: no audio files to download.

type Wave = OscillatorType;

/** A MIDI note number as a frequency in hertz. */
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);

interface Theme {
  bpm: number;
  /** Four chords, one a bar, as MIDI notes; the lowest is doubled an octave down as the bass. */
  chords: number[][];
  /** Notes the melody picks from. */
  scale: number[];
  pad: Wave;
  leadWave: Wave;
  /** Share of beats with a melody note, and how many beats each note rings for. */
  lead: number;
  leadLen: number;
  /** A soft bass pulse on every beat. */
  pulse?: boolean;
  /** Off-beat notes come late, for a lazy swing. */
  swing?: boolean;
}

/** One tune per district: each has its own key, chords, tempo and feel. */
const THEMES: Record<string, Theme> = {
  // C major, easy-going: the original street tune
  neighborhood: { bpm: 84, chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 60, 64, 69], [55, 62, 67, 71]], scale: [72, 74, 76, 79, 81, 84], pad: 'sine', leadWave: 'triangle', lead: 0.55, leadLen: 1.4 },
  // F major, bright and busy
  commercial: { bpm: 92, chords: [[53, 57, 60, 65], [52, 55, 60, 64], [50, 57, 60, 65], [46, 58, 62, 65]], scale: [77, 79, 81, 84, 86, 89], pad: 'sine', leadWave: 'triangle', lead: 0.6, leadLen: 1.0 },
  // D minor, jazzy, with a swing
  downtown: { bpm: 96, chords: [[50, 60, 64, 65], [43, 59, 64, 65], [48, 59, 62, 64], [45, 61, 67, 70]], scale: [74, 76, 77, 79, 81, 84], pad: 'sine', leadWave: 'sine', lead: 0.55, leadLen: 1.2, swing: true },
  // G major, short bright notes like a marimba
  beach: { bpm: 100, chords: [[55, 59, 62, 67], [48, 60, 64, 67], [50, 62, 66, 69], [48, 60, 64, 67]], scale: [79, 81, 83, 86, 88, 91], pad: 'sine', leadWave: 'triangle', lead: 0.65, leadLen: 0.6 },
  // E flat major, slow and lush
  luxury: { bpm: 70, chords: [[51, 58, 62, 67], [48, 58, 62, 63], [44, 60, 63, 67], [46, 58, 62, 67]], scale: [75, 77, 79, 82, 84, 87], pad: 'sine', leadWave: 'sine', lead: 0.35, leadLen: 2.2 },
  // A minor, driving, with a pulse
  industrial: { bpm: 104, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]], scale: [69, 72, 74, 76, 79, 81], pad: 'triangle', leadWave: 'triangle', lead: 0.4, leadLen: 0.9, pulse: true },
  // B flat major, confident
  financial: { bpm: 88, chords: [[46, 58, 62, 65], [43, 58, 62, 65], [51, 58, 62, 67], [53, 57, 60, 65]], scale: [70, 72, 74, 77, 79, 82], pad: 'sine', leadWave: 'triangle', lead: 0.5, leadLen: 1.3, pulse: true },
  // D major with open, suspended chords: wide skies
  international: { bpm: 90, chords: [[50, 57, 62, 64], [47, 57, 62, 66], [43, 59, 62, 66], [45, 57, 62, 64]], scale: [74, 76, 78, 81, 83, 86], pad: 'sine', leadWave: 'triangle', lead: 0.55, leadLen: 1.6 },
};

export class AudioSystem {
  private ctx: AudioContext | null = null;
  private sfxGain!: GainNode;
  private musicGain!: GainNode;
  private noise!: AudioBuffer;
  private sizzleGain: GainNode | null = null;
  private musicTimer = 0;
  private nextBeat = 0;
  private beat = 0;
  sfxOn = true;
  musicOn = true;
  hapticsOn = true;
  private lastStep = 0;
  private theme = 'neighborhood';
  private pendingTheme = 'neighborhood';
  private night = false;

  /** Must be called from a user gesture. */
  unlock() {
    if (this.ctx) { void this.ctx.resume(); return; }
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return;
    const ctx: AudioContext = new AC();
    this.ctx = ctx;
    this.sfxGain = ctx.createGain();
    this.musicGain = ctx.createGain();
    const comp = ctx.createDynamicsCompressor();
    this.sfxGain.connect(comp);
    this.musicGain.connect(comp);
    comp.connect(ctx.destination);
    const len = ctx.sampleRate;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.applySettings();
    this.startSizzle();
    this.nextBeat = ctx.currentTime + 0.2;
    this.musicTimer = window.setInterval(() => this.scheduleMusic(), 120);
  }

  applySettings() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.sfxGain.gain.setTargetAtTime(this.sfxOn ? 0.5 : 0, t, 0.05);
    // quieter after dark
    this.musicGain.gain.setTargetAtTime(this.musicOn ? (this.night ? 0.1 : 0.16) : 0, t, 1.5);
  }

  suspend() { void this.ctx?.suspend(); }
  resume() { void this.ctx?.resume(); }

  haptic(ms: number) {
    if (!this.hapticsOn || !(navigator as any).userActivation?.hasBeenActive) return;
    try { navigator.vibrate?.(ms); } catch { /* unsupported */ }
  }

  private tone(freq: number, dur: number, type: Wave, vol: number, delay = 0, slideTo?: number) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxOn || ctx.state !== 'running') return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private hiss(dur: number, vol: number, freq: number, delay = 0) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxOn || ctx.state !== 'running') return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.sfxGain);
    src.start(t, Math.random() * 0.5, dur + 0.05);
  }

  /** Item picked up or put down; pitch climbs with the stack. */
  pop(index = 0) { this.tone(430 + Math.min(index, 16) * 34, 0.07, 'sine', 0.22, 0, 640 + Math.min(index, 16) * 34); }
  drop(index = 0) { this.tone(360 + Math.min(index, 16) * 22, 0.06, 'triangle', 0.16); }
  coin(index = 0) {
    const f = 880 * Math.pow(2, (Math.min(index, 14) % 15) / 12);
    this.tone(f, 0.09, 'triangle', 0.13);
    this.tone(f * 2, 0.06, 'sine', 0.05);
  }
  sale() {
    this.tone(1318, 0.16, 'triangle', 0.14);
    this.tone(1760, 0.22, 'triangle', 0.12, 0.07);
    this.hiss(0.05, 0.08, 6000);
  }
  payTick() { this.tone(520, 0.04, 'square', 0.035); }
  build() {
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.18, i * 0.07));
    this.tone(1568, 0.5, 'sine', 0.08, 0.3);
    this.hiss(0.25, 0.1, 3000);
    this.haptic(30);
  }
  upgrade() {
    [659, 880, 1175].forEach((f, i) => this.tone(f, 0.16, 'triangle', 0.17, i * 0.06));
    this.haptic(18);
  }
  levelUp() {
    [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.3, 'triangle', 0.16, i * 0.09));
    this.haptic(40);
  }
  chime() { this.tone(988, 0.25, 'sine', 0.07); this.tone(1319, 0.3, 'sine', 0.05, 0.09); }
  angry() { this.tone(300, 0.2, 'sawtooth', 0.05, 0, 170); }
  deny() { this.tone(160, 0.12, 'square', 0.06); }
  clean() { this.hiss(0.18, 0.12, 2400); this.tone(700, 0.1, 'sine', 0.06, 0.05, 1100); }
  tap() { this.tone(660, 0.05, 'sine', 0.1); }
  honk() { this.tone(392, 0.14, 'square', 0.035); this.tone(494, 0.14, 'square', 0.035); }

  step() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    if (ctx.currentTime - this.lastStep < 0.2) return;
    this.lastStep = ctx.currentTime;
    this.hiss(0.05, 0.035, 900 + Math.random() * 300);
  }

  private startSizzle() {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 4200;
    this.sizzleGain = ctx.createGain();
    this.sizzleGain.gain.value = 0;
    src.connect(f).connect(this.sizzleGain).connect(this.sfxGain);
    src.start();
  }

  /** 0..1 loudness of nearby working equipment. */
  setEquipment(level: number) {
    if (!this.ctx || !this.sizzleGain) return;
    this.sizzleGain.gain.setTargetAtTime(level * 0.05, this.ctx.currentTime, 0.2);
  }

  // ---- generative background music: slow pads with a sparse melody, one tune per district ----

  /** Chooses the tune (by district id) and whether it is night, when it is softer and lower. */
  setMood(theme: string, night: boolean) {
    if (THEMES[theme]) this.pendingTheme = theme;
    if (night !== this.night) {
      this.night = night;
      this.applySettings();
    }
  }

  /** The tune playing now, and the one that takes over at the start of the next bar. */
  get themeId() { return this.theme; }
  get nextThemeId() { return this.pendingTheme; }
  get isNight() { return this.night; }

  private scheduleMusic() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    while (this.nextBeat < ctx.currentTime + 0.4) {
      // A new district's tune starts on a bar line, from its first chord.
      if (this.beat % 4 === 0 && this.pendingTheme !== this.theme) { this.theme = this.pendingTheme; this.beat = 0; }
      const th = THEMES[this.theme];
      const beatLen = 60 / th.bpm;
      this.playBeat(th, this.beat, this.nextBeat, beatLen);
      this.beat++;
      this.nextBeat += beatLen;
    }
  }

  private playBeat(th: Theme, beat: number, t: number, len: number) {
    if (!this.musicOn) return;
    const night = this.night;
    const chord = th.chords[Math.floor(beat / 4) % th.chords.length];
    if (beat % 4 === 0) {
      for (const m of chord) this.musicNote(hz(m), t, len * 4.2, th.pad, 0.05, night ? 0.9 : 0.5);
      this.musicNote(hz(chord[0]) / 2, t, len * 3.6, 'triangle', 0.07, 0.05);
    }
    // a soft pulse under the busier districts, left out at night
    if (th.pulse && !night) this.musicNote(hz(chord[0]) / 2, t, len * 0.45, 'square', 0.014, 0.01);
    const r = Math.sin(beat * 12.9898 + th.bpm) * 43758.5453;
    const rnd = r - Math.floor(r);
    if (rnd < th.lead * (night ? 0.55 : 1)) {
      const note = hz(th.scale[Math.floor(rnd * 97) % th.scale.length]) / (night ? 2 : 1);
      const off = th.swing ? len * 0.66 : len / 2;
      this.musicNote(note, t + (rnd > th.lead * 0.7 ? off : 0), len * th.leadLen * (night ? 1.6 : 1), th.leadWave, night ? 0.04 : 0.045, night ? 0.06 : 0.01);
    }
  }

  private musicNote(freq: number, t: number, dur: number, type: Wave, vol: number, attack: number) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(this.musicGain);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }
}
