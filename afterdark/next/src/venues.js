// Where life gathers on ground that used to stand empty, and where the hoardings are. Numbers only: positions, solid edges and who is there. The map's outline is not touched.
import { box, post } from './ground.js';
import { rng } from './build-rng.js';
import { POSTS } from './map.js';

const PI = Math.PI, turn = (v, x, z) => { const c = Math.cos(v.a), s = Math.sin(v.a); return [v.x + x * c + z * s, v.z - x * s + z * c]; };
/** x, z, which way the front looks, half width and half depth kept clear of wild plants */
export const VENUES = {
  market: { x: -245, z: 70, a: PI / 2, w: 20, d: 11 }, pitch: { x: -245, z: 200, a: 0, w: 11, d: 23 }, karak: { x: -190, z: 326, a: 0, w: 24, d: 13 },
  melons: { x: 360, z: 326, a: 0, w: 14, d: 11 }, tyres: { x: -380, z: 330, a: 0, w: 17, d: 13 }, site: { x: 737, z: 60, a: PI / 2, w: 21, d: 15 } };
export const inVenue = (x, z) => { for (const k in VENUES) { const v = VENUES[k], c = Math.cos(v.a), s = Math.sin(v.a), X = x - v.x, Z = z - v.z; if (Math.abs(X * c - Z * s) < v.w && Math.abs(X * s + Z * c) < v.d) return 1; } for (const q of BOARDS) if (Math.hypot(q.x - x, q.z - z) < 2.2) return 1; return 0; };
export const spotAt = (k, x, z) => turn(VENUES[k], x, z);

/** roadside hoardings: x, z, the way the first face looks, kind, width, underside, first and second picture (-1: bare back) */
export const BOARDS = [[-150, 321.5, 1.25, 'pole', 12, 6.6, 4, 5], [40, 319.4, 1.42, 'pole', 13.5, 7.4, 6, 1], [215, 281.5, 1.75, 'frame', 6.6, 2.7, 2, -1], [404, 321, 1.2, 'pole', 12, 6.2, 0, 3], [620, 319, 1.36, 'frame', 9, 3.4, 5, 7], [-520, 322.4, 1.3, 'pole', 12, 7.0, 1, 0], [-646, 325, 1.12, 'frame', 7.4, 2.4, 7, -1], [-129, 373, 3.02, 'frame', 7.8, 3.0, 3, 6], [129, 385, 3.3, 'pole', 10.5, 6.0, 2, 4], [-247, 106, 1.45, 'frame', 6, 2.5, 4, -1], [722, 24, 1.8, 'pole', 10, 6.8, 3, 2], [251, 122, -1.5, 'frame', 6.6, 2.6, 0, -1]]
  .map(([x, z, a, kind, w, y, f, g], i) => ({ x, z, a, kind, w, y, f, g, i }));
for (const q of BOARDS) if (q.kind === 'pole') post(q.x, q.z, .62, 'spots'); else { const n = q.w > 7 ? 3 : 2; q.legs = Array.from({ length: n }, (_, i) => (i / (n - 1) - .5) * q.w * .78); for (const u of q.legs) post(...turn(q, u, 0), .16, 'spots'); }

