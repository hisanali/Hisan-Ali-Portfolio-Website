// How a car is pressed. A body is one smooth skin drawn round a plan of the car, from the middle of the
// nose to the middle of the tail, and everything on it (lamps, glass, grille, handles, the gaps round the
// doors) is cut to lie on that skin. So light runs along a flank unbroken, and nothing stands proud of it.

import * as THREE from 'three';
import type { Kind } from './finish';
import { painted, Builder, LAMP, shade } from './builder';

export type P2 = [number, number];
/** A place on the skin of the car's +x side: `u` runs from the nose to the tail, `v` upwards. */
export type Skin = ((u: number, v: number, out: THREE.Vector3) => THREE.Vector3) & { /** Where the pressed metal has its corners, so that what lies on it bends where it bends. */ us?: number[]; rows?: (u: number) => number[] };
/** A line through points that never overshoots them. */
export function flow(p: P2[]): (t: number) => number {
  const q = [...p].sort((a, b) => a[0] - b[0]), n = q.length; if (n === 1) return () => q[0][1];
  const d = q.slice(1).map((b, i) => (b[1] - q[i][1]) / (b[0] - q[i][0])), m = q.map((_, i) => i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
  return t => {
    if (t <= q[0][0]) return q[0][1]; if (t >= q[n - 1][0]) return q[n - 1][1];
    let i = 0; while (t > q[i + 1][0]) i++;
    const h = q[i + 1][0] - q[i][0], k = (t - q[i][0]) / h, k2 = k * k, k3 = k2 * k;
    return (2 * k3 - 3 * k2 + 1) * q[i][1] + (k3 - 2 * k2 + k) * h * m[i] + (3 * k2 - 2 * k3) * q[i + 1][1] + (k3 - k2) * h * m[i + 1];
  };
}

/** The outline seen from above. The ends are rounded over `lf` and `lr`; the higher `nf` and `nr`, the squarer their corners. */
export interface Plan { hw: number; front: number; rear: number; lf: number; lr: number; nf?: number; nr?: number; /** How much narrower the car gets towards each end. */ tf?: number; tr?: number }
const A = 0.28, Z = 0.72, FINE = 160;
class Outline {
  private at: P2[] = [];
  constructor(readonly o: Plan) {
    const { hw, front, rear, lf, lr, nf = 3, nr = 3, tf = 0, tr = 0 } = o;
    const slim = (x: number, z: number): P2 => [x * (1 - (z > 0 ? tf * (z / front) ** 3 : tr * (z / rear) ** 3)), z];
    const end = (tip: number, l: number, n: number, e: 1 | -1) => {
      const raw: P2[] = []; for (let i = 0; i <= 600; i++) { const a = i / 600 * Math.PI / 2; raw.push(slim(hw * Math.sin(a) ** (2 / n), tip - e * l + e * l * Math.cos(a) ** (2 / n))); }
      const far = [0]; for (let i = 1; i < raw.length; i++) far.push(far[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
      const out: P2[] = []; let j = 0; for (let i = 0; i <= FINE; i++) { const d = i / FINE * far[600]; while (j < 599 && far[j + 1] < d) j++; const k = (d - far[j]) / (far[j + 1] - far[j] || 1); out.push([raw[j][0] + (raw[j + 1][0] - raw[j][0]) * k, raw[j][1] + (raw[j + 1][1] - raw[j][1]) * k]); }
      return out;
    };
    const f = end(front, lf, nf, 1), r = end(rear, lr, nr, -1).reverse(), z1 = front - lf, z0 = rear + lr;
    this.at = f; for (let i = 1; i < FINE * 2; i++) this.at.push(slim(hw, z1 + (z0 - z1) * i / (FINE * 2))); this.at.push(...r);
  }
  /** Which sample belongs to `u`: each end and the flank have their own share of it. */
  private slot(u: number) { return u <= A ? u / A * FINE : u < Z ? FINE + (u - A) / (Z - A) * FINE * 2 : FINE * 3 + (u - Z) / (1 - Z) * FINE; }
  point(u: number): P2 {
    const t = THREE.MathUtils.clamp(this.slot(u), 0, FINE * 4), i = Math.min(FINE * 4 - 1, Math.floor(t)), k = t - i, a = this.at[i], b = this.at[i + 1];
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }
  /** Which way the outline faces. */
  facing(u: number): P2 {
    const t = this.slot(u), i = Math.max(0, Math.round(t) - 3), j = Math.min(FINE * 4, Math.round(t) + 3), a = this.at[i], b = this.at[j], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
    if (u <= 0) return [0, 1]; if (u >= 1) return [0, -1]; return [-dz / l, dx / l];
  }
  private seek(ok: (p: P2) => boolean, lo: number, hi: number) { for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (ok(this.point(m))) lo = m; else hi = m; } return (lo + hi) / 2; }
  /** `u` where the flank is at `z`, and where the nose or the tail is `x` from the middle. */
  z(z: number) { return this.seek(p => p[1] > z, 0, 1); }
  nose(x: number) { return this.seek(p => p[0] < x, 0, A); }
  tail(x: number) { return this.seek(p => p[0] > x, Z, 1); }
}

const pa = new THREE.Vector3(), pb = new THREE.Vector3(), pc = new THREE.Vector3(), pd = new THREE.Vector3();
/** Which way a skin faces at a point. */
function lie(f: Skin, u: number, v: number, lo: number, hi: number, out: THREE.Vector3) {
  const e = 0.004, h = Math.min(0.006, (hi - lo) / 4), u0 = Math.max(0, u - e), u1 = Math.min(1, u + e), v0 = Math.max(lo, v - h), v1 = Math.min(hi, v + h);
  f(u1, v, pa).sub(f(u0, v, pb)); f(u, v1, pc).sub(f(u, v0, pd)); return out.crossVectors(pa, pc).normalize();
}
interface Grid { pos: number[]; nor: number[]; col?: number[]; idx: number[] }
const grid = (): Grid => ({ pos: [], nor: [], idx: [] });
/** Both sides of the car at once: what is made for +x is mirrored to −x. */
function seal(g: Grid, both = true, right = false): THREE.BufferGeometry {
  if (right) { for (let i = 0; i < g.pos.length; i += 3) { g.pos[i] *= -1; g.nor[i] *= -1; } for (let i = 0; i < g.idx.length; i += 3) { const t = g.idx[i + 1]; g.idx[i + 1] = g.idx[i + 2]; g.idx[i + 2] = t; } }
  const n = g.pos.length / 3, m = g.idx.length; const { pos, nor, col, idx } = g;
  if (both) { for (let i = 0; i < n; i++) { pos.push(-pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); nor.push(-nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]); if (col) col.push(col[i * 3], col[i * 3 + 1], col[i * 3 + 2]); } for (let i = 0; i < m; i += 3) idx.push(idx[i] + n, idx[i + 2] + n, idx[i + 1] + n); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); if (col) geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); return geo;
}
/** Join two rows of corners, leaving out what has no size. */
function weave(g: Grid, rows: number, cols: number, from: number) {
  const p = g.pos, far = (a: number, b: number) => Math.abs(p[a * 3] - p[b * 3]) + Math.abs(p[a * 3 + 1] - p[b * 3 + 1]) + Math.abs(p[a * 3 + 2] - p[b * 3 + 2]) > 1e-5;
  for (let i = 0; i < cols - 1; i++) for (let j = 0; j < rows - 1; j++) {
    const a = from + i * rows + j, b = a + rows, c = b + 1, d = a + 1;
    if (far(a, b) && far(b, c) && far(a, c)) g.idx.push(a, b, c); if (far(a, c) && far(c, d) && far(a, d)) g.idx.push(a, c, d);
  }
}

