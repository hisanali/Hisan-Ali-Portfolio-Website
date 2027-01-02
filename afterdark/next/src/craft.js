// People at work and at ease in the old quarter's rooms: a cook at the halwa, a silversmith at his bench, guests with coffee and beads, two men who keep shop. The thing they work with moves first and their hands go to it, so nothing floats and nothing slides through a palm.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Build, place } from './build.js';
import { OLD } from './oldplan.js';
import { STAND, IX, key } from './moves.js';
import { qrot, qmul, qconj, clamp, smooth, wrap } from './math.js';
import { audio } from './audio.js';

const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], len = a => Math.hypot(...a), norm = a => { const l = len(a) || 1; return a.map(v => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), near = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const V2 = THREE.Vector2, V = () => new THREE.Vector3(), A3 = V(), M3 = new THREE.Matrix4(), WOOD = 0x8a6238, SILVER = 0xb9bcbd, r = Math.random, HEAD = 5, HAND = { l: 9, r: 13 };
const lathe = (b, m, pts, c, n = 22) => b.geo(m, new THREE.LatheGeometry(pts.map(q => new V2(...q)), n), c);
/** what is held, drawn round its own middle. A shaft runs up its y */
const THING = {
  paddle(b) { b.geo('wood', new THREE.CylinderGeometry(.0165, .021, 1.12, 9), WOOD, place(0, .56, 0)); b.geo('wood', new RoundedBoxGeometry(.105, .24, .018, 2, .008), 0x6e4a2a, place(0, .02, 0)); },
  hammer(b) { b.geo('wood', new THREE.CylinderGeometry(.0085, .011, .25, 8), 0x9a6a3a, place(0, .125, 0)); b.geo('metal', new THREE.CylinderGeometry(.013, .015, .062, 10).rotateZ(Math.PI / 2), 0x73777a, place(0, .245, 0)); },
  bangle(b) { b.geo('metal', new THREE.TorusGeometry(.034, .0062, 8, 30), SILVER); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; b.geo('metal', new THREE.SphereGeometry(.0068, 6, 5), 0xd2d5d6, place(Math.sin(a) * .039, Math.cos(a) * .039, 0)); } },
  stake(b) { b.geo('wood', new THREE.CylinderGeometry(.055, .062, .05, 14), 0x4a3320, place(0, .025, 0)); b.geo('metal', new THREE.CylinderGeometry(.011, .015, .055, 10), 0x6e7274, place(0, .0775, 0)); b.geo('metal', new THREE.CylinderGeometry(.013, .013, .085, 10).rotateZ(Math.PI / 2), 0x83878a, place(.02, .112, 0)); },
  finjan(b) { lathe(b, 'plain', [[0, .004], [.014, 0], [.018, .008], [.029, .036], [.031, .05], [.028, .05], [.024, .036], [0, .03]].map(q => [q[0], q[1] - .028]), 0xf4efe4, 18); lathe(b, 'plain', [[.0312, .012], [.0326, .021]], 0xb0863a, 18); b.geo('plain', new THREE.CircleGeometry(.0235, 16).rotateX(-Math.PI / 2), 0x7a5220, place(0, .009, 0)); },
  beads(b) { for (let i = 0; i < 33; i++) { const a = i / 33 * 6.283, k = i % 11 ? 1 : .7; b.geo('plain', new THREE.SphereGeometry(.0052 * k, 7, 5), i % 11 ? 0x6a2f1a : 0xd2c49a, place(Math.sin(a) * .019 * (1 - .35 * Math.cos(a)), -.052 + Math.cos(a) * .052, 0)); } b.geo('fabric', new THREE.CylinderGeometry(.002, .007, .035, 7), 0x7c2b28, place(0, -.122, 0)); },
  cloth(b) { const g = new RoundedBoxGeometry(.17, .012, .12, 3, .006), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); P.setY(i, P.getY(i) + .004 * Math.sin(x * 50 + z * 31)); P.setX(i, x + .008 * Math.sin(z * 40)); } g.computeVertexNormals(); b.geo('fabric', g, 0xd9d2c0); },
  rag(b) { const g = new THREE.IcosahedronGeometry(.034, 2), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + .16 * Math.sin(x * 130 + z * 90) * Math.cos(y * 110); P.setXYZ(i, x * k * 1.1, y * k * .62, z * k); } g.computeVertexNormals(); b.geo('fabric', g, 0xa8483a); },
  bowl(b) { lathe(b, 'metal', [[0, -.036], [.022, -.036], [.02, -.03], [.036, -.012], [.041, .01], [.037, .03], [.044, .038], [.040, .038], [.033, .028], [.036, .01], [0, -.026]], SILVER, 26); b.geo('metal', new THREE.TorusGeometry(.041, .002, 5, 28).rotateX(Math.PI / 2), 0x8d9092, place(0, .012, 0)); }
};
const make = (W, g, k) => { const b = new Build(), o = new THREE.Group(); THING[k](b); b.whole().done(o, W.inner, { moves: 1 }); g.add(o); return o; };
/** stand a thing at P with its y along a and its x towards d */
const set = (o, P, a, d) => { const y = norm(a), z = norm(cross(d, y)), x = cross(y, z); M3.set(x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, 0, 0, 0, 1); o.quaternion.setFromRotationMatrix(M3); o.position.set(...P); };

