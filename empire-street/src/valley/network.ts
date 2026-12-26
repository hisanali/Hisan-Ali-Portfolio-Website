// The one connected network of roads and paths. It is built once from `plan.ts` and is the only
// source of truth for where anybody can drive, cycle or walk: terrain grading, meshes, collision,
// traffic lanes, directions and the map all read it. No rendering code lives here.
//
// Conventions: x runs east and z south. Along an edge, `s` is the distance from its start and
// `lat` the distance to the right of the centre line. Traffic keeps left, as in the original city.

import {
  NODES, PATHS, PATH_NODES, RIVER, ROADS, SPECS,
  type BridgeStyle, type PathEnd, type RoadKind, type RoadSpec,
} from './plan';

export const KERB = 0.12;
export const STEP = 2;
const CELL = 8;

export interface Frame { x: number; y: number; z: number; tx: number; tz: number }
export interface Edge {
  index: number; key: string; name: string; kind: RoadKind; spec: RoadSpec;
  a: string; b: string;
  /** Evenly spaced samples, `step` apart. */
  x: Float32Array; y: Float32Array; z: Float32Array; tx: Float32Array; tz: Float32Array;
  n: number; step: number; length: number;
  /** Drivable half width, and the outer edge of the pavement on each side. */
  hw: number; left: number; right: number;
  /** Where the ribbon starts and stops; junctions cover the rest. */
  t0: number; t1: number;
  /** The part carried on a bridge. */
  span?: { s0: number; s1: number; style: BridgeStyle };
  foot: boolean;
}

export interface Arm { edge: Edge; atStart: boolean; ux: number; uz: number; angle: number }
export interface Junction {
  id: string; name: string; x: number; y: number; z: number; foot: boolean; arms: Arm[];
  /** Outlines, clockwise from above: the carriageway and the pavement's outer edge. */
  /** Where the plan puts it, which every arm's centreline runs to. */
  node: [number, number];
  kerb: number[]; outer: number[];
  /** No corner of it lies farther from the middle than this. */
  reach: number;
  /** Matching corner curves, one for each gap between neighbouring arms. */
  corners: { kerb: number[]; outer: number[] }[];
  radius: number;
}

/** Points that a centripetal Catmull-Rom spline visits, sampled at even distances. */
function spline(points: [number, number][], before: [number, number], after: [number, number]) {
  const p = [before, ...points, after];
  const dense: [number, number][] = [];
  const knots: number[] = [0];
  let total = 0;
  for (let i = 1; i < p.length - 2; i++) {
    const [p0, p1, p2, p3] = [p[i - 1], p[i], p[i + 1], p[i + 2]];
    const gap = (a: number[], b: number[]) => Math.max(1e-3, Math.sqrt(Math.hypot(a[0] - b[0], a[1] - b[1])));
    const t1 = gap(p0, p1), t2 = t1 + gap(p1, p2), t3 = t2 + gap(p2, p3);
    const count = Math.max(8, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 0.3));
    for (let k = i === 1 ? 0 : 1; k <= count; k++) {
      const t = t1 + (t2 - t1) * k / count;
      const at = (c: 0 | 1) => {
        const a1 = ((t1 - t) * p0[c] + t * p1[c]) / t1;
        const a2 = ((t2 - t) * p1[c] + (t - t1) * p2[c]) / (t2 - t1);
        const a3 = ((t3 - t) * p2[c] + (t - t2) * p3[c]) / (t3 - t2);
        const b1 = ((t2 - t) * a1 + t * a2) / t2;
        const b2 = ((t3 - t) * a2 + (t - t1) * a3) / (t3 - t1);
        return ((t2 - t) * b1 + (t - t1) * b2) / (t2 - t1);
      };
      const q: [number, number] = [at(0), at(1)];
      const last = dense[dense.length - 1];
      if (last) total += Math.hypot(q[0] - last[0], q[1] - last[1]);
      dense.push(q);
    }
    knots.push(total);
  }
  const n = Math.max(2, Math.round(total / STEP) + 1), step = total / (n - 1);
  const x = new Float32Array(n), z = new Float32Array(n);
  let walked = 0, j = 0;
  for (let i = 0; i < n; i++) {
    const want = i * step;
    while (j < dense.length - 2) {
      const d = Math.hypot(dense[j + 1][0] - dense[j][0], dense[j + 1][1] - dense[j][1]);
      if (walked + d >= want) break;
      walked += d; j++;
    }
    const d = Math.hypot(dense[j + 1][0] - dense[j][0], dense[j + 1][1] - dense[j][1]) || 1;
    const u = Math.min(1, Math.max(0, (want - walked) / d));
    x[i] = dense[j][0] + (dense[j + 1][0] - dense[j][0]) * u;
    z[i] = dense[j][1] + (dense[j + 1][1] - dense[j][1]) * u;
  }
  const tx = new Float32Array(n), tz = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    const dx = x[b] - x[a], dz = z[b] - z[a], l = Math.hypot(dx, dz) || 1;
    tx[i] = dx / l; tz[i] = dz / l;
  }
  return { x, z, tx, tz, n, step, length: total, knots };
}

