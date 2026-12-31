// Everything heard is made here: weight, steel, bells, wind, city and crew.
export const makeSound = () => {
  let c = null; let out; let wet; let hum; let wind; let on = true; let nz;
  const buf = (sec, f) => { const n = Math.floor(c.sampleRate * sec); const b = c.createBuffer(1, n, c.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < n; i += 1) d[i] = f(i / c.sampleRate, i / n); return b; };
  const start = () => {
    if (!on) return; try {
      if (!c) {
        c = new AudioContext(); const lim = c.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 8; out = c.createGain(); out.gain.value = 0.8; out.connect(lim).connect(c.destination);
        const rev = c.createConvolver(); rev.buffer = buf(2.4, (t) => (Math.random() * 2 - 1) * Math.exp(-t * 2.6) * (t < 0.03 ? 0.2 : 1)); wet = c.createGain(); wet.gain.value = 0.22; wet.connect(rev).connect(out);
        nz = buf(2, () => Math.random() * 2 - 1);
        const loop = (type, f, q, g) => { const s = c.createBufferSource(); s.buffer = nz; s.loop = true; const k = c.createBiquadFilter(); k.type = type; k.frequency.value = f; k.Q.value = q; const v = c.createGain(); v.gain.value = g; s.connect(k).connect(v).connect(out); s.start(0, Math.random()); return {k, v}; };
        loop('lowpass', 190, 0.4, 0.11); wind = loop('bandpass', 420, 1.4, 0.012);
        const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 61; const o2 = c.createOscillator(); o2.type = 'triangle'; o2.frequency.value = 183; const k = c.createBiquadFilter(); k.type = 'lowpass'; k.frequency.value = 340; hum = c.createGain(); hum.gain.value = 0; o.connect(k); o2.connect(k); k.connect(hum).connect(out); o.start(); o2.start(); hum.o = [o, o2];
      } c.resume();
    } catch { c = null; }
  };
  const ok = () => c && on; const env = (v, g, t, len, at = 0.003) => { v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g, t + at); v.gain.exponentialRampToValueAtTime(0.0001, t + len); };
  const osc = (type, a, b, len, g, d = 0, echo = 0.5) => { const t = c.currentTime + d; const o = c.createOscillator(); const v = c.createGain(); o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + len * 0.7); env(v, g, t, len); o.connect(v); v.connect(out); if (echo) { const e = c.createGain(); e.gain.value = echo; v.connect(e).connect(wet); } o.start(t); o.stop(t + len); };
  const hiss = (type, f, f2, q, len, g, d = 0) => { const t = c.currentTime + d; const s = c.createBufferSource(); s.buffer = nz; const k = c.createBiquadFilter(); k.type = type; k.Q.value = q; k.frequency.setValueAtTime(f, t); k.frequency.exponentialRampToValueAtTime(f2, t + len); const v = c.createGain(); env(v, g, t, len); s.connect(k).connect(v); v.connect(out); v.connect(wet); s.start(t, Math.random()); s.stop(t + len); };
  const steel = (g, base = 1, d = 0) => [312, 517, 843, 1290, 2110].forEach((f, i) => osc('sine', f * base, f * base * 0.995, 0.7 - i * 0.1, g / (1 + i * 0.7), d, 0.8));
  return {
    start, toggle(v) { on = v; if (c) { if (v) c.resume(); else c.suspend(); } else if (v) start(); }, hush() { c?.suspend(); }, wake() { if (on) c?.resume(); },
    release() { if (!ok()) return; hiss('bandpass', 2600, 700, 2, 0.13, 0.35); osc('square', 240, 120, 0.06, 0.09); },
    land(kind, streak) {
      if (!ok()) return; const p = kind === 'perfect'; osc('sine', p ? 92 : 80, 31, 0.62, 1.0, 0, 0.3); osc('triangle', 190, 48, 0.16, 0.55); hiss('lowpass', 1500, 130, 0.5, 0.5, 0.95); hiss('highpass', 2500, 5200, 0.6, 0.07, 0.3); steel(p ? 0.1 : 0.05, p ? 1 : 0.8, 0.01);
      if (p) { const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]; const n = 392 * 2 ** (scale[Math.min(streak - 1, 9)] / 12); osc('sine', n, n, 1.5, 0.26, 0.03, 1); osc('sine', n * 2.76, n * 2.76, 0.7, 0.08, 0.03, 1); if (streak >= 3) osc('sine', n * 1.5, n * 1.5, 1.4, 0.15, 0.1, 1); }
    },
    grind(k) { if (!ok()) return; hiss('bandpass', 900, 260, 1.2, 0.35 + k * 0.4, 0.5); for (let i = 0; i < 7; i += 1) hiss('bandpass', 700 + Math.random() * 1900, 500, 3, 0.07, 0.3 * Math.random(), 0.1 + Math.random() * 0.7); hiss('lowpass', 300, 60, 0.6, 0.8, 0.6, 1.1); },
    crash() { if (!ok()) return; hiss('lowpass', 900, 60, 0.4, 2.2, 1, 0.9); osc('sine', 60, 24, 1.4, 0.9, 0.9); steel(0.14, 0.6, 0.95); steel(0.1, 0.83, 1.12); },
    cheer(k) { if (!ok()) return; const w = (d, a, b, l) => { osc('sine', a, b, l, 0.05, d, 1); osc('sine', a * 1.012, b * 1.012, l, 0.03, d, 1); }; w(0.25, 1900, 2900, 0.22); w(0.46, 2900, 1700, 0.4); for (let i = 0; i < 6 + k * 3; i += 1) hiss('bandpass', 1100 + Math.random() * 700, 900, 1.6, 0.045, 0.16, 0.3 + i * 0.085 + Math.random() * 0.05); },
    best() { if (!ok()) return; [523, 659, 784, 1047].forEach((f, i) => osc('triangle', f, f, 0.9, 0.14, i * 0.11, 1)); },
    live(speed, gust) { if (!ok()) return; const t = c.currentTime; hum.gain.setTargetAtTime(0.012 + Math.min(1, speed / 16) * 0.05, t, 0.05); hum.o[0].frequency.setTargetAtTime(54 + speed * 1.6, t, 0.05); hum.o[1].frequency.setTargetAtTime(162 + speed * 5, t, 0.05); wind.v.gain.setTargetAtTime(0.012 + Math.abs(gust) * 0.2, t, 0.2); wind.k.frequency.setTargetAtTime(420 + Math.abs(gust) * 330, t, 0.3); },
  };
};
