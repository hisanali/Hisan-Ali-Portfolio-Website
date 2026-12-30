// The head, as people have it in an animated film: large and round, with big eyes set low, full cheeks and a small soft nose.
// It is drawn in its own millimetres, x to the side, y up from the eyes, z forward from the ears, and stands SIZE times larger on the body.
import { ball, bone, carve, clamp, egg, join, meet, oval, step, table, tube, turnedEgg } from './sdf.mjs';

export const SIZE = 1.6;
/** The eyeball: its middle, how high and deep it is, how wide, and how far it is turned outward (radians). */
export const EYE = { x: 34.5, y: 0, z: 60, r: 23.6, wide: 26.6, yaw: 0.27 }, EYE_WIDE = 22.4;
/** The skull under the hair: half its width, height and depth, and where its middle lies. */
export const SKULL = { x: 77, y: 76, z: 91, up: 34, back: -8 };
const hill = (x, y, cx, cy, rx, ry) => { const a = (x - cx) / rx, b = (y - cy) / ry, q = a * a + b * b; return q > 9 ? 0 : Math.exp(-q); };

// The face from the forehead to the chin: half its width, how far forward its middle lies, and how square it is.
const face = table([[50, 73, 81, 2.3], [36, 75, 85.5, 2.3], [22, 76, 87.5, 2.3], [8, 76.5, 86.5, 2.25], [-6, 76, 86, 2.2], [-20, 75, 87.5, 2.15], [-34, 72, 89.5, 2.1], [-47, 66.5, 90.5, 2.1], [-59, 58.5, 90.5, 2.05], [-70, 49, 90, 2], [-80, 38.5, 89, 2], [-89, 27, 86.5, 2], [-97, 14, 79, 2]]);
const upper = table([[0, -0.5], [0.3, 0.4], [0.62, 1], [1, 0.8], [1.6, 0.25], [2.4, 0]]), lower = table([[0, -0.5], [0.24, 0.8], [0.55, 1.8], [0.9, 1.7], [1.4, 0.8], [2.2, 0]]);
export const MOUTH = { y: -60, wide: 24 };
/** The line between the lips and their outer edges at a distance `x` from the middle. The corners turn up a little even at rest. */
export const lips = x => { const u = Math.min(1, x / MOUTH.wide), line = MOUTH.y + 2.6 * u * u - 0.4 * hill(x, 0, 0, 0, 5, 1), full = Math.pow(Math.max(0, 1 - u * u), 0.9); return { line, up: 0.4 + 4.2 * full - 0.7 * hill(x, 0, 0, 0, 4, 1), low: 0.4 + 6 * Math.pow(Math.max(0, 1 - u * u), 0.8) }; };
/** The lids' edges, as heights over the eye by how far round to the side: -1 at the nose, 1 at the temple. */
export const lid = u => { const c = Math.max(0, 1 - u * u), lean = u * 1.8; return { up: 13.8 * Math.pow(c, 0.52) * (1 + 0.04 * u) + lean, low: -13 * Math.pow(c, 0.64) * (1 + 0.08 * u) + lean }; };
/** How far a point is from the eyeball's middle, in units of its height. */
const cy = Math.cos(EYE.yaw), sy = Math.sin(EYE.yaw);
export const eyeDeep = (ex, y, ez) => { const a = (ex * cy - ez * sy) * EYE.r / EYE.wide, b = ex * sy + ez * cy; return Math.sqrt(a * a + y * y + b * b); };

const T = [0, 0, 0], L = [0];
/** How far the features stand out from the plain face, forwards. */
function relief(x, y, man) {
  let d = 0;
  // The eyes lie in a shallow bowl, deepest beside the nose; above them a soft fullness that carries the brow.
  if (y < 60 && y > -50) d += (1.8 + man * 1.6) * hill(x, y, 33, 29, 27, 9) + man * 1.2 * hill(x, y, 0, 25, 14, 9) - 5 * hill(x, y, 13, 2, 8, 15) - 2 * hill(x, y, 34, -2, 24, 20);
  // Full, round cheeks.
  d += (4.4 - man * 1.8) * hill(x, y, 43, -37, 21, 17);
  if (y < -34) {
    // The mouth lies on a gentle mound; the lips themselves are soft and full rather than edged.
    d += 2.6 * hill(x, y, 0, -60, 27, 15);
    const m = lips(x), side = Math.pow(clamp(1 - (x / (MOUTH.wide + 2)) ** 2, 0, 1), 1.2), t = y - m.line;
    if (side > 0) { (t >= 0 ? upper : lower)(t >= 0 ? t / Math.max(2.4, m.up) : -t / Math.max(2.8, m.low), L); d += L[0] * side; }
    d -= 1.3 * hill(x, y, 27, -57, 5, 5) + 0.5 * hill(x, y, 0, -48, 3.4, 5.4);
    d += (1.8 + man * 1.6) * hill(x, y, 0, -88, 18 + man * 5, 10) - 0.9 * hill(x, y, 0, -74.5, 18, 5.5);
  }
  return d;
}
const small = p => p.map(([x, y, z, r]) => [80 + (x - 80) * 0.86, -7 + (y + 7) * 0.86, -2 + (z + 2) * 0.86, r * 0.92]);
const helix = tube(small([[75, -20, 7, 3.4], [78, -9, 14, 3.8], [82, 5, 15, 4], [86.5, 16, 7.5, 4.2], [89.5, 18.5, -4, 4.4], [91, 11, -15, 4.4], [89.5, -5, -20, 4.2], [85, -20, -17, 4.2], [79.5, -31, -9, 5], [75.5, -36, -1, 5.4], [73, -31, 5, 4.6]]), 5);
const inner = tube(small([[85, 8, -3, 2.6], [85.6, -3, -9, 3], [83, -15, -8.5, 3], [79.5, -23, -3, 3]]), 5);
const plate = turnedEgg(79.6, -8, -3, 4.2, 25, 16.4, 0.12, -0.46, -0.16);

