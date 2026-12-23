// Point-mass glider: real lift, drag and gravity in moving air. The pilot commands attitude and bank;
// speed, sink, stalls, energy trades and turn radius all fall out of the forces.
import { clamp, lerp, smooth } from './terrain.js?v=1';

const G = 9.81, MASS = 128, WING = 10.4, RHO = 1.13;
const STALL = 0.235;               // radians of incidence where the sail lets go
export const CLEARANCE = 1.72;     // sail datum to the wheels on the base bar
export const HALF_SPAN = 5;
const rad = Math.PI / 180;

export class Flight {
  constructor(terrain, air) { this.terrain = terrain; this.air = air; this.wind = { x: 0, y: 0, z: 0 }; this.slope = {}; this.reset({ x: 0, y: 100, z: 0, heading: 0 }); }

  reset({ x, y, z, heading, speed = 19 }) {
    Object.assign(this, { x, y, z, psi: heading, v: speed, gamma: -0.05, theta: 0, thetaRate: 0, phi: 0, phiRate: 0, alpha: 0.06, load: 1,
      mode: 'air', stalled: 0, skid: 0, time: 0, agl: 30, vario: 0, ground: speed, touch: null, stickX: 0, stickY: 0, tumble: 0, trick: null, vx: 0, vy: 0, vz: 0 });
    this.sense();
  }

  sense() { this.air(this.x, this.y, this.z, this.time, this.wind); this.agl = this.y - CLEARANCE - this.terrain.height(this.x, this.z); }

  // stick.x: -1 left … 1 right. stick.y: -1 dive … 1 climb.
  step(dt, stick) {
    this.time += dt; this.touch = null;
    const ease = 1 - Math.exp(-dt * 9);
    this.stickX += (clamp(stick.x, -1, 1) - this.stickX) * ease; this.stickY += (clamp(stick.y, -1, 1) - this.stickY) * ease;
    if (this.mode === 'air') this.fly(dt); else if (this.mode === 'ground') this.roll(dt); else if (this.mode === 'crash') this.slide(dt);
  }

  // A loop or a full roll, begun on request. Returns false without the speed to carry it over the top.
  stunt(kind, dir = 1) {
    if (this.mode !== 'air' || this.trick) return true;
    if (this.v < (kind === 'loop' ? 19 : 16)) return false;
    this.trick = kind === 'loop' ? { kind, r: this.v * this.v / (5.2 * G), swept: 0 } : { kind, dir, t: 0, from: this.phi, last: 1.9 }; return true;
  }

  // The loop is a true circle that trades speed for height and back, sized so the glider always gets over the top.
  acrobat(dt) {
    const t = this.trick; let done = false; this.stalled *= Math.exp(-dt * 6); this.thetaRate = 0;
    this.v = Math.max(5, this.v - G * Math.sin(this.gamma) * dt);
    if (t.kind === 'loop') {
      const turn = this.v / t.r * dt; t.swept += turn; this.gamma += turn; this.phi *= Math.exp(-dt * 5); this.phiRate = 0; this.load = this.v * this.v / t.r / G + Math.cos(this.gamma);
      done = t.swept >= Math.PI * 2;
    } else {
      t.t += dt; const s = Math.min(1, t.t / t.last), was = this.phi; this.phi = lerp(t.from, t.dir * Math.PI * 2, s * s * (3 - 2 * s)); this.phiRate = (this.phi - was) / dt;
      this.gamma += (0.2 - 0.32 * s - this.gamma) * Math.min(1, dt * 2.4); this.load = 1.4; done = s === 1;
    }
    this.alpha = 0.1; this.theta += (this.gamma + 0.1 - this.theta) * Math.min(1, dt * 9);
    if (done) this.endStunt(); this.travel(dt);
    if (this.agl <= HALF_SPAN * Math.abs(Math.sin(this.phi)) * 0.9) {
      if (Math.cos(this.phi) * Math.cos(this.gamma) < 0.75) { this.endStunt(); return this.crash('stunt'); }
      if (this.agl <= 0) { this.endStunt(); this.contact(); }
    }
  }
  endStunt() { const turn = Math.PI * 2, whole = Math.round(this.gamma / turn) * turn; this.gamma -= whole; this.theta -= whole; this.phi -= Math.round(this.phi / turn) * turn; this.phiRate = 0; this.trick = null; }

  travel(dt) {
    const cg = Math.cos(this.gamma);
    this.vx = this.v * cg * Math.cos(this.psi) + this.wind.x; this.vz = this.v * cg * Math.sin(this.psi) + this.wind.z; this.vy = this.v * Math.sin(this.gamma) + this.wind.y;
    this.x += this.vx * dt; this.y += this.vy * dt; this.z += this.vz * dt;
    this.ground = Math.hypot(this.vx, this.vz); this.vario += (this.vy - this.vario) * Math.min(1, dt * 3);
    this.sense();
  }