/** The river's course as even samples: x, z, half width and water level. */
export const river = (() => {
  const pts = RIVER.map(r => [r[0], r[1]] as [number, number]);
  const c = spline(pts, [2 * pts[0][0] - pts[1][0], 2 * pts[0][1] - pts[1][1]],
    [2 * pts[pts.length - 1][0] - pts[pts.length - 2][0], 2 * pts[pts.length - 1][1] - pts[pts.length - 2][1]]);
  const hw = new Float32Array(c.n), level = new Float32Array(c.n);
  for (let i = 0; i < c.n; i++) {
    const s = i * c.step;
    let k = 0;
    while (k < c.knots.length - 2 && c.knots[k + 1] < s) k++;
    const u = Math.min(1, Math.max(0, (s - c.knots[k]) / (c.knots[k + 1] - c.knots[k])));
    hw[i] = RIVER[k][2] + (RIVER[k + 1][2] - RIVER[k][2]) * u;
    level[i] = RIVER[k][3] + (RIVER[k + 1][3] - RIVER[k][3]) * u;
  }
  return { ...c, hw, level };
})();

/** Distance outside the river's edge (negative in the water), and the level there. */
export function riverAt(x: number, z: number) {
  let best = Infinity, bi = 0;
  for (let i = 0; i < river.n; i += 4) {
    const d = (x - river.x[i]) ** 2 + (z - river.z[i]) ** 2;
    if (d < best) { best = d; bi = i; }
  }
  let d = Infinity, level = 0, hw = 1;
  for (let i = Math.max(0, bi - 6); i < Math.min(river.n - 1, bi + 6); i++) {
    const dx = river.x[i + 1] - river.x[i], dz = river.z[i + 1] - river.z[i];
    const u = Math.min(1, Math.max(0, ((x - river.x[i]) * dx + (z - river.z[i]) * dz) / (dx * dx + dz * dz)));
    const w = river.hw[i] + (river.hw[i + 1] - river.hw[i]) * u;
    const e = Math.hypot(x - river.x[i] - dx * u, z - river.z[i] - dz * u) - w;
    if (e < d) { d = e; hw = w; level = river.level[i] + (river.level[i + 1] - river.level[i]) * u; }
  }
  return { d, level, hw };
}

export interface Hit {
  /** Distance outside the outer edge; negative on the network. */
  d: number;
  /** Distance outside the kerb; negative on the carriageway or path. */
  kerb: number;
  y: number;
  edge?: Edge; junction?: Junction;
  s: number; lat: number;
  /** On the part of an edge carried by a bridge. */
  span: boolean;
}

function polygonDistance(p: number[], x: number, z: number) {
  let d = Infinity, inside = false;
  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
    const ax = p[j], az = p[j + 1], bx = p[i], bz = p[i + 1];
    const dx = bx - ax, dz = bz - az;
    let u = ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1); u = u < 0 ? 0 : u > 1 ? 1 : u;
    const px = x - ax - dx * u, pz = z - az - dz * u, q = px * px + pz * pz;
    if (q < d) d = q;
    if ((bz > z) !== (az > z) && x < (ax - bx) * (z - bz) / (az - bz) + bx) inside = !inside;
  }
  return inside ? -Math.sqrt(d) : Math.sqrt(d);
}

