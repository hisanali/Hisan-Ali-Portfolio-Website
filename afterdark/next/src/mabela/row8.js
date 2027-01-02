// The second stretch, south along Halban Street, drawn from customers' photographs: Abu Myra United's blue front (July 2022), the row of building showrooms beside it (Protail, Kingdom Doors, the fire and safety shop and the Flooring Studio, 2026), Al Maha's petrol station after dark (May 2021), Acme's long board (2019), Nokhetha Tea and the barber (2020), Ibn Saqer's tuning shed at night (2026), the inside of Kingdom Home (2022) and a store's roller gate.
// Letters are our own open type and no maker's mark is copied. Phone and registration numbers, paint makers' badges and print nobody could read are left out. The open map has no outlines for 500 to 504: their places come from the map pins, their sizes from the photographs.
import * as THREE from 'three';
import { place } from '../build.js';
import { rng } from '../build-rng.js';
import { D as K, stick } from '../decals.js';
import { ac } from '../fittings.js';
import { line } from '../boards.js';
import { design, shade, roller, chair, tyres } from './houses.js';
import { plate, rod, sub, slab } from './row.js';
import { kit, spots, wide, wall, cut, unseen } from './row2.js';
import { drift, den, carton, pile, rolled, opened } from './row3.js';
import { FRONT_GLOW as GLOW7, ownWall as own7, isRow as isRow7, row as row7 } from './row7.js';
import { indoors } from './lamplit.js';
import { STUDIO } from './lots.js';
const PI = Math.PI, W1 = '#f7f7f3', CRIM = '#a3203a';

