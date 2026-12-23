// The desert: a periodic 4 km tile of wind-sculpted dunes, so the sand never ends.
// Pure maths, no rendering: the flight model, the course and the shaders all read the same height field.
export const PERIOD = 4096;
export const SEA = Math.PI * 2;

// Wind blows along whole-number wave vectors so every dune train tiles.
const K1 = [11, 3], K2 = [23, -4], K3 = [61, 23];
const L1 = PERIOD / Math.hypot(...K1), L2 = PERIOD / Math.hypot(...K2), L3 = PERIOD / Math.hypot(...K3);
const wl = Math.hypot(...K1);
export const WIND = { x: K1[0] / wl, z: K1[1] / wl };

// Low late-afternoon sun on the windward side: ramps glow, slip faces fall into shade.
const SUN_EL = 17 * Math.PI / 180, SUN_AZ = 160 * Math.PI / 180;
export const SUN = { x: Math.cos(SUN_EL) * Math.cos(SUN_AZ), y: Math.sin(SUN_EL), z: Math.cos(SUN_EL) * Math.sin(SUN_AZ) };

export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export function random(seed) {
  let a = seed >>> 0;
  return () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// Gradient noise on a lattice of `cells` per period.
const perm = new Uint8Array(1024), gx = new Float32Array(256), gz = new Float32Array(256);
{ const r = random(20), p = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 1024; i++) perm[i] = p[i & 255];
  for (let i = 0; i < 256; i++) { gx[i] = Math.cos(i / 256 * SEA); gz[i] = Math.sin(i / 256 * SEA); } }
export function noise(x, z, cells, seed) {
  const s = cells / PERIOD; let u = x * s, v = z * s;
  const iu = Math.floor(u), iv = Math.floor(v); u -= iu; v -= iv;
  const x0 = ((iu % cells) + cells) % cells, z0 = ((iv % cells) + cells) % cells;
  const x1 = x0 + 1 === cells ? 0 : x0 + 1, z1 = z0 + 1 === cells ? 0 : z0 + 1;
  const a = perm[(z0 + seed) & 255] , b = perm[(z1 + seed) & 255];
  const g00 = perm[(x0 & 255) + a], g10 = perm[(x1 & 255) + a], g01 = perm[(x0 & 255) + b], g11 = perm[(x1 & 255) + b];
  const fu = u * u * u * (u * (u * 6 - 15) + 10), fv = v * v * v * (v * (v * 6 - 15) + 10);
  const n00 = gx[g00] * u + gz[g00] * v, n10 = gx[g10] * (u - 1) + gz[g10] * v;
  const n01 = gx[g01] * u + gz[g01] * (v - 1), n11 = gx[g11] * (u - 1) + gz[g11] * (v - 1);
  const p = n00 + (n10 - n00) * fu, q = n01 + (n11 - n01) * fu;
  return (p + (q - p) * fv) * 1.5;
}

// One dune: a long windward ramp that flattens at the brink, then a slip face at the angle of repose.
const REPOSE = 0.6;
let onLee = 0, along = 0;
function dune(phase, height, length) {
  const t = phase - Math.floor(phase), lee = clamp(height / (REPOSE * length), 0.05, 0.34), ramp = 1 - lee;
  if (t < ramp) { const s = t / ramp; onLee = 0; along = s; return height * (s * s * (3 - 2 * s) * 0.72 + s * 0.28); }
  const s = (t - ramp) / lee; onLee = 1; along = s;
  return height * (s < 0.86 ? 1 - s * 1.075 : (1 - s) * (1 - s) * 3.846);
}

// Flat pans: where the flight begins and the oasis it ends at. Filled in by the course.
export const pans = [];
const wrap = d => d - PERIOD * Math.round(d / PERIOD);

