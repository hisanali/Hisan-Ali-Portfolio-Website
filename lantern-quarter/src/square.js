// Out through the Saltgate: Clock Square with its tower, and Toll Street running down to the river.
import * as THREE from '../vendor/three.module.js';
import { addCollider } from './layout.js';
import { addLamp, patch } from './gfx.js';

const PI = Math.PI, AMBER = 0xffb36c, GOLD = 0xffcd94, PALE = 0xb8ab98, TRIM = 0xc4b8a4, DARK = 0xa89c8a, IRON = 0x24211f;
export const TOWER = { x: 9.5, z: 85.5, half: 3.1, dial: 15.4 };

/** The clock face: painted once, without hands. */
function dialMap() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), gr = g.createRadialGradient(256, 256, 20, 256, 256, 256); gr.addColorStop(0, '#fff0cc'); gr.addColorStop(0.72, '#ffd490'); gr.addColorStop(1, '#b87a40'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512); g.translate(256, 256); g.strokeStyle = g.fillStyle = '#23160d';
  g.lineWidth = 7; for (const r of [240, 214]) { g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } for (let i = 0; i < 60; i++) { g.save(); g.rotate(i * PI / 30); g.fillRect(i % 5 ? -2 : -5, -240, i % 5 ? 4 : 10, 26); g.restore(); }
  g.font = '600 46px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { g.save(); g.rotate(i * PI / 6); g.translate(0, -182); g.fillText(t, 0, 2); g.restore(); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function buildSquare(h) {
  const { K, scene, building, pave, arch, lantern, wallLamp, solid, camBox, glass, rng } = h, q = rng(8191), group = [];
  K.tag = 'square';
  // ---- houses all round, and down both sides of the street to the river. Left to right as seen from the open.
  const row = (ax, az, bx, bz, D, widths, floors) => { const L = Math.hypot(bx - ax, bz - az), rx = (bx - ax) / L, rz = (bz - az) / L, yaw = Math.atan2(-rz, rx), sum = widths.reduce((a, b) => a + b, 0); let x = 0; widths.forEach((v, i) => { const w = v / sum * L; K.frame(ax + rx * x, 0, az + rz * x, yaw); building(w, floors[i], 'court', yaw, { D, noShop: true }); K.box('brick', 0.012, 0, 0.012 - D, w - 0.024, 3.7, D - 0.024, 0x9a8478, { skip: 'fb', ao: 0.6 }); x += w; }); };
  row(-15, 60, -6, 60, 3.6, [1, 1], [3, 4]); row(6, 60, 16, 60, 3.6, [1, 1.1], [4, 3]);
  row(16, 60, 16, 92, 7, [5, 6, 5.4, 5, 5.6, 5], [3, 4, 3, 4, 3, 4]); row(16, 92, -15, 92, 7, [5, 5.6, 5, 5.4, 5, 5], [4, 3, 4, 3, 4, 3]);
  row(-15, 92, -15, 80.5, 4, [1, 1.1], [3, 4]); row(-15, 71.5, -15, 60, 4, [1.1, 1], [4, 3]);
  row(-29.5, 71.5, -19, 71.5, 7, [1, 1.1], [3, 4]); row(-19, 80.5, -29.5, 80.5, 7, [1, 1], [4, 3]);
  // ---- the ground: setts, with a ring of pale flags laid round the middle and a flagged way across from the gate
  pave(-15, 60, 16, 92, 0); pave(-29.5, 71.5, -15, 80.5, 0); { const t = K.tag; K.tag = 0; pave(-2.6, 56, 2.6, 60, 0); K.tag = t; } // the floor under the arch belongs to the street as well
  K.frame(0, 0, 76); const slab = (x, z, w, d, i) => K.box('stone', x, -0.05, z, w, 0.062, d, [0xa49a8a, 0x988e80, 0xaca292][i % 3], { skip: 'd', o: (i * 0.37) % 1 });
  for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * PI, b = (i + 1) / 40 * 2 * PI - 0.012, c = new THREE.Color([0xa49a8a, 0x988e80, 0xaca292, 0x9e9486][i * 3 % 4]).getHex(), P = (t, r) => [Math.sin(t) * r, 0.012, Math.cos(t) * r]; K.quad('stone', P(a, 5.2), P(b, 5.2), P(b, 4.3), P(a, 4.3), [0, 0, 0.28, 0.3], c); }
  // ---- the great lamp in the middle, on three round steps
  { const S = [[1.9, 0.17], [1.5, 0.34], [1.1, 0.51]]; let y = 0; for (const [r, t] of S) { K.lathe('stone', 0, 0, 0, [[r, y], [r, t - 0.03], [r - 0.03, t], [r - 0.42, t]], 40, 0xa89e8e); y = t; } K.lathe('stone', 0, 0.5, 0, [[0.72, 0], [0.72, 0.14], [0.60, 0.22], [0.52, 0.30], [0.50, 1.05], [0.58, 1.14], [0.60, 1.24], [0.40, 1.32], [0.001, 1.33]], 8, TRIM);
    K.lathe('metal', 0, 1.8, 0, [[0.30, 0], [0.26, 0.10], [0.15, 0.24], [0.11, 0.5], [0.095, 1.2], [0.13, 1.26], [0.13, 1.34], [0.085, 1.42], [0.07, 3.6], [0.12, 3.68], [0.12, 3.8], [0.06, 3.9], [0.05, 4.5], [0.09, 4.56], [0.02, 4.8], [0.001, 4.82]], 16, IRON);
    for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4, s = Math.sin(a), c = Math.cos(a), at = (r, y) => [s * r, y, c * r]; K.tube('metal', [at(0.06, 5.45), at(0.35, 5.35), at(0.75, 5.45), at(1.05, 5.72), at(1.22, 5.66), at(1.22, 5.50)], 0.026, 8, IRON); K.tube('metal', [at(0.07, 4.7), at(0.42, 4.85), at(0.72, 5.40)], 0.016, 6, IRON); lantern(s * 1.22, 5.14, c * 1.22, 0.25, AMBER, i % 2 ? 0 : 1.3, 1.25); }
    solid(-0.72, -0.72, 1.44, 1.44, 6); addCollider({ x0: -1.75, x1: 1.75, z0: 74.25, z1: 77.75, y0: 0, y1: 0.5, cam: false }); }
  // ---- lamp posts along the open side and down the street
  const lampPost = (x, z) => { K.frame(x, 0, z); K.lathe('stone', 0, 0, 0, [[0.27, 0], [0.27, 0.2], [0.21, 0.26], [0.001, 0.26]], 8, DARK); K.lathe('metal', 0, 0.25, 0, [[0.14, 0], [0.13, 0.10], [0.075, 0.28], [0.06, 0.9], [0.085, 0.95], [0.085, 1.0], [0.05, 1.06], [0.042, 2.9], [0.07, 2.94], [0.07, 3.0], [0.03, 3.06], [0.028, 3.12]], 12, IRON); lantern(0, 3.60, 0, 0.20, AMBER, 1.15, 1.2); K.lathe('metal', 0, 3.86, 0, [[0.10, -0.02], [0.05, 0.08], [0.018, 0.12], [0.001, 0.2]], 10, IRON); for (const s of [-1, 1]) K.tube('metal', [[s * 0.03, 3.30, 0], [s * 0.21, 3.42, 0], [s * 0.225, 3.62, 0], [s * 0.09, 3.87, 0]], 0.011, 6, IRON); solid(-0.2, -0.2, 0.4, 0.4, 3.4); };
  for (const [x, z] of [[-12.4, 63.2], [12.8, 63.2], [-12.6, 70.6], [-12.6, 81.6], [13.2, 74.5], [-4.5, 89.2], [-21.8, 79.6], [-21.8, 72.4], [-28.4, 79.6], [-28.4, 72.4]]) lampPost(x, z);
  // ---- where the street meets the water: a parapet, until there is something to cross on
  K.frame(-29.75, 0, 76); { const n = 5, w = 9 / n; for (let i = 0; i < n; i++) K.box('stone', -0.2, 0, -4.5 + i * w + 0.004, 0.4, 0.86, w - 0.008, [PALE, 0xaea18e, 0xbfb29f][i % 3], { o: (i * 0.31) % 1, ao: 0.6 }); for (let i = 0; i < 4; i++) K.box('stone', -0.27, 0.86, -4.5 + i * 2.25 + 0.004, 0.54, 0.13, 2.242, TRIM, { o: (i * 0.43) % 1 }); }
  addCollider({ x0: -30.1, x1: -29.4, z0: 71.4, z1: 80.6, y0: 0, y1: 1.0, cam: false });
  K.frame(-29.98, 0, 76); K.box('stone', 0, -3.4, -17, 0.5, 3.4, 34, 0x8c8272, { skip: 'r' }); for (let y = -0.62; y > -1.2; y -= 0.5) K.box('stone', -0.05, y, -17, 0.06, 0.1, 34, 0x7a7264); K.box('stone', -0.08, -0.22, -17, 0.6, 0.23, 34, DARK);
  // ---- the clock tower
  const T = TOWER, H = T.half; K.frame(T.x, 0, T.z);
  K.box('stone', -H - 0.35, 0, -H - 0.35, 2 * H + 0.7, 0.55, 2 * H + 0.7, DARK, { ao: 0.5 }); K.box('stone', -H - 0.22, 0.55, -H - 0.22, 2 * H + 0.44, 0.22, 2 * H + 0.44, TRIM); K.box('stone', -H, 0.77, -H, 2 * H, 17.4, 2 * H, PALE, { ao: 0.75, skip: 'b' }); K.box('stone', -H - 0.45, 18.17, -H - 0.45, 2 * H + 0.9, 0.35, 2 * H + 0.9, TRIM); K.box('stone', -H - 0.25, 17.9, -H - 0.25, 2 * H + 0.5, 0.27, 2 * H + 0.5, DARK);
  for (let i = 0; i < 4; i++) { K.push(0, 0, 0, i * PI / 2);
    for (const s of [-1, 1]) for (let y = 0.85, k = 0; y < 17.4; y += 0.62, k++) { const L = k % 2 ? 0.78 : 0.5; K.box('stone', s < 0 ? -H - 0.05 : H + 0.05 - L, y, H - 0.02, L, 0.585, 0.07, k % 3 ? TRIM : 0xb8ac98, { o: (k * 0.29) % 1, skip: 'd' }); }
    for (const y of [6.2, 12.2]) K.box('stone', -H - 0.12, y, H, 2 * H + 0.24, 0.24, 0.16, TRIM);
    K.box('stone', -0.46, 8.0, H, 0.92, 2.6, 0.05, TRIM, { skip: 'd' }); K.box('stone', -0.6, 7.88, H, 1.2, 0.13, 0.2, TRIM); glass(-0.3, 8.15, 0.6, 2.25, H + 0.055, i === 2);
    // the dial in its round of stone
    K.push(0, 0, H); { const R = 1.62, n = 24, y = T.dial; for (let j = 0; j < n; j++) { const a = j / n * 2 * PI + 0.004, b = (j + 1) / n * 2 * PI - 0.004, O = R + (j % 6 ? 0.30 : 0.40), P = (t, r, z) => [Math.cos(t) * r, y + Math.sin(t) * r, z], c = j % 6 ? TRIM : 0xd0c4b0; K.quad('stone', P(a, R, 0.2), P(a, O, 0.2), P(b, O, 0.2), P(b, R, 0.2), [0, 0, 0.1, 0.14], c); K.quad('stone', P(a, O, 0.2), P(a, O, 0), P(b, O, 0), P(b, O, 0.2), [0, 0, 0.07, 0.14], c); K.quad('stone', P(a, R, 0), P(a, R, 0.2), P(b, R, 0.2), P(b, R, 0), [0, 0, 0.07, 0.14], c, 0.7); } } K.pop();
    // the bell stage: corner piers, an open arch each side and a rail
    K.box('stone', -H, 18.5, H - 0.9, 0.95, 4.2, 0.9, PALE); K.push(0, 18.5, H - 0.2); arch(0, 2.1, 1.75, 0.34, 15, 0.12, -0.35, false); K.pop(); K.box('stone', -H + 0.9, 22.5, H - 0.7, 2 * H - 1.8, 0.4, 0.6, PALE); K.box('stone', -H + 0.9, 18.5, H - 0.32, 2 * H - 1.8, 0.75, 0.22, TRIM); K.pop(); }
  K.box('stone', -H - 0.4, 22.7, -H - 0.4, 2 * H + 0.8, 0.4, 2 * H + 0.8, TRIM);
  // lead roof, drawn in to a finial
  { const y = 23.1, P = [[H + 0.3, 0], [H * 0.80, 1.0], [H * 0.56, 2.5], [H * 0.34, 4.3], [H * 0.14, 6.6], [0.10, 7.7]]; for (let i = 0; i < 4; i++) { K.push(0, 0, 0, i * PI / 2); for (let j = 0; j + 1 < P.length; j++) { const [a, u] = P[j], [b, v] = P[j + 1]; K.quad('tile', [-a, y + u, a], [a, y + u, a], [b, y + v, b], [-b, y + v, b], [0, u / 2, a, v / 2], 0x55605e); } K.tube('metal', P.map(([a, u]) => [a, y + u, a]), 0.05, 6, 0x3c4644); K.pop(); } K.lathe('metal', 0, y + 7.6, 0, [[0.14, 0], [0.14, 0.1], [0.05, 0.2], [0.05, 0.5], [0.17, 0.62], [0.21, 0.78], [0.17, 0.94], [0.04, 1.06], [0.025, 2.2], [0.001, 2.25]], 14, 0xa8884c); }
  // the bell, hung from a beam between the piers
  K.box('wood', -H + 0.4, 22.15, -0.14, 2 * H - 0.8, 0.3, 0.28, 0x5a4636, { swap: true }); K.lathe('metal', 0, 20.15, 0, [[0.86, 0], [0.90, 0.05], [0.80, 0.22], [0.62, 0.6], [0.54, 1.05], [0.46, 1.3], [0.28, 1.45], [0.10, 1.5], [0.10, 2.05]], 28, 0x7a6238); K.lathe('metal', 0, 20.0, 0, [[0.001, 0], [0.10, 0.04], [0.12, 0.13], [0.06, 0.24], [0.025, 0.4], [0.025, 1.4]], 12, IRON);
  // its door, towards the square
  K.push(0, 0, -H, PI); for (const y of [0, 0.2, 0.4]) K.box('stone', -1.1, 0, 0, 2.2, y + 0.19, 1.25 - y * 1.6, DARK, { skip: 'd' }); arch(0, 2.5, 0.82, 0.32, 11, 0.2, 0); K.box('stone', -1.14, 0.59, 0, 0.32, 1.92, 0.2, TRIM); K.box('stone', 0.82, 0.59, 0, 0.32, 1.92, 0.2, TRIM); K.box('wood', -0.82, 0.59, 0.01, 1.64, 1.93, 0.07, 0x5a4030); { const n = 14; for (let i = 0; i < n; i++) { const a = PI * i / n, b = PI * (i + 1) / n; K.quad('wood', [0, 2.5, 0.08], [Math.cos(a) * 0.82, 2.5 + Math.sin(a) * 0.82, 0.08], [Math.cos(b) * 0.82, 2.5 + Math.sin(b) * 0.82, 0.08], [0, 2.5, 0.08], [0, 0, 0.4, 0.4], 0x5a4030); } } for (const y of [0.95, 1.95]) K.box('metal', -0.80, y, 0.08, 1.35, 0.07, 0.014, IRON); K.lathe('metal', 0.62, 1.5, 0.10, [[0.001, -0.03], [0.03, -0.02], [0.034, 0], [0.03, 0.02], [0.001, 0.03]], 12, 0xa08048); for (const x of [-1.75, 1.75]) wallLamp(x, 3.0, 0.05, 1.2); K.pop();
  addCollider({ x0: T.x - H - 0.35, x1: T.x + H + 0.35, z0: T.z - H - 0.35, z1: T.z + H + 0.35, y0: 0, y1: 23 }); addCollider({ x0: T.x - 1.1, x1: T.x + 1.1, z0: T.z - H - 1.25, z1: T.z - H, y0: 0, y1: 0.5, cam: false });
  K.tag = 0;
  // ---- hands that keep the time, on all four sides
  const map = dialMap(), face = patch(new THREE.MeshBasicMaterial({ map, color: new THREE.Color(1.35, 1.22, 1.0) }), { key: 'dial' }), black = patch(new THREE.MeshStandardMaterial({ color: 0x17120e, roughness: 0.7 })), hands = [];
  const blade = (L, w) => { const s = new THREE.Shape(); s.moveTo(-w * 0.5, -L * 0.2); s.lineTo(w * 0.5, -L * 0.2); s.lineTo(w * 0.35, 0); s.lineTo(w, L * 0.62); s.lineTo(0, L); s.lineTo(-w, L * 0.62); s.lineTo(-w * 0.35, 0); return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }); }, long = blade(1.36, 0.075), short = blade(0.92, 0.11), disc = new THREE.CircleGeometry(1.63, 48);
  for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set(T.x + Math.sin(i * PI / 2) * (H + 0.03), T.dial, T.z + Math.cos(i * PI / 2) * (H + 0.03)); g.rotation.y = i * PI / 2; const m = new THREE.Mesh(long, black), n = new THREE.Mesh(short, black); m.position.z = 0.10; n.position.z = 0.05; g.add(new THREE.Mesh(disc, face), m, n); scene.add(g); group.push(g); hands.push([m, n]); addLamp(g.position.x + Math.sin(i * PI / 2) * 1.6, T.dial, g.position.z + Math.cos(i * PI / 2) * 1.6, GOLD, 1.0, 8, 1.6); }
  /** Night in the quarter: a quarter to eleven when the game opens, and on from there. */
  const tick = t => { const min = 45 + Math.floor(t / 60 * 2) / 2, a = -min * PI / 30, b = -(10 + min / 60) * PI / 6; for (const [m, n] of hands) { m.rotation.z = a; n.rotation.z = b; } }; tick(0);
  return { group, tick };
}
