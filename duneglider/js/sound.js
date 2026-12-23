// All synthesised: the wind over the sail is the airspeed indicator, a soft tone marks rising air.
import { clamp, smooth } from './terrain.js?v=1';

export class Sound {
  constructor() { this.on = true; try { this.on = localStorage.getItem('duneglider-sound') !== 'off'; } catch { /* private mode */ } this.beat = 0; }
  // Browsers only allow audio after a tap or key press.
  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const c = this.ctx = new A(), len = c.sampleRate * 4, buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); let a = 0, b = 0, e = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; a = 0.997 * a + 0.03 * w; b = 0.96 * b + 0.12 * w; e = 0.6 * e + 0.3 * w; d[i] = (a * 1.6 + b * 0.7 + e * 0.35) * 0.5; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[len - 4000 + i] * (1 - k); } }
    this.master = c.createGain(); this.master.gain.value = this.on ? 0.85 : 0; const limiter = c.createDynamicsCompressor(); this.master.connect(limiter); limiter.connect(c.destination);
    const layer = (type, f, q, rate) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = 4 - 4000 / c.sampleRate; s.playbackRate.value = rate; const filter = c.createBiquadFilter(); filter.type = type; filter.frequency.value = f; filter.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(filter); filter.connect(g); g.connect(this.master); s.start(); return { filter, g }; };
    this.low = layer('lowpass', 220, 0.4, 0.6); this.rush = layer('bandpass', 700, 0.7, 1); this.wires = layer('bandpass', 1900, 7, 1.3); this.sand = layer('highpass', 1500, 0.5, 1.6);
    this.sail = layer('bandpass', 95, 1.6, 0.9); const lfo = c.createOscillator(), depth = c.createGain(); lfo.type = 'sawtooth'; lfo.frequency.value = 13; depth.gain.value = 0; lfo.connect(depth); depth.connect(this.sail.g.gain); lfo.start(); this.flap = { lfo, depth };
  }
  toggle() { this.on = !this.on; try { localStorage.setItem('duneglider-sound', this.on ? 'on' : 'off'); } catch { /* private mode */ } if (this.ctx) { this.ctx.resume(); this.master.gain.setTargetAtTime(this.on ? 0.85 : 0, this.ctx.currentTime, 0.05); } return this.on; }
  set(p, v, t = 0.09) { p.setTargetAtTime(v, this.ctx.currentTime, t); }
  update(f, dt, live) {
    if (!this.ctx) return; const v = f.v, q = clamp((v - 6) / 28, 0, 1), air = f.mode === 'air' ? 1 : 0.35, k = live ? 1 : 0, gust = 1 + 0.16 * Math.sin(f.time * 1.3) * Math.sin(f.time * 0.53);
    this.set(this.low.g.gain, k * (0.2 + 0.5 * q) * gust); this.set(this.low.filter.frequency, 170 + 460 * q);
    this.set(this.rush.g.gain, k * (0.03 + 0.62 * q * q) * air * gust); this.set(this.rush.filter.frequency, 360 + 1250 * q + Math.abs(f.phi) * 260);
    this.set(this.wires.g.gain, k * 0.34 * smooth(20, 36, v) * air); this.set(this.wires.filter.frequency, 900 + 48 * v);
    const flutter = k * air * (smooth(27, 37, v) * 0.35 + f.stalled * 0.55); this.set(this.sail.g.gain, flutter); this.set(this.flap.depth.gain, flutter * 0.9); this.set(this.flap.lfo.frequency, 9 + v * 0.35);
    this.set(this.sand.g.gain, k * f.skid * 0.42, 0.04);
    // Variometer: quicker and higher the faster you rise.
    if (live && f.mode === 'air' && f.vario > 0.9) { this.beat -= dt * (1.5 + f.vario * 0.55); if (this.beat <= 0) { this.beat = 1; this.tone(560 + Math.min(f.vario, 7) * 85, 0.085, 0.045); } } else this.beat = 0.3;
  }
  tone(freq, length, gain, delay = 0, type = 'sine') {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + length + 0.05); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + length + 0.1);
  }
  gate(n) { const root = [392, 440, 523.25, 587.33, 659.25][n % 5]; this.tone(root, 0.9, 0.13); this.tone(root * 1.5, 1.1, 0.09, 0.07); this.tone(root * 2, 1.3, 0.05, 0.14); }
  miss() { this.tone(196, 0.35, 0.1, 0, 'triangle'); this.tone(174.6, 0.5, 0.09, 0.14, 'triangle'); }
  finish() { [392, 523.25, 659.25, 784].forEach((f, i) => this.tone(f, 1.8, 0.1, i * 0.13)); }
  thud(power) {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(34, t + 0.25); g.gain.setValueAtTime(0.7 * clamp(power, 0.15, 1), t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.4); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.45);
    this.sand.g.gain.cancelScheduledValues(t); this.sand.g.gain.setValueAtTime(0.7 * power, t); this.sand.g.gain.setTargetAtTime(0, t, 0.25);
  }
}
