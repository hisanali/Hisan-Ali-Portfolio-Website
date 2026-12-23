// The survey area: reef flat, coral arch, canyon, wreck basin and trench. One height function feeds the picture and the collisions.
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export function random(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const P = new Float32Array(65536); { const r = random(7); for (let i = 0; i < 65536; i++) P[i] = r() * 2 - 1; }
export function noise(x, z) { const i = Math.floor(x), j = Math.floor(z); let u = x - i, v = z - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const a = (i & 255) + ((j & 255) << 8), b = ((i + 1) & 255) + ((j & 255) << 8), c = (i & 255) + (((j + 1) & 255) << 8), d = ((i + 1) & 255) + (((j + 1) & 255) << 8); return (P[a] * (1 - u) + P[b] * u) * (1 - v) + (P[c] * (1 - u) + P[d] * u) * v; }
export const fbm = (x, z, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * noise(x, z); a *= 0.5; const t = x * 1.6 - z * 1.2 + 17.3; z = x * 1.2 + z * 1.6 + 9.1; x = t; } return s; };

export const X0 = -168, X1 = 168, Z0 = -552, Z1 = 96, ARCH = { x: 6, z: -92, r: 9.5, tube: 2.7, y: -13 };
export const WRECK = { x: 8, z: -342, y: -52 }, LIFT = { x: -34, z: -286, y: -9 }, GARDEN = { x: -6, z: -468, y: -104 }, START = { x: 0, y: -8, z: 26 };
export const SUN = (() => { const v = [0.36, 0.83, -0.42], l = Math.hypot(...v); return v.map(a => a / l); })();
export const pathX = z => z > -92 ? 6 * smooth(20, -92, z) + 4 * Math.sin(z * 0.05) * smooth(20, -20, z) * smooth(-92, -60, z) : canyonX(z);
export const canyonX = z => 6 + 25 * Math.sin((-100 - z) * 0.0165) * smooth(-100, -140, z);

const MOUNDS = [[-15, 6, 7, 5], [15, -3, 8, 6.4], [-13, -25, 6, 4.2], [18, -34, 9, 6], [-20, -52, 10, 7.6], [15, -62, 6, 4.6], [-9, -70, 4.6, 3], [32, 14, 11, 8], [-36, -8, 12, 8.6], [-42, 30, 11, 7], [40, -30, 13, 8.5]];
function shape(x, z) {
  const n1 = fbm(x * 0.028, z * 0.028), n2 = fbm(x * 0.09 + 40, z * 0.09), d = Math.abs(x - pathX(z)), wide = noise(x * 0.05 + 9, z * 0.05);
  let h = -13.4 + n2 * 1.1 + n1 * 0.9 + smooth(11, 30, d + wide * 8) * (4.6 + n1 * 5.5) + smooth(50, 120, z) * -4 - smooth(100, 165, Math.abs(x)) * 5;
  for (const [mx, mz, r, up] of MOUNDS) { const e = Math.hypot(x - mx, z - mz) / r + n2 * 0.5; if (e < 1.25) h += up * Math.pow(1 - smooth(0.25, 1.25, e), 1.1); }
  // A long reef wall with one doorway.
  const wall = 1 - smooth(3.5, 11, Math.abs(z - ARCH.z + noise(x * 0.07, 3) * 5) + n2 * 3); h = lerp(h, -3.6 + n2 * 2.6 + noise(x * 0.12, 5) * 1.4, wall * smooth(6.4, 11.5, Math.abs(x - ARCH.x) + n2 * 1.6));
  const past = smooth(-104, -130, z); h = lerp(h, -15.5 + n1 * 6 + n2 * 2.4, past);
  // Canyon, basin and trench share one set of walls.
  const half = lerp(9, 14, smooth(-104, -170, z)) + noise(z * 0.045, 2) * 4.5, rough = fbm(x * 0.055 + 5, z * 0.055, 3) * 9;
  let cut = smooth(-98, -114, z) * smooth(-352, -330, z) * (1 - smooth(half, half + 12, Math.abs(x - canyonX(z)) + rough));
  const basin = 1 - smooth(40, 58, Math.hypot(x - 6, (z + 345) * 0.95) + rough * 1.3), trench = smooth(-376, -396, z) * (1 - smooth(34, 62, Math.abs(x + 6) + rough * 1.5)) * (1 - smooth(-512, -545, z + rough));
  cut = Math.max(cut, basin, trench); cut = clamp(cut + Math.sin(cut * 19) * 0.022 * (1 - cut) * cut * 4, 0, 1);
  const floor = lerp(-15, -51.5, smooth(-104, -292, z)) - smooth(-384, -446, z) * 53 + n2 * 1.8 + n1 * 1.5; return lerp(h, Math.min(h, floor), cut);
}

