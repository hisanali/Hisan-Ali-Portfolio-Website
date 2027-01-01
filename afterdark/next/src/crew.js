// The people in the cars going by. Each car keeps the same ones for as long as it is about; only those near enough to be made out are drawn.
import { rng } from './build-rng.js';
import { look } from './looks.js';
import { SEATS } from './seated.js';
let born = 7;
export class Crew {
  constructor(crowd, max, tier) { this.crowd = crowd; this.max = max; this.reach = tier ? 62 : 36; this.n = 0; this.last = []; }
  /** who is in this car: always a driver, now and then somebody beside, families in the back, a handful on the bus */
  board(c, name) {
    const r = rng(born++ * 7919), S = SEATS[name], work = name === 'van' || name === 'pickup' || name === 'bus', out = [], put = (i, male, body) => out.push({ i, male, body, drive: i === 0, r }); put(0, work || r() < .72, name === 'bus' ? 'shirt' : undefined); const q = r();
    if (name === 'bus') { const k = [...S.keys()].slice(1).sort(() => r() - .5).slice(0, this.max > 14 ? 8 : 4); for (const i of k) put(i, r() < .6); } else { if (q < .42) put(1, work || r() < .45); if (!work && q < .20) put(2, r() < .4); if (!work && q < .10) put(3, r() < .5); } return out;
  }
  leave(c) { for (const m of c.crew || []) if (m.p) { this.crowd.remove(m.p); m.p = null; this.n--; } }
  update(cars, types, eye) {
    const want = []; for (const c of cars) { const d = Math.hypot(c.x - eye.x, c.z - eye.z), n = types[c.type].name; c.crew ||= this.board(c, n); if (d < this.reach + (c.crew[0].p ? 6 : 0) && (c.seen || d < 20)) want.push([d, c, n]); else this.leave(c); }
    want.sort((a, b) => a[0] - b[0]); let room = this.max; for (const w of want) { const c = w[1]; if (c.crew.length > room) { this.leave(c); if (room < 1) continue; } w[3] = Math.min(room, c.crew.length); room -= w[3]; }
    for (const [d, c, n, k] of want) { if (!k) continue; const S = SEATS[n], sy = Math.sin(c.yaw / 2), cy = Math.cos(c.yaw / 2), a = (c.pitch || 0) / 2, b = (c.roll || 0) / 2, sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b), rx = cb * sa, ry = sb * sa, rz = sb * ca, rw = cb * ca, q = [cy * rx + sy * rz, cy * ry + sy * rw, cy * rz - sy * rx, cy * rw - sy * ry];
      for (let j = 0; j < k; j++) { const m = c.crew[j], s = S[m.i]; if (!m.p) { if (!m.look) { m.look = look(m.r, this.crowd.cast, { male: m.male, body: m.body }, this.last); this.last.push(m.look); if (this.last.length > 12) this.last.shift(); } m.p = this.crowd.add({ as: m.look, male: m.look.male, scale: m.look.scale, clip: (m.look.male ? 'm' : 'f') + (m.drive ? 'Drive' : 'Ride'), x: 0, y: 0, z: 0, yaw: 0, shade: 1, q: [0, 0, 0, 1] }); if (!m.p) break; this.n++; }
        const p = m.p, y = s[1] - .4, u = [q[1] * s[2] - q[2] * y, q[2] * s[0] - q[0] * s[2], q[0] * y - q[1] * s[0]]; p.x = c.x + s[0] + 2 * (q[3] * u[0] + q[1] * u[2] - q[2] * u[1]); p.y = c.y + .4 + y + 2 * (q[3] * u[1] + q[2] * u[0] - q[0] * u[2]); p.z = c.z + s[2] + 2 * (q[3] * u[2] + q[0] * u[1] - q[1] * u[0]); p.q = q; p.yaw = c.yaw; p.shade = d < this.crowd.near ? .85 : .5; p.look = m.drive ? Math.max(-.6, Math.min(.6, (c.steer || 0) * 1.6)) : 0; } }
  }
}