/** A corner from one arm's edge to the next: leaves and arrives along each arm. */
function corner(x0: number, z0: number, ux: number, uz: number, x1: number, z1: number, vx: number, vz: number) {
  const chord = Math.hypot(x1 - x0, z1 - z0), k = 0.39 * chord;
  const out: number[] = [];
  // Always the same count, so that a corner's kerb and its outer edge can be joined point for point.
  const N = 8;
  for (let i = 0; i <= N; i++) {
    const t = i / N, m = 1 - t;
    const a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, d = t * t * t;
    out.push(a * x0 + b * (x0 - ux * k) + c * (x1 - vx * k) + d * x1,
      a * z0 + b * (z0 - uz * k) + c * (z1 - vz * k) + d * z1);
  }
  return out;
}

export class Network {
  edges: Edge[] = [];
  junctions = new Map<string, Junction>();
  private byKey = new Map<string, Edge>();
  private cells = new Map<number, { seg: number[]; junctions: Junction[] }>();
  private neighbours = new Map<string, { edge: Edge; to: string }[]>();

  constructor() {
    for (const r of ROADS) this.addRoad(r);
    this.joinArms(false);
    for (const e of this.edges) this.grade(e, NODES[e.a].y, NODES[e.b].y, ROADS.find(r => r.key === e.key)!.via ?? []);
    for (const j of this.junctions.values()) this.outline(j);
    const roads = this.edges.length;
    for (const p of PATHS) this.addPath(p);
    this.joinArms(true);
    for (const e of this.edges.slice(roads)) {
      const plan = PATHS.find(p => 'path:' + p.key === e.key)!;
      this.grade(e, this.endHeight(plan.a), this.endHeight(plan.b), plan.via ?? []);
    }
    for (const j of this.junctions.values()) if (j.foot) this.outline(j);
    for (const e of this.edges) this.findSpan(e);
    this.index();
  }

  edge(key: string) { const e = this.byKey.get(key); if (!e) throw new Error(`no road called ${key}`); return e; }
  links(node: string) { return this.neighbours.get(node) ?? []; }

  frame(e: Edge, s: number, lat = 0, out: Frame = { x: 0, y: 0, z: 0, tx: 1, tz: 0 }): Frame {
    const f = Math.min(e.n - 1.0001, Math.max(0, s / e.step)), i = Math.floor(f), u = f - i;
    const mix = (a: Float32Array) => a[i] + (a[i + 1] - a[i]) * u;
    let tx = mix(e.tx), tz = mix(e.tz);
    const l = Math.hypot(tx, tz) || 1;
    tx /= l; tz /= l;
    out.x = mix(e.x) - tz * lat; out.z = mix(e.z) + tx * lat; out.y = mix(e.y);
    out.tx = tx; out.tz = tz;
    return out;
  }

  private make(key: string, name: string, kind: RoadKind, a: string, b: string, pts: [number, number][], before: [number, number], after: [number, number], flip = false) {
    const c = spline(pts, before, after), spec = SPECS[kind];
    const e: Edge = {
      index: this.edges.length, key, name, kind, spec, a, b, x: c.x, z: c.z, y: new Float32Array(c.n), tx: c.tx, tz: c.tz,
      n: c.n, step: c.step, length: c.length, hw: spec.hw, left: spec.hw + (flip ? spec.wr : spec.wl), right: spec.hw + (flip ? spec.wl : spec.wr),
      t0: 0, t1: c.length, foot: spec.lane === 0,
    };
    this.edges.push(e);
    this.byKey.set(key, e);
    for (const [from, to] of [[a, b], [b, a]]) {
      if (!this.neighbours.has(from)) this.neighbours.set(from, []);
      this.neighbours.get(from)!.push({ edge: e, to });
    }
    return e;
  }

