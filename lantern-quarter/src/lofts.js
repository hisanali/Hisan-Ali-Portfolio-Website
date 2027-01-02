// What goes on over the paper shop, the bakery and the tailor: a portrait being painted from the life, a slow game of draughts, and the evening's pressing.
// Every script speaks in the person's own frame: x to their left, y up, z ahead. The rooms in upstairs.js are furnished to the same numbers.
import { patch } from './gfx.js';
import * as THREE from '../vendor/three.module.js';
import { hand, ease, rot } from './hands.js';
import { mount } from './keep.js';
import { box, grid, join, lathe, mesh, rod } from './wares.js';
import { rng } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, a = new V(), b = new V(), made = {}, once = (k, f) => made[k] ??= f(), mix = (x, y, t) => x + (y - x) * t, step = (x, y, t) => THREE.MathUtils.smoothstep(t, x, y), wait = (d, o) => ({ d, ...o });

// ---------------------------------------------------------------- the easel
/** The canvas as it stands before the painter: its middle, its lean away from them, its size. */
export const CANVAS = { x: 0.03, y: 1.30, z: 0.62, lean: 0.14, w: 0.50, h: 0.64 };
const onCanvas = (u, v, off = 0) => [CANVAS.x - u, CANVAS.y + v * Math.cos(CANVAS.lean) + off * Math.sin(CANVAS.lean), CANVAS.z + v * Math.sin(CANVAS.lean) - off * Math.cos(CANVAS.lean)];
const rgb = h => [h >> 16 & 255, h >> 8 & 255, h & 255], blend = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t);
/** The sitter as the painter sees them, as colour at a place on the canvas (metres from its middle); nothing where it is still bare ground. */
function likeness(u, v, S) {
  const sm = THREE.MathUtils.smoothstep, G = (x, y, rx, ry) => Math.exp(-(((u - x) / rx) ** 2) - ((v - y) / ry) ** 2), lit = THREE.MathUtils.clamp(0.52 - u * 4.2, 0, 1), bare = v < -0.245 + 0.05 * Math.sin(u * 23) + 0.02 * Math.sin(u * 61) || Math.abs(u) > 0.222 + 0.012 * Math.sin(v * 31) || v > 0.292 + 0.01 * Math.sin(u * 40); if (bare) return null;
  const k = (v - 0.088) / 0.104, W = 0.071 * (k > 0 ? 1 : 1 - 0.24 * k * k), hd = Math.hypot(u / W, k), sh = 0.050 + 0.150 * Math.pow(THREE.MathUtils.clamp((-0.024 - v) / 0.085, 0, 1), 0.62) + 0.02 * sm(-v, 0.1, 0.24);
  if (hd < 1) { // light from the left, a round head, and the features modelled in it rather than drawn on
    const nx = -u / W, nz = Math.sqrt(1 - hd * hd); let t = 0.20 + 0.62 * Math.max(0, nx * 0.62 + k * 0.22 + nz * 0.60); t += 0.10 * G(-0.004, 0.072, 0.006, 0.026) + 0.10 * G(-0.005, 0.052, 0.008, 0.007) - 0.17 * G(0.011, 0.068, 0.008, 0.024) - 0.13 * G(0.004, 0.044, 0.013, 0.005) + 0.07 * G(-0.030, 0.070, 0.016, 0.015) - 0.09 * G(0.040, 0.040, 0.016, 0.028) + 0.09 * G(-0.012, 0.160, 0.026, 0.016) - 0.10 * G(0, 0.014, 0.016, 0.005) + 0.06 * G(-0.003, 0.003, 0.013, 0.008);
    for (const e of [-1, 1]) t -= 0.20 * G(e * 0.028, 0.099, 0.016, 0.010); let skin = blend(rgb(0x4e2c22), rgb(0xf0c09a), t); skin = blend(skin, [196, 96, 72], 0.22 * (G(-0.036, 0.058, 0.014, 0.014) + G(0.036, 0.058, 0.014, 0.014)) + 0.18 * G(0, 0.056, 0.01, 0.01));
    if (!S.bald && (v > 0.142 + 0.025 * Math.cos(u * 30) || Math.abs(u) > 0.058 && v > 0.07)) return blend(rgb(S.hair), [190, 160, 120], lit * 0.22);
    for (const e of [-1, 1]) { const x = (u - e * 0.028) / 0.0125, y = (v - 0.0975) / 0.0052, d = Math.hypot(x, y), br = Math.hypot((u - e * 0.029) / 0.019, (v - 0.1175 + Math.abs(u - e * 0.026) * 0.22) / 0.0036); if (d < 1) return y > 0.45 ? rgb(0x2c1a14) : Math.hypot(x * 2.1, y * 0.85) < 0.8 ? rgb(0x33302c) : blend(rgb(0xb8a894), rgb(0x8a7664), e > 0 ? 0.7 : 0.1); if (br < 1) return blend(skin, rgb(S.hair), 0.72); }
    const my = v - 0.0235 + 0.0006 * Math.cos(u * 150), m = Math.hypot(u / 0.0215, my / (my > 0 ? 0.0052 : 0.0068)); if (m < 1) return Math.abs(my) < 0.0013 && Math.abs(u) < 0.019 ? rgb(0x5a281e) : blend(skin, my > 0 ? rgb(0x7a342a) : rgb(0xb05a48), 0.62); return skin; }
  for (const e of [-1, 1]) if (Math.hypot((u - e * 0.0715) / 0.0085, (v - 0.083) / 0.021) < 1) return blend(rgb(0x6a3a2a), rgb(0xd0937a), lit); // the ears
  if (Math.abs(u) < 0.041 && v > -0.040 && v < 0.06) return blend(rgb(0x3e221a), rgb(0xa8704e), lit * (v > -0.008 ? 0.55 : 1));
  if (v < -0.022 && Math.abs(u) < sh) { const o = -0.022 - v, fold = 0.5 + 0.5 * Math.sin(u * 55 + v * 24), sk = Math.abs(u) < 0.017 - o * 0.55, col = Math.abs(u) < 0.052 - o * 0.10 && o < 0.040 + 0.25 * (0.05 - Math.abs(u)); if (sk) return blend(rgb(0x4e2c20), rgb(0xb07a58), lit); const shirt = blend(rgb(S.shirt), [176, 150, 108], lit * (0.24 + 0.30 * fold + (col ? 0.18 : 0))); if (o < 0.13 && Math.abs(u) < 0.056 - o * 0.42) return Math.abs(u) < 0.0030 ? blend(shirt, rgb(0x2a2018), 0.35) : shirt; if (Math.abs(u) > 0.128 - o * 0.12) return shirt; if (Math.abs(u) < 0.0045 && Math.abs((o - 0.14) % 0.026) < 0.0045 && o > 0.13) return rgb(0x8a7a5a); return blend(rgb(S.coat), [126, 112, 96], lit * 0.34 * fold); }
  return blend(rgb(0x2e2218), rgb(0x8a6844), THREE.MathUtils.clamp(0.40 - u * 1.2 + v * 0.7 + 0.16 * Math.sin(u * 52 + Math.sin(v * 5)), 0, 1)); // the brown cloth behind
}
/** A canvas that takes paint. */
class Portrait {
  constructor(S) {
    this.S = S; const c = this.c = document.createElement('canvas'); c.width = 400; c.height = 512; this.g = c.getContext('2d'); const g = this.g, r = this.r = rng(6204); g.fillStyle = '#b3a07e'; g.fillRect(0, 0, 400, 512); g.globalAlpha = 0.10; for (let i = 0; i < 400; i += 2) { g.fillStyle = i % 4 ? '#8a7452' : '#d8c8a4'; g.fillRect(i, 0, 1, 512); } for (let i = 0; i < 512; i += 2) { g.fillStyle = i % 4 ? '#8a7452' : '#d8c8a4'; g.fillRect(0, i, 400, 1); } g.globalAlpha = 1;
    g.strokeStyle = 'rgba(70,46,30,.55)'; g.lineWidth = 1.6; for (const s of [-1, 1]) { g.beginPath(); for (let i = 0; i <= 20; i++) { const v = -0.20 - i * 0.006, [x, y] = this.px(s * (0.215 - 0.01 * Math.sin(i * 0.5)), v); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y] = this.px(-0.14 + i * 0.009, -0.255 - 0.02 * Math.sin(i * 0.23)); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); // what is still only drawn
    for (const [n, L, W] of [[1500, 0.050, 0.017], [3200, 0.026, 0.0085], [5200, 0.013, 0.0046], [9000, 0.0062, 0.0021]]) for (let i = 0; i < n; i++) { const fine = L < 0.02, last = L < 0.01, u = r.range(-0.24, 0.24) * (last ? 0.34 : fine ? 0.5 : 1), v = last ? r.range(-0.03, 0.20) : fine ? r.range(-0.20, 0.21) : r.range(-0.31, 0.31); this.dab(u, v, L, W, 0.9); }
    const t = this.t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; this.mesh = mesh(new THREE.PlaneGeometry(CANVAS.w, CANVAS.h), patch(new THREE.MeshStandardMaterial({ map: t, roughness: 0.55 }), { key: 'portrait', wrap: '0.3' }));
  }
  px(u, v) { return [(u / CANVAS.w + 0.5) * 400, (0.5 - v / CANVAS.h) * 512]; }
  /** One stroke, as long as L, laid along the form. */
  dab(u, v, L, W, k = 1) { const col = likeness(u, v, this.S); if (!col) return; const r = this.r, e = 0.006, f = (x, y) => { const c = likeness(x, y, this.S); return c ? c[0] + c[1] + c[2] : 300; }, gx = f(u + e, v) - f(u - e, v), gy = f(u, v + e) - f(u, v - e), t = L < 0.01 && v < 0.125 && Math.abs(u) < 0.043 ? r.range(-0.12, 0.12) : Math.hypot(gx, gy) > 20 ? Math.atan2(gx, -gy) : 0.9 + r.range(-0.5, 0.5), n = r.range(-9, 9) * (L < 0.02 ? 0.5 : 1); this.line(u - Math.cos(t) * L / 2, v - Math.sin(t) * L / 2, u + Math.cos(t) * L / 2, v + Math.sin(t) * L / 2, W, col.map(c => c + n + r.range(-5, 5)), k); }
  line(u0, v0, u1, v1, W, col, k = 1) { const g = this.g, [x0, y0] = this.px(u0, v0), [x1, y1] = this.px(u1, v1); g.lineCap = 'round'; g.globalAlpha = k; g.lineWidth = W * 800; g.strokeStyle = `rgb(${col.map(c => Math.round(THREE.MathUtils.clamp(c, 0, 255))).join()})`; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.globalAlpha = k * 0.35; g.lineWidth = W * 130; g.strokeStyle = `rgb(${col.map(c => Math.round(Math.min(255, c * 1.22 + 10))).join()})`; const s = W * 210; g.beginPath(); g.moveTo(x0 - s * 0.5, y0 - s); g.lineTo(x1 - s * 0.5, y1 - s); g.stroke(); g.globalAlpha = 1; }
}
/** A long brush: its tip at +y, the hairs still wet. */
export const bristle = () => mesh(once('bristle', () => join([rod([[0, -0.235, 0], [0, -0.10, 0], [0, 0.020, 0], [0, 0.030, 0]], u => 0.0022 + 0.0026 * Math.sin(Math.min(1, u * 1.15) * PI * 0.72), 0x8a4a24, 8, 14), lathe([[0.0040, 0.026], [0.0046, 0.030], [0.0044, 0.052], [0.0036, 0.054]], 10, 0xb8b4a8), lathe([[0.0040, 0.052], [0.0050, 0.060], [0.0042, 0.070], [0.0006, 0.080]], 10, (u, v, i) => i > 1 ? 0x8a5238 : 0x4a3424)])), 'matte');
const BLOBS = [[-0.118, 0.070, 0xe0d8c4], [-0.082, 0.096, 0xc89a3c], [-0.040, 0.112, 0xa8543a], [0.004, 0.116, 0x7a2c22], [0.047, 0.108, 0x5a3a22], [0.088, 0.086, 0x34425a], [0.118, 0.052, 0x1e1a18]];
/** A palette with the paint set out round its far edge and a grey-brown mess in the middle. Its notch for the thumb is at the near left. */
const palette = () => mesh(once('palette', () => {
  const R = t => { let r = 1; const d = Math.atan2(Math.sin(t + 0.62), Math.cos(t + 0.62)); r -= 0.30 * Math.exp(-d * d * 22); return r; }, at = (k, y) => (u, v) => { const t = v * PI * 2, r = R(t) * k(u); return [Math.cos(t) * r * 0.158, y(u), Math.sin(t) * r * 0.137]; }, l = [grid(8, 72, at(u => 1 - u * 0.999, () => 0.003), (u, v) => { const m = u > 0.35 ? 0.5 + 0.5 * Math.sin(v * 13 + u * 9) : 0; return m > 0.55 ? 0x7a624a : m > 0.2 ? 0x8a6440 : 0x9a6a3c; }), grid(8, 72, at(u => 0.001 + u * 0.999, () => -0.003), 0x8a5c34), grid(3, 72, at(u => 1 + 0.008 * Math.sin(u * PI), u => -0.003 + u * 0.006), 0x8a5c34)];
  for (const [x, z, c] of BLOBS) l.push(lathe([[0.001, 0.0118], [0.005, 0.0105], [0.0105, 0.0060], [0.0125, 0.0028]].reverse(), 12, c, 1, 0.85).translate(x, 0, z)); return join(l); }), 'glaze', true);

