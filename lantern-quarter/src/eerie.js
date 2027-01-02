/** Small sounds of the drowned quarter after dark, worked out sample by sample: the chapel bell, bats in the louvres, wind across the tower, claws behind a board, an owl a long way off. Each returns mono samples at rate n. */
import { rng } from './layout.js';
const TAU = Math.PI * 2, bell = (t, at, w) => Math.exp(-(((t - at) / w) ** 2));
/** A resonator: noise in, something near a note out. */
const ring = (n, q) => { let a = 0, b = 0; return (x, f) => { const r = Math.exp(-Math.PI * f / q / n), y = x * (1 - r) + 2 * r * Math.cos(TAU * f / n) * a - r * r * b; b = a; a = y; return y; }; };
const level = (o, peak) => { let m = 0; for (const v of o) m = Math.max(m, Math.abs(v)); for (let i = 0; i < o.length; i++) o[i] *= peak / (m || 1); return o; };

/** A handful of water out of the stream recording, played slow, shaped by e(t) and as dull as f(t): the smoothest stretch of it, with no drop falling in the middle. */
const slosh = (n, buf, T, speed, skip, e, f) => {
  const s = buf.water.getChannelData(0), N = n * T | 0, k = speed * buf.water.sampleRate / n, L = N * k | 0, from = s.length * 0.03 | 0, room = s.length * 0.9 - L - from, o = new Float32Array(N), l = []; for (let i = 0; i < 40; i++) { const a = from + room * i / 40 | 0; let m = 0; for (let j = 0; j < L; j += 7) m = Math.max(m, Math.abs(s[a + j])); l.push([m, a]); }
  const a = l.sort((p, q) => p[0] - q[0])[skip][1]; let x = 0, y = 0, w = 0, z = 0; for (let i = 0; i < N; i++) { const p = i * k, j = p | 0, t = i / n, c = 1 - Math.exp(-TAU * f(t) / n), v = s[a + j] + (s[a + j + 1] - s[a + j]) * (p - j); x += (v - x) * c; y += (x - y) * c; w += (y - w) * c; z += (w - z) * TAU * 90 / n; o[i] = (w - z) * e(t); } return level(o, 1);
};
/** Air shut in under a plank and let go: a few round notes, each rising as it leaves. */
const bubbles = (n, o, r, t0, len, count, g) => { for (let b = 0; b < count; b++) { const i0 = (t0 + len * r()) * n | 0, f = 260 + 380 * r() * r(), d = 0.016 + 0.016 * r(), v = g * (0.4 + 0.6 * r()); let p = 0; for (let i = 0; i < d * 7 * n && i0 + i < o.length; i++) { const t = i / n; p += TAU * f * (1 + 2.2 * t) / n; o[i0 + i] += v * Math.sin(p) * Math.min(1, t / 0.005) * Math.exp(-t / d) * Math.min(1, (o.length - i0 - i) / (0.02 * n)); } } };

/** One firing of a small old engine, added in at i0 and carried round the end: a soft thump, and a puff out of the pipe. */
const firing = (n, o, r, i0, g) => { const N = o.length, f0 = 84 + 7 * r(), q = ring(n, 1.5), q2 = ring(n, 2.2); let p = 0, z = 0; for (let i = 0; i < 0.17 * n; i++) { const t = i / n, e = Math.min(1, t / 0.006); p += TAU * (44 + f0 * Math.exp(-t / 0.022)) / n; const w = r() * 2 - 1; z += (w - z) * 0.10; o[(i0 + i) % N] += g * (0.62 * Math.sin(p) * e * Math.exp(-t / 0.036) + (q(z, 265 - 500 * t) * 5.2 + q2(z, 610) * 1.1) * Math.min(1, t / 0.010) * Math.exp(-t / 0.040)) * Math.min(1, (0.17 - t) / 0.03); } };