  private addRoad(r: typeof ROADS[number]) {
    const at = (n: string): [number, number] => [NODES[n].x, NODES[n].z];
    const pts = [at(r.a), ...(r.via ?? []).map(v => [v[0], v[1]] as [number, number]), at(r.b)];
    // Carry the tangent through a junction when the same street continues beyond it.
    const beyond = (node: string, own: [number, number], next: [number, number]): [number, number] => {
      for (const o of ROADS) {
        if (o === r || o.name !== r.name && !(r.key.split('-')[0] === o.key.split('-')[0] && r.key.includes('-'))) continue;
        const via = o.via ?? [];
        if (o.b === node) return via.length ? [via[via.length - 1][0], via[via.length - 1][1]] : at(o.a);
        if (o.a === node) return via.length ? [via[0][0], via[0][1]] : at(o.b);
      }
      return [2 * own[0] - next[0], 2 * own[1] - next[1]];
    };
    this.make(r.key, r.name, r.kind, r.a, r.b, pts, beyond(r.a, pts[0], pts[1]), beyond(r.b, pts[pts.length - 1], pts[pts.length - 2]), r.flip);
  }

  /** Where a path meets a road: the point on the pavement, and the centre line it aims away from. */
  private landing(end: Exclude<PathEnd, string>) {
    const e = this.edge(end.road);
    let best = Infinity, s = 0;
    for (let i = 0; i < e.n; i++) {
      const d = Math.hypot(e.x[i] - end.near[0], e.z[i] - end.near[1]);
      if (d < best) { best = d; s = i * e.step; }
    }
    s = Math.min(e.t1 - 3, Math.max(e.t0 + 3, s));
    const c = this.frame(e, s);
    const side = (end.near[0] - c.x) * -c.tz + (end.near[1] - c.z) * c.tx >= 0 ? 1 : -1;
    const p = this.frame(e, s, side > 0 ? e.right - 0.5 : -(e.left - 0.5));
    return { edge: e, s, x: p.x, z: p.z, y: c.y + KERB - 0.03, cx: c.x, cz: c.z };
  }
  private endHeight(end: PathEnd) { return typeof end === 'string' ? PATH_NODES[end].y : this.landing(end).y; }

  private addPath(p: typeof PATHS[number]) {
    const end = (e: PathEnd, tag: string) => {
      if (typeof e === 'string') return { x: PATH_NODES[e].x, z: PATH_NODES[e].z, id: e, l: undefined };
      const l = this.landing(e);
      return { x: l.x, z: l.z, id: `${p.key}@${tag}`, l };
    };
    const a = end(p.a, 'a'), b = end(p.b, 'b');
    const pts: [number, number][] = [[a.x, a.z], ...(p.via ?? []).map(v => [v[0], v[1]] as [number, number]), [b.x, b.z]];
    // A yard's road is wide, so it leaves the kerb squarely; at a slant its corner would lie on the carriageway.
    if (p.kind === 'yard') {
      const out = (l: { x: number; z: number; cx: number; cz: number }): [number, number] => { const d = Math.hypot(l.x - l.cx, l.z - l.cz); return [l.x + (l.x - l.cx) / d * 2.6, l.z + (l.z - l.cz) / d * 2.6]; };
      if (a.l) pts.splice(1, 0, out(a.l)); if (b.l) pts.splice(pts.length - 1, 0, out(b.l));
    }
    const n = pts.length;
    const before: [number, number] = a.l ? [a.l.cx, a.l.cz] : [2 * a.x - pts[1][0], 2 * a.z - pts[1][1]];
    const after: [number, number] = b.l ? [b.l.cx, b.l.cz] : [2 * b.x - pts[n - 2][0], 2 * b.z - pts[n - 2][1]];
    this.make('path:' + p.key, p.name, p.kind, a.id, b.id, pts, before, after);
    for (const q of [a, b]) if (q.l) this.landings.push({ node: q.id, edge: q.l.edge, s: q.l.s, x: q.x, z: q.z });
  }
  /** Places where a path steps onto a road's pavement. */
  landings: { node: string; edge: Edge; s: number; x: number; z: number }[] = [];