const PAL = { at: [0.115, 1.105, 0.345], r: rot(-0.10, 0.08, -0.05) };
/** Stands at the easel: looks at the one who sits, looks at the canvas, takes up paint, and puts it there. G.canvas is shared with nobody; the strokes stay where they are laid. */
export function* paint(me, S, sitter, who) {
  const A = S.A, r = S.r, P = new Portrait(who), B = me.thing(S, bristle()), W = me.thing(S, palette()); me.thing(S, P.mesh); me.lay(S, P.mesh, onCanvas(0, 0, 0.0015), rot(-CANVAS.lean, PI, 0));
  const at = new V(), pal = (x, y, z) => { at.set(x, y, z).applyQuaternion(PAL.r); return [at.x + PAL.at[0], at.y + PAL.at[1], at.z + PAL.at[2]]; }, L0 = hand(pal(0.092, -0.020, -0.058), [-0.42, 0.06, 0.90], [0.90, 0.10, 0.42], 0.14, 0.003); mount(A, 'L', W, L0, PAL.at, PAL.r); A.nib('R', B, 0.080, 0.115);
  const brush = (u, v, off) => A.pinch('R', onCanvas(u, v, off), [-0.30 - u * 0.5, -0.30, -0.90], [0.42, 0.42, 0.55], 0.115), dip = (i, up = 0) => A.pinch('R', pal(BLOBS[i][0] * 0.94, 0.010 + up, BLOBS[i][1] * 0.94), [-0.52, 0.66, -0.54], [0.55, -0.42, 0.60], 0.115), mid = (x, z, up = 0) => A.pinch('R', pal(x, 0.006 + up, z), [-0.52, 0.66, -0.54], [0.55, -0.42, 0.60], 0.115), off = A.pinch('R', [-0.13, 1.20, 0.40], [-0.40, -0.10, -0.85], [0.45, 0.35, 0.60], 0.115), him = () => a.set(0, 1.08, 0).applyQuaternion(sitter.mesh.quaternion).add(sitter.mesh.position).clone(), work = (u, v) => onCanvas(u, v);
  yield { d: 0.8, L: L0, R: off, look: work(0, 0.05) };
  for (;;) {
    yield wait(r.range(1.6, 3.2), { R: off, look: him, lean: 0, twist: 0.10, tilt: r.range(-0.05, 0.05), nod: 0 }); const c = r.int(0, 6), c2 = r.int(0, 3);
    yield { d: 0.8, R: dip(c, 0.03), look: PAL.at, twist: 0, tilt: 0, nod: 0.06 }; yield { d: 0.3, arc: 0, R: dip(c) }; yield { d: 0.45, arc: 0.1, R: mid(-0.02, 0.02) }; yield { d: 1.1, ramp: 0.15, arc: 0, R: t => mid(-0.02 + 0.018 * Math.sin(t * 9), 0.02 + 0.012 * Math.cos(t * 9), 0.001) }; if (c2 === 0) yield { d: 0.7, R: dip(0) };
    const n = r.int(3, 5); let u = r.range(-0.11, 0.13), v = r.range(-0.17, 0.19);
    for (let i = 0; i < n; i++) {
      const u1 = THREE.MathUtils.clamp(u + r.range(-0.03, 0.03), -0.17, 0.17), v1 = THREE.MathUtils.clamp(v + r.range(-0.035, 0.02), -0.2, 0.21), LN = r.range(0.016, 0.032), t = r.range(0.4, 2.2), U = [u1 - Math.cos(t) * LN / 2, v1 + Math.sin(t) * LN / 2, u1 + Math.cos(t) * LN / 2, v1 - Math.sin(t) * LN / 2]; let k0 = 0; u = u1; v = v1;
      yield { d: i ? 0.42 : 0.9, R: brush(U[0], U[1], 0.022), look: work(u1, v1), lean: 0.05, nod: 0.02 }; yield { d: 0.16, arc: 0, R: brush(U[0], U[1], 0.001) };
      yield { d: 0.42, ramp: 0.05, arc: 0, R: t => { const k = Math.min(1, t / 0.42); return brush(mix(U[0], U[2], k), mix(U[1], U[3], k), 0.001); }, run: (_, dt, k) => { const m = (k0 + k) / 2, col = likeness(mix(U[0], U[2], m), mix(U[1], U[3], m), who); if (col && k > k0 + 0.1) { P.line(mix(U[0], U[2], k0), mix(U[1], U[3], k0), mix(U[0], U[2], k), mix(U[1], U[3], k), 0.0072, col.map(c => c * 1.04 + 3), 0.85); P.t.needsUpdate = true; k0 = k; } } };
      yield { d: 0.14, arc: 0, R: brush(U[2], U[3], 0.024) }; if (r.chance(0.3)) yield wait(r.range(0.7, 1.4), { look: him });
    }
    yield { d: 0.7, R: off, lean: -0.05, look: work(0, 0.05) }; if (r.chance(0.35)) yield wait(r.range(2, 4), { lean: -0.07, tilt: r.pick([-0.12, 0.12]), look: work(0, 0.04) }); // stands back to see what it has done
  }
}

