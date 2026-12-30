// Puts a real skeleton into every pose the game asks for. The poses are described with a simple figure of
// short links; this one has the proportions of a person and follows it: feet where its feet are, hands on
// whatever its hands hold, and everything between them bending the way hips, knees, shoulders and wrists do.
import * as THREE from 'three';
import { ALONG, BONES, DIGITS, DRAPE, FORE, HAND, HEAD_AT, HEAD_SIZE, KNUCKLE, LEFT, Limb, Mid, OUT, REST, RIGHT, SECOND, TAIL, UPPER, WAYS, wayAt } from './frame';

/** How large the skeleton is for a person of scale 1: 1.71 m from sole to crown. */
export const BUILD = 1.02;
/** The sole lies this far under the ankle. */
export const ANKLE = .064 * BUILD, LEG = .7845 * BUILD, HIP_AT = .848 * BUILD;

type V = [number, number, number];
const v = (): V => [0, 0, 0], clamp = (a: number, lo: number, hi: number) => a < lo ? lo : a > hi ? hi : a;
const ramp = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a: V) => Math.sqrt(dot(a, a));
const put = (o: V, a: V, k = 1) => { o[0] = a[0] * k; o[1] = a[1] * k; o[2] = a[2] * k; return o; };
const sub = (o: V, a: V, b: V) => { o[0] = a[0] - b[0]; o[1] = a[1] - b[1]; o[2] = a[2] - b[2]; return o; };
const more = (o: V, a: V, k: number) => { o[0] += a[0] * k; o[1] += a[1] * k; o[2] += a[2] * k; return o; };
const cross = (o: V, a: V, b: V) => { const x = a[1] * b[2] - a[2] * b[1], y = a[2] * b[0] - a[0] * b[2]; o[2] = a[0] * b[1] - a[1] * b[0]; o[0] = x; o[1] = y; return o; };
const unit = (o: V) => { const l = len(o); if (l < 1e-9) return false; o[0] /= l; o[1] /= l; o[2] /= l; return true; };
/** The part of `a` that is square to the direction `d`, one long. */
const square = (o: V, a: V, d: V) => { const k = dot(a, d); o[0] = a[0] - d[0] * k; o[1] = a[1] - d[1] * k; o[2] = a[2] - d[2] * k; return unit(o); };
const mix = (o: V, a: V, b: V, k: number) => { o[0] = a[0] + (b[0] - a[0]) * k; o[1] = a[1] + (b[1] - a[1]) * k; o[2] = a[2] + (b[2] - a[2]) * k; return o; };
/** Column `c` of a matrix, one long; and its place. */
const axis = (o: V, m: THREE.Matrix4, c: number) => { const e = m.elements; o[0] = e[c * 4]; o[1] = e[c * 4 + 1]; o[2] = e[c * 4 + 2]; unit(o); return o; };
const spot = (o: V, m: THREE.Matrix4, x: number, y: number, z: number) => { const e = m.elements; o[0] = e[0] * x + e[4] * y + e[8] * z + e[12]; o[1] = e[1] * x + e[5] * y + e[9] * z + e[13]; o[2] = e[2] * x + e[6] * y + e[10] * z + e[14]; return o; };

