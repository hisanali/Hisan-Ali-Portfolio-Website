// The body under the clothes, in millimetres: 1600 tall, arms held out a little, feet on y = 0, facing +z. Made for a woman; `figures.mjs` widens it into a man.
import { bone, carve, clamp, egg, join, meet, mix, oval, step, table, tube, turnedEgg } from './sdf.mjs';

/** The middle of the eyes. The head in `head.mjs` is SIZE times larger here than in its own millimetres. */
export const HEAD_AT = [0, 1536, 6];
const lean = 38 * Math.PI / 180;
/** Where the joints are on the side of +x. */
export const JOINT = { hip: [88, 848, -2], knee: [92, 456, 6], ankle: [96, 64, -12], toe: [100, 22, 88], waist: [0, 985, -12], chest: [0, 1130, -18], neck: [0, 1345, -26], head: [0, 1462, -8], collar: [26, 1300, 0], shoulder: [152, 1290, -12] };
export const ARM = { along: [Math.sin(lean), -Math.cos(lean), 0], out: [Math.cos(lean), Math.sin(lean), 0], upper: 296, fore: 232 };
JOINT.elbow = JOINT.shoulder.map((v, i) => v + ARM.along[i] * ARM.upper); JOINT.wrist = JOINT.elbow.map((v, i) => v + ARM.along[i] * ARM.fore);

// Half width, depth in front, depth behind, squareness, and how far the middle lies forward.
export const trunk = table([[1372, 40, 34, 40, 2, -30], [1345, 62, 42, 48, 2, -26], [1318, 104, 54, 60, 2.1, -20], [1290, 136, 66, 72, 2.2, -16], [1250, 146, 78, 82, 2.3, -14], [1200, 143, 88, 86, 2.35, -12], [1150, 134, 92, 84, 2.35, -10], [1095, 122, 90, 76, 2.3, -8], [1040, 112, 86, 66, 2.25, -6], [995, 109, 84, 62, 2.2, -4], [955, 119, 86, 68, 2.2, -4], [915, 136, 88, 80, 2.2, -4], [870, 152, 88, 94, 2.2, -4], [825, 162, 86, 100, 2.2, -4], [785, 162, 82, 94, 2.2, -4], [745, 150, 74, 80, 2.2, -4], [705, 130, 60, 60, 2.2, -4]]);
/** The leg from the hip down: its middle (x, z), half width, front and back. */
export const leg = table([[905, 72, 0, 8, 8, 10], [880, 76, 0, 44, 44, 52], [850, 81, 0, 65, 64, 74], [800, 87, 0, 80, 78, 88], [740, 88.5, 0, 83, 82, 90], [650, 90, 2, 75, 78, 78], [560, 91, 4, 64, 67, 64], [500, 92, 5, 56, 60, 55], [456, 92, 6, 52, 57, 48], [415, 92.5, 4, 50, 50, 49], [350, 93, -2, 53, 45, 59], [290, 94, -6, 49, 42, 55], [200, 95, -10, 37, 36, 40], [120, 96, -12, 30, 32, 33], [64, 96, -12, 32, 36, 38]]);
/** The arm from the shoulder down, by how far along: out from the axis, forward, half width across, front and back. */
export const arm = table([[-56, -8, 0, 18, 22, 22], [-30, -4, 0, 38, 38, 38], [0, 0, 0, 48, 47, 47], [45, 2, 0, 48, 47, 48], [100, 1, 1, 42, 45, 44], [160, 0, 2, 38, 42, 40], [230, 0, 2, 35, 38, 37], [296, 0, 0, 35, 35, 37], [335, 1, 1, 37, 38, 36], [380, 1, 1, 35, 37, 34], [440, 0, 1, 28, 31, 28], [500, 0, 0, 20.5, 26, 24], [528, 0, 0, 18.5, 25, 24], [560, 0, 0, 16, 26, 26]]);

