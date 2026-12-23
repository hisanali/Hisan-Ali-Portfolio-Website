import { store } from './store.js';
// Everything is synthesised; nothing starts before a user gesture.
export class Sound {
  constructor() { this.on = store.get('lq.sound') !== '0'; }
  start() {
    if (this.ac) { this.ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const ac = this.ac = new A(), out = this.out = ac.createGain(); out.gain.value = this.on ? 0.8 : 0; out.connect(ac.destination); const wall = this.wall = ac.createBiquadFilter(), street = this.street = ac.createGain(); wall.type = 'lowpass'; wall.frequency.value = 18000; street.connect(wall).connect(out); // everything out of doors goes through this
    const len = ac.sampleRate * 4, nb = this.nb = ac.createBuffer(1, len, ac.sampleRate), d = nb.getChannelData(0); let b = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b = (b + 0.03 * w) / 1.03; d[i] = b * 6 + w * 0.12; }
    const loop = (f, q, g, type = 'bandpass', to = street) => { const s = ac.createBufferSource(); s.buffer = nb; s.loop = true; s.playbackRate.value = 0.8 + Math.random() * 0.4; const F = ac.createBiquadFilter(); F.type = type; F.frequency.value = f; F.Q.value = q; const G = ac.createGain(); G.gain.value = g; s.connect(F).connect(G).connect(to); s.start(); return G; };
    loop(180, 0.4, 0.10, 'lowpass'); this.water = loop(700, 0.7, 0); this.jet = loop(2100, 0.8, 0); this.leaves = loop(3400, 0.5, 0); this.crowd = [320, 520, 860].map((f, i) => { const g = loop(f, 2.2, 0), l = ac.createOscillator(), k = ac.createGain(); l.frequency.value = 0.9 + i * 0.67; k.gain.value = 0.02; l.connect(k).connect(g.gain); l.start(); return g; });
    this.room_ = loop(240, 0.5, 0, 'lowpass', out); this.hiss = loop(5200, 0.6, 0, 'bandpass', out);
    const pad = ac.createGain(); pad.gain.value = 0.020; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; pad.connect(lp).connect(out); for (const f of [73.4, 110, 146.8, 174.6, 220.5]) { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = Math.random() * 8 - 4; o.connect(pad); o.start(); }
  }
  set(on) { this.on = on; store.set('lq.sound', on ? '1' : '0'); if (this.out) this.out.gain.setTargetAtTime(on ? 0.8 : 0, this.ac.currentTime, 0.1); }
  pause(p) { if (this.ac) p ? this.ac.suspend() : this.ac.resume(); }
  place(x, z) { if (!this.ac) return; const t = this.ac.currentTime, near = (a, b, r) => Math.max(0, 1 - Math.hypot(x - a, z - b) / r), c = Math.max(near(0, 32, 34) * (x < -13 ? 0.35 : 1), near(0, -4, 24), near(22, 46, 15) * 1.15); this.crowd.forEach((g, i) => g.gain.setTargetAtTime(c * [0.11, 0.08, 0.045][i] + 0.006, t, 0.5)); this.water.gain.setTargetAtTime(Math.max(near(-32, -4, 18), near(-24, 17, 12) * 1.1) * 0.05, t, 0.5); this.jet.gain.setTargetAtTime(near(-21.5, 30, 11) * 0.055, t, 0.4); this.leaves.gain.setTargetAtTime(near(-26, 35, 12) * 0.02, t, 0.8); }
  /** Small sounds that belong to a place: birds and the barrel organ in the garden, cups and coins under the glass roof. */
  life(dt, where, awake) {
    if (!this.ac || !this.on) return; this.wait = (this.wait ?? 1) - dt; const R = Math.random;
    if (where === 'garden') { if (this.wait < 0) { this.wait = 1.4 + R() * 4; const f = 2300 + R() * 1500, n = 2 + (R() * 4 | 0); for (let i = 0; i < n; i++) this.tone(f * (1 + (R() - 0.5) * 0.18), 0.07 + R() * 0.05, 0.012, 'sine', i * 0.13); }
      if (awake && (this.beat = (this.beat ?? 0) - dt) < 0) { this.beat = 0.27; const T = [0, 4, 7, 9, 7, 4, 2, 5, 9, 11, 9, 5, 4, 7, 12, 11, 7, 4, 2, 5, 7, 4, 2, -1, 0, 4, 7, 12, 9, 7, 5, 9, 5, 4, 2, -1, 0, null, null], i = this.bar = ((this.bar ?? -1) + 1) % T.length; if (T[i] !== null) this.tone(392 * 2 ** (T[i] / 12), 0.34, 0.022, 'triangle'); if (i % 3 === 0) this.tone(196 * 2 ** ([0, 5, 7, 0][(i / 6 | 0) % 4] / 12), 0.42, 0.018, 'triangle'); } }
    else if (where === 'hall' && this.wait < 0) { this.wait = 0.8 + R() * 2.6; const f = R() < 0.5 ? 2600 + R() * 900 : 1250 + R() * 400; this.tone(f, 0.25, 0.012); this.tone(f * 2.76, 0.14, 0.006); if (R() < 0.12) this.tone(98, 0.5, 0.05, 'triangle'); }
  }
  /** Indoors the street is heard through a wall, or through the doorway when it stands open. k: how far in, open: the door. */
  room(dt, k, open, id) {
    if (!this.ac) return; const t = this.ac.currentTime, shut = k * (1 - open * 0.8); this.wall.frequency.setTargetAtTime(18000 * Math.pow(0.022, shut), t, 0.12); this.street.gain.setTargetAtTime(1 - 0.62 * shut, t, 0.15); this.room_.gain.setTargetAtTime(k * 0.05, t, 0.4); this.hiss.gain.setTargetAtTime(id === 'lamps' ? k * 0.006 : 0, t, 0.5);
    if (id === 'post' && k > 0.3 && (this.tock = (this.tock ?? 0) - dt) < 0) { this.tock = 1; this.beat2 = !this.beat2; this.burst(this.beat2 ? 1900 : 1500, 6, 0.05 * k, 0.03); } if (id === 'lamps' && k > 0.3 && (this.tink = (this.tink ?? 3) - dt) < 0) { this.tink = 3 + Math.random() * 6; this.tone(3100 + Math.random() * 900, 0.3, 0.008 * k); }
  }
  burst(f, q, vol, dur, at = 0) { if (!this.ac || !this.on) return; const ac = this.ac, t = ac.currentTime + at, s = ac.createBufferSource(), F = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.nb; F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0005, t + dur); s.connect(F).connect(g).connect(this.out); s.start(t, Math.random() * 3, dur + 0.03); }
  latch(at, p = 1) { this.burst(2600 * p, 5, 0.22, 0.03, at + 0.05); this.burst(1500 * p, 4, 0.30, 0.05, at + 0.21); this.tone(340 * p, 0.06, 0.03, 'triangle', at + 0.21); }
  creak(p, v) { const f = (300 + Math.random() * 160) * p; this.burst(f, 14, 0.10 * (0.35 + 0.65 * v), 0.045); if (Math.random() < 0.4) this.burst(f * 2.9, 18, 0.03 * v, 0.04); }
  thud(p = 1) { this.burst(150 * p, 0.8, 0.55, 0.16); this.tone(82 * p, 0.14, 0.10, 'triangle'); this.burst(2100 * p, 5, 0.26, 0.03, 0.035); this.burst(1300 * p, 4, 0.18, 0.05, 0.06); }
  shopBell(v) { if (!this.on) return; for (let i = 0; i < 4; i++) { const g = v * 0.045 * Math.pow(0.62, i), t = i * 0.13 + Math.random() * 0.02; this.tone(1975, 0.8, g, 'sine', t); this.tone(1975 * 2.76, 0.35, g * 0.45, 'sine', t); this.tone(1975 * 5.4, 0.12, g * 0.2, 'sine', t); } }
  step(run, stone) { if (!this.ac || !this.on) return; const ac = this.ac, t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.nb; f.type = 'bandpass'; f.frequency.value = (stone ? 950 : 620) * (0.85 + Math.random() * 0.3); f.Q.value = 1.1; g.gain.setValueAtTime(run ? 0.34 : 0.2, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11); s.connect(f).connect(g).connect(this.out); s.start(t, Math.random() * 3, 0.13); }
  tone(f, dur, vol, type = 'sine', at = 0) { if (!this.ac) return; const ac = this.ac, t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(this.out); o.start(t); o.stop(t + dur + 0.05); }
  chime() { this.tone(587, 0.9, 0.10); this.tone(880, 1.2, 0.08, 'sine', 0.11); }
  bell() { for (let k = 0; k < 3; k++) for (const [m, v, d] of [[1, 0.2, 5], [2.0, 0.13, 4], [2.4, 0.09, 3], [3.0, 0.06, 2.2], [4.5, 0.04, 1.4]]) this.tone(146.8 * m, d, v, 'sine', k * 1.9); }
}