const P = new Float64Array(BONES * 3), Q = new Float64Array(BONES * 4), R = new Float64Array(BONES * 3); REST.forEach((r, i) => { R[i * 3] = r.x; R[i * 3 + 1] = r.y; R[i * 3 + 2] = r.z; });
/** Each joint measured from the one it hangs on. */
const step = (from: number, to: number): V => [R[to * 3] - R[from * 3], R[to * 3 + 1] - R[from * 3 + 1], R[to * 3 + 2] - R[from * 3 + 2]];
const place = (b: number, a: V) => { P[b * 3] = a[0]; P[b * 3 + 1] = a[1]; P[b * 3 + 2] = a[2]; };
export const at = (o: V, b: number) => { o[0] = P[b * 3]; o[1] = P[b * 3 + 1]; o[2] = P[b * 3 + 2]; return o; };
const turnBy = (o: V, b: number, a: V, k: number) => {
  const i = b * 4, x = Q[i], y = Q[i + 1], z = Q[i + 2], w = Q[i + 3], ax = a[0] * k, ay = a[1] * k, az = a[2] * k, tx = 2 * (y * az - z * ay), ty = 2 * (z * ax - x * az), tz = 2 * (x * ay - y * ax);
  o[0] = ax + w * tx + y * tz - z * ty; o[1] = ay + w * ty + z * tx - x * tz; o[2] = az + w * tz + x * ty - y * tx; return o;
};
const hung = v();
/** Hangs a joint where its parent carries it. */
const hang = (child: number, parent: number, by: V, U: number) => { turnBy(hung, parent, by, U); place(child, [P[parent * 3] + hung[0], P[parent * 3 + 1] + hung[1], P[parent * 3 + 2] + hung[2]]); };
const blend = (to: number, a: number, b: number, k: number) => {
  const i = to * 4, m = a * 4, n = b * 4, s = Q[m] * Q[n] + Q[m + 1] * Q[n + 1] + Q[m + 2] * Q[n + 2] + Q[m + 3] * Q[n + 3] < 0 ? -k : k; let l = 0;
  const x = Q[m] * (1 - k) + Q[n] * s, y = Q[m + 1] * (1 - k) + Q[n + 1] * s, z = Q[m + 2] * (1 - k) + Q[n + 2] * s, w = Q[m + 3] * (1 - k) + Q[n + 3] * s; l = 1 / Math.sqrt(x * x + y * y + z * z + w * w); Q[i] = x * l; Q[i + 1] = y * l; Q[i + 2] = z * l; Q[i + 3] = w * l;
};
/** The turn written in the nine numbers of a matrix, as four. */
function turn(b: number, a00: number, a01: number, a02: number, a10: number, a11: number, a12: number, a20: number, a21: number, a22: number, near: number) {
  const i = b * 4, trace = a00 + a11 + a22; let x, y, z, w;
  if (trace > 0) { const s = .5 / Math.sqrt(trace + 1); w = .25 / s; x = (a21 - a12) * s; y = (a02 - a20) * s; z = (a10 - a01) * s; }
  else if (a00 > a11 && a00 > a22) { const s = 2 * Math.sqrt(1 + a00 - a11 - a22); w = (a21 - a12) / s; x = .25 * s; y = (a01 + a10) / s; z = (a02 + a20) / s; }
  else if (a11 > a22) { const s = 2 * Math.sqrt(1 + a11 - a00 - a22); w = (a02 - a20) / s; x = (a01 + a10) / s; y = .25 * s; z = (a12 + a21) / s; }
  else { const s = 2 * Math.sqrt(1 + a22 - a00 - a11); w = (a10 - a01) / s; x = (a02 + a20) / s; y = (a12 + a21) / s; z = .25 * s; }
  const n = near * 4, f = near !== b && Q[n] * x + Q[n + 1] * y + Q[n + 2] * z + Q[n + 3] * w < 0 ? -1 : 1; Q[i] = x * f; Q[i + 1] = y * f; Q[i + 2] = z * f; Q[i + 3] = w * f;
}
const third = v(), front3 = v();
interface Lay { d: V; f: V; w: V }
const lay = (d: V, f: V): Lay => { const a = put(v(), d), b = v(); unit(a); square(b, f, a); return { d: a, f: b, w: cross(v(), a, b) }; };
/** Turns a bone so that what ran along `rest.d` with its front to `rest.f` now runs along `d` and faces `f`. */
function aim(b: number, rest: Lay, d: V, f: V, near: number) {
  if (!square(front3, f, d)) square(front3, Math.abs(d[1]) < .9 ? [0, 1, 0] : [0, 0, 1], d); cross(third, d, front3); const a = rest.d, c = rest.f, e = rest.w, g = front3, h = third;
  turn(b, d[0] * a[0] + g[0] * c[0] + h[0] * e[0], d[0] * a[1] + g[0] * c[1] + h[0] * e[1], d[0] * a[2] + g[0] * c[2] + h[0] * e[2],
    d[1] * a[0] + g[1] * c[0] + h[1] * e[0], d[1] * a[1] + g[1] * c[1] + h[1] * e[1], d[1] * a[2] + g[1] * c[2] + h[1] * e[2],
    d[2] * a[0] + g[2] * c[0] + h[2] * e[0], d[2] * a[1] + g[2] * c[1] + h[2] * e[1], d[2] * a[2] + g[2] * c[2] + h[2] * e[2], near);
}
const UP: V = [0, 1, 0], AHEAD: V = [0, 0, 1], ACROSS: V = [1, 0, 0], trunkLay = lay(UP, AHEAD), sides = [-1, 1] as const;
const armLay = sides.map(s => lay([ALONG[0] * s, ALONG[1], 0], AHEAD)), legLay = [LEFT, RIGHT].map(b => ({ thigh: lay(step(b + Limb.thigh, b + Limb.shin), AHEAD), shin: lay(step(b + Limb.shin, b + Limb.foot), AHEAD) }));
const thighLong = len(step(LEFT + Limb.thigh, LEFT + Limb.shin)), shinLong = len(step(LEFT + Limb.shin, LEFT + Limb.foot)), upperLong = UPPER * .001, foreLong = FORE * .001;
const toWaist = step(Mid.pelvis, Mid.waist), toChest = step(Mid.waist, Mid.chest), toNeck = step(Mid.chest, Mid.neck), toHead = step(Mid.neck, Mid.head), toTail = step(Mid.head, TAIL), toEnd = step(TAIL, TAIL + 1);
const toCollar = [LEFT, RIGHT].map(b => step(Mid.chest, b)), toShoulder = [LEFT, RIGHT].map(b => step(b, b + Limb.upper)), toHip = [LEFT, RIGHT].map(b => step(Mid.pelvis, b + Limb.thigh)), toToe = [LEFT, RIGHT].map(b => step(b + Limb.foot, b + Limb.toe));
const toWay = Array.from({ length: WAYS }, (_, i) => step(Mid.pelvis, DRAPE + i)), toKnee = Array.from({ length: WAYS }, (_, i) => step(DRAPE + i, DRAPE + WAYS + i));
/** Middle of the closed hand, from the wrist: along it, out of its back, toward the thumb. */
const heldPlace = v(), bentWay = v();
const GRIP: V = [.080 * HAND, -.026 * HAND, .004 * HAND];
const setTurn = (b: number, m: THREE.Matrix4, near: number, x = v(), y = v(), z = v()) => { axis(y, m, 1); axis(z, m, 2); square(z, z, y); cross(x, y, z); turn(b, x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2], near); };

const a0 = v(), a1 = v(), a2 = v(), a3 = v(), a4 = v(), a5 = v(), a6 = v(), hip = v(), knee = v(), foot = v(), dir = v(), low = v(), pole = v(), fr = v(), hand = v(), thumb = v(), back = v(), lastAlong = v(), lastThumb = v(), wide = v();
/** One person's skeleton, worked out afresh for every picture. */
/**
 * From one direction round a bone part of the way to another, both square to it. Where they point away from each other the
 * way round is not decided, so the share runs out there to `end` (none, or all of it) and nothing ever flips over.
 */
