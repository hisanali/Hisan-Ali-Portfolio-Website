// Coachwork: a bus body drawn as one smooth shell, rounded at its corners in plan and over its roof, with real
// wheel arches cut in its flanks. Glass, lamps and bands are laid on the same surface, so nothing stands off it.

import * as THREE from 'three';
import { Builder, shade } from './builder';
import { plate, rod, wheels, type P2 } from './car-styles';

const CHROME = 0xd8d1be, INK = 0x23252b, CREAM = 0xf6ecd6, AMBER = 0xe78a34, RED = 0xbb3031, LIGHT = 0xffebbb, SMOKE = 0x2b2f35, TAN = 0xa8683f;
const AXLES = [-1.65, 1.65], R = 0.41, ARCH = 0.5, SPLIT = 0.98;
type Ink = number | ((u: number, y: number) => THREE.Color);

/** Half width, nose and tail by height, each as [y, value]. The flanks are straight between the two corners. */
interface Lines { w: P2[]; nose: P2[]; tail: P2[]; front: number; rear: number }
const read = (l: P2[], y: number) => { if (y <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (y <= l[i][0]) return l[i - 1][1] + (l[i][1] - l[i - 1][1]) * (y - l[i - 1][0]) / (l[i][0] - l[i - 1][0]); return l[l.length - 1][1]; };

export class Shell {
  constructor(readonly l: Lines) {}
  /** Round one half of the body: 0 to 1 across the nose, to 2 round its corner, to 3 along the flank, to 4 round the back corner, to 5 across the tail. */
  at(u: number, y: number): THREE.Vector3 {
    const { l } = this, w = read(l.w, y), f = read(l.nose, y), t = read(l.tail, y), cf = 0.4, cr = 0.22;
    if (u <= 1) return new THREE.Vector3((w - cf) * u, y, f);
    if (u <= 2) { const a = (u - 1) * Math.PI / 2; return new THREE.Vector3(w - cf + cf * Math.sin(a), y, l.front + (f - l.front) * Math.cos(a)); }
    if (u <= 3) return new THREE.Vector3(w, y, l.front + (l.rear - l.front) * (u - 2));
    if (u <= 4) { const a = (u - 3) * Math.PI / 2; return new THREE.Vector3(w - cr + cr * Math.cos(a), y, l.rear + (t - l.rear) * Math.sin(a)); }
    return new THREE.Vector3((w - cr) * (5 - u), y, t);
  }
  /** Where along the outline a point of the flank is. */
  along(z: number) { return 2 + (this.l.front - z) / (this.l.front - this.l.rear); }
  /** The same for a distance across the nose. */
  over(x: number, y: number) { const w = read(this.l.w, y); return x <= w - 0.4 ? x / (w - 0.4) : 1 + Math.asin(Math.min(1, (x - w + 0.4) / 0.4)) / (Math.PI / 2); }
  private normal(u: number, y: number) {
    const e = 0.004, a = this.at(Math.max(0, u - e), y), b = this.at(Math.min(5, u + e), y), c = this.at(u, y - e), d = this.at(u, y + e);
    return b.sub(a).cross(d.sub(c)).normalize();
  }
  /** A piece of the surface, `out` proud of it, with corners rounded by `r`. `s` is the side, `inside` turns it to face the saloon. */
  patch(b: Builder, s: number, u0: number, u1: number, y0: number, y1: number, ink: Ink, out = 0, r = 0, inside = false) {
    const us: number[] = [], ys: number[] = [], pos: number[] = [], nor: number[] = [], col: number[] = [], idx: number[] = [];
    const cuts = [u0]; for (let k = 1; k < 5; k++) if (k > u0 && k < u1) cuts.push(k); cuts.push(u1);
    for (let i = 1; i < cuts.length; i++) { const a = cuts[i - 1], c = cuts[i], bend = (a >= 1 && c <= 2) || (a >= 3 && c <= 4), n = bend ? Math.max(1, Math.ceil((c - a) * 7)) : typeof ink === 'number' ? 1 : 3; for (let k = 0; k < n; k++) us.push(a + (c - a) * k / n); } us.push(u1);
    const marks = [y0, y1]; if (r) for (const k of [0.15, 0.45, 1]) marks.push(y0 + r * k, y1 - r * k);
    for (const l of [this.l.w, this.l.nose, this.l.tail]) for (const [y] of l) if (y > y0 && y < y1) marks.push(y);
    if (typeof ink !== 'number') marks.push(y0 + (y1 - y0) / 3, y0 + (y1 - y0) * 0.66);
    marks.sort((a, c) => a - c).forEach(y => { if (!ys.length || y - ys[ys.length - 1] > 0.002) ys.push(y); });
    const mid = (y0 + y1) / 2, reach = (u: number) => this.at(Math.min(5, u + 0.02), mid).distanceTo(this.at(Math.max(0, u - 0.02), mid)) / 0.04, m0 = 1 / reach(u0 + 0.02), m1 = 1 / reach(u1 - 0.02), flat = typeof ink === 'number' ? new THREE.Color(ink) : undefined;
    for (const y of ys) {
      const d = Math.min(y - y0, y1 - y), pull = r && d < r ? r - Math.sqrt(Math.max(0, r * r - (r - d) ** 2)) : 0, a = u0 > 0 ? u0 + pull * m0 : u0, c = u1 < 5 ? u1 - pull * m1 : u1;
      for (const q of us) { const u = Math.max(a, Math.min(c, q)), p = this.at(u, y), n = this.normal(u, y), k = flat ?? (ink as (u: number, y: number) => THREE.Color)(u, y); p.addScaledVector(n, out); const f = inside ? -1 : 1; pos.push(p.x * s, p.y, p.z); nor.push(n.x * s * f, n.y * f, n.z * f); col.push(k.r, k.g, k.b); }
    }
    const n = us.length; for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, q = [a, a + 1, a + n + 1, a, a + n + 1, a + n]; if ((s < 0) !== inside) q.reverse(); idx.push(...q); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); if (!flat) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
    b.custom(g, flat ? ink as number : null, 0, 0, 0);
  }
  /** Painted metal from the sill to `top`, with the wheel openings cut out and dark wells behind them. */
  body(b: Builder, sill: number, top: number, paint: number, upper: number, waist: number) {
    const { front, rear } = this.l, w = read(this.l.w, SPLIT), a = Math.asin((sill - R) / ARCH);
    for (const s of [-1, 1]) {
      const side = new THREE.Shape(); side.moveTo(rear, sill);
      for (const z of AXLES) { side.lineTo(z - ARCH * Math.cos(a), sill); side.absarc(z, R, ARCH, Math.PI - a, a, true); }
      side.lineTo(front, sill); side.lineTo(front, SPLIT + 0.012); side.lineTo(rear, SPLIT + 0.012); side.closePath();
      const g = new THREE.ShapeGeometry(side, 12); g.deleteAttribute('uv'); g.rotateY(-Math.PI / 2); if (s > 0) { const i = g.index!; for (let k = 0; k < i.count; k += 3) { const t = i.getX(k); i.setX(k, i.getX(k + 2)); i.setX(k + 2, t); } const n = g.attributes.normal; for (let k = 0; k < n.count; k++) n.setX(k, 1); }
      b.custom(g, paint, s * w, 0, 0);
      for (const z of AXLES) {
        const well = new THREE.CylinderGeometry(ARCH, ARCH, 0.36, 14, 1, true, a, Math.PI - 2 * a); well.deleteAttribute('uv'); well.rotateZ(Math.PI / 2); const i = well.index!, n = well.attributes.normal; for (let k = 0; k < i.count; k += 3) { const t = i.getX(k); i.setX(k, i.getX(k + 2)); i.setX(k + 2, t); } for (let k = 0; k < n.count; k++) n.setXYZ(k, -n.getX(k), -n.getY(k), -n.getZ(k));
        b.custom(well, 0x17191d, s * (w - 0.18), R, z); b.custom(new THREE.TorusGeometry(ARCH, 0.026, 6, 22, Math.PI - 2 * a).rotateZ(a), SMOKE, s * w, R, z, { ry: Math.PI / 2 });
      }
      this.patch(b, s, 0, 2, sill, SPLIT, paint); this.patch(b, s, 3, 5, sill, SPLIT, paint);
      this.patch(b, s, 0, 5, SPLIT, waist, paint); this.patch(b, s, 0, 5, waist, top, upper);
    }
    b.box(2 * (w - 0.36), 0.72, 5.0, 0x17191d, 0, 0.26, 0);
  }
  /** The lid: drawn in from the top of the walls to a low crown. */
  roof(b: Builder, y: number, rise: number, paint: number) {
    const us: number[] = []; for (let k = 0; k <= 20; k++) us.push(k / 4); const rows = [0, 0.15, 0.4, 0.7, 1];
    for (const s of [-1, 1]) {
      const pos: number[] = [], idx: number[] = [], n = us.length;
      for (const k of rows) for (const u of us) { const p = this.at(u, y); pos.push(p.x * (1 - k) * s, y + rise * (1 - (1 - k) ** 2), p.z * (1 - 0.05 * k)); }
      for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, q = [a, a + 1, a + n + 1, a, a + n + 1, a + n]; if (s < 0) q.reverse(); idx.push(...q); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); b.custom(g, paint, 0, 0, 0);
    }
  }
  /** A rounded rail along the outline, both halves joined, `out` from the surface. */
  rail(b: Builder, y: number, r: number, color: number, out: number, u0 = 0, u1 = 5, lift = 0) {
    const half: THREE.Vector3[] = []; for (let u = u0; u <= u1 + 1e-6; u += u < 2.95 && u > 1.99 ? 0.25 : 0.125) { const p = this.at(Math.min(u, u1), y); p.addScaledVector(this.normal(Math.min(u, u1), y).setY(0).normalize(), out); p.y += lift; half.push(p); }
    const make = (pts: THREE.Vector3[], closed: boolean) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed, 'centripetal'), Math.round(pts.length * 1.3), r, 6, closed); g.deleteAttribute('uv'); b.custom(g, color, 0, 0, 0); }, flip = (p: THREE.Vector3) => new THREE.Vector3(-p.x, p.y, p.z);
    if (u0 === 0 && u1 === 5) make([...half, ...half.slice(1, -1).reverse().map(flip)], true); else if (u1 === 5) make([...half, ...half.slice(0, -1).reverse().map(flip)], false); else { make(half, false); make(half.map(flip), false); }
  }
}

