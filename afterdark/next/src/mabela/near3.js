import {streetSheet} from './delivery-fronts.js';
// Fronts done again after being put beside their photographs: Stoneman, Al Bdr and the shop at the end of the Capital Marble block, and the meat shop.
// Outsides only; lettering is ours, phone and registration numbers left out.
import * as THREE from 'three';
import { place } from '../build.js';
import { rng } from '../build-rng.js';
import { D as K, stick, lay } from '../decals.js';
import { ac } from '../fittings.js';
import { turf } from './outside.js';
import { design, shade } from './houses.js';
import { plate, rod, sub, slab } from './row.js';
import { kit, spots, wall, cut, unseen } from './row2.js';
import { drift, carton, den } from './row3.js';
import { courses, upper, jali, PALE, TAUPE, SUR, G0 } from './row5.js';
import { slabBoard } from './row8.js';
import { indoors } from './lamplit.js';
import { fill, clear, tins } from './row9.js';
import { FRONT_GLOW as GLOW1, ownWall as own1, isRow as isRow1, row as row1 } from './near2.js';
import { dull } from './near.js';
const W1 = '#f8f8f4', OR = '#f5741a', RE = '#d2222c', YE = '#f2b61a';

const S = { stone: [0, 0, 1240, 330], badr: [0, 336, 560, 330], veto: [570, 336, 400, 330], meat: [980, 336, 560, 280], tools1: [1250, 0, 130, 330], tools2: [1386, 0, 130, 330], tools3: [1522, 0, 130, 330], blades: [0, 672, 620, 300], hang: [630, 672, 300, 300], sale: [1660, 0, 200, 330], posters: [980, 622, 420, 44], paper: [940, 672, 200, 300], tiles: [1150, 672, 300, 300] };
const GROUND = { stone: '#2f2c30', badr: '#1b1c1f', veto: '#3a3d42', meat: '#f1f0ea' };
const box = (g, x, y, w, h, c, r = 0) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const LETTERS = {
  stone(g, w, h) { fill(g, 'المواد البناء', 'sL', w * .29, h * .23, w * .5, h * .33, W1); fill(g, 'الرجل الحجري', 'sL', w * .78, h * .24, w * .37, h * .3, OR); fill(g, 'STONEMAN', 'sA', w * .235, h * .585, w * .4, h * .235, OR); fill(g, 'BUILDING MATERIALS', 'sA', w * .715, h * .59, w * .53, h * .2, W1);
    [['MARBLE', .2], ['GRANITE', .445], ['PORCELAIN', .68], ['DIAMOND TOOLS', .88]].forEach(([t, x]) => { box(g, w * (x - .085), h * .82, w * .17, h * .13, '#d8202a', h * .065); fill(g, t, 'sA', w * x, h * .885, w * (t.length > 9 ? .135 : .12), h * .068, W1); }); },
  badr(g, w, h) { fill(g, 'البدر سيراميك', 'sL', w * .5, h * .34, w * .8, h * .3, YE); fill(g, 'AL BDR', 'sA', w * .5, h * .67, w * .62, h * .22, YE); box(g, w * .26, h * .82, w * .48, h * .09, W1, h * .02); fill(g, 'NATURAL STONE', 'sA', w * .5, h * .865, w * .4, h * .05, '#24262a'); },
  veto(g, w, h) { fill(g, 'VETOMAX', 'sA', w * .5, h * .5, w * .8, h * .26, '#e9e9e4'); },
  meat(g, w, h) { for (const [t, f, x, y, l, k] of [['TILAL SAMAD AL SHAN', 'sA', .21, .075, .35, .1], ['تلال سمد الشان', 'sG', .8, .08, .32, .1], ['FRESH FROZEN & CHILLED MEAT & POULTRY', 'sA', .25, .88, .44, .09], ['منتجات اللحوم والدواجن الطازجة والمبردة', 'sG', .76, .88, .4, .09]]) { box(g, w * (x - l / 2), h * (y - .06), w * l, h * .125, '#2c8a48'); fill(g, t, f, w * x, h * y, w * l * .94, h * k * .68, W1); } fill(g, 'MEAT', 'sA', w * .25, h * .48, w * .43, h * .54, RE); fill(g, 'اللحوم', 'sL', w * .755, h * .47, w * .43, h * .56, RE); }
};
const HUES = ['#2f9a52', '#d2392f', '#8d9498', '#a8aeb1', '#74797c', '#58a552', '#2f86c0', '#e0a326'];
/** a lit panel of tool pictures: rows of small plain shapes, no two rows alike */
const tools = seed => (g, w, h) => { box(g, 0, 0, w, h, '#f6f9fb'); const r = rng(seed); for (let y = h * .05; y < h * .96;) { const k = h * r.r(.035, .062), n = 3 + (r() * 3 | 0), t = r() * 4 | 0; for (let i = 0; i < n; i++) { const x = w * (.12 + .76 * (i + .5) / n), s = Math.min(w * .8 / n, k) * .8; g.fillStyle = r.pick(HUES); if (t === 0) { g.beginPath(); g.arc(x, y + k / 2, s * .5, 0, 7); g.fill(); g.fillStyle = '#f6f9fb'; g.beginPath(); g.arc(x, y + k / 2, s * .16, 0, 7); g.fill(); } else if (t === 1) g.fillRect(x - s * .35, y + k * .1, s * .7, k * .8); else if (t === 2) { g.save(); g.translate(x, y + k / 2); g.rotate(-.7); g.fillRect(-s * .6, -s * .1, s * 1.2, s * .2); g.fillStyle = '#2a2c30'; g.fillRect(s * .2, -s * .18, s * .45, s * .36); g.restore(); } else { g.fillRect(x - s * .5, y + k * .45, s, k * .35); g.fillRect(x - s * .1, y + k * .1, s * .5, k * .5); } } y += k + h * .018; } };
const STUCK = {
  tools1: tools(31), tools2: tools(52), tools3: tools(77),
  // slatted white wall with its rows of cutting discs
  blades(g, w, h) { box(g, 0, 0, w, h, '#e9ecec'); g.fillStyle = '#cfd4d5'; for (let y = 0; y < h; y += h / 16) g.fillRect(0, y, w, 2); const r = rng(9); for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { if (j === 3 && i > 0 && i < 3) continue; const x = w * (.07 + i * .123), y = h * (.13 + j * .235), R = h * (.092 - j * .006), c = i < 2 && j < 2 ? HUES[(i + j * 2) % 2] : i > 5 ? HUES[[0, 6, 2, 5][(i + j) % 4]] : j === 3 && !i ? HUES[7] : HUES[2 + (i + j) % 3]; g.fillStyle = '#5f6669'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, y, R * .9, 0, 7); g.fill(); g.strokeStyle = '#e9ecec'; g.lineWidth = 2; for (let k = 0; k < 10; k++) { const a = k * .628 + r(); g.beginPath(); g.moveTo(x + Math.cos(a) * R * .72, y + Math.sin(a) * R * .72); g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); g.stroke(); } g.fillStyle = '#f0f1ef'; g.beginPath(); g.arc(x, y, R * .34, 0, 7); g.fill(); } },
  hang(g, w, h) { box(g, 0, 0, w, h, '#dfe2e2'); g.fillStyle = '#c6cbcc'; for (let y = 0; y < h; y += h / 18) g.fillRect(0, y, w, 2); const r = rng(14); for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { if (r() < .18) continue; const x = w * (.1 + i * .135), y = h * (.09 + j * .135); g.fillStyle = r.pick(['#24272b', '#d2392f', '#2f86c0', '#7a4a9a', '#e0a326', '#3a3d40', '#58a552']); if (j < 2) { g.save(); g.translate(x, y); g.rotate(-.5); g.fillRect(-w * .06, -h * .012, w * .11, h * .024); g.fillStyle = '#24272b'; g.fillRect(0, -h * .012, w * .03, h * .07); g.restore(); } else { g.beginPath(); g.ellipse(x, y, w * .035, h * .036, 0, 0, 7); g.fill(); } } },
  sale(g, w, h) { box(g, 0, 0, w, h, '#cf1f27'); fill(g, 'تنزيلات', 'sL', w * .5, h * .14, w * .84, h * .18, '#f7d51d'); fill(g, '25%', 'sA', w * .5, h * .4, w * .84, h * .2, W1); fill(g, 'To', 'sA', w * .5, h * .59, w * .3, h * .1, '#f7d51d'); fill(g, '40%', 'sA', w * .5, h * .8, w * .84, h * .2, W1); },
  posters(g, w, h) { for (let i = 0; i < 3; i++) { box(g, w * i / 3 + 3, 2, w / 3 - 6, h - 4, ['#e8d8c0', '#e9e5da', '#ead9bf'][i]); for (let k = 0; k < 5; k++) { g.fillStyle = ['#b8452e', '#cf8a3a', '#8a3a26'][k % 3]; g.beginPath(); g.ellipse(w * (i / 3 + .045 + k * .06), h * .52, w * .024, h * .28, 0, 0, 7); g.fill(); } } },
  paper(g, w, h) { box(g, 0, 0, w, h, '#d9ad4a'); const r = rng(6); for (let i = 0; i < 26; i++) { g.fillStyle = r.pick(['rgba(240,225,180,.5)', 'rgba(170,120,40,.35)', 'rgba(232,200,120,.6)', 'rgba(250,245,225,.7)']); g.beginPath(); g.ellipse(w * r(), h * r(), w * r.r(.05, .3), h * r.r(.03, .16), r() * 3, 0, 7); g.fill(); } },
  tiles(g, w, h) { box(g, 0, 0, w, h, '#d8d4ca'); const r = rng(21); for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) box(g, w * i / 9 + 2, h * j / 9 + 2, w / 9 - 4, h / 9 - 4, r.pick(['#e9e4d8', '#cbb893', '#b59a72', '#a7a49d', '#ddd0b4', '#8f8a80', '#c9c5ba'])); }
};
const { materials, print, raised } = kit(S, GROUND, LETTERS, STUCK, 'noon');
export const noonMaterials = W => { materials(W); dull(W, 'noon'); };
const put = (b, n, a, e, p, q, z, far, off = .06) => far ? print(b, 'noon', n, a, e, p, q, z - .015) : raised(b, n, a, e, p, q, z - .004, off);
const paper = (b, n, a, e, p, q, z) => print(b, 'noondull', n, a, e, p, q, z);

