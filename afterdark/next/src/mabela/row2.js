// The next shops along Halban Street, both sides: Al Rokn's long low showroom, the pale block with Glass Solutions, Golden and Pearl & Coral with their tiles out on the turf, the paint shop on its corner, and the Sanad office.
// Each named front was drawn afresh from visitors' photographs of it. Widths come from the map outline, heights are judged against doors. Fronts nobody photographed carry no name: a shutter, a blank board.
import * as THREE from 'three';
import { place } from '../build.js';
import { fill } from './lettering.js';
import { rng } from '../build-rng.js';
import { D as K, stick, lay } from '../decals.js';
import { ac } from '../fittings.js';
import { lettering, line } from '../boards.js';
import { canvas } from '../world.js';
import { design, pierced, shade, roller } from './houses.js';
import { SHOPS, DOUBLE, DOORS, SHOW_STAIRS } from './halban.js';
import { NAMED } from './real.js';
import { turf, steps } from './outside.js';
import { own, draw, printer, sheetMaterials, glass, plate, rod, sub, rows, slab, STONES } from './row.js';
const PI = Math.PI;

/* ---- the painted sheet: each part [x, y, w, h] on 2048 by 1024 ---- */
const S = {
  rkL: [0, 0, 930, 202], rkC: [936, 0, 258, 202], rkR: [1200, 0, 842, 202],
  glass: [0, 210, 510, 195], pearl: [516, 210, 418, 200], golden: [942, 210, 442, 200],
  sanad: [1390, 210, 450, 200], open: [1848, 210, 194, 78], galax: [1848, 296, 190, 55],
  showroom: [1848, 358, 194, 48], jaz: [0, 418, 760, 150], marble: [768, 418, 334, 150],
  zerah: [1110, 418, 350, 150], sawafi: [1468, 418, 572, 150],
  natural: [0, 578, 426, 180], ceramic: [434, 578, 426, 180], decor: [868, 578, 426, 180],
  sama: [1302, 578, 736, 180], interlock: [0, 766, 708, 155], topkapi: [716, 766, 710, 155],
  pattern: [1434, 766, 606, 122], batra: [1434, 896, 606, 120], sticker: [0, 930, 412, 86],
  blade: [420, 930, 318, 86], darabzin: [746, 930, 680, 90]
};
const SLATE = '#363a40', GROUND = { rkL: SLATE, rkC: SLATE, rkR: SLATE, pattern: '#3a3b3d', batra: '#54514c', glass: '#2146a6', pearl: '#0e110f', golden: '#241a1b', sanad: '#e9e7df', jaz: '#17181b', marble: '#23283a', zerah: '#37383b', sawafi: '#101114',
  natural: '#e3ded0', ceramic: '#161919', decor: '#d8d8d4', sama: '#eae9e4',
  interlock: '#d2d3cf', topkapi: '#393a3e', blade: '#2146a6', darabzin: '#35373b' };
