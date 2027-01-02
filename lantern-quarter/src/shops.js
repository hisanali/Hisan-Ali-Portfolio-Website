// Furnished rooms behind every shop window: joinery, stock, lamps with traced shadows, staff spots, glass.
import { catchMap } from './catch.js';
import { BAY, FRONT, toShop } from './layout.js';
import * as THREE from '../vendor/three.module.js';
import { Kit, tidy } from './geo.js';
import { GOODS, cellUV, print } from './stock.js';
import { U, VOL_GLSL } from './gfx.js';

const V3 = THREE.Vector3, WARM = 0xffcb9a, SOFT = 0xffdab4, WHITE = 0xffeedb, COOL = 0xeaf0e6;
const OAK = 0x927454, DARK = 0x5e4a3a, PINE = 0xb08c60, GREEN = 0x4a6256, BLUE = 0x4a5e70, RED = 0x74473a, CREAMY = 0xb8a888;

// One entry per trade. sign: board number; wall/trim/floor: finishes; the lists name makers in stock.js.
export const TRADES = {
  post: { sign: 0, wall: 0xb0a488, trim: GREEN, floor: 'wood', light: SOFT, window: ['parcel', 'parcel', 'mailstack', 'globe', 'scales', 'tube'], counter: ['stamps', 'scales', 'ledger', 'bell', 'parcel'], pigeon: true, shelf: ['parcel', 'parcel', 'parcel', 'tube', 'mailstack'], side: ['parcel', 'parcel', 'letters', 'ledger'], wall_: ['chart', 'wallclock', 'notice'], floor_: ['sack', 'sack', 'parcel'], apron: 0x35504a },
  lamps: { sign: 1, wall: 0x8a7a68, trim: DARK, floor: 'wood', light: WARM, window: ['lantern', 'lantern', 'chimneys', 'oilcan'], counter: ['chimneys', 'oilcan', 'lantern', 'ledger'], shelf: ['lantern', 'chimneys', 'oilcan', 'lantern', 'tin'], side: ['lantern', 'chimneys', 'candles'], wall_: ['notice', 'painting'], floor_: ['barrel', 'oilcan'], hang: ['lampglow', 'lampglow'], apron: 0x4a3a30 },
  clocks: { sign: 5, wall: 0x6a7a72, trim: DARK, floor: 'wood', light: SOFT, window: ['mantel', 'mantel', 'globe'], counter: ['mantel', 'bell', 'ledger', 'relic'], shelf: ['mantel', 'mantel', 'mantel', 'book'], side: ['mantel', 'mantel'], wall_: ['wallclock', 'wallclock', 'wallclock', 'wallclock', 'wallclock'], floor_: ['longcase', 'stool'], apron: 0x3e4650 },
  cobbler: { sign: 3, wall: 0xa08464, trim: OAK, floor: 'wood', light: WARM, window: ['shoes', 'shoes', 'shoes', 'last'], counter: ['last', 'shoes', 'tin', 'last'], shelf: ['shoes', 'shoes', 'shoes', 'last', 'shoes'], side: ['shoes', 'last', 'shoes'], wall_: ['notice', 'painting'], floor_: ['stool', 'shoes'], apron: 0x5a4a3a },
  bakery: { sign: 27, wall: 0xc4b698, trim: CREAMY, floor: 'tile', light: SOFT, window: ['loaves', 'rounds', 'loaves', 'loaves'], counter: ['loaves', 'till', 'rounds', 'scales'], shelf: ['loaves', 'rounds', 'loaves', 'loaves'], side: ['rounds', 'loaves', 'jar'], wall_: ['notice', 'painting'], floor_: ['sack', 'sack'], tint: 0xd8b088, apron: 0xb8ac94 },
  tailor: { sign: 22, wall: 0x7c6a5e, trim: DARK, floor: 'wood', light: SOFT, window: ['folded', 'hat', 'hat', 'folded'], stand: ['dummy', 'dummy'], counter: ['bolts', 'folded', 'ledger'], shelf: ['bolts', 'folded', 'bolts', 'hat', 'folded'], side: ['folded', 'bolts'], wall_: ['painting', 'notice'], floor_: ['dummy', 'stool'], apron: 0x3e4650 },
  noodles: { sign: 15, wall: 0xa87860, trim: RED, floor: 'tile', light: WARM, window: ['bowls', 'bottle', 'bowls', 'teapot'], counter: ['pot', 'bowls', 'pot', 'bottle'], shelf: ['bowls', 'bottle', 'jar', 'bowls', 'teapot'], side: ['bowls', 'jar'], wall_: ['notice', 'notice', 'notice', 'painting'], floor_: ['stool', 'stool', 'stool'], hang: ['hungonion', 'hungonion'], apron: 0xa89c88, steam: true },
  maps: { sign: 18, wall: 0x7a7a68, trim: DARK, floor: 'wood', light: SOFT, window: ['globe', 'maps', 'bookpile', 'book'], counter: ['ledger', 'globe', 'maps', 'bookpile'], shelf: ['book', 'book', 'maps', 'bookpile', 'book', 'tube'], side: ['book', 'book', 'bookpile'], wall_: ['chart', 'chart', 'chart'], floor_: ['maps', 'stool'], apron: 0x5a4a3a },
  curio: { sign: 12, wall: 0x5a4a48, trim: DARK, floor: 'wood', light: WARM, window: ['relic', 'relic', 'globe', 'relic', 'scales'], counter: ['relic', 'scales', 'relic', 'bell'], shelf: ['relic', 'relic', 'mantel', 'relic', 'teapot', 'book'], side: ['relic', 'relic', 'pots'], wall_: ['painting', 'wallclock', 'painting', 'chart'], floor_: ['longcase', 'barrel'], apron: 0x4a3a30 },
  tea: { sign: 2, wall: 0x5e7468, trim: DARK, floor: 'wood', light: SOFT, window: ['teapot', 'teapot', 'tea', 'cups'], counter: ['scales', 'teapot', 'cups', 'tin'], shelf: ['tea', 'tin', 'tin', 'teapot', 'tea', 'jar'], side: ['tin', 'teapot', 'cups'], wall_: ['painting', 'notice'], floor_: ['sack', 'barrel'], apron: 0x6e3a2c },
  physic: { sign: 11, wall: 0x96a092, trim: DARK, floor: 'tile', light: WHITE, window: ['drugjar', 'bottle', 'mortar', 'drugjar'], counter: ['scales', 'mortar', 'bottle', 'drugjar'], shelf: ['drugjar', 'drugjar', 'bottle', 'drugjar', 'jar', 'bottle'], drawers: true, side: ['bottle', 'jar', 'drugjar'], wall_: ['chart', 'notice'], floor_: ['stool'], apron: 0xb0a894 },
  fish: { sign: 8, wall: 0xa8b0a8, trim: BLUE, floor: 'tile', light: COOL, window: ['fishes', 'fishes', 'fishes'], counter: ['fishes', 'scales', 'fishes'], shelf: ['jar', 'tin', 'barrelette', 'jar', 'tin'], side: ['tin', 'jar'], wall_: ['notice', 'painting'], floor_: ['barrel', 'barrel'], hang: ['hungfish', 'hungfish', 'hungfish', 'hungfish'], apron: 0x4a5650 },
  candles: { sign: 13, wall: 0x8c7862, trim: OAK, floor: 'wood', light: WARM, window: ['candles', 'candles', 'soap', 'candles'], counter: ['candles', 'scales', 'soap'], shelf: ['candles', 'soap', 'candles', 'tin', 'candles'], side: ['candles', 'soap'], wall_: ['notice', 'painting'], floor_: ['barrel', 'sack'], hang: ['dips', 'dips', 'dips'], apron: 0x9a8a70 },
  umbrellas: { sign: 29, wall: 0x6a7884, trim: DARK, floor: 'wood', light: SOFT, window: ['umbrella', 'hat', 'umbrella', 'umbrella', 'hat'], counter: ['hat', 'folded', 'umbrella', 'ledger'], shelf: ['hat', 'folded', 'hat', 'hat'], side: ['hat', 'folded'], wall_: ['painting', 'painting'], floor_: ['brollies', 'brollies'], hang: ['parasol', 'parasol'], apron: 0x3e4650 },
  rope: { sign: 6, wall: 0x887a64, trim: BLUE, floor: 'wood', light: WARM, window: ['rope', 'rope', 'lantern', 'folded'], counter: ['rope', 'ledger', 'folded', 'lantern'], shelf: ['rope', 'folded', 'rope', 'lantern', 'bolts'], side: ['rope', 'tin', 'lantern'], wall_: ['chart', 'notice'], floor_: ['barrel', 'rope', 'rope'], hang: ['ropehank', 'ropehank', 'ropehank'], apron: 0x4a5650 },
  quilts: { sign: 16, wall: 0xa49480, trim: CREAMY, floor: 'wood', light: SOFT, window: ['folded', 'bolts', 'folded'], counter: ['bolts', 'folded', 'ledger'], shelf: ['folded', 'bolts', 'folded', 'folded'], side: ['folded', 'bolts'], wall_: ['quilt', 'quilt'], floor_: ['stool', 'folded'], hang: ['quilt'], apron: 0x6e3a2c },
  kettle: { sign: 9, wall: 0x7a5e4a, trim: DARK, floor: 'tile', light: WARM, window: ['kettle', 'cups', 'teapot', 'kettle'], counter: ['urn', 'cups', 'cups', 'loaves', 'teapot'], shelf: ['bottle', 'kettle', 'cups', 'bottle', 'teapot'], side: ['bottle', 'cups'], wall_: ['painting', 'notice', 'painting'], floor_: ['table', 'stool', 'stool'], apron: 0x9a8a70, steam: true },
  seed: { sign: 23, wall: 0x98946e, trim: GREEN, floor: 'wood', light: SOFT, window: ['flowers', 'fruitcrate', 'jar', 'flowers'], counter: ['scales', 'jar', 'fruitcrate', 'flowers'], drawers: true, shelf: ['jar', 'pots', 'jar', 'tin', 'flowers'], side: ['jar', 'pots'], wall_: ['notice', 'painting'], floor_: ['sack', 'sack', 'sack'], hang: ['hungonion', 'hungonion'], apron: 0x4a5650 },
  coin: { sign: 26, wall: 0x54605c, trim: DARK, floor: 'wood', light: SOFT, window: ['coins', 'coins', 'relic', 'coins'], counter: ['scales', 'coins', 'ledger', 'bell'], shelf: ['book', 'relic', 'book', 'bookpile', 'relic'], side: ['book', 'relic'], wall_: ['painting', 'wallclock', 'chart'], floor_: ['safe', 'stool'], apron: 0x3e4650 },
  stamps: { sign: 30, wall: 0x8a6a5c, trim: DARK, floor: 'wood', light: SOFT, window: ['stamps', 'seal', 'letters', 'seal', 'bookpile'], counter: ['stamps', 'seal', 'ledger', 'letters'], drawers: true, shelf: ['letters', 'book', 'mailstack', 'book', 'stamps'], side: ['book', 'letters'], wall_: ['stampsheet', 'stampsheet', 'chart'], floor_: ['stool'], apron: 0x5a4a3a },
  knives: { sign: 19, wall: 0x7c8078, trim: OAK, floor: 'tile', light: WHITE, window: ['knifeblock', 'relic', 'knifeblock', 'oilcan'], counter: ['knifeblock', 'oilcan', 'ledger'], shelf: ['oilcan', 'tin', 'knifeblock', 'kettle', 'tin'], side: ['tin', 'oilcan'], wall_: ['notice', 'swords', 'swords'], floor_: ['whet', 'stool'], hang: ['sword', 'sword', 'sword', 'sword'], apron: 0x5a4a3a },
  piano: { sign: 25, wall: 0x6a4a48, trim: DARK, floor: 'wood', light: SOFT, window: ['bookpile', 'mantel', 'flowers'], counter: [], solo: 'piano', shelf: ['book', 'bookpile', 'mantel', 'relic'], side: ['book', 'bookpile'], wall_: ['painting', 'painting', 'wallclock'], floor_: ['stool'], apron: 0x3e4650 },
  eels: { sign: 31, wall: 0x7e9088, trim: GREEN, floor: 'tile', light: COOL, window: ['eels', 'eels', 'jar', 'eels'], counter: ['eels', 'scales', 'bowls'], shelf: ['jar', 'jar', 'bowls', 'bottle'], side: ['jar', 'bottle'], wall_: ['notice', 'painting'], floor_: ['barrel', 'barrel'], hang: ['hungfish', 'hungfish'], apron: 0x35504a },
  rooms: { sign: 20, wall: 0x94705c, trim: DARK, floor: 'wood', light: WARM, window: ['flowers', 'mantel', 'flowers'], counter: ['bell', 'ledger', 'flowers', 'letters'], shelf: ['book', 'letters', 'bottle', 'mantel'], keys: true, side: ['book', 'pots'], wall_: ['painting', 'painting', 'notice'], floor_: ['stool', 'longcase'], apron: 0x5a4a3a },
  pots: { sign: 21, wall: 0x9c8872, trim: OAK, floor: 'tile', light: SOFT, window: ['pots', 'pots', 'teapot', 'bowls'], counter: ['pots', 'bowls', 'cups', 'ledger'], shelf: ['pots', 'bowls', 'pots', 'teapot', 'pots'], side: ['pots', 'cups'], wall_: ['painting', 'notice'], floor_: ['potbig', 'potbig'], apron: 0x9a8a70 },
  books: { sign: 28, wall: 0x5a6458, trim: DARK, floor: 'wood', light: WARM, window: ['book', 'bookpile', 'book', 'globe'], counter: ['bookpile', 'ledger', 'book', 'bell'], shelf: ['book', 'book', 'book', 'bookpile'], side: ['book', 'book'], wall_: ['painting', 'chart'], floor_: ['stool', 'bookpile'], apron: 0x4a3a30 },
};
/** Trades in the order the streets are built, so neighbours never match. */
export const ORDER = ['clocks', 'post', 'cobbler', 'bakery', 'tailor', 'noodles', 'maps', 'physic', 'tea', 'curio', 'candles', 'umbrellas', 'kettle', 'quilts', 'coin', 'seed', 'stamps', 'pots', 'books', 'piano', 'knives', 'rope', 'fish', 'eels', 'lamps', 'kettle', 'physic', 'rope', 'curio', 'lamps', 'rooms', 'bakery', 'seed', 'clocks', 'cobbler', 'tailor', 'noodles', 'candles', 'books', 'quilts', 'tea', 'maps'];

