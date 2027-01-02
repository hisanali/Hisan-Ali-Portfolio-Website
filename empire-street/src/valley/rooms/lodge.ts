// The outside of the player's home in the city: a stone-footed, timber-clad lodge under one great
// shingled gable, with a balcony on braced posts, a stone chimney, a terrace and a garden behind it.
// Every wall is made in its own frame: x runs along it, z is 0 at its outer face and grows outwards.

import * as THREE from 'three';
import { GALLERY, GARDEN_DOOR, HEARTH, LODGE, SPINE, TERRACE } from '../../config/home-city';
import { Builder, shade } from '../../gfx/builder';
import { loungeChair, windowWash } from '../../gfx/home-design';
import type { NightBuilder } from '../../gfx/night';
import type { AABB } from '../../world/nav';
import { BRASS, CREAM, dice, IRON, lantern, pot, type Rand, trail } from './props';
import { shopGlass } from '../carcass';

export const T = 0.22;
const H = LODGE, HALF = (H.hx1 - H.hx0) / 2, PITCH = Math.atan2(H.rise, HALF), SLOPE = H.rise / HALF;
const PLASTER = 0xeadcbf, STONES = [0xa39683, 0x8f8779, 0xb5a78e, 0x9a8a74, 0x7f7a70], BOARD = 0x9a6a42, BEAM = 0x55371f, TRIM = 0x6f4a2d, SHAKES = [0x55645f, 0x4c5a57, 0x61706a, 0x6a6f61, 0x586260];
export type Wall = 'back' | 'west' | 'east' | 'front';
/** An opening, in the plot's own measure along the wall, and above its storey's floor. */
export interface Gap { c: number; w: number; y: number; h: number; kind?: 'door' | 'slide' | 'frosted'; box?: boolean }

export const GROUND: Record<Wall, Gap[]> = {
  front: [{ c: -24, w: 3.2, y: 0.62, h: 1.86, box: true }, { c: H.door, w: 1.24, y: 0, h: 2.33, kind: 'door' }, { c: H.door + 1.06, w: 0.46, y: 0.12, h: 2.19 }, { c: -15.4, w: 3, y: 1.06, h: 1.42, box: true }],
  back: [{ c: (GARDEN_DOOR.x0 + GARDEN_DOOR.b) / 2, w: GARDEN_DOOR.b - GARDEN_DOOR.x0, y: 0, h: GARDEN_DOOR.high, kind: 'slide' }, { c: -16.6, w: 3.6, y: 0.62, h: 1.9 }],
  west: [{ c: -18.35, w: 1.2, y: 0.62, h: 1.9 }, { c: -14.05, w: 1.2, y: 0.62, h: 1.9 }],
  east: [{ c: -15.6, w: 2.6, y: 0.72, h: 1.8 }],
};
export const UPPER: Record<Wall, Gap[]> = {
  front: [{ c: -24.4, w: 2.2, y: 0.62, h: 1.62 }, { c: H.door + 0.655, w: 2.61, y: 0, h: 2.24, kind: 'slide' }, { c: -15.2, w: 2, y: 0.86, h: 1.38, kind: 'frosted' }],
  back: [{ c: (GARDEN_DOOR.x0 + GARDEN_DOOR.b) / 2, w: GARDEN_DOOR.b - GARDEN_DOOR.x0, y: 0.12, h: 2.12 }, { c: -18.75, w: 0.9, y: 0.62, h: 1.62 }, { c: -14.25, w: 0.9, y: 0.62, h: 1.62 }],
  west: [{ c: -18.35, w: 1.2, y: 0.4, h: 1.85 }, { c: -14.05, w: 1.2, y: 0.4, h: 1.85 }, { c: -8.7, w: 3, y: 0.95, h: 1.3 }],
  east: [{ c: -15.6, w: 2.6, y: 0.62, h: 1.62 }],
};
/** Windows in the gables: how far from the ridge, how wide, and the height above the eaves they start and end. */
const ATTIC: Record<'front' | 'back', { c: number; w: number; lo: number; hi: number }[]> = {
  front: [{ c: 0, w: 2, lo: 0.42, hi: 2.3 }], back: [{ c: -2.6, w: 1.7, lo: 0.32, hi: 1.55 }, { c: 2.6, w: 1.7, lo: 0.32, hi: 1.55 }],
};

/** The parts of a stage of the house as they are being put up. */
export class Parts {
  readonly solid = new Builder(); readonly glass = new Builder(); readonly glow: THREE.BufferGeometry[] = [];
}
const FRAMES: Record<Wall, { at: [number, number]; ry: number; run: 1 | -1; mid: number; long: number }> = {
  front: { at: [SPINE, H.hz1], ry: 0, run: 1, mid: SPINE, long: H.hx1 - H.hx0 },
  back: { at: [SPINE, H.hz0], ry: Math.PI, run: -1, mid: SPINE, long: H.hx1 - H.hx0 },
  west: { at: [H.hx0, (H.hz0 + H.hz1) / 2], ry: -Math.PI / 2, run: 1, mid: (H.hz0 + H.hz1) / 2, long: H.hz1 - H.hz0 },
  east: { at: [H.hx1, (H.hz0 + H.hz1) / 2], ry: Math.PI / 2, run: -1, mid: (H.hz0 + H.hz1) / 2, long: H.hz1 - H.hz0 },
};
/** Light behind a pane, seen from outside after dark. */
function wash(p: Parts, k: Wall, x: number, y: number, w: number, h: number, tint: number) {
  const f = FRAMES[k], g = windowWash(w, h, tint), m = new THREE.Matrix4().makeRotationY(f.ry).setPosition(f.at[0], 0, f.at[1]);
  g.translate(x, y + h / 2, -0.17); g.applyMatrix4(m); p.glow.push(g);
}
const flowers = (b: Builder, w: number, r: Rand) => { for (let i = 0, n = Math.round(w / 0.17); i < n; i++) { const x = -w / 2 + w * (i + 0.5) / n; b.sphere(0.1, i % 2 ? 0x5f8a4c : 0x4b7443, x, 0.05 + r() * 0.05, r() * 0.06, { sy: 0.9, seg: 6, rings: 4 }); if (i % 3 !== 1) b.sphere(0.05, [0xd9644a, 0xf0c25a, 0xf4ead2, 0xc97a94][Math.floor(r() * 4)], x + 0.03, 0.15 + r() * 0.05, 0.05 + r() * 0.06, { seg: 6, rings: 4 }); } };