// ---------------------------------------------------------------- draughts
export const BOARD = { off: 0.66, T: 0.74, sq: 0.043, up: 0.022 }; // off: from each player to the middle of the board; up: the thickness of the board
const START = [[1, 2, 1], [2, 5, 1], [3, 0, 1], [0, 1, 0], [0, 7, 0], [6, 5, 1], [5, 2, 1], [4, 7, 1], [7, 6, 0], [7, 0, 0]], LOOP = [[1, 1, 4], [5, 7, 4], [1, 2, 5], [5, 6, 3], [0, 0, 3], [6, 6, 1], [0, 1, 4], [6, 5, 0], [1, 3, 4], [5, 5, 4], [0, 0, 3], [6, 6, 1], [0, 1, 2], [5, 6, 5], [1, 2, 5], [6, 5, 2]]; // kings only, no capture ever open, and it comes round to where it began
const man = (c, k) => mesh(once('man' + c + k, () => { const one = y => lathe([[0.001, y - 0.0045], [0.0150, y - 0.0045], [0.0162, y - 0.0034], [0.0162, y + 0.0034], [0.0150, y + 0.0045], [0.0118, y + 0.0045], [0.0108, y + 0.0036], [0.001, y + 0.0036]], 26, c); return k ? join([one(-0.0046), one(0.0046)]) : one(0); }), 'glaze', true);
export function* draughts(me, S, G, w, other) {
  const A = S.A, r = S.r, { off, T, sq, up } = BOARD, y0 = T + up, pos = (row, col) => w ? [-(3.5 - col) * sq, off - (row - 3.5) * sq] : [(3.5 - col) * sq, off + (row - 3.5) * sq], O = [0, T + 0.02, off], him = me.face(other), L0 = hand([0.165, T + 0.008, 0.415], [-0.50, 0.02, 0.86], [-0.86, 0.05, -0.50], 0.16, 0), R0 = hand([-0.170, T + 0.008, 0.405], [0.46, 0.02, 0.88], [0.88, 0.05, -0.46], 0.18, 0);
  const mine = START.map(([row, col, k], i) => { if ((i > 4) !== !!w) return null; const o = me.thing(S, man(w ? 0x2a201c : 0xc89a5c, k)), h = k ? 0.0092 : 0.0045, [x, z] = pos(row, col); me.lay(S, o, [x, y0 + h, z]); return { o, h, row, col }; }), grip = (x, z, h, lift) => A.pinch('R', [x, y0 + lift, z], [-0.10, 0.97, -0.22], [0.16, 0.20, 0.96], h * 1.25);
  yield { d: 0.7, L: L0, R: R0, lean: 0.13, look: O };
  for (;;) {
    while (G.turn % 2 !== w) { const t = G.turn; yield wait(r.range(0.8, 1.6), { look: r.chance(0.2) ? him : O, lean: 0.11, nod: 0 }); if (t === G.turn && r.chance(0.12)) { S.p.speak = true; yield wait(r.range(1, 2), { look: him }); S.p.speak = false; } }
    yield wait(r.range(1.2, 2.5), { look: O, lean: 0.15 });
    if (r.chance(0.45)) { const chin = () => { const m = A.mouth(); return hand([m[0] - 0.010, m[1] - 0.050, m[2] + 0.012], [0.72, 0.62, -0.22], [-0.60, 0.78, 0.10], 0.62, 0.004); }; yield { d: 0.9, R: chin, ramp: 0.85, lean: 0.17, look: O }; yield wait(r.range(2, 4.5), { look: O }); yield { d: 0.8, R: R0, lean: 0.13 }; } // thinks about it
    const [i, row, col] = LOOP[G.turn % LOOP.length], m = mine[i], [x0, z0] = pos(m.row, m.col), [x1, z1] = pos(row, col), n = m.h * 2;
    yield { d: 0.8, R: grip(x0, z0, m.h, 0.045), look: [x0, y0, z0] }; yield { d: 0.28, arc: 0, R: grip(x0, z0, m.h, 0) }; A.nib('R', m.o, m.h, m.h * 1.25); yield { d: 0.22, arc: 0, R: grip(x0, z0, m.h, 0.030) }; yield { d: 0.45, arc: 0.1, R: grip(x1, z1, m.h, 0.030), look: [x1, y0, z1] }; yield { d: 0.24, arc: 0, R: grip(x1, z1, m.h, 0) };
    A.drop('R'); me.lay(S, m.o, [x1, y0 + m.h, z1]); me.noise(S, 'coin', 0.10, 0.7); m.row = row; m.col = col; yield { d: 0.25, arc: 0, R: grip(x1, z1, m.h, 0.05 + n) }; yield { d: 0.7, R: R0, look: O, lean: 0.11 }; G.turn++; yield wait(r.range(0.6, 1.4), { look: him });
  }
}