const W1 = '#eef0f2', OR = '#e8862a', YE = '#f2bf22', GR = '#35cf45', two = (g, w, h, a, e, c) => { line(g, a, 'sK', w * .74, h * .5, w * .44, h * .6, c); line(g, e, 'sO', w * .27, h * .5, w * .46, h * .52, c); };
/** the same, drawn wider than the type was cut */
export const wide = (g, t, f, x, y, w, h, c, k) => { g.save(); g.translate(x, y); g.scale(k, 1); line(g, t, f, 0, 0, w / k, h, c); g.restore(); };
const LETTERS = {
  rkL(g, w, h) { wide(g, 'AL-ROKN AL-KHAMES', 'sD', w * .445, h * .4, w * .86, h * .37, OR, 1.45); wide(g, 'L.L.C', 'sD', w * .945, h * .47, w * .09, h * .15, W1, 1.4); wide(g, 'WINDOWS  DOORS  HANDRAILS  KITCHENS  WARDROBES', 'sD', w * .495, h * .77, w * .97, h * .19, W1, 1.4); },
  // our own plain house over three letters drawn by hand
  rkC(g, w, h) { const P = (c, k, ...p) => { g.strokeStyle = c; g.lineWidth = h * k; g.lineJoin = g.lineCap = 'round'; g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](w * x, h * y)); g.stroke(); }; P(OR, .03, [.03, .46], [.5, .14], [.97, .46]); P(OR, .03, [.63, .2], [.63, .13], [.75, .13], [.75, .28]); P(W1, .018, [.2, .4], [.2, .8]); P(W1, .018, [.8, .4], [.8, .8]); P(W1, .035, [.29, .84], [.31, .5], [.41, .52], [.41, .62], [.31, .68], [.44, .85]); P(OR, .035, [.47, .8], [.53, .46], [.6, .8]); P(OR, .03, [.48, .69], [.59, .68]); P(W1, .035, [.65, .46], [.64, .82]); P(W1, .035, [.77, .5], [.65, .65], [.78, .8]); },
  rkR(g, w, h) { wide(g, 'الركن الخامس', 'sG', w * .58, h * .37, w * .8, h * .5, OR, 1.35); wide(g, 'ش.م.م', 'sG', w * .085, h * .46, w * .12, h * .18, W1, 1.2); wide(g, 'نوافذ    أبواب    سلالم    مطابخ    خزائن ملابس', 'sK', w * .5, h * .77, w * .98, h * .22, W1, 1.25); },
  glass(g, w, h) { const o = { soft: 'rgba(0,0,20,.55)' }; line(g, 'GLASS', 'sA', w * .355, h * .33, w * .4, h * .41, W1, { ...o, sp: .03 }); line(g, 'SOLUTIONS', 'sA', w * .5, h * .75, w * .69, h * .41, W1, { ...o, sp: .03 }); g.fillStyle = W1; g.fillRect(w * .58, h * .13, w * .255, h * .4); g.save(); g.globalAlpha = 1; for (const [t, y] of [['حلول', .24], ['الزجاج', .41]]) line(g, t, 'sG', w * .707, h * y, w * .21, h * .19, '#2146a6'); g.restore(); },
  pearl(g, w, h) { line(g, 'اللؤلؤ و المرجان', 'sG', w * .59, h * .27, w * .7, h * .38, GR); line(g, 'للاستثمار ش ش و', 'sK', w * .115, h * .17, w * .18, h * .1, GR); line(g, 'للرخام - الجرانيت - السيراميك - البلاط', 'sG', w * .5, h * .625, w * .92, h * .2, W1); line(g, 'MARBLE GRANITE CERAMIC TILES', 'sO', w * .5, h * .86, w * .92, h * .19, W1); },
  golden(g, w, h) { line(g, 'مشاريع', 'sG', w * .9, h * .11, w * .15, h * .15, YE); line(g, 'مجرة الأنوار الذهبية', 'sL', w * .46, h * .26, w * .66, h * .29, YE); line(g, 'للرخام و الجرانيت و الكوارتز و الأحجار', 'sL', w * .5, h * .57, w * .95, h * .29, YE); line(g, 'MARBLE, GRANITE, QUARTZ, STONES', 'sA', w * .5, h * .855, w * .8, h * .15, W1); },
  sanad(g, w, h) { fill(g, 'مركز سند للخدمات', 'sG', w * .625, h * .24, w * .68, h * .27, '#1f2426'); fill(g, 'Sanad Services Center', 'sO', w * .625, h * .52, w * .68, h * .19, '#1f2426'); for (const [t, f, x, l] of [['ANWAR AL AGNIHA TRAD.', 'sO', .345, .33], ['انوار الاجنحة للتجارة', 'sK', .78, .31]]) { g.fillStyle = W1; g.fillRect(w * (x - l / 2), h * .71, w * l, h * .115); line(g, t, f, w * x, h * .768, w * l * .92, h * .085, '#24262b'); }
    // slanted panes of colour, simply laid out
    for (const [x, y, l, s, c] of [[.03, .12, .3, 1, '#8c7da8'], [.03, .42, .34, -1, '#6f86ad'], [.085, .1, .3, -1, '#d9b8a4'], [.085, .4, .3, 1, '#c79a8c'], [.14, .13, .2, 1, '#e8d94a'], [.13, .6, .16, -1, '#e8d94a']]) { g.fillStyle = c; g.beginPath(); const k = w * .05, d = w * .035 * s; g.moveTo(w * x, h * y); g.lineTo(w * x + k, h * y); g.lineTo(w * x + k + d, h * (y + l)); g.lineTo(w * x + d, h * (y + l)); g.fill(); } },
  jaz(g, w, h) { fill(g, 'دهانات الجزيرة', 'sG', w * .5, h * .5, w * .98, h * .94, '#f6fffa'); },
  marble(g, w, h) { g.fillStyle = '#c3202c'; g.beginPath(); g.roundRect(w * .2, h * .06, w * .6, h * .22, h * .1); g.fill(); line(g, 'سيراميك  CERAMIC', 'sG', w * .5, h * .17, w * .54, h * .15, W1); line(g, 'رخام', 'sG', w * .5, h * .46, w * .6, h * .32, W1); line(g, 'MARBLE', 'sA', w * .5, h * .8, w * .74, h * .28, W1); },
  pattern(g, w, h) { two(g, w, h, 'باترن سراميك', 'pattern ceramic', '#ece9e2'); }, batra(g, w, h) { line(g, 'BATRA.STONES', 'sO', w / 2, h / 2, w * .8, h * .56, '#ece8dd', { sp: .05 }); }, zerah(g, w, h) {
    const white = '#f4f2eb', green = '#95cf34';
    fill(g, 'زيرا', 'sG', w * .76, h * .47, w * .21, h * .31, green);
    fill(g, 'للمطابخ', 'sG', w * .38, h * .47, w * .46, h * .28, white);
    fill(g, 'ZERAH', 'sO', w * .29, h * .795, w * .345, h * .19, green);
    fill(g, 'KITCHEN', 'sO', w * .692, h * .795, w * .413, h * .19, white);
  },
  natural(g, w, h) {
    const red = '#b53736';
    fill(g, 'بيع وتركيب', 'sG', w * .5, h * .23, w * .49, h * .29, red);
    fill(g, 'البلاط و الرخام الطبيعي', 'sG', w * .5, h * .57, w * .92, h * .28, red);
    fill(g, 'SALE OF TILES & NATURAL MARBLE', 'sO', w * .5, h * .86, w * .85, h * .105, red);
  },
  ceramic(g, w, h) {
    fill(g, 'بيع بلاط سيراميك', 'sG', w * .5, h * .39, w * .89, h * .44, '#68bc4d');
    fill(g, 'SALE OF CERAMIC TILES', 'sO', w * .5, h * .79, w * .86, h * .18, '#70ca56');
  },
  decor(g, w, h) {
    fill(g, 'تصميم الديكور الداخلي', 'sG', w * .5, h * .38, w * .91, h * .41, '#862329');
    fill(g, 'DESIGN ACTIVITIES OF INTERIOR DECORATION', 'sO', w * .5, h * .79, w * .95, h * .16, '#852125');
  },
  sawafi(g, w, h) {
    fill(g, 'الصوافي للأعمال والخدمات ش ش و', 'sK', w * .753, h * .105, w * .43, h * .085, W1);
    fill(g, 'تركيب الألواح الزجاجية', 'sG', w * .5, h * .39, w * .94, h * .375, W1);
    // The December 2026 board actually reads "MIRROS".
    fill(g, 'INSTALLATION OF GLASS MIRROS', 'sO', w * .5, h * .789, w * .955, h * .226, '#efb951');
  },
  sama(g, w, h) {
    const blue = '#2257a5';
    fill(g, 'SAMA BAHAR AL ARAB TRAD.', 'sO', w * .15, h * .11, w * .245, h * .077, blue);
    fill(g, 'بيع السيراميك والرخام والبلاط', 'sG', w * .5, h * .376, w * .88, h * .36, blue);
    fill(g, 'TILES & MARBLE', 'sA', w * .5, h * .786, w * .65, h * .235, blue);
  },
  interlock(g, w, h) {
    fill(g, 'تجارة السيراميك', 'sG', w * .5, h * .348, w * .62, h * .46, '#137849');
    fill(g, 'SALE OF CERAMIC INTERLOCK & ROOF TILES', 'sA', w * .5, h * .79, w * .93, h * .185, '#b43030');
  },
  topkapi(g, w, h) {
    fill(g, 'توبكابي سراي أبواب تركي', 'sG', w * .5, h * .34, w * .83, h * .42, '#ecb934');
    fill(g, 'TOPKAPI SARAY TURKISH DOORS', 'sA', w * .5, h * .766, w * .94, h * .227, '#eb3433');
  },
  darabzin(g, w, h) {
    const gold = '#cfaa61';
    fill(g, 'Darabzin', 'Georgia', w * .222, h * .33, w * .34, h * .32, W1);
    fill(g, 'Integrated Projects L.L.C', 'Georgia', w * .222, h * .63, w * .36, h * .14, W1);
    fill(g, 'درابزين', 'sG', w * .785, h * .285, w * .25, h * .36, W1);
    fill(g, 'للمشاريع المتكاملة', 'sK', w * .785, h * .6, w * .29, h * .17, W1);
    fill(g, 'تصميم وتنفيذ أعمال الألمنيوم والحديد والخشب', 'sK', w * .5, h * .86, w * .65, h * .158, gold);
    g.save(); g.translate(w * .5, h * .426); g.scale(w * .058, h * .26);
    g.strokeStyle = gold; g.lineWidth = .095;
    for (const t of [-1, 1]) {
      g.beginPath(); g.moveTo(0, -1); g.lineTo(t, 0); g.lineTo(0, 1);
      g.lineTo(t * .45, 0); g.closePath(); g.stroke();
    }
    g.restore();
  },
  blade(g, w, h) {
    fill(g, 'GLASS', 'sA', w * .5, h * .285, w * .61, h * .3, W1);
    fill(g, 'SOLUTIONS', 'sA', w * .5, h * .71, w * .89, h * .3, W1);
  },
  showroom(g, w, h) { fill(g, 'GLASS SHOWROOM', 'sA', w * .5, h * .5, w * .94, h * .78, '#e9ae4c'); },
  sticker(g, w, h) { fill(g, 'Golden Galaxy', 'sA', w * .5, h * .5, w * .95, h * .8, '#d32d29'); }
};
const STUCK = {
  open(g, w, h) { g.fillStyle = '#0c1210'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2fae62'; g.lineWidth = 5; g.setLineDash([5, 6]); g.strokeRect(7, 7, w - 14, h - 14); g.setLineDash([]); line(g, 'OPEN', 'sO', w / 2, h / 2, w * .7, h * .55, '#e8553c'); },
  galax(g, w, h) { g.fillStyle = '#0a0b0d'; g.fillRect(0, 0, w, h); line(g, '___Galax', 'sO', w * .72, h * .5, w * .5, h * .56, W1); }
};
/** a painted sheet and the tools that use it: its two materials, flat print, raised letters, and a whole board */
const pause = ms => new Promise(f => setTimeout(f, ms));
/** once the player can move (or after half a minute, whatever happens) */
const started = async () => { await lettering(); for (let i = 0; i < 300 && !(globalThis.__p1?.stat.control > 0); i++) await pause(100); };
/** rows paint their lettering one after another, a few boards at a time, so opening the place does not wait for them */
let turn = Promise.resolve();
export function kit(S, GROUND, LETTERS, STUCK, name, q = 1) { // q: a smaller sheet for a stretch with little to read
  const sheet = tier => { let G; const k = (tier ? 1 : .5) * q; const t = canvas(2048 * k, g => { G = g; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, 2048, 1024); g.globalAlpha = .5; for (const n in GROUND) { g.fillStyle = GROUND[n]; g.fillRect(...S[n]); } g.globalAlpha = 1; }, true, false, 1024 * k);
    t.anisotropy = 8; t.done = turn = turn.then(started).then(async () => { G.setTransform(k, 0, 0, k, 0, 0); let i = 0; for (const [n, f] of Object.entries({ ...(NAMED ? LETTERS : {}), ...STUCK })) { if (++i % 6 === 0) await pause(12); const [x, y, w, h] = S[n]; G.save(); G.beginPath(); G.rect(x, y, w, h); G.clip(); G.translate(x, y); f(G, w, h); G.restore(); } t.needsUpdate = true; }); return t; };
  const print = printer(S, 2048, 1024), up = name + 'up', raised = (b, n, xl, xr, y0, y1, z, off = .04) => { if (!NAMED) return; for (let i = 0; i < 5; i++) print(b, up + '+', n, xl, xr, y0, y1, z - off * i / 5, i < 2 ? 0x242424 : 0x5c5a58); print(b, up, n, xl, xr, y0, y1, z - off); };
  /** a board standing out from the wall with its lettering on the front */
  const sign = (b, n, x0, x1, y0, y1, d, c, far, o = {}) => { b.box(far ? 'wall' : 'board', x0, x1, y0, y1, -d, 0, c, o.wrap ? '' : 's'); const i = o.in || 0, a = x1 - i, e = x0 + i; far ? print(b, name, n, a, e, y0 + .02, y1 - .02, -d - .015) : raised(b, n, a, e, y0 + .02, y1 - .02, -d - .004, o.off); };
  return { materials: W => sheetMaterials(W, sheet(W.tier), name), print, raised, sign };
}
const { materials: nextMaterials, print, raised, sign } = kit(S, GROUND, LETTERS, STUCK, 'next');
export { nextMaterials };