/* ---- the painted sheet: each part [x, y, w, h] on 2048 by 1024 ---- */
const S = { crest:[0,870,250,140], brand500:[258,870,250,140], distance500:[516,870,250,140], abu: [0, 0, 1400, 145], pro: [1410, 0, 638, 122], drs: [0, 150, 900, 118], fire: [910, 150, 590, 118], ban: [1510, 130, 538, 112], flo: [0, 275, 1000, 137], rd: [1010, 275, 480, 100], acme: [0, 420, 1400, 92], maha: [1500, 250, 548, 112], diesel: [1500, 370, 200, 130], acc: [1710, 370, 338, 130], pump: [0, 520, 700, 90], tea: [710, 520, 560, 112], barb: [1280, 520, 440, 90], menu: [1730, 510, 160, 230], hair: [1900, 510, 148, 230], ibn: [0, 640, 1200, 130], king: [0, 780, 700, 80], kingAr: [1440, 780, 590, 80], tot: [710, 780, 500, 80], open: [1220, 640, 240, 130], isl: [1220, 780, 200, 130] };
const GROUND = { abu: '#1d3192', pro: '#1c4247', drs: '#ecebe6', fire: '#ecebe6', flo: '#2b3a4a', acme: '#e2e2dc', maha: '#f4f4f1', acc: '#101112', pump: '#e9ecee', tea: '#e9e0c8', barb: '#0d0e10', ibn: '#0b0b0d', king: '#e4a330', kingAr: '#e4a330', tot: '#d9d8d2' };
const LETTERS = {
  crest(g,w,h){
    g.fillStyle='#c6332d';g.fillRect(0,0,w,h);
    // Leaping oryx, drawn at the same scale as the lower red panel.
    g.fillStyle='#fff9ea';
    g.fill(new Path2D('M62 137 L82 110 Q80 101 92 98 L130 87 L147 73 L153 65 L158 69 L168 76 L165 80 L156 77 L143 102 L159 100 L147 117 L143 116 L150 105 L133 111 L119 109 L93 116 L77 139 L72 139 L87 114 L67 139 Z'));
    g.strokeStyle=g.fillStyle;g.lineWidth=2.6;
    g.stroke(new Path2D('M155 71 Q140 54 101 36 M151 73 Q131 53 97 43 M91 99 L75 104 M119 107 L105 118 L94 135'));
  },
  brand500(g,w,h){
    g.fillStyle='#c6332d';g.fillRect(0,0,w,h);
    g.fillStyle='#fff9ea';g.fill(new Path2D('M62 0 L68 0 L50 21 Z M72 0 L77 0 L62 19 Z'));
    line(g,'المها','sG',w*.59,39,133,49,'#fff9ef');
    line(g,'al Maha','sD',w*.5,92,184,50,'#fff9ef');
  },
  distance500(g,w,h){
    g.fillStyle='#f7f4ea';g.fillRect(0,0,w,h);
    const red='#bb302c';
    line(g,'٥٠٠ متر','sG',89,40,159,44,red);
    line(g,'500m','sA',89,99,161,54,red);
    g.fillStyle=red;g.fillRect(181,29,43,82);g.fillRect(175,110,55,7);
    g.fillStyle='#faf6ed';g.fillRect(186,35,33,24);
    g.lineWidth=4;g.strokeStyle=red;
    g.stroke(new Path2D('M221 67 Q230 66 230 78 V91 Q238 102 238 88 V47 L228 36'));
  },
  abu(g, w, h) { wide(g, 'ابو ميرا المتحدة ش.م.م', 'sL', w * .36, h * .27, w * .42, h * .46, W1, 1.25); wide(g, 'ABU MYRA UNITED LLC', 'sA', w * .36, h * .63, w * .44, h * .3, W1, 1.2); line(g, 'Paints, Building Materials, Electrical, Furniture, Accessories, Glass Fittings, Industrial Equipment', 'sO', w * .36, h * .88, w * .56, h * .13, W1); line(g, 'Sadolin', 'sD', w * .77, h * .5, w * .15, h * .42, W1); line(g, 'Dulux', 'sD', w * .925, h * .5, w * .1, h * .42, W1); },
  pro(g, w, h) { line(g, 'برو تايل', 'sG', w * .5, h * .34, w * .7, h * .56, W1); line(g, 'سيراميك', 'sK', w * .5, h * .78, w * .4, h * .34, W1); },
  drs(g, w, h) { line(g, 'DOORS', 'sA', w * .19, h * .54, w * .3, h * .62, CRIM); line(g, 'الأبواب', 'sG', w * .81, h * .52, w * .28, h * .78, CRIM); const X = w * .5; g.strokeStyle = '#b88a35'; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(X - 46, h * .5); g.lineTo(X - 46, h * .2); g.lineTo(X - 22, h * .36); g.lineTo(X, h * .1); g.lineTo(X + 22, h * .36); g.lineTo(X + 46, h * .2); g.lineTo(X + 46, h * .5); g.closePath(); g.stroke(); line(g, 'kingdom doors', 'sD', X, h * .67, w * .2, h * .2, '#b88a35'); line(g, 'trading', 'sO', X, h * .86, w * .1, h * .12, '#8f7a4a'); for (const x of [.012, .888]) { g.fillStyle = '#17392c'; g.fillRect(w * x, h * .05, w * .1, h * .16); } },
  fire(g, w, h) { line(g, 'أنظمة الحريق والسلامة والأمن', 'sG', w * .5, h * .32, w * .86, h * .5, '#c0222b'); line(g, 'FIRE, SAFETY & SECURITY', 'sA', w * .5, h * .76, w * .88, h * .32, '#c0222b'); },
  flo(g, w, h) { line(g, 'استوديو الأرضيات', 'sG', w * .5, h * .33, w * .5, h * .56, W1); line(g, 'FLOORING STUDIO', 'sO', w * .5, h * .78, w * .5, h * .28, W1, { sp: .08 }); g.fillStyle = '#101418'; for (const x of [.008, .872]) { g.fillRect(w * x, h * .06, w * .12, h * .2); } line(g, 'استوديو الأرضيات', 'sK', w * .932, h * .16, w * .1, h * .13, W1); line(g, 'FLOORING STUDIO', 'sO', w * .068, h * .16, w * .1, h * .1, W1); },
  acme(g, w, h) { line(g, 'ذروة مسقط للتجارة مواد البناء ش.م.م', 'sG', w * .53, h * .29, w * .62, h * .5, '#1c2c66'); line(g, 'ACME MUSCAT BUILDING MATERIALS TRAD. L.L.C', 'sA', w * .53, h * .76, w * .84, h * .34, '#1c2c66'); g.fillStyle = '#2f7a45'; g.beginPath(); g.moveTo(w * .045, h * .16); g.lineTo(w * .075, h * .82); g.lineTo(w * .015, h * .82); g.fill(); },
  maha(g, w, h) { wide(g, 'المها', 'sL', w * .5, h * .5, w * .5, h * .92, '#d3131f', 1.25); },
  acc(g, w, h) { line(g, 'زينة وإكسسوارات', 'sG', w * .5, h * .17, w * .8, h * .3, '#f3cc1e'); line(g, 'المركبات والبطاريات', 'sG', w * .5, h * .42, w * .84, h * .27, W1); line(g, 'CAR ACCESSORIES', 'sA', w * .5, h * .66, w * .86, h * .19, '#f3cc1e'); line(g, '& BATTERIES', 'sA', w * .5, h * .87, w * .6, h * .19, '#e02a2a'); },
  pump(g, w, h) { line(g, 'PUMP·N·SHOP', 'sA', w * .54, h * .52, w * .8, h * .74, '#1c49b8', { sp: .04 }); g.fillStyle = '#e2502a'; g.beginPath(); g.arc(w * .07, h * .28, h * .15, 0, 7); g.fill(); g.lineWidth = h * .15; g.lineCap = 'round'; g.strokeStyle = '#e8842a'; g.beginPath(); g.moveTo(w * .045, h * .82); g.lineTo(w * .07, h * .55); g.lineTo(w * .1, h * .84); g.stroke(); },
  tea(g, w, h) { line(g, 'شاي النواخذة', 'sL', w * .56, h * .42, w * .64, h * .7, '#9a6a22'); line(g, 'الاصيل', 'sK', w * .4, h * .84, w * .2, h * .26, '#9a6a22'); g.strokeStyle = '#8a5c1e'; g.lineWidth = 5; const x = w * .11, y = h * .5, R = h * .3; for (const r of [R, R * .4]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); } for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .2; g.beginPath(); g.moveTo(x + Math.cos(a) * R * .4, y + Math.sin(a) * R * .4); g.lineTo(x + Math.cos(a) * R * 1.35, y + Math.sin(a) * R * 1.35); g.stroke(); } },
  barb(g, w, h) { line(g, 'BARBER SHOP', 'sA', w * .36, h * .5, w * .62, h * .52, W1); line(g, 'للرجال', 'sG', w * .84, h * .48, w * .24, h * .66, W1); },
  ibn(g, w, h) { wide(g, 'IBN SAQER PERFORMANCE', 'sA', w * .5, h * .52, w * .97, h * .78, '#ff2a2e', 1.15); },
  king(g,w,h){line(g,'Mamlkah Home','sA',w*.5,h*.5,w*.95,h*.84,'#232126');},
  kingAr(g,w,h){line(g,'مملكة هوم','sG',w*.5,h*.5,w*.94,h*.87,'#232126');},
  tot(g, w, h) { line(g, 'TOTAL TOOLS', 'sA', w * .5, h * .52, w * .8, h * .6, '#33413f', { sp: .05 }); }
};
const plateOf = (g, x, y, R, r) => { g.fillStyle = '#efece4'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); for (let i = 0; i < 9; i++) { g.fillStyle = r.pick(['#b5682c', '#d9a13f', '#6b3b1e', '#7d9a3c', '#c9402c', '#e3c37a']); g.beginPath(); g.arc(x + r.r(-.5, .5) * R, y + r.r(-.5, .5) * R, R * r.r(.16, .34), 0, 7); g.fill(); } };
const STUCK = {
  ban(g, w, h) { g.fillStyle = '#e8e4da'; g.fillRect(0, 0, w, h); g.fillStyle = '#b9242c'; g.fillRect(0, 0, w, h * .16); g.fillRect(0, h * .88, w, h * .12); const r = rng(5); for (let i = 0; i < 9; i++) { const x = w * (.05 + i * .107); g.fillStyle = ['#c9262c', '#2f3236', '#d99b22'][i % 3]; if (i % 3 === 0) { g.beginPath(); g.roundRect(x, h * .3, w * .035, h * .48, 6); g.fill(); g.fillStyle = '#222'; g.fillRect(x + w * .01, h * .22, w * .014, h * .1); } else if (i % 3 === 1) { g.fillRect(x, h * .4, w * .06, h * .3); g.fillStyle = '#8f979b'; g.fillRect(x + w * .008, h * .46, w * .044, h * .1); } else { g.beginPath(); g.arc(x + w * .025, h * .56, h * .17, 0, 7); g.fill(); g.fillStyle = '#e8e4da'; g.beginPath(); g.arc(x + w * .025, h * .56, h * .08, 0, 7); g.fill(); } } void r; },
  // red writing the picture does not let us read: left as sun-bleached traces, no made-up words
  rd(g, w, h) { g.fillStyle = '#e9e7e0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8393a'; g.lineWidth = 5; g.strokeRect(9, 9, w - 18, h - 18); g.fillStyle = 'rgba(184,57,58,.22)'; g.filter = 'blur(5px)'; const r = rng(31); for (const [y, k] of [[.36, .3], [.72, .16]]) for (let x = w * .16; x < w * .82;) { const l = w * r.r(.05, .13); g.fillRect(x, h * (y - k / 2), l, h * k); x += l + w * .022; } g.filter = 'none'; },
  diesel(g, w, h) { g.fillStyle = '#f2f2ee'; g.beginPath(); g.roundRect(0, 0, w, h, 16); g.fill(); g.fillStyle = '#e0701c'; g.beginPath(); g.roundRect(9, 9, w - 18, h - 18, 10); g.fill(); line(g, 'Diesel', 'sD', w / 2, h * .34, w * .7, h * .36, W1); line(g, 'ديزل', 'sG', w / 2, h * .7, w * .5, h * .36, W1); },
  menu(g, w, h) { g.fillStyle = '#15110e'; g.fillRect(0, 0, w, h); const r = rng(8); for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) { plateOf(g, w * (.28 + i * .45), h * (.2 + j * .215), w * .15, r); g.fillStyle = '#d9b25a'; g.fillRect(w * (.15 + i * .45), h * (.29 + j * .215), w * .26, 3); } g.fillStyle = '#e8c46a'; g.fillRect(w * .2, h * .045, w * .6, 7); },
  hair(g, w, h) { g.fillStyle = '#24272b'; g.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { const x = w * (.28 + i % 2 * .45), y = h * (.2 + (i >> 1) * .3); g.fillStyle = '#3a3f45'; g.fillRect(x - w * .2, y - h * .13, w * .4, h * .27); g.fillStyle = ['#b98662', '#a4714f', '#c79878'][i % 3]; g.beginPath(); g.ellipse(x, y + 4, w * .1, h * .075, 0, 0, 7); g.fill(); g.fillStyle = '#15120f'; g.beginPath(); g.ellipse(x, y - h * .035, w * (.105 + (i % 3) * .008), h * .05, 0, PI, 0); g.fill(); g.beginPath(); g.ellipse(x, y + h * .06, w * .07, h * .028, 0, 0, PI); g.fill(); } },
  open(g, w, h) { g.fillStyle = '#c0181f'; g.fillRect(0, 0, w, h); line(g, 'NOW', 'sA', w / 2, h * .3, w * .6, h * .36, W1); line(g, 'OPEN', 'sA', w / 2, h * .7, w * .76, h * .42, '#f6d21c'); },
  isl(g, w, h) { g.fillStyle = '#eceae4'; g.fillRect(0, 0, w, h); g.fillStyle = '#c0181f'; g.fillRect(0, 0, w, h * .24); g.fillStyle = '#1d2a22'; g.fillRect(w * .16, h * .36, w * .68, h * .34); line(g, '15.240', 'sD', w * .5, h * .53, w * .56, h * .24, '#b9e8b4'); g.fillStyle = '#8f9496'; g.fillRect(w * .16, h * .78, w * .68, h * .1); }
};
const { materials, print, raised } = kit(S, GROUND, LETTERS, STUCK, 'halb');
/** the lit sheet, and the same unlit for posters */
export const halbMaterials = W => { materials(W); const m = W.m.halbdull = W.m.halb.clone(); m.emissive.set(0); m.emissiveMap = null; m.emissiveIntensity = 0; };
const put = (b, n, a, e, p, q, z, far, off = .05) => far ? print(b, 'halb', n, a, e, p, q, z - .015) : raised(b, n, a, e, p, q, z - .004, off);
const dull = (b, n, a, e, p, q, z) => print(b, 'halbdull', n, a, e, p, q, z);
export const slabBoard = (b, x0, x1, y0, y1, d, c, far, skip = 's') => b.box(far ? 'wall' : 'board', x0, x1, y0, y1, -d, 0, c, skip);
/** a glass front: panes between bars, over a low sill, with one leaf of the door pushed aside */
export function glaze(b, x0, x1, Y, n, c, far, o = {}) {
  const z = o.z ?? -.01, s = o.sill ?? .1; if (far) { b.face('dark', x0, x1, 0, Y, z - .02, 0x2d363a); return; }
  const at = i => x0 + (x1 - x0) * i / n, gap = o.gap; for (let i = 0; i < n; i++) if (i !== gap) b.face('glass', at(i), at(i + 1), s, Y, z, 0xffffff);
  const B = (a, e, p, q, d = .05) => b.box('metal', a, e, p, q, z - d, z + .04, c, ''); for (let i = 0; i <= n; i++) B(at(i) - .028, at(i) + .028, 0, Y); for (let i = 0; i < n; i++) { B(at(i), at(i + 1), Y - .05, Y); if (i !== gap) B(at(i), at(i + 1), 0, s, .06); if (o.rail) B(at(i), at(i + 1), o.rail - .025, o.rail + .025); } if (gap != null && o.rail) b.face('glass', at(gap), at(gap + 1), o.rail, Y, z, 0xffffff);
}
export const lamps = (b, xs, y, d, far) => { if (far) return; for (const x of xs) { rod(b, 'metal', [x, y, 0], [x, y + .12, -d], .012, 0x3b3d40, 6); b.box('metal', x - .1, x + .1, y + .05, y + .16, -d - .06, -d + .05, 0x2c2e31, ''); b.box('glow', x - .08, x + .08, y + .045, y + .05, -d - .05, -d + .04, 0xffffff, 't'); } };
export const panels = (b, x0, x1, H, D, nx, nz) => { for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = x0 + (x1 - x0) * (i + .5) / nx, z = D * (j + .5) / nz; b.box('neon', x - .3, x + .3, H - .03, H - .02, z - .3, z + .3, 0xffffff, 't'); } };
/** a shop colour as it looks under a roof: less strong, no two quite alike */
export const calm = (c, r) => { const q = [c >> 16, c >> 8 & 255, c & 255], m = (q[0] + q[1] + q[2]) / 3, k = r.r(.45, .8), d = r.r(.72, 1); return q.reduce((a, v) => a << 8 | Math.min(255, Math.max(0, (m + (v - m) * k) * d)) | 0, 0); };
/** shelves full of goods against the back or a side: rows of boxes and tins in the colours given */
export const stock = (b, x0, x1, z, H, cols, r, o = {}) => { const d = o.d ?? .38, n = Math.max(2, Math.round(H / .46)); b.box('metal', x0, x1, .02, H, z + d, z + d + .02, o.frame ?? 0x3a3d40, ''); for (let j = 0; j < n; j++) { const y = .12 + j * (H - .1) / n; b.box('metal', x0, x1, y - .03, y, z, z + d, o.shelf ?? 0xc9ccce, ''); for (let x = x0 + .08; x < x1 - .3;) { const w = o.tins ? .2 : r.r(.1, .3), h = Math.min(r.r(.13, .34), (H - .1) / n - .06), k = r.r(1, 6) | 0, c = calm(r.pick(cols), r), low = r() < .22; for (let i = 0; i < k && x < x1 - .3; i++, x += w) { if (r() < .1 || low && i % 2) continue; const e = z + r.r(.01, .07); if (o.tins) b.geo('plain', new THREE.CylinderGeometry(.09, .09, h * .8, 10), c, place(x + .1, y + h * .4, e + .11)); else { b.box('plain', x, x + w - .012, y, y + h, e, z + d - .04, c, 'bs'); b.box('plain+', x + .012, x + w - .024, y + h * .28, y + h * .66, e - .003, e, shade(c, r() < .5 ? 1.5 : .6), ''); } } x += r.r(.01, .12); } } };
/** the plain sides and backs of these buildings */
export const plain = (col, up) => (b, L, q, far) => { const W = [], r = rng(L.seed + q.len * 10 | 0); if (up) for (let x = 2; x < q.len - 1.6; x += r.r(3, 4.4)) W.push({ x0: x, x1: x + .9, y0: up, y1: up + 1.0, d: .14, nx: 2, f: 0x8a8d8a }); wall(b, L, q.len, W, col, far); if (!far) drift(b, q.len); };

