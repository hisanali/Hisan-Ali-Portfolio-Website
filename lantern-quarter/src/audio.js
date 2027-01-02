import { store } from './store.js';
import { EERIE } from './eerie.js';
import { vault } from './layout.js';
import { MERE, country, streamX } from './land.js';
// Every sound but the few in eerie.js is a recording (src/samples.js, credits in README.md), placed where it happens. Nothing plays before a user gesture.
const R = Math.random, near = (x, z, a, b, r) => Math.max(0, 1 - Math.hypot(x - a, z - b) / r), pick = l => l[R() * l.length | 0];
const smooth01 = v => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };
const HEARTH = new Set(['bakery', 'bakery2', 'kettle', 'noodles', 'noodles2', 'tea', 'teas', 'tavern', 'lodge', 'lantern']), CLOCKS = new Set(['post', 'clocks', 'clocks2']);
const STALLS = ['knock', 'slide', 'coin', 'coins', 'page', 'cup', 'knock'], ORGAN = [0, 4, 7, 9, 7, 4, 2, 5, 9, 11, 9, 5, 4, 7, 12, 11, 7, 4, 2, 5, 7, 4, 2, null, 0, 4, 7, 12, 9, 7, 5, 9, 5, 4, 2, null, 0, null, null];
const DULL = new Set(['motor', 'chug', 'gale', 'groan', 'breath', 'moan', 'owl']); // nothing in these above ten thousand
const ROOST = [-115.75, -139.25]; // up among the bell frame
/** Earth underfoot, not stone or boards. */
const soft = (x, z) => x < -95.4 && country(x, z) && (z < 70 || x < -104.4);
export class Sound {
  constructor() { this.on = store.get('lq.sound') !== '0'; this.buf = {}; this.last = {}; this.at = [0, 0]; this.right = [1, 0]; this.k = 0; this.wait = 2; this.quay = 4; this.hum = 0; }
  start() {
    if (this.ac) { this.ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const ac = this.ac = new A(), gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; if (to) g.connect(to); return g; }, safe = ac.createDynamicsCompressor(); safe.threshold.value = -9; safe.ratio.value = 8; safe.attack.value = 0.002; safe.connect(ac.destination);
    this.out = gain(this.on ? 0.9 : 0, safe); const wall = this.wall = ac.createBiquadFilter(); wall.type = 'lowpass'; wall.frequency.value = 18000; this.street = gain(1, wall); wall.connect(this.out); // everything out of doors goes through this
    // what the walls give back: long and dull between the houses, short and close in a shop
    const echo = (len, dull) => { const n = ac.sampleRate * len | 0, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let s = 0; for (let i = 0; i < n; i++) { const u = i / n; s += (R() * 2 - 1 - s) * (1 - dull * (0.5 + 0.5 * u)); d[i] = s * (1 - u) ** 4; } } const v = ac.createConvolver(); v.buffer = b; const g = gain(0, this.out); v.connect(g); const i = gain(1, v); return { i, g }; };
    this.lane = echo(1.5, 0.75); this.box = echo(0.35, 0.5); this.lane.g.gain.value = 0.22;
    this.ready = import('./samples.js').then(async m => { await Promise.all(Object.entries(m.default).map(async ([n, [b64, loop]]) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < u.length; i++) u[i] = s.charCodeAt(i); this.buf[n] = await new Promise((ok, no) => ac.decodeAudioData(u.buffer, ok, no)); this.buf[n].loop = loop; })); this.beds(gain); }).catch(e => console.warn('No sound:', e));
  }
  beds(gain) {
    const ac = this.ac, bed = this.loop = (n, rate, to, cut) => { const s = ac.createBufferSource(), b = s.buffer = this.buf[n], g = gain(0), p = ac.createStereoPanner?.(); s.loop = true; s.loopStart = 0.1; s.loopEnd = 0.1 + b.loop; s.playbackRate.value = rate; if (cut) { let e = s; for (let i = 0; i < 2; i++) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 0.5; e = e.connect(f); } e.connect(g); } else s.connect(g); if (p) g.connect(p).connect(to); else g.connect(to); s.start(0, 0.1 + R() * b.loop * 0.9); return { g: g.gain, p: p?.pan, r: s.playbackRate }; };
    this.bed = { water: bed('water', 0.42, this.street, 420), /* a broad slow river hardly speaks: the laps and the oar are what is heard */ jet: bed('water', 1.3, this.street), wind: bed('wind', 1, this.street), crickets: bed('crickets', 1, this.street), fire: bed('fire', 1, this.out) };
  }
  set(on) { this.on = on; store.set('lq.sound', on ? '1' : '0'); if (this.out) this.out.gain.setTargetAtTime(on ? 0.9 : 0, this.ac.currentTime, 0.1); }
  pause(p) { if (this.ac) p ? this.ac.suspend() : this.ac.resume(); }
  /** Where the listener stands, and how much of each lasting sound reaches them. */
  place(x, z, cam) {
    this.at[0] = x; this.at[1] = z; if (cam) { const e = cam.matrixWorld.elements, l = Math.hypot(e[0], e[2]) || 1; this.right[0] = e[0] / l; this.right[1] = e[2] / l; } if (!this.bed) return; const t = this.ac.currentTime, B = this.bed;
    const go = (b, v, to) => { b.g.setTargetAtTime(v, t, 0.5); if (to && b.p) b.p.setTargetAtTime(this.pan(to[0], to[1]) * 0.7, t, 0.2); }, sq = v => v * v, canal = x < -45 ? [-77, z] : x < -35 ? [x, z + 1] : [-32, z > 92 ? 114 : z < 6 ? -4 : 17], low = z < -80, deep = low && vault(x, z) ? smooth01((-62.5 - x) / 5.2) : 1, river = low ? 0.62 * deep : x < -30 ? (x > -78 ? 1 : near(x, z, -78, z, 20)) : 0;
    this.wet = Math.max(river, z > 92 ? near(x, z, -25, 114, 24) * 0.5 : 0, near(x, z, -32, -4, 20), near(x, z, -24, 17, 14)) * (low && deep < 1 ? 0 : 1); go(B.water, this.wet * (0.10 + 0.04 * Math.sin(t * 0.53) + 0.03 * Math.sin(t * 0.31 + 1)), canal); go(B.jet, sq(near(x, z, -21.5, 30, 12)) * 0.55, [-21.5, 30]); go(B.wind, (x > 31 && z > 44.6 ? 0.025 : 0.10) + near(x, z, -26, 35, 16) * 0.09 + (low ? 0.07 * deep - 0.10 * (1 - deep) : 0)); if (low && !B.gale && this.buf.gale) B.gale = this.loop('gale', 1, this.street); if (B.gale) go(B.gale, low ? deep * (0.28 + 0.18 * (this.dreadful || 0)) + 0.10 * (1 - deep) : 0); go(B.crickets, Math.max(near(x, z, -24, 34, 20) * 0.06, x < -104 && country(x, z) ? 0.020 * (1 - 0.8 * (this.wild || 0)) : near(x, z, -90, 0, 26) * 0.035));
    if (x < -200) { /* the stream talks to itself under the bridge; over the open hill there is always a little wind, and in the wood it is all overhead */ const sx = streamX(z), k = near(x, z, sx, z, 22), w = this.wild || 0; go(B.water, 0.065 * k * k, [sx, z]); go(B.wind, 0.08 + 0.05 * smooth01((-300 - x) / 90) + 0.05 * w); if (w > 0.05 && !B.gale && this.buf.gale) B.gale = this.loop('gale', 1, this.street); if (B.gale) go(B.gale, 0.13 * w); }
  }
  pan(x, z) { const dx = x - this.at[0], dz = z - this.at[1], d = Math.hypot(dx, dz); return d < 0.3 ? 0 : (dx * this.right[0] + dz * this.right[1]) / d * Math.min(1, d / 3); }
  /** Play one recording. o: rate, at (seconds from now), pos [x, z], bus, wet, dur */
  play(n, vol, o = {}) {
    const ac = this.ac, b = this.buf[n]; if (!ac || !b || !this.on || ac.state !== 'running') return; let g0 = vol, pan = 0; if (o.pos) { const d = Math.hypot(o.pos[0] - this.at[0], o.pos[1] - this.at[1]); g0 *= 1 / (1 + (d / 2.2) ** 1.6); pan = this.pan(o.pos[0], o.pos[1]) * 0.8; } if (g0 < 0.002) return; if (o.sweep) pan = 1e-6;
    const t = ac.currentTime + (o.at || 0), s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = o.rate || 1; g.gain.setValueAtTime(g0, t); if (o.dur) g.gain.setTargetAtTime(0, t + o.dur * 0.4, o.dur * 0.25); let e = s.connect(g); if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); if (o.sweep) { p.pan.setValueAtTime(o.sweep[0], t); p.pan.linearRampToValueAtTime(o.sweep[1], t + b.duration / s.playbackRate.value); } else p.pan.value = pan; e = e.connect(p); } e.connect(o.bus || this.out); const w = (o.wet ?? 1); if (w) { const q = ac.createGain(); q.gain.value = w; e.connect(q); q.connect(this.lane.i); q.connect(this.box.i); } s.start(t); if (o.dur) s.stop(t + o.dur * 2);
  }
  /** One of several takes, never the same one twice running. */
  take(n, of, vol, o, made) { let i; do i = R() * of | 0; while (i === this.last[n]); this.last[n] = i; this[made ? 'eerie' : 'play'](n + i, vol, o); }
  around(a, b) { const r = a + R() * (b - a), q = R() * Math.PI * 2; return [this.at[0] + Math.cos(q) * r, this.at[1] + Math.sin(q) * r]; }
  /** The small business of a place: wares set down and coins counted at the stalls, moored boats working at the quay, the barrel organ. */
  life(dt, where, awake) {
    if (!this.bed || !this.on) return; const [x, z] = this.at, S = { bus: this.street }; if (this.wet > 0.05) this.laps(dt, S); if (this.moon > 0.05) return this.fields(dt, S, this.moon); if (z < -80) return vault(x, z) ? this.under(dt, S) : this.low(dt, S); if (where === 'down' && z > 44.6) return this.station(dt, S); const busy = where === 'hall' ? 1 : where === 'garden' ? 0 : Math.max(near(x, z, 0, 32, 30), near(x, z, 0, -4, 24)); this.wait -= dt * (0.15 + busy);
    if (this.wait < 0) { this.wait = (0.35 + R() * 1.7) * (where === 'hall' ? 1 : 2.4); /* the sellers in sight make their own */ if (busy > 0.05) this.play(where === 'hall' && R() < 0.4 ? 'cup' : pick(STALLS), 0.30 + R() * 0.25, { ...S, pos: this.around(3, 9), rate: 0.88 + R() * 0.24, wet: 1.5 }); }
    const far = x < -55, q = Math.max(near(x, z, -32, -4, 15), near(x, z, -24, 17, 11), far ? near(x, z, -78, z, 14) : 0), ship = z > 92 ? near(x, z, -25.5, 114, 26) : 0; if (ship > 0 && (this.quay -= dt) < 0) { /* the ship stirs at her ropes: big timbers and a taut cable, far apart and low, a lap between hull and wall */ this.quay = 3 + R() * 7; const pos = [-25.5 + (R() - 0.5) * 6, 104 + R() * 20], k = R(), v = 0.35 + 0.65 * ship; if (k < 0.42) this.play('creak', 0.34 * v, { ...S, pos, rate: 0.26 + R() * 0.10, wet: 1.4 }); else if (k < 0.60) this.play('creak', 0.16 * v, { ...S, pos: [-21, pos[1]], rate: 0.58 + R() * 0.14, wet: 0.8 }); else if (k < 0.74) this.play('knock', 0.34 * v, { ...S, pos, rate: 0.36 + R() * 0.1, wet: 1.2 }); else this.play(k < 0.90 ? 'drip' : 'splash', 0.30 * v, { ...S, pos: [-21.4, pos[1]], rate: 0.62 + R() * 0.25 }); } if (q > 0 && (this.quay -= dt) < 0) { this.quay = 2.5 + R() * 6; const pos = [(far ? -78 : -30) + R() * 2, z + R() * 8 - 4], k = R(); if (k < 0.45) this.play('creak', 0.35, { ...S, pos, rate: 0.42 + R() * 0.14 }); else if (k < 0.75) this.play('knock', 0.6, { ...S, pos, rate: 0.5 + R() * 0.15 }); else this.play(k < 0.92 ? 'drip' : 'splash', 0.5, { ...S, pos, rate: 0.8 + R() * 0.3 }); }
    if (where === 'garden' && awake && (this.beat = (this.beat ?? 0) - dt) < 0) { this.beat = 0.27; const i = this.bar = ((this.bar ?? -1) + 1) % ORGAN.length, pos = [-19.4, 38.85]; if (ORGAN[i] !== null) this.note(784 * 2 ** (ORGAN[i] / 12), 0.5, 0.35, pos); if (i % 3 === 0) this.note(392 * 2 ** ([0, 5, 7, 0][(i / 6 | 0) % 4] / 12), 0.7, 0.28, pos); }
  }
  /** Slack water against a hull or a quay wall: one small lap, then nothing, then another, never evenly. Under way they come along her sides, oftener the faster she goes. */
  laps(dt, S) {
    const [x, z] = this.at, v = Math.min(1, (this.way || 0) / 2.4); if ((this.lap = (this.lap ?? 1) - dt * (1 + 0.9 * v)) > 0) return; this.lap = 1.3 + R() * 3.2; if (R() < 0.3) this.lap *= 0.35; // now and then two close together
    const pos = v > 0.02 ? this.around(1.1, 1.7) : [x > -34 ? -31 : x > -75 ? x + (R() - 0.5) * 3 : x > -81 ? -76 + R() : x + (R() - 0.5) * 6, z + (R() - 0.5) * 6]; this.take('lap', 5, (0.14 + 0.14 * R()) * this.wet, { ...S, pos, rate: 0.85 + R() * 0.3, wet: 0.5 }, true);
  }
  /** The blade drawn through the water, once for every stroke. */
  pull(k, pos) { this.take('pull', 3, 0.44 * k, { bus: this.street, pos, rate: 0.92 + R() * 0.14, wet: 0.4 }, true); }
  /** The fields under the moon: three crickets in the grass, each keeping its own time and falling silent now and then, frogs answering over the paddy, seldom an owl. */
  fields(dt, S, k) {
    this.brew(dt); this.chirr ??= [[-99.6, 1.5, 0.50, 1.0], [-101.5, 9, 0.61, 0.955], [-103, -5.5, 0.72, 1.05]].map(([x, z, per, rate]) => ({ pos: [x, z], home: [x, z], per, rate, t: R() * 2, n: 9 }));
    const [x, z] = this.at, out = x < -112, w = this.wild || 0; if (w > 0.4) this.woods(dt, S, w); k *= 1 - 0.85 * w;
    for (const c of this.chirr) { if (!out) c.pos = c.home; else if (Math.hypot(c.pos[0] - x, c.pos[1] - z) > 24) { c.pos = this.around(6, 15); c.n = -1; c.t = 0.5 + R() * 3; } }
    for (const c of this.chirr) if ((c.t -= dt) < 0) { if (--c.n < 0) { c.n = 7 + (R() * 16 | 0); c.t = 1.8 + R() * 5; } else { c.t = c.per * (0.97 + R() * 0.06); this.eerie('cricket', 0.30 * k * (0.85 + R() * 0.15), { ...S, pos: c.pos, rate: c.rate, wet: 0.15 }); } }
    if ((this.croak = (this.croak ?? 2) - dt) < 0) { this.croak = 2.2 + R() * 6; const a = R() * 3 | 0, n = 1 + (R() * 3 | 0), wet = !out ? 1 : x > -240 ? 1 : Math.max(near(x, z, streamX(z), z, 40), near(x, z, MERE.x, MERE.z, 70)); k *= wet; const [px, pz] = out ? this.around(7, 13) : [-105, -3 + R() * 18]; if (wet > 0.05) for (let i = 0; i < n; i++) this.eerie('frog' + a, 0.62 * k, { ...S, pos: [px, pz], at: i * (0.46 + 0.1 * a), rate: 0.96 + R() * 0.06, wet: 0.4 }); if (wet > 0.05 && R() < 0.55) this.eerie('frog' + (a + 1) % 3, 0.60 * k, { ...S, pos: [px - 3, pz + (R() < 0.5 ? -9 : 9)], at: n * 0.5 + 0.35, rate: 0.97, wet: 0.7 }); }
    if ((this.hoot = (this.hoot ?? 25) - dt) < 0) { this.hoot = 55 + R() * 60; this.eerie('owl', 0.10 * k, { ...S, sweep: [-0.4, -0.3], rate: 0.94, wet: 1.6 }); }
  }
  /** The wood at night. Almost nothing: a twig, leaves pushed aside, a bough leaning on another, an owl nearer than one likes. One thing at a time, and long quiet between. */
  woods(dt, S, w) {
    if ((this.stir = (this.stir ?? 5) - dt) > 0) return; this.stir = 7 + R() * 12; const k = R(), pos = this.around(5, 10), rate = 0.85 + R() * 0.25;
    if (k < 0.30) { this.eerie('twig' + (R() * 2 | 0), 0.85 * w, { ...S, pos, rate, wet: 1.0 }); if (R() < 0.35) this.eerie('rustle' + (R() * 2 | 0), 0.55 * w, { ...S, pos, at: 0.7 + R(), rate, wet: 0.6 }); }
    else if (k < 0.62) { this.eerie('rustle' + (R() * 2 | 0), 0.75 * w, { ...S, pos, rate, wet: 0.6 }); if (R() < 0.4) this.eerie('twig' + (R() * 2 | 0), 0.5 * w, { ...S, pos: [pos[0] + 2, pos[1]], at: 1.3 + R(), rate, wet: 1 }); }
    else if (k < 0.80) this.play('creak', 0.40 * w, { ...S, pos, rate: 0.26 + R() * 0.08, wet: 2.2 });
    else if (k < 0.93) { this.eerie('owl', 0.13 * w, { ...S, sweep: [R() - 0.5, R() - 0.5], rate: 0.90 + R() * 0.06, wet: 2.0 }); this.stir += 8; }
    else { this.eerie('moan', 0.07 * w, { ...S, sweep: [-0.4, 0.4], rate: 0.72, wet: 2.4 }); this.stir += 8; }
  }
  /** The drowned streets by night: water falling somewhere, old boards, a knock a long way off. Never two at once, and long spells of nothing. */
  low(dt, S) {
    this.eek(dt, S);
    if ((this.quay -= dt) < 0) { this.quay = 3 + R() * 6; const k = R(); if (k < 0.55) { const n = 1 + (R() * 3 | 0), pos = this.around(3, 9), rate = 0.75 + R() * 0.3; for (let i = 0; i < n; i++) this.play('drip', 1.6 - i * 0.2, { ...S, pos, at: i * (0.8 + R() * 0.25), rate, wet: 2.2 }); } else if (k < 0.80) this.play('creak', 1.1, { ...S, pos: this.around(4, 9), rate: 0.40 + R() * 0.12, wet: 1.8 }); else if (k < 0.93) this.play('splash', 1.0, { ...S, pos: this.around(6, 11), rate: 0.8 + R() * 0.2, wet: 1.8 }); else { const pos = this.around(9, 13); for (let i = 0; i < 3; i++) this.play('knock', 2.2, { ...S, pos, at: i * 0.62, rate: 0.62, wet: 2.6 }); } }
  }
  /** Under the street no wind comes and no bird: one drop with the whole tunnel after it, a voice too low to follow, a groan in the brick. */
  /** The old station: water finding its way in, a long way off and close by, and iron easing in the cold. */
  station(dt, S) {
    if ((this.quay -= dt) > 0) return; const k = R(), [x] = this.at; this.quay = 2.2 + R() * 5;
    if (k < 0.74 || x < 34) { const n = 1 + (R() * 2.6 | 0), rate = 0.55 + R() * 0.35, pos = this.around(3, 13), v = 0.24 + R() * 0.16; for (let i = 0; i < n; i++) this.play('drip', v - i * 0.06, { ...S, pos, at: i * (0.8 + R() * 0.5), rate, wet: 3.6 }); }
    else if (k < 0.90) this.play('creak', 0.10, { ...S, pos: this.around(8, 16), rate: 0.30 + R() * 0.08, wet: 3 }); else this.play('knock', 0.12, { ...S, pos: this.around(10, 18), rate: 0.4 + R() * 0.1, wet: 3.4 });
  }
  under(dt, S) {
    this.brew(dt); if ((this.quay -= dt) > 0) return; const k = R(), [x, z] = this.at; this.quay = 4 + R() * 7;
    if (k < 0.62) { const pos = R() < 0.5 && Math.hypot(x + 59.75, z + 165.75) < 16 ? [-59.75, -165.75] : this.around(3, 9), n = 1 + (R() * 2.4 | 0), rate = 0.62 + R() * 0.22; for (let i = 0; i < n; i++) this.play('drip', 0.40 - i * 0.07, { ...S, pos, at: i * (1.1 + R() * 0.3), rate, wet: 3.4 }); }
    else if (k < 0.86) this.eerie('hush' + (R() * 3 | 0), 0.10, { ...S, pos: this.around(4, 8), rate: 0.90 + R() * 0.14, wet: 2.4 }); else if (k < 0.95) this.eerie('moan', 0.085, { ...S, rate: 0.62 + R() * 0.1, wet: 2.4 }); else this.play('creak', 0.16, { ...S, pos: this.around(6, 12), rate: 0.34 + R() * 0.08, wet: 2.6 });
  }
  /** The sounds of eerie.js are worked out one at a time, in the first quiet moments ashore. */
  made(id) { const ac = this.ac; if (!ac) return false; if (!this.buf[id]) { const [, k, n] = /^([a-z]+)(\d?)$/.exec(id); if ((k === 'lap' || k === 'pull') && !this.buf.water) return false; /* these two are cut from the stream, which may not have come down the line yet */ const rate = DULL.has(k) ? 22050 : ac.sampleRate, d = EERIE[k](rate, +n, this.buf); (this.buf[id] = ac.createBuffer(1, d.length, rate)).copyToChannel(d, 0); if (k === 'gale') this.buf[id].loop = 12; if (k === 'motor') this.buf[id].loop = 4; } return true; }
  eerie(id, vol, o) { if (this.made(id)) this.play(id, vol, o); }
  /** Small things in the dark: bats, most of all near the bell; claws behind a board; wind in the louvres; an owl over the water. Quiet, seldom, and never on top of one another. */
  brew(dt) { this.todo ??= ['motor', 'chug', 'gale', 'groan', 'breath', 'toll', 'tink', 'bat0', 'bat1', 'bat2', 'wing0', 'wing1', 'claw0', 'claw1', 'owl', 'moan', 'hush0', 'hush1', 'hush2', 'rasp0', 'rasp1', 'tap0', 'tap1', 'tap2', 'shave0', 'shave1', 'shave2', 'cricket', 'frog0', 'frog1', 'frog2', 'twig0', 'twig1', 'rustle0', 'rustle1']; if (this.todo.length && (this.make = (this.make ?? 1) - dt) < 0) { this.make = 0.35; this.made(this.todo.shift()); } }
  eek(dt, S) {
    this.brew(dt);
    if ((this.dread = (this.dread ?? 7) - dt) > 0) return; const [x, z] = this.at, roost = Math.hypot(x - ROOST[0], z - ROOST[1]) < 26; this.dread = 11 + R() * 13; this.quay = Math.max(this.quay, 4.5);
    if (roost && R() < 0.12) return this.eerie('bat' + (R() * 3 | 0), 0.55, { ...S, pos: this.toward(ROOST, 5), rate: 0.92 + R() * 0.14, wet: 1.5 });
    if (!this.bag?.length) this.bag = ['door', 'knocks', 'whisper', 'groan', 'bell', 'claw', 'moan', 'owl', 'drag'].sort(() => R() - 0.5); /* every one of them once, before any comes again */ this.scare(this.bag.pop(), S);
  }
  /** Something you cannot place. */
  scare(k, S) {
    const s = R() < 0.5 ? 1 : -1, side = (f, r) => [this.at[0] + this.right[0] * r - this.right[1] * f, this.at[1] + this.right[1] * r + this.right[0] * f]; // f metres behind you, r to your right
    if (k === 'door') { const pos = this.around(4, 7); this.play('creak', 3.4, { ...S, pos, rate: 0.44 + R() * 0.08, wet: 1.8 }); if (R() < 0.6) this.play('shut', 2.4, { ...S, pos, at: 2.1 + R() * 0.8, rate: 0.80, wet: 2.2 }); }
    else if (k === 'knocks') { const r0 = s * 3.4, n = 5; for (let i = 0; i < n; i++) this.play('knock', 1.5 + 0.3 * i, { ...S, pos: side(2.4 - i * 0.9, r0 * (1 - i / (n - 1) * 0.85)), at: i * 0.52 + (i === n - 1 ? 0.7 : 0), rate: 0.50 + R() * 0.03, wet: 1.4 }); } // under the boards, and coming nearer
    else if (k === 'whisper') { this.eerie('breath', 0.80, { ...S, sweep: [0.9 * s, 0.75 * s], wet: 0.25 }); this.eerie('hush' + (R() * 3 | 0), 1.0, { ...S, at: 1.5, sweep: [0.85 * s, 0.2 * s], rate: 0.88 + R() * 0.08, wet: 0.5 }); }
    else if (k === 'groan') this.eerie('groan', 0.58, { ...S, sweep: [0.5 * s, 0.2 * s], rate: 0.80 + R() * 0.25, wet: 1.8 });
    else if (k === 'bell') { const n = 2 + (R() * 2 | 0); for (let i = 0; i < n; i++) this.eerie('toll', 0.42 - 0.06 * i, { ...S, at: i * 3.1, sweep: [0.4 * s, 0.4 * s], rate: 0.72, wet: 2.4 }); }
    else if (k === 'claw') for (let i = 0; i < 2; i++) this.eerie('claw' + i, 3.0, { ...S, pos: side(-1 + i * 2.2, 3 * s), at: i * 1.5, rate: 0.72 + R() * 0.2, wet: 1.0 });
    else if (k === 'moan') this.eerie('moan', 0.46, { ...S, sweep: [0.7 * s, -0.5 * s], rate: 0.88 + R() * 0.3, wet: 1.6 });
    else if (k === 'owl') this.eerie('owl', 0.25, { ...S, sweep: [R() - 0.5, R() - 0.5], rate: 0.90 + R() * 0.08, wet: 2.4 });
    else { for (let i = 0; i < 4; i++) { this.play('slide', 2.2, { ...S, pos: side(4.5, (i - 1.5) * 1.1 * s), at: i * 1.15, rate: 0.46, wet: 1.4 }); this.take('floor', 8, 1.7, { ...S, pos: side(4.5, (i - 1.5) * 1.1 * s), at: i * 1.15 + 0.55, rate: 0.70, wet: 1.4 }); } } // one good leg and one that is dragged
  }
  /** One bat across the lane over your head: soft wings from one ear to the other, and seldom a word from it. */
  flit(S, at, s = R() < 0.5 ? 1 : -1) { const r = 0.94 + R() * 0.16; this.eerie('wing' + (R() * 2 | 0), 0.36, { ...S, at, sweep: [-0.7 * s, 0.7 * s], rate: r, wet: 0.8 }); if (R() < 0.15) this.eerie('bat' + (R() * 3 | 0), 0.07, { ...S, at: at + 0.25 + R() * 0.3, sweep: [-0.3 * s, 0.8 * s], rate: 0.95 + R() * 0.15, wet: 1.2 }); }
  /** A whole roost at once: a rush of soft wings, and one small voice among them. */
  burst(pos) { const S = { bus: this.street }; this.dread = Math.max(this.dread ?? 0, 9); for (let i = 0; i < 4; i++) this.eerie('wing' + (i & 1), 0.42 - i * 0.06, { ...S, at: 0.05 + i * 0.30 + R() * 0.1, sweep: [(R() - 0.5) * 1.8, (R() - 0.5) * 1.8], rate: 0.92 + R() * 0.36, wet: 0.6 }); this.eerie('bat' + (R() * 3 | 0), 0.09, { ...S, at: 0.4 + R() * 0.4, sweep: [(R() - 0.5) * 1.6, (R() - 0.5) * 1.8], rate: 0.85 + R() * 0.28, wet: 1.0 }); this.play('creak', 0.8, { ...S, pos: this.toward(pos, 2), rate: 0.9, wet: 1 }); }
  /** Somebody is coming, or somebody has turned round. */
  omen(k) { const S = { bus: this.street }, s = R() < 0.5 ? 1 : -1; this.dread = Math.max(this.dread ?? 0, 8); if (k === 'turn') { this.eerie('breath', 0.70, { ...S, sweep: [0.8 * s, 0.8 * s], rate: 0.92, wet: 0.4 }); this.eerie('groan', 0.5, { ...S, at: 0.8, sweep: [0, 0.3 * s], rate: 0.72, wet: 1.6 }); } else if (k !== 'line') this.eerie(k === 'pass' ? 'moan' : 'groan', 0.45, { ...S, sweep: [0.5 * s, -0.3 * s], rate: 0.70, wet: 1.8 }); }
  /** The first of the line carries a small bell. */
  handbell(p) { this.eerie('tink', 0.55, { bus: this.street, pos: this.toward([p.x, p.z], 2.6), rate: 1, wet: 2.4 }); }
  toward(p, d) { const x = p[0] - this.at[0], z = p[1] - this.at[1], l = Math.hypot(x, z); return l < d ? p : [this.at[0] + x / l * d, this.at[1] + z / l * d]; }
  startle(d) { if (d > 24) return; this.dread = 14; const S = { bus: this.street }; this.eerie('bat' + (R() * 3 | 0), 0.55, { ...S, at: 0.35, pos: this.toward(ROOST, 5), wet: 1.5 }); for (let i = 0; i < 2; i++) this.flit(S, 0.6 + i * 0.75 + R() * 0.3); }
  /** Indoors the street is heard through a wall, or through the doorway when it stands open. k: how far in, open: the door. */
  room(dt, k, open, id) {
    this.k = k; if (!this.bed) return; const t = this.ac.currentTime, shut = k * (1 - open * 0.8); this.wall.frequency.setTargetAtTime(18000 * Math.pow(0.022, shut), t, 0.12); this.street.gain.setTargetAtTime(1 - 0.62 * shut, t, 0.15); this.lane.g.gain.setTargetAtTime(0.22 * (1 - k), t, 0.2); this.box.g.gain.setTargetAtTime(0.32 * k, t, 0.2); this.bed.fire.g.setTargetAtTime(HEARTH.has(id) ? k * 1.5 : 0, t, 0.5);
    if (k < 0.3 || !this.on) return; if (CLOCKS.has(id) && (this.tock = (this.tock ?? 0) - dt) < 0) { this.tock += 1; if (this.tock < 0) this.tock = 1; this.side = !this.side; this.play(this.side ? 'tick' : 'tock', 0.22 * k, { wet: 0.6 }); if (id !== 'post') this.play(this.side ? 'tock' : 'tick', 0.12 * k, { at: 0.37, rate: 1.22 }); }
    if ((this.hum -= dt) < 0) { this.hum = 3 + R() * 6; this.play(id === 'lamps' || id === 'shiplamps' ? 'cup' : pick(id === 'tavern' ? ['cup', 'cup', 'creak', 'coins', 'slide'] : ['knock', 'slide', 'page', 'coins']), 0.22 * k, { pos: this.around(1.5, 3), rate: 0.9 + R() * 0.2 }); }
  }
  latch(at, p = 1) { this.play('handle', 0.75, { at, rate: 0.95 + 0.08 * p }); }
  /** Called over and over while the leaf swings: the hinge speaks now and then, not all the way round. */
  creak(p, v) { if (!this.ac) return; const t = this.ac.currentTime; if (t < (this.quiet || 0)) return; const rate = (0.72 + R() * 0.2) * p; this.quiet = t + 0.75 / rate + 0.5 + R(); this.play('creak', 0.10 + 0.22 * v, { rate }); }
  thud(p = 1) { this.play('shut', 0.62, { rate: 0.94 * p, wet: 1.4 }); }
  shopBell(v) { this.play('shopbell', 0.22 * v, { rate: 0.98 + R() * 0.04 }); }
  step(run, boards) { const wood = this.k > 0.4 || boards; if (!wood && soft(...this.at) && !(Math.hypot(this.at[0] + 262, this.at[1] + 17.6) < 6)) { this.take('earth', 5, 0.44 * (run ? 1.35 : 0.85) * (0.8 + R() * 0.3), { rate: 0.92 + R() * 0.16, wet: 0.25 }, true); return; } this.take(wood ? 'floor' : 'stone', wood ? 8 : 10, (wood ? 0.42 : 0.62) * (run ? 1.35 : 0.85) * (0.8 + R() * 0.3), { rate: 0.92 + R() * 0.14, wet: 0.8 }); }
  /** A hoof on the packed road: the dull knock of the horn, and the earth under it. */
  /** Iron tyres on a dirt road: a low grinding that rises with the pace, grit under it, now and then a groan from the bed and a clink of chain. v: metres a second, j: how hard it is shaken. */
  /** The motor car's engine and tyres: heard softly from the seat, and a little way off across the fields. */
  motor(dt, x, z, run, rev, v, j) {
    if (!this.bed || !this.on) return; const t = this.ac.currentTime, r = Math.hypot(x - this.at[0], z - this.at[1]), d = 1 / (1 + (r / 4.5) ** 1.7); if (!this.eng) { if (run < 0.02 || !this.made('motor')) return; this.eng = this.loop('motor', 1, this.street, 620); this.tyre = this.buf.water && this.loop('water', 0.30, this.street, 240); }
    if ((this.eng.t0 = (this.eng.t0 ?? 0) - dt) > 0) return; this.eng.t0 = 0.05; this.eng.g.setTargetAtTime(run * (0.20 + 0.10 * rev) * d, t, 0.06); this.eng.r?.setTargetAtTime((0.78 + 0.22 * run) * (1 + 0.73 * rev), t, 0.08); this.eng.p?.setTargetAtTime(this.pan(x, z) * 0.6, t, 0.2); if (this.tyre) { this.tyre.g.setTargetAtTime(Math.min(1, v / 8) ** 0.8 * 0.34 * d, t, 0.15); this.tyre.p?.setTargetAtTime(this.pan(x, z) * 0.6, t, 0.2); }
  }
  chug(x, z, k) { if (this.bed && this.on && this.made('chug')) this.play('chug', 0.34 * k, { pos: [x, z], rate: 0.9 + 0.2 * R(), bus: this.street }); }
  wheels(dt, x, z, v, j) {
    if (!this.bed || !this.on) return; const t = this.ac.currentTime, k = Math.min(1, v / 3.3), W = this.roll ??= this.buf.water && this.loop('water', 0.24, this.street, 190), d = 1 / (1 + (Math.hypot(x - this.at[0], z - this.at[1]) / 3) ** 1.6); if (W) { W.g.setTargetAtTime(k ** 0.8 * 0.42 * d, t, 0.15); W.p?.setTargetAtTime(this.pan(x, z) * 0.6, t, 0.2); } if (v < 0.12) return; const pos = [x, z], S = { pos, bus: this.street }; this.grit = (this.grit ?? 0) - v * dt; this.groan = (this.groan ?? 1) - dt * (0.4 + k); this.clink = (this.clink ?? 0.5) - dt * (0.4 + k);
    if (this.grit < 0) { this.grit = 0.35 + R() * 0.75; if (soft(x, z)) this.take('earth', 5, 0.16 + 0.26 * k + j, { ...S, rate: 0.42 + R() * 0.16, wet: 0.2 }, true); else this.take('stone', 10, 0.13 + 0.17 * k, { ...S, rate: 0.55 + R() * 0.2, wet: 0.6 }); if (R() < 0.25 + j) this.play('knock', 0.10 + 0.14 * k + j * 0.5, { ...S, rate: 0.42 + R() * 0.12, wet: 0.3 }); } if (this.groan < 0) { this.groan = 1.6 + R() * 2.6; this.play('creak', 0.13 + 0.08 * R(), { ...S, rate: 0.62 + R() * 0.25, wet: 0.4 }); } if (this.clink < 0) { this.clink = 0.5 + R() * 1.3; this.play('handle', 0.05 + 0.07 * k, { ...S, rate: 2.0 + R() * 0.7, wet: 0.3 }); }
  }
  hoof(x, z, v) { const k = 0.55 + 0.45 * Math.min(1, v / 6), pos = [x, z]; if (!soft(x, z)) { /* iron on stone: a sharp, hollow clop, rounder out on the bridge where there is an arch below */ const arch = x > -88 && x < -30 ? 0.90 : 1; this.play('knock', 0.62 * k, { pos, rate: (1.02 + R() * 0.12) * arch, bus: this.street, wet: 1.1 }); this.take('stone', 10, 0.40 * k, { pos, rate: 1.16 + R() * 0.16, bus: this.street, wet: 0.7 }); return; } this.take('earth', 5, 0.95 * k, { pos, rate: 0.62 + R() * 0.10, bus: this.street, wet: 0.3 }, true); this.play('knock', 0.34 * k, { pos, rate: 0.62 + R() * 0.10, bus: this.street, wet: 0.5 }); }
  /** Somebody else's footfall. */
  other(x, z) { this.take('stone', 10, 0.42 * (0.7 + R() * 0.5), { pos: [x, z], rate: 0.86 + R() * 0.28, bus: this.street }); }
  page() { this.play('page', 0.45, { rate: 0.95 + R() * 0.1 }); }
  coin() { this.play('coin', 0.5); }
  /** A small struck bowl, tuned. */
  note(f, dur, vol, pos) { this.play('bowl', vol, { rate: f / 276, dur, pos, bus: pos ? this.street : null }); }
  /** One button of a concertina: two brass reeds a hair apart, as long as it is held. f in hertz. */
  reed(f, dur, vol, pos) {
    const ac = this.ac; if (!ac) return; if (!this.buf.reed) { const n = ac.sampleRate * 2.4 | 0, b = this.buf.reed = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0), A = [0, 1, 0.52, 0.40, 0.20, 0.17, 0.08, 0.07, 0.03, 0.025], w = Math.PI * 2 * 330 / ac.sampleRate; for (let i = 0; i < n; i++) { const t = i / ac.sampleRate, e = Math.min(1, t / 0.07), up = e * e * (3 - 2 * e) * Math.min(1, (2.4 - t) / 0.3); let s = 0; for (let k = 1; k < A.length; k++) s += A[k] * (k > 3 ? up : 1) * (Math.sin(w * k * i) + 0.7 * Math.sin(w * k * 1.0022 * i + k)); d[i] = s * up * 0.20; } }
    this.play('reed', vol, { rate: f / 330, dur, pos, bus: this.street, wet: 0.8 });
  }
  drop() { this.play('drip', 0.5); this.play('splash', 0.25, { at: 0.05 }); }
  knock() { this.play('knock', 0.8, { rate: 0.6 }); }
  chime() { this.note(587, 1.4, 0.32); setTimeout(() => this.note(880, 2.0, 0.26), 130); }
  /** The chapel bell, struck as hard as the clapper meets it. The first stroke sends the bats out. */
  toll(v, d, out) {
    if (!this.made('toll')) return;
    this.play('toll', (out ? 0.75 : 1) * (0.35 + 0.65 * v) / (1 + (d / 17) ** 1.5), { rate: 1, wet: out ? 1.2 : 1.8 });
  }
  bell() { for (let k = 0; k < 3; k++) { this.play('bowl', 0.75, { at: k * 2.3, rate: 0.53, wet: 2 }); this.play('bowl', 0.2, { at: k * 2.3, rate: 1.27, wet: 2 }); } }
}