function roll(o: V, from: V, to: V, bone: V, share: number, end: number) {
  cross(n1, from, to); const angle = Math.atan2(dot(n1, bone), dot(from, to)), odd = ramp(1.5, 2.9, Math.abs(angle)); put(o, from); spin(o, bone, angle * (share + (end - share) * odd));
}
const turning = new THREE.Vector3(), facing = new THREE.Matrix4();
export const rig = {
  /** Metres per metre of the skeleton for whoever is being drawn. */
  size: 1, root: v(), far: false, broad: 1,
  /** How far from the middle of the body a hanging hand has to stay. */
  beside: .235,
  /** `hips` and `body` say how the hips and the chest are turned, `skull` the head; `at` is the middle of the hips. */
  trunk(size: number, root: THREE.Vector3, at: THREE.Vector3, hips: THREE.Matrix4, body: THREE.Matrix4, skull: THREE.Matrix4, far: boolean, broad = 1) {
    this.size = size; this.far = far; this.broad = broad; const U = size; this.root[0] = root.x; this.root[1] = root.y; this.root[2] = root.z;
    setTurn(Mid.chest, body, Mid.chest); setTurn(Mid.neck, hips, Mid.chest); setTurn(Mid.head, skull, Mid.chest);
    blend(Mid.pelvis, Mid.neck, Mid.chest, .22); blend(Mid.waist, Mid.neck, Mid.chest, .62); place(Mid.pelvis, [at.x, at.y, at.z]);
    hang(Mid.waist, Mid.pelvis, toWaist, U); hang(Mid.chest, Mid.waist, toChest, U); hang(Mid.neck, Mid.chest, toNeck, U); blend(Mid.neck, Mid.chest, Mid.head, .46); hang(Mid.head, Mid.neck, toHead, U);
  },
  /** Where the skeleton carries a point of the head, given in metres from the middle of the eyes. */
  face(o: THREE.Vector3, x: number, y: number, z: number) { const U = this.size; a0[0] = x * HEAD_SIZE - R[12]; a0[1] = HEAD_AT[1] * .001 + y * HEAD_SIZE - R[13]; a0[2] = HEAD_AT[2] * .001 + z * HEAD_SIZE - R[14]; turnBy(a1, Mid.head, a0, U); return o.set(P[12] + a1[0], P[13] + a1[1], P[14] + a1[2]); },
  /** `thigh` hangs from the simple figure's hip; `shoe` holds its foot, with the ankle `drop` below. `ground` is the height the sole may not go under. */
  leg(side: number, thigh: THREE.Matrix4, shoe: THREE.Matrix4, drop: number, raise: number, ground: number, thighLongOld: number) {
    const s = side < 0 ? 0 : 1, b = s ? RIGHT : LEFT, U = this.size, up = axis(a0, shoe, 1); hang(b + Limb.thigh, Mid.pelvis, toHip[s], U); at(hip, b + Limb.thigh);
    spot(foot, shoe, 0, -drop, 0); spot(a1, thigh, 0, 0, 0); spot(a2, thigh, 0, -thighLongOld, 0); sub(a3, foot, a1); more(foot, up, raise);
    // Which way the simple figure's knee points, seen from the line between its hip and its foot.
    sub(a4, a2, a1); const l2 = dot(a3, a3) || 1; more(a4, a3, -dot(a4, a3) / l2); axis(pole, thigh, 2); more(a4, pole, .06 * U); setTurn(b + Limb.foot, shoe, Mid.pelvis);
    const a = thighLong * U, c = shinLong * U, most = (a + c) * .9985; sub(dir, foot, hip); let d = len(dir) || 1; if (d > most) { put(foot, hip); more(foot, dir, most / d); d = most; sub(dir, foot, hip); } unit(dir);
    if (!square(pole, a4, dir)) square(pole, AHEAD, dir); const along = (d * d + a * a - c * c) / (2 * d), off = Math.sqrt(Math.max(0, a * a - along * along)); put(knee, hip); more(knee, dir, along); more(knee, pole, off);
    sub(dir, knee, hip); unit(dir); sub(low, foot, knee); unit(low); place(b + Limb.shin, knee); place(b + Limb.foot, foot);
    const bent = ramp(.05, .34, off / a); put(a5, low, -1); if (!square(a5, a5, dir)) put(a5, pole); mix(fr, pole, a5, bent); aim(b + Limb.thigh, legLay[s].thigh, dir, fr, Mid.pelvis);
    if (!square(a6, dir, low)) put(a6, pole); mix(fr, pole, a6, bent); aim(b + Limb.shin, legLay[s].shin, low, fr, b + Limb.thigh);
    // The toes stay flat while the heel comes up.
    hang(b + Limb.toe, b + Limb.foot, toToe[s], U); const h = P[(b + Limb.toe) * 3 + 1] - ground - .020 * U, z = axis(a1, shoe, 2), pitch = Math.asin(clamp(-z[1], -1, 1)); let bend = 0;
    if (pitch > .04 && h < .09 * U) bend = clamp(pitch - Math.asin(clamp(h / (.062 * U), 0, 1)), 0, 1.0);
    if (bend > .01) { const k = Math.cos(bend), n = Math.sin(bend), y = axis(a2, shoe, 1); square(y, y, z); put(a3, z, k); more(a3, y, n); put(a4, y, k); more(a4, z, -n); aim(b + Limb.toe, trunkLay, a4, a3, b + Limb.foot); } else copyTurn(b + Limb.toe, b + Limb.foot);
  },
  /** From the collar to the shoulder of somebody this broad. */
  across(s: number) { const a = toShoulder[s]; wide[0] = a[0] * this.broad; wide[1] = a[1]; wide[2] = a[2]; return wide; },
  /** Lifts the collar bone a little with a raised arm and hangs the shoulder from it. */
  collar(side: number, toward: V, shrug: number) {
    const s = side < 0 ? 0 : 1, b = s ? RIGHT : LEFT, U = this.size; hang(b, Mid.chest, toCollar[s], U); const down = turnBy(a0, Mid.chest, UP, -1), fore = turnBy(a1, Mid.chest, AHEAD, 1), c = dot(down, toward), up = clamp(.30 * (Math.acos(clamp(c, -1, 1)) - .45), -.10, .52) + shrug, ahead = clamp(.20 * dot(fore, toward), -.05, .20);
    // Up about the line running forward, then forward about the line running up.
    put(a2, UP); turnBy(a3, Mid.chest, [side, 0, 0], 1); put(a4, a3, Math.cos(up)); more(a4, down, -Math.sin(up)); unit(a4); more(a4, fore, ahead); unit(a4); if (!square(a5, fore, a4)) put(a5, fore); aim(b, side < 0 ? collarLay[0] : collarLay[1], a4, a5, Mid.chest); hang(b + Limb.upper, b, this.across(s), U);
  },
  /** An arm that swings freely: the same angles as the simple figure's, on arms of a person's length. */
  swing(side: number, upper: THREE.Matrix4, lower: THREE.Matrix4, palmTurn: number, fist: number | Grip, shrug = 0) {
    const s = side < 0 ? 0 : 1, b = s ? RIGHT : LEFT, U = this.size; axis(dir, upper, 1); put(dir, dir, -1); this.collar(side, dir, shrug); axis(low, lower, 1); put(low, low, -1); at(hip, b + Limb.upper);
    put(knee, hip); more(knee, dir, upperLong * U); put(foot, knee); more(foot, low, foreLong * U); axis(pole, upper, 2); axis(thumb, lower, 2); this.clear(side);
    this.finishArm(s, b, palmTurn, low, thumb, fist);
  },
  /** A hand hanging beside a hip stays outside the cloth there: the whole arm opens a little from the shoulder. */
  clear(side: number) {
    const U = this.size, whole = upperLong + foreLong + GRIP[0]; at(a1, Mid.pelvis); put(a2, foot); more(a2, low, GRIP[0] * U); sub(a2, a2, a1); turnBy(a3, Mid.pelvis, ACROSS, side); turnBy(a4, Mid.pelvis, UP, 1); turnBy(a5, Mid.pelvis, AHEAD, 1);
    const high = dot(a2, a4) / U, near = ramp(.22, .10, Math.abs(dot(a2, a5) / U)) * ramp(.16, .04, high), short = (this.beside + .02 * ramp(.02, -.10, high) - dot(a2, a3) / U) * near; if (short <= 0) return;
    more(dir, a3, short / whole); unit(dir); more(low, a3, short / whole); unit(low); put(knee, hip); more(knee, dir, upperLong * U); put(foot, knee); more(foot, low, foreLong * U);
  },
  /** An arm whose hand has to be somewhere: `grip` is the middle of the closed hand, `lower` how the hand is turned. */
  hold(side: number, upper: THREE.Matrix4, lower: THREE.Matrix4, grip: V, palmTurn: number, fist: number | Grip, shrug = 0) {
    const s = side < 0 ? 0 : 1, b = s ? RIGHT : LEFT; axis(low, lower, 1); put(low, low, -1); axis(thumb, lower, 2); if (palmTurn) spin(thumb, low, palmTurn); put(hand, low);
    spot(a1, upper, 0, 0, 0); spot(a2, upper, 0, -.22, 0); spot(a3, lower, 0, -.174, 0); this.reach(side, s, b, grip, a1, a2, a3, hand, thumb, upper, shrug); axis(pole, upper, 2); this.finishArm(s, b, 0, hand, thumb, fist);
  },
  /** A hand closed round something: `palm` lies in it with the bar along z and the wrist on its y side. */
  clasp(side: number, upper: THREE.Matrix4, lower: THREE.Matrix4, palm: THREE.Matrix4, tip: number, fist: number | Grip, shrug = 0) {
    const s = side < 0 ? 0 : 1, b = s ? RIGHT : LEFT; axis(a4, palm, 1); axis(a5, palm, 2); const c = Math.cos(tip), n = Math.sin(tip); put(hand, a4, -c); more(hand, a5, n); put(thumb, a5, c); more(thumb, a4, n); spot(a6, palm, 0, 0, 0);
    spot(a1, upper, 0, 0, 0); spot(a2, upper, 0, -.22, 0); spot(a3, lower, 0, -.174, 0); this.reach(side, s, b, a6, a1, a2, a3, hand, thumb, upper, shrug); axis(pole, upper, 2); this.finishArm(s, b, 0, hand, thumb, fist);
  },
  /**
   * A hand at work. `palm` lies in the middle of the closed hand with the wrist on its y side and the thumb on its z side;
   * the elbow goes out toward `elbow`. A wrist bends about sixty-five degrees: asked for more, the arm comes round instead.
   */
  grasp(side: number, palm: THREE.Matrix4, elbow: V, fist: number | Grip, shrug = 0) {
    const s = side < 0 ? 0 : 1, b = s ? RIGHT : LEFT, U = this.size; axis(hand, palm, 1); put(hand, hand, -1); axis(thumb, palm, 2); spot(heldPlace, palm, 0, 0, 0);
    for (let turn = 0; ; turn++) {
      square(thumb, thumb, hand); cross(back, thumb, hand); if (side < 0) put(back, back, -1);
      put(foot, heldPlace); more(foot, hand, -GRIP[0] * U); more(foot, back, -GRIP[1] * U); more(foot, thumb, -GRIP[2] * U); put(pole, elbow); this.solve(side, s, b, shrug, foreLong * U);
      const c = dot(low, hand); if (turn > 1 || c > .40) break;
      put(bentWay, hand); more(bentWay, low, -c); if (!unit(bentWay)) break; put(hand, low, .41); more(hand, bentWay, .912);
    }
    turnBy(pole, Mid.chest, AHEAD, 1); this.finishArm(s, b, 0, hand, thumb, fist);
  },
  /** Leaves shoulder, elbow and wrist in hip, knee and foot. */
  reach(side: number, s: number, b: number, grip: V, oldShoulder: V, oldElbow: V, oldWrist: V, along: V, toThumb: V, upper: THREE.Matrix4, shrug: number) {
    const U = this.size; square(toThumb, toThumb, along); cross(back, toThumb, along); if (side < 0) put(back, back, -1); put(foot, grip); more(foot, along, -GRIP[0] * U); more(foot, back, -GRIP[1] * U); more(foot, toThumb, -GRIP[2] * U);
    sub(low, oldWrist, oldShoulder); const l2 = dot(low, low) || 1; sub(pole, oldElbow, oldShoulder); more(pole, low, -dot(pole, low) / l2); axis(fr, upper, 2); more(pole, fr, -.03 * U);
    this.solve(side, s, b, shrug, foreLong * U);
  },
  /** Finds the elbow for a wrist at `foot`, bending toward `pole`. With a longer `c` the forearm and the hand count as one. */
  solve(side: number, s: number, b: number, shrug: number, c: number) {
    const U = this.size;
    hang(b, Mid.chest, toCollar[s], U); copyTurn(b, Mid.chest); hang(b + Limb.upper, b, this.across(s), U); at(hip, b + Limb.upper); sub(dir, foot, hip); unit(dir); this.collar(side, dir, shrug); at(hip, b + Limb.upper);
    const a = upperLong * U, most = (a + c) * .995; sub(dir, foot, hip); let d = len(dir) || 1e-6; if (d > most) { put(foot, hip); more(foot, dir, most / d); d = most; } const least = Math.abs(a - c) + .09 * U; unit(dir); if (d < least) { put(foot, hip); more(foot, dir, least); d = least; }
    if (!square(pole, pole, dir)) square(pole, [side * .5, -1, -.3], dir); const m = (d * d + a * a - c * c) / (2 * d), off = Math.sqrt(Math.max(0, a * a - m * m)); put(knee, hip); more(knee, dir, m); more(knee, pole, off); sub(dir, knee, hip); unit(dir); sub(low, foot, knee); unit(low);
  },
  /** From where the arm is now, a hand brought to `grip` with a straight wrist and the elbow out toward `elbow`: to a hip, to a chin, into the air while talking. */
  bring(side: number, upper: THREE.Matrix4, grip: V, elbow: V, k: number, over: V, fist: number | Grip, shrug = 0) {
    const s = side < 0 ? 0 : 1, b = s ? RIGHT : LEFT, U = this.size, c = (foreLong + GRIP[0]) * U; more(foot, low, GRIP[0] * U); this.bow(upper); mix(pole, pole, elbow, k); mix(foot, foot, grip, k); more(foot, over, 1);
    this.solve(side, s, b, shrug, c); put(foot, knee); more(foot, low, foreLong * U); axis(thumb, upper, 2); if (!square(thumb, thumb, low)) put(thumb, pole, -1); put(a4, dir, -1); if (square(a4, a4, low)) mix(thumb, thumb, a4, Math.max(k, ramp(.1, .5, Math.sqrt(Math.max(0, 1 - dot(dir, low) ** 2))))); put(hand, low); axis(pole, upper, 2); this.finishArm(s, b, 0, hand, thumb, fist);
  },
  /** Which way the elbow of the arm just posed points. */
  bow(upper: THREE.Matrix4) { sub(a4, foot, hip); const l2 = dot(a4, a4) || 1; sub(pole, knee, hip); more(pole, a4, -dot(pole, a4) / l2); axis(a5, upper, 2); more(pole, a5, -.03 * this.size); unit(pole); },
  /** Where the elbow of the arm just posed points, and where the front of its upper arm looks. */
  bends(upper: THREE.Matrix4, bend: THREE.Vector3, face: THREE.Vector3) { this.bow(upper); bend.set(pole[0], pole[1], pole[2]); axis(a5, upper, 2); face.set(a5[0], a5[1], a5[2]).normalize(); },
  /** The arm just posed once more, with its hand a little to one side. */
  again(side: number, upper: THREE.Matrix4, by: V, fist: number | Grip, shrug = 0, turn?: THREE.Quaternion, bend?: THREE.Vector3, face?: THREE.Vector3) {
    const s = side < 0 ? 0 : 1, b = s ? RIGHT : LEFT; this.bow(upper); if (bend) { pole[0] = bend.x; pole[1] = bend.y; pole[2] = bend.z; } more(foot, by, 1); this.solve(side, s, b, shrug, foreLong * this.size); put(hand, lastAlong); put(thumb, lastThumb); if (turn) { for (const o of [hand, thumb]) { turning.set(o[0], o[1], o[2]).applyQuaternion(turn); o[0] = turning.x; o[1] = turning.y; o[2] = turning.z; } } axis(pole, upper, 2); if (face) { pole[0] = face.x; pole[1] = face.y; pole[2] = face.z; } this.finishArm(s, b, 0, hand, thumb, fist);
  },
  /** Which way the hand just posed is turned: its fingers along y, its thumb along z. */
  handTurn(o: THREE.Quaternion) { cross(a1, lastAlong, lastThumb); return o.setFromRotationMatrix(facing.set(a1[0], lastAlong[0], lastThumb[0], 0, a1[1], lastAlong[1], lastThumb[1], 0, a1[2], lastAlong[2], lastThumb[2], 0, 0, 0, 0, 1)); },
  finishArm(s: number, b: number, palmTurn: number, handAlong: V, toThumb: V, fist: number | Grip) {
    const U = this.size, side = s ? 1 : -1, rest = armLay[s]; place(b + Limb.fore, knee); place(b + Limb.hand, foot);
    // The elbow is a hinge: the front of the upper arm looks where the forearm goes.
    const bent = Math.sqrt(Math.max(0, 1 - dot(dir, low) ** 2)), k = ramp(.10, .42, bent); if (!square(a5, low, dir)) put(a5, pole); square(fr, pole, dir); roll(a4, a5, fr, dir, 1 - k, 0); aim(b + Limb.upper, rest, dir, a4, b);
    put(a6, dir, -1); if (!square(a6, a6, low)) put(a6, pole); square(fr, toThumb, low); roll(a4, a6, fr, low, 1 - k, 0); aim(b + Limb.fore, rest, low, a4, b + Limb.upper);
    if (palmTurn) spin(toThumb, handAlong, palmTurn); square(toThumb, toThumb, handAlong); put(lastAlong, handAlong); put(lastThumb, toThumb); square(a5, toThumb, low); roll(a3, a4, a5, low, .62, 1); aim(b + Limb.twist, rest, low, a3, b + Limb.fore); const part = (.410 - upperLong) / foreLong; place(b + Limb.twist, [knee[0] + (foot[0] - knee[0]) * part, knee[1] + (foot[1] - knee[1]) * part, knee[2] + (foot[2] - knee[2]) * part]);
    aim(b + Limb.hand, rest, handAlong, toThumb, b + Limb.twist); if (this.far) { for (const f of FINGERS) { copyTurn(b + f, b + Limb.hand); hang(b + f, b + Limb.hand, handStep[s][f], U); } return; }
    // Fingers curl toward the palm; the thumb comes across to meet them.
    cross(back, toThumb, handAlong); if (side < 0) put(back, back, -1); const g = typeof fist === 'number' ? curled(fist) : fist;
    this.finger(b, s, Limb.finger, Limb.tip, g[0], g[1], handAlong, toThumb); this.finger(b, s, Limb.first, Limb.firstTip, g[2], g[3], handAlong, toThumb); this.finger(b, s, Limb.last, Limb.lastTip, g[4], g[5], handAlong, toThumb);
    // The thumb reaches for a place with its two bones, and its joint stands out on the side of the nail.
    const D = DIGITS.thumb; let x = g[6] - D[0], y = g[7] - D[1], z = g[8] - D[2], far = Math.hypot(x, y, z); const most = (THUMB + THUMB_END) * .995; if (far > most) { const less = most / far; x *= less; y *= less; z *= less; far = most; }
    const over = ramp(.1, .9, -y / far), c = (THUMB * THUMB + far * far - THUMB_END * THUMB_END) / (2 * THUMB * far), n = Math.sqrt(Math.max(0, 1 - c * c)) * THUMB, way = c * THUMB / far; nail(n0, x / far, y / far, z / far, over);
    const jx = x * way + n0[0] * n, jy = y * way + n0[1] * n, jz = z * way + n0[2] * n; bendLine(n1, x / far, y / far, z / far, n0);
    local(a2, n1[0], n1[1], n1[2], handAlong, toThumb); hang(b + Limb.thumb, b + Limb.hand, handStep[s][Limb.thumb], U); local(a1, jx, jy, jz, handAlong, toThumb); unit(a1); aim(b + Limb.thumb, thumbLay[s].base, a1, a2, b + Limb.hand);
    hang(b + Limb.thumbTip, b + Limb.thumb, handStep[s][Limb.thumbTip], U); local(a1, x - jx, y - jy, z - jz, handAlong, toThumb); unit(a1); aim(b + Limb.thumbTip, thumbLay[s].end, a1, a2, b + Limb.thumb);
  },
  /** One finger, or two that go together: how far it is bent at the knuckle, and how much more at the next joint. */
  finger(b: number, s: number, base: number, tip: number, knuckle: number, second: number, along: V, toThumb: V) {
    hang(b + base, b + Limb.hand, handStep[s][base], this.size); put(a1, along, Math.cos(knuckle)); more(a1, back, -Math.sin(knuckle)); aim(b + base, armLay[s], a1, toThumb, b + Limb.hand);
    const c = knuckle + second; hang(b + tip, b + base, handStep[s][tip], this.size); put(a1, along, Math.cos(c)); more(a1, back, -Math.sin(c)); aim(b + tip, armLay[s], a1, toThumb, b + base);
  },
  /** Middle of the closed hand. */
  palm(side: number, o: THREE.Vector3) { const s = side < 0 ? 0 : 1, b = (s ? RIGHT : LEFT) + Limb.hand; at(a1, b); more(a1, turnBy(a2, b, armLay[s].d, 1), GRIP[0] * this.size); more(a1, turnBy(a2, b, [OUT[0] * side, OUT[1], 0], 1), GRIP[1] * this.size); return o.set(a1[0], a1[1], a1[2]); },
  /** A frame that hangs along the forearm the way things in the hand expect: the hand's middle at `y`, `z`. */
  handFrame(side: number, m: THREE.Matrix4, scale: number, y: number, z: number) {
    const s = side < 0 ? 0 : 1, b = (s ? RIGHT : LEFT) + Limb.hand; this.palm(side, palmAt); turnBy(a1, b, armLay[s].d, -1); turnBy(a2, b, AHEAD, 1); cross(a3, a1, a2); const e = m.elements;
    for (let i = 0; i < 3; i++) { e[i] = a3[i] * scale; e[4 + i] = a1[i] * scale; e[8 + i] = a2[i] * scale; } e[3] = e[7] = e[11] = 0; e[15] = 1; e[12] = palmAt.x - (a1[0] * y + a2[0] * z) * scale; e[13] = palmAt.y - (a1[1] * y + a2[1] * z) * scale; e[14] = palmAt.z - (a1[2] * y + a2[2] * z) * scale; return m;
  },
  /** Skirts and coat tails: in front they lie on the leg that is further forward, behind on the one further back. */
  skirt(sway: number, trail: number) {
    const U = this.size, side3 = turnBy(a0, Mid.pelvis, [1, 0, 0], 1), up3 = turnBy(a1, Mid.pelvis, UP, 1), fore3 = turnBy(a2, Mid.pelvis, AHEAD, 1), pitch = [0, 0], out = [0, 0], shin = [0, 0];
    for (let s = 0; s < 2; s++) { const b = s ? RIGHT : LEFT; at(hip, b + Limb.thigh); at(knee, b + Limb.shin); at(foot, b + Limb.foot); sub(dir, knee, hip); unit(dir); pitch[s] = Math.atan2(dot(dir, fore3), Math.max(-.64, -dot(dir, up3)) + 1e-6); out[s] = Math.asin(clamp(dot(dir, side3), -1, 1)); sub(low, foot, knee); unit(low); shin[s] = Math.atan2(dot(low, fore3), Math.max(.02, -dot(low, up3))); }
    const larger = (a: number, b: number) => .5 * (a + b + Math.sqrt((a - b) ** 2 + .004)), ahead = larger(pitch[0], pitch[1]), behind = -larger(-pitch[0], -pitch[1]), shinAhead = larger(larger(shin[0], shin[1]), 0), shinBehind = -larger(-larger(-shin[0], -shin[1]) * -1, 0);
    for (let i = 0; i < WAYS; i++) {
      const a = wayAt(i), c = Math.cos(a), n = Math.sin(a), f = Math.max(0, c) ** 2, g = Math.max(0, -c) ** 2, r = n * n, own = n > 0 ? 1 : 0; let p = f * ahead + g * behind + r * pitch[own]; const w = r * out[own] + sway * .5 + .02 * n; p += trail * .6 * (1 - Math.min(1, Math.abs(p)));
      // Folded over the knee at most as far as the leg goes.
      drape(DRAPE + i, p, w, Mid.pelvis); hang(DRAPE + i, Mid.pelvis, toWay[i], U); const seated = ramp(.7, 1.3, Math.abs(p)), hangs = (c > .2 ? Math.max(shinAhead, 0) : c < -.2 ? Math.min(shinBehind, 0) : shin[own] * .5) * (1 - .4 * seated) + trail; drape(DRAPE + WAYS + i, clamp(hangs, -1.1, 1.1), w * .6 + sway * .5, Mid.pelvis); hang(DRAPE + WAYS + i, DRAPE + i, toKnee[i], U);
    }
  },
  /** Long hair hangs down from the back of the head whichever way it is turned, and follows a little late. */
  tail(sway: number, trail: number) {
    const U = this.size, fore = turnBy(a0, Mid.head, AHEAD, 1), nod = Math.asin(clamp(-fore[1], -1, 1)); hang(TAIL, Mid.head, toTail, U); const p = trail * 1.2 + clamp(-nod * .8, -.25, .6);
    drape(TAIL, p, sway * 1.4, Mid.head); hang(TAIL + 1, TAIL, toEnd, U); drape(TAIL + 1, p + trail, sway * 2.4, Mid.head);
  },
  /** Every bone as a turn and a shift from where it was at rest, measured from the person's own spot. */
  write(o: Float32Array, i: number) {
    const U = this.size, [rx, ry, rz] = this.root;
    for (let b = 0; b < BONES; b++, i += 8) {
      const q = b * 4, p = b * 3, x = Q[q], y = Q[q + 1], z = Q[q + 2], w = Q[q + 3], ax = R[p] * U, ay = R[p + 1] * U, az = R[p + 2] * U, tx = 2 * (y * az - z * ay), ty = 2 * (z * ax - x * az), tz = 2 * (x * ay - y * ax);
      const sx = P[p] - rx - (ax + w * tx + y * tz - z * ty), sy = P[p + 1] - ry - (ay + w * ty + z * tx - x * tz), sz = P[p + 2] - rz - (az + w * tz + x * ty - y * tx);
      o[i] = x; o[i + 1] = y; o[i + 2] = z; o[i + 3] = w; o[i + 4] = .5 * (sx * w + sy * z - sz * y); o[i + 5] = .5 * (-sx * z + sy * w + sz * x); o[i + 6] = .5 * (sx * y - sy * x + sz * w); o[i + 7] = -.5 * (sx * x + sy * y + sz * z);
    }
  },
  wrist(side: number, o: THREE.Vector3) { const p = ((side < 0 ? LEFT : RIGHT) + Limb.hand) * 3; return o.set(P[p], P[p + 1], P[p + 2]); },
  chest(o: THREE.Vector3, q: THREE.Quaternion) { o.set(P[Mid.chest * 3], P[Mid.chest * 3 + 1], P[Mid.chest * 3 + 2]); q.fromArray(Q as unknown as number[], Mid.chest * 4); },
  /** For checks: where a bone is. */
  bone(b: number, o: THREE.Vector3) { return o.set(P[b * 3], P[b * 3 + 1], P[b * 3 + 2]); },
};
const palmAt = new THREE.Vector3();
const collarLay = [lay([-1, 0, 0], AHEAD), lay([1, 0, 0], AHEAD)];
const grips = (t: number, u: number, w: number, s: number): V => { const side = s ? 1 : -1; return [(ALONG[0] * t + OUT[0] * u) * side * .001, (ALONG[1] * t + OUT[1] * u) * .001, w * .001]; };
const FINGERS = [Limb.finger, Limb.tip, Limb.first, Limb.firstTip, Limb.last, Limb.lastTip, Limb.thumb, Limb.thumbTip], digit = (d: readonly number[], from: readonly number[], s: number) => grips((d[0] - from[0]) * HAND, (d[1] - from[1]) * HAND, (d[2] - from[2]) * HAND, s), WRIST = [0, 0, 0];
const handStep = [0, 1].map(s => ({ [Limb.finger]: grips(KNUCKLE, 1, 0, s), [Limb.tip]: grips(SECOND - KNUCKLE, -4, 0, s), [Limb.first]: digit(DIGITS.first, WRIST, s), [Limb.firstTip]: digit(DIGITS.firstTip, DIGITS.first, s), [Limb.last]: digit(DIGITS.last, WRIST, s), [Limb.lastTip]: digit(DIGITS.lastTip, DIGITS.last, s), [Limb.thumb]: digit(DIGITS.thumb, WRIST, s), [Limb.thumbTip]: digit(DIGITS.thumbTip, DIGITS.thumb, s) } as Record<number, V>));
/** A direction in a hand (toward the fingertips, out of its back, toward the thumb) in the world. */
function local(o: V, t: number, u: number, w: number, along: V, toThumb: V) { put(o, along, t); more(o, back, u); more(o, toThumb, w); return o; }
/** The side of the thumb where its nail is, square to the line from its root to its end: away from the first finger, and away from the palm once it lies across. */
function nail(o: V, x: number, y: number, z: number, over: number) {
  o[0] = -.3; o[1] = .1 - .95 * over; o[2] = .95 - .5 * over; const k = o[0] * x + o[1] * y + o[2] * z; o[0] -= k * x; o[1] -= k * y; o[2] -= k * z; unit(o);
}
/** The line a thumb bends about. */
function bendLine(o: V, x: number, y: number, z: number, out: V) { o[0] = y * out[2] - z * out[1]; o[1] = z * out[0] - x * out[2]; o[2] = x * out[1] - y * out[0]; }
const THUMB = Math.hypot(...DIGITS.thumbTip.map((c, i) => c - DIGITS.thumb[i])), THUMB_END = Math.hypot(...DIGITS.thumbEnd.map((c, i) => c - DIGITS.thumbTip[i])), n0 = v(), n1 = v();
const thumbLay = [0, 1].map(s => {
  const D = DIGITS, way = D.thumbEnd.map((c, i) => c - D.thumb[i]) as unknown as V; unit(way); nail(n0, way[0], way[1], way[2], ramp(.1, .9, -way[1])); bendLine(n1, way[0], way[1], way[2], n0);
  return { base: lay(digit(D.thumbTip, D.thumb, s), grips(n1[0], n1[1], n1[2], s)), end: lay(digit(D.thumbEnd, D.thumbTip, s), grips(n1[0], n1[1], n1[2], s)) };
});
/**
 * How a hand closes. Bends in radians at the knuckle and at the next joint, for the two middle fingers, the first
 * one and the little one; and where the end of the thumb goes, in millimetres of a hand of ordinary size: toward the
 * fingertips, out of its back, toward its thumb side.
 */