  fly(dt) {
    if (this.trick) return this.acrobat(dt);
    const authority = clamp(this.v / 15, 0.35, 1.25);
    // Bank
    const phiWant = this.stickX * 56 * rad;
    this.phiRate += ((phiWant - this.phi) * 15 * authority - this.phiRate * 6.6) * dt; this.phi += this.phiRate * dt;
    // Attitude: the nose follows the bar, with a little held in for the turn. A stalled nose falls through.
    const y = this.stickY, turn = (1 / Math.max(0.5, Math.cos(this.phi)) - 1) * 0.11;
    let want = (y > 0 ? y * 27 : y * 34) * rad + turn;
    want = Math.min(want, this.gamma + STALL - 0.02 + 0.07 * smooth(0.75, 1, y)) - this.stalled * 0.2;
    this.thetaRate += ((want - this.theta) * 13 * authority - this.thetaRate * 6.2) * dt; this.theta += this.thetaRate * dt;

    const alpha = this.alpha = clamp(this.theta - this.gamma, -0.14, 0.5), over = Math.max(0, alpha - STALL);
    this.stalled += (smooth(0, 0.07, over) - this.stalled) * Math.min(1, dt * 5);
    const cl = (0.34 + 5 * Math.min(alpha, STALL)) * (1 - 0.35 * this.stalled);
    const cushion = lerp(0.55, 1, smooth(0, HALF_SPAN * 1.4, this.agl + 1));  // ground effect
    const fast = Math.max(0, this.v - 26);
    const cd = 0.023 + 0.041 * cl * cl * cushion + over * 1.4 + 0.00042 * fast * fast;
    const q = 0.5 * RHO * this.v * this.v * WING, lift = q * cl, drag = q * cd;
    this.load = lift / (MASS * G);
    this.v = Math.max(5, this.v + (-drag / MASS - G * Math.sin(this.gamma)) * dt);
    this.gamma = clamp(this.gamma + (lift * Math.cos(this.phi) / MASS - G * Math.cos(this.gamma)) / this.v * dt, -1.2, 1.1);
    this.psi += lift * Math.sin(this.phi) / (MASS * this.v * Math.cos(this.gamma)) * dt;

    this.travel(dt);

    // A low wingtip drags and levels the wing.
    if (this.agl < 4) {
      const lat = HALF_SPAN * Math.cos(this.phi), tip = HALF_SPAN * Math.sin(Math.abs(this.phi)), s = Math.sign(this.phi);
      const th = this.terrain.height(this.x - Math.sin(this.psi) * lat * s, this.z + Math.cos(this.psi) * lat * s);
      if (this.y - tip < th) { if (Math.abs(this.phi) > 46 * rad && this.v > 15) return this.crash('wing'); this.phiRate -= s * 9 * dt * 3; this.v -= 5 * dt; this.skid = 0.4; }
    }
    if (this.agl <= 0) this.contact();
    this.skid = Math.max(0, this.skid - dt * 2);
  }

  contact() {
    const s = this.terrain.slope(this.x, this.z, 2.5, this.slope), n = 1 / Math.hypot(1, s.x, s.z);
    const impact = -(this.vx * -s.x + this.vy + this.vz * -s.z) * n;
    if (impact > 6.2) return this.crash('hard');
    if (Math.abs(this.phi) > 40 * rad) return this.crash('wing');
    this.touch = { impact: Math.max(0, impact), speed: this.ground };
    this.y -= this.agl; this.agl = 0; this.mode = 'ground';
    this.run = Math.max(0, this.ground - impact * 0.5); this.rolled = 0;
  }

  // Wheels and harness on sand: friction, slope, and a chance to lift off again.
  roll(dt) {
    const c = Math.cos(this.psi), k = Math.sin(this.psi), s = this.terrain.slope(this.x, this.z, 2.5, this.slope), grade = s.x * c + s.z * k;
    const flare = Math.max(0, this.stickY);
    this.run -= (3.1 + flare * 2.4 + 0.004 * this.run * this.run) * dt + G * grade / Math.hypot(1, grade) * dt;
    this.rolled += dt;
    this.psi += this.stickX * clamp(this.run / 14, 0, 1) * 0.5 * dt;
    if (this.run <= 0.25) { this.run = 0; this.mode = 'landed'; }
    this.x += c * this.run * dt; this.z += k * this.run * dt;
    const oldY = this.y; this.sense(); this.y -= this.agl; this.agl = 0;
    this.vx = c * this.run; this.vz = k * this.run; this.vy = (this.y - oldY) / dt; this.ground = this.v = this.run; this.vario = 0; this.load = 1;
    this.skid = clamp(this.run / 14, 0, 1);
    const rest = Math.atan(grade); this.theta += (rest + flare * 0.32 * clamp(this.run / 8, 0.25, 1) - this.theta) * Math.min(1, dt * 5); this.phi *= Math.exp(-dt * 5); this.phiRate = this.thetaRate = 0;
    // Still fast enough to fly: raise the nose, or run off a crest.
    const ahead = this.terrain.slope(this.x + c * 6, this.z + k * 6, 2.5, {}), drop = Math.atan(ahead.x * c + ahead.z * k) - rest;
    if (this.mode === 'ground' && ((this.run > 14.5 && this.stickY > 0.25 && this.rolled > 0.25) || (this.run > 10 && drop < -0.22))) {
      this.mode = 'air'; this.gamma = Math.max(rest, -0.1) + 0.05; this.theta = this.gamma + 0.12; this.v = Math.max(this.run, 10); this.y += 0.35; this.sense();
    }
  }

  crash(why) { this.mode = 'crash'; this.why = why; this.touch = { impact: 9, speed: this.ground, crash: true }; this.run = this.ground * 0.45; this.tumble = 0; this.y -= Math.min(0, this.agl); }
  slide(dt) {
    this.run = Math.max(0, this.run - 13 * dt); this.x += Math.cos(this.psi) * this.run * dt; this.z += Math.sin(this.psi) * this.run * dt;
    this.sense(); this.y -= this.agl * Math.min(1, dt * 12); this.tumble = Math.min(1, this.tumble + dt * 2.6); this.ground = this.v = this.run; this.vy = this.vario = 0;
    this.theta += (-0.42 - this.theta) * Math.min(1, dt * 7); this.phi += ((this.phi < 0 ? -0.3 : 0.3) - this.phi) * Math.min(1, dt * 5); this.skid = clamp(this.run / 10, 0, 1);
  }
}