class Worker {
  constructor(a, R, W, seat) { const p = this.p = a.p; Object.assign(this, { a, R, W, P: STAND.slice(), w: 0, legs: seat ? 0 : 1, grip: null, miss: 0, t: r() * 5, on: 1 }); p.move = this; }
  at(x, y, z) { return [this.R.x0 + x, y, this.R.z0 + z]; }
  into(v) { const p = this.p, S = p.scale, s = Math.sin(p.yaw), c = Math.cos(p.yaw), x = (v[0] - p.x) / S, y = (v[1] - p.y) / S, z = (v[2] - p.z) / S; return [x * c - z * s, y, x * s + z * c]; }
  out(v) { const p = this.p, S = p.scale, d = this.dir(v); return [p.x + d[0] * S, p.y + d[1] * S, p.z + d[2] * S]; }
  dir(v) { const s = Math.sin(this.p.yaw), c = Math.cos(this.p.yaw); return [v[0] * c + v[2] * s, v[1], v[2] * c - v[0] * s]; }
  set(o) { for (const k in o) this.P[IX[k]] = o[k]; }
  hand(s, at, n, f, w = 1) { this.set({ [s + 'x']: at[0], [s + 'y']: at[1], [s + 'z']: at[2], [s + 'nx']: n[0], [s + 'ny']: n[1], [s + 'nz']: n[2], [s + 'fx']: f[0], [s + 'fy']: f[1], [s + 'fz']: f[2], [s + 'w']: w }); }
  /** a shaft through the fist: q a spot on its middle line, a the way the thumb points, n the way the palm faces, k its thickness, g how far it slants across the palm */
  fist(s, q, a, n, k, g, w = 1) { n = norm(add(n, a, -(n[0] * a[0] + n[1] * a[1] + n[2] * a[2]))); const x = s === 'r' ? cross(n, a) : cross(a, n); this.hand(s, add(q, n, -k), n, add(x.map(v => v * Math.cos(g)), a, Math.sin(g)), w); }
  /** a spot fixed to a hand, and a direction, as last drawn */
  bone(w, i, v) { const k = i * 7, S = this.p.scale, o = qrot([w[k], w[k + 1], w[k + 2], w[k + 3]], v); return [w[k + 4] + o[0] * S, w[k + 5] + o[1] * S, w[k + 6] + o[2] * S]; }
  turn(w, i, v) { const k = i * 7; return qrot([w[k], w[k + 1], w[k + 2], w[k + 3]], v); }
  tick(dt, P0) { this.t += dt; const p = this.p, dx = P0.x - p.x, dz = P0.z - p.z; this.d = Math.hypot(dx, dz); this.to = wrap(Math.atan2(dx, dz) - p.yaw); this.on = p.reach ? 0 : 1; this.w = clamp(this.w + (this.on ? dt / .45 : -dt / .3), 0, 1); this.work(dt, P0); }
}
/** a long paddle through thick halwa: slow uneven rounds, the whole back in it, then a breath */
class Cook extends Worker {
  constructor(...q) { super(...q); this.o = make(this.W, this.R.g, 'paddle'); this.ph = r() * 6; this.v = 0; this.left = 5 + r() * 6; this.go = 1; this.heed = 0; this.wide = .8; }
  work(dt) {
    if ((this.left -= dt) < 0) { this.go = !this.go; this.left = this.go ? 9 + r() * 9 : 2.2 + r() * 2.6; this.wide = .6 + r() * .4; this.fast = 1.5 + r() * .7; } this.v = near(this.v, this.go ? this.fast || 1.8 : 0, 1.8, dt); this.w2 = near(this.w2 ?? .8, this.wide, .7, dt); this.ph += dt * this.v * (1 + .22 * Math.sin(this.ph) + .1 * Math.sin(this.ph * .37)); // it drags on the far side
    const k = this.k = near(this.k ?? 1, this.go ? 1 : 0, 2, dt), s = Math.sin(this.ph), c = Math.cos(this.ph), e = .06 * Math.sin(this.t * .23), pan = this.into(this.at(.64, .665, 3.0)), R0 = .23 * this.w2, tip = [pan[0] + s * R0 + e, pan[1], pan[2] + c * R0 * .85 - .02], h = [-.07 + s * .055, 1.13 - .014 * c, .315 + c * .055 * this.w2], a = norm(add(tip, h, -1)), L = len(add(tip, h, -1)), H = h, G = add(H, a, .25);
    const look = Math.abs(this.to) < 2 && this.d < 3 ? clamp(this.to, -.9, .9) : k < .5 ? .55 * Math.sin(this.t * .4) : 0; this.heed = near(this.heed, look * (1 - .6 * k), 3, dt); this.legs = 1;
    this.set({ px: s * .030, py: .862 - .012 * k + .006 * Math.cos(this.ph * 2), pz: -.045 + c * .030 * this.w2, yaw: .05 + s * .035, pitch: .07 + .04 * k, bend: .17 + .09 * k + c * .035, twist: .10 + s * .09, side: s * .025, hy: this.heed, hp: .16 + .24 * k - Math.abs(this.heed) * .25, ...FEET }); this.grip = ['shaft', 'shaft'];
    this.fist('r', H, a, [1, .15, 0], .0185, .72); this.fist('l', G, a, [-1, .25, 0], .0185, .72); set(this.o, this.out(add(H, a, L)), this.dir(a.map(v => -v)), this.dir([1, 0, 0])); this.ends = [this.out(H), this.out(G)];
  }
}
const FEET = (() => { const s = key(STAND, {}), o = {}; for (const [k, v] of Object.entries({ Lx: .15, Lz: .11, La: .16, Rx: -.17, Rz: -.09, Ra: -.34 })) o[k] = v; o.Ly = s[IX.Ly]; o.Ry = s[IX.Ry]; o.Lp = o.Rp = 0; return o; })();
/** small quick blows, the ring turned a little between them, and every so often held up to the light */
class Smith extends Worker {
  constructor(...q) { super(...q); const g = this.R.g; this.h = make(this.W, g, 'hammer'); this.b = make(this.W, g, 'bangle'); make(this.W, g, 'stake').position.set(...this.at(6.10, .806, 4.76)); this.n = 6; this.u = 0; this.up = 0; this.see = 0; this.roll = 0; this.want = 0; this.rest = 0; this.bout = 2; this.beat = .4; }
  work(dt) {
    let hit = 0; if (this.see > 0) { this.see -= dt; this.want += dt * .5; } else if (this.rest > 0) this.rest -= dt; else if (this.up < .04) { this.u += dt / this.beat; if (this.u >= 1) { this.u = 0; this.beat = .34 + r() * .12; hit = 1; if (--this.n <= 0) { this.n = 4 + Math.floor(r() * 6); this.want += .5 + r() * .5; this.rest = .5 + r() * .8; if (--this.bout <= 0) { this.bout = 2 + Math.floor(r() * 3); this.see = 2.6 + r() * 2.4; } } } }
    if (hit && this.d < 11) { const k = 1 / (1 + (this.d / 2.6) ** 2); audio.tone(2350 + r() * 240, .10, .020 * k, 'triangle'); audio.burst(3200, 3, .025, .06 * k, 'bandpass'); }
    this.up = near(this.up, this.see > 0 ? 1 : 0, 3.4, dt); this.roll = near(this.roll, this.want, 7, dt); const m = smooth(clamp(this.up, 0, 1)), base = this.into(this.at(6.12, .945, 4.76)), u = this.u, lift = u < .62 ? smooth(u / .62) : 1 - ((u - .62) / .38) ** 2, th = (this.rest > 0 || this.see > 0 ? .32 : .10 + .52 * lift);
    const C = add(mix(base, [.035, base[1] + .20, .345], m), [0, 0, 0]), top = add(base, [-.012, .036, 0]), fwd = norm([.48, 0, .88]), a = norm([fwd[0] * Math.cos(th), Math.sin(th), fwd[2] * Math.cos(th)]), away = Math.max(m, this.rest > 0 ? .25 : 0), H = add(add(top, a, -.165), [-.06 * away, .012 + .02 * lift - .055 * away, -.03 * away]);
    this.fist('r', H, a, norm([.88, 0, -.48]), .010, .34); const n = norm(mix([-.75, -.35, .35], [-.85, .1, .15], m)), f = norm(mix([-.55, -.25, .85], [-.35, .55, .75], m)), pin = add(C, [.030, -.004, -.018]); this.hand('l', add(add(pin, f, -.018), n, -.012), n, f); this.grip = ['pinch', 'thin'];
    const heed = this.d < 2.6 && Math.abs(this.to) < 1.7 ? clamp(this.to, -1, 1) * .7 : 0; this.heed = near(this.heed || 0, heed, 3, dt); this.legs = 0; this.set({ bend: .10 - .08 * m, twist: .04, hy: this.heed + .03, hp: .46 - .24 * m - Math.abs(this.heed) * .4 }); this.c = C; this.m = m; this.ax = a;
  }
  late(w) { const at = this.bone(w, HAND.l, [.106, .038, 0]), ring = add(at, this.dir([-.030, .004, .018]), this.p.scale), k = smooth(clamp(this.w * 2, 0, 1)); set(this.b, ring, this.dir([Math.sin(this.roll) * .9, Math.cos(this.roll), .12 * this.m]), this.dir([Math.cos(this.roll), -Math.sin(this.roll), 0])); const h = this.bone(w, HAND.r, [.088, .036, 0]), a = this.turn(w, HAND.r, [Math.sin(.34), 0, Math.cos(.34)]); set(this.h, add(h, a, -.075), a, cross(a, this.turn(w, HAND.r, [0, 1, 0]))); }
}
/** where somebody's mouth is, in their own frame */
const mouth = M => { const w = M.crowd.world[M.p.row], K = M.crowd.skel.m, R = K.rest[HEAD], q = [w[35], w[36], w[37], w[38]], rel = qmul(q, qconj(norm(R.slice(0, 4)))), v = qrot(rel, [0 - R[4], 1.686 - .072 - R[5], .112 - R[6]]); return M.into([w[39] + v[0] * M.p.scale, w[40] + v[1] * M.p.scale, w[41] + v[2] * M.p.scale]); };
/** coffee, in no hurry: held on the knee, a sip, something said with the free hand */
class Guest extends Worker {
  constructor(...q) { super(...q); this.o = make(this.W, this.R.g, 'finjan'); this.sip = 0; this.wait = 3 + r() * 4; this.say = 0; this.talk = 0; this.sigh = 0; }
  work(dt) {
    this.wait -= dt; if (this.wait < 0) { if (this.sipping) { this.sipping = 0; this.wait = 4 + r() * 7; this.say = r() < .7 ? 2.4 + r() * 3 : 0; } else { this.sipping = 1; this.wait = 1.7 + r() * .8; this.say = 0; } } this.say -= dt; const to = this.sipping ? 1 : 0; this.sip = clamp(this.sip + clamp(to - this.sip, -dt / 1.15, dt / 1.05), 0, 1); this.talk = near(this.talk, this.say > 0 ? 1 : 0, 2.6, dt);
    const e = smooth(this.sip), t = this.t, M = mouth(this), rest = [-.165 + .006 * Math.sin(t * .7), .735 + .005 * Math.sin(t * .9), .335], via = [-.13, (rest[1] + M[1]) / 2 - .02, .36], lip = add(M, [-.004, -.026, .034]), C = mix(mix(rest, via, e), mix(via, lip, e), e), n = norm(mix([1, .02, -.1], [.80, -.10, -.58], e)), f = norm(mix([.15, .06, 1], [.66, .42, .62], e)); this.hand('r', add(add(C, n, -.024), f, -.002), n, f);
    const g = this.talk, s = Math.sin(t * 2.1) * .5 + Math.sin(t * 3.3 + 1) * .5; const G = smooth(clamp(g, 0, 1)), turn = 1 - 2 * G; this.hand('l', mix([.165, .672 + .002 * Math.sin(t * .9), .335], [.235 + .02 * s, .78 + .035 * s, .37 + .02 * Math.sin(t * 1.7)], G), norm(mix([-.10, -1, -.06], [-.55, .75, .15], G).map((v, i) => v - (i ? 0 : .7 * (1 - turn * turn)))), norm(mix([-.22, -.10, 1], [-.25, .25, 1], G)), 1); // on the thigh, or turned up with what is being said this.grip = ['open', 'finjan'];
    const mate = this.mate(), who = this.d < 2.8 && Math.abs(this.to) < 1.35 && !(mate && Math.sin(t * .31) > .1) ? this.to : mate ?? .25 * Math.sin(t * .19); this.heed = near(this.heed || 0, clamp(who, -1.1, 1.1) * (1 - .8 * e), 2.4, dt); this.legs = 0; this.set({ bend: .02 + .05 * e + .02 * g * s, twist: .10 * this.heed, hy: this.heed * .85, hp: .03 - .05 * e + .03 * g * Math.sin(t * 2.7) });
  }
  mate() { const m = this.pals.find(m => m !== this && m.R === this.R && m.w > .5); return m ? wrap(Math.atan2(m.p.x - this.p.x, m.p.z - this.p.z) - this.p.yaw) : null; }
  late(w) { set(this.o, this.bone(w, HAND.r, [.092, .049, .006]), this.turn(w, HAND.r, [0, 0, 1]), this.turn(w, HAND.r, [1, 0, 0])); }
}
/** the beads go round one at a time under the thumb */
class Beads extends Guest {
  constructor(...q) { super(...q); this.R.g.remove(this.o); this.o = make(this.W, this.R.g, 'beads'); this.turned = 0; this.sw = 0; }
  work(dt) {
    super.work(dt); const t = this.t, b = (t / 1.25) % 1, k = smooth(clamp(b / .28, 0, 1)); this.turned = Math.floor(t / 1.25) + k; this.sw = .10 * Math.exp(-b * 3) * Math.sin(b * 11); this.sip = 0; this.sipping = 0; const f = norm([.30, -.12, 1]), n = norm([.92, -.30, -.32]); this.hand('r', [-.125, .715 + .006 * Math.sin(k * Math.PI), .405], n, f); this.set({ hp: .06 }); this.grip = ['open', 'pinch'];
  }
  late(w) { const at = this.bone(w, HAND.r, [.108, .036, .004]), d = this.dir([0, 0, 1]), a = norm(add([0, 1, 0], this.dir([1, 0, 0]), this.sw)); set(this.o, at, a, d); this.o.children.forEach(o => { o.rotation.z = 0; }); }
}
/** wipes the stone until somebody comes in */
class Wiper extends Worker {
  constructor(...q) { super(...q); this.o = make(this.W, this.R.g, 'cloth'); this.go = 1; this.left = 6; this.ph = 0; this.k = 0; this.at0 = null; this.c = [4.86, 3.62]; }
  work(dt) {
    const busy = this.d < 2.7 || this.p.reach; if ((this.left -= dt) < 0) { this.go = !this.go; this.left = this.go ? 5 + r() * 7 : 4 + r() * 6; } const on = this.go && !busy ? 1 : 0; this.k = clamp(this.k + (on ? dt / .7 : -dt / .55), 0, 1); const k = smooth(this.k); if (this.k > .9) this.ph += dt * 3.1; const h = this.ph, x = 4.87 + .115 * Math.sin(h) + .02 * Math.sin(h * .31), z = 3.61 + .055 * Math.sin(h * 2 + .6) + .035 * Math.sin(h * .23);
    const q = this.at(x, .987, z), n = [0, -1, 0], c = this.into(add(q, [0, .010, 0])), up = add(c, [-.03, .10, -.12]); this.legs = 0; this.hand('r', mix(up, c, smooth(clamp(this.k * 2 - 1, 0, 1))), n, norm([.22 - .15 * Math.sin(h), -.03, 1]), smooth(clamp(this.k * 2, 0, 1))); this.grip = [null, 'open']; this.set({ lw: 0, bend: .24 * k, twist: .16 * k + .05 * k * Math.sin(h), hy: this.p.look * .9, hp: .06 + .30 * k }); this.w = p0(this.w, k); this.o.position.set(...q); this.o.rotation.y = .3 + .16 * Math.sin(h);
  }
}
const p0 = (w, k) => Math.min(w, k * 1.2);
/** a silver bowl and a rag; puts the bowl down on the glass for a customer */
class Polisher extends Worker {
  constructor(...q) { super(...q); this.o = make(this.W, this.R.g, 'bowl'); this.r = make(this.W, this.R.g, 'rag'); this.k = 1; this.spin = 0; }
  work(dt) {
    const busy = this.d < 2.7 || this.p.reach, t = this.t; this.k = clamp(this.k + (busy ? -dt / 1.1 : dt / 1.3), 0, 1); const k = this.k, m = smooth(clamp((k - .30) / .70, 0, 1)), hold = smooth(clamp(k / .28, 0, 1)), rub = smooth(clamp((k - .7) / .3, 0, 1)), still = .5 + .5 * smooth(clamp(Math.sin(t * .5) * 3 + 1.4, 0, 1)); this.turned = (this.turned || 0) + dt * rub * still; const s = this.turned * 7.5;
    const down = this.into(this.at(2.70, .994, 3.76)), work = [.045, 1.155 + .006 * Math.sin(t), .315], C = add(mix(down, work, m), [0, .05 * Math.sin(Math.PI * m), 0]), n = norm(mix([-1, .05, .1], [-.86, .42, .25], m)), f = norm(mix([-.25, -.1, 1], [-.30, .30, .9], m)); this.hand('l', add(add(C, n, -.042), f, -.004), n, f, hold); set(this.o, this.out(C), this.dir(norm([.12 * m, 1, -.3 * m])), this.dir([Math.cos(this.turned * .25), 0, Math.sin(this.turned * .25)]));
    const rn = norm([.72, -.58, .15]), rf = norm([.42, .30, .85]), q = add(C, [-.044 + .012 * Math.sin(s), .036 + .012 * Math.cos(s), .004 + .020 * Math.sin(s * .5)]); this.hand('r', add(add(q, rn, -.022), rf, -.004), rn, rf, rub); this.rag = q; this.rub = rub; this.legs = 0; this.grip = ['bowl', 'rag']; this.set({ bend: .05 + .10 * Math.sin(Math.PI * m), hy: this.p.look * .9 * (1 - .4 * rub), hp: .06 + .26 * rub }); this.w = Math.min(this.w, Math.max(hold, .001));
    if (rub < .9) { this.r.position.lerp(A3.set(...this.at(2.48, .985, 3.74)), 1 - Math.exp(-9 * dt)); this.r.visible = true; }
  }
  late(w) { if (this.rub >= .9) { const q = this.bone(w, HAND.r, [.092, .047, 0]); this.r.position.set(...q); } }
}
const JOB = { halwa0: [Cook], majlis0: [Guest, 1], majlis1: [Beads, 1], silver0: [Smith, 1], shophalwa: [Wiper], shopsilver: [Polisher] };
export class Trades {
  constructor(people, world) { this.F = people; this.W = world; this.list = []; }
  update(dt, P0) {
    if (P0.x > -300 && !this.list.length) return; this.jobs ||= this.F.scenes.filter(s => JOB[s.trade]);
    for (const M of [...this.list]) if (!this.F.list.includes(M.a)) { this.list.splice(this.list.indexOf(M), 1); for (const k of ['o', 'h', 'b', 'r']) if (M[k]?.isObject3D) M.R.g.remove(M[k]); }
    for (const s of this.jobs) { const a = s.live[0], R = OLD.find(R => R.id === s.room); if (!a || !R.g || a.p.move) continue; const [K, seat] = JOB[s.trade], M = new K(a, R, this.W, seat); M.crowd = this.F.crowd; M.pals = this.list; this.list.push(M); }
    dt = Math.min(dt, .05); for (const M of this.list) if (M.R.g.visible && M.p.seen !== undefined && Math.hypot(P0.x - M.p.x, P0.z - M.p.z) < 40) M.tick(dt, P0);
  }
}

