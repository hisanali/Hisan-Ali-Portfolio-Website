// A building of its own for every business. Each is drawn by hand from its trade: a diner with a
// burger on the roof, a half-timbered bakery, a teahouse, a barn full of furniture, a boathouse gym.

import type * as THREE from 'three';
import type { BusinessDef } from '../config/types';
import { shade } from '../gfx/builder';
import { block, corners, gable, windowPane, type House } from './buildings';
import { Carcass, CEILING, FRONT, OUT, RISE, type Ground, type Panes, type Side, type Well } from './carcass';
import { sideHoles } from './rooms/style';
import { dormer, festoon, ivy, parapet, Skin } from './details';

interface Body {
  ground: Ground;
  /** Storeys the building has before anyone opens its upper floor. */
  floors?: 0 | 1;
  upper: { front: number; sides?: number; back?: number };
  rows: Partial<Record<Side, Panes | Panes[]>>;
  /** What closes the building at this height. Left out once the top is open as a garden. */
  roof(y: number, floors: number): void;
  garden?: [number, number];
  /** Between the ground floor and the floor above. */
  belt?: [number, number, number];
}

/** Walls, floors and roof. Returns the height the roof stands on and how many storeys are above the shop. */
function raise(c: Carcass, o: Body) {
  c.ground(o.ground);
  const open = c.level > 1, floors = open ? 1 : Math.max(o.floors ?? 0, Math.min(1, c.level));
  let y = CEILING;
  if (floors) { y = c.storey(y, RISE, o.upper, o.rows); if (o.belt) c.band(CEILING - o.belt[0] / 2, o.belt[0], o.belt[1], o.belt[2]); }
  if (open) c.garden(y, o.garden?.[0] ?? o.upper.front, o.garden?.[1] ?? o.ground.trim); else o.roof(y, floors);
  return { y, floors, open };
}

/** Striped cloth held out over the pavement. */
function awning(c: Carcass, a: number, z: number, y: number, one: number, two: number, out = 1.05) {
  c.on('front', u => {
    const n = Math.max(3, Math.round((z - a) / 0.46)), w = (z - a) / n;
    for (let i = 0; i < n; i++) {
      const x = u(a + w * (i + 0.5)), col = i % 2 ? two : one;
      c.b.box(w, 0.05, Math.hypot(out, 0.44), col, x, y - 0.24, out / 2, { rx: Math.atan2(0.44, out) });
      c.b.box(w, 0.2, 0.03, col, x, y - 0.63, out); c.b.cyl(w / 2, w / 2, 0.028, col, x, y - 0.644, out, { rx: Math.PI / 2, seg: 10 });
    }
    for (const e of [a, z]) c.b.box(0.03, 0.03, Math.hypot(out, 0.44), 0x4a4f4d, u(e), y - 0.3, out / 2, { rx: Math.atan2(0.44, out) });
  });
}
/** A lamp on a swan neck, lighting the name below it. */
function necks(c: Carcass, xs: number[], y: number, color = 0x35494a) {
  c.on('front', u => { for (const s of xs) {
    const x = u(s);
    c.b.box(0.04, 0.04, 0.55, color, x, y + 0.3, 0.27, { rx: -0.35 }); c.b.cone(0.2, 0.18, color, x, y + 0.2, 0.54, { seg: 10 });
    c.lit.cyl(0.13, 0.13, 0.03, 0xffdb9a, x, y + 0.17, 0.54, { seg: 10 });
  } });
}
/** Rows of bulbs along a line. */
function bulbs(c: Carcass, ax: number, ay: number, bx: number, by: number, z: number, gap = 0.34) {
  const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / gap));
  for (let i = 0; i <= n; i++) {
    const x = ax + (bx - ax) * i / n, y = ay + (by - ay) * i / n;
    c.b.sphere(0.065, 0xfff1c4, x, y, z, { seg: 6, rings: 4 }); c.lit.sphere(0.08, i % 2 ? 0xffd27c : 0xffe9b4, x, y, z + 0.01, { seg: 6, rings: 4 });
  }
}
function chimney(c: Carcass, x: number, z: number, y: number, h: number, w: number, color: number, pots = 2) {
  const { b } = c;
  b.box(w, h, w * 0.72, color, x, y, z); b.box(w + 0.18, 0.16, w * 0.72 + 0.18, shade(color, -0.14), x, y + h - 0.22, z); b.box(w + 0.1, 0.1, w * 0.72 + 0.1, 0xcabd9f, x, y + h, z);
  for (let i = 0; i < pots; i++) b.cyl(0.11, 0.14, 0.42, 0xb8694a, x + (i - (pots - 1) / 2) * 0.36, y + h + 0.1, z, { seg: 8 });
}

type Design = (c: Carcass) => void;

/** The first shop and the grandest: a pavilion of pale stone and glass, with a burger sitting in a crown over the way in. */
const burger: Design = c => {
  const { b, W, D } = c, stone = c.skin(0xf7dfb2, Skin.Plain), edge = 0xfff3d9, red = 0xc63a28, deep = 0xa02c20, gold = 0xe8b04a, bronze = 0x8a6638, glass = 0x9fc3c3;
  const mid = (c.door[0] + c.door[1]) / 2, half = 3.5;
  const wing = (from: number, to: number): Panes => ({ n: Math.max(1, Math.round((to - from) / 3.3)), w: 2.5, h: 2.35, up: 0.62, from, to });
  const { y } = raise(c, {
    ground: { wall: stone, trim: 0xa87c42, pier: 0.56, bay: 3.4, sill: deep, sides: stone, back: 0xecd6ab }, floors: 1, upper: { front: stone, back: 0xecd6ab },
    rows: {
      front: [wing(0, mid - half), { n: 2, w: 2.1, h: 2.35, up: 0.62, from: mid - half + 0.6, to: mid + half - 0.6 }, wing(mid + half, W)],
      west: { n: 3, w: 2.3, h: 2.2, up: 0.62 }, east: { n: 3, w: 2.3, h: 2.2, up: 0.62 }, back: { n: 4, w: 1.2, h: 1.4 },
    }, belt: [0.16, 0.12, gold], garden: [stone, gold],
    roof: at => {
      c.band(at - 0.04, 0.16, 0.14, gold); c.flat(at + 0.14, 0.8, stone, edge, 0xa9a69a);
      // A long lantern of glass lets the day into the hall.
      c.top(at + 0.24, () => {
        const w = c.wide * 0.5, l = c.long * 0.3, z = -c.long * 0.12;
        b.box(w + 0.4, 0.5, l + 0.4, stone, 0, 0, z); block(b, corners(w, l, 0, z), corners(w - 1.2, 0.3, 0, z), 0.5, 1.7, glass);
        for (let i = 0; i <= 6; i++) for (const s of [-1, 1]) b.box(0.07, 0.07, Math.hypot(l / 2 - 0.15, 1.2), bronze, (i / 6 - 0.5) * (w - 1.2), 1.07, z + s * (l / 4 + 0.07), { rx: s * Math.atan2(1.2, l / 2 - 0.15) });
        b.box(w - 1.1, 0.1, 0.42, gold, 0, 1.68, z);
      });
    },
  });

  // Flat columns at the corners, with gold at head and foot.
  const column = (x: number, lo: number, hi: number, w: number, out: number, color: number) => {
    b.box(w, hi - lo, out, color, x, lo, out / 2); b.box(w + 0.1, 0.16, out + 0.06, gold, x, hi - 0.3, out / 2 + 0.01); b.box(w + 0.08, 0.34, out + 0.05, bronze, x, lo, out / 2 + 0.01); b.box(w + 0.1, 0.05, out + 0.07, gold, x, lo + 0.34, out / 2 + 0.01);
  };
  // A slim roof over the pavement with rounded ends, a gold edge and lamps let into its underside.
  const canopy = (x: number, w: number, out: number, at: number, tall: number, color: number) => {
    const r = Math.min(0.7, out), shape = (g: number): [number, number][] => {
      const p: [number, number][] = [[w / 2 + g, 0]];
      for (let i = 0; i <= 6; i++) { const a = Math.PI / 2 * i / 6; p.push([w / 2 - r + Math.cos(a) * (r + g), out - r + Math.sin(a) * (r + g)]); }
      return [...p, ...p.map(([px, py]) => [-px, py] as [number, number]).reverse()];
    };
    b.fin(shape(0), tall, color, x, at + tall / 2, 0, { rx: Math.PI / 2 });
    for (const h of [at + 0.03, at + tall - 0.03]) b.fin(shape(0.045), 0.06, gold, x, h, 0, { rx: Math.PI / 2 });
    for (let i = 0, n = Math.max(2, Math.round(w / 1.3)); i < n; i++) { const u = x + ((i + 0.5) / n - 0.5) * (w - 0.5); b.cyl(0.13, 0.13, 0.03, 0xfff3d4, u, at - 0.024, out * 0.6, { seg: 12 }); c.lit.cyl(0.14, 0.14, 0.02, 0xffdc9a, u, at - 0.03, out * 0.6, { seg: 12 }); }
  };
  c.on('front', (u, wall) => {
    const x = u(mid), top = y + 1.75;
    for (const s of [-1, 1]) { column(s * (wall - 0.29), 0, y - 0.05, 0.56, 0.16, stone); column(u(mid) + s * ((c.door[1] - c.door[0]) / 2 + 0.28), 0, 2.94, 0.46, 0.14, red); }
    for (const [from, to] of [[0.1, mid - half - 0.35], [mid + half + 0.35, W - 0.1]]) {
      const w = to - from, n = Math.max(1, Math.round((to - from) / 3.3)); if (w < 1) continue;
      b.box(w, 0.5, 0.1, red, u((from + to) / 2), 3.1, 0.05); canopy(u((from + to) / 2), w, 0.85, 2.92, 0.16, edge);
      // Columns part the windows above, each under a round gold boss.
      for (let i = 0; i <= n; i++) {
        const at = u(Math.min(to - 0.16, Math.max(from + 0.16, from + w * i / n)));
        b.box(0.34, y - 4.3, 0.12, edge, at, 3.9, 0.06); b.box(0.46, 0.16, 0.18, gold, at, y - 0.42, 0.09); b.box(0.46, 0.2, 0.18, gold, at, 3.82, 0.09);
      }
      // Flowers stand on the canopy under every window.
      for (let i = 0; i < n; i++) {
        const at = u(from + w * (i + 0.5) / n);
        b.box(2.3, 0.3, 0.34, bronze, at, 3.08, 0.56, { r: 0.03 });
        for (let k = 0; k < 8; k++) b.sphere(0.19, [0x5f8d4c, 0x6d9a52, 0xe2604a, 0x5f8d4c, 0xf6e3b4][(k * 3 + i) % 5], at + (k - 3.5) * 0.28, 3.43 + (k % 2) * 0.04, 0.56, { seg: 7, rings: 5 });
      }
    }
    // The way in: a tall window in a stone frame, two storeys high, under a red crest.
    const gw = half * 2 - 2, lo = 3.6, hi = y - 0.05, z = 0.34;
    b.box(half * 2, top - 3.3, 0.32, stone, x, 3.3, 0.16);
    b.box(gw + 0.24, hi - lo + 0.24, 0.1, gold, x, lo - 0.12, z - 0.02); b.box(gw, hi - lo, 0.1, glass, x, lo, z + 0.01); c.lit.box(gw - 0.1, hi - lo - 0.1, 0.02, 0xffce86, x, lo + 0.05, z + 0.07);
    for (let i = 1; i < 5; i++) b.box(0.08, hi - lo, 0.1, bronze, x - gw / 2 + gw * i / 5, lo, z + 0.06);
    for (const f of [0.36, 0.7]) b.box(gw, 0.07, 0.09, bronze, x, lo + (hi - lo) * f, z + 0.06);
    for (const s of [-1, 1]) {
      const at = x + s * (half - 0.5);
      // Long banners, each with a gold crown.
      b.box(0.72, 2.5, 0.05, red, at, 4.25, z + 0.1); b.box(0.84, 0.06, 0.14, gold, at, 6.75, z + 0.07); b.box(0.72, 0.1, 0.06, gold, at, 4.25, z + 0.1);
      b.box(0.4, 0.1, 0.04, gold, at, 5.45, z + 0.14); for (const k of [-1, 0, 1]) { b.cone(0.07, 0.24, gold, at + k * 0.15, 5.54, z + 0.14, { seg: 4 }); b.sphere(0.04, 0xfff1c4, at + k * 0.15, 5.79, z + 0.14, { seg: 6, rings: 4 }); }
    }
    // The crest, stepped up to the middle.
    b.box(half * 2 + 0.3, 1.34, 0.5, red, x, y + 0.28, 0.24, { r: 0.08 });
    for (const h of [y + 0.2, y + 1.58]) b.box(half * 2 + 0.46, 0.12, 0.62, gold, x, h, 0.24);
    b.box(4.4, 0.5, 0.56, stone, x, y + 1.7, 0.2); b.box(4.56, 0.1, 0.7, gold, x, y + 2.18, 0.2);
    bulbs(c, x - half, y + 0.42, x + half, y + 0.42, 0.52, 0.42); bulbs(c, x - half, y + 1.48, x + half, y + 1.48, 0.52, 0.42);
    canopy(x, half * 2 + 0.7, 1.45, 2.94, 0.66, red);
  });
  c.title(c.def.theme.sign, y + 0.66, { high: 0.62, wide: half * 2 - 0.5, color: 0xfff3d2, side: 0xe0a64a, x: mid - W / 2, out: 0.5 });
  c.title(c.def.theme.sign, 3.06, { high: 0.42, wide: half * 2 - 1.2, color: 0xfff3d2, side: 0xe0a64a, x: mid - W / 2, out: 1.5 });

  // The burger everybody gives directions by, sitting in its crown.
  const base = y + 2.28, cz = -0.3;
  for (const s of [-1, 1]) b.box(0.2, 0.2, 1.5, bronze, mid + s * 0.8, base - 0.2, -0.75);
  b.push(mid, base, cz);
  b.cyl(1.5, 1.4, 0.5, gold, 0, 0, 0, { seg: 28 }); b.cyl(1.58, 1.58, 0.1, 0xf3cd78, 0, 0, 0, { seg: 28 }); b.cyl(1.56, 1.56, 0.09, 0xf3cd78, 0, 0.45, 0, { seg: 28 });
  for (let i = 0; i < 12; i++) { const a = (i + 0.5) * Math.PI / 6, px = Math.sin(a) * 1.5, pz = Math.cos(a) * 1.5; b.cone(0.2, 0.6, gold, px, 0.5, pz, { seg: 4, ry: a }); b.sphere(0.1, 0xfff1c4, px, 1.14, pz, { seg: 8, rings: 6 }); c.lit.sphere(0.12, 0xffe2a0, mid + px, base + 1.14, cz + pz, { seg: 6, rings: 4 }); b.sphere(0.1, i % 2 ? red : 0x3f8f86, Math.sin(a + 0.26) * 1.47, 0.27, Math.cos(a + 0.26) * 1.47, { seg: 8, rings: 6 }); }
  b.cyl(1.3, 1.2, 0.5, 0xd9954f, 0, 0.5, 0, { seg: 24 }); b.cyl(1.42, 1.42, 0.13, 0x7fa04a, 0, 1, 0, { seg: 11 }); b.cyl(1.36, 1.36, 0.32, 0x6d3f2a, 0, 1.12, 0, { seg: 24 });
  b.box(2.16, 0.08, 2.16, 0xf2b63c, 0, 1.43, 0, { ry: 0.5, r: 0.03 }); b.cyl(1.3, 1.3, 0.14, 0xcf4a35, 0, 1.5, 0, { seg: 18 }); b.cyl(1.4, 1.4, 0.03, 0xe9c08a, 0, 1.63, 0, { seg: 24 }); b.dome(1.42, 0xdf9c55, 0, 1.65, 0, Math.PI / 2, { sy: 0.74 });
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.22 + (i % 7) * 0.165; b.sphere(0.055, 0xfbeccb, Math.cos(a) * r, 1.65 + 1.05 * Math.sqrt(1 - (r / 1.42) ** 2), Math.sin(a) * r, { seg: 5, rings: 3, sy: 0.6 }); }
  b.pop();

  for (const s of ['west', 'east'] as const) {
    const holes = sideHoles(c.def, s, c.owned);
    c.on(s, (u, wall) => {
      // Lit cases with the day's dishes wherever the wall has no opening.
      for (let i = 0, n = Math.floor((D - 1.6) / 2.3); i < n; i++) {
        const at = -D + 0.8 + (D - 1.6) * (i + 0.5) / n, x = u(at); if (holes.some(h => at + 0.95 > h.a && at - 0.95 < h.b)) continue;
        b.box(1.66, 1.9, 0.12, gold, x, 0.72, 0.05, { r: 0.03 }); b.box(1.5, 1.74, 0.04, [0xfff0cf, 0xf6c9a4, 0xd9e6d2][i % 3], x, 0.8, 0.11); c.lit.box(1.46, 1.7, 0.01, 0xffdfa6, x, 0.82, 0.134);
        b.cyl(0.52, 0.52, 0.02, red, x, 1.72, 0.136, { rx: Math.PI / 2, seg: 24 });
        if (i % 3 === 0) { b.box(0.66, 0.13, 0.05, 0xd9954f, x, 1.46, 0.16, { r: 0.02 }); b.box(0.74, 0.07, 0.06, 0x7fa04a, x, 1.59, 0.16); b.box(0.68, 0.11, 0.05, 0x6d3f2a, x, 1.66, 0.16); b.box(0.72, 0.05, 0.06, 0xf2b63c, x, 1.77, 0.16); b.cyl(0.35, 0.35, 0.05, 0xdf9c55, x, 1.82, 0.16, { rx: Math.PI / 2, seg: 20, sz: 0.5 }); }
        else if (i % 3 === 1) { b.box(0.44, 0.44, 0.06, 0xfff3d9, x, 1.4, 0.16, { r: 0.02 }); for (let k = 0; k < 6; k++) b.box(0.055, 0.34 + (k * 5 % 4) * 0.05, 0.04, 0xf2c04e, x + (k - 2.5) * 0.07, 1.74, 0.15); }
        else { b.box(0.36, 0.62, 0.06, 0xfff3d9, x, 1.38, 0.16, { r: 0.02 }); b.box(0.44, 0.07, 0.07, gold, x, 2, 0.16); b.box(0.04, 0.3, 0.04, 0x3f8f86, x + 0.06, 2.06, 0.16, { rz: -0.15 }); }
        b.box(1, 0.09, 0.02, deep, x, 0.98, 0.136); b.box(0.66, 0.05, 0.02, bronze, x, 0.88, 0.136);
      }
      for (const k of [-1, 1]) column(k * (wall - 0.3), 0, y - 0.05, 0.56, 0.14, stone);
      b.box(D - 1.3, 0.56, 0.1, red, 0, 3.0, 0.05); for (const h of [2.96, 3.53]) b.box(D - 1.2, 0.05, 0.14, gold, 0, h, 0.06);
    });
    const k = s === 'west' ? -1 : 1;
    c.name(c.def.theme.sign, k < 0 ? -OUT - 0.1 : W + OUT + 0.1, 3.1, -D / 2, { high: 0.34, wide: D - 2, deep: 0.08, color: 0xfff3d2, side: 0xe0a64a, ry: k * Math.PI / 2 });
  }
};