const low = new THREE.Color(0x26343d), high = new THREE.Color(0x86a4b0), sheen = new THREE.Color(0xa9c0c8);
/** Tinted glass: dark at the foot, sky at the top, and a band of light leaning across it. */
const tint = (dark = 0) => (u: number, y: number) => { const k = THREE.MathUtils.clamp((y - 1.1) / 1.0, 0, 1), c = low.clone().lerp(high, k * k * (0.9 - dark)); const w = Math.abs(((u * 2.3 - y * 0.9) % 1 + 1) % 1 - 0.5); return c.lerp(sheen, Math.max(0, 0.16 - w) * 1.3 * (1 - dark)); };

/** A pane in its rubber, with the seats just showing behind it. */
function pane(b: Builder, S: Shell, s: number, z0: number, z1: number, y0: number, y1: number, seats = true) {
  const a = S.along(z1), c = S.along(z0); S.patch(b, s, a, c, y0, y1, tint(), 0.02, 0.06);
  if (seats) for (let z = z0 + 0.28; z < z1 - 0.1; z += 0.62) S.patch(b, s, S.along(z + 0.15), S.along(z - 0.15), y0 + 0.012, y0 + 0.3, 0x3b4c55, 0.0245, 0.07);
}
/** Two glazed leaves that fold, in slim dark frames, over a lit step. */
function doors(b: Builder, S: Shell, y1: number, z0 = -0.21, z1 = 0.97) {
  const mid = (z0 + z1) / 2; S.patch(b, 1, S.along(z1), S.along(z0), 0.36, y1, INK, 0.0165, 0.04);
  for (const [a, c] of [[z0 + 0.035, mid - 0.02], [mid + 0.02, z1 - 0.035]]) { S.patch(b, 1, S.along(c), S.along(a), 0.46, y1 - 0.05, tint(0.25), 0.023, 0.07); S.patch(b, 1, S.along(c - 0.03), S.along(a + 0.03), 0.92, 0.945, SMOKE, 0.032); }
  const x = S.at(2.5, 1).x; for (const z of [mid - 0.09, mid + 0.09]) { rod(b, [x + 0.045, 0.86, z], [x + 0.045, 1.42, z], 0.011, CHROME); for (const y of [0.88, 1.4]) rod(b, [x + 0.01, y, z], [x + 0.045, y, z], 0.01, CHROME); }
  b.box(0.1, 0.035, z1 - z0 - 0.04, CHROME, x + 0.02, 0.325, mid, { r: 0.012 });
}
/** Lamps, bumpers, grille, wipers, mirrors and the back: what both buses share. */
function dress(b: Builder, S: Shell, c: number, glassTop: number, screen: [number, number]) {
  const dark = shade(c, -0.35), z = (u: number, y: number) => S.at(u, y).z, tail = z(5, 0.8);
  for (const s of [-1, 1]) {
    S.patch(b, s, 0, 2, 0.29, 0.5, SMOKE, 0.028, 0.03); S.patch(b, s, 3, 5, 0.29, 0.5, SMOKE, 0.028, 0.03);
    // Twin round headlamps behind one clear cover, with the indicator wrapped into the corner.
    const y = 0.78, u = (x: number) => S.over(x, y); S.patch(b, s, u(0.46), u(1.02), y - 0.125, y + 0.115, INK, 0.012, 0.09);
    for (const x of [0.6, 0.78]) { const q = S.at(u(x), y), r = x < 0.7 ? 0.066 : 0.085; b.torus(r, 0.012, CHROME, s * x, y, q.z + 0.018, { seg: 20, rings: 6 }); b.sphere(r * 0.92, LIGHT, s * x, y, q.z + 0.012, { sz: 0.42, seg: 14, rings: 8 }); }
    S.patch(b, s, u(0.88), u(0.995), y - 0.075, y + 0.065, AMBER, 0.02, 0.03); S.patch(b, s, 0.72, 1.0, 0.37, 0.43, LIGHT, 0.034, 0.02);
    // Tall lamp clusters at the back corners.
S.patch(b, s, 3.45, 4.12, 0.56, 1.0, INK, 0.012, 0.07); S.patch(b, s, 3.52, 4.09, 0.8, 0.97, RED, 0.024, 0.045); S.patch(b, s, 3.52, 4.09, 0.68, 0.785, AMBER, 0.024, 0.03); S.patch(b, s, 3.52, 4.09, 0.59, 0.665, CREAM, 0.024, 0.03);
    b.sphere(0.028, RED, s * 0.72, glassTop + 0.03, z(5, glassTop + 0.03) - 0.004, { sz: 0.5, seg: 10 });
    // Wipers parked low on the glass, and mirrors hung out from the corners on curved arms.
    const foot = S.at(0.12, screen[0]), tip = S.at(0.92, screen[0] + 0.16); rod(b, [s * foot.x, foot.y - 0.02, foot.z + 0.03], [s * tip.x, tip.y, tip.z + 0.024], 0.01, INK); rod(b, [s * (tip.x - 0.3), tip.y - 0.1, tip.z + 0.03], [s * (tip.x + 0.1), tip.y + 0.12, tip.z + 0.018], 0.012, INK);
    const h = S.at(1.72, screen[1]), arm = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [0.1, 0.05, 0.1], [0.17, 0.0, 0.17], [0.18, -0.12, 0.18]].map(p => new THREE.Vector3(s * (h.x + p[0]), h.y + p[1], h.z + p[2]))), 12, 0.017, 7); arm.deleteAttribute('uv'); b.custom(arm, INK, 0, 0, 0);
    b.box(0.15, 0.3, 0.085, INK, s * (h.x + 0.18), h.y - 0.4, h.z + 0.18, { r: 0.045 }); b.box(0.12, 0.25, 0.012, 0xa9c3cc, s * (h.x + 0.18), h.y - 0.375, h.z + 0.134, { r: 0.03 });
    // Side markers and a fuel flap.
    for (const k of [-0.72, 0.9]) if (s < 0 || k < 0) S.patch(b, s, S.along(k + 0.05), S.along(k - 0.05), 0.56, 0.595, AMBER, 0.012, 0.012);
  }
  // The mouth: a slim grille under a chrome bar and the maker's badge.
  for (const s of [-1, 1]) { S.patch(b, s, 0, 0.56, 0.62, 0.72, INK, 0.012, 0.03); S.patch(b, s, 0, 0.56, 0.72, 0.736, CHROME, 0.02); for (let i = 0; i < 3; i++) S.patch(b, s, 0, 0.53, 0.638 + i * 0.026, 0.645 + i * 0.026, 0x5c6268, 0.02); }
  const nose = z(0, 0.9); b.cyl(0.085, 0.085, 0.03, CHROME, 0, 0.885, nose, { rx: Math.PI / 2, seg: 24 }); b.cyl(0.066, 0.066, 0.036, dark, 0, 0.882, nose, { rx: Math.PI / 2, seg: 24 });
  plate(b, 0.4, tail - 0.034); for (let i = 0; i < 6; i++) b.box(0.96, 0.016, 0.018, dark, 0, 0.62 + i * 0.05, tail, { r: 0.006 }); b.box(1.04, 0.34, 0.012, shade(c, -0.12), 0, 0.595, tail, { r: 0.03 });
}

