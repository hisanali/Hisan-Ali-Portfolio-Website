import * as THREE from '../vendor/three.module.js';
import { Person, randomLook, APRON } from './person.js';
import { heightAt, isOpen, resolve, rng, zoneOf } from './layout.js';
import { aside, wary } from './traffic.js';
import { BENCHES, TABLES } from './places.js';
import { Trades } from './trades.js';
import { Habits } from './habits.js';
import { keepers } from './keep.js';
import { company } from './company.js';

// routes: id -> [x, z, half-width of free drift]
export const NODES = {
  a1: [0, 53, 1.8], a2: [0, 44, 1.8], a3: [0, 35, 1.8], a4: [0, 27.7, 1.6], a5: [0, 19, 1.8], a6: [0, 11.5, 1.8],
  c1: [0, 4.2, 1.6], c2: [7.5, 1, 1.6], c3: [12.8, -3.7, 1.0], c4: [2.5, -10.8, 1.4], c5: [-9.5, -9.5, 1.4], c6: [-10, 4.2, 0.9], c7: [0, -4, 1.4], c8: [11.5, -11.8, 0.8],
  q1: [-17.5, -5, 1.6], q2: [-24, -8.5, 1.5], q3: [-26, -2, 1.5], q4: [-20, 0.5, 1.4],
  s1: [0, -17, 2], s2: [0, -27.5, 2], t1: [0, -34, 2], t2: [-5, -39, 1.0], t3: [5, -37, 0.9],
  l1: [17.5, -3.7, 0.7], l2: [25, -3.7, 0.7], l3: [33.7, -3.7, 0.7], l4: [33.7, 8, 0.7], l5: [33.7, 18, 0.7], l6: [33.7, 27.7, 0.7], l7: [24, 27.9, 0.4], l8: [13, 27.7, 0.7],
  w0: [-26.5, 3.5, 0.7], w1: [-28.2, 6, 0.4], w2: [-28.2, 12.6, 0.4], w3: [-28.2, 17, 0.35], w4: [-28.2, 23.4, 0.5], w5: [-27, 30, 0.45], w6: [-21.5, 35.7, 0.5], w7: [-15.6, 29.3, 0.4], w8: [-15.6, 21.8, 0.6], w9: [-9.5, 21, 0.7], wa: [-21.5, 23.2, 0.8], wb: [-26.2, 34.2, 0.4], wc: [-17.6, 34.4, 0.35],
  m1: [7.6, 33, 0.5], m2: [14, 33, 0.4], m3: [14, 38.6, 0.4], m4: [17.4, 40.2, 0.4], m5: [17.4, 50, 0.4], m6: [22, 51.9, 0.4], m7: [26.9, 50, 0.3], m8: [26.9, 41, 0.3], m9: [20.75, 38.6, 0.5], mr: [20.75, 31, 0.5], ms: [20.75, 28.6, 0.5],
};
export const EDGES = 'a1a2 a2a3 a3a4 a4a5 a5a6 a6c1 c1c2 c1c7 c2c3 c1c6 c7c4 c3c8 c8c4 c4s1 c4c5 c5q1 c6q4 q1q2 q2q3 q3q4 q4q1 s1s2 s2t1 t1t2 t1t3 c3l1 l1l2 l2l3 l3l4 l4l5 l5l6 l6l7 l7l8 l8a4 c7c2 q3w0 w0w1 w1w2 w2w3 w3w4 w4w5 w5wb wbw6 w6wc wcw7 w7w8 w8w9 w9a5 w4wa waw8 a3m1 m1m2 m2m3 m3m4 m4m5 m5m6 m6m7 m7m8 m8m9 m9m4 m9mr mrms msl7 msl8'.split(' ').map(e => [e.slice(0, 2), e.slice(2)]);
const ADJ = {}; for (const [a, b] of EDGES) { (ADJ[a] ||= []).push(b); (ADJ[b] ||= []).push(a); }