const coffee: Design = c => {
  const { b, W, D } = c, brick = c.skin(0xa5573f, Skin.Brick), stone = 0xe6d7b8, green = 0x2f5648;
  const { y } = raise(c, {
    ground: { wall: green, trim: 0xf0e4c6, pier: 0.46, bay: 2.8, sill: shade(green, -0.1), sides: brick, back: brick }, floors: 1, upper: { front: brick },
    rows: { front: { n: 4, w: 1.15, h: 1.75, up: 0.8, arch: true, box: true }, west: { n: 2, w: 1, h: 1.6, arch: true }, east: { n: 2, w: 1, h: 1.6, arch: true }, back: { n: 3, w: 1, h: 1.3 } },
    belt: [0.24, 0.12, stone], garden: [brick, stone],
    roof: at => {
      c.top(at, () => {
        gable(b, c.long, c.wide, 0, 3.5, 0.35, c.pal.roofColor, brick, true); // ridge runs back from the street
      });
      c.top(at, () => {
        const f = c.long / 2;
        b.cyl(0.85, 0.85, 0.12, stone, 0, 1.25, f + 0.02, { rx: Math.PI / 2, seg: 20 }); b.cyl(0.66, 0.66, 0.08, 0x57707a, 0, 1.27, f + 0.08, { rx: Math.PI / 2, seg: 20 });
        c.lit.cyl(0.64, 0.64, 0.02, 0xffc67c, 0, 1.3, f + 0.13, { rx: Math.PI / 2, seg: 20 }); b.box(0.06, 1.3, 0.05, stone, 0, 1.25 - 0.65, f + 0.15); b.box(1.3, 0.06, 0.05, stone, 0, 1.22, f + 0.155);
      });
    },
  });
  // The roaster's copper flue climbs the side and out past the ridge.
  const fz = -D * 0.62, fx = W + OUT + 0.34, top = y + 3.6;
  b.cyl(0.26, 0.26, top, 0xb8734a, fx, 0.2, fz, { seg: 12 }); for (let h = 1; h < top; h += 1.5) b.cyl(0.31, 0.31, 0.1, 0x8e5638, fx, h, fz, { seg: 12 });
  b.cone(0.5, 0.36, 0x8e5638, fx, top + 0.42, fz, { seg: 12 }); b.cyl(0.05, 0.05, 0.3, 0x8e5638, fx, top + 0.2, fz, { seg: 6 });
  ivy(b, -OUT - 0.02, -D * 0.3, -Math.PI / 2, 5, 4.6, c.rand);
  c.title(c.def.theme.sign, 2.98, { high: 0.42, wide: W * 0.8, color: 0xf3d58c, face: 'serif' });
  necks(c, [W * 0.2, W * 0.5, W * 0.8], 3.52);
  // A great enamel cup hanging out over the pavement.
  b.push(W + 0.15, 4.9, FRONT, 0); b.box(0.06, 0.06, 1.5, 0x35494a, 0, 1.0, 0.72); b.box(0.04, 0.3, 0.04, 0x35494a, 0, 0.72, 1.1);
  b.cyl(0.42, 0.28, 0.6, 0xf6ecd6, 0, 0.12, 1.1, { seg: 16 }); b.torus(0.19, 0.05, 0xf6ecd6, 0.46, 0.42, 1.1); b.cyl(0.36, 0.36, 0.03, 0x5b3524, 0, 0.71, 1.1, { seg: 16 }); b.cyl(0.6, 0.5, 0.06, 0xf6ecd6, 0, 0.04, 1.1, { seg: 16 }); b.pop();
};

const pizza: Design = c => {
  const { b, W, D } = c, ochre = c.skin(0xe0a862, Skin.Lime), clay = c.pal.roofColor, wood = 0x7a5139, green = c.pal.accent;
  const { y } = raise(c, {
    ground: { wall: ochre, trim: wood, pier: 0.7, bay: 2.9, sill: 0xc98d4c, sides: ochre, back: 0xcf9a5c }, floors: 1, upper: { front: 0xe9bb78, sides: ochre, back: 0xcf9a5c },
    rows: { front: { n: 3, w: 1, h: 1.5, arch: true, shutters: true, box: true }, west: { n: 2, w: 0.9, h: 1.3, shutters: true }, east: { n: 2, w: 0.9, h: 1.3, shutters: true }, back: { n: 3, w: 0.9, h: 1.2 } },
    garden: [ochre, clay], roof: at => { c.hip(at, 2.9, 0.75, clay, c.wide * 0.36, 0.4); c.top(at, () => b.box(c.wide * 0.38, 0.18, 0.38, shade(clay, 0.1), 0, 2.86, 0, { r: 0.05 })); },
  });
  c.band(CEILING - 0.05, 0.12, 0.05, shade(ochre, -0.18));
  // The bread-shaped oven pushes out through the side wall, and its chimney goes up beside it.
  b.push(W + OUT - 0.1, 0, -D * 0.66); b.dome(1.5, 0xd98f5c, 0, 0.7, 0, Math.PI / 2, { sy: 1.1, sx: 0.62 }); b.cyl(1.5, 1.55, 0.72, 0xb06a45, 0, 0, 0, { seg: 20, sx: 0.62 }); b.pop();
  chimney(c, W + OUT + 0.4, -D * 0.66, 1.9, y + 0.6, 0.8, c.skin(0xb86a48, Skin.Brick), 1);
  // Vines over the tables outside.
  const [d0, d1] = c.door;
  for (const [a, z] of [[0, d0 - 0.2], [d1 + 0.2, W]]) if (z - a > 1.5) c.on('front', u => {
    for (let i = 0; i <= Math.round((z - a) / 0.6); i++) b.box(0.09, 0.09, 1.25, wood, u(a + (z - a) * i / Math.round((z - a) / 0.6)), 2.84, 0.6);
    b.box(z - a + 0.3, 0.11, 0.09, wood, u((a + z) / 2), 2.93, 1.12);
    for (const e of [a + 0.1, z - 0.1]) b.box(0.08, 0.08, 1.2, wood, u(e), 2.35, 0.5, { rx: -0.72 });
    for (let i = 0, n = Math.round((z - a) * 4); i < n; i++) { const x = u(a + (z - a) * c.rand()), d = 0.15 + c.rand() * 1.1; b.sphere(0.2 + c.rand() * 0.12, [0x6d9a48, 0x55803c, 0x86ab55][i % 3], x, 3.02 + c.rand() * 0.1, d, { seg: 6, rings: 4, sy: 0.55 }); if (i % 5 === 0) b.cone(0.1, 0.3, 0x6b4069, x, 2.7, d, { rx: Math.PI, seg: 6 }); }
  });
  c.title(c.def.theme.sign, CEILING + 0.1, { high: 0.46, wide: W * 0.72, color: 0xa8392b, side: 0x6e2a1e, face: 'serif', out: 0.06, hold: { back: 0.08 } });
  // Italian colours on a pole.
  b.box(0.05, 0.05, 1.5, wood, -0.1, y - 1.1, FRONT + 0.7, { rx: -0.5 }); for (let i = 0; i < 3; i++) b.box(0.03, 0.8, 0.3, [green, 0xf5ecd8, 0xc5422f][i], -0.1, y - 1.55 + i * 0.16, FRONT + 0.55 + i * 0.3);
};