export function buildWorld(cell) {
  const nx = Math.round((X1 - X0) / cell) + 1, nz = Math.round((Z1 - Z0) / cell) + 1, H = new Float32Array(nx * nz);
  for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) H[k] = shape(X0 + i * cell, Z0 + j * cell);
  const height = (x, z) => { let u = clamp((x - X0) / cell, 0, nx - 1.001), v = clamp((z - Z0) / cell, 0, nz - 1.001); const i = u | 0, j = v | 0, k = j * nx + i; u -= i; v -= j; return (H[k] * (1 - u) + H[k + 1] * u) * (1 - v) + (H[k + nx] * (1 - u) + H[k + nx + 1] * u) * v; };
  const slope = (x, z, e = 1.2) => [(height(x + e, z) - height(x - e, z)) / (2 * e), (height(x, z + e) - height(x, z - e)) / (2 * e)];
  // Baked light: how high the shade reaches above each spot, and how much open water it sees.
  const light = new Float32Array(nx * nz * 4), sh = Math.hypot(SUN[0], SUN[2]), sx = SUN[0] / sh, sz = SUN[2] / sh, tan = SUN[1] / sh;
  for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++, k++) {
    const x = X0 + i * cell, z = Z0 + j * cell, h = H[k]; let top = -200, open = 0;
    for (let s = 2.5; s < 34; s *= 1.3) top = Math.max(top, height(x + sx * s, z + sz * s) - s * tan);
    for (let a = 0; a < 6; a++) { let t = 0; const c = Math.cos(a * 1.047), q = Math.sin(a * 1.047); for (const s of [3, 8, 19]) t = Math.max(t, (height(x + c * s, z + q * s) - h) / s); open += 1 / Math.sqrt(1 + t * t); }
    light[k * 4] = top; light[k * 4 + 1] = open / 6; light[k * 4 + 2] = h; light[k * 4 + 3] = 1;
  }
  // Rocks, the arch and the wreck are spheres in a coarse grid.
  const cells = new Map(), key = (a, b) => (a + 512) * 2048 + b + 1024, balls = [];
  function solid(x, y, z, r) { const s = { x, y, z, r }; balls.push(s); for (let a = Math.floor((x - r - 3) / 8); a <= Math.floor((x + r + 3) / 8); a++) for (let b = Math.floor((z - r - 3) / 8); b <= Math.floor((z + r + 3) / 8); b++) { const k = key(a, b); cells.has(k) ? cells.get(k).push(s) : cells.set(k, [s]); } return s; }
  function unsolid(s) { for (const list of cells.values()) { const i = list.indexOf(s); if (i >= 0) list.splice(i, 1); } }
  const out = { d: 0, nx: 0, ny: 1, nz: 0 };
  function probe(x, y, z) {
    const h = height(x, z); let d = 99; out.nx = 0; out.ny = 1; out.nz = 0;
    if (y - h < 14) { const [a, b] = slope(x, z), l = 1 / Math.sqrt(1 + a * a + b * b); d = (y - h) * l; out.nx = -a * l; out.ny = l; out.nz = -b * l; }
    const list = cells.get(key(Math.floor(x / 8), Math.floor(z / 8))); if (list) for (const s of list) { const ax = x - s.x, ay = y - s.y, az = z - s.z, l = Math.hypot(ax, ay, az), e = l - s.r; if (e < d) { d = e; const q = 1 / Math.max(l, 0.01); out.nx = ax * q; out.ny = ay * q; out.nz = az * q; } }
    out.d = d; return out;
  }
  const current = (x, y, z, t, power, to) => { const g = 0.75 + 0.25 * Math.sin(t * 0.31 + z * 0.02); to.x = power * g * (0.55 * Math.sin(z * 0.021 + t * 0.05) + 0.25); to.z = power * g * (0.5 + 0.35 * Math.sin(x * 0.03 + 1)); to.y = power * 0.1 * Math.sin(t * 0.4 + x * 0.05); return to; };
  return { cell, nx, nz, H, light, height, slope, solid, unsolid, probe, balls, current };
}
