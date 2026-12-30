// The boards of Al Ma'bela on one sheet, each drawn at the shape of its own panel and squeezed into its cell, and how one is hung. What they say is in names.js; how they are painted, in ../boards.js.
import { canvas } from '../world.js';
import { lettering, parse, paint, pillar, card } from '../boards.js';
import { NAMES } from './names.js';
const COLS = 6, ROWS = 21, CARDS = 123, PILLARS = 121;
export const BOARDS = parse(NAMES);
/** which fitted-out room (see trades.js and rooms.js) suits each trade */
export const FIT = { tiles: 20, sanitary: 21, build: 22, store: 22, steel: 36, wood: 36, alu: 36, electric: 23, paint: 24, food: 25, laundry: 26, furniture: 27, kitchen: 22, parts: 28, tyres: 28, garage: 28, wash: 28, polish: 28, carparts: 28, office: 29, clinic: 29, rent: 29, hotel: 14, toys: 30, print: 31, optic: 32, gym: 33, butcher: 34, flowers: 35, tailor: 4, barber: 16, pharmacy: 7, grill: 10, bakery: 3, juice: 11, mobiles: 17, textiles: 9, spices: 13, incense: 6, books: 12, silver: 8, carpets: 19, halwa: 5, fish: 18, coffee: 37, stone: 20, doors: 36, light: 23, glass: 36, sign: 31, seat: 28, coolfix: 22, lock: 22 };
export const byKey = k => { const i = BOARDS.findIndex(s => s.key === k); if (i < 0) throw new Error('no board ' + k); return i; };
export const byTrade = t => BOARDS.flatMap((s, i) => s.trade === t ? [i] : []);
/** the sheet starts as plain colour and is painted once its fonts are here: `t.done` tells when */
export const signSheet = tier => { let G, W, H; const t = canvas(tier ? 4096 : 2560, (g, w, h) => { [G, W, H] = [g, w, h]; BOARDS.forEach((s, i) => { g.fillStyle = s.bg; g.fillRect(i % COLS * w / COLS, (i / COLS | 0) * h / ROWS, w / COLS, h / ROWS); }); }, true, false);
  t.done = lettering().then(async () => { const w = W / COLS, h = H / ROWS, cell = (i, f) => { G.save(); G.translate(i % COLS * w, (i / COLS | 0) * h); f(); G.restore(); }; let at = performance.now();
    for (let i = 0; i < COLS * ROWS; i++) { cell(i, () => { const as = (ax, W, f) => { G.save(); G.scale(W / (h * ax), 1); f(h * ax); G.restore(); }, s = BOARDS[i]; if (s) as(s.ax || 5, w, W => paint(G, W, h, s, i)); else if (i >= CARDS) for (let k = 0; k < 5; k++) { G.save(); G.translate(k * w / 5, 0); as(1, w / 5, W => card(G, W, h, (i - CARDS) * 5 + k)); G.restore(); } else if (i >= PILLARS) as(5, w, W => pillar(G, W, h, i - PILLARS)); }); if (performance.now() - at > 14) { await new Promise(r => setTimeout(r)); at = performance.now(); } } t.needsUpdate = true; }); return t; };
const cell = (i, a = 0, b = 1) => { const u = (i % COLS) / COLS, v = 1 - Math.floor(i / COLS) / ROWS, e = .0004, U = 1 / COLS, V = 1 / ROWS; return [[u + U * a + e, v - V + e], [u + U * b - e, v - V + e], [u + U * b - e, v - e], [u + U * a + e, v - e]]; };
export const signUV = i => cell(i);
const face = (b, x0, x1, y0, y1, z, [l0, r0, r1, l1]) => b.quad('sign', [x1, y0, z], [x0, y0, z], [x0, y1, z], [x1, y1, z], 0xffffff, [l0, r0, r1, l1]);
/** a shop board facing -z, x its middle: a shallow box with the printed face, sometimes leaning a touch */
export function board(b, i, x, y, z, w, h, side = 0x2b2622, tilt = 0) { const [l0, r0, r1, l1] = signUV(i), t = tilt * w / 2, d = .1;
  b.quad('sign', [x + w / 2, y + t, z - d], [x - w / 2, y - t, z - d], [x - w / 2, y + h - t, z - d], [x + w / 2, y + h + t, z - d], 0xffffff, [l0, r0, r1, l1]); b.box('plain', x - w / 2 - .02, x + w / 2 + .02, y - Math.abs(t) - .02, y + h + Math.abs(t) + .02, z - d + .004, z, side, 's'); }
/** one of fifteen window cards, and a pillar covered in stickers */
export const windowCard = (b, k, x, y, z, w, h) => face(b, x - w / 2, x + w / 2, y, y + h, z, cell(CARDS + (k / 5 | 0), k % 5 / 5, k % 5 / 5 + .2));
export const stickers = (b, k, x0, x1, y0, y1, z) => { const [a, c, d, e] = cell(PILLARS + k); b.quad('sign', [x1, y0, z], [x0, y0, z], [x0, y1, z], [x1, y1, z], 0xffffff, [e, a, d, c].map((_, i) => [a, e, d, c][i])); };
