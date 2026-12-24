// Doing things at a place: sit, lie down, drink, order, change, fill up. Finds the spot, walks round the furniture, plays the movement.
import * as THREE from 'three';
import { key } from './act.js';
import { SPOTS, FUEL, ROOMS } from './lots.js';
import { BENCHES, collide, height } from './ground.js';
import { FURN } from './map.js';
import { GOODS } from './game.js';
import { clamp, wrap } from './math.js';

const PI = Math.PI; export const PLACES = [...SPOTS, ...BENCHES.flatMap(([x, z], i) => [-.42, .42].map(d => ({ do: 'sit', x: x + d, z, yaw: i % 3 !== 1 ? PI : 0, h: .46, label: 'Sit on the bench', bench: 1 }))), ...FURN.filter(q => q.k === 'bench').flatMap(q => [-.42, .42].map(d => ({ do: 'sit', x: q.x + d * Math.cos(q.a), z: q.z - d * Math.sin(q.a), yaw: q.a + PI, h: .46, label: 'Sit on the bench', bench: 1 })))];
const to = (f, a, b) => { const s = Math.sin(f.yaw), c = Math.cos(f.yaw); return [f.x + a * c + b * s, f.z - a * s + b * c]; };
const open = (x, z) => { const [a, b] = collide(x, z, .22); return Math.hypot(a - x, b - z) < .05; };
/** nearest thing to use from here, looked at rather than behind */
export function nearest(x, z, yaw, reach = 1.8) { let best = null, bd = reach; const room = ROOMS.find(r => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1)?.id; for (const s of PLACES) { if (s.car || s.busy) continue; const dx = s.x - x, dz = s.z - z, d = Math.hypot(dx, dz); if (d > reach) continue; const inside = ROOMS.find(r => s.x > r.x0 && s.x < r.x1 && s.z > r.z0 && s.z < r.z1)?.id; if (inside !== room) continue; const k = d + (d > .6 ? .5 * (1 - Math.cos(wrap(Math.atan2(dx, dz) - yaw))) : 0) - (s.do === 'sit' ? 0 : .35); if (k < bd) { bd = k; best = s; } } return best; }
/** a pump beside a stopped car */
export function pump(d) { let best = null, bd = 9; for (const [x, z] of FUEL.pumps) { const l = Math.hypot(Math.max(0, Math.abs(d.x - x) - 1.9), Math.max(0, Math.abs(d.z - z) - .55)); if (l < bd && Math.abs(d.x - x) < 4.2) { bd = l; best = [x, z]; } } return bd < 3 ? best : null; }