/* ---- 34, front: Al Sommur Land and Al Bdoor Ceramics ---- */
function stone(b, L, q, far) {
  const len = q.len, r = rng(341), F = .18, Y = 3.0, X = len, bd = far ? 'wall' : 'board', B1 = 5.72;
  const bays = [[13.25, 16.75], [10.75, 12.25], [8.95, 10.0], [4.75, 8.05], [.95, 3.6]], lit = [[16.9, 18.0, 'tools1'], [12.35, 13.1, 'tools2'], [10.08, 10.68, 'tools3']];
  ceramicFront(b,L,q,far,bays);
  if (far) { for (const [a, e] of bays) b.pane(a, e, .3, Y, -.03, 2, 7, 5); for (const [a, e] of lit) b.box('neon', a, e, .3, Y - .15, -.1, 0, 0xe9eef0, 's'); return; }
  b.box('stone', -.02, X + .3, 0, F, -1.15, 0, 0x8b8882, 'b'); b.box('stone', -.02, X + .34, F - .03, F, -1.2, -1.15, 0xa19d96, 'b'); for (let x = .9; x < X; x += 1.2) b.box('plain~', x - .004, x + .004, 0, F, -1.202, -1.2, 0x6e6b66, 'stb');
  sub(b, place(0, F, 0), () => {
    const H = Y - F, D = 1.6; for (const [a, e, n] of lit) { b.box('metal', a - .04, e + .04, .02, H - .12, -.12, 0, 0x7d7f80, 's'); print(b, 'noon', n, e, a, .07, H - .17, -.128); }
    indoors(b, () => {
    for (const [a, e] of bays) { den(b, a, e, H, D, 0xe7e6e1); b.flat('tile', a, e, 0, D, .02, 0xe9e8e4); }
    paper(b, 'blades', 16.7, 13.3, 1.05, H - .12, D - .02); b.box('render', 13.3, 15.0, 0, .95, D - .3, D - .04, 0xe4e4e0, 'b'); b.box('plain', 13.45, 14.2, .1, .8, D - .32, D - .3, 0xb4b8b8, 's');
    b.cyl('plain', 16.3, .02, .55, .3, .3, .86, 20, 0x2f7d45); for (const y of [.3, .6]) b.cyl('plain~', 16.3, y, .55, .312, .312, .03, 20, 0x2a6e3d); tins(b, 14.5, .95, 9, r, [0x2b78b4, 0x2f86c0, 0xe6e6e0, 0x2f9a52]); tins(b, 15.2, 1.05, 12, r, [0x2b78b4, 0x3a92c8, 0xd8dcd8]); tins(b, 13.6, .7, 3, r, [0xc8322e, 0x2b78b4], .13, .24); b.geo('fabric', new THREE.SphereGeometry(.24, 12, 8).scale(1, .6, .8), 0xb79a6a, place(15.6, .14, .5, .3));
    // behind the door: the white stair with its yellow nosings
    for (let i = 0; i < 9; i++) { b.box('tile', 11.55, 12.2, 0, .18 * (i + 1), .35 + i * .13, D, 0xdedcd6, 'bs'); b.box('plain', 11.55, 12.2, .18 * (i + 1) - .03, .18 * (i + 1), .342 + i * .13, .36 + i * .13, 0xe0ac2c, 's'); } b.box('dark', 11.1, 11.9, H - .45, H - .2, .05, .08, 0x141517, ''); b.box('neon', 11.22, 11.78, H - .37, H - .28, .04, .05, 0xf2ede0, 's');
    paper(b, 'hang', 9.98, 8.97, .95, H - .05, D - .7); b.box('wood', 8.97, 9.98, .02, .92, D - .9, D - .7, 0x3c2f2a, 'b');
    paper(b, 'tiles', 8.0, 4.8, .3, H - .1, D - .02); for (let i = 0; i < 6; i++) slab(b, 5.2 + i * .42, 1.0, .4, 1.6, .1, shade(r.pick([0xd8c7a2, 0xc9bca6, 0xe6e1d5, 0xa99a86]), 1), 0);
    });
    clear(b, 13.25, 16.75, H, 3, 0, { at: 1 }); clear(b, 10.75, 12.25, H, 2, 0, { at: 0 }); clear(b, 8.95, 10.0, H, 1, 0, {}); clear(b, 4.75, 8.05, H, 3, 0, { at: 2 }); paper(b, 'sale', 5.75, 4.85, 1.1, 2.6, -.04);
  });
  unseen(b, .95, 3.6, Y, 1, 0x3a3d42, 0, r); spots(b, [9.6, 11.4, 12.8, 14.6, 16.4, 17.8], Y + .06, -.24); spots(b, [5.4, 7.4], Y + .1, -.18);
  // the bead of green lamps round Al Bdr's grey surround
  for (const y of [Y + .13, 5.47]) for (let x = 4.31; x < 8.52; x += .14) b.box('neon~', x - .018, x + .018, y - .018, y + .018, -.39, -.36, 0x49d88c, 's'); for (const x of [4.29, 8.52]) for (let y = Y + .2; y < 5.45; y += .14) b.box('neon~', x - .018, x + .018, y - .018, y + .018, -.39, -.36, 0x49d88c, 's');
  // what stands out in front: slabs on their black stand, pallets, blocks, offcuts
  for (let i = 0; i < 9; i++) slab(b, 8.35 - i * .02, -.95 + i * .055, 1.0, 1.35, .2, i % 3 ? 0xe5e3de : 0x77736d, .04, F); b.box('dark', 7.75, 8.9, F, F + .1, -1.1, -.35, 0x1d1e20, 'b'); slab(b, 5.0, -.6, .62, 1.5, .2, 0xb57f45, 0, F); slab(b, 4.7, -.75, .62, 1.4, .22, 0xc7a063, .1, F);
  const pallet = (x, z, y, a) => sub(b, place(x, y, z, a), () => { for (let i = 0; i < 7; i++) b.box('wood', -.6 + i * .18, -.48 + i * .18, .1, .125, -.5, .5, i % 2 ? 0xa98a60 : 0xb99a6c, ''); for (const z of [-.45, 0, .4]) b.box('wood', -.6, .6, 0, .1, z, z + .09, 0x8f7450, 'b'); });
  pallet(9.8, -.65, F, .05); pallet(17.0, -2.3, 0, .2); for (const [x, z, a, y] of [[14.6, -.8, .1, F], [14.4, -2.0, .4, 0], [13.6, -1.8, -.3, 0], [18.1, -1.6, .5, 0]]) sub(b, place(x, y, z, a), () => { b.box('render', -.2, .2, 0, .2, -.1, .1, 0x8e8b85, 'b'); }); for (const [x, z, a] of [[14.0, -1.6, .3], [13.2, -1.9, .9], [12.7, -2.2, -.4], [15.2, -2.0, .2]]) sub(b, place(x, .01, z, a), () => b.box('tile', -.32, .32, 0, .03, -.2, .2, 0xd9d8d3, 'b'));
  plate(b, 8.4, 2.1, -.05); plate(b, 4.2, 2.0, -.05); lay(b, K.drift, 7, .014, -1.7, 5, .8, 0);
}