  /** Find each junction's arms, and how far back every ribbon must stop to leave room to turn. */
  private joinArms(foot: boolean) {
    const plans = foot ? PATH_NODES : NODES;
    for (const [id, n] of Object.entries(plans)) {
      const arms: Arm[] = this.links(id).map(({ edge }) => {
        const atStart = edge.a === id;
        const near = Math.min(edge.n - 1, 4), i = atStart ? near : edge.n - 1 - near, o = atStart ? 0 : edge.n - 1;
        const dx = edge.x[i] - edge.x[o], dz = edge.z[i] - edge.z[o], l = Math.hypot(dx, dz) || 1;
        return { edge, atStart, ux: dx / l, uz: dz / l, angle: Math.atan2(dz, dx) };
      }).sort((p, q) => p.angle - q.angle);
      const trims: number[] = arms.map(() => foot ? 1.4 : 3);
      if (arms.length > 1) arms.forEach((p, i) => {
        const k = (i + 1) % arms.length, q = arms[k];
        let gap = q.angle - p.angle;
        if (gap <= 0) gap += Math.PI * 2;
        if (gap > Math.PI * 0.97) return;
        const sin = Math.sin(gap), cos = Math.cos(gap);
        const round = (foot ? 1 : 3.6) / Math.tan(gap / 2);
        const pw = this.sideWidth(p, 1), qw = this.sideWidth(q, -1);
        const dp = Math.max((q.edge.hw + p.edge.hw * cos) / sin + round, (qw + pw * cos) / sin + 0.5);
        const dq = Math.max((p.edge.hw + q.edge.hw * cos) / sin + round, (pw + qw * cos) / sin + 0.5);
        trims[i] = Math.max(trims[i], dp);
        trims[k] = Math.max(trims[k], dq);
      });
      arms.forEach((p, i) => {
        const t = Math.min(trims[i], foot ? 6 : 19, p.edge.length * 0.4);
        if (p.atStart) p.edge.t0 = t; else p.edge.t1 = p.edge.length - t;
      });
      this.junctions.set(id, { id, name: n.name, x: n.x, y: n.y, z: n.z, node: [n.x, n.z], foot, arms, kerb: [], outer: [], corners: [], radius: 0, reach: Infinity });
    }
  }

  /** Outer width on one side of an arm, looking away from the junction: 1 is right, -1 left. */
  sideWidth(arm: Arm, side: 1 | -1) { return (side > 0) === arm.atStart ? arm.edge.right : arm.edge.left; }

  /** The frame where an arm's ribbon begins, pointing away from the junction. */
  mouth(arm: Arm, lat = 0) {
    const f = this.frame(arm.edge, arm.atStart ? arm.edge.t0 : arm.edge.t1, arm.atStart ? lat : -lat);
    if (!arm.atStart) { f.tx = -f.tx; f.tz = -f.tz; }
    return f;
  }

  private outline(j: Junction) {
    j.kerb = []; j.outer = []; j.corners = [];
    j.arms.forEach((p, i) => {
      const q = j.arms[(i + 1) % j.arms.length];
      const make = (wp: number, wq: number) => {
        const a = this.mouth(p, wp), b = this.mouth(q, -wq);
        return corner(a.x, a.z, a.tx, a.tz, b.x, b.z, b.tx, b.tz);
      };
      const kerb = make(p.edge.hw, q.edge.hw), outer = make(this.sideWidth(p, 1), this.sideWidth(q, -1));
      j.corners.push({ kerb, outer });
      j.kerb.push(...kerb); j.outer.push(...outer);
    });
    // The surface fans out from the middle, so on a tight bend that must be the paved shape's own middle.
    if (!j.foot && polygonDistance(j.kerb, j.x, j.z) > -1.5) {
      let area = 0, cx = 0, cz = 0;
      for (let i = 0, n = j.kerb.length; i < n; i += 2) {
        const x0 = j.kerb[i], z0 = j.kerb[i + 1], x1 = j.kerb[(i + 2) % n], z1 = j.kerb[(i + 3) % n], w = x0 * z1 - x1 * z0;
        area += w; cx += (x0 + x1) * w; cz += (z0 + z1) * w;
      }
      if (Math.abs(area) > 1) { j.x = cx / (3 * area); j.z = cz / (3 * area); }
    }
    for (let i = 0; i < j.outer.length; i += 2) j.radius = Math.max(j.radius, Math.hypot(j.outer[i] - j.x, j.outer[i + 1] - j.z));
  }

