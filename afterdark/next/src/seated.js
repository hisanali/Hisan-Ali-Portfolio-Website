// Sitting in a car, made from the sitting clips: leaned back in the seat, feet out ahead, and for a driver both hands on the wheel. Placed by the hip, so (0,0,0) is where the seat holds you.
import { qmul, qconj, qrot, qaxis } from './math.js';
import { arm, armOf, basis } from './joints.js';
import { BAR, round, turns } from './fingers.js';
const NB = 22, X = [1, 0, 0], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const WHEEL = { y: .315, z: .39, r: .185 };
const both = (x, y, z, x2 = x, y2 = y, z2) => [[x, y, z], [-x, y, z], [x2, y2, z2], [-x2, y2, z2]];
/** hip points, driver first, then beside, then the back row */
export const SEATS = { sedan: both(.35, .43, .02, .34, .45, -.80), hatch: both(.33, .41, .04, .31, .43, -.74), suv: both(.37, .71, .22, .36, .73, -.62), wagon: both(.36, .47, .04, .35, .49, -.82), van: [[.42, .84, .66], [-.42, .84, .66]], pickup: both(.37, .71, .46, .35, .73, -.22), bus: [[.78, 1.30, 4.55]] };
for (let k = 0; k < 9; k++) for (const x of [.87, .46, -.46, -.87]) if (!(k < 2 && x < 0)) SEATS.bus.push([x, 1.22, 3.1 - k * .92]);
const PALM = [.088, .026, 0], unit = r => { const l = Math.hypot(r[0], r[1], r[2], r[3]); return [r[0] / l, r[1] / l, r[2] / l, r[3] / l]; };
function made(C, par, { pos, rest }, driving) {
  const grip = driving && Float32Array.from([-1, 1].flatMap(s => turns(round(BAR), s)).flat()), at = i => unit(rest[i]), o = { fn: driving ? 1 : C.fn, fq: driving ? grip : C.fq, n: C.n, dur: C.dur, stride: 0, q: new Float32Array(C.q.length), p: new Float32Array(C.p.length) };
  for (let f = 0; f < C.n; f++) {
    const w = [], p = [], fk = () => { for (let i = 0; i < NB; i++) { const l = [...C.q.subarray((f * NB + i) * 4, (f * NB + i) * 4 + 4)]; w[i] = par[i] < 0 ? qmul(qaxis(X, -.27), l) : qmul(w[par[i]], l); } };
    fk(); const turn = (i, a, all) => { const r = qaxis(X, a); for (let j = i; j < NB; j++) { let k = j; while (k > i) k = par[k]; if (k === i && (all || j === i)) w[j] = qmul(r, w[j]); } };
    turn(4, .10, 1); turn(5, .13, 1); for (const i of [15, 19]) turn(i, -.42, 1);
    const place = () => { for (let i = 0; i < NB; i++) p[i] = par[i] < 0 ? [0, 0, 0] : add(p[par[i]], qrot(w[par[i]], pos[i])); }; place();
    if (driving) for (const [u, s] of [[7, 1], [11, -1]]) {
      const hand = basis([s * -.12, .55, .85], [s * -.80, -.10, .30]), r = arm(armOf(s, pos[u], pos[u + 1], pos[u + 2], qmul(qconj(at(u + 1)), at(u + 2))), { qC: w[u - 1], pC: p[u - 1], chest: qmul(w[3], qconj(at(3))), qH: hand, grab: [s * WHEEL.r * .97, WHEEL.y + (s < 0 ? .045 : .025), WHEEL.z - .01], off: PALM, pole: [s * .55, -1, -.1] }); w[u - 1] = r.qC; w[u] = r.qU; w[u + 1] = r.qF; w[u + 2] = r.qH; // both hands closed on the rim, one a little higher
    }
    for (let i = 0; i < NB; i++) { const l = par[i] < 0 ? w[i] : qmul(qconj(w[par[i]]), w[i]); for (let k = 0; k < 4; k++) o.q[(f * NB + i) * 4 + k] = l[k]; }
  }
  return o;
}
export const seats = (c, par, K) => ({ mDrive: made(c.mSit, par, K.m, 1), fDrive: made(c.fSit, par, K.f, 1), mRide: made(c.mSit, par, K.m, 0), fRide: made(c.fSit, par, K.f, 0) });
