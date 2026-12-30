// The head and neck, in millimetres: x to the side, y up from the eyes, z forward from the ears.
import { bone, carve, clamp, egg, join, meet, oval, step, table, tube, turnedEgg } from './sdf.mjs';

export const EYE = { x: 31.4, y: 0, z: 66, r: 13.6, wide: 17.6 };
const hill = (x, y, cx, cy, rx, ry) => { const a = (x - cx) / rx, b = (y - cy) / ry, q = a * a + b * b; return q > 9 ? 0 : Math.exp(-q); };

// The face from the forehead to the chin: half its width, how far forward its middle lies, and how square it is.
const face = table([[42, 71, 88.5, 2.3], [30, 70.5, 91, 2.3], [17, 69.5, 93.4, 2.3], [5, 68.5, 89.5, 2.25], [-10, 67.4, 89, 2.2], [-22, 67, 91, 2.15], [-35, 64.4, 94, 2.1], [-46, 60.6, 96.4, 2.05], [-58, 56.4, 96.8, 2], [-68, 52.6, 95, 2], [-78, 48.4, 93, 2], [-86, 44.6, 91, 2], [-95, 40, 92, 2], [-103, 35, 89.6, 2], [-112, 28, 83, 2]]);
// The ridge of the nose over the face, and half the nose's width.
const ridge = table([[16, 0, 9], [8, 0.6, 10], [0, 3, 11], [-10, 6.4, 12.4], [-19, 10, 13.4], [-27, 13, 14.6], [-33, 14.6, 15.6], [-38, 14.6, 16.4], [-42, 12, 16.6], [-46, 5.4, 16], [-50, 1, 15], [-54, 0, 15]]);
const upper = table([[0, -0.4], [0.18, 2.2], [0.45, 4], [0.75, 3.9], [1, 2.5], [1.35, 0.7], [1.9, 0]]), lower = table([[0, -0.4], [0.18, 2.5], [0.46, 4.8], [0.76, 4.3], [1, 2.4], [1.45, 0.3], [2, 0]]);
export const MOUTH = { y: -66, wide: 24 };
/** The line between the lips and their outer edges at a distance `x` from the middle. */
export const lips = x => { const u = Math.min(1, x / MOUTH.wide), line = MOUTH.y + 1.2 * u * u - 0.9 * hill(x, 0, 0, 0, 5, 1), full = Math.pow(Math.max(0, 1 - u * u), 0.75); return { line, up: 0.6 + 8.6 * full - 1.6 * hill(x, 0, 0, 0, 3.6, 1), low: 0.6 + 10.4 * Math.pow(Math.max(0, 1 - u * u), 0.6) }; };
/** The lids' edges, as heights over the eye by how far round to the side: -1 at the nose, 1 at the temple. */
export const lid = u => { const c = Math.max(0, 1 - u * u), lean = u * 1.5; return { up: 8.4 * Math.pow(c, 0.58) * (1 - 0.05 * u) + lean, low: -6 * Math.pow(c, 0.72) * (1 + 0.18 * u) + lean }; };
export const EYE_WIDE = 16;

const T = [0, 0, 0], N = [0, 0], L = [0];
/** How far the features stand out from the plain face, forwards. */
function relief(x, y, man) {
  let d = 0;
  if (y < 60 && y > -62) {
    d -= 6.6 * hill(x, y, 35, -3, 18, 15.5) + 6.6 * hill(x, y, 15.5, -3, 8.5, 12) + 2 * hill(x, y, 25, -21, 13, 9);
    d += (1 + man * 2.6) * hill(x, y, 25, 19, 22, 9) + man * 1.8 * hill(x, y, 0, 20, 13, 9) + 1.6 * hill(x, y, 36, 11.5, 14, 6) + 1.4 * hill(x, y, 13, 13, 9, 8);
  }
  d += 2.8 * hill(x, y, 40, -34, 17, 17);
  if (y < 18 && y > -56) {
    ridge(y, N); const s = x / (N[1] + man * 1.2), q = (Math.sqrt(s * s + 0.09) - 0.3) / 0.744; if (q < 1) d += (N[0] + man * 1.6 * step(12, -6, y)) * Math.pow(1 - q, 1.35);
    d += 3.6 * hill(x, y, 0, -34.6, 9.4, 7.6) + (5.4 + man) * hill(x, y, 11.6 + man, -39.6, 5.4, 5.6) - 1.1 * hill(x, y, 18 + man, -39, 2.8, 6);
  }
  if (y < -34) {
    const m = lips(x), side = Math.pow(clamp(1 - (x / (MOUTH.wide + 4)) ** 2, 0, 1), 0.8), t = y - m.line;
    if (side > 0) { (t >= 0 ? upper : lower)(t >= 0 ? t / Math.max(2.4, m.up) : -t / Math.max(2.8, m.low), L); d += L[0] * side; }
    d -= 1.8 * hill(x, y, 26.5, -65, 4.6, 4.4) + 1.5 * hill(x, y, 0, -53, 2.7, 5) - 0.9 * hill(x, y, 5, -53.4, 2, 5);
    d += (1.6 + man * 1.6) * hill(x, y, 0, -97, 14 + man * 4, 8) - 1.8 * hill(x, y, 0, -85, 16, 4.6);
  }
  // The soft fold from the nose to the mouth's corner.
  if (y < -36 && y > -72) d -= 0.7 * hill(x - 19.5 - (-42 - y) * 0.42, 0, 0, 0, 3.4, 1) * step(-36, -46, y) * step(-72, -60, y);
  return d;
}
const helix = tube([[73, -22, 6, 2.4], [74.5, -13, 13, 2.6], [77, 1, 15.5, 2.7], [80.5, 12, 9.5, 2.9], [83.5, 15.4, -2, 3.1], [85.4, 9, -12.5, 3.1], [85, -6, -17.5, 2.9], [81.5, -21, -15.5, 2.9], [77, -34, -8.6, 3.8], [73.5, -41, -1, 4.6], [70.5, -38, 5, 4]], 5);
const antihelix = tube([[80.6, 6, -3, 2], [81, -4, -8.5, 2.3], [79, -17, -8.5, 2.4], [76, -26, -3.5, 2.4]], 5);
const plate = turnedEgg(75.5, -12.5, -2.5, 3.6, 29, 17.4, 0.12, -0.42, -0.14), nostril = turnedEgg(7.4, -46, 102, 2.3, 3, 4.6, 0.5, 0.2, 0.4);

