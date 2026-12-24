// Drivers. Each keeps a lane, a gap, a speed that suits the bend, and stops for lights, for people, and for you.
import { MOVING, height } from './ground.js';
import { pointOn } from './net.js';
import { wrap, clamp } from './math.js';

const PAINT = [[.86, .87, .87], [.86, .87, .87], [.78, .77, .74], [.55, .57, .59], [.30, .32, .34], [.03, .033, .037], [.03, .033, .037], [.42, .05, .045], [.06, .11, .24], [.62, .55, .42], [.10, .16, .15]], A = 1.7, B = 2.4, S0 = 2.2, T = 1.35, P = [0, 0], Q = [0, 0];
const MIX = ['sedan', 'sedan', 'suv', 'suv', 'suv', 'hatch', 'pickup', 'pickup', 'wagon', 'van'];
export class Traffic {
  constructor(net, fleet, max, rand = Math.random) { this.net = net; this.fleet = fleet; this.max = max; this.rand = rand; this.cars = []; this.wait = 0; this.horn = 0; this.near = 150; this.density = 1; }
  pick() { const r = this.rand; if (!this.cars.some(c => c.type === 6) && r() < .12) return 6; return this.fleet.type(MIX[Math.floor(r() * MIX.length)]); }
  put(lane, s, type) {
    const T0 = this.fleet.types[type], r = this.rand, len = T0.len, c = { type, lane, s, v: lane.v * .8, a: 0, x: 0, y: 0, z: 0, yaw: 0, pitch: 0, vp: 0, roll: 0, spin: 0, steer: 0, col: type === 6 ? [.93, .94, .94] : type === this.fleet.type('van') ? [.88, .88, .87] : PAINT[Math.floor(r() * PAINT.length)], lit: [0, 0, 0, 0], len, L: T0.zf - T0.zr, zf: T0.zf, zr: T0.zr, front: T0.hi[2] - T0.zf, tail: T0.zf - T0.lo[2], hw: T0.hw, keen: .84 + r() * .3, id: Math.floor(r() * 1e6), stuck: 0, body: null };
    pointOn(lane, s, P); pointOn(lane, Math.max(0, s - 1), Q); let dx = P[0] - Q[0], dz = P[1] - Q[1], l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; c.fx = P[0]; c.fz = P[1]; c.rx = P[0] - dx * c.L; c.rz = P[1] - dz * c.L; c.body = { x: 0, z: 0, yaw: 0, hw: T0.hw, hl: len / 2, car: c, v: 0 }; this.place(c, 0); c.next = this.choose(lane, c); this.cars.push(c); lane.cars.push(c); lane.cars.sort((a, b) => a.s - b.s); MOVING.add(c.body); return c;
  }
  drop(c) { this.cars.splice(this.cars.indexOf(c), 1); const q = c.lane.cars; q.splice(q.indexOf(c), 1); if (c.lane.turn) c.lane.node.held.delete(c); for (const n of this.net.nodes.values()) n.held.delete(c); MOVING.delete(c.body); }
  clear() { for (const c of [...this.cars]) this.drop(c); }
  choose(lane, c) { if (lane.turn) return lane.b; const n = lane.next; if (!n.length) return null; const L = c.type === 6 ? n.filter(t => t.way === 's') : n, k = L.length ? L : n; let w = k.map(t => t.way === 's' ? 3 : t.way === 'u' ? .1 : 1), s = w.reduce((a, b) => a + b, 0) * this.rand(); for (let i = 0; i < k.length; i++) if ((s -= w[i]) <= 0) return k[i]; return k[0]; }
  /** keep the streets round the player busy, adding and removing only where nobody is looking */
  stock(dt, P0, seen) {
    this.wait -= dt; for (const c of [...this.cars]) { const d = Math.hypot(c.x - P0.x, c.z - P0.z); if (d > 330 || d > 230 && !seen(c.x, c.z)) this.drop(c); } if (this.wait > 0) return; this.wait = .35; const want = Math.round(this.max * this.density); if (this.cars.length > want + 3) { const c = this.cars.find(c => !seen(c.x, c.z) && Math.hypot(c.x - P0.x, c.z - P0.z) > 60); if (c) this.drop(c); return; } if (this.cars.length >= want) return;
    for (let k = 0; k < 14; k++) { const l = this.net.lanes[Math.floor(this.rand() * this.net.lanes.length)], s = 8 + this.rand() * (l.len - 16); if (l.len < 24) continue; pointOn(l, s, P); const d = Math.hypot(P[0] - P0.x, P[1] - P0.z); if (d > 225 || d < 40 || d < 170 && seen(P[0], P[1])) continue; if (l.cars.some(c => Math.abs(c.s - s) < 22) || l.stops.some(q => Math.abs(q.s - s) < 9)) continue; const t = this.pick(); this.put(l, s, t); return; }
  }
  fill(P0, n) { for (let t = 0; t < 400 && this.cars.length < n; t++) { const l = this.net.lanes[Math.floor(this.rand() * this.net.lanes.length)], s = 8 + this.rand() * (l.len - 16); pointOn(l, s, P); const d = Math.hypot(P[0] - P0.x, P[1] - P0.z); if (d > 230 || d < 26 || l.cars.some(c => Math.abs(c.s - s) < 16) || l.stops.some(q => Math.abs(q.s - s) < 9)) continue; this.put(l, s, this.pick()); } }
  /** things = moving obstacles that do not belong to a lane: the player, their car, people on the tarmac */
  update(dt, things, night) {
    const N = this.net; for (const c of this.cars) {
      const l = c.lane, gapTo = (g, v) => { const ds = c.v * T + c.v * (c.v - v) / (2 * Math.sqrt(A * B)), q = (S0 + Math.max(0, ds)) / Math.max(.3, g); return q * q; }; let push = 0, lim = Math.min(l.v, c.type === 6 ? 11 : 99) * c.keen; if (l.turn) lim = Math.min(lim, l.v); let hold = 1e9;
      // the car ahead, on this stretch or the next two
      let d = -c.s, seg = l, nx = c.next, lead = null, look = 14 + c.v * 3.4; for (let k = 0; k < 4 && seg; k++) { const L = seg.cars; for (const o of L) { if (o === c || k === 0 && o.s <= c.s) continue; const g = d + o.s - o.tail - c.front; if (!lead || g < lead.g) lead = { g, v: o.v }; } if (lead) break; d += seg.len; if (d > look) break; if (k === 0) seg = nx; else if (seg.turn) seg = seg.b; else break; } if (lead) push = Math.max(push, gapTo(lead.g, lead.v)); if (lead && lead.g < 1) hold = Math.min(hold, lead.g);
      // someone who has turned out of our lane but whose tail is still in it
      { const from = l.turn ? l.a : l, at = l.turn ? l.a.len + c.s : c.s; for (const t of from.next) if (t !== nx && t !== l) for (const o of t.cars) { const g = from.len + o.s - o.tail - at - c.front; if (o.s < o.tail + 3.2 && g > -3 && from.len + o.s > at) push = Math.max(push, gapTo(Math.max(.3, g), o.v)); if (g < .6) hold = Math.min(hold, Math.max(0, g)); } }
      // slow for a bend before it comes
      if (!l.turn && nx) { const e = Math.max(0, l.len - c.s - 1); lim = Math.min(lim, Math.sqrt(nx.v * nx.v + 2 * 1.5 * e)); }
      // crossings
      for (const q of l.stops) { const g = q.s - c.s - c.front; if (g < -1.2 || g > look) continue; const X = q.x, can = c.v * c.v / (2 * Math.max(.4, g + .8)) < 3.6; let stop = 0; if (X.kind === 'signal') stop = X.state === 'stop' || X.state === 'amber' && can && (g > 1 || c.v < 4); else stop = X.on > 0 || X.wait > 0 && (can || c.yield === X); if (X.kind !== 'signal') c.yield = stop ? X : c.yield === X ? null : c.yield; if (stop && (can || X.on > 0)) { push = Math.max(push, gapTo(Math.max(.25, g + S0 - .5), 0)); hold = Math.min(hold, Math.max(0, g)); } if (g < 34 && X.kind !== 'signal') lim = Math.min(lim, 10.5); break; }
      // junctions: wait for the light, then for a clear way through
      if (!l.turn && nx?.turn) { const n = nx.node, g = l.len - c.s - c.front, need = c.v * c.v / 5 + 7; if (g < need) { let ok = n.held.has(c); if (!ok) { const a = N.allowed(l); let clear = a === 1 || a === .5 && c.v * c.v / (2 * Math.max(.4, g)) > 3; if (clear) for (const o of n.held) if ((c.len > 7 || o.len > 7 ? nx.wide : nx.hits).has(o.lane.turn ? o.lane : o.next)) { clear = false; break; } if (clear) { const b = nx.b.cars[0]; if (b && b.s - b.tail < c.len * .6 && b.v < 1.5) clear = false; } if (clear && (n.in.length < 3 || g < 14)) { n.held.add(c); ok = true; } } if (!ok) { push = Math.max(push, gapTo(Math.max(.25, g + S0 - .8), 0)); if (g < .8) hold = Math.min(hold, Math.max(0, g)); } } }
      // you, your car, or anyone standing in the road
      const fx = c.fx, fz = c.fz; let blocked = 0; for (const o of things) { const ox = o.x - fx, oz = o.z - fz; if (ox * ox + oz * oz > (look + 6) ** 2) continue; const sy = Math.sin(c.yaw), cy = Math.cos(c.yaw); if (ox * sy + oz * cy < -1.5) continue; const R = c.hw + .45 + (o.r || 0); let s = c.s, sg = l, base = 0; for (let k = 0; k < 24; k++) { const e = 1 + k * 1.7; if (e > look) break; let t = c.s + e, g = l; if (t > g.len) { t -= g.len; g = nx; if (!g) break; if (t > g.len) { t -= g.len; g = g.turn ? g.b : null; if (!g) break; } } pointOn(g, t, P); if (gap(o, P[0], P[1]) < R) { const v = o.v ? Math.max(0, o.v * Math.cos(o.yaw - c.yaw)) : 0, q = Math.max(.25, e - c.front - 1.0); push = Math.max(push, gapTo(q, v)); if (q < 1.2) hold = 0; blocked = 1; break; } } }
      let a = A * (1 - (c.v / Math.max(.5, lim)) ** 4 - push); a = clamp(a, -8.5, A); if (c.v > lim) a = Math.min(a, clamp((lim - c.v) * 1.4, -4, 0)); if (hold < .35 && c.v < 1.2) a = -6; c.v = Math.max(0, c.v + a * dt); c.a += (a - c.a) * Math.min(1, dt * 6); if (c.v < .02 && a <= 0) { c.v = 0; c.a *= .9; } if (blocked && c.v < .3) { c.stuck += dt; if (c.stuck > 4.5 && c.stuck - dt <= 4.5) this.horn = c; if (c.stuck > 14) c.stuck = 0; } else if (c.v > 1) c.stuck = 0;
      this.move(c, dt, night);
    }
  }
  move(c, dt, night) {
    c.s += c.v * dt; while (c.s > c.lane.len) { const l = c.lane, n = c.next; if (!n) { this.leave = c; c.s = l.len; c.v = 0; c.gone = 1; break; } c.s -= l.len; l.cars.splice(l.cars.indexOf(c), 1); c.lane = n; n.cars.push(c); if (l.turn) c.from = l.node; c.next = this.choose(n, c); } if (c.from && !c.lane.turn && c.s > c.tail + .5) { c.from.held.delete(c); c.from = null; }
    this.place(c, dt); const t = c.next?.turn ? c.next : c.lane.turn ? c.lane : null, on = t && (c.lane.turn || c.lane.len - c.s < 34) ? t.way : '', bl = ((this.clock || 0) + (c.id % 7) * .1) % .72 < .38 ? 1 : 0, L = c.lit; L[0] = night; L[1] += ((c.a < -.7 || c.v < .1 ? 1 : 0) - L[1]) * Math.min(1, dt * 14); L[2] = on === 'l' || on === 'u' ? bl : 0; L[3] = on === 'r' ? bl : 0;
  }
  /** the front axle follows the lane, the back axle is towed after it, as on a real car */
  place(c, dt) {
    pointOn(c.lane, c.s, P); const ox = c.fx, oz = c.fz; c.fx = P[0]; c.fz = P[1]; let dx = c.fx - c.rx, dz = c.fz - c.rz; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; c.rx = c.fx - dx * c.L; c.rz = c.fz - dz * c.L; c.yaw = Math.atan2(dx, dz); c.x = c.fx - dx * c.zf; c.z = c.fz - dz * c.zf; const yf = height(c.fx, c.fz), yr = height(c.rx, c.rz); const y = yf + (yr - yf) * (c.zf / c.L); c.y = dt ? c.y + (y - c.y) * Math.min(1, dt * 12) : y;
    if (dt) { const mx = c.fx - ox, mz = c.fz - oz; if (c.v > .2) c.steer += (clamp(wrap(Math.atan2(mx, mz) - c.yaw), -.6, .6) - c.steer) * Math.min(1, dt * 9); c.spin = (c.spin + c.v * dt / .33) % 6.2832; const want = -c.a * .0085 - Math.atan2(yf - yr, c.L); c.vp += ((want - c.pitch) * 90 - c.vp * 11) * dt; c.pitch += c.vp * dt; const lat = c.v * c.v * Math.tan(c.steer) / c.L; c.roll += (clamp(lat * .011, -.05, .05) - c.roll) * Math.min(1, dt * 5); }
    const b = c.body, m = c.zf - (c.tail - c.front) / 2 - 0; const mid = c.zf + c.front - c.len / 2; b.x = c.x + dx * mid; b.z = c.z + dz * mid; b.yaw = c.yaw; b.v = c.v; void m;
  }
}
/** clear distance from a point to a person or a vehicle outline */
export function gap(o, x, z) { if (o.r !== undefined) return Math.hypot(x - o.x, z - o.z); const s = Math.sin(o.yaw), c = Math.cos(o.yaw), dx = x - o.x, dz = z - o.z, a = Math.abs(dx * c - dz * s) - o.hw, b = Math.abs(dx * s + dz * c) - o.hl; return Math.hypot(Math.max(0, a), Math.max(0, b)); }
