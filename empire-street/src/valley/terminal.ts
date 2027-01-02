// The airport terminal: a hall of glass two storeys high under one long roof that swells over the way in and
// reaches out across the drop-off on branching steel trees, with warm boards on its underside. And the control tower.

import * as THREE from 'three';
import { Builder, shade } from '../gfx/builder';
import { type Carcass, CEILING, type Ground, type Panes, type Side } from './carcass';
import { Skin } from './details';

type Raise = (c: Carcass, o: { ground: Ground; floors?: 0 | 1; upper: { front: number; sides?: number; back?: number }; rows: Partial<Record<Side, Panes | Panes[]>>; roof(y: number): void; garden?: [number, number]; belt?: [number, number, number] }) => { y: number; open: boolean };

/** How far the roof reaches past the front, and where the steel trees stand: along the front from its middle, and out from it. */
const REACH = 5.2, TREES = [-18.6, -12.2, -6.2, 6.2, 12.2, 18.6], OUT = 3.5;
/** The feet of the trees in the shop's own frame, for whoever must walk round them. */
export const terminalTrees = (w: number) => TREES.map(x => ({ x: w / 2 + x, z: OUT + 0.16 }));

const WHITE = 0xf3f1ea, STEEL = 0x33444e, TEAL = 0x2f7276, GLASS = 0x9fc3c3, BOARDS = [0xdba468, 0xcf9759, 0xd69f62], GOLD = 0xe0ad4c;
const smooth = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

/** A round bar from one point to another. */
function bar(b: Builder, a: [number, number, number], c: [number, number, number], r0: number, r1: number, color: number, seg = 8) {
  const from = new THREE.Vector3(...a), to = new THREE.Vector3(...c), run = to.clone().sub(from), g = new THREE.CylinderGeometry(r1, r0, run.length(), seg, 1, true);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), run.normalize())); const mid = from.add(to).multiplyScalar(0.5); g.translate(mid.x, mid.y, mid.z);
  b.custom(g, color, 0, 0, 0);
}
/** A sheet laid over points, `p[i][k]`, seen from one side, or from the other when turned `over`. */
function sheet(b: Builder, p: [number, number, number][][], color: number, over = false) {
  const pos: number[] = [], idx: number[] = [], n = p[0].length;
  for (const row of p) for (const q of row) pos.push(...q);
  for (let i = 0; i + 1 < p.length; i++) for (let k = 0; k + 1 < n; k++) { const a = i * n + k, e = a + n; if (over) idx.push(a, a + 1, e, a + 1, e + 1, e); else idx.push(a, e, a + 1, a + 1, e, e + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(pos.length / 3 * 2).fill(0), 2)); b.custom(g, color, 0, 0, 0);
}

