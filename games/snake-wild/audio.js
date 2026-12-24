import { clamp, damp } from './util.js';

// Spatial jungle: field recordings placed in the world, and small synthesised body sounds.
export class Sound {
  constructor(base) { this.base = base; this.on = true; this.ready = false; this.buffers = {}; }
  async start() {
    if (this.context) { this.context.resume?.(); return; }
    const Context = window.AudioContext || window.webkitAudioContext; if (!Context) return;
    const c = this.context = new Context(); this.master = c.createGain(); this.master.gain.value = this.on ? .85 : 0;
    const limit = c.createDynamicsCompressor(); this.master.connect(limit); limit.connect(c.destination);
    const n = c.sampleRate, b = this.noise = c.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.slither = this.loop(this.noise, 0); this.slitherFilter = c.createBiquadFilter(); this.slitherFilter.type = 'bandpass'; this.slitherFilter.frequency.value = 2100; this.slitherFilter.Q.value = .7; this.slither.gain.disconnect(); this.slither.gain.connect(this.slitherFilter).connect(this.master);
    const load = (name) => fetch(`${this.base}audio/${name}.mp3`).then((r) => r.arrayBuffer()).then((x) => c.decodeAudioData(x));
    try {
      const [jungle, stream, frogs] = await Promise.all(['jungle', 'stream', 'frogs'].map(load)); this.beds = [];
      // Four canopy emitters around the listener keep the forest wide without a flat stereo bed.
      for (let i = 0; i < 4; i++) { const l = this.loop(jungle, .34, i * jungle.duration / 4.3, .97 + i * .02), p = this.panner(9); l.gain.disconnect(); l.gain.connect(p).connect(this.master); this.beds.push({ p, dx: Math.cos(i * 1.571 + .6) * 14, dz: Math.sin(i * 1.571 + .6) * 14, y: 9 }); }
      const s = this.loop(stream, .75); this.stream = this.panner(4); s.gain.disconnect(); s.gain.connect(this.stream).connect(this.master);
      const f = this.loop(frogs, .4); this.frogs = this.panner(5); f.gain.disconnect(); f.gain.connect(this.frogs).connect(this.master); this.ready = true;
    } catch { /* Ambience is optional; the game stays playable without it. */ }
  }
  loop(buffer, volume, offset = 0, rate = 1) { const c = this.context, s = c.createBufferSource(), gain = c.createGain(); s.buffer = buffer; s.loop = true; s.playbackRate.value = rate; gain.gain.value = volume; s.connect(gain).connect(this.master); s.start(0, offset); return { s, gain }; }
  panner(ref = 4) { const p = this.context.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = ref; p.rolloffFactor = 1.1; return p; }
  static put(p, x, y, z) { if (p.positionX) { p.positionX.value = x; p.positionY.value = y; p.positionZ.value = z; } else p.setPosition(x, y, z); }
  set(on) { this.on = on; if (this.master) this.master.gain.setTargetAtTime(on ? .85 : 0, this.context.currentTime, .06); }
  suspend() { this.context?.suspend?.(); }
  resume() { this.context?.resume?.(); }
  update(dt, { head, yaw, speed, stream, pond }) {
    if (!this.context) return; const l = this.context.listener, fx = Math.cos(yaw), fz = Math.sin(yaw);
    if (l.positionX) { l.positionX.value = head.x; l.positionY.value = 2.4; l.positionZ.value = head.z; l.forwardX.value = fx; l.forwardY.value = 0; l.forwardZ.value = fz; l.upX.value = 0; l.upY.value = 1; l.upZ.value = 0; } else { l.setPosition(head.x, 2.4, head.z); l.setOrientation(fx, 0, fz, 0, 1, 0); }
    this.level = damp(this.level || 0, clamp(speed / 9) * .085, 6, dt); this.slither.gain.gain.value = this.level * (.75 + .25 * Math.sin(performance.now() * .006)); this.slitherFilter.frequency.value = 1500 + speed * 150;
    if (!this.ready) return; for (const b of this.beds) Sound.put(b.p, head.x + b.dx, b.y, head.z + b.dz); Sound.put(this.stream, stream.x, 0, stream.z); Sound.put(this.frogs, pond.x, .3, pond.z);
  }
  at(x, z, y = .4, ref = 5) { const p = this.panner(ref); Sound.put(p, x, y, z); p.connect(this.master); return p; }
  burst({ freq = 900, q = 1, time = .12, volume = .3, type = 'bandpass', sweep = 0, to = this.master, delay = 0 }) {
    if (!this.context) return; const c = this.context, t = c.currentTime + delay, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(freq, t); if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + time); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(volume, t + time * .15); g.gain.exponentialRampToValueAtTime(.0008, t + time); s.connect(f).connect(g).connect(to); s.start(t, Math.random() * .6, time + .05);
  }
  tone({ from, to, time, volume = .2, type = 'sine', out = this.master, delay = 0, wobble = 0 }) {
    if (!this.context) return; const c = this.context, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + time); if (wobble) { const w = c.createOscillator(), wg = c.createGain(); w.frequency.value = 27; wg.gain.value = wobble; w.connect(wg).connect(o.frequency); w.start(t); w.stop(t + time); } g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(volume, t + Math.min(.05, time * .2)); g.gain.exponentialRampToValueAtTime(.0008, t + time); o.connect(g).connect(out); o.start(t); o.stop(t + time + .02);
  }
  strike() { this.burst({ freq: 700, sweep: 3600, time: .2, volume: .34, q: .8 }); }
  gulp(x, z) { if (!this.context) return; const p = this.at(x, z); this.burst({ freq: 420, time: .09, volume: .7, q: 1.4, to: p }); this.tone({ from: 190, to: 70, time: .17, volume: .5, out: p, delay: .07 }); this.tone({ from: 120, to: 55, time: .2, volume: .35, out: p, delay: .22 }); }
  hop(x, z) { if (this.context) this.burst({ freq: 1300, time: .07, volume: .22, to: this.at(x, z) }); }
  splash(x, z) { if (this.context) this.burst({ freq: 900, sweep: 2400, time: .22, volume: .12, q: .6, to: this.at(x, z) }); }
  thud() { this.burst({ freq: 130, time: .3, volume: .9, type: 'lowpass' }); this.burst({ freq: 1800, time: .25, volume: .14 }); }
  cry(x, z) { if (!this.context) return; const p = this.at(x, z, 12, 12); this.tone({ from: 3050, to: 1750, time: 1.15, volume: .19, type: 'sawtooth', out: p, wobble: 120 }); this.tone({ from: 3110, to: 1800, time: 1.1, volume: .16, out: p, wobble: 80 }); this.burst({ freq: 2700, sweep: 1900, time: 1, volume: .09, q: 3, to: p }); }
}