/* ---- pieces ---- */
/** round lamps let into the underside of a board */
export const spots = (b, xs, y, z) => { for (const x of xs) { b.geo('metal', new THREE.CylinderGeometry(.11, .11, .02, 14), 0xd8dad8, place(x, y - .006, z)); b.geo('glow', new THREE.CircleGeometry(.08, 14).rotateX(PI / 2), 0xffffff, place(x, y - .02, z)); } };
/** a window in the wall: frame, bars nx across and ny up, a moulding round it if asked */
export function pane(b, h, i, far) { const { x0, x1, y0, y1, d = .16, f = 0xe9e8e3, nx = 2, ny = 1, mould, lit } = h; if (far) { b.pane(x0, x1, y0, y1, -.03, lit ? 1 : 0, i * 7); return; } const z = d - .02; b.pane(x0, x1, y0, y1, z, lit ? 1 : 0, i * 7 + 3); const B = (a, e, p, q, k) => b.box('plain', a, e, p, q, z - k, z - .002, f, 's'), t = .055; B(x0, x0 + t, y0, y1, .05); B(x1 - t, x1, y0, y1, .05); B(x0, x1, y0, y0 + t, .05); B(x0, x1, y1 - t, y1, .05); for (let k = 1; k < nx; k++) { const x = x0 + (x1 - x0) * k / nx, w = nx > 3 ? .018 : .03; B(x - w, x + w, y0, y1, .045); } for (let k = 1; k < ny; k++) { const y = y0 + (y1 - y0) * k / ny; B(x0, x1, y - .018, y + .018, .045); }
  if (mould) for (const [a, e, p, q, o] of [[x0 - .14, x0, y0 - .14, y1 + .14, .07], [x1, x1 + .14, y0 - .14, y1 + .14, .07], [x0, x1, y1, y1 + .14, .07], [x0, x1, y0 - .14, y0, .07], [x0 - .2, x1 + .2, y1 + .14, y1 + .22, .13], [x0 - .2, x1 + .2, y0 - .22, y0 - .14, .13]]) b.box('render', a, e, p, q, -o, 0, mould, 's'); }
/** the whole wall with its openings, then the parapet's back */
export function wall(b, L, len, W, col, far) { const Q = design(L), H = L.h; if (far) { b.face('wall', 0, len, 0, H, 0, col); W.forEach((h, i) => { if (!h.shop) pane(b, h, i, 1); }); } else { pierced(b, 0, len, 0, H, W.map(h => h.shop ? { ...h, d: 0 } : { d: .16, ...h }), 'render', col); W.forEach((h, i) => { if (!h.shop) pane(b, h, i); }); } b.quad('wall', [0, H - Q.par, .18], [len, H - Q.par, .18], [len, H, .18], [0, H, .18], shade(col, .94)); b.box(far ? 'wall' : 'render', -.02, len + .02, H - .02, H + .06, -.06, .22, shade(col, 1.03), ''); }
export const cut = (x0, x1, y0, y1) => ({ x0, x1, y0, y1, shop: 1 });
/** a front we have no photograph of: a drawn shutter or plain dark glass under a board with nothing on it */
export function unseen(b, x0, x1, Y, k, c, far, r) { if (k) b.box(far ? 'wall' : 'board', x0 - .1, x1 + .1, Y, Y + 1.0, -.22, 0, c, 's'); if (far) { b.face(k === 1 ? 'wall' : 'dark', x0, x1, 0, Y, -.03, k === 1 ? 0xb9bab5 : 0x2b3032); return; } if (k === 1) { roller(b, x0, x1, 0, Y, .1, r.pick([0xc4c3bc, 0xb3b6b5, 0xcac4b4])); b.box('metal', x0 - .06, x1 + .06, Y - .02, Y + .32, -.3, 0, 0xbdbbb2, 's'); for (const [a, e] of [[x0, x0 + .001], [x1, x1 + .001]]) b.box('render', a, e, 0, Y, 0, .1, 0xa8a499, 'tbns'); } else { b.pane(x0, x1, .1, Y, -.012, 0, 30); b.box('stone', x0, x1, 0, .1, -.05, 0, 0x6d6c68, 'bs'); const n = Math.max(2, Math.round((x1 - x0) / 1.2)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; b.box('metal', x - .03, x + .03, .1, Y, -.06, 0, 0x55595b, 's'); } for (const y of [.1, 2.3, Y - .06]) b.box('metal', x0, x1, y, y + .06, -.06, 0, 0x55595b, 's'); } }
/** what the shop has in tiles, laid out on plastic turf: two or three wide, each a different one */
export function laid(b, x0, x1, d, n, s, r) { turf(b, x0, x1, -d, -.05, r); const w = .74, g = .05, m = (x0 + x1) / 2 + s; for (let j = 0, z = -.38; z - .56 > -d; j++, z -= .6) for (let i = 0; i < n; i++) { if (r() < .08) continue; const x = m + (i - n / 2 + .5) * (w + g), c = r.pick([0xe4e0d6, 0xd9cdb8, 0xb9bab8, 0xcfc4b0, 0x9c9d9b, 0xe9e6de, 0xc9a98c]); sub(b, place(x, 0, z - .28, r.r(-.015, .015)), () => { b.box('tile', -w / 2, w / 2, .018, .038, -.275, .275, shade(c, r.r(.94, 1.05)), 'b'); const p = r(); if (p < .22) for (let k = 0; k < 14; k++) { const u = r.r(-.32, .3), v = r.r(-.24, .22), q = r.r(.015, .04); b.box('tile~', u, u + q, .038, .0395, v, v + q * r.r(.6, 1.4), r.pick([0x8f8c86, 0x6f6a64, 0xb7a58c]), 'bnsew'); } else if (p < .4) for (let k = 0; k < 4; k++) { const u = r.r(-.3, .1), v = r.r(-.2, .15); rod(b, 'tile~', [u, .0385, v], [u + r.r(.12, .3), .0385, v + r.r(-.1, .1)], .003, 0x8a8785, 3); } else if (p < .52) for (let k = -2; k < 3; k++) for (let l = -1; l < 2; l++) if ((k + l) & 1) b.box('tile~', k * .145 - .07, k * .145 + .07, .038, .0395, l * .18 - .09, l * .18 + .09, shade(c, .74), 'bnsew'); }); } }
/** slabs on edge leaning on a pier */
export const lean = (b, x, z, n, h, a, r) => { for (let i = 0; i < n; i++) slab(b, x + r.r(-.05, .05), z - i * .075, r.r(.62, .8), h * r.r(.8, 1.08), .13 + i * .012, r.pick([0xe4e0d8, 0xb9a88e, 0x3d4240, 0x8e8c88, 0xd4c5ad, 0x5c615e]), a + r.r(-.05, .05)); };

