// The training session: one player, one ball, rebound targets. No rendering, so tests can run it headless.
import { Vector3 } from '../../evermile/vendor/three.module.js';
import { Ball, GOAL, R, FIELD } from './ball.js';
import { Motion } from './motion.js';
import { Player } from './player.js';
export const TARGETS = [[-9, 9], [9, 9], [-11, -4], [11, -4], [0, -11]].map(([x, z]) => { const l = Math.hypot(x, z); return { x, z, nx: -x / l, nz: -z / l, w: 1.5, h: 0.75, lit: 0 }; });
export class Training {
  constructor(data) { this.motion = new Motion(data); this.ball = new Ball(); this.player = new Player(this.motion, this.ball); this.score = { goals: 0, targets: 0, touches: 0 }; this.events = []; this.charge = 0; this.reset(); }
  reset() { this.ball.place(0.06, 0.42); this.player.reset(0, 0, 0); this.held = false; this.charge = 0; this.prev = {}; this.t = 0; this.goalWait = 0; TARGETS.forEach(t => t.lit = 0); }
  aimPass(dir) { let best = null; const p = this.player.p; for (const t of TARGETS) { const x = t.x - p.x, z = t.z - p.z, d = Math.hypot(x, z), c = (x * dir.x + z * dir.z) / d; const s = c - d * 0.012; if (d > 2 && c > 0.35 && (!best || s > best.s)) best = { t, s }; } return best && best.t; }
  aimShot(dir, input) {
    const p = this.player.p, gx = GOAL.x - p.x, gz = GOAL.z - p.z, d = Math.hypot(gx, gz), c = (gx * dir.x + gz * dir.z) / d;
    if (c > 0.35 && p.z < GOAL.z - 1) { const side = Math.abs(dir.x) > 0.25 ? Math.sign(dir.x) : (p.x > 0 ? -1 : 1), wide = 2.35 + 0.35 * Math.min(1, Math.abs(dir.x)); return { aim: new Vector3(side * wide, 0, GOAL.z), curl: side * 0.45 * (Math.abs(p.x) > 2 ? 1 : 0.6), d }; }
    return { aim: new Vector3(p.x + dir.x * 20, 0, p.z + dir.z * 20), curl: 0, d: 20 };
  }
  step(dt, input) {
    const n = Math.max(1, Math.ceil(dt / (1 / 90) - 0.05)); this.events.length = 0;
    const P = this.player, dir = Math.hypot(input.x, input.z) > 0.12 ? new Vector3(input.x, 0, input.z).normalize() : new Vector3(Math.sin(P.h), 0, Math.cos(P.h));
    if (input.pass && !this.prev.pass) { const t = this.aimPass(dir); const aim = t ? new Vector3(t.x, 0, t.z) : new Vector3(P.p.x + dir.x * 10, 0, P.p.z + dir.z * 10); this.target = t; P.requestKick('pass', 0, aim); }
    if (input.shoot) { this.charge = Math.min(1, this.charge + dt / 0.9); this.held = true; } else if (this.held) { this.held = false; const s = this.aimShot(dir, input); P.requestKick('shot', this.charge, s.aim); P.pend.curl = s.curl; P.pend.lift = Math.max(0, Math.min(0.09, (s.d - 12) * 0.004)) - (s.d < 9 ? 0.05 : 0); this.lastPower = this.charge; this.charge = 0; }
    this.prev = { pass: input.pass };
    for (let i = 0; i < n; i++) this.tick(dt / n, input);
  }
  tick(dt, input) {
    const b = this.ball, P = this.player; this.t += dt; b.events.length = 0; P.update(dt, input); this.events.push(...P.events.map(e => ({ ...e })));
    const px = b.p.x, pz = b.p.z; b.step(dt);
    for (const t of TARGETS) {
      t.lit = Math.max(0, t.lit - dt); const d0 = (px - t.x) * t.nx + (pz - t.z) * t.nz, d = (b.p.x - t.x) * t.nx + (b.p.z - t.z) * t.nz, l = (b.p.x - t.x) * t.nz - (b.p.z - t.z) * t.nx;
      if (Math.abs(l) < t.w / 2 + R && b.p.y < t.h + R && d0 >= R - 0.02 && d < R) { const e = b.hit(t.nx, 0, t.nz, 0.78, 0.15); b.p.x += t.nx * (R - d); b.p.z += t.nz * (R - d); if (e > 1) { t.lit = 1.2; this.score.targets++; this.events.push({ type: 'target', e, t }); } }
    }
    for (const e of b.events) { this.events.push({ ...e }); if (e.type === 'goal') { this.score.goals++; this.goalWait = 2.2; } }
    if (this.goalWait > 0 && (this.goalWait -= dt) <= 0) this.feed();
    if (b.goal === false && b.p.z > GOAL.z + 0.6 && b.v.length() < 0.6) this.feed();
  }
  // Roll a fresh ball back towards the player.
  feed() { const p = this.player, f = new Vector3(Math.sin(p.h), 0, Math.cos(p.h)); let x = p.p.x + f.x * 1.1, z = p.p.z + f.z * 1.1; if (z > 23) z = 23; this.ball.place(Math.max(-22, Math.min(22, x)), z); this.events.push({ type: 'feed' }); }
}