/* ---- 500: Abu Myra United, a deep royal-blue fascia under a white upper floor ---- */
function abu(b, L, q, far) {
  const Y = 3.3, T = 5.05, C = 0xe8e6e1, B = 0x1d3192, bays = [[12.2, 16.0], [8.1, 11.9], [4.0, 7.8]]; const W = [...bays.map(([a, e]) => cut(a, e, 0, Y)), cut(.4, 3.5, 0, Y)]; for (const x of [1.7, 4.7, 7.9, 11.0, 14.1]) W.push({ x0: x, x1: x + .85, y0: 5.95, y1: 6.95, d: .13, nx: 2, f: 0x6b5a48, lit: x === 7.9 });
  wall(b, L, q.len, W, C, far); slabBoard(b, 0, q.len, Y, T, .34, B, far); put(b, 'abu', q.len - .15, .15, Y + .06, T - .06, -.34, far);
  if (!far) { spots(b, [15, 13.2, 11, 9.2, 7, 5.2], Y, -.18); lamps(b, [15.2, 12.6, 10, 7.4, 4.8, 2.2], T + .02, .5); }
  for (const x of [16.2, 12.05, 7.95, 3.75]) b.box(far ? 'wall' : 'render', x - .2, x + .2, 0, Y, -.12, .02, B, 's'); b.box('stone', 0, q.len, 0, .1, -.16, 0, 0x26282b, 's');
  bays.forEach(([a, e], i) => glaze(b, a, e, Y, 3, 0xe9ebec, far, { gap: i === 1 ? 1 : null, rail: 2.4 })); if (far) { b.face('wall', .4, 3.5, 0, Y, -.03, 0xd6cfba); return; }
  roller(b, .4, 3.5, 0, Y, .1, 0xd9d1bb); const r = rng(500), D = 6.5; indoors(b, () => { den(b, 3.8, 16.2, 3.2, D, 0xefeee9); panels(b, 4, 16, 3.2, D, 4, 2); b.flat('tile', 3.8, 16.2, 0, D, .02, 0xd9d6cf);
    stock(b, 4, 16, D - .45, 2.7, [0xf1f1ee, 0xe9e7df, 0xc8262e, 0x2456a8, 0xf0c21c, 0x3a8a4a], r, { tins: 1, d: .4 }); b.box('wood', 6, 11.6, 0, 1.02, 3.1, 3.7, 0x8f5f38, 'b'); b.box('stone', 5.95, 11.65, 1.02, 1.07, 3.05, 3.75, 0x24262a, ''); for (const x of [6.8, 8.0, 9.2, 10.4]) { b.cyl('wood', x, .68, 2.55, .19, .19, .05, 14, 0xa8743f); for (const [u, v] of [[-.12, -.12], [.12, -.12], [-.12, .12], [.12, .12]]) rod(b, 'wood', [x + u, 0, 2.55 + v], [x + u * .6, .68, 2.55 + v * .6], .016, 0x8a5c30, 6); }
    b.box('dark', 7.2, 7.7, 1.1, 1.42, 3.3, 3.33, 0x15171a, ''); for (let i = 0; i < 9; i++) b.geo('plain', new THREE.CylinderGeometry(.15, .15, .36, 12), r.pick([0xf1f1ee, 0xe7e2d2, 0xf4f4f2]), place(13.2 + (i % 3) * .36, .2 + (i / 3 | 0) * .37, 2.0)); });
  plate(b, 3.72, 2.2, -.13); drift(b, q.len);
}