/* ---- 11: Al Rokn, one long board over a cream front, five steps up ---- */
const FL = .82;
function rokn(b, L, len, far) { const H = L.h, C = 0xc3b397, y0 = 3.96, y1 = 5.98, d = .72, r = rng(11), m = far ? 'wall' : 'render', X = [[20.55, 16.88, 3.62], [13.68, 11.2, 3.66], [9.75, 7.4, 3.66]], win = { x0: .92, x1: 4.43, y0: 2.45, y1: 3.68, d: .1, nx: 3, f: 0xeceae4 };
  wall(b, L, len, [...X.map(([a, e, y]) => cut(e, a, FL, y)), win], C, far); const x0 = -.95, x1 = len + .95; b.box(far ? 'wall' : 'board', x0, x1, y0, y1, -d, .05, 0x363a40, ''); { const Z = -d - .004, f = (n, a, e) => far ? print(b, 'next', n, a, e, y0 + .01, y1 - .01, Z - .012) : raised(b, n, a, e, y0 + .01, y1 - .01, Z, .05); f('rkL', x1 - .35, 13.35); f('rkC', 12.5, 9.95); f('rkR', 8.9, -.15); }
  sub(b, place(0, FL, 0), () => { glass(b, 16.88, 20.55, 3.62 - FL, 'rokn', { n: 3, dw: .6, door: 17.5, look: 12, far }); glass(b, 11.2, 13.68, 3.66 - FL, 'rokn', { n: 3, dw: .72, far, door: 12.0, look: 30 }); glass(b, 7.4, 9.75, 3.66 - FL, 'rokn', { n: 3, dw: .72, door: 8.6, look: 44, far }); });
  // the portal: its wall stands forward, a flat arch between two thin columns
  const P = -.3, a0 = 6.86, a1 = 14.2, N = far ? 6 : 18, arch = t => 3.5 + .4 * Math.sin(PI * t) ** .8; for (let i = 0; i < N; i++) { const t = i / N, u = (i + 1) / N, p = 7.25 + 6.55 * t, q = 7.25 + 6.55 * u; b.quad(m, [q, arch(u), P], [p, arch(t), P], [p, y0, P], [q, y0, P], shade(C, 1.06)); b.quad(m, [p, arch(t), P], [q, arch(u), P], [q, arch(u), 0], [p, arch(t), 0], shade(C, .85)); } for (const [a, e] of [[a0, 7.25], [13.8, a1]]) b.box(m, a, e, 3.42, y0, P, 0, shade(C, 1.06), 's');
  for (const x of [7.05, 14.0]) { b.cyl('stone', x, FL, -.2, .1, .085, 2.45, far ? 6 : 14, 0xd0c1a6); if (!far) { b.box('stone', x - .14, x + .14, FL, FL + .14, -.34, -.06, 0xc7b89c, ''); b.cyl('stone', x, FL + 2.4, -.2, .09, .14, .1, 14, 0xd6c8ae); } b.box(m, x - .17, x + .17, FL + 2.5, 3.43, -.36, 0, 0xd0c1a6, 's'); }
  for (const [a, e] of [[14.4, 15.36], [5.6, 6.66]]) { b.box('wall', a, e, FL, y0, -.05, 0, 0x8d8069, 's'); screen(b, a, e, FL, y0, far); }
  b.box('wall', 9.95, 11.0, FL + .12, FL + 1.35, -.03, 0, 0x55585c, 's'); terrace(b, len, C, r, far); if (far) return;
  plate(b, 10.45, FL + 1.55, 0); for (const [x, y] of [[20.7, 3.72], [16.6, 3.74], [4.8, 3.78], [.7, 3.8]]) { b.box('plain', x - .05, x + .05, y, y + .12, -.09, 0, 0xd9d6cd, 's'); b.geo('metal', new THREE.SphereGeometry(.07, 8, 6), 0x34322e, place(x, y - .02, -.14)); } rod(b, 'plain~', [20.7, 3.88, -.02], [21.5, 3.7, -.02], .008, 0x2a2826); rod(b, 'plain~', [.7, 3.9, -.02], [.2, 3.62, -.02], .008, 0x2a2826);
  // the door in the window: a pointed arch in dark steel with curls, to show what they make
  { const z = -.03, k = 0xb9bdba, c = 18.75, w = .72, y = FL; for (const s of [-1, 1]) { rod(b, 'metal', [c + s * w, y + .1, z], [c + s * w, y + 1.75, z], .022, k, 6); let p = [c + s * w, y + 1.75, z]; for (let i = 1; i <= 8; i++) { const t = i / 8, q = [c + s * w * Math.cos(t * PI / 2) ** .8, y + 1.75 + .85 * Math.sin(t * PI / 2) ** 1.15, z]; rod(b, 'metal', p, q, .022, k, 6); p = q; } for (const u of [.24, .48]) rod(b, 'metal+', [c + s * u, y + .2, z], [c + s * u, y + 2.05, z], .011, k, 4); } rod(b, 'metal', [c - w, y + 1.75, z], [c + w, y + 1.75, z], .016, k); rod(b, 'metal', [c, y + .1, z], [c, y + 2.55, z], .016, k); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) b.geo('metal+', new THREE.TorusGeometry(.13, .01, 4, 12, 4.6), k, place(c + s * .22, y + .5 + i * .4, z, s > 0 ? 0 : PI)); }
  for (const [x, w] of [[12.4, .24], [8.9, .22], [13.1, .2], [8.1, .2], [19.9, .24]]) b.box('plain~', x - w / 2, x + w / 2, FL + 2.0, FL + 2.12, -.026, -.022, 0xe9e9e4, 's'); }
/** cut tracery: a net of eight-pointed stars in pale stone over shadow */
function screen(b, x0, x1, y0, y1, far, c = 0xcdbfa3) { if (far) return; const n = 3, s = (x1 - x0) / n, z = -.085, t = .016, w = x1 - x0; for (const [a, e, p, q] of [[x0, x0 + .05, y0, y1], [x1 - .05, x1, y0, y1], [x0, x1, y0, y0 + .05], [x0, x1, y1 - .05, y1]]) b.box('stone', a, e, p, q, -.1, 0, c, 's'); const bar = (a, p, e, q) => { const l = Math.hypot(e - a, q - p), u = (e - a) / l * t, v = (q - p) / l * t; b.quad('stone+', [e + v, q - u, z], [a + v, p - u, z], [a - v, p + u, z], [e - v, q + u, z], c); }; void w;
  for (let j = 0; y0 + j * s < y1 - .02; j++) for (let i = 0; i < n; i++) { const X = x0 + (i + .5) * s, Y = Math.min(y0 + (j + .5) * s, y1), R = s * .36; const p = k => [X + Math.cos(k * PI / 4 + PI / 8) * R, Math.min(y1, Y + Math.sin(k * PI / 4 + PI / 8) * R)]; for (let k = 0; k < 8; k++) bar(...p(k), ...p(k + 3)); if (j) bar(X + s * .5, Y, X + s * .33, Y); bar(X, Y + s * .33, X, Math.min(y1, Y + s * .67)); if (i < n - 1) bar(X + s * .33, Y, X + s * .67, Y); } }
/** the raised walk, its steel rails, the ramp down at one end and the steps in the middle */
function terrace(b, len, C, r, far) { const a = 7.6, e = 12.8, z = -1.35, D = 2.75, T = 0xb2b6b8, m = far ? 'wall' : 'render', W = shade(C, .97); b.box(m, e, len, 0, FL, z, 0, W, 'bs'); b.box(m, 5.4, a, 0, FL, z, 0, W, 'bs'); b.box('stone', a, e, 0, FL, z, 0, 0x9c978d, 'bs'); b.quad(m, [5.4, 0, z], [.3, 0, z], [.3, .06, z], [5.4, FL, z], W); b.quad('stone', [.3, .06, 0], [5.4, FL, 0], [5.4, FL, z], [.3, .06, z], 0x9f988b);
  if (far) { b.box('stone', a, e, 0, .4, -D, z, 0x94918a, 'bs'); return; } b.box('stone', e, len, FL - .001, FL + .012, z - .02, 0, 0x9f988b, 'b'); b.box('stone', 5.4, a, FL - .001, FL + .012, z - .02, 0, 0x9f988b, 'b'); sub(b, place(0, 0, z), () => steps(b, a, e, D + z, FL - .16, 4, 'stone', 0x96938c, r));
  const rail = pts => { for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], l = Math.hypot(q[0] - p[0], q[2] - p[2]), n = Math.max(1, Math.round(l / 1.35)); for (let k = i > 1 ? 1 : 0; k <= n; k++) { const f = k / n, x = p[0] + (q[0] - p[0]) * f, y = p[1] + (q[1] - p[1]) * f, w = p[2] + (q[2] - p[2]) * f; rod(b, 'metal', [x, y, w], [x, y + .95, w], .024, T, 8); } for (const h of [.25, .43, .61, .79, .95]) rod(b, h > .9 ? 'metal' : 'metal+', [p[0], p[1] + h, p[2]], [q[0], q[1] + h, q[2]], h > .9 ? .026 : .011, T, h > .9 ? 8 : 5); } };
  const y = z + .06; rail([[len, FL, y], [e, FL, y], [e, .06, -D + .12]]); rail([[.35, .06, y], [5.4, FL, y], [a, FL, y], [a, .06, -D + .12]]); rail([[len, FL, -.1], [len, FL, y]]);
  // a grey bin by the steps
  b.cyl('plain', 13.25, 0, -1.72, .17, .21, .62, 12, 0x8d8f8e); b.cyl('plain', 13.25, .62, -1.72, .23, .2, .1, 12, 0x797b7a); for (let x = 1; x < len - 2; x += 4) { stick(b, K.drift, x, x + 3.6, 0, .4, z - .006); lay(b, K.drift, x + 2, .014, z - .4, 3.6, .8, 0); } }

/* ---- 8: the pale block between two dark grey string courses ---- */
const PALE = 0xdad9ce, BAND = 0x5a5e64;
const course = (b, x0, x1, y, far) => { const m = far ? 'wall' : 'render'; b.box(m, x0 - .16, x1 + .16, y, y + .34, -.16, 0, BAND, 's'); b.box(m, x0 - .3, x1 + .3, y + .34, y + .48, -.3, 0, shade(BAND, 1.12), 's'); };
const pairs = (xs, H) => xs.flatMap((x, i) => [[5.62, 7.25], [9.0, 10.6]].map(([p, q], j) => ({ x0: x - .55, x1: x + .55, y0: p, y1: q, d: .26, nx: 2, lit: (i * 3 + j) % 7 === 2 }))).filter(h => h.y1 < H - .8);
// Two small central lights sit lower in the projecting, banded Glass Solutions block.
function glassWindows() {
  return [5.64, 8.96].flatMap((y, j) => [2.1, 6.38, 10.04, 12.05, 15.68, 19.99].map((x, i) => {
    const small = i === 2 || i === 3, dx = small ? .415 : .766;
    return { x0: x - dx, x1: x + dx, y0: y + (small ? .33 : 0), y1: y + (small ? 1.21 : 1.61),
      d: .21, nx: small ? 2 : 3, ny: small ? 1 : 3, mould: 0x758087, f: 0xeceee9, lit: i === 1 && j === 1 };
  }));
}