const bakery: Design = c => {
  const { b, W, D } = c, cream = 0xf3e3c1, oak = 0x6a452f, stone = c.skin(0xcfb793, Skin.Lime), out = 0.42;
  const { y, floors, open } = raise(c, {
    ground: { wall: stone, trim: oak, pier: 0.5, bay: 2.6, sill: 0x8a5b3d, sides: stone }, floors: 1, upper: { front: cream },
    rows: { front: { n: 4, w: 1.1, h: 1.3, box: true }, west: { n: 2, w: 0.95, h: 1.2 }, east: { n: 2, w: 0.95, h: 1.2 }, back: { n: 3, w: 0.95, h: 1.2 } }, garden: [cream, oak],
    roof: at => c.top(at, () => {
      gable(b, c.wide, c.long, 0, 3.5, 0.55, c.pal.roofColor, cream, true);
      // Two gables lean out to the street, one a good deal bigger than the other.
      for (const [x, w, h] of [[-W * 0.24, W * 0.46, 3.1], [W * 0.3, W * 0.32, 2.1]]) {
        gable(b, c.long * 0.62, w, 0, h, 0.32, c.pal.roofColor, cream, false, x, c.long * 0.19 + 0.18);
        b.box(0.14, h - 0.35, 0.06, oak, x, 0.05, c.long / 2 + 0.2); for (const s of [-1, 1]) b.box(0.12, h * 0.62, 0.05, oak, x + s * w * 0.2, 0.05, c.long / 2 + 0.2, { rz: s * 0.5 });
        b.box(w * 0.98, 0.18, 0.12, oak, x, -0.06, c.long / 2 + 0.22);
      }
      chimney(c, W * 0.36, -c.long * 0.22, 1.6, 3.1, 1, c.skin(0xa95f45, Skin.Brick), 3);
    }),
  });
  // Beams: posts, rails and braces, with the first floor carried forward on brackets.
  if (floors) for (const side of ['front', 'west', 'east', 'back'] as const) c.on(side, (_, half) => {
    const n = Math.round(half / 1.25), lo = CEILING, hi = y;
    b.box(half * 2 + 0.06, 0.26, 0.16, oak, 0, lo - 0.02, 0.05); b.box(half * 2 + 0.04, 0.16, 0.12, oak, 0, hi - 0.18, 0.04);
    for (let i = 0; i <= n; i++) { const x = -half + 0.09 + i * (half * 2 - 0.18) / n; b.box(0.16, hi - lo - 0.4, 0.09, oak, x, lo + 0.23, 0.02); if (side === 'front') b.box(0.14, 0.5, 0.14, oak, x, lo - 0.5, 0.1, { rx: 0.5 }); }
    for (const s of [-1, 1]) b.box(0.13, 3.0, 0.07, oak, s * (half - 0.58), lo + 0.2, 0.012, { rz: s * 0.3 });
  });
  c.title(c.def.theme.sign, 2.96, { high: 0.44, wide: W * 0.84, color: 0xf2c25e, side: 0x8a5a2a, face: 'serif', out: 0.06 });
  // A pretzel on an iron arm.
  const px = W + 0.2, py = 4.6, pz = FRONT + out + 0.85;
  b.box(0.05, 0.05, 1.6, 0x35494a, px, py + 0.75, FRONT + 0.75); b.box(0.03, 0.26, 0.03, 0x35494a, px, py + 0.5, pz);
  for (const s of [-1, 1]) b.torus(0.25, 0.085, 0xb9723a, px, py + 0.22, pz + s * 0.22, { ry: Math.PI / 2 }); b.torus(0.2, 0.08, 0xb9723a, px, py - 0.02, pz, { ry: Math.PI / 2 });
  if (!open) { b.box(0.2, 0.2, 1.7, oak, W * 0.26, y + 1.6, FRONT + 0.6); b.cyl(0.02, 0.02, 1.2, 0xcbb993, W * 0.26, y + 0.4, FRONT + 1.25, { seg: 5 }); b.box(0.5, 0.36, 0.34, 0xe8dcc0, W * 0.26, y + 0.1, FRONT + 1.25, { r: 0.12 }); }
  ivy(b, W + OUT + 0.02, -D * 0.72, Math.PI / 2, 3.4, 3.6, c.rand);
};

/** A roof whose corners lift, in the way of old teahouses. */
function upturned(c: Carcass, y: number, w: number, d: number, rise: number, eave: number, color: number, topW: number, topD: number) {
  const { b } = c, lip = shade(color, -0.12), n = 4;
  c.top(y, () => {
    // Steps from the eave to the ridge give the hollow curve.
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, at = (t: number, full: number, end: number) => full + (end - full) * (1 - (1 - t) ** 1.5);
      block(b, corners(at(t0, w + eave * 2, topW), at(t0, d + eave * 2, topD)), corners(at(t1, w + eave * 2, topW), at(t1, d + eave * 2, topD)), rise * t0 ** 1.45, rise * t1 ** 1.45, color, i === n - 1);
    }
    b.box(w + eave * 2, 0.12, d + eave * 2, lip, 0, -0.1, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      b.box(0.2, 0.16, 1.7, 0xd9a94c, sx * (w / 2 + eave - 0.42), 0.16, sz * (d / 2 + eave - 0.42), { ry: sx * sz * Math.PI / 4, rx: -sz * 0.42 });
      b.sphere(0.13, 0xd9a94c, sx * (w / 2 + eave + 0.14), 0.52, sz * (d / 2 + eave + 0.14), { seg: 7, rings: 5 });
    }
  });
}
function paperLantern(c: Carcass, x: number, y: number, z: number, r = 0.26, color = 0xd8402f) {
  c.b.cyl(0.012, 0.012, CEILING - 0.01 - y - r * 0.8, 0x3a3f3e, x, y + r * 0.8, z, { seg: 4 }); c.b.cyl(0.07, 0.09, 0.05, 0x3a3f3e, x, y + r * 0.8, z, { seg: 8 }); c.b.sphere(r, color, x, y, z, { seg: 10, rings: 7, sy: 0.84 });
  for (const s of [-1, 1]) c.b.cyl(r * 0.45, r * 0.45, 0.06, 0xd9a94c, x, y + s * r * 0.8 - 0.03, z, { seg: 8 });
  c.lit.sphere(r * 1.03, 0xff8a55, x, y, z, { seg: 10, rings: 7, sy: 0.84 }); c.b.cyl(0.02, 0.05, 0.24, 0xd9a94c, x, y - r - 0.16, z, { seg: 5 });
}

const noodles: Design = c => {
  const { b, W, D } = c, red = 0xa83428, plaster = 0xf0dfc0, dark = 0x4b2c25, tile = c.pal.roofColor;
  const { y, open } = raise(c, {
    ground: { wall: red, trim: dark, pier: 0.4, bay: 2.4, sill: 0x7e271f, sides: plaster, back: plaster }, floors: 0, upper: { front: plaster },
    rows: { front: { n: 4, w: 1.6, h: 1.4 }, west: { n: 2, w: 1.3, h: 1.3 }, east: { n: 2, w: 1.3, h: 1.3 }, back: { n: 3, w: 1.2, h: 1.2 } }, garden: [red, 0xd9a94c],
    roof: (at, floors) => {
      upturned(c, at + 0.11, c.wide, c.long, 1.5, 0.95, tile, c.wide * 0.62, c.long * 0.56);
      // The upper room stands back on the first roof, under a roof of its own.
      c.top(at + 1.3, () => {
        const w = c.wide * 0.56, d = c.long * 0.5, h = floors ? 1.2 : 2.1;
        b.box(w, h, d, plaster, 0, 0, 0); for (let i = 0; i <= 6; i++) for (const s of [-1, 1]) b.box(0.14, h, 0.1, red, -w / 2 + 0.07 + i * (w - 0.14) / 6, 0, s * (d / 2 + 0.02));
        for (let i = 0; i < 6; i++) { b.box(w / 6 - 0.2, h * 0.5, 0.05, 0x5e7f86, -w / 2 + (i + 0.5) * w / 6, h * 0.28, d / 2 + 0.02); c.lit.box(w / 6 - 0.24, h * 0.46, 0.02, 0xffbe70, -w / 2 + (i + 0.5) * w / 6, h * 0.3, d / 2 + 0.05); }
        for (const s of [-1, 1]) b.box(0.05, h * 0.5, d * 0.6, 0x5e7f86, s * (w / 2 + 0.01), h * 0.28, 0);
      });
      const h = floors ? 1.2 : 2.1;
      upturned(c, at + 1.3 + h, c.wide * 0.56, c.long * 0.5, 1.7, 0.85, tile, c.wide * 0.3, 0.3);
      c.top(at + 3 + h, () => { b.box(c.wide * 0.34, 0.24, 0.34, 0xd9a94c, 0, -0.06, 0, { r: 0.06 }); for (const s of [-1, 1]) b.cone(0.17, 0.6, 0xd9a94c, s * c.wide * 0.17, 0.1, 0, { seg: 6 }); });
    },
  });
  for (const side of ['west', 'east'] as const) c.on(side, (_, half) => { for (let i = 0; i <= 4; i++) b.box(0.18, y - 0.1, 0.1, red, -half + 0.12 + i * (half * 2 - 0.24) / 4, 0, 0.03); b.box(half * 2, 0.16, 0.12, red, 0, 3.05, 0.034); });
  // A carved board over the door, and lanterns under the eave.
  const mid = (c.door[0] + c.door[1]) / 2 - W / 2, x = Math.abs(mid) < 1.4 ? 0 : -Math.sign(mid) * 1.2;
  c.on('front', () => { b.box(W * 0.62, 0.66, 0.12, dark, x, 2.8, 1, { r: 0.05 }); for (const s of [-1, 1]) { b.box(0.12, 0.76, 0.16, 0xd9a94c, x + s * W * 0.31, 2.75, 1); b.box(0.05, 0.5, 0.05, 0x3a3f3e, x + s * W * 0.24, 3.3, 1); } });
  c.title(c.def.theme.sign, 2.94, { high: 0.4, wide: W * 0.56, color: 0xf6c95c, side: 0x9c6a24, x, out: 1.07 });
  for (let i = 0; i < 8; i++) if (Math.abs((i + 0.5) / 8 - 0.5 - x / W) > 0.33) paperLantern(c, W * (i + 0.5) / 8, 2.75, FRONT + 0.8, i % 3 ? 0.25 : 0.33);
  if (open) c.on('front', () => b.box(W + 0.8, 0.12, 1.5, tile, 0, CEILING - 0.02, 0.7, { rx: 0.2 }));
};

const arcade: Design = c => {
  const { b, W, D } = c, brick = c.skin(0x5b4a7c, Skin.Brick), pink = 0xe8518f, teal = 0x35b8b0, gold = 0xf5c64f, cream = 0xf2e4d0;
  const { y, floors } = raise(c, {
    ground: { wall: 0x3d3160, trim: teal, pier: 0.5, bay: 3, sill: 0x4b3d74, sides: brick, back: brick }, upper: { front: brick },
    rows: { west: { n: 3, w: 1.1, h: 1.1 }, east: { n: 3, w: 1.1, h: 1.1 }, back: { n: 3, w: 1.1, h: 1.1 } }, garden: [brick, teal],
    roof: at => {
      c.flat(at, 0.7, brick, cream);
      c.top(at, () => parapet(b, W * 0.86, 2.4, 0.4, c.long / 2 - 0.3, brick, teal, false));
    },
  });
  // A picture in coloured tiles: a little ship, and what it is chasing.
  const px = 0.24, rows = ['..1.....1..', '...1...1...', '..1111111..', '.11.111.11.', '11111111111', '1.1111111.1', '1.1.....1.1', '...11.11...'], ship = ['...2...', '..222..', '.22222.', '2222222', '22.2.22'];
  const base = floors ? CEILING + 0.7 : y + 0.75, z = floors ? 0.02 : -0.0;
  c.on('front', () => {
    const dot = (map: string[], ox: number, oy: number, col: number) => map.forEach((r, j) => Array.from(r).forEach((k, i) => { if (k !== '.') { const x = ox + (i - r.length / 2 + 0.5) * px, yy = oy + (map.length - j) * px; b.box(px - 0.03, px - 0.03, 0.1, col, x, yy, z + 0.02); c.lit.box(px - 0.05, px - 0.05, 0.02, col, x, yy + 0.01, z + 0.085); } }));
    dot(rows, 0, base, pink); if (floors) { dot(rows, -W * 0.32, base + 0.2, teal); dot(rows, W * 0.32, base + 0.2, gold); }
    if (floors) dot(ship, W * 0.17, base - 0.5, cream);
    b.box(W + 0.9, 0.62, 1.1, 0x2c2348, 0, 2.92, 0.54, { r: 0.05 }); b.box(W + 1, 0.08, 1.2, pink, 0, 2.86, 0.54, { r: 0.03 }); b.box(W + 1, 0.08, 1.2, teal, 0, 3.52, 0.54, { r: 0.03 });
  });
  bulbs(c, -0.4, 2.9, W + 0.4, 2.9, FRONT + 1.17, 0.42); bulbs(c, -0.4, 3.56, W + 0.4, 3.56, FRONT + 1.17, 0.42);
  c.title(c.def.theme.sign, 3.03, { high: 0.42, wide: W * 0.86, color: gold, side: 0xc06a2a, out: 1.09 });
  c.name('PLAY', W + OUT + 0.01, CEILING - 1.5, -D * 0.5, { high: 1.1, wide: D * 0.6, color: teal, ry: Math.PI / 2 });
  if (!floors) c.top(y, () => { for (const s of [-1, 1]) { b.cyl(0.07, 0.07, 1.4, 0x35494a, s * W * 0.34, 0.7, c.long / 2 - 0.4, { seg: 6 }); b.sphere(0.42, s > 0 ? pink : teal, s * W * 0.34, 2.3, c.long / 2 - 0.4, { seg: 12, rings: 8 }); c.lit.sphere(0.44, s > 0 ? pink : teal, s * W * 0.34, 2.3, c.long / 2 - 0.4, { seg: 12, rings: 8 }); } });
};

