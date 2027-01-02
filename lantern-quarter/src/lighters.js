// The river's own traffic: a lighter with casks and meal, and a netsman coming home with his catch, sculled up under one arch of the Long Bridge, round
// in the dark of the upper reach, and down again under another. They are never moored and never turn on the spot; they simply go about their night.
import * as THREE from '../vendor/three.module.js';
import { DECK } from './boats.js';
import { makeRings, Sculled } from './ferry.js';
import { Act, hand } from './hands.js';
import { rng } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, ONE = new V(1, 1, 1), clamp = THREE.MathUtils.clamp, wrap = a => { a = (a + PI) % (PI * 2); return (a < 0 ? a + PI * 2 : a) - PI; }, smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const c = new V(), q = new Q();
/** North through the eastern arch, south through the western: two straight reaches joined by two wide turns. The long oar sweeps to one side, so each reach lies a little off the middle of its arch. */
const E = -46.6, W = -71.4, LOW = 42, HIGH = 140, R = (E - W) / 2, MID = (E + W) / 2, REACH = HIGH - LOW, TURN = PI * R, LOOP = 2 * (REACH + TURN);
/** Where the round is at s metres along it. */
export function course(s) {
  s = ((s % LOOP) + LOOP) % LOOP; if (s < REACH) return [E, LOW + s]; s -= REACH; if (s < TURN) { const a = s / R; return [MID + Math.cos(a) * R, HIGH + Math.sin(a) * R]; } s -= TURN; if (s < REACH) return [W, HIGH - s]; s -= REACH; const a = s / R; return [MID - Math.cos(a) * R, LOW - Math.sin(a) * R];
}
const POST = [-0.02, -2.36], BRIDGE = 76, FAR = 150, EYE = 1.56;
const CREW = {
  casks: { who: 'hugo', coat: 0, tint: 0xb0a296, height: 1.0, girth: 1.03, pace: 0.95, hat: 'felt', hatColor: 0x2e2a24, act: 'free' },
  nets: { who: 'emil', coat: 0x2c3a3e, tint: 0xa8a29a, height: 1.0, girth: 1.0, pace: 0.95, hat: 'cap', hatColor: 0x25221e, act: 'free' } };

class Lighter extends Sculled {
  constructor(crowd, o, sound, rings, s) {
    super(o, sound, rings); this.s = s; this.r = rng(6300 + o.seed); this.ph = this.r(); this.amp = 1; this.v = 1.45; this.steer(); this.yaw = o.yaw;
    const p = this.man = crowd.add(CREW[o.trade], o.x, o.z, o.yaw); p.fixed = p.job = p.afloat = true; p.solid = false; p.sight = FAR; p.feet.floor = () => p.pos.y; /* his own boards, whatever street passes overhead */ this.worker = this; this.look = { k: 0, t: 0, on: false }; this.A = new Act(p, new THREE.Matrix4(), A => this.scull(A));
  }
  steer() { const o = this.o, p = course(this.s), a = course(this.s - 1.8), b = course(this.s + 1.8); o.x = p[0]; o.z = p[1]; const y = Math.atan2(b[0] - a[0], b[1] - a[1]); o.yaw += wrap(y - o.yaw); }
  go(dt) { const want = 1.45 * (this.drive ? 1.10 : 0.92); this.v += (want - this.v) * (1 - Math.exp(-1.2 * dt)); this.s = (this.s + this.v * dt) % LOOP; this.steer(); this.stroke(dt, 1); }
  /** He stands on the boards with his feet where they are, and everything he does is counted from there. */
  place(dt, move, player) {
    const p = this.man, A = this.A; this.player = player; p.pos.set(POST[0], DECK.sole, POST[1]).applyMatrix4(this.o.g.matrixWorld); p.yaw = this.yaw; p.feet.ride(...move); p.v = p.tr = 0; p.mesh.position.copy(p.pos); p.mesh.rotation.set(0, p.yaw, 0); A.m.compose(p.mesh.position, p.mesh.quaternion, ONE); A.mq.copy(p.mesh.quaternion); A.mi = null;
  }
  loc(w) { const m = this.man.mesh; c.copy(w).sub(m.position).applyQuaternion(q.copy(m.quaternion).invert()); return [c.x, c.y, c.z]; }
  /** One hand on the loom: 0 the right, further down it, 1 the left, at its end. */
  loom(e) { const m = this.man.mesh; c.copy(this.dir).applyQuaternion(q.copy(m.quaternion).invert()); const B = [c.x, c.y, c.z], k = -0.42 * B[1] + B[2], F = [-B[0] * k, -0.42 - B[1] * k, 1 - B[2] * k], s = (e ? 1 : -1) * (B[0] < 0 ? 1 : -1); return hand(this.loc(this.hands[e]), F, B.map(x => x * s), 1.05, e ? 0.02 : 0.026); }
  /** Somebody at the parapet, or on the quay: he looks up at them once as he comes on, and then minds his course. */
  glance(dt) {
    const L = this.look, pl = this.player; if (!pl) return null; const m = this.man.mesh, l = this.loc(c.set(pl.x, pl.y + EYE, pl.z)), d = Math.hypot(l[0], l[2]), ahead = l[2] > 0 && Math.abs(Math.atan2(l[0], l[2])) < 1.0 && l[1] - EYE < d * 0.7; if (!m.visible) return null;
    if (!L.on && !L.done && ahead && d < 17) { L.on = true; L.t = 2.2 + this.r() * 1.2; } if (L.on && ((L.t -= dt) < 0 || !ahead)) { L.on = false; L.done = true; } if (L.done && d > 34) L.done = false; return L.on ? l : null;
  }
  *scull(A) {
    const turn = () => { const go = (this.o.z - BRIDGE) * Math.sign(Math.cos(this.yaw)), under = smooth(-7.5, -4.6, go) * (1 - smooth(5.6, 8.2, go)), at = this.glance(A.dt || 0); A.want.lean = 0.12 + 0.17 * this.swing + 0.13 * under; A.want.twist = -0.10 - 0.06 * this.swing; A.want.nod = 0.16 * under; A.want.look = at; };
    while (true) yield { d: 0.6, R: () => this.loom(0), L: () => this.loom(1), ramp: 0.05, look: null, run: turn };
  }
}

export class Lighters {
  constructor(scene, boats, crowd, sound) { this.at = new V(); this.rings = makeRings(scene); this.list = boats.list.filter(o => o.trade).map((o, i) => new Lighter(crowd, o, sound, this.rings, 20 + i * LOOP / 2)); this.boats = boats; for (const l of this.list) { boats.place(l.o); l.sit(0, null); } }
  step(dt) { for (const l of this.list) l.go(dt); this.rings.update(dt); }
  sit(dt, player, y) { const at = this.at.set(player.x, y, player.z); for (const l of this.list) { l.sit(dt, at); l.o.g.visible = Math.hypot(l.o.x - player.x, l.o.z - player.z) < FAR; } }
}
