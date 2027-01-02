// Every way through the city on foot: both pavements of every road, round every corner, over the
// crossings, and along the paths. A walk is worked out once and then only measured along, so people
// far away cost next to nothing.

import { type Edge, type Network } from './network';
import type { Solids } from './solids';
import type { Terrain } from './terrain';

type Side = 1 | -1;
/** A spot on a pavement (or a path, where the side is always 1). */
export interface Spot { edge: Edge; side: Side; s: number }
/** Somewhere to go to: how to get from the pavement to the very place. `pts` runs from the pavement outwards. */
export interface Reach extends Spot { pts: { x: number; z: number }[]; far: number }
/** Part of a walk that is on the carriageway. */
export interface Over { from: number; to: number; edge: Edge; s: number }

const STEP = 0.75, GRID = 0.3, BODY = 0.31;
/** How far into a road from its mouth the painted crossing lies. */
const ZEBRA = 2.6;

/** One pavement: the clear line along it, and how much room there is on either side of that line. */
interface Track { lat: Float32Array; lo: Float32Array; hi: Float32Array; shut: number }
interface Node { edge: Edge; side: Side; s: number; links: Link[]; cost: number; from: number; via?: Link; seen: number; done: number }
interface Link { to: number; cost: number; kind: 'along' | 'over' | 'turn'; line?: { x: number; z: number }[] }

/** A walk from door to door. */
export class Way {
  readonly length: number;
  constructor(readonly x: Float32Array, readonly z: Float32Array, readonly run: Float32Array, private lo: Float32Array, private hi: Float32Array, readonly over: Over[]) { this.length = run[run.length - 1]; }
  private i = 0;
  /** Where somebody is after so many metres. `keep` from -1 to 1 is where they like to be across the pavement. */
  at(run: number, keep: number, out: { x: number; z: number; tx: number; tz: number }) {
    const { x, z, run: r } = this, n = r.length, q = Math.max(0, Math.min(this.length - 1e-4, run));
    let i = this.i; if (i > n - 2 || r[i] > q) i = 0;
    while (i < n - 2 && r[i + 1] <= q) i++;
    this.i = i;
    const l = Math.max(1e-6, r[i + 1] - r[i]), u = (q - r[i]) / l, tx = (x[i + 1] - x[i]) / l, tz = (z[i + 1] - z[i]) / l;
    const a = this.lo[i] + (this.lo[i + 1] - this.lo[i]) * u, b = this.hi[i] + (this.hi[i + 1] - this.hi[i]) * u, lat = keep < 0 ? a * -keep : b * keep;
    out.x = x[i] + tx * l * u - tz * lat; out.z = z[i] + tz * l * u + tx * lat; out.tx = tx; out.tz = tz;
    return out;
  }
  /** The piece of road being crossed, or the next one within `ahead` metres. */
  crossing(run: number, ahead = 0) { return this.over.find(o => run < o.to && run > o.from - ahead); }
}

export class Walks {
  readonly nodes: Node[] = [];
  /** The nodes along each pavement, in order. */
  private stops = new Map<number, number[]>();
  private tracks = new Map<number, Track>();
  private round = 0;
  constructor(private net: Network, private terrain: Terrain, private solids: Solids) { this.build(); }

  private key(e: Edge, side: Side) { return e.index * 2 + (side > 0 || e.foot ? 1 : 0); }
  private width(e: Edge, side: Side) { return side > 0 ? e.right : e.left; }
  /** Is there room for one person and another coming the other way? */
  private wide(e: Edge, side: Side) { return e.foot || this.width(e, side) - e.hw > 1.1; }