/** One wall of one storey: stone footings and plaster below, boards above. */
export function wall(p: Parts, k: Wall, y: number, h: number, gaps: Gap[], up: boolean, seed: number) {
  const f = FRAMES[k], b = p.solid, r = dice(seed), L = f.long / 2, inset = k === 'west' || k === 'east' ? T : 0;
  const list = gaps.map(g => ({ ...g, x: (g.c - f.mid) * f.run })).sort((m, n) => m.x - n.x), skin = up ? BOARD : PLASTER;
  b.push(f.at[0], y, f.at[1], f.ry);
  const seg = (a: number, c: number, lo: number, hi: number) => { if (c - a > 0.01 && hi - lo > 0.01) b.box(c - a, hi - lo, T, skin, (a + c) / 2, lo, -T / 2); };
  let s = -L + inset;
  for (const g of list) { seg(s, g.x - g.w / 2, 0, h); seg(g.x - g.w / 2, g.x + g.w / 2, 0, g.y); seg(g.x - g.w / 2, g.x + g.w / 2, g.y + g.h, h); s = g.x + g.w / 2; }
  seg(s, L - inset, 0, h);
  const clear = (a: number, c: number, pad = 0.1) => list.filter(g => c > g.x - g.w / 2 - pad && a < g.x + g.w / 2 + pad);
  if (up) for (let i = 0, n = Math.round(f.long / 0.29), w = f.long / n; i < n; i++) {
    const x = -L + w * (i + 0.5), g = clear(x - w * 0.3, x + w * 0.3)[0], c = shade(BOARD, (r() - 0.5) * 0.13), d = 0.03 + r() * 0.012, plank = (lo: number, hi: number) => { if (hi - lo > 0.05) b.box(w - 0.018, hi - lo, d, c, x, lo, d / 2); };
    if (g) { plank(-0.12, g.y); plank(g.y + g.h, h); } else plank(-0.12, h);
  } else {
    // Rough stones laid to window height, a little proud of the plaster.
    for (let row = 0, q = -0.1; row < 4; row++) { const tall = 0.19 + r() * 0.05; for (let x = -L - 0.05; x < L;) { const w = Math.min(0.3 + r() * 0.36, L + 0.05 - x); if (w > 0.08 && !clear(x, x + w, 0.12).some(g => g.y < q + tall)) b.box(w - 0.022, tall - 0.02, 0.07 + r() * 0.05, STONES[Math.floor(r() * 5)], x + w / 2, q, 0.02, { k: 'stone' }); x += w; } q += tall; }
    b.box(f.long + 0.12, 0.13, 0.14, BEAM, 0, h - 0.3, 0.05);
    for (const e of [-1, 1]) b.box(0.24, h + 0.05, 0.12, BEAM, e * (L - 0.07), -0.05, 0.05);
  }
  for (const g of list) {
    const top = g.y + g.h; for (const e of [-1, 1]) b.box(0.13, g.h + 0.02, 0.2, TRIM, g.x + e * (g.w / 2 + 0.05), g.y - 0.01, -0.02);
    b.box(g.w + 0.42, 0.17, 0.2, BEAM, g.x, top, 0.01); if (g.kind === 'door') continue;
    const slide = g.kind === 'slide', w = slide ? g.w / 2 : g.w, x = slide ? g.x + w / 2 : g.x;
    if (g.y > 0.3) b.box(g.w + 0.34, 0.07, 0.24, STONES[2], g.x, g.y - 0.07, 0.05, { k: 'stone' });
    b.box(w, 0.05, 0.06, TRIM, x, g.y, -0.1); b.box(w, 0.05, 0.06, TRIM, x, top - 0.05, -0.1);
    if (!slide) { const n = Math.max(1, Math.round(g.w / 0.85)); for (let i = 0; i <= n; i++) b.box(0.05, g.h, 0.06, TRIM, g.x - g.w / 2 + g.w * i / n, g.y, -0.1); if (g.h > 1.35) b.box(g.w, 0.035, 0.05, TRIM, g.x, top - 0.46, -0.1); }
    else b.box(0.055, g.h, 0.07, TRIM, g.x + w, g.y, -0.1);
    if (g.box) { b.box(g.w * 0.86, 0.2, 0.24, BOARD, g.x, g.y - 0.29, 0.18); b.push(g.x, g.y - 0.12, 0.18); flowers(b, g.w * 0.8, r); b.pop(); }
  }
  b.pop();
  // Panes and the light behind them, in the plot's frame.
  for (const g of list) if (g.kind !== 'door') {
    const slide = g.kind === 'slide', w = slide ? g.w / 2 : g.w, x = slide ? g.x + w / 2 : g.x;
    p.glass.push(f.at[0], y, f.at[1], f.ry); p.glass.box(w, g.h - 0.03, 0.018, 0xffffff, x, g.y + 0.015, -0.1); p.glass.pop();
    wash(p, k, x, y + g.y + 0.03, w - 0.04, g.h - 0.06, g.kind === 'frosted' ? 0xbfd3c4 : up ? 0xe1bb8d : 0xeac18a);
  }
}

