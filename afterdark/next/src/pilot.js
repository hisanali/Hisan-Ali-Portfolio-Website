// Following a planned route: the line on the map, how far is left, what the next turn is, and hands that can drive it. No renderer in here.
import { pointOn } from './net.js';
import { wrap, clamp } from './math.js';
/** a route from the net as one list of points [x, z, top speed], with running distance and the turns named */
export function plan(route) {
  const pts = [], turns = [], P = [0, 0]; let len = 0; const add = (x, z, v) => { const l = pts.at(-1); if (l) { const d = Math.hypot(x - l[0], z - l[1]); if (d < .4) return; len += d; } pts.push([x, z, v, len]); };
  route.path.forEach((l, i) => { const a = i ? 0 : route.s0, b = i === route.path.length - 1 ? Math.max(a, route.s1) : l.len; if (l.turn && l.way !== 's') turns.push({ at: len, way: l.way, road: l.b.road.name }); for (let s = a; s < b; s += 3) { pointOn(l, s, P); add(P[0], P[1], l.v); } pointOn(l, b, P); add(P[0], P[1], l.v); });
  return { pts, turns, len, i: 0 };
}
/** where on the plan you are: moves only forwards unless you are far off it */
export function follow(p, x, z) { let b = p.i, bd = 1e9; const e = Math.min(p.pts.length, p.i + 40); for (let i = Math.max(0, p.i - 4); i < e; i++) { const q = p.pts[i], d = Math.hypot(q[0] - x, q[1] - z); if (d < bd) { bd = d; b = i; } } p.i = b; p.off = bd; p.left = p.len - p.pts[b][3] + (b === p.pts.length - 1 ? bd : 0); p.next = p.turns.find(t => t.at > p.pts[b][3] - 4) || null; return p; }
/** hands and feet: what to press to stay on the plan */
export function hands(p, d, top = 14) {
  follow(p, d.x, d.z); const look = 4.5 + Math.abs(d.u) * .55, s = p.pts[p.i][3]; let k = p.i; while (k < p.pts.length - 1 && p.pts[k][3] < s + look) k++; const q = p.pts[k], a = wrap(Math.atan2(q[0] - d.x, q[1] - d.z) - d.yaw);
  let v = Math.min(top, q[2] * 1.1); for (let i = p.i; i < p.pts.length - 6 && p.pts[i][3] < s + 60; i += 2) { const A = p.pts[i], B = p.pts[i + 3], C = p.pts[i + 6], t = Math.abs(wrap(Math.atan2(C[0] - B[0], C[1] - B[1]) - Math.atan2(B[0] - A[0], B[1] - A[1]))), r = t > .02 ? Math.hypot(C[0] - A[0], C[1] - A[1]) / 2 / t : 999, vv = Math.sqrt(3.2 * r); v = Math.min(v, Math.sqrt(vv * vv + 2 * 3 * Math.max(0, A[3] - s))); } v = Math.min(v, Math.sqrt(2 * 2.5 * Math.max(0, p.left - 1)));
  const e = v - d.u; return { steer: clamp(a * 2.6, -1, 1), gas: e > 0 ? clamp(e * .5, 0, 1) : 0, brake: e < -.6 && d.u > .3 ? clamp(-e * .25, 0, 1) : 0, still: 1 };
}