const T = new Array(6);
export const alongArm = (x, y, z) => { const p = x - JOINT.shoulder[0], q = y - JOINT.shoulder[1]; return [p * ARM.along[0] + q * ARM.along[1], p * ARM.out[0] + q * ARM.out[1], z - JOINT.shoulder[2]]; };
export const armAt = (t, u, v) => [JOINT.shoulder[0] + ARM.along[0] * t + ARM.out[0] * u, JOINT.shoulder[1] + ARM.along[1] * t + ARM.out[1] * u, JOINT.shoulder[2] + v];

/** `ease` gives what to add to [width, front, back] at a height, so the same shapes make the clothes. */
export function trunkOf(ease) {
  const E = [0, 0, 0];
  return (x, y, z) => { trunk(y, T); if (ease) ease(y, E, T); const cap = Math.max(y - 1372, 705 - y); return Math.max(oval(x, z - T[4], T[0] + E[0], T[1] + E[1], T[2] + E[2], T[3]) * 0.86, cap); };
}
export function legOf(ease, low = 64) {
  const E = [0, 0, 0];
  return (ax, y, z) => { leg(y, T); if (ease) ease(y, E, T); return Math.max(oval(ax - T[0], z - T[1], T[2] + E[0], T[3] + E[1], T[4] + E[2], 2.1) * 0.93, low - y, y - 905); };
}
export function armOf(ease, from = -52, to = 548) {
  const E = [0, 0, 0];
  return (ax, y, z) => { const p = ax - JOINT.shoulder[0], q = y - JOINT.shoulder[1], t = p * ARM.along[0] + q * ARM.along[1], u = p * ARM.out[0] + q * ARM.out[1]; arm(t, T); if (ease) ease(t, E, T); return Math.max(oval(u - T[0], z - JOINT.shoulder[2] - T[1], T[2] + E[0], T[3] + E[1], T[4] + E[2], 2) * 0.95, from - t, t - to); };
}
/** The slope from the neck to the shoulder, and the shoulder's own roundness. */
export const yoke = (ax, y, z, g = 0) => join(bone(ax, y, z, 26, 1362, -34, 132, 1304, -20, 26 + g, 27 + g), egg(ax - 153, y - 1284, z + 12, 51 + g, 52 + g, 50 + g), 26);
export const bust = (ax, y, z, g = 0) => join(egg(ax - 62, y - 1158, z - 60, 66 + g, 62 + g, 48 + g), bone(ax, y, z, 72, 1240, 52, 64, 1165, 60, 22 + g, 42 + g), 40);
export const seat = (ax, y, z, g = 0) => egg(ax - 62, y - 812, z + 52, 88 + g, 80 + g, 60 + g);

const plainTrunk = trunkOf(), plainLeg = legOf(), plainArm = armOf();
export function body(px, y, z) {
  const x = Math.abs(px); let d = 1e3;
  if (y > 660) {
    d = plainTrunk(x, y, z);
    if (y > 1190) { d = join(d, yoke(x, y, z), 28); d = join(d, bone(x, y, z, 0, 1300, -26, 0, 1440, -12, 45, 41), 26); d = join(d, bone(x, y, z, 20, 1303, 40, 120, 1318, 14, 6, 7), 16); d = carve(d, egg(x, y - 1312, z - 52, 12, 13, 16), 12); }
    if (y < 1300 && y > 1040) d = join(d, bust(x, y, z), 34);
    if (y < 930) d = join(d, seat(x, y, z), 30);
    // The line down the back only; the body is a plain figure, always dressed.
    d = carve(d, bone(x, y, z, 0, 1240, -116, 0, 960, -92, 8, 9), 18);
  }
  if (y < 860) d = join(d, plainLeg(x, y, z), y > 660 ? 22 : 2);
  if (x > 110 && y > 780) d = join(d, plainArm(x, y, z), 26);
  return d;
}