/* ---- 501: the row of building showrooms ---- */
const PIER = 0xd8ccb2, YT = 4.75, Y1 = 3.5;
/** piers of beige stone blocks with dark joints */
const blocks = (b, x0, x1, H, far) => { if (far) { b.face('wall', x0, x1, 0, H, -.06, 0xcfc0a2); return; } const n = Math.round(H / .3), h = H / n; b.box('dark', x0 + .01, x1 - .01, 0, H, -.05, 0, 0x4d463b, 's'); for (let j = 0; j < n; j++) { const s = j % 2 ? .5 : .62, w = x1 - x0, m = x0 + w * s; for (const [a, e, k] of w > .7 ? [[x0, m, 1], [m, x1, .95]] : [[x0, x1, 1]]) b.box('stone', a + .006, e - .006, j * h + .006, (j + 1) * h - .006, -.075, -.05, shade(0xd3c3a2, k * (.95 + (j * 7 % 5) * .025)), 's'); } };
function showrooms(b, L, q, far) {
  const c = [cut(44.4, 50.0, 0, Y1), cut(40.0, 43.6, 0, Y1), cut(35.4, 39.0, 0, Y1), cut(29.3, 34.6, 0, 3.3), cut(24.9, 28.7, 0, 3.1), cut(13.8, 24.0, 0, 3.55), cut(7.2, 12.9, 0, 3.3), cut(.6, 6.2, 0, 3.3)], r = rng(501), cu = 0xb8a98c; wall(b, L, q.len, c, 0xd9d2c4, far);
  // Protail: a dark teal board, tiles and slabs on racks outside
  slabBoard(b, 44.1, 50.3, Y1, YT, .3, 0x1c4247, far); put(b, 'pro', 50.0, 44.4, Y1 + .1, YT - .06, -.3, far); glaze(b, 44.4, 50.0, Y1, 5, 0x3a4346, far, { gap: 1, rail: 2.5 });
  // Kingdom Doors: two wide bays between piers of stone blocks, curtains tied back at the sides
  slabBoard(b, 34.85, 44.05, Y1, YT, .26, 0xecebe6, far); put(b, 'drs', 44.0, 34.9, Y1 + .06, YT - .06, -.26, far); for (const [x0, x1] of [[43.6, 44.3], [39.0, 40.0], [34.65, 35.4]]) blocks(b, x0, x1, Y1, far); glaze(b, 40.0, 43.6, Y1, 3, 0x2b3f40, far, { gap: null }); glaze(b, 35.4, 39.0, Y1, 3, 0x2b3f40, far, { gap: 2, rail: 2.6 });
  // the fire and safety shop
  slabBoard(b, 29.0, 34.8, 3.3 + 1.0, 5.4, .26, 0xecebe6, far); put(b, 'fire', 34.7, 29.1, 4.36, 5.34, -.26, far); if (far) b.face('wall', 29.1, 34.7, 3.3, 4.3, -.05, 0xc9a6a0); else { b.box('board', 29.05, 34.75, 3.3, 4.3, -.06, 0, 0xe6e2d8, 's'); dull(b, 'ban', 34.65, 29.15, 3.34, 4.27, -.066); } glaze(b, 29.3, 34.6, 3.3, 4, 0xb9bdbd, far, { gap: 2, rail: 2.4 });
  unseen(b, 24.9, 28.7, 3.1, 1, 0xcfcac0, far, r);
  // the Flooring Studio: a tall slate-blue board and side columns, glass to the ceiling, blinds half down
  const SL = 0x2b3a4a, R = STUDIO, X = v => v + 418; slabBoard(b, 13.2, 24.6, 3.55, 5.42, .4, SL, far); put(b, 'flo', 24.3, 13.5, 3.72, 5.26, -.4, far); lamps(b, [22.6, 20.2, 17.6, 15.2], 5.44, .75, far); for (const [x0, x1] of [[13.2, 13.8], [24.0, 24.6]]) b.box(far ? 'wall' : 'render', x0, x1, 0, 3.55, -.4, 0, SL, 's');
  const [d0, d1] = R.doors[0].map(X); if (far) b.face('dark', 13.8, 24, 0, 3.55, -.03, 0x4a4238); else studio(b, d0, d1, r);
  // its neighbour's white board with red writing that the picture does not let us read, and a shutter
  slabBoard(b, 6.9, 13.1, 3.3, 4.35, .24, 0xe9e7e0, far); if (!far) dull(b, 'rd', 13.0, 7.0, 3.34, 4.31, -.246); glaze(b, 7.2, 12.9, 3.3, 4, 0xc3c5c3, far, { gap: 1, rail: 2.4 }); unseen(b, .6, 6.2, 3.3, 1, 0xc4bfb2, far, r); if (far) return;
  b.box('stone', 0, 13.2, 0, .06, -.5, 0, cu, 'b'); b.box('stone', 24.6, 44.1, 0, .09, -.7, 0, 0xddd6c6, 'b');

  b.flat('tile', 13.2, 24.6, -3.2, 0, .016, 0x8f9294); for (let x = 13.2; x <= 24.6; x += .6) b.box('plain~', x - .004, x + .004, .016, .018, -3.2, -.4, 0x6c6f71, 'bnsew'); for (let z = -3.2; z < -.3; z += .6) b.box('plain~', 13.2, 24.6, .016, .018, z - .004, z + .004, 0x6c6f71, 'bnsew');
  indoors(b, () => {
    den(b, 44.2, 50.2, 3.4, 6, 0xe4e3dd); panels(b, 44.2, 50.2, 3.4, 6, 2, 2); for (let i = 0; i < 9; i++) slab(b, 44.75 + i * .6, 5.7, .56, 1.9, .1, r.pick([0xe4e0d6, 0xc9b491, 0x8f8c86, 0xb79a77, 0xd9d4c8, 0x5d6164])); for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) slab(b, 45.6 + k * 1.7 + r.r(-.04, .04), 2.6 + i * .16, .6, 1.2, .18, r.pick([0xe4e0d6, 0xd9cdb8, 0xb9bab8, 0xcfc4b0, 0x9c9d9b, 0x7f6a55]));
    // doors standing in frames down both walls and across the back
    den(b, 35.0, 43.9, 3.4, 6.5, 0xf0ece2); panels(b, 35, 43.9, 3.4, 6.5, 3, 2); b.flat('tile', 35, 43.9, 0, 6.5, .02, 0xe6dfd1); const DC = [0x6b3f22, 0x8a5a32, 0xe9e6df, 0x3b2a20, 0xa87444, 0x55585c, 0x7a4a2a]; for (let i = 0; i < 7; i++) leafDoor(b, place(35.75 + i * 1.22, 0, 6.42), DC[i], i); for (let i = 0; i < 4; i++) { leafDoor(b, place(43.82, 0, 1.6 + i * 1.25, PI / 2), DC[(i + 3) % 7], i + 1); leafDoor(b, place(35.08, 0, 1.6 + i * 1.25, -PI / 2), DC[(i + 5) % 7], i + 2); } b.box('wood', 38.4, 40.6, 0, 1.0, 4.2, 4.8, 0x5a3a24, 'b'); b.box('stone', 38.35, 40.65, 1.0, 1.05, 4.15, 4.85, 0xe9e4d8, '');
    den(b, 29.1, 34.75, 3.2, 5.5, 0xe9e8e2); panels(b, 29.1, 34.75, 3.2, 5.5, 2, 2); stock(b, 29.3, 34.6, 5.0, 2.6, [0xc4242b, 0xd8d8d4, 0x2f3236, 0xe0a820, 0xc4242b], r); b.box('plain', 30.2, 32.4, 0, 1.0, 3.1, 3.6, 0xb9242c, 'b'); for (let i = 0; i < 6; i++) bottle(b, 33.2 + (i % 3) * .3, 1.2 + (i / 3 | 0) * .35, 1);
    den(b, 7.0, 13.0, 3.2, 5, 0xe3dfd4); panels(b, 7, 13, 3.2, 5, 2, 1); stock(b, 7.2, 12.8, 4.5, 2.4, [0xb9b3a4, 0x8e8c88, 0xd9d4c8, 0x7a4a2a], r);
  });
  for (const [x0, x1] of [[40.0, 43.6], [35.4, 39.0]]) for (const s of [0, 1]) curtain(b, s ? x1 - .06 : x0 + .06, s ? -1 : 1);
  // on the yard: racks of slabs and lengths of timber, extinguishers by the door
  for (const x of [49.2, 47.6, 45.1]) { rod(b, 'metal', [x - .55, 0, -.55], [x - .55, 1.35, -.3], .025, 0x4c5154, 6); rod(b, 'metal', [x + .55, 0, -.55], [x + .55, 1.35, -.3], .025, 0x4c5154, 6); b.box('metal', x - .6, x + .6, .1, .15, -1.0, -.35, 0x4c5154, ''); for (let i = 0; i < 5; i++) sub(b, place(0, .15, 0), () => slab(b, x + r.r(-.04, .04), -.5 - i * .08, 1.05, 1.5 * r.r(.75, 1.05), .16, r.pick([0xe4e0d8, 0xb9a88e, 0x3d4240, 0x8e8c88, 0xd4c5ad]))); }
  for (let i = 0; i < 6; i++) sub(b, place(45.9 + r.r(-.2, .2), .03 + (i / 3 | 0) * .06, -1.9 - (i % 3) * .16, r.r(-.05, .05)), () => b.box('wood', -1.5, 1.5, 0, .055, -.06, .06, shade(0xc29a62, r.r(.85, 1.1)), '')); for (const [x, z] of [[34.2, -.35], [33.85, -.4], [29.6, -.4]]) bottle(b, x, z, 1); carton(b, 30.1, -.45, .42, .34, .36, .12, r); drift(b, 13); sub(b, place(24.6, 0, 0), () => drift(b, 20)); plate(b, 24.75, 2.3, -.01); ac(b, 27, 4.4, r);
}
/** a red fire extinguisher standing on the ground */
export const bottle = (b, x, z, s) => { b.cyl('plain', x, .02, z, .085 * s, .085 * s, .42 * s, 12, 0xc4202a); b.geo('plain', new THREE.SphereGeometry(.085 * s, 10, 6, 0, 7, 0, PI / 2), 0xc4202a, place(x, .44 * s, z)); b.cyl('metal', x, .5 * s, z, .025, .03, .07, 8, 0x2a2c2e); rod(b, 'dark', [x + .03, .54 * s, z], [x + .11, .2 * s, z - .02], .012, 0x191a1c, 6); };
/** a panelled door in its frame, seen from -z */
export const leafDoor = (b, M, c, k) => sub(b, M, () => { b.box('wood', -.5, .5, 0, 2.2, 0, .05, shade(c, .8), 's'); b.box('wood', -.42, .42, .02, 2.12, -.03, .01, c, 's'); if (k % 3 !== 2) for (const [p, q] of k % 3 ? [[.2, .95], [1.1, 1.95]] : [[.2, .7], [.85, 1.35], [1.5, 1.98]]) { b.box('wood', -.28, .28, p, q, -.038, -.03, shade(c, 1.12), 's'); b.box('wood', -.22, .22, p + .06, q - .06, -.042, -.036, shade(c, .92), 's'); } else for (const y of [.5, 1.0, 1.5]) b.box('metal', -.42, .42, y, y + .015, -.034, -.03, 0xc9b27a, 's'); rod(b, 'metal', [.33, 1.02, -.07], [.2, 1.02, -.07], .012, 0xc8b98a, 8); b.cyl('metal', .33, .99, -.05, .02, .02, .06, 8, 0xc8b98a); });
/** a white curtain gathered and tied at one side of the window */
const curtain = (b, x, s) => { const n = 9, top = i => x + s * i * .085, mid = i => x + s * i * .035, z = i => .16 + (i % 2) * .05, f = (P, p, Q, q) => { for (let i = 0; i < n; i++) { const c = i % 2 ? 0xf1eee6 : 0xd9d5ca, A = [P(i), p, z(i)], B = [P(i + 1), p, z(i + 1)], C = [Q(i + 1), q, z(i + 1)], E = [Q(i), q, z(i)]; if (s > 0) b.quad('fabric', B, A, E, C, c); else b.quad('fabric', A, B, C, E, c); } }; f(mid, 1.35, top, 3.35); f(i => x + s * i * .06, .06, mid, 1.35); b.box('fabric', Math.min(x, mid(n)) - .01, Math.max(x, mid(n)) + .01, 1.31, 1.39, .13, .24, 0xc9b27a, ''); };