export function duneHeight(x, z) {
  const broad = noise(x, z, 8, 3), mid = noise(x, z, 21, 40), base = noise(x, z, 3, 91);
  const size = noise(x, z, 7, 17);
  const A = 15 + 40 * smooth(-0.55, 0.65, size);
  // Winding crests stretch and squeeze the wavelength, so measure it here to keep slip faces at repose.
  const ahead = noise(x + WIND.x * 24, z + WIND.z * 24, 8, 3), local = 1 / Math.max(1 / 620, 1 / L1 + (ahead - broad) * 0.5 / 24);
  const main = dune((K1[0] * x + K1[1] * z) / PERIOD + broad * 0.5 + mid * 0.05, A * clamp(local / 230, 0.45, 1), local);
  const calm = onLee ? 0 : Math.pow(Math.sin(Math.PI * Math.min(1, along * 1.02 + 0.001) * 0.985), 0.8);
  let h = main + base * 15 + 12;
  if (calm > 0.001) {
    const m2 = noise(x, z, 30, 7);
    const s = dune((K2[0] * x + K2[1] * z) / PERIOD + mid * 0.22 + broad * 0.2, 10 * smooth(-0.5, 0.6, m2), L2);
    const c2 = onLee ? 0 : Math.sin(Math.PI * along);
    h += s * calm;
    h += dune((K3[0] * x + K3[1] * z) / PERIOD + m2 * 0.45, 1.7 * smooth(-0.3, 0.5, mid), L3) * calm * c2;
  }
  h += noise(x, z, 110, 77) * 0.5;
  for (const p of pans) {
    const dx = wrap(x - p.x), dz = wrap(z - p.z), d2 = dx * dx + dz * dz;
    if (d2 < p.outer * p.outer) { const k = smooth(p.inner, p.outer, Math.sqrt(d2)); h = lerp(p.y + noise(x, z, 110, 77) * 0.35 + (p.dish ? p.dish(dx, dz) : 0), h, k); }
  }
  return h;
}

// Samples the dunes on a grid. Work is sliced so a loading bar can move.
export async function buildTerrain(res, onProgress = () => {}) {
  const cell = PERIOD / res, H = new Float32Array(res * res);
  const pause = () => new Promise(r => setTimeout(r));
  let last = performance.now();
  for (let j = 0; j < res; j++) {
    for (let i = 0; i < res; i++) H[j * res + i] = duneHeight(i * cell, j * cell);
    if (performance.now() - last > 40) { onProgress(j / res * 0.7); await pause(); last = performance.now(); }
  }
  // Take the staircase off the knife edges: a crest is only as sharp as the grid that carries it.
  const row = new Float32Array(res);
  for (let j = 0; j < res; j++) { const o = j * res; for (let i = 0; i < res; i++) row[i] = (H[o + (i + res - 1) % res] + 2 * H[o + i] + H[o + (i + 1) % res]) * 0.25; H.set(row, o); }
  for (let i = 0; i < res; i++) { for (let j = 0; j < res; j++) row[j] = (H[((j + res - 1) % res) * res + i] + 2 * H[j * res + i] + H[((j + 1) % res) * res + i]) * 0.25; for (let j = 0; j < res; j++) H[j * res + i] = row[j]; }
  const t = { res, cell, H };
  t.height = (x, z) => {
    let u = x / cell, v = z / cell; const iu = Math.floor(u), iv = Math.floor(v); u -= iu; v -= iv;
    const x0 = ((iu % res) + res) % res, z0 = ((iv % res) + res) % res, x1 = x0 + 1 === res ? 0 : x0 + 1, z1 = (z0 + 1 === res ? 0 : z0 + 1) * res, a = z0 * res;
    const p = H[a + x0] + (H[a + x1] - H[a + x0]) * u, q = H[z1 + x0] + (H[z1 + x1] - H[z1 + x0]) * u;
    return p + (q - p) * v;
  };
  t.slope = (x, z, r = 2, out = {}) => { out.x = (t.height(x + r, z) - t.height(x - r, z)) / (2 * r); out.z = (t.height(x, z + r) - t.height(x, z - r)) / (2 * r); return out; };

  // Shadow ceiling: anything lower than this at a point is shaded by a dune towards the sun.
  // Swept column by column away from the sun, a little over once around the tile so it wraps.
  const S = new Float32Array(res * res).fill(-1e3);
  const step = SUN.x < 0 ? 1 : -1, shift = SUN.z / Math.abs(SUN.x), drop = cell * Math.hypot(1, shift) * SUN.y / Math.hypot(SUN.x, SUN.z);
  for (let n = 0, i = step > 0 ? 0 : res - 1; n < res * 1.4; n++, i = (i + step + res) % res) {
    const from = (i - step + res) % res;
    for (let j = 0; j < res; j++) {
      let u = j + shift; const iu = Math.floor(u); u -= iu; const a = (((iu % res) + res) % res) * res + from, b = (((iu + 1) % res + res) % res) * res + from;
      S[j * res + i] = Math.max(H[a] + (H[b] - H[a]) * u, S[a] + (S[b] - S[a]) * u) - drop;
    }
  }
  t.S = S;
  t.shade = (x, z) => S[(((Math.round(z / cell) % res) + res) % res) * res + ((Math.round(x / cell) % res) + res) % res];
  onProgress(0.78); await pause();
  return t;
}