// Fingers from first to little: where each starts across the palm and along it, its length, thickness, how much it
// curls by itself, and how far it leans away from the middle one. `src/gfx/people/frame.ts` has the same joints.
export const FINGERS = [[25.8, 87, 67, 8.7, 0.10, 0.055], [8.7, 91, 74, 9.0, 0.12, 0.012], [-8.5, 88.5, 68, 8.6, 0.15, -0.03], [-24.6, 81, 54, 7.7, 0.19, -0.085]];
export const KNUCKLE = 86;
/** The hand hanging from the wrist: `t` toward the fingertips, `u` out of its back, `v` toward the thumb. */
const PLUMP = [0.965, 0.95, 1, 0.95, 0.925, 0.955, 0.95, 0.945, 0.8];
const digits = FINGERS.map(([v, t, long, r, curl, fan]) => {
  const p = [[t - 12, 1, v - fan * 12, r], [t, 1, v, r + 0.5]]; let a = 0.03, x = t, u = 1, n = 0;
  [0.46, 0.3, 0.24].forEach((q, i) => { a += curl * (i ? 0.9 : 0.35); for (let k = 0; k < 3; k++) { x += Math.cos(a) * long * q / 3; u -= Math.sin(a) * long * q / 3; p.push([x, u, v + fan * (x - t), r * PLUMP[n++]]); } });
  return tube(p, 2);
});
const thumb = tube([[10, -4, 19, 13.5], [26, -9.5, 27, 13.4], [43, -14.5, 37, 11.9], [58, -19, 46.5, 10.8], [71, -22, 54, 10.5], [84, -24.5, 60, 10.1], [95, -26.4, 64.2, 8.1]], 3);
export function hand(t, u, v) {
  if (t < -60) return 60 - t;
  let d = oval(u + 1, v + 1, 14 - 0.03 * (t - 40) + 2 * step(70, 20, t), 34 - 0.1 * Math.abs(t - 72), 33 - 0.12 * Math.abs(t - 62), 2.5); d = meet(meet(d, t - 98, 12), 8 - t, 26);
  d = join(d, bone(t, u, v, 22, -8, 22, 52, -11, 28, 15, 11), 10); d = join(d, bone(t, u, v, 22, -7, -22, 60, -7, -24, 13, 9), 10);
  let f = 1e3; for (const g of digits) f = Math.min(f, g(t, u, v)); d = join(d, f, 7);
  return join(d, thumb(t, u, v), 7);
}
/** How much larger the hands are than life. */
export const HAND = 1.2;
export const handAt = (ax, y, z) => { const p = (ax - JOINT.wrist[0]) / HAND, q = (y - JOINT.wrist[1]) / HAND; return HAND * hand(p * ARM.along[0] + q * ARM.along[1], p * ARM.out[0] + q * ARM.out[1], (z - JOINT.wrist[2]) / HAND); };

const sole = table([[-62, 22, 26, 34], [-40, 31, 30, 62], [-10, 32, 30, 74], [30, 33, 27, 66], [70, 41, 33, 46], [110, 47, 39, 33], [140, 47, 38, 26], [165, 41, 32, 21], [184, 26, 20, 15]]), F = [0, 0, 0];
/** The bare foot. */
export function foot(ax, y, z) {
  const zz = z + 4; sole(zz, F); const x = ax - 98 - (zz - 40) * 0.08, w = x < 0 ? F[1] : F[0], dx = Math.abs(x) / w, dy = clamp(y / F[2], -1, 2);
  let d = (Math.pow(Math.pow(dx, 2.4) + Math.pow(Math.max(0, dy), 2.1), 1 / 2.2) - 1) * Math.min(w, F[2]) * 0.85; d = meet(d, -y, 6); d = Math.max(d, zz - 184, -62 - zz);
  d = join(d, bone(ax, y, z, 96, 150, -12, 97, 66, -12, 33, 33), 20); d = join(d, bone(ax, y, z, 97, 70, 6, 99, 34, 74, 24, 16), 22);
  for (let i = 0; i < 5; i++) { const c = 98 + 7.5 - 30 + i * 16.5 - (i ? 0 : 4), r = i ? 8.6 - i * 0.55 : 12; d = join(d, bone(ax, y, z, c - 1, 14, 138 - i * 6, c + 1, r + 0.5, 176 - i * i * 2.6 - i * 4, r, r), 5); }
  return meet(d, -y, 4);
}
export const BODY_BOX = [-560, -4, -190, 560, 1420, 210];