const poly = (pts: [number, number][], holes: { c: number; w: number; lo: number; hi: number }[], t: number) => {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  for (const h of holes) s.holes.push(new THREE.Path([[-1, h.lo], [-1, h.hi], [1, h.hi], [1, h.lo]].map(([e, y]) => new THREE.Vector2(h.c + e * h.w / 2, y))));
  return new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false });
};
/** The triangle of wall between the eaves and the ridge, boarded inside and out, with its windows. */
export function gable(p: Parts, k: 'front' | 'back', eaves: number, seed: number) {
  const f = FRAMES[k], b = p.solid, r = dice(seed), wins = ATTIC[k];
  b.push(f.at[0], eaves, f.at[1], f.ry); b.custom(poly([[-HALF, 0], [HALF, 0], [0, H.rise]], wins, T - 0.03), BOARD, 0, 0, -T + 0.03);
  b.custom(poly([[-HALF + 0.3, 0], [HALF - 0.3, 0], [0, H.rise - 0.16]], wins, 0.02), 0xc99566, 0, 0, -T);
  for (let i = 0, n = 48, w = (HALF * 2) / n; i < n; i++) {
    const x = -HALF + w * (i + 0.5), h = (HALF - Math.abs(x)) * SLOPE, g = wins.find(o => Math.abs(x - o.c) < o.w / 2 + 0.06), c = shade(BOARD, (r() - 0.5) * 0.13), d = 0.03 + r() * 0.012;
    if (g) { b.box(w - 0.018, g.lo, d, c, x, 0, d / 2); if (h > g.hi + 0.05) b.box(w - 0.018, h - g.hi, d, c, x, g.hi, d / 2); } else if (h > 0.05) b.box(w - 0.018, h, d, c, x, 0, d / 2);
    // Tongue and groove inside, narrower and paler.
    b.box(0.012, Math.max(0.02, h - 0.2), 0.008, 0xa87c4f, x, 0, -T - 0.002);
  }
  b.box(HALF * 2 + 0.1, 0.24, 0.16, BEAM, 0, -0.14, 0.07);
  for (const o of wins) {
    for (const e of [-1, 0, 1]) b.box(e ? 0.13 : 0.05, o.hi - o.lo, e ? 0.2 : 0.07, TRIM, o.c + e * (o.w / 2 + 0.03), o.lo, e ? -0.02 : -0.1);
    b.box(o.w + 0.36, 0.14, 0.22, BEAM, o.c, o.hi, 0.02); b.box(o.w + 0.3, 0.07, 0.26, TRIM, o.c, o.lo - 0.07, 0.04); b.box(o.w, 0.04, 0.06, TRIM, o.c, o.hi - 0.55, -0.1);
  }
  b.pop();
  for (const o of wins) { p.glass.push(f.at[0], eaves, f.at[1], f.ry); p.glass.box(o.w, o.hi - o.lo, 0.018, 0xffffff, o.c, o.lo, -0.1); p.glass.pop(); wash(p, k, o.c, eaves + o.lo + 0.02, o.w - 0.04, o.hi - o.lo - 0.04, 0xe8bd86); }
}

