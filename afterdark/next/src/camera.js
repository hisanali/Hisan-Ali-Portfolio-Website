// One camera for walking, climbing in, driving and sitting: it eases between them instead of cutting.
import { height, solid } from './ground.js';
import { clamp, wrap, qrot } from './math.js';
const e = (a, b, r, dt) => a + (b - a) * (1 - Math.exp(-dt * r));
export class Cam {
  constructor(camera, zoom) { Object.assign(this, { camera, yaw: Math.PI / 2, pitch: .13, dist: zoom || 3.7, carDist: 6.6, d: 3.7, idle: 9, tx: 0, ty: 1.3, tz: 0, vy: 0, vp: 0, drag: false, k: 0, inside: 0, lookY: 0, lookP: 0, view: 0, side: .3 }); }
  snap(p) { this.tx = p.x; this.tz = p.z; this.ty = p.y + 1.28; this.hit = undefined; }
  orbit(dx, dy, H) { const s = 2.6 / Math.min(700, H + 260); if (this.inside) { this.lookY = clamp(this.lookY - dx * s, -2.2, 2.2); this.lookP = clamp(this.lookP - dy * s * .75, -.7, .6); this.idle = 0; return; } this.vy = -dx * s; this.vp = dy * s * .75; this.yaw += this.vy; this.pitch = clamp(this.pitch + this.vp, -.32, 1.15); this.idle = 0; }
  zoom(k, car) { if (car) this.carDist = clamp(this.carDist * k, 4.4, 13); else this.dist = clamp(this.dist * k, 1.15, 7); }
  update(dt, p, turn = 0) {
    const C = this.camera, car = p.ride && p.mode !== 'foot' ? p.ride.drive : null, driving = p.mode === 'drive'; if (turn) { this.yaw += turn * dt * 1.9; this.idle = 0; } this.idle += dt; this.inside = driving && this.view ? 1 : 0; p.hero.mats[1].visible = p.hero.mats[2].visible = !this.inside;
    if (this.inside) { // the driver's own eyes
      if (!this.drag && this.idle > 1.4) { this.lookY = e(this.lookY, 0, 3, dt); this.lookP = e(this.lookP, 0, 3, dt); } const f = p.hero.root, q = f.quaternion.toArray(), o = [.45 + clamp(-car.ay * .003, -.03, .03), 1.545, .19 - clamp(car.ax * .003, -.02, .03)], a = qrot(q, o), ly = this.lookY + clamp(car.steer * .5, -.25, .25), lp = this.lookP - .07, v = qrot(q, [Math.sin(ly) * Math.cos(lp), Math.sin(lp), Math.cos(ly) * Math.cos(lp)]), u = qrot(q, [0, 1, 0]); C.up.set(u[0] * .7, 1, u[2] * .7).normalize(); C.position.set(f.position.x + a[0], f.position.y + a[1], f.position.z + a[2]); C.lookAt(C.position.x + v[0], C.position.y + v[1], C.position.z + v[2]); this.fov(C.aspect < 1 ? 74 : 60, dt, 1); this.yaw = car.yaw; this.pitch = .16; this.hit = undefined; this.tx = car.x; this.tz = car.z; this.ty = car.y + 1.35; return;
    }
    C.up.set(0, 1, 0); const k = this.k = e(this.k, driving ? 1 : 0, driving ? 1.6 : 2.4, dt), v = car ? Math.abs(car.u) : p.speed; if (!this.drag) { this.vy *= Math.exp(-dt * 9); if (this.idle > 0 && this.idle < .6) this.yaw += this.vy * dt * 14; }
    if (!this.drag && this.idle > (driving ? .9 : 1.6)) { if (driving) { const back = car.u < -1.2 ? Math.PI : 0, a = wrap(car.yaw + back + clamp(Math.atan2(car.v, Math.max(3, v)), -.4, .4) - this.yaw); this.yaw += a * (1 - Math.exp(-dt * clamp(v * .35, .25, 3.6))); this.pitch = e(this.pitch, .15, .9 * clamp(v / 4, 0, 1), dt); } else if (p.mode === 'foot' && p.mover.mode === 'move') { const a = wrap(p.mover.yaw - this.yaw); if (Math.abs(a) < 2.2) this.yaw += a * (1 - Math.exp(-dt * .9 * clamp(p.mover.speed / 3, .3, 1.2))); } }
    if (car && !driving && !this.drag && this.idle > .8) { this.yaw += wrap(car.yaw - .95 - this.yaw) * (1 - Math.exp(-dt * 1.9)); this.pitch = e(this.pitch, .13, 1.5, dt); }
    let px, pz, py; if (driving) { const s = Math.sin(car.yaw), c = Math.cos(car.yaw); px = car.x + s * .1; pz = car.z + c * .1; py = car.y + 1.42; } else if (car) { const w = p.act.pose; const s = Math.sin(car.yaw), c = Math.cos(car.yaw), a = w ? w[0] : 1.4, b = w ? w[2] : 0; px = car.x + a * c + b * s; pz = car.z - a * s + b * c; py = car.y + 1.25; } else if (p.mode === 'sit') { px = p.sx; pz = p.sz; py = p.sy + 1.05; } else { px = p.mover.x; pz = p.mover.z; py = p.mover.y + 1.28; }
    if (driving) { const r = 30 - 18 * (1 - k); this.tx = e(this.tx, px, r, dt); this.tz = e(this.tz, pz, r, dt); this.ty = e(this.ty, py, 8, dt); } else { this.tx = e(this.tx, px, 14, dt); this.tz = e(this.tz, pz, 14, dt); this.ty = e(this.ty, py, 6, dt); }
    const base = this.dist * (1 - k) + this.carDist * k, near = clamp((base - 1.15) / 2, 0, 1), want = base + (driving ? clamp(v * .045, 0, 1.8) : clamp(v - 2.8, 0, 3) * .16) + (car && !driving ? .7 : 0); this.d = e(this.d, want, 5, dt);
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch), side = this.side * near * (1 - k), tx = this.tx - c * side, tz = this.tz + s * side, ty = this.ty + (1 - near) * .25; let d = this.d; const n = Math.ceil(this.d / .3);
    for (let i = 1; i <= n; i++) { const r = this.d * i / n; if (solid(tx - s * cp * r, ty + sp * r, tz - c * cp * r)) { d = Math.max(.7, this.d * (i - 1) / n); break; } }
    this.hit = this.hit === undefined ? d : d < this.hit ? e(this.hit, d, 18, dt) : e(this.hit, d, 4, dt); d = Math.min(this.hit, this.d); const x = tx - s * cp * d, z = tz - c * cp * d; C.position.set(x, Math.max(ty + sp * d, height(x, z) + .14), z); C.lookAt(tx, ty, tz); this.fov((C.aspect < 1 ? 54 : 44) + k * (8 + clamp(v * .22, 0, 9)), dt);
  }
  fov(f, dt, now) { const C = this.camera; C.fov = now ? f : e(C.fov, f, 5, dt); C.updateProjectionMatrix(); }
}