/** inside the Flooring Studio */
function studio(b, d0, d1, r) {
  const x0 = 13.8, x1 = 24.0, D = 9.2, H = 3.7, Y = 3.55, F = 0x35393d;
  b.box('render', x0, x1, Y, 5.4, .02, .22, 0xe9e6df, ''); b.box('render', x0 - .1, x1 + .1, H + .03, H + .2, .02, D + .1, 0xe9e6df, ''); // closed, so the sun comes in by the glass alone
  // glass, slim dark bars, the door's leaf slid behind its neighbour
  const P = [x0, 15.5, 17.0, d0, d1, 21.0, 22.5, x1], B = (a, e, p, q, z = -.04) => b.box('metal', a, e, p, q, z, z + .08, F, ''); for (let i = 0; i < P.length - 1; i++) { if (i === 3) continue; b.face('glass', P[i], P[i + 1], .08, Y, 0, 0xffffff); B(P[i], P[i + 1], 0, .08); } for (const x of P) B(x - .025, x + .025, 0, Y); B(x0, x1, Y - .05, Y); B(d0, d1, 2.4, 2.46); b.face('glass', d0, d1, 2.46, Y, 0, 0xffffff); b.face('glass', d1 + .06, d1 + 1.66, .08, 2.38, .07, 0xffffff); B(d1 + .06, d1 + .11, .02, 2.4, .05); B(d1 + 1.6, d1 + 1.66, .02, 2.4, .05); b.box('metal', d1 + .16, d1 + .19, .9, 1.4, .0, .05, 0xc8ccce, '');
  indoors(b, () => {
    for (const [a, e] of [[P[0], P[1]], [P[1], P[2]], [P[5], P[6]], [P[6], P[7]]]) { const y = 1.75 + (a * 7 % 3) * .16; b.box('fabric', a + .04, e - .04, y, Y - .06, .2, .206, 0xf2f1ec, ''); b.box('metal', a + .04, e - .04, y - .02, y, .195, .211, 0xd0d0cc, ''); }
    b.quad('wall', [x1, 0, D], [x0, 0, D], [x0, H, D], [x1, H, D], 0xefe9de); b.quad('wall', [x0, 0, D], [x0, 0, .2], [x0, H, .2], [x0, H, D], 0xf1ede4); b.quad('wall', [x1, 0, .2], [x1, 0, D], [x1, H, D], [x1, H, .2], 0xf1ede4); b.quad('wall', [x1, H, D], [x0, H, D], [x0, H, 0], [x1, H, 0], 0xf3f2ee);
    // warm boards laid from the door to the back, each its own length and tone
    for (let x = x0, k = 0; x < x1 - .01; x += .204, k++) { let z = -.02 - (k * 37 % 11) * .12; while (z < D) { const e = Math.min(D, z + 1.5), a = Math.max(-.02, z); if (e > a) b.flat('wood', x, Math.min(x1, x + .2), a, e - .005, .016, shade(0xb98350, r.r(.86, 1.12))); z += 1.5; } } b.flat('dark', x0, x1, -.02, D, .008, 0x3d2a1b); panels(b, x0, x1, H, D, 3, 3);
    for (const [y, a, e] of [[0, x0, x1]]) b.box('plain', a, e, y, y + .1, D - .02, D, 0xffffff, 'b'); for (const x of [x0, x1 - .02]) b.box('plain', x, x + .02, 0, .1, .2, D, 0xffffff, 'b');
    // oval mirrors on stands in both windows
    for (const m of [21.7, 15.85]) for (const [u, h, s, a] of [[-1.15, 1.72, .33, .12], [0, 1.55, .27, -.06], [1.1, 1.78, .3, -.16]]) sub(b, place(m + u, 0, .86 + Math.abs(u) * .12, a), () => { const e = (k, z, mat, c) => { const o = new THREE.Shape(); o.absellipse(0, 0, s + k, h * .4 + k, 0, 7, false); b.geo(mat, new THREE.ShapeGeometry(o, 28).rotateY(PI), c, place(0, h * .56, z)); }; e(.03, .012, 'metal', u ? 0xb48a3c : 0x202225); e(0, 0, 'metal', 0xdfe6e8); for (const g of [-1, 1]) { rod(b, 'metal', [g * (s + .05), 0, .16], [g * (s + .03), h * .62, .02], .013, u ? 0xb48a3c : 0x202225, 7); rod(b, 'metal', [g * (s + .05), 0, .16], [g * (s + .05), .02, -.2], .012, u ? 0xb48a3c : 0x202225, 6); } });
    // doors on the wall to the viewer's left, planks to compare on the right, more across the back
    const DC = [0x8a5a32, 0x5a3823, 0xa87444, 0xe4dfd4, 0x6b4a30]; for (let i = 0; i < 4; i++) leafDoor(b, place(x1 - .06, 0, 3.6 + i * 1.3, PI / 2), DC[i], i); const TN = [0xb98350, 0x8f6440, 0xd2b083, 0x6d5140, 0xa79a88, 0xc79a63, 0x55483e, 0xdcc9a6, 0x9b7a58, 0x7c7168];
    b.box('wood', x0 + .02, x0 + .6, .02, .5, 2.4, 7.6, 0xe9e4d9, 'b'); for (let j = 0; j < 2; j++) for (let i = 0; i < 12; i++) b.geo('wood', new THREE.BoxGeometry(.018, .78, .36).rotateZ(-.2), TN[(i * 3 + j * 4) % 10], place(x0 + .26 + (j ? -.12 : .12), .82 + j * .55, 2.66 + i * .43)); b.box('wood', x0, x0 + .05, 1.15, 2.5, 2.4, 7.6, 0xf4f1ea, '');
    for (let i = 0; i < 17; i++) b.box('wood', x0 + 1.0 + i * .3, x0 + 1.29 + i * .3, .3, 3.0, D - .05, D - .02, shade(TN[(i * 7) % 10], r.r(.94, 1.06)), 's'); b.box('neon', x0 + 1.0, x0 + 6.1, 3.04, 3.06, D - .09, D - .05, 0xffe9c4, 't');
    // the desk, a round table with swatch books, two chairs, a black and gold balloon arch
    const dx = 13.8 + 7.6; b.box('wood', dx - 1.1, dx + 1.1, 0, 1.0, 7.38, 8.0, 0x8a5c36, 'b'); b.box('stone', dx - 1.15, dx + 1.15, 1.0, 1.06, 7.33, 8.05, 0xeeeae2, ''); b.box('dark', dx + .1, dx + .62, 1.14, 1.46, 7.72, 7.75, 0x15171a, ''); b.box('metal', dx + .32, dx + .4, 1.06, 1.16, 7.72, 7.76, 0x55585b, ''); b.box('plain', dx - .8, dx - .3, 1.06, 1.1, 7.45, 7.8, 0x2b3a4a, '');
    const tx = 13.8 + 3.4, tz = 4.9 + .22; b.cyl('wood', tx, .7, tz, .6, .6, .045, 26, 0xc79a63); b.cyl('metal', tx, .02, tz, .05, .05, .68, 10, 0x2a2c2e); b.cyl('metal', tx, .02, tz, .32, .3, .03, 20, 0x2a2c2e); for (let i = 0; i < 7; i++) sub(b, place(tx + r.r(-.3, .3), .746 + i * .006, tz + r.r(-.25, .25), r.r(-1, 1)), () => b.box('wood', -.16, .16, 0, .006, -.07, .07, TN[i], 'b')); chair(b, tx, tz - 1.05, PI, 0x2b3a4a); chair(b, tx, tz + 1.05, 0, 0x2b3a4a);
    for (let i = 0; i < 46; i++) { const t = i / 45 * PI, a = i * 2.4, R = r.r(.09, .16), X = 23.4 - Math.sin(t) * .28 + Math.cos(a) * .13, YY = i / 45 * 2.55, Z = 2.32 - Math.sin(t) * .5 + Math.sin(a) * .15; b.geo('plain', new THREE.SphereGeometry(R, 10, 8), [0x17181a, 0xc89f45, 0x17181a, 0xe9e2d0][i % 4], place(X, YY + .08, Z)); }
  });
}

