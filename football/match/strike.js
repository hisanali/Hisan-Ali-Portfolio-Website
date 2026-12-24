// Turning an intention (this pass, that corner) into ball velocity and spin by looking ahead with the same ball physics.
import { Vector3 as V3 } from '../../evermile/vendor/three.module.js';
import { Ball, R, ROLL } from '../training/ball.js';
const DRAG = 0.0135, v = new V3(), w = new V3();
export const paceFor = (d, arrive) => Math.sqrt((arrive * arrive + ROLL / DRAG) * Math.exp(2 * DRAG * d) - ROLL / DRAG);
export class Striker {
  constructor(P) { this.g = new Ball(); this.g.goals = []; this.g.field = { x: 1e3, back: -1e3, front: 1e3 }; this.P = P; }
  ground(b, a, d, arrive) { const s = Math.min(24, paceFor(d, arrive)); b.strike(v.set(Math.sin(a) * s, 0.25, Math.cos(a) * s), w.set(v.z / R, 0, -v.x / R)); }
  // Land (first bounce) d metres away with launch angle el.
  loft(b, a, d, el, spin = 3) {
    let lo = 4, hi = 38; const g = this.g; for (let i = 0; i < 9; i++) { const s = (lo + hi) / 2; g.p.set(0, R, 0); g.strike(v.set(0, Math.sin(el) * s, Math.cos(el) * s), w.set(-spin * s * 0.12, 0, 0)); let t = 0; do { g.step(1 / 60); t += 1 / 60; } while (t < 5 && (g.p.y > R + 0.02 || t < 0.1)); if (g.p.z > d) hi = s; else lo = s; }
    const s = (lo + hi) / 2, c = Math.cos(a), n = Math.sin(a); b.strike(v.set(n * Math.cos(el) * s, Math.sin(el) * s, c * Math.cos(el) * s), w.set(-c * spin * s * 0.12, 0, n * spin * s * 0.12));
  }
  // Through the point (x,y,z) at speed s with side spin (curl -1..1).
  shot(b, x, y, z, s, curl = 0) {
    const dx = x - b.p.x, dz = z - b.p.z, d = Math.hypot(dx, dz), a0 = Math.atan2(dx, dz), g = this.g; let el = Math.atan2(y - b.p.y, d) + 4.9 * d / (s * s), a = a0; const sy = curl * 48;
    for (let i = 0; i < 5; i++) { g.p.set(0, b.p.y, 0); g.strike(v.set(Math.sin(a - a0) * Math.cos(el) * s, Math.sin(el) * s, Math.cos(a - a0) * Math.cos(el) * s), w.set(-7, sy, 0)); let t = 0; while (g.p.z < d && t < 2.5) { g.step(1 / 120); t += 1 / 120; } el = Math.max(-0.02, el - (g.p.y - y) / d * 0.9); a -= g.p.x / d; }
    b.strike(v.set(Math.sin(a) * Math.cos(el) * s, Math.sin(el) * s, Math.cos(a) * Math.cos(el) * s), w.set(-Math.cos(a) * 7, sy, Math.sin(a) * 7));
  }
}
