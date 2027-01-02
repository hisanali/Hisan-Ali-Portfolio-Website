// Beautiful Touch kitchen showroom on the side street.
// Letters are our own open type. Telephone and registration numbers, a neighbour's half-seen board and small print nobody could read are left out.
import * as THREE from 'three';
import { place } from '../build.js';
import { rng } from '../build-rng.js';
import { D as K, stick, lay } from '../decals.js';
import { ac } from '../fittings.js';
import { line } from '../boards.js';
import { design, shade } from './houses.js';
import { plate, rod, sub } from './row.js';
import { kit, spots, wide, wall, cut, unseen } from './row2.js';
import { drift, den } from './row3.js';
import { plates } from './row5.js';
import { ownWall as own6, isRow as isRow6, row as row6 } from './row6.js';
import { FORE } from './fore.js';
import { indoors } from './lamplit.js';
import { NAMED } from './real.js';
const PI = Math.PI, RED = '#f0141c', W1 = '#fbfbf8';

/* ---- the painted sheet: each part [x, y, w, h] on 2048 by 1024 ---- */
const S = { ta: [0, 0, 1500, 180], te: [0, 190, 1500, 130], sa: [0, 330, 1500, 382], lat: [1510, 0, 256, 512], hex: [1776, 0, 256, 512], mar: [1510, 520, 500, 300], card: [0, 720, 420, 130], fro: [430, 720, 256, 256] };
const GROUND = { ta: '#a9a8b0', te: '#a9a8b0', sa: '#121019' };
const LETTERS = {
  ta(g, w, h) { wide(g, 'اللمسة الجميلة للخزائن والمطابخ', 'sK', w * .5, h * .5, w * .985, h * 1.25, RED, 1.12); },
  // one letter of this sign has gone out
  te(g, w, h) { const T = 'BEAUTIFUL TOUCH FOR DRESSING ROOM & KITCHENS', i = T.indexOf('SSING'), px = h * 1.02; g.save(); g.font = px + 'px sA,sans-serif'; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; const m = s => g.measureText(s).width, k = w * .985 / m(T); g.translate(w * .0075, h * .93); g.scale(k, 1); for (const [s, a, c] of [[T.slice(0, i), 0, RED], [T[i], m(T.slice(0, i)), '#4a1216'], [T.slice(i + 1), m(T.slice(0, i + 1)), RED]]) { g.fillStyle = c; g.fillText(s, a, 0); } g.restore(); },
  sa(g, w, h) { wide(g, 'بيع و تركيب الزجاج ومنتجات الديكور', 'sL', w * .5, h * .25, w * .965, h * .46, '#f6d21c', 1.3); wide(g, 'INSTALLATION OF GLASS', 'sB', w * .5, h * .595, w * .86, h * .27, W1, 1.12); wide(g, 'DECOR & STAINLESS STEEL', 'sB', w * .5, h * .855, w * .94, h * .27, W1, 1.12); }
};
/** eight-pointed star of an arabesque */
const star = (g, x, y, R, q) => { g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8, r = i % 2 ? R * q : R; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); };
const STUCK = {
  // cut steel: stars and a lattice, open between
  lat(g, w, h) { g.strokeStyle = '#d9d3c4'; g.lineWidth = 7; const s = w / 2; for (let j = -1; j < 5; j++) for (let i = -1; i < 3; i++) { const x = i * s + s / 2, y = j * s + s / 2; star(g, x, y, s * .5, .72); g.stroke(); star(g, x, y, s * .24, .62); g.stroke(); g.beginPath(); g.arc(x + s / 2, y + s / 2, s * .17, 0, 7); g.stroke(); } g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); },
  // the pierced screen upstairs: small hexagons
  hex(g, w, h) { g.fillStyle = '#3c3936'; g.fillRect(0, 0, w, h); g.strokeStyle = '#cfc6b6'; g.lineWidth = 3.2; const r = 12, dx = r * 1.732; for (let j = 0, y = 0; y < h + r; j++, y += r * 1.5) for (let x = j % 2 ? dx / 2 : 0; x < w + dx; x += dx) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = PI / 6 + i * PI / 3; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.stroke(); } },
  // black marble with white veins
  mar(g, w, h) { g.fillStyle = '#1d1f22'; g.fillRect(0, 0, w, h); const r = rng(77); for (let i = 0; i < 46; i++) { let x = r() * w, y = r() * h, a = r.r(-.9, .5); g.strokeStyle = `rgba(214,212,206,${r.r(.1, i % 6 ? .3 : .75)})`; g.lineWidth = r.r(.6, i % 6 ? 1.5 : 2.6); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { a += r.r(-.5, .5); x += Math.cos(a) * r.r(8, 26); y += Math.sin(a) * r.r(8, 26); g.lineTo(x, y); } g.stroke(); } },
  // the small red boards: a white edge and one long stroke of writing, too faint in the photograph to read
  card(g, w, h) { g.fillStyle = '#6e1420'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ece6e4'; g.lineWidth = 6; g.strokeRect(4, 4, w - 8, h - 8); g.strokeStyle = 'rgba(236,206,204,.8)'; g.lineCap = 'round'; g.lineWidth = 7; g.beginPath(); g.moveTo(w * .8, h * .5); g.quadraticCurveTo(w * .77, h * .63, w * .7, h * .62); g.lineTo(w * .5, h * .62); g.moveTo(w * .43, h * .63); g.lineTo(w * .26, h * .62); g.quadraticCurveTo(w * .2, h * .62, w * .2, h * .74); g.stroke(); },
  // squares sand-blasted into a sheet of glass
  fro(g, w, h) { g.fillStyle = '#66757c'; g.fillRect(0, 0, w, h); g.fillStyle = '#b9c8cc'; for (let j = 0; j < 10; j++) for (let i = 0; i < 4; i++) g.fillRect(w * (.05 + i * .235), h * (.015 + j * .098), w * .2, h * .08); }
};
const { materials, print, raised } = kit(S, GROUND, LETTERS, STUCK, 'duo');
/** the lit sheet, and the same unlit for marble, screens and samples */
export const duoMaterials = W => { materials(W); const m = W.m.duodull = W.m.duo.clone(); m.emissive.set(0); m.emissiveMap = null; m.emissiveIntensity = 0; };
const put = (b, n, a, e, p, q, z, far, off = .06) => far ? print(b, 'duo', n, a, e, p, q, z - .015) : raised(b, n, a, e, p, q, z - .004, off);
const joints = (b, x0, x1, y0, y1, z, step, c) => { for (let x = x0 + step; x < x1 - .3; x += step) b.box('plain', x - .005, x + .005, y0, y1, z - .003, z, c, 'stb'); };
/** a frame of four bars round an opening */
const frame = (b, m, x0, x1, y0, y1, z0, z1, t, c) => { b.box(m, x0, x0 + t, y0, y1, z0, z1, c, ''); b.box(m, x1 - t, x1, y0, y1, z0, z1, c, ''); b.box(m, x0 + t, x1 - t, y1 - t, y1, z0, z1, c, ''); b.box(m, x0 + t, x1 - t, y0, y0 + t, z0, z1, c, ''); };