  /** Flat at both ends, even slopes between fixed heights, then rounded into gentle crests and dips. */
  private grade(e: Edge, ya: number, yb: number, via: [number, number, number?][]) {
    // Level as far as the first and last samples inside the ribbon, so each mouth meets its junction exactly.
    const lo = Math.ceil(e.t0 / e.step), hi = Math.floor(e.t1 / e.step);
    const knots: [number, number][] = [[0, ya], [Math.max(0.5, lo * e.step), ya]];
    let from = 0;
    for (const v of via) {
      let best = Infinity, at = from;
      for (let i = from; i < e.n; i++) {
        const d = Math.hypot(e.x[i] - v[0], e.z[i] - v[1]);
        if (d < best) { best = d; at = i; }
        else if (best < 1.5 && d > 8) break;
      }
      from = at;
      if (v[2] !== undefined) knots.push([at * e.step, v[2]]);
    }
    knots.push([Math.min(e.length - 0.5, hi * e.step), yb], [e.length, yb]);
    let k = 0;
    for (let i = 0; i < e.n; i++) {
      const s = i * e.step;
      while (k < knots.length - 2 && s > knots[k + 1][0]) k++;
      const [s0, y0] = knots[k], [s1, y1] = knots[k + 1];
      e.y[i] = y0 + (y1 - y0) * Math.min(1, Math.max(0, (s - s0) / Math.max(1e-6, s1 - s0)));
    }
    for (let pass = 0; pass < 26; pass++) {
      const old = e.y.slice();
      for (let i = lo + 1; i < hi; i++) e.y[i] = (old[i - 1] + 2 * old[i] + old[i + 1]) / 4;
    }
  }

  private findSpan(e: Edge) {
    const bridge = e.foot ? PATHS.find(p => 'path:' + p.key === e.key)!.bridge : ROADS.find(r => r.key === e.key)!.bridge;
    if (!bridge) return;
    let s0 = Infinity, s1 = -Infinity;
    for (let i = 0; i < e.n; i++) {
      // Both edges of the deck must clear the bank, or a skewed bridge would leave a corner in the water.
      for (const lat of [-e.left, 0, e.right]) {
        if (riverAt(e.x[i] - e.tz[i] * lat, e.z[i] + e.tx[i] * lat).d < bridge.reach) {
          s0 = Math.min(s0, i * e.step); s1 = Math.max(s1, i * e.step);
        }
      }
    }
    if (s1 > s0) e.span = { s0: Math.max(e.t0, s0), s1: Math.min(e.t1, s1), style: bridge.style };
  }

  private index() {
    const put = (x0: number, z0: number, x1: number, z1: number, fn: (c: { seg: number[]; junctions: Junction[] }) => void) => {
      for (let cx = Math.floor(x0 / CELL); cx <= Math.floor(x1 / CELL); cx++) for (let cz = Math.floor(z0 / CELL); cz <= Math.floor(z1 / CELL); cz++) {
        const key = (cx + 512) * 1024 + cz + 512;
        let c = this.cells.get(key);
        if (!c) this.cells.set(key, c = { seg: [], junctions: [] });
        fn(c);
      }
    };
    for (const e of this.edges) for (let i = 0; i < e.n - 1; i++) {
      if ((i + 1) * e.step < e.t0 || i * e.step > e.t1) continue;
      const r = Math.max(e.left, e.right) + 5;
      put(Math.min(e.x[i], e.x[i + 1]) - r, Math.min(e.z[i], e.z[i + 1]) - r, Math.max(e.x[i], e.x[i + 1]) + r, Math.max(e.z[i], e.z[i + 1]) + r,
        c => c.seg.push(e.index, i));
    }
    for (const j of this.junctions.values()) {
      j.reach = 0; for (const p of [j.kerb, j.outer]) for (let i = 0; i < p.length; i += 2) j.reach = Math.max(j.reach, Math.hypot(p[i] - j.x, p[i + 1] - j.z));
      const r = j.radius + 5;
      put(j.x - r, j.z - r, j.x + r, j.z + r, c => c.junctions.push(j));
    }
  }

