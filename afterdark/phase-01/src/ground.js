// The test waterfront as numbers: one height field shared by the feet, the body, the camera and the scenery.
// +x runs along the corniche, -z is the sea, +z the old town. Metres.
export const STAIR = { x0: 10.4, x1: 14, z0: -3.4, z1: 1.4, n: 10, run: .36, rise: .15 };
export const TERRACE = { x0: 14, x1: 24, z0: -5, z1: 3, y: 1.5 };
export const RAMP = { x0: 24, x1: 36, z0: -3.4, z1: 1.4 };
export const CURB = { z0: 5, z1: 11, y: -.14 };
export const BOUNDS = { x0: -30, x1: 42, z0: -5.4, z1: 13.4 };
const ins = (r, x, z) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1;

export function height(x, z) {
  if (ins(STAIR, x, z)) return Math.min(STAIR.n, Math.floor((x - STAIR.x0) / STAIR.run + 1e-6) + 1) * STAIR.rise;
  if (ins(TERRACE, x, z)) return TERRACE.y;
  if (ins(RAMP, x, z)) return TERRACE.y * (RAMP.x1 - x) / (RAMP.x1 - RAMP.x0);
  return z > CURB.z0 && z < CURB.z1 ? CURB.y : 0;
}
export function normal(x, z) {
  if (!ins(TERRACE, x, z) && ins(RAMP, x, z)) { const s = TERRACE.y / (RAMP.x1 - RAMP.x0), l = Math.hypot(s, 1); return [s / l, 1 / l, 0]; }
  return [0, 1, 0];
}
export const onStairs = (x, z, m = 0) => x > STAIR.x0 - m && x < STAIR.x1 + m && z > STAIR.z0 && z < STAIR.z1;
/** Move a landing ball-of-foot to where a whole shoe fits on one tread, or fully before/after a curb edge. */
export function foothold(x, z, fx, fz) {
  const s = STAIR;
  if (z > s.z0 && z < s.z1 && x > s.x0 - .3 && x < s.x1 + .3 && Math.abs(fx) > .35) {
    const k = Math.floor((x - s.x0) / s.run), edge = s.x0 + k * s.run;
    if (k >= 0 && k < s.n) return [edge + s.run * .5 + (fx > 0 ? .06 : -.08), z];
    if (k < 0) return [fx > 0 ? Math.min(x, s.x0 - .12) : Math.min(x, s.x0 - .24), z];
    return [fx > 0 ? Math.max(x, s.x1 + .2) : Math.max(x, s.x1 + .1), z];
  }
  for (const [e, low] of [[CURB.z0, 1], [CURB.z1, -1]]) if (Math.abs(fz) > .4 && !(x > TERRACE.x0 && z < 3.2)) {
    const d = z - e, f = Math.sign(fz); // ball sits .09 behind the toe tip and .17 in front of the heel
    if (d * f > -.11 && d * f < .19) return [x, e + f * (d * f < .04 ? -.11 : .19)];
  }
  for (const [e, low] of [[CURB.z0, 1], [CURB.z1, -1]]) if (Math.abs(fz) <= .4 && Math.abs(z - e) < .10 && !(x > TERRACE.x0 && z < 3.2)) return [x, e - low * .10]; // walking along a kerb: keep the whole shoe on top
  return [x, z];
}
// Solid things: boxes [x0,x1,z0,z1] and posts [x,z,r]. `edge` boxes are drops you cannot walk off.
export const BOXES = [
  [14, 24, -5.6, -4.75], [14, 24, 2.75, 3.4], [10.2, 14, -3.75, -3.3], [10.2, 14, 1.3, 1.75], [24, 36.2, -3.75, -3.3], [24, 36.2, 1.3, 1.75], // parapets
  [13.75, 14.3, -5, -3.3], [13.75, 14.3, 1.3, 3], [23.7, 24.25, -5, -3.3], [23.7, 24.25, 1.3, 3],
  [-6.95, -5.05, -4.35, -3.75], [2.05, 3.95, -4.35, -3.75], [-17, -15, -4.35, -3.75], // benches
  [-24.2, -21.8, 1.6, 3.4], // kiosk
];
export const POSTS = [];
for (let i = 0; i < 9; i++) { const x = -27 + i * 8; if (x < 9 || x > 37) POSTS.push([x, 4.2, .13]); }
export const PALMS = [[-23, -3.2], [-11.5, 3.4], [-1.2, 3.3], [7.2, -4], [39, -3.4], [-29, 3]];
for (const p of PALMS) POSTS.push([p[0], p[1], .3]);
export function collide(x, z, r = .27) {
  x = Math.min(BOUNDS.x1, Math.max(BOUNDS.x0, x)); z = Math.min(BOUNDS.z1, Math.max(BOUNDS.z0 + r, z));
  for (let n = 0; n < 2; n++) {
    for (const [a, b, c, d] of BOXES) {
      const px = Math.min(b, Math.max(a, x)), pz = Math.min(d, Math.max(c, z)); let dx = x - px, dz = z - pz; const l = Math.hypot(dx, dz);
      if (l >= r) continue;
      if (l > 1e-5) { x = px + dx / l * r; z = pz + dz / l * r; }
      else { const e = [x - a, b - x, z - c, d - z], m = e.indexOf(Math.min(...e)); if (m === 0) x = a - r; else if (m === 1) x = b + r; else if (m === 2) z = c - r; else z = d + r; }
    }
    for (const [a, c, q] of POSTS) { const dx = x - a, dz = z - c, l = Math.hypot(dx, dz) || 1e-4; if (l < r + q) { x = a + dx / l * (r + q); z = c + dz / l * (r + q); } }
  }
  return [x, z];
}