// ---------------------------------------------------------------- the pressing table
export const PRESS = { T: 0.84, stove: 0.754, rest: [[0.49, 0.345], [0.49, 0.475]] }; // where the two irons stand on the range, to the presser's right and ahead
const iron = () => mesh(once('sadiron', () => {
  const E = (k, y) => Array.from({ length: 41 }, (_, i) => { const t = i / 40 * PI * 2, c = Math.cos(t), s = Math.sin(t), x = c > 0 ? 0.108 * Math.pow(c, 0.9) : -0.066 * Math.pow(-c, 0.45), w = 0.047 * Math.sign(s) * Math.pow(Math.abs(s), c > 0 ? 1.15 : 0.55); return [x * k, y, w * k]; }), R = [E(0.01, -0.094), E(0.97, -0.094), E(1, -0.091), E(1, -0.066), E(0.95, -0.060), E(0.01, -0.058)], g = (l, c) => grid(l.length - 1, 40, (u, v, i, j) => l[i][j], c);
  return join([g(R.map(x => [...x].reverse()), (u, v, i) => i < 2 ? 0x8a8a88 : 0x3a3a3c), rod([[-0.048, -0.064, 0], [-0.050, -0.030, 0], [-0.049, 0, 0], [-0.040, 0.001, 0]], 0.0052, 0x35353a, 9, 10), rod([[0.052, -0.064, 0], [0.054, -0.030, 0], [0.051, 0, 0], [0.042, 0.001, 0]], 0.0052, 0x35353a, 9, 10), rod([[-0.046, 0, 0], [-0.02, 0.002, 0], [0.02, 0.002, 0], [0.046, 0, 0]], u => 0.0105 + 0.0035 * Math.sin(u * PI), 0x7a4c2a, 14, 12)]); }), 'wood', true);