const boba: Design = c => {
  const { b, W } = c, green = 0x7fae92, white = 0xf6efdc, pinkish = 0xe6a8a2;
  const { y, open } = raise(c, {
    ground: { wall: green, trim: white, pier: 0.3, bay: 1.9, sill: shade(green, -0.08), sides: green }, upper: { front: green },
    rows: { front: { n: 3, w: 1.5, h: 1.6, arch: true }, west: { n: 2, w: 1.4, h: 1.5, arch: true }, east: { n: 2, w: 1.4, h: 1.5, arch: true }, back: { n: 2, w: 1, h: 1.2 } }, garden: [green, white],
    roof: at => {
      c.hip(at, 1.5, 0.75, c.skin(0x5d8f7c, Skin.Tiles), 3.1, 3.1);
      c.top(at + 1.45, () => { b.cyl(1.55, 1.7, 0.3, white, 0, 0, 0, { seg: 20 }); });
    },
  });
  // A cup of tea as big as a bandstand, straw and all.
  const cy = open ? y + 0.72 : y + 1.7, cx = open ? W * 0.82 : W / 2, cz = open ? -1.3 : (FRONT - c.D - OUT) / 2, k = open ? 0.62 : 1;
  if (open) b.cyl(0.74, 0.82, 0.68, 0xd9b48a, cx, y + 0.06, cz, { seg: 20 });
  b.push(cx, cy, cz, 0.2, k);
  b.cyl(1.35, 0.98, 2.5, 0xe9c79c, 0, 0, 0, { seg: 24 }); b.cyl(1.36, 1.28, 0.62, white, 0, 1.94, 0, { seg: 24 }); b.cyl(1.46, 1.46, 0.16, pinkish, 0, 2.5, 0, { seg: 24 });
  b.dome(1.36, 0xf7efe3, 0, 2.62, 0, Math.PI / 2, { sy: 0.5 }); b.cyl(0.15, 0.15, 2.4, 0xd8567a, 0.4, 2.5, 0, { rz: -0.22, seg: 10 });
  for (let i = 0; i < 26; i++) { const a = i * 0.93, h = 0.12 + (i % 4) * 0.24; b.sphere(0.13, 0x3f2720, Math.cos(a) * (1.0 + h * 0.15), h, Math.sin(a) * (1.0 + h * 0.15), { seg: 7, rings: 5 }); }
  b.pop();
  c.on('front', () => { b.box(W * 0.8, 0.6, 0.14, white, 0, 2.8, 0.86, { r: 0.06 }); for (const s of [-1, 1]) { b.box(0.05, 0.3, 0.05, 0x4a4f4d, s * W * 0.34, 3.36, 0.86); b.box(0.05, 0.05, 0.84, 0x4a4f4d, s * W * 0.34, 3.14, 0.42); } });
  c.title(c.def.theme.sign, 2.93, { high: 0.38, wide: W * 0.72, color: 0xc65a72, side: 0x8a3a50, out: 0.94 });
  // Scalloped trim along the eave.
  c.on('front', () => { for (let i = 0; i < 22; i++) if (open || i < 3 || i > 18) b.cyl(0.2, 0.2, 0.05, i % 2 ? white : pinkish, -W / 2 - 0.4 + (i + 0.5) * (W + 0.8) / 22, CEILING - 0.2, open ? 0.03 : 0.78, { rx: Math.PI / 2, seg: 10 }); });
};

const supermarket: Design = c => {
  const { b, W, D } = c, brick = c.skin(0xb9694a, Skin.Brick), iron = 0x2f6b52, stone = 0xeadcbd, glass = 0x8fb4b2;
  const { y, open } = raise(c, {
    ground: { wall: brick, trim: iron, pier: 0.8, bay: 4, sill: 0x3d7a5f, sides: brick, back: brick }, upper: { front: brick },
    rows: { front: { n: 6, w: 1.6, h: 1.7, up: 0.8, arch: true }, west: { n: 3, w: 1.4, h: 1.5, arch: true }, east: { n: 3, w: 1.4, h: 1.5, arch: true }, back: { n: 5, w: 1.2, h: 1.3 } }, belt: [0.26, 0.1, stone], garden: [brick, stone],
    roof: at => {
      const w = W * 0.62, rise = 3.6;
      c.flat(at, 0.62, brick, stone);
      c.vault(at + 0.1, w, c.long - 0.5, rise, c.skin(0x5c7f78, Skin.Tiles), brick, false);
      c.top(at, () => {
        const f = c.long / 2 - 0.02;
        // Iron and glass fan across the end of the hall.
        const fan: [number, number][] = Array.from({ length: 17 }, (_, i) => { const a = Math.PI * i / 16; return [Math.cos(a) * (w / 2 - 0.6), Math.sin(a) * (rise - 0.6)] as [number, number]; });
        b.fin(fan, 0.1, glass, 0, 0.7, f - 0.05); c.lit.fin(fan, 0.02, 0xffd08a, 0, 0.7, f + 0.03);
        for (let i = 1; i < 10; i++) { const a = Math.PI * i / 10, l = 1 / Math.hypot(Math.cos(a) / (w / 2 - 0.6), Math.sin(a) / (rise - 0.6)); b.box(0.09, l - 0.9, 0.1, iron, Math.cos(a) * (l + 0.9) / 2, 0.7 + Math.sin(a) * (l + 0.9) / 2 - (l - 0.9) / 2, f + 0.04, { rz: a - Math.PI / 2 }); }
        b.cyl(0.95, 0.95, 0.2, iron, 0, 1.45, f + 0.06, { rx: Math.PI / 2, seg: 24 }); b.cyl(0.8, 0.8, 0.06, 0xf6ecd2, 0, 1.52, f + 0.2, { rx: Math.PI / 2, seg: 24 }); b.box(0.07, 0.56, 0.05, 0x2c3331, 0, 1.53, f + 0.25); b.box(0.42, 0.07, 0.05, 0x2c3331, 0.19, 1.51, f + 0.255);
        b.box(1.7, 0.55, c.long - 3, iron, 0, rise + 0.02, -0.5, { r: 0.05 });
        for (const s of [-1, 1]) { b.box(1.5, 1.9, 1.5, brick, s * (W / 2 - 0.1), 0.02, f - 0.7); c.b.cone(1.35, 1.3, c.pal.roofColor, s * (W / 2 - 0.1), 1.92, f - 0.7, { seg: 4, ry: Math.PI / 4 }); b.sphere(0.16, 0xd9a94c, s * (W / 2 - 0.1), 3.3, f - 0.7, { seg: 8, rings: 6 }); }
      });
    },
  });
  c.on('front', u => { for (const s of [0, c.door[0] - 0.4, c.door[1] + 0.4, W]) b.box(0.62, y - 0.1, 0.18, stone, u(s), 0, 0.06); });
  awning(c, 0.4, c.door[0] - 0.4, 2.98, 0x3f8a5c, 0xf4ead0); awning(c, c.door[1] + 0.4, W - 0.4, 2.98, 0x3f8a5c, 0xf4ead0);
  c.title(c.def.theme.sign, 3.06, { high: 0.5, wide: W * 0.6, color: 0xfaf0d6, side: iron, out: 0.17, hold: { back: 0.18 } });
  if (open) necks(c, [W * 0.25, W * 0.5, W * 0.75], 4.0);
  // Crates left by the side door.
  for (let i = 0; i < 3; i++) b.box(0.8, 0.42, 0.6, 0xa9764a, W + OUT + 0.55, (i > 1 ? 0.42 : 0), -D * 0.8 + (i % 2) * 0.75, { ry: 0.1 * i, r: 0.02 });
};

const icecream: Design = c => {
  const { b, W, D } = c, white = c.skin(0xf4f0e6, Skin.Boards), blue = 0x6fb3c4, pink = 0xee9fa9, sand = 0xf0d9a8;
  const { y, open } = raise(c, {
    ground: { wall: white, trim: blue, pier: 0.4, bay: 2.4, sill: pink, sides: white }, upper: { front: white },
    rows: { front: { n: 3, w: 1.3, h: 1.4, shutters: true }, west: { n: 2, w: 1.1, h: 1.3 }, east: { n: 2, w: 1.1, h: 1.3 }, back: { n: 2, w: 1, h: 1.2 } }, garden: [white, blue],
    roof: at => {
      c.hip(at, 2.1, 0.95, c.skin(0x67a3b0, Skin.Tiles), 2.6, 2.2);
      c.top(at + 2.05, () => {
        b.box(2.3, 1.1, 1.9, white, 0, 0, 0); for (const s of [-1, 1]) { b.box(1.7, 0.7, 0.05, 0x5e7f86, 0, 0.2, s * 0.96); c.lit.box(1.6, 0.62, 0.02, 0xffd08a, 0, 0.24, s * 0.995); b.box(0.05, 0.7, 1.3, 0x5e7f86, s * 1.16, 0.2, 0); }
        block(b, corners(3, 2.6), corners(0.1, 0.1), 1.1, 2.2, 0x67a3b0); b.cyl(0.035, 0.035, 1.5, 0xe9dcc0, 0, 2.1, 0, { seg: 5 }); b.fin([[0, 0], [1, 0.24], [0, 0.48]], 0.03, pink, 0.03, 3, 0);
      });
    },
  });
  // A veranda on turned posts along the sea side.
  c.on('front', u => {
    b.box(W + 1.5, 0.1, 1.4, open || c.level ? blue : shade(blue, 0.08), 0, 2.93, 0.72, { rx: 0.14, r: 0.02 });
    for (const x of [0.05, W - 0.05]) { b.cyl(0.07, 0.09, 2.7, 0xfffaf0, u(x), 0.1, 1.22, { seg: 8 }); for (const s of [-1, 1]) b.box(0.05, 0.6, 0.05, 0xfffaf0, u(x) + s * 0.2, 2.24, 1.22, { rz: -s * 0.75 }); }
    for (let i = 0; i < 26; i++) b.cyl(0.15, 0.15, 0.04, i % 2 ? pink : 0xfffaf0, -W / 2 - 0.6 + (i + 0.5) * (W + 1.2) / 26, 2.74, 1.4, { rx: Math.PI / 2, seg: 8 });
  });
  c.title(c.def.theme.sign, 3.08, { high: 0.46, wide: W * 0.84, color: pink, side: 0xc25f70, out: 1.2, hold: { foot: 0.22 } });
  // Two scoops and a cone, leaning a little.
  const gx = W - 0.6, gy = open ? y + 0.4 : y + 0.5, gz = -1.4;
  b.cyl(0.62, 0.7, 0.12, 0xf3ead8, gx, gy - 0.34, gz, { seg: 18 }); b.lathe([[0, 0], [0.4, 0], [0.24, 0.3], [0.24, 0.52], [0.36, 0.86], [0.33, 0.88], [0, 0.88]], 0xf3ead8, gx, gy - 0.24, gz, { seg: 18 });
  b.push(gx, gy, gz, 0.4, 0.9); b.cone(0.85, 2.3, sand, 0, 0, 0, { rx: Math.PI, seg: 16 }); for (let i = 0; i < 4; i++) { const h = 0.7 + i * 0.42; b.torus(0.85 * h / 2.3, 0.035, 0xcf9f5f, 0, h, 0, { rx: Math.PI / 2 }); }
  b.sphere(0.98, pink, 0, 2.7, 0, { seg: 18, rings: 12 }); b.sphere(0.8, 0xfdf6e3, 0.1, 3.75, 0, { seg: 18, rings: 12 }); b.sphere(0.2, 0xc5332f, 0.14, 4.6, 0, { seg: 10, rings: 8 }); b.box(0.18, 1.3, 0.18, 0x9a6b46, -0.45, 3.9, 0.1, { rz: 0.4 }); b.pop();
  for (let i = 0; i < 6; i++) { b.box(0.1, 1.9, 0.04, 0xfffaf0, -OUT - 0.9, -1, -D + i * 0.5, { r: 0.02 }); } b.box(0.05, 0.08, 2.9, 0xfffaf0, -OUT - 0.9, 0.55, -D + 1.25);
};

/** Buildings cars go through: walls are left to the wash or the pumps, and a roof on columns covers the lanes. */
const carwash: Design = c => {
  const { b, W, D } = c, tile = 0xe9f3ef, aqua = 0x39a6b8, navy = 0x245a75, coral = 0xf0795c;
  const { y } = raise(c, {
    ground: { wall: tile, trim: aqua, pier: 0.34, bay: 2.4, sill: aqua, sides: tile, back: 0xd5e4e0 }, upper: { front: tile },
    rows: { front: { n: 2, w: 1.7, h: 1.2 }, west: { n: 3, w: 1.6, h: 1.2 }, east: { n: 3, w: 1.6, h: 1.2 }, back: { n: 2, w: 1, h: 1 } }, garden: [tile, aqua],
    roof: at => c.top(at, () => {
      // Three waves breaking towards the street.
      for (let k = 0; k < 3; k++) {
        const w = (c.wide + 0.6) / 3, pts: [number, number][] = [[-w / 2, 0]];
        for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push([-w / 2 + w * u, 0.35 + 0.75 * Math.sin(Math.PI * u) ** 1.2]); }
        pts.push([w / 2, 0]); b.fin(pts.reverse(), c.long + 0.9 - k * 0.02, k === 1 ? navy : aqua, (k - 1) * w, 0, 0.1);
      }
      b.box(c.wide + 0.66, 0.14, c.long + 1, 0xfdfaf0, 0, 0.01, 0.1, { r: 0.04 });
    }),
  });
  // Bubbles going up a tall fin.
  const fin = y + 4.4; b.box(0.4, fin, 2.2, navy, W + OUT - 0.1, 0, -1.6, { r: 0.1 }); b.box(0.5, 0.14, 2.3, coral, W + OUT - 0.1, fin, -1.6, { r: 0.05 });
  for (const s of [-1, 1]) {
    c.name('WASH', W + OUT - 0.1 + s * 0.21, fin - 1.25, -1.6, { high: 0.86, wide: 9, color: 0xfdf6e3, side: 0x9fd4dd, down: true, ry: s * Math.PI / 2 });
    // A heap of foam on the cap, every bubble resting on the ones below it.
    for (const [y, z, r] of [[0.12, -0.42, 0.26], [0.16, 0.02, 0.33], [0.1, 0.44, 0.24], [0.5, -0.2, 0.27], [0.46, 0.24, 0.23], [0.82, 0.02, 0.21], [1.05, -0.08, 0.12]]) b.sphere(r, 0xcfeef2, W + OUT - 0.1 + s * 0.06 * Math.sin(z * 9), fin + 0.3 + y, -1.6 + z, { seg: 10, rings: 7 });
  }
  c.on('front', () => b.box(W + 0.7, 0.5, 0.14, navy, 0, 2.95, 0.08, { r: 0.06 }));
  c.title(c.def.theme.sign, 3.03, { high: 0.34, wide: W * 0.88, color: 0xfdf6e3, side: 0x8fd0da, out: 0.16 });
  // Rainwater kept in a tank on the back wall.
  b.cyl(0.9, 0.9, 2.2, 0x7fa9a6, W * 0.3, 0.3, -D - OUT - 1.05, { seg: 18 }); b.cone(1, 0.4, 0x5d8582, W * 0.3, 2.48, -D - OUT - 1.05, { seg: 18 });
};

