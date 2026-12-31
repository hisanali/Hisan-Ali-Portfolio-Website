// Solid shapes described by how far a point is from their surface: negative inside, positive outside.
// Everything the people are made of is put together from these and then turned into a mesh.
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const mix = (a, b, t) => a + (b - a) * t;
export const step = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/** Joined with a soft seam `k` wide. */
export const join = (a, b, k) => { const h = k - Math.abs(a - b); return h > 0 ? Math.min(a, b) - h * h / (4 * k) : Math.min(a, b); };
/** Only where both are, with a soft edge. `carve` takes the second away from the first. */
export const meet = (a, b, k) => { const h = k - Math.abs(a - b); return h > 0 ? Math.max(a, b) + h * h / (4 * k) : Math.max(a, b); };
export const carve = (a, b, k) => meet(a, -b, k);

export const ball = (x, y, z, r) => Math.sqrt(x * x + y * y + z * z) - r;
export const egg = (x, y, z, rx, ry, rz) => {
  const a = x / rx, b = y / ry, c = z / rz, k0 = Math.sqrt(a * a + b * b + c * c), k1 = Math.sqrt(a * a / (rx * rx) + b * b / (ry * ry) + c * c / (rz * rz));
  return k1 < 1e-9 ? -Math.min(rx, ry, rz) : k0 * (k0 - 1) / k1;
};
/** An egg turned about x, y and z (radians) round its own middle. */
export const turnedEgg = (cx, cy, cz, rx, ry, rz, ax = 0, ay = 0, az = 0) => {
  const m = spin(ax, ay, az);
  return (x, y, z) => { x -= cx; y -= cy; z -= cz; return egg(m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z, rx, ry, rz); };
};
export const spin = (ax, ay, az) => {
  const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), cz = Math.cos(az), sz = Math.sin(az);
  // Column vectors of Rz * Ry * Rx, row by row.
  return [cy * cz, sx * sy * cz - cx * sz, cx * sy * cz + sx * sz, cy * sz, sx * sy * sz + cx * cz, cx * sy * sz - sx * cz, -sy, sx * cy, cx * cy];
};
/** A limb from a to b, as thick as `ra` at one end and `rb` at the other. */
export const bone = (x, y, z, ax, ay, az, bx, by, bz, ra, rb) => {
  const px = x - ax, py = y - ay, pz = z - az, dx = bx - ax, dy = by - ay, dz = bz - az, t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz), 0, 1);
  const qx = px - dx * t, qy = py - dy * t, qz = pz - dz * t; return Math.sqrt(qx * qx + qy * qy + qz * qz) - (ra + (rb - ra) * t);
};
/** A smooth curve through points, each `[x, y, z, radius]`. */
export function tube(points, fine = 6) {
  const q = [], n = points.length;
  for (let i = 0; i < n - 1; i++) {
    const a = points[Math.max(0, i - 1)], b = points[i], c = points[i + 1], d = points[Math.min(n - 1, i + 2)];
    for (let j = 0; j < fine; j++) { const t = j / fine; q.push(b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); }
  }
  q.push(points[n - 1]);
  const mid = [0, 1, 2].map(k => q.reduce((s, p) => s + p[k], 0) / q.length), far = Math.max(...q.map(p => Math.hypot(p[0] - mid[0], p[1] - mid[1], p[2] - mid[2]) + p[3])), flat = new Float64Array(q.flat());
  const f = (x, y, z) => {
    const away = Math.sqrt((x - mid[0]) ** 2 + (y - mid[1]) ** 2 + (z - mid[2]) ** 2) - far; if (away > 40) return away;
    let best = 1e9;
    for (let i = 0; i + 7 < flat.length; i += 4) { const d = bone(x, y, z, flat[i], flat[i + 1], flat[i + 2], flat[i + 4], flat[i + 5], flat[i + 6], flat[i + 3], flat[i + 7]); if (d < best) best = d; }
    return best;
  };
  f.points = q; return f;
}
/** Smooth values between a few given ones: `[[at, a, b, ...], ...]`, without overshooting. */
export function table(rows) {
  const n = rows.length, w = rows[0].length - 1, slopes = [];
  for (let k = 1; k <= w; k++) {
    const d = [], m = new Array(n);
    for (let i = 0; i < n - 1; i++) d.push((rows[i + 1][k] - rows[i][k]) / (rows[i + 1][0] - rows[i][0]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
    slopes.push(m);
  }
  const up = rows[0][0] < rows[n - 1][0];
  return (at, out = new Array(w)) => {
    if (up ? at <= rows[0][0] : at >= rows[0][0]) { for (let k = 0; k < w; k++) out[k] = rows[0][k + 1]; return out; }
    if (up ? at >= rows[n - 1][0] : at <= rows[n - 1][0]) { for (let k = 0; k < w; k++) out[k] = rows[n - 1][k + 1]; return out; }
    let i = 0; while (up ? at > rows[i + 1][0] : at < rows[i + 1][0]) i++;
    const h = rows[i + 1][0] - rows[i][0], t = (at - rows[i][0]) / h, t2 = t * t, t3 = t2 * t;
    for (let k = 0; k < w; k++) out[k] = (2 * t3 - 3 * t2 + 1) * rows[i][k + 1] + (t3 - 2 * t2 + t) * h * slopes[k][i] + (3 * t2 - 2 * t3) * rows[i + 1][k + 1] + (t3 - t2) * h * slopes[k][i + 1];
    return out;
  };
}
/** How far a point in the plane is outside a rounded outline: `w` to the sides, `f` to the front, `b` to the back. `n` above 2 squares it off. */
export function oval(x, z, w, f, b, n) {
  const d = z > 0 ? f : b, u = Math.abs(x) / w, v = Math.abs(z) / d;
  if (u < 1e-6 && v < 1e-6) return -Math.min(w, d);
  const un = Math.pow(u, n), vn = Math.pow(v, n), s = Math.pow(un + vn, 1 / n), g = Math.pow(un + vn, 1 / n - 1), gx = g * (u ? un / u : 0) / w, gz = g * (v ? vn / v : 0) / d;
  return s * (s - 1) / Math.max(1e-9, Math.sqrt(gx * gx + gz * gz) * s);
}
/** Repeatable speckle, and a smooth version of it. */
export const speck = (x, y, z) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647 ^ 0x5bd1e995); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967295; };
export const cloud = (x, y, z) => {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = x - i, v = y - j, w = z - k, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), c = w * w * (3 - 2 * w), at = (p, q, r) => speck(i + p, j + q, k + r);
  return mix(mix(mix(at(0, 0, 0), at(1, 0, 0), a), mix(at(0, 1, 0), at(1, 1, 0), a), b), mix(mix(at(0, 0, 1), at(1, 0, 1), a), mix(at(0, 1, 1), at(1, 1, 1), a), b), c);
};