/** turned boxes stand on their own corners */
const solid = (k, x0, x1, z0, z1, h) => { const [a, b] = turn(VENUES[k], x0, z0), [c, d] = turn(VENUES[k], x1, z1); box(Math.min(a, c), Math.max(a, c), Math.min(b, d), Math.max(b, d), h, 'spots'); };
/** the night market's stalls: x, z, turn, kind, width */
export const STALLS = [[-15.2, 6.6, .10, 'juice', 3.2], [-10.4, 7.6, -.04, 'grill', 3.8], [-5.2, 6.9, .06, 'robes', 3.0], [-.4, 7.8, -.09, 'fruit', 2.6], [4.4, 7.1, .03, 'toys', 3.2], [9.3, 7.7, -.06, 'dates', 2.7], [16.4, 1.2, 1.38, 'lamps', 3.0]];
export const VAN = [-16.8, -1.6, -1.46], TABLES = [[-11.2, .4, .2], [-7.4, -2.1, .9], [-3.1, .9, .4], [1.6, -1.8, 1.3], [5.9, .6, .7], [10.4, -2.4, .1], [-13, -5.2, .5]];
for (const [x, z, , , w] of STALLS.slice(0, 6)) solid('market', x - w / 2, x + w / 2, z - .95, z - .2, 1.2); solid('market', 15.3, 16.0, -.4, 2.8, 1.2); solid('market', -18.2, -15.6, -4.2, 1.0, 3); for (const [x, z] of TABLES) post(...spotAt('market', x, z), .42, 'spots');
export const GATE = [[-5.4, -9.6], [5.2, -9.9]]; for (const [x, z] of GATE) post(...spotAt('market', x, z), .1, 'spots');
/** the pitch: half size, and the lamps that light it */
export const GOAL = { w: 9, l: 17, g: 1.6, h: 2 }, FLOODS = [[-10.4, -9.5], [-10.4, 9.5], [10.2, -9.5], [10.2, 9.5]]; for (const [x, z] of FLOODS) post(...spotAt('pitch', x, z), .12, 'spots'); for (const s of [-1, 1]) for (const g of [-1.6, 1.6]) post(...spotAt('pitch', g, s * 17), .07, 'spots');
solid('karak', -3.3, 3.3, 5.6, 8.4, 3); export const SEATS = [[-6.6, 2.0, .3], [-9.8, 4.4, 1.1], [6.7, 1.6, .8], [10.2, 4.6, .2]]; for (const [x, z] of SEATS) post(...spotAt('karak', x, z), .36, 'spots');
solid('melons', -4.6, -.6, 1.0, 3.2, 1); solid('melons', .4, 2.4, 1.4, 2.4, .9); solid('tyres', -4.2, 4.2, 6.2, 11.0, 3.2);
export const STACKS = [[-6.0, 5.6, 6], [-6.8, 6.3, 4], [-5.9, 7.0, 7], [-7.7, 7.3, 5], [6.0, 5.0, 5], [6.8, 5.7, 3], [7.5, 4.8, 6], [9.8, 8.2, 2], [-9.6, 1.2, 1]]; for (const [x, z] of STACKS) post(...spotAt('tyres', x, z), .34, 'spots');
/** the building site: a fence with a gate in it, and the frame inside */
export const FENCE = { x: 18.5, z0: -13, z1: 12.5, gate: [6.5, 11.5] }, FRAME = { x0: -11.5, x1: 4.5, z0: -4.5, z1: 8, nx: 4, nz: 3, h: 3.35 };
{ const F = FENCE; solid('site', -F.x, F.gate[0], F.z0 - .1, F.z0 + .1, 2.4); solid('site', F.gate[1], F.x, F.z0 - .1, F.z0 + .1, 2.4); solid('site', -F.x, F.x, F.z1 - .1, F.z1 + .1, 2.4); solid('site', -F.x - .1, -F.x + .1, F.z0, F.z1, 2.4); solid('site', F.x - .1, F.x + .1, F.z0, F.z1, 2.4); const { x0, x1, z0, z1, nx, nz } = FRAME; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) post(...spotAt('site', x0 + (x1 - x0) * i / (nx - 1), z0 + (z1 - z0) * j / (nz - 1)), .26, 'spots'); }

/** cars that stand there: x, z, yaw, body */
export const PARKED = [['karak', -13.5, -5.4, 1.42, 'suv'], ['karak', -1.8, -4.4, 2.05, 'sedan'], ['karak', 8.8, -5.6, 1.68, 'pickup'], ['karak', 15.2, -1.4, .5, 'suv'], ['melons', -7.6, 1.6, .35, 'pickup'], ['melons', 7.4, -5.2, 1.5, 'wagon'], ['tyres', 1.0, 1.0, .12, 'suv'], ['tyres', 10.6, -2.0, 1.9, 'hatch'], ['site', 14.6, -8.6, 3.0, 'pickup'], ['market', 18.2, -7.4, 1.9, 'hatch'], ['pitch', 0, 0, 0, '']].filter(q => q[4]).map(([k, x, z, y, t]) => [...spotAt(k, x, z), y + VENUES[k].a, t]);
/** lamps for the lamplight picture: x, height, z, reach, strength */
export const LIGHTS = [[-12, 1, 9, .9], [-3, 1, 9, .9], [6, 1, 9, .9], [13, 0, 8, .8], [-14, -5, 7, .5], [0, -11, 6, .7]].map(([x, z, r, s]) => { const [X, Z] = spotAt('market', x, z); return [X, 2.8, Z, r, s]; })
  .concat(FLOODS.map(([x, z]) => { const [X, Z] = spotAt('pitch', x * .55, z); return [X, 7, Z, 13, .95]; }), [[0, 2, 8, 1], [-8, 1, 6, .5], [8, 1, 6, .5]].map(([x, z, r, s]) => { const [X, Z] = spotAt('karak', x, z); return [X, 2.8, Z, r, s]; }), [[...spotAt('melons', -1, .4), 6, .8], [...spotAt('tyres', 0, 3), 8, .7], [...spotAt('site', 9, -9), 8, .5]].map(([x, z, r, s]) => [x, 2.8, z, r, s]));

