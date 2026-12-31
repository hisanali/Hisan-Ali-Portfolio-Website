// All sounds are made here from decaying tones and noise, so there is nothing to download and nothing to license.
const KIT = { // [frequency, level, decay seconds] tones, then noise level, noise decay, brightness
  table: { tones: [[1180, 0.5, 0.011], [2350, 0.4, 0.008], [6400, 0.3, 0.006], [410, 0.35, 0.02]], n: 0.5, d: 0.0025, b: 0.8, g: 0.75 },
  paddle: { tones: [[760, 0.6, 0.016], [1520, 0.35, 0.01], [5600, 0.2, 0.006], [260, 0.4, 0.022]], n: 0.5, d: 0.004, b: 0.5, g: 0.95 },
  rim: { tones: [[1900, 0.6, 0.02], [3400, 0.4, 0.014], [900, 0.3, 0.02]], n: 0.4, d: 0.003, b: 0.8, g: 0.8 },
  floor: { tones: [[820, 0.4, 0.012], [1700, 0.25, 0.008], [5900, 0.3, 0.007], [190, 0.4, 0.03]], n: 0.3, d: 0.003, b: 0.5, g: 0.5 },
  tape: { tones: [[330, 0.4, 0.03], [120, 0.5, 0.05]], n: 0.6, d: 0.02, b: 0.25, g: 0.5 },
  net: { tones: [[140, 0.4, 0.05]], n: 0.6, d: 0.045, b: 0.12, g: 0.45 },
  post: { tones: [[2650, 0.5, 0.05], [4130, 0.35, 0.04], [6900, 0.25, 0.02]], n: 0.4, d: 0.002, b: 0.9, g: 0.6 },
  cloth: { tones: [[95, 0.6, 0.05]], n: 0.4, d: 0.02, b: 0.1, g: 0.4 },
  feed: { tones: [[210, 0.5, 0.03], [95, 0.7, 0.05]], n: 0.5, d: 0.012, b: 0.35, g: 0.42 },
}
KIT.side = KIT.rim; KIT.wall = KIT.floor

export class Sound {
  constructor() { this.on = true; this.last = {} }
  start() { // must run from a tap or key
    if (this.ctx) { this.ctx.resume?.(); return }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return
    const c = this.ctx = new A({ latencyHint: 'interactive' }), sr = c.sampleRate
    this.out = c.createGain(); this.out.gain.value = this.on ? 0.9 : 0; const lim = c.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 6; this.out.connect(lim).connect(c.destination)
    const len = Math.floor(sr * 0.95), ir = c.createBuffer(2, len, sr)
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { const t = i / sr, k = 0.55 * Math.exp(-t * 2.2) + 0.06; lp += ((Math.random() * 2 - 1) - lp) * k; d[i] = t < 0.009 ? 0 : lp * Math.exp(-t * 6.8) } }
    this.room = c.createConvolver(); this.room.buffer = ir; const wet = c.createGain(); wet.gain.value = 0.34; this.room.connect(wet).connect(this.out)
    this.buf = {}
    for (const [k, s] of Object.entries(KIT)) this.buf[k] = [0.985, 1, 1.02].map(p => {
      const n = Math.floor(sr * 0.22), b = c.createBuffer(1, n, sr), d = b.getChannelData(0); let lp = 0
      for (let i = 0; i < n; i++) { const t = i / sr; let v = 0; for (const [f, a, q] of s.tones) v += a * Math.sin(6.2832 * f * p * t + f) * Math.exp(-t / q); lp += ((Math.random() * 2 - 1) - lp) * s.b; d[i] = (v * 0.7 + lp * s.n * Math.exp(-t / s.d)) * Math.min(1, t / 0.0003) }
      return b
    })
    // quiet air in the hall
    const nb = c.createBuffer(1, sr * 3, sr), d = nb.getChannelData(0); let a = 0; for (let i = 0; i < d.length; i++) { a = a * 0.985 + (Math.random() * 2 - 1) * 0.015; d[i] = a * Math.min(1, i / 4000, (d.length - i) / 4000) }
    const air = c.createBufferSource(); air.buffer = nb; air.loop = true; const ag = c.createGain(); ag.gain.value = 0.1; air.connect(ag).connect(this.out); air.start()
  }
  set(on) { this.on = on; if (this.ctx) this.out.gain.setTargetAtTime(on ? 0.9 : 0, this.ctx.currentTime, 0.02) }
  play(name, speed, p, dull = 0) {
    const c = this.ctx; if (!c || !this.on || !this.buf[name]) return
    const t = c.currentTime; if (t - (this.last[name] || 0) < 0.018) return; this.last[name] = t
    const s = c.createBufferSource(); s.buffer = this.buf[name][Math.floor(Math.random() * 3)]; const v = Math.min(1, speed / 9)
    s.playbackRate.value = 0.96 + v * 0.1 - dull * 0.12
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = (1800 + v * 15000) * (1 - dull * 0.5)
    const dist = Math.hypot(p[0], p[1] + 2.4, p[2] - 1.6), g = c.createGain(); g.gain.value = KIT[name].g * (0.1 + 0.9 * v ** 0.8) / (0.6 + dist * 0.32)
    const pan = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); if (pan.pan) pan.pan.value = Math.max(-0.8, Math.min(0.8, p[0] / (1.6 + Math.max(0, p[1] + 2.4) * 0.5)))
    s.connect(f).connect(g).connect(pan).connect(this.out); const send = c.createGain(); send.gain.value = 0.5 + dist * 0.12; g.connect(send).connect(this.room); s.start()
  }
  windup() { // the machine's wheels spin up
    const c = this.ctx; if (!c || !this.on) return; const t = c.currentTime, o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(70, t); o.frequency.linearRampToValueAtTime(150, t + 0.5); o.frequency.linearRampToValueAtTime(90, t + 0.9)
    f.type = 'lowpass'; f.frequency.value = 420; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.028, t + 0.35); g.gain.linearRampToValueAtTime(0, t + 0.9); o.connect(f).connect(g).connect(this.out); g.connect(this.room); o.start(t); o.stop(t + 0.95)
  }
}