const SIDE = 0.95, FORE = 1.55, AFT = 1.05;
/** The great roof: boards and rafters below, shingles above, carved barge boards at each end. */
export function roof(b: Builder, eaves: number) {
  const r = dice(61), z0 = H.hz0 - AFT, z1 = H.hz1 + FORE, len = z1 - z0, mz = (z0 + z1) / 2, reach = HALF + SIDE, L = reach / Math.cos(PITCH);
  for (const s of [-1, 1]) {
    // A frame lying on the slope: x runs down it from the ridge, y stands out of it.
    const at = (down: number, out: number, wide: number, tall: number, deep: number, c: number, z: number, tilt = 0) => {
      const a = -s * PITCH, dx = s * down * Math.cos(PITCH) + s * Math.sin(PITCH) * out, dy = H.rise - down * Math.sin(PITCH) + Math.cos(PITCH) * out;
      b.box(wide, tall, deep, c, SPINE + dx, eaves + dy - tall / 2, z, { rz: a + s * tilt });
    };
    at(L / 2, 0.035, L, 0.05, len - 0.1, 0xc99566, mz);
    for (let i = 1; i < 26; i++) at(L * i / 26, 0.006, 0.014, 0.012, len - 0.12, 0xa87c4f, mz);
    at(L / 2, 0.165, L, 0.12, len, 0x4a3b2c, mz);
    // Courses of shingles, each lapping the one below it.
    const rows = 19, step = (L + 0.04) / rows;
    for (let i = 0; i < rows; i++) for (let z = z0 - 0.02; z < z1;) { const w = Math.min(0.5 + r() * 0.75, z1 + 0.04 - z), c = SHAKES[Math.floor(r() * 5)]; at(step * (i + 0.5) + (r() - 0.5) * 0.03, 0.222 + r() * 0.012, step + 0.08, 0.05, w - 0.014, shade(c, (r() - 0.5) * 0.09 + (r() > 0.94 ? 0.06 : 0)), z + w / 2, -0.055); z += w; }
    // Rafters whose ends show under the eaves, two purlins, and the gutter.
    for (let i = 0; i <= 9; i++) at(L / 2 - 0.02, -0.075, L - 0.1, 0.15, 0.11, BEAM, H.hz0 + 0.5 + i * (H.hz1 - H.hz0 - 1) / 9);
    for (const d of [2.7, 5.3]) at(d, -0.21, 0.17, 0.2, len - 0.1, shade(BEAM, 0.04), mz);
    b.cyl(0.075, 0.075, len, 0x6f5a45, SPINE + s * (reach + 0.05), eaves - SIDE * SLOPE - len / 2 + 0.06, mz, { rx: Math.PI / 2, seg: 8 });
    for (const [z, e] of [[z1, 1], [z0, -1]]) { at(L / 2, 0.02, L + 0.06, 0.36, 0.09, BEAM, z + e * 0.02); at(L / 2, 0.2, L + 0.12, 0.07, 0.16, TRIM, z + e * 0.02); at(L - 0.12, -0.13, 0.3, 0.16, 0.1, BEAM, z + e * 0.02); }
  }
  b.box(0.42, 0.1, len + 0.05, 0x46524f, SPINE, eaves + H.rise + 0.24, mz); b.box(0.2, 0.26, len - 0.1, BEAM, SPINE, eaves + H.rise - 0.24, mz);
  // Open trusses hang in the two gable ends.
  for (const z of [z1 - 0.08, z0 + 0.08]) {
    b.box(5.4, 0.2, 0.14, BEAM, SPINE, eaves + H.rise - 1.58, z); b.box(0.2, 1.62, 0.15, BEAM, SPINE, eaves + H.rise - 1.7, z); b.sphere(0.12, TRIM, SPINE, eaves + H.rise - 1.76, z, { sy: 1.4, seg: 8, rings: 6 });
    for (const e of [-1, 1]) b.box(1.5, 0.13, 0.12, BEAM, SPINE + e * 0.72, eaves + H.rise - 0.98, z, { rz: -e * 0.62 });
  }
  // Tie beams across the rooms that are open to it.
  for (const z of [-17.6, -14.8]) { b.box(6.8, 0.2, 0.17, BEAM, (H.hx0 + SPINE) / 2, eaves - 0.08, z); b.box(0.13, 2.4, 0.13, BEAM, -22.4, eaves + 0.1, z); }
  b.box(9.7, 0.2, 0.17, BEAM, -21.95, eaves - 0.08, -8.7); b.box(0.15, H.rise - 0.4, 0.15, BEAM, SPINE, eaves + 0.1, -8.7);
  for (const e of [-1, 1]) b.box(1.9, 0.12, 0.12, BEAM, SPINE + e * 0.82, eaves + 0.72, -8.7, { rz: -e * 0.72 });
}

/** The chimney on the west wall, stone by stone, from the ground to well above the eaves. */
export function chimney(b: Builder, eaves: number) {
  const r = dice(88), top = eaves + 2.75, x1 = H.hx0;
  const stack = (y0: number, y1: number, out: number, wide: number) => {
    b.box(out + 0.1, y1 - y0, wide, 0x8a7f70, x1 - out / 2 + 0.05, y0, HEARTH);
    for (let y = y0; y < y1 - 0.05;) {
      const h = Math.min(0.2 + r() * 0.1, y1 - y);
      for (let z = -wide / 2; z < wide / 2 - 0.02;) { const w = Math.min(0.28 + r() * 0.3, wide / 2 - z); if (w > 0.06) b.box(0.09, h - 0.022, w - 0.022, STONES[Math.floor(r() * 5)], x1 - out - 0.015 - r() * 0.02, y, HEARTH + z + w / 2, { k: 'stone' }); z += w; }
      for (const e of [-1, 1]) for (let q = 0; q < out - 0.02;) { const w = Math.min(0.25 + r() * 0.25, out - q); if (w > 0.06) b.box(w - 0.022, h - 0.022, 0.09, STONES[Math.floor(r() * 5)], x1 - q - w / 2, y, HEARTH + e * (wide / 2 + 0.015), { k: 'stone' }); q += w; }
      y += h;
    }
  };
  stack(-0.1, 2.5, 0.78, 2.3); b.box(0.86, 0.1, 2.42, STONES[2], x1 - 0.39, 2.5, HEARTH, { k: 'stone' }); stack(2.6, 3, 0.7, 1.8); b.box(0.78, 0.1, 1.92, STONES[2], x1 - 0.35, 3, HEARTH, { k: 'stone' }); stack(3.1, eaves - 0.2, 0.64, 1.3);
  // Clear of the roof it stands square.
  b.box(0.96, top - eaves + 0.4, 1.3, 0x8a7f70, x1 - 0.2, eaves - 0.4, HEARTH);
  for (let y = eaves - 0.3; y < top - 0.02;) { const h = 0.2 + r() * 0.08; for (const [e, long] of [[-1, 1.3], [1, 1.3], [-1, 0], [1, 0]]) for (let q = 0; q < (long || 0.96) - 0.02;) { const full = long || 0.96, w = Math.min(0.26 + r() * 0.24, full - q), c = STONES[Math.floor(r() * 5)]; if (w > 0.06) { if (long) b.box(0.08, h - 0.022, w - 0.022, c, x1 - 0.2 + e * 0.49, y, HEARTH - 0.65 + q + w / 2); else b.box(w - 0.022, h - 0.022, 0.08, c, x1 - 0.68 + q + w / 2, y, HEARTH + e * 0.66); } q += w; } y += h; }
  b.box(1.24, 0.14, 1.58, STONES[2], x1 - 0.2, top, HEARTH, { k: 'stone' }); for (const e of [-1, 1]) { b.cyl(0.17, 0.2, 0.42, 0xb0694a, x1 - 0.2, top + 0.14, HEARTH + e * 0.36, { seg: 12 }); b.cyl(0.2, 0.2, 0.05, 0xa05c40, x1 - 0.2, top + 0.52, HEARTH + e * 0.36, { seg: 12 }); }
}