const TOWN = new Shell({ front: 2.32, rear: -2.46,
  w: [[0.3, 1.03], [0.5, 1.05], [1.2, 1.05], [2.28, 1.0], [2.4, 0.965], [2.49, 0.9], [2.545, 0.81]],
  nose: [[0.3, 2.69], [0.55, 2.72], [1.15, 2.72], [2.1, 2.62], [2.38, 2.57], [2.49, 2.5], [2.545, 2.42]],
  tail: [[0.3, -2.66], [0.6, -2.68], [1.2, -2.68], [2.28, -2.63], [2.4, -2.6], [2.49, -2.55], [2.545, -2.49]] });
/** Where the board above the windscreen and the one at the back sit, and how far they lean. */
export const BOARDS = { front: { y: 2.21, z: TOWN.at(0, 2.21).z + 0.026, lean: -0.15 }, rear: { y: 2.21, z: TOWN.at(5, 2.21).z - 0.022, lean: -0.045 } };

/** A city bus: low floor, flush glass from end to end, a wide curved windscreen and an air unit on the roof. */
export function cityBus(b: Builder, c: number) {
  const S = TOWN; S.body(b, 0.3, 2.545, c, CREAM, 2.33); S.roof(b, 2.545, 0.045, CREAM);
  wheels(b, 1.045, AXLES, R, 0.26, 'coach', 0xd6d3c8);
  for (const s of [-1, 1]) {
    // One dark band of glass runs round from the windscreen to the back window.
    S.patch(b, s, 0, 5, 1.17, 2.29, INK, 0.012); S.patch(b, s, 2, 5, 1.115, 1.15, CREAM, 0.012); S.patch(b, s, 0, 5, 2.325, 2.34, shade(CREAM, -0.3), 0.01);
    S.patch(b, s, 0, 1.78, 1.21, 2.04, tint(), 0.02, 0.1); S.patch(b, s, 4.12, 5, 1.24, 2.05, tint(0.2), 0.02, 0.09);
  }
  const rows: P2[] = [[-2.36, -1.66], [-1.6, -0.94], [-0.88, -0.3], [1.06, 1.62], [1.68, 2.24]];
  for (const [a, z] of rows) pane(b, S, 1, a, z, 1.22, 2.2, z < 1); for (const [a, z] of [[-2.36, -1.5], [-1.44, -0.58], [-0.52, 0.34], [0.4, 1.26], [1.32, 2.24]] as P2[]) pane(b, S, -1, a, z, 1.22, 2.2, z < 2);
  // Tip-in lights along the top of the windows.
  for (const [s, a, z] of [[1, -1.6, -0.94], [1, -2.36, -1.66], [-1, -1.44, -0.58], [-1, -0.52, 0.34], [-1, 0.4, 1.26]]) S.patch(b, s, S.along(z - 0.02), S.along(a + 0.02), 1.93, 1.948, INK, 0.0285);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) S.patch(b, s, S.along(-0.98 + i * 0.1), S.along(-1.04 + i * 0.1), 0.52, 1.115, i === 1 ? AMBER : CREAM, 0.012);
  doors(b, S, 2.25); dress(b, S, c, 2.42, [1.24, 1.98]);
  b.box(1.08, 0.13, 1.5, CREAM, 0, 2.55, -0.9, { r: 0.06 }); for (const x of [-0.27, 0.27]) { b.cyl(0.19, 0.19, 0.012, SMOKE, x, 2.678, -0.9, { seg: 22 }); b.torus(0.12, 0.008, 0x7d858a, x, 2.692, -0.9, { rx: Math.PI / 2, seg: 18, rings: 4 }); } b.box(0.62, 0.035, 0.62, shade(CREAM, -0.14), 0, 2.575, 1.1, { r: 0.015 });
}