const petrol: Design = c => {
  const { b, W, D } = c, white = 0xf5eedc, red = 0xd8472f, teal = 0x2f7f86, yellow = 0xf3b93f, reach = c.def.shell.forecourt ?? 13.4;
  const { y } = raise(c, {
    ground: { wall: white, trim: teal, pier: 0.3, bay: 2.8, sill: teal, sides: c.skin(0xb77a58, Skin.Brick) }, upper: { front: white },
    rows: { front: { n: 2, w: 2.6, h: 1.4 }, west: { n: 2, w: 1.8, h: 1.2 }, east: { n: 2, w: 1.8, h: 1.2 }, back: { n: 2, w: 1, h: 1 } }, garden: [white, red],
    roof: at => c.top(at, () => {
      // Two wings lifted off the middle.
      for (const s of [-1, 1]) { b.box(c.wide / 2 + 1.05, 0.2, c.long + 1.4, s > 0 ? red : shade(red, 0.06), s * (c.wide / 4 + 0.42), 0.62, 0.2, { rz: s * 0.2, r: 0.05 }); block(b, corners(c.wide / 2, 0.2, s * c.wide / 4, c.long / 2 - 0.12), corners(c.wide / 2, 0.2, s * c.wide / 4, c.long / 2 - 0.12), 0, 0.5, white); }
      b.box(0.3, 0.12, c.long + 1.4, 0xe9dcc0, 0, 0.34, 0.2);
    }),
  });
  // The canopy over the pumps, on four slim columns set between the lanes.
  const x0 = -reach + 0.6, x1 = -OUT - 0.4, cx = (x0 + x1) / 2, cw = x1 - x0, cz = -D * 0.46, cd = D * 0.92, h = 4.35;
  b.box(cw, 0.34, cd, white, cx, h, cz, { r: 0.12 }); b.box(cw + 0.12, 0.16, cd + 0.12, red, cx, h + 0.09, cz, { r: 0.05 }); b.box(cw - 1.2, 0.05, cd - 1.2, 0xd9d2bf, cx, h - 0.03, cz);
  for (let i = 0; i < 6; i++) c.lit.box(1, 0.03, 0.34, 0xfff0c8, cx - cw * 0.3 + (i % 3) * cw * 0.3, h - 0.06, cz + (i > 2 ? 1 : -1) * cd * 0.22);
  for (const z of [cz - cd * 0.42, cz + cd * 0.42]) for (const x of [x0 + 0.35, x1 - 0.1]) b.cyl(0.13, 0.13, h + 0.04, teal, x, 0, z, { seg: 12 });
  // The tall arrow you see from the highway.
  const sx = W + 0.9, tall = 9.4; b.cyl(0.16, 0.2, tall, 0xc9d2d0, sx, 0, -0.9, { seg: 12 });
  b.cyl(1.35, 1.35, 0.34, yellow, sx, tall - 0.4, -0.9, { rx: Math.PI / 2, seg: 26 }); b.cyl(1.14, 1.14, 0.42, red, sx, tall - 0.44, -0.9, { rx: Math.PI / 2, seg: 26 });
  for (const s of [-1, 1]) { c.name('TURBO', sx, tall - 0.22, -0.9 + s * 0.21, { high: 0.5, wide: 1.8, color: 0xfff3d2, side: yellow, ry: s > 0 ? 0 : Math.PI, slant: 0.18 }); c.name('FUEL', sx, tall - 0.88, -0.9 + s * 0.21, { high: 0.44, wide: 1.4, color: 0xfff3d2, side: yellow, ry: s > 0 ? 0 : Math.PI, slant: 0.18 }); }
  b.fin([[-0.45, 0], [0.45, 0], [0.45, 1.5], [0.9, 1.5], [0, 2.3], [-0.9, 1.5], [-0.45, 1.5]], 0.2, teal, sx, tall - 4.6, -0.9, { rz: Math.PI, sy: 1 });
  c.on('front', () => b.box(W + 0.6, 0.5, 0.12, red, 0, 2.95, 0.07, { r: 0.05 }));
  c.title(c.def.theme.sign, 3.03, { high: 0.36, wide: W * 0.86, color: 0xfff3d2, side: yellow, out: 0.14, slant: 0.16 });
  if (y > 4) c.band(CEILING - 0.02, 0.14, 0.1, red);
};

const fashion: Design = c => {
  const { b, W, D } = c, stone = c.skin(0xeadfca, Skin.Lime), blush = 0xe3aaa0, slate = c.skin(0x5f6c7a, Skin.Tiles), gold = 0xd3a552;
  const { y, open } = raise(c, {
    ground: { wall: 0x3d3a3c, trim: gold, pier: 0.5, bay: 3.2, head: 2.78, sill: 0x4a4649, sides: stone }, floors: 1, upper: { front: stone },
    rows: { front: { n: 5, w: 1.25, h: 2.2, up: 0.42, arch: true }, west: { n: 3, w: 1.1, h: 1.9, up: 0.6 }, east: { n: 3, w: 1.1, h: 1.9, up: 0.6 }, back: { n: 4, w: 1, h: 1.5 } }, belt: [0.3, 0.16, 0xf6eedd], garden: [stone, 0xf6eedd],
    roof: at => {
      c.band(at - 0.06, 0.26, 0.24, 0xf6eedd);
      c.top(at + 0.2, () => {
        block(b, corners(c.wide - 0.1, c.long - 0.1), corners(c.wide - 2, c.long - 2), 0, 2.4, slate); b.box(c.wide - 1.8, 0.14, c.long - 1.8, 0x8b979d, 0, 2.38, 0, { r: 0.03 });
        for (let i = 0; i < 4; i++) dormer(b, c.lit, (i - 1.5) * W * 0.235, 0.55, c.long / 2 - 0.16, { ...c.pal, wall: 0xf6eedd }, c.rand());
        for (const s of [-1, 1]) { b.box(0.7, 1.4, 1.6, stone, s * (c.wide / 2 - 1.2), 2, -c.long * 0.2); for (let i = 0; i < 3; i++) b.cyl(0.1, 0.12, 0.4, 0xb8694a, s * (c.wide / 2 - 1.2), 3.4, -c.long * 0.2 + (i - 1) * 0.42, { seg: 7 }); }
      });
    },
  });
  // Long balcony of thin iron, and cut-stone quoins.
  c.on('front', (_, half) => {
    b.box(W * 0.94, 0.14, 0.85, 0xf6eedd, 0, CEILING + 0.02, 0.4, { r: 0.03 }); b.box(W * 0.94, 0.05, 0.05, 0x2c3331, 0, CEILING + 1.06, 0.78);
    for (let i = 0; i <= 44; i++) b.box(0.025, 0.92, 0.025, 0x2c3331, -W * 0.465 + i * W * 0.93 / 44, CEILING + 0.15, 0.78);
    for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) b.box(i % 2 ? 0.42 : 0.66, 0.42, 0.07, 0xf6eedd, s * (half - (i % 2 ? 0.2 : 0.32)), CEILING + 0.28 + i * 0.47, 0.02); b.box(0.05, 0.05, 0.8, 0x2c3331, s * W * 0.465, CEILING + 1.06, 0.4); }
  });
  awning(c, 0.3, c.door[0] - 0.3, 2.78, blush, 0xf6e6d8, 0.95); awning(c, c.door[1] + 0.3, W - 0.3, 2.78, blush, 0xf6e6d8, 0.95);
  c.title(c.def.theme.sign, 2.98, { high: 0.34, wide: W * 0.7, color: 0xf3d38c, side: 0x9a7332, face: 'serif', gap: 14 });
  // A needle and its thread, as tall as a person.
  const nx = W + 0.25; b.cyl(0.02, 0.02, 0.42, 0x2c3331, nx, 6.0, FRONT + 0.62, { seg: 6 }); b.box(0.05, 0.05, 1.2, 0x2c3331, nx, 6.4, FRONT + 0.6); b.cyl(0.06, 0.015, 1.9, 0xd7dcdb, nx, 4.4, FRONT + 1.1, { seg: 8 }); b.torus(0.12, 0.035, 0xd7dcdb, nx, 6.4, FRONT + 1.1, { sy: 1.5, ry: Math.PI / 2 }); b.cyl(0.2, 0.2, 0.42, 0xb84f5c, nx, 5.6, FRONT + 0.62, { seg: 12 }); for (const h of [5.54, 6.0]) b.cyl(0.26, 0.26, 0.07, 0xb98a58, nx, h, FRONT + 0.62, { seg: 12 });
  if (open) ivy(b, -OUT - 0.02, -D * 0.5, -Math.PI / 2, 4, 4, c.rand);
};

const electronics: Design = c => {
  const { b, W, D } = c, steel = 0x3d4a54, pale = 0xdfe6e4, cedar = c.skin(0xb27a4e, Skin.Boards), cyan = 0x57c3d6;
  const { y } = raise(c, {
    ground: { wall: steel, trim: 0x8c9ba1, pier: 0.18, bay: 3.8, head: 2.84, sill: 0x4b5a64, sides: cedar, back: steel }, floors: 1, upper: { front: pale, sides: steel },
    rows: { west: { n: 2, w: 2.4, h: 0.7, up: 1.7 }, east: { n: 2, w: 2.4, h: 0.7, up: 1.7 }, back: { n: 3, w: 1.6, h: 1 } }, garden: [steel, pale],
    roof: at => {
      c.flat(at, 0.5, steel, 0x8c9ba1);
      c.top(at, () => { for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = (i - 1.5) * 3.1, z = -1.6 + j * -2.6; b.box(2.7, 0.07, 1.8, 0x24405e, x, 0.75, z, { rx: 0.42 }); b.box(2.8, 0.05, 1.9, 0xaeb7b4, x, 0.7, z, { rx: 0.42 }); for (const s of [-1, 1]) b.box(0.07, 0.8, 0.07, 0x8c9ba1, x + s * 1.1, 0.06, z - 0.6); } });
    },
  });
  // The first floor is a lantern: a box of milky glass pushed out over the street behind timber fins.
  const lo = CEILING + 0.3, tall = RISE - 0.7;
  c.on('front', () => {
    b.box(W * 0.9, tall + 0.24, 0.9, steel, -W * 0.03, lo - 0.12, 0.42, { r: 0.03 }); b.box(W * 0.9 - 0.3, tall, 0.06, 0xb7d4d8, -W * 0.03, lo, 0.88); c.lit.box(W * 0.9 - 0.36, tall - 0.08, 0.02, 0xbfe6e6, -W * 0.03, lo + 0.04, 0.925);
    for (let i = 0; i <= 26; i++) { const u = i / 26; b.box(0.09, tall + 0.1, 0.26, cedar, -W * 0.03 - W * 0.435 + u * W * 0.87, lo - 0.05, 1.03, { ry: 0.55 * Math.sin(u * 7) }); }
    b.box(W + 0.8, 0.12, 1.1, 0x8c9ba1, 0, 2.98, 0.52, { r: 0.03 });
  });
  c.title(c.def.theme.sign, 3.12, { high: 0.44, wide: W * 0.62, color: 0xe6fbff, side: cyan, x: -W * 0.12, out: 1.0 });
  // A bolt on the corner.
  const px = W + 0.1; b.box(0.3, 5.6, 0.9, steel, px, 2.9, FRONT + 0.5, { r: 0.05 });
  const bolt: [number, number][] = [[0.1, 0], [0.75, 1.35], [0.3, 1.35], [0.62, 2.5], [-0.42, 0.98], [0.06, 0.98], [-0.2, 0]];
  for (const s of [-1, 1]) { b.fin(bolt.slice().reverse(), 0.12, 0xf7cf4c, px + s * 0.2, 5.4, FRONT + 0.4, { ry: Math.PI / 2 }); c.lit.fin(bolt.slice().reverse(), 0.02, 0xffdf6e, px + s * 0.275, 5.4, FRONT + 0.4, { ry: Math.PI / 2 }); }
  b.cyl(0.34, 0.4, 0.1, 0x8c9ba1, W * 0.12, y + 0.06, -D * 0.8, { seg: 12 }); b.box(0.12, 2.96, 0.12, 0x8c9ba1, W * 0.12, y + 0.06, -D * 0.8); b.dome(0.9, pale, W * 0.12, y + 2.7, -D * 0.8, Math.PI / 2.4, { rx: 1.9 });
};