/** Braced posts, a boarded deck and a turned rail over the front door. */
export function balcony(b: Builder, lamp: NightBuilder): AABB[] {
  const B = H.balcony, y = H.storey, z0 = H.hz1, front = B.z1 - 0.12, mid = (z0 + B.z1) / 2, cx = (B.x0 + B.x1) / 2, w = B.x1 - B.x0, r = dice(7);
  b.box(w, 0.13, B.z1 - z0, shade(BOARD, -0.06), cx, y - 0.14, mid); for (let i = 0, n = 25; i < n; i++) b.box(w / n - 0.016, 0.03, B.z1 - z0 - 0.02, shade(0xb98a5a, (r() - 0.5) * 0.07), B.x0 + w * (i + 0.5) / n, y - 0.012, mid);
  b.box(w + 0.2, 0.26, 0.17, BEAM, cx, y - 0.4, front); for (let x = B.x0 + 0.3; x < B.x1; x += 0.72) b.box(0.1, 0.16, B.z1 - z0, BEAM, x, y - 0.3, mid);
  for (const x of [B.x0 + 0.14, H.door - 1.75, H.door + 1.75, B.x1 - 0.14]) {
    b.box(0.42, 0.62, 0.42, STONES[1], x, -0.06, front, { k: 'stone' }); b.box(0.48, 0.07, 0.48, STONES[2], x, 0.56, front, { k: 'stone' }); b.box(0.19, y - 1, 0.19, BEAM, x, 0.62, front, { r: 0.015 });
    for (const e of [-1, 1]) if (Math.abs(x + e * 0.5 - cx) < w / 2) b.box(0.86, 0.1, 0.1, BEAM, x + e * 0.32, y - 0.75, front, { rz: e * 0.8 });
  }
  const rail = (x: number, z: number, long: number, along: 'x' | 'z') => {
    const X = along === 'x'; b.box(X ? long : 0.1, 0.07, X ? 0.1 : long, TRIM, x, y + 0.96, z, { r: 0.015 }); b.box(X ? long : 0.06, 0.06, X ? 0.06 : long, BEAM, x, y + 0.1, z);
    for (let i = 0, n = Math.round(long / 0.17); i < n; i++) { const q = -long / 2 + long * (i + 0.5) / n; b.box(0.07, 0.82, 0.035, i % 2 ? 0xb98a5a : shade(0xb98a5a, 0.05), x + (X ? q : 0), y + 0.15, z + (X ? 0 : q), X ? undefined : { ry: Math.PI / 2 }); }
  };
  rail(cx, front, w - 0.1, 'x'); for (const x of [B.x0 + 0.06, B.x1 - 0.06]) rail(x, mid - 0.06, front - z0, 'z');
  for (let i = 0; i <= 4; i++) { const x = B.x0 + 0.06 + (w - 0.12) * i / 4; b.box(0.13, 1.1, 0.13, BEAM, x, y, front, { r: 0.012 }); }
  for (const e of [-1, 1]) { b.box(1.4, 0.2, 0.24, BOARD, cx + e * 2.2, y + 0.72, front + 0.17); b.push(cx + e * 2.2, y + 0.9, front + 0.17); flowers(b, 1.32, r); b.pop(); trail(b, cx + e * 2.5, y + 0.86, front + 0.26, r, 0.7); }
  const out: AABB[] = [];
  for (const e of [-1, 1]) { const x = cx + e * 2.7; loungeChair(b, x, y + 0.02, -3.2, -e * 0.65); out.push({ x0: x - 0.4, x1: x + 0.4, z0: -3.58, z1: -2.84 }); }
  b.cyl(0.25, 0.25, 0.04, BOARD, cx + 1.98, y + 0.48, -3.05, { seg: 14 }); b.cyl(0.04, 0.12, 0.46, IRON, cx + 1.98, y + 0.02, -3.05, { seg: 8 });
  for (const e of [-1, 1]) { const x = H.door + e * 1.75; b.push(x, 0, front - 0.16, Math.PI); lantern(b, 0, 1.9, 0); b.pop(); lamp.fixture(x, 1.95, front - 0.3, 0.42, 0xffcf95, 3, 0.45); }
  return [...out, { x0: B.x0 - 1, x1: B.x1 + 1, z0: B.z1 - 0.16, z1: B.z1 + 1 }, { x0: B.x0 - 1, x1: B.x0 + 0.12, z0, z1: B.z1 + 1 }, { x0: B.x1 - 0.12, x1: B.x1 + 1, z0, z1: B.z1 + 1 }];
}
/** Feet of the balcony's posts, which people walk round. */
export const posts = (): AABB[] => [H.balcony.x0 + 0.14, H.door - 1.75, H.door + 1.75, H.balcony.x1 - 0.14].map(x => ({ x0: x - 0.21, x1: x + 0.21, z0: H.balcony.z1 - 0.33, z1: H.balcony.z1 + 0.09 }));