export interface Finish { k?: Kind; /** A second colour, reached at the top. */ to?: number; /** Only on the left side of the car (+x), or with -1 only on the right. */ one?: boolean | -1 }
/** A panel on a skin, from `u0` to `u1`, between two lines: its rim is turned in, so there is no gap behind it. */
export function panel(b: Builder, f: Skin, u0: number, u1: number, lo: (t: number) => number, hi: (t: number) => number, out: number, color: number, o: Finish & { nu?: number; nv?: number; soft?: number; deep?: number; range?: P2; /** Extra steps along it, for a curved outline. */ fine?: number } = {}) {
  const nu = o.nu ?? 6, nv = o.nv ?? 2, soft = o.soft ?? 0, deep = o.deep ?? 0.02, range = o.range ?? [0, 9], g = grid(), p = new THREE.Vector3(), n = new THREE.Vector3();
  const ts = f.us ? [0, 1] : Array.from({ length: nu + 1 }, (_, i) => i / nu); // On the centre line the two halves run into each other: only the outer end is rounded.
  const head = u0 < 1e-4, tail = u1 > 1 - 1e-4; if (soft) for (const q of [0.12, 0.4, 1]) { if (!head) ts.push(q * soft); if (!tail) ts.push(1 - q * soft); } for (const u of f.us ?? []) { const t = (u - u0) / (u1 - u0); if (t > 0.004 && t < 0.996) ts.push(t); } for (let i = 1; i < (o.fine ?? 0); i++) ts.push((1 - Math.cos(i / o.fine! * Math.PI)) / 2); ts.sort((a, c) => a - c);
  const grid0 = f.rows?.(u0).length ?? 0, rowsIn = grid0 ? grid0 + 2 : nv + 1;
  const lowC = new THREE.Color(color), highC = new THREE.Color(o.to ?? color); if (o.to !== undefined) g.col = [];
  for (const t of ts) {
    const d = Math.min(head ? 1 : t, tail ? 1 : 1 - t), k = soft && d < soft ? 1 - Math.sqrt(1 - (1 - d / soft) ** 2) : 0, a = lo(t), c = hi(t), cut = (c - a) * 0.36 * k, u = u0 + (u1 - u0) * t;
    const v0 = a + cut, v1 = c - cut, at = f.rows ? [v0, ...heights(f, u).map(v => Math.min(v1, Math.max(v0, v))), v1] : null;
    for (let j = 0; j < rowsIn; j++) {
      const v = at ? at[j] : v0 + (v1 - v0) * j / nv, w = (v - v0) / (v1 - v0 || 1); on(f, u, v, p); lie(f, u, v, range[0], range[1], n); p.addScaledVector(n, out); g.pos.push(p.x, p.y, p.z); g.nor.push(n.x, n.y, n.z);
      g.col?.push(lowC.r + (highC.r - lowC.r) * w, lowC.g + (highC.g - lowC.g) * w, lowC.b + (highC.b - lowC.b) * w);
    }
  }
  weave(g, rowsIn, ts.length, 0);
  // The rim, all the way round: a wall that faces the way it is turned and not the way the panel does, so that shadows and reflections fall on it cleanly.
  const cols = ts.length, V = (i: number, l: number[], to: THREE.Vector3) => to.set(l[i * 3], l[i * 3 + 1], l[i * 3 + 2]), q = new THREE.Vector3(), m = new THREE.Vector3(), step = (c: number) => c * rowsIn;
  const wall = (ids: number[], inner: number[], flip: boolean) => {
    const s = g.pos.length / 3;
    ids.forEach((i, k) => {
      V(ids[Math.min(ids.length - 1, k + 1)], g.pos, q).sub(V(ids[Math.max(0, k - 1)], g.pos, p)); V(i, g.nor, n); m.crossVectors(q, n); if (m.lengthSq() < 1e-12) m.copy(n); else m.normalize(); V(i, g.pos, p); V(inner[k], g.pos, q).sub(p); if (m.dot(q) > 0) m.negate();
      for (const back of [0, deep]) { g.pos.push(p.x - n.x * back, p.y - n.y * back, p.z - n.z * back); g.nor.push(m.x, m.y, m.z); g.col?.push(g.col[i * 3], g.col[i * 3 + 1], g.col[i * 3 + 2]); }
    });
    for (let k = 0; k < ids.length - 1; k++) { const x = s + k * 2; if (V(ids[k], g.pos, p).distanceToSquared(V(ids[k + 1], g.pos, q)) < 1e-10) continue; if (flip) g.idx.push(x, x + 3, x + 2, x, x + 1, x + 3); else g.idx.push(x, x + 2, x + 3, x, x + 3, x + 1); }
  };
  const up = Array.from({ length: cols }, (_, c) => c), row = Array.from({ length: rowsIn }, (_, j) => j);
  wall(up.map(c => step(c)), up.map(c => step(c) + rowsIn - 1), true); wall(up.map(c => step(c) + rowsIn - 1), up.map(step), false);
  if (!head) wall(row, row.map(j => step(1) + j), false); if (!tail) wall(row.map(j => step(cols - 1) + j), row.map(j => step(cols - 2) + j), true);
  b.custom(seal(g, !o.one, o.one === -1), o.to === undefined ? color : null, 0, 0, 0, o.k ? { k: o.k } : undefined);
}
/** A line drawn on a skin: a gap when it is dark and flat (`h` near 0), a moulding when it is raised. */
export function line(b: Builder, f: Skin, pts: P2[], wide: number, h: number, color: number, o: Finish & { step?: number; range?: P2 } = {}) {
  const g = grid(), at: P2[] = [], p = new THREE.Vector3(), q = new THREE.Vector3(), n = new THREE.Vector3(), a = new THREE.Vector3(), range = o.range ?? [0, 9];
  for (let i = 1; i < pts.length; i++) { const l = f(...pts[i - 1], p).distanceTo(f(...pts[i], q)), c = Math.max(1, Math.ceil(l / (o.step ?? 0.24))), [ua, va] = pts[i - 1], du = pts[i][0] - ua, dv = pts[i][1] - va, ks = Array.from({ length: c + 1 }, (_, j) => j / c); if (Math.abs(du) > 1e-5) for (const u of f.us ?? []) ks.push((u - ua) / du); if (Math.abs(dv) > 1e-5 && f.rows) for (const v of f.rows(ua + du / 2)) ks.push((v - va) / dv); ks.sort((a, d) => a - d); let last = -1; for (const k of ks) if (k >= 0 && k <= 1 && k - last > (k === 1 ? 0 : 0.012 / Math.max(0.02, l)) && !(i > 1 && k === 0)) { if (k === 1 && last > 1 - 0.012 / Math.max(0.02, l) && last > 0) at.pop(); at.push([ua + du * k, va + dv * k]); last = k; } }
  at.forEach((c, i) => {
    f(...at[Math.min(at.length - 1, i + 1)], p).sub(f(...at[Math.max(0, i - 1)], q)).normalize(); lie(f, ...c, range[0], range[1], n); a.crossVectors(n, p).normalize(); on(f, ...c, q);
    const high = h > 0.0045; for (const [e, y, m] of high ? [[-0.5, -0.004, 1], [-0.34, h * 0.8, 0.62], [0.34, h * 0.8, -0.62], [0.5, -0.004, -1]] : [[-0.5, h, 0], [0.5, h, 0]]) { g.pos.push(q.x + a.x * wide * e + n.x * y, q.y + a.y * wide * e + n.y * y, q.z + a.z * wide * e + n.z * y); const nx = n.x - a.x * m, ny = n.y - a.y * m, nz = n.z - a.z * m, l = Math.hypot(nx, ny, nz); g.nor.push(nx / l, ny / l, nz / l); }
  });
  const rows = h > 0.0045 ? 4 : 2; for (let i = 0; i < at.length - 1; i++) for (let j = 0; j < rows - 1; j++) { const s = i * rows + j, t = s + rows; g.idx.push(s, t, t + 1, s, t + 1, s + 1); }
  b.custom(seal(g, !o.one), color, 0, 0, 0, o.k ? { k: o.k } : undefined);
}

