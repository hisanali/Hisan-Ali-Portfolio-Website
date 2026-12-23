// Tidewire audio — every sound is synthesised live with WebAudio.
// The two radio stations play original sequences written for this game.
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

const STATIONS = [
  {
    name: 'TIDEWIRE 99.1', tag: 'pirate synth · live from nowhere', bpm: 108,
    // D minor-ish night drive: Dm9 | Bbmaj7 | Gm9 | Asus4 -> A
    chords: [[50, 57, 60, 64, 65], [46, 53, 57, 62, 65], [43, 50, 58, 62, 65], [45, 52, 57, 62, 64]],
    bass: [0, null, 0, 12, null, 0, 12, 0, null, 0, 7, null, 0, 12, 10, 7],
    lead: [
      [77, null, null, 76, null, 74, null, null, 72, null, 74, null, null, null, 69, null],
      [74, null, null, null, 72, null, 70, null, null, 69, null, 70, null, 72, null, null],
      [70, null, 74, null, null, 77, null, 79, null, null, 77, null, 74, null, null, null],
      [76, null, null, 73, null, null, 69, null, 73, null, 76, null, 81, null, null, null],
    ],
    kick: 'x...x...x...x.x.', snare: '....x.......x...', hat: 'x.xxx.xxx.xxx.xx',
    padType: 'sawtooth', leadType: 'square', bassType: 'sawtooth',
  },
  {
    name: 'KELP 88 AM', tag: 'slow tides · lounge after dark', bpm: 82,
    chords: [[48, 55, 59, 62, 64], [45, 52, 55, 60, 64], [41, 48, 52, 57, 60], [43, 50, 53, 59, 62]],
    bass: [0, null, null, 7, null, null, 12, null, 0, null, null, 7, null, 10, null, 11],
    lead: [
      [null, null, 71, null, null, 72, null, null, 76, null, null, null, 74, null, null, null],
      [null, null, 72, null, null, null, 69, null, null, 67, null, null, 69, null, null, null],
      [null, 69, null, null, 72, null, null, 76, null, null, 77, null, null, 76, null, null],
      [null, null, 74, null, null, 71, null, null, 67, null, null, 71, null, null, 74, null],
    ],
    kick: 'x.....x...x.....', snare: '....x.......x..x', hat: '..x...x...x...x.',
    padType: 'triangle', leadType: 'sine', bassType: 'triangle',
  },
];

export class Audio {
  constructor() { this.ctx = null; this.station = 0; this.radioOn = true; this.muted = false; this.inCar = false; }

  init() {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const c = (this.ctx = new AC());
    this.master = c.createGain(); this.master.gain.value = 0.8;
    const comp = c.createDynamicsCompressor(); this.master.connect(comp); comp.connect(c.destination);
    // radio bus: band-limited like a dashboard speaker
    this.radio = c.createGain(); this.radio.gain.value = 0;
    this.radioLP = c.createBiquadFilter(); this.radioLP.type = 'lowpass'; this.radioLP.frequency.value = 5200;
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 140;
    this.radio.connect(hp); hp.connect(this.radioLP); this.radioLP.connect(this.master);
    this.delay = c.createDelay(1); this.delay.delayTime.value = 0.33; const fb = c.createGain(); fb.gain.value = 0.32;
    this.delay.connect(fb); fb.connect(this.delay); this.delay.connect(this.radio);
    this.sfx = c.createGain(); this.sfx.gain.value = 0.9; this.sfx.connect(this.master);
    // noise buffer
    const n = c.sampleRate * 2; this.noise = c.createBuffer(1, n, c.sampleRate); const d = this.noise.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    // engine
    this.eng = c.createOscillator(); this.eng.type = 'sawtooth'; this.eng2 = c.createOscillator(); this.eng2.type = 'square';
    this.engLP = c.createBiquadFilter(); this.engLP.type = 'lowpass'; this.engLP.frequency.value = 500;
    this.engGain = c.createGain(); this.engGain.gain.value = 0;
    this.eng.connect(this.engLP); this.eng2.connect(this.engLP); this.engLP.connect(this.engGain); this.engGain.connect(this.master);
    this.eng.start(); this.eng2.start();
    // siren
    this.sir = c.createOscillator(); this.sir.type = 'triangle'; this.sirGain = c.createGain(); this.sirGain.gain.value = 0;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.55; const lg = c.createGain(); lg.gain.value = 190; lfo.connect(lg); lg.connect(this.sir.frequency);
    const lfo2 = c.createOscillator(); lfo2.type = 'square'; lfo2.frequency.value = 6; const lg2 = c.createGain(); lg2.gain.value = 24; lfo2.connect(lg2); lg2.connect(this.sir.frequency);
    this.sir.frequency.value = 760; this.sir.connect(this.sirGain); this.sirGain.connect(this.master); this.sir.start(); lfo.start(); lfo2.start();
    // ocean wash
    const sea = c.createBufferSource(); sea.buffer = this.noise; sea.loop = true; const sl = c.createBiquadFilter(); sl.type = 'lowpass'; sl.frequency.value = 480;
    this.seaGain = c.createGain(); this.seaGain.gain.value = 0; const sw = c.createGain(); sw.gain.value = 0.6; const slfo = c.createOscillator(); slfo.frequency.value = 0.13; const slg = c.createGain(); slg.gain.value = 0.4; slfo.connect(slg); slg.connect(sw.gain);
    sea.connect(sl); sl.connect(sw); sw.connect(this.seaGain); this.seaGain.connect(this.master); sea.start(); slfo.start();
    // tyre squeal + road rumble
    const sk = c.createBufferSource(); sk.buffer = this.noise; sk.loop = true; const sb = c.createBiquadFilter(); sb.type = 'bandpass'; sb.frequency.value = 1500; sb.Q.value = 5;
    this.skidGain = c.createGain(); this.skidGain.gain.value = 0; sk.connect(sb); sb.connect(this.skidGain); this.skidGain.connect(this.master); sk.start();
    const rd = c.createBufferSource(); rd.buffer = this.noise; rd.loop = true; const rl = c.createBiquadFilter(); rl.type = 'lowpass'; rl.frequency.value = 220;
    this.roadGain = c.createGain(); this.roadGain.gain.value = 0; rd.connect(rl); rl.connect(this.roadGain); this.roadGain.connect(this.master); rd.start();
    this.step = 0; this.nextT = c.currentTime + 0.1;
    this.timer = setInterval(() => this.schedule(), 60);
  }

