// Traffic and footpaths over the real streets: the map's lines are joined where they meet, then every stretch between two corners becomes a road.
import { Net } from '../net.js';
import { WAYS, LIMIT, near, collide, toSeg } from './ground.js';
export const SIGNALS = [];
const hyp = Math.hypot, len = p => p.slice(1).reduce((s, q, i) => s + hyp(q[0] - p[i][0], q[1] - p[i][1]), 0);
/** the roundabout by its real corners, driven anticlockwise; every arm splits round an island */
export const RING = { x: -112.4, z: 182.3, r: 14.6, c: { NE: [-101.5, 172.3], NW: [-123.2, 171.2], SW: [-122.7, 193.9], SE: [-101.3, 192.1] } };
const RINGWAYS = [4, 5, 13, 14, 15, 16, 17, 20], ARMS = [[18, 'SE', 0], [19, 'NE', 1], [12, 'NE', 0], [11, 'NW', 1], [10, 'NW', 0], [7, 'SW', 1], [3, 'SW', 0], [25, 'SE', 1]]; // way, corner, 1 when it leads into the ring
/** pull the drawn lines apart into corners and stretches */
export function graph() {
  const skip = new Set([...RINGWAYS, ...ARMS.map(a => a[0])]), L = WAYS.filter(w => 'str'.includes(w.k) && !skip.has(w.id)), P = [], id = (x, z) => { for (let i = 0; i < P.length; i++) if (hyp(P[i][0] - x, P[i][1] - z) < 1.3) return i; P.push([x, z]); return P.length - 1; };
  const S = L.map(w => { const l = []; for (const [x, z] of w.p) { const k = id(x, z); if (l.at(-1) !== k) l.push(k); } return { k: w.k, l }; }).filter(s => s.l.length > 1), deg = P.map(() => 0); for (const { l } of S) l.forEach((k, i) => { deg[k] += i && i < l.length - 1 ? 2 : 1; });
  const ends = new Set(ARMS.map(([w]) => WAYS[w].p).flatMap(p => [id(...p[0]), id(...p.at(-1))])), hub = k => deg[k] !== 2 || ends.has(k); let E = [];
  for (const { k, l } of S) { let a = 0; for (let i = 1; i < l.length; i++) if (hub(l[i]) || i === l.length - 1) { E.push({ k, l: l.slice(a, i + 1) }); a = i; } }
  // join pieces that only change name, not direction
  for (let go = 1; go;) { go = 0; for (const e of E) { const z = e.l.at(-1); if (hub(z)) { const y = e.l[0]; if (hub(y)) continue; e.l.reverse(); } const q = e.l.at(-1), f = E.find(o => o !== e && (o.l[0] === q || o.l.at(-1) === q)); if (!f) continue; if (f.l[0] !== q) f.l.reverse(); e.l = [...e.l, ...f.l.slice(1)]; if (f.k === 't') e.k = 't'; E = E.filter(o => o !== f); go = 1; break; } }
  // corners a few metres apart are one corner to a driver
  const to = P.map((_, i) => i), root = i => (to[i] ?? i) === i ? i : root(to[i]); for (const e of E) { e.p = e.l.map(k => P[k]); e.a = e.l[0]; e.b = e.l.at(-1); } for (let go = 1; go;) { go = 0; for (const e of E) { const a = root(e.a), b = root(e.b); if (a !== b && len(e.p) < 11.5) { const m = [(P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2]; P[a] = m; to[b] = a; e.gone = 1; go = 1; } else if (a === b && len(e.p) < 40) e.gone = 1; } E = E.filter(e => !e.gone); }
  for (const e of E) { e.a = root(e.a); e.b = root(e.b); e.p = [P[e.a], ...e.p.slice(1, -1), P[e.b]]; e.len = len(e.p); }
  return { P, E: E.filter(e => e.len > 11), root, id };
}
export function city() {
  const n = new Net(), { P, E, root, id } = graph(), at = new Map(), node = (k, x, z, o) => { if (!at.has(k)) at.set(k, n.node(k, x, z, o)); return at.get(k); }, short = new Map(); for (const e of E) for (const k of [e.a, e.b]) short.set(k, Math.min(short.get(k) ?? 99, e.len)); for (const [w] of ARMS) for (const q of [WAYS[w].p[0], WAYS[w].p.at(-1)]) if (hyp(q[0] - RING.x, q[1] - RING.z) > 20) short.set(root(id(...q)), 22);
  for (const [k, s] of short) node(k, ...P[k], { r: Math.max(3.4, Math.min(8.5, s / 2.7)), turn: 4.6 });
  E.forEach((e, i) => { e.R = n.road(i, e.a, e.b, e.p.slice(1, -1), { w: e.k === 't' ? 5.4 : 3.6, lane: e.k === 't' ? 2.55 : 1.75, v: e.k === 't' ? 14.5 : 9.7, y: 0 }); e.R.main = e.k === 't'; });
  // round and round
  const C = RING.c, ang = p => Math.atan2(p[1] - RING.z, p[0] - RING.x); for (const k in C) node(k, ...C[k], { r: 4.2 });
  for (const [a, b] of [['NE', 'NW'], ['NW', 'SW'], ['SW', 'SE'], ['SE', 'NE']]) { let u = ang(C[a]), v = ang(C[b]); while (v > u) v -= Math.PI * 2; const mid = []; for (let i = 1; i < 6; i++) { const t = u + (v - u) * i / 6; mid.push([RING.x + Math.cos(t) * RING.r, RING.z + Math.sin(t) * RING.r]); } n.road('o' + a, a, b, mid, { oneway: 1, lane: .01, v: 6.6, y: 0 }); }
  for (const [w, c, into] of ARMS) { let p = WAYS[w].p.map(q => [...q]); const far = q => hyp(q[0] - RING.x, q[1] - RING.z); if ((far(p[0]) > far(p.at(-1))) !== !!into) p.reverse(); const o = into ? p[0] : p.at(-1), k = root(id(...o)); if (!at.has(k)) node(k, ...o, { r: 6 }); n.road('a' + w, into ? k : c, into ? c : k, p.slice(1, -1), { oneway: 1, lane: .85, v: 8, y: 0 }); }
  for (const r of n.roads) r.small = 1; // a twelve-metre bus cannot get round these corners without its tail crossing the other lane
  n.build(); walks(n, E); return n;
}
const M = 6, inBlock = (x, z) => x > LIMIT.x0 + M && x < LIMIT.x1 - M && z > LIMIT.z0 + M && z < LIMIT.z1 - M;
const free = (x, z) => { if (!inBlock(x, z) || near(x, z).d < .5) return 0; const [a, b] = collide(x, z, .5); return hyp(a - x, b - z) < .02; };
const open = (a, b) => { const l = hyp(a.x - b.x, a.z - b.z), k = Math.ceil(l / .8); for (let i = 1; i < k; i++) if (!free(a.x + (b.x - a.x) * i / k, a.z + (b.z - a.z) * i / k)) return 0; return 1; };
/** there are hardly any pavements here: people walk the gravel edge and the shop forecourts, and cross where they please near a corner */
function walks(n, E) {
  const lines = []; for (const e of E) { const p = e.p, S = [0]; for (let i = 1; i < p.length; i++) S.push(S[i - 1] + hyp(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const w = e.R.w, at = s => { let j = 0; while (j < S.length - 2 && S[j + 1] < s) j++; const u = (s - S[j]) / (S[j + 1] - S[j]), a = p[j], b = p[j + 1], l = S[j + 1] - S[j]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, -(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    for (const s of [-1, 1]) { const got = []; const m = Math.max(1, Math.round((e.len - 14) / 17)); for (let i = 0; i <= m; i++) { const u = 7 + (e.len - 14) * i / m, [x, z, nx, nz] = at(u), h = ((i * 37 + e.R.id * 11 + (s > 0 ? 5 : 0)) % 7) / 7; for (const o of [1.5 + h * 1.9, 1.2, 2.2, 3.4, 4.6, .8]) { const X = x + nx * s * (w + o), Z = z + nz * s * (w + o); if (free(X, Z)) { const q = n.spot(X, Z, { tight: o < 1.4 }); q.u = u; got.push(q); break; } } } for (let i = 1; i < got.length; i++) if (got[i].u - got[i - 1].u < 26 && open(got[i - 1], got[i])) n.link(got[i - 1], got[i]); lines.push(got); }
    // across, near each end and now and then between
    const A = lines.at(-2), B = lines.at(-1); let last = -99; for (const a of A) { const b = B.find(q => Math.abs(q.u - a.u) < 1); if (!b || a.u - last < (e.R.main ? 60 : 44) && a !== A.at(-1)) continue; const L0 = e.R.lanes[0], L1 = e.R.lanes[1]; if (a.u - L0.trim < 4.4 || e.len - a.u - (L1?.trim || 0) < 4.4) continue; last = a.u; n.link(a, b, n.crossing(e.R, a.u, 'zebra')); } }
  // corners: from the edge of one street to the edge of the next, never over tarmac
  const all = n.walk; for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const a = all[i], b = all[j], d = hyp(a.x - b.x, a.z - b.z); if (d > 30 || a.e.some(e => e.a === b || e.b === b) || a.e.length > 3) continue; if (open(a, b)) n.link(a, b); }
  // nobody is left on a patch with no way off it
  const seen = new Set(); let best = []; for (const s of all) { if (seen.has(s)) continue; const c = [s]; seen.add(s); for (let i = 0; i < c.length; i++) for (const e of c[i].e) for (const q of [e.a, e.b]) if (!seen.has(q)) { seen.add(q); c.push(q); } if (c.length < 4) for (const q of c) q.lone = 1; if (c.length > best.length) best = c; } n.edges = n.edges.filter(e => !e.a.lone); n.walk = n.walk.filter(q => !q.lone); n.linked = best.length;
}
void toSeg;
