// Hands that do things: a person follows a script of small movements, the arms reach for real points, and whatever is held follows the palm.
import * as THREE from '../vendor/three.module.js';
import { basis } from './doors.js';
import { Solid, clearArm } from './body.js';

const V = THREE.Vector3, Q = THREE.Quaternion, clamp = THREE.MathUtils.clamp, PI = Math.PI;
export const ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const PALM = 0.078, SKIN = 0.02; // from the wrist to the middle of the palm, and from its bones out to the skin
const a = new V(), b = new V(), c = new V(), F = new V(), L = new V(), N = new V(), T = new V(), E = new V(), X = new V(1, 0, 0), UP = new V(0, 1, 0), FWD = new V(0, 0, 1), pole = new V(), q = new Q(), q1 = new Q(), q2 = new Q(), q3 = new Q(), qi = new Q(), M = new THREE.Matrix4(), M2 = new THREE.Matrix4();

/** Where a palm should be: at = middle of the grip, f = the way the fingers point, s = the thumb's side. r = half thickness of what it closes on. */
export const hand = (at, f, s, curl = 1, r = 0.012) => ({ at, f, s, curl, r });
/** The same for a tool lying across the palm: d = along the tool towards the thumb, e = the way its edge or front looks. */
export const tool = (at, d, e, tilt = 0.55, curl = 1.05, r = 0.012) => { a.set(...d).normalize(); b.set(...e); b.addScaledVector(a, -b.dot(a)).normalize(); const k = Math.cos(tilt), i = Math.sin(tilt); return { at, s: [a.x * k - b.x * i, a.y * k - b.y * i, a.z * k - b.z * i], f: [b.x * k + a.x * i, b.y * k + a.y * i, b.z * k + a.z * i], curl, r, ax: tilt }; };

const side = () => ({ c: new V(), q: new Q(), curl: 0, r: 0, w: 0, from: { c: new V(), q: new Q(), curl: 0, r: 0, w: 0 }, to: null, t: 0, ramp: 1, arc: 0, at: new V(), aq: new Q(), short: 0, far: 0, way: new V(), pole: new V(), held: null, sw: 0, hit: 0, ax: 0, roll: 0, rTo: 0, sTo: 0, seek: 0, dq: new Q(), rel: new Q(), off: 0 });

const AT = [0, 0.3, 0.65, 1], AS = [0, 1, 3, 5], jF = new V(), jS = new V(), J0 = new V(), J1 = new V(), J2 = new V(), jf = new V(), js = new V(), jn = new V(), jc = new V(), jp = new V(), je = new V(), jd = new V(), ja = new V(), jb = new V(), jg = new V(), bk = new V(), WR = new V(), HQ = new Q();

const LEG = ['LThigh', 'RThigh'].map(n => ({ n, p: new V(), q: new Q() }));