  // ----- radio sequencer -----
  schedule() {
    const c = this.ctx; if (!c || c.state !== 'running') return;
    const s = STATIONS[this.station], dt = 60 / s.bpm / 4;
    if (this.nextT < c.currentTime) this.nextT = c.currentTime + 0.05;
    while (this.nextT < c.currentTime + 0.25) {
      if (this.radioOn) this.playStep(s, this.step, this.nextT, dt);
      this.step = (this.step + 1) % 128; this.nextT += dt;
    }
  }
  playStep(s, step, t, dt) {
    const bar = Math.floor(step / 16) % 4, i = step % 16, loop = Math.floor(step / 64), ch = s.chords[bar];
    if (s.kick[i] === 'x') this.kick(t);
    if (s.snare[i] === 'x') this.snare(t);
    if (s.hat[i] === 'x') this.hat(t, i % 4 === 2 ? 0.09 : 0.04);
    const b = s.bass[i]; if (b !== null) this.tone(s.bassType, mtof(ch[0] - 12 + b), t, dt * 1.6, 0.2, 700, this.radio);
    if (i === 0) for (const n of ch.slice(1)) this.pad(s.padType, mtof(n), t, dt * 16);
    if (i % 2 === 0 && s.bpm > 100) this.tone('square', mtof(ch[1 + ((i / 2) % 4)] + 12), t, dt * 0.9, 0.035, 2400, this.radio); // arp
    const l = s.lead[bar][i]; if (l !== null && loop === 1) this.tone(s.leadType, mtof(l), t, dt * 2.6, 0.085, 3200, this.delay, 0.012);
  }
  tone(type, f, t, dur, vol, cutoff, dest, vib = 0) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter();
    o.type = type; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.setValueAtTime(cutoff, t); lp.frequency.exponentialRampToValueAtTime(Math.max(200, cutoff * 0.3), t + dur);
    if (vib) { const v = c.createOscillator(), vg = c.createGain(); v.frequency.value = 5.5; vg.gain.value = f * vib; v.connect(vg); vg.connect(o.frequency); v.start(t); v.stop(t + dur + 0.1); }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp); lp.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
  }
  pad(type, f, t, dur) {
    const c = this.ctx, g = c.createGain(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1300;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.03, t + 0.35); g.gain.linearRampToValueAtTime(0.022, t + dur - 0.2); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.25);
    for (const det of [-7, 7]) { const o = c.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.connect(lp); o.start(t); o.stop(t + dur + 0.3); }
    lp.connect(g); g.connect(this.radio);
  }
  noiseHit(t, dur, vol, type, freq, dest) {
    const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; s.loopStart = Math.random(); f.type = type; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || this.radio); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
  }
  kick(t) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22); o.connect(g); g.connect(this.radio); o.start(t); o.stop(t + 0.25);
  }
  snare(t) { this.noiseHit(t, 0.24, 0.22, 'bandpass', 1900); this.tone('triangle', 190, t, 0.09, 0.12, 900, this.radio); }
  hat(t, v) { this.noiseHit(t, 0.045, v, 'highpass', 7500); }

  setStation(i) {
    if (i < 0) { this.radioOn = false; } else { this.radioOn = true; this.station = i % STATIONS.length; this.step = 0; }
    if (this.ctx) this.noiseHit(this.ctx.currentTime, 0.28, 0.16, 'bandpass', 2600, this.sfx);
  }
  nextStation() {
    if (!this.radioOn) this.setStation(0); else if (this.station === STATIONS.length - 1) this.setStation(-1); else this.setStation(this.station + 1);
    return this.stationInfo();
  }
  stationInfo() { return this.radioOn ? STATIONS[this.station] : { name: 'RADIO OFF', tag: 'just the engine and the tide' }; }

  // ----- continuous state -----
  update(o) {
    const c = this.ctx; if (!c) return; const t = c.currentTime;
    this.master.gain.setTargetAtTime(this.muted || o.paused ? 0 : 0.8, t, 0.08);
    this.radio.gain.setTargetAtTime(o.inCar ? 0.95 : 0.3, t, 0.15);
    this.radioLP.frequency.setTargetAtTime(o.inCar ? 5200 : 1500, t, 0.15);
    // four-speed gearbox: revs climb and drop back at each shift
    const sp = Math.abs(o.speed || 0), G = [0, 9, 17, 26, 99]; let gear = 0; while (sp > G[gear + 1]) gear++;
    const rpm = Math.min(1, (sp - G[gear]) / ((gear === 3 ? 40 : G[gear + 1]) - G[gear])), load = o.throttle ? 1 : 0;
    const f = 42 + (0.28 + rpm * 0.72) * 96 + load * 7;
    this.eng.frequency.setTargetAtTime(f, t, 0.05); this.eng2.frequency.setTargetAtTime(f * 0.5, t, 0.05);
    this.engLP.frequency.setTargetAtTime(300 + rpm * 900 + load * 500, t, 0.08);
    this.engGain.gain.setTargetAtTime(o.inCar ? 0.06 + load * 0.045 + rpm * 0.02 : 0, t, 0.08);
    this.skidGain.gain.setTargetAtTime(o.inCar ? Math.min(0.11, Math.max(0, (o.slip || 0) - 2.5) * 0.02) : 0, t, 0.05);
    this.roadGain.gain.setTargetAtTime(o.inCar ? Math.min(0.2, sp * 0.006) * (o.soft ? 1.8 : 1) : 0, t, 0.1);
    const sv = o.sirenDist < 400 ? Math.max(0, 1 - o.sirenDist / 170) : 0;
    this.sirGain.gain.setTargetAtTime(sv * sv * 0.11, t, 0.2);
    this.seaGain.gain.setTargetAtTime(Math.max(0, Math.min(1, (o.z - 110) / 80)) * 0.16, t, 0.5);
  }

  // ----- one-shots -----
  crash(power) { if (!this.ctx) return; const t = this.ctx.currentTime, v = Math.min(0.6, 0.12 + power * 0.03); this.noiseHit(t, 0.32, v, 'lowpass', 1400, this.sfx); this.tone('square', 70, t, 0.18, v * 0.6, 500, this.sfx); }
  door() { if (!this.ctx) return; const t = this.ctx.currentTime; this.noiseHit(t, 0.09, 0.3, 'lowpass', 600, this.sfx); this.tone('sine', 95, t, 0.1, 0.25, 400, this.sfx); }
  step_() { if (!this.ctx) return; this.noiseHit(this.ctx.currentTime, 0.05, 0.05, 'bandpass', 900 + Math.random() * 500, this.sfx); }
  splash() { if (!this.ctx) return; this.noiseHit(this.ctx.currentTime, 0.9, 0.4, 'lowpass', 900, this.sfx); }
  chime(notes, gap = 0.09, vol = 0.14) { if (!this.ctx) return; const t = this.ctx.currentTime; notes.forEach((n, i) => this.tone('triangle', mtof(n), t + i * gap, 0.5, vol, 4000, this.sfx)); }
  pickup() { this.chime([74, 77, 81, 86]); }
  win() { this.chime([62, 66, 69, 74, 78, 81, 86], 0.12, 0.16); }
  fail() { this.chime([65, 62, 58, 53], 0.17, 0.16); }
  blip() { this.chime([88], 0.05, 0.06); }
  toggleMute() { this.muted = !this.muted; return this.muted; }
}