  /** Height of the drawn ribbon beside sample `i`: it is laid between cross-sections square to the curve, not to each short chord. */
  private level(e: Edge, i: number, u: number, x: number, z: number) {
    const along = (k: number) => (x - e.x[k]) * e.tx[k] + (z - e.z[k]) * e.tz[k];
    let a = along(i), b = along(i + 1);
    for (let k = 0; k < 2 && a < 0 && i > 0; k++) { i--; b = a; a = along(i); }
    for (let k = 0; k < 2 && b > 0 && i < e.n - 2; k++) { i++; a = b; b = along(i + 1); }
    if (a >= 0 && b <= 0 && a - b > 1e-6) u = a / (a - b); else u = a < 0 ? 0 : 1;
    return e.y[i] + (e.y[i + 1] - e.y[i]) * u;
  }

  /** The nearest part of the network within about five metres, or undefined. `drive` looks only at carriageways. */
  query(x: number, z: number, drive = false): Hit | undefined {
    const cell = this.cells.get((Math.floor(x / CELL) + 512) * 1024 + Math.floor(z / CELL) + 512);
    if (!cell) return;
    // Asked hundreds of thousands of times while the city is built, so only the winner becomes an object.
    let best = Infinity, won = -1, wu = 0, ws = 0, wlat = 0, wkerb = 0, wd = 0, hit: Hit | undefined;
    const { seg } = cell;
    for (let k = 0; k < seg.length;) {
      const road = seg[k], e = this.edges[road];
      if (drive && e.foot) { while (k < seg.length && seg[k] === road) k += 2; continue; }
      // The nearest stretch of this road. Which side has the wider pavement only matters between one road and another:
      // choosing by it along a single road jumps from bend to bend, and the ground jumps with it.
      let near = Infinity, at = k, nu = 0, nraw = 0, ox = 0, oz = 0;
      for (; k < seg.length && seg[k] === road; k += 2) {
        const i = seg[k + 1], ax = e.x[i], az = e.z[i], dx = e.x[i + 1] - ax, dz = e.z[i + 1] - az;
        const raw = ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), u = raw < 0 ? 0 : raw > 1 ? 1 : raw;
        const px = x - ax - dx * u, pz = z - az - dz * u, l2 = px * px + pz * pz;
        if (l2 < near) { near = l2; at = k; nu = u; nraw = raw; ox = px * -dz + pz * dx; oz = l2; }
      }
      const i = seg[at + 1], lat = Math.sqrt(oz) * (ox >= 0 ? 1 : -1);
      const s = (i + nu) * e.step + (i === 0 && nraw < 0 || i === e.n - 2 && nraw > 1 ? (nraw - nu) * e.step : 0);
      const past = Math.max(e.t0 - s, s - e.t1);
      const kerb = Math.max(Math.abs(lat) - e.hw, past);
      const d = Math.max(lat > 0 ? lat - e.right : -lat - e.left, past);
      const rank = drive ? kerb : d + (e.foot ? 0.02 : 0);
      if (rank < best) { best = rank; won = at; wu = nu; ws = s; wlat = lat; wkerb = kerb; wd = d; }
    }
    if (won >= 0) {
      const e = this.edges[seg[won]], kerb = wkerb;
      hit = { d: wd, kerb, y: this.level(e, seg[won + 1], wu, x, z) + (!e.foot && kerb > 0 ? KERB : 0), edge: e, s: ws, lat: wlat, span: !!e.span && ws > e.span.s0 && ws < e.span.s1 };
    }
    for (const j of cell.junctions) {
      const far = Math.sqrt((x - j.x) * (x - j.x) + (z - j.z) * (z - j.z));
      // Too far off to be nearer than what has been found already.
      if (drive && j.foot || far > j.radius + 6 || far - j.reach >= best) continue;
      const kerb = polygonDistance(j.kerb, x, z);
      if (drive && kerb >= best) continue;
      const d = kerb < 0 ? Math.min(kerb, polygonDistance(j.outer, x, z)) : polygonDistance(j.outer, x, z);
      const rank = drive ? kerb : d;
      if (rank < best) {
        best = rank;
        hit = { d, kerb, y: j.y + (!j.foot && kerb > 0 ? KERB : 0), junction: j, s: 0, lat: 0, span: false };
      }
    }
    return hit;
  }

  /** Nearest point on any edge, however far away. */
  nearest(x: number, z: number, drive = false) {
    let best = Infinity, edge = this.edges[0], s = 0;
    for (const e of this.edges) {
      if (drive && e.foot) continue;
      for (let i = 0; i < e.n; i++) {
        const d = (e.x[i] - x) ** 2 + (e.z[i] - z) ** 2;
        if (d < best) { best = d; edge = e; s = i * e.step; }
      }
    }
    return { edge, s, d: Math.sqrt(best) };
  }

  /**
   * The shortest way between two points along the network, as a line down the middle of each street.
   * Drivers keep to roads. Walkers and cyclists may also use paths and step between a path and a road.
   */
  route(x0: number, z0: number, x1: number, z1: number, drive: boolean) {
    const from = this.nearest(x0, z0, drive), to = this.nearest(x1, z1, drive);
    type Step = { prev: string | null; edge: Edge; s0: number; s1: number };
    const cost = new Map<string, number>(), how = new Map<string, Step>(), done = new Set<string>();
    const reach = (id: string, c: number, step: Step) => {
      if (c < (cost.get(id) ?? Infinity)) { cost.set(id, c); how.set(id, step); }
    };
    let direct = Infinity;
    if (from.edge === to.edge) direct = Math.abs(from.s - to.s);
    // A path's landing splits the road it meets, so every edge is a chain of stops.
    const stops = (e: Edge) => [{ id: e.a, s: 0 }, ...(drive ? [] : this.landings.filter(l => l.edge === e).map(l => ({ id: l.node, s: l.s }))), { id: e.b, s: e.length }];
    const weight = (e: Edge) => drive ? 7 / Math.max(3, e.spec.speed) : 1;
    for (const p of stops(from.edge)) reach(p.id, Math.abs(p.s - from.s) * weight(from.edge), { prev: null, edge: from.edge, s0: from.s, s1: p.s });
    const finish = new Map(stops(to.edge).map(p => [p.id, p.s]));
    let last: string | null = null, total = direct * weight(from.edge);
    for (;;) {
      let id = '', c = Infinity;
      for (const [k, v] of cost) if (!done.has(k) && v < c) { id = k; c = v; }
      if (!id || c >= total) break;
      done.add(id);
      const end = finish.get(id);
      if (end !== undefined) {
        const t = c + Math.abs(end - to.s) * weight(to.edge);
        if (t < total) { total = t; last = id; }
      }
      const edges = new Set(this.links(id).map(l => l.edge));
      for (const l of this.landings) if (l.node === id && !drive) edges.add(l.edge);
      for (const e of edges) {
        if (drive && e.foot) continue;
        const list = stops(e), own = list.find(p => p.id === id)!;
        for (const p of list) if (p.id !== id) reach(p.id, c + Math.abs(p.s - own.s) * weight(e), { prev: id, edge: e, s0: own.s, s1: p.s });
      }
    }
    if (!Number.isFinite(total)) return undefined;
    const legs: { edge: Edge; s0: number; s1: number }[] = [];
    if (last === null) legs.push({ edge: from.edge, s0: from.s, s1: to.s });
    else {
      legs.push({ edge: to.edge, s0: finish.get(last)!, s1: to.s });
      for (let id: string | null = last; id !== null;) { const h: Step = how.get(id)!; legs.unshift(h); id = h.prev; }
    }
    const line: number[] = [];
    let length = 0;
    for (const { edge, s0, s1 } of legs) {
      length += Math.abs(s1 - s0);
      const n = Math.max(1, Math.round(Math.abs(s1 - s0) / 4));
      for (let i = line.length ? 1 : 0; i <= n; i++) { const f = this.frame(edge, s0 + (s1 - s0) * i / n); line.push(f.x, f.y, f.z); }
    }
    return { line, length, legs };
  }
}
