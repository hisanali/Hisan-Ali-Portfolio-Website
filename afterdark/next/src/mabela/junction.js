// Halban Street at the westbound turn. The two 2024 Street View elevations
// and the newer Jazeera storefront are documented in docs/halban-junction.md.
import { rng } from '../build-rng.js';
import { ac, pipe } from '../fittings.js';
import { roller } from './houses.js';
import { plate, rod, rows } from './row.js';
import { kit, cut, wall, spots } from './row2.js';
import { clear } from './row9.js';
import { show } from './near.js';
import { STONE_RACKS, PALLETS, SACKS, DRUMS } from './halban.js';
import { fill } from './lettering.js';

// A single sheet for the junction, including the printed vinyl on the glass.
const S = {
  paint: [0, 0, 680, 244], rokn: [690, 0, 960, 202], swatches: [1660, 0, 240, 244],
  spare: [0, 256, 1000, 172], supply: [1010, 256, 1030, 172],
  granite: [0, 438, 476, 180], jewel: [486, 438, 970, 180], marbles: [1466, 438, 570, 180],
  captain: [0, 628, 1500, 152], glass: [1510, 628, 530, 152],
  cars: [0, 790, 594, 228], yellow: [604, 790, 335, 228],
};
const ink = '#1b2026', white = '#fffdf7', sand = '#ffcb38';
const GROUND = { paint: white, rokn: '#363a40', spare: ink, supply: '#dbdcd7', granite: ink, jewel: '#d6d8d8', marbles: ink, captain: white, glass: '#ecc070' };
const duo = (ar, en, a = white, e = a) => (g, w, h) => {
  fill(g, ar, 'sG', w * .5, h * .29, w * .81, h * .39, a);
  fill(g, en, 'sA', w * .5, h * .75, w * .92, h * .28, e);
};
const colours = ['#ffbd28', '#f7841f', '#ea3d36', '#bc2454', '#663c9d', '#126bba', '#17a7b1', '#72b44a'];
const LETTERS = {
  paint(g, w, h) {
    fill(g, 'دهانات الجزيرة', 'sG', w * .39, h * .33, w * .59, h * .32, ink);
    fill(g, 'Jazeera Paints', 'sA', w * .39, h * .68, w * .59, h * .24, ink);
    colours.forEach((c, i) => {
      g.fillStyle = c;
      g.fillRect(i * w / 8, h * .935, w / 8 + 1, h * .065);
      g.save(); g.translate(w * .829, h * .46); g.rotate(i * Math.PI / 4);
      g.beginPath(); g.moveTo(4, -8); g.quadraticCurveTo(12, -44, -4, -77);
      g.quadraticCurveTo(73, -56, 4, -8); g.fill(); g.restore();
    });
  },
  rokn(g, w, h) {
    const c = '#f39038';
    g.lineWidth = 12; g.strokeStyle = c; g.beginPath();
    g.moveTo(34, 97); g.lineTo(121, 30); g.lineTo(208, 97); g.stroke();
    fill(g, 'RAK', 'sA', 120, 122, 140, 57, c);
    fill(g, 'الركن الخامس', 'sG', w * .59, h * .36, w * .54, h * .57, c);
    fill(g, 'نوافذ   أبواب   سلالم   مطابخ   خزائن ملابس', 'sG', w * .59, h * .8, w * .68, h * .25, white);
  },
  granite: duo('الرخام و الجرانيت', 'MARBLE & GRANITE'),
  marbles: duo('الجرانيت والرخام', 'GRANITE & MARBLES'),
  jewel(g, w, h) {
    fill(g, 'جوهرة الياقوت', 'sG', w * .5, h * .235, w * .42, h * .4, ink);
    fill(g, 'للرخام والحجر الطبيعي والسيراميك', 'sG', w * .5, h * .535, w * .68, h * .19, ink);
    fill(g, 'CERAMIC & NATURAL STONE & MARBLE', 'sA', w * .5, h * .82, w * .94, h * .21, ink);
  },
  spare: duo('بيع قطع الغيار الجديدة للمركبات', 'SALE OF NEW SPARE PARTS OF VEHICLES', sand),
  supply: duo('نورائي لمواد البناء', 'NOORAEI BUILDING MATERIALS', '#c02c2e', '#213c90'),
  captain(g, w, h) {
    fill(g, 'CAPTAIN AUTO PARTS', 'sA', w * .185, h * .52, w * .33, h * .39, ink);
    fill(g, 'قبطان', 'sG', w * .84, h * .49, w * .21, h * .69, ink);
  },
  glass: duo('قطع غيار جديدة وزجاج السيارات', 'NEW SPARE PARTS & AUTO GLASS', ink),
};
// Simplified vehicle silhouettes printed in two ranks, not a photograph.
const vinyl = bg => (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.scale(w / 600, h / 226);
  for (let i = 0; i < 6; i++) {
    g.save(); g.translate(10 + (i % 3) * 197, 5 + Math.floor(i / 3) * 109);
    const high = i % 2 === 0, roof = high ? 9 : 21;
    g.fillStyle = '#5c5042'; g.beginPath(); g.ellipse(90, 88, 92, 7, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = ['#d43722', '#e9e7e0', '#586575', '#2e3947', '#d7d2c8', '#982e20'][i];
    g.strokeStyle = ink; g.lineWidth = 2; g.beginPath();
    g.moveTo(4, 78); g.lineTo(7, 48); g.lineTo(40, 40); g.lineTo(67, roof);
    g.lineTo(139, roof); g.lineTo(173, high ? 15 : 44); g.lineTo(181, 78); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#172a3d'; g.beginPath(); g.moveTo(50, 41); g.lineTo(69, roof + 4);
    g.lineTo(96, roof + 4); g.lineTo(96, 41); g.fill(); g.fillRect(101, roof + 4, 39, 37 - roof);
    g.fillStyle = white; g.fillRect(8, 51, 25, 9); g.fillStyle = '#ed3321'; g.fillRect(164, 50, 14, 8);
    for (const x of [40, 146]) for (const r of [19, 11, 5]) {
      g.fillStyle = r === 11 ? '#c6c7c7' : '#1b1b1e'; g.beginPath(); g.arc(x, 76, r, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }
};
const STUCK = {
  cars: vinyl('#e9deb8'), yellow: vinyl('#fdd031'),
  swatches(g, w, h) {
    g.fillStyle = '#97633a'; g.fillRect(0, 0, w, h);
    colours.forEach((c, x) => {
      for (let y = 0; y < 6; y++) {
        g.fillStyle = c; g.fillRect(10 + x * 28, 14 + y * 36, 24, 33);
        g.fillStyle = 'rgba(255,255,255,' + (.75 - .145 * y) + ')'; g.fillRect(10 + x * 28, 14 + y * 36, 24, 33);
      }
    });
  },
};
const { materials, print, sign } = kit(S, GROUND, LETTERS, STUCK, 'junction');
export function junctionMaterials(W) {
  materials(W);
  (W.lamplit ??= []).push([W.m.junction, 1.1], [W.m.junctionup, 1.1]);
}
const windowAt = (x, w, y, h, nx = 2, ny = 1) => ({
  x0: x - w / 2, x1: x + w / 2, y0: y, y1: y + h, d: .19, nx, ny, f: 0xf2efea,
});
const whiteWall = 0xebe8de, black = 0x191c20, peach = 0xe5cbb1;
const tile = (b, n, a, e, h, d = -.049) => print(b, 'junction', n, e, a, .22, h, d);
const ledge = (b, len, y, c, far, depth = .22) => b.box(far ? 'wall' : 'render', 0, len, y, y + .16, -depth, 0, c, 's');

export function paintRow(b, L, q, far) {
  const panes = [[2, 5.74], [6.4, 9.9], [10.6, 12.9], [13.7, 16], [17.5, 21.57]];
  wall(b, L, q.len, panes.map(([a, e]) => cut(a, e, 0, 3.18)), whiteWall, far);
  sign(b, 'paint', .08, 6.06, 3.2, 5.54, .31, 0xf7f6f0, far, { off: .018 });
  for (const [a, e] of panes.slice(1)) show(b, a, e, 3.18, far, { n: 3, at: 1, bars: 0xe1e3e2 });
  clear(b, 2, 5.74, 3.18, 4, far, { at: 1, two: true });
  b.box('metal', .54, 1.88, 0, 3.15, -.06, .01, 0xf4f3eb, 's');
  b.face('dark', .61, 1.81, 2.31, 3.06, -.066, 0x384149);
  for (const [a, e] of [[6.1, 10.2], [10.25, 16.6], [16.65, 22]]) {
    b.box('render', a, e, 3.18, L.h + (a === 10.25 ? .68 : .18), -.12, .24, 0xe5e4df, '');
  }
  if (far) return;
  b.box('plain', .63, 1.8, .12, 2.23, -.088, -.06, 0xe1e3df, 's');
  b.box('metal', 1.51, 1.72, 1.02, 1.06, -.15, -.08, 0x7b8083, '');
  pipe(b, .29, 0, 5.77, 0xe8e9e5); plate(b, 1.96, 1.76, -.084);
  b.box('stone', 2, 5.74, 0, .06, -.4, 3.65, 0xeee9df, 'b');
  b.box('render', 2, 5.74, .04, 3.22, 3.6, 3.7, 0xeae6da, '');
  for (const a of [1.92, 5.74]) b.box('render', a, a + .08, .05, 3.2, 0, 3.65, 0xf2f0ea, '');
  b.box('plain', 2, 5.74, 3.17, 3.23, 0, 3.62, 0xf7f6ef, '');
  for (const z of [.56, 2.6]) spots(b, [2.6, 3.8, 5.1], 3.17, z);
  for (const x of [2.29, 2.7, 3.11, 3.52, 3.93, 4.34, 4.75, 5.16]) {
    for (let i = 0; i < 5; i++) {
      b.box('plain', x, x + .41, .43 + .44 * i, .46 + .44 * i, 3.03, 3.55, 0x9a856f, '');
      b.box('plain', x + .04, x + .36, .46 + .44 * i, .82 + .44 * i, 3.11, 3.44, [0xeee4d4, 0xe4c489, 0xaaaeb3][i % 3], '');
    }
  }
  for (const x of [2.29, 2.68]) for (let i = 0; i < 4; i++) {
    const y = .06 + i * .375;
    b.cyl('plain', x, y, .46, .153, .179, .36, 14, 0xfaf9f4);
    b.cyl('plain', x, y + .075, .46, .167, .18, .167, 14, 0xc3a878);
    b.cyl('plain', x, y + .34, .46, .19, .19, .035, 14, 0xf7f6ec);
  }
  b.box('plain', 4.63, 5.54, .06, 1.45, .42, .91, 0xa0744d, '');
  tile(b, 'swatches', 4.67, 5.5, 1.4, .412);
  for (const x of [2.8, 4, 5.2]) spots(b, [x], 3.2, -.18);
  for (const x of [6.23, 10.24, 13.34, 16.44, 21.85]) pipe(b, x, .15, 5.54, 0xd3d2c9);
}

export function roknSide(b, L, q, far) {
  const openings = [[.65, 4.24], [5.2, 8.05], [8.83, 11.41], [12.35, 14.65], [15.38, 18.35], [19.2, 22.09]];
  wall(b, L, q.len, openings.map(([a, e]) => cut(a, e, 0, 3.52)), 0xeadfc9, far);
  sign(b, 'rokn', .13, 11.94, 3.6, 5.93, .45, 0x363a40, far);
  b.box('render', 12.01, 15.04, 3.51, L.h + 1.22, -.26, 2.96, 0xe6dac4, '');
  for (const [i, [a, e]] of openings.entries()) {
    if (i === 0 || i === 5) {
      if (far) b.face('wall', a, e, 0, 3.52, -.04, 0xc3bdad);
      else roller(b, a, e, 0, 3.52, -.014, 0xd8cfbb);
    } else {
      show(b, a, e, 3.52, far, { n: i === 3 ? 2 : 3, y: .68, dark: true, bars: i === 3 ? 0x357b7b : 0xe7e6de, rail: 2.93 });
    }
  }
  b.box('stone', 4.62, 18.83, 0, .68, -1.1, .1, 0xbeb29f, 'b');
  if (far) return;
  for (let i = 0; i < 4; i++) b.box('stone', 12, 15.1, 0, .17 * (4 - i), -1.38 - i * .29, -1.08 - i * .29, 0xd6c6ae, 'b');
  for (const [a, e] of [[4.68, 12], [15.1, 18.75]]) {
    for (let x = a; x < e + .1; x += 1.215) rod(b, 'metal', [x,.68,-1.06], [x,1.58,-1.06], .024, 0x9c9fa1);
    for (const y of [.82, 1.12, 1.58]) rod(b, 'metal', [a,y,-1.06], [e,y,-1.06], .026, 0xbfc1c3);
    b.face('glass', a, e, .8, 1.52, -1.04, 0xb0e5de);
  }
  spots(b, [1.5, 3.4, 5.5, 7.5, 9.5, 11.2], 3.6, -.27);
  plate(b, 12.15, 2.14, -.08);
}

// The seven-storey block opposite the side street. Light-coloured projecting
// bands, grilles and recessed windows continue above the stone merchants.
export function madinaRow(b, L, q, far, put) {
  const bays = [[.45,3.87],[4.41,7.41],[7.95,11.04],[11.6,14.64],[15.17,18.49],[19.08,20.53]];
  const W = bays.map(([a, e]) => cut(a, e, 0, 3.32));
  const up = [5.93,9.13,12.33,15.53,18.73,21.93];
  for (const y of up) for (const x of [1.39,3.58,6.85,9.06,11.94,14.14,17.36,19.55]) W.push(windowAt(x, 1.03, y, 1.74, 2, 3));
  wall(b, L, q.len, W, 0xeee3ca, far);
  for (const y of up) ledge(b, q.len, y - .45, 0xd5b991, far, .34);
  for (const x of [0,4.78,10.21,15.52,20.37]) b.box(far ? 'wall' : 'render', x, x + .49, 5.35, L.h, -.24, 0, 0xe2c699, 's');
  for (const [i, [a, e]] of bays.entries()) {
    show(b, a, e, 3.32, far, i < 5 ? { n: 3, at: 1, in: 'slabs' } : { n: 2, dark: true, bars: 0x958a78 });
  }
  b.box(far ? 'wall' : 'board', .04, 4.2, 3.32, 5.29, -.47, 0, 0xeceef0, 's');
  put(b, 'mad', 4.15, .09, 3.38, 5.23, -.47, far, .03);
  for (const [a, e, name, c] of [[4.2,7.68,'granite',black],[7.7,14.96,'jewel',0xd6d8d8],[14.98,18.89,'marbles',black]]) {
    sign(b, name, a, e, 3.32, 5.29, .47, c, far, { off: .028 });
  }
  if (far) return;
  for (const x of [4.14,7.66,11.29,14.91,18.78]) plate(b, x, 1.78, -.075);
  const r = rng(157);
  for (const y of up) {
    for (const x of [5.82, 15.88]) ac(b, x, y + .45, r);
    for (const x of [1.39,6.85,11.94,17.36]) {
      for (let i = -2; i <= 2; i++) b.box('metal', x + i * .19, x + i * .19 + .018, y, y + 1.74, -.05, -.02, 0xa49276, '');
    }
  }
  for (const x of [.25, 10.41, 20.65]) pipe(b, x, 5.32, L.h, 0xd1c2a6);
  for (const [a, e] of STONE_RACKS) {
    rows(b, a, e, -.64, 1.54, 5, r); spots(b, [(a + e) / 2], 3.31, -.26);
  }
  for (const x of PALLETS) {
    for (let i = 0; i < 3; i++) b.box('wood', x - .61, x + .61, .04, .15, -2.45 + i * .36, -2.3 + i * .36, 0x9d774f, '');
    for (let i = 0; i < 9; i++) b.box('tile', x - .57, x + .57, .15 + i * .064, .208 + i * .064, -2.43, -1.56, i % 2 ? 0xd3c7b5 : 0xbab6a9, '');
  }
}

const floors = [6.11,9.43,12.75,16.07,19.39];
function partsBlock(b, L, q, far, bays) {
  const W = bays.map(([a, e]) => cut(a, e, 0, 3.42)), unit = q.len / 6;
  for (const y of floors) for (let i = 0; i < 6; i++) W.push(windowAt((i + .5) * unit, 1.85, y, 1.83, 5, 4));
  wall(b, L, q.len, W, peach, far);
  for (const y of floors) {
    ledge(b, q.len, y - .57, 0xd2a586, far, .12);
    for (let i = 0; i < 6; i++) {
      const x = (i + .5) * unit;
      for (const a of [x - 1.08, x + .93]) b.box('render', a, a + .15, y - .14, y + 1.96, -.096, 0, 0xd8a281, 's');
      for (const p of [y - .14, y + 1.83]) b.box('render', x - .93, x + .93, p, p + .14, -.096, 0, 0xd8a281, 's');
    }
  }
  ledge(b, q.len, L.h - .37, 0xc48d70, far, .4);
}
const bollard = (b, x, z) => {
  for (let i = 0; i < 4; i++) b.cyl('plain', x, i * .19, z, .056, .056, .19, 8, i % 2 ? 0xf0ece2 : 0x282724);
};
export function partsSide(b, L, q, far) {
  partsBlock(b, L, q, far, []);
  if (far) return;
  for (let i = 1; i < 7; i++) bollard(b, i * 3.12, -1.52);
  for (const x of [.65, 1.12, 20.64]) pipe(b, x, .16, L.h, 0xc69d87);
  for (let i = 0; i < 3; i++) {
    const x = 13 + .7 * i;
    b.box('metal', x, x + .63, .46, 1.57, -.21, 0, 0xaaa8a1, '');
    b.face('dark', x + .11, x + .51, 1.24, 1.45, -.22, 0x3b4749);
  }
}

export function parts(b, L, q, far) {
  // From right to left seen from Halban Street. Three individual roller
  // housings on the materials shop, then the yellow car panels.
  const bays = [[.61,3.5],[4.25,7.01],[7.78,10.64],[11.74,14.86],[15.56,18.56],[19.23,22.42]];
  partsBlock(b, L, q, far, bays);
  sign(b, 'supply', .12, 11.18, 3.62, 5.31, .56, 0xdbdcd7, far);
  sign(b, 'spare', 11.2, 22.88, 3.48, 5.32, .56, black, far);
  for (const [i, [a, e]] of bays.entries()) {
    show(b, a, e, 3.42, far, i < 3 ? { n: 3, at: 1, dark: true, bars: 0xefefed } : { n: 3, at: 1, in: 'cars' });
    if (i === 3 || i === 5) tile(b, 'yellow', a + .05, e - .05, 2.82);
    if (i < 3) b.box('metal', a - .1, e + .1, 3.15, 3.62, -.38, .01, 0xecebe6, '');
    if (!far) spots(b, [(a + e) / 2], i < 3 ? 3.15 : 3.47, -.23);
  }
  if (far) return;
  const r = rng(26);
  for (const x of [3.91,7.42]) ac(b, x, 2.38, r);
  for (const x of [11.2,22.66]) plate(b, x, 1.94, -.05);
  for (const x of DRUMS) {
    b.cyl('plain', x, 0, -.62, .29, .29, .94, 20, 0x215695);
    for (const y of [.04,.33,.68,.93]) b.cyl('plain', x, y, -.62, .3, .3, .031, 20, 0x254877);
  }
  for (const x of SACKS) {
    b.box('wood', x - .73, x + .73, .01, .14, -1.45, -.34, 0x9f7b57, '');
    for (let i = 0; i < 8; i++) for (const d of [-.34,.34]) {
      const a = x + d + r.r(-.04,.04), y = .15 + i * .136;
      b.box('fabric', a - .33, a + .33, y, y + .13, -1.42, -.4, i % 3 ? 0xd8cbb1 : 0xc1bdac, '');
      b.box('plain', a - .3, a + .3, y + .04, y + .08, -1.43, -1.42, 0x4f7858, 's');
    }
  }
}

export function captain(b, L, q, far) {
  const bays = [[.62,4.15],[4.75,8.1],[9.35,12.68],[13.44,17.41]];
  const W = bays.map(([a, e]) => cut(a, e, 0, 3.37));
  for (const [a, e] of bays) W.push(windowAt((a + e) / 2, 2.95, 5.47, 2.28, 3));
  wall(b, L, q.len, W, whiteWall, far);
  sign(b, 'captain', .05, q.len - .05, 3.38, 5.12, .49, 0xf6f4ef, far);
  sign(b, 'glass', 6.47, 11.66, 3.45, 5.26, .57, 0xecc070, far);
  for (const [i, [a, e]] of bays.entries()) {
    if (i < 2) {
      if (!far) roller(b, a, e, 0, 3.37, -.016, 0xd9d2be);
      tile(b, 'cars', a + .08, e - .08, 3.24, -.065);
    } else show(b, a, e, 3.37, far, { n: 4, at: 1, two: true, in: 'cars' });
    if (!far) spots(b, [a + .54, e - .54], 3.38, -.32);
  }
  if (far) return;
  plate(b, 13.05, 1.7, -.09);
  for (const x of [.36,8.8,17.65]) pipe(b, x, .25, 8.54, 0xeae8df);
}

export function utility(b, L, q, far) {
  wall(b, L, q.len, [], 0xd8c9b2, far);
  b.box('metal', 1.32, 3.65, .04, 2.58, -.07, 0, 0x2b3036, 's');
  if (far) return;
  for (const x of [1.45,2.56]) for (let i = 0; i < 20; i++) {
    b.box('plain', x, x + .94, .28 + i * .09, .3 + i * .09, -.092, -.07, 0x494a4c, '');
  }
  // Rack of upright windscreens beside the utility building.
  for (const x of [5.28,6.55,7.82]) {
    for (const z of [-1.2,-.25]) rod(b, 'metal', [x,0,z], [x,1.68,z], .041, 0x393f45);
    for (let i = 0; i < 6; i++) {
      const z = -.27 - .155 * i;
      b.box('metal', x, x + 1.2, .08, .18, z - .04, z, 0x343b3e, '');
      b.face('glass', x, x + 1.2, .16, 1.44, z, 0xa2d9da);
      b.box('metal', x, x + 1.2, 1.42, 1.46, z - .02, z, 0x3c4647, '');
    }
  }
}