function glassTrim(b, len, far) {
  const m = far ? 'wall' : 'render';
  for (const x of [.12, 4.02, 8.37, 13.68, 18.04, len - .54]) {
    b.box(m, x, x + .42, 4.77, 11.6, -.085, .02, 0xb0b1ac, 's');
    if (!far) for (let i = 0; i < 18; i++) {
      const y = 4.89 + i * .362;
      b.box(m, x - .062, x + .482, y, y + .316, -.164, -.07, i % 2 ? 0xd6d5cd : 0xc4c6bf, 's');
    }
  }
  b.box(m, 0, len, 4.61, 4.79, -.19, 0, BAND, 's');
  if (far) return;
  for (const y of [4.9, 5.47]) b.box('metal', 5.03, 5.09, y, y + .055, -1.28, -.04, 0x45474a, '');
  for (const side of [-1, 1]) {
    sub(b, place(5.06, 0, -.96, side * PI / 2), () => sign(b, 'blade', -.57, .57, 4.84, 5.58, .063, 0x2146a6, false, { wrap: true, off: .01 }));
  }
}

// The five black sample boards are seen in an August 2026 interior photo.
// The spacing and colours within each mosaic are approximations.
function patternWindow(b, r) {
  const ink = 0x1b1e1f;
  b.box('tile', 15.2, 21.4, .02, .13, -.06, 3.04, 0xc1bfba, '');
  b.box('plain', 15.2, 21.4, 2.98, 3.06, -.04, 3.04, 0xbdbeb6, '');
  for (const x of [15.2, 21.38]) b.box('plain', x, x + .03, .1, 2.98, 0, 3, 0xcbc9c4, '');
  b.face('plain', 15.2, 21.4, .1, 3, 2.96, 0x575854);
  b.face('front', 15.2, 21.4, .12, 3, -.012);
  for (const x of [15.22, 16, 16.78, 17.56, 18.84, 20.12, 21.38]) {
    b.box('metal', x - .017, x + .017, .1, 3, -.045, 0, 0x999d9b, '');
  }
  for (const x of [16.7, 16.86]) b.box('metal', x, x + .026, .65, 1.79, -.124, -.04, 0xd0d0cb, '');
  for (const y of [.12, 2.42, 2.94]) b.box('metal', 15.2, 21.4, y, y + .054, -.065, 0, 0x85898b, '');
  const palette = [0x555757, 0x818383, 0x8c9881, 0x435250, 0xb8b39e];
  for (let i = 0; i < 5; i++) {
    const x = 17.64 + i * .73, z = .78 + (i % 2) * .055;
    b.box('plain', x, x + .7, .13, 2.37, z, z + .09, ink, '');
    b.face('plain', x + .08, x + .46, 2.16, 2.265, z - .01, 0xf0efe7);
    for (let j = 0; j < 12; j++) for (let k = 0; k < 4; k++) {
      const u = x + .05 + k * .15, y = .235 + j * .152;
      b.face('tile', u, u + .144, y, y + .147, z - .014, shade(palette[i], r.r(.68, 1.37)));
    }
    spots(b, [x + .35], 2.98, .43);
    b.box('neon', x + .04, x + .66, 2.29, 2.309, z - .016, z, 0xffdaa1, 's');
  }
  for (const x of [15.53, 15.84, 16.15]) slab(b, x, 2.28, .67, 1.67, .07, r.pick(STONES), -.65);
}

function eight(b, L, q, far) { const len = q.len, H = L.h, r = rng(8), front = q.e.n[1] > .9, U = front ? glassWindows() : pairs([2.6, 6.6, 11.0, 15.4, 20.0], H); const lad = [[5.75, 9.65, .45, 3.15], [.75, 4.95, 0, 3.0], [15.2, 21.4, 0, 3.0], [11.2, 14.3, 0, 3.0]]; wall(b, L, len, front ? [...lad.map(h => cut(...h)), ...U] : U, PALE, far); course(b, 0, len, 7.75, far); course(b, 0, len, H - .62, far); if (!front) { if (!far) for (const x of [4.6, 13.2]) ac(b, x, 3.1, r); return; }
  if (far) for (const [x0, x1, y0] of lad) b.box('wall', x0, x1, 0, y0, -.04, 0, PALE, 's');
  glassTrim(b, len, far);
  // Glass Solutions: the blue box, four lamps under it, white piers with the number plates
  sign(b, 'glass', 5.15, 10.25, 3.2, 5.2, .75, 0x2146a6, far, { off: .09 }); sub(b, place(0, .45, 0), () => glass(b, 5.75, 9.65, 2.7, 'glass', { n: 4, dw: .85, door: 7.7, c: 0x3a3d40, look: 9, far })); for (const [a, c] of [[5.25, 5.75], [9.65, 10.15]]) b.box(far ? 'wall' : 'render', a, c, 0, 3.2, -.3, 0, 0xe9e8e3, 's');
  sign(b, 'batra', .55, 5.05, 3.05, 4.1, .25, 0x54514c, far); glass(b, .75, 4.95, 3.0, 'batra', { n: 4, dw: .7, look: 18, far }); sign(b, 'pattern', 15.0, 21.6, 3.05, 4.55, .25, 0x3a3b3d, far, { in: .02 }); far ? glass(b, 15.2, 21.4, 3.0, 'pattern', { look: 27, far }) : patternWindow(b, r); unseen(b, 11.2, 14.3, 3.0, 1, 0x9a9b98, far, r); if (far) return;
  spots(b, [5.75, 7.05, 8.35, 9.65], 3.2, -.4); plate(b, 5.5, 1.9, -.3); plate(b, 9.9, 1.9, -.3); b.box('plain~', 5.5, 9.9, 5.06, 5.1, -.765, -.75, 0xd6dcec, 's'); ac(b, 8.96, 5.84, r); ac(b, 14.25, 8.96, r);
  // a brown door with its glass, on a black stand, to show the timber finish
  sub(b, place(10.75, 0, -1.25, .35), () => { b.box('wood', -.42, .42, .5, 2.15, -.035, .035, 0x7a3f22, ''); b.box('tile', -.27, .27, .68, 1.98, -.042, .042, 0x33434a, ''); for (const [a, c, p, q] of [[-.31, -.26, .64, 2.02], [.26, .31, .64, 2.02], [-.31, .31, 1.97, 2.02], [-.31, .31, .64, .69]]) b.box('wood', a, c, p, q, -.055, .055, 0x8f4f2c, ''); for (const x of [-.3, .3]) { rod(b, 'metal', [x, .5, 0], [x, 0, -.36], .025, 0x191a1c); rod(b, 'metal', [x, .5, 0], [x, 0, .36], .025, 0x191a1c); } b.box('metal', -.36, .36, .46, .51, -.04, .04, 0x191a1c, ''); });
  for (let x = 0; x < 20; x += 4) lay(b, K.drift, x + 2, .014, -.5, 3.6, .7, 0); stick(b, K.drift, 10.3, 11.1, 0, .5, -.008); }

