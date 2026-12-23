// Everything is synthesised; nothing starts before a user gesture.
export class Sound {
  constructor() { this.on = localStorage.getItem('lq.sound') !== '0'; }
  start() {
    if (this.ac) { this.ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const ac = this.ac = new A(), out = this.out = ac.createGain(); out.gain.value = this.on ? 0.8 : 0; out.connect(ac.destination);
    const len = ac.sampleRate * 4, nb = this.nb = ac.createBuffer(1, len, ac.sampleRate), d = nb.getChannelData(0); let b = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b = (b + 0.03 * w) / 1.03; d[i] = b * 6 + w * 0.12; }
    const loop = (f, q, g, type = 'bandpass') => { const s = ac.createBufferSource(); s.buffer = nb; s.loop = true; s.playbackRate.value = 0.8 + Math.random() * 0.4; const F = ac.createBiquadFilter(); F.type = type; F.frequency.value = f; F.Q.value = q; const G = ac.createGain(); G.gain.value = g; s.connect(F).connect(G).connect(out); s.start(); return G; };
    loop(180, 0.4, 0.10, 'lowpass'); this.water = loop(700, 0.7, 0); this.crowd = [320, 520, 860].map((f, i) => { const g = loop(f, 2.2, 0), l = ac.createOscillator(), k = ac.createGain(); l.frequency.value = 0.9 + i * 0.67; k.gain.value = 0.02; l.connect(k).connect(g.gain); l.start(); return g; });
    const pad = ac.createGain(); pad.gain.value = 0.020; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; pad.connect(lp).connect(out); for (const f of [73.4, 110, 146.8, 174.6, 220.5]) { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = Math.random() * 8 - 4; o.connect(pad); o.start(); }
  }
  set(on) { this.on = on; localStorage.setItem('lq.sound', on ? '1' : '0'); if (this.out) this.out.gain.setTargetAtTime(on ? 0.8 : 0, this.ac.currentTime, 0.1); }
  pause(p) { if (this.ac) p ? this.ac.suspend() : this.ac.resume(); }
  place(x, z) { if (!this.ac) return; const t = this.ac.currentTime, near = (a, b, r) => Math.max(0, 1 - Math.hypot(x - a, z - b) / r), c = Math.max(near(0, 32, 34), near(0, -4, 24)); this.crowd.forEach((g, i) => g.gain.setTargetAtTime(c * [0.11, 0.08, 0.045][i] + 0.006, t, 0.5)); this.water.gain.setTargetAtTime(near(-32, -4, 18) * 0.05, t, 0.5); }
  step(run, stone) { if (!this.ac || !this.on) return; const ac = this.ac, t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.nb; f.type = 'bandpass'; f.frequency.value = (stone ? 950 : 620) * (0.85 + Math.random() * 0.3); f.Q.value = 1.1; g.gain.setValueAtTime(run ? 0.34 : 0.2, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11); s.connect(f).connect(g).connect(this.out); s.start(t, Math.random() * 3, 0.13); }
  tone(f, dur, vol, type = 'sine', at = 0) { if (!this.ac) return; const ac = this.ac, t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(this.out); o.start(t); o.stop(t + dur + 0.05); }
  chime() { this.tone(587, 0.9, 0.10); this.tone(880, 1.2, 0.08, 'sine', 0.11); }
  bell() { for (let k = 0; k < 3; k++) for (const [m, v, d] of [[1, 0.2, 5], [2.0, 0.13, 4], [2.4, 0.09, 3], [3.0, 0.06, 2.2], [4.5, 0.04, 1.4]]) this.tone(146.8 * m, d, v, 'sine', k * 1.9); }
}