function extras(G) {
  const TAU = Math.PI * 2;
  G.lampglow = (K, q) => ({ w: 0.24, h: 0.5, d: 0.2, hang: true, go() { const y = -q.range(0.12, 0.3); K.tube('metal', [[0, 0, 0], [0, y, 0]], 0.004, 4, 0x2a2622); const c = q.pick([0x8a6a34, 0x3a3a38, 0x5a2a20, 0x2c4a44]); K.lathe('brass', 0, y - 0.05, 0, [[0.09, 0], [0.05, 0.03], [0.012, 0.05]], 12, c); K.lathe('glow', 0, y - 0.24, 0, [[0.05, 0, 0.3], [0.066, 0.06, 0.62], [0.058, 0.13, 0.5], [0.044, 0.19, 0.25]], 13, q.pick([0xffb060, 0xffc890, 0xff9a60])); K.lathe('brass', 0, y - 0.27, 0, [[0.02, 0], [0.06, 0.012], [0.06, 0.034], [0.05, 0.036]], 12, c); for (let i = 0; i < 4; i++) { const a = i * 1.571; K.tube('brass', [[Math.cos(a) * 0.066, y - 0.24, Math.sin(a) * 0.066], [Math.cos(a) * 0.072, y - 0.05, Math.sin(a) * 0.072]], 0.0035, 4, c); } } });
  G.longcase = (K, q) => ({ w: 0.44, h: 2.05, d: 0.26, go() { const c = q.pick([0x4a2818, 0x5e3a22]); K.rbox('wood', 0, 0, 0, 0.44, 0.42, 0.25, 0.01, c); K.rbox('wood', 0, 0.42, 0, 0.32, 1.0, 0.2, 0.008, c); K.rbox('wood', 0, 1.42, 0, 0.42, 0.46, 0.24, 0.01, c); K.rbox('wood', 0, 1.88, 0, 0.46, 0.04, 0.27, 0.01, c); K.lathe('brass', 0, 1.92, 0, [[0.03, 0], [0.012, 0.03], [0.028, 0.06], [0.001, 0.1]], 9, 0xb8923c); print(K, q.int(0, 2), 0, 1.49, 0.1225, 0.32, 0.32); K.box('plain', -0.09, 0.56, 0.1005, 0.18, 0.74, 0.002, 0x120c08); K.push(q.range(-0.03, 0.03), 0.68, 0.106, 0, Math.PI / 2); K.lathe('brass', 0, 0, 0, [[0.055, 0], [0.05, 0.006], [0.001, 0.01]], 14, 0xc8a24a); K.pop(); K.box('brass', -0.003, 0.7, 0.103, 0.006, 0.58, 0.003, 0xb8923c); } });
  G.table = (K, q) => ({ w: 0.72, h: 0.8, d: 0.66, go() { K.lathe('wood', 0, 0.7, 0, [[0.001, 0], [0.33, 0], [0.34, 0.015], [0.335, 0.03], [0.001, 0.032]], 20, 0x6a4228); K.lathe('metal', 0, 0, 0, [[0.2, 0], [0.18, 0.03], [0.03, 0.06], [0.025, 0.7]], 12, 0x2c2a28); K.push(-0.05, 0.732, 0.04); G.cups(K, q).go(); K.pop(); K.push(0.14, 0.732, -0.1); G.teapot(K, q).go(); K.pop(); } });
  G.brollies = (K, q) => ({ w: 0.36, h: 0.95, d: 0.34, go() { K.lathe('metal', 0, 0, 0, [[0.14, 0], [0.15, 0.02], [0.14, 0.44], [0.155, 0.46], [0.15, 0.44]], 14, 0x3a4644); for (let i = 0; i < 6; i++) { K.push(Math.cos(i * 1.05) * 0.07, 0.04, Math.sin(i * 1.05) * 0.07, 0, Math.sin(i * 1.05) * 0.13, -Math.cos(i * 1.05) * 0.13); G.umbrella(K, q).go(); K.pop(); } } });
  G.knifeblock = (K, q) => ({ w: 0.42, h: 0.2, d: 0.26, go() { K.rbox('cloth', 0, 0, 0, 0.4, 0.02, 0.24, 0.008, 0x35201c); for (let i = 0; i < 5; i++) { K.push(-0.15 + i * 0.075, 0.03, -0.1, 0, Math.PI / 2 + 0.04); K.rbox('wood', 0, -0.02, -0.005, 0.022, 0.09, 0.016, 0.006, q.pick([0x3a2014, 0x7a5a38, 0x1c1613])); K.quad('blade', [-0.013, 0.07, 0.0], [-0.002, 0.24 - i * 0.02, 0.0], [0.006, 0.07, -0.002], [0.006, 0.07, -0.002], [0, 0, 1, 1], 0xe0e4e2); K.quad('blade', [0.006, 0.07, -0.0125], [-0.002, 0.24 - i * 0.02, -0.0125], [-0.013, 0.07, -0.0125], [-0.013, 0.07, -0.0125], [0, 0, 1, 1], 0xe0e4e2); K.pop(); } } });
  G.swords = (K, q) => ({ w: 0.62, h: 0.42, d: 0.05, wall: true, go() { K.box('wood', -0.31, 0.34, 0, 0.62, 0.05, 0.03, 0x4a2c1a); for (let i = 0; i < 7; i++) { K.push(-0.26 + i * 0.087, 0.37, 0.036); G.sword(K, q).go(); K.pop(); } } });
  G.stampsheet = (K, q) => ({ w: 0.3, h: 0.3, d: 0.02, wall: true, go() { print(K, q.int(48, 49), 0, 0, 0.004, 0.26, 0.26); K.box('wood', -0.14, 0.255, 0, 0.28, 0.02, 0.014, 0x3a2014); } });
  G.barrelette = (K, q) => ({ w: 0.24, h: 0.27, d: 0.24, go() { K.lathe('wood', 0, 0, 0, [[0.09, 0], [0.11, 0.09], [0.11, 0.17], [0.09, 0.26], [0.08, 0.26], [0.001, 0.25]], 13, 0x8a6440); for (const y of [0.03, 0.2]) K.lathe('metal', 0, y, 0, [[0.101, 0], [0.104, 0.02]], 13, 0x35302c); } });
  G.potbig = (K, q) => ({ w: 0.5, h: 0.62, d: 0.5, go() { K.lathe('gloss', 0, 0, 0, [[0.13, 0], [0.2, 0.16], [0.24, 0.34], [0.17, 0.5], [0.13, 0.55], [0.17, 0.61], [0.15, 0.61], [0.1, 0.52, 0.3]], 20, q.pick([0x8a4a30, 0x3c5a5c, 0xb09a78])); } });
  return G;
}