export interface Shape {
  plan: Plan; sill: number; /** Height of the shoulder, as [z, y]. */ top: P2[];
  /** How far the skin is drawn in from the plan at a height, on the flank, the nose and the tail: [y, in]. */
  side: P2[]; nose: P2[]; tail: P2[];
  /** The rounding between flank and top, and how much the middle of the bonnet and the boot stand above their edges. */
  round: number; crown: P2[];
  axles: number[]; r: number; /** Radius of the arches, and how far their edges swell. */ arch: number; flare?: number; haunch?: number; /** Square-cut arches for the country. */ square?: boolean;
  skirt?: number; /** How sharply the shoulder line and the line over the sill are pressed into the flanks, 1 unless said. */ crease?: number;
  /** Cut open for people to sit in: from `z[0]` back to `z[1]`, `x` wide each way, down to `floor`. */ tub?: { z: P2; x: number; floor: number; color: number };
}
export interface Cabin {
  /** The foot of the glass, front and back, and the edges of the roof above it. */
  foot: P2; roof: P2; wb: number; wr: number; y: number; /** How the roof falls towards its ends. */ fall?: P2; round?: number; crown?: number; bulge?: number;
  /** How round the screen, the rear window are seen from above. */ bow?: P2; corner?: number; /** The posts between the doors stand straight up instead of leaning with the ends of the car. */ upright?: boolean; sink?: number;
}
const DARK = 0x23252b;
/** Where the rows of the flank lie between the sill and the rounding of the shoulder: a close pair on either side of each pressed line. */
const FOLDS = [0, 0.15, 0.19, 0.42, 0.66, 0.79, 0.83, 1];
/** How far the pressed lines draw the flank in: over the shoulder line it leans to the sky, under it it hollows, and at the sill it tucks away. */
const fold = (t: number) => Math.max(0, t - 0.81) * 0.095 + (t < 0.81 && t > 0.17 ? 0.01 * Math.sin((0.81 - t) / 0.64 * Math.PI) : 0) + Math.max(0, 0.17 - t) * 0.12;

export class CarBody {
  readonly line: Outline; private topAt: (z: number) => number; private crownAt: (z: number) => number; private sideAt: (y: number) => number; private noseAt: (y: number) => number; private tailAt: (y: number) => number;
  constructor(readonly b: Builder, readonly paint: number, readonly o: Shape) {
    if (paint !== DARK) painted.add(paint); // Black is a paint too, not a tyre.
    this.line = new Outline(o.plan); this.topAt = flow(o.top); this.crownAt = flow(o.crown); this.sideAt = flow(o.side); this.noseAt = flow(o.nose); this.tailAt = flow(o.tail);
  }
  /** Height of the shoulder at `z`, and of the bonnet, the boot or the waist at (x, z). */
  shoulder(z: number) { return this.topAt(z); }
  over(x: number, z: number) { const e = Math.min(1, Math.abs(x) / (this.o.plan.hw - this.o.round)); return this.topAt(z) + this.crownAt(z) * (1 - e * e) ** 1.35; }
  /** The flanks, the nose and the tail: `v` is the height. */
  skin: Skin = (u, y, out) => {
    const { o } = this, [x, z] = this.line.point(u), [nx, nz] = this.line.facing(u), w = nz * nz, yt = this.topAt(z);
    let into = this.sideAt(y) * (1 - w) + (nz > 0 ? this.noseAt(y) : this.tailAt(y)) * w; const d = (y - (yt - o.round)) / o.round; if (d > 0) into += o.round * (1 - Math.sqrt(Math.max(0, 1 - Math.min(1, d) ** 2)));
    for (const a of o.axles) { const e = Math.max(0, Math.hypot(z - a, y - o.r) - o.arch); into -= (1 - w) * ((o.flare ?? 0) * Math.exp(-((e / 0.045) ** 2)) + (o.haunch ?? 0) * Math.exp(-((e / 0.24) ** 2))); }
    into += fold((y - o.sill) / (yt - o.round - o.sill)) * (1 - w) * (o.crease ?? (o.square ? 0.6 : 1));
    return out.set(Math.max(0, x - nx * into), y, z - nz * into);
  };
  /** Bonnet, boot and the shelf round the cabin: `v` runs from the shoulder to the middle. */
  lid: Skin = (u, q, out) => { const z = this.line.point(u)[1]; this.skin(u, this.topAt(z), out); const x = out.x; out.x = x * (1 - q); out.y += this.crownAt(out.z) * (1 - (1 - q) ** 2) ** 1.35; return out; };
  /** `u` where the flank passes `z`, or `x` on the nose and the tail. */
  z(z: number) { return this.line.z(z); } nose(x: number) { return this.line.nose(x); } tail(x: number) { return this.line.tail(x); }