/* ---- 502: Al Maha petrol station: its low white shops, and the canopy out in front ---- */
function maha(b, L, q, far) {
  const RED = 0xcf141f, Y = 3.0; wall(b, L, q.len, [cut(1.2, 9.6, 0, Y), cut(10.8, 15.2, 0, Y), { x0: 17, x1: 18.1, y0: 1.2, y1: 2.3, d: .14, nx: 2, f: 0x55595c }, { x0: 19.6, x1: 20.7, y0: 1.2, y1: 2.3, d: .14, nx: 2, f: 0x55595c }], 0xefeeea, far); const r = rng(502);
  slabBoard(b, .9, 9.9, Y, 4.1, .26, 0xe9ecee, far); put(b, 'pump', 9.4, 1.5, Y + .12, 4.02, -.26, far); slabBoard(b, 10.6, 15.4, Y, 4.7, .26, 0x101112, far); put(b, 'acc', 15.2, 10.8, Y + .08, 4.64, -.26, far);
  glaze(b, 1.2, 9.6, Y, 6, 0xd7dadb, far, { gap: 3, rail: 2.35 }); glaze(b, 10.8, 15.2, Y, 4, RED, far, { gap: 1, rail: 2.35 });
  if (!far) { for (const x of [17, 19.6]) for (let i = 0; i < 6; i++) b.box('metal', x + .08 + i * .18, x + .1 + i * .18, 1.2, 2.3, -.03, -.01, 0x33373a, ''); dull(b, 'open', 13.4, 12.5, 1.1, 1.75, -.035); b.box('metal', 21.4, 22.6, .55, 1.35, -.32, -.04, RED, ''); for (let i = 0; i < 3; i++) sub(b, place(21.7 + i * .3, .62, -.36), () => bottle(b, 0, 0, 1)); drift(b, q.len);
    indoors(b, () => { den(b, 1.0, 9.8, 2.9, 7, 0xf0f1f1); panels(b, 1, 9.8, 2.9, 7, 3, 3); b.flat('tile', 1, 9.8, 0, 7, .02, 0xe4e6e6); const SN = [0xd8262c, 0xf2c21c, 0x2b62b8, 0x3c9a4a, 0xe9e7df, 0xe07a1c, 0x7b2f8a]; stock(b, 1.2, 9.6, 6.5, 2.3, SN, r); for (const z of [2.2, 4.1]) { stock(b, 3.4, 8.8, z, 1.5, SN, r, { d: .3 }); } b.box('plain', 1.3, 2.6, 0, 1.0, 1.0, 2.6, 0x1c49b8, 'b'); b.box('plain', 1.25, 2.65, 1.0, 1.05, .95, 2.65, 0xe9ecee, ''); for (let i = 0; i < 3; i++) { b.box('metal', 9.0, 9.7, .05, 2.1, 2.2 + i * .9, 3.05 + i * .9, 0x26292c, 'b'); b.box('neon', 8.98, 9.0, .2, 2.0, 2.25 + i * .9, 3.0 + i * .9, [0xdfeeff, 0xffe3e0, 0xe2ffe9][i], ''); }
      den(b, 10.7, 15.3, 2.9, 5, 0xe6e4de); panels(b, 10.7, 15.3, 2.9, 5, 2, 1); stock(b, 10.9, 15.1, 4.5, 2.4, [0x1b1c1f, 0xc4242b, 0x2b62b8, 0xd8d8d4, 0xf2c21c], r); for (let i = 0; i < 6; i++) b.box('plain', 14.3 + (i % 2) * .34, 14.6 + (i % 2) * .34, .02 + (i / 2 | 0) * .24, .24 + (i / 2 | 0) * .24, 1.2, 1.42, 0x24272b, ''); tyres(b, 11.4, 1.4, 4, r); }); }
  // the canopy: white fascia, a solid red corner with a lit edge, round lamps in a white ceiling
  const x0 = 2.8, x1 = 21.2, z0 = -19.8, z1 = -7.4, H = 4.95, T = 5.95; b.box(far ? 'wall' : 'board', x0, x1, H, T, z0, z1, 0xf4f4f1, ''); const e = .03; b.box(far ? 'wall' : 'board', x1 - 4.4, x1 + e, H - .02, T + .02, z0 - e, z0 + .2, RED, ''); b.box(far ? 'wall' : 'board', x1 - .2, x1 + e, H - .02, T + .02, z0, z0 + 3.4, RED, ''); b.box('wall', x0 + .3, x1 - .3, T, T + .02, z0 + .3, z1 - .3, 0xb9b6ae, 'b');
  for (const z of [z0]) sub(b, place(0, 0, z), () => put(b, 'maha', 14.2, 8.2, H + .04, T - .04, -.02, far)); sub(b, place(x0, 0, 0, PI / 2), () => put(b, 'maha', 16.6, 11.6, H + .06, T - .06, -.02, far));
  for (const x of [3.4 + 0, 20.6]) for (const z of [-10.6, -16.6]) { b.box(far ? 'wall' : 'render', x - .27, x + .27, 0, H, z - .27, z + .27, 0xf0f0ec, 'bt'); if (far) continue; b.box('plain', x - .28, x + .28, 0, .5, z - .28, z + .28, 0x2a2c2e, 'bt'); b.geo('board', new THREE.CylinderGeometry(.5, .5, .06, 30).rotateX(PI / 2), RED, place(x, 3.5, z - .33)); }
  if (far) return;
  for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { const x = x0 + 1.5 + i * 2.57, z = z0 + 1.4 + j * 2.4; b.geo('metal', new THREE.CylinderGeometry(.17, .17, .03, 16), 0xd8dad8, place(x, H - .01, z)); b.geo('glow', new THREE.CircleGeometry(.14, 16).rotateX(PI / 2), 0xffffff, place(x, H - .03, z)); }
  b.box('neon', x1 - 4.42, x1 - 4.36, H, T, z0 - .06, z0 - .03, 0xff5a50, ''); b.box('neon', x1 - 4.4, x1 + e, H - .05, H - .02, z0 - .05, z0 - .02, 0xff5a50, '');
  for (const x of [7, 17]) for (const z of [-10.6, -16.6]) island(b, x, z, RED);
  for (const x of [4.2, 12, 19.8]) for (let z = -18.5; z < -8.2; z += 2.6) b.flat('plain', x - .06, x + .06, z, z + 1.5, .012, 0xc9a83e);
  // the diesel board on two legs, height bars and gas bottles' cage at the side
  sub(b, place(23.4, 0, -17.5, .25), () => { for (const x of [-.5, .5]) b.cyl('metal', x, 0, 0, .035, .035, 1.1, 8, 0xe9e9e4); dull(b, 'diesel', .75, -.75, .95, 1.95, -.05); b.box('board', -.75, .75, .95, 1.95, -.04, .02, 0xf2f2ee, ''); });
  for (const [z, c] of [[-9, 0xf0f0ec], [-9.5, RED], [-10, 0x2f7d46]]) { b.cyl('metal', 25.6, 0, z, .06, .06, 4.4, 10, c); }
}
/** a pump on its kerbed island: red below, white above, two hoses each side */
function island(b, x, z, RED) {
  b.box('stone', x - 1.9, x + 1.9, 0, .16, z - .55, z + .55, 0xc9c6bd, 'b'); for (let i = 0; i < 8; i++) if (i % 2) for (const s of [-1, 1]) b.box('plain~', x - 1.9 + i * .475, x - 1.9 + (i + 1) * .475, .02, .15, z + s * .552 - .002, z + s * .552 + .002, RED, '');
  b.box('metal', x - .62, x + .62, .16, .95, z - .32, z + .32, RED, 'b'); b.box('metal', x - .6, x + .6, .95, 2.0, z - .3, z + .3, 0xf0f0ec, 'b'); b.box('metal', x - .66, x + .66, 2.0, 2.2, z - .34, z + .34, 0xf0f0ec, ''); print(b, 'halb', 'isl', x + .45, x - .45, 1.2, 1.8, z - .305); sub(b, place(x, 0, z, PI), () => print(b, 'halb', 'isl', .45, -.45, 1.2, 1.8, -.305));
  for (const s of [-1, 1]) for (const u of [-1, 1]) { const X = x + u * .66, Z = z + s * .16; b.box('plain', X - .04, X + .04, 1.0, 1.32, Z - .05, Z + .05, u > 0 ? 0x2f7d46 : 0xcf141f, ''); let p = [X, 1.95, Z]; for (const v of [[X + u * .22, 1.6, Z], [X + u * .28, .85, Z], [X + u * .16, .42, Z], [X + u * .03, .7, Z], [X, 1.02, Z]]) { rod(b, 'dark', p, v, .018, 0x17181a, 7); p = v; } }
  b.box('plain', x + 1.15, x + 1.5, .16, .75, z - .18, z + .18, 0x2f7d46, 'b'); b.cyl('metal', x - 1.35, .16, z, .13, .15, .3, 12, 0xb9242c);
}

/* ---- 411: Acme, a cream block shed under one long board on a rusty frame ---- */
function acme(b, L, q, far) {
  const n = q.len, r = rng(411), D = [[11.2, 13.4], [17.6, 20.6], [24.4, 26.6]]; wall(b, L, n, [...D.map(([a, e]) => cut(a, e, 0, 2.7)), { x0: 14.6, x1: 16.4, y0: 1.0, y1: 2.4, d: .12, nx: 2, f: 0x4a4038 }, { x0: 21.6, x1: 23.4, y0: 1.0, y1: 2.4, d: .12, nx: 2, f: 0x4a4038 }, cut(32, 36, 0, 3.3), cut(39.5, 43.5, 0, 3.3)], 0xd9ceb2, far);
  D.forEach(([a, e], i) => glaze(b, a, e, 2.7, 2, 0x4a4038, far, { gap: i === 1 ? 0 : null, rail: 2.1 })); for (const [a, e] of [[32, 36], [39.5, 43.5]]) unseen(b, a, e, 3.3, 1, 0xcfc4a8, far, r);
  // the board stands forward on steel posts and has sunk a little at one end
  sub(b, place(18.8, 3.55, 0).multiply(new THREE.Matrix4().makeRotationZ(-.012)), () => { b.box(far ? 'wall' : 'board', -10.6, 10.6, 0, 1.45, -1.32, -1.24, 0xe2e2dc, ''); sub(b, place(0, 0, -1.32), () => put(b, 'acme', 10.4, -10.4, .06, 1.4, 0, far, .015)); });
  if (far) { b.flat('wall', 8.2, 29.4, -1.7, 0, 3.0, 0x7a3a2c); return; }
  for (let x = 8.2; x < 29.3; x += .19) b.quad('metal', [x + .19, 3.3, 0], [x, 3.3, 0], [x, 2.92, -1.75], [x + .19, 2.92, -1.75], (x * 100 | 0) % 38 < 19 ? 0x8a4030 : 0x6b2f24); for (let x = 8.2; x < 29.3; x += .38) b.quad('metal', [x, 3.28, 0], [x + .38, 3.28, 0], [x + .38, 2.9, -1.75], [x, 2.9, -1.75], 0x5d2a20); b.box('metal', 8.2, 29.4, 2.86, 2.94, -1.8, -1.72, 0x6b4030, '');
  for (const x of [8.4, 13.9, 18.9, 23.9, 29.2]) { b.box('metal', x - .05, x + .05, 0, 2.95, -1.78, -1.68, 0x5c4032, 'b'); b.box('metal', x - .05, x + .05, 2.95, 5.0, -1.23, -1.13, 0x5c4032, ''); rod(b, 'metal', [x, 2.9, -1.73], [x, 3.4, -1.18], .035, 0x5c4032, 6); rod(b, 'metal', [x, 4.6, -1.24], [x, 4.6, 0], .03, 0x74492f, 6); stick(b, K.rust, x, 1.6, -1.79, .3, 1.6, 0x9a6a4a); }
  let p = null; for (let i = 0; i <= 12; i++) { const v = [29.4 + i * 1.2, 4.3 - Math.sin(i / 12 * PI) * .5, -.12]; if (p) rod(b, 'dark', p, v, .012, 0x1c1d1f, 5); p = v; }
  indoors(b, () => { den(b, 11, 26.8, 3, 6, 0xdcd6c6); panels(b, 11, 26.8, 3, 6, 3, 1); stock(b, 11.4, 26.4, 5.5, 2.3, [0x9b8f78, 0x6f7376, 0xc4242b, 0xe0a820, 0xd8d8d4, 0x3a5a8a], r); });
  for (let k = 0; k < 3; k++) for (let j = 0; j < 4 - (k > 1); j++) for (let i = 0; i < 5; i++) b.box('stone', 30.2 + i * .41, 30.6 + i * .41, j * .2, j * .2 + .19, -.5 - k * .22, -.3 - k * .22, shade(0xa9a7a1, r.r(.88, 1.08)), 'b'); for (let j = 0; j < 7; j++) b.geo('fabric', new THREE.BoxGeometry(.62, .13, .4), shade(0xb9ae98, r.r(.9, 1.1)), place(9.4 + r.r(-.05, .05), .07 + j * .13, -.5, r.r(-.08, .08))); drift(b, n);
}