/** Look of each material inside: which texture, roughness, metalness, own light. */
const FINISH = { wood: ['wood', 0.55, 0, 0], plaster: ['plain', 0.95, 0, 0], paper: ['plain', 0.9, 0, 0], tile: ['stone', 0.4, 0, 0], stone: ['stone', 0.8, 0, 0], brick: ['brick', 0.9, 0, 0], cloth: ['cloth', 0.95, 0, 0], plain: ['plain', 0.8, 0, 0], gloss: ['plain', 0.22, 0, 0], sea: ['sea', 0.24, 0, 0], brass: ['plain', 0.3, 0.9, 0], metal: ['plain', 0.42, 0.7, 0], blade: ['plain', 0.18, 0.9, 0], goods: ['goods', 0.7, 0, 0], glow: ['plain', 1, 0, 1], shade: ['plain', 0.7, 0, 0.12] };
const STEP = { wood: 2, plaster: 6, brick: 3, stone: 3, tile: 3, cloth: 0.5 };

export class Room extends Kit {
  constructor() { super(); this.fine = 1; this.layer = 'shell'; this.occ = []; }
  buf(mat) { const f = FINISH[mat] || FINISH.plain, k = f[0] + '|' + this.layer; this.fin = f; let b = this.b.get(k); if (!b) this.b.set(k, b = { mat: f[0], layer: this.layer, p: [], n: [], u: [], c: [], w: [], i: [], f: [] }); return b; }
  vert(b, ...a) { b.f.push(this.fin[1], this.fin[2], this.fin[3]); return super.vert(b, ...a); }
  lathe(m, x, y, z, prof, seg = 10, ...a) { super.lathe(m, x, y, z, prof, Math.max(6, Math.round(seg * this.fine)), ...a); }
  sheet(m, nu, nv, ...a) { const k = this.fine; super.sheet(m, Math.max(Math.min(nu, 4), Math.round(nu * k)), Math.max(Math.min(nv, 3), Math.round(nv * k)), ...a); }
  tube(m, pts, r, seg, ...a) { if (this.fine < 0.75 && pts.length > 7) pts = pts.filter((_, i) => i % 2 === 0 || i === pts.length - 1); super.tube(m, pts, r, Math.max(3, Math.round(seg * this.fine)), ...a); }
  /** Shelf stock keeps its shape but not its chamfers, back or underside. */
  rbox(m, x, y, z, w, h, d, r, c, ao) { if (this.fine < 0.75) this.box(m, x - w / 2, y, z - d / 2, w, h, d, c, { skip: 'bd' }); else super.rbox(m, x, y, z, w, h, d, r, c, ao); }
  /** Finely divided surface so traced shadows read on it. o + u*U + v*V. */
  panel(mat, o, uu, vv, lu, lv, color, cell = 0.24) { // plaster is limewashed: a little cloudy
    const nu = Math.max(1, Math.ceil(lu / cell)), nv = Math.max(1, Math.ceil(lv / cell)), B = this.buf(mat), s = B.p.length / 3, c = new THREE.Color(color), k = 1 / (STEP[mat] || 1), n = new V3().crossVectors(new V3(...uu), new V3(...vv));
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = lu * i / nu, v = lv * j / nv; this.vert(B, o[0] + uu[0] * u + vv[0] * v, o[1] + uu[1] * u + vv[1] * v, o[2] + uu[2] * u + vv[2] * v, n.x, n.y, n.z, u * k, v * k, c.r, c.g, c.b); if (i && j) { const d = s + j * (nu + 1) + i; B.i.push(d - nu - 2, d - nu - 1, d, d - nu - 2, d, d - 1); this.tris += 2; } }
  }
  /** Joinery that also throws a shadow. */
  block(mat, x, y, z, w, h, d, color, o = {}) { const m = Math.max(w, h, d) > 0.6 && Math.min(w, d) > 0.12; if (m) { // divided faces
      if (!o.skip?.includes('f')) this.panel(mat, [x, y, z + d], [1, 0, 0], [0, 1, 0], w, h, color, 0.3); this.panel(mat, [x, y + h, z + d], [1, 0, 0], [0, 0, -1], w, d, color, 0.2); this.box(mat, x, y, z, w, h, d, color, { skip: 'ft' + (o.skip || '') });
    } else this.box(mat, x, y, z, w, h, d, color, o); this.shade(x, y, z, w, h, d); }
  shade(x, y, z, w, h, d) { const a = this.world(x, y, z), b = this.world(x + w, y + h, z + d); this.occ.push([Math.min(a.x, b.x), a.y, Math.min(a.z, b.z), Math.max(a.x, b.x), b.y, Math.max(a.z, b.z)]); }
}

let G = null;
export const ware = name => G[name];
export function stockShops(maker, crop) { G = maker(extras({ ...GOODS }), crop); }