/** The bare head without its neck. `man` from 0 to 1 squares the jaw and makes the nose and brow bigger. Not `whole`: only the smooth dome and face that hair and hats lie on. */
export function head(man = 0, whole = true) {
  return (px, y, z) => {
    const ax = Math.abs(px); let x = ax, d = egg(x, y - SKULL.up, z - SKULL.back, SKULL.x - 4 * step(30, 95, z), SKULL.y, SKULL.z);
    if (y < (whole ? 92 : 190) && y > -136) {
      const front = step(14, 44, z); if (z > -10 && z < 95) x += 1.4 * hill(y, z, 22, 44, 18, 20);
      face(y, T); const w = T[0] + man * (0.5 + 7 * step(-32, -68, y)), f = T[1] + man * 2 * step(-66, -86, y);
      const zz = z - 10 - (front > 0 && whole ? relief(ax, y, man) * front : 0), jaw = (y + 50 + man * 5 + (z - 2) * 0.52 - 6 * step(52, 84, z)) * -0.887;
      let g = oval(x, zz, w, f - 10, 44, T[2]) * 0.82; g = meet(g, jaw, 24 - man * 5); g = meet(g, y - 62, 46); d = join(d, g, 20);
    }
    if (!whole) return d;
    // The nose: a low bridge, a round tip that turns up a little, and two soft wings.
    if (z > 64 && y < 30 && y > -56 && ax < 34) {
      const r = 9.4 + man * 1.9; let n = bone(ax, y, z, 0, 5, 78.5, 0, -20 - man, 91 + man, 3.8 + man, 6.2 + man * 1.4); n = join(n, ball(ax, y + 25.4 + man * 1.4, z - 96.5 - man * 1.2, r), 9); n = join(n, egg(ax - 8 - man * 1.9, y + 28.2 + man * 1.4, z - 91, 5 + man * 0.6, 4.7 + man * 0.6, 6.6), 6); d = join(d, n, 11);
      d = carve(d, egg(ax - 4.6 - man * 0.8, y + 34.4 + man * 3.4, z - 96, 2.1, 1.7, 2.9), 2);
    }
    // Lids: a thick soft skin over the eyeball, open between their edges.
    const ex = ax - EYE.x, ez = z - EYE.z, r = eyeDeep(ex, y, ez);
    if (r < 50) {
      d = join(d, r - EYE.r - 2.6, 11);
      const u = clamp(ex / EYE_WIDE, -1.05, 1.05), open = lid(u), gap = Math.max(y - open.up, open.low - y, Math.abs(ex) - EYE_WIDE);
      if (ez > -4) d = carve(d, gap, 1.8);
      d = Math.max(d, -(r - EYE.r - 0.2));
    }
    if (ax > 56 && y > -56 && y < 40) {
      let ear = plate(ax, y, z); ear = join(ear, helix(ax, y, z), 3); ear = join(ear, inner(ax, y, z), 3);
      ear = carve(ear, egg(ax - 86.6, y + 10.4, z - 0.6, 7, 8.6, 7), 3.6); d = join(d, ear, 8);
    }
    return d;
  };
}
/** The neck in the body's millimetres: a slim column leaning forward, with the two cords from behind the ears to the notch. */
export function neck(man = 0) {
  const r = 36 + man * 10;
  return (px, y, z) => { const x = Math.abs(px); let n = bone(x * (1 + 0.06 * step(1420, 1320, y)), y, z, 0, 1470, -12, 0, 1273, -19, r, r + 1); n = join(n, bone(x, y, z, 49, 1448, -8, 12, 1300, 13, 5 + man * 1.5, 6.5 + man * 2), 26); return man ? join(n, bone(x, y, z, 0, 1362, 32 + r * 0.1, 0, 1346, 31 + r * 0.1, 6 * man, 4 * man), 10) : n; };
}
export const HEAD_BOX = [-100, -136, -110, 100, 120, 126];