export const piers = (b, xs, H, c, far) => { for (const x of xs) b.box(far ? 'wall' : 'render', x - .32, x + .32, 0, H - .3, -.2, 0, c, 's'); };
/** split stone in small courses up a pier */
export const clad = (b, x0, x1, y, r) => { for (let p = 0; p < y; p += .15) for (let x = x0 + (Math.round(p / .15) & 1 ? -.12 : 0); x < x1; x += .3) { const a = Math.max(x0, x), e = Math.min(x1, x + .295); if (e - a > .03) b.box('stone+', a, e, p, Math.min(y, p + .145), -.225 - r() * .02, -.2, shade(0x9d958a, r.r(.75, 1.15)), 's'); } };
// The two buildings have the same number of openings but different shops and silhouettes.
function upperStoreys(b, L, len, holes, far) {
  const tall = L.id === 4, cream = tall ? 0xe3d6bf : 0xe1d9c7, trim = tall ? 0xd9aa8c : 0xe3c68c;
  const m = far ? 'wall' : 'render', H = L.h, screens = [], recess = [];
  const win = (x, y, w, nx, lit) => holes.push({
    x0: x - w / 2, x1: x + w / 2, y0: y, y1: y + 1.55, nx, ny: 4,
    d: .21, mould: tall ? trim : 0xeee5d2, lit
  });
  if (tall) {
    for (const y of [5.66, 8.94]) {
      for (const x of [1.62, 6.65, 13.35, 18.38]) win(x, y, 1.66, 5, x === 6.65 && y > 8);
      for (const x of [4.15, 15.85]) recess.push([x, y]);
      for (const x of [8.98, 11.02]) screens.push([x, y]);
    }
  } else {
    for (const x of [1.6, 8.53, 15.23]) win(x, 5.76, 1.75, 6, x === 8.33);
    for (const x of [3.94, 5.18, 10.64, 11.88, 17.55, 18.84]) win(x, 5.76, .94, 3, x === 12.14);
    for (const x of [6.65, 13.35]) screens.push([x, 5.76]);
  }
  wall(b, L, len, holes, cream, far);
  for (const y of tall ? [4.92, 8.02, H - .27] : [5.21, H - .22]) {
    b.box(m, -.055, len + .055, y, y + .14, -.21, .02, trim, 's');
    b.box(m, -.09, len + .09, y + .14, y + .23, -.29, .04, cream, 's');
  }
  for (const [x, y] of recess) {
    b.box(m, x - .67, x + .67, y + .11, y + 1.47, -.03, 0, 0x4b4039, 's');
    if (!far) {
      for (const u of [x - .73, x + .65]) b.box(m, u, u + .08, y, y + 1.55, -.28, 0, trim, 's');
      for (const v of [y, y + 1.46]) b.box(m, x - .73, x + .73, v, v + .1, -.28, 0, trim, 's');
      for (let i = 0; i < 6; i++) b.box('metal', x - .66, x + .66, y + .14 + i * .1, y + .174 + i * .1, -.17, -.12, 0x907d6d, 's');
    }
  }
  for (const [x, y] of screens) {
    const w = tall ? .74 : .59;
    b.box(m, x - w, x + w, y, y + 1.55, -.028, 0, far ? trim : 0x6c5b48, 's');
    if (!far) screen(b, x - w, x + w, y, y + 1.55, false, trim);
  }
  if (!tall) for (const x of [0, 6.68, 13.38]) {
    b.box(m, x, x + 3.19, H - .24, H + .39, -.23, .22, trim, '');
    b.box(m, x - .06, x + 3.25, H + .39, H + .47, -.29, .27, cream, '');
    for (const a of x === 0 ? [0, 2.88] : [x + 3.08]) b.box(m, a, a + .18, 5.44, H, -.2, .005, trim, 's');
  }
}

function strip(b, L, q, far) {
  const tall = L.id === 4, len = q.len, span = len / 6, r = rng(L.id), holes = [];
  const bays = Array.from({ length: 6 }, (_, i) => {
    const a = span * i + .185, e = span * (i + 1) - .185;
    const spec = tall ? DOUBLE[Math.floor(i / 2)] : SHOPS[i];
    holes.push(cut(a, e, 0, 3.04));
    return { a, e, spec };
  });
  upperStoreys(b, L, len, holes, far);
  bays.forEach(({ a, e, spec: [key, col, y, top, d] }, i) => {
    const m = (a + e) / 2, X = span * i;
    if (!tall || !(i % 2)) sign(b, key, X + .012, X + span * (tall ? 2 : 1) - .012, y, top, d, col, far);
    if (!far && key === 'sawafi') glassShowroom(b, a, e, r);
    else glass(b, a, e, 3.04, key === 'pearl' ? 'mawaleh' : key, {
      n: 4, door: m, dw: .74, c: tall ? 0x433f38 : 0x828684, far,
      look: 13 * i + L.id, handle: key === 'golden' ? 0xd2a24c : 0xb9bdb9
    });
    if (far) return;
    const pier = key === 'sawafi' || key === 'topkapi' ? 0x242528 : tall ? 0xbaa485 : 0xb5aa98;
    b.box('stone', Math.max(0, X - .185), X + .185, 0, y, -.2, 0, pier, 's');
    if (i === 5) b.box('stone', e, len, 0, y, -.2, 0, pier, 's');
    if (y > 3.3) {
      b.box('plain', a - .07, e + .07, 2.86, y, -.26, 0, 0xcac4af, 's');
      for (let h = 2.89; h < y; h += .064) b.box('plain', a - .07, e + .07, h, h + .011, -.271, -.257, 0x96917c, 's');
    } else if (key !== 'decor') spots(b, [m - 1, m, m + 1], y, -d * .61);
    if (!tall && i > 0 && i < 5) clad(b, X - .185, X + .185, 3.1, r);
    if (key !== 'sawafi') b.box('tile', a, e, .004, .098, -.32, 0, 0xb9b3a7, 'bs');
    if (i === 1 || i === 4) plate(b, X, 1.8, tall ? -.2 : -.25);
    if (i % 2 === 0) lay(b, K.drift, m, .016, -.45, 3.1, .7, 0);
  });
  if (tall) {
    // The corner board returns above the side pavement. Zameel starts farther along.
    sub(b, place(len, 0, 0, -PI / 2), () => sign(b, 'topkapi', -.45, 5.74, 3.11, 4.82, .46, 0x393a3e, far, { wrap: true }));
  }
  if (far) return;
  if (tall) doorRow(b, r);
  else marbleRow(b, r);
}

// Stone sample rack. The interlock board is hinged with a pair of rear legs.
function samples(b, x, z, w, h, r, hinged = false) {
  const dark = 0x1e2021;
  const A = place(x, .028, z);
  if (hinged) {
    for (const a of [x - w * .46, x + w * .46]) rod(b, 'metal', [a, .02, z + .91], [a, h, z + .34], .024, dark);
    A.multiply(new THREE.Matrix4().makeRotationX(.25));
  }
  sub(b, A, () => {
    b.box('plain', -w / 2, w / 2, 0, h, 0, .05, dark, '');
    const palette = hinged ? [0xb2634b, 0xbbab92, 0xc3995d, 0xa4a9a7, 0x686b70] : STONES;
    const dx = w * .29, dy = h * .17;
    for (let i = -1; i <= 1; i++) for (let j = 0; j < 5; j++) {
      const v = h * .052 + j * dy, u = (i - .44) * dx;
      b.box('tile', u, u + dx * .88, v, v + dy * .89, -.024, 0, r.pick(palette), 's');
    }
    b.box('plain', -w * .41, w * .41, h * .934, h * .96, -.007, 0, 0xe6e2db, 's');
  });
}

function pallet(b, x, z) {
  for (const s of [-.35, 0, .35]) b.box('wood', x + s - .05, x + s + .05, .01, .12, z, z + .74, 0x906b45, '');
  b.box('wood', x - .48, x + .48, .12, .16, z, z + .74, 0xb79063, '');
  for (let j = 0; j < 6; j++) {
    const y = .16 + j * .1;
    b.box('plain', x - .45, x + .45, y, y + .097, z + .01, z + .72, j % 2 ? 0xbaa486 : 0xc0ae91, 'b');
    b.box('plain', x + .18, x + .4, y + .018, y + .08, z + .005, z + .01, 0xeae6dc, 's');
  }
  for (const s of [-.21, .15]) {
    b.box('plain', x + s, x + s + .02, .15, .766, z, z + .01, 0x32493e, '');
    b.box('plain', x + s, x + s + .02, .76, .766, z, z + .73, 0x32493e, '');
  }
}

