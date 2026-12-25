/** Small sounds of the drowned quarter after dark, worked out sample by sample: the chapel bell, bats in the louvres, wind across the tower, claws behind a board, an owl a long way off. Each returns mono samples at rate n. */
import { rng } from './layout.js';
const TAU = Math.PI * 2, bell = (t, at, w) => Math.exp(-(((t - at) / w) ** 2));
/** A resonator: noise in, something near a note out. */
const ring = (n, q) => { let a = 0, b = 0; return (x, f) => { const r = Math.exp(-Math.PI * f / q / n), y = x * (1 - r) + 2 * r * Math.cos(TAU * f / n) * a - r * r * b; b = a; a = y; return y; }; };
const level = (o, peak) => { let m = 0; for (const v of o) m = Math.max(m, Math.abs(v)); for (let i = 0; i < o.length; i++) o[i] *= peak / (m || 1); return o; };

export const EERIE = {
  /** Partials tuned the way a founder tunes them; each one a rotating pair, so nine seconds cost next to nothing. */
  toll(n) {
    const o = new Float32Array(n * 9), r = rng(9), F = 233, P = [[0.5, 0.55, 7.5], [1, 0.75, 4.6], [1.003, 0.35, 4.1], [1.19, 0.62, 3.4], [1.194, 0.25, 3.0], [1.5, 0.22, 2.2], [2, 0.80, 2.1], [2.008, 0.30, 1.9], [2.52, 0.24, 1.2], [2.66, 0.20, 1.0], [3.01, 0.34, 0.9], [4.17, 0.22, 0.55], [5.43, 0.15, 0.35], [6.79, 0.10, 0.22], [8.2, 0.06, 0.14]];
    for (const [k, g, t] of P) { const w = TAU * F * k / n, d = Math.exp(-2.2 / t / n), c = Math.cos(w) * d, s = Math.sin(w) * d, end = Math.min(o.length, t * 4.2 * n | 0); let x = g * Math.cos(k * 5), y = g * Math.sin(k * 5); for (let i = 0; i < end; i++) { o[i] += y; const q = x * c - y * s; y = x * s + y * c; x = q; } }
    for (let i = 0; i < o.length; i++) { const t = i / n; o[i] = (o[i] * Math.min(1, t / 0.003) + (t < 0.05 ? 0.5 * (r() * 2 - 1) * Math.exp(-t / 0.006) : 0)) * 0.22 * Math.min(1, (9 - t) / 0.5); } return o;
  },
  /** Bats squabbling at the roost: runs of falling chirps, each a hundredth of a second or two, never evenly spaced. */
  bat(n, k) {
    const r = rng(71 + k * 13), o = new Float32Array(n * 1.5 | 0); let t = 0.02;
    for (let run = 0; run < 2 + (k & 1); run++) { const top = 7600 + r() * 2200, m = 4 + (r() * 5 | 0), gap = 0.040 + r() * 0.035; for (let c = 0; c < m && t < 1.35; c++) { const len = 0.012 + r() * 0.016, a = top * (0.92 + r() * 0.16), z = a * (0.46 + r() * 0.12), g = (0.45 + 0.55 * r()) * Math.sin(Math.PI * (c + 0.7) / (m + 0.4)), i0 = t * n | 0, N = len * n | 0; let p = 0; for (let i = 0; i < N && i0 + i < o.length; i++) { const u = i / N, f = a * (z / a) ** (u ** 0.8) * (1 + 0.03 * Math.sin(u * 19)), e = Math.sin(Math.PI * u ** 0.6) ** 1.5; p += TAU * f / n; o[i0 + i] += g * e * (Math.sin(p) + 0.28 * Math.sin(p * 0.5)); } t += gap * (0.7 + r() * 0.7); } t += 0.10 + r() * 0.22; }
    return level(o, 0.5);
  },
  /** One going over: skin wings, a dozen beats a second, louder as it passes. */
  wing(n, k) {
    const r = rng(311 + k * 7), T = 1.5, o = new Float32Array(n * T | 0), A = ring(n, 1.6), B = ring(n, 2.2), rate = 11.5 + k * 1.4; let ph = 0;
    for (let i = 0; i < o.length; i++) { const t = i / n, near = bell(t, 0.72, 0.36); ph += rate * (1 + 0.07 * Math.sin(t * 5 + k)) / n; const u = ph % 1, down = u < 0.42 ? Math.sin(Math.PI * u / 0.42) ** 2.4 : 0, up = u > 0.55 && u < 0.85 ? 0.35 * Math.sin(Math.PI * (u - 0.55) / 0.30) ** 2 : 0, x = r() * 2 - 1; o[i] = near * (down + up) * (A(x, 240 + 160 * near) * 1.0 + B(x, 760 + 260 * down) * 0.45); }
    return level(o, 0.5);
  },
  /** Wind finding a note in the louvres: rises, wavers, thinks better of it. */
  moan(n) {
    const r = rng(907), T = 7.5, o = new Float32Array(n * T | 0), A = ring(n, 60), B = ring(n, 48), C = ring(n, 40);
    for (let i = 0; i < o.length; i++) { const t = i / n, f = 164 + 34 * bell(t, 3.1, 1.5) - 14 * bell(t, 5.6, 1.1) + 1.6 * Math.sin(t * 3.1), e = Math.sin(Math.PI * Math.min(1, t / T)) ** 1.6 * (0.8 + 0.2 * Math.sin(t * 1.9 + 1)), x = r() * 2 - 1; o[i] = e * (A(x, f) + 0.40 * B(x, f * 2.01) + 0.16 * C(x, f * 3.03)); }
    return level(o, 0.5);
  },
  /** Something small with claws, busy behind a board. */
  claw(n, k) {
    const r = rng(523 + k * 5), o = new Float32Array(n * 1.3 | 0), A = ring(n, 5), B = ring(n, 7); let t = 0.03;
    for (let s = 0; s < 4 + k && t < 1.1; s++) { const len = 0.07 + r() * 0.06, m = 5 + (r() * 5 | 0); for (let c = 0; c < m; c++) { const i0 = (t + len * (c + r() * 0.5) / m) * n | 0, g = (0.4 + 0.6 * r()) * (1 - 0.5 * c / m); for (let i = 0; i < 0.006 * n && i0 + i < o.length; i++) o[i0 + i] += g * (r() * 2 - 1) * Math.exp(-i / n / 0.0014); } t += len + 0.05 + r() * 0.13; }
    for (let i = 0; i < o.length; i++) o[i] = A(o[i], 1500) + 0.7 * B(o[i], 2900); return level(o, 0.5);
  },
  /** A tawny owl across the water: one long, a wait, then the shaking one. */
  owl(n) {
    const o = new Float32Array(n * 4.2 | 0), hoo = (t0, len, f, g, shake) => { let p = 0; const N = len * n | 0, i0 = t0 * n | 0; for (let i = 0; i < N; i++) { const u = i / N, t = i / n; p += TAU * f * (0.955 + 0.045 * Math.sin(Math.PI * Math.min(1, u * 1.25)) - 0.03 * u) / n; const e = Math.min(1, t / 0.07) * Math.min(1, (len - t) / 0.16) * (1 - shake * (0.5 + 0.5 * Math.sin(t * TAU * 14)) * Math.max(0, 1 - u * 1.3)); o[i0 + i] += g * e * (Math.sin(p) + 0.10 * Math.sin(2 * p) + 0.04 * Math.sin(3 * p)); } };
    hoo(0.05, 0.62, 806, 0.8, 0); hoo(2.0, 0.13, 770, 0.35, 0); hoo(2.42, 1.35, 812, 1, 0.75); return level(o, 0.5);
  },
};