/** stalls that sell to the player: where to stand, what the counter offers and the prices painted on the banners */
const VR = (u, v) => [VAN[0] + u * Math.cos(VAN[2]) + v * Math.sin(VAN[2]), VAN[1] - u * Math.sin(VAN[2]) + v * Math.cos(VAN[2])];
export const SHOPS = {
  juice: { at: 'market', p: [-15.05, 5.33], yaw: -.09, title: 'Fresh juice', label: 'Order a juice', sells: { orange: .5, mango: .6, juice: .5, cane: .4, water: .1 } },
  grill: { at: 'market', p: [-10.2, 6.33], yaw: -.13, title: 'Charcoal mishkak', label: 'Order mishkak', sells: { beef: .3, chicken: .25, corn: .3, water: .1 } },
  fruit: { at: 'market', p: [-.28, 6.53], yaw: -.08, title: 'Fruit stall', label: 'Buy fruit', from: .6, sells: { orangefruit: .1, apple: .15, slice: .2 } },
  dates: { at: 'market', p: [9.45, 6.42], yaw: -.10, title: 'Dates and halwa', label: 'Buy dates', from: .6, sells: { cone: .5, dates: 2.5, halwa: 3 } },
  van: { at: 'market', p: VR(.22, -1.60), yaw: VAN[2] - .08, title: 'Karak and mishkak', label: 'Order at the trailer', high: 1.5, sells: { karak: .1, paratha: .2, beef: .3, water: .1 } },
  karak: { at: 'karak', p: [.12, 5.20], yaw: -.08, title: 'Karak stop', label: 'Order karak', sells: { karak: .1, paratha: .2, omelette: .5, chips: .1, water: .1 } },
  melons: { at: 'melons', p: [1.12, 1.08], yaw: .05, title: 'Sweet cold melons', label: 'Buy melon', sells: { slice: .2, melonjuice: .5, water: .1 } } };
export const COUNTERS = Object.entries(SHOPS).map(([k, s]) => { const [x, z] = spotAt(s.at, ...s.p); return s.spot = { do: 'buy', stall: k, x, z, yaw: s.yaw + VENUES[s.at].a, label: s.label, high: s.high, from: s.from, open: () => !!seller(k) }; });
/** the person behind the counter, when there is one */
export const seller = k => SHOPS[k].scene?.live.find(a => a.act !== 'talk') || null;

/** who is about: groups in the frame of their place. yaw 0 looks along +z there */
const P = (x, z, yaw, act = 'stand', o = {}) => ({ x, z, yaw, act, ...o }), round2 = ([x, z, a], n, act, d, o) => Array.from({ length: n }, (_, i) => { const t = a + i / n * 2 * PI + .35 * Math.sin(i * 7 + x); return P(x + Math.sin(t) * d, z + Math.cos(t) * d, t + PI, act, { maybe: i ? .75 : undefined, ...o }); });
export const FOLK = [
  ...STALLS.map(([x, z, a, k], i) => ['market', [P(x + Math.sin(a) * .1, z + .25, a + PI, k === 'grill' ? 'serve' : 'stand', { male: k === 'robes' || k === 'toys' ? undefined : 1, body: ['polo', 'kameez', 'robe'][i % 3] })], { chance: .96, from: 9, to: 24, always: SHOPS[k] ? 1 : 0, shop: SHOPS[k] && k }]),
  ['market', [P(...VR(.1, -.18), VAN[2] + PI, 'stand', { male: 1, body: 'polo', y: .53 })], { always: 1, from: 9, to: 24, shop: 'van' }],
  ['market', [P(-15.0, 4.5, 0, 'talk'), P(-14.0, 4.3, -.5, 'text', { maybe: .6 })], { chance: .9, from: 15, to: 24 }], ['market', [P(-10.9, 5.3, .1, 'talk'), P(-9.9, 5.1, -.3, 'stand'), P(-9.2, 4.2, -.6, 'call', { maybe: .5, male: 1 })], { chance: .95, from: 11, to: 24 }], ['market', [P(-5.6, 4.7, .3, 'talk', { male: 0 }), P(-4.7, 4.6, -.4, 'talk', { male: 0 })], { chance: .9, from: 10, to: 23 }], ['market', [P(-.7, 5.6, .1), P(.3, 5.3, -.2, 'talk', { maybe: .6 })], { chance: .8, from: 9, to: 24 }], ['market', [P(4.1, 4.9, .2), P(5.0, 5.1, -.4, 'talk', { male: 0, maybe: .7 })], { chance: .85, from: 14, to: 24 }], ['market', [P(9.0, 5.6, 0, 'talk')], { chance: .8, from: 10, to: 24 }],
  ...TABLES.map(t => ['market', round2(t, 3, 'table', .78), { chance: .8, from: 16, to: 24 }]), ['market', [P(-1.2, -6.4, .6, 'talk'), P(-.2, -6.2, -.9, 'talk'), P(-.8, -7.2, 0, 'text', { maybe: .5 })], { chance: .85, from: 12, to: 24 }],
  ['pitch', [P(-10.6, -3.4, PI / 2, 'talk'), P(-10.7, -2.3, PI / 2 + .3, 'talk'), P(-10.5, 1.6, PI / 2 - .2, 'stand', { maybe: .7 })], { chance: .9, from: 15.5, to: 23 }],
  ['karak', [P(0, 6.7, PI, 'stand', { male: 1, body: 'polo', y: .13 })], { always: 1, shop: 'karak' }], ['karak', [P(-.8, 4.2, .1, 'talk', { male: 1 }), P(.4, 4.0, -.2, 'stand', { male: 1 })], { chance: .9, from: 6, to: 24 }], ...SEATS.map(t => ['karak', round2(t, t[2] > .5 ? 2 : 3, 'table', .74, { male: 1 }), { chance: .8, from: 6, to: 24 }]), ['karak', [P(-9.8, -3.6, -2.4, 'talk', { male: 1 }), P(-10.6, -4.3, .8, 'talk', { male: 1 })], { chance: .7, from: 7, to: 24 }],
  ['melons', [P(1.2, 2.66, PI, 'stand', { male: 1, body: 'kameez' })], { always: 1, from: 7, to: 23, shop: 'melons' }], ['melons', [P(-2.0, -.1, .1, 'talk'), P(-1.0, -.4, -.4, 'stand', { maybe: .6 })], { chance: .75, from: 8, to: 22 }],
  ['tyres', [P(-1.2, 1.2, PI / 2, 'stand', { male: 1, body: 'shirt' }), P(-2.0, 2.6, 2.2, 'talk', { male: 1, body: 'polo' })], { chance: .95, from: 8, to: 21 }], ['tyres', [P(3.2, -1.8, -.8, 'call', { male: 1 })], { chance: .6, from: 9, to: 20 }],
  ['site', [P(8.6, -7.4, .5, 'talk', { male: 1, body: 'shirt' }), P(9.4, -6.6, -2.4, 'talk', { male: 1, body: 'kameez' }), P(6.8, -1.6, -1.5, 'stand', { male: 1, body: 'kameez' })], { chance: .95, from: 7, to: 18 }], ['site', [P(-6, -7.6, .1, 'stand', { male: 1, body: 'kameez' }), P(-4.4, -7.9, -.4, 'text', { male: 1, body: 'kameez' })], { chance: .8, from: 7, to: 18 }]];