/** Everything behind one shopfront, in the facade's own frame: x along the street, z = 0 at the wall, inside is -z. */
export function furnish(id, w, GH, win, door, q, walk = null) {
  const S = TRADES[id], K = new Room(), H = Math.min(3.25, GH - 0.12), D = walk ? walk.D : 3.4, solid = [], own = walk && (walk.key === 'post' || walk.key === 'lamps'), plan = walk?.plan, up = walk?.up, flip = !!walk?.flip, bench = plan === 'side', X0 = walk ? walk.x0 : 0.14, X1 = walk ? walk.x1 : w - 0.14, FAR = flip ? X0 : X1, NEAR = flip ? X1 : X0, IN = flip ? 1 : -1, // from the far wall back towards the door
    span = (a, b) => a < b ? [a, b] : [b, a], W = X1 - X0, trim = S.trim, lamps = [], staff = [], mid = win.x + win.w / 2;
  const wood = new THREE.Color(trim), pale = c => new THREE.Color(c);
  const put = (name, x, y, z, yaw = 0, fine = 0.8, k = 1) => { const it = G[name](K, q); K.layer = 'stock'; K.fine = fine; K.push(x, y, z, yaw); it.go(); if (!it.hang && !it.wall && it.h > 0.1) { const s = 0.42; K.shade(-it.w * s, 0, -it.d * s, it.w * s * 2, it.h * 0.94, it.d * s * 2); } K.pop(); K.layer = 'shell'; K.fine = 1; return it; };
  /** Line goods up between x0 and x1; runs of the same thing, the way shelves are stocked. */
  const row = (list, x0, x1, y, z, dmax, hmax, fine = 0.6, gap = [0.012, 0.05], leave = 0.06) => {
    let x = x0, name = q.pick(list), run = q.int(1, 4), miss = 0; while (x < x1 - 0.07 && miss < 14) {
      if (run-- <= 0) { name = q.pick(list); run = q.int(1, 4); } if (q.chance(leave)) { x += q.range(0.08, 0.2); continue; }
      const it = G[name](K, q); if (it.h > hmax || it.d > dmax + 0.03 || x + it.w > x1) { miss++; run = 0; continue; }
      K.layer = 'stock'; K.fine = fine; K.push(x + it.w / 2, y, z + q.range(-0.012, 0.012), q.range(-0.06, 0.06)); it.go(); if (it.h > 0.09) K.shade(-it.w * 0.42, 0, -it.d * 0.42, it.w * 0.84, it.h * 0.9, it.d * 0.84); K.pop(); K.layer = 'shell'; K.fine = 1; x += it.w + q.range(...gap);
    }
  };
  // ---- the shell: boards or flags, plaster, ceiling joists, skirting, cornice, wainscot
  K.panel(S.floor, [X0, 0.02, 0.02], [1, 0, 0], [0, 0, -1], W, D, S.floor === 'tile' ? 0xa89c8a : 0x9c7a58, 0.17);
  if (S.floor === 'tile') for (let i = 0; i * 0.42 < W; i++) for (let j = 0; j * 0.42 < 2; j++) if ((i + j) & 1) K.quad('plain', [X0 + i * 0.42, 0.0225, -j * 0.42], [Math.min(X1, X0 + i * 0.42 + 0.42), 0.0225, -j * 0.42], [Math.min(X1, X0 + i * 0.42 + 0.42), 0.0225, -j * 0.42 - 0.42], [X0 + i * 0.42, 0.0225, -j * 0.42 - 0.42], [0, 0, 0.4, 0.4], 0x4a4a48);
  K.panel('plaster', [X0, H, -D], [1, 0, 0], [0, 0, 1], W, D, 0xb8a890, 0.4); const wc = pale(S.wall);
  if (up) { const [a, b] = BAY.lo, t = wood.clone().multiplyScalar(1.15); K.panel('plaster', [X0, 0, -D], [1, 0, 0], [0, 1, 0], a - X0, H, wc); K.panel('plaster', [a, BAY.h, -D], [1, 0, 0], [0, 1, 0], b - a, H - BAY.h, wc); K.panel('plaster', [b, 0, -D], [1, 0, 0], [0, 1, 0], X1 - b, H, wc); for (const x of [a - 0.085, b]) K.box('wood', x, 0.02, -D, 0.085, BAY.h - 0.02, 0.032, t); K.box('wood', a - 0.10, BAY.h, -D, b - a + 0.20, 0.095, 0.042, t, { swap: true }); } /* the way to the stair */ else K.panel('plaster', [X0, 0, -D], [1, 0, 0], [0, 1, 0], W, H, wc); K.panel('plaster', [X0, 0, 0], [0, 0, -1], [0, 1, 0], D, H, wc); K.panel('plaster', [X1, 0, -D], [0, 0, 1], [0, 1, 0], D, H, wc);
  for (let x = X0 + 0.35; x < X1 - 0.1; x += 0.72) K.block('wood', x, H - 0.13, -D, 0.1, 0.13, D - 0.03, 0x6a4c34, { skip: 'td', swap: true });
  for (const [x, s] of [[X0, 1], [X1, -1]]) { K.push(x, 0, 0, s * Math.PI / 2); const a = s > 0 ? 0.03 : -D; for (const [y, h, t] of [[0, 0.13, 0.025], [0.92, 0.05, 0.03], [H - 0.09, 0.09, 0.05]]) K.box('wood', a, y, 0, D - 0.03, h, t, wood, { swap: true, skip: 'd' }); if (walk) K.box('wood', a, 0.13, 0, D - 0.03, 0.79, 0.006, wood.clone().multiplyScalar(0.7), { skip: 'dlrb' }); for (let i = 0; i < 7; i++) K.box('wood', (s > 0 ? 0.08 : -D + 0.1) + i * D / 7, 0.13, 0, D / 7 - 0.08, 0.79, 0.012, wood.clone().multiplyScalar(i & 1 ? 0.92 : 1), { skip: 'dlrb' }); K.pop(); }
  K.box('wood', X0, H - 0.09, -D, W, 0.09, 0.05, wood, { swap: true, skip: 'd' });
  if (walk) front(); else if (S.floor === 'wood') { const rw = Math.min(1.7, W * 0.5), rc = q.pick([0x7a2f2a, 0x35504a, 0x33465e, 0x6e4a26]); K.panel('cloth', [mid - rw / 2, 0.03, -0.95], [1, 0, 0], [0, 0, -1], rw, 0.72, rc, 0.2); for (const [a, b] of [[0.04, 0.028], [0.1, 0.012]]) for (const [x, z, u, v] of [[a, a, rw - a * 2, b], [a, 0.72 - a - b, rw - a * 2, b], [a, a, b, 0.72 - a * 2], [rw - a - b, a, b, 0.72 - a * 2]]) K.quad('cloth', [mid - rw / 2 + x, 0.032, -0.95 - z], [mid - rw / 2 + x + u, 0.032, -0.95 - z], [mid - rw / 2 + x + u, 0.032, -0.95 - z - v], [mid - rw / 2 + x, 0.032, -0.95 - z - v], [0, 0, 1, 1], 0xc8a868); }
  // ---- window bed, stepped so the stock sits at different depths
  const wx0 = win.x + 0.03, wx1 = win.x + win.w - 0.03, by = win.y + 0.045, bed = 0.62; K.block('wood', wx0, win.y - 0.02, -0.26 - bed, wx1 - wx0, 0.065, bed + 0.03, wood.clone().multiplyScalar(1.25)); K.panel('wood', [wx1, 0.02, -0.26 - bed], [-1, 0, 0], [0, 1, 0], wx1 - wx0, win.y, wood, 0.3);
  if (S.stand) { let x = wx0 + 0.36; for (const n of S.stand) { put(n, x, by - 0.36, -0.58, q.range(-0.35, 0.35), 1); x = wx1 - 0.4; } row(S.window, wx0 + 0.75, wx1 - 0.8, by, -0.5, 0.36, 0.4, 1, [0.06, 0.18]); }
  else {
    row(S.window, wx0 + 0.05, wx1 - 0.03, by, -0.42, 0.34, 0.46, 1, [0.05, 0.2], 0.16); const rh = 0.17, seg = [[wx0 + 0.04, wx0 + win.w * 0.33], [wx1 - win.w * 0.33, wx1 - 0.04]];
    for (const [a, b] of seg) { K.block('wood', a, by, -0.86, b - a, rh, 0.27, wood.clone().multiplyScalar(1.5)); row(S.window, a + 0.02, b, by + rh, -0.72, 0.32, 0.48, 1, [0.04, 0.12]); }
  }
  { { const y = win.y + win.h - 0.16, a = wx0 - 0.06, b = wx1 + 0.06, r = 0.05; K.tube('brass', walk ? [[a, y, -FRONT - 0.02], [a, y, -0.5 + r], [a + r * 0.3, y, -0.5 + r * 0.3], [a + r, y, -0.5], [b - r, y, -0.5], [b - r * 0.3, y, -0.5 + r * 0.3], [b, y, -0.5 + r], [b, y, -FRONT - 0.02]] : [[a, y, -0.5], [b, y, -0.5]], 0.011, 6, 0xa8843a); if (walk) for (const x of [a, b]) K.box('brass', x - 0.025, y - 0.04, -FRONT - 0.034, 0.05, 0.08, 0.01, 0xa8843a); } /* the rail is screwed back to the window frame */ if (S.hang) { const n = S.hang.length, big = S.hang[0] === 'quilt' || S.hang[0] === 'parasol'; S.hang.forEach((h, i) => put(h, big ? (n < 2 ? wx0 + 0.55 : i ? wx1 - 0.48 : wx0 + 0.48) : wx0 + (wx1 - wx0) * (i + 0.5) / n + q.range(-0.08, 0.08), win.y + win.h - 0.17, -0.5, q.range(-0.2, 0.2), 1)); } }
  // ---- counter with panelled front
  let cw = Math.min(2.9, W * 0.62), cz = -2.12; const door0 = door === null ? X1 : door + 0.475, left = walk ? !flip : door0 > w / 2, ch = 0.94, cd = 0.5; let cx = left ? X0 + 0.5 : X1 - 0.5 - cw;
  if (walk) { cz = -(D - 1.3); if (bench) { cz = 0.82; cw = D - 1.86; cx = flip ? 1.42 : -(D - 0.44); K.push(FAR, 0, 0, flip ? Math.PI / 2 : -Math.PI / 2); } // down the wall away from the door
    else if (plan === 'open') { cw = Math.min(1.6, W * 0.36); cx = flip ? X0 + 0.05 : X1 - 0.05 - cw; } else { cw = W - 1.11; cx = flip ? X0 + 0.05 : X0 + 1.06; } } // a desk in the corner, or right across the room
  if (S.solo && !walk) { put(S.solo, mid, 0.02, -1.85, q.range(-0.25, 0.25), 1); staff.push({ x: mid + (left ? 1.15 : -1.15), z: -1.75, yaw: left ? -0.5 : 0.5, back: false }); }
  else {
    K.block('wood', cx, 0.02, cz, cw, ch - 0.05, cd, wood); K.block('wood', cx - 0.05, ch - 0.03, cz - 0.03, cw + 0.1, 0.045, cd + 0.09, 0x94785c); const n = Math.max(2, Math.round(cw / 0.55)); for (let i = 0; i < n; i++) { const a = cx + 0.05 + i * (cw - 0.05) / n, b = (cw - 0.05) / n - 0.05; for (const [x, y, u, v] of [[a, 0.14, b, 0.05], [a, ch - 0.16, b, 0.05], [a, 0.14, 0.05, ch - 0.26], [a + b - 0.05, 0.14, 0.05, ch - 0.26]]) K.box('wood', x, y, cz + cd, u, v, 0.022, wood.clone().multiplyScalar(1.15), { skip: 'd' }); } K.box('wood', cx - 0.01, 0.02, cz + cd, cw + 0.02, 0.1, 0.035, wood.clone().multiplyScalar(0.8), { skip: 'd', swap: true });
    const order = S.solo ? ['ledger', 'mantel', 'bell'] : [...S.counter]; if (!order.includes('till') && q.chance(0.6)) order.push('till'); let x = cx + 0.08; for (const n of order) { const it = G[n](K, q); if (x + it.w > cx + cw - 0.02) continue; const slack = Math.max(0, (cw - 0.1) / order.length - it.w); put(n, x + it.w / 2 + slack * q.range(0.1, 0.5), ch + 0.015, cz + cd * 0.5 + q.range(-0.02, 0.06), q.range(-0.25, 0.25), 1); x += it.w + Math.max(0.03, slack * 0.75); }
    if (!walk) staff.push({ x: cx + cw * q.range(0.35, 0.65), z: cz - 0.36, yaw: q.range(-0.12, 0.12), back: true });
  }
  if (walk) { if (bench) K.pop(); staff.push(bench ? { x: FAR + IN * 0.42, z: -(D * 0.6 + 0.02), yaw: IN * (Math.PI / 2 - 0.1), back: true } : { x: own ? 2.35 : cx + cw * q.range(0.4, 0.6), z: -(D - 0.85), yaw: 0.05, back: true }); floor(); }
  // ---- wall of shelves behind, with a cupboard base; a back door where there is room
  const bdoor = W > 5.2 && !up ? (left ? X1 - 1.05 : X0 + 0.15) : null, sx0 = up ? BAY.lo[1] + 0.14 : bdoor !== null && !left ? X0 + 1.2 : X0 + 0.04, sx1 = bdoor !== null && left ? X1 - 1.2 : X1 - 0.04, sd = 0.3, zb = -D + 0.02, base = 0.78;
  if (bdoor !== null) { K.box('wood', bdoor - 0.07, 0.02, -D, 1.04, 2.14, 0.05, wood.clone().multiplyScalar(1.3), { skip: 'd' }); K.box('wood', bdoor, 0.03, -D + 0.012, 0.9, 2.05, 0.055, 0x6a4a34, { skip: 'd' }); for (const [y, h] of [[0.2, 0.75], [1.12, 0.8]]) for (const x of [0.1, 0.5]) K.box('wood', bdoor + x, y, -D + 0.067, 0.3, h, 0.014, 0x7a583e, { skip: 'd' }); K.lathe('brass', bdoor + 0.82, 1.0, -D + 0.09, [[0.022, -0.02], [0.026, 0], [0.001, 0.022]], 8, 0xc09a48); }
  const bays = Math.max(2, Math.round((sx1 - sx0) / 0.95)), bw = (sx1 - sx0) / bays, tops = [base + 0.03, base + 0.41, base + 0.78, base + 1.14], topH = Math.min(H - 0.42, base + 1.52);
  K.panel('wood', [sx0, base, zb + 0.012], [1, 0, 0], [0, 1, 0], sx1 - sx0, topH - base, wood.clone().multiplyScalar(0.9), 0.22); K.block('wood', sx0, 0.02, zb, sx1 - sx0, base, sd + 0.1, wood); K.block('wood', sx0 - 0.01, topH, zb, sx1 - sx0 + 0.02, 0.06, sd + 0.05, wood.clone().multiplyScalar(1.2));
  for (let i = 0; i < bays; i++) if (S.drawers || q.chance(0.3)) { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const u = (bw - 0.06) / 3; K.rbox('wood', sx0 + i * bw + 0.03 + u * (a + 0.5), 0.07 + b * 0.23, zb + sd + 0.105, u - 0.015, 0.21, 0.02, 0.005, wood.clone().multiplyScalar(1.35)); K.lathe('brass', sx0 + i * bw + 0.03 + u * (a + 0.5), 0.17 + b * 0.23, zb + sd + 0.125, [[0.012, -0.008], [0.014, 0], [0.001, 0.012]], 7, 0xc09a48); } }
    else for (const s of [0, 1]) { const u = (bw - 0.06) / 2; K.rbox('wood', sx0 + i * bw + 0.03 + u * (s + 0.5), 0.08, zb + sd + 0.105, u - 0.014, base - 0.13, 0.02, 0.006, wood.clone().multiplyScalar(1.3)); K.lathe('brass', sx0 + i * bw + 0.03 + u * (s ? 1.14 : 0.86), base * 0.6, zb + sd + 0.125, [[0.012, -0.008], [0.014, 0], [0.001, 0.012]], 7, 0xc09a48); }
  for (let i = 0; i <= bays; i++) K.block('wood', Math.min(sx1 - 0.03, sx0 + i * bw - (i ? 0.015 : 0)), base, zb, 0.03, topH - base, sd, wood.clone().multiplyScalar(1.1));
  tops.forEach((y, l) => { if (y > topH - 0.2) return; const next = Math.min(tops[l + 1] ?? topH, topH) - y - 0.03; K.block('wood', sx0, y - 0.028, zb, sx1 - sx0, 0.028, sd, wood.clone().multiplyScalar(1.3));
    for (let i = 0; i < bays; i++) { const a = sx0 + i * bw + 0.03, b = sx0 + (i + 1) * bw - 0.03;
      if (S.pigeon && i < bays / 2 && l > 0) { const n = 6, u = (b - a) / n; for (let c = 1; c < n; c++) K.box('wood', a + c * u - 0.005, y, zb + 0.03, 0.01, next, sd - 0.05, wood.clone().multiplyScalar(1.25)); K.box('wood', a, y + next / 2 - 0.004, zb + 0.03, b - a, 0.009, sd - 0.05, wood.clone().multiplyScalar(1.25)); K.layer = 'stock'; for (let c = 0; c < n; c++) for (let e = 0; e < 2; e++) { const m = q.int(0, 5), yy = y + e * next / 2 + 0.005; for (let k = 0; k < m; k++) { K.push(a + (c + 0.5) * u, yy + k * 0.012, zb + 0.17, q.range(-0.1, 0.1)); K.rbox('plain', 0, 0, 0, u * 0.8, 0.01, 0.19, 0.002, q.pick([0xd8cba8, 0xe2d8c0, 0xc9b78e, 0xb0895a])); K.pop(); } } K.layer = 'shell'; }
      else if (S.keys && l === 2 && i === 0) put('keys', (a + b) / 2, y, zb + 0.04); else row(S.shelf, a, b, y, zb + sd * 0.5, sd, next, 0.5, [0.006, 0.03], 0.05); } });
  row(S.shelf.filter(n => n !== 'letters'), sx0 + 0.1, sx1 - 0.1, topH + 0.06, zb + sd * 0.5, sd, H - topH - 0.2, 0.5, [0.05, 0.3], 0.25);
  // ---- side walls: shelves on one, pictures and rails on the other
  for (const s of [0, 1]) {
    const shelved = (s === 0) === left || plan !== 'eat' && !own || plan !== 'eat' && W > 4.4; K.push(s ? X1 : X0, 0, 0, s ? -Math.PI / 2 : Math.PI / 2); const away = !walk || !!s !== flip, d1 = !walk ? 2.75 : bench || plan === 'open' && !away ? D - 0.6 : D - 2.05, d0 = !walk ? 0.98 : !away ? 1.3 : bench ? 1.5 : 0.98, a = s ? -d1 : d0, b = s ? -d0 : d1;
    if (walk && !own && shelved && !(away && (bench || plan === 'eat'))) solid.push([s ? X1 - 0.25 : X0, -d1, s ? X1 : X0 + 0.25, -d0, 2.2, 1.0]);
    if (shelved) { for (const y of [1.05, 1.42, 1.79]) { K.block('wood', a, y, 0.01, b - a, 0.026, 0.23, wood.clone().multiplyScalar(1.3)); row(S.side, a + 0.05, b - 0.03, y + 0.026, 0.125, 0.23, 0.33, 0.55, [0.02, 0.1], 0.12); } for (const x of [a + 0.15, (a + b) / 2, b - 0.17]) for (const y of [1.05, 1.42, 1.79]) K.tube('metal', [[x, y - 0.13, 0.012], [x, y - 0.045, 0.06], [x, y - 0.004, 0.17]], 0.006, 4, 0x2c2a28); }
    let x = a + 0.1; for (const n of S.wall_) { const it = G[n](K, q); if (it.h > 1 || x + it.w > b) break; const hang = it.hang; put(n, x + it.w / 2, shelved ? Math.min(2.28, H - it.h - 0.15) + (hang ? it.h : 0) : 1.75 - it.h / 2 + (hang ? it.h : 0) + q.range(-0.05, 0.1), 0.02, 0, 0.9); x += it.w + q.range(0.08, 0.2); }
    K.pop();
  }
  // ---- on the floor
  if (!walk) { const spots = left ? [[X1 - 0.38, -1.35], [X1 - 0.36, -2.0], [X1 - 0.4, -2.6], [cx - 0.24, -1.3]] : [[X0 + 0.38, -1.35], [X0 + 0.36, -2.0], [X0 + 0.4, -2.6], [cx + cw + 0.24, -1.3]]; S.floor_.forEach((n, i) => { const it = G[n](K, q), p = spots[i]; if (p[0] - it.w / 2 > X0 && p[0] + it.w / 2 < X1) put(n, p[0], 0.025, p[1], (left ? -1 : 1) * q.range(0.1, 0.5) * (n === 'longcase' ? 2.2 : 1), 1); }); }
  // ---- fittings: one shade over the floor, one over the shelves
  const L1 = walk ? [own ? (bench ? 1.95 : 2.1) : (NEAR + FAR + (bench ? IN * 1.38 : 0)) / 2, 2.36, -Math.min(2.05, D - 1.6)] : [mid + q.range(-0.25, 0.25), 2.22, -1.22], L2 = walk ? (bench ? [FAR + IN * 1.738, 2.36, -(D - 1.3)] : [own ? 2.75 : cx + cw / 2, 2.3, -(D - 0.95)]) : [cx + cw * (left ? 0.68 : 0.32), 2.28, -2.5]; let hot = 0;
  for (const [x, y, z] of [L1, L2]) { K.tube('metal', [[x, H, z], [x, y + 0.16, z]], 0.007, 5, 0x1c1a18); const sc = q.pick([0x35504a, 0x8a3a2a, 0xc8bc9c, 0x3a3a38]); K.lathe('gloss', x, y, z, [[0.17, 0], [0.165, 0.012], [0.12, 0.075], [0.05, 0.125], [0.028, 0.17], [0.001, 0.172]], 20, sc); K.lathe('shade', x, y, z, [[0.045, 0.12], [0.116, 0.072], [0.166, 0.002]], 20, 0xffe0b8); K.lathe('glow', x, y - 0.005, z, [[0.001, 0], [0.028, 0.014], [0.036, 0.042], [0.02, 0.075], [0.014, 0.1]], 12, S.light); hot++; }
  lamps.push([...L1, walk ? (bench ? 3.3 : 2.7) : 2.5], [...L2, walk ? 2.4 : 1.9]);
  /** The inside of the shopfront, which only a visitor sees. */
  function front() {
    const e = door + walk.dw, wr = win.x + win.w, top = win.y + win.h, z = -FRONT, wc2 = pale(S.wall), t = wood.clone().multiplyScalar(1.15), f = (a, b, y0, y1) => K.panel('plaster', [b, y0, z], [-1, 0, 0], [0, 1, 0], b - a, y1 - y0, wc2);
    { let x = X0; for (const [a, b, y] of [[door, e, 2.2], [win.x, wr, top]].sort((m, n) => m[0] - n[0])) { if (a > x + 1e-3) f(x, a, 0, H); f(a, b, y, H); x = b; } if (X1 > x + 1e-3) f(x, X1, 0, H); }
    for (const [x, y, u, v] of [[door - 0.09, 0, 0.09, 2.29], [e, 0, 0.09, 2.29], [door, 2.2, walk.dw, 0.09], [win.x - 0.07, win.y, 0.07, win.h + 0.07], [wr, win.y, 0.07, win.h + 0.07], [win.x, top, win.w, 0.07]]) K.box('wood', x, y, z - 0.025, u, v, 0.03, t, { swap: u > v });
    for (const [a, b] of (flip ? [[X0, win.x], [wr, door - 0.09], [e + 0.09, X1]] : [[X0, door - 0.09], [e + 0.09, win.x], [wr, X1]])) { if (b - a < 0.02) continue; K.box('wood', a, 0, z - 0.025, b - a, 0.13, 0.025, wood, { swap: true }); K.box('wood', a, 0.92, z - 0.03, b - a, 0.05, 0.03, wood, { swap: true }); K.box('wood', a, 0.13, z - 0.012, b - a, 0.79, 0.012, wood); } K.box('wood', X0, H - 0.09, z - 0.05, W, 0.09, 0.05, wood, { swap: true });
    for (const x of [win.x + 0.03, wr - 0.06]) K.box('wood', x, 0.02, -0.88, 0.03, win.y, 0.58, wood); solid.push([win.x, -0.9, wr, -FRONT, 1.0]); if (!own) { rug(); K.box('cloth', door + 0.1, 0.022, -0.86, 0.75, 0.014, 0.46, 0x4a4034); return; }
    const [rx, rz, rw, rd, rc] = bench ? [1.0, -1.15, 1.9, 1.25, 0x6e3226] : [1.0, -1.2, 2.2, 1.4, 0x35504a]; K.panel('cloth', [rx, 0.03, rz], [1, 0, 0], [0, 0, -1], rw, rd, rc, 0.2); for (const [a, b] of [[0.05, 0.035], [0.13, 0.014]]) for (const [x, d, u, v] of [[a, a, rw - a * 2, b], [a, rd - a - b, rw - a * 2, b], [a, a, b, rd - a * 2], [rw - a - b, a, b, rd - a * 2]]) K.quad('cloth', [rx + x, 0.032, rz - d], [rx + x + u, 0.032, rz - d], [rx + x + u, 0.032, rz - d - v], [rx + x, 0.032, rz - d - v], [0, 0, 1, 1], 0xc8a868);
    K.box('cloth', door + 0.1, 0.022, -0.86, 0.75, 0.014, 0.46, 0x4a4034); // a mat to wipe one's boots on
  }
  function rug() { if (S.floor !== 'wood') return; const [a, b] = span(NEAR, FAR + (bench ? IN * 1.4 : plan === 'open' ? IN * 1.8 : 0)), rw = Math.min(2.2, (b - a) * 0.6), rd = Math.min(1.4, D - 2.6), x0 = (a + b - rw) / 2, z0 = -1.2, P = (m, x, y, d, u, v, c) => K.quad(m, [x0 + x, y, z0 - d], [x0 + x + u, y, z0 - d], [x0 + x + u, y, z0 - d - v], [x0 + x, y, z0 - d - v], [0, 0, 1, 1], c);
    K.panel('cloth', [x0, 0.03, z0], [1, 0, 0], [0, 0, -1], rw, rd, q.pick([0x54302a, 0x3a4a44, 0x36424e, 0x5c4630, 0x4a3440]), 0.2); for (const [i, t] of [[0.05, 0.035], [0.13, 0.014]]) for (const r of [[i, i, rw - i * 2, t], [i, rd - i - t, rw - i * 2, t], [i, i, t, rd - i * 2], [rw - i - t, i, t, rd - i * 2]]) P('cloth', r[0], 0.032, r[1], r[2], r[3], 0xc8a868); }
  /** What stands about in a room that can be walked round, kept clear of the way from the door. */
  function floor() { if (own) return floor0();
    const lid = wood.clone().multiplyScalar(1.2), keep = up ? [X0, -D, 1.5, -FRONT, 9] : [door - 0.12, -1.75, door + 1.55, -FRONT, 9]; solid.push([up ? BAY.lo[1] + 0.13 : X0, -D, X1, -D + 0.44, 3]);
    const hits = (r, h, list) => list.some(o => h > (o[5] ?? 0) && r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1]);
    const stand = (n, x, z, yaw, g = 0) => { const it = G[n](K, q), side = Math.abs(Math.sin(yaw)) > 0.7, a = (side ? it.d : it.w) / 2, b = (side ? it.w : it.d) / 2, r = [x - a - g, z - b - g, x + a + g, z + b + g]; if (r[0] < X0 || r[2] > X1 || r[1] < -D || hits(r, it.h, [keep, ...solid])) return false; put(n, x, 0.025, z, yaw, 1); solid.push([x - a * 0.86, z - b * 0.86, x + a * 0.86, z + b * 0.86, Math.max(0.8, it.h)]); return true; };
    const bench2 = (x, z, tw, td, stock) => { K.block('wood', x, 0.72, z, tw, 0.05, td, 0x8a6a4a); K.block('wood', x + 0.06, 0.2, z + 0.06, tw - 0.12, 0.03, td - 0.12, lid); for (const u of [x + 0.03, x + tw - 0.09]) for (const v of [z + 0.03, z + td - 0.09]) K.block('wood', u, 0.02, v, 0.06, 0.7, 0.06, wood); for (const v of [z + 0.03, z + td - 0.05]) K.box('wood', x + 0.05, 0.62, v, tw - 0.1, 0.1, 0.02, lid, { swap: true });
      const n = td > 0.9 ? 3 : 2; for (let i = 0; i < n; i++) row(stock, x + 0.05, x + tw - 0.03, 0.775, z + td * (i + 0.5) / n, td / n + 0.02, 0.5, 1, [0.02, 0.09], 0.03); row(stock, x + 0.1, x + tw - 0.08, 0.235, z + td / 2, td * 0.5, 0.4, 0.7, [0.05, 0.2]); solid.push([x, z, x + tw, z + td, 1.15]); };
    const goods = [...new Set([...S.window, ...S.shelf])].filter(n => n !== 'umbrella');
    if (bench) { const [a, b] = span(FAR, FAR + IN * 1.38), [u, v] = span(FAR + IN * 0.02, FAR + IN * 0.8); K.block('wood', u, 0.1, -1.46, v - u, 0.8, 0.04, lid); solid.push([a, -D, b, -1.36, 1.15]); const c = (NEAR + FAR + IN * 1.38) / 2; if (W - 1.38 >= 3) bench2(c - 0.36, -D + 1.3, 0.72, 1.05, goods); }
    else if (plan === 'open') { const [a, b] = span(FAR, FAR + IN * (cw + 0.12)); solid.push([a, -D, b, cz + cd + 0.06, 1.15]); const [ta, tb] = span(FAR + IN * 1.12, FAR + IN * 1.86); if (S.solo) { const z = -2.0; if (!stand('piano', FAR + IN * 0.62, z, IN * Math.PI / 2)) stand('piano', (X0 + X1) / 2, -2.2, 0); stand('stool', FAR + IN * 1.25, z, 0.3); stand('piano', NEAR - IN * 0.62, -2.9, -IN * Math.PI / 2); stand('stool', NEAR - IN * 1.25, -2.9, 0.2); } else bench2(ta, -D + 2.3, tb - ta, D - 3.95, goods); }
    else { const [a, b] = span(NEAR, NEAR - IN * 1.04); if (up) { K.block('wood', b - 0.03, 0.1, cz - 0.56, 0.035, 0.78, 0.98, lid); K.push(b + 0.005, 0.95, cz + 0.04); K.block('wood', 0, 0, 0, 0.035, 0.98, 0.46, 0x94785c); for (const z of [0.08, 0.34]) K.box('brass', -0.004, -0.02, z, 0.045, 0.09, 0.05, 0xa8843a); K.pop(); solid.push([b - 0.05, cz - 0.56, b + 0.03, cz + 0.44, 0.95]); } /* stood open: someone is expected upstairs */ else K.block('wood', a + 0.02, 0.1, cz + 0.4, b - a - 0.04, 0.78, 0.04, lid); if (!up) K.block('wood', a + 0.01, 0.91, cz + 0.04, b - a - 0.02, 0.035, 0.46, 0x94785c); solid.push([up ? b : X0, cz - 0.06, X1, cz + 0.54, 1.15]);
      if (plan === 'eat') for (let i = 0, x = FAR + IN * 0.5; i < 3 && Math.abs(x - NEAR) > 2.3; i++, x += IN * 1.75) { stand('table', x, -1.92, q.range(0, 6)); if (i) { stand('stool', x - 0.52, -1.95, 0.2); stand('stool', x + 0.52, -1.88, 0.5); } else { stand('stool', x, -1.4, 0.2); stand('stool', x, -2.45, 0.5); } }
      else if (W > 5) { const x = FAR + IN * 1.75; bench2(x - 0.6, -2.22, 1.2, 0.62, goods); } }
    // the rest of the floor stock goes against whichever wall has room
    const things = S.floor_.filter(n => !(plan === 'eat' && (n === 'table' || n === 'stool')) && !(S.solo && n === 'stool')); for (const n of things) { const it = G[n](K, q), w2 = Math.max(it.w, it.d) / 2 + 0.03; let ok = false; for (const wall of [NEAR, FAR]) { const away = wall === NEAR ? -IN : IN, face = away > 0 ? Math.PI / 2 : -Math.PI / 2, turn = n === 'longcase' || n === 'safe' || n === 'whet', off = turn ? it.d / 2 + 0.03 : w2; for (let z = -1.05; !ok && z > -D + 0.7; z -= 0.12) ok = stand(n, wall + away * off, z, turn ? face : 0, 0.02); if (ok) break; } }
  }
  function floor0() {
    const lid = wood.clone().multiplyScalar(1.2), prop = (n, x, z, yaw, h = 0.8) => { const it = put(n, x, 0.025, z, yaw, 1), r = Math.max(it.w, it.d) * 0.42; solid.push([x - r, z - r, x + r, z + r, Math.max(h, it.h)]); };
    solid.push([X0, -D, X1, -D + 0.44, 3]); // cupboards along the back
    if (bench) {
      K.block('wood', X1 - 0.8, 0.1, -1.46, 0.78, 0.8, 0.04, lid); solid.push([X1 - 1.38, -D, X1, -1.36, 1.15]);
      const tx = 1.3, tz = -3.5, tw = 1.3, td = 0.7; K.block('wood', tx, 0.72, tz, tw, 0.05, td, 0x8a6a4a); K.block('wood', tx + 0.06, 0.2, tz + 0.06, tw - 0.12, 0.03, td - 0.12, lid); for (const x of [tx + 0.03, tx + tw - 0.09]) for (const z of [tz + 0.03, tz + td - 0.09]) K.block('wood', x, 0.02, z, 0.06, 0.7, 0.06, wood); K.box('wood', tx + 0.05, 0.62, tz + td - 0.05, tw - 0.1, 0.1, 0.02, lid, { swap: true });
      row(['lantern', 'chimneys', 'lantern'], tx + 0.06, tx + tw - 0.04, 0.775, tz + 0.2, 0.32, 0.5, 1, [0.05, 0.14]); row(['oilcan', 'candles', 'chimneys'], tx + 0.08, tx + tw - 0.06, 0.775, tz + 0.5, 0.3, 0.36, 1, [0.08, 0.2]); row(['oilcan', 'tin'], tx + 0.12, tx + tw - 0.1, 0.235, tz + 0.35, 0.3, 0.38, 0.8, [0.05, 0.2]); solid.push([tx, tz, tx + tw, tz + td, 1.15]);
      prop('barrel', X0 + 0.4, -3.95, 0.4); [[1.0, -2.55], [1.7, -3.0], [2.5, -2.7], [2.95, -1.9], [0.75, -3.4], [3.1, -4.0]].forEach(([x, z]) => put('lampglow', x, H - 0.13, z, q.range(-0.4, 0.4), 1)); solid.push([X0, -4.2, X0 + 0.25, -1.3, 2.2]);
    } else {
      K.block('wood', X0 + 0.02, 0.1, -3.1, 1.02, 0.78, 0.04, lid); K.block('wood', X0 + 0.02, 0.91, -3.46, 1.04, 0.035, 0.46, 0x94785c); solid.push([X0, -3.56, X1, -2.96, 1.15]);
      K.block('wood', X1 - 0.42, 0.98, -2.5, 0.42, 0.035, 0.9, 0x94785c); for (const z of [-2.46, -1.7]) K.block('wood', X1 - 0.4, 0.02, z, 0.05, 0.96, 0.05, wood); K.push(X1 - 0.2, 0, 0, -Math.PI / 2); put('ledger', -2.25, 1.015, 0, 0.1, 1); put('stamps', -1.85, 1.015, 0.02, -0.1, 1); K.pop(); solid.push([X1 - 0.44, -2.55, X1, -1.6, 1.1]);
      prop('sack', X1 - 0.34, -1.2, 0.4); prop('parcel', X1 - 0.32, -2.76, 0.2); solid.push([X0, -2.8, X0 + 0.25, -1.3, 2.2]);
    }
  }
  return { id, K, w, solid, GH: H, lamps, light: new THREE.Color(S.light), staff, D, apron: S.apron, walk, steam: S.steam ? bench ? new V3(FAR + IN * 1.07, ch + 0.35, flip ? -(cx + 0.3) : cx + 0.3) : new V3(cx + 0.3, ch + 0.35, cz + 0.25) : null };
}