const cinema: Design = c => {
  const { b, W, D } = c, navy = 0x263a63, gold = 0xe0ac4a, cream = 0xf4e6c8, red = 0xb23a3a;
  const { y, floors } = raise(c, {
    ground: { wall: navy, trim: gold, pier: 0.7, bay: 3.8, sill: 0x1d2d4f, sides: c.skin(0x8a6a5c, Skin.Brick), back: 0x8a6a5c }, floors: 1, upper: { front: cream, sides: c.skin(0x8a6a5c, Skin.Brick) },
    rows: { west: { n: 2, w: 1, h: 1.3 }, east: { n: 2, w: 1, h: 1.3 }, back: { n: 3, w: 1, h: 1.1 } }, garden: [cream, gold],
    roof: at => { c.flat(at, 0.8, 0x8a6a5c, cream); c.top(at + 0.3, () => { b.box(c.wide * 0.6, 1.6, c.long * 0.55, 0x8a6a5c, 0, 0, -c.long * 0.12); b.box(c.wide * 0.6 + 0.3, 0.16, c.long * 0.55 + 0.3, 0x5d6a66, 0, 1.6, -c.long * 0.12); }); },
  });
  // Stepped piers climb to the star in the middle.
  if (floors) c.on('front', () => {
    const steps = [1, 0.74, 0.5];
    for (let i = 0; i < 7; i++) {
      const s = i - 3, x = s * W * 0.145, h = y + 3.4 - Math.abs(s) * 1.05, base = CEILING - 0.05;
      b.box(W * 0.1, h - base, 0.34 - Math.abs(s) * 0.03, i % 2 ? navy : cream, x, base, 0.1); b.box(W * 0.03, h - base - 0.2, 0.44 - Math.abs(s) * 0.03, gold, x, base, 0.1); b.box(W * 0.11, 0.14, 0.42, gold, x, h, 0.1, { r: 0.03 });
      c.lit.box(W * 0.03 - 0.02, h - base - 0.3, 0.02, 0xffcf7a, x, base + 0.1, 0.335 - Math.abs(s) * 0.015);
    }
    b.box(W * steps[1], 2.7, 0.3, navy, 0, y - 0.1, -0.12); b.box(W * steps[2], 2.2, 0.3, cream, 0, y + 0.9, -0.24);
    const star: [number, number][] = Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.5 : 1.2; return [Math.cos(a) * r, Math.sin(a) * r] as [number, number]; });
    b.fin(star, 0.3, 0xf7cf5c, 0, y + 4.49, 0.12); c.lit.fin(star, 0.02, 0xffe08a, 0, y + 4.49, 0.29);
  });
  // The marquee: names of films in lights over the queue.
  c.on('front', () => {
    b.box(W * 0.78, 0.9, 1.25, red, 0, 2.86, 0.6, { r: 0.06 }); b.box(W * 0.72, 0.62, 0.05, 0xfdf3d8, 0, 3.0, 1.24); c.lit.box(W * 0.72, 0.6, 0.02, 0xffecc0, 0, 3.01, 1.262);
    b.box(W * 0.8, 0.1, 1.36, gold, 0, 2.79, 0.6, { r: 0.03 }); b.box(W * 0.8, 0.1, 1.36, gold, 0, 3.76, 0.6, { r: 0.03 });
    for (let i = 0; i < 18; i++) c.lit.cyl(0.08, 0.08, 0.03, 0xffdf9c, -W * 0.36 + i * W * 0.72 / 17, 2.76, i % 2 ? 0.35 : 0.9, { seg: 8 });
  });
  bulbs(c, W * 0.11, 2.84, W * 0.89, 2.84, FRONT + 1.3, 0.38); bulbs(c, W * 0.11, 3.81, W * 0.89, 3.81, FRONT + 1.3, 0.38);
  c.title('TONIGHT  THE LAST TRAM HOME', 3.16, { high: 0.3, wide: W * 0.66, color: 0x2b2a30, side: 0x9a8a68, out: 1.27, deep: 0.03 });
  c.on('front', () => { b.box(W * 0.86, 1.16, 0.12, 0x1d2d4f, 0, CEILING + 0.32, 0.34, { r: 0.05 }); });
  c.title(c.def.theme.sign, CEILING + 0.52, { high: 0.78, wide: W * 0.8, color: 0xf9d67a, side: red, out: 0.41, deep: 0.2 });
};

const gym: Design = c => {
  const { b, W, D } = c, brick = c.skin(0x9f5b45, Skin.Brick), boards = c.skin(0x3e7c82, Skin.Boards), white = 0xf2ead6, steel = 0x5d6a66, orange = 0xe9813c;
  const { y, open } = raise(c, {
    ground: { wall: brick, trim: white, pier: 0.9, bay: 3.6, sill: 0x874936, sides: brick }, upper: { front: boards },
    rows: { front: { n: 4, w: 2, h: 1.6 }, west: { n: 3, w: 1.5, h: 1.3 }, east: { n: 3, w: 1.5, h: 1.3 }, back: { n: 3, w: 1.2, h: 1.2 } }, belt: [0.26, 0.08, white], garden: [boards, white],
    roof: at => {
      const w = c.wide + 0.9, rise = 3.2;
      c.vault(at, w, c.long + 0.8, rise, c.skin(0x6c8a8c, Skin.Tiles), boards, false);
      c.top(at, () => {
        // The bowstring truss that holds the roof is left showing at the front.
        const f = c.long / 2 + 0.62; b.box(w - 0.3, 0.2, 0.16, white, 0, 0.02, f);
        for (let i = 1; i < 8; i++) { const x = -w / 2 + w * i / 8, h = rise * Math.sqrt(1 - (2 * x / w) ** 2); b.box(0.13, h - 0.1, 0.12, white, x, 0.1, f); if (i < 7) { const x2 = x + w / 8, h2 = rise * Math.sqrt(Math.max(0, 1 - (2 * x2 / w) ** 2)), up = i < 4 ? h2 : h, l = Math.hypot(w / 8, up); b.box(0.1, l - 0.2, 0.08, white, x + w / 16, up / 2 - l / 2 + 0.14, f - 0.01, { rz: (i < 4 ? -1 : 1) * Math.atan2(w / 8, up) }); } }
        b.cyl(0.95, 0.95, 0.16, white, 0, 1.5, c.long / 2 + 0.66, { rx: Math.PI / 2, seg: 24 }); b.cyl(0.74, 0.74, 0.1, 0x5e7f86, 0, 1.53, c.long / 2 + 0.74, { rx: Math.PI / 2, seg: 24 }); c.lit.cyl(0.72, 0.72, 0.02, 0xffc67c, 0, 1.57, c.long / 2 + 0.8, { rx: Math.PI / 2, seg: 24 });
      });
    },
  });
  c.on('front', () => { b.box(W * 0.62, 0.66, 0.1, 0x24494f, 0, 2.9, 0.8, { r: 0.04 }); for (const s of [-1, 1]) b.box(0.07, 0.07, 0.8, steel, s * W * 0.28, 3.4, 0.4); });
  c.title(c.def.theme.sign, 3.02, { high: 0.44, wide: W * 0.56, color: 0xffb871, side: 0x9c4d20, out: 0.86 });
  // Oars crossed on the wall and a racing shell slung along the side.
  c.on('west', () => {
    for (const s of [-1, 1]) { b.box(0.08, 3.6, 0.06, 0xc9955c, s * 0.1, 0.35, 0.06 + s * 0.02, { rz: s * 0.62 }); }
    b.push(0, 3.2, 0.42); b.sphere(0.34, orange, 0, 0, 0, { sx: 11, sy: 0.7, seg: 14, rings: 8 }); b.box(5.6, 0.05, 0.36, white, 0, 0.2, 0); b.pop(); for (const s of [-1, 1]) b.box(0.08, 0.1, 0.7, steel, s * 2, 2.86, 0.34);
  });
  for (const s of ['east', 'west'] as const) c.on(s, (_, half) => { for (const e of [-1, 1]) c.b.box(0.34, y, 0.16, shade(brick, -0.08), e * (half - 0.2), 0, 0.05); });
  if (open) c.on('front', () => { for (let i = 0; i < 3; i++) { b.torus(0.4, 0.11, i === 1 ? white : orange, -2 + i * 2, CEILING - 0.2, 0.12); } });
};

const furniture: Design = c => {
  const { b, W, D } = c, barn = c.skin(0x8e4a36, Skin.Boards), white = 0xf0e4c8, oak = 0x8a6242, stone = c.skin(0xb8a88c, Skin.Lime);
  const { y, open } = raise(c, {
    ground: { wall: barn, trim: white, pier: 0.6, bay: 3.8, sill: 0x773c2c, sides: barn }, upper: { front: barn },
    rows: { front: { n: 4, w: 1.4, h: 1.3 }, west: { n: 3, w: 1.2, h: 1.2 }, east: { n: 3, w: 1.2, h: 1.2 }, back: { n: 3, w: 1.2, h: 1.2 } }, garden: [barn, white],
    roof: at => c.top(at, () => {
      // Four slopes, like the barn it used to be.
      const half = c.wide / 2, slope = c.pal.roofColor, l = c.long + 1.1;
      const pts: [number, number][] = [[half, 0], [half * 0.68, 2.5], [0, 4], [-half * 0.68, 2.5], [-half, 0]];
      b.fin(pts, c.long, barn, 0, 0, 0);
      for (let i = 0; i < 4; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], len = Math.hypot(bx - ax, by - ay) + (i % 3 ? 0.12 : 0.6), out = i % 3 ? 0 : 0.27, a = Math.atan2(by - ay, bx - ax), cx = (ax + bx) / 2 - Math.cos(a) * (i === 0 ? out : i === 3 ? -out : 0), cy = (ay + by) / 2 - Math.sin(a) * (i === 0 ? out : i === 3 ? -out : 0); b.box(len, 0.2, l - (i % 3 ? 0.02 : 0), i < 2 ? slope : shade(slope, -0.08), cx, cy, 0, { rz: a }); }
      const f = c.long / 2;
      b.box(3, 2.2, 0.1, white, 0, 0.5, f + 0.02); b.box(2.76, 1.96, 0.1, oak, 0, 0.62, f + 0.05); for (const s of [-1, 1]) b.box(0.13, 3.1, 0.05, white, 0, 0.05, f + 0.1, { rz: s * 0.95 });
      b.box(0.24, 0.24, 1.6, oak, 0, 3.4, f + 0.6); b.cyl(0.02, 0.02, 0.9, 0xcbb993, 0, 2.6, f + 1.25, { seg: 4 });
      for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const px = half * (0.86 - 0.14 * i); if (i) continue; b.box(0.2, 2.6, 0.08, white, s * px * 0.98, 0, f + 0.06, { rz: s * Math.atan2(half * 0.32, 2.5) }); }
      b.box(1.5, 1, 1.5, barn, 0, 3.9, -1); block(b, corners(2.1, 2.1, 0, -1), corners(0.1, 0.1, 0, -1), 4.9, 5.7, slope); b.box(0.04, 0.9, 0.04, 0x35494a, 0, 5.6, -1);
    }),
  });
  c.on('front', (_, half) => { for (const s of [-1, 1]) b.box(0.26, y, 0.08, white, s * (half - 0.13), 0, 0.02); b.box(half * 2, 0.2, 0.07, white, 0, CEILING - 0.12, 0.024); });
  // Letters nailed to a plank.
  c.on('front', () => { b.box(W * 0.62, 0.62, 0.1, oak, 0, 2.9, 0.07, { r: 0.04, rz: 0.006 }); });
  c.title(c.def.theme.sign, 3.0, { high: 0.42, wide: W * 0.56, color: 0xf9e7bd, side: 0x5a3a26, face: 'serif', out: 0.13 });
  // Sliding doors on the side, a stone flue, and boards drying against the wall.
  c.on('east', () => { b.box(5.4, 0.1, 0.1, 0x35494a, 0, 3.08, 0.12); for (const u of [-2.4, -0.8, 0.8, 2.4]) b.box(0.07, 0.07, 0.16, 0x35494a, u, 3.095, 0.05); });
  chimney(c, -OUT - 0.5, -D * 0.72, 0, y + 3.4, 1.2, stone, 1);
  // Battens between the layers, and under the lowest, let the air through the pile.
  for (let j = 0; j < 4; j++) for (const x of [-1.2, 0, 1.2]) b.box(0.08, j ? 0.08 : 0.86, j > 2 ? 0.8 : 1.08, 0x9a6b46, W * 0.3 + x, j ? j * 0.2 - 0.02 : -0.8, -D - OUT - 0.5 - (j > 2 ? 0.28 : 0.42));
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - (j > 2 ? 1 : 0); i++) b.box(3.2, 0.14, 0.24, [0xc9955c, 0xb98048, 0xd8a86c][(i + j) % 3], W * 0.3, 0.05 + j * 0.2, -D - OUT - 0.5 - i * 0.28);
  if (open) necks(c, [W * 0.3, W * 0.7], 3.9);
};