/* ---- 12: the meat shop's front as it stands behind its strip of green turf ---- */
function meat(b, L, q, far) {
  const len = q.len, H = L.h, C = 0xf3f0e8, r = rng(12), x0 = 12.4, x1 = 15.6, Y = 2.55, bd = far ? 'wall' : 'board', al = 0xeeeeea;
  wall(b, L, len, [cut(x0, x1, 0, Y), cut(2.4, 5.6, 0, 2.7), { x0: 8.2, x1: 9.4, y0: 1.7, y1: 2.6, nx: 2, f: 0xe9e9e4 }, { x0: 18.0, x1: 18.7, y0: 1.9, y1: 2.6, nx: 1, f: 0xe9e9e4 }], C, far); b.box(bd, 12.55, 15.75, 3.35, 4.98, -.22, 0, 0xf1f0ea, 's'); put(b, 'meat', 15.72, 12.58, 3.38, 4.95, -.22, far, .05); unseen(b, 2.4, 5.6, 2.7, 1, 0xd9d6cc, far, r);
  // the round white tower with its battlements behind the parapet
  b.cyl('wall', 14.1, H - .2, 3.4, 1.55, 1.55, 1.35, 26, C); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; b.geo('wall', new THREE.BoxGeometry(.4, .34, .16), C, place(14.1 + Math.sin(a) * 1.48, H + 1.3, 3.4 + Math.cos(a) * 1.48, a)); }
  if (far) { b.pane(x0, x1, .1, Y, -.03, 2, 9, 3); return; }
  b.box('metal', x0 - .12, x1 + .12, Y, Y + .52, -.3, 0, 0xc9c8c2, 's'); for (let y = Y + .06; y < Y + .5; y += .085) b.box('plain~', x0 - .12, x1 + .12, y, y + .008, -.303, -.3, 0x9b9a94, 'stb'); b.box('metal', x0 - .16, x1 + .16, Y - .05, Y, -.32, 0, 0x8d8c86, 's'); for (const [a, e] of [[x0 - .1, x0], [x1, x1 + .1]]) b.box('metal', a, e, 0, Y, -.08, 0, 0xc9c8c2, 's');
  indoors(b, () => { den(b, x0, x1, Y, 2.4, 0xd9d6cd); for (const [x, z, w, h, c] of [[13.0, .9, .9, .78, 0x3f7f74], [13.6, 1.5, 1.2, .72, 0x7a5a3e]]) b.box('wood', x - w / 2, x + w / 2, 0, h, z, z + .5, c, 'b'); }); b.face('glass', x0, x1, .1, Y, .02, 0xffffff);
  const m = [x0, x0 + 1.06, x0 + 2.12, x1], bar = (a, e, p, s) => b.box('metal', a, e, p, s, -.05, .05, al, ''); for (const x of m) bar(x === x1 ? x - .07 : x, x === x1 ? x : x + .07, 0, Y); for (const y of [0, .5, 2.2, Y - .07]) bar(x0, x1, y, y + .07); for (const x of [m[1] + .11, m[2] - .06]) bar(x, x + .05, .07, 2.2); b.box('metal', m[2] - .16, m[2] - .12, 1.0, 1.28, -.1, -.05, 0xd8d8d4, '');
  paper(b, 'posters', x1 - .07, x0 + .07, 2.28, Y - .08, -.01); paper(b, 'paper', x1 - .08, m[2] + .08, 1.18, 2.18, -.01); sub(b, place(0, .55, 0), () => carton(b, 15.0, .5, .55, .5, .4, .1, r, 0)); b.box('plain~', m[1] + .3, m[2] - .3, 1.7, 1.92, -.012, -.01, 0x1d1f22, 's'); b.box('plain~', m[1] + .36, m[2] - .36, 1.78, 1.84, -.014, -.012, 0xe8e6de, 's');
  for (const [x, c, y] of [[11.95, 0x3f8a5c, 4.2], [12.08, 0xdedcd4, 4.2], [11.82, 0xe6e4dc, 3.6]]) { rod(b, 'plain', [x, .05, -.05], [x, y, -.05], .03, c, 8); rod(b, 'plain', [x, y, -.05], [x + .02, y, .02], .03, c, 8); } plate(b, 12.22, 1.6, 0); for (const [x, z, a] of [[12.0, -.35, .2], [11.6, -.5, -.3]]) carton(b, x, z, .42, .3, .34, a, r, 0); b.box('dark', 12.25, 12.5, 0, .16, -.4, -.16, 0x3a3b3d, 'b');
  turf(b, 12.2, 17.2, -3.4, -.06, r); ac(b, 10.4, 3.4, r); ac(b, 6.4, 3.3, r); for (const x of [1, 7, 16.8]) stick(b, K.drift, x, x + 3, 0, .5, -.006); drift(b, len);
}