  press(under = DARK) {
    const { b, o, paint } = this, g = grid(), p = new THREE.Vector3(), n = new THREE.Vector3(), cols: { u: number; low: number; a?: number }[] = [], arcs = o.axles.map(z => [this.z(z + o.arch), this.z(z - o.arch)]);
    const add = (u: number) => { if (!arcs.some(([a, c]) => u > a - 0.004 && u < c + 0.004)) cols.push({ u, low: o.sill }); };
    for (let i = 0; i <= 10; i++) add(A * i / 10); for (let i = 1; i < 16; i++) add(A + (Z - A) * i / 16); for (let i = 0; i <= 10; i++) add(Z + (1 - Z) * i / 10);
    o.axles.forEach((z, k) => { const N = 12; cols.push({ u: arcs[k][0], low: o.sill }); for (let i = 0; i <= N; i++) { const a = i / N * Math.PI, sq = o.square ? 0.62 : 1, c = Math.cos(a), s = Math.sin(a); cols.push({ u: this.z(z + o.arch * Math.sign(c) * Math.abs(c) ** sq), low: Math.max(o.sill, o.r + (o.arch + (o.square ? -0.02 : 0)) * s ** sq), a: k }); } cols.push({ u: arcs[k][1], low: o.sill }); });
    cols.sort((a, c) => a.u - c.u);
    // The two corners of an arch stand in the same place: outside first at its front, last at its back.
    for (let i = 1; i < cols.length; i++) if (Math.abs(cols[i].u - cols[i - 1].u) < 1e-6) { const front = arcs.some(([a]) => Math.abs(cols[i].u - a) < 1e-6), outer = cols[i].a === undefined ? cols[i] : cols[i - 1], inner = outer === cols[i] ? cols[i - 1] : cols[i]; cols[i - 1] = front ? outer : inner; cols[i] = front ? inner : outer; }
    const M = 7, R = 3, rows = M + R + 1; const us = [...new Set(cols.map(c => c.u))];
    this.skin.us = us; const arch = (u: number) => { const z = this.line.point(u)[1], k = arcs.findIndex(([a, c]) => u > a + 1e-6 && u < c - 1e-6); if (k < 0) return o.sill; const s = Math.sqrt(Math.max(0, 1 - Math.min(1, Math.abs(z - o.axles[k]) / o.arch) ** (o.square ? 2 / 0.62 : 2))) ** (o.square ? 0.62 : 1); return Math.max(o.sill, o.r + (o.arch + (o.square ? -0.02 : 0)) * s); };
    this.skin.rows = u => { const yt = this.topAt(this.line.point(u)[1]), y0 = yt - o.round, low = arch(u); return Array.from({ length: rows }, (_, j) => j <= M ? o.sill + (y0 - o.sill) * FOLDS[j] : y0 + o.round * Math.sin((j - M) / R * Math.PI / 2)).map(y => Math.max(low, y)); };
    this.lid.us = us; this.lid.rows = () => [0, 0.25, 0.5, 0.75, 1];
    for (const c of cols) {
      const yt = this.topAt(this.line.point(c.u)[1]), y0 = yt - o.round;
      for (let j = 0; j < rows; j++) { const y = Math.max(c.low, j <= M ? o.sill + (y0 - o.sill) * FOLDS[j] : y0 + o.round * Math.sin((j - M) / R * Math.PI / 2)); this.skin(c.u, y, p); lie(this.skin, c.u, y, o.sill, yt, n); g.pos.push(p.x, p.y, p.z); g.nor.push(n.x, n.y, n.z); }
    }
    weave(g, rows, cols.length, 0);
    const Q = 4, from = g.pos.length / 3, tub = o.tub;
    if (tub) { // The bonnet and the boot, a rim round the opening, and the tub let into it.
      const us = cols.map(c => c.u), ends = tub.z.map(z => this.z(z)); us.push(...ends); us.sort((a, c) => a - c);
      const deck = (list: number[], inner: number) => { const f = g.pos.length / 3; for (const u of list) for (let j = 0; j <= Q; j++) { const w = THREE.MathUtils.clamp(u, 0.004, 0.996); this.lid(u, j / Q, p); if (inner) { this.skin(u, this.topAt(this.line.point(u)[1]), p); p.x += (inner - p.x) * j / Q; n.set(0, 1, 0); } else if (j === 0) n.set(0, 1, 0); else lie(this.lid, w, Math.min(0.96, j / Q), 0, 1, n); if (n.y < 0.2) n.set(0, 1, 0); g.pos.push(p.x, p.y, p.z); g.nor.push(n.x, n.y, n.z); } weave(g, Q + 1, list.length, f); };
      deck(us.filter(u => u <= ends[0]), 0); deck(us.filter(u => u >= ends[0] && u <= ends[1]), tub.x); deck(us.filter(u => u >= ends[1]), 0); b.custom(seal(g), paint, 0, 0, 0);
      const t = grid(), wall = (rows: [number, number, number][][], nn: [number, number, number]) => { const f = t.pos.length / 3; for (const r of rows) for (const v of r) { t.pos.push(...v); t.nor.push(...nn); } weave(t, rows[0].length, rows.length, f); };
      const zs = Array.from({ length: 9 }, (_, i) => tub.z[0] + (tub.z[1] - tub.z[0]) * i / 8); wall(zs.map(z => [[tub.x, this.topAt(z), z], [tub.x, tub.floor, z]]), [-1, 0, 0]); wall([zs[8], zs[0]].map(z => [[0, tub.floor, z], [tub.x, tub.floor, z]]), [0, 1, 0]);
      for (const [z, e] of [[tub.z[0], -1], [tub.z[1], 1]]) { const xs = [0, 0.25, 0.5, 0.75, 1].map(k => k * tub.x), rows = xs.map(x => [[x, tub.floor, z], [x, this.over(x, z) + 0.002, z]] as [number, number, number][]); wall(e > 0 ? rows : rows.reverse(), [0, 0, e]); }
      b.custom(seal(t), tub.color, 0, 0, 0, { k: 'plain' });
    } else { for (const c of cols) { const u = THREE.MathUtils.clamp(c.u, 0.004, 0.996); for (let j = 0; j <= Q; j++) { this.lid(c.u, j / Q, p); if (j === 0) n.set(0, 1, 0).addScaledVector(lie(this.skin, u, this.topAt(this.line.point(u)[1]), o.sill, 9, new THREE.Vector3()), 0.0); else lie(this.lid, u, Math.min(0.96, j / Q), 0, 1, n); if (n.y < 0.2) n.set(0, 1, 0); g.pos.push(p.x, p.y, p.z); g.nor.push(n.x, n.y, n.z); } }
    weave(g, Q + 1, cols.length, from); b.custom(seal(g), paint, 0, 0, 0); }
    // The turned edge of each arch, the dark liner behind it, and the skirt under the sills.
    const lip = grid(), well = grid(), deep = 0.36;
    o.axles.forEach((_, k) => {
      const arc = cols.filter(c => c.a === k), l0 = lip.pos.length / 3, w0 = well.pos.length / 3, xIn = o.plan.hw - deep; const edge = [{ u: arc[0].u, low: o.sill }, ...arc, { u: arc[arc.length - 1].u, low: o.sill }];
      for (const c of edge) { this.skin(c.u, c.low, p); const z = this.o.axles[k], ny = o.r - p.y, nz = z - p.z, l = Math.hypot(ny, nz); for (const x of [p.x, p.x - 0.035]) { lip.pos.push(x, p.y, p.z); lip.nor.push(0, ny / l, nz / l); } for (const x of [p.x - 0.03, xIn]) { well.pos.push(x, p.y, p.z); well.nor.push(0, ny / l, nz / l); } }
      weave(lip, 2, edge.length, l0); weave(well, 2, edge.length, w0);
      const c0 = well.pos.length / 3; well.pos.push(xIn, o.r, o.axles[k]); well.nor.push(1, 0, 0); for (const c of edge) { this.skin(c.u, c.low, p); well.pos.push(xIn, p.y, p.z); well.nor.push(1, 0, 0); } for (let i = 0; i < edge.length - 1; i++) well.idx.push(c0, c0 + 2 + i, c0 + 1 + i);
    });
    for (const w of [lip, well]) for (let i = 0; i < w.idx.length; i += 3) if (w === lip || w.nor[w.idx[i] * 3] === 0) { /* seen from the wheel */ const t = w.idx[i + 1]; w.idx[i + 1] = w.idx[i + 2]; w.idx[i + 2] = t; }
    b.custom(seal(lip), shade(paint, -0.25), 0, 0, 0); b.custom(seal(well), 0x0c0d10, 0, 0, 0, { k: 'plain' });
    const hem = grid(), drop = o.skirt ?? 0.06; for (const c of cols) { this.skin(c.u, o.sill, p); lie(this.skin, c.u, o.sill, o.sill, 9, n); const hole = c.a !== undefined; for (const [y, i] of [[-drop, 0.05], [0.004, 0.012]]) { hem.pos.push(p.x - n.x * i, o.sill + (hole ? 0.004 : y), p.z - n.z * i); hem.nor.push(n.x, n.y, n.z); } }
    weave(hem, 2, cols.length, 0); b.custom(seal(hem), under, 0, 0, 0);
// The floor keeps inside the skin wherever the plan narrows, so no corner of it shows below the bumpers.
    const [f, r] = [o.axles[o.axles.length - 1], o.axles[0]], far = (z: number) => this.skin(this.z(z), o.sill, p).x, end = (u: number) => this.skin(u, o.sill, p).z, mid = Math.min(far(f - o.arch - 0.02), far(r + o.arch + 0.02), o.plan.hw) - 0.075;
    // Under each foot of an arch the skirt turns in and closes against the floor.
    for (const [a, e] of [[f, -1], [r, 1]]) { const z = a + e * (o.arch + 0.004); b.box(2 * (far(z) - 0.03), drop + 0.004, 0.05, under, 0, o.sill - drop, z + e * 0.025); }
    if (f > r) b.box(2 * mid, 0.1, f - r - 2 * o.arch - 0.03, DARK, 0, o.sill - drop + 0.012, (f + r) / 2);
    const wf = Math.min(o.plan.hw - deep, 0.5), z1 = end(this.nose(wf)) - 0.1, z0 = end(this.tail(wf)) + 0.1; b.box(2 * wf, 0.14, z1 - z0, DARK, 0, o.sill - drop + 0.02, (z0 + z1) / 2);
  }
}