export class Act {
  /** m: the frame the script speaks in (a stall: x along the counter, y up, z to the street). */
  constructor(p, m, script) { this.p = p; this.m = m; this.mq = new Q().setFromRotationMatrix(m); this.R = side(); this.L = side(); this.gen = script(this); this.step = null; this.time = 0; this.now = 0; this.lean = this.twist = this.nod = this.tilt = this.gaze = 0; this.want = { lean: 0, twist: 0, nod: 0, tilt: 0, look: null }; this.eye = new V(0, 1.4, 1); this.eyeTo = new V(); this.over = false; this.bend = new V(); p.grasp = () => this.run(); }
  stop() { if (this.p.grasp) this.p.grasp = null; }
  world(v, o = new V()) { return o.set(...v).applyMatrix4(this.m); }
  /** Script point into the person's own unscaled space. */
  own(v, o) { return o.set(...v).applyMatrix4(this.m).sub(this.p.mesh.position).applyQuaternion(this.inv).divide(this.p.mesh.scale); }
  run() {
    const p = this.p, dt = clamp(p.t - (this.last ?? p.t), 0, 0.2); this.last = p.t; this.now += dt; this.dt = dt; this.inv = (this._i ||= new Q()).copy(p.mesh.quaternion).invert();
    if (!this.over && !(p.heed && this.step && this.time > (this.step.ramp ?? this.step.d) && !this.step.run)) { /* spoken to, one leaves off and looks up */ this.time += dt; let guard = 0; while (!this.step || this.time >= this.step.d && !(this.time < this.step.d + 0.8 && this.shy())) { if (this.step) { this.time = Math.max(0, Math.min(this.time - this.step.d, dt)); this.aim(0); this.step.end?.(); } if (++guard > 12) { this.time = 0; break; } const n = this.gen.next(); if (n.done) { this.over = true; this.step = null; this.want = { lean: 0, twist: 0, nod: 0, tilt: 0, look: null }; this.set('R', null, 0.6); this.set('L', null, 0.6); this.done?.(); break; } this.begin(n.value); } this.step?.run?.(this.time, dt, clamp(this.time / this.step.d, 0, 1)); }
    this.aim(dt); this.body(dt); this.lips = this.lip(); for (const k of ['R', 'L']) this.reach(k); this.after?.(dt);
  }
  /** A hand still on its way to something the back is bending for: nothing is taken or put down until it gets there. */
  shy() { for (const k of ['R', 'L']) { const h = this[k]; if (h.to && h.far > 0.994) return true; } return false; }
  begin(s) { this.step = s; s.start?.(); this.pace(s); const w = this.want; for (const k of ['lean', 'twist', 'nod', 'tilt', 'look']) if (k in s) w[k] = s[k]; for (const k of ['R', 'L']) if (k in s) this.set(k, s[k], s.ramp ?? (typeof s[k] === 'function' ? Math.min(0.4, s.d) : s.d), s.arc); }
  /** Nobody's hand crosses a counter faster than about a metre and a half a second. */
  pace(s) { for (const k of ['R', 'L']) { const g = s[k], h = this[k]; if (!g || h.w < 0.5) continue; const t = typeof g === 'function' ? g(0) : g; if (t.own) T.set(...t.at); else this.own(t.at, T); const need = h.c.distanceTo(T) * 1.05, r = s.ramp ?? (typeof g === 'function' ? Math.min(0.4, s.d) : s.d); if (need > r) { s.d += need - r; s.ramp = Math.max(s.ramp ?? 0, need); } } }
  set(k, to, ramp = 0.5, arc) { const h = this[k]; h.from.c.copy(h.c); h.from.q.copy(h.q); h.from.curl = h.curl; h.from.r = h.r; h.from.w = h.w; h.to = to; h.seek = 0; h.t = 0; h.ramp = Math.max(0.05, ramp); h.arc = arc ?? 0.12; }
  aim(dt) {
    for (const k of ['R', 'L']) { const h = this[k], u = ease((h.t += dt) / h.ramp), o = h.from; if (!h.to) { h.w = o.w * (1 - u); h.c.copy(o.c); h.far = 0; continue; } const t = typeof h.to === 'function' ? h.to(h.t) : h.to;
      if (t.own) { T.set(...t.at); F.set(...t.f); L.set(...t.s); } else { this.own(t.at, T); F.set(...t.f).applyQuaternion(this.mq).applyQuaternion(this.inv); L.set(...t.s).applyQuaternion(this.mq).applyQuaternion(this.inv); }
      q.setFromRotationMatrix(basis(M, F, L)); h.ax = t.ax ?? 0; h.fix = t.fix; h.one = damp(h.one ?? 1, t.one ?? 1, 9, dt); h.pin = damp(h.pin ?? 0, t.pin ?? 0, 9, dt); /* the first finger may stay straight: pointing, counting */ if (o.w < 0.02) { h.c.copy(T); h.q.copy(q); h.w = u; h.curl = t.curl; h.r = t.r; continue; }
      h.w = o.w + (1 - o.w) * u; const d = o.c.distanceTo(T); h.c.lerpVectors(o.c, T, u); if (typeof h.to !== 'function' || u < 1) h.c.y += Math.sin(PI * u) * Math.min(0.1, d * h.arc); if (this.edge && u < 1) this.round(h.c, o.c, T, u); h.q.slerpQuaternions(o.q, q, u); h.curl = o.curl + (t.curl - o.curl) * u; h.r = o.r + (t.r - o.r) * u; }
  }
  body(dt) {
    const p = this.p, W = p.W, A = p.rig.at, par = p.rig.par, bn = p.bones, w = this.want, k = 5; this.lean = damp(this.lean, w.lean, k, dt); this.twist = damp(this.twist, w.twist, k, dt); this.nod = damp(this.nod, w.nod, k, dt); this.tilt = damp(this.tilt, w.tilt, k, dt);
    const turn = i => { bn[i].quaternion.copy(qi.copy(W[par[i]].q).invert()).multiply(q.multiply(W[i].q)); p.fk(); };
    // whatever the arm cannot reach, the back bends for: forward, or over to that side
    { a.set(0, 0, 0); let need = 0; for (const n of ['R', 'L']) { const h = this[n], o = h.to ? Math.max(0, h.far - 0.95) * h.w : 0; if (o > 0) { need = Math.max(need, o); b.copy(h.way); b.y = 0; b.z = Math.max(0.12, b.z); a.addScaledVector(b.normalize(), o); } } const slack = Math.min(...['R', 'L'].map(n => this[n].to && this[n].w > 0.5 ? clamp(0.93 - this[n].far, 0, 0.2) : 0.2)), B = this.bend; if (need) B.addScaledVector(a, Math.min(0.2, dt) * 22); else B.multiplyScalar(Math.exp(-dt * 9 * slack)); const g = Math.hypot(B.x, B.z); const top = this.give ?? 0.6; if (g > top) B.multiplyScalar(top / g); }
    const lean = this.lean + this.bend.z, side = this.tilt - this.bend.x;
    if (Math.abs(lean) + Math.abs(this.twist) + Math.abs(side) > 1e-3) { for (const l of LEG) { const w = W[A[l.n]]; l.p.copy(w.p); l.q.copy(w.q); } for (const n of ['Spine', 'Spine1', 'Spine2']) if (A[n] !== undefined) { q.setFromAxisAngle(UP, this.twist / 3).multiply(q1.setFromAxisAngle(X, lean / 3)).multiply(q2.setFromAxisAngle(FWD, side / 3)); turn(A[n]); } /* the legs hang from the lowest of these, and stay where they stand */ for (const l of LEG) { const i = A[l.n], w = W[par[i]]; qi.copy(w.q).invert(); bn[i].position.copy(l.p).sub(w.p).applyQuaternion(qi); bn[i].quaternion.copy(qi).multiply(l.q); } p.fk(); }
    // the eyes go where the work is
    const look = p.heed || (typeof w.look === 'function' ? w.look() : w.look); this.gaze = damp(this.gaze, look ? 1 : 0, 4, dt); if (look) { if (look.isVector3) this.eyeTo.copy(look).sub(p.mesh.position).applyQuaternion(this.inv).divide(p.mesh.scale); else this.own(look, this.eyeTo); this.eye.copy(this.eyeTo); }
    if (this.gaze > 0.01) { const rest = this.hq ||= new Q().setFromRotationMatrix(p.rig.restW[A.Head]).invert(), H = W[A.Head]; a.set(0, 0, 1).applyQuaternion(rest).applyQuaternion(H.q).normalize(); b.copy(this.eye).sub(H.p); b.y -= 0.08; b.normalize(); let y1 = Math.atan2(b.x, b.z), p1 = Math.asin(clamp(b.y, -1, 1)), y0 = Math.atan2(a.x, a.z), p0 = Math.asin(clamp(a.y, -1, 1)); { const back = 1 - ease(clamp((Math.abs(y1) - 1.6) / 1.0, 0, 1)); y1 = clamp(y1, -1.0, 1.0) * back; p1 = clamp(p1, -0.8, 0.5) * back; if (this.gy === undefined) { this.gy = y0; this.gp = p0; } const go = (x, to) => x + clamp((to - x) * (1 - Math.exp(-7 * dt)), -4 * dt, 4 * dt); y1 = this.gy = go(this.gy, y1); p1 = this.gp = go(this.gp, p1); } /* what has gone behind him he lets go of, rather than whipping round to the other shoulder */ const dy = (y1 - y0) * this.gaze, dp = (p1 - p0) * this.gaze, X1 = b.set(Math.cos(y0), 0, -Math.sin(y0)); for (const [n, s] of [['Neck', 0.4], ['Head', 0.6]]) { q.setFromAxisAngle(UP, dy * s).multiply(q1.setFromAxisAngle(X1, -dp * s)); turn(A[n]); } } else this.gy = undefined;
    if (Math.abs(this.nod) > 1e-3) { q.setFromAxisAngle(X, this.nod); turn(A.Head); }
  }
  reach(k) {
    const h = this[k], p = this.p, W = p.W, A = p.rig.at, bn = p.bones, par = p.rig.par, e = k === 'L', sg = e ? 1 : -1, iC = A[k + 'Clavicle'], iU = A[k + 'UpperArm'], iF = A[k + 'Forearm'], iH = A[k + 'Hand'], S = W[iU].p, set = (i, w) => { bn[i].quaternion.copy(qi.copy(W[par[i]].q).invert()).multiply(w); }, w = h.w;
    { const g = (this.lean + this.bend.z + (p.squat?.tip || 0)) * 0.95 * (1 - w); if (Math.abs(g) > 0.01) { q.setFromAxisAngle(X, -g); set(iU, q2.copy(W[iU].q).premultiply(q)); p.fk(); } } // an arm with nothing to do hangs, however far the back is bent
    if (this.edge && w < 1) { this.off(iU, iH, set, 1); } // and it hangs on this side of the counter, not in it
    if (w > 0.002) {
      const l1 = S.distanceTo(W[iF].p), l2 = W[iF].p.distanceTo(W[iH].p); this.wrist(h, S, l1, l2, sg); T.copy(WR); this.rise(W[iH].p, w, S);
      { const C = W[iC].p, l = S.distanceTo(W[iF].p) + W[iF].p.distanceTo(W[iH].p), far = clamp(T.distanceTo(S) - l * 0.93, 0, 0.1) * w; if (far > 1e-4) { a.subVectors(S, C).normalize(); b.subVectors(T, S).setLength(far).add(S).sub(C).normalize(); q2.setFromUnitVectors(a, b).multiply(W[iC].q); set(iC, q2); p.fk(); this.again(); T.copy(WR); this.rise(W[iH].p, w, S); } }
      c.subVectors(T, S); let D = c.length(); h.far = D / (l1 + l2); h.way.copy(T); h.short = Math.max(0, D - (l1 + l2) * 0.995); D = Math.min(D, (l1 + l2) * 0.995); c.normalize(); T.copy(S).addScaledVector(c, D);
      const u = (l1 * l1 - l2 * l2 + D * D) / (2 * D), r = Math.sqrt(Math.max(0, l1 * l1 - u * u)); pole.set(sg * 0.62, -1, -0.35).normalize(); if (w < 1) { b.subVectors(W[iF].p, S).normalize(); pole.lerp(b, 1 - w); } pole.addScaledVector(c, -pole.dot(c)).normalize(); pole.applyAxisAngle(c, h.sw * w); /* an elbow goes round to its new place, it does not flip there */ { const o = h.pole; if (this.dt && h.live && this.now - h.live < 0.25) { o.addScaledVector(c, -o.dot(c)); if (o.lengthSq() > 1e-4) { o.normalize(); const g = Math.atan2(a.crossVectors(o, pole).dot(c), o.dot(pole)), m = 5 * this.dt; if (Math.abs(g) > m) pole.copy(o).applyAxisAngle(c, Math.sign(g) * m); } } o.copy(pole); h.live = this.now; } E.copy(S).addScaledVector(c, u).addScaledVector(pole, r);
      q1.setFromUnitVectors(a.subVectors(W[iF].p, S).normalize(), b.subVectors(E, S).normalize()); a.subVectors(W[iH].p, W[iF].p).normalize(); W[iU].q.premultiply(q1); q2.setFromUnitVectors(a.applyQuaternion(q1), b.subVectors(T, E).normalize()); W[iF].q.premultiply(q1).premultiply(q2);
      // the hand goes from the way it sits on this forearm to the way the work wants it: bent at the wrist, turned along the arm, and the forearm turns with it so nothing is wrung
      { q1.setFromRotationMatrix(this.palm(k, M)).invert(); q2.copy(HQ).multiply(q1).multiply(W[iH].q); a.subVectors(T, E).normalize(); const base = q.multiplyQuaternions(W[iF].q, bn[iH].quaternion), rel = q2.multiply(qi.copy(base).invert()); let tw = 2 * Math.atan2(rel.x * a.x + rel.y * a.y + rel.z * a.z, rel.w); if (tw > PI) tw -= 2 * PI; else if (tw < -PI) tw += 2 * PI;
        rel.multiply(q1.setFromAxisAngle(a, -tw)); if (rel.w < 0) rel.set(-rel.x, -rel.y, -rel.z, -rel.w); if (w < 0.03 || h.tw === undefined) h.tw = h.ft = w * tw; const long = w < 1 ? tw + 2 * PI * Math.round(((h.tw || 0) - tw) / (2 * PI)) : tw; h.tw = long; h.ft += clamp(clamp(w * tw, -1.6, 1.6) - h.ft, -7 * this.dt, 7 * this.dt);
        W[iH].q.identity().slerp(rel, w).multiply(q1.setFromAxisAngle(a, w * long)).multiply(base); W[iF].q.premultiply(q1.setFromAxisAngle(a, h.ft * 0.55)); }
      set(iU, W[iU].q); set(iF, W[iF].q); set(iH, W[iH].q); p.fk();
    }
    h.off = p.d < 12 && !p.isFar ? clearArm(p, k, w) : 0; // never through belly, hips or knees
    const g = this.fist && k === 'R' ? 1 : h.curl * w; if (g > 0.01) { this.palm(k, M); a.setFromMatrixColumn(M, 0); b.setFromMatrixColumn(M, 1); if (e) b.negate(); const amt = [0.72, 1.1, 0.75]; for (let j = 0; j < 3; j++) { q2.setFromAxisAngle(b, amt[j] * g); for (const f of [1, 2, 3, 4]) { const i = A[k + 'Finger' + f + ['', '1', '2'][j]]; if (i !== undefined) set(i, q1.copy(W[i].q).premultiply(f === 1 && h.one !== undefined && h.one < 0.99 ? q3.setFromAxisAngle(b, amt[j] * g * h.one) : q2)); } p.fk(); }
      c.copy(a); for (let j = 0; j < 3; j++) { const i = A[k + 'Finger0' + ['', '1', '2'][j]]; if (i === undefined) continue; q2.setFromAxisAngle(c, (e ? 1 : -1) * [0.5, 0.3, 0.35][j] * Math.min(1, g)); set(i, q1.copy(W[i].q).premultiply(q2)); p.fk(); } }
    if (h.pin > 0.02 && w > 0.002) this.nip(k, h, h.pin * w, set);
    // where the palm really ended up, in the world
    this.palm(k, M); F.setFromMatrixColumn(M, 0); L.setFromMatrixColumn(M, 1); N.crossVectors(F, L); if (!e) N.negate(); const m = p.mesh; h.at.copy(W[iH].p).addScaledVector(F, PALM).addScaledVector(N, SKIN + h.r).multiply(m.scale).applyQuaternion(m.quaternion).add(m.position); q.setFromRotationMatrix(M); h.aq.copy(m.quaternion).multiply(q); if (w > 0.002) q.slerp(h.q, w); h.dq.copy(m.quaternion).multiply(q); this.follow(k);
  }
  /** Thumb against first finger: the thumb swings over until its tip lies on the other's. Remembers where the two meet, in the palm's own directions. */
  nip(k, h, w, set) {
    const W = this.p.W, A = this.p.rig.at, n = k + 'Finger', end = (o, i, j, g) => o.copy(W[A[n + i]].p).multiplyScalar(1 + g).addScaledVector(W[A[n + j]].p, -g); this.palm(k, M); F.setFromMatrixColumn(M, 0); L.setFromMatrixColumn(M, 1); N.crossVectors(F, L); if (k === 'R') N.negate();
    end(jg, '12', '11', 0.9).addScaledVector(F, -0.011).addScaledVector(L, 0.005).addScaledVector(N, -0.004); /* the pad of the first finger */ const o = b.copy(W[A[k + 'Hand']].p).addScaledVector(F, PALM).addScaledVector(N, SKIN + h.r), P = h.pp ||= new V(0.026, 0.018, 0.042), g = h.pin > 0.9 ? 1 - Math.exp(-6 * this.dt) : 0; jd.subVectors(jg, o); P.x += (jd.dot(F) - P.x) * g; P.y += (jd.dot(L) - P.y) * g; P.z += (jd.dot(N) - P.z) * g;
    const i = A[n + '0']; jg.addScaledVector(F, -0.007).addScaledVector(L, 0.004).addScaledVector(N, -0.006); end(ja, '02', '01', 0.8).sub(W[i].p).normalize(); jb.copy(jg).sub(W[i].p).normalize(); q2.identity().slerp(q1.setFromUnitVectors(ja, jb), w); set(i, q1.copy(W[i].q).premultiply(q2)); this.p.fk();
  }
  /** Something slim held between thumb and first finger like a pencil: its point at `tip`, `u` the way from the point up to its other end, `f` roughly where the fingers look, `len` from the point to the grip. */
  pinch(k, tip, u, f, len = 0.03, curl = 0.6) {
    const h = this[k], det = k === 'R' ? -1 : 1, z = this.p.mesh.scale.y, P = h.pp ||= new V(0.026, 0.018, 0.042), e = new V(-0.012, 0.036, -0.014).sub(P).normalize(), g = new V(1, 0, 0).addScaledVector(e, -e.x).normalize(), c = new V().crossVectors(e, g), U = new V(...u).normalize(), G = new V(...f); G.addScaledVector(U, -G.dot(U)).normalize(); const C = new V().crossVectors(U, G).multiplyScalar(det), on = i => new V().addScaledVector(U, e.getComponent(i)).addScaledVector(G, g.getComponent(i)).addScaledVector(C, c.getComponent(i)), f1 = on(0), s1 = on(1), n1 = on(2), at = new V(...tip).addScaledVector(U, len).addScaledVector(f1, -P.x * z).addScaledVector(s1, -P.y * z).addScaledVector(n1, -P.z * z);
    return { at: at.toArray(), f: f1.toArray(), s: s1.toArray(), curl, r: 0.004, pin: 1 };
  }
  /** Give the hand a thing to pinch: its point is at `y` on its own +y axis, `len` from there to the grip. */
  nib(k, obj, y, len = 0.03) { this[k].held = { obj, nib: y, len, q: new Q(), p: new V() }; }
  /** Someone at work behind a counter keeps an idle arm clear of it: `edge` is { z, y }, its near edge and its top in the script's own space. */
  off(iU, iH, set, k) {
    const p = this.p, W = p.W, S = W[iU].p, H = W[iH].p; this.own([0, this.edge.y, this.edge.z], a); b.set(0, 0, 1).applyQuaternion(this.mq).applyQuaternion(this.inv); c.subVectors(H, W[p.rig.par[iH]].p).normalize().multiplyScalar(0.17).add(H);
    const deep = c.clone().sub(a).dot(b) + 0.05, low = clamp((a.y + 0.10 - c.y) / 0.12, 0, 1); if (deep <= 0 || !low) return; const g = Math.min(0.75, Math.asin(Math.min(0.9, deep / Math.max(0.2, S.y - c.y)))) * low * k; q.setFromAxisAngle(a.crossVectors(UP, b).normalize(), g); set(iU, q2.copy(W[iU].q).premultiply(q)); p.fk();
  }
  /** From under the counter to the top of it, or back: out past the edge and round, never up through the boards. */
  round(at, from, to, u) {
    this.own([0, this.edge.y, this.edge.z], a); if (from.y < a.y - 0.08 === to.y < a.y - 0.08) return; b.set(0, 0, 1).applyQuaternion(this.mq).applyQuaternion(this.inv); const low = from.y < to.y ? from : to; if (low.y > a.y - 0.22 && c.copy(low).sub(a).dot(b) > 0.04) return; /* what lies on the boards is already over them */ const deep = c.copy(at).sub(a).dot(b) + 0.10, y = clamp((at.y - a.y + 0.34) / 0.12, 0, 1) * clamp((a.y + 0.14 - at.y) / 0.10, 0, 1); if (deep > 0) at.addScaledVector(b, -deep * ease(y) * Math.min(1, Math.sin(PI * u) * 2.2));
  }
  /** Between hanging and working: at a counter the hand comes up first and then over, and goes back the same way. */
  /** The way a hand takes between hanging and working. Where the straight line would pass close by the shoulder, it swings out in front of it: an arm cannot fold to nothing. */
  rise(from, w, S) {
    if (w >= 1) return; const bow = v => { const x = 4 * v * (1 - v); return x * x * (3 - 2 * x); }; let out = 0; a.copy(T); for (let i = 1; i < 10; i++) { const v = i / 10; T.copy(a); this.pass(from, v); const x = T.x - S.x, y = T.y - S.y, z = T.z - S.z, flat = 0.09 - x * x - y * y; if (flat > 0) out = Math.max(out, Math.min(0.42, (Math.sqrt(flat) - z) / Math.max(0.5, bow(v)))); }
    T.copy(a); this.pass(from, w); T.z += out * bow(w);
  }
  pass(from, w) { if (!this.edge) { T.lerpVectors(from, T, w); return; } const y = from.y + (T.y - from.y) * (1 - Math.pow(1 - w, 3)); T.lerpVectors(from, T, Math.pow(w, 2.3)); T.y = y; }
  /** A wrist only bends so far. What is held stays where the work needs it; the hand goes round it, and the elbow out or in, until hand and forearm
   *  lie in an easy line. Leaves the wrist's place in WR and the way the hand is turned in HQ. */
  wrist(h, S, l1, l2, sg) {
    const p = this.p, W = p.W, A = p.rig.at, lo = W[A.Pelvis].p, hi = W[A.Neck].p, R = SKIN + h.r, len = l1 + l2, fx = Math.sin(this.twist * 0.7), fz = Math.cos(this.twist * 0.7), f0 = J0.set(1, 0, 0).applyQuaternion(h.q), s0 = J1.set(0, 1, 0).applyQuaternion(h.q), ax = J2.copy(s0).multiplyScalar(Math.cos(h.ax)).addScaledVector(f0, Math.sin(h.ax)); if (h.held?.hang) ax.copy(UP); /* what hangs from the fingers does not mind which way they come */
    const deep = (x, y, z) => { if (y > hi.y || y < lo.y - 0.1) return 0; const t = clamp((y - lo.y) / (hi.y - lo.y), 0, 1), dx = x - lo.x - (hi.x - lo.x) * t, dz = z - lo.z - (hi.z - lo.z) * t, f = dx * fx + dz * fz - 0.025, s = dx * fz - dz * fx, d = Math.hypot(s / 0.195, f / 0.17); return d < 1 ? (1 - d) * 0.18 : 0; }, B = p.d < 12 && !p.isFar ? (p.body ||= new Solid(p)).pose() : null, inside = (x, y, z, r) => { if (!B) return deep(x, y, z); const e = B.deep(x, y, z, false) + r; return e > 0 ? e : 0; }, K = this.block; if (K) { bk.set(K.x, K.y, K.z).sub(p.mesh.position).applyQuaternion(this.inv).divide(p.mesh.scale); if (B) { const o = B.block; o.x = bk.x; o.y = bk.y; o.z = bk.z; o.r = K.r; o.neck = K.neck ?? K.r; o.t = p.t; } } const stop = (x, y, z) => { if (!K || y > bk.y + 0.05) return 0; const d = K.r + 0.045 - Math.hypot(x - bk.x, z - bk.z); return d > 0 ? Math.min(d, bk.y + 0.05 - y) : 0; };
    // the hand turned by `roll` round what it holds: where the wrist is then, and the circle the elbow can lie on
    const turn = roll => { jf.copy(f0).applyAxisAngle(ax, roll); js.copy(s0).applyAxisAngle(ax, roll); this.arm(h, S, l1, l2, sg, R); };
    const bend = g => { je.copy(jp).applyAxisAngle(jc, g).multiplyScalar(this.er).addScaledVector(jc, this.eu).add(S); jd.subVectors(WR, je).normalize(); const x = jd.dot(jf), n = jd.dot(jn), t = jd.dot(js); this.flex = Math.atan2(-n, x); this.dev = Math.atan2(t, Math.hypot(x, n)); ja.subVectors(S, je); ja.addScaledVector(jd, -ja.dot(jd)).normalize(); jb.copy(js).addScaledVector(jd, -t); this.turn = Math.atan2(sg * -jb.dot(jg.crossVectors(jd, ja)), jb.dot(ja)); };
    const cost = (roll, g) => { bend(g); const F = this.flex, V = this.dev, P = this.turn, a = Math.max(0, F - 0.42, -0.62 - F), b = Math.max(0, V - 0.30, -0.10 - V), c = Math.max(0, Math.abs(P) - 1.25); let hit = 0; for (let i = 0; i < 4; i++) { const t = AT[i]; hit += inside(je.x + (WR.x - je.x) * t, je.y + (WR.y - je.y) * t, je.z + (WR.z - je.z) * t, B ? B.sleeve[AS[i]] - 0.006 : 0); } hit += inside(WR.x + jf.x * 0.09, WR.y + jf.y * 0.09, WR.z + jf.z * 0.09, 0.018); this.dip = hit; for (const t of [0.0, 0.2, 0.4, 0.6, 0.8, 1]) hit += stop(je.x + (WR.x - je.x) * t, je.y + (WR.y - je.y) * t, je.z + (WR.z - je.z) * t) * 0.7; return hit * 12 + a * a * 5 + b * b * 9 + c * c * 4 + F * F * 0.12 + V * V * 0.25 + roll * roll * 0.10 + g * g * 0.09 + Math.max(0, this.D / len - 0.965) * 25 + (h.low ? Math.max(0, je.y - S.y + h.low) * 6 : 0); /* some work is done with the elbow down */ };
    if (--h.seek < 0 || !this.dt) { h.seek = 4; let low = 1e9; for (let i = 0; i < (h.fix ? 1 : 13); i++) { const roll = (i & 1 ? 1 : -1) * ((i + 1) >> 1) * 0.25; turn(roll); for (let j = 0; j < 13; j++) { const g = (j & 1 ? 1 : -1) * ((j + 1) >> 1) * 0.25, v = cost(roll, g) + (Math.abs(roll - h.rTo) + Math.abs(g - h.sTo)) * 0.015; if (v < low) { low = v; h.rN = roll; h.sN = g; this.hit = this.dip; } } } h.rTo = h.rN; h.sTo = h.sN; }
    const snap = h.w < 0.05; const go = (x, to, k, v) => x + clamp(damp(x, to, k, this.dt) - x, -v * this.dt, v * this.dt); h.roll = snap ? h.rTo : go(h.roll, h.rTo, h.held ? 4 : 8, 3); h.sw = snap ? h.sTo : go(h.sw, h.sTo, 7, 2.6); turn(h.roll); bend(h.sw);
    // whatever is still too much is taken out of the hand itself
    this.ease(h, S, l1, l2, sg, R, bend); qi.copy(h.q).invert(); q1.copy(HQ).multiply(qi); if (snap) h.rel.copy(q1); else { const g = h.rel.angleTo(q1); if (g > 1e-4) h.rel.slerp(q1, Math.min(1, Math.min(1 - Math.exp(-14 * this.dt), 7 * this.dt / g))); } HQ.copy(h.rel).multiply(h.q); jf.set(1, 0, 0).applyQuaternion(HQ); js.set(0, 1, 0).applyQuaternion(HQ); this.arm(h, S, l1, l2, sg, R); /* never a jerk */
    this.again = () => this.arm(h, S, l1, l2, sg, R);
  }
  ease(h, S, l1, l2, sg, R, bend) {
    let off = 0, low = 1e9; for (let i = 0; i < 16; i++) { bend(h.sw); const a = this.flex - clamp(this.flex, -0.80, 0.66), b = this.dev - clamp(this.dev, -0.20, 0.44), e = Math.abs(a) + Math.abs(b), k = i < 3 ? 0.9 : 0.55; if (e < low) { low = e; jF.copy(jf); jS.copy(js); } if (e < 0.01) break; const da = clamp(a * k, -0.3, 0.3), db = clamp(b * k, -0.3, 0.3); off += Math.abs(da) + Math.abs(db); q.setFromAxisAngle(ja.copy(js), da * sg); jf.applyQuaternion(q); jb.copy(jn).applyQuaternion(q); q.setFromAxisAngle(jb, db * sg); jf.applyQuaternion(q); js.applyQuaternion(q); this.arm(h, S, l1, l2, sg, R); }
    jf.copy(jF); js.copy(jS); this.arm(h, S, l1, l2, sg, R); bend(h.sw); h.off = off; h.rest = low; h.flex = this.flex; h.dev = this.dev; HQ.setFromRotationMatrix(basis(M, jf, js));
  }
  arm(h, S, l1, l2, sg, R) { jn.crossVectors(jf, js); if (sg < 0) jn.negate(); WR.copy(h.c).addScaledVector(jf, -PALM).addScaledVector(jn, -R); jc.subVectors(WR, S); const D = this.D = jc.length(), d = Math.min(D, (l1 + l2) * 0.995); jc.divideScalar(D); this.eu = (l1 * l1 - l2 * l2 + d * d) / (2 * d); this.er = Math.sqrt(Math.max(0, l1 * l1 - this.eu * this.eu)); jp.set(sg * 0.62, -1, -0.35).normalize(); jp.addScaledVector(jc, -jp.dot(jc)).normalize(); }
  palm(k, m) { const W = this.p.W, A = this.p.rig.at; return basis(m, a.subVectors(W[A[k + 'Finger2']].p, W[A[k + 'Hand']].p), b.subVectors(W[A[k + 'Finger1']].p, W[A[k + 'Finger4']].p)); }
  follow(k) { const h = this[k], o = h.held; if (!o) return; if (o.hang) { o.obj.position.copy(h.at); o.obj.position.y -= o.hang; o.obj.rotation.set(Math.sin(this.p.t * 2.1) * 0.05, this.p.mesh.rotation.y + o.yaw, Math.cos(this.p.t * 1.7) * 0.04); return; } if (o.nib !== undefined) { const s = k === 'R' ? -1 : 1, z = this.p.mesh.scale.y, P = h.pp || (h.pp = new V(0.026, 0.018, 0.042)); a.set(-0.012, 0.036, -0.014).sub(P).normalize(); a.z *= s; o.q.setFromUnitVectors(UP, b.copy(a).negate()); o.p.set(P.x * z, P.y * z, P.z * z * s).addScaledVector(a, o.nib - o.len); } const Z = o.tight ? h.aq : h.dq; o.obj.quaternion.copy(Z).multiply(o.q); o.obj.position.copy(o.p).applyQuaternion(Z).add(h.at); }
  /** A tool taken by its grip: its own +y runs towards the thumb, its +z is the edge or front. */
  wield(k, obj, tilt = 0.55, off = [0, 0, 0]) { const c1 = Math.cos(tilt), s1 = Math.sin(tilt); a.set(s1, c1, 0); b.set(c1, -s1, 0); N.crossVectors(a, b); q.setFromRotationMatrix(M2.makeBasis(N, a, b)); this[k].held = { obj, q: q.clone(), p: new V(...off).applyQuaternion(q) }; }
  /** Close on something where it lies; it keeps its place in the hand. */
  grab(k, obj) { const h = this[k]; qi.copy(h.dq).invert(); h.held = { obj, q: qi.clone().multiply(obj.quaternion), p: obj.position.clone().sub(h.at).applyQuaternion(qi) }; }
  /** Middle of the lips, script frame. */
  mouth() { return this.lips || this.lip(); } /* after the back and neck have moved, not before */
  lip() { const p = this.p, A = p.rig.at, W = p.W; if (!this.mo) { const v = n => new V().setFromMatrixPosition(p.rig.restW[A[n]]), e = v('LEye').add(v('REye')).multiplyScalar(0.5).add(new V(0, -0.068, 0.018)); this.mo = e.sub(v('Head')); this.mq0 = new Q().setFromRotationMatrix(p.rig.restW[A.Head]).invert(); } const o = this.mv ||= new V(); o.copy(this.mo).applyQuaternion(this.mq0).applyQuaternion(W[A.Head].q).add(W[A.Head].p).multiply(p.mesh.scale).applyQuaternion(p.mesh.quaternion).add(p.mesh.position); const i = this.mi ||= this.m.clone().invert(); o.applyMatrix4(i); return [o.x, o.y, o.z]; }
  drop(k) { const h = this[k], o = h.held; h.held = null; return o?.obj; }
  hang(k, obj, by, yaw = 0) { this[k].held = { obj, hang: by, yaw }; }
  /** The palm that would bring what it holds to this place (script frame). */
  bring(k, at, rot, curl, r) { const o = this[k].held; q.copy(rot).multiply(q1.copy(o.q).invert()); a.copy(o.p).applyQuaternion(q).negate(); const f = [1, 0, 0], s = [0, 1, 0]; F.set(...f).applyQuaternion(q); L.set(...s).applyQuaternion(q); return { at: [at[0] + a.x, at[1] + a.y, at[2] + a.z], f: F.toArray(), s: L.toArray(), curl: curl ?? this[k].curl, r: r ?? this[k].r }; }
  /** Set a thing down exactly there. */
  set3(obj, at, rot) { this.world(at, obj.position); obj.quaternion.copy(this.mq).multiply(rot); }
}
export const rot = (x = 0, y = 0, z = 0) => new Q().setFromEuler(new THREE.Euler(x, y, z, 'YXZ'));
