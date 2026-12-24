// Independent match-ball physics: drag, Magnus lift, sliding -> rolling friction, bounce and spin.
import { Vector3, Quaternion } from '../../evermile/vendor/three.module.js';
export const R = 0.11, G = 9.81, MASS = 0.43;
const DRAG = 0.0135, MAGNUS = 0.0046, MU = 0.5, ROLL = 0.75, BOUNCE = 0.6;
export const GOAL = { x: 0, z: 26, w: 7.32, h: 2.44, post: 0.06, depth: 2 };
export const FIELD = { x: 24, back: -20, front: 32 };
const a = new Vector3(), n = new Vector3(), c = new Vector3(), dq = new Quaternion();
export class Ball {
  constructor() { this.p = new Vector3(0, R, 0.45); this.v = new Vector3(); this.w = new Vector3(); this.q = new Quaternion(); this.events = []; this.goal = false; this.goals = [GOAL]; this.field = FIELD; }
  place(x, z) { this.caged = false; this.p.set(x, R, z); this.v.set(0, 0, 0); this.w.set(0, 0, 0); this.goal = false; }
  // Set a strike: velocity plus spin (rad/s).
  strike(v, w) { this.v.copy(v); this.w.copy(w); }
  get rolling() { return this.p.y <= R + 0.004 && Math.abs(this.v.y) < 0.35; }
  // Surface contact with an immovable plane/post of normal n: restitution, friction and spin coupling.
  hit(nx, ny, nz, e, mu) {
    n.set(nx, ny, nz); const vn = this.v.dot(n); if (vn >= 0) return 0;
    c.copy(n).multiplyScalar(-R); a.copy(this.w).cross(c).add(this.v); a.addScaledVector(n, -a.dot(n)); // slip at the contact
    const slip = a.length(), jn = -(1 + e) * vn; this.v.addScaledVector(n, jn);
    if (slip > 1e-5) { // hollow sphere: contact effective mass 2/5 m
      const j = Math.min(mu * jn, slip * 0.4); a.multiplyScalar(-j / slip); this.v.add(a); this.w.add(c.cross(a).multiplyScalar(1.5 / (R * R)));
    }
    return -vn;
  }
  step(dt) {
    const k = Math.max(1, Math.ceil(dt / (1 / 240) * (this.v.length() > 12 ? 2 : 1))); dt /= k;
    for (let i = 0; i < k; i++) this.sub(dt);
  }
  sub(dt) {
    const { p, v, w } = this, s = v.length(), ground = this.rolling;
    v.addScaledVector(v, -DRAG * s * dt);
    a.copy(w).cross(v).multiplyScalar(MAGNUS * dt); if (ground) a.y = 0; v.add(a);
    if (ground) {
      p.y = R; v.y = 0;
      const sx = v.x + w.z * R, sz = v.z - w.x * R, sl = Math.hypot(sx, sz); // slip at the turf (w x -Ry)
      if (sl > 0.02) {
        const j = Math.min(MU * G * dt, sl * 0.4), fx = -sx / sl * j, fz = -sz / sl * j;
        v.x += fx; v.z += fz; w.z += fx * 1.5 / R; w.x -= fz * 1.5 / R;
      }
      const h = Math.hypot(v.x, v.z), f = h > 0 ? Math.max(0, h - ROLL * dt) / h : 0; v.x *= f; v.z *= f;
      if (sl <= 0.05) { w.x = v.z / R; w.z = -v.x / R; }
      w.y *= Math.exp(-2.5 * dt);
    } else { v.y -= G * dt; w.multiplyScalar(Math.exp(-0.12 * dt)); }
    const px = p.x, py = p.y, pz = p.z; p.addScaledVector(v, dt);
    if (p.y < R) { p.y = R; const e = this.hit(0, 1, 0, BOUNCE, MU); if (e > 0.9) this.events.push({ type: 'bounce', e }); if (v.y < 0.35) v.y = 0; }
    for (const g of this.goals) if (Math.abs(p.z - g.z) < 4) {
      if (g.z > 0) this.goalFrame(px, py, pz, g);
      else { this.mirror(); this.goalFrame(px, py, -pz, g, -g.z); this.mirror(); } // the far goal is the same goal seen in a mirror
    }
    const F = this.field; for (const [ax, lim, sg] of [['x', F.x, 1], ['x', F.x, -1], ['z', F.front, 1], ['z', -F.back, -1]])
      if (p[ax] * sg > lim - R) { p[ax] = sg * (lim - R); if (v[ax] * sg > 0) { v[ax] *= -0.35; v.x *= 0.7; v.z *= 0.7; } }
    const wl = w.length(); if (wl > 1e-4) { dq.setFromAxisAngle(a.copy(w).multiplyScalar(1 / wl), wl * dt); this.q.premultiply(dq).normalize(); }
  }
  capsule(x0, y0, z0, x1, y1, z1, r) {
    const p = this.p; a.set(x1 - x0, y1 - y0, z1 - z0); const t = Math.max(0, Math.min(1, ((p.x - x0) * a.x + (p.y - y0) * a.y + (p.z - z0) * a.z) / a.lengthSq()));
    const dx = p.x - x0 - a.x * t, dy = p.y - y0 - a.y * t, dz = p.z - z0 - a.z * t, d = Math.hypot(dx, dy, dz);
    if (d < R + r && d > 1e-6) { p.x += dx / d * (R + r - d); p.y += dy / d * (R + r - d); p.z += dz / d * (R + r - d); const e = this.hit(dx / d, dy / d, dz / d, 0.72, 0.25); if (e > 0.8) this.events.push({ type: 'post', e }); }
  }
  mirror() { this.p.z *= -1; this.v.z *= -1; this.w.x *= -1; this.w.y *= -1; }
  goalFrame(px, py, pz, G0, gz = G0.z) {
    const { p, v } = this, g = { ...G0, z: gz }, h = g.w / 2 + g.post;
    if (Math.abs(p.z - g.z) < 0.4) { this.capsule(-h, 0, g.z, -h, g.h + g.post, g.z, g.post); this.capsule(h, 0, g.z, h, g.h + g.post, g.z, g.post); this.capsule(-h, g.h + g.post, g.z, h, g.h + g.post, g.z, g.post); }
    const inside = Math.abs(p.x) < h && p.y < g.h;
    if (pz < g.z + R && p.z >= g.z + R && inside) { this.caged = G0; if (!this.goal) { this.goal = true; this.events.push({ type: 'goal', end: Math.sign(G0.z), x: p.x, y: p.y, v: v.length() }); } }
    if (p.z < g.z && this.caged === G0) this.caged = false;
    // net: a soft, heavily damped surface on the back, sides and roof
    const back = g.z + g.depth - 0.35 * Math.max(0, p.y / g.h) * g.depth * 0.6;
    if (p.z > g.z && p.z < g.z + g.depth + 0.5 && Math.abs(p.x) < h + 0.4 && p.y < g.h + 0.5) {
      const was = this.caged === G0 || pz <= back && Math.abs(px) <= h && py <= g.h + g.post && pz >= g.z - 0.1;
      if (was) {
        this.net = Math.max(0, p.z + R - back);
        if (p.z > back - R) { if (v.z > -0.8) v.z = Math.max(-0.8, v.z * 0.86 - (p.z - back + R) * 9); v.multiplyScalar(0.94); if (p.z > back + 0.3) { p.z = back + 0.3; if (v.z > 0) v.z = 0; } }
        if (Math.abs(p.x) > h - R) { p.x = Math.sign(p.x) * (h - R); v.x *= -0.12; }
        if (p.y > g.h - R) { p.y = g.h - R; v.y *= -0.1; }
      } else { if (p.z > back && v.z < 0 && p.z < back + 0.3) { p.z = back + 0.3; v.z *= -0.1; } if (Math.abs(p.x) > h && v.x * p.x < 0) { p.x = Math.sign(p.x) * (h + R); v.x *= -0.1; } if (p.y > g.h && v.y < 0) { p.y = g.h + g.post + R; v.y *= -0.15; v.z += 0.6 * Math.sign(p.z - g.z - 0.9); } }
    }
  }
  // Where a rolling ball will be after t seconds.
  ahead(t, out) { const s = Math.hypot(this.v.x, this.v.z); if (s < 1e-4) return out.copy(this.p); const u = Math.min(t, s / ROLL), d = s * u - ROLL * u * u / 2; return out.set(this.p.x + this.v.x / s * d, R, this.p.z + this.v.z / s * d); }
  // Rolling speed needed to cover d in t.
  static pace(d, t) { return d / t + ROLL * t / 2; }
  static settle(d) { return Math.sqrt(2 * ROLL * Math.max(0, d)); }
}
export { ROLL };