/** The cabin: one skin again, from the foot of the screen up into the roof. `v` is 0 at the waist and 1 at the roof. */
export class CarCabin {
  private low: Outline; private high: Outline; private yf: (z: number) => number;
  constructor(readonly b: Builder, readonly paint: number, readonly c: Cabin, readonly waist: (x: number, z: number) => number) {
    b.cabin ??= this;
    const [bf, br] = c.bow ?? [0.3, 0.26], n = c.corner ?? 3.6;
    this.low = new Outline({ hw: c.wb, front: c.foot[0], rear: c.foot[1], lf: bf, lr: br, nf: n, nr: n }); this.high = new Outline({ hw: c.wr, front: c.roof[0], rear: c.roof[1], lf: bf * 0.72, lr: br * 0.8, nf: n, nr: n });
    const m = (c.roof[0] + c.roof[1]) / 2, [a, r] = c.fall ?? [0.035, 0.05]; this.yf = z => c.y - (z > m ? a * ((z - m) / (c.roof[0] - m)) ** 2 : r * ((z - m) / (c.roof[1] - m)) ** 2);
  }
  private foot = (u: number) => { const [x, z] = this.low.point(u); return this.waist(x, z) - (this.c.sink ?? 0.025); };
  skin: Skin = (u, k, out) => {
    const { c } = this, a = this.low.point(u), h = this.high.point(u), [nx, nz] = this.high.facing(u), r = c.round ?? 0.07, y1 = this.yf(h[1] - nz * r * 0.5), y0 = this.foot(u), y = y0 + (y1 - y0) * k, d = (y - y1 + r) / r;
    const into = (d > 0 ? r * (1 - Math.sqrt(Math.max(0, 1 - Math.min(1, d) ** 2))) : 0) - (c.bulge ?? 0.035) * 4 * k * (1 - k) - r * 0.5 * k; return out.set(Math.max(0, a[0] + (h[0] - a[0]) * k - nx * into), y, a[1] + (h[1] - a[1]) * k - nz * into);
  };
  lid: Skin = (u, q, out) => { this.skin(u, 1, out); const x = out.x; out.x = x * (1 - q); out.y += (this.c.crown ?? 0.05) * (1 - (1 - q) ** 2) ** 1.2 * (1 - Math.min(1, Math.abs((2 * out.z - this.c.roof[0] - this.c.roof[1]) / (this.c.roof[0] - this.c.roof[1]))) ** 2) ** 1.5; return out; };
  z(z: number) { return this.low.z(z); } nose(x: number) { return this.low.nose(x); } tail(x: number) { return this.low.tail(x); }
  /** Where along the glass the edge of the roof is `z`. */
  roofZ(z: number) { return this.high.z(z); }
  /** `open` leaves the top off, and lines the side from that height upwards on its inner face. */
  press(roof = this.paint, open?: { from: number; color: number }) {
    const { b, paint } = this, us: number[] = []; for (let i = 0; i <= 15; i++) us.push(A * i / 15); for (let i = 1; i < 20; i++) us.push(A + (Z - A) * i / 20); for (let i = 0; i <= 15; i++) us.push(Z + (1 - Z) * i / 15);
    const p = new THREE.Vector3(), n = new THREE.Vector3(), g = grid(), t = grid(), r = this.c.round ?? 0.07, tall = this.c.y - this.waist(0, (this.c.foot[0] + this.c.foot[1]) / 2), k0 = 1 - r / tall, ks = [0, k0 * 0.167, k0 * 0.333, k0 * 0.5, k0 * 0.667, k0 * 0.833, k0, ...[1, 2, 3, 4].map(i => k0 + (1 - k0) * Math.sin(i / 4 * Math.PI / 2))];
    this.skin.us = us; this.skin.rows = () => ks; this.lid.us = us; this.lid.rows = () => [0, 0.25, 0.5, 0.75, 1]; const top = grid();
    for (const [h, list] of [[g, ks.slice(0, 7)], [top, ks.slice(6)]] as const) { for (const u of us) for (const k of list) { this.skin(u, k, p); lie(this.skin, u, k, 0, 1, n); h.pos.push(p.x, p.y, p.z); h.nor.push(n.x, n.y, n.z); } weave(h, list.length, us.length, 0); }
    b.custom(seal(g), paint, 0, 0, 0); b.custom(seal(top), roof, 0, 0, 0);
    if (open) {
      const c = grid(), rim = grid(); for (const u of us) { [open.from, 1].forEach((k, j) => { this.skin(u, k, p); lie(this.skin, u, Math.min(k, 0.9), 0, 1, n); if (!j) rim.pos.push(p.x, p.y, p.z); p.addScaledVector(n, -0.05); c.pos.push(p.x, p.y, p.z); c.nor.push(-n.x, -n.y, -n.z); }); }
      rim.pos.length = 0; for (const u of us) { this.skin(u, 1, p); lie(this.skin, u, 0.9, 0, 1, n); n.y = 0; rim.pos.push(p.x + n.x * 0.008, p.y, p.z + n.z * 0.008, p.x - n.x * 0.06, p.y, p.z - n.z * 0.06); rim.nor.push(0, 1, 0, 0, 1, 0); }
      weave(c, 2, us.length, 0); for (let i = 0; i < c.idx.length; i += 3) { const s = c.idx[i + 1]; c.idx[i + 1] = c.idx[i + 2]; c.idx[i + 2] = s; } weave(rim, 2, us.length, 0); b.custom(seal(c), open.color, 0, 0, 0); b.custom(seal(rim), shade(paint, -0.3), 0, 0, 0); return;
    }
    const Q = 4; for (const u of us) { const w = THREE.MathUtils.clamp(u, 0.006, 0.994); for (let j = 0; j <= Q; j++) { this.lid(u, j / Q, p); if (j) lie(this.lid, w, Math.min(0.95, j / Q), 0, 1, n); else n.set(0, 1, 0); if (n.y < 0.2) n.set(0, 1, 0); t.pos.push(p.x, p.y, p.z); t.nor.push(n.x, n.y, n.z); } }
    weave(t, Q + 1, us.length, 0); b.custom(seal(t), roof, 0, 0, 0);
  }
}

/** How high the corners of the metal stand at `u`, between one upright row of them and the next. */
function heights(f: Skin, u: number): number[] {
  const l = f.us!; let i = 1; while (i < l.length - 1 && l[i] < u) i++; const w = l[i] - l[i - 1], s = w > 1e-7 ? THREE.MathUtils.clamp((u - l[i - 1]) / w, 0, 1) : 0, a = f.rows!(l[i - 1]), c = f.rows!(l[i]); return a.map((q, n) => q + (c[n] - q) * s);
}
/** The place on the flat facets the metal is really made of, which is where anything lying on it has to lie. */
function on(f: Skin, u: number, v: number, out: THREE.Vector3): THREE.Vector3 {
  if (!f.us || !f.rows) return f(u, v, out);
  const cell = (l: number[], x: number): [number, number, number] => { let i = 1; while (i < l.length - 1 && l[i] < x) i++; const w = l[i] - l[i - 1]; return [i - 1, i, w > 1e-7 ? (x - l[i - 1]) / w : 0]; };
  const [i, j, s] = cell(f.us, u), a = f.us[i], c = f.us[j], ra = f.rows(a), rc = f.rows(c), [k, l, t] = cell(ra.map((q, n) => q + (rc[n] - q) * s), v);
  if (s < -1e-6 || s > 1 + 1e-6 || t < 0 || t > 1) return f(u, v, out);
  const P = [f(a, ra[k], new THREE.Vector3()), f(c, rc[k], new THREE.Vector3()), f(a, ra[l], new THREE.Vector3()), f(c, rc[l], new THREE.Vector3())];
  return s > t ? out.copy(P[0]).multiplyScalar(1 - s).addScaledVector(P[1], s - t).addScaledVector(P[3], t) : out.copy(P[0]).multiplyScalar(1 - t).addScaledVector(P[2], t - s).addScaledVector(P[3], s);
}