/** Step, mat and, until there is a balcony over it, a little tiled hood on brackets. */
export function porch(b: Builder, lamp: NightBuilder, hood: boolean) {
  const x = H.door, z = H.hz1; b.box(2.3, 0.12, 0.84, STONES[2], x, 0, z + 0.39, { k: 'stone' }); b.box(1, 0.018, 0.5, 0x775e4a, x, 0.122, z + 0.36);
  for (const e of [-1, 1]) if (e < 0) { b.push(x + e * 1.35, 0, z + 0.4, 0, 1.25); pot(b, 0xb9694a, dice(4)); b.pop(); }
  b.push(x + 1.62, 0, z + 0.02); lantern(b, 0, 1.85, 0); b.pop(); lamp.fixture(x + 1.62, 1.9, z + 0.36, 0.35, 0xffcf95, 2.9, 0.43);
  if (!hood) return;
  for (const e of [-1, 1]) { b.box(0.1, 0.1, 1, BEAM, x + e * 1.05, 2.42, z + 0.5); b.box(0.09, 0.09, 1.1, BEAM, x + e * 1.05, 2.0, z + 0.42, { rx: -0.72 }); }
  for (let i = 0; i < 4; i++) b.box(2.6, 0.045, 0.36, SHAKES[i], x, 2.82 - i * 0.1, z + 0.18 + i * 0.29, { rx: 0.34 });
}

/** The sliding leaf of the garden doors, shut across the way through. */
export function gardenLeaf(): THREE.Mesh {
  const b = new Builder(), w = GARDEN_DOOR.b - GARDEN_DOOR.a + 0.05, h = GARDEN_DOOR.high - 0.02;
  for (const e of [-1, 1]) b.box(0.07, h, 0.06, TRIM, e * (w / 2 - 0.035), 0, 0); for (const y of [0, h - 0.07, h * 0.34]) b.box(w - 0.1, y ? 0.06 : 0.16, 0.055, TRIM, 0, y, 0); b.box(0.035, 0.26, 0.14, BRASS, -w / 2 + 0.1, 1, 0);
  const m = b.mesh(), glass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.12, h - 0.1, 0.014), shopGlass); glass.position.y = h / 2; m.add(glass); m.name = 'garden-door'; m.position.set((GARDEN_DOOR.a + GARDEN_DOOR.b) / 2, 0.06, H.hz0 + 0.05); return m;
}

/** A shingled gable over the garage, to match the house. It goes when the garage roof is lifted off. */
export function garageGable(): THREE.Mesh {
  const g = H.garage, b = new Builder(), r = dice(17), half = (g.x1 - g.x0) / 2, cx = (g.x0 + g.x1) / 2, y = g.h + 0.18, rise = 1.35, a = Math.atan2(rise, half), z0 = g.z0 - 0.35, z1 = g.z1 + 0.55, len = z1 - z0, mz = (z0 + z1) / 2, L = (half + 0.36) / Math.cos(a);
  for (const [z, e] of [[g.z1 + 0.02, 1], [g.z0 + 0.02, -1]]) { b.custom(poly([[-half, 0], [half, 0], [0, rise]], [], 0.14), BOARD, cx, y, z - 0.07); for (let i = 0; i < 17; i++) { const x = -half + (i + 0.5) * half * 2 / 17, h = (half - Math.abs(x)) * rise / half; b.box(half * 2 / 17 - 0.018, h, 0.035, shade(BOARD, (r() - 0.5) * 0.13), cx + x, y, z + e * 0.08); } }
  b.box(half * 2 + 0.2, 0.2, 0.14, BEAM, cx, y - 0.12, g.z1 + 0.16); b.cyl(0.3, 0.3, 0.05, TRIM, cx, y + 0.42, g.z1 + 0.13, { rx: Math.PI / 2, seg: 18 }); b.cyl(0.23, 0.23, 0.06, 0xf3dba6, cx, y + 0.42, g.z1 + 0.13, { rx: Math.PI / 2, seg: 18 }); for (const q of [0, Math.PI / 2]) b.box(0.46, 0.03, 0.03, TRIM, cx, y + 0.43, g.z1 + 0.17, { rz: q });
  for (const s of [-1, 1]) {
    const at = (down: number, out: number, wide: number, tall: number, deep: number, c: number, z: number, tilt = 0) => b.box(wide, tall, deep, c, cx + s * (down * Math.cos(a) + Math.sin(a) * out), y + rise - down * Math.sin(a) + Math.cos(a) * out - tall / 2, z, { rz: -s * a + s * tilt });
    at(L / 2, 0.07, L, 0.12, len, 0x4a3b2c, mz); const rows = 7, step = (L + 0.03) / rows;
    for (let i = 0; i < rows; i++) for (let z = z0 - 0.02; z < z1;) { const w = Math.min(0.5 + r() * 0.7, z1 + 0.04 - z); at(step * (i + 0.5), 0.17 + r() * 0.01, step + 0.08, 0.05, w - 0.014, shade(SHAKES[Math.floor(r() * 5)], (r() - 0.5) * 0.09), z + w / 2, -0.05); z += w; }
    for (const [z, e] of [[z1, 1], [z0, -1]]) { at(L / 2, 0.02, L + 0.04, 0.26, 0.08, BEAM, z + e * 0.02); at(L / 2, 0.16, L + 0.08, 0.06, 0.14, TRIM, z + e * 0.02); }
  }
  b.box(0.34, 0.09, len + 0.04, 0x46524f, cx, y + rise + 0.17, mz); const m = b.mesh(); m.name = 'Garage gable'; return m;
}

