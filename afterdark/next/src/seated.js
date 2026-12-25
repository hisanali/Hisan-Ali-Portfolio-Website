// Sitting in a car, made from the sitting clips: leaned back in the seat, feet out ahead, and for a driver both hands on the wheel. Placed by the hip, so (0,0,0) is where the seat holds you.
import { qmul, qconj, qrot, qaxis, qto } from './math.js';
const NB = 22, X = [1, 0, 0], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], len = a => Math.hypot(...a), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const WHEEL = { y: .315, z: .39, r: .185 };
const both = (x, y, z, x2 = x, y2 = y, z2) => [[x, y, z], [-x, y, z], [x2, y2, z2], [-x2, y2, z2]];
/** hip points, driver first, then beside, then the back row */
export const SEATS = { sedan: both(.35, .43, .02, .34, .45, -.80), hatch: both(.33, .41, .04, .31, .43, -.74), suv: both(.37, .71, .22, .36, .73, -.62), wagon: both(.36, .47, .04, .35, .49, -.82), van: [[.42, .84, .66], [-.42, .84, .66]], pickup: both(.37, .71, .46, .35, .73, -.22), bus: [[.78, 1.30, 4.55]] };
for (let k = 0; k < 9; k++) for (const x of [.87, .46, -.46, -.87]) if (!(k < 2 && x < 0)) SEATS.bus.push([x, 1.22, 3.1 - k * .92]);
function made(C, par, pos, driving) {
  const o = { n: C.n, dur: C.dur, stride: 0, q: new Float32Array(C.q.length), p: new Float32Array(C.p.length) };
  for (let f = 0; f < C.n; f++) {
    const w = [], p = [], fk = () => { for (let i = 0; i < NB; i++) { const l = [...C.q.subarray((f * NB + i) * 4, (f * NB + i) * 4 + 4)]; w[i] = par[i] < 0 ? qmul(qaxis(X, -.27), l) : qmul(w[par[i]], l); } };
    fk(); const turn = (i, a, all) => { const r = qaxis(X, a); for (let j = i; j < NB; j++) { let k = j; while (k > i) k = par[k]; if (k === i && (all || j === i)) w[j] = qmul(r, w[j]); } };
    turn(4, .10, 1); turn(5, .13, 1); for (const i of [15, 19]) turn(i, -.42, 1);
    const place = () => { for (let i = 0; i < NB; i++) p[i] = par[i] < 0 ? [0, 0, 0] : add(p[par[i]], qrot(w[par[i]], pos.length === NB ? pos[i] : pos.slice(i * 3, i * 3 + 3))); }; place();
    if (driving) for (const [u, s] of [[7, 1], [11, -1]]) {
      const S = p[u], a = len(sub(p[u + 1], S)), b = len(sub(p[u + 2], p[u + 1])), T = [s * .180, WHEEL.y + .052 + (s < 0 ? .02 : -.01), WHEEL.z - .02] /* palms over the rim, just above its middle */; let d = sub(T, S), L = Math.min(len(d), (a + b) * .985); d = mul(d, 1 / len(d)); const H = add(S, mul(d, L)), c = (a * a + L * L - b * b) / (2 * a * L), pole = [s * .55, -1, -.1], q = sub(pole, mul(d, dot(pole, d))), E = add(S, add(mul(d, a * c), mul(q, a * Math.sqrt(Math.max(0, 1 - c * c)) / len(q))));
      const r1 = qto(sub(p[u + 1], S), sub(E, S)), r2 = qto(sub(p[u + 2], p[u + 1]), sub(H, E)); w[u] = qmul(r1, w[u]); w[u + 1] = qmul(r2, w[u + 1]); w[u + 2] = qmul(qaxis(X, .22), qmul(r2, w[u + 2]));
    }
    for (let i = 0; i < NB; i++) { const l = par[i] < 0 ? w[i] : qmul(qconj(w[par[i]]), w[i]); for (let k = 0; k < 4; k++) o.q[(f * NB + i) * 4 + k] = l[k]; }
  }
  return o;
}
export const seats = (c, par, pos) => ({ mDrive: made(c.mSit, par, pos, 1), fDrive: made(c.fSit, par, pos, 1), mRide: made(c.mSit, par, pos, 0), fRide: made(c.fSit, par, pos, 0) });