export class Crowd {
  constructor(scene, city, count) {
    this.r = rng(77); this.scene = scene; this.list = []; const r = this.r;
    const add = (o, x, z, yaw) => { const p = new Person(o); p.pos = new THREE.Vector3(x, heightAt(x, z, o.y), z); p.yaw = yaw; p.mesh.position.copy(p.pos); p.mesh.rotation.y = yaw; scene.add(p.mesh); this.list.push(p); p.pose(0.016, 0); return p; };
    this.add = add;
    // stallholders face their customers
    city.vendors.forEach((v, i) => { const b = city.browsers[i], yaw = Math.atan2(b.x - v.p.x, b.z - v.p.z), s = v.seller = add({ ...randomLook(r, APRON), coat: 0, apron: r.pick([0x9a8a70, 0x5a4a3a, 0x4a5650, 0x6e3a2c, 0x3e4650]), act: r.chance(0.6) ? 'work' : 'talk' }, v.p.x, v.p.z, yaw); s.fixed = true;
      if (i % 5 < 3) { const p = add({ ...randomLook(r), act: r.chance(0.6) ? 'browse' : 'talk' }, b.x, b.z, yaw + Math.PI + r.range(-0.3, 0.3)); p.fixed = true; p.solid = true; v.buyer = p; } });
    // someone behind every counter
    for (const s of city.shops.list) for (const t of s.staff) { const q = new THREE.Vector3(t.x, 0, t.z).applyMatrix4(s.frame), p = add({ ...randomLook(r, APRON), coat: 0, apron: s.apron, act: r.chance(0.65) ? 'work' : 'listen' }, q.x, q.z, Math.atan2(s.n.x, s.n.z) + t.yaw); p.pos.y = q.y + 0.02; p.mesh.position.y = p.pos.y; p.fixed = true; p.shop = s; }
    for (const [x, z, y] of [[1.6, -7.2, 0.6], [2.5, -6.5, 3.8], [-22, -3.4, 2.2], [-21.2, -4.2, 5.3], [-3, -34.5, 1.2], [-2.0, -34.2, 4.4]]) { const p = add({ ...randomLook(r), act: 'talk' }, x, z, y); p.fixed = p.solid = true; }
    for (const [x, z, y] of [[-1.55, -7.98, 0], [2.6, 6.75, Math.PI], [3.35, 6.75, Math.PI]]) add({ ...randomLook(r, ['bram', 'otto', 'karl', 'finn', 'hugo', 'emil']), coat: 0, height: 0.97, act: 'sit' }, x, z, y).fixed = true;
    // the garden, the bridge and the weighhouse have their own regulars
    const role = (o, x, z, y, solid = true) => { const p = add({ ...randomLook(r, o.as && [o.as]), ...o }, x, z, y); p.fixed = true; p.solid = solid; return p; };
    role({ as: 'iris', coat: 0, apron: 0x4a5a3a, act: 'work' }, -14.85, 38.3, Math.PI / 2); role({ as: 'karl', coat: 0, act: 'work' }, -19.4, 38.90, Math.PI); role({ act: 'listen' }, -20.6, 36.9, 0.6); role({ act: 'browse' }, -27.42, 16.7, -Math.PI / 2); role({ as: 'otto', coat: 0, apron: 0x5a4a3a, act: 'work' }, 22.0, 44.55, 0); role({ as: 'tess', act: 'listen' }, 23.3, 43.9, -0.5); role({ act: 'talk' }, 27.9, 53.0, -2.2); role({ act: 'listen' }, 27.2, 52.2, 0.8);
    const seat = (x, z, y) => { const p = add({ ...randomLook(r, ['bram', 'otto', 'karl', 'finn', 'hugo', 'emil']), coat: 0, height: 0.97, act: 'sit' }, x, z, y); p.fixed = true; };
    for (const [i, s] of [[0, -0.38], [0, 0.4], [2, 0.1], [3, -0.35]]) { const [x, z, y] = BENCHES[i], Y = i < 2 ? -Math.PI / 2 : y; seat(x + Math.cos(y) * s, z - Math.sin(y) * s, Y); } for (const [i, s] of [[0, 1], [0, -1], [1, 1], [3, -1]]) seat(TABLES[i][0] + s * 0.78, TABLES[i][1], -s * Math.PI / 2);
    const ids = Object.keys(NODES);
    this.walkers = [];
    for (let i = 0; i < count; i++) {
      const o = randomLook(r); if (r.chance(0.18)) o.basket = r.pick([0xb8641c, 0x5f7a2c, 0xc79a2a, 0x8a7a62]);
      const e = EDGES[(i * 7 + 3) % EDGES.length], t = r(), A = NODES[e[0]], C = NODES[e[1]], p = add(o, A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t, 0);
      Object.assign(p, { walk: r.range(0.95, 1.5), vx: 0, vz: 0, pause: 0, stuck: 0, solid: true }); this.route(p, ...(r.chance(0.5) ? e : [e[1], e[0]])); this.walkers.push(p);
    }
    this.frame = 0; this.trades = new Trades(scene, city, this); this.habits = new Habits(scene, this); keepers(this.habits, this, city); company(this.habits, this, city);
  }
  nearest(x, z) { let b = null, d = 9e9; for (const k in NODES) { const n = NODES[k], e = Math.hypot(n[0] - x, n[1] - z); if (e < d && ADJ[k]) { d = e; b = k; } } return b; }
  route(p, from, to) { p.from = from; p.to = to; const n = NODES[to], k = n[2] * 0.75; p.tx = n[0] + this.r.range(-k, k); p.tz = n[1] + this.r.range(-k, k); }
  setCount(n) { this.walkers.forEach((p, i) => { p.off = i >= n; p.mesh.visible = !p.off; }); }
  update(dt, player, cam, zone = { hall: true, garden: true }, view) {
    const cz = zoneOf(cam.x, cam.z), near = []; this.frame++; const q = { x: 0, z: 0 };
    for (let i = 0; i < this.list.length; i++) {
      const p = this.list[i]; if (p.off) continue;
      const cd = Math.hypot(p.pos.x - cam.x, p.pos.z - cam.z), pd = Math.hypot(p.pos.x - player.x, p.pos.z - player.z); p.mesh.visible = p.porch ? this.porch && cd < 16 : !!p.down !== !!this.low ? false : p.deep ? this.deep && cd < 34 : this.deep === 2 ? false : p.shop ? p.shop.g.visible && cd < 30 : cd < (p.sight ?? 58); if (p.mesh.visible && !p.afloat) { const pz = zoneOf(p.pos.x, p.pos.z); if (pz !== cz && !p.porch && cd > 16 && !(zone[pz] && cz === 'main') && !(pz === 'main' && cz === 'bank') && !(pz === 'main' && cz === 'square' && zone.square && Math.abs(p.pos.x) < 7)) p.mesh.visible = false; } if (cd < 0.42 && cam.y < p.mesh.position.y + 1.95) p.mesh.visible = false; /* never look out from inside somebody */ p.lod(cd); p.shadow(cd < 22);
      p.look = pd < 3.2 && p.act !== 'browse' ? wrap(Math.atan2(player.x - p.pos.x, player.z - p.pos.z) - p.yaw) * 0.7 : p.look * 0.94; if (Math.abs(p.look) > 1.1) p.look *= 0.8;
      if (p.trade || p.job) p.look *= p.blind ? 0 : 0.9; /* some do not look at anybody */
      if (p.walk && p.busy) { const w = wrap(p.errand.front - p.yaw); p.yaw += w * (1 - Math.exp(-6 * dt)); p.mesh.rotation.y = p.yaw; const k = 1 - Math.exp(-6 * dt); p.pos.x += (p.errand.wx - p.pos.x) * k; p.pos.z += (p.errand.wz - p.pos.z) * k; p.mesh.position.x = p.pos.x; p.mesh.position.z = p.pos.z; p.v = 0; p.tr = Math.abs(w) > 0.05 ? w * 3 : 0; }
      else if (p.walk) {
        let dx = p.tx - p.pos.x, dz = p.tz - p.pos.z, d = Math.hypot(dx, dz);
        const E = p.errand; if (E) { p.wait += dt; if (d < 0.1) { this.trades.arrive(p, E); continue; } if (p.wait > 25) { this.trades.cancel(p); this.route(p, p.to, p.to); } }
        else if (d < 0.7 && this.trades.tempt(p)) { dx = p.tx - p.pos.x; dz = p.tz - p.pos.z; d = Math.hypot(dx, dz); }
        else if (d < 0.7) { const o = ADJ[p.to].filter(n => n !== p.from); this.route(p, p.to, o.length ? this.r.pick(o) : p.from); if (this.r.chance(0.10)) p.pause = this.r.range(1.5, 5); }
        if (p.pause > 0) p.pause -= dt;
        dx /= d || 1; dz /= d || 1; let ax = dx, az = dz, slow = p.pause > 0 ? 0 : 1; if (E) slow = Math.min(1, 0.25 + d * 0.8);
        near.length = 0; const avoid = (x, z, R, w) => { const ex = p.pos.x - x, ez = p.pos.z - z, e = Math.hypot(ex, ez); if (e > R || e < 1e-4) return; const f = (1 - e / R) * w, ahead = -(ex * dx + ez * dz) / e; ax += ex / e * f * 0.6; az += ez / e * f * 0.6; if (ahead > 0.2) { const s = (dx * ez - dz * ex) >= 0 ? 1 : -1; ax += -dz * s * f; az += dx * s * f; if (e < 0.75) slow *= 0.55; } };
        for (const o of this.list) if (o !== p && !o.off && Math.abs(o.pos.x - p.pos.x) < 1.6 && Math.abs(o.pos.z - p.pos.z) < 1.6 && !(E && d < 1.3)) { avoid(o.pos.x, o.pos.z, 1.5, 1.0); if (Math.abs(o.pos.y - p.pos.y) < 1.2 && Math.hypot(o.pos.x - p.pos.x, o.pos.z - p.pos.z) < 0.70) near.push(o); }
        avoid(player.x, player.z, 1.9, 1.7); wary(p.pos.x, p.pos.z, (x, z, R) => avoid(x, z, R, 2.0)); if (near.length > 1) slow *= 0.6;
        const l = Math.hypot(ax, az) || 1, sp = p.walk * slow, k = 1 - Math.exp(-5 * dt); p.vx += (ax / l * sp - p.vx) * k; p.vz += (az / l * sp - p.vz) * k;
        const ox = p.pos.x, oz = p.pos.z; q.x = ox + p.vx * dt; q.z = oz + p.vz * dt; aside(q, dt, ox, oz);
        resolve(q, p.errand && d < 0.9 ? 0.12 : 0.27); /* slide along; up at a counter they may stand close */ for (const o of near) this.shoulder(q, o.pos, ox, oz); this.apart(q, player, ox, oz, p.pos.y); p.pos.x = q.x; p.pos.z = q.z; const v = Math.hypot(q.x - ox, q.z - oz) / Math.max(dt, 1e-4);
        if (p.pause <= 0 && v < 0.25) { if ((p.stuck += dt) > 1.6 && !p.errand) { p.stuck = 0; this.route(p, p.to, p.from); } } else p.stuck = Math.max(0, p.stuck - dt);
        p.pos.y = heightAt(p.pos.x, p.pos.z, p.pos.y); let tr = 0; if (v > 0.2) { const w = wrap(Math.atan2(p.vx, p.vz) - p.yaw); tr = w * (1 - Math.exp(-7 * dt)); p.yaw += tr; }
        p.v = v; p.tr = tr / Math.max(dt, 1e-4); p.mesh.position.set(p.pos.x, p.mesh.position.y + (p.pos.y - p.mesh.position.y) * (1 - Math.exp(-14 * dt)), p.pos.z); p.mesh.rotation.y = p.yaw;
      }
      if (!p.mesh.visible && !(p.job && cd < 16)) { p.met = false; continue; } /* a customer goes on with what they are doing even while the view is too close to show them */ p.acc = (p.acc || 0) + dt; const e = view?.matrixWorld.elements; p.back = !!e && cd > 7 && (p.pos.x - cam.x) * e[8] + (p.pos.z - cam.z) * e[10] > 0.22 * cd * Math.hypot(e[8], e[10]); /* well behind the eye */ const every = cd > 32 || p.back && !p.job ? 4 : cd > 18 ? 2 : 1; if ((this.frame + i) % every && p.met) continue; if (!p.met) p.speed = p.v || 0; p.met = true; /* nobody comes into view holding an old pose */ p.pose(p.acc, p.v || 0, p.tr || 0); p.acc = 0; if ((p.walk || p.job && p.v > 0.3) && p.stepped && pd < 12) this.heard?.(p.pos.x, p.pos.z);
    }
    this.trades.update(dt, cam, player); this.habits.update(dt, player);
  }
  /** Nobody walks into the player: at arm's length they go round, and where there is no way round they wait. */
  /** Two people never share the same ground: whoever is walking gives way sideways, and stands if there is no room. */
  shoulder(q, o, ox, oz) {
    const R = 0.52, dx = q.x - o.x, dz = q.z - o.z, e = Math.hypot(dx, dz); if (e >= R) return; const ux = e > 1e-3 ? dx / e : 1, uz = e > 1e-3 ? dz / e : 0, g = Math.min(R - e, 0.03); q.x += ux * g; q.z += uz * g; resolve(q, 0.27);
    if (Math.hypot(q.x - o.x, q.z - o.z) < Math.min(R, Math.hypot(ox - o.x, oz - o.z)) - 1e-4 || !isOpen(q.x, q.z) || resolve({ x: q.x, z: q.z }, 0.22)) { q.x = ox; q.z = oz; }
  }
  apart(q, player, ox, oz, y) {
    if (Math.abs(player.y - y) > 1.2) return; const R = 0.58, e = Math.hypot(q.x - player.x, q.z - player.z); if (e >= R) return; const was = Math.hypot(ox - player.x, oz - player.z), ux = e > 1e-3 ? (q.x - player.x) / e : 1, uz = e > 1e-3 ? (q.z - player.z) / e : 0, g = Math.min(R - e, 0.05); q.x += ux * g; q.z += uz * g; resolve(q, 0.27);
    if (Math.hypot(q.x - player.x, q.z - player.z) < Math.min(R, was) - 1e-4) { q.x = ox; q.z = oz; }
  }
  /** More routes, laid once everyone else has theirs. */
  lay(nodes, edges) { Object.assign(NODES, nodes); for (const [a, b] of edges) { (ADJ[a] ||= []).push(b); (ADJ[b] ||= []).push(a); } }
  /** keep the player out of bodies: soft circle push */
  push(pos, r, vel, dt) { for (const p of this.list) { if (!p.solid || p.off || Math.abs(p.pos.y - pos.y) > 1.2) continue; const dx = pos.x - p.pos.x, dz = pos.z - p.pos.z, d = Math.hypot(dx, dz), R = r + 0.27; if (d < R && d > 1e-4) { const k = (R - d) / d; if (p.walk && !p.busy) { pos.x += dx * k * 0.6; pos.z += dz * k * 0.6; const x = p.pos.x, z = p.pos.z; p.pos.x -= dx * k * 0.4; p.pos.z -= dz * k * 0.4; resolve(p.pos, 0.27); const e = Math.hypot(pos.x - p.pos.x, pos.z - p.pos.z); if (e < R && e > 1e-4) { const c = (R - e) / e; pos.x += (pos.x - p.pos.x) * c; pos.z += (pos.z - p.pos.z) * c; } p.vx -= dx * k * 6; p.vz -= dz * k * 6; } else { pos.x += dx * k; pos.z += dz * k; if (vel) { const c = (vel.x * dz - vel.z * dx) / d, s = c >= 0 ? 1 : -1, t = Math.max(0, -(vel.x * dx + vel.z * dz) / d) * dt * 0.55; pos.x += dz / d * s * t; pos.z -= dx / d * s * t; } } /* slip round a standing body instead of stopping dead */ } } }
}
export function wrap(a) { a = (a + Math.PI) % (Math.PI * 2); return (a < 0 ? a + Math.PI * 2 : a) - Math.PI; }