export type Grip = readonly [knuckle: number, second: number, first: number, firstEnd: number, last: number, lastEnd: number, t: number, u: number, v: number];
const loose: [number, number, number, number, number, number, number, number, number] = [0, 0, 0, 0, 0, 0, 0, 0, 0];
/** From a hand that hangs at ease (0) to a fist (1). */
export function curled(f: number): Grip {
  const k = .24 + 1.16 * f, n = .38 + 1.16 * f; loose[0] = k; loose[1] = n; loose[2] = k * (.74 + .24 * f); loose[3] = n * (.78 + .18 * f); loose[4] = k * 1.14 + .04; loose[5] = n * 1.12 + .03;
  loose[6] = 92 - 13 * f; loose[7] = -36 - 14 * f; loose[8] = 46 - 34 * f; return loose;
}
/** A hand round something `r` millimetres thick from its middle, on a hand of ordinary size: the palm and every finger touch it, and the thumb comes round the other way as far as `most` degrees. */
export function round(r: number, most = 82, thumbSide = 18): Grip {
  const c = r < 24 ? 80 : 76, d = -(12.5 + r), turn = (x: number, y: number, gap: number) => Math.atan2(y - d, c - x) - Math.asin(Math.min(1, gap / Math.hypot(c - x, d - y))), wrap = (x0: number, y0: number, l0: number, thick: number) => {
    const k = turn(x0, y0, r + thick + .4), x = x0 + l0 * Math.cos(k), y = y0 - l0 * Math.sin(k); let n = turn(x, y, r + thick); if (n < k) n += Math.PI * 2; return [k - .07, Math.max(0, Math.min(1.9, n - k)) - .1];
  };
  const m = wrap(89.5, 1, 33, 8.8), i = wrap(87, 1, 30.8, 8.7), l = wrap(81, 1, 24.7, 7.7); let a = most, x = 0, y = 0;
  do { const w = a * Math.PI / 180; x = c - (r + 10) * Math.cos(w); y = d - (r + 10) * Math.sin(w); a -= 2; } while (a > -20 && Math.hypot(x - DIGITS.thumb[0], y - DIGITS.thumb[1], thumbSide - DIGITS.thumb[2]) > (THUMB + THUMB_END) * .97);
  return [m[0], m[1], i[0], i[1], l[0], l[1], x, y, thumbSide];
}
/** The bent first finger and the thumb meeting on something `gap` millimetres thick; the others curl a little more, by `rest`. */
export function pinch(a: number, b: number, gap = 5, rest = 1): Grip {
  const c = a + b, off = 18.5 + gap; return [a + .08 * rest, b + .08 * rest, a, b, a + .22 * rest, b + .25 * rest, DIGITS.first[0] + 30.8 * Math.cos(a) + 26 * Math.cos(c) - off * Math.sin(c), 1 - 30.8 * Math.sin(a) - 26 * Math.sin(c) - off * Math.cos(c), 21];
}
/** Where what is pinched like that lies, in metres from the middle of the closed hand of a person of scale 1: out of the back, against the fingers, toward the thumb. */
export function pinched(a: number, b: number, gap = 5): V {
  const c = a + b, off = 8.7 + gap / 2, t = DIGITS.first[0] + 30.8 * Math.cos(a) + 26 * Math.cos(c) - off * Math.sin(c), u = 1 - 30.8 * Math.sin(a) - 26 * Math.sin(c) - off * Math.cos(c), k = HAND * BUILD / 1000;
  return [(u + 26) * k, (80 - t) * k, 19.4 * k];
}
function copyTurn(to: number, from: number) { for (let i = 0; i < 4; i++) Q[to * 4 + i] = Q[from * 4 + i]; }
const spun = v();
/** Turns `a` about the direction `d`. */
function spin(a: V, d: V, by: number) { const c = Math.cos(by), n = Math.sin(by), k = dot(a, d) * (1 - c); cross(spun, d, a); a[0] = a[0] * c + spun[0] * n + d[0] * k; a[1] = a[1] * c + spun[1] * n + d[1] * k; a[2] = a[2] * c + spun[2] * n + d[2] * k; }
/** Cloth hanging down, swung `p` forward and `w` to the right of whatever carries it. */
function drape(b: number, p: number, w: number, from: number) {
  const cx = Math.cos(-p / 2), sx = Math.sin(-p / 2), cz = Math.cos(w / 2), sz = Math.sin(w / 2), x = sx * cz, y = -sx * sz, z = cx * sz, q = cx * cz, f = from * 4, i = b * 4, a = Q[f], c = Q[f + 1], d = Q[f + 2], e = Q[f + 3];
  Q[i] = e * x + a * q + c * z - d * y; Q[i + 1] = e * y - a * z + c * q + d * x; Q[i + 2] = e * z + a * y - c * x + d * q; Q[i + 3] = e * q - a * x - c * y - d * z;
}
export { P as places, Q as turns };