function marbleRow(b, r) {
  lean(b, .47, -.31, 7, 1.42, .19, r);
  for (const [x, y] of [[.74, 1.78], [2.59, 1.36], [2.71, 1.73]]) b.box('plain', x, x + .2, y, y + .29, -.046, -.032, 0xe4e1d8, 's');
  for (const x of [4.17, 5.96]) {
    rod(b, 'metal', [x, 3.39, -.4], [x, 3.32, -.72], .014, 0x242326);
    b.geo('plain', new THREE.BoxGeometry(.36, .06, .24).rotateX(-.35), 0x1c1d1f, place(x, 3.32, -.78));
    b.geo('glow', new THREE.BoxGeometry(.3, .012, .19).rotateX(-.35), 0xffffff, place(x, 3.285, -.785));
  }
  b.box('dark', 4.89, 6.43, 2.44, 2.74, -.07, -.03, 0x0b0c0e, 's');
  print(b, 'next', 'galax', 6.43, 4.89, 2.44, 2.74, -.074);
  print(b, 'nextup', 'sticker', 6.45, 5.5, 1.69, 1.91, -.041);
  laid(b, 3.41, 6.66, 2.85, 3, 0, r);
  for (const [x, c] of [[3.99, 0x59564a], [4.49, 0x253332], [5.59, 0x253933], [6.08, 0xb9a88e]]) {
    sub(b, place(x, .1, -.13), () => slab(b, 0, 0, .46, .64, .14, c));
  }
  lean(b, 3.4, -.43, 5, 1.42, .14, r);
  lean(b, 6.72, -.47, 6, 1.48, -.18, r);
  lean(b, 6.72, -1.13, 4, 1.03, -.25, r);
  print(b, 'next', 'open', 9.71, 9.06, 2.15, 2.42, -.05);
  b.box('dark', 9.06, 9.71, 2.15, 2.42, -.046, -.02, 0x0c1210, 's');
  laid(b, 6.77, 10.02, 2.85, 2, -.39, r);
  for (const x of [9, 9.68]) samples(b, x, -.62, .63, 1.55, r);
  for (let i = 0; i < 3; i++) {
    const y = .22 + i * .2, z = -1.95 + i * .32;
    b.box('tile', 9.19, 10, y, y + .035, z - .2, z + .2, [0xb98a58, 0x202326, 0x8d8f90][i], '');
    b.box('stone', 9.25, 9.94, .02, y, z - .11, z + .2, 0x34363a, 'tb');
    b.box('neon', 9.21, 9.98, y - .02, y - .004, z - .19, z - .17, 0x2f45ff, '');
  }
  samples(b, 10.73, -1.64, .88, 1.4, r, true);
  pallet(b, 12.86, -1.12);
  ac(b, 2.95, 6.15, r);
  ac(b, 16.43, 5.88, r);
}

function doorSample(b, x, z, angle, i) {
  sub(b, place(x, .02, z, angle), () => {
    const frame = [0x25262a, 0x393b42, 0xadaeac, 0x4e2f20][i], handle = i === 1 ? 0xe2ba73 : 0xd2d4d5;
    b.box('metal', -.48, .48, 0, 2.14, -.062, .065, frame, '');
    b.box('wood', -.413, .413, .052, 2.074, -.086, -.06, [0x353638, 0x545763, 0x777977, 0x955733][i], 's');
    for (let j = 0; j < 6; j++) {
      const y = .28 + j * .3;
      if (i & 1) b.box('metal', -.4, .4, y, y + .01, -.093, -.082, 0x352b27, 's');
      else b.box('metal', -.27 + j * .04, -.26 + j * .04, .06, 2.06, -.093, -.082, frame, 's');
    }
    for (const y of [.65, 1.56]) rod(b, 'metal', [.28, y, -.09], [.28, y, -.17], .017, handle);
    rod(b, 'metal', [.28, .49, -.17], [.28, 1.72, -.17], .022, handle, 8);
    if (i < 3) for (const u of [-.34, .34]) b.box('metal', u - .04, u + .04, 0, .036, -.28, .28, frame, '');
  });
}

function doorRow(b, r) {
  laid(b, .05, 6.58, 2.38, 4, -.44, r);
  lean(b, .62, -.42, 7, 1.48, .12, r);
  rows(b, 3.15, 5.55, -.39, .94, 9, r);
  for (const [i, c] of [0xead446, 0xb84a86, 0x4375b1].entries()) {
    const x = 3.57 + i * .45;
    b.box('plain', x, x + .44, 1, 2.94, -.042, -.03, c, 's');
  }
  pallet(b, 7, -1.1);
  samples(b, 10, -1.82, 1.04, 1.38, r, true);
  rows(b, 11.95, 13.28, -.31, .95, 8, r);
  turf(b, 13.36, 20.12, -2.66, -.05, r, .021, 0x417a32);
  for (const [i, [x, z, a]] of DOORS.entries()) doorSample(b, x, z, a, i);
  doorSample(b, 16.68, -.21, 0, 3);
  for (const x of [13.56, 16.68, 19.79]) b.box('metal', x - .05, x + .05, 0, 3.11, -.22, 0, 0x28292a, 's');
  for (const x of [3.12, 16.91]) ac(b, x, 5.21, r);
}

// A cut-away display window instead of a flat reflection. The two sample flights
// run towards the shop, with different treads and rail systems either side.
function flight(b, x0, x1, z0, z1, glassSide) {
  const n = 6, rise = .18, run = (z1 - z0) / n;
  const metal = 0xc8cace, gold = 0xd7a64b;
  for (let j = 0; j < n; j++) {
    const y = .024 + (j + 1) * rise, z = z0 + j * run;
    b.box('stone', x0 + .045, x1 - .045, .022, y - .042, z + .037, z + run, glassSide ? 0xcac8bf : 0x2b2927, 'tb');
    b.box('tile', x0, x1, y - .042, y, z, z + run, glassSide ? 0xf3f0e9 : 0x171b1d, '');
    b.box('metal', x0, x1, y - .028, y - .019, z - .003, z, glassSide ? metal : gold, 's');
  }
  for (const u of [x0 + .04, x1 - .04]) {
    const edge = (i, h) => [u, .024 + (i + 1) * rise + h, z0 + run * (i + .45)];
    const rail = (h, radius, c) => rod(b, 'metal', edge(-.32, h), edge(5.32, h), radius, c, 8);
    if (glassSide) {
      const points = [edge(-.27, .085), edge(5.27, .085), edge(5.27, .93), edge(-.27, .93)];
      b.quad('glass', ...points);
      b.quad('glass', ...points.slice().reverse());
      for (const j of [0, 5]) rod(b, 'metal', edge(j, .03), edge(j, .93), .009, 0x8da6a5);
      for (const j of [0, 2, 4, 5]) {
        const [, y, z] = edge(j, 0);
        b.box('metal', u - .034, u + .034, y, y + .176, z - .046, z + .046, metal, '');
      }
      rail(.085, .009, 0x7e9394);
      rail(.93, .022, metal);
    } else {
      for (const i of [0, 2, 5]) {
        rod(b, 'metal', edge(i, 0), edge(i, .94), .033, metal, 10);
        for (const h of [.02, .21, .72, .86]) rod(b, 'metal', edge(i, h), edge(i, h + .05), .046, gold, 10);
      }
      for (const h of [.2, .38, .56, .74]) rail(h, .013, h === .56 ? gold : metal);
      rail(.94, .039, gold);
    }
  }
}

function glassShowroom(b, a, e, r) {
  const m = (a + e) * .5, dark = 0x202124, c = 0xe6e0d5;
  turf(b, 16.75, 20.1, -2.85, -.06, r, .022, 0x34712b);
  SHOW_STAIRS.forEach(([x0, x1, z0, z1], j) => flight(b, x0, x1, z0, z1, j === 1));
  b.box('tile', a, e, .026, .115, -.29, 3.53, c, 'b');
  b.box('plain', a, e, 3, 3.08, -.02, 3.55, c, 't');
  b.face('plain', a, e, .1, 3.06, 3.53, 0xd0c8b9);
  for (const x of [a, e]) b.box('plain', x - .035, x + .035, .11, 3.04, 0, 3.54, c, '');
  for (const z of [.6, 1.8, 3.12]) spots(b, [m - .83, m, m + .83], 3, z);
  for (let i = 0; i < 5; i++) {
    const y = .26 + .184 * i;
    b.box('tile', a + .04, a + .85, .11, y, .75 + i * .31, 1.06 + i * .31, i % 2 ? 0xd1ceca : 0xe9e4d9, 'b');
  }
  // Framed glass panels, with a pair of suspended warm-rimmed mirrors.
  for (let j = 0; j < 3; j++) {
    const x = a + .17 + j * .67;
    b.face('glass', x, x + .62, .13, 2.58, 2.94);
    for (const u of [x, x + .62]) b.box('metal', u - .012, u + .012, .12, 2.58, 2.9, 2.96, j ? dark : 0xad8e57, '');
    b.box('metal', x, x + .62, 2.55, 2.58, 2.89, 2.96, dark, '');
    b.box('metal', x + .11, x + .13, 1.01, 1.41, 2.82, 2.93, dark, '');
  }
  for (const [x, y, z, w, h, angle] of [[e - .55, 1.6, 1.28, .4, .64, -.28], [m + .31, 1.75, 2.61, .32, .46, .18]]) {
    for (const [edge, mat, colour, dz] of [[.04, 'glow', c, .02], [.013, 'metal', 0xc19451, 0], [0, 'tile', 0x93a6a9, -.008]]) {
      const g = new THREE.CircleGeometry(1, 28).rotateY(PI).scale(w + edge, h + edge, 1).rotateZ(angle);
      b.geo(mat, g, colour, place(x, y, z + dz));
    }
    rod(b, 'metal', [x, y + h, z + .03], [x, 3, z + .03], .012, 0xb89c75);
    b.box('wood', x - w, x + w, y - h - .23, y - h - .16, z - .28, z + .16, 0x92765c, '');
  }
  b.face('front', a, e, .12, 3.04, -.019);
  for (const x of [a, e, m - .66, m + .66, m]) b.box('metal', x - .009, x + .009, .12, 2.4, -.037, -.012, 0x949d9e, 's');
  for (const y of [.12, 2.39, 2.97]) b.box('metal', a, e, y, y + .032, -.057, -.01, dark, 's');
  for (const x of [m - .083, m + .083]) {
    rod(b, 'metal', [x, .71, -.112], [x, 1.78, -.112], .019, 0xdeb260, 8);
    for (const y of [.83, 1.65]) rod(b, 'metal', [x, y, -.115], [x, y, -.02], .016, 0xb28e4e);
  }
  print(b, 'nextup', 'showroom', e - .18, a + .18, 2.48, 2.786, -.052);
}