export function terminal(c: Carcass, raise: Raise) {
  const { b, lit } = c, wall = c.skin(0xe9e5da, Skin.Plain), far = c.wide / 2 + 2.4, deep = c.long / 2;
  /** Height of the underside of the roof above the walls: low at the back, sweeping up to the front, and highest over the doors. */
  const under = (x: number, z: number) => { const t = smooth((z + deep) / (deep * 2 + REACH)), u = Math.abs(x) / far; return 0.32 + 1.75 * t * (0.55 + 0.45 * (1 - smooth(u))) + 1.5 * t * Math.exp(-((x / 8.5) ** 2)) + 0.5 * t * u ** 4; };
  /** The roof between two lines across it, seen from above and from below. */
  const wing = (at: number, z0: number, z1: number, glazed: boolean) => c.top(at, () => {
    const n = 64, rows = Math.max(3, Math.round((z1 - z0) / 1.5)), X = (i: number) => (i / n - 0.5) * far * 2, Z = (k: number) => z0 + (z1 - z0) * k / rows;
    const thick = (z: number) => 0.14 + 0.34 * smooth(Math.min(z - z0, z1 - z) / 2.4), line = (i: number, over: boolean) => Array.from({ length: rows + 1 }, (_, k): [number, number, number] => [X(i), under(X(i), Z(k)) + (over ? thick(Z(k)) : 0), Z(k)]);
    for (let i = 0; i < n; i++) {
      // Three long rooflights on either side of the middle let the day down to the hall.
      const light = glazed && [10, 11, 20, 21, 42, 43, 52, 53].includes(i);
      const top = [line(i, true), line(i + 1, true)];
      if (light) { const a = 2, e = rows - 5; sheet(b, top.map(l => l.slice(0, a + 1)), WHITE, true); sheet(b, top.map(l => l.slice(a, e + 1)), GLASS, true); sheet(b, top.map(l => l.slice(e)), WHITE, true); } else sheet(b, top, i % 8 ? WHITE : 0xe7e5de, true);
      sheet(b, [line(i, false), line(i + 1, false)], BOARDS[(i * 7) % 3]);
      // The edge: a slim white blade with a line of light under it.
      for (const [z, flip] of [[z1, false], [z0, true]] as const) {
        const e = (x: number): [number, number, number][] => [[x, under(x, z), z], [x, under(x, z) + 0.14, z]]; sheet(b, [e(X(i)), e(X(i + 1))], STEEL, flip);
      }
      // Standing seams follow the slope.
      if (i && i % 2 === 0) for (let k = 0; k < rows; k++) { const x = X(i), a = under(x, Z(k)) + thick(Z(k)), q = under(x, Z(k + 1)) + thick(Z(k + 1)), run = Z(k + 1) - Z(k); b.box(0.05, 0.06, Math.hypot(run, q - a) + 0.02, 0xd9d8d0, x, (a + q) / 2 - 0.01, (Z(k) + Z(k + 1)) / 2, { rx: -Math.atan2(q - a, run) }); }
    }
    for (const s of [-1, 1]) sheet(b, [line(s < 0 ? 0 : n, false), line(s < 0 ? 0 : n, true)], STEEL, s < 0);
    // Lamps let into the boards over the pavement.
    for (let i = 0; i < 13; i++) for (const z of [deep + 1.5, deep + 3.9]) { const x = (i - 6) * 3.3, y = under(x, z) - 0.02; b.cyl(0.17, 0.17, 0.04, STEEL, x, y - 0.02, z, { seg: 12 }); lit.cyl(0.15, 0.15, 0.03, 0xffe2ae, x, y - 0.035, z, { seg: 12 }); }
  });

  const { y, open } = raise(c, {
    ground: { wall, trim: STEEL, pier: 0.26, bay: 3.15, head: 2.9, sill: STEEL, sides: wall, back: wall }, floors: 1, upper: { front: wall, sides: wall, back: wall },
    rows: { front: { n: 13, w: 2.8, h: 2.5, up: 0.5 }, west: { n: 4, w: 2.8, h: 2.3, up: 0.6 }, east: { n: 4, w: 2.8, h: 2.3, up: 0.6 }, back: { n: 13, w: 2.8, h: 2.3, up: 0.6 } }, garden: [wall, STEEL],
    roof: at => {
      wing(at, -deep - 1.8, deep + REACH, true);
      // Glass closes the gap between the walls and the curve of the roof, so that it seems to float.
      c.top(at, () => {
        b.box(c.wide, 0.12, c.long, 0xcfcabd, 0, -0.06, 0);
        const fill = (from: [number, number], to: [number, number], n: number, face: number) => { for (let i = 0; i < n; i++) {
          const p = (t: number): [number, number] => [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t], [ax, az] = p(i / n), [ex, ez] = p((i + 1) / n), up = (x: number, z: number): [number, number, number][] => [[x, 0, z], [x, under(x, z) + 0.1, z]];
          sheet(b, [up(ax, az), up(ex, ez)], GLASS); const h = under(ax, az); b.box(0.1, h + 0.06, 0.12, STEEL, ax, 0, az);
          const low = Math.min(h, under(ex, ez)) - 0.1, w = Math.hypot(ex - ax, ez - az) - 0.16; if (low > 0.15) lit.box(w, low, 0.02, 0xffd79a, (ax + ex) / 2 + Math.sin(face) * 0.05, 0.05, (az + ez) / 2 + Math.cos(face) * 0.05, { ry: face });
        } };
        const w = c.wide / 2 - 0.1, l = c.long / 2 - 0.1; fill([-w, l], [w, l], 26, 0); fill([w, -l], [-w, -l], 26, Math.PI); fill([w, l], [w, -l], 8, Math.PI / 2); fill([-w, -l], [-w, l], 8, -Math.PI / 2);
      });
    },
  });
  // With a garden on top, the front of the roof stays to shelter the pavement.
  if (open) wing(y - 0.9, deep + 0.35, deep + REACH, false);
  const lift = open ? y - 0.9 : y, mid = (c.door[0] + c.door[1]) / 2;

  // ---- one sheet of glass over the floor above -------------------------------------------------
  const curtain = (side: Side, half: number, bays: number, lo: number, hi: number) => {
    const w = half * 2 / bays; b.box(half * 2, 0.34, 0.5, WHITE, 0, lo - 0.34, 0.12); b.box(half * 2, 0.16, 0.44, STEEL, 0, hi, 0.1);
    b.box(half * 2 - 0.1, hi - lo, 0.1, GLASS, 0, lo, 0.26);
    for (let i = 0; i <= bays; i++) b.box(i % 2 ? 0.07 : 0.11, hi - lo, i % 2 ? 0.12 : 0.2, STEEL, -half + i * w + (i ? i === bays ? -0.06 : 0 : 0.06), lo, 0.34);
    for (const f of side === 'front' ? [0.3, 0.72] : [0.6]) b.box(half * 2 - 0.1, 0.07, 0.12, STEEL, 0, lo + (hi - lo) * f, 0.33);
    for (let i = 0; i < bays; i++) lit.box(w - 0.14, hi - lo - 0.1, 0.02, [0xffd596, 0xffcb84, 0xffe0ae][(i * 5) % 3], -half + (i + 0.5) * w, lo + 0.05, 0.325);
  };
  for (const side of ['front', 'back', 'west', 'east'] as const) c.on(side, (_, half) => curtain(side, side === 'front' || side === 'back' ? half : half - 0.05, side === 'front' || side === 'back' ? 26 : 8, CEILING + 0.5, y - 0.1));

  // ---- the front: a slim canopy, the doors in a white portal, and the steel trees --------------
  c.on('front', (u, half) => {
    const x = u(mid), at = 3.12, out = 2.3;
    for (const s of [-1, 1]) {
      const from = 4.2, w = half - from, cx = x + s * (from + w / 2);
      b.box(w, 0.2, out, WHITE, cx, at, out / 2, { r: 0.05 }); b.box(w - 0.06, 0.04, out - 0.1, BOARDS[0], cx, at - 0.035, out / 2); b.box(w, 0.1, 0.05, TEAL, cx, at + 0.05, out + 0.02);
      for (let i = 0; i < 8; i++) { const lx = cx + ((i + 0.5) / 8 - 0.5) * w; b.cyl(0.13, 0.13, 0.03, STEEL, lx, at - 0.06, out * 0.62, { seg: 12 }); lit.cyl(0.115, 0.115, 0.03, 0xffe2ae, lx, at - 0.07, out * 0.62, { seg: 12 }); }
      for (let i = 0; i < 5; i++) bar(b, [cx + (i / 4 - 0.5) * (w - 0.5), at + 1.55, 0.4], [cx + (i / 4 - 0.5) * (w - 0.5), at + 0.16, out - 0.35], 0.025, 0.025, STEEL, 6);
      // Long planters under the glass.
      for (const k of [0.3, 0.72]) { const px = x + s * (from + w * k), l = 3.4; b.box(l, 0.5, 0.5, 0x59646a, px, 0, 0.42, { r: 0.05 }); b.box(l + 0.06, 0.06, 0.56, WHITE, px, 0.48, 0.42);
        for (let i = 0; i < 11; i++) b.sphere(0.24 + 0.05 * ((i * 7) % 3), [0x5f8d4c, 0x6d9a52, 0x7aa85c, 0x557f45][i % 4], px + (i - 5) * 0.3, 0.66 + 0.05 * (i % 2), 0.42, { seg: 8, rings: 6 }); }
      // Doorposts of pale stone with a strip of light.
      b.box(0.9, 4.5, 1.9, WHITE, x + s * 3.75, 0, 0.95, { r: 0.06 }); b.box(0.94, 0.3, 1.94, STEEL, x + s * 3.75, 0, 0.95); b.box(0.1, 3.5, 0.05, GOLD, x + s * 3.75, 0.5, 1.91); lit.box(0.13, 3.4, 0.04, 0xffe0a6, x + s * 3.75, 0.55, 1.93);
    }
    b.box(8.4, 0.62, 2.5, WHITE, x, 3.9, 1.25, { r: 0.06 }); b.box(6.5, 0.05, 2.2, BOARDS[1], x, 3.86, 1.2); b.box(8.44, 0.1, 0.05, TEAL, x, 3.98, 2.51);
    // Glass between the doors and the lintel.
    b.box(6.6, 0.84, 0.08, GLASS, x, 3.04, 0.2); lit.box(6.5, 0.74, 0.02, 0xffd596, x, 3.09, 0.25); for (let i = -2; i <= 2; i++) b.box(0.07, 0.84, 0.12, STEEL, x + i * 1.3, 3.04, 0.22);
    for (let i = 0; i < 5; i++) { b.cyl(0.14, 0.14, 0.03, STEEL, x + (i - 2) * 1.25, 3.84, 1.5, { seg: 12 }); lit.cyl(0.125, 0.125, 0.03, 0xffecc8, x + (i - 2) * 1.25, 3.83, 1.5, { seg: 12 }); }
    const z0 = -(c.long / 2);
    for (const tx of TREES) {
      const px = x + tx, top = (ax: number, az: number) => lift + under(ax, az - z0) + 0.04, fork = 4.1;
      b.cyl(0.42, 0.5, 0.42, 0xb9b4a8, px, 0, OUT, { seg: 16 }); bar(b, [px, 0.4, OUT], [px, fork, OUT], 0.2, 0.17, WHITE, 14); b.cyl(0.23, 0.23, 0.14, GOLD, px, fork - 0.1, OUT, { seg: 14 });
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const k: [number, number, number] = [px + sx * 0.85, fork + 1.5, OUT + sz * 0.5]; bar(b, [px, fork - 0.05, OUT], k, 0.13, 0.09, WHITE, 10);
        for (const q of [0.55, 1.35]) { const ax = px + sx * (q === 0.55 ? 0.95 : 2.5), az = OUT + sz * (q === 0.55 ? 1.45 : 0.75); bar(b, k, [ax, top(ax, az), az], 0.085, 0.055, WHITE, 8); }
        b.sphere(0.1, WHITE, ...k, { seg: 10, rings: 6 });
      }
      for (const s of [-1, 1]) { b.box(0.16, 0.3, 0.1, STEEL, px + s * 0.2, 2.5, OUT, { r: 0.02 }); lit.box(0.1, 0.24, 0.12, 0xffe2ae, px + s * 0.235, 2.53, OUT); }
    }
  });
  const dx = mid - c.W / 2;
  c.title(c.def.theme.sign, 4.56, { high: 0.92, wide: 17, deep: 0.16, color: 0xffffff, side: TEAL, out: 1.9, x: dx, hold: { foot: 0.06 } });
  for (const [word, s] of [['DEPARTURES', -1], ['ARRIVALS', 1]] as const) {
    c.on('front', () => { const px = dx + s * 10.4; b.box(4.9, 0.66, 0.14, STEEL, px, 3.34, 2.16, { r: 0.03 }); b.box(0.5, 0.5, 0.03, GOLD, px - 2.05, 3.42, 2.24); const k = s < 0 ? 0.5 : -0.5; b.capsule(0.035, 0.24, STEEL, px - 2.05, 3.67, 2.27, { rz: k > 0 ? -0.9 : -2.2, seg: 6 }); b.box(0.3, 0.07, 0.03, STEEL, px - 2.05, 3.63, 2.27, { rz: k }); });
    c.title(word, 3.5, { high: 0.34, wide: 3.7, deep: 0.05, color: 0xffe9b8, side: GOLD, out: 2.24, x: dx + s * 10.4 + 0.32 });
  }
}