/** Flagstones behind the house, with steps of planting round them. */
export function terrace(b: Builder, lamp: NightBuilder): AABB[] {
  const { x0, x1, z0, z1 } = TERRACE, r = dice(40), nx = 14, nz = 5, w = (x1 - x0) / nx, d = (z1 - z0) / nz;
  b.box(x1 - x0 + 0.1, 0.06, z1 - z0 + 0.05, 0x857b6c, (x0 + x1) / 2, 0, (z0 + z1) / 2, { k: 'stone' });
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) b.box(w - 0.03, 0.04, d - 0.03, shade([0xc2b397, 0xb3a68e, 0xcabda2][Math.floor(r() * 3)], (r() - 0.5) * 0.05), x0 + w * (i + 0.5), 0.058 + r() * 0.004, z0 + d * (j + 0.5), { k: 'stone' });
  const out: AABB[] = [];
  for (const x of [x0 + 0.35, x1 - 0.35]) { b.box(0.62, 0.5, 2.6, STONES[1], x, 0, z0 + 1.32, { k: 'stone' }); b.box(0.7, 0.07, 2.7, STONES[2], x, 0.5, z0 + 1.32, { k: 'stone' }); b.push(x, 0.52, z0 + 1.32, Math.PI / 2); flowers(b, 2.4, r); b.pop(); out.push({ x0: x - 0.35, x1: x + 0.35, z0, z1: z0 + 2.68 }); }
  for (const x of [-19.6, -25.6]) { b.push(x, 0, z1 - 0.02, Math.PI); lantern(b, 0, 1.95, 0); b.pop(); lamp.fixture(x, 2, z1 - 0.34, 0.4, 0xffcf95, 3.4, 0.45); }
  return out;
}