/* ---- 305: the paint shop, brown-red walls, its black board folded round the corner ---- */
const TERRA = 0x8a6b62;
function paint(b, L, q, far) { const len = q.len, front = q.e.n[1] < -.9, r = rng(305), M = 0x9c7b71, bd = far ? 'wall' : 'board', y0 = 3.42, y1 = 4.86, o = .5, k = 0x17181b, U = { ny: 4, mould: M, f: 0x47403c, d: .18 };
  if (front) { wall(b, L, len, [cut(1.9, 5.7, .3, 3.2), { x0: 2.7, x1: 6.5, y0: 5.55, y1: 7.35, nx: 8, ...U }], TERRA, far); sub(b, place(0, .3, 0), () => glass(b, 1.9, 5.7, 2.9, 'jazeera', { n: 3, dw: 1.2, door: 3.7, look: 7, c: 0xb9a678, far })); b.box(bd, -.02, len + o, y0, y1, -o, 0, k, ''); far ? print(b, 'next', 'jaz', len - .5, .15, y0 + .12, y1 - .12, -o - .015) : raised(b, 'jaz', len - .5, .15, y0 + .12, y1 - .12, -o - .004, .09); if (far) return; steps(b, 1.4, 6.5, .95, .3, 2, 'stone', 0xa59a8d, r); b.box('render', 1.78, 5.82, 3.2, 3.3, -.06, 0, M, 's'); plate(b, 1.4, 1.9, 0); for (const x of [.6, 8.9]) { rod(b, 'metal', [x, y1, -.4], [x, y1 + .25, -.62], .014, 0x2a2b2c); b.geo('plain', new THREE.BoxGeometry(.28, .2, .1).rotateX(.6), 0x1c1d1f, place(x, y1 + .28, -.66)); } }
  else { wall(b, L, len, [cut(1.2, 3.9, .3, 3.2), { x0: 1.3, x1: 3.9, y0: 5.55, y1: 7.35, nx: 6, ...U }, ...[7.6, 11.4, 15.2, 18.6].map(x => ({ x0: x - .6, x1: x + .6, y0: 5.7, y1: 7.2, nx: 2, d: .16, mould: M, f: 0x47403c }))], TERRA, far); b.box(bd, 0, 4.6, y0, y1, -o, 0, k, ''); if (far) b.pane(1.2, 3.9, .3, 3.2, -.03, 2, 7, 4); else { b.pane(1.2, 3.9, .3, 3.2, -.012, 2, 7, 4); for (const x of [1.2, 2.52, 3.84]) b.box('metal', x, x + .06, .3, 3.2, -.05, 0, 0xb9a678, 's'); for (const y of [.3, 3.14]) b.box('metal', 1.2, 3.9, y, y + .06, -.05, 0, 0xb9a678, 's'); ac(b, 9.4, 5.9, r); ac(b, 13.2, 3.0, r); for (let x = 1; x < len - 4; x += 4) stick(b, K.drift, x, x + 3.6, 0, .5, -.006); } } }

/* ---- 6: Sanad between the marble shop and the two bays of Zerah Kitchen ---- */
function sanad(b, L, q, far) { const len = q.len, H = L.h, C = 0xb9b7b1, r = rng(6), lad = [[14.3, 18.6, .15, 3.0], [9.1, 13.2, .15, 3.0], [.6, 4.6, 0, 3.0], [4.96, 8.45, 0, 3.0]], U = (H < 7 ? [] : [1.9, 5.2, 8.5, 11.8, 15.1, 17.9]).flatMap((x, i) => [[5.7, 7.2], [9.0, 10.5]].map(([p, e], j) => ({ x0: x - .6, x1: x + .6, y0: p, y1: e, d: .2, nx: 2, lit: (i + j * 2) % 5 === 1 }))); wall(b, L, len, [...lad.map(h => cut(...h)), ...U], C, far); const bd = far ? 'wall' : 'board';
  sign(b, 'marble', 14.0, 18.85, 3.1, 5.25, .4, 0x23283a, far); sub(b, place(0, 3.1, -.35).multiply(new THREE.Matrix4().makeRotationX(-.13)).multiply(place(0, -3.1, .35)), () => sign(b, 'sanad', 8.75, 13.7, 3.1, 5.42, .7, 0xe9e7df, far, { off: .09 })); sign(b, 'zerah', .14, 8.72, 3, 5.41, .36, 0x37383b, far);
   sub(b, place(0, .15, 0), () => { glass(b, 14.3, 18.6, 2.85, 'marble', { n: 4, dw: .7, look: 19, far }); glass(b, 9.1, 13.2, 2.85, 'sanad', { n: 4, dw: .68, look: 14, far }); }); glass(b, .6, 4.6, 3.0, 'zerah', { n: 4, dw: .7, look: 36, far });
  glass(b, 4.96, 8.45, 3, 'zerah', { n: 4, dw: .68, look: 37, far });
  for (const [x0, x1] of [[.14,.6],[4.6,4.96],[8.45,8.75],[13.25,14.2],[18.7,len]]) b.box(bd,x0,x1,0,3.1,-.16,0,0x34363a,'s');
  if (far) return;
  for (let x = .2; x < 8.7; x += 1.42) b.box('plain', x, x + .012, 3.01, 5.4, -.364, -.36, 0x242426, 'stbew');
  plate(b, 4.78, 1.78, -.16);
  spots(b, [1.1, 3.35, 5.56, 7.81], 3, -.23);
  turf(b, 9.22, 13.1, -1.67, -.51, r, .023, 0x315d34);
  // Fine safety bands on the glass, clear of the metal handles.
  for (const [a,e] of [[.62,4.58],[4.98,8.43]]) {
    for (const y of [1.22,1.26]) b.box('plain', a, e, y, y + .009, -.036, -.032, 0xadb5b3, 's');
  }
  spots(b, [9.7, 11.2, 12.7], 3.1, -.42); spots(b, [15.2, 17.6], 3.1, -.22); plate(b, 8.5, 1.8, -.16); for (const [x0, x1] of [[14.1, 18.8], [8.9, 13.4]]) b.box('stone', x0, x1, 0, .15, -.5, 0, 0xa9a59b, 'bs'); // frosted diamonds along the foot of the glass
  for (let x = 9.35, i = 0; x < 13; x += .3, i++) { if (x > 10.5 && x < 11.85) continue; const h = [.34, .5, .28, .44][i % 4], y = .85; b.quad('plain+', [x + .14, y, -.03], [x, y - h, -.03], [x - .14, y, -.03], [x, y + h, -.03], 0xc9d0cf); } rows(b, 17.2, 18.6, -.55, .8, 7, r); slab(b, 14.0, -.45, .7, 1.4, .13, 0xe4e0d8, .1); slab(b, 13.9, -.55, .65, 1.2, .15, 0x4a504d, .1); if (H > 7) { ac(b, 6.9, 6.0, r); ac(b, 13.4, 9.2, r); } for (let x = 0; x < len - 3; x += 4) lay(b, K.drift, x + 2, .014, -.6, 3.6, .7, 0); }

/** walls drawn here or in row.js and not by houses.js */
const HERE = { 11: [(b, L, q, far) => rokn(b, L, q.len, far), e => e.n[1] > .9], 8: [eight, e => e.n[1] > .9 || e.n[0] > .9], 2: [strip, e => e.n[1] < -.9], 4: [strip, e => e.n[1] < -.9], 305: [paint, e => e.n[1] < -.9 || e.n[0] > .9], 6: [sanad, e => e.n[1] > .9] };
export const ownWall = (L, q) => HERE[L.id] ? q.len > 9 && HERE[L.id][1](q.e) : own(L, q);
export const isRow = L => !!HERE[L.id] || L.id === 300 || L.id === 301;
export function row(b, L, far = false) { for (const q of design(L).E) if (ownWall(L, q)) { b.at(q.M); HERE[L.id] ? HERE[L.id][0](b, L, q, far) : draw(b, L, q, far, sign); b.at(null); } }