const SOLE = 0.094;
/** Presses a pair of trousers with one iron while the other gets hot, and changes them over. */
export function* press(me, S) {
  const A = S.A, r = S.r, { T, stove, rest } = PRESS, N = [iron(), iron()], F = [0.22, -0.34, 0.91], U = [0.97, 0.05, -0.20], top = T + 0.030, h = (x, y, z) => hand([x, y + SOLE, z], F, U, 1.0, 0.0135), on = (x, z, up = 0) => h(x, top + up, z), st = (i, up = 0) => h(-rest[i][0], stove + up, rest[i][1]);
  for (const o of N) me.thing(S, o); const put = i => me.lay(S, N[i], [-rest[i][0], stove + SOLE, rest[i][1]]); put(0); put(1); let k = 0, x = -0.12, z = 0.47; const flat = (x, z) => hand([x, top + 0.010, z], [-0.42, -0.06, 0.90], [-0.90, 0.02, -0.42], 0.10, 0), L0 = () => flat(0.13, 0.41), eye = () => [x, top, z], steam = dt => { S.hiss = (S.hiss ?? 0) - dt; if (S.hiss > 0 || S.p.d > 12) return; S.hiss = 0.16; b.set(x + 0.10 * Math.random() - 0.02, top + 0.02, z + 0.05); me.world(S, b.toArray()); me.sp.set((Math.random() - 0.5) * 0.10, 0.22 + Math.random() * 0.1, (Math.random() - 0.5) * 0.10); me.puffs.add(me.at, me.sp, 1.3, 0.03, 0.22, 0.10); };
  const take = function* (i) { yield { d: 0.9, R: st(i, 0.05), L: L0(), look: [-rest[i][0], stove, rest[i][1]], twist: -0.25, lean: 0.06 }; yield { d: 0.3, arc: 0, R: st(i) }; mount(A, 'R', N[i], st(i), [-rest[i][0], stove + SOLE, rest[i][1]]); yield { d: 0.35, arc: 0, R: st(i, 0.06) }; }, leave = function* (i) { yield { d: 0.9, R: st(i, 0.06), L: L0(), look: [-rest[i][0], stove, rest[i][1]], twist: -0.25, lean: 0.06 }; yield { d: 0.35, arc: 0, R: st(i) }; A.drop('R'); put(i); me.noise(S, 'handle', 0.10, 0.8); yield { d: 0.3, arc: 0, R: st(i, 0.05) }; };
  yield { d: 0.6, L: L0(), look: eye, lean: 0.06 };
  for (;;) {
    yield* take(k); yield { d: 0.9, R: on(x = -0.14, z = 0.47, 0.03), L: flat(0.33, 0.45), look: eye, twist: 0, lean: 0.10 }; yield { d: 0.25, arc: 0, R: on(x, z) };
    for (let n = r.int(4, 6); n--;) { // long strokes up the leg, the free hand holding it flat ahead of the iron
      const x0 = x, z0 = z, x1 = x > 0 ? r.range(-0.17, -0.10) : r.range(0.10, 0.17), z1 = r.range(0.43, 0.52), d = r.range(1.5, 2.1); yield { d, ramp: 0.05, arc: 0, look: eye, L: flat(0.35, 0.46), R: () => on(x, z), lean: 0.12, run: (t, dt, u) => { const e = ease(u); x = mix(x0, x1, e); z = mix(z0, z1, e); steam(dt); } }; if (r.chance(0.35)) yield { d: r.range(0.5, 1.0), run: (t, dt) => steam(dt) };
    }
    yield { d: 0.3, arc: 0, R: on(x, z, 0.05) }; yield* leave(k); k = 1 - k;
    yield { d: 0.9, R: hand([-0.10, top + 0.010, 0.46], [0.42, -0.06, 0.90], [0.90, 0.02, -0.42], 0.10, 0), L: flat(0.10, 0.46), look: [0, top, 0.46], twist: 0, lean: 0.12 }; yield { d: 1.1, arc: 0, L: flat(0.32, 0.47), R: hand([-0.20, top + 0.010, 0.47], [0.42, -0.06, 0.90], [0.90, 0.02, -0.42], 0.10, 0) }; // smooths it out with both hands
    { const B = [0.30, T, 0.30], over = (x, z, y) => hand([x, y, z], [0.25, -0.60, 0.75], [0.85, 0.25, -0.2], 0.35, 0); yield { d: 0.8, R: hand([B[0] - 0.02, T + 0.115, B[2] - 0.02], [0.30, -0.80, 0.52], [0.86, 0.10, -0.3], 0.30, 0), look: B, twist: 0.12 }; yield { d: 0.25, arc: 0, R: hand([B[0] - 0.01, T + 0.085, B[2] - 0.01], [0.30, -0.80, 0.52], [0.86, 0.10, -0.3], 0.30, 0) }; for (let i = 0; i < 3; i++) { const X = 0.05 - i * 0.09; yield { d: i ? 0.22 : 0.6, R: over(X, 0.42, top + 0.19), look: [X, top, 0.46], twist: 0 }; yield { d: 0.13, arc: 0, R: hand([X, top + 0.15, 0.45], [0.25, -0.15, 0.95], [0.85, 0.35, -0.2], 0.12, 0) }; } } // and damps it: fingers in the bowl, and flicked
    if (r.chance(0.5)) { yield { d: 0.8, R: null, L: null, look: [0.9, 1.2, -1.2], lean: 0, twist: 0.1 }; S.p.speak = true; yield wait(r.range(1.5, 3)); S.p.speak = false; yield { d: 0.6, L: L0(), look: eye, twist: 0 }; }
  }
}