// ---------------------------------------------------------------- light
/** Trace each vertex to the two lamps through the furniture. */
function trace(b, occ, lamps) {
  const n = b.p.length / 3, out = new Uint8Array(n * 4), shell = b.layer === 'shell', J = shell ? [[-0.09, 0], [0.09, 0.05], [0.02, -0.09], [0, 0.09]] : [[0, 0]];
  for (let i = 0; i < n; i++) {
    const nx = b.n[i * 3], ny = b.n[i * 3 + 1], nz = b.n[i * 3 + 2], x = b.p[i * 3] + nx * 0.012, y = b.p[i * 3 + 1] + ny * 0.012, z = b.p[i * 3 + 2] + nz * 0.012;
    for (let l = 0; l < lamps.length; l++) { const L = lamps[l]; let v = 0; if (nx * (L[0] - x) + ny * (L[1] - y) + nz * (L[2] - z) > -0.12) for (const [jx, jz] of J) {
        const dx = L[0] + jx - x, dy = L[1] - 0.02 - y, dz = L[2] + jz - z; let hit = false;
        for (const o of occ) { let t0 = 0, t1 = 0.93, a, c; 
          if (x > o[0] - 0.004 && x < o[3] + 0.004 && y > o[1] - 0.004 && y < o[4] + 0.004 && z > o[2] - 0.004 && z < o[5] + 0.004) continue;
          a = (o[1] - y) / dy; c = (o[4] - y) / dy; if (a > c) { const t = a; a = c; c = t; } if (a > t0) t0 = a; if (c < t1) t1 = c; if (t0 > t1) continue;
          a = (o[0] - x) / dx; c = (o[3] - x) / dx; if (a > c) { const t = a; a = c; c = t; } if (a > t0) t0 = a; if (c < t1) t1 = c; if (t0 > t1) continue;
          a = (o[2] - z) / dz; c = (o[5] - z) / dz; if (a > c) { const t = a; a = c; c = t; } if (a > t0) t0 = a; if (c < t1) t1 = c; if (t0 <= t1) { hit = true; break; } }
        if (!hit) v++; }
      out[i * 4 + (l < 2 ? l : 3)] = v / J.length * 255; }
    let up = 1; for (const o of occ) if (x > o[0] - 0.01 && x < o[3] + 0.01 && z > o[2] - 0.01 && z < o[5] + 0.04 && o[1] > y + 0.02 && o[1] < y + 0.5) up = Math.min(up, 0.35 + (o[1] - y) * 1.3); // under a shelf or tabletop
    out[i * 4 + 2] = up * 255;
  }
  return out;
}

