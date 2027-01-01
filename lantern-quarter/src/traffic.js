// Hooves and wheels in the town: where they may go, and how they and the people on foot get past one another.
import { country } from './land.js';
const { abs, min, max, hypot, sin, cos } = Math;
/** Every horse, cart and car that is out among the houses, as a line from tail to nose: middle, heading, the two ends, half the width, pace. */
export const traffic = { list: [], folk: null };
/** The paved ways wheels may use east of the fields: Bridge Foot, the Long Bridge, Toll Street and Clock Square. */
export const carriage = (x, z) => x > -95.5 && x <= -88 ? z > 70.4 && z < 81.6 : x > -88 && x <= -29.5 ? abs(z - 76) < 3.6 : x > -29.5 && x <= -14.6 ? z > 72.1 && z < 79.9 : x > -14.6 && x < 15.4 && z > 60.6 && z < 91.4;
/** The open country and the paved ways together; the path behind the houses is for feet and hooves. */
export const rideable = (x, z, lim) => country(x, z) ? z > 68.5 || x < lim : carriage(x, z);
/** Where the backs of the houses are a wall to anything on hooves or wheels. */
export const backs = (x, z) => z < 60 || x < -95.4 && z < 68.5;
/** The path along the backs of the houses, for feet and hooves only. */
export const narrow = (x, z) => x > -104 && x < -88 && z > 44.6 && z < 69.5;
/** Out where the animals and the car are to be seen from: the country, the bridge, the square. */
export const abroad = (x, z) => country(x, z) || z > 56 && x < 18;
/** Metres clear in front of a nose, as far as `far`, before somebody on foot. */
export function clearWay(x, z, yaw, nose, half, far, y = 0) {
  let best = far; if (country(x, z) && x < -112 || !traffic.folk) return 1e9; const s = sin(yaw), c = cos(yaw);
  for (const p of traffic.folk.list) { if (p.off || p.down || abs(p.pos.y - y) > 1.6) continue; const dx = p.pos.x - x, dz = p.pos.z - z, a = dx * s + dz * c - nose, e = abs(dx * c - dz * s); if (a > -0.6 && a < best + 0.35 && e < half + 0.32 + 0.05 * max(0, a)) best = max(0, a - 0.35); }
  return best < far ? best : 1e9; // an empty road holds nobody back
}
const round = { x: 1e9, z: 1e9, n: 0, list: [] };
/** Is somebody standing at this spot? One goes round those who stand; those who walk get out of the way themselves. */
export function stood(x, z, r) {
  if (!traffic.folk || country(x, z)) return false; if (--round.n < 0 || hypot(x - round.x, z - round.z) > 12) { round.x = x; round.z = z; round.n = 400; round.list = traffic.folk.list.filter(p => !p.off && !p.down && (p.speed || 0) < 0.2 && hypot(p.pos.x - x, p.pos.z - z) < 20); }
  for (const p of round.list) if (hypot(p.pos.x - x, p.pos.z - z) < r + 0.34) return true; return false;
}
/** Tell the people where it stands. */
export function report(key, on, x, z, yaw, back, nose, half, v) {
  let t = traffic.list.find(t => t.key === key); if (!on || country(x, z) && x < -112) { if (t) traffic.list.splice(traffic.list.indexOf(t), 1); return; }
  if (!t) traffic.list.push(t = { key }); Object.assign(t, { x, z, s: sin(yaw), c: cos(yaw), back, nose, half, v });
}
/** A turning cart sweeps sideways: whoever it comes up against steps out from its side, at a walk, and takes no step further in from where it stood (ox, oz). */
export function aside(q, dt, ox = q.x, oz = q.z) { for (const t of traffic.list) { const dx = q.x - t.x, dz = q.z - t.z, l = dx * t.s + dz * t.c, e = dx * t.c - dz * t.s, d = t.half + 0.30 - abs(e); if (d <= 0 || l < t.back - 0.3 || l > t.nose + 0.3) continue; const was = (ox - t.x) * t.c - (oz - t.z) * t.s, side = was < 0 ? -1 : 1, m = (max(0, was * side - e * side) + min(d, 2.4 * dt)) * side; q.x += t.c * m; q.z -= t.s * m; } }
/** For somebody on foot: call f with the nearest point of each one's side and how much room to give it. */
export function wary(x, z, f) { for (const t of traffic.list) { const dx = x - t.x, dz = z - t.z, run = max(0, t.v) * 1.6, l = min(t.nose + run, max(t.back, dx * t.s + dz * t.c)), px = t.x + t.s * l, pz = t.z + t.c * l; if (hypot(x - px, z - pz) < t.half + 1.5) f(px, pz, t.half + 1.5); } }