export const EERIE = {
  /** The motor car standing in gear, four seconds of it that join end to end: one firing after another, no two alike, and the tappets behind. */
  motor(n) {
    const r = rng(4211), N = 4 * n, o = new Float32Array(N), F = 21, tap = ring(n, 5); for (let j = 0; j < F; j++) firing(n, o, r, ((j + 0.10 * (r() - 0.5)) / F * N + N) % N | 0, (j % 7 === 4 ? 0.62 : 0.86) + 0.20 * r()); const c = new Float32Array(N); for (let j = 0; j < F * 2; j++) { const i0 = (j + 0.32) / (F * 2) * N | 0, g = 0.016 * (0.6 + 0.6 * r()); for (let i = 0; i < 0.02 * n; i++) c[(i0 + i) % N] += g * tap((i < 0.002 * n ? r() * 2 - 1 : 0) * 6, 1500); }
    let x = 0, y = 0; for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) { x += (o[i] + c[i] - x) * 0.30; y += (x - y) * 0.42; if (k) c[i] = y; } level(c, 0.6); const out = new Float32Array(N + 0.3 * n | 0); for (let i = 0; i < out.length; i++) out[i] = c[i % N]; return out;
  },
  /** It fires once and stops. */
  chug(n) { const r = rng(4409), o = new Float32Array(0.6 * n | 0); firing(n, o, r, 10, 1); firing(n, o, r, 0.21 * n | 0, 0.32); return level(o, 0.6); },
  /** One lap of slack water: it comes up the boards, turns over, and runs back. */
  lap(n, k, buf) {
    const r = rng(3301 + k * 13), T = 1.0 + 0.12 * k, up = 0.16 + 0.05 * r(), back = 0.48 + 0.10 * r(), e = t => (t < up ? Math.sin(t / up * Math.PI / 2) ** 2 : Math.exp(-(t - up) / 0.15)) + 0.38 * bell(t, back, 0.12), o = slosh(n, buf, T, 0.52 + 0.04 * k, k, t => e(t) * Math.min(1, (T - t) / 0.2), t => 260 + 620 * e(t)); bubbles(n, o, r, up * 0.7, 0.34, 3 + (r() * 3 | 0), 0.42); return level(o, 0.5);
  },
  /** The long oar drawn through it: a soft push that gathers and lets go, and a gulp behind the blade. */
  pull(n, k, buf) {
    const r = rng(3407 + k * 11), T = 1.5, e = t => Math.sin(Math.PI * Math.min(1, t / 1.25) ** 0.8) ** 1.5 + 0.12 * bell(t, 1.2, 0.12), o = slosh(n, buf, T, 0.62 + 0.05 * k, 6 + k, t => e(t) * Math.min(1, (T - t) / 0.15), t => 240 + 560 * e(t)); bubbles(n, o, r, 0.75, 0.45, 5, 0.40); return level(o, 0.5);
  },
  /** The wind that never stops down there: three notes of it, wandering, each swelling and dying in its own time. Twelve seconds that join on to themselves. */
  gale(n) {
    const T = 12, N = n * T | 0, X = n * 1.5 | 0, H = n * 0.1 | 0, r = rng(2203), w = new Float32Array(N + X), A = ring(n, 34), B = ring(n, 26), C = ring(n, 20), D = ring(n, 2.2), W = TAU / T; // all its changes come round again every T
    for (let i = 0; i < w.length; i++) { const t = i / n, x = r() * 2 - 1, g = 0.5 + 0.5 * Math.sin(W * t + 0.6) * (0.7 + 0.3 * Math.sin(3 * W * t)), h = 0.5 + 0.5 * Math.sin(2 * W * t + 2.4), k = 0.5 + 0.5 * Math.sin(3 * W * t + 4.4); w[i] = (0.35 + 0.9 * g * g) * A(x, 262 + 46 * g + 14 * Math.sin(5 * W * t)) + (0.15 + 0.85 * h * h) * 0.75 * B(x, 392 + 70 * h + 12 * Math.sin(7 * W * t + 1)) + k * k * k * 0.5 * C(x, 610 + 110 * k) + 0.16 * (0.5 + g) * D(x, 150); }
    const o = new Float32Array(N + H + 64); for (let i = 0; i < N; i++) { const u = i / X; o[i] = u < 1 ? w[i] * Math.sin(u * Math.PI / 2) + w[N + i] * Math.cos(u * Math.PI / 2) : w[i]; } for (let i = N; i < o.length; i++) o[i] = o[i - N]; return level(o, 0.5);
  },
  /** An old house shifting on its piles: wood that sticks and slips, slower and slower. */
  groan(n) {
    const r = rng(2309), T = 3.4, o = new Float32Array(n * T | 0), A = ring(n, 11), B = ring(n, 13), C = ring(n, 9); let ph = 0, hit = 0;
    for (let i = 0; i < o.length; i++) { const u = i / o.length, e = Math.sin(Math.PI * u ** 0.7) ** 1.2 * (0.72 + 0.28 * Math.sin(u * 21 + 2 * Math.sin(u * 9))), f = 34 + 38 * bell(u, 0.34, 0.2) + 9 * Math.sin(u * 17); ph += f / n * (1 + 0.10 * (r() - 0.5)); if (ph >= 1) { ph -= 1; hit = 0.6 + 0.4 * r(); } const x = hit * (0.8 + 0.4 * r()) + 0.015 * (r() * 2 - 1); hit *= 0.90; o[i] = e * (A(x, 172 + 40 * bell(u, 0.35, 0.25)) + 0.8 * B(x, 408 + 70 * bell(u, 0.4, 0.2)) + 0.35 * C(x, 930)); }
    return level(o, 0.5);
  },
  /** Somebody breathing close by: in through the mouth, a catch, and slowly out. */
  breath(n) {
    const r = rng(2411), T = 3.0, o = new Float32Array(n * T | 0), A = ring(n, 3), B = ring(n, 5), C = ring(n, 4); let s = 0;
    for (let i = 0; i < o.length; i++) { const t = i / n, a = t < 1.05 ? Math.sin(Math.PI * (t / 1.05) ** 1.5) ** 1.4 * 0.7 : 0, v = t > 1.25 ? ((t - 1.25) / 0.16 < 1 ? (t - 1.25) / 0.16 : Math.max(0, 1 - (t - 1.41) / 1.55) ** 1.5) : 0, rough = 1 + 0.25 * Math.sin(TAU * 27 * t) * v, x = r() * 2 - 1; s += (x - s) * 0.5; o[i] = a * (0.5 * A(s, 900 + 500 * t) + 0.6 * B(s, 2300 + 300 * t)) + v * rough * (A(s, 620 - 120 * (t - 1.25)) + 0.55 * B(s, 1450 - 180 * (t - 1.25)) + 0.2 * C(s, 2900)); }
    return level(o, 0.5);
  },
  /** A hand bell, cracked a little. */
  tink(n) { const o = new Float32Array(n * 3 | 0); for (const [f, g, d] of [[1046, 1, 1.0], [1052, 0.5, 0.9], [2230, 0.55, 0.5], [2874, 0.35, 0.35], [4310, 0.22, 0.18], [5640, 0.12, 0.1]]) for (let i = 0; i < o.length; i++) { const t = i / n; o[i] += g * Math.sin(TAU * f * t) * Math.exp(-t / d) * Math.min(1, t / 0.002) * Math.min(1, (3 - t) / 0.3); } return level(o, 0.5); },
  /** Something said under the breath: no voice in it, only air, shaped into syllables that never quite make a word. */
  hush(n, k) {
    const r = rng(1201 + k * 17), T = 2.4, o = new Float32Array(n * T | 0), A = ring(n, 7), B = ring(n, 9), C = ring(n, 5), S = []; let t = 0.05;
    while (t < T - 0.35) { const len = 0.09 + r() * 0.13; S.push({ t, len, f: 420 + r() * 480, g: 1250 + r() * 1150, s: r() < 0.34 ? 0.05 + r() * 0.06 : 0, v: 0.5 + r() * 0.5 }); t += len + (r() < 0.22 ? 0.16 + r() * 0.16 : 0.012 + r() * 0.03); }
    let q = 0, f = 600, g = 1700, e = 0, h = 0; for (let i = 0; i < o.length; i++) { const t = i / n; while (q < S.length - 1 && t > S[q].t + S[q].len) q++; const s = S[q], u = (t - s.t) / s.len, on = u > 0 && u < 1 ? s.v * Math.sin(Math.PI * Math.pow(u, 0.7)) : 0, hs = s.s && t > s.t - 0.01 && t < s.t + s.s ? 1 : 0; f += (s.f - f) * 40 / n; g += (s.g - g) * 40 / n; e += (on - e) * 180 / n; h += (hs - h) * 160 / n; const x = r() * 2 - 1; o[i] = e * (0.55 * A(x, f) + B(x, g) + 0.35 * C(x, 3100)) * 3 + h * 0.10 * (C(x, 6100) * 2 + x * 0.25); }
    return level(o, 0.5);
  },
  /** A light hammer on a copper nail in larch: a click of metal, and the plank answering under it. */
  tap(n, k) {
    const r = rng(1511 + k * 13), T = 0.30, o = new Float32Array(n * T | 0), A = ring(n, 9), B = ring(n, 7), C = ring(n, 5), F = 205 + k * 14;
    for (let i = 0; i < o.length; i++) { const t = i / n, x = (r() * 2 - 1) * Math.exp(-t / 0.0022); o[i] = (1.6 * A(x, F) + 1.1 * B(x, F * 2.42) + 0.8 * C(x, F * 4.9) + 0.18 * Math.sin(TAU * (2350 + 60 * k) * t) * Math.exp(-t / 0.016) + 0.07 * Math.sin(TAU * 3910 * t) * Math.exp(-t / 0.010) + 0.5 * x) * Math.min(1, (T - t) / 0.05); }
    return level(o, 0.5);
  },
  /** A plane taking one long shaving: it bites, hisses along, and runs out at the end of the cut. */
  shave(n, k) {
    const r = rng(1607 + k * 17), T = 0.86, o = new Float32Array(n * T | 0), A = ring(n, 2.4), B = ring(n, 3.2), C = ring(n, 5); let s = 0, g = 1;
    for (let i = 0; i < o.length; i++) { const u = i / o.length, e = Math.min(1, u / 0.07) * Math.min(1, (1 - u) / 0.12) * (0.72 + 0.28 * Math.sin(Math.PI * u)); if (i % 220 === 0) s = r(); g += (0.7 + 0.6 * s - g) * 0.004; const x = r() * 2 - 1; o[i] = e * g * (A(x, 1250 + 520 * u + 60 * k) + 0.75 * B(x, 2900 + 500 * u) + 0.35 * C(x, 420)); }
    return level(o, 0.5);
  },
  /** One stroke of a fine file on brass: it bites, sings up a little, and lets go. */
  rasp(n, k) {
    const r = rng(1409 + k * 11), T = 0.44, o = new Float32Array(n * T | 0), A = ring(n, 6), B = ring(n, 9), C = ring(n, 14); let ph = 0;
    for (let i = 0; i < o.length; i++) { const u = i / o.length, e = Math.min(1, u / 0.10) * Math.min(1, (1 - u) / 0.16) * (0.8 + 0.2 * Math.sin(u * 9)); ph += (330 + 90 * Math.sin(Math.PI * u)) / n; const tooth = 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * ph)), x = (r() * 2 - 1) * tooth; o[i] = e * (A(x, 2300 + 380 * u + k * 160) + 0.8 * B(x, 3900 + 500 * u) + 0.4 * C(x, 6400)); }
    return level(o, 0.5);
  },
  /** Partials tuned the way a founder tunes them; each one a rotating pair, so nine seconds cost next to nothing. */
  toll(n) {
    const o = new Float32Array(n * 9), r = rng(9), F = 233, P = [[0.5, 0.55, 7.5], [1, 0.75, 4.6], [1.003, 0.35, 4.1], [1.19, 0.62, 3.4], [1.194, 0.25, 3.0], [1.5, 0.22, 2.2], [2, 0.80, 2.1], [2.008, 0.30, 1.9], [2.52, 0.24, 1.2], [2.66, 0.20, 1.0], [3.01, 0.34, 0.9], [4.17, 0.22, 0.55], [5.43, 0.15, 0.35], [6.79, 0.10, 0.22], [8.2, 0.06, 0.14]];
    for (const [k, g, t] of P) { const w = TAU * F * k / n, d = Math.exp(-2.2 / t / n), c = Math.cos(w) * d, s = Math.sin(w) * d, end = Math.min(o.length, t * 4.2 * n | 0); let x = g * Math.cos(k * 5), y = g * Math.sin(k * 5); for (let i = 0; i < end; i++) { o[i] += y; const q = x * c - y * s; y = x * s + y * c; x = q; } }
    for (let i = 0; i < o.length; i++) { const t = i / n; o[i] = (o[i] * Math.min(1, t / 0.003) + (t < 0.05 ? 0.5 * (r() * 2 - 1) * Math.exp(-t / 0.006) : 0)) * 0.22 * Math.min(1, (9 - t) / 0.5); } return o;
  },
  /** Bats muttering at the roost: one short run of small falling chirps, kept low and round so that they never pierce. */
  bat(n, k) {
    const r = rng(71 + k * 13), o = new Float32Array(n * 1.5 | 0); let t = 0.02;
    for (let run = 0; run < 1 + (k & 1); run++) { const top = 3300 + r() * 700, m = 2 + (r() * 3 | 0), gap = 0.075 + r() * 0.05; for (let c = 0; c < m && t < 1.35; c++) { const len = 0.024 + r() * 0.016, a = top * (0.92 + r() * 0.16), z = a * (0.46 + r() * 0.12), g = (0.45 + 0.55 * r()) * Math.sin(Math.PI * (c + 0.7) / (m + 0.4)), i0 = t * n | 0, N = len * n | 0; let p = 0; for (let i = 0; i < N && i0 + i < o.length; i++) { const u = i / N, f = a * (z / a) ** (u ** 0.8) * (1 + 0.03 * Math.sin(u * 19)), e = Math.sin(Math.PI * u ** 0.6) ** 1.5; p += TAU * f / n; o[i0 + i] += g * e * e * (Math.sin(p) + 0.40 * Math.sin(p * 0.5)); } t += gap * (0.7 + r() * 0.7); } t += 0.10 + r() * 0.22; }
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
  /** One chirp of a field cricket: four quick strokes of one wing over the other, a clear small note. */
  cricket(n) {
    const o = new Float32Array(n * 0.17 | 0); for (let k = 0; k < 4; k++) { const i0 = (0.004 + k * 0.034) * n | 0, N = 0.021 * n | 0, g = [0.55, 0.85, 1, 0.9][k]; let p = 0; for (let i = 0; i < N; i++) { const u = i / N; p += TAU * (4420 - 190 * u) / n; o[i0 + i] += g * Math.sin(Math.PI * u) ** 1.4 * (Math.sin(p) + 0.05 * Math.sin(2 * p)); } } return level(o, 0.5);
  },
  /** A small frog in the paddy: one soft creaking croak, rising a little. */
  frog(n, k) {
    const len = [0.34, 0.26, 0.42][k], o = new Float32Array(n * (len + 0.08) | 0), f = [760, 905, 640][k]; for (let t0 = 0.01; t0 < len;) { const u = t0 / len, e = Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.10)) ** 0.8, i0 = t0 * n | 0, N = 0.030 * n | 0, h = f * (0.94 + 0.12 * u); for (let i = 0; i < N && i0 + i < o.length; i++) { const t = i / n, w = Math.min(1, t / 0.002) * Math.exp(-t / 0.0065); o[i0 + i] += e * w * (Math.sin(TAU * h * t) + 0.45 * Math.sin(TAU * h * 1.94 * t) + 0.16 * Math.sin(TAU * h * 3.1 * t)); } t0 += 1 / (52 + 16 * u + 3 * Math.sin(t0 * 71)); } return level(o, 0.5);
  },
  /** A dead twig under something's foot: one dry crack, a smaller after it. */
  twig(n, k) {
    const r = rng(1709 + k * 9), o = new Float32Array(n * 0.34 | 0), A = ring(n, 4), B = ring(n, 6); for (const [t0, g] of [[0.01, 1], [0.05 + 0.05 * r(), 0.45], [0.15 + 0.06 * r(), 0.2]]) { const i0 = t0 * n | 0; for (let i = 0; i < 0.02 * n && i0 + i < o.length; i++) o[i0 + i] += g * (r() * 2 - 1) * Math.exp(-i / n / 0.0022); } for (let i = 0; i < o.length; i++) o[i] = 0.8 * A(o[i], 1150 + 260 * k) + 0.6 * B(o[i], 2300 + 300 * k) + 0.12 * o[i]; return level(o, 0.5);
  },
  /** Dry leaves pushed aside, low down, by something that then stands still. */
  rustle(n, k) {
    const r = rng(1811 + k * 9), T = 1.1, o = new Float32Array(n * T | 0), A = ring(n, 1.4), B = ring(n, 2); for (let t = 0.05; t < 0.85;) { const i0 = t * n | 0, g = bell(t, 0.35 + 0.1 * k, 0.26) * (0.3 + 0.7 * r()), d = 0.002 + 0.006 * r(); for (let i = 0; i < d * 6 * n && i0 + i < o.length; i++) o[i0 + i] += g * (r() * 2 - 1) * Math.exp(-i / n / d); t += 0.006 + 0.026 * r(); } for (let i = 0; i < o.length; i++) o[i] = A(o[i], 2100) + 0.6 * B(o[i], 3900); return level(o, 0.5);
  },
  /** A boot on a dirt road: the heel's dull weight, then the grit under the sole as it rolls off. */
  earth(n, k) {
    const r = rng(1907 + k * 7), o = new Float32Array(n * 0.34 | 0), A = ring(n, 1.1), B = ring(n, 1.3), C = ring(n, 1.6), roll = 0.085 + 0.03 * r(), a = 0.8 + 0.4 * r(); let s = 0;
    for (let i = 0; i < o.length; i++) { const t = i / n, x = r() * 2 - 1; s += (x - s) * 0.08; const heel = Math.min(1, t / 0.004) * Math.exp(-t / 0.028), sole = 0.55 * bell(t, roll, 0.028); o[i] = A(s, 150 + 14 * k) * 7 * heel + B(s, 260) * 4 * sole + C(x * (r() < 0.05 + 0.10 * bell(t, roll, 0.04) ? 1 : 0.05), 1500 + 130 * k) * 1.1 * a * (0.5 * heel + bell(t, roll + 0.015, 0.045)); } return level(o, 0.5);
  },
  owl(n) {
    const o = new Float32Array(n * 4.2 | 0), hoo = (t0, len, f, g, shake) => { let p = 0; const N = len * n | 0, i0 = t0 * n | 0; for (let i = 0; i < N; i++) { const u = i / N, t = i / n; p += TAU * f * (0.955 + 0.045 * Math.sin(Math.PI * Math.min(1, u * 1.25)) - 0.03 * u) / n; const e = Math.min(1, t / 0.07) * Math.min(1, (len - t) / 0.16) * (1 - shake * (0.5 + 0.5 * Math.sin(t * TAU * 14)) * Math.max(0, 1 - u * 1.3)); o[i0 + i] += g * e * (Math.sin(p) + 0.10 * Math.sin(2 * p) + 0.04 * Math.sin(3 * p)); } };
    hoo(0.05, 0.62, 806, 0.8, 0); hoo(2.0, 0.13, 770, 0.35, 0); hoo(2.42, 1.35, 812, 1, 0.75); return level(o, 0.5);
  },
};
