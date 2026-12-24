// The penalty taker: a measured run from an angle, the left foot planted beside the ball, the right foot through it.
import { Footballer } from '../../football/match/footballer.js';
import { Vector3 as V3 } from 'three';
import { R } from './physics.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), TOE = 0.072, aim = new V3();
export const MARK = { x: 1.78, z: -3.35 }; // where the taker waits: behind the ball and to the left, as a right-footer does
// Upper body through the strike: the left arm opens wide to balance the backswing, then the chest closes over the ball.
const SWING = {
  open: { spine: [-7, -15, 4], armL: [[0.96, 0.18, 0.12], [0.86, 0.3, 0.42]], armR: [[-0.5, -0.8, -0.35], [-0.35, -0.75, 0.55]] },
  close: { spine: [15, 13, -4], armL: [[0.74, -0.22, 0.64], [0.12, 0.05, 1]], armR: [[-0.62, -0.62, -0.5], [-0.62, -0.6, -0.42]] },
};
export class Kicker extends Footballer {
  constructor(motion, ball) { super(motion, ball, {}); this.may = false; this.box = { x: 12, back: -11, front: 9.5 }; for (const [k, p] of Object.entries(SWING)) this.lib[k] = this.build(p); }
  stage() { this.reset(MARK.x, MARK.z, Math.atan2(-MARK.x, -MARK.z) * 0 + Math.atan2(-MARK.x * 0.8, -MARK.z)); this.run = null; this.done = false; this.over = null; this.cheer = 0; this.drift = 0; }
  // go: { x, launch(ball, kick), power }
  go(shot) { this.run = { ...shot, t: 0 }; aim.set(clamp(shot.x * 0.92, -2.85, 3.6), 0, 11); this.aim = aim.clone(); this.done = false; }
  tick(dt) {
    const I = { x: 0, z: 0 }; const r = this.run;
    if (r && !this.kick && !this.done) { r.t += dt; const px = 0.3, pz = -0.62, dx = px - this.p.x, dz = pz - this.p.z, d = Math.hypot(dx, dz) || 1; I.x = dx / d; I.z = dz / d; I.analog = true; const k = clamp(0.42 + r.t * 0.75, 0.42, 1); I.x *= k; I.z *= k; if (k >= 1) { I.analog = false; } this.pend = { type: 'shot', power: r.power, aim: this.aim, t: 9, launch: r.launch }; }
    else if (this.done && this.drift > 0) { this.drift -= dt; I.x = Math.sin(this.h) * 0.3; I.z = Math.cos(this.h) * 0.3; I.analog = I.walk = true; }
    else if (this.done && this.mood === 'joy') { this.cheer = (this.cheer || 0) + dt; const s = Math.min(0.62, 0.25 + this.cheer * 0.5); I.x = s; I.z = s * 0.12; I.analog = true; }
    if (this.done && !this.kick && this.mood) this.hold(this.mood, null, 0, 0.5);
    this.update(dt, I); if (this.kick?.hit && !this.done) { this.done = true; this.drift = 0.9; }
  }
  // The capture swings gently; a penalty does not. Time runs slower through the backswing and faster through the ball, with the total unchanged.
  runKick(dt) { const k = this.kick, W = 0.42; if (!k.hit) { const u = clamp((k.age + dt) / k.T, 0, 1), f = 29.5 * (u * (1 - W) + W * u * u * u) + k.f0; k.play = Math.max(0, f - k.f) / (dt * 60); k.rate = 29.5 / 60 / k.T * (1 + 2 * W); } else { k.rate = 1 + (k.rate - 1) * Math.exp(-9 * dt); k.f += dt * 60 * (k.rate - 1); } super.runKick(dt); const f = this.kick ? this.kick.f - this.kick.clip.contactFrame : 99; if (f > -20 && f < 26) this.hold('open', 'close', clamp((f + 7) / 20, 0, 1), 0.75); else this.hold(null); }
  // Only a right-footed strike, started when the stride brings the body onto it.
  startKick(k) {
    const c = this.m.clips.shot, b = this.ball; if (!(this.mode === 'stand' || this.foot.r.lock)) return; let best = null; const a = Math.atan2(k.aim.x - b.p.x, k.aim.z - b.p.z), sa = Math.sin(a), ca = Math.cos(a), x = b.p.x - sa * (R + TOE) - (c.foot[0] * ca + c.foot[2] * sa), z = b.p.z - ca * (R + TOE) - (-c.foot[0] * sa + c.foot[2] * ca), vm = clamp(this.speed * 0.62, 1.6, 2.7);
    for (let T = 0.42; T <= 0.62; T += 0.02) { const ax = 6 * (x - this.p.x) / (T * T) - (4 * this.v.x + 2 * sa * vm) / T, az = 6 * (z - this.p.z) / (T * T) - (4 * this.v.z + 2 * ca * vm) / T, need = Math.hypot(ax, az), cost = need * 0.12 + Math.abs(T - 0.49) * 6; if (!best || cost < best.cost) best = { cost, T, need }; }
    const d = Math.hypot(x - this.p.x, z - this.p.z); if (best.need > 9 && d > 0.8) return;
    this.kick = { ...k, name: 'shot', clip: c, foot: 'r', T: best.T, f: c.contactFrame - 29.5, f0: c.contactFrame - 29.5, play: 29.5 / 60 / best.T, hit: false, vm, age: 0, carry: new V3(), ang: a, need: best.need, from: d }; this.pend = null; this.plan = null; this.startBlend(0.17); this.mode = 'kick'; this.events.push({ type: 'windup', T: best.T });
  }
}