const hotel: Design = c => {
  const { b, W, D } = c, cream = c.skin(0xf3e6cc, Skin.Lime), white = 0xfdf7e8, copper = 0x6fa893, slate = c.skin(0x55707a, Skin.Tiles), gold = 0xd9a94c, iron = 0x2c3b3c;
  const { y, open } = raise(c, {
    ground: { wall: white, trim: gold, pier: 0.8, bay: 3.4, sill: 0xe0cfae, sides: cream }, floors: 1, upper: { front: cream },
    rows: { front: { n: 7, w: 1.15, h: 2, up: 0.45, arch: true }, west: { n: 3, w: 1.1, h: 1.7 }, east: { n: 3, w: 1.1, h: 1.7 }, back: { n: 5, w: 1, h: 1.4 } }, belt: [0.32, 0.18, white], garden: [cream, white],
    roof: at => {
      c.band(at - 0.08, 0.3, 0.26, white);
      c.top(at + 0.2, () => {
        block(b, corners(c.wide - 0.1, c.long - 0.1), corners(c.wide - 2.2, c.long - 2.4), 0, 3, slate); b.box(c.wide - 2, 0.14, c.long - 2.2, 0x8b979d, 0, 2.98, 0);
        for (let i = 0; i < 5; i++) dormer(b, c.lit, (i - 2) * W * 0.145, 0.7, c.long / 2 - 0.2, { ...c.pal, wall: white, roofColor: copper }, c.rand());
        b.box(5, 1.2, 0.3, white, 0, 2.9, c.long / 2 - 1.6, { r: 0.05 }); for (let i = 0; i < 9; i++) b.cyl(0.07, 0.09, 0.6, white, -2.2 + i * 0.55, 4.05, c.long / 2 - 1.6, { seg: 7 }); b.box(5.1, 0.12, 0.4, white, 0, 4.62, c.long / 2 - 1.6);
        b.cyl(0.05, 0.05, 2.6, white, 0, 4.6, c.long / 2 - 1.6, { seg: 6 }); b.fin([[0, 0], [1.5, 0.1], [1.5, 0.85], [0, 0.95]], 0.04, 0xb23a3a, 0.05, 6.1, c.long / 2 - 1.6);
      });
    },
  });
  // Round corner towers with copper caps.
  const top = y + (open ? 0.9 : 1.5);
  for (const s of [-1, 1]) {
    const x = s < 0 ? -0.1 : W + 0.1, z = -0.6;
    b.cyl(1.5, 1.5, top - CEILING + 0.4, cream, x, CEILING - 0.4, z, { seg: 20 }); b.cone(1.5, 0.7, white, x, CEILING - 0.98, z, { seg: 20, rx: Math.PI }); b.cyl(1.66, 1.6, 0.24, white, x, top, z, { seg: 20 }); b.cyl(1.58, 1.58, 0.16, white, x, CEILING - 0.12, z, { seg: 20 });
    b.dome(1.5, copper, x, top + 0.22, z, Math.PI / 2, { sy: 1.15 }); b.cyl(0.28, 0.34, 0.5, white, x, top + 1.85, z, { seg: 10 }); b.cone(0.36, 0.6, copper, x, top + 2.33, z, { seg: 10 }); b.sphere(0.13, gold, x, top + 2.98, z, { seg: 8, rings: 6 });
    for (let i = 0; i < 4; i++) { const a = (s < 0 ? -0.95 : -0.15) + i * 0.38, px = x + Math.sin(a) * 1.48, pz = z + Math.cos(a) * 1.48; b.box(0.44, 1.9, 0.1, 0x5e7f86, px, CEILING + 0.75, pz, { ry: a }); c.lit.box(0.4, 1.8, 0.02, 0xffc67c, px + Math.sin(a) * 0.06, CEILING + 0.8, pz + Math.cos(a) * 0.06, { ry: a }); b.box(0.56, 0.12, 0.2, white, px, CEILING + 2.68, pz, { ry: a }); }
  }
  // Iron balconies, one to a window.
  c.on('front', () => { for (let i = 1; i < 6; i++) { const x = (i - 3) * (W + 0.36) / 7; b.box(1.7, 0.1, 0.62, white, x, CEILING + 0.2, 0.3); b.box(1.7, 0.05, 0.05, iron, x, CEILING + 1.1, 0.58); for (let k = 0; k <= 8; k++) b.box(0.025, 0.82, 0.025, iron, x - 0.82 + k * 0.205, CEILING + 0.3, 0.58); } });
  const mid = (c.door[0] + c.door[1]) / 2;
  c.on('front', u => { const x = u(mid); b.box(4, 0.16, 1.7, gold, x, 2.98, 0.85, { r: 0.05 }); b.box(3.8, 0.3, 1.5, 0x2f4d6b, x, 3.12, 0.8, { r: 0.05 }); for (const s of [-1, 1]) { b.cyl(0.06, 0.06, 2.98, gold, x + s * 1.85, 0, 1.5, { seg: 8 }); } for (let i = 0; i < 6; i++) c.lit.cyl(0.07, 0.07, 0.03, 0xffdf9c, x - 1.6 + i * 0.64, 2.94, 1.1, { seg: 8 }); });
  c.title(c.def.theme.sign, 3.06, { high: 0.44, wide: 6, color: 0xb98427, side: 0x7a5418, face: 'serif', x: mid - W / 2 > 0 ? -W * 0.22 : W * 0.22, gap: 10 });
  c.name('HOTEL', W / 2, open ? y + 0.86 : y + 4.95, open ? FRONT + 0.02 : -0.95, { high: 1.1, wide: 7, color: 0xf6d27c, side: 0x9a7332, face: 'serif', gap: 16, hold: { foot: 0.16 } });
};

const factory: Design = c => {
  const { b, W, D } = c, brick = c.skin(0x7d4a3e, Skin.Brick), iron = 0x35494a, stone = 0xc9b797, glass = 0x7fa0a0, teeth = c.level > 0 ? 3 : 4;
  const { y } = raise(c, {
    ground: { wall: brick, trim: iron, pier: 0.9, bay: 3.6, sill: 0x693c32, sides: brick, back: brick }, upper: { front: brick },
    rows: { front: { n: 6, w: 1.8, h: 1.9, up: 0.7, arch: true }, west: { n: 3, w: 1.5, h: 1.6, arch: true }, east: { n: 3, w: 1.5, h: 1.6, arch: true }, back: { n: 5, w: 1.4, h: 1.4 } }, belt: [0.24, 0.1, stone], garden: [brick, stone],
    roof: at => c.top(at, () => {
      const w = c.wide / teeth;
      for (let i = 0; i < teeth; i++) {
        const x = -c.wide / 2 + w * i;
        b.fin([[0, 0], [w, 0], [w, 2.5]], c.long - 0.02, brick, x, 0, 0); b.box(Math.hypot(w, 2.5) + 0.25, 0.18, c.long + 0.5, c.pal.roofColor, x + w / 2 - 0.03, 1.22, 0, { rz: Math.atan2(2.5, w) });
        b.box(0.08, 2, c.long - 1, glass, x + w + 0.01, 0.25, 0); c.lit.box(0.02, 1.9, c.long - 1.1, 0xffce86, x + w + 0.065, 0.3, 0); for (let k = 0; k <= 8; k++) b.box(0.05, 2.05, 0.08, iron, x + w + 0.07, 0.22, -c.long / 2 + 0.5 + k * (c.long - 1) / 8);
      }
    }),
  });
  for (const [x, h] of [[W * 0.16, 7.6], [W * 0.27, 6.4]]) { const z = -D - OUT - 0.85; b.cyl(0.62, 0.85, y + h - 3.6, brick, x, 0, z, { seg: 14 }); b.cyl(0.8, 0.72, 0.4, stone, x, y + h - 3.6, z, { seg: 14 }); b.cyl(0.74, 0.78, 0.18, stone, x, y + h - 5, z, { seg: 14 }); }
  // The wheel the works are named after.
  const gx = W - 2.3, gy = c.level ? CEILING + 1.9 : y + 0.4;
  c.on('front', u => {
    b.push(u(gx), gy, 0.32, 0); b.cyl(1.5, 1.5, 0.24, 0xb8734a, 0, -0.12, 0, { rx: Math.PI / 2, seg: 24 }); b.cyl(1.05, 1.05, 0.28, 0x8e5638, 0, -0.14, 0, { rx: Math.PI / 2, seg: 24 }); b.cyl(0.36, 0.36, 0.4, 0xd9a94c, 0, -0.2, 0.02, { rx: Math.PI / 2, seg: 14 });
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; b.box(0.36, 0.4, 0.23, 0xb8734a, Math.cos(a) * 1.62, Math.sin(a) * 1.62 - 0.2, 0, { rz: a + Math.PI / 2 }); }
    for (let i = 0; i < 3; i++) b.box(0.2, 2.1, 0.32, 0xb8734a, 0, -1.05, 0.0, { rz: i * Math.PI / 3 }); b.pop();
    b.box(W * 0.66, 0.6, 0.1, 0x2c3b3c, u(W * 0.36), 2.94, 0.06, { r: 0.03 });
  });
  c.title(c.def.theme.sign, 3.04, { high: 0.42, wide: W * 0.6, color: 0xf0cf8a, side: 0x8e5638, x: -W * 0.14, out: 0.12 });
  for (let i = 0; i < 3; i++) { b.cyl(0.14, 0.14, 2.6, 0x8fa3a0, W + OUT + 0.3 + i * 0.36, 0.3 + i * 0.1, -D * 0.2, { seg: 8 }); } b.box(1.4, 0.16, 0.5, iron, W + OUT + 0.66, 2.9, -D * 0.2);
};

const warehouse: Design = c => {
  const { b, W, D } = c, teal = c.skin(0x3f7f80, Skin.Boards), brick = c.skin(0xa66a4e, Skin.Brick), white = 0xf0e6cf, oak = 0x8a6242, yellow = 0xe9b03e;
  const { y } = raise(c, {
    ground: { wall: brick, trim: oak, pier: 0.8, bay: 3.9, sill: 0x8f5840, sides: brick }, upper: { front: teal },
    rows: { front: { n: 6, w: 1.4, h: 1.3 }, west: { n: 3, w: 1.2, h: 1.2 }, east: { n: 3, w: 1.2, h: 1.2 }, back: { n: 5, w: 1.2, h: 1.2 } }, belt: [0.2, 0.08, white], garden: [teal, white],
    roof: at => c.top(at, () => {
      const w = c.wide / 3, f = c.long / 2;
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * w, h = [2.6, 3.3, 2.6][i];
        b.box(w - 0.02, 1.1, c.long - 0.02, teal, x, 0, 0); gable(b, c.long, w, 1.1, h - 0.6, i === 1 ? 0.3 : 0.12, i === 1 ? c.pal.roofColor : shade(c.pal.roofColor, 0.07), teal, false, x, 0);
        b.box(1.7, 1.7, 0.12, white, x, 0.35, f + 0.02); b.box(1.46, 1.5, 0.12, oak, x, 0.4, f + 0.06); for (const s of [-1, 1]) b.box(0.1, 1.9, 0.05, white, x, 0.2, f + 0.12, { rz: s * 0.76 });
        b.box(0.22, 0.22, 1.5, oak, x, 2.3 + (i === 1 ? 0.5 : 0), f + 0.6); b.cyl(0.02, 0.02, 1, 0xcbb993, x, 1.5 + (i === 1 ? 0.5 : 0), f + 1.2, { seg: 4 }); b.torus(0.14, 0.04, yellow, x, 1.4 + (i === 1 ? 0.5 : 0), f + 1.2);
      }
    }),
  });
  c.on('front', () => { b.box(W * 0.8, 0.62, 0.1, 0x24494f, 0, 2.93, 0.06, { r: 0.03 }); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) b.box(0.24, 0.62, 0.03, i % 2 ? 0x2c3331 : yellow, s * (W * 0.42 + i * 0.24), 2.93, 0.05); });
  c.title(c.def.theme.sign, 3.04, { high: 0.42, wide: W * 0.74, color: white, side: yellow, out: 0.12 });
  // Water tank on legs, and what came in this morning.
  const tx = W * 0.82, tz = -D - OUT - 1.6;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(0.16, 5.6, 0.16, oak, tx + sx * 0.8, 0, tz + sz * 0.8); for (const h of [1.6, 3.6]) b.box(1.9, 0.12, 1.9, oak, tx, h, tz);
  b.cyl(1.35, 1.35, 2.3, c.skin(0xa9764a, Skin.Boards), tx, 5.6, tz, { seg: 18 }); for (const h of [6, 7.2]) b.cyl(1.4, 1.4, 0.1, 0x35494a, tx, h, tz, { seg: 18 }); b.cone(1.6, 1, c.pal.roofColor, tx, 7.88, tz, { seg: 18 });
  for (let i = 0; i < 5; i++) b.box(0.95, 0.8, 0.95, [0xb98048, 0xa9764a, 0xc9955c][i % 3], W * 0.2 + (i % 3) * 1.05, i > 2 ? 0.8 : 0, -D - OUT - 0.8, { ry: 0.06 * i, r: 0.02 });
};

const mall: Design = c => {
  const { b, W, D } = c, stone = c.skin(0xe9dcc2, Skin.Lime), white = 0xfbf3e0, iron = 0x3a6458, glass = 0x9fc3c3, gold = 0xd9a94c;
  const { y, open } = raise(c, {
    ground: { wall: stone, trim: iron, pier: 0.9, bay: 4, sill: 0xd3c3a3, sides: stone }, floors: 1, upper: { front: stone },
    rows: { front: { n: 11, w: 1.5, h: 2, up: 0.5, arch: true }, west: { n: 3, w: 1.4, h: 1.8, arch: true }, east: { n: 3, w: 1.4, h: 1.8, arch: true }, back: { n: 8, w: 1.2, h: 1.4 } }, belt: [0.34, 0.2, white], garden: [stone, white],
    roof: at => {
      c.band(at - 0.08, 0.28, 0.22, white); c.flat(at + 0.16, 0.9, stone, white, 0x8b979d);
      // A street with a glass roof runs the length of the building.
      const w = D * 0.56, l = W * 0.72, rise = 2.9;
      c.top(at + 0.25, () => {
        const arc = (r: number): [number, number][] => Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return [Math.cos(a) * (w / 2 + r), Math.sin(a) * (rise + r)] as [number, number]; });
        b.fin(arc(0), l, glass, 0, 0.7, -0.6, { ry: Math.PI / 2 }); b.box(l + 0.3, 0.8, w + 0.3, stone, 0, 0, -0.6); c.lit.fin(arc(0.015), l - 0.1, 0xffe0a4, 0, 0.7, -0.6, { ry: Math.PI / 2 });
        for (let i = 0; i <= 12; i++) { const x = -l / 2 + l * i / 12, p = arc(0.08); for (let k = 0; k < 12; k++) { const [az, ay] = p[k], [bz, by] = p[k + 1]; b.box(0.12, 0.1, Math.hypot(bz - az, by - ay) + 0.04, i % 12 ? iron : white, x, 0.65 + (ay + by) / 2, -0.6 + (az + bz) / 2, { rx: -Math.atan2(by - ay, bz - az) }); } }
        b.box(l, 0.12, 0.3, white, 0, 0.72 + rise, -0.6);
      });
    },
  });
  // Pavilions at the ends with domes, and a great arch over the way in.
  for (const s of [-1, 1]) {
    const x = s < 0 ? 0.9 : W - 0.9, top = y + (open ? 0.95 : 1.2);
    c.on('front', u => { b.box(3.6, top, 0.4, stone, u(x), CEILING - CEILING + 3.05, 0.12); for (const e of [-1, 1]) b.box(0.5, top - 0.1, 0.56, white, u(x) + e * 1.6, 3.0, 0.14);
      windowPane(b, c.lit, u(x), CEILING + 0.5, 0.33, 1.5, 2, c.pal, c.rand(), { arch: true }); b.box(1.9, 0.3, 0.2, white, u(x), y + 0.5, 0.3); if (!open) windowPane(b, c.lit, u(x), y + 1.1, 0.33, 1.2, 1.1, c.pal, c.rand(), { arch: true }); });
    b.box(4.2, 0.3, 4, white, x, top + 2.9 - 0.02, -1.55, { r: 0.05 }); b.cyl(1.55, 1.6, 0.9, stone, x, top + 3.18, -1.55, { seg: 18 }); b.dome(1.6, iron, x, top + 4.05, -1.55, Math.PI / 2, { sy: 1.05 }); b.cyl(0.24, 0.3, 0.5, white, x, top + 5.65, -1.55, { seg: 10 }); b.sphere(0.24, gold, x, top + 6.3, -1.55, { seg: 10, rings: 7 });
    b.box(3.5, top + 2.9 - y, 3.4, stone, x, y, -1.55);
  }
  const mid = (c.door[0] + c.door[1]) / 2;
  c.on('front', u => {
    const x = u(mid), r = 3.1, arch = (o: number): [number, number][] => Array.from({ length: 17 }, (_, i) => { const a = Math.PI * i / 16; return [Math.cos(a) * (r + o), Math.sin(a) * (r + o)] as [number, number]; });
    b.box(7.6, RISE + 0.9, 0.5, stone, x, CEILING - 0.1, 0.18); b.fin(arch(0.34), 0.62, white, x, CEILING + 0.3, 0.2); b.fin(arch(0), 0.1, glass, x, CEILING + 0.34, 0.5); c.lit.fin(arch(-0.06), 0.02, 0xffd595, x, CEILING + 0.34, 0.57);
    for (let i = 1; i < 8; i++) { const a = Math.PI * i / 8; b.box(0.09, r - 0.9, 0.08, iron, x + Math.cos(a) * (r + 0.9) / 2, CEILING + 0.34 + Math.sin(a) * (r + 0.9) / 2 - (r - 0.9) / 2, 0.56, { rz: a - Math.PI / 2 }); }
    b.cyl(0.9, 0.9, 0.1, white, x, CEILING + 0.3, 0.55, { rx: Math.PI / 2, seg: 22 }); block(b, corners(8.2, 0.9, x, 0.2), corners(0.4, 0.9, x, 0.2), y + 0.8, y + 2.4, white); b.box(8.3, 0.2, 1, white, x, y + 0.66, 0.2);
    b.box(7.4, 0.72, 1.1, iron, x, 2.94, 0.54, { r: 0.05 }); b.box(7.6, 0.09, 1.2, gold, x, 3.62, 0.54); b.box(7.6, 0.09, 1.2, gold, x, 2.88, 0.54);
  });
  c.title(c.def.theme.sign, 3.06, { high: 0.5, wide: 6.6, color: 0xf9dd97, side: 0x9a7332, face: 'serif', x: mid - W / 2, out: 1.1 });
  awning(c, 1.2, mid - 4.4, 2.98, iron, 0xf4ead0, 0.9); awning(c, mid + 4.4, W - 1.2, 2.98, iron, 0xf4ead0, 0.9);
};