/** The deck of the open bus, and its lower windows on either side, tail to nose. */
const DECK = 1.95;
const PANES: Record<string, P2[]> = { '1': [[-2.36, -1.66], [-1.6, -0.94], [-0.88, -0.3], [1.06, 1.62], [1.68, 2.24]], '-1': [[-2.36, -1.5], [-1.44, -0.58], [-0.52, 0.34], [0.4, 1.26], [1.32, 2.24]] };
const OPEN = new Shell({ front: 2.32, rear: -2.46,
  w: [[0.3, 1.03], [0.5, 1.05], [1.2, 1.05], [1.8, 1.045], [2.42, 1.02]],
  nose: [[0.3, 2.69], [0.55, 2.72], [1.1, 2.72], [1.78, 2.67], [2.42, 2.6]],
  tail: [[0.3, -2.66], [0.6, -2.68], [1.2, -2.68], [2.42, -2.63]] });
export const OPEN_BOARDS = { front: { y: 2.12, z: OPEN.at(0, 2.12).z + 0.014, lean: -0.11 }, rear: { y: 2.12, z: OPEN.at(5, 2.12).z - 0.014, lean: -0.04 }, side: { x: OPEN.at(2.5, 2.12).x + 0.012, y: 2.12 } };
/** An open-topped sightseeing bus: glazed below, and above it a deck of padded seats behind a curved side. */
export function openDeckBus(b: Builder, c: number, seats: [number, number][]) {
  const S = OPEN, dark = shade(c, -0.35), y1 = 2.42; S.body(b, 0.3, y1, c, c, 1.86); wheels(b, 1.045, AXLES, R, 0.26, 'coach', 0xd6d3c8);
  for (const s of [-1, 1]) {
    S.patch(b, s, 0, 5, 1.07, 1.8, INK, 0.012); S.patch(b, s, 0, 5, 1.835, 1.89, CREAM, 0.013); S.patch(b, s, 2, 5, 1.0, 1.03, CREAM, 0.012);
    S.patch(b, s, 0, 1.78, 1.11, 1.76, tint(), 0.02, 0.1); S.patch(b, s, 4.12, 5, 1.12, 1.74, tint(0.2), 0.02, 0.09);
    for (const [a, z] of PANES[s]) pane(b, S, s, a, z, 1.11, 1.76, z < 1 || (s < 0 && z < 2));
    for (let i = 0; i < 3; i++) S.patch(b, s, S.along(0.62 + i * 0.12 - (s > 0 ? 0 : 2.2)), S.along(0.55 + i * 0.12 - (s > 0 ? 0 : 2.2)), 1.89, 2.38, i === 1 ? AMBER : CREAM, 0.012);
    // The deck's own side, trimmed inside.
    S.patch(b, s, 0, 5, DECK - 0.03, y1, CREAM, -0.055, 0, true);
    for (const z of [-2.0, -0.95, 0.1, 1.15, 2.1]) { const x = S.at(2.5, y1).x - 0.028; rod(b, [s * x, y1, z], [s * x, y1 + 0.24, z], 0.016, CHROME); }
  }
  S.rail(b, y1, 0.046, dark, -0.028); S.rail(b, y1, 0.02, CHROME, -0.028, 2, 5, 0.25);
  doors(b, S, 1.79); dress(b, S, c, 1.9, [1.14, 1.7]);
  b.box(1.94, 0.05, 4.86, 0x8d8478, 0, DECK - 0.05, -0.05); for (let i = 0; i < 9; i++) b.box(0.012, 0.006, 4.5, 0x70695f, -0.16 + i * 0.04, DECK, 0.05);
  for (const [x, z] of seats) {
    b.box(0.8, 0.09, 0.44, dark, x, DECK + 0.27, z, { r: 0.035 }); b.box(0.76, 0.09, 0.42, TAN, x, DECK + 0.32, z + 0.005, { r: 0.042 });
    b.box(0.78, 0.44, 0.07, dark, x, DECK + 0.36, z - 0.265, { rx: -0.13, r: 0.034 }); b.box(0.72, 0.38, 0.06, TAN, x, DECK + 0.4, z - 0.225, { rx: -0.13, r: 0.03 }); b.box(0.72, 0.1, 0.064, CREAM, x, DECK + 0.68, z - 0.262, { rx: -0.13, r: 0.03 });
    rod(b, [x - 0.3, DECK + 0.84, z - 0.31], [x + 0.3, DECK + 0.84, z - 0.31], 0.016, CHROME); for (const u of [-0.3, 0.3]) { rod(b, [x + u, DECK + 0.77, z - 0.3], [x + u, DECK + 0.84, z - 0.31], 0.014, CHROME); rod(b, [x + u, DECK, z + 0.1], [x + u, DECK + 0.29, z + 0.1], 0.02, SMOKE); rod(b, [x + u, DECK, z - 0.18], [x + u, DECK + 0.29, z - 0.18], 0.02, SMOKE); }
  }
  // The stair down, behind the last seats, with a hoop of rail round its head.
  b.box(0.84, 0.014, 0.6, 0x1b1d21, -0.48, DECK + 0.002, -2.13); for (let i = 0; i < 4; i++) { b.box(0.76, 0.012, 0.115, 0x6a7076, -0.48, DECK + 0.014 - i * 0.002, -1.92 - i * 0.14); b.box(0.76, 0.006, 0.016, AMBER, -0.48, DECK + 0.026 - i * 0.002, -1.87 - i * 0.14); }
  for (const [p, q] of [[[-0.03, 0, -1.84], [-0.03, 0.62, -1.84]], [[-0.03, 0, -2.42], [-0.03, 0.62, -2.42]], [[-0.03, 0.62, -1.84], [-0.03, 0.62, -2.42]], [[-0.03, 0.32, -1.84], [-0.03, 0.32, -2.42]]] as [number, number, number][][]) rod(b, [p[0], DECK + p[1], p[2]], [q[0], DECK + q[1], q[2]], 0.018, CHROME);
}
/** The clear screen that keeps the wind off the front seats, for a see-through material. */
export function windscreen(b: Builder) { for (const s of [-1, 1]) { OPEN.patch(b, s, 0, 1.9, 2.42, 2.44, 0xffffff); const g = new THREE.BufferGeometry(), pos: number[] = [], idx: number[] = []; const n = 13; for (const h of [0, 0.3]) for (let i = 0; i < n; i++) { const p = OPEN.at(1.9 * i / (n - 1), 2.42); pos.push(s * (p.x - 0.03 * (i / n)), 2.44 + h * (1 - 0.35 * (i / n) ** 4), p.z - 0.03 - h * 0.3); } for (let i = 0; i < n - 1; i++) { const q = [i, i + 1, i + n + 1, i, i + n + 1, i + n]; idx.push(...q, ...[...q].reverse()); } g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(2 * n).fill([0, 0.2, 1]).flat(), 3)); b.custom(g, 0xffffff, 0, 0, 0); } }
/** After dark: the lit saloon in every lower window, the seats and a few heads against it. */
export function litSaloon(b: Builder) {
  const S = OPEN, LIT = new THREE.Color(0xc99a5c), HIGH = new THREE.Color(0xffdc9a), glow = (_: number, y: number) => LIT.clone().lerp(HIGH, THREE.MathUtils.clamp((y - 1.15) / 0.55, 0, 1)); let n = 0;
  for (const s of [-1, 1]) for (const [a, z] of PANES[s]) { S.patch(b, s, S.along(z - 0.02), S.along(a + 0.02), 1.13, 1.74, glow, 0.031, 0.05); for (let k = a + 0.28; k < z - 0.1 && z < 2; k += 0.62) { S.patch(b, s, S.along(k + 0.15), S.along(k - 0.15), 1.135, 1.4, 0x6d4a33, 0.036, 0.07); if (n++ % 2) S.patch(b, s, S.along(k + 0.09), S.along(k - 0.09), 1.42, 1.6, 0x6d4a33, 0.036, 0.085); } }
  for (const s of [-1, 1]) S.patch(b, s, 4.14, 5, 1.14, 1.72, glow, 0.031, 0.08);
}
