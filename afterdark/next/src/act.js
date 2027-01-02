// Whole-body actions the walking code cannot do: open a door, climb in, sit, drive, sit on a chair. Authored as key poses, solved with the same limbs.
import { qmul, qrot, qconj, qyaw, qaxis, qto, qnlerp, clamp, smooth } from './math.js';
import { HINGE, WHEEL } from './car.js';
import { basis, arm, armOf, ease } from './joints.js';

const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], lerp = (a, b, t) => a + (b - a) * t, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export { basis };
// a pose is one flat list of numbers: root, trunk, head, two feet, two hands, door
const F = 'px py pz yaw pitch roll bend side twist hy hp Lx Ly Lz La Lp Rx Ry Rz Ra Rp lx ly lz lw ld lfx lfy lfz lnx lny lnz rx ry rz rw rd rfx rfy rfz rnx rny rnz door grip'.split(' '), IX = Object.fromEntries(F.map((k, i) => [k, i]));
export const key = (base, o) => { const a = base.slice(); for (const k in o) a[IX[k]] = o[k]; return a; };
export const get = (a, k) => a[IX[k]];

export class Act {
  constructor(mover) {
    this.mv = mover; const n = this.n = mover.n, idle = mover.clips.idle; Object.assign(this, { B: mover.B, par: mover.par, off: mover.off, ix: mover.ix, legs: mover.legs, speed: 0, yaw: 0 });
    this.base = new Float32Array(n * 4); this.pel = [0, 0, 0]; mover.sample(idle, 0, this.base, this.pel); this.from = this.base.slice(); this.w0 = 1; this.wq = []; this.wp = []; this.lq = this.B.map(() => [0, 0, 0, 1]);
    const R = mover.rig, W = []; R.bones.forEach((b, i) => { W[i] = R.par[i] < 0 ? R.rot[i] : qmul(W[R.par[i]], R.rot[i]); }); this.rest = Object.fromEntries(['LFoot', 'RFoot'].map(b => [b, W[R.bones.indexOf(b)]])); this.toe = Object.fromEntries(['LToe0', 'RToe0'].map(b => [b, R.rot[R.bones.indexOf(b)]]));
    this.arms = ['L', 'R'].map((s, j) => ({ s, up: this.ix[s + 'UpperArm'], fo: this.ix[s + 'Forearm'], ha: this.ix[s + 'Hand'], side: j ? -1 : 1, cl: this.ix[s + 'Clavicle'], is: qconj(W[R.bones.indexOf('Spine2')]), A: armOf(j ? -1 : 1, this.off[this.ix[s + 'UpperArm']], this.off[this.ix[s + 'Forearm']], this.off[this.ix[s + 'Hand']], R.rot[R.bones.indexOf(s + 'Hand')]) }));
  }
  /** quiet standing at a spot, as numbers */
  stand(x, y, z, yaw) { this.q = this.base; const p = new Array(F.length).fill(0), q = qyaw(yaw); this.fk([x, y + this.pel[1], z], q, {}); const r = qrot(q, this.pel); p[0] = x + r[0]; p[1] = y + r[1]; p[2] = z + r[2]; p[3] = yaw; this.fk(p.slice(0, 3), q, {}); for (const [k, L, s] of [['L', this.legs[0], 1], ['R', this.legs[1], -1]]) { const a = this.wp[L.ft]; p[IX[k + 'x']] = a[0]; p[IX[k + 'y']] = y + .102; p[IX[k + 'z']] = a[2]; p[IX[k + 'a']] = yaw + s * .10; } p[IX.lfz] = p[IX.rfz] = 1; p[IX.lnx] = -1; p[IX.rnx] = 1; return p; }
  /** take over from walking: same place, same limbs, in the frame of `frame` {x,y,z,yaw} */
  grab(f) { const m = this.mv, s = Math.sin(f.yaw), c = Math.cos(f.yaw), L = p => { const dx = p[0] - f.x, dz = p[2] - f.z; return [dx * c - dz * s, p[1] - f.y, dx * s + dz * c]; }, yaw = Math.atan2(Math.sin(m.yaw - f.yaw), Math.cos(m.yaw - f.yaw)), r = L(m.wp[0]), p = this.stand(0, 0, 0, yaw); [p[0], p[1], p[2]] = r; for (const [k, g] of [['L', m.legs[0]], ['R', m.legs[1]]]) { const a = L(m.wp[g.ft]); p[IX[k + 'x']] = a[0]; p[IX[k + 'y']] = a[1]; p[IX[k + 'z']] = a[2]; } this.from = Float32Array.from(m.lq.flat()); const Yi = qconj(qyaw(m.yaw)); this.from.set(qmul(Yi, m.wq[0]), 0); this.w0 = 0; return p; }
  play(keys, done) { this.keys = keys; this.t = 0; this.done = done; const n = keys.length; this.tan = keys.map((k, i) => { if (!i || i === n - 1) return new Array(F.length).fill(0); const a = keys[i - 1], b = keys[i + 1], h0 = k.t - a.t, h1 = b.t - k.t; return k.p.map((v, c) => { const s0 = (v - a.p[c]) / h0, s1 = (b.p[c] - v) / h1; if (s0 * s1 <= 0) return 0; const m = (s0 * h1 + s1 * h0) / (h0 + h1), l = 3 * Math.min(Math.abs(s0), Math.abs(s1)); return clamp(m, -l, l); }); }); }
  at(t) { const K = this.keys, n = K.length; if (t >= K[n - 1].t) return K[n - 1].p; let i = 0; while (t > K[i + 1].t) i++; const a = K[i], b = K[i + 1], h = b.t - a.t, u = (t - a.t) / h, u2 = u * u, u3 = u2 * u, A = this.tan[i], B = this.tan[i + 1]; return a.p.map((v, c) => v * (2 * u3 - 3 * u2 + 1) + A[c] * h * (u3 - 2 * u2 + u) + b.p[c] * (3 * u2 - 2 * u3) + B[c] * h * (u3 - u2)); }
  update(dt, rate = 1) { if (!this.keys) return; this.t += dt * rate; const p = this.at(this.t); this.solve(p, dt); if (this.t >= this.keys[this.keys.length - 1].t && this.done) { const d = this.done; this.done = null; d(); } return p; }
  fk(root, rq, ex) {
    for (let i = 0; i < this.n; i++) { const p = this.par[i], k = i * 4, l = [this.q[k], this.q[k + 1], this.q[k + 2], this.q[k + 3]]; let w; if (p < 0) { w = qmul(rq, l); this.wp[i] = root.slice(); } else { w = qmul(this.wq[p], l); const o = qrot(this.wq[p], this.off[i]); this.wp[i] = add(this.wp[p], o); } const e = ex[i]; if (e) w = qmul(qmul(rq, qmul(e, qconj(rq))), w); this.wq[i] = w; }
  }
  solve(p, dt = 1 / 60) {
    const g = k => p[IX[k]]; this.pose = p; this.w0 = Math.min(1, this.w0 + dt / .45); this.q = this.base; if (this.w0 < 1) { const b = this.mix || (this.mix = new Float32Array(this.n * 4)), t = smooth(this.w0); for (let i = 0; i < this.n; i++) qnlerp(b, i * 4, this.from, i * 4, this.base, i * 4, t); this.q = b; }
    const I = this.ix, ex = {}, E = (n, ax, a) => { if (Math.abs(a) < 1e-5) return; const k = I[n], q = qaxis(ax, a); ex[k] = ex[k] ? qmul(q, ex[k]) : q; }, b = g('bend'), s = g('side'), t = g('twist'), br = Math.sin((this.br = (this.br || 0) + dt * 1.6)) * .012;
    for (const [n, w] of [['Spine1', .42], ['Spine2', .58]]) { E(n, Y, t * w); E(n, Z, -s * w); E(n, X, b * w - (n === 'Spine2' ? br : 0)); } E('Neck', X, g('hp') * .45 - b * .35); E('Head', X, g('hp') * .55 - b * .3 + br * .5); E('Neck', Y, g('hy') * .4 - t * .3); E('Head', Y, g('hy') * .6 - t * .4); E('Neck', Z, s * .4); E('Head', Z, s * .4);
    const rq = qmul(qyaw(g('yaw')), qmul(qaxis(X, g('pitch')), qaxis(Z, -g('roll')))); this.fk(p.slice(0, 3), rq, ex);
    for (const [k, L, n] of [['L', this.legs[0], 'LFoot'], ['R', this.legs[1], 'RFoot']]) { const fq = qmul(qmul(qyaw(g(k + 'a')), qaxis(X, g(k + 'p'))), this.rest[n]); this.limb(L.th, L.ca, L.ft, L.l1, L.l2, [g(k + 'x'), g(k + 'y'), g(k + 'z')], add(qrot(rq, [k === 'L' ? .16 : -.16, .25, 1]), qrot(qyaw(g(k + 'a')), [0, 0, .6]))); this.wq[L.ft] = fq; this.wq[L.to] = qmul(fq, qmul(this.toe[k + 'Toe0'], qaxis(Z, 0))); this.wp[L.to] = add(this.wp[L.ft], qrot(fq, this.off[L.to])); }
    const dq = qyaw(-g('door')); this.arms.forEach((A, j) => {
      const c = j ? 'r' : 'l', w = clamp(g(c + 'w'), 0, 1); if (w < .003) return; const d = clamp(g(c + 'd'), 0, 1), P = [g(c + 'x'), g(c + 'y'), g(c + 'z')], f = [g(c + 'fx'), g(c + 'fy'), g(c + 'fz')], n = [g(c + 'nx'), g(c + 'ny'), g(c + 'nz')], ip = add(qrot(dq, sub(P, HINGE)), HINGE), If = qrot(dq, f), In = qrot(dq, n), G = P.map((v, i) => lerp(v, ip[i], d)), ff = norm(f.map((v, i) => lerp(v, If[i], d))), nn = norm(n.map((v, i) => lerp(v, In[i], d))), ids = [A.cl, A.up, A.fo, A.ha], hq = this.wq[A.ha], was = add(this.wp[A.ha], qrot(hq, PALM));
      const o = [0, 0, 0, 1]; qnlerp(o, 0, hq, 0, basis(ff, nn), 0, smooth(w)); const root = this.par[A.cl], own = ids.map(i => qmul(qconj(this.wq[this.par[i]]), this.wq[i])), r = arm(A.A, { qC: this.wq[A.cl], pC: this.wp[A.cl], chest: qmul(this.wq[I.Spine2], A.is), qH: o, grab: was.map((v, i) => lerp(v, G[i], w)), off: PALM, pole: qrot(rq, [A.side * .55, -1, -.35]) }), k = ease(w); this.miss = Math.max(this.miss || 0, r.miss);
      let q = this.wq[root]; const to = [r.qC, r.qU, r.qF, r.qH]; ids.forEach((i, n) => { const l = qmul(qconj(n ? to[n - 1] : q), to[n]), v = [0, 0, 0, 1]; qnlerp(v, 0, own[n], 0, l, 0, k); own[n] = v; }); ids.forEach((i, n) => { const u = this.par[i]; this.wp[i] = add(this.wp[u], qrot(this.wq[u], this.off[i])); this.wq[i] = qmul(this.wq[u], own[n]); });
    });
    for (let i = 0; i < this.n; i++) this.lq[i] = this.par[i] < 0 ? this.wq[i] : qmul(qconj(this.wq[this.par[i]]), this.wq[i]); this.yaw = g('yaw'); this.grip = g('grip'); this.x = p[0]; this.z = p[2];
  }
  limb(a, b, c, l1, l2, T, pole) {
    const H = this.wp[a], K = this.wp[b], A = this.wp[c]; let d = sub(T, H), l = Math.hypot(...d); const mx = (l1 + l2) * .995; this.miss = Math.max(this.miss || 0, l - mx); if (l > mx) { d = d.map(v => v * mx / l); l = mx; } const u = d.map(v => v / l), po = norm(add(pole, u, -dot(pole, u))), x = (l1 * l1 - l2 * l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), K2 = add(add(H, u, x), po, h), A2 = add(H, d);
    const q1 = qto(sub(K, H), sub(K2, H)), q2 = qto(qrot(q1, sub(A, K)), sub(A2, K2)); this.wq[a] = qmul(q1, this.wq[a]); this.wq[b] = qmul(q2, qmul(q1, this.wq[b])); this.wq[c] = qmul(q2, qmul(q1, this.wq[c])); this.wp[b] = K2; this.wp[c] = A2;
  }
}
const PALM = [.088, .026, 0]; // the point in a hand that takes hold
// ---- poses in the car's frame: +z ahead, +x the driver's side
const rim = a => { const s = Math.sin(a), c = Math.cos(a), k = WHEEL.r, y = c * k; return [WHEEL.c[0] - s * k, WHEEL.c[1] + y * Math.cos(WHEEL.tilt), WHEEL.c[2] + y * Math.sin(WHEEL.tilt)]; }; // angle from twelve, clockwise as the driver sees it
const FLOOR = .712;
export function drivePose(A, d) { // d: {steer, gas, brake, ax, ay}
  const w = clamp(d.steer * 8.2, -1.05, 1.05), l = rim(-1.42 - w), r = rim(1.42 - w), sway = clamp(d.ay * -.012, -.10, .10), nod = clamp(-d.ax * .009, -.05, .06), ped = Math.max(d.gas, d.brake), t = (d.t || 0);
  return key(A.stand(0, 0, 0, 0), { px: .45, py: .985, pz: .235, yaw: 0, pitch: -.30, roll: 0, bend: .10 + nod, side: sway * .5, twist: 0, hy: clamp(d.steer * .9, -.5, .5) + Math.sin(t * .37) * .05, hp: .13 + nod * .4,
    Lx: .60, Ly: FLOOR + .03, Lz: .90, La: .12, Lp: -.28, Rx: .37 - .0 + (d.brake > .05 ? .05 : 0), Ry: FLOOR + .035, Rz: .885 + ped * .02, Ra: -.04, Rp: -.42 + ped * .20,
    lx: l[0], ly: l[1], lz: l[2], lw: 1, lfx: -.10, lfy: .45, lfz: .9, lnx: -.75, lny: -.1, lnz: .3, rx: r[0], ry: r[1], rz: r[2], rw: 1, rfx: .10, rfy: .45, rfz: .9, rnx: .75, rny: -.1, rnz: .3, grip: 2 });
}
const OPEN = 1.12;
/** from standing beside the door to both hands on the wheel */
export function enterKeys(A, from, gy) { // gy: ground height at the door in the car's frame
  const N = { lfx: -.5, lfy: .1, lfz: .6, lnx: -.7, lny: 0, lnz: -.6 }, s0 = A.stand(1.52, gy, -.20, -.75), s1 = A.stand(1.50, gy, -.16, -.45), d0 = Math.hypot(from[0] - s0[0], from[2] - s0[2]), T0 = Math.max(.45, d0 / 1.1), K = [{ t: 0, p: from }];
  if (d0 > .12) { const m = from.map((v, i) => (v + s0[i]) / 2); m[IX.Lx] = lerp(from[IX.Lx], s0[IX.Lx], .92); m[IX.Lz] = lerp(from[IX.Lz], s0[IX.Lz], .92); m[IX.Ly] = s0[IX.Ly] + .03; m[IX.Rx] = lerp(from[IX.Rx], s0[IX.Rx], .08); m[IX.Rz] = lerp(from[IX.Rz], s0[IX.Rz], .08); const q = from.map((v, i) => lerp(v, s0[i], .3)); q[IX.Lx] = lerp(from[IX.Lx], s0[IX.Lx], .5); q[IX.Lz] = lerp(from[IX.Lz], s0[IX.Lz], .5); q[IX.Ly] = s0[IX.Ly] + .09; q[IX.Rx] = from[IX.Rx]; q[IX.Ry] = from[IX.Ry]; q[IX.Rz] = from[IX.Rz]; K.push({ t: T0 * .28, p: q }, { t: T0 * .55, p: m }); const e = s0.slice(); e[IX.Ry] += .09; e[IX.Rx] = lerp(m[IX.Rx], s0[IX.Rx], .6); e[IX.Rz] = lerp(m[IX.Rz], s0[IX.Rz], .6); for (const c of ['px', 'py', 'pz', 'yaw']) e[IX[c]] = lerp(m[IX[c]], s0[IX[c]], .6); K.push({ t: T0 * .8, p: e }); }
  const H = { lx: 1.035, ly: 1.165, lz: .10, ld: 1, ...N }, go = (t, b, o) => K.push({ t: T0 + t, p: key(b, o) });
  go(0, s0, { ...H, lw: .15, hy: -.2, hp: .3 }); go(.38, s0, { ...H, lw: 1, bend: .10, hy: -.3, hp: .35, grip: 1.4 }); go(.62, s0, { ...H, lw: 1, door: .10, bend: .08, hp: .3, grip: 2 }); go(1.10, s1, { ...H, lw: 1, door: .72, twist: .1, hp: .2, grip: 1.6 });
  // step up to the sill, right hand to the wheel, right leg in
  const HB = { lx: .92, ly: 1.24, lz: .32, ld: 1, lfx: 0, lfy: -.2, lfz: 1, lnx: .6, lny: -.8, lnz: 0 }, st = A.stand(1.26, gy, .16, -.12), sill = { px: 1.16, py: .955, pz: .16, yaw: -.10 };
  go(1.55, st, { ...HB, lw: .9, door: OPEN, px: 1.36, pz: .06, Lx: 1.38, Lz: .10, Rx: 1.18, Ry: gy + .20, Rz: .12, Rp: .3, hy: -.2, hp: .2, rx: .60, ry: 1.36, rz: .56, rw: .3, rfz: .9, rfy: .3, rnx: 0, rny: -1, grip: 1.2 });
  go(2.00, st, { ...HB, lw: .8, door: OPEN, ...sill, roll: .08, Lx: 1.30, Lz: .16, Rx: .93, Ry: .87, Rz: .48, Rp: .15, Ra: -.1, bend: .18, side: -.06, hp: .22, rx: .60, ry: 1.38, rz: .60, rw: .9, rfz: .9, rfy: .3, rnx: .4, rny: -.9, grip: 1.5 });
  go(2.40, st, { ...HB, lw: .55, door: OPEN, px: .93, py: 1.035, pz: .20, yaw: -.02, pitch: -.02, roll: .10, Lx: 1.27, Ly: gy + .135, Lz: .19, Lp: .28, Rx: .55, Ry: .80, Rz: .70, Rp: 0, bend: .46, side: -.16, hp: .30, rx: .58, ry: 1.36, rz: .66, rw: 1, rfz: .9, rfy: .4, rnx: .6, rny: -.6, grip: 1.8 });
  const sit = drivePose(A, { steer: 0, gas: 0, brake: 0, ax: 0, ay: 0 }), R = { rx: get(sit, 'rx'), ry: get(sit, 'ry'), rz: get(sit, 'rz'), rfx: get(sit, 'rfx'), rfy: get(sit, 'rfy'), rfz: get(sit, 'rfz'), rnx: get(sit, 'rnx'), rny: get(sit, 'rny'), rnz: get(sit, 'rnz'), rw: 1 };
  go(2.85, st, { ...HB, lw: .1, door: OPEN, px: .60, py: 1.005, pz: .225, yaw: .16, pitch: -.12, Lx: 1.16, Ly: .55, Lz: .38, Lp: .35, La: .15, Rx: .38, Ry: FLOOR + .03, Rz: .86, Rp: -.2, bend: .40, side: -.10, hp: .22, ...R, grip: 1.8 });
  const PULL = { lx: .775, ly: 1.02, lz: .44, ld: 1, lfx: -.1, lfy: .1, lfz: 1, lnx: .9, lny: -.3, lnz: 0 };
  go(3.25, sit, { ...PULL, lw: .15, door: OPEN - .05, px: .47, pitch: -.22, yaw: .05, Lx: .88, Ly: .86, Lz: .62, Lp: .1, bend: .22, side: .05, hy: .5, grip: 1.6 });
  go(3.62, sit, { ...PULL, lw: .7, door: .80, Lx: .64, Ly: FLOOR + .06, Lz: .84, Lp: -.1, side: .16, twist: .16, hy: .5, hp: .2, grip: 1.6 });
  go(4.05, sit, { ...PULL, lw: 1, door: .16, side: .06, twist: .06, hy: .3, grip: 2 }); go(4.28, sit, { ...PULL, lw: 1, door: 0, hy: .1 }); go(4.75, sit, {}); return K;
}
/** climbing out is the same road backwards, ending in quiet standing */
export function exitKeys(A, gy) { const s = A.stand(1.52, gy, -.20, -.75), K = enterKeys(A, s, gy), T = K[K.length - 1].t, P = drivePose(A, { steer: 0, gas: 0, brake: 0, ax: 0, ay: 0 }); return K.map(k => ({ t: T - k.t, p: k.p })).reverse().filter((k, i, a) => !i || k.t > a[i - 1].t + .01); }
export { IX };