/** Something turned on a lathe round the axle: [radius, how far out]. */
function turned(p: P2[], seg: number): Grid {
  const g = grid(), t = p.map((_, i) => { const a = p[Math.max(0, i - 1)], c = p[Math.min(p.length - 1, i + 1)], r = c[0] - a[0], d = c[1] - a[1], l = Math.hypot(r, d) || 1; return [-d / l, r / l]; });
  for (let i = 0; i <= seg; i++) { const a = -i / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); p.forEach(([r, d], j) => { g.pos.push(d, r * c, r * s); g.nor.push(t[j][1], t[j][0] * c, t[j][0] * s); }); }
  weave(g, p.length, seg + 1, 0); return g;
}
export type Rim = 'split' | 'fan' | 'arms' | 'steel' | 'cap' | 'wire' | 'turbine';
/** Four road wheels with round-shouldered tyres; their faces stand at `face` from the middle of the car. */
export function roadWheels(b: Builder, face: number, axles: number[], rs: number | number[], wide: number, rim: Rim, tone = 0xc9ced1, paint = 0x15171b) {
  axles.forEach((z, i) => {
    const R = typeof rs === 'number' ? rs : rs[i], low = rim === 'steel' || rim === 'cap' || rim === 'wire', K = R * (low ? 0.64 : 0.69), seg = 36, L = R - K;
    for (const s of [-1, 1]) b.wheel(s * (face - wide / 2), z, R, () => {
      const put = (g: Grid, c: number, k?: Kind) => { const geo = seal(g, false); if (s < 0) { const p = geo.attributes.position, n = geo.attributes.normal; for (let j = 0; j < p.count; j++) { p.setX(j, -p.getX(j)); n.setX(j, -n.getX(j)); } const x = geo.index!; for (let j = 0; j < x.count; j += 3) { const q = x.getX(j + 1); x.setX(j + 1, x.getX(j + 2)); x.setX(j + 2, q); } } b.custom(geo, c, s * face, R, z, k ? { k } : undefined); };
      // The tyre: a bead that grips the rim, a bulging wall with a raised ring round it, a shoulder, and a tread with three grooves.
      put(turned([[K, -0.02], [K + 0.008, -0.006], [K + L * 0.16, -0.001], [K + L * 0.2, -0.006], [K + L * 0.45, 0.003], [K + L * 0.62, 0.002], [K + L * 0.64, 0.006], [K + L * 0.7, 0.005], [K + L * 0.72, 0], [K + L * 0.88, -0.012], [R - 0.004, -0.03], [R, -0.046]], seg), 0x24262a, 'rubber');
      const mid = -wide / 2, half = wide / 2 - 0.046, tread: P2[] = [[R, -0.046]]; for (const w of [0.5, 0, -0.5]) tread.push([R, mid + half * w + 0.008], [R - 0.011, mid + half * w + 0.006], [R - 0.011, mid + half * w - 0.006], [R, mid + half * w - 0.008]); tread.push([R, 0.046 - wide], [R - 0.02, 0.012 - wide], [K, -wide]); put(turned(tread, seg), DARK, 'rubber');
      put(turned([[K, 0.03 - wide], [K * 0.3, 0.012 - wide], [0, 0.012 - wide]], seg), 0x15171b, 'plain');
      const back = -0.1, spoke = (a: number, r0: number, r1: number, w0: number, w1: number, d0: number, d1: number, c: number, thick = 0.03, skew = 0) => {
        const g = grid(), co = Math.cos(a), si = Math.sin(a), q = (r: number, w: number, d: number): [number, number, number] => [d, r * co - w * si, r * si + w * co], st = [0, 0.5, 1].map(t => ({ r: r0 + (r1 - r0) * t, w: w0 + (w1 - w0) * t, d: d0 + (d1 - d0) * t + 0.012 * 4 * t * (1 - t), o: skew * t }));
        const strip = (rows: [number, number, number][][], n: [number, number, number]) => { const f = g.pos.length / 3; for (const r of rows) for (const v of r) { g.pos.push(...v); g.nor.push(...n); } weave(g, 2, rows.length, f); };
        strip(st.map(o => [q(o.r, o.o - o.w, o.d), q(o.r, o.o + o.w, o.d)]), [1, 0, 0]); strip(st.map(o => [q(o.r, o.o + o.w, o.d), q(o.r, o.o + o.w * 1.15, o.d - thick)]), [0.45, -si * 0.9, co * 0.9]); strip(st.map(o => [q(o.r, o.o - o.w * 1.15, o.d - thick), q(o.r, o.o - o.w, o.d)]), [0.45, si * 0.9, -co * 0.9]);
        put(g, c, 'chrome');
      };
      const ring = Math.PI * 2;
      if (rim === 'cap') {
        put(turned([[K, -0.018], [K + (R - K) * 0.42, 0.0065]], seg), 0xf5efe0, 'plain'); put(turned([[0, -0.018], [K * 0.5, -0.02], [K * 0.8, -0.03], [K * 0.93, -0.012], [K, -0.006], [K + 0.008, -0.022]], seg), paint);
        put(turned([[0, 0.012], [K * 0.2, 0.01], [K * 0.42, 0.0], [K * 0.56, -0.014], [K * 0.6, -0.028]], 20), 0xd8d1be, 'chrome');
      } else if (rim === 'steel') {
        put(turned([[0, -0.03], [K * 0.34, -0.028], [K * 0.62, -0.012], [K * 0.8, -0.034], [K * 0.93, -0.02], [K, -0.002], [K + 0.008, -0.02]], seg), tone);
        for (let k = 0; k < 8; k++) { const a = k / 8 * ring, x = turned([[0, 0], [K * 0.085, 0]], 8); for (let j = 0; j < x.pos.length; j += 3) { x.pos[j] -= 0.012; x.pos[j + 1] += Math.cos(a) * K * 0.66; x.pos[j + 2] += Math.sin(a) * K * 0.66; } put(x, 0x0c0d10, 'plain'); }
        put(turned([[0, 0.02], [K * 0.2, 0.016], [K * 0.26, -0.004], [K * 0.27, -0.03]], 18), DARK); for (let k = 0; k < 5; k++) { const a = k / 5 * ring + 0.3, x = turned([[0, 0.01], [K * 0.035, 0.008], [K * 0.045, -0.01]], 6); for (let j = 0; j < x.pos.length; j += 3) { x.pos[j] -= 0.026; x.pos[j + 1] += Math.cos(a) * K * 0.42; x.pos[j + 2] += Math.sin(a) * K * 0.42; } put(x, 0xd8d1be, 'chrome'); }
      } else {
        put(turned([[0, back], [K * 0.94, back]], seg), 0x0c0d10, 'plain'); put(turned([[K * 0.93, back], [K * 0.95, -0.03], [K * 0.96, -0.014]], seg), shade(tone, -0.45), 'chrome'); put(turned([[K * 0.955, -0.016], [K * 0.99, -0.002], [K * 1.02, -0.004], [K * 1.03, -0.022]], seg), tone, 'chrome');
        put(turned([[K * 0.2, back + 0.012], [K * 0.66, back + 0.012]], 30), 0x9a9fa3, 'steel'); // A brake disc, and the caliper that grips it at the back.
        { const g = grid(), a0 = Math.PI * 0.4, rows = 7; for (let i = 0; i < rows; i++) { const a = a0 + i / (rows - 1) * 0.6, c = Math.cos(a), q = -Math.sin(a); for (const [r, d] of [[K * 0.56, back + 0.014], [K * 0.58, back + 0.035], [K * 0.76, back + 0.035], [K * 0.78, back + 0.014]]) { g.pos.push(d, r * c, r * q); g.nor.push(1, 0, 0); } } weave(g, 4, rows, 0); put(g, rim === 'fan' || rim === 'arms' ? 0x8a2427 : 0x3a3d42, 'paint'); }
        if (rim === 'split') for (let k = 0; k < 5; k++) for (const e of [-1, 1]) spoke(k / 5 * ring + e * 0.12, K * 0.12, K * 0.97, 0.013, 0.012, -0.03, -0.016, tone, 0.035, e * 0.03);
        if (rim === 'fan') for (let k = 0; k < 10; k++) for (const e of [-1, 1]) spoke(k / 10 * ring, K * 0.14, K * 0.97, 0.009, 0.007, -0.034, -0.014, e > 0 ? tone : shade(tone, -0.12), 0.03, e * 0.026);
        if (rim === 'arms') for (let k = 0; k < 5; k++) spoke(k / 5 * ring, K * 0.1, K * 0.97, 0.028, 0.045, -0.026, -0.014, tone, 0.045);
        if (rim === 'turbine') for (let k = 0; k < 14; k++) spoke(k / 14 * ring, K * 0.2, K * 0.97, 0.012, 0.02, -0.024, -0.014, tone, 0.03, 0.02);
        if (rim === 'wire') for (let k = 0; k < 20; k++) spoke(k / 20 * ring, K * 0.14, K * 0.95, 0.004, 0.004, -0.0 - 0.03 * (k % 2), -0.03, tone, 0.006, k % 4 < 2 ? 0.05 : -0.05);
        put(turned([[0, 0.002], [K * 0.1, 0], [K * 0.155, -0.012], [K * 0.18, -0.05]], 16), rim === 'wire' ? 0xd8d1be : tone, 'chrome'); if (rim !== 'wire') put(turned([[0, 0.006], [K * 0.075, 0.005], [K * 0.085, 0]], 14), paint);
      }
    });
  });
}