const zm = e => e.n[1] < -.9, HERE = { 34: [stone, zm], 12: [meat, e => e.n[1] > .9] };
export const FRONT_GLOW = GLOW1;
const mine = (L, q) => { const h = HERE[L.id]; return !!h && h[1](q.e) && q.len > 8; };
export const ownWall = (L, q) => mine(L, q) || own1(L, q);
export const isRow = L => !!HERE[L.id] || isRow1(L);
export function row(b, L, far = false) { if (isRow1(L)) row1(b, L, far); if (HERE[L.id]) for (const q of design(L).E) if (mine(L, q)) { b.at(q.M); HERE[L.id][0](b, L, q, far); b.at(null); } }

// July 2024 street-facing elevation. The return around the cut corner is separate.
function ceramicFront(b,L,q,far,bays){
  const w=q.len,m=w/2,c=0xeeeae2,blue=0x254dba;
  wall(b,L,w,bays.map(([a,e])=>cut(a,e,.18,3)),c,far);
  for(const [a,e,key] of [[0,m,'bdoor'],[m,w,'sommur']]){
    streetSheet.sign(b,key,a+.09,e-.09,3.27,5.21,.36,0x171619,far);
    b.at(q.M);
    if(!far&&key==='bdoor'){
      for(const [x,n] of [[1.55,25],[3.03,40],[5.49,25],[7.36,40]])
        streetSheet.print(b,'westShopup','offer'+n,x+.39,x-.39,1.33,2.61,-.16);
      // Paired stone sample racks, clear of both entrances.
      for(const x of [.65,8.48]){
        b.box('metal',x-.51,x+.51,.03,.17,-2.12,-1.4,0x484647);
        for(let j=0;j<4;j++){
          const z=-2.1+j*.17;
          b.box('stone',x-.43,x+.43,.17,.83+j*.14,z,z+.075,[0xbeb7a4,0x59575a,0xe9dfd0,0x817568][j]);
        }
      }
    }
  }
  for(const x of [1,w-2])for(const y of [6,9.1])jali(b,x+.5,y,y+1.65,1,0xa39889,far);
  for(const x of [m-4.8,m+3.15])b.box('render',x,x+1.65,5.34,10.83,-.18,0,blue);
  b.box('render',m-3.15,m+3.15,9.27,10.83,-.18,0,blue);
  b.box('render',m-.82,m+.82,6,7.65,-.19,0,blue);
  if(!far){
    for(let x=.45;x<w;x+=1.55)b.face('plain',x,x+.016,5.35,L.h,-.21,0x8c8a84);
    for(let y=5.36;y<L.h;y+=1.55)b.face('plain',0,w,y,y+.018,-.21,0x8c8a84);
  }
}