export const ROOM_LIGHT = /* glsl */`
uniform vec4 uRA, uRB; uniform vec3 uRC; uniform vec4 uRD, uHL, uHB;
#ifdef TRI
uniform vec4 uRE; float gThird; // a third lamp, for a stairwell
#endif
// hand lamp and the shadow under its bearer, in the room's frame
vec3 roomLight(vec3 p, vec3 N, vec3 E, vec3 alb, float rough, float metal, vec2 vis, float ao, float wrap){
  vec3 dif = vec3(0.0), spe = vec3(0.0); float a2 = max(rough*rough*rough*rough, 0.002);

#ifdef TRI
  for (int i=0;i<3;i++){ vec4 l = i==0?uRA:i==1?uRB:uRE;
#else
  for (int i=0;i<2;i++){ vec4 l = i==0?uRA:uRB;
#endif
  vec3 L = l.xyz-p; float d2 = dot(L,L); L *= inversesqrt(d2); float nl = clamp((dot(N,L)+wrap)/(1.0+wrap),0.0,1.0), v = (i==0?vis.x:vis.y);
#ifdef TRI
  if (i==2) v = gThird;
#endif

    float e = l.w*v/(d2+0.30); e *= mix(1.0, 0.5, smoothstep(0.1,0.75,-L.y)); dif += nl*e; vec3 h = normalize(L+E); float nh = max(dot(N,h),0.0), q = nh*nh*(a2-1.0)+1.0; vec3 F = mix(vec3(0.04+0.6*pow(1.0-clamp(dot(E,h),0.0,1.0),5.0)), alb, metal); spe += F*min(a2/(3.14*q*q),18.0)*nl*e*0.30; }
  float fl = smoothstep(0.0,0.5,p.y), sd = smoothstep(0.0,0.45,min(p.x-0.1, uRD.x-0.1-p.x)), bk = smoothstep(0.0,0.4,p.z+uRD.z);
  float box = (N.y>0.6?1.0:mix(0.5,1.0,fl))*(abs(N.x)>0.6?1.0:mix(0.62,1.0,sd))*(N.z>0.6&&p.z<-uRD.z+0.1?1.0:mix(0.75,1.0,bk));
  vec3 amb = uRC*(0.27+0.07*N.y+0.05*N.z)*box*ao, day = vec3(0.10,0.14,0.22)*(0.35+0.65*max(N.z,0.0))*exp(p.z*0.95)*ao;
  return alb*(1.0-metal*0.8)*(uRC*dif+amb+day) + spe*uRC + metal*alb*(amb*1.5+day*2.0);
}`;
/** Seen only through its own front: keeps neighbouring rooms from showing where corners overlap. */
export const PORTAL = 'if (uRD.w<0.5) { float pz = uCam.z/(uCam.z-vL.z); float px = uCam.x+(vL.x-uCam.x)*pz; if (uCam.z<0.0 || px<0.0 || px>uRD.x) discard; }';