/* ---- 437: Nokhetha Tea and the barber under three floors of flats ---- */
function tea(b, L, q, far) {
  const C = 0xe2d8c2, n = q.len, r = rng(437), W = [cut(8.0, 14.0, 0, 3.0), cut(3.0, 7.4, 0, 3.0), cut(15.0, 18.4, 0, 3.0), cut(.5, 2.5, 0, 2.6)]; for (const [y, k] of [[5.2, 0], [8.6, 1]]) for (let i = 0; i < 5; i++) W.push({ x0: 1.8 + i * 4.1, x1: 3.4 + i * 4.1, y0: y, y1: y + 1.5, d: .16, nx: 2, f: 0xdedbd2, mould: 0xece4d2, lit: (i * 3 + k) % 4 === 1 }); wall(b, L, n, W, C, far);
  slabBoard(b, 7.7, 14.3, 3.0, 4.35, .24, 0xe9e0c8, far); put(b, 'tea', 14.0, 8.0, 3.08, 4.28, -.24, far); slabBoard(b, 2.8, 7.6, 3.0, 4.0, .2, 0x0d0e10, far); put(b, 'barb', 7.45, 2.95, 3.06, 3.94, -.2, far);
  glaze(b, 8.0, 14.0, 3.0, 5, 0xbfc3c3, far, { gap: 2, rail: 2.3 }); glaze(b, 3.0, 7.4, 3.0, 4, 0x15171a, far, { gap: 1, rail: 2.3 }); unseen(b, 15.0, 18.4, 3.0, 1, 0xd8ceb6, far, r); if (far) { b.face('wall', .5, 2.5, 0, 2.6, -.03, 0x6a4a30); return; }
  b.box('wood', .5, 2.5, 0, 2.6, .1, .16, 0x6a4a30, 's'); for (const x of [.6, 1.55]) b.box('wood', x, x + .85, .1, 2.45, .07, .1, 0x7d5938, 's'); for (let i = 0; i < 5; i++) if (i !== 2) ac(b, 4.3 + i * 4.1, 5.4 + (i % 2) * 3.4, r);
  for (const [a, e] of [[13.9, 13.0], [12.7, 11.8], [10.2, 9.3]]) dull(b, 'menu', a, e, .75, 2.1, -.07); for (const a of [7.3, 4.0]) dull(b, 'hair', a, a - .85, .7, 2.05, -.07); b.box('fabric', 2.95, 3.5, 1.0, 2.4, -.12, -.1, 0xb9141e, '');
  indoors(b, () => { den(b, 7.8, 14.2, 2.9, 6, 0xe9ddc4); panels(b, 7.8, 14.2, 2.9, 6, 2, 2); b.box('wood', 8.4, 13.4, 0, 1.05, 2.9, 3.5, 0x6b4526, 'b'); b.box('stone', 8.35, 13.45, 1.05, 1.1, 2.85, 3.55, 0x2a2622, ''); for (let i = 0; i < 5; i++) b.cyl('metal', 9.0 + i * .5, 1.1, 3.2, .12, .1, .34, 14, i % 2 ? 0xc79a3c : 0xc9ccce); for (let i = 0; i < 12; i++) b.geo('glass', new THREE.CylinderGeometry(.03, .024, .08, 8), 0xffffff, place(11.6 + (i % 6) * .1, 1.14, 3.05 + (i / 6 | 0) * .12)); stock(b, 8, 14, 5.4, 2.2, [0xb5682c, 0xd9a13f, 0x3c5a32, 0xe9e2d0, 0x8a2a24], r); b.box('metal', 13.3, 13.95, .05, 2.0, .3, .95, 0x1d5fa8, 'b'); b.box('neon', 13.36, 13.9, .3, 1.8, .285, .3, 0xd8ecff, '');
    den(b, 2.9, 7.5, 2.9, 5, 0x2b2d31); panels(b, 2.9, 7.5, 2.9, 5, 2, 2); b.flat('tile', 2.9, 7.5, 0, 5, .02, 0xd9d9d6); for (const zz of [1.4, 3.0]) { b.box('metal', 7.42, 7.48, .95, 2.1, zz - .5, zz + .5, 0xdfe6e8, ''); b.box('plain', 7.1, 7.48, .82, .88, zz - .6, zz + .6, 0x111214, ''); b.cyl('metal', 6.4, .02, zz, .28, .26, .05, 18, 0xc9ccce); b.cyl('metal', 6.4, .05, zz, .06, .06, .4, 10, 0xc9ccce); b.box('fabric', 6.1, 6.7, .45, .58, zz - .28, zz + .28, 0x8a1c22, ''); b.box('fabric', 6.05, 6.17, .55, 1.25, zz - .27, zz + .27, 0x8a1c22, ''); } });
  // steel mesh chairs round a table on the pavement
  b.box('stone', 2.6, 18.6, 0, .1, -1.6, 0, 0xcfc6b2, 'b'); sub(b, place(10.9, .1, -1.0), () => { b.cyl('metal', 0, .7, 0, .38, .38, .025, 20, 0xb9bdc0); b.cyl('metal', 0, 0, 0, .03, .03, .7, 8, 0x8a8f92); b.cyl('metal', 0, 0, 0, .24, .22, .03, 16, 0x8a8f92); }); for (const [x, a] of [[10.1, 1.4], [11.75, -1.5]]) sub(b, place(0, .1, 0), () => chair(b, x, -1.0, a, 0xa9aeb2)); plate(b, 14.6, 2.2, -.01); drift(b, n, -2);
}

/* ---- 503: Ibn Saqer Performance, a tall ribbed shed with a black fascia ---- */
function tuner(b, L, q, far) {
  const C = 0x4b4f53, n = q.len, x0 = 4.4, x1 = 12.6, Y = 4.7; wall(b, L, n, [cut(x0, x1, 0, Y)], C, far); slabBoard(b, .5, n - .5, 4.95, 6.75, .2, 0x0b0b0d, far); put(b, 'ibn', 15.6, 1.4, 5.15, 6.55, -.2, far, .09); if (far) { b.face('dark', x0, x1, 0, Y, -.03, 0x54575a); return; }
  for (let x = .1; x < n; x += .3) if (x + .1 < x0 || x > x1) b.box('metal', x, x + .1, 0, 4.95, -.035, 0, shade(C, 1.12), 's'); for (let x = .2; x < n; x += .3) b.box('metal', x, x + .1, 6.75, 7.2, -.035, 0, shade(C, 1.12), 's'); b.box('neon', 1.2, 15.8, 5.02, 5.05, -.23, -.21, 0xff8a94, ''); b.box('neon', 1.2, 15.8, 6.64, 6.67, -.23, -.21, 0xff8a94, '');
  for (const [a, e, p, w] of [[x0 - .14, x0, 0, Y], [x1, x1 + .14, 0, Y], [x0 - .14, x1 + .14, Y, Y + .22]]) b.box('metal', a, e, p, w, -.08, .06, 0x2a2c2f, ''); rod(b, 'metal', [8.5, 7.2, 0], [8.5, 7.5, -.5], .03, 0x2a2c2f, 6); b.box('metal', 8.15, 8.85, 7.4, 7.75, -.62, -.5, 0x2a2c2f, ''); b.box('glow', 8.2, 8.8, 7.44, 7.71, -.63, -.62, 0xffffff, 's');
  const r = rng(503), D = 11; indoors(b, () => { den(b, 2.6, 14.4, 5.6, D, 0xe6e8e9); panels(b, 2.6, 14.4, 5.6, D, 3, 3); for (let x = 2.7; x < 14.3; x += .32) b.box('metal', x, x + .08, .02, 5.6, D - .04, D, 0xcfd3d5, 's'); pile(b, 3.4, 2.4, 5, r); pile(b, 4.2, 2.7, 4, r); pile(b, 3.5, 3.4, 6, r, 1); for (let i = 0; i < 9; i++) carton(b, 13.6 - (i % 2) * .7, 2.4 + (i % 4) * .8, r.r(.45, .7), r.r(.35, .5), .5, r.r(-.15, .15), r, (i / 4 | 0) * .5); opened(b, 8.4, 3.6, 0xe9e9e6, r); b.box('metal', 5.5, 11.5, .75, .82, D - .8, D - .1, 0x6a6e70, ''); for (let i = 0; i < 8; i++) b.box('plain', 5.7 + i * .7, 6.1 + i * .7, .82, .95 + (i * 5 % 4) * .1, D - .6, D - .25, [0xc4242b, 0x24272b, 0x2b62b8, 0xe0a820][i % 4], ''); b.box('metal', 11.9, 12.7, .05, 1.1, D - 1.2, D - .5, 0xb9141e, 'b'); for (let i = 1; i < 6; i++) b.box('dark', 11.95, 12.65, .05 + i * .18, .06 + i * .18, D - 1.21, D - 1.2, 0x2a0c0e, ''); });
  drift(b, x0); b.flat('pave', x0 - .4, x1 + .4, -.7, 0, .014, 0x8d8a83);
}