// ---- poses in the seat's own frame: origin at the seat's middle on the floor, +z the way it faces
export function seated(A, h, t = 0, o = {}) { const y = h + .095, br = Math.sin(t * .5) * .03; return key(A.stand(0, 0, 0, 0), { px: 0, py: y, pz: -.05, pitch: -.16, bend: .10, hp: .06 + br, hy: Math.sin(t * .31) * .22 + Math.sin(t * .13) * .15, Lx: .15, Ly: .102, Lz: .43, La: .16, Lp: 0, Rx: -.14, Ry: .102, Rz: .38, Ra: -.12, Rp: 0, lx: .13, ly: y + .115, lz: .33, lw: 1, lfx: -.25, lfy: -.12, lfz: 1, lnx: -.1, lny: -1, lnz: -.1, rx: -.13, ry: y + .115, rz: .30, rw: 1, rfx: .25, rfy: -.12, rfz: 1, rnx: .1, rny: -1, rnz: -.1, grip: .5, ...o }); }
const HOLD = { rx: -.16, rw: 1, rfx: .35, rfy: .05, rfz: 1, rnx: 1, rny: 0, rnz: -.35, grip: 1.15 }, REST = y => ({ ...HOLD, ry: y + .22, rz: .30 }), LIP = (y, z = 0) => ({ ...HOLD, rx: -.045, ry: y + .645, rz: z + .135, rfx: .75, rfy: .35, rfz: .75, rnx: .75, rny: -.15, rnz: -.7, hp: -.06, bend: .06 });
export function sitKeys(A, from, at, h) { // `at` = where the person stands first, [a, b] and which way they face
  const y = h + .095, sit = seated(A, h), [a, b] = at, side = Math.abs(a) > .3, s = side ? Math.sign(a) : 0, S = A.stand(a, 0, b, side ? 0 : 0), K = [{ t: 0, p: from }]; const near = Math.hypot(from[0] - S[0], from[2] - S[2]), T = .35 + near * .7 + Math.abs(from[3]) * .22;
  { const m = from.map((v, i) => (v + S[i]) / 2); const o = {}; for (const [k, w] of [['L', .9], ['R', .1]]) for (const c of 'xz') { const i = 11 + (k === 'R' ? 5 : 0) + (c === 'z' ? 2 : 0); o[k + c] = from[i] + (S[i] - from[i]) * w; } o.Ly = .17; o.Ry = .11; K.push({ t: T * .5, p: key(m, o) }); }
  K.push({ t: T, p: S }); let t = T;
  if (side) { const st = key(S, { px: a * .55, pz: .10, py: S[1] - .06, bend: .22, hp: .2, [s > 0 ? 'Rx' : 'Lx']: s > 0 ? -.12 : .12, [s > 0 ? 'Rz' : 'Lz']: .36, [s > 0 ? 'Ry' : 'Ly']: .102, [s > 0 ? 'lx' : 'rx']: a * .2 }); const up = key(st, { px: a * .85, [s > 0 ? 'Rx' : 'Lx']: a * .35, [s > 0 ? 'Rz' : 'Lz']: .32, [s > 0 ? 'Ry' : 'Ly']: .20 }); K.push({ t: t += .32, p: up }, { t: t += .34, p: st }); K.push({ t: t += .45, p: key(sit, { px: a * .12, py: y + .16, pz: .04, pitch: .12, bend: .42, hp: .15, lw: .5, rw: .5, [s > 0 ? 'Lx' : 'Rx']: s * .24, [s > 0 ? 'Lz' : 'Rz']: .34, [s > 0 ? 'Ly' : 'Ry']: .16 }) }); }
  else { const P = (py, pz, bend, w) => key(S, { px: 0, py, pz, pitch: .16, bend, hp: -.05, lx: .14, ly: py + .02, lz: pz + .36, lw: w, lfx: -.2, lfy: -.5, lfz: 1, lny: -1, lnz: -.3, lnx: 0, rx: -.14, ry: py + .02, rz: pz + .36, rw: w, rfx: .2, rfy: -.5, rfz: 1, rny: -1, rnz: -.3, rnx: 0 }), top = S[1]; K.push({ t: t += .40, p: P(top - .16, b * .62, .42, .5) }, { t: t += .38, p: P((top + y) / 2 - .04, b * .24, .58, 1) }, { t: t += .32, p: key(P(y + .085, b * .32, .46, 1), { pitch: 0, Lz: b * .9, Rz: b * .84 }) }); }
  K.push({ t: t += .55, p: sit }); return K;
}
const back = K => { const T = K[K.length - 1].t; return K.map(k => ({ t: T - k.t, p: k.p })).reverse(); };
export function lieKeys(A, from, h) { // bed frame: +z towards the feet, the person arrives on the +x side
  const y = h + .10, S = A.stand(1.24, 0, .12, PI / 2), K = [{ t: 0, p: from }], T = .5 + Math.abs(wrap(from[3] - PI / 2)) * .28; if (from[3] < -PI / 2) from[3] += PI * 2;
  K.push({ t: T * .5, p: key(from.map((v, i) => (v + S[i]) / 2), { Ly: .18, Ry: .11 }) }, { t: T, p: S }); const edge = key(S, { px: .70, py: y + .02, pz: .10, yaw: PI / 2, pitch: -.05, bend: .3, Lx: 1.14, Lz: -.02, Rx: 1.12, Rz: .28, lx: .98, ly: y + .14, lz: -.04, lw: 1, lfx: 1, lfy: -.2, lfz: .2, lny: -1, lnx: 0, rx: .98, ry: y + .14, rz: .28, rw: 1, rfx: 1, rfy: -.2, rfz: -.2, rny: -1, rnx: 0 });
  K.push({ t: T + .45, p: key(edge, { px: .92, py: S[1] - .24, bend: .55, pitch: .15, lw: .5, rw: .5 }) }, { t: T + 1.0, p: edge });
  K.push({ t: T + 1.9, p: key(edge, { px: .50, pz: -.04, yaw: .55, pitch: -.75, bend: .2, Lx: .78, Ly: h + .22, Lz: .62, Lp: -.6, La: .5, Rx: .58, Ry: h + .34, Rz: .66, Rp: -.6, Ra: .4, lx: .62, ly: h + .06, lz: -.42, lfz: -.6, lfx: .6, rw: .3 }) });
  K.push({ t: T + 2.9, p: key(edge, { px: .38, py: h + .045, pz: -.11, yaw: 0, pitch: -1.46, bend: .16, hp: .22, side: 0, Lx: .50, Ly: h + .045, Lz: .77, La: .16, Lp: -1.15, Rx: .25, Ry: h + .045, Rz: .77, Ra: -.16, Rp: -1.15, lx: .47, ly: h + .20, lz: -.26, lfx: -1, lfy: 0, lfz: .1, lnx: 0, lny: -1, lnz: 0, rx: .02, ry: h + .015, rz: .02, rw: 1, rfx: 0, rfy: 0, rfz: 1, rnx: .2, rny: -1, rnz: 0 }) }); return K;
}
export class Use {
  constructor(player, scene) { Object.assign(this, { p: player, A: player.act, scene, s: null, f: null, phase: '', t: 0, item: null, sip: 0 }); player.use = this; this.props = {}; }
  /** choose where to stand for a spot, walk there, then do it */
  go(s, then) {
    const p = this.p, m = p.mover, f = { x: s.x, z: s.z, yaw: s.yaw, y: height(s.x, s.z) }; let at;
    if (s.do === 'sit') { const deep = s.h < .45; at = [[0, deep ? .68 : .52], [.56, .06], [-.56, .06]].filter(([a, b]) => open(...to(f, a, b))).sort((a, b) => dist(m, to(f, ...a)) - dist(m, to(f, ...b)))[0]; if (!at) return false; } else if (s.do === 'sleep') { f.x = s.x + 1.2; f.z = s.z + .75; f.yaw = PI; at = [1.24, .12]; } else at = [0, 0];
    const [gx, gz] = to(f, ...at), way = p.walkTo(gx, gz, s.do === 'sit' ? null : s.do === 'sleep' ? null : s.yaw, () => { this.s = s; this.f = f; this.at = at; if (s.do === 'sit') this.sit(); else if (s.do === 'sleep') this.lie(); else this.stand(s); then?.(s); }); return way;
  }
  get at3() { const P = this.A.pose, [x, z] = to(this.f, P[0], P[2]); return [x, z]; }
  begin(phase) { const p = this.p; p.mode = 'use'; this.phase = phase; this.t = 0; p.on.use?.(this.s); return this.A.grab(this.f); }
  sit() { const from = this.begin('in'); this.s.busy = 1; if (from[3] > PI) from[3] -= PI * 2; this.keys = sitKeys(this.A, from, this.at, this.s.h); this.A.play(this.keys, () => { this.phase = 'on'; this.t = 0; this.p.on.seated?.(this.s); }); }
  lie() { const from = this.begin('in'); this.keys = lieKeys(this.A, from, .55); this.A.play(this.keys, () => { this.phase = 'on'; this.t = 0; this.p.on.asleep?.(); }); }
  stand(s) { const from = this.begin('on'); this.base = from; }
  up() { if (this.phase !== 'on' || this.busy) return false; if (this.s.do !== 'sit' && this.s.do !== 'sleep') { this.end(this.A.pose); return true; } this.phase = 'out'; const K = back(this.keys), n = this.s.do === 'sit' ? this.at : [1.24, .12]; K.pop(); K.pop(); const S = this.A.stand(n[0], 0, n[1], this.s.do === 'sit' ? 0 : PI / 2); K[K.length - 1] = { t: K[K.length - 1].t, p: S }; K[0].p = this.A.pose.slice(); this.A.play(K, () => this.end(S)); return true; }
  end(P) { const [x, z] = to(this.f, P[0], P[2]), yaw = wrap(this.f.yaw + P[3]); this.p.root(null); this.p.mover.reset(x, z, yaw); this.p.mode = 'foot'; this.phase = ''; this.busy = 0; if (this.s.do === 'sit') this.s.busy = 0; const s = this.s; this.s = null; this.p.on.foot?.(s); }
  /** hand something to the player: 'cup' or 'wrap' */
  hold(kind, id) { this.item = kind; this.id = id; for (const k in this.props) this.props[k].visible = false; if (!kind) return; const m = this.props[kind] ||= prop(kind, this.p.hero); m.visible = true; }
  /** eat or drink what is held; calls done when finished */
  consume(done) { if (this.sip || !this.item) return false; this.sip = 1e-6; this.sipped = done; return true; }
  lift() { const u = this.sip; if (!u) return 0; const c = u % 2.6; return clamp(Math.min(c / .7, (2.2 - c) / .7), 0, 1); }
  tip(k) { const m = this.props[this.item]; if (m) m.rotation.x = PI / 2 - (this.item === 'cup' ? .55 : .9) * k; }
  tick(dt) { if (this.sip) { this.sip += dt; if (this.sip > 7.4) { this.sip = 0; this.hold(null); const d = this.sipped; this.sipped = null; d?.(); } } }
  update(dt) {
    const A = this.A, h = this.p.hero; this.t += dt; let p; if (this.phase === 'on') {
      if (this.s.do === 'sit') { const y = this.s.h + .095, k = ease(this.lift()), H = A.wp[A.ix.Head].slice(); p = seated(A, this.s.h, this.t); if (this.item) { const r = key(p, REST(y)), l = key(p, { ...LIP(y), rx: H[0] - .03, ry: H[1] - .005, rz: H[2] + .135 }); this.tip(k); p = r.map((v, i) => v + (l[i] - v) * k); } this.w = Math.min(1, this.t / .8); A.solve(this.w < 1 && this.last ? this.last.map((v, i) => v + (p[i] - v) * this.w) : p, dt); if (this.w >= 1) this.last = null; }
      else if (this.s.do === 'sleep') { p = A.pose; A.solve(p, dt); } else { p = this.work(this.t); A.solve(p, dt); }
    } else { p = A.update(dt); if (this.phase === 'in' || this.phase === 'out') this.last = A.pose?.slice(); }
    if (this.p.mode !== 'use') return; const g = h.root; g.position.set(this.f.x, this.f.y, this.f.z); g.rotation.set(0, this.f.yaw, 0); h.pose(A, this.p.motion, dt);
  }
  /** hands busy at a counter */
  work(t) { const s = this.s, S = this.A.stand(0, 0, 0, 0), k = clamp(t / .5, 0, 1) * (this.until ? clamp((this.until - t) / .5, 0, 1) : 1), w = Math.sin(t * 2.1), v = Math.sin(t * 1.3 + 1); S[3] = 0; const p = s.do === 'eat' ? { bend: .16, hp: .32, lx: .16 + v * .03, ly: 1.04, lz: .40, lw: k, lfx: -.3, lfz: 1, lnx: -1, lnz: -.3, rx: -.14 + w * .04, ry: 1.10 + Math.max(0, v) * .14, rz: .42, rw: k, rfx: .3, rfz: 1, rnx: 1, rnz: -.3, grip: 1.2 } : s.do === 'save' ? { bend: .2, hp: .3, lx: .12, ly: .84 + Math.max(0, w) * .02, lz: .44, lw: k, lfx: -.15, lfz: 1, lny: -1, rx: -.12, ry: .84 + Math.max(0, -w) * .02, rz: .44, rw: k, rfx: .15, rfz: 1, rny: -1, grip: .6 } : s.do === 'wardrobe' ? { hp: .05 + v * .05, hy: w * .2, lx: .20, ly: 1.36, lz: .42, lw: k, lfx: 0, lfy: .3, lfz: 1, lnx: -1, rx: -.2 + w * .1, ry: 1.40, rz: .44, rw: k, rfy: .3, rfz: 1, rnx: 1, grip: 1.3 } : { hp: .06, hy: v * .05, rx: -.12, ry: 1.10, rz: .46, rw: k * clamp(Math.sin(t * 1.1), 0, 1), rfz: 1, rny: -1, rnx: .3, grip: .8 }; const d = key(S, p); if (t < .6 && this.base) return this.base.map((v, i) => v + (d[i] - v) * ease(t / .6)); return d; }
  /** carrying arm over the walking pose */
  carry(mv) {
    const k = ease(this.lift()); if (!this.item) { this.arm = Math.max(0, (this.arm || 0) - .04); if (!this.arm) return mv; } else this.arm = Math.min(1, (this.arm || 0) + .05); this.tip(k); const A = this.A; if (!this.hang) { const w0 = A.w0; A.w0 = 1; const S = A.stand(0, 0, 0, 0), y = S[1], mk = o => { A.solve(key(S, o), 0); return ['RUpperArm', 'RForearm', 'RHand'].map(n => A.lq[A.ix[n]].slice()); }; this.hang = [mk({ ...HOLD, rx: -.20, ry: y + .16, rz: .30 }), (A.solve(S, 0), mk({ ...LIP(y), rx: A.wp[A.ix.Head][0] - .03, ry: A.wp[A.ix.Head][1] - .005, rz: A.wp[A.ix.Head][2] + .135 }))]; A.w0 = w0; }
    const lq = mv.lq.slice(), Q = this.q ||= new THREE.Quaternion(), R = this.r ||= new THREE.Quaternion(); ['RUpperArm', 'RForearm', 'RHand'].forEach((n, i) => { const j = A.ix[n]; Q.fromArray(this.hang[0][i]).slerp(R.fromArray(this.hang[1][i]), k); R.fromArray(mv.lq[j]); lq[j] = R.slerp(Q, this.arm * .92).toArray(); }); return { B: mv.B, n: mv.n, wp: mv.wp, lq, speed: mv.speed, grip: this.item ? 1.15 : undefined };
  }
}
const ease = t => t * t * (3 - 2 * t), dist = (m, [x, z]) => Math.hypot(m.x - x, m.z - z);
function prop(kind, hero) { // sits in the right hand: x along the fingers, y out of the palm, z up
  const g = new THREE.Group(), M = (c, r = .6) => new THREE.MeshStandardMaterial({ color: c, roughness: r }); if (kind === 'cup') { const a = new THREE.Mesh(new THREE.CylinderGeometry(.036, .026, .088, 20, 1, false), M(0xf0ebe0, .5)), b = new THREE.Mesh(new THREE.CylinderGeometry(.0345, .0345, .002, 20), M(0x8a5228, .25)), c = new THREE.Mesh(new THREE.CylinderGeometry(.0365, .0335, .034, 20, 1, true), M(0x7d2f22, .7)); b.position.y = .0445; c.position.y = .008; g.add(a, b, c); } else { const a = new THREE.Mesh(new THREE.CapsuleGeometry(.024, .10, 6, 14), M(0xd8ab66, .85)), b = new THREE.Mesh(new THREE.CylinderGeometry(.0265, .0255, .085, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xe9e3d4, roughness: .8, side: THREE.DoubleSide })); b.position.y = -.035; g.add(a, b); }
  g.rotation.x = PI / 2; g.position.set(.082, .040, .012); g.traverse(o => { o.castShadow = true; }); hero.bones[hero.at.RHand].add(g); return g;
}