/** The control tower: a tapering white stem with a slot of light, a flared collar, and a cab of leaning glass. Returns the height of its beacon. */
export function controlTower(b: Builder, glow: Builder, x: number, z: number) {
  b.push(x, 0, z); glow.push(x, 0, z); const H = 23;
  b.cyl(3.4, 3.7, 6.6, 0x59646a, 0, -4, 0, { seg: 28 }); b.cyl(3.5, 3.5, 0.2, WHITE, 0, 2.6, 0, { seg: 28 });
  b.lathe([[2.1, 0], [1.75, 6], [1.5, 13], [1.5, H - 3.4], [1.9, H - 2.2], [3.3, H - 0.6], [3.9, H]], WHITE, 0, 2.7, 0, { seg: 32 });
  const T = H + 2.7;
  for (const a of [0.5, 2.6, 4.7]) { b.push(0, 0, 0, a); glow.push(0, 0, 0, a); b.box(0.5, 15, 0.2, GLASS, 0, 3.6, 1.66, { rx: -0.026 }); glow.box(0.12, 14.4, 0.06, 0xffdc98, 0, 3.9, 1.79, { rx: -0.026 }); b.pop(); glow.pop(); }
  b.cyl(4.1, 4.1, 0.22, TEAL, 0, T - 0.05, 0, { seg: 32 }); b.torus(3.98, 0.045, STEEL, 0, T + 1.05, 0, { rx: Math.PI / 2, seg: 32, rings: 5 }); b.torus(3.98, 0.03, STEEL, 0, T + 0.62, 0, { rx: Math.PI / 2, seg: 32, rings: 5 });
  for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; b.cyl(0.03, 0.03, 0.95, STEEL, Math.sin(a) * 3.98, T + 0.12, Math.cos(a) * 3.98, { seg: 5 }); }
  b.cyl(2.75, 2.75, 0.9, WHITE, 0, T + 0.15, 0, { seg: 12 }); b.cyl(3.35, 2.7, 2.3, 0x5e8796, 0, T + 1.05, 0, { seg: 12 }); glow.cyl(2.9, 2.74, 0.5, 0xffdc98, 0, T + 1.06, 0, { seg: 12 });
  for (let i = 0; i < 12; i++) { const a = (i + 0) * Math.PI / 6; bar(b, [Math.sin(a) * 2.72, T + 1, Math.cos(a) * 2.72], [Math.sin(a) * 3.37, T + 3.38, Math.cos(a) * 3.37], 0.06, 0.06, STEEL, 6); }
  b.cyl(3.75, 3.6, 0.28, WHITE, 0, T + 3.35, 0, { seg: 24 }); b.cyl(3.77, 3.77, 0.08, GOLD, 0, T + 3.4, 0, { seg: 24 }); b.cyl(1.5, 3.4, 0.4, shade(WHITE, -0.06), 0, T + 3.63, 0, { seg: 24 });
  b.cyl(0.9, 1, 0.7, STEEL, 0, T + 4, 0, { seg: 14 }); b.sphere(0.85, WHITE, 0.9, T + 4.9, -0.9, { seg: 16, rings: 10 }); b.cyl(0.05, 0.09, 3.2, STEEL, -0.6, T + 4.1, 0.5, { seg: 6 }); for (const h of [1, 1.7, 2.4]) b.box(0.7, 0.05, 0.05, STEEL, -0.6, T + 4.1 + h, 0.5);
  b.pop(); glow.pop(); return { x: x - 0.6, y: T + 7.4, z: z + 0.5 };
}
