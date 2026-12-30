import { FALL, SWAMP } from './shading.js';
import { clamp, damp, lerp, smooth } from './util.js';

// Spatial jungle: field recordings placed in the world, and small synthesised body sounds.
export class Sound {
  constructor(base) { this.base = base; this.on = true; this.ready = false; this.buffers = {}; }
  async start() {
    if (this.context) { this.context.resume?.(); return; }
    const Context = window.AudioContext || window.webkitAudioContext; if (!Context) return;
    const c = this.context = new Context(); this.master = c.createGain(); this.master.gain.value = this.on ? .85 : 0;
    const limit = c.createDynamicsCompressor(); this.ear = c.createBiquadFilter(); this.ear.type = 'lowpass'; this.ear.frequency.value = 20000; this.ear.Q.value = .4; this.master.connect(this.ear).connect(limit); limit.connect(c.destination);
    const n = c.sampleRate, b = this.noise = c.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.slither = this.loop(this.noise, 0); this.slitherFilter = c.createBiquadFilter(); this.slitherFilter.type = 'bandpass'; this.slitherFilter.frequency.value = 2100; this.slitherFilter.Q.value = .7; this.slither.gain.disconnect(); this.slither.gain.connect(this.slitherFilter).connect(this.master);
    this.crickets = this.loop(this.chirps(), 0).gain.gain;
    const roar = this.loop(this.tumble(), 0); this.fall = this.panner(9); roar.gain.disconnect(); roar.gain.connect(this.fall).connect(this.master); this.fallLevel = roar.gain.gain; Sound.put(this.fall, FALL.x, 1.5, FALL.z);
    const load = (name) => fetch(`${this.base}audio/${name}.mp3`).then((r) => r.arrayBuffer()).then((x) => c.decodeAudioData(x));
    try {
      const [jungle, stream, frogs] = await Promise.all(['jungle', 'stream', 'frogs'].map(load)); this.beds = [];
      // Four canopy emitters around the listener keep the forest wide without a flat stereo bed.
      for (let i = 0; i < 4; i++) { const l = this.loop(jungle, .34, i * jungle.duration / 4.3, .97 + i * .02), p = this.panner(9); l.gain.disconnect(); l.gain.connect(p).connect(this.master); this.beds.push({ p, gain: l.gain.gain, dx: Math.cos(i * 1.571 + .6) * 14, dz: Math.sin(i * 1.571 + .6) * 14, y: 9 }); }
      const s = this.loop(stream, .75); this.stream = this.panner(4); s.gain.disconnect(); s.gain.connect(this.stream).connect(this.master);
      const f = this.loop(frogs, .4); this.frogs = this.panner(5); f.gain.disconnect(); f.gain.connect(this.frogs).connect(this.master); this.frogLevel = f.gain.gain; const g = this.loop(frogs, .4, frogs.duration * .45, .86), q = this.panner(6); g.gain.disconnect(); g.gain.connect(q).connect(this.master); this.marsh = g.gain.gain; Sound.put(q, SWAMP.x, .3, SWAMP.z); this.ready = true; await this.storm(load);
    } catch { /* Ambience is optional; the game stays playable without it. */ }
  }
  // Real rain in three layers: the whole forest roaring softly, leaves pattering on both sides, and single heavy drops close by.
  async storm(load) {
    const c = this.context, [body, leaves, drops] = await Promise.all(['rain', 'leaves', 'drops'].map(load)), far = this.loop(this.seam(body), 0), tone = this.rainTone = c.createBiquadFilter(); tone.type = 'lowpass'; tone.Q.value = .3; tone.connect(this.master);
    far.gain.disconnect(); far.gain.connect(tone); const patter = this.seam(leaves); this.sides = [-1, 1].map((k) => { const l = this.loop(patter, 0, k > 0 ? patter.duration * .47 : 0, k > 0 ? 1 : .94), p = this.panner(6); l.gain.disconnect(); l.gain.connect(p).connect(tone); return { p, k, gain: l.gain.gain }; }); this.drops = drops; this.rain = far.gain.gain;
  }
  // Lays the end of a recording over its start, so that it goes round without a gap or a bump.
  seam(buffer, fade = 1.4) {
    const r = buffer.sampleRate, cut = r * .12 | 0, f = r * fade | 0, n = buffer.length - cut * 2 - f, out = this.context.createBuffer(buffer.numberOfChannels, n, r);
    for (let k = 0; k < buffer.numberOfChannels; k++) { const a = buffer.getChannelData(k), d = out.getChannelData(k); d.set(a.subarray(cut, cut + n)); for (let i = 0; i < f; i++) { const t = i / f * Math.PI / 2; d[i] = a[cut + i] * Math.sin(t) + a[cut + n + i] * Math.cos(t); } } return out;
  }
  // Rain begins as a patter on the leaves, fills out to a roar, comes and goes with the wind, and drips from the canopy long after.
  pour(dt, head, sky, soaked, cave, under) {
    if (!this.rain) return; const t = this.pours = (this.pours || 0) + dt, wind = .5 + .28 * Math.sin(t * .23) + .22 * Math.sin(t * .61 + 1.3), r = sky.rain, on = smooth(0, .4, r), sheltered = 1 - .55 * cave;
    this.rain.value = r ** 1.7 * (.62 + .34 * wind) * sheltered; for (const s of this.sides) { s.gain.value = on * (1.25 + .5 * (s.k > 0 ? wind : 1 - wind)) * sheltered; Sound.put(s.p, head.x + 5 * s.k, 4.5, head.z + 3 * s.k); }
    this.rainTone.frequency.value = lerp(5200 + 9800 * r + 2500 * wind, 620, cave); // from inside the cave only the low part of it is heard
    if (under || cave > .5 || (this.nextDrop = (this.nextDrop ?? .3) - dt) > 0) return; const rate = 11 * on + 2.4 * soaked * (1 - on); if (rate < .05) { this.nextDrop = .3; return; } this.nextDrop = -Math.log(1 - Math.random() * .98) / rate;
    const c = this.context, a = Math.random() * 6.283, d = 1.2 + Math.random() ** .7 * 7, s = c.createBufferSource(), g = c.createGain(), p = c.createPanner(); p.panningModel = 'equalpower'; p.refDistance = 2.5; p.rolloffFactor = 1; Sound.put(p, head.x + Math.cos(a) * d, .6 + Math.random() * 2, head.z + Math.sin(a) * d);
    s.buffer = this.drops; s.playbackRate.value = .72 + Math.random() * .6; g.gain.value = .06 + .24 * Math.random() ** 2.6; s.connect(g).connect(p).connect(this.master); s.start(0, (Math.random() * 20 | 0) * .3, .29);
  }
  // Falling water: a deep body that never quite repeats, with a bright, uneven spatter on top.
  tumble() {
    const c = this.context, r = c.sampleRate, n = r * 6, b = c.createBuffer(1, n, r), d = b.getChannelData(0); let a = 0, q = 0, l = 0, z = 0;
    for (let i = 0; i < n * 1.1; i++) { const w = Math.random() * 2 - 1, t = i / n * 6.2832; a += (w - a) * .025; q += (w - q) * .16; l += (w - l) * .6; z += (l - z) * .2; const v = a * 3.6 * (1 + .18 * Math.sin(t * 5)) + q * .62 + (l - z) * .20 * (1 + .3 * Math.sin(t * 11 + 1)); if (i < n) d[i] = v * .55; else { const k = 1 - (i - n) / (n * .1); d[i - n] = d[i - n] * Math.sqrt(1 - k * k * .999) + v * .55 * k; } }
    return b;
  }
  chirps() {
    const c = this.context, r = c.sampleRate, n = r * 6, b = c.createBuffer(2, n, r);
    for (const [k, f, every, off] of [[0, 4350, 1, 0], [1, 4720, 1.2, .35], [0, 5100, .75, .5], [1, 3980, 1.5, .8]]) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) { const t = i / r, q = ((t + off) % every) / every, e = q < .45 ? Math.sin(q / .45 * Math.PI) : 0; if (e) d[i] += Math.sin(t * f * 6.283) * e * Math.max(0, Math.sin(t * 26 * 6.283)) ** 2 * .22; } }
    return b;
  }
  loop(buffer, volume, offset = 0, rate = 1) { const c = this.context, s = c.createBufferSource(), gain = c.createGain(); s.buffer = buffer; s.loop = true; s.playbackRate.value = rate; gain.gain.value = volume; s.connect(gain).connect(this.master); s.start(0, offset); return { s, gain }; }
  panner(ref = 4) { const p = this.context.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = ref; p.rolloffFactor = 1.1; return p; }
  static put(p, x, y, z) { if (p.positionX) { p.positionX.value = x; p.positionY.value = y; p.positionZ.value = z; } else p.setPosition(x, y, z); }
  set(on) { this.on = on; if (this.master) this.master.gain.setTargetAtTime(on ? .85 : 0, this.context.currentTime, .06); }
  suspend() { this.context?.suspend?.(); }
  resume() { this.context?.resume?.(); }
  update(dt, { head, yaw, speed, stream, pond, sky, under, cave = 0, soaked = 0 }) {
    if (!this.context) return; const l = this.context.listener, fx = Math.cos(yaw), fz = Math.sin(yaw);
    if (l.positionX) { l.positionX.value = head.x; l.positionY.value = 2.4; l.positionZ.value = head.z; l.forwardX.value = fx; l.forwardY.value = 0; l.forwardZ.value = fz; l.upX.value = 0; l.upY.value = 1; l.upZ.value = 0; } else { l.setPosition(head.x, 2.4, head.z); l.setOrientation(fx, 0, fz, 0, 1, 0); }
    this.level = damp(this.level || 0, clamp(speed / 9) * .085, 6, dt); this.slither.gain.gain.value = this.level * (.75 + .25 * Math.sin(performance.now() * .006)); this.slitherFilter.frequency.value = 1500 + speed * 150;
    const out = 1 - .72 * cave; this.pour(dt, head, sky, soaked, cave, under); this.crickets.value = sky.dusk * .10 * out; this.fallLevel.value = 1.15 * smooth(62, 6, Math.hypot(head.x - FALL.x, head.z - FALL.z)) * out;
    if (cave > .6 && !under && (this.drip = (this.drip ?? 1) - dt) < 0) { this.drip = 1.2 + Math.random() * 4; const f = 900 + Math.random() * 700; for (let i = 0; i < 3; i++) this.tone({ from: f, to: f * 1.5, time: .06, volume: .10 / (1 + i * 1.8), delay: i * .13 }); } // a drop, and the room answering
    // Under water the forest dulls to a low hum, and air ticks past the ear.
    if (this.sunken !== under) { this.sunken = under; this.ear.frequency.cancelScheduledValues(this.context.currentTime); this.ear.frequency.setTargetAtTime(under ? 420 : 20000, this.context.currentTime, under ? .09 : .16); this.burst({ freq: under ? 380 : 1100, sweep: under ? 140 : 2600, time: .5, volume: .5, q: .6 }); }
    if (under && (this.tick = (this.tick || 0) - dt) < 0) { this.tick = Math.random() < .7 ? .06 + Math.random() * .1 : .5 + Math.random() * 1.2; const f = 240 + Math.random() * 380; this.tone({ from: f, to: f * 1.9, time: .07, volume: .22 }); }
    if (!this.ready) return; const birds = .34 * (1 - .6 * sky.rain) * (1 - .55 * sky.dusk) * (1 - .85 * (this.hush = lerp(this.hush || 0, this.wary ? 1 : 0, this.wary ? .05 : .008))) * out; this.marsh.value = .55 * smooth(46, 10, Math.hypot(head.x - SWAMP.x, head.z - SWAMP.z)) * (1 + sky.rain * .4 + sky.dusk * .6) * out; this.frogLevel.value = .4 * (1 + sky.rain * .5 + sky.dusk * .7); for (const b of this.beds) b.gain.value = birds; for (const b of this.beds) Sound.put(b.p, head.x + b.dx, b.y, head.z + b.dz); Sound.put(this.stream, stream.x, 0, stream.z); Sound.put(this.frogs, pond.x, .3, pond.z);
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
  growl(x, z) { if (!this.context) return; const p = this.at(x, z, 0, 9); this.tone({ from: 62, to: 44, time: 1.5, volume: .8, type: 'sawtooth', out: p, wobble: 9 }); this.tone({ from: 38, to: 31, time: 1.7, volume: .9, out: p, wobble: 5 }); this.burst({ freq: 170, time: 1.4, volume: .5, q: .8, to: p }); }
  // A giant turtle lets its breath go as it pulls in, and sets its weight down.
  sigh(x, z) { if (!this.context) return; const p = this.at(x, z, .3, 7); this.burst({ freq: 900, sweep: 380, time: 1.5, volume: .42, q: .5, to: p }); this.burst({ freq: 2100, sweep: 900, time: 1.1, volume: .12, q: .6, to: p }); }
  tread(x, z, k) { if (!this.context) return; const p = this.at(x, z, .1, 5); this.burst({ freq: 120, sweep: 60, time: .24, volume: .7 * k, type: 'lowpass', to: p }); this.burst({ freq: 1500, time: .16, volume: .09 * k, to: p }); }
  // A deer: one hoarse bark, then hooves drumming away through the leaves.
  bark(x, z) { if (!this.context) return; const p = this.at(x, z, 2, 9); this.burst({ freq: 760, sweep: 430, time: .20, volume: .8, q: 2.2, to: p }); this.tone({ from: 560, to: 300, time: .19, volume: .34, type: 'sawtooth', out: p, wobble: 60 }); this.burst({ freq: 1900, sweep: 1000, time: .16, volume: .16, q: .8, to: p }); }
  hoof(x, z, k) { if (!this.context) return; const p = this.at(x, z, .1, 6); this.burst({ freq: 150, sweep: 70, time: .10, volume: .75 * k, type: 'lowpass', to: p }); this.burst({ freq: 2100, time: .06, volume: .12 * k, to: p }); }
  // Monkeys: a low, carrying whoop now and then, and a hard, broken chatter of alarm.
  whoop(x, z, y) { if (!this.context) return; const p = this.at(x, z, y, 11), n = 2 + (Math.random() * 2 | 0); for (let i = 0; i < n; i++) { this.tone({ from: 300, to: 440, time: .12, volume: .30, type: 'triangle', out: p, delay: i * .36 }); this.tone({ from: 430, to: 250, time: .17, volume: .30, type: 'triangle', out: p, delay: i * .36 + .11 }); this.burst({ freq: 620, sweep: 420, time: .2, volume: .12, q: 2.5, to: p, delay: i * .36 }); } }
  chatter(x, z, y) { if (!this.context) return; const p = this.at(x, z, y, 9); for (let i = 0; i < 6; i++) { const d = i * .115 + Math.random() * .03, f = 720 + Math.random() * 160; this.tone({ from: f, to: f * .62, time: .06, volume: .30, type: 'sawtooth', out: p, delay: d, wobble: 90 }); this.burst({ freq: 1500, sweep: 900, time: .055, volume: .34, q: 1.6, to: p, delay: d }); } }
  hiss(x, z) { if (this.context) this.burst({ freq: 2600, sweep: 1500, time: 1.3, volume: .32, q: .7, to: this.at(x, z, .5, 6) }); }
  snap(x, z, v) { if (!this.context) return; const p = this.at(x, z, .2, 7); this.burst({ freq: 900, time: .07, volume: .9 * v, q: .7, to: p }); this.tone({ from: 150, to: 55, time: .14, volume: .7 * v, out: p }); }
  // Teeth through hide: a hard clack, small breaks close behind it, and something wet under both.
  crunch(x, z, wet) { if (!this.context) return; const p = this.at(x, z, .2, 7), k = wet ? .55 : 1; this.burst({ freq: 1500 * k, sweep: 420 * k, time: .05, volume: 1, q: .9, to: p }); for (let i = 0; i < 5; i++) this.burst({ freq: (900 + Math.random() * 1500) * k, time: .022 + Math.random() * .02, volume: .75 - i * .1, q: 2.4, to: p, delay: .035 + i * .032 + Math.random() * .02 }); this.burst({ freq: 260, sweep: 90, time: .32, volume: .9, type: 'lowpass', to: p, delay: .02 }); this.tone({ from: 105, to: 38, time: .3, volume: .7, out: p }); this.hiss(x, z); }
  thrash(x, z, wet) { if (!this.context) return; const p = this.at(x, z, .2, 7), v = .75 + Math.random() * .4; if (wet) { this.burst({ freq: 420, sweep: 1500, time: .2, volume: .5 * v, q: .5, to: p }); this.burst({ freq: 150, time: .17, volume: .55 * v, type: 'lowpass', to: p }); } else { this.burst({ freq: 2100, sweep: 900, time: .14, volume: .3 * v, q: .6, to: p }); this.burst({ freq: 170, time: .12, volume: .6 * v, type: 'lowpass', to: p }); } this.burst({ freq: 620, sweep: 260, time: .08, volume: .4 * v, q: 3, to: p, delay: .03 }); }
  lunge(x, z) { if (!this.context) return; const p = this.at(x, z, .2, 8); this.burst({ freq: 520, sweep: 1700, time: .75, volume: .7, q: .5, to: p }); this.burst({ freq: 180, time: .5, volume: .7, type: 'lowpass', to: p }); }
  hop(x, z) { if (this.context) this.burst({ freq: 1300, time: .07, volume: .22, to: this.at(x, z) }); }
  // A held animal: thin, broken cries, and claws and body scraping about in the leaves.
  squeak(x, z, v = 1) { if (!this.context) return; const p = this.at(x, z, .5, 5), f = 2500 + Math.random() * 900, n = 1 + (Math.random() * 2 | 0); for (let i = 0; i < n; i++) this.tone({ from: f * (1 + i * .12), to: f * (.62 + Math.random() * .2), time: .07 + Math.random() * .07, volume: .16 * v, type: 'triangle', out: p, wobble: 160, delay: i * .1 }); }
  scuffle(x, z, v = 1) { if (!this.context) return; const p = this.at(x, z, .2, 5); this.burst({ freq: 1900 + Math.random() * 900, sweep: 1100, time: .09, volume: .26 * v, q: .7, to: p }); this.burst({ freq: 260, time: .08, volume: .3 * v, type: 'lowpass', to: p }); }
  // The small ones: claws racing over leaves, a beak turning litter, a clear double whistle, wings bursting away, a shell dropping into water.
  said(what, x, z, high = 0) {
    if (!this.context) return; const p = this.at(x, z, .3 + high, 5);
    if (what === 'dash') for (let i = 0; i < 9; i++) this.burst({ freq: 2300 + Math.random() * 1700, time: .022 + Math.random() * .018, volume: .20 * (1 - i * .07), q: 1.1, to: p, delay: i * .038 + Math.random() * .014 });
    else if (what === 'scuttle') for (let i = 0; i < 12; i++) this.burst({ freq: 3400 + Math.random() * 2200, time: .012 + Math.random() * .010, volume: .15 * (1 - i * .05), q: 2.2, to: p, delay: i * .031 + Math.random() * .012 });
    else if (what === 'peck') { this.burst({ freq: 3100 + Math.random() * 900, sweep: 1700, time: .05, volume: .15, q: .8, to: p }); this.burst({ freq: 1500, time: .03, volume: .13, q: 2, to: p, delay: .06 }); }
    else if (what === 'call') for (let i = 0; i < 2; i++) { const f = 1980 + Math.random() * 80; this.tone({ from: f * .86, to: f * 1.12, time: .13, volume: .17, out: p, delay: i * .17 }); this.tone({ from: f * 1.73, to: f * 2.22, time: .11, volume: .03, out: p, delay: i * .17 }); }
    else if (what === 'flush') for (let i = 0; i < 6; i++) { this.burst({ freq: 520, sweep: 260, time: .055, volume: .5 - i * .05, type: 'lowpass', to: p, delay: i * .062 }); this.burst({ freq: 2100, sweep: 1200, time: .045, volume: .15 - i * .015, q: .7, to: p, delay: i * .062 }); }
    else if (what === 'flap') { this.burst({ freq: 420, sweep: 240, time: .05, volume: .22, type: 'lowpass', to: p }); this.burst({ freq: 1700, time: .035, volume: .05, q: .7, to: p }); }
  }
  plop(x, z) { if (!this.context) return; const p = this.at(x, z, 0, 6); this.tone({ from: 210, to: 520, time: .13, volume: .4, out: p, delay: .03 }); this.burst({ freq: 480, sweep: 1700, time: .2, volume: .42, q: .6, to: p }); this.burst({ freq: 2600, time: .3, volume: .08, q: .7, to: p, delay: .1 }); for (let i = 0; i < 3; i++) { const f = 420 + Math.random() * 420; this.tone({ from: f, to: f * 1.7, time: .06, volume: .10, out: p, delay: .2 + i * .08 + Math.random() * .05 }); } }
  dart(x, z) { if (this.context) this.burst({ freq: 900, sweep: 2600, time: .16, volume: .5, q: .5, to: this.at(x, z, -.8, 5) }); }
  splash(x, z) { if (this.context) this.burst({ freq: 900, sweep: 2400, time: .22, volume: .12, q: .6, to: this.at(x, z) }); }
  thud() { this.burst({ freq: 130, time: .3, volume: .9, type: 'lowpass' }); this.burst({ freq: 1800, time: .25, volume: .14 }); }
  // One beat of big wings: a soft push of air. A stoop is the same air, tearing.
  wing(x, z, v = 1) { if (!this.context) return; const p = this.at(x, z, 1.5, 6); this.burst({ freq: 260, sweep: 120, time: .17, volume: .5 * v, type: 'lowpass', to: p }); this.burst({ freq: 900, sweep: 500, time: .13, volume: .10 * v, q: .6, to: p }); }
  stoop(x, z) { if (this.context) this.burst({ freq: 500, sweep: 2600, time: .85, volume: .34, q: .5, to: this.at(x, z, 4, 8) }); }
  cry(x, z) { if (!this.context) return; const p = this.at(x, z, 12, 12); this.tone({ from: 3050, to: 1750, time: 1.15, volume: .19, type: 'sawtooth', out: p, wobble: 120 }); this.tone({ from: 3110, to: 1800, time: 1.1, volume: .16, out: p, wobble: 80 }); this.burst({ freq: 2700, sweep: 1900, time: 1, volume: .09, q: 3, to: p }); }
}