/** Where the player and their lamp are, for the rooms they can stand in. */
export const G_HERO = { on: false, lamp: new V3(), foot: new V3() };
export function makeShops(scene, T, list, glassPanes) {
  const mats = {}, tri = {}, uni = { uRE: { value: new THREE.Vector4() }, uRA: { value: new THREE.Vector4() }, uRB: { value: new THREE.Vector4() }, uRC: { value: new THREE.Color() }, uRD: { value: new THREE.Vector4() }, uCam: { value: new V3() }, uHL: { value: new THREE.Vector4() }, uHB: { value: new THREE.Vector4() } }, vol = Object.fromEntries(['uVolIrr', 'uVolDir', 'uVolMin', 'uVolInv', 'uLamp', 'uTime', 'uGard', 'uNight', 'uFog', 'uMoon'].map(k => [k, U[k]]));
  for (const set of [mats, tri]) for (const k of new Set(Object.values(FINISH).map(f => f[0]))) set[k] = new THREE.ShaderMaterial({ defines: set === tri ? { TRI: '' } : {},
    vertexColors: true, side: k === 'cloth' || k === 'sea' ? THREE.DoubleSide : THREE.FrontSide, toneMapped: false, uniforms: { ...vol, ...uni, map: { value: k === 'sea' ? catchMap() : T[k].map || T[k] } },
    vertexShader: `attribute vec3 aF; attribute vec4 aV; varying vec3 vL, vWP, vN, vC, vF; varying vec4 vV; varying vec2 vT; void main(){ vL=position; vN=normal; vC=color; vF=aF; vV=aV; vT=uv; vec4 w=modelMatrix*vec4(position,1.0); vWP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `${VOL_GLSL}${ROOM_LIGHT} uniform sampler2D map; uniform vec3 uCam; varying vec3 vL, vWP, vN, vC, vF; varying vec4 vV; varying vec2 vT;
      void main(){ ${PORTAL}
#ifdef TRI
      gThird = vV.w;
#endif
 vec3 N=normalize(vN); ${k === 'cloth' || k === 'sea' ? 'if(!gl_FrontFacing) N=-N;' : ''} vec3 E=normalize(uCam-vL), a=${k === 'plain' ? 'mix(texture2D(map,vT,6.0).rgb,texture2D(map,vT).rgb,vF.x>0.94?0.38:1.0)' : 'texture2D(map,vT).rgb'}*vC*${k === 'goods' ? '1.0' : k === 'plain' ? '1.25' : '1.1'}; vec3 c=roomLight(vL,N,E,a,vF.x,vF.y,vV.xy,vV.z,0.06); if (uHL.w>0.0) { vec3 h=uHL.xyz-vL; float d2=dot(h,h), n=max(dot(N,h)*inversesqrt(d2),0.0); c+=a*vec3(1.0,0.62,0.32)*n*uHL.w/(d2+0.25); if (N.y>0.6) { vec2 b=vL.xz-uHB.xy; c*=1.0-uHB.z*exp(-dot(b,b)*7.0)*smoothstep(0.16,0.02,abs(vL.y-uHB.w)); } } c+=vC*vF.z*7.0; gl_FragColor=vec4(applyAir(c,vWP),1.0); }`,
  });
  const inv = new THREE.Matrix4(), shops = [];
  for (const s of list) {
    const g = new THREE.Group(), stock = new THREE.Group(), K = s.K; g.matrixAutoUpdate = false; g.matrix.copy(s.frame); g.matrixWorldNeedsUpdate = true; g.add(stock); const back = s.frame.clone().invert(), local = new V3(); s.uni = uni; let tris = 0;
    for (const b of K.b.values()) {
      tidy(b); const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); o.setAttribute('normal', new THREE.Int8BufferAttribute(b.n.map(v => Math.round(v * 127)), 3, true)); o.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); o.setAttribute('color', new THREE.Uint8BufferAttribute(b.c.map(v => Math.min(1, v) * 255), 3, true)); o.setAttribute('aF', new THREE.Uint8BufferAttribute(b.f.map(v => v * 255), 3, true)); o.setAttribute('aV', new THREE.Uint8BufferAttribute(trace(b, K.occ, s.lamps), 4, true));
      o.setIndex(b.p.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(b.i, 1) : new THREE.Uint16BufferAttribute(b.i, 1)); const m = new THREE.Mesh(o, (s.lamps.length > 2 ? tri : mats)[b.mat]); m.name = 'room'; tris += b.i.length / 3;
      m.onBeforeRender = (r, sc, cam) => { uni.uRA.value.fromArray(s.lamps[0]); uni.uRB.value.fromArray(s.lamps[1]); if (s.lamps[2]) uni.uRE.value.fromArray(s.lamps[2]); uni.uRC.value.copy(s.light); uni.uRD.value.set(s.w, s.GH, s.D, s.inside ? 1 : 0); if ((s.walk || s.up || s.tall) && G_HERO.on) { uni.uHL.value.set(...local.copy(G_HERO.lamp).applyMatrix4(back), 0.22); local.copy(G_HERO.foot).applyMatrix4(back); uni.uHB.value.set(local.x, local.z, 0.55, s.up || s.tall ? local.y : 0); } else uni.uHL.value.w = 0; uni.uCam.value.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(back); m.material.uniformsNeedUpdate = true; };
      (b.layer === 'stock' ? stock : g).add(m);
    }
    scene.add(g); K.b.clear(); K.occ.length = 0; const c = new V3(s.w / 2, 1.4, 0).applyMatrix4(s.frame), n = new V3(0, 0, 1).transformDirection(s.frame); shops.push(Object.assign(s, { g, stock, c, n, back, local, tris, near: 0, K: null }));
  }
  /** A shop, its stair and the room over it are looked into from one another: which of the three holds the eye, and what it can see from there. */
  const sets = shops.filter(s => s.walk?.up).map(s => [s, ...shops.filter(o => o.up?.shop === s.walk)]), homes = cam => { for (const [s, stair, room] of sets) { const w = s.walk, [x, z] = toShop(w, cam.x, cam.z), y = cam.y - w.y, on = x > w.x0 - 0.05 && x < w.x1 + 0.05 && y > -0.6 && y < w.up.y + BAY.H + 0.1, high = y > w.up.y - 0.06, in3 = on && z < BAY.z + 0.02 && z > w.up.z1, in1 = on && !high && z >= BAY.z + 0.02 && z < 0.15, in2 = on && high && z >= BAY.z + 0.02 && z < w.up.z + 0.1; for (const o of [s, stair, room]) o.within = in1 || in2 || in3; s.close = in1 || in3; room.close = in2 || in3; } };
  return { list: shops, tris: shops.reduce((a, s) => a + s.tris, 0),
    /** Rooms behind the viewer's side of a wall, or far off, cost nothing. */
    update(cam, far = 46, detail = 24) { homes(cam); this.nine?.(cam, far, detail); for (const s of shops) { if (s.tall) continue; const dx = cam.x - s.c.x, dz = cam.z - s.c.z, f = dx * s.n.x + dz * s.n.z, d = Math.hypot(dx, dz); s.d = d; const L = s.walk && toShop(s.walk, cam.x, cam.z); s.inside = !!(s.up || s.walk?.up) && s.within || !!L && L[1] < 0.15 && L[1] > -s.D && L[0] > s.walk.x0 - 0.05 && L[0] < s.walk.x1 + 0.05 && Math.abs(cam.y - s.walk.y - 1.6) < 2.2; s.g.visible = s.inside && s.close !== false || !s.within && f > 0.05 && d < far && f / d > 0.04 && Math.abs(cam.y - s.c.y) < 14 && (s.up?.part !== 'stair' || d < detail); s.stock.visible = d < detail; } } };
}

// ---------------------------------------------------------------- window glass: reflections of the actual street
export function makeGlass(scene, panes, probes) {
  const out = []; for (const p of probes) { const mine = panes.filter(q => q.probe === p); if (!mine.length) continue;
    const K = new Kit(); K.tag = 0; for (const q of mine) { K.m.copy(q.frame); K.quad('plain', [q.x, q.y, q.z], [q.x + q.w, q.y, q.z], [q.x + q.w, q.y + q.h, q.z], [q.x, q.y + q.h, q.z], [0, 0, q.w, q.h]); }
    const b = [...K.b.values()][0], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); g.setIndex(b.i);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...Object.fromEntries(['uVolIrr', 'uVolDir', 'uVolMin', 'uVolInv', 'uLamp', 'uTime', 'uGard', 'uNight', 'uFog'].map(k => [k, U[k]])), cube: { value: p.rt?.texture ?? null }, uP: { value: p.pos }, uLo: { value: p.lo }, uHi: { value: p.hi } },
      vertexShader: 'varying vec3 vWP, vN; varying vec2 vT; void main(){ vT=uv; vec4 w=modelMatrix*vec4(position,1.0); vWP=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `${VOL_GLSL} uniform samplerCube cube; uniform vec3 uP,uLo,uHi; varying vec3 vWP,vN; varying vec2 vT; float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
        void main(){ vec3 V=normalize(vWP-cameraPosition), N=normalize(vN); vec2 w=vec2(vn(vT*2.1+vWP.xz)-0.5, vn(vT*1.7+9.0+vWP.xz)-0.5); N=normalize(N+(vec3(-N.z,0.0,N.x)*w.x+vec3(0,1,0)*w.y)*0.022); float c=max(-dot(V,N),0.0), F=0.055+0.945*pow(max(1.0-c,0.0),4.6); vec3 R=reflect(V,N);
          vec3 a=(uLo-vWP)/R, b=(uHi-vWP)/R, t3=max(a,b); float t=min(min(t3.x,t3.y),t3.z); vec3 d=vWP+R*max(t,0.0)-uP; vec3 r=textureCube(cube,vec3(d.x,d.y,d.z)).rgb; r=min(r,vec3(6.0));
          float e=smoothstep(0.16,0.0,vT.y)*0.5+vn(vT*vec2(9.0,5.0))*0.35+vn(vT*vec2(34.0,3.0))*0.25; float dirt=e*0.045*(0.5+vn(vT*3.0)); vec3 L=volIrr(vWP+vN*0.5).rgb*0.10+vec3(0.03,0.035,0.05); vec3 col=r*F+L*dirt; gl_FragColor=vec4(col,clamp(F*0.75+dirt,0.0,0.92)); }` }));
    m.renderOrder = 3; m.name = 'pane'; m.frustumCulled = false; scene.add(m); out.push({ m, p }); }
  return out;
}
/** Look at the street once from the middle of each place. */
export function shootProbes(renderer, scene, probes, panes, hide = []) {
  const seen = hide.map(o => o.visible); hide.forEach(o => { o.visible = false; }); panes.forEach(p => { p.m.visible = false; }); const on = U.uReflOn.value; U.uReflOn.value = 0;
  for (const p of probes) { p.rt ??= new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); const c = new THREE.CubeCamera(0.3, 70, p.rt); c.position.copy(p.pos); scene.add(c); c.update(renderer, scene); scene.remove(c); }
  for (const { m, p } of panes) { m.material.uniforms.cube.value = p.rt.texture; m.visible = true; } hide.forEach((o, i) => { o.visible = seen[i]; }); U.uReflOn.value = on;
}
export { cellUV };