const airport: Design = c => {
  const { b, W } = c, render = c.skin(0xf1e4c8, Skin.Lime), brick = c.skin(0xa8644a, Skin.Brick), teal = 0x2f7276, white = 0xfdf6e4, timber = 0xb07b4c, glass = 0xa6c8c6, gold = 0xe0ad4c;
  const arc = (r: number, tall: number): [number, number][] => Array.from({ length: 21 }, (_, i) => { const a = Math.PI * i / 20; return [Math.cos(a) * r, Math.sin(a) * tall] as [number, number]; });
  const { y } = raise(c, {
    ground: { wall: render, trim: teal, pier: 0.5, bay: 3.7, sill: 0x9c5a42, sides: render, back: render }, upper: { front: render },
    rows: { front: { n: 12, w: 1.9, h: 1.1 }, west: { n: 3, w: 1.6, h: 1.2 }, east: { n: 3, w: 1.6, h: 1.2 }, back: { n: 12, w: 1.9, h: 1.1 } }, belt: [0.26, 0.14, white], garden: [render, white],
    roof: at => {
      // One long low roof like a wing, with a strip of glass along its back, and the hall crossing it.
      c.band(at - 0.06, 0.3, 0.26, white);
      c.vault(at + 0.2, c.long + 1.5, c.wide + 1.4, 1.7, c.pal.roofColor, white, true);
      c.top(at + 1.98, () => {
        b.box(c.wide * 0.86, 0.3, 1.5, white, 0, -0.12, 0); b.box(c.wide * 0.85, 0.5, 1.1, glass, 0, 0.14, 0); c.lit.box(c.wide * 0.84, 0.36, 1.13, 0xffe0a6, 0, 0.2, 0);
        for (let i = 0; i <= 26; i++) b.box(0.07, 0.54, 1.18, teal, (i / 26 - 0.5) * c.wide * 0.85, 0.13, 0);
        b.box(c.wide * 0.87, 0.1, 1.5, white, 0, 0.66, 0);
      });
      c.vault(at + 0.2, 10.4, c.long + 2.4, 3.9, shade(c.pal.roofColor, -0.06), white, false);
    },
  });
  // Both ends of the hall: a fan of glass between two brick pylons, with a brass propeller at the middle.
  for (const side of ['front', 'back'] as const) c.on(side, () => {
    const out = side === 'front' ? 0.62 : 0.5, foot = side === 'front' ? 0 : CEILING, z = c.level ? 0.1 : out + 0.62, r = 4.5;
    if (!c.level) {
      b.box(10.2, 0.34, 0.5, white, 0, CEILING + 0.1, out - 0.1); b.fin(arc(5, 3.95), 0.14, render, 0, y + 0.3, out + 0.55); b.fin(arc(r, 3.5), 0.1, glass, 0, y + 0.42, z - 0.02); c.lit.fin(arc(r - 0.06, 3.44), 0.02, 0xffd595, 0, y + 0.42, z + 0.04);
      for (let i = 1; i < 10; i++) { const a = Math.PI * i / 10, l = Math.hypot(Math.cos(a) * r, Math.sin(a) * 3.5), t = Math.atan2(Math.sin(a) * 3.5, Math.cos(a) * r); b.box(0.09, l - 0.9, 0.08, teal, Math.cos(t) * (l + 0.9) / 2, y + 0.42 + Math.sin(t) * (l + 0.9) / 2 - (l - 0.9) / 2, z + 0.08, { rz: t - Math.PI / 2 }); }
      for (const q of [0.45, 0.72]) { const p = arc(r * q, 3.5 * q); for (let k = 0; k < 20; k++) { const [ax, ay] = p[k], [bx, by] = p[k + 1], l = Math.hypot(bx - ax, by - ay); b.box(l + 0.03, 0.07, 0.07, teal, (ax + bx) / 2, y + 0.385 + (ay + by) / 2, z + 0.081, { rz: Math.atan2(by - ay, bx - ax) }); } }
    }
    const hub = c.level ? CEILING + 1.7 : y + 1.05;
    b.cyl(0.8, 0.8, 0.12, teal, 0, hub - 0.06, z + 0.16, { rx: Math.PI / 2, seg: 26 }); b.torus(0.8, 0.07, gold, 0, hub, z + 0.22, { seg: 26, rings: 6 });
    for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 + 0.5; b.box(0.26, 1.15, 0.09, gold, Math.cos(a) * 0.6, hub + Math.sin(a) * 0.6 - 0.575, z + 0.3, { rz: a - Math.PI / 2, ry: 0, r: 0.04 }); }
    b.sphere(0.2, 0xb9403a, 0, hub, z + 0.36, { seg: 12, rings: 8 });
    for (const s of [-1, 1]) {
      const h = y + (c.level ? 0.9 : 2.7) - foot;
      b.box(1.3, h, 1.1, brick, s * 5.75, foot, 0.44); b.box(1.5, 0.24, 1.3, white, s * 5.75, foot + h, 0.44); b.box(1.36, 0.16, 1.16, white, s * 5.75, foot + h - 0.9, 0.44);
      if (side === 'front') { b.box(1.44, 0.5, 1.24, 0x7a6a5b, s * 5.75, 0, 0.44); b.box(0.34, 0.8, 0.12, teal, s * 5.75, 1.9, 1.04); c.lit.box(0.24, 0.62, 0.14, 0xffdca0, s * 5.75, 1.99, 1.05); }
      b.cyl(0.05, 0.06, 2.3, 0xe9dcc0, s * 5.75, foot + h + 0.2, 0.44, { seg: 6 }); b.fin([[0, 0], [1.15, -0.14], [1, -0.42], [1.15, -0.7], [0, -0.62]], 0.03, s < 0 ? 0xc2523c : gold, s * 5.75 + 0.05, foot + h + 2.4, 0.44);
    }
  });
  // A timber canopy to keep the rain off, held up by struts like the wings of an old aeroplane.
  c.on('front', () => {
    for (const s of [-1, 1]) {
      const l = W / 2 - 6.5, x = s * (6.5 + l / 2), n = 6;
      b.box(l, 0.16, 2.3, timber, x, 3.06, 1.18, { rx: -0.07 }); b.box(l + 0.08, 0.24, 0.1, white, x, 3.1, 2.34); b.box(l + 0.1, 0.07, 0.12, teal, x, 3.05, 2.36);
      for (let i = 0; i < n; i++) { const px = s * (6.9 + i * (l - 0.8) / (n - 1)); b.box(0.09, 0.09, 2.2, 0x7c5033, px, 2.94, 1.12, { rx: -0.07 }); b.box(0.09, 1.75, 0.09, teal, px, 1.72, 0.62, { rx: 0.72 }); }
      for (let i = 0; i < 9; i++) c.lit.sphere(0.055, 0xffd792, s * (6.9 + (i + 0.5) * (l - 0.8) / 9), 2.98, 2.02, { seg: 6 });
    }
    b.box(10, 0.3, 2.9, teal, 0, 3.02, 1.42, { r: 0.05 }); b.box(10.16, 0.08, 3.02, gold, 0, 3.32, 1.42); b.box(10.16, 0.08, 3.02, gold, 0, 2.96, 1.42);
    for (let i = 0; i < 8; i++) c.lit.cyl(0.13, 0.13, 0.04, 0xffe2ae, (i - 3.5) * 1.2, 2.93, 1.9, { seg: 10 });
    for (const s of [-1, 1]) { b.cyl(0.1, 0.12, 2.96, teal, s * 4.6, 0, 2.6, { seg: 10 }); b.cyl(0.2, 0.24, 0.3, 0x7a6a5b, s * 4.6, 0, 2.6, { seg: 10 }); }
  });
  c.title(c.def.theme.sign, 3.42, { high: 0.62, wide: 9.6, color: 0xfbe6b0, side: 0x9a5a32, out: 2.5 });
  // The short name stands on a rail along the eaves, clear of the curve of the roof.
  c.on('front', () => {
    for (const y of [CEILING + 0.42, CEILING + 0.92]) b.box(5.2, 0.07, 0.07, teal, -W * 0.33, y, 0.86);
    for (let i = 0; i < 5; i++) b.box(0.08, 1.1, 0.08, teal, -W * 0.33 + (i - 2) * 1.2, CEILING + 0.1, 0.82);
  });
  c.title(c.def.theme.sign.split(' ')[0], CEILING + 0.5, { high: 0.7, wide: 6, color: 0xfbe6b0, side: teal, x: -W * 0.33, out: 0.93, hold: { foot: 0.9 } });
};

const DESIGNS: Record<string, Design> = { airport, burger, coffee, pizza, bakery, noodles, arcade, boba, supermarket, icecream, carwash, petrol, fashion, electronics, cinema, gym, furniture, hotel, factory, warehouse, mall };
/** Trim, roof and door colours for the windows, dormers and gables of each building. */
const COLOURS: Record<string, [trim: number, roof: number, accent: number]> = {
  airport: [0x2f7276, 0x3f7f82, 0xc2523c],
  burger: [0xa87c42, 0xc63a28, 0xc63a28], coffee: [0xf0e4c6, 0x4d5a5c, 0x2f5648], pizza: [0xf3e0b8, 0xb9593b, 0x4f7d55], bakery: [0x6a452f, 0x9b4f38, 0x9a5a3a], noodles: [0x4b2c25, 0x3f6156, 0xa83428], arcade: [0x35b8b0, 0x3d3160, 0xe8518f],
  boba: [0xf6efdc, 0x5d8f7c, 0xe6a8a2], supermarket: [0x2f6b52, 0x4f7a70, 0x3f8a5c], icecream: [0xfffaf0, 0x67a3b0, 0x6fb3c4], carwash: [0xfdfaf0, 0x39a6b8, 0x39a6b8], petrol: [0x2f7f86, 0xd8472f, 0xd8472f], fashion: [0xf6eedd, 0x5f6c7a, 0xe3aaa0],
  electronics: [0x8c9ba1, 0x3d4a54, 0x57c3d6], cinema: [0xe0ac4a, 0x263a63, 0xb23a3a], gym: [0xf2ead6, 0x6c8a8c, 0xe9813c], furniture: [0xf0e4c8, 0x59645f, 0x5f7d5c], hotel: [0xfdf7e8, 0x55707a, 0x2f4d6b], factory: [0x35494a, 0x5b6462, 0x35494a], warehouse: [0xf0e6cf, 0x8b4b3a, 0x3f7f80], mall: [0xfbf3e0, 0x5c7f78, 0x3a6458],
};

/** Roofs of painted metal or glass, without tiles. */
const SMOOTH = new Set(['airport', 'burger', 'arcade', 'petrol', 'electronics', 'cinema', 'boba']);

/** The building round a business. `wide` and `deep` are the size of the room inside it. */
export function buildExterior(def: BusinessDef, wide: number, deep: number, level: number, owned: boolean, wells?: Well[]): { group: THREE.Group; far: THREE.Group } | undefined {
  const design = DESIGNS[def.id]; if (!design) return;
  const [trim, roofColor, accent] = COLOURS[def.id];
  const pal: House = { w: wide, d: deep, floors: 1, roof: 'gable', wall: 0xf0e0bd, trim, roofColor, accent, ground: 'shop', seed: 1, footing: 0.4 };
  const c = new Carcass(def, wide, deep, level, owned, pal, wells);
  if (!SMOOTH.has(def.id)) c.skin(roofColor, Skin.Tiles);
  design(c);
  if (def.id === 'pizza' || def.id === 'boba') { festoon(c.b, c.lit, 0.04, 3.3, FRONT + 1.3, wide - 0.04, 3.3, FRONT + 1.3, 0.22, 0.6); for (const x of [0.04, wide - 0.04]) c.b.box(0.04, 0.04, 1.34, 0x3a3f3e, x, 3.28, FRONT + 0.65); }
  return c.finish();
}
