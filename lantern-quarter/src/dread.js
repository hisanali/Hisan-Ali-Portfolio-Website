// What walks in the Drowned Quarter. Four people in hoods who live there, or used to: one far ahead who will not wait, one who comes the other way and does not look, one who only stands,
// and now and then all four in a line with lights on tall staves, going to the chapel or coming from it. Nobody is ever put down or taken away where it could be seen: they come round corners and go round them.
import * as THREE from '../vendor/three.module.js';
import { tool, ease } from './hands.js';
import { mesh, rod, lathe, join } from './wares.js';
import { rng, below, DROWNED } from './layout.js';
import { makeHalos } from './fx.js';
import { U } from './gfx.js';
import { Bats } from './bats.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, clamp = THREE.MathUtils.clamp, a = new V(), b = new V(), q = new Q(), UP = new V(0, 1, 0), wait = (d, o = {}) => ({ d, ...o });
/** The way everyone goes, from the end of the pier to the choir. They keep to one side of it and leave the other to the living. */
const WAY = [[-58.8, -96], [-64.4, -96], [-67.4, -98.6], [-67.95, -102], [-67.95, -115.9], [-68.3, -117.3], [-70.5, -117.5], [-71.25, -118.5], [-71.2, -120.4], [-71.2, -129.2], [-72.2, -132], [-75, -133], [-98.6, -133.05], [-101, -133.3], [-112, -133.3]];
const LEN = [0]; for (let i = 1; i < WAY.length; i++) LEN.push(LEN[i - 1] + Math.hypot(WAY[i][0] - WAY[i - 1][0], WAY[i][1] - WAY[i - 1][1])); const END = LEN.at(-1);
export const path = WAY;
const at = (s, o = {}) => { s = clamp(s, 0, END); let i = 1; while (i < LEN.length - 1 && LEN[i] < s) i++; const k = (s - LEN[i - 1]) / (LEN[i] - LEN[i - 1]), A = WAY[i - 1], B = WAY[i]; o.x = A[0] + (B[0] - A[0]) * k; o.z = A[1] + (B[1] - A[1]) * k; o.yaw = Math.atan2(B[0] - A[0], B[1] - A[1]); return o; };
const nearest = (x, z) => { let m = 9e9, s = 0; for (let i = 1; i < WAY.length; i++) { const [x0, z0] = WAY[i - 1], [x1, z1] = WAY[i], L = LEN[i] - LEN[i - 1], k = clamp(((x - x0) * (x1 - x0) + (z - z0) * (z1 - z0)) / L / L, 0, 1), d = Math.hypot(x - x0 - (x1 - x0) * k, z - z0 - (z1 - z0) * k); if (d < m) { m = d; s = LEN[i - 1] + k * L; } } return s; };
/** Does a straight line from one place to another go clear of the houses? */
const clear = (p, r) => { const dx = r.x - p.x, dz = r.z - p.z; for (const [x0, z0, x1, z1] of DROWNED) { let u = 0, v = 1; for (const [o, d, l, h] of [[p.x, dx, x0, x1], [p.z, dz, z0, z1]]) { if (Math.abs(d) < 1e-6) { if (o < l || o > h) { u = 2; break; } continue; } const t0 = (l - o) / d, t1 = (h - o) / d; u = Math.max(u, Math.min(t0, t1)); v = Math.min(v, Math.max(t0, t1)); } if (u < v) return false; } return true; };

const STAFF = { up: 0.98, down: 1.02, out: 0.185 };
/** A staff with an iron crook, and an eye in the end of it for the lantern to hang from. */
const staff = () => mesh(join([rod([[0, -STAFF.down, 0], [0, 0, 0], [0, STAFF.up - 0.06, 0]], u => 0.0150 - 0.0025 * u, u => [0x2a2420, 0x1a1614, 0.5 + 0.5 * Math.sin(u * 41) * Math.sin(u * 11)], 12, 60), rod([[0, -STAFF.down - 0.006, 0], [0, -STAFF.down + 0.06, 0]], 0.0170, 0x35322e, 10, 2), lathe([[0.001, STAFF.up - 0.17], [0.0165, STAFF.up - 0.17], [0.0175, STAFF.up - 0.16], [0.0165, STAFF.up - 0.08], [0.0135, STAFF.up - 0.055], [0.001, STAFF.up - 0.05]], 12, 0x35322e),
  rod([[0, STAFF.up - 0.08, 0], [0, STAFF.up + 0.02, 0.002], [0, STAFF.up + 0.085, 0.035], [0, STAFF.up + 0.105, 0.09], [0, STAFF.up + 0.085, 0.145], [0, STAFF.up + 0.04, STAFF.out - 0.014], [0, STAFF.up + 0.012, STAFF.out], [0, STAFF.up + 0.018, STAFF.out + 0.016], [0, STAFF.up + 0.034, STAFF.out + 0.020]], u => 0.0062 - 0.0022 * u, 0x35322e, 8, 36)]), 'matte', true);
