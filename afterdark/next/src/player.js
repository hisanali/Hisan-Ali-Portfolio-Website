// Who has the controls: a person on foot, a person climbing in or out, or a person driving.
import * as THREE from 'three';
import { Act, enterKeys, exitKeys, drivePose } from './act.js';
import { collide, height, MOVING } from './ground.js';
import { find } from './path.js';
import { clamp, wrap } from './math.js';

const local = (f, x, z) => { const s = Math.sin(f.yaw), c = Math.cos(f.yaw), dx = x - f.x, dz = z - f.z; return [dx * c - dz * s, dx * s + dz * c]; };
export const world = (f, a, b) => { const s = Math.sin(f.yaw), c = Math.cos(f.yaw); return [f.x + a * c + b * s, f.z - a * s + b * c]; };
const SPOT = [1.52, -.20, -.75], E = new THREE.Euler(0, 0, 0, 'YXZ');
export class Player {
  constructor(mover, hero) { this.mover = mover; this.hero = hero; this.act = new Act(mover); this.mode = 'foot'; this.ride = null; this.want = 0; this.on = {}; }
  get x() { return this.mode === 'foot' ? this.mover.x : this.mode === 'use' ? this.use.at3[0] : this.ride ? this.ride.drive.x : this.act.x; }
  get z() { return this.mode === 'foot' ? this.mover.z : this.mode === 'use' ? this.use.at3[1] : this.ride ? this.ride.drive.z : this.act.z; }
  get y() { return this.mode === 'use' ? this.use.f.y : this.mode === 'foot' ? this.mover.y : this.ride ? this.ride.drive.y : this.mover.y; }
  get yaw() { return this.mode === 'use' ? this.use.f.yaw : this.mode === 'foot' ? this.mover.yaw : this.ride ? this.ride.drive.yaw : this.mover.yaw; }
  get speed() { return this.mode === 'foot' ? this.mover.speed : this.ride ? Math.abs(this.ride.drive.u) : 0; }
  /** nearest parked car a person could get into from here */
  near(rides) { if (this.mode !== 'foot') return null; let best = null, bd = 3.4; for (const r of rides) { if (!r.ready || r.drive.kmh > 2) continue; const [a, b] = local(r.drive, this.mover.x, this.mover.z), d = Math.hypot(Math.max(0, Math.abs(a) - 1), Math.max(0, Math.abs(b) - 2.7)); if (d < bd) { bd = d; best = r; } } return best; }
  /** walk round the car to the driver's door, by the shorter way that is open */
  approach(r) { this.ride2 = r; this.mode = 'foot'; this.auto = { r, t: 0, path: this.route(r) }; }
  route(r) {
    const [a, b] = local(r.drive, this.mover.x, this.mover.z), P = [], X = 1.62, Z = 3.25; if (a < 1.25) { const e = b > 0 ? 1 : -1; if (Math.abs(b) < 2.7) P.push([-X, e * Z]); P.push([X, e * Z]); } else if (Math.abs(b) > 2.9 && a < 1.5) P.push([X, Math.sign(b) * Z]); P.push([SPOT[0] + .06, SPOT[1]]); return P;
  }
  /** go on foot to a point, round whatever is in the way, then call done; false when there is no way */
  walkTo(x, z, yaw, done, pace = 1.35) { const p = find(this.mover.x, this.mover.z, x, z, { r: .24 }); if (!p) return false; this.auto = { go: done, t: 0, path: p, yaw, pace, far: p.reduce((s, q, i) => s + Math.hypot(q[0] - (i ? p[i - 1][0] : this.mover.x), q[1] - (i ? p[i - 1][1] : this.mover.z)), 0) }; return true; }
  cancel() { this.auto = null; }
  steer(dt, w) { // returns the wish for the walking code
    const A = this.auto; if (!A) return w; if (w.mag) { this.auto = null; return w; } A.t += dt; if (A.go) return this.stroll(A, w); if (A.t > 14 || A.r.drive.kmh > 3) { this.auto = null; return w; }
    const m = this.mover, d = A.r.drive, [gx, gz] = world(d, ...A.path[0]), dx = gx - m.x, dz = gz - m.z, l = Math.hypot(dx, dz);
    if (A.path.length > 1 ? l < .45 : l < .32) { if (A.path.length > 1) A.path.shift(); else { this.auto = null; this.enter(A.r); return { mag: 0, look: w.look }; } }
    return { mag: 1, dir: Math.atan2(dx, dz), pace: A.path.length > 1 && l > 2 ? 2.2 : 1.25, look: w.look };
  }
  stroll(A, w) {
    const m = this.mover, [gx, gz] = A.path[0], dx = gx - m.x, dz = gz - m.z, l = Math.hypot(dx, dz), last = A.path.length === 1; if (A.t > 4 + A.far * 1.6) { this.auto = null; this.on.lost?.(); return { mag: 0, look: w.look }; }
    if (l < (last ? .16 : .3) || last && l < .34 && A.near !== undefined && l > A.near) { if (!last) { A.path.shift(); A.near = undefined; } else { this.auto = null; A.go(); } return { mag: last ? 0 : 1, dir: Math.atan2(dx, dz), pace: A.pace, look: w.look }; }
    if (last) A.near = l; return { mag: 1, dir: Math.atan2(dx, dz), pace: last && l < .7 ? .9 : A.pace > 2 && l < 2 && last ? 1.35 : A.pace, look: w.look };
  }
  frame(r) { const d = r.drive; return { x: d.x, y: d.y, z: d.z, yaw: d.yaw }; }
  enter(r) {
    this.mode = 'enter'; this.ride = r; const d = r.drive, f = this.frame(r), [gx, gz] = world(d, SPOT[0], SPOT[1]), gy = height(gx, gz) - d.y, from = this.act.grab(f); this.act.play(enterKeys(this.act, from, gy), () => { this.mode = 'drive'; r.car.setDoor(0); this.on.drive?.(r); }); this.on.enter?.(r); this.thunk = 0; }
  /** true when there is room beside the door */
  room(r) { const [gx, gz] = world(r.drive, 1.6, -.1), [px, pz] = collide(gx, gz, .28, r.drive.body); return Math.hypot(px - gx, pz - gz) < .22; }
  exit() {
    const r = this.ride; if (this.mode !== 'drive' || !r) return false; if (r.drive.kmh > 1.5) { this.stopping = true; return true; } this.stopping = false; if (!this.room(r)) { this.on.blocked?.(); return false; }
    const d = r.drive, [gx, gz] = world(d, SPOT[0], SPOT[1]), gy = height(gx, gz) - d.y; this.mode = 'exit'; this.on.exit?.(r); this.act.play(exitKeys(this.act, gy), () => { const [x, z] = world(d, SPOT[0], SPOT[1]); this.root(null); this.mover.reset(x, z, wrap(d.yaw + SPOT[2])); this.mode = 'foot'; this.ride = null; r.car.setDoor(0); this.on.foot?.(r); }); return true;
  }
  /** pose is written in the car's frame, so the figure's root rides with the car */
  root(r, w = 1) { const g = this.hero.root; if (!r) { g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); return; } const d = r.drive; g.position.set(d.x, d.y, d.z); E.set(-d.pitch * w, d.yaw, d.roll * w); g.quaternion.setFromEuler(E); }
  /** back on their feet after this frame's movement was already done: stand there now, not next frame */
  stand(dt) { this.mover.update(dt, { mag: 0, look: this.mover.yaw }); this.hero.pose(this.use ? this.use.carry(this.mover) : this.mover, this.motion, dt); }
  update(dt, wish, pedals) {
    const h = this.hero, A = this.act;
    if (this.mode === 'foot') { const w = this.steer(dt, wish), n = Math.max(1, Math.ceil(dt / .021)); for (let i = 0; i < n && this.mode === 'foot'; i++) this.mover.update(dt / n, w); if (this.mode === 'foot') { h.pose(this.use ? this.use.carry(this.mover) : this.mover, this.motion, dt); return; } }
    if (this.mode === 'use') { this.use.update(dt); if (this.mode === 'foot') { this.mover.update(dt, { mag: 0, look: this.mover.yaw }); h.pose(this.mover, this.motion, dt); } return; }
    const r = this.ride, d = r.drive;
    if (this.mode === 'enter' || this.mode === 'exit') {
      const p = A.update(dt); if (this.mode === 'foot') { this.mover.update(dt, { mag: 0, look: this.mover.yaw }); h.pose(this.mover, this.motion, dt); return; }
      const door = p ? p[p.length - 2] : 0, was = r.car.open; r.car.setDoor(Math.max(0, door)); if (was < .02 && door >= .02) this.on.latch?.(1); if (was > .03 && door <= .03) this.on.latch?.(0); const seated = clamp((1.3 - p[0]) / .8, 0, 1); this.root(r, seated); this.seat = seated;
    } else { this.seat = 1; const g = Math.max(0, pedals.gas || 0), b = pedals.brake || 0; A.solve(drivePose(A, { steer: d.steer, gas: d.thr, brake: d.brk, ax: d.ax, ay: d.ay, t: (this.clock = (this.clock || 0) + dt) }), dt); this.root(r); if (this.stopping && d.kmh < 1) this.exit(); }
    h.pose(A, this.motion, dt);
  }
}