/* ---- 504: the store's gate; 447: Kingdom Home; 431: Total Tools ---- */
function gate(b, L, q, far) { const C = 0xe3dac4; wall(b, L, q.len, [cut(5, 10.4, 0, 3.6)], C, far); if (far) { b.face('wall', 5, 10.4, 0, 3.6, -.03, 0xd6ccb4); return; } roller(b, 5, 10.4, 0, 3.6, .12, 0xdfd6c0); rolled(b, 5, 10.4, 3.6, 3.95); b.box('render', 0, q.len, 3.98, 4.1, -.08, 0, shade(C, 1.03), 's'); stick(b, K.rust, 5.1, .5, -.012, .3, 1, 0xa08060); drift(b, q.len); }
function kingdom(b, L, q, far) {
  // July 2024, facing west. Keep the existing shop interior and its entrance.
  const n=q.len,r=rng(447),gold=0xe4a330,ink=0x212027,t=L.h-.04;
  wall(b,L,n,[cut(3,17.6,0,3.3)],gold,far);
  glaze(b,3,17.6,3.3,9,0x2a2c2f,far,{gap:4,rail:2.5});
  slabBoard(b,0,n,3.3,t,.24,gold,far);
  b.box('metal',n*.33,n*.67,3.3,t,-.32,-.24,ink);
  for(const [a,e,key] of [[0,n*.33,'kingAr'],[n*.67,n,'king']]){
    put(b,key,e-.1,a+.1,t-2,t-.27,-.25,far);
    b.box('metal',a+.51,e-.51,5.85,t-2.49,-.35,-.24,ink);
    for(let i=0;i<3;i++){
      const x=a+.83+i*(e-a-1.5)/3;
      b.face('plain',x,x+(e-a-1.8)/3,6.04,t-3.34,-.37,[0x69737b,0x93918a,0x55575b][i]);
      b.face('plain',x-.13,x+1.34,4.05,4.68,-.29,ink);
    }
  }
  // Simple geometric lettering, with a light roof accent.
  for(let i=0;i<48;i++){
    const x=(i-24)/24,u=n/2+x*2.57,y=6.12+Math.abs(x)*2.08;
    b.face('plain',u,u+.115,y,y+.86,-.36,gold);
    b.face('plain',u,u+.115,10.15-Math.abs(x)*1.58,10.65-Math.abs(x)*1.58,-.36,0xece8d9);
  }
  for(const x of [n/2-2.57,n/2+2.1])b.face('plain',x,x+.55,5.1,8.42,-.37,gold);
  if(far)return;
  // black open ceiling with a yellow grid, white floor, yellow and black shelving, a string of flags, a white table with yellow stools
  indoors(b, () => { const D = 10; den(b, 2.8, 17.8, 3.25, D, 0xecebe6); b.box('dark', 2.8, 17.8, 3.2, 3.22, 0, D, 0x141518, 't'); for (let x = 4.2; x < 17.8; x += 2.2) b.box('plain', x - .03, x + .03, 3.12, 3.18, 0, D, 0xf0c21c, ''); for (let z = 1.2; z < D; z += 2.2) b.box('plain', 2.8, 17.8, 3.12, 3.18, z - .03, z + .03, 0xf0c21c, ''); panels(b, 2.8, 17.8, 3.14, D, 4, 3); b.flat('tile', 2.8, 17.8, 0, D, .02, 0xeceae5);
    const G = [0xd8d8d4, 0x2f3236, 0x2b62b8, 0xc4242b, 0xb9b3a4, 0xe0a820]; for (const z of [3.0, 5.2, 7.4]) for (const [a, e] of [[4, 9], [11.4, 16.6]]) stock(b, a, e, z, 1.7, G, r, { frame: 0x1b1c1f, shelf: 0xf0c21c, d: .42 }); stock(b, 3, 17.6, D - .5, 2.7, G, r, { frame: 0x1b1c1f, shelf: 0xf0c21c }); for (let i = 0; i < 28; i++) { const x = 3.2 + i * .52, y = 2.95 - Math.sin(i % 7 / 7 * PI) * .16; b.box('fabric', x, x + .3, y - .2, y - .133, 1.6, 1.604, 0xf1f1ee, ''); b.box('fabric', x, x + .3, y - .133, y - .066, 1.6, 1.604, 0xc8202a, ''); b.box('fabric', x, x + .3, y - .2 - .066, y - .2, 1.6, 1.604, 0x2f7d46, ''); b.box('fabric', x + .22, x + .3, y - .266, y - .066, 1.598, 1.606, 0xc8202a, ''); }
    b.cyl('plain', 10.2, 1.0, 1.5, .36, .36, .04, 24, 0xf4f4f1); b.cyl('metal', 10.2, 0, 1.5, .04, .04, 1.0, 8, 0xc9ccce); b.cyl('metal', 10.2, 0, 1.5, .25, .25, .03, 18, 0xc9ccce); for (const s of [-.75, .75]) { b.cyl('metal', 10.2 + s, 0, 1.5, .2, .2, .03, 16, 0xc9ccce); b.cyl('metal', 10.2 + s, 0, 1.5, .03, .03, .7, 8, 0xc9ccce); b.cyl('plain', 10.2 + s, .7, 1.5, .17, .21, .16, 16, 0xf0c21c); } for (let i = 0; i < 5; i++) b.geo('plain', new THREE.TorusGeometry(.24, .05, 7, 20).rotateX(PI / 2), [0x2b62b8, 0xe07a1c, 0x3c9a4a, 0xf0c21c, 0x24272b][i], place(3.6, .06 + i * .11, 1.4)); });
  drift(b, n); plate(b, 18.3, 2.2, -.01);
}
function tools(b, L, q, far) { const r = rng(431), n = q.len; wall(b, L, n, [cut(1, 6, 0, 3.2), cut(7, 12, 0, 3.2), cut(13, 18, 0, 3.2), cut(19, 24, 0, 3.2), cut(25, 28.6, 0, 3.2)], 0xd4ccba, far); unseen(b, 1, 6, 3.2, 1, 0xc9c4b8, far, r); slabBoard(b, 6.8, 18.2, 3.2, 4.4, .24, 0xd9d8d2, far); put(b, 'tot', 16, 9, 3.3, 4.3, -.24, far); for (const x of [7, 13]) glaze(b, x, x + 5, 3.2, 4, 0x9fa6a8, far, { gap: x === 7 ? 1 : null, rail: 2.4 }); unseen(b, 19, 24, 3.2, 1, 0xbfbab0, far, r); unseen(b, 25, 28.6, 3.2, 1, 0xc9c4b8, far, r); if (far) return; indoors(b, () => { den(b, 6.9, 18.1, 3.1, 4.3, 0xe4e2da); panels(b, 6.9, 18.1, 3.1, 4.3, 3, 1); stock(b, 7, 18, 3.8, 2.5, [0x2a8a86, 0x24272b, 0xd8d8d4, 0x2a8a86, 0xe0a820], r); }); drift(b, n); }

/** the light these fronts and the station throw on the ground outside, [x, y, z, reach, strength] */
export const FRONT_GLOW = [...GLOW7, ...[-352, -346, -340].flatMap(x => [[x, 4, -64, 9, .8], [x, 4, -58, 9, .8]]), [-339, 1.5, -72.8, 6, .5], [-347, 1.5, -72.8, 5, .4], ...[-352, -356, -360].map(x => [x, 1.5, -13, 5.5, .4]), [-371, 1.5, -17, 5.5, .4], [-376.4, 1.5, -17, 5.5, .4], [-381, 1.5, -17, 5.5, .4], [-386.5, 1.5, -17, 5, .35], [-396.5, 1.5, -17, 6, .5], [-401.5, 1.5, -17, 6, .5], [-451.5, 1.5, -108.8, 5.5, .45], [-457.3, 1.5, -108.6, 5, .4], [-465, 1.8, 63, 8, .6], [-498, 1.5, -62.6, 6, .4], [-503, 1.5, -62.6, 6, .4]];

/* ---- which wall is whose ---- */
const zm = e => e.n[1] < -.9, zp = e => e.n[1] > .9, xp = e => e.n[0] > .9, all = () => true, split = (is, f, g) => [(b, L, q, far) => (is(q.e) ? f : g)(b, L, q, far), all];
const HERE = { 500: split(zm, abu, plain(0xe8e6e1, 5.95)), 501: split(zm, showrooms, plain(0xd9d2c4)), 502: split(zp, maha, plain(0xefeeea)), 503: split(zm, tuner, plain(0x565a5e)), 504: split(xp, gate, plain(0xe3dac4)), 411: split(zm, acme, plain(0xd9ceb2)), 437: [tea, zm], 447: [kingdom, zp], 431: split(zm, tools, plain(0xd4ccba)) };
export const ownWall = (L, q) => HERE[L.id] ? q.len > 4 && HERE[L.id][1](q.e) : own7(L, q);
export const isRow = L => !!HERE[L.id] || isRow7(L);
export function row(b, L, far = false) { const h = HERE[L.id]; if (!h) return row7(b, L, far); for (const q of design(L).E) if (ownWall(L, q)) { b.at(q.M); h[0](b, L, q, far); b.at(null); } }

// Side road south of the grocery block. Approximate positions from July 2024.
export function vergeSigns(b){
  b.at(place(-722,0,-33,Math.PI/2));
  b.box('stone',-1.13,1.13,0,.105,-.18,.18,0x958b79);
  for(const x of [-.71,.71]){
    b.box('metal',x-.034,x+.034,.11,x<0?3.95:4.8,0,.07,0xd2d0c7);
    b.box('metal',x-.145,x+.145,.105,.15,-.13,.13,0xc1bfb6);
    for(const d of [-1,1])b.quad('metal',[x, .15,0],[x+d*.12,.15,0],[x+d*.035,.38,0],[x,.38,0],0xaaa99f);
  }
  // +x is the viewer's left. The crown falls towards the forecourt.
  const top=u=>5.12-.24*u-.63*u*u;
  for(let i=0;i<24;i++){
    const u=i/24,v=(i+1)/24,a=1-2*u,e=1-2*v,y=top(u),t=top(v);
    const uv=(k,h)=>[(2+246*k)/2048,1-(872+136*(5.12-h)/1.12)/1024];
    b.quad('halbdull',[a,4,-.06],[e,4,-.06],[e,t,-.06],[a,y,-.06],0xffffff,
      [uv(u,4),uv(v,4),uv(v,t),uv(u,y)]);
    b.quad('metal',[e,1.76,0],[a,1.76,0],[a,y,0],[e,t,0],0x919595);
    b.quad('metal',[a,y,0],[a,y,-.06],[e,t,-.06],[e,t,0],0xb12a27);
  }
  for(const x of [-1,1])b.box('metal',x-.008,x+.008,1.76,top((1-x)/2),-.06,0,0xb4b1aa);
  dull(b,'brand500',1,-1,2.88,4,-.06);
  dull(b,'distance500',1,-1,1.76,2.88,-.06);
  for(const y of [1.95,2.88,3.94])b.box('metal',-1,1,y,y+.035,.002,.04,0x777b7c);
  b.at(null);
  b.box('metal',-717.7,-716.15,.07,1.68,-30.94,-29.82,0xc7bd9d);
  b.box('metal',-717.64,-716.21,1.68,2.06,-30.87,-29.91,0xafa886);
  b.box('metal',-717.48,-716.37,1.73,1.9,-30.9,-30.86,0x35352f);
  b.box('metal',-717.58,-716.27,.32,.43,-30.96,-30.94,0x77994f);
  // Small way marker. The number is illegible.
  for(let i=0;i<8;i++)b.box('metal',-749.04,-748.96,i*.21,i*.21+.21,-53.04,-52.96,i%2?0x27292a:0xe9e7de);
  b.box('metal',-749.6,-748.4,1.46,1.96,-53.05,-52.96,0xe2e2cb);
  b.box('metal',-749.57,-748.43,1.49,1.93,-52.96,-52.94,0x246040);
}