/* ---- 35: Beautiful Touch and its row ---- */
/** cabinets in a run: n doors with a dark shadow line between them */
const doors = (b, x0, x1, y0, y1, z, d, n, c, m = 'plain') => { b.box(m, x0, x1, y0, y1, z + .02, z + d, c, ''); const w = (x1 - x0) / n; for (let i = 0; i < n; i++) b.box(m, x0 + i * w + .004, x0 + (i + 1) * w - .004, y0 + .004, y1 - .004, z, z + .02, c, 's'); };
/** a painted door with a raised edge, facing +x (the units along the viewer's right-hand wall) */
const shaker = (b, x, z0, z1, y0, y1, c) => { const t = .065; b.box('plain', x, x + .02, y0, y1, z0 + .004, z1 - .004, c, 'w'); for (const [p, q, a, e] of [[y0, y0 + t, z0, z1], [y1 - t, y1, z0, z1], [y0, y1, z0, z0 + t], [y0, y1, z1 - t, z1]]) b.box('plain', x + .02, x + .034, p, q, a + .004, e - .004, shade(c, 1.03), 'w'); b.box('plain', x + .06, x + .062, y0 + t * 1.7, y1 - t * 1.7, z0, z0, c, ''); };
/** a garden chair: woven back and seat slung between black tubes, looking at the street */
const sling = (b, x, z, a) => sub(b, place(x, 0, z, a), () => { const T = 0x1c1c1e, C = 0x7a6c5e, P = [[-.02, .44, -.27], [-.02, .41, .16], [0, .72, .27], [0, 1.0, .37]]; for (const s of [-1, 1]) { const X = s * .27; let p = null; for (const q of P) { const v = [X, q[1], q[2]]; if (p) rod(b, 'metal', p, v, .014, T, 7); p = v; } rod(b, 'metal', [X * 1.08, 0, -.32], [X * 1.05, .64, -.22], .016, T, 7); rod(b, 'metal', [X * 1.05, .64, -.22], [X * 1.05, .66, .26], .019, T, 7); rod(b, 'metal', [X * 1.05, .42, -.02], [X * 1.1, 0, .36], .016, T, 7); } rod(b, 'metal', [-.27, .43, -.27], [.27, .43, -.27], .013, T, 7); rod(b, 'metal', [-.27, 1.0, .37], [.27, 1.0, .37], .013, T, 7); for (let i = 1; i < P.length; i++) { const [, y, u] = P[i - 1], [, Y, U] = P[i]; b.quad('fabric', [.26, y, u], [-.26, y, u], [-.26, Y, U], [.26, Y, U], shade(C, 1 + i * .04)); b.quad('fabric', [-.26, y - .004, u + .004], [.26, y - .004, u + .004], [.26, Y - .004, U + .004], [-.26, Y - .004, U + .004], shade(C, .8)); } });
/** an areca palm in the window */
const areca = (b, x, z, r) => { b.cyl('plain', x, .1, z, .15, .12, .26, 16, 0x2a2b2d); for (let i = 0; i < 15; i++) { const a = i * 2.4, l = r.r(.24, .46), h = r.r(1.15, 1.62), q = t => [x + Math.cos(a) * l * t * t, .34 + (h - .34) * (t * 1.55 - t * t * .55), z + Math.sin(a) * l * t * t]; rod(b, 'plain', q(0), q(.6), .009, 0x6f7f3c, 5); for (let j = 4; j < 13; j++) { const t = j / 12, p = q(t), L = .25 * (1.25 - t), c = [0x35702a, 0x4a8534, 0x2c6124][(i + j) % 3]; for (const s of [-1, 1]) { const u = a + s * 1.0, e = [p[0] + Math.cos(u) * L, p[1] - .03, p[2] + Math.sin(u) * L], w = .02; b.quad('leaf', [p[0], p[1] - w, p[2]], [p[0], p[1] + w, p[2]], [e[0], e[1] + .002, e[2]], [e[0], e[1] - .002, e[2]], c); } } } };
/** the arched windows and the pierced screens of the floor above */
const ARCH = [[2.0, 1.5], [6.0, 1.5], [13.1, 1.5], [18.6, 1.5]], SCREEN = [8.9, 15.9], SILL = 5.62, SPR = 6.62, TOP = 7.1;
function upstairs(b, far, C) {
  for (const [x, w] of ARCH) { const h = w / 2, o = new THREE.Shape(); o.moveTo(x - h, SPR); o.lineTo(x - h, TOP); o.lineTo(x + h, TOP); o.lineTo(x + h, SPR); o.absellipse(x, SPR, h, TOP - SPR - .02, 0, PI, false); if (far) continue; b.geo('render', new THREE.ExtrudeGeometry(o, { depth: .14, bevelEnabled: false, curveSegments: 12 }), C, place(0, 0, 0)); for (let i = 0; i < 12; i++) { const a = i * PI / 12, e = (i + 1) * PI / 12, p = (t, k) => [x + Math.cos(t) * (h + k), SPR + Math.sin(t) * (TOP - SPR - .02 + k), -.05]; b.quad('render', p(e, 0), p(a, 0), p(a, .13), p(e, .13), shade(C, 1.05)); b.quad('render', p(e, .13), p(a, .13), [p(a, .13)[0], p(a, .13)[1], 0], [p(e, .13)[0], p(e, .13)[1], 0], shade(C, .95)); } for (const s of [-1, 1]) b.box('render', x + s * (h + .065) - .065, x + s * (h + .065) + .065, SILL, SPR, -.05, 0, shade(C, 1.05), 's'); b.box('render', x - h - .16, x + h + .16, SILL - .08, SILL, -.09, 0, shade(C, 1.06), 's'); for (let i = 0; i <= 4; i++) b.box('plain', x - h + w * i / 4 - .02, x - h + w * i / 4 + .02, SILL, TOP, .09, .14, 0x4a3a31, ''); for (const y of [SILL + .03, SILL + .5, SPR]) b.box('plain', x - h, x + h, y - .02, y + .02, .088, .14, 0x4a3a31, ''); }
  for (const x of SCREEN) { if (far) { b.face('wall', x - .78, x + .78, SILL, 7.9, -.03, 0x8f887c); continue; } print(b, 'duodull', 'hex', x + .78, x - .78, SILL, 7.9, .05); frame(b, 'render', x - .9, x + .9, SILL - .1, 8.02, -.05, .06, .12, shade(C, 1.05)); }
}
function kitchen(b, r) {
  const a = 4.24, e = 9.92, D = 5.7, H = 3.3, BEI = 0xcfc8b8, GRY = 0x84868a, WHT = 0xe9ebec, OAK = 0xa8713f, WAL = 0x553726; den(b, a, e, H, D, 0xeeeeec); b.box('plain', a, e, H - .02, H - .012, 0, D, 0xf6f6f4, 't'); b.flat('tile', a, e, 0, D, .1, 0xf3ece0); for (let x = a + .8; x < e; x += .8) b.box('plain~', x - .003, x + .003, .1, .102, 0, D, 0xd2cdc3, 'bnsew'); for (let z = .8; z < D; z += .8) b.box('plain~', a, e, .1, .102, z - .003, z + .003, 0xd2cdc3, 'bnsew');
  // the show kitchen along the back: pale tall units, black marble between them, oak boxes above it
  const z = D - .62, F = .1; b.box('dark', 5.7, 9.74, F, .18, z + .06, D, 0x2a2623, 'b'); doors(b, 9.1, 9.74, .18, 2.02, z, .6, 1, BEI); doors(b, 5.7, 6.2, .18, 2.02, z, .6, 1, BEI); doors(b, 5.7, 9.74, 2.03, 2.5, z, .6, 5, BEI); b.box('plain', 5.7, 9.74, 2.5, 2.84, z + .04, D, GRY, 's'); for (const [p, q] of [[.18, .4], [.41, .62], [.63, .84]]) doors(b, 6.2, 9.1, p, q, z, .58, 4, BEI); for (const y of [.405, .625]) b.box('dark', 6.2, 9.1, y - .012, y + .012, z - .002, z + .01, 0x2a2825, 's'); b.box('tile', 6.2, 9.1, .84, .88, z - .03, D, 0x202225, ''); print(b, 'duodull', 'mar', 9.1, 6.2, .88, 1.52, D - .04); b.box('dark', 7.75, 8.35, .88, .888, z + .1, z + .5, 0x0c0d0e, 'b');
  doors(b, 6.5, 7.4, 1.5, 2.02, D - .4, .36, 1, OAK, 'wood'); doors(b, 7.75, 9.1, 1.5, 2.02, D - .4, .36, 2, 0x2d2f32); for (const x of [6.2, 7.4]) { b.box('wood', x + .02, x + .32, 1.5, 2.02, D - .06, D - .04, WAL, 's'); frame(b, 'wood', x, x + .34, 1.5, 2.02, D - .4, D - .04, .022, OAK); b.box('wood', x, x + .34, 1.75, 1.77, D - .38, D - .04, OAK, ''); b.geo('plain', new THREE.SphereGeometry(.05, 8, 6), 0xe4dfd0, place(x + .17, 1.83, D - .22)); } b.box('neon', 6.25, 9.05, 1.488, 1.498, D - .3, D - .27, 0xfff0d2, 't');
  // the viewer's right: white panelled units with glass uppers, then an open walnut wardrobe and a mirror
  const X = a + .6; b.box('plain', a, X, F + .08, .9, .95, 2.7, WHT, 'b'); b.box('dark', a, X - .05, F, F + .08, 1.0, 2.7, 0x55585b, 'b'); b.box('stone', a, X + .05, .9, .94, .9, 2.72, 0x6d5b49, ''); for (const [p, q] of [[.98, 1.4], [1.82, 2.24], [2.26, 2.68]]) shaker(b, X, p, q, .2, .88, WHT); for (const [p, q] of [[.2, .42], [.43, .65], [.66, .88]]) shaker(b, X, 1.41, 1.81, p, q, WHT); for (const [zz, y] of [[1.36, .78], [1.61, .77], [1.61, .54], [1.61, .31], [1.86, .78], [2.3, .78]]) b.cyl('metal', X + .05, y, zz, .016, .016, .02, 8, 0x3a3228);
  b.box('plain', a, a + .33, 1.66, 2.62, .95, 2.4, WHT, ''); for (const p of [.97, 1.45, 1.93]) { shaker(b, a + .33, p, p + .46, 1.67, 2.61, WHT); if (p < 1.9 && p > 1.4) { b.box('glass', a + .345, a + .35, 1.78, 2.5, p + .08, p + .38, 0xffffff, ''); for (const y of [2.0, 2.24]) b.box('plain', a + .35, a + .362, y, y + .02, p + .07, p + .39, WHT, ''); } } b.box('wood', a + .1, a + .12, .94, 1.4, 1.2, 1.75, 0xb08a58, ''); for (let i = 0; i < 6; i++) b.geo('wood', new THREE.BoxGeometry(.02, r.r(.28, .42), .3).rotateZ(-.12), [0xc9a878, 0x6d5a48, 0xe0d8c8, 0x8d8a84, 0x3f3a36, 0xb58a57][i], place(a + .14 + i * .03, 1.12, 1.1 + i * .2)); b.box('metal', a + .2, a + .5, .945, 1.0, 1.95, 2.4, 0xbcc1c3, 'b'); { let p = [a + .18, .94, 2.18]; for (const q of [[a + .18, 1.24, 2.18], [a + .26, 1.3, 2.18], [a + .34, 1.2, 2.18]]) { rod(b, 'metal', p, q, .012, 0xc6cacc, 7); p = q; } }
  b.box('wood', a, a + .03, F, 2.7, 2.78, 4.2, 0x7a5236, ''); for (const p of [2.76, 3.5, 4.2]) b.box('wood', a, a + .62, F, 2.72, p, p + .04, WAL, ''); for (const y of [F, .75, 1.15, 1.55, 2.05, 2.7]) b.box('wood', a, a + .6, y, y + .03, 2.8, 4.2, 0x8a5c3b, ''); b.box('neon', a + .56, a + .57, .2, 2.6, 2.805, 2.815, 0xfff1d8, ''); b.box('wood', a, a + .62, F, 2.6, 4.26, 5.0, WAL, ''); b.box('metal', a + .62, a + .626, .2, 2.5, 4.34, 4.92, 0xbfcad0, ''); for (let i = 0; i < 5; i++) b.box('fabric', a + .1, a + .5, .78 + (i % 2) * .8, .8 + (i % 2) * .8 + r.r(.08, .2), 2.9 + i * .24, 3.08 + i * .24, r.pick([0xe4dfd4, 0x6b6e72, 0xb9a78c]), 'b');
  // the viewer's left: pale wall cupboards, a black marble panel and the television
  b.box('plain', e - .36, e, 2.1, 2.9, .8, 2.7, BEI, ''); for (const p of [1.42, 2.06]) b.box('dark', e - .364, e - .36, 2.1, 2.9, p, p + .008, 0x6b665c, ''); sub(b, place(e - .02, 0, 2.7, PI / 2), () => print(b, 'duodull', 'mar', 0, -2.0, .1, 2.9, 0)); b.box('dark', e - .1, e - .04, 1.35, 1.95, 1.35, 2.35, 0x0d0e10, ''); rod(b, 'plain', [e - .03, 1.35, 1.8], [e - .05, .3, 1.65], .007, 0x1a1a1b);
  // a black desk with its papers, chairs, and a small stand-up card
  b.box('dark', 7.85, 9.55, .8, .84, .95, 1.65, 0x17181a, ''); b.box('dark', 7.9, 9.5, .32, .8, 1.02, 1.05, 0x17181a, ''); for (const x of [7.9, 9.45]) b.box('dark', x, x + .05, .1, .8, 1.0, 1.6, 0x17181a, ''); b.box('plain', 8.75, 9.15, .84, 1.02, 1.1, 1.12, 0xdfe5e6, 'b'); b.geo('dark', new THREE.BoxGeometry(.34, .22, .015).rotateX(.25), 0x141518, place(8.35, .96, 1.35)); b.box('dark', 8.2, 8.52, .84, .855, 1.1, 1.32, 0x1c1d20, 'b'); b.box('plain', 7.95, 8.15, .84, .87, 1.15, 1.45, 0xf0f0ec, 'b');
  sub(b, place(9.15, .1, 2.15, .15), () => { b.cyl('metal', 0, 0, 0, .28, .28, .03, 12, 0x26272a); b.cyl('metal', 0, .03, 0, .03, .03, .38, 8, 0x26272a); b.box('fabric', -.25, .25, .42, .5, -.24, .24, 0x1b1c1f, ''); b.geo('fabric', new THREE.BoxGeometry(.48, .66, .07, 3, 3, 1).rotateX(.14), 0x1b1c1f, place(0, .88, .27)); });
  const tub = (x, zz, t) => sub(b, place(x, .1, zz, t), () => { b.geo('fabric', new THREE.CylinderGeometry(.25, .22, .06, 18), 0x24262a, place(0, .45, 0)); b.geo('fabric', new THREE.CylinderGeometry(.28, .26, .3, 18, 1, true, PI * -.12, PI * 1.24), 0x24262a, place(0, .64, 0)); b.geo('fabric', new THREE.TorusGeometry(.28, .018, 6, 18, PI * 1.24).rotateX(PI / 2).rotateY(PI * .62), 0x1b1c1f, place(0, .79, 0)); for (const [u, v] of [[-.19, -.19], [.19, -.19], [-.19, .19], [.19, .19]]) rod(b, 'metal', [u, .44, v], [u * 1.15, 0, v * 1.15], .011, 0x17181a, 6); }); tub(6.95, .95, -PI / 2); tub(8.95, .6, PI); tub(8.2, .55, PI - .2); areca(b, 7.2, .42, r);
  // track lamps, and an air conditioner high on the right-hand wall
  b.box('metal', 4.9, 8.6, H - .1, H - .07, 1.9, 1.93, 0xd9dcdd, ''); for (const x of [5.2, 5.5, 5.75, 6.7, 6.95, 7.25, 8.3]) { b.geo('plain', new THREE.CylinderGeometry(.03, .045, .13, 10).rotateX(-.6), 0xe9ebec, place(x, H - .2, 1.92)); b.geo('glow', new THREE.CircleGeometry(.04, 10).rotateX(PI / 2 - .6), 0xffffff, place(x, H - .256, 1.958)); } b.box('plain', a, a + .22, 2.82, 3.1, 1.0, 1.85, 0xeef0f0, ''); b.box('dark', a + .14, a + .222, 2.83, 2.86, 1.05, 1.8, 0x5d6163, ''); for (const x of [5.6, 8.4]) b.box('neon', x - .6, x + .6, H - .05, H - .02, 3.4, 3.48, 0xf6f9ff, 't');
}
function touch(b, L, q, far) {
  const len = q.len, r = rng(35), C = 0xd8d0c3, G = 0xa9a8b0, MR = 0x74191f, x0 = 3.86, x1 = 10.36, y0 = 3.18, y1 = 5.2, Y = 3.1, A = [7.87, 9.83], B = [4.31, 7.46], Z = -.6, m = far ? 'wall' : 'board', sh = [[.5, 3.45, 0, 0x55585d], [10.95, 14.5, 0, 0x4f5257], [15.3, 17.8, 1, 0x6b6660], [18.2, 20.5, 1, 0x6b6660]];
  wall(b, L, len, [cut(...A, 0, Y), cut(...B, 0, Y), ...sh.map(([a, e]) => cut(a, e, 0, 2.95)), ...ARCH.map(([x, w]) => ({ x0: x - w / 2, x1: x + w / 2, y0: SILL, y1: far ? SPR + .3 : TOP, d: .2, nx: 1, f: 0x4a3a31 })), ...SCREEN.map(x => cut(x - .78, x + .78, SILL, 7.9))], C, far); upstairs(b, far, C);
  // the silver boards: this shop's, its neighbour's in line with it, and the next one standing further out
  b.box(m, .05, x1, y0, y1, Z, .02, G, ''); b.box(m, x1, 14.9, 3.5, y1 + .06, Z - .28, .02, G, ''); b.box(m, 0, x1, y1, y1 + .25, Z - .2, .02, MR, ''); b.box(m, x1, 15.0, y1 + .06, y1 + .31, Z - .48, .02, MR, ''); b.box('plain', x0 - .006, x0 + .006, y0, y1, Z - .003, Z, 0x55555a, 'stb');
  put(b, 'ta', x1 - .07, x0 + .1, 4.47, 5.17, Z, far, .1); put(b, 'te', x1 - .05, x0 + .06, 4.05, 4.45, Z, far, .1);
  for (const [a, e, k, c] of sh) unseen(b, a, e, 2.95, k, c, far, r);
  for (const [a, e, c] of [[A[1], 10.52, 0x9396a0], [A[0] - .41, A[0], 0x7d818c], [x0 - .12, B[0], 0x9396a0], [10.52, 10.92, MR], [14.5, 14.9, G]]) b.box(m, a, e, 0, y0, -.06, .02, c, 's');
  if (far) { for (const [a, e] of [A, B]) b.pane(a, e, .1, Y, -.03, 2, 7, 3); return; }
  joints(b, x0, x1, y0, 4.05, Z, 1.42, 0x6d6c73); joints(b, .05, x0, y0, y1, Z, 1.3, 0x7f7e85); joints(b, x1, 14.9, 3.5, y1, Z - .28, 1.5, 0x7f7e85); for (const [x, y] of [[9.95, 3.71], [8.42, 3.71], [6.94, 3.71], [5.45, 3.71], [9.2, 3.31], [6.22, 3.31]]) { b.box('plain', x - 1.06, x, y, y + .34, Z - .025, Z, 0xe9e5e3, 's'); print(b, 'duodull', 'card', x - .01, x - 1.05, y + .01, y + .33, Z - .028); }
  b.box('plain', x1, 14.9, 3.48, 3.5, Z - .28, 0, 0xe4dccb, 's'); spots(b, [11.6, 13.4], 3.48, -.5); b.box('plain', .05, x1, y0 - .01, y0, Z, 0, 0xe4dccb, 's'); b.box('neon', x0, x1, y1 - .02, y1 + .004, Z - .03, Z - .012, 0xff2a22, '');
  // light strips run up both sides and across the head of the opening
  for (const x of [A[1] + .02, B[0] - .05]) b.box('neon', x, x + .03, .3, Y + .04, -.085, -.06, 0xffffff, 's'); b.box('neon', B[0], A[1], Y + .03, Y + .06, -.1, -.07, 0xfff6df, 's'); b.box('plain', B[0], A[1], Y - .12, Y + .03, -.03, .2, 0xe0d8bd, ''); rod(b, 'plain', [B[0] - .05, 2.35, -.08], [B[0] - .34, 1.35, -.09], .008, 0xe8e8e6);
  b.box('tile', A[1], 10.52, 0, .42, -.075, -.06, 0xc9cbd2, 's'); b.box('tile', x0 - .12, B[0], 0, .42, -.075, -.06, 0xc9cbd2, 's'); plate(b, 7.67, 1.85, -.07); for (const [a, e] of [A, B]) b.box('tile', a, e, 0, .1, -.1, .3, 0xcfcac0, 'b');
  // black frames: a bar across the left window; a deep one over the doors with a post above it
  const T = 0x1f1d1d, z0 = .1, z1 = .18, J = 0x6d7f7e; for (const [a, e] of [A, B]) { b.face('glass', a, e, .1, Y - .12, .14, 0xffffff); for (const [p, q2, u, v] of [[a, a + .05, .1, Y - .1], [e - .05, e, .1, Y - .1], [a, e, Y - .16, Y - .1]]) b.box('metal', p, q2, u, v, z0, z1, T, ''); } b.box('metal', ...A, 2.2, 2.31, z0, z1, T, ''); b.box('metal', ...A, .1, .15, z0, z1, T, ''); b.box('metal', ...B, 2.36, 2.55, z0, z1, T, ''); b.box('metal', 5.78, 5.98, 2.55, Y - .1, z0, z1, T, '');
  for (const x of [6.74, 5.96, 5.17]) b.box('plain', x - .006, x + .006, .1, 2.36, .125, .14, J, 'stb'); b.box('metal', 6.74, B[1], .1, .16, z0, z1, T, ''); b.box('metal', B[0], 5.17, .1, .16, z0, z1, T, ''); for (const x of [5.9, 5.24]) b.box('metal', x - .06, x + .06, .1, .24, .09, .19, 0x151516, ''); for (const x of [5.9, 5.24]) b.box('metal', x - .07, x + .07, 2.28, 2.36, .1, .18, 0xaeb3b5, ''); b.box('metal', 6.0, 6.06, .98, 1.26, .09, .12, 0xb58d3c, 'n'); b.box('metal', 6.0, 6.06, .98, 1.26, .08, .1, 0xb58d3c, 's'); rod(b, 'metal', [6.03, 1.02, .05], [6.03, 1.22, .05], .012, 0xc79d47, 8);
  sub(b, place(0, 0, .2), () => indoors(b, () => kitchen(b, r))); for (let x = 0; x < len; x += 5.25) for (const [z, y] of [[-4.8, -9.6], [0, -4.8]]) b.quad('pave', [x + 5.25, .012, y], [x, .012, y], [x, .012, z], [x + 5.25, .012, z], 0xaaa09a, [[2 * x + 10.5, 2 * y], [2 * x, 2 * y], [2 * x, 2 * z], [2 * x + 10.5, 2 * z]]);
  // chairs put out for the evening, a drain cover, and a black cable laid over the paving
  for (const [x, z, t] of [[9.42, -.78, .1], [8.52, -.86, -.05], [7.72, -.84, .06]]) sling(b, x, z, t); b.box('stone', 7.95, 8.95, .01, .02, -2.32, -1.72, 0xa9a08f, 'b'); b.box('metal', 8.12, 8.78, .02, .026, -2.2, -1.84, 0x5e5850, 'b'); for (let i = 0; i < 9; i++) b.box('dark', 8.16 + i * .07, 8.19 + i * .07, .026, .028, -2.17, -1.87, 0x1a1816, 'bnsew'); { let p = [1.5, .025, -3.72]; for (let x = 2.3; x < 14; x += .8) { const q2 = [x, .025, -3.7 + Math.sin(x * 1.3) * .05 + (x > 9 ? .09 : 0)]; rod(b, 'plain', p, q2, .016, 0x1b1b1c, 5); p = q2; } }
  drift(b, 3.8); sub(b, place(10.5, 0, 0), () => drift(b, len - 10.5)); stick(b, K.drift, 0, 3.8, 0, .4, -.02); stick(b, K.rust, 11.2, 13.4, 4.5, y1, Z - .285); ac(b, 11.2, 6.2, r); ac(b, 17.2, 6.0, r);
}

export const FRONT_GLOW = [[-176.9, 1.5, 22.3, 5.5, .42], [-176.9, 1.5, 25.4, 5.5, .42], ...[['murjan', 7.6], ['murjan', 12.6], ['redline', 3.5], ['redline', 9.5], ['redline', 15.5], ['iron', 6], ['iron', 12.5], ['iron', 19]].map(([k, x]) => { const [X, Z] = FORE[k].w(x, -2.2); return [X, 1.5, Z, 6, .34]; })];

/* ---- which wall is whose ---- */
const HERE = { 35: [touch, e => e.n[0] < -.9] };
export const ownWall = (L, q) => HERE[L.id] ? HERE[L.id][1](q.e) : own6(L, q);
export const isRow = L => !!HERE[L.id] || isRow6(L);
export function row(b, L, far = false) { const h = HERE[L.id]; if (!h) return row6(b, L, far); for (const q of design(L).E) if (h[1](q.e)) { b.at(q.M); h[0](b, L, q, far); b.at(null); } }
void lay;