/** The bare head. `man` from 0 to 1 squares the jaw, brings the brow and nose out and thickens the neck. */
export function head(man = 0) {
  return (px, y, z) => {
    const ax = Math.abs(px); let x = ax, d = egg(x, y - 33, z + 7, 72.5 - 7 * step(30, 95, z), 75.5, 93.5);
    if (y < 80 && y > -150) {
      // Hollows at the temple and under the cheekbone.
      const front = step(16, 46, z); if (z > -10 && z < 95) x += 3.6 * hill(y, z, 14, 44, 17, 20) + (0.6 + man * 1.6) * hill(y, z, -52, 44, 15, 20);
      face(y, T); const w = T[0] + man * (1.5 + 7 * step(-30, -66, y)), f = T[1] + man * 1.5 * step(-80, -96, y);
      const zz = z - 10 - (front > 0 ? relief(ax, y, man) * front : 0), jaw = (y + 66 + man * 3 + (z - 6) * 0.56 - 5 * step(60, 90, z)) * -0.8725;
      let g = oval(x, zz, w, f - 10, 40, T[2]) * 0.82; g = meet(g, jaw, 15); g = meet(g, y - 52, 40); d = join(d, g, 16);
    }
    // Neck: a column leaning forward, the two cords from behind the ears to the notch, and the throat.
    if (y < 20) {
      const nw = 43 + man * 11; let n = bone(x * (1 + 0.06 * step(-60, -160, y)), y, z, 0, -40, -22, 0, -215, -36, nw, nw + 4);
      n = join(n, bone(x, y, z, 52, -44, -14, 10, -205, 12, 6 + man * 1.5, 7 + man * 2), 24); if (man) n = join(n, bone(x, y, z, 0, -128, 29, 0, -142, 28, 6 * man, 4 * man), 10); d = join(d, n, 13);
    }
    // Lids: a skin over the eyeball, open between their edges.
    const ex = ax - EYE.x, ez = z - EYE.z, r = Math.sqrt((ex * EYE.r / EYE.wide) ** 2 + y * y + ez * ez);
    if (r < 34) {
      d = join(d, r - EYE.r - 1.9, 4.5);
      const u = clamp(ex / EYE_WIDE, -1.05, 1.05), open = lid(u), gap = Math.max(y - open.up, open.low - y, Math.abs(ex) - EYE_WIDE);
      if (ez > -4) d = carve(d, gap, 1);
      d = Math.max(d, -(r - EYE.r - 0.2));
    }
    if (y < -36 && y > -56 && ax < 16 && z > 90) d = carve(d, nostril(ax, y, z), 3);
    if (ax > 56 && y > -60 && y < 34) {
      let ear = plate(ax, y, z); ear = join(ear, helix(ax, y, z), 2.4); ear = join(ear, antihelix(ax, y, z), 2.4); ear = join(ear, egg(ax - 72, y + 20, z - 11, 3.2, 6, 4), 3);
      ear = carve(ear, egg(ax - 81, y + 15, z - 1, 7, 9, 7.5), 3); d = join(d, ear, 7);
    }
    return d;
  };
}
export const HEAD_BOX = [-94, -215, -112, 94, 122, 126];