/** hands every group to `scene` in the city's own directions */
export const folk = scene => { for (const [k, who, o] of FOLK) { const v = VENUES[k], [cx, cz] = spotAt(k, who[0].x, who[0].z), s = scene(cx, cz, who.map(q => { const [x, z] = spotAt(k, q.x, q.z), { yaw, act, male, body, maybe, y } = q; return { dx: x - cx, dz: z - cz, yaw: yaw + v.a, act, male, body, maybe, y }; }), o); if (o.shop) SHOPS[o.shop].scene = s; } };

// ---- what hangs from the street lamps
const near = (x, side) => POSTS.filter(p => !p[2] && Math.abs(p[1] - 8.5) < 7 && p[3] === side).sort((a, b) => Math.abs(a[0] - x) - Math.abs(b[0] - x))[0];
/** cloth strung over the corniche from a lamp on one side to a lamp on the other: from, to, picture, or -1 for a line of small flags */
export const ACROSS = [[-418, 7], [-392, -1], [-366, 2], [-340, -1], [-314, 0], [-300, -1], [300, -1], [326, 1], [365, -1], [404, -1], [443, 7], [520, 2], [560, -1], [611, 1], [650, -1], [-520, -1], [-585, 8], [-640, -1], [-770, 3]].map(([x, i]) => { const a = near(x, 1), b = near(x + 6, -1); return a && b && Math.abs(a[0] - b[0]) < 30 ? [[a[0], a[1]], [b[0], b[1]], i] : null; }).filter(Boolean);
/** which picture a lamp carries, if any */
export const pennantOf = (x, z) => { const r = rng(Math.abs(Math.round(x * 3 + z * 7)) + 5), q = r(), k = r(); if (Math.abs(z - 8.5) < 7) { if (x > 480 && x < 700) return q < .7 ? (k < .8 ? 0 : 7) : -1; if (x > 280 && x < 470) return q < .74 ? (k < .75 ? 1 : 4) : -1; if (x > -440 && x < -280) return q < .72 ? (k < .75 ? 2 : 3) : -1; if (x < -460 && x > -690) return q < .5 ? (k < .6 ? 4 : 6) : -1; } if (Math.abs(Math.abs(x) - 110) < 14 && z > 310) return q < .75 ? 3 : -1; if (Math.abs(z - 150) < 8) return q < .3 ? (k < .5 ? 5 : 6) : -1; return -1; };