/** The back garden: a pergola and a table, a ring of chairs round a fire, a greenhouse and vegetable beds. */
export function backGarden(b: Builder, lamp: NightBuilder, housed: boolean): AABB[] {
  const r = dice(52), out: AABB[] = [], box = (x: number, z: number, w: number, d: number) => out.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 });
  // The pergola stands over the east half of the terrace, vines over it and lamps under it.
  const px = -16.4, pz = -21.9, y = housed ? 0.1 : 0.02;
  for (const e of [-1, 1]) { for (const f of [-1, 1]) { b.box(0.16, 2.5, 0.16, BEAM, px + e * 2.1, y - 0.05, pz + f * 1.45, { r: 0.012 }); box(px + e * 2.1, pz + f * 1.45, 0.24, 0.24); } b.box(4.9, 0.16, 0.12, BEAM, px, y + 2.42, pz + e * 1.45); }
  for (let i = 0; i < 9; i++) b.box(0.08, 0.13, 3.7, TRIM, px - 2.2 + i * 0.55, y + 2.57, pz); for (let i = 0; i < 26; i++) b.sphere(0.13 + r() * 0.12, r() > 0.5 ? 0x5f8a4c : 0x4b7443, px + (r() - 0.5) * 4.6, y + 2.72 + r() * 0.08, pz + (r() - 0.5) * 3.2, { sy: 0.55, seg: 6, rings: 4 }); for (let i = 0; i < 6; i++) trail(b, px - 2.1 + i * 0.84, y + 2.5, pz + (i % 2 ? 1.5 : -1.5), r, 0.5);
  for (const e of [-1, 0, 1]) { b.cyl(0.008, 0.008, 0.3, IRON, px + e * 1.1, y + 2.12, pz, { seg: 4 }); b.sphere(0.08, 0xffe2a8, px + e * 1.1, y + 2.08, pz, { seg: 8, rings: 6 }); lamp.fixture(px + e * 1.1, y + 2.08, pz, 0.36, 0xffcf95, 3, 0.3); }
  b.box(2.1, 0.07, 0.86, 0xb98a5a, px, y + 0.7, pz, { r: 0.015 }); for (const e of [-1, 1]) { b.box(0.1, 0.68, 0.62, BEAM, px + e * 0.76, y, pz); b.box(1.9, 0.06, 0.32, 0xb98a5a, px, y + 0.42, pz + e * 0.8, { r: 0.012 }); for (const f of [-1, 1]) b.box(0.08, 0.42, 0.26, BEAM, px + f * 0.72, y, pz + e * 0.8); }
  b.cyl(0.12, 0.09, 0.15, 0x5b7f8b, px, y + 0.77, pz, { seg: 10 }); for (let i = 0; i < 6; i++) b.sphere(0.06, [0xe07a5a, 0xf0c25a, CREAM][i % 3], px + Math.sin(i) * 0.09, y + 0.99 + (i % 2) * 0.04, pz + Math.cos(i) * 0.09, { seg: 6, rings: 4 }); box(px, pz, 2.1, 1.95);
  // A stone ring for the fire with low chairs round it, on gravel.
  const fx = -24.4, fz = -25.4; b.cyl(2.15, 2.15, 0.03, 0xb9a98a, fx, 0.015, fz, { seg: 30, k: 'stone' }); for (let i = 0; i < 11; i++) { const a = i * 0.571; b.box(0.3, 0.26, 0.22, STONES[i % 5], fx + Math.sin(a) * 0.56, 0.03, fz + Math.cos(a) * 0.56, { ry: a, k: 'stone' }); } b.cyl(0.46, 0.46, 0.06, 0x3a322b, fx, 0.04, fz, { seg: 14 });
  for (let i = 0; i < 4; i++) b.cyl(0.05, 0.06, 0.62, i % 2 ? 0x6b4630 : 0x7a5236, fx, -0.08, fz, { ry: i * 0.8, rz: 1.15, seg: 7 }); for (let i = 0; i < 4; i++) b.cone(0.1, 0.34 + r() * 0.12, i % 2 ? 0xffb44a : 0xff8a3a, fx + (r() - 0.5) * 0.2, 0.14, fz + (r() - 0.5) * 0.2, { seg: 7 }); lamp.fixture(fx, 0.4, fz, 0.6, 0xff9a4c, 4.6, 0.5); box(fx, fz, 1.36, 1.36);
  for (const a of [2.2, 3.14, 4.08]) { const x = fx + Math.sin(a) * 1.55, z = fz + Math.cos(a) * 1.55; loungeChair(b, x, 0.03, z, a + Math.PI); box(x, z, 0.8, 0.76); }
  // The greenhouse behind the garage, with trays of seedlings, and raised beds beside it.
  const gx = -9.75, gz = -15.4, gw = 3.4, gd = 4.2; b.box(gw, 0.5, gd, STONES[1], gx, 0, gz, { k: 'stone' }); b.box(gw + 0.08, 0.06, gd + 0.08, STONES[2], gx, 0.5, gz, { k: 'stone' });
  for (const e of [-1, 1]) { for (let i = 0; i <= 5; i++) b.box(0.06, 1.35, 0.06, CREAM, gx + e * (gw / 2 - 0.04), 0.55, gz - gd / 2 + 0.05 + i * (gd - 0.1) / 5); for (let i = 1; i < 5; i++) b.box(0.06, 1.35, 0.06, CREAM, gx - gw / 2 + i * gw / 5, 0.55, gz + e * (gd / 2 - 0.04)); b.box(0.09, 0.09, gd + 0.1, CREAM, gx + e * (gw / 2 - 0.03), 1.86, gz); b.box(gw, 0.09, 0.09, CREAM, gx, 1.86, gz + e * (gd / 2 - 0.03)); for (let i = 0; i <= 5; i++) b.box(2.0, 0.055, 0.055, CREAM, gx + e * gw / 4, 2.38, gz - gd / 2 + 0.05 + i * (gd - 0.1) / 5, { rz: -e * 0.55 }); b.box(0.5, 0.05, gd - 0.4, BOARD, gx + e * 1.2, 0.86, gz); for (let i = 0; i < 6; i++) { b.push(gx + e * 1.2, 0.9, gz - 1.6 + i * 0.64, 0, 0.42); pot(b, 0xb9694a, r); b.pop(); } } b.box(0.1, 0.1, gd + 0.1, CREAM, gx, 2.9, gz); box(gx, gz, gw + 0.1, gd + 0.1); lamp.fixture(gx, 2.3, gz, 0.4, 0xffdca0, 3, 0.35);
  for (const [x, z] of [[-10.7, -20.4], [-8.5, -20.4], [-10.7, -23.6], [-8.5, -23.6]]) { b.box(1.6, 0.34, 2.4, BOARD, x, 0, z); b.box(1.44, 0.04, 2.24, 0x4c3626, x, 0.33, z); const kind = Math.floor(r() * 3); for (let i = 0; i < 12; i++) { const qx = x - 0.45 + (i % 3) * 0.45, qz = z - 0.85 + Math.floor(i / 3) * 0.57; if (kind) { b.sphere(0.15, kind > 1 ? 0x7a9e56 : 0x5f8a4c, qx, 0.44, qz, { sy: 0.75, seg: 7, rings: 5 }); if (kind > 1) b.sphere(0.07, 0xe58a3c, qx + 0.09, 0.44, qz + 0.08, { seg: 6, rings: 4 }); } else { b.cyl(0.012, 0.012, 0.72, BOARD, qx, 0.35, qz, { seg: 4 }); for (let j = 0; j < 3; j++) b.sphere(0.09, j % 2 ? 0x5f8a4c : 0x4b7443, qx + (r() - 0.5) * 0.08, 0.5 + j * 0.2, qz, { seg: 6, rings: 4 }); b.sphere(0.05, 0xd0442e, qx + 0.08, 0.66, qz + 0.06, { seg: 6, rings: 4 }); } } box(x, z, 1.6, 2.4); }
  // Flower borders along the back fence, and stepping stones out to the fire and the greenhouse.
  for (const [a, c] of [[-36.6, -27.6], [-21.4, -12.6]]) { const w = c - a, x = (a + c) / 2, z = H.z0 + 0.8; b.box(w, 0.1, 1, 0x5a4230, x, 0, z); for (let row = 0; row < 3; row++) { b.push(x, 0.08 + (2 - row) * 0.12, z - 0.3 + row * 0.3, 0, 1); flowers(b, w - 0.2, r); b.pop(); } box(x, z, w, 1); }
  for (let i = 0; i < 3; i++) b.cyl(0.3, 0.3, 0.03, 0xbfb196, -22.7 - i * 0.25, 0.012, -24.2 - i * 0.02, { seg: 10 }); for (let i = 0; i < 6; i++) b.cyl(0.27, 0.27, 0.03, 0xbfb196, -12.4 + (i % 2) * 0.12, 0.012, -22.9 + i * 0.95, { seg: 10 });
  return out;
}

/** Edge of the great room's upper opening, for the rooms to trim. */
export const VOID = { x0: H.hx0 + T, x1: SPINE, z0: H.hz0 + T, z1: GALLERY };
