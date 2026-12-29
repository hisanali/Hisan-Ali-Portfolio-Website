// All sound is synthesised with the Web Audio API: no audio files to download.

import { Music, THEMES } from './music';

type Wave = OscillatorType;

let playing: AudioSystem | undefined;
/** Music for the way in, begun by the tap that chose it. The game takes over the same player, so the tune carries on. */
export function overture(prefs: { music?: boolean; sfx?: boolean }) {
  if (playing) return;
  playing = new AudioSystem(); playing.musicOn = prefs.music ?? true; playing.sfxOn = prefs.sfx ?? true; playing.unlock();
}
export function gameAudio() { const audio = playing ?? new AudioSystem(); playing = undefined; return audio; }

/** What a foot comes down on. */
export type Footing = 'stone' | 'wood' | 'grass' | 'sand' | 'snow' | 'water';
export class AudioSystem {
  private ctx: AudioContext | null = null;
  private sfxGain!: GainNode;
  private musicGain!: GainNode;
  private noise!: AudioBuffer;
  private sizzleGain: GainNode | null = null;
  private musicTimer = 0;
  private music: Music | null = null;
  sfxOn = true;
  musicOn = true;
  hapticsOn = true;
  private lastStep = 0;
  private nextTrickle = 0; private nextFall = 0; private lastHour = -1;
  private pendingTheme = 'neighborhood';
  private night = false;
  private winter = false;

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
    this.startSizzle(); this.beds = undefined;
    this.music = new Music(ctx, this.musicGain);
    this.music.setTheme(this.pendingTheme);
    this.music.setNight(this.night);
    this.music.winter = this.winter;
    this.musicTimer = window.setInterval(() => this.scheduleMusic(), 120);
  }

  /** Friends are talking: the music steps back. */
  talking = false;
  applySettings() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.sfxGain.gain.setTargetAtTime(this.sfxOn ? 0.5 : 0, t, 0.05);
    // quieter after dark
    this.musicGain.gain.setTargetAtTime(this.musicOn ? (this.night ? 0.48 : 0.6) * (this.talking ? 0.35 : 1) : 0, t, this.talking ? 0.4 : 1.5);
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

  // Schedule one sweep at a time so a pause or departure cannot leave a siren running.
  private nextSweep=0;
  siren(volume:number,approaching:boolean) {
    const ctx=this.ctx;
    if(!ctx || !this.sfxOn || ctx.state!=='running' || volume<.02 || ctx.currentTime<this.nextSweep)return;
    const t=ctx.currentTime, pitch=approaching?1.03:.97;
    this.nextSweep=t+.88;
    const osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.frequency.setValueAtTime(540*pitch,t);
    osc.frequency.exponentialRampToValueAtTime(930*pitch,t+.34);
    osc.frequency.exponentialRampToValueAtTime(540*pitch,t+.88);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.065*volume,t+.12);
    gain.gain.setValueAtTime(.065*volume,t+.61);
    gain.gain.linearRampToValueAtTime(0,t+.88);
    osc.connect(gain).connect(this.sfxGain);
    osc.start(t);
    osc.stop(t+.89);
  }

  horn(volume=1) {
    if(volume<=0)return;
    this.tone(350,.24,'triangle',.23*volume);
    this.tone(440,.26,'triangle',.19*volume,.012);
  }
  /** A car door: the latch giving, and the solid thud of it closing. */
  doorOpen() { this.tone(1150, .03, 'square', .05); this.hiss(.05, .2, 2600); this.tone(170, .09, 'sine', .12, .035, 120); this.hiss(.22, .04, 700, .06); }
  doorShut(heavy = false) { const f = heavy ? 62 : 82; this.tone(f, .16, 'sine', .5, 0, f * .6); this.hiss(.07, .32, heavy ? 260 : 380); this.tone(900, .025, 'square', .05, .012); this.hiss(.04, .12, 1900, .015); }
  ignition() { for (let i = 0; i < 4; i++) this.tone(58 + i * 3, .07, 'sawtooth', .07, i * .085); this.tone(64, .5, 'sawtooth', .09, .36, 46); this.hiss(.4, .06, 220, .36); }
  /** Bodywork against something, softly. */
  bump(hard: number) { this.tone(95, .13, 'sine', .22 + .3 * hard, 0, 52); this.hiss(.1, .1 + .22 * hard, 420); if (hard > .35) this.hiss(.16, .1 * hard, 1700, .02); }
  /** A bicycle bell: two quick strikes. */
  bell() { for (const t of [0, .16]) { this.tone(2093, .3, 'sine', .11, t); this.tone(3140, .2, 'sine', .05, t); } }
  /** Two fingers to the lips, for a passing driver. */
  whistle() { this.tone(1500, .13, 'sine', .07, 0, 2300); this.tone(1700, .24, 'sine', .08, .19, 2500); }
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
  private lastBuskerBeat = -1;
  private buskerNotes = [196, 246.94, 293.66, 392, 164.81, 246.94, 329.63, 293.66,
    130.81, 196, 261.63, 329.63, 146.83, 220, 293.66, 369.99];

  gardenGuitar(x: number, z: number, seconds: number) {
    if (!this.musicOn || !this.sfxOn || Math.abs(x) > 7 || Math.abs(z) > 7) return;
    const volume = .075 * Math.max(0, 1 - Math.hypot(x, z) / 7);
    const beat = Math.floor(seconds * 1.6);
    if (!volume || beat === this.lastBuskerBeat) return;
    this.lastBuskerBeat = beat;
    const note = this.buskerNotes[beat % this.buskerNotes.length];
    this.tone(note, .53, 'triangle', volume);
    this.tone(note * 2, .16, 'sine', volume * .28, .008);
  }

  crossing(t:number,v:number) {
    if (!v || !this.sfxOn) return;
    if (t>=3 && t<14) {
      this.tone(932,.43,'sine',.1*v);
      this.tone(1869,.2,'sine',.024*v);
    }
    if (t>=6 && t<14) {
      const gain=v*Math.exp(-((t-10)**2)/4);
      this.hiss(.64,.21*gain,460);
      this.tone(98,.55,'triangle',.13*gain,0,85);
      for(const delay of [0,.14])this.hiss(.085,.18*gain,1200,delay);
    } else if (Math.floor(t)===19 && t<19.5) {
      this.tone(1840,.13,'sine',.032*v,0,2740);
      this.tone(2320,.14,'sine',.024*v,.2,1780);
    }
  }

  gardenNote(frequency: number) {
    this.tone(frequency, 0.65, 'sine', 0.14);
    this.tone(frequency * 2, 0.32, 'sine', 0.04);
  }

  chime() { this.tone(988, 0.25, 'sine', 0.07); this.tone(1319, 0.3, 'sine', 0.05, 0.09); }
  angry() { this.tone(300, 0.2, 'sawtooth', 0.05, 0, 170); }
  deny() { this.tone(160, 0.12, 'square', 0.06); }
  clean() { this.hiss(0.18, 0.12, 2400); this.tone(700, 0.1, 'sine', 0.06, 0.05, 1100); }
  tap() { this.tone(660, 0.05, 'sine', 0.1); }
  poolSplash() {
    this.hiss(.26,.13,1050);
    this.hiss(.19,.07,2700,.045);
    this.tone(180,.11,'sine',.09,0,82);
  }
  honk() { this.tone(392, 0.14, 'square', 0.035); this.tone(494, 0.14, 'square', 0.035); }

  /** One footfall: what it lands on, how loud it is from here, and how hard it comes down. No two are the same. */
  step(on: Footing = 'stone', loud = 1, run = 0, mine = true) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || loud < .04) return;
    if (mine) { if (ctx.currentTime - this.lastStep < 0.2) return; this.lastStep = ctx.currentTime; }
    const r = Math.random(), k = loud * (.8 + .4 * Math.random()) * (1 + .6 * run), f = .9 + .2 * r;
    if (on === 'stone') { this.hiss(.045, .034 * k, 1050 * f); this.tone(150 * f, .035, 'sine', .035 * k, 0, 85); this.hiss(.035, .013 * k, 2100 * f, .05); }
    else if (on === 'wood') { this.tone(118 * f, .07, 'sine', .075 * k, 0, 72); this.hiss(.04, .022 * k, 640 * f); if (r > .93) this.tone(310, .12, 'triangle', .007 * k, .04, 365); }
    else if (on === 'grass') { this.hiss(.09, .022 * k, 2600 * f); this.hiss(.07, .018 * k, 700 * f, .02); }
    else if (on === 'sand') { this.hiss(.13, .024 * k, 1500 * f); this.hiss(.09, .012 * k, 3200 * f, .04); }
    else if (on === 'snow') { this.hiss(.11, .032 * k, 1900 * f); this.hiss(.06, .02 * k, 3600 * f, .05); }
    else { this.hiss(.14, .05 * k, 1250 * f); this.hiss(.10, .024 * k, 2700 * f, .05); this.tone(300 * f, .06, 'sine', .018 * k, .02, 170); }
    // The clothes of the one who is moving.
    if (mine && r < .5) this.hiss(.12, .006 * (1 + run), 4300, .08);
  }
  /** Out of breath: in through the nose, out through the mouth. */
  pant(k: number) { this.hiss(.30, .016 * k, 1900); this.hiss(.42, .022 * k, 950, .40); }
  /** Somebody talking nearby: the tune of a voice, with no words in it. */
  murmur(pitch: number, loud: number) {
    const f = (125 + 75 * pitch) * (.88 + .3 * Math.random()), v = .017 * loud, d = .07 + .08 * Math.random();
    this.tone(f, d, 'triangle', v, 0, f * (Math.random() < .4 ? 1.14 : .87)); this.tone(f * (3 + Math.round(Math.random() * 3)), d * .8, 'sine', v * .3, .005); if (Math.random() < .3) this.hiss(.03, v * .4, 3400);
  }

  /** A bird somewhere in the trees: two or three falling notes, now and then. */
  birdsong(volume: number) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxOn || volume <= 0 || ctx.currentTime < this.nextBird) return;
    this.nextBird = ctx.currentTime + 2.5 + Math.random() * 6;
    const base = 2300 + Math.random() * 1300, notes = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < notes; i++) { const f = base * (1 - 0.07 * i + 0.05 * Math.random()); this.tone(f, .07 + Math.random() * .05, 'sine', .02 * volume, i * .13 + Math.random() * .02, f * (Math.random() < .5 ? 1.18 : .86)); }
  }
  private nextBird = 0;
  /** Waves: a slow breath in, a longer one out. `near` is 1 at the water's edge. */
  surf(near: number, day: boolean) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxOn || near <= 0) return;
    if (ctx.currentTime >= this.nextWave) {
      this.nextWave = ctx.currentTime + 4.2 + Math.random() * 2.6;
      this.hiss(1.5, .018 * near, 520 + 160 * Math.random()); setTimeout(() => this.hiss(2.3, .03 * near, 900 + 300 * Math.random()), 900);
    }
    if (day && near > .25 && ctx.currentTime >= this.nextGull) {
      this.nextGull = ctx.currentTime + 9 + Math.random() * 16;
      const f = 1050 + Math.random() * 260, calls = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < calls; i++) this.tone(f * (1 - .05 * i), .26, 'triangle', .009 * near, i * .34, f * .72);
    }
  }
  private nextWave = 0;
  private nextGull = 4;
  /** Falling water: soft overlapping breaths of low noise, with some spray on top close by. */
  waterfall(near: number) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxOn || near <= 0 || ctx.currentTime < this.nextFall) return;
    this.nextFall = ctx.currentTime + .7 + Math.random() * .3;
    this.hiss(1.9, .034 * near * near, 380 + 120 * Math.random()); if (near > .5) this.hiss(1.4, .012 * near, 1500 + 500 * Math.random());
  }

  /** A jet taking off or landing, heard as a soft rush of air. */
  aircraft(near: number) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxOn || near <= 0.02 || ctx.currentTime < this.nextJet) return;
    this.nextJet = ctx.currentTime + .5;
    this.hiss(1.5, .03 * near * near, 240 + 260 * near); if (near > .5) this.hiss(1, .008 * near, 1100);
  }
  /** The little biplane putters past. */
  propeller(near: number) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxOn || near <= 0.02 || ctx.currentTime < this.nextProp) return;
    this.nextProp = ctx.currentTime + .42;
    this.tone(82 + 5 * near, .62, 'triangle', .02 * near * near); this.tone(123, .5, 'sine', .009 * near * near);
  }
  /** The little engine: four soft puffs to a turn of its wheels, a sigh while it waits, and a two-note whistle. */
  train(s: { near: number; speed: number; whistle: boolean }) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxOn || s.near <= 0.02) return;
    const q = s.near * s.near, now = ctx.currentTime;
    if (now >= this.nextChuff) {
      if (s.speed > .25) { this.chuffs++; this.nextChuff = now + Math.max(.14, Math.min(.62, .95 / s.speed)); this.hiss(.13, (this.chuffs % 4 ? .017 : .028) * q, this.chuffs % 4 ? 620 : 480); }
      else { this.nextChuff = now + 2.6; this.hiss(1.1, .006 * q, 1500); }
    }
    if (s.whistle && now >= this.nextWhistle) { this.nextWhistle = now + 6; for (const f of [587, 740, 880]) this.tone(f, .5, 'sine', .011 * q); setTimeout(() => { for (const f of [587, 740, 880]) this.tone(f, .95, 'sine', .012 * q); }, 620); }
  }
  private nextChuff = 0; private nextWhistle = 0; private chuffs = 0;
  private nextJet = 0; private nextProp = 0;

  /** The harbour crane: a low electric hum while it works, and a padded thump when a box is set down. */
  crane(near: number, landed: boolean) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxOn || near <= 0.03) return;
    if (landed) { this.tone(74, .42, 'sine', .07 * near * near, 0, 46); this.hiss(.2, .02 * near * near, 300); }
    if (ctx.currentTime < this.nextWinch) return;
    this.nextWinch = ctx.currentTime + .8; this.tone(110, 1, 'sine', .011 * near * near); this.tone(165, 1, 'sine', .005 * near * near);
  }
  private nextWinch = 0;

  /** The village chapel marks the hour with two quiet strokes. */
  chapelBell(hour: number, near: number) {
    if (hour === this.lastHour) return;
    const first = this.lastHour < 0; this.lastHour = hour;
    if (!this.ctx || !this.sfxOn || first || near <= 0 || hour < 7 || hour > 21) return;
    for (const d of [0, 1.7]) { this.tone(392, 2.6, 'sine', .05 * near, d); this.tone(784, 1.5, 'sine', .018 * near, d); this.tone(1046, .9, 'sine', .009 * near, d); }
  }

  gardenWater(distance: number) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxOn || distance >= 8 || ctx.currentTime < this.nextTrickle) return;
    this.nextTrickle = ctx.currentTime + .35 + Math.random() * .45;
    const volume = (1 - distance / 8) * .055;
    this.hiss(.32, volume, 1900 + 500 * Math.random());
    this.tone(820 + Math.random()*150, .095, 'sine', volume*.3, .06, 630);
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

  /** The sound of the weather itself: three long loops of soft noise that are only ever turned up and down. */
  weather(level: { wind: number; leaves: number; rain: number }) {
    const ctx = this.ctx; if (!ctx) return;
    if (!this.beds) {
      const bed = (type: BiquadFilterType, freq: number, q: number, rate: number) => { const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); src.buffer = this.noise; src.loop = true; src.playbackRate.value = rate; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; src.connect(f).connect(g).connect(this.sfxGain); src.start(); return { f, g }; };
      this.beds = { wind: bed('bandpass', 260, 0.7, 0.61), leaves: bed('bandpass', 3100, 0.5, 0.83), rain: bed('highpass', 2300, 0.4, 0.93) };
    }
    const t = ctx.currentTime, b = this.beds;
    b.wind.g.gain.setTargetAtTime(Math.min(1, level.wind) * 0.16, t, 0.9); b.wind.f.frequency.setTargetAtTime(210 + 260 * Math.min(1, level.wind), t, 0.9);
    b.leaves.g.gain.setTargetAtTime(Math.min(1, level.leaves) * 0.018, t, 0.7); b.rain.g.gain.setTargetAtTime(Math.min(1.2, level.rain) * 0.022, t, 1.4);
  }
  private beds?: Record<'wind' | 'leaves' | 'rain', { f: BiquadFilterNode; g: GainNode }>;
  /** Crickets in the grass after dark, a few pulses at a time. */
  crickets(volume: number) {
    const ctx = this.ctx; if (!ctx || !this.sfxOn || volume <= 0 || ctx.currentTime < this.nextCricket) return;
    this.nextCricket = ctx.currentTime + 0.9 + Math.random() * 1.8; const f = 4100 + Math.random() * 500;
    for (let i = 0; i < 4; i++) this.tone(f, 0.035, 'sine', 0.006 * volume, i * 0.062);
  }
  private nextCricket = 0;

  /** 0..1 loudness of nearby working equipment. */
  setEquipment(level: number) {
    if (!this.ctx || !this.sizzleGain) return;
    this.sizzleGain.gain.setTargetAtTime(level * 0.05, this.ctx.currentTime, 0.2);
  }

  // ---- background music (see music.ts): a calm tune for each district, and one for home ----

  /** Chooses the tune (by district id, or 'home') and whether it is night, when it is softer and lower. */
  setMood(theme: string, night: boolean) {
    if (THEMES[theme]) { this.pendingTheme = theme; this.music?.setTheme(theme); }
    if (night !== this.night) {
      this.night = night;
      this.music?.setNight(night);
      this.applySettings();
    }
  }

  /** In winter little music-box bells join the tune. */
  setWinter(on: boolean) {
    this.winter = on;
    if (this.music) this.music.winter = on;
  }

  /** The tune playing now, and the one that takes over at the start of the next bar. */
  get themeId() { return this.music?.themeId ?? this.pendingTheme; }
  get nextThemeId() { return this.pendingTheme; }
  get isNight() { return this.night; }
  get isWinter() { return this.winter; }

  private scheduleMusic() {
    const ctx = this.ctx;
    const m = this.music;
    if (!ctx || !m || ctx.state !== 'running') return;
    // after the page was in the background, pick up from now rather than catch up in a rush
    if (m.next < ctx.currentTime - 0.25) m.restart(ctx.currentTime + 0.1);
    m.muted = !this.musicOn;
    m.schedule(ctx.currentTime + 0.5);
  }
}