  // ---- the web -----------------------------------------------------------------------------------
  private node(edge: Edge, side: Side, s: number) {
    if (edge.foot) side = 1;
    const k = this.key(edge, side), list = this.stops.get(k) ?? []; this.stops.set(k, list);
    const old = list.find(i => Math.abs(this.nodes[i].s - s) < 0.3); if (old !== undefined) return old;
    const id = this.nodes.push({ edge, side, s, links: [], cost: 0, from: -1, seen: 0, done: 0 }) - 1;
    list.push(id); list.sort((a, b) => this.nodes[a].s - this.nodes[b].s);
    return id;
  }
  private link(a: number, b: number, cost: number, kind: Link['kind'], line?: Link['line']) {
    this.nodes[a].links.push({ to: b, cost, kind, line });
    this.nodes[b].links.push({ to: a, cost, kind, line: line && [...line].reverse() });
  }
  private build() {
    const { net } = this;
    for (const e of net.edges) {
      if (e.foot) { this.node(e, 1, e.t0); this.node(e, 1, e.t1); continue; }
      const cross = e.t1 - e.t0 > 9 ? [e.t0 + ZEBRA, e.t1 - ZEBRA] : [(e.t0 + e.t1) / 2];
      for (const side of [1, -1] as const) for (const s of [e.t0, e.t1]) this.node(e, side, s);
      for (const s of cross) this.link(this.node(e, 1, s), this.node(e, -1, s), e.hw * 2.6 + 3, 'over');
    }
    // Where a path comes out on a pavement: people arriving there may also cross.
    for (const l of net.landings) {
      const f = net.frame(l.edge, l.s, 0);
      for (const e of net.edges) if (e.foot && (e.a === l.node || e.b === l.node)) {
        const start = e.a === l.node, end = net.frame(e, start ? e.t0 : e.t1, 0), side: Side = (end.x - f.x) * -f.tz + (end.z - f.z) * f.tx >= 0 ? 1 : -1;
        const here = this.node(l.edge, side, l.s);
        this.link(this.node(e, 1, start ? e.t0 : e.t1), here, 1, 'turn', []);
        if (l.s > l.edge.t0 + 9 && l.s < l.edge.t1 - 9) this.link(here, this.node(l.edge, side > 0 ? -1 : 1, l.s), l.edge.hw * 2.6 + 8, 'over');
      }
    }
    for (const list of this.stops.values()) for (let i = 1; i < list.length; i++) {
      const a = this.nodes[list[i - 1]], b = this.nodes[list[i]];
      this.link(list[i - 1], list[i], (b.s - a.s) * (this.wide(a.edge, a.side) ? 1 : 2.4) * (a.edge.kind === 'trail' ? 1.2 : 1), 'along');
    }
    for (const j of net.junctions.values()) {
      const n = j.arms.length; if (n < 2) continue;
      const end = (i: number, out: Side) => { const a = j.arms[i]; return this.node(a.edge, (a.atStart ? out : -out) as Side, a.atStart ? a.edge.t0 : a.edge.t1); };
      if (j.foot) { for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) this.link(end(i, 1), end(k, 1), 2, 'turn', []); continue; }
      j.corners.forEach(({ kerb, outer }, i) => {
        const line: { x: number; z: number }[] = [], m = Math.min(kerb.length, outer.length);
        for (let q = 0; q < m; q += 2) {
          // The part of the corner that nothing stands on, nearest its middle.
          for (const u of [0.55, 0.42, 0.68, 0.3, 0.8]) {
            const x = kerb[q] + (outer[q] - kerb[q]) * u, z = kerb[q + 1] + (outer[q + 1] - kerb[q + 1]) * u;
            const was = line[line.length - 1]; if (this.open(x, z) && (!was || this.clear(was.x, was.z, x, z, false))) { line.push({ x, z }); break; }
          }
        }
        let far = 0; for (let q = 1; q < line.length; q++) far += Math.hypot(line[q].x - line[q - 1].x, line[q].z - line[q - 1].z);
        this.link(end(i, 1), end((i + 1) % n, -1), Math.max(0.5, far), 'turn', line);
      });
    }
  }

  /** Nothing solid within a body's width. */
  open(x: number, z: number, r = BODY) {
    for (const o of this.solids.near(x, z, r)) {
      const dx = x - o.x, dz = z - o.z, u = Math.abs(dx * o.c - dz * o.s) - o.hw, v = Math.abs(dx * o.s + dz * o.c) - o.hd;
      if (u < r && v < r && (u < 0 || v < 0 || u * u + v * v < r * r)) return false;
    }
    return true;
  }
  /** Can somebody walk straight across, with nothing in the way and no drop? */
  clear(ax: number, az: number, bx: number, bz: number, dry = true) {
    const l = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(l / 0.3)); let px = ax, pz = az;
    for (let i = 0; i <= n; i++) {
      const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n;
      if (!this.open(x, z, 0.24) || !this.terrain.canStep(px, pz, x, z, false, true)) return false;
      if (dry) { const q = this.net.query(x, z, true); if (q && q.kerb < -0.05) return false; }
      px = x; pz = z;
    }
    return true;
  }

  // ---- one pavement --------------------------------------------------------------------------------
  /** The clear way along a pavement, round its trees, lamps and benches. */
  track(e: Edge, side: Side): Track {
    if (e.foot) side = 1;
    const key = this.key(e, side), old = this.tracks.get(key); if (old) return old;
    const lanes: number[] = [];
    if (e.foot) for (let l = -(e.hw - 0.3); l <= e.hw - 0.29; l += GRID) lanes.push(l);
    else { const w = this.width(e, side); for (let l = e.hw + 0.38; l <= Math.max(e.hw + 0.38, w - 0.28) + 0.01; l += GRID) lanes.push(side * l); }
    const m = lanes.length, n = Math.max(2, Math.ceil((e.t1 - e.t0) / STEP) + 1), step = (e.t1 - e.t0) / (n - 1), mid = (lanes[0] + lanes[m - 1]) / 2;
    const free = new Uint8Array(n * m), cost = new Float32Array(n * m), back = new Int16Array(n * m), f = { x: 0, y: 0, z: 0, tx: 1, tz: 0 };
    for (let i = 0; i < n; i++) {
      const s = e.t0 + i * step; this.net.frame(e, s, mid, f);
      const half = Math.abs(lanes[m - 1] - lanes[0]) / 2 + BODY, near = this.solids.near(f.x, f.z, half).slice();
      for (let k = 0; k < m; k++) {
        const x = f.x - f.tz * (lanes[k] - mid), z = f.z + f.tx * (lanes[k] - mid); let ok = 1;
        for (const o of near) { const dx = x - o.x, dz = z - o.z, u = Math.abs(dx * o.c - dz * o.s) - o.hw, v = Math.abs(dx * o.s + dz * o.c) - o.hd; if (u < BODY && v < BODY && (u < 0 || v < 0 || u * u + v * v < BODY * BODY)) { ok = 0; break; } }
        free[i * m + k] = ok;
        const own = (ok ? 0 : 60) + Math.abs(lanes[k] - mid) * 0.22;
        if (!i) { cost[k] = own; continue; }
        let best = Infinity, at = k;
        for (let q = Math.max(0, k - 2); q <= Math.min(m - 1, k + 2); q++) { const c = cost[(i - 1) * m + q] + (q - k) ** 2 * 0.5; if (c < best) { best = c; at = q; } }
        cost[i * m + k] = best + own; back[i * m + k] = at;
      }
    }
    let k = 0; for (let q = 1; q < m; q++) if (cost[(n - 1) * m + q] < cost[(n - 1) * m + k]) k = q;
    const t: Track = { lat: new Float32Array(n), lo: new Float32Array(n), hi: new Float32Array(n), shut: 0 };
    for (let i = n - 1; i >= 0; i--) {
      let a = k, b = k; while (a > 0 && free[i * m + a - 1]) a--; while (b < m - 1 && free[i * m + b + 1]) b++;
      if (!free[i * m + k]) { a = b = k; t.shut++; }
      t.lat[i] = lanes[k]; t.lo[i] = Math.min(lanes[a], lanes[b]) - lanes[k]; t.hi[i] = Math.max(lanes[a], lanes[b]) - lanes[k];
      k = back[i * m + k];
    }
    // Somebody keeping to one side eases over well before a lamp post, instead of stepping aside at it.
    for (const list of [t.lo, t.hi]) { const was = list.slice(); for (let i = 0; i < n; i++) for (let d = -2; d <= 2; d++) { const v = was[i + d]; if (v !== undefined && Math.abs(v) < Math.abs(list[i])) list[i] = v; } for (let i = 0; i < n; i++) list[i] = Math.sign(list[i]) * Math.max(0, Math.abs(list[i]) - 0.12); }
    this.tracks.set(key, t);
    return t;
  }

  /** A way between two places that has no straight line: round the fountain, past the tables, through a gap in the hedge. The end itself is left out. */
  private thread(a: { x: number; z: number }, b: { x: number; z: number }, most: number) {
    const G = 0.55, n = 96, cx = (a.x + b.x) / 2, cz = (a.z + b.z) / 2, at = (i: number) => ({ x: cx + (i % n - n / 2) * G, z: cz + (Math.floor(i / n) - n / 2) * G });
    const cell = (p: { x: number; z: number }) => Math.round((p.x - cx) / G + n / 2) + n * Math.round((p.z - cz) / G + n / 2);
    if (Math.hypot(a.x - b.x, a.z - b.z) > n * G * 0.8) return undefined;
    const from = cell(a), to = cell(b), cost = new Float32Array(n * n).fill(Infinity), via = new Int32Array(n * n).fill(-1), done = new Uint8Array(n * n), goal = at(to);
    // Buckets of about a third of a metre do for a queue.
    const queue: number[][] = [], put = (i: number, c: number) => { const p = at(i), k = Math.floor((c + Math.hypot(p.x - goal.x, p.z - goal.z)) * 3); (queue[k] ??= []).push(i); };
    cost[from] = 0; put(from, 0);
    const known = new Uint8Array(n * n), free = (i: number, q: { x: number; z: number }) => (known[i] ||= this.open(q.x, q.z, 0.34) && !((this.net.query(q.x, q.z, true)?.kerb ?? 1) < -0.05) ? 1 : 2) === 1;
    let found = false, looked = 0;
    for (let k = 0; k < queue.length && k < (most + 6) * 3 && looked < 2200 && !found; k++) for (const i of queue[k] ?? []) {
      if (done[i]) continue; done[i] = 1; looked++; if (i === to) { found = true; break; }
      const p = at(i), u = i % n, v = Math.floor(i / n);
      for (let du = -1; du <= 1; du++) for (let dv = -1; dv <= 1; dv++) {
        if ((!du && !dv) || u + du < 0 || v + dv < 0 || u + du >= n || v + dv >= n) continue;
        const j = i + du + dv * n; if (done[j]) continue; const c = cost[i] + G * (du && dv ? 1.414 : 1); if (c >= cost[j]) continue;
        const q = at(j); if (j !== to && !free(j, q)) continue; if (!this.terrain.canStep(p.x, p.z, q.x, q.z, false, true)) continue;
        cost[j] = c; via[j] = i; put(j, c);
      }
    }
    if (!found) return undefined;
    const back = [b]; for (let i = via[to]; i >= 0 && i !== from; i = via[i]) back.push(at(i)); back.push(a); back.reverse();
    // Pull it straight wherever it can be walked straight.
    const out = [a]; let i = 0;
    while (i < back.length - 1) { let k = back.length - 1; while (k > i + 1 && !this.clear(back[i].x, back[i].z, back[k].x, back[k].z)) k--; if (k === i + 1 && !this.clear(back[i].x, back[i].z, back[k].x, back[k].z)) return undefined; if (k < back.length - 1) out.push(back[k]); i = k; }
    return out;
  }

  // ---- places --------------------------------------------------------------------------------------
  /** How a place is reached from the nearest pavement: `line` runs from the end by the pavement to the place. Its last `loose` pieces (up the steps, in at the door) are not looked at. */
  reach(line: { x: number; z: number }[], most: number, loose = 0): Reach | undefined {
    const from = line[0]; if (!this.open(from.x, from.z, 0.24)) return undefined;
    for (let i = 1; i < line.length - loose; i++) if (!this.clear(line[i - 1].x, line[i - 1].z, line[i].x, line[i].z, false)) return undefined;
    const found: { edge: Edge; s: number; d: number }[] = [];
    for (const e of this.net.edges) {
      if (e.kind === 'yard') continue;
      let best = Infinity, s = 0;
      for (let i = 0; i < e.n; i++) { const d = (e.x[i] - from.x) ** 2 + (e.z[i] - from.z) ** 2; if (d < best) { best = d; s = i * e.step; } }
      const d = Math.sqrt(best); if (d < most + e.hw + 3) found.push({ edge: e, s, d: d - e.hw });
    }
    found.sort((a, b) => a.d - b.d);
    const end = (edge: Edge, side: Side, s: number, pts: { x: number; z: number }[]): Reach => {
      const all = [...pts, ...line]; let far = 0; for (let i = 1; i < all.length; i++) far += Math.hypot(all[i].x - all[i - 1].x, all[i].z - all[i - 1].z);
      return { edge, side, s, pts: all, far };
    };
    const tries: { edge: Edge; side: Side; s: number; p: { x: number; z: number } }[] = [];
    // A pavement with room for two first; the narrow verge of a hill road only for a gate that opens on it.
    for (const room of [true, false]) for (const { edge, s: rough } of found.slice(0, 4)) {
      let s = rough;
      for (let k = 0; k < 2; k++) { const f = this.net.frame(edge, s); s += (from.x - f.x) * f.tx + (from.z - f.z) * f.tz; }
      s = Math.max(edge.t0 + 0.4, Math.min(edge.t1 - 0.4, s));
      const f = this.net.frame(edge, s), side: Side = edge.foot || (from.x - f.x) * -f.tz + (from.z - f.z) * f.tx >= 0 ? 1 : -1;
      if (this.wide(edge, side) !== room) continue;
      const t = this.track(edge, side);
      for (const slip of [0, 1.2, -1.2, 2.6, -2.6, 4.5, -4.5]) {
        const q = s + slip; if (q < edge.t0 + 0.3 || q > edge.t1 - 0.3) continue;
        const p = this.net.frame(edge, q, this.lat(t, edge, q)), d = Math.hypot(p.x - from.x, p.z - from.z);
        if (d > (room ? most : 5) || !this.open(p.x, p.z)) continue;
        if (!slip) tries.push({ edge, side, s: q, p: { x: p.x, z: p.z } });
        if (this.clear(p.x, p.z, from.x, from.z)) return end(edge, side, q, [{ x: p.x, z: p.z }]);
      }
    }
    for (const { edge, side, s, p } of tries.slice(0, 2)) { const pts = this.thread(p, from, most * 1.8); if (pts) return end(edge, side, s, pts); }
    return undefined;
  }
  private lat(t: Track, e: Edge, s: number) { const u = Math.max(0, Math.min(t.lat.length - 1.001, (s - e.t0) / (e.t1 - e.t0) * (t.lat.length - 1))), i = Math.floor(u); return t.lat[i] + (t.lat[i + 1] - t.lat[i]) * (u - i); }

  // ---- finding the way -----------------------------------------------------------------------------
  /** The shortest way from one place to another, or nothing when it is further than `most` metres. */
  route(a: Reach, b: Reach, most = 420): Way | undefined {
    const { nodes } = this, round = ++this.round, open: number[] = [];
    const rate = (p: Spot) => this.wide(p.edge, p.side) ? 1 : 2.4;
    const touch = (id: number, cost: number, from: number, via?: Link) => {
      const n = nodes[id];
      if (n.seen !== round) { n.seen = round; n.cost = Infinity; open.push(id); }
      if (cost < n.cost) { n.cost = cost; n.from = from; n.via = via; }
    };
    const beside = (p: Spot) => {
      const list = this.stops.get(this.key(p.edge, p.side))!, out: number[] = []; let lo = -1, hi = -1;
      for (const i of list) if (nodes[i].s <= p.s) lo = i; else { hi = i; break; }
      if (lo >= 0) out.push(lo); if (hi >= 0) out.push(hi); return out;
    };
    const same = a.edge === b.edge && (a.edge.foot || a.side === b.side);
    let best = same ? Math.abs(a.s - b.s) * rate(a) : Infinity, last = -1;
    for (const i of beside(a)) touch(i, Math.abs(nodes[i].s - a.s) * rate(a), -1);
    const goal = new Map(beside(b).map(i => [i, Math.abs(nodes[i].s - b.s) * rate(b)]));
    for (;;) {
      let at = -1, c = Infinity, w = 0;
      for (let q = 0; q < open.length; q++) if (nodes[open[q]].cost < c) { c = nodes[open[q]].cost; at = open[q]; w = q; }
      if (at < 0 || c >= best || c > most) break;
      open[w] = open[open.length - 1]; open.pop(); nodes[at].done = round;
      const end = goal.get(at); if (end !== undefined && c + end < best) { best = c + end; last = at; }
      for (const l of nodes[at].links) if (nodes[l.to].done !== round) touch(l.to, c + l.cost, at, l);
    }
    if (!Number.isFinite(best)) return undefined;
    const chain: number[] = []; for (let i = last; i >= 0; i = nodes[i].from) chain.push(i); chain.reverse();
    return this.lay(a, b, chain);
  }

  /** Put the pieces of a walk down as one line. */
  private lay(a: Reach, b: Reach, chain: number[]) {
    const X: number[] = [], Z: number[] = [], L: number[] = [], H: number[] = [], over: { from: number; to: number; edge: Edge; s: number }[] = [];
    const put = (x: number, z: number, lo = 0, hi = 0) => {
      const n = X.length; if (n && Math.hypot(x - X[n - 1], z - Z[n - 1]) < 0.05) { L[n - 1] = Math.max(L[n - 1], lo); H[n - 1] = Math.min(H[n - 1], hi); return; }
      X.push(x); Z.push(z); L.push(lo); H.push(hi);
    };
    const along = (e: Edge, side: Side, s0: number, s1: number) => {
      const t = this.track(e, side), n = t.lat.length - 1, dir = s1 >= s0 ? 1 : -1, count = Math.max(1, Math.ceil(Math.abs(s1 - s0) / STEP));
      for (let i = 0; i <= count; i++) {
        const s = s0 + (s1 - s0) * i / count, u = Math.max(0, Math.min(n - 1e-3, (s - e.t0) / (e.t1 - e.t0) * n)), k = Math.floor(u), w = u - k, mix = (v: Float32Array) => v[k] + (v[k + 1] - v[k]) * w;
        const f = this.net.frame(e, s, mix(t.lat)), lo = mix(t.lo), hi = mix(t.hi);
        // `lo` and `hi` are measured across the way they are walking.
        put(f.x, f.z, dir > 0 ? lo : -hi, dir > 0 ? hi : -lo);
      }
    };
    for (let i = a.pts.length - 1; i > 0; i--) put(a.pts[i].x, a.pts[i].z);
    let at: Spot = a;
    for (const id of chain) {
      const n = this.nodes[id], via = id === chain[0] ? undefined : n.via;
      if (!via || via.kind === 'along') along(n.edge, n.side, at.s, n.s);
      else if (via.kind === 'turn') for (const p of via.line!) put(p.x, p.z);
      else {
        const from = X.length - 1, p = this.net.frame(n.edge, n.s, this.lat(this.track(n.edge, n.side), n.edge, n.s));
        // Straight over: from the kerb on this side to the kerb on that one.
        const inner = this.net.frame(n.edge, n.s, -n.side * (n.edge.hw + 0.3)), outer = this.net.frame(n.edge, n.s, n.side * (n.edge.hw + 0.3));
        if (from >= 0) put(inner.x, inner.z); over.push({ from: X.length - 1, to: X.length, edge: n.edge, s: n.s }); put(outer.x, outer.z); put(p.x, p.z);
      }
      at = n;
    }
    along(b.edge, b.side, chain.length ? at.s : a.s, b.s);
    for (let i = 1; i < b.pts.length; i++) put(b.pts[i].x, b.pts[i].z);
    const n = X.length, run = new Float32Array(n);
    for (let i = 1; i < n; i++) run[i] = run[i - 1] + Math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]);
    if (n < 2) return undefined;
    // Somebody keeping to one side comes back to the middle in good time for a corner or a crossing.
    for (const [list, sign] of [[L, -1], [H, 1]] as const) {
      for (let i = 0; i < n; i++) list[i] = Math.max(0, list[i] * sign);
      for (let i = 1; i < n; i++) list[i] = Math.min(list[i], list[i - 1] + (run[i] - run[i - 1]) * 0.45);
      for (let i = n - 2; i >= 0; i--) list[i] = Math.min(list[i], list[i + 1] + (run[i + 1] - run[i]) * 0.45);
      for (let i = 0; i < n; i++) list[i] *= sign;
    }
    return new Way(Float32Array.from(X), Float32Array.from(Z), run, Float32Array.from(L), Float32Array.from(H), over.map(o => ({ ...o, from: run[o.from], to: run[Math.min(n - 1, o.to)] })));
  }

  /** The height of the ground underfoot, kerbs included. */
  height(x: number, z: number) { return this.terrain.ground(x, z); }
}
