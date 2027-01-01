// Roads as numbers: centre lines, driving lanes, the turns between them, pavements and crossings. Traffic, walkers, signals and the route finder all read this. No renderer in here.
import { height } from './ground.js';

export const LANE = 1.75, STEP = 2;
const hyp = Math.hypot, dirOf = (a, b) => { const l = hyp(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
/** a line of evenly spaced points, shifted `off` metres to the right of travel */
function run(pts, off, t0 = 0, t1 = 0) {
  const P = pts.map((p, i) => { const a = pts[i - 1] || p, b = pts[i + 1] || p, d0 = i ? dirOf(a, p) : dirOf(p, b), d1 = i < pts.length - 1 ? dirOf(p, b) : d0; let nx = -(d0[1] + d1[1]), nz = d0[0] + d1[0]; const l = hyp(nx, nz) || 1; nx /= l; nz /= l; const k = Math.max(.6, nx * -d0[1] + nz * d0[0]); return [p[0] + nx * off / k, p[1] + nz * off / k]; });
  const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + hyp(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = S[S.length - 1] - t0 - t1, n = Math.max(2, Math.round(L / STEP) + 1), o = []; let j = 0; for (let i = 0; i < n; i++) { const s = t0 + L * i / (n - 1); while (j < S.length - 2 && S[j + 1] < s) j++; const u = (s - S[j]) / (S[j + 1] - S[j] || 1); o.push([P[j][0] + (P[j + 1][0] - P[j][0]) * u, P[j][1] + (P[j + 1][1] - P[j][1]) * u]); } return line(o, L);
}
const line = (p, len) => ({ p, len, step: len / (p.length - 1) });
export function pointOn(l, s, out) { const f = Math.max(0, Math.min(l.p.length - 1.0001, s / l.step)), i = Math.floor(f), u = f - i, a = l.p[i], b = l.p[i + 1]; out[0] = a[0] + (b[0] - a[0]) * u; out[1] = a[1] + (b[1] - a[1]) * u; return out; }
export const headOn = (l, s) => { const i = Math.max(0, Math.min(l.p.length - 2, Math.floor(s / l.step))), a = l.p[i], b = l.p[i + 1]; return Math.atan2(b[0] - a[0], b[1] - a[1]); };
function bend(a, da, b, db) { const d = hyp(b[0] - a[0], b[1] - a[1]), k = d * .42, p = [], n = 14, c = [a[0] + da[0] * k, a[1] + da[1] * k], e = [b[0] - db[0] * k, b[1] - db[1] * k], raw = []; for (let i = 0; i <= 40; i++) { const t = i / 40, u = 1 - t, q = u * u * u, r = 3 * u * u * t, s = 3 * u * t * t, w = t * t * t; raw.push([a[0] * q + c[0] * r + e[0] * s + b[0] * w, a[1] * q + c[1] * r + e[1] * s + b[1] * w]); } const l = run(raw, 0); return l; }

export class Net {
  constructor() { this.nodes = new Map(); this.roads = []; this.lanes = []; this.turns = []; this.crossings = []; this.walk = []; this.edges = []; }
  node(id, x, z, o = {}) { const n = { id, x, z, r: 12, in: [], out: [], turns: [], held: new Set(), ...o }; this.nodes.set(id, n); return n; }
  /** pts run from node a to node b; `side` gives the two pavement lines as offsets to the right (+) and left (-) */
  road(id, a, b, mid = [], o = {}) { const A = this.nodes.get(a), B = this.nodes.get(b), r = { id, a: A, b: B, pts: [[A.x, A.z], ...mid, [B.x, B.z]], w: 3.5, v: 13.9, name: id, y: -.14, ...o }; this.roads.push(r); return r; }
  build() {
    for (const r of this.roads) { r.len = r.pts.reduce((s, p, i) => i ? s + hyp(p[0] - r.pts[i - 1][0], p[1] - r.pts[i - 1][1]) : 0, 0); const ta = r.a.r, tb = r.b.r; r.lanes = (r.oneway ? [0] : [0, 1]).map(k => { const l = Object.assign(run(k ? [...r.pts].reverse() : r.pts, r.lane || LANE, k ? tb : ta, k ? ta : tb), { road: r, dir: k ? -1 : 1, from: k ? r.b : r.a, to: k ? r.a : r.b, trim: k ? tb : ta, v: r.v, cars: [], stops: [], id: this.lanes.length, next: [] }); this.lanes.push(l); l.from.out.push(l); l.to.in.push(l); return l; }); }
    for (const n of this.nodes.values()) for (const i of n.in) for (const o of n.out) {
      if (o.road === i.road && n.in.length > 1) continue; const a = i.p[i.p.length - 1], b = o.p[0], da = dirOf(i.p[i.p.length - 2], a), db = dirOf(b, o.p[1]), t = o.road === i.road ? run(loop(a, da, b, n.turn || 6), 0) : bend(a, da, b, db), x = da[0] * db[1] - da[1] * db[0], d = da[0] * db[0] + da[1] * db[1];
      Object.assign(t, { turn: 1, node: n, a: i, b: o, next: [o], cars: [], stops: [], way: o.road === i.road ? 'u' : d > .8 ? 's' : x > 0 ? 'r' : 'l', id: 1e5 + this.turns.length }); t.v = t.way === 's' ? Math.min(i.v, o.v) : t.way === 'u' ? 3.6 : t.way === 'r' ? 4.6 : 6.2; i.next.push(t); n.turns.push(t); this.turns.push(t);
    }
    for (const n of this.nodes.values()) for (const t of n.turns) t.hits = new Set(n.turns.filter(u => u !== t && u.a !== t.a && (u.b === t.b || near(t, u, 2.9)))), t.wide = new Set(n.turns.filter(u => u !== t && u.a !== t.a && (u.b === t.b || near(t, u, 4.6)))); // `wide`: a bus swings out; same way in never clashes: they follow one another
    return this;
  }
  /** people cross road r at distance s from its start */
  crossing(r, s, kind = 'zebra') { const p = run(r.pts, 0), c = [0, 0]; pointOn(p, s, c); const h = headOn(p, s), x = { id: this.crossings.length, road: r, s, x: c[0], z: c[1], yaw: h, kind, on: 0, wait: 0, w: r.w, state: 'go', t: 0, press: 0 }; this.crossings.push(x); for (const l of r.lanes) { const q = l.dir > 0 ? s - l.trim : r.len - s - l.trim; if (q > 4 && q < l.len) l.stops.push({ s: q - 3.7, x }); l.stops.sort((a, b) => a.s - b.s); } return x; }
  /** lanes (or pavements) with any part within `r` of here; remembered until you have moved on */
  close(list, x, z, r) { const C = (this.near ||= new Map()), q = C.get(list); if (q && q.n === list.length && Math.hypot(q.x - x, q.z - z) < 25) return q.l; const at = o => { let b = o.bound; if (!b) { const P = o.p || [[o.a.x, o.a.z], [o.b.x, o.b.z]]; b = o.bound = [1e9, -1e9, 1e9, -1e9]; for (const p of P) { b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); } } return hyp(Math.max(0, b[0] - x, x - b[1]), Math.max(0, b[2] - z, z - b[3])); }; const l = list.filter(o => at(o) < r + 25); C.set(list, { x, z, l, n: list.length }); return l; }
  // ---- pavements
  spot(x, z, o) { const n = { x, z, e: [], ...o }; this.walk.push(n); return n; }
  link(a, b, x) { const e = { a, b, x, len: hyp(a.x - b.x, a.z - b.z) }; a.e.push(e); b.e.push(e); this.edges.push(e); return e; }
  /** signals at crossings: people press, traffic is held after a fair green */
  lights(dt) { for (const c of this.crossings) { if (c.kind !== 'signal') continue; c.t += dt; if (c.state === 'go' && c.press && c.t > 9) { c.state = 'amber'; c.t = 0; } else if (c.state === 'amber' && c.t > 3) { c.state = 'stop'; c.t = 0; } else if (c.state === 'stop' && c.t > 1.2 && !c.walk) { c.walk = 1; c.press = 0; } else if (c.state === 'stop' && c.t > 9 && c.walk === 1) { c.walk = 2; } else if (c.state === 'stop' && c.t > 12 && !c.on || c.t > 26 && c.state === 'stop') { c.state = 'go'; c.walk = 0; c.t = 0; } }
    for (const n of this.nodes.values()) if (n.signal) { n.t = (n.t || 0) + dt; const P = n.phases ||= phases(n), T = 13, k = Math.floor(n.t / (T + 4.5)) % P.length, u = n.t % (T + 4.5); n.phase = k; n.show = u < T ? 'go' : u < T + 3 ? 'amber' : 'stop'; } }
  allowed(lane) { const n = lane.to; if (!n.signal) return 1; const P = n.phases || (n.phases = phases(n)); return P[n.phase || 0].includes(lane) ? n.show === 'go' ? 1 : n.show === 'amber' ? .5 : 0 : 0; }
  /** nearest lane going roughly the way asked, for placing cars and for directions */
  nearest(x, z, yaw) { let best = null, bd = 1e9; for (const l of this.lanes) { const k = Math.max(1, Math.round(6 / l.step)); for (let i = 0; i < l.p.length; i += k) { const d = hyp(l.p[i][0] - x, l.p[i][1] - z) + (yaw === undefined ? 0 : (1 - Math.cos(headOn(l, i * l.step) - yaw)) * 6); if (d < bd) { bd = d; best = { lane: l, s: i * l.step, d }; } } } return best; }
  /** the shortest drive between two places: a list of lanes and turns */
  route(from, to, yaw) {
    const A = this.nearest(...from, yaw), B = this.nearest(...to); if (!A || !B) return null; const same = B.lane.road.lanes; if (same.includes(A.lane) && A.lane === B.lane && B.s > A.s) return { path: [A.lane], s0: A.s, s1: B.s, end: B };
    const cost = new Map([[A.lane, A.lane.len - A.s]]), prev = new Map(), open = [A.lane], done = new Set(); while (open.length) { let bi = 0; for (let i = 1; i < open.length; i++) if (cost.get(open[i]) < cost.get(open[bi])) bi = i; const l = open.splice(bi, 1)[0]; if (same.includes(l) && (l !== A.lane || done.has(l))) { const path = [l]; let q = l; while (prev.has(q)) { const t = prev.get(q); path.unshift(t.a, t); q = t.a; if (q === A.lane) break; } return { path, s0: A.s, s1: l === B.lane ? B.s : Math.max(0, l.len - (B.s + 0)), end: B }; } done.add(l); for (const t of l.next) { const o = t.b, c = cost.get(l) + t.len + o.len + (t.way === 'u' ? 60 : 0); if (!(c >= (cost.get(o) ?? 1e9))) { if (o === A.lane) continue; cost.set(o, c); prev.set(o, t); if (!open.includes(o)) open.push(o); } } } return null;
  }
}
const loop = (a, d, b, r) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], R = hyp(a[0] - b[0], a[1] - b[1]) / 2, sx = (a[0] - m[0]) / R, sz = (a[1] - m[1]) / R, p = [a]; const W = Math.max(R, r); for (let i = 1; i < 24; i++) { const t = Math.PI * i / 24, c = Math.cos(t), s = Math.sin(t), wide = R + (W - R) * Math.sin(t) ** 2; p.push([m[0] + sx * wide * c + d[0] * W * 1.3 * s, m[1] + sz * wide * c + d[1] * W * 1.3 * s]); } p.push(b); return p; };
const near = (t, u, d) => { for (let i = 0; i < t.p.length; i++) for (let j = 0; j < u.p.length; j++) if (hyp(t.p[i][0] - u.p[j][0], t.p[i][1] - u.p[j][1]) < d) return true; return false; };
const phases = n => { const G = []; for (const l of n.in) { const a = headOn(l, l.len), g = G.find(g => Math.abs(Math.cos(headOn(g[0], g[0].len) - a)) > .8); if (g) g.push(l); else G.push([l]); } return G; };
export const roadY = (x, z) => height(x, z);
