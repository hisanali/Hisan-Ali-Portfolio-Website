import { clamp, smooth } from './world.js?v=1';
// All synthesised, and everything outside the hull passes through a low-pass filter: water keeps the high notes.
export class Sound {
  constructor() { this.on = true; try { this.on = localStorage.getItem('reefdive-sound') !== 'off'; } catch { /* private mode */ } this.crackle = 0; this.creak = 9; }
  start() {
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = this.ctx = new A(), rate = c.sampleRate, G = v => { const g = c.createGain(); g.gain.value = v; return g; };
    this.master = G(this.on ? 0.9 : 0); const lim = c.createDynamicsCompressor(); this.master.connect(lim); lim.connect(c.destination);
    const buf = c.createBuffer(1, rate * 3, rate), d = buf.getChannelData(0); let a = 0, b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; a = 0.995 * a + 0.04 * w; b = 0.93 * b + 0.12 * w; d[i] = a * 1.4 + b * 0.5; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[d.length - 4000 + i] * (1 - k); } this.noise = buf;
    const verb = c.createBuffer(2, rate * 3.4, rate); for (let ch = 0; ch < 2; ch++) { const v = verb.getChannelData(ch); let q = 0; for (let i = 0; i < v.length; i++) { const t = i / rate; q += (Math.random() * 2 - 1 - q) * 0.22; v[i] = q * Math.exp(-t * 1.7) * smooth(0, 0.05, t); } } this.space = c.createConvolver(); this.space.buffer = verb; const wet = G(0.85); this.space.connect(wet); wet.connect(this.master);
    this.sea = c.createBiquadFilter(); this.sea.type = 'lowpass'; this.sea.frequency.value = 2200; this.sea.connect(this.master); const send = G(0.3); this.sea.connect(send); send.connect(this.space);
    const loop = (type, f, q) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = 3 - 4000 / rate; const e = c.createBiquadFilter(); e.type = type; e.frequency.value = f; e.Q.value = q; const g = G(0); s.connect(e); e.connect(g); g.connect(this.sea); s.start(); return { e, g, s }; }; this.wash = loop('lowpass', 240, 0.4); this.flow = loop('bandpass', 420, 0.6); this.deep = loop('lowpass', 70, 1.2);
    // Motor: a quiet pair of detuned hums under the hull.
    this.hum = [1, 1.503, 3.01].map((m, i) => { const o = c.createOscillator(); o.type = i ? 'sine' : 'triangle'; const g = G(0); o.connect(g); g.connect(this.sea); o.start(); return { o, g, m }; });
    // A slow chord that follows the depth.
    this.pad = [0, 1, 2, 3].map(i => { const o = c.createOscillator(), g = G(0); o.type = 'sine'; o.connect(g); g.connect(this.space); o.start(); return { o, g }; });
  }
  toggle() { this.on = !this.on; try { localStorage.setItem('reefdive-sound', this.on ? 'on' : 'off'); } catch { /* private mode */ } if (this.ctx) { this.ctx.resume(); this.set(this.master.gain, this.on ? 0.9 : 0, 0.05); } return this.on; }
  set(p, v, t = 0.12) { p.setTargetAtTime(v, this.ctx.currentTime, t); }
  update(s, depth, dt, live, ear, yaw) {
    const c = this.ctx; if (!c) return; const k = live ? 1 : 0.25, th = Math.min(1, Math.abs(s.thrust) * 0.9 + Math.abs(s.lift) * 0.5), deep = smooth(20, 80, depth), v = clamp(s.speed / 5, 0, 1);
    this.set(this.sea.frequency, 2300 - 1500 * deep, 0.5); this.set(this.wash.g.gain, k * 0.26 * (1 - deep * 0.7)); this.set(this.flow.g.gain, k * 0.16 * v * v); this.set(this.flow.e.frequency, 260 + 420 * v); this.set(this.deep.g.gain, k * 0.5 * deep, 0.8); const f = 46 + th * 44; for (const h of this.hum) { this.set(h.o.frequency, f * h.m, 0.25); this.set(h.g.gain, (live ? 1 : 0) * (0.018 + th * 0.055) / Math.sqrt(h.m), 0.2); }
    const chord = depth < 22 ? [146.8, 220, 277.2, 329.6] : depth < 60 ? [110, 164.8, 246.9, 293.7] : [73.4, 110, 155.6, 220]; this.pad.forEach((p, i) => { this.set(p.o.frequency, chord[i], 2.5); this.set(p.g.gain, k * 0.016 * (0.55 + 0.45 * Math.sin(c.currentTime * (0.11 + i * 0.037) + i * 2)), 0.6); });
    const L = c.listener, q = Math.sin(yaw), w = Math.cos(yaw); if (L.positionX) { L.positionX.value = ear.x; L.positionY.value = ear.y; L.positionZ.value = ear.z; L.forwardX.value = -q; L.forwardY.value = 0; L.forwardZ.value = -w; L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0; } else { L.setPosition(ear.x, ear.y, ear.z); L.setOrientation(-q, 0, -w, 0, 1, 0); }
    if (!live) return; this.crackle -= dt * (1 - deep) * 13; while (this.crackle < 0) { this.crackle += 0.3 + Math.random() * 1.6; this.click(0.012 + Math.random() * 0.03); } if (deep > 0.2) { this.creak -= dt * deep; if (this.creak < 0) { this.creak = 9 + Math.random() * 16; this.groan(); } }
  }
  click(g) { const c = this.ctx, t = c.currentTime + Math.random() * 0.2, s = c.createBufferSource(), f = c.createBiquadFilter(), e = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); s.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = 1500 + Math.random() * 2400; f.Q.value = 3; if (p.pan) p.pan.value = Math.random() * 1.8 - 0.9; e.gain.setValueAtTime(g * 5, t); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.014); s.connect(f); f.connect(e); e.connect(p); p.connect(this.sea); s.start(t, Math.random() * 2, 0.03); }
  tone(f0, f1, len, gain, { delay = 0, to = this.space, dry = 0.4, type = 'sine', at = null } = {}) { const c = this.ctx; if (!c) return; const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); let out = g; if (at) { const p = c.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 30; p.rolloffFactor = 0.8; if (p.positionX) { p.positionX.value = at.x; p.positionY.value = at.y; p.positionZ.value = at.z; } else p.setPosition(at.x, at.y, at.z); g.connect(p); out = p; } const d = c.createGain(); d.gain.value = dry; out.connect(d); d.connect(this.master); out.connect(to); o.start(t); o.stop(t + len + 0.1); }
  ping() { this.tone(1180, 1120, 0.5, 0.16); this.tone(2360, 2240, 0.22, 0.03); }
  echo(at, near) { this.tone(1120, 1060, 0.4, 0.2 + near * 0.14, { at, dry: 0.7 }); this.tone(1120, 1050, 0.35, 0.07, { at, delay: 0.27 }); }
  distress(at) { for (const [i, f] of [[0, 830], [1, 990]]) this.tone(f, f * 0.985, 0.2, 0.1, { at, delay: i * 0.24, dry: 0.45 }); }
  groan() { const f = 58 + Math.random() * 40; this.tone(f, f * 0.72, 1.7, 0.09, { type: 'sawtooth', dry: 0.05 }); }
  thud(p) { const c = this.ctx; if (!c) return; this.tone(96, 38, 0.4, 0.5 * p, { dry: 0.9 }); }
  chime(n = 0) { [523.3, 784, 1046.5].forEach((f, i) => this.tone(f * [1, 1.125, 0.89][n % 3], f * [1, 1.125, 0.89][n % 3], 1.1, 0.055, { delay: i * 0.09 })); }
  latch() { this.tone(210, 90, 0.18, 0.3, { dry: 0.9, type: 'triangle' }); this.tone(392, 392, 0.9, 0.08, { delay: 0.15 }); this.tone(587, 587, 1.3, 0.08, { delay: 0.28 }); }
  warn() { this.tone(440, 430, 0.2, 0.1, { dry: 0.7 }); this.tone(370, 360, 0.32, 0.1, { delay: 0.24, dry: 0.7 }); }
  dead() { this.tone(220, 40, 2.4, 0.2, { dry: 0.6, type: 'triangle' }); }
}