const FOLK = [{ who: 'bram', coat: 0x17161a, hood: 0x121114, tint: 0x4a4644, skin: 0x2a2522, height: 1.05, girth: 1.0, pace: 0.86 }, { who: 'vera', coat: 0x1b181a, hood: 0x141214, tint: 0x4a4648, skin: 0x3c3633, height: 1.02, girth: 0.98, pace: 0.9 }, { who: 'hugo', coat: 0x16181a, hood: 0x101214, tint: 0x46443f, skin: 0x3a3632, height: 1.04, girth: 1.0, pace: 0.88 }, { who: 'emil', coat: 0x1a1716, hood: 0x131110, tint: 0x484440, skin: 0x3c3632, height: 1.03, girth: 0.99, pace: 0.88 }];
const CARRY = h => tool([-0.215, 1.05 * h, 0.215], [0.02, 1, 0.06], [0.35, 0, 0.94], 0.32, 1.15, 0.0145), BOW = 0.24;

export class Dread {
  constructor(scene, crowd, sound, hero, shown) {
    this.sound = sound; this.hero = hero; this.shown = shown; this.r = rng(1313); this.t = 11; this.gut = 1; this.flick = 0; this.haze = 0; this.want = 0; this.n = 0; this.live = null; this.lone = 9; this.eye = new V(); this.calm = 0;
    this.bats = new Bats(scene, sound, [ // each hangs clear of the joists: how far along from the middle, and how high the board above is there
      { x: -66.24, y: 2.262, z: -110.05, along: 'z', mid: -67.25, at: [[-0.89, 0], [-0.75, 0], [-0.45, 0], [-0.31, 0], [0.04, 0], [0.54, 0], [0.87, 0], [1.01, 0]] }, { x: -71.79, y: 2.238, z: -122.6, along: 'z', mid: -70.75, at: [[-1.02, 0.035], [-0.65, 0.03], [-0.51, 0.03], [-0.14, 0.02], [0.23, 0.01], [0.37, 0.01], [0.74, 0.005]] },
      { x: -86.5, y: 2.625, z: -132.26, along: 'x', mid: -133.75, at: [[-0.93, 0.005], [-0.79, 0.005], [-0.42, 0.005], [-0.05, 0.02], [0.09, 0.02], [0.46, 0.02], [0.83, 0.012], [0.97, 0.012]] }, { x: -93.7, y: 2.592, z: -135.17, along: 'x', mid: -133.75, at: [[-0.70, 0.015], [-0.33, 0.02], [-0.19, 0.02], [0.18, 0.02], [0.62, 0.025]] }]);
    const H = crowd.habits; this.w = FOLK.map((o, i) => {
      const p = crowd.add({ act: 'listen', ...o }, WAY[0][0], WAY[0][1], 0); p.fixed = true; p.solid = false; p.off = true; p.blind = true; p.mesh.visible = false; const w = { p, i, on: false, s: 0, dir: 1, armed: false, stand: false, unseen: 0, swing: new V(), was: new V(), v: 0.9 };
      w.S = H.give(p, S => this.walk(S, w)); w.staff = H.thing(w.S, staff()); w.lamp = H.thing(w.S, new THREE.Group()); w.staff.far = w.lamp.far = 60; w.staff.gone = w.lamp.gone = true; w.halo = makeHalos(scene, [{ x: 0, y: 0, z: 0, halo: 0.6, power: 1, c: new THREE.Color(1, 0.55, 0.22) }]); w.halo.visible = false; return w;
    });
  }
  /** Their lanterns came from the same maker as yours. */
  light(lamp) { for (const w of this.w) { const L = lamp.clone(true); L.position.set(0, 0, 0); L.quaternion.identity(); L.visible = true; w.lamp.add(L); } }
  *walk(S, w) {
    const A = S.A, hold = CARRY(w.p.h); A.after = dt => this.hang(w, dt);
    for (;;) { if (w.armed && !w.held) { w.held = true; A.wield('R', w.staff, 0.32, [0, 0, 0]); yield { d: 0.05, R: hold, L: null, nod: BOW }; } else if (!w.armed && w.held) { w.held = false; A.drop('R'); yield { d: 0.05, R: null, L: null, nod: BOW }; } else yield wait(0.25, { nod: BOW, lean: 0.05 }); }
  }
  /** The lantern hangs plumb from the crook, and lags a little when its bearer stops or turns. */
  hang(w, dt) {
    if (!w.held) return; const L = w.lamp; a.set(0, STAFF.up + 0.012 - 0.004, STAFF.out).applyQuaternion(w.staff.quaternion).add(w.staff.position); if (dt > 0 && dt < 0.2 && w.was.lengthSq() && w.was.distanceToSquared(a) < 1) { b.copy(a).sub(w.was).divideScalar(dt); w.vel ??= b.clone(); const ax = clamp((b.x - w.vel.x) / dt, -9, 9), az = clamp((b.z - w.vel.z) / dt, -9, 9); w.vel.copy(b); const G = w.swing; w.rate ??= new V(); w.rate.x += (-ax * 0.9 - G.x * 46 - w.rate.x * 2.4) * dt; w.rate.z += (-az * 0.9 - G.z * 46 - w.rate.z * 2.4) * dt; G.x = clamp(G.x + w.rate.x * dt, -0.35, 0.35); G.z = clamp(G.z + w.rate.z * dt, -0.35, 0.35); }
    w.was.copy(a); b.set(w.swing.x, -1, w.swing.z).normalize().negate(); L.quaternion.setFromUnitVectors(UP, b).multiply(q.setFromAxisAngle(UP, w.p.yaw)); L.position.copy(a);
  }
  reset() { for (const w of this.w) this.away(w); this.live = null; this.t = 11; this.n = 0; this.gut = 1; this.flick = 0; }
  away(w) { w.on = false; w.p.off = true; w.p.solid = false; w.p.mesh.visible = false; w.S.goal = undefined; w.p.v = w.p.tr = 0; w.staff.gone = w.lamp.gone = true; w.staff.visible = w.lamp.visible = w.halo.visible = false; U.uCarry.value[w.i].w = 0; }
  /** Set down on the way at s, going `dir`, somewhere nobody is looking. */
  put(w, s, dir, o = {}) { const g = at(s); w.on = true; w.s = s; w.dir = dir; w.stand = !!o.stand; w.armed = !!o.armed; w.v = o.v ?? 0.9; w.unseen = 0; w.age = 0; w.glow = 0; w.staff.gone = w.lamp.gone = !w.armed; w.was.set(0, 0, 0); w.swing.set(0, 0, 0); w.vel = w.rate = undefined; const p = w.p; p.off = false; p.solid = true; p.met = false; p.pos.set(g.x, 0, g.z); p.yaw = g.yaw + (dir < 0 ? PI : 0) + (o.face ? PI : 0); w.S.goal = { x: g.x, z: g.z, yaw: p.yaw, v: w.v }; w.S.v = o.stand ? 0 : w.v; }
  /** Would it be noticed, somebody appearing or going there? Behind the eye, behind a house, or past where the fog gives anything back. */
  open(p, far) { const d = Math.hypot(p.x - this.eye.x, p.z - this.eye.z); if (d > far) return false; a.set(p.x, 1.0, p.z); return this.shown(a, 1.9) && clear(this.eye, p); }
  /** The first place between lo and hi metres along the way, on that side, that cannot be seen. */
  hidden(me, side, lo, hi, far, n = 1) { for (let d = lo; d <= hi; d += 1.5) { let ok = true; for (let i = 0; i < n && ok; i++) { const s = me + side * (d + i * 1.9); if (s < 0 || s > END - 1 || this.open(at(s), far)) ok = false; const g = at(s); if (ok && Math.hypot(g.x - this.you.x, g.z - this.you.z) < 9) ok = false; } if (ok) return me + side * d; } return null; }
  /** From how far away the figure at `s` first comes into view for someone walking towards it from `me`. */
  meet(me, s) { const k = Math.sign(s - me), g = at(s), t = { x: g.x, z: g.z }; for (let q = me + k; (s - q) * k > 0; q += k) { const e = at(q); if (clear(e, t)) return Math.hypot(e.x - t.x, e.z - t.z); } return 0; }
  begin(kind, pl, face) {
    const me = nearest(pl.x, pl.z), g = at(me), ahead = Math.cos(g.yaw - face) >= 0 ? 1 : -1, w = this.w[this.r.int(0, 3)]; let s = null, side = ahead;
    if (kind === 'lead') { s = this.hidden(me, side, 11, 24, 40); if (s !== null) this.put(w, s, side, { v: 0.98 }); }
    else if (kind === 'stand') { for (let d = 13; d <= 62 && s === null; d += 1.5) { const q = this.hidden(me, side, d, d, 40); if (q !== null && this.meet(me, q) > 11.5) s = q; } if (s !== null) this.put(w, s, side, { stand: true, face: this.r.chance(0.6), v: 1.0 }); }
    else if (kind === 'pass') { for (side of [ahead, -ahead]) if ((s = this.hidden(me, side, 15, 48, 40)) !== null) break; if (s !== null) this.put(w, s, -side, { v: 0.9 }); }
    else if (kind === 'line') { for (side of [ahead, -ahead]) if ((s = this.hidden(me, side, 20, 52, 44, 4)) !== null) break; if (s !== null) { this.w.forEach((w, i) => this.put(w, s + side * i * 1.9, -side, { armed: true, v: 0.84 })); this.sound?.handbell(at(s)); } }
    if (s === null) return false; this.live = { kind, t: 0, side }; this.n++; this.want = 1; this.flick = kind === 'line' ? 2.2 : 1.3; this.sound?.omen(kind); return true;
  }
  update(dt, pl, camera, moving, on, player, busy) {
    this.eye.setFromMatrixPosition(camera.matrixWorld); this.you = pl; const here = on && !busy && pl.x > -98 && pl.z < -88 && !below(pl.x, pl.z), r = this.r, face = player?.yaw ?? 0;
    this.bats.update(dt, pl, on, R => !this.open(R, 40)); if (this.sound) this.sound.dreadful = this.haze;
    // the light: it dips when something is about to happen, and shivers
    { this.flick = Math.max(0, this.flick - dt); const t = this.hero.t, want = this.flick > 0 ? 0.30 + 0.28 * Math.max(0, Math.sin(t * 17) * Math.sin(t * 7.3)) : 1; this.gut += (want - this.gut) * (1 - Math.exp(-(want < this.gut ? 9 : 2.6) * dt)); this.haze += ((this.live ? 1 : 0) - this.haze) * (1 - Math.exp(-0.45 * dt)); }
    if (here && (this.lone -= dt) < 0) { this.lone = r.range(45, 90); const s = this.bats.pass(pl, Math.sin(face), Math.cos(face), clear); if (s) this.sound?.flit({ bus: this.sound.street }, 1.6, -s); }
    // who comes next
    if (!this.live) { if (here && (this.t -= dt) < 0) { const first = ['lead', 'pass', 'line', 'stand'], k = this.n < first.length ? first[this.n] : r.pick(['lead', 'pass', 'pass', 'stand', 'line']); if (this.begin(k, pl, face)) this.miss = 0; else { this.t = 2.5; if ((this.miss = (this.miss ?? 0) + 1) > 3) { this.miss = 0; for (const o of ['pass', 'line', 'lead', 'stand']) if (this.begin(o, pl, face)) break; } } } }
    else { this.live.t += dt; if (this.live.kind === 'line' && (this.toll = (this.toll ?? 6) - dt) < 0) { this.toll = 6.5; const w = this.w[3]; if (w.on) this.sound?.handbell(w.p.pos); } if (!this.w.some(w => w.on)) { this.live = null; this.t = r.range(13, 28); } }
    for (const w of this.w) { const C = U.uCarry.value[w.i]; if (!w.on) { C.w = 0; continue; } this.go(w, dt, pl); if (!w.on) continue;
      w.glow = Math.min(1, w.glow + dt * 0.8); if (w.armed) { const f = 0.92 + 0.08 * Math.sin(w.p.t * 11 + w.i) * Math.sin(w.p.t * 4.7), y = -0.150; a.set(0, y, 0).applyQuaternion(w.lamp.quaternion).add(w.lamp.position); C.set(a.x, a.y, a.z, 1.0 * f * w.glow); const h = w.halo.geometry.attributes.iP; h.setXYZW(0, a.x, a.y, a.z, 0.62 * w.glow); h.needsUpdate = true; w.halo.visible = w.lamp.visible; } else { C.w = 0; w.halo.visible = false; } }
  }
  go(w, dt, pl) {
    const p = w.p, d = Math.hypot(pl.x - p.pos.x, pl.z - p.pos.z); w.age += dt; const line = this.live?.kind === 'line', seen = this.open(p.pos, w.armed ? 46 : 32); w.unseen = seen ? 0 : w.unseen + dt;
    if (w.stand) { if (d < 8.5 && seen) { w.stand = false; this.flick = 1.5; this.sound?.omen('turn'); } else if (w.age > 45 && w.unseen > 1) return this.away(w); return; }
    const past = w.dir * (nearest(pl.x, pl.z) - w.s) < 0; if (w.unseen > 0.5 && w.age > 3 && past && d > (line ? 15 : 9)) return this.away(w); // gone round the corner, and gone
    if (dt && Math.abs(w.s - nearest(p.pos.x, p.pos.z)) < 1.6) w.s = clamp(w.s + w.dir * w.v * dt * 1.15, 0, END); const g = at(w.s), end = w.s <= 0 || w.s >= END; w.S.goal = end && Math.hypot(g.x - p.pos.x, g.z - p.pos.z) < 0.05 ? null : { x: g.x, z: g.z, yaw: g.yaw + (w.dir < 0 ? PI : 0), v: w.v };
  }
}
