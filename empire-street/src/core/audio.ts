// All sound is synthesised with the Web Audio API: no audio files to download.

type Wave = OscillatorType;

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
    this.musicGain.gain.setTargetAtTime(this.musicOn ? 0.16 : 0, t, 0.3);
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

  // ---- generative background music: slow pads with a sparse pentatonic melody ----

  private scheduleMusic() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const beatLen = 60 / 84;
    while (this.nextBeat < ctx.currentTime + 0.4) {
      this.playBeat(this.beat, this.nextBeat, beatLen);
      this.beat++;
      this.nextBeat += beatLen;
    }
  }

  private playBeat(beat: number, t: number, len: number) {
    if (!this.musicOn) return;
    const chords = [
      [261.6, 329.6, 392.0, 493.9], // Cmaj7
      [220.0, 261.6, 329.6, 392.0], // Am7
      [174.6, 261.6, 329.6, 440.0], // Fmaj7
      [196.0, 293.7, 392.0, 493.9], // G
    ];
    const bar = Math.floor(beat / 4) % chords.length;
    const chord = chords[bar];
    if (beat % 4 === 0) {
      for (const f of chord) this.musicNote(f, t, len * 4.2, 'sine', 0.05, 0.5);
      this.musicNote(chord[0] / 2, t, len * 3.6, 'triangle', 0.07, 0.05);
    }
    const scale = [523.3, 587.3, 659.3, 784.0, 880.0, 1046.5];
    const r = Math.sin(beat * 12.9898) * 43758.5453;
    const rnd = r - Math.floor(r);
    if (rnd > 0.45) {
      const note = scale[Math.floor(rnd * 97) % scale.length];
      this.musicNote(note, t + (rnd > 0.8 ? len / 2 : 0), len * 1.4, 'triangle', 0.045, 0.01);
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