/** Black that is sprayed and polished, for lamp housings, pillars and grilles. */
const GLOSS = 0x111318, CHROME = 0xd8d1be, WHITE = LAMP.head, SHOW: Finish = { k: 'coat' };
export { GLOSS };
const flat = (v: number) => () => v, ramp = (a: number, b: number) => (t: number) => a + (b - a) * t;
export interface Panes {
  /** Side windows from the front, each from one place at the waist to another (z), and how high they reach at their front and back edges (0 to 1). */
  side: { z: P2; hi?: P2; lo?: P2 }[]; /** The dark band they stand in, if it is longer than they are. */ band?: P2;
  lo?: number; hi?: number; trim?: number | null; /** How far the screens keep from the pillars. */ post?: number; back?: boolean; frame?: number; backLo?: number;
}
const SEAT = 0x0b0c0e, REST = SEAT, DASH = 0x07080a;
/** What shows through the screens, as dark shapes in a dim cabin: two seats with their headrests, the wheel in front of the driver, and the mirror. */
export function aboard(b: Builder, g: CarCabin, out: number, hi: number, back: P2 | null = null) {
  const R: P2 = [0, 1], put = (u0: number, u1: number, v0: number, v1: number, c: number, soft = 0.3, one?: true | -1) => panel(b, g.skin, u0, u1, flat(v0), flat(v1), out, c, { k: 'window', nu: 6, nv: 4, soft, deep: 0.001, range: R, one }), h = (t: number) => 0.07 + (hi - 0.07) * t;
  const m = Math.min(0.37, g.c.wr * 0.5); put(g.nose(m - 0.17), g.nose(m + 0.17), h(0.06), h(0.56), SEAT, 0.3); put(g.nose(m - 0.095), g.nose(m + 0.095), h(0.53), h(0.74), REST, 0.3);
  put(0, g.nose(g.c.wb - 0.16), h(0.0), h(0.13), DASH, 0.12); put(0, g.nose(0.1), h(0.86), h(0.965), DASH, 0.2);
  const ring: P2[] = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; ring.push([g.nose(m + Math.cos(a) * 0.15), h(0.1 + Math.sin(a) * 0.27)]); } line(b, g.skin, ring, 0.02, out + 0.004, DASH, { k: 'window', range: R, one: true });
  if (back) { const v = (t: number) => back[0] + (back[1] - back[0]) * t; put(g.tail(m + 0.2), g.tail(m - 0.2), v(0.04), v(0.42), SEAT, 0.2); put(g.tail(m + 0.1), g.tail(m - 0.1), v(0.39), v(0.6), REST, 0.3); }
}
/** One seat from the side, near the back edge of its window. */
export function seated(b: Builder, g: CarCabin, z0: number, z1: number, lo: number, hi: number, out: number) {
  const l = z0 - z1; if (l < 0.5) return; const z = z1 + Math.min(0.3, l * 0.34), h = (t: number) => lo + (hi - lo) * t, R: P2 = [0, 1];
  panel(b, g.skin, g.z(z + 0.12), g.z(z - 0.1), flat(h(0.03)), flat(h(0.54)), out, SEAT, { k: 'window', nu: 5, nv: 4, soft: 0.3, deep: 0.001, range: R }); panel(b, g.skin, g.z(z + 0.06), g.z(z - 0.085), flat(h(0.5)), flat(h(0.74)), out + 0.002, REST, { k: 'window', nu: 5, nv: 3, soft: 0.34, deep: 0.001, range: R });
}
/** Glass all round, flush with its frames. */
export function glaze(b: Builder, g: CarCabin, o: Panes) {
  const lo = o.lo ?? 0.07, hi = o.hi ?? 0.85, frame = o.frame ?? GLOSS, post = o.post ?? 0.055, R: P2 = [0, 1];
  const uf = g.nose(g.c.wb - post), ur = g.tail(g.c.wb - post);
  panel(b, g.skin, 0, uf, flat(0.02), flat(0.94), 0.005, frame, { ...SHOW, nu: 6, nv: 3, range: R }); panel(b, g.skin, 0, uf - 0.012, flat(0.07), flat(0.895), 0.02, 0x455c67, { to: 0x9ab6c0, nu: 6, nv: 3, range: R });
  aboard(b, g, 0.0265, 0.895, o.back !== false ? [o.backLo ?? 0.09, 0.87] : null);
  if (o.back !== false) { const l = o.backLo ?? 0.09; panel(b, g.skin, ur, 1, flat(l - 0.05), flat(0.92), 0.005, frame, { ...SHOW, nu: 6, nv: 3, range: R }); panel(b, g.skin, ur + 0.012, 1, flat(l), flat(0.87), 0.02, 0x394c56, { to: 0x718c97, nu: 6, nv: 3, range: R }); }
  const w = o.side, first = w[0], last = w[w.length - 1], a = g.z(o.band?.[0] ?? first.z[0]) - 0.006, c = g.z(o.band?.[1] ?? last.z[1]) + 0.006, H = last.hi ?? [hi, hi], L = last.lo ?? [lo, lo], at = (g.z(last.z[0]) - a) / (c - a), up = (t: number) => t < at ? hi + 0.035 : hi + 0.035 + (H[1] - H[0]) * (t - at) / (1 - at), dn = (t: number) => t < at ? lo - 0.035 : lo - 0.035 + (L[1] - L[0]) * (t - at) / (1 - at);
  panel(b, g.skin, a, c, dn, up, 0.0105, frame, { ...SHOW, nu: 8, fine: 20, range: R });
  for (const p of w) { const h = p.hi ?? [hi, hi], l = p.lo ?? [lo, lo]; panel(b, g.skin, g.z(p.z[0]) + 0.004, g.z(p.z[1]) - 0.004, ramp(l[0], l[1]), ramp(h[0], h[1]), 0.017, 0x30424e, { to: 0x7593a0, nu: 4, nv: 3, soft: 0.045, fine: 6, range: R }); seated(b, g, p.z[0], p.z[1], Math.max(...l), Math.min(...h), 0.0235); }
  if (o.trim !== null) { const T = o.trim ?? CHROME, n = 8, up1: P2[] = [], dn1: P2[] = []; for (let i = 0; i <= n; i++) { const t = i / n, u = a + (c - a) * t; up1.push([u, up(t) + 0.004]); dn1.push([u, dn(t) - 0.004]); } line(b, g.skin, up1, 0.016, 0.0185, T, { range: R }); line(b, g.skin, dn1, 0.02, 0.0185, T, { range: R }); line(b, g.skin, [dn1[n], up1[n]], 0.016, 0.0185, T, { range: R }); }
}
/** A stripe of paint along the car between two distances from the middle, following every facet of the lid it lies on. */
export function stripe(b: Builder, f: Skin, from: number, to: number, x0: number, x1: number, color: number) {
  const g = grid(), p = new THREE.Vector3(), rim = new THREE.Vector3(), us = [from, ...f.us!.filter(u => u > from + 1e-4 && u < to - 1e-4), to], across = [0, 1, 2, 3, 4];
  for (const u of us) { on(f, u, 0, rim); for (const k of across) { on(f, u, THREE.MathUtils.clamp(1 - (x1 + (x0 - x1) * k / 4) / Math.max(x1, rim.x), 0, 1), p); g.pos.push(p.x, p.y + 0.007, p.z); g.nor.push(0, 1, 0); } }
  const n = us.length; for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1) * 15 + 6, c = Math.min(n - 1, i + 1) * 15 + 6, dy = g.pos[c + 1] - g.pos[a + 1], dz = g.pos[c + 2] - g.pos[a + 2], l = Math.hypot(dy, dz) || 1; for (const k of across) { g.nor[(i * 5 + k) * 3 + 1] = Math.abs(dz) / l; g.nor[(i * 5 + k) * 3 + 2] = -dy * Math.sign(dz) / l; } }
  weave(g, across.length, n, 0); b.custom(seal(g), color, 0, 0, 0);
}
/** The gaps round doors on a flank: each a list of [z, y]. */
export function gaps(b: Builder, car: CarBody, lines: P2[][], color = 0x0c0d10, wide = 0.009) { for (const l of lines) line(b, car.skin, l.map(([z, y]) => [car.z(z), y] as P2), wide, 0.0032, color, { k: 'plain', range: [car.o.sill, 9] }); }
/** A door: its two edges and its foot, and optionally its handle. `z0` is the front. */
export function door(b: Builder, car: CarBody, z0: number, z1: number, low: number, handle?: { y: number; c?: number; flush?: boolean }, top = car.shoulder((z0 + z1) / 2) - 0.03) {
  gaps(b, car, [[[z0, top], [z0, low + 0.05], [z0 - 0.05, low], [z1 + 0.05, low], [z1, low + 0.05], [z1, top]]]);
  if (!handle) return; const { y, c = CHROME } = handle, a = car.z(z1 + 0.27), e = car.z(z1 + 0.07), R: P2 = [car.o.sill, 9];
  panel(b, car.skin, a + (e - a) * 0.12, e - (e - a) * 0.12, flat(y - 0.03), flat(y + 0.022), 0.002, 0x15171b, { k: 'plain', nu: 4, nv: 2, soft: 0.3, deep: 0.004, range: R });
  line(b, car.skin, [[a, y + 0.004], [a + (e - a) * 0.25, y + 0.008], [e, y + 0.004]], 0.026, handle.flush ? 0.01 : 0.026, c, { step: 0.05, range: R });
}
/** Shaped door mirrors on a short foot, their glass looking back. */
export function wingMirrors(b: Builder, x: number, y: number, z: number, c: number, size = 1, foot = GLOSS) {
  const make = (r: number, back: number) => { const g = new THREE.SphereGeometry(r, 16, 10); g.deleteAttribute('uv'); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { let X = p.getX(i) / r, Y = p.getY(i) / r, Z = p.getZ(i) / r; const q = (v: number, n: number) => Math.sign(v) * Math.abs(v) ** n; X = q(X, 0.72); Y = q(Y, 0.72); Z = Z < 0 ? Math.max(Z, -0.16) : Z * (0.75 - 0.2 * X); p.setXYZ(i, X * 0.106 * size, Y * 0.06 * size * (1 - 0.2 * X), Z * 0.105 * size + back); } g.computeVertexNormals(); return g; };
  for (const s of [-1, 1]) {
    const g = make(1, 0); if (s < 0) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, -p.getX(i)); const ix = g.index!; for (let i = 0; i < ix.count; i += 3) { const t = ix.getX(i + 1); ix.setX(i + 1, ix.getX(i + 2)); ix.setX(i + 2, t); } g.computeVertexNormals(); }
    b.custom(g, c, s * (x + 0.12 * size), y, z); b.box(0.176 * size, 0.088 * size, 0.008, 0xbad5db, s * (x + 0.12 * size), y - 0.044 * size, z - 0.019 * size, { r: 0.003, k: 'chrome' });
    b.box(0.13 * size, 0.028, 0.07 * size, foot, s * (x + 0.01), y - 0.076 * size, z + 0.01, { r: 0.012, rz: s * 0.25, k: 'coat' });
  }
}
/** Number plate in a shallow frame. */
export function tag(b: Builder, y: number, z: number, lean = 0) { const e = Math.sign(z); b.box(0.46, 0.125, 0.02, 0x15171b, 0, y - 0.0625, z, { r: 0.008, rx: lean }); b.box(0.43, 0.098, 0.012, 0xf3f4f1, 0, y - 0.049, z + e * 0.008, { r: 0.005, rx: lean, k: 'plain' }); for (const x of [-0.165, -0.115, -0.045, 0.005, 0.055, 0.125, 0.175]) b.box(0.032, 0.056, 0.006, 0x2b2e36, x, y - 0.028, z + e * 0.013, { rx: lean, k: 'plain' }); }
/** A clear lens with a bright heart in a dark cup, set into a panel at a place on the skin. */
export function eye(b: Builder, f: Skin, u: number, v: number, r: number, range: P2, color = WHITE, ring: number | null = CHROME) {
  const p = f(u, v, new THREE.Vector3()), n = lie(f, u, v, range[0], range[1], new THREE.Vector3()); n.y *= 0.3; n.x *= 0.5; n.normalize(); const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n));
  for (const s of [-1, 1]) { const q = p.clone().addScaledVector(n, 0.004), ry = e.y * s, rx = e.x, rz = e.z * s; if (ring !== null) b.torus(r, r * 0.11, ring, s * q.x, q.y, q.z, { rx, ry, rz, seg: 18, rings: 5 }); if (r > 0.055 && color === WHITE) { b.sphere(r * 0.97, LAMP.bowl, s * q.x, q.y, q.z, { rx, ry, rz, sz: 0.16, seg: 18, rings: 6 }); const w = q.clone().addScaledVector(n, r * 0.1); b.sphere(r * 0.6, color, s * w.x, w.y, w.z, { rx, ry, rz, sz: 0.36, seg: 14, rings: 6 }); } else b.sphere(r * 0.96, color, s * q.x, q.y, q.z, { rx, ry, rz, sz: 0.34, seg: 18, rings: 6 }); }
}
