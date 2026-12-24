// The west loop (towpath, Heron Bridge, Halfmoon Garden, Dyer's Arch) and the east loop (Cooper's Cut, Weighhouse Market, the Ropewalk).
import * as THREE from '../vendor/three.module.js';
import { Kit, flow } from './geo.js';
import { BRIDGE, CANAL, CELL, WALK, addCollider, heightAt, isOpen, isWater, rng } from './layout.js';
import { patch, U } from './gfx.js';

export const GARDEN = { x: -21.5, z: 30 }, SCALE = { x: 22, z: 46, h: 4.35, arm: 2.15 };
/** The six garden lamps the player can light. */
export const LAMPS = [[-26.9, 24.4], [-16.4, 24.6], [-27.9, 31.6], [-15.1, 31.2], [-25.6, 37.4], [-17.6, 37.6]];

// ---------------------------------------------------------------- painted leaves and turf
/** 2 x 2 atlas: broad leaves, willow streamer, ivy, flowers. Leaves are drawn dark to light so clusters read as layered. */
export function leafAtlas() {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S * 2; const g = c.getContext('2d'), r = rng(8811);
  const leaf = (x, y, l, w, a, col, vein) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.4, -w, l, 0); g.quadraticCurveTo(l * 0.4, w, 0, 0); g.fill(); if (vein) { g.strokeStyle = vein; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(l * 0.92, 0); g.stroke(); } g.restore(); };
  const shade = (t, h = 92, s = 34) => `hsl(${h + r.range(-10, 10)} ${s + r.range(-8, 8)}% ${24 + t * 40 + r.range(-5, 5)}%)`;
  const cell = (i, j, f) => { g.save(); g.beginPath(); g.rect(i * S + 1, j * S + 1, S - 2, S - 2); g.clip(); g.translate(i * S, j * S); f(); g.restore(); };
  cell(0, 0, () => { g.strokeStyle = '#4a3a28'; for (let i = 0; i < 9; i++) { g.lineWidth = 2; g.beginPath(); g.moveTo(128, 236); g.quadraticCurveTo(128 + r.range(-40, 40), 130, r.range(30, 226), r.range(24, 170)); g.stroke(); } for (let i = 0; i < 150; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 100; leaf(128 + Math.cos(a) * d, 122 + Math.sin(a) * d, r.range(24, 40), r.range(9, 14), r() * 6.28, shade(i / 150), '#ffffff18'); } });
  cell(1, 0, () => { for (let s = 0; s < 6; s++) { const x0 = 24 + s * 42, k = r.range(-14, 14); g.strokeStyle = '#5a5a34'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(x0 + k, 120, x0 + k * 0.6, 246 - s % 3 * 22); g.stroke(); for (let y = 4; y < 236 - s % 3 * 22; y += 7) { const t = y / 246, x = x0 + k * (2 * t * (1 - t) + 0.6 * t * t); for (const q of [-1, 1]) leaf(x, y, r.range(20, 30), 4, Math.PI / 2 - q * r.range(0.45, 0.8), shade(r(), 76, 32), null); } } });
  cell(0, 1, () => { for (let i = 0; i < 95; i++) { const x = r.range(20, 236), y = r.range(16, 236), s = r.range(13, 22), a = r() * 6.28; for (const q of [-0.9, 0, 0.9]) leaf(x, y, s * (q ? 0.95 : 1.2), s * 0.42, a + q, shade(i / 95, 112, 30), null); } });
  cell(1, 1, () => { for (let i = 0; i < 90; i++) leaf(r.range(20, 236), 252, r.range(60, 190), r.range(3, 6), -Math.PI / 2 + r.range(-0.5, 0.5), shade(i / 90, 98, 32), null); for (let i = 0; i < 34; i++) { const x = r.range(26, 230), y = r.range(24, 160), k = r.pick(['#f4e6d8', '#e8b0a0', '#d8c8f0', '#f0d088']); for (let p = 0; p < 5; p++) leaf(x, y, 12, 5, p * 1.257 + r(), k, null); g.fillStyle = '#c89030'; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } });
  // bleed the leaf colour outward so mip levels do not pick up black edges
  const im = g.getImageData(0, 0, S * 2, S * 2), d = im.data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 8) { d[i] = 66; d[i + 1] = 80; d[i + 2] = 44; }
  const t = new THREE.DataTexture(new Uint8Array(d.buffer.slice(0)), S * 2, S * 2); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t;
}
export function turf() {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), r = rng(515); g.fillStyle = '#39452a'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 9000; i++) { const x = r() * S, y = r() * S, a = r() * 6.28, l = r.range(3, 9), t = r(); g.strokeStyle = `hsl(${84 + r.range(-16, 14)} ${r.range(22, 40)}% ${14 + t * 26}%)`; g.lineWidth = 1; for (const ox of [0, -S, S]) { g.beginPath(); g.moveTo(x + ox, y); g.lineTo(x + ox + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

const BOARDS = ['DYER’S ARCH', 'HALFMOON GARDEN', 'COOPER’S CUT', 'WEIGHHOUSE MARKET', 'THE ROPEWALK', 'HERON BRIDGE', 'TOWPATH', 'WISH LANTERNS', 'SALTGATE', 'BELL STAIR'];
/** Painted wayfinding boards, 2 x 5, each 512 x 96. */
function boards() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 480; const g = c.getContext('2d'), r = rng(414);
  BOARDS.forEach((t, i) => { const x = (i & 1) * 512, y = (i >> 1) * 96; g.save(); g.beginPath(); g.rect(x, y, 512, 96); g.clip(); g.fillStyle = '#17302e'; g.fillRect(x, y, 512, 96); g.strokeStyle = '#c9a45a'; g.lineWidth = 4; g.strokeRect(x + 8, y + 8, 496, 80); g.fillStyle = '#ecd6a4'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 46px "Palatino Linotype",Palatino,Georgia,serif'; g.fillText(t, x + 256, y + 51, 440);
    for (let k = 0; k < 90; k++) { g.fillStyle = r.pick(['#4a3a2a55', '#0a0c0c44', '#6a553a66']); g.fillRect(x + r() * 512, y + (r() < 0.6 ? r() * 18 : r() * 96), 2 + r() * r() * 40, 1 + r() * 4); } g.restore(); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function buildPlaces(c) {
  const { K, scene, mats, plots, PASS, lamp, lantern, bulb, glass, band, building, stall, place, box, barrel, sacks, post, railing, wallLamp, board, solid, camBox, string, pave, boat, smoke, water, E, W } = c, PI = Math.PI, TAU = PI * 2;
  const q = rng(3301), A = 0xffb36c, G = 0xffcd94, IRON = 0x2f3d3a, col = new THREE.Color();
  const bt = boards(); mats.name = patch(new THREE.MeshStandardMaterial({ map: bt, vertexColors: true, roughness: 0.6, emissive: 0xffffff, emissiveMap: bt, emissiveIntensity: 0.12 }));
  const nameBoard = (i, x, y, z, w) => { const h = w * 96 / 512, u = (i & 1) / 2, v = 1 - ((i >> 1) + 1) / 5; K.quad('name', [x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], [u, v, u + 0.5, v + 0.2]); K.box('wood', x - 0.04, y - 0.04, z - 0.07, w + 0.08, h + 0.08, 0.06, 0x3a2a20, { swap: true }); };
  const own = id => WALK.find(w => w.id === id);
  /** Card from the leaf atlas standing on (x,y,z); normals lean away from the heart of the plant for soft shading. */
  const card = (cell, x, y, z, w, h, yaw, pitch, tint, wind = [0, 1], n = null) => {
    const u = (cell & 1) * 0.5 + 0.004, v = (cell >> 1) * 0.5 + 0.004, k = 0.492, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), B = K.buf('leaf'), s = B.p.length / 3; col.set(tint);
    const P = (a, b) => [x + a * cy + b * sp * sy, y + b * cp, z - a * sy + b * sp * cy], N = n || [sy * 0.6, 0.75, cy * 0.6];
    for (const [a, b, U0, V0, t, sh] of [[-w / 2, 0, u, v + k, 0, 0.62], [w / 2, 0, u + k, v + k, 0, 0.62], [w / 2, h, u + k, v, 1, 1], [-w / 2, h, u, v, 1, 1]]) K.vert(B, ...P(a, b), ...N, U0, V0, col.r * sh, col.g * sh, col.b * sh, wind[t]);
    B.i.push(s, s + 1, s + 2, s, s + 2, s + 3); K.tris += 2;
  };
  const tint = () => q.pick([0xffffff, 0xe6ecd0, 0xd8e4c4, 0xf4e8c8, 0xc8d8b8]);

  // ---------------------------------------------------------------- walls
  /** Plain back wall in the current frame, width w along +x, with small windows; opening cuts a passage. */
  function rear(w, top, mat, color, wood, { open = null, gable = 0, y0 = 0, first = 3.6, dark = 0.8 } = {}) {
    const o = q() * 6, cc = new THREE.Color(color).multiplyScalar(dark), H = open ? [{ x: open[0], w: open[1] - open[0], y: 0, h: 2.95 }] : [];
    if (!open) for (let x = 0.7 + q(); x < w - 1.4; x += q.range(2, 3.4)) if (q.chance(0.6)) { H.push({ x, w: 0.8, y: 1.25, h: 1.05 }); pane(x, 1.25, 0.8, 1.05, wood); }
    if (y0 < 0) K.wall('stone', 0, y0, w, 0.05, 0.02, 0x8a8478, o); band(mat, w, 0, first, 0, cc, H, o, 0.5);
    for (let y = first, n = 0; y < top - 0.4; y += 2.85, n++) { const y1 = Math.min(top, y + 2.85), L = []; if (y1 - y > 2.3) for (let x = 0.5 + q() * 0.9; x < w - 1.2; x += q.range(1.9, 3)) if (q.chance(0.7)) { const h = q.range(1.1, 1.45); L.push({ x, w: 0.85, y: y + 0.8, h }); pane(x, y + 0.8, 0.85, h, wood); } band(mat, w, y, y1, 0, cc, L, o, 0.9); if (q.chance(0.5)) K.box('stone', 0, y - 0.05, 0, w, 0.1, 0.06, 0x8a8276); }
    if (gable) K.quad(mat, [0, top, 0], [w, top, 0], [w / 2, top + gable, 0], [w / 2, top + gable, 0], [0, 0, w / 6, gable / 6], cc);
    const x = q.range(0.2, w - 0.3); K.tube('metal', [[x, top, 0.08], [x, 0.3, 0.08], [x + 0.1, 0.1, 0.16]], 0.045, 6, 0x33302c); for (let y = 1; y < top; y += 2.4) K.box('metal', x - 0.07, y, 0, 0.14, 0.05, 0.09, 0x2a2826);
  }
  function pane(x, y, w, h, wood) { glass(x, y, w, h, -0.17, q.chance(0.42)); K.box('wood', x - 0.07, y - 0.09, 0, w + 0.14, 0.09, 0.12, wood, { swap: true }); K.box('wood', x - 0.07, y + h, 0, w + 0.14, 0.1, 0.05, wood, { swap: true }); K.box('wood', x + w / 2 - 0.02, y, -0.15, 0.04, h, 0.03, wood); K.box('wood', x, y + h * 0.5, -0.15, w, 0.035, 0.03, wood, { swap: true }); }
  /** Back of an existing house. */
  const backOf = n => { const p = plots[n]; K.frame(p.x, 0, p.z, p.yaw); K.push(p.w, 0, -p.D, PI); rear(p.w, p.top, p.mat, p.col, p.wood, { open: PASS[n] && [p.w - PASS[n][1], p.w - PASS[n][0]], gable: p.gable }); K.pop(); };

  /** Covered ways: walls wherever the walkable rectangles stop, a timber ceiling above. */
  function covered(ids, h, mat, color) {
    for (const id of ids) {
      const R = own(id), edge = (x, z, dx, dz) => !isOpen(x + dx * CELL, z + dz * CELL) && !isWater(x + dx * CELL, z + dz * CELL);
      for (const [dx, dz, yaw] of [[-1, 0, E], [1, 0, W], [0, -1, 0], [0, 1, PI]]) { const along = dx ? 'z' : 'x', a0 = dx ? R.z0 : R.x0, a1 = dx ? R.z1 : R.x1, fix = dx ? (dx < 0 ? R.x0 : R.x1) : (dz < 0 ? R.z0 : R.z1); let from = null;
        for (let a = a0; a <= a1; a += CELL) { const m = a + CELL / 2, on = a < a1 && (along === 'z' ? edge(fix - dx * 0.25, m, dx, 0) : edge(m, fix - dz * 0.25, 0, dz)); if (on && from === null) from = a; if (!on && from !== null) { const L = a - from, cx = along === 'z' ? fix : (dz < 0 ? from : a), cz = along === 'z' ? (dx < 0 ? a : from) : fix; K.frame(cx, 0, cz, yaw); K.wall(mat, 0, 0, L, h, 0, color, q() * 3, 0.45); K.box('stone', 0, 0, 0, L, 0.28, 0.05, 0x8a8478, { ao: 0.5 }); from = null; } } }
      const w = R.x1 - R.x0, d = R.z1 - R.z0; K.frame(R.x0, 0, R.z0); K.quad('wood', [0, h, 0], [w, h, 0], [w, h, d], [0, h, d], [0, 0, w / 2, d / 2], 0x5a4838); addCollider({ x0: R.x0 - 0.2, x1: R.x1 + 0.2, z0: R.z0, z1: R.z1, y0: h - 0.05, y1: 14, body: false });
      if (w > d) for (let x = 0.5; x < w; x += 1.35) K.box('wood', x, h - 0.2, 0, 0.16, 0.2, d, 0x4a3a2e); else for (let z = 0.5; z < d; z += 1.35) K.box('wood', 0, h - 0.2, z, w, 0.2, 0.16, 0x4a3a2e, { swap: true });
    }
  }
  const zone = (t, f) => { K.tag = t; f(); K.tag = null; };

  // ================================================================ passages
  zone('cut', () => {
    pave(-13, 19.5, -6, 22.5, 0.001, 0xe8dccb); pave(-29.5, 6, -27, 13, 0.001, 0xd8dce0);
    covered(['cutW'], 2.95, 'plaster', 0x9a8468); covered(['tow'], 2.95, 'brick', 0xa8988c);
    K.frame(-9.5, 0, 21); droplight(0, 2.35, 0, 0.17, A, 0.9); droplight(-2.6, 2.45, 0.9, 0.13, 0xff946a, 0.5); K.frame(-28.25, 0, 9.5); droplight(0, 2.4, 0, 0.16, A, 0.8);
    // dyed skeins drying under Dyer's Arch
    for (let i = 0; i < 9; i++) { const dye = q.pick([0x8a2e2a, 0x2c5a7a, 0xc08a30, 0x5a3a6a, 0x3f7a5a]), z = 22.32, x = -12.4 + i * 0.66; K.frame(x, 0, z); K.sheet('cloth', 6, 6, (u, v) => [u * 0.42, 2.6 - v * 1.15 + Math.sin(u * PI) * -0.08 * v, -Math.sin(u * 19) * 0.022 - 0.03], (u, v) => new THREE.Color(dye).multiplyScalar(0.75 + 0.35 * Math.sin(u * 19) ** 2), (u, v) => v * 0.6, 0.5, 1.1); }
    K.tube('wood', [[-5.92, 2.62, -0.02], [1.14, 2.62, -0.02]], 0.025, 8, 0x5a4636); for (const X of [-5.4, -2.35, 0.62]) K.tube('metal', [[X, 2.97, -0.02], [X, 2.66, -0.02], [X + 0.035, 2.6, -0.02], [X, 2.585, -0.02]], 0.009, 5, 0x26221f);
  });

  // ================================================================ canal and bridge
  zone('garden', () => {
    for (const n of [35, 34, 33, 6, 5, 4, 3]) backOf(n); pave(-30, 13, -16, 14.5, 0.001, 0xd8dce0);
    const wy = -0.75, CX = (CANAL.x0 + CANAL.x1) / 2, L = CANAL.x1 - CANAL.x0, bank = (x, z, yaw, w) => { K.frame(x, 0, z, yaw); K.wall('stone', 0, -2, w, 0.06, 0, 0x98907f, q() * 3, 0.5); K.box('stone', 0, -0.04, -0.34, w, 0.12, 0.42, 0xb0a694); for (let i = 0.6; i < w; i += 2.4) { K.lathe('metal', i, -0.4, 0.05, [[0.08, -0.02], [0.1, 0], [0.08, 0.02]], 10, 0x2a2826); } K.quad('stone', [0, wy - 0.05, 0.012], [w, wy - 0.05, 0.012], [w, wy + 0.2, 0.012], [0, wy + 0.2, 0.012], [0, 0, w / 3, 0.08], 0x4a5238); };
    bank(-30, 14.5, 0, 14); bank(-16, 19.5, PI, 14); // both banks
    K.frame(-30, 0, 19.5); K.box('stone', -0.35, -2, 0, 0.42, 2.1, 21, 0xa89c8a, { skip: 'b' }); K.box('stone', -0.35, -2, -6.5, 0.42, 2.1, 1.5, 0xa89c8a, { skip: 'b' }); K.box('stone', -0.35, -2, -13.5, 0.42, 2.1, 7, 0xa89c8a, { skip: 'b' });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(L, 5, 28, 10), water.material); m.rotation.x = -PI / 2; m.position.set(CX, wy, 17); scene.add(m); c.canal = m;
    // the bridge: an elliptical barrel with a stone face, setts on the back, parapets with a heron on each pier
    const H = 1.02, ring = z => { const t = (z - 17) / 2.35; return Math.abs(t) < 1 ? wy - 0.2 + (H + 0.35 + 0.2) * Math.sqrt(1 - t * t) : -2; }, N = 40, z0 = 12.8, z1 = 21.2, top = z => heightAt(-28, z);
    K.frame(-28.25, 0, 17);
    for (const s of [-1, 1]) { const X = s * 1.42, B = K.buf('stone'); for (let i = 0; i < N; i++) { const a = z0 + (z1 - z0) * i / N, b = z0 + (z1 - z0) * (i + 1) / N, P = [[X, ring(a), a - 17], [X, ring(b), b - 17], [X, top(b) + 0.04, b - 17], [X, top(a) + 0.04, a - 17]]; if (s < 0) K.quad('stone', P[0], P[1], P[2], P[3], [a / 3, ring(a) / 3, b / 3, top(b) / 3], 0xb4aa98, 0.75); else K.quad('stone', P[1], P[0], P[3], P[2], [b / 3, ring(b) / 3, a / 3, top(a) / 3], 0xb4aa98, 0.75); }
      for (let i = 0; i < 15; i++) { const a = PI * (i + 0.5) / 15, Z = Math.cos(a) * 2.46, Y = wy - 0.2 + Math.sin(a) * (H + 0.58), na = Math.atan2(Math.sin(a) / (H + 0.58), Math.cos(a) / 2.46); K.push(X + s * 0.02, Y, Z, 0, PI / 2 - na, 0); K.box('stone', -0.05, -0.17, -0.24, 0.1, 0.36, 0.46, i === 7 ? 0xd0c4ae : tint2()); K.pop(); }
      // parapet follows the hump
      const pz0 = 14.1, pz1 = 19.9, M = 18; for (let i = 0; i < M; i++) { const a = pz0 + (pz1 - pz0) * i / M, b = pz0 + (pz1 - pz0) * (i + 1) / M, x0 = s > 0 ? 1.18 : -1.42, x1 = x0 + 0.24, ya = top(a), yb = top(b); for (const [y0, y1, p, cc] of [[-0.05, 0.72, 0, 0xa89e8c], [0.72, 0.84, 0.05, 0xc4b8a2]]) { const F = [[x0 - p, a - 17, ya], [x1 + p, a - 17, ya], [x1 + p, b - 17, yb], [x0 - p, b - 17, yb]], v = (k, y) => [F[k][0], F[k][2] + y, F[k][1]], uv = [a / 3, y0 / 3, b / 3, y1 / 3]; K.quad('stone', v(2, y0), v(1, y0), v(1, y1), v(2, y1), uv, cc, 0.7); K.quad('stone', v(0, y0), v(3, y0), v(3, y1), v(0, y1), uv, cc, 0.7); K.quad('stone', v(3, y1), v(2, y1), v(1, y1), v(0, y1), uv, cc); if (!i) K.quad('stone', v(1, y0), v(0, y0), v(0, y1), v(1, y1), [0, 0, 0.1, 0.3], cc); if (i === M - 1) K.quad('stone', v(3, y0), v(2, y0), v(2, y1), v(3, y1), [0, 0, 0.1, 0.3], cc); } }
      addCollider({ x0: -28.25 + (s > 0 ? 1.12 : -1.5), x1: -28.25 + (s > 0 ? 1.5 : -1.12), z0: pz0 - 0.05, z1: pz1 + 0.05, y0: -2, y1: 1.4, cam: false });
      for (const z of [pz0, pz1]) { const x = s * 1.3, y = top(z); K.box('stone', x - 0.2, -0.3, z - 17.2, 0.4, y + 1.35, 0.4, 0xb8ac98); K.box('stone', x - 0.25, y + 1.05, z - 17.25, 0.5, 0.1, 0.5, 0xc8bca8); K.push(x, y + 1.15, z - 17); lampHead(0, 0, 0); K.pop(); } }
    // deck
    { const X0 = -1.25, X1 = 1.25, M = 24; for (let i = 0; i < M; i++) { const a = z0 + (z1 - z0) * i / M, b = z0 + (z1 - z0) * (i + 1) / M, y = z => top(z) + 0.004; K.quad('sett', [X0, y(b), b - 17], [X1, y(b), b - 17], [X1, y(a), a - 17], [X0, y(a), a - 17], [(X0 - 28.25) / 4, -b / 4, (X1 - 28.25) / 4, -a / 4], 0xf0e8dc); } }
    // the culvert where the canal goes under the houses
    K.frame(-16, 0, 13, W); rear(6.5, 10.6, 'brick', 0xb8a090, 0x59402f, { y0: -2 }); K.push(4, 0, 0.03); K.sheet('plain', 16, 1, (u, v) => { const a = PI * (1 - u); return [Math.cos(a) * 1.7, -0.95 + v * (0.15 + Math.sin(a) * 1.55), 0]; }, 0x050607); for (let i = 0; i < 13; i++) { const a = PI * (i + 0.5) / 13; K.push(Math.cos(a) * 1.85, -0.8 + Math.sin(a) * 1.7, 0.02, 0, 0, a - PI / 2); K.box('stone', -0.2, -0.17, 0, 0.4, 0.34, 0.08, tint2()); K.pop(); } for (let x = -1.4; x < 1.5; x += 0.35) K.cyl('metal', x, -0.8, 0.03, 0.016, Math.sqrt(Math.max(0, 1 - (x / 1.7) ** 2)) * 1.55, 5, 0x2a2622); K.pop();
    K.frame(-16, 0, 19.5); rear(3, 10.6, 'brick', 0xb8a090, 0x59402f);
    // landing: the wish-lantern table, crates, a skiff
    K.frame(-21.5, 0, 13.42); for (const [x, z] of [[-0.62, -0.2], [0.58, -0.2], [-0.62, 0.2], [0.58, 0.2]]) K.box('wood', x, 0, z - 0.02, 0.05, 0.74, 0.05, 0x59402f); K.box('wood', -0.7, 0.74, -0.27, 1.4, 0.045, 0.54, 0x7d5a3e, { swap: true }); solid(-0.7, -0.27, 1.4, 0.54, 0.8);
    for (let i = 0; i < 8; i++) paperBoat(K, -0.54 + (i % 4) * 0.35, 0.79, -0.12 + (i >> 2) * 0.24, 0.85, q.range(-0.4, 0.4), q.pick([0xf0e0c0, 0xe8c8a0, 0xd8e0dc])); lantern(-0.62, 1.0, 0.1, 0.09, G, 0.5); K.tube('metal', [[-0.62, 0.78, -0.04], [-0.62, 1.16, -0.04], [-0.62, 1.2, 0.03], [-0.62, 1.17, 0.1], [-0.62, 1.09, 0.1]], 0.006, 5, 0x2a2622); K.lathe('metal', -0.62, 0.785, -0.04, [[0.05, 0], [0.045, 0.012], [0.001, 0.016]], 10, 0x2a2622); nameBoard(7, -0.6, 0.3, 0.27, 1.2);
    wallLampAt(-24.2, 13, 0, 0.9); wallLampAt(-18.4, 13, 0, 0.8); barrel0(-16.5, 13.5); barrel0(-17.2, 13.4); sacks0(-18.6, 13.35);
    boat(-22.6, 18.5, E, 4.6, 0x35605a, 0xc0ae84, false, -1, [[-19.9, -0.4, 19.42], [-25.3, -0.4, 19.42]], { garden: true, wall: 19.5, axis: 'z' }); boat(-18.6, 15.45, E + 0.02, 4, 0x74321f, 0x4a5a4c, false, 1, [[-16.3, -0.4, 14.58], [-20.9, -0.4, 14.58]], { garden: true, wall: 14.5, axis: 'z' });
    string([-26.6, 4.4, 13.05], [-26, 4.1, 21], 0.6, 'paper'); string([-22, 5.0, 13.05], [-20, 4.4, 22.4], 0.7, 'bulbs'); string([-17.6, 5.2, 13.05], [-15.6, 4.8, 22.4], 0.5, 'laundry');
  });
  function tint2() { return q.pick([0xc4b8a2, 0xb0a490, 0xa89c88, 0xbcae98]); }
  /** A lantern on a cord from the ceiling of a covered way. */
  function droplight(x, y, z, s, color, light) { lantern(x, y, z, s, color, light); K.tube('metal', [[x, y + s * 1.2, z], [x, 2.95, z]], 0.006, 4, 0x15120f); K.lathe('metal', x, 2.9, z, [[0.001, 0], [0.012, 0], [0.04, 0.05]], 8, 0x2a2622); }
  function lampHead(x, y, z) { K.lathe('metal', x, y, z, [[0.05, 0], [0.03, 0.08], [0.09, 0.12], [0.1, 0.13]], 8, 0x2a2c2a); for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.78; K.tube('metal', [[x + Math.cos(a) * 0.09, y + 0.13, z + Math.sin(a) * 0.09], [x + Math.cos(a) * 0.125, y + 0.392, z + Math.sin(a) * 0.125]], 0.008, 4, 0x2a2c2a); } K.lathe('metal', x, y + 0.36, z, [[0.001, 0.05], [0.12, 0.035], [0.146, 0.012], [0.15, 0.018], [0.09, 0.08], [0.03, 0.13], [0.02, 0.2], [0.001, 0.21]], 12, 0x2a2c2a); for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.78, b = a + 1.571, P = (t, r, h) => [x + Math.cos(t) * r, h, z + Math.sin(t) * r]; K.quad('roof', P(b, 0.09, y + 0.13), P(a, 0.09, y + 0.13), P(a, 0.124, y + 0.39), P(b, 0.124, y + 0.39), [0, 0, 1, 1], 0x9ab0a8); } K.lathe('metal', x, y + 0.285, z, [[0.001, 0], [0.024, 0], [0.028, 0.04], [0.02, 0.19]], 8, 0x2a2c2a); const p = K.world(x, y + 0.24, z); bulb(p, 0.055, 0xffb060, 5); lamp(x, y + 0.26, z, A, 0.62, 7, 0.9); }
  function wallLampAt(x, z, yaw, p) { K.frame(x, 0, z, yaw); wallLamp(0, 2.75, 0.02, p); }
  function barrel0(x, z) { K.frame(0, 0, 0); barrel(x, z, q.range(0.9, 1.1)); } function sacks0(x, z) { K.frame(0, 0, 0); sacks(x, z, 3); }

  // ================================================================ Halfmoon Garden
  zone('garden', () => {
    const { x: X, z: Z } = GARDEN;
    // gravel-worn setts everywhere, turf on top in two half moons, a lawn by the river
    pave(-30, 21.2, -13, 40, 0.001, 0xe4dac4); pave(-27, 19.5, -13, 21.2, 0.001, 0xe4dac4); pave(-30, 19.5, -29.5, 21.2, 0.001, 0xe4dac4);
    const moon = (a0, a1, r0, r1) => { K.frame(X, 0, Z); const n = 22; for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, P = (t, r, y) => [Math.cos(t) * r, y, Math.sin(t) * r], g = 0.34; K.quad('turf', P(a, r1, g), P(a, r0, g), P(b, r0, g), P(b, r1, g), [i * 0.22, 0, i * 0.22 + 0.22, (r1 - r0) / 2], 0xe8f0d8); for (const [r, s] of [[r1, 1], [r0, -1]]) { const p = [P(b, r, 0), P(a, r, 0), P(a, r, g + 0.05), P(b, r, g + 0.05)], u = [i * 0.2, 0, i * 0.2 + 0.2, 0.13]; s > 0 ? K.quad('brick', ...p, u, 0xb09a88, 0.6) : K.quad('brick', p[1], p[0], p[3], p[2], u, 0xb09a88, 0.6); const w = 0.1; s > 0 ? K.quad('stone', P(b, r + 0.03, g + 0.05), P(a, r + 0.03, g + 0.05), P(a, r - w, g + 0.05), P(b, r - w, g + 0.05), u, 0xb8ac98) : K.quad('stone', P(b, r + w, g + 0.05), P(a, r + w, g + 0.05), P(a, r - 0.03, g + 0.05), P(b, r - 0.03, g + 0.05), u, 0xb8ac98); } }
      for (const t of [a0, a1]) { const P = (r, y) => [Math.cos(t) * r, y, Math.sin(t) * r], u = [0, 0, 0.5, 0.13]; t === a1 ? K.quad('brick', P(r0, 0), P(r1, 0), P(r1, 0.39), P(r0, 0.39), u, 0xb09a88, 0.6) : K.quad('brick', P(r1, 0), P(r0, 0), P(r0, 0.39), P(r1, 0.39), u, 0xb09a88, 0.6); }
      for (let i = 0; i < 13; i++) { const t = a0 + (a1 - a0) * (i + 0.5) / 13, h = (r1 - r0) / 2 - 0.05, r = (r0 + r1) / 2; for (const k of [-0.5, 0.5]) { const cx = X + Math.cos(t) * (r + k * h), cz = Z + Math.sin(t) * (r + k * h), e = 0.3; addCollider({ x0: cx - e, x1: cx + e, z0: cz - e, z1: cz + e, y0: 0, y1: 0.5, cam: false }); } }
      for (let i = 0; i < 190; i++) { const t = a0 + (a1 - a0) * (0.03 + 0.94 * q()), r = r0 + 0.2 + (r1 - r0 - 0.4) * q(), h = q.range(0.28, 0.62); card(3, Math.cos(t) * r, 0.33, Math.sin(t) * r, h * 1.05, h, q() * PI, q.range(-0.2, 0.2), tint(), [0, 0.5]); }
      for (let i = 0; i < 5; i++) { const t = a0 + (a1 - a0) * (i + 0.5) / 5, r = (r0 + r1) / 2; shrub(Math.cos(t) * r, 0.34, Math.sin(t) * r, q.range(0.42, 0.62)); } };
    moon(PI * 0.12, PI * 0.88, 2.75, 4.55); moon(PI * 1.12, PI * 1.88, 2.75, 4.55);
    // fountain basin
    K.frame(X, 0, Z); K.lathe('stone', 0, 0, 0, [[1.62, 0, 0.6], [1.62, 0.1], [1.5, 0.14], [1.46, 0.42], [1.58, 0.48], [1.58, 0.56], [1.32, 0.56], [1.28, 0.5], [1.26, 0.2]], 28, 0xb4a896); K.lathe('stone', 0, 0, 0, [[0.52, 0, 0.6], [0.5, 0.2], [0.34, 0.5], [0.26, 0.8], [0.24, 0.92], [0.3, 0.97], [0.3, 1.0], [0.26, 1.02], [0.42, 1.06], [0.56, 1.11], [0.645, 1.17], [0.665, 1.2], [0.655, 1.217], [0.62, 1.215], [0.58, 1.18], [0.4, 1.12], [0.001, 1.1]], 40, 0xb4a896); solid(-1.45, -1.1, 2.9, 2.2, 0.6); solid(-1.1, -1.45, 2.2, 2.9, 0.6);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(1.3, 30), water.material); pool.rotation.x = -PI / 2; pool.position.set(X, 0.44, Z); scene.add(pool); c.pool = pool; const bowl = new THREE.Mesh(new THREE.CircleGeometry(0.6, 40), water.material); bowl.rotation.x = -PI / 2; bowl.position.set(X, 1.198, Z); scene.add(bowl); c.bowl = bowl;
    // trees: a weeping willow over the river wall and an old pear
    willow(-27.6, 36.2); pear(-16.2, 34.6, 4.6); pear(-14.7, 27.4, 3.6);
    // river wall and rail
    K.frame(-30, 0, 19.5); K.box('stone', 0, 0, 1.75, 0.34, 0.62, 18.75, 0xa89c8a, { ao: 0.6 }); K.box('stone', -0.05, 0.62, 1.7, 0.44, 0.1, 18.85, 0xc0b49e); addCollider({ x0: -30, x1: -29.62, z0: 21.2, z1: 40, y0: -2, y1: 0.75, cam: false }); K.push(-0.0, 0, 0, -PI / 2); K.pop();
    { K.frame(-29.83, 0.72, 21.4, W); railing(0, 18.4, 0, 0, 0.42, IRON); }
    // canal-side rail on the garden bank
    { K.frame(-26.6, 0, 19.75); railing(0, 10.4, 0, 0, 0.95, IRON); addCollider({ x0: -27.05, x1: -16, z0: 19.5, z1: 19.9, y0: 0, y1: 1, cam: false }); }
    // houses along the far side, their backs to the river road
    let x = -13; for (const [w, f] of [[5.4, 3], [6.0, 4], [5.6, 3]]) { K.frame(x, 0, 40, PI); building(w, f, 'narrow', PI, { noShop: true }); x -= w; }
    // ivy up the east walls and the far houses
    for (const [ax, az, yaw, w, h] of [[-13, 31.5, W, 3.6, 5.2], [-13, 24.2, W, 1.6, 3.4], [-13, 36.5, W, 2.8, 4.4], [-23, 40, PI, 2.4, 3.2], [-17, 13, 0, 1.8, 3.6]]) { K.frame(ax, 0, az, yaw); for (let i = 0; i < w * h * 11; i++) { const u = q(), v = Math.pow(q(), 0.8), taper = 1 - v * 0.45, X0 = w * (0.5 + (u - 0.5) * taper), s = q.range(0.34, 0.62); card(2, X0, v * h - 0.1, 0.04 + q() * 0.16, s, s, q.range(-0.5, 0.5), q.range(-0.15, 0.35), tint(), [0.05, 0.25], [q.range(-0.3, 0.3), 0.35, 0.9]); } }
    // benches facing the water and the fountain
    for (const [bx, bz, yaw] of BENCHES) bench(bx, bz, yaw);
    // a barrel organ on its handcart
    K.frame(-19.4, 0, 38.15, PI); K.tube('metal', [[-0.65, 0.36, 0], [0.65, 0.36, 0]], 0.022, 7, 0x2a2622); for (const s of [-0.4, 0.34]) { K.box('wood', s, 0.33, -0.05, 0.06, 0.24, 0.1, 0x4a2a1c); K.box('wood', s, 0, -0.29, 0.06, 0.57, 0.05, 0x4a2a1c); } K.box('wood', -0.5, 0.62, -0.26, 1.0, 0.62, 0.5, 0x6a2e22); K.box('wood', -0.56, 1.24, -0.31, 1.12, 0.05, 0.6, 0x4a2a1c); K.box('wood', -0.56, 0.56, -0.31, 1.12, 0.07, 0.6, 0x4a2a1c); for (let i = 0; i < 11; i++) { const X = -0.4 + i * 0.08; K.cyl('metal', X, 0.74, 0.255, 0.024, 0.2 + 0.2 * Math.abs(i - 5) / 5, 8, 0xc09a50); } for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU; p.push([s * 0.62, 0.36 + Math.sin(a) * 0.34, Math.cos(a) * 0.34]); } K.tube('metal', p, 0.022, 5, 0x3a2a20); for (let i = 0; i < 4; i++) { const a = i * PI / 4; K.tube('wood', [[s * 0.62, 0.36 + Math.sin(a) * 0.33, Math.cos(a) * 0.33], [s * 0.62, 0.36 - Math.sin(a) * 0.33, -Math.cos(a) * 0.33]], 0.013, 4, 0x8a5a3a); } } K.tube('metal', [[0.5, 0.95, -0.1], [0.64, 0.95, -0.1], [0.64, 1.1, -0.18], [0.74, 1.1, -0.18]], 0.014, 5, 0xc09a50); solid(-0.7, -0.4, 1.4, 0.75, 1.2);
    // potting table and cold frame for the gardener
    K.frame(-14.1, 0, 38.3, W); K.box('wood', -0.8, 0.76, -0.3, 1.6, 0.05, 0.6, 0x7d5a3e, { swap: true }); for (const a of [-0.75, 0.69]) for (const b of [-0.26, 0.2]) K.box('wood', a, 0, b, 0.06, 0.76, 0.06, 0x59402f); for (let i = 0; i < 9; i++) pot(-0.65 + (i % 5) * 0.32, 0.81, -0.12 + (i / 5 | 0) * 0.24, 0.4); solid(-0.8, -0.3, 1.6, 0.6, 0.9);
    for (const [px, pz] of [[-13.5, 23.2], [-13.6, 33.6], [-20, 39.4], [-25.2, 39.4], [-16.6, 20.5], [-20.6, 20.5]]) { K.frame(px, 0, pz); pot(0, 0, 0, 1.25); solid(-0.24, -0.24, 0.48, 0.48, 0.6); }
    // unlit lamp standards; the flames belong to the pastimes
    for (const [lx, lz] of LAMPS) { K.frame(lx, 0, lz); K.lathe('metal', 0, 0, 0, [[0.17, 0], [0.15, 0.2], [0.07, 0.34], [0.05, 1.0], [0.065, 1.05], [0.04, 1.1], [0.034, 1.93], [0.05, 1.95], [0.036, 1.97], [0.09, 2.0], [0.112, 2.02], [0.112, 2.04], [0.001, 2.04]], 14, IRON); K.lathe('metal', 0, 2.035, 0, [[0.03, 0], [0.02, 0.02], [0.012, 0.03], [0.012, 0.075], [0.02, 0.085], [0.001, 0.09]], 8, 0x8a6a38); for (const [y, r0] of [[2.03, 0.104], [2.41, 0.152]]) K.tube('metal', Array.from({ length: 25 }, (_, i) => [Math.cos(i / 12 * PI) * r0, y, Math.sin(i / 12 * PI) * r0]), 0.009, 5, IRON);
      for (let i = 0; i < 6; i++) { const a = i * TAU / 6, b = a + TAU / 6, P = (t, r, y) => [Math.cos(t) * r, y, Math.sin(t) * r]; K.quad('roof', P(b, 0.101, 2.04), P(a, 0.101, 2.04), P(a, 0.15, 2.41), P(b, 0.15, 2.41), [0, 0, 1, 1], 0x9ab0a8); } for (let i = 0; i < 6; i++) { const a = i * TAU / 6; K.tube('metal', [[Math.cos(a) * 0.1, 2.03, Math.sin(a) * 0.1], [Math.cos(a) * 0.154, 2.424, Math.sin(a) * 0.154]], 0.008, 4, IRON); } K.lathe('metal', 0, 2.38, 0, [[0.001, 0.045], [0.15, 0.03], [0.185, 0.012], [0.19, 0.02], [0.15, 0.065], [0.085, 0.12], [0.055, 0.16], [0.06, 0.2], [0.075, 0.21], [0.03, 0.25], [0.014, 0.28], [0.022, 0.31], [0.001, 0.34]], 16, IRON); solid(-0.13, -0.13, 0.26, 0.26, 2.4); lamp(0, 2.2, 0, 0xffc080, 1.7, 9, 0); }
    string([-13.05, 4.8, 28], [-13.05, 3.9, 33.8], 0.3, 'bulbs', { dirs: [[1, 0, 0]] });
  });
  function pot(x, y, z, s) { K.lathe('plain', x, y, z, [[0.1 * s, 0, 0.5], [0.15 * s, 0.2 * s], [0.18 * s, 0.22 * s], [0.18 * s, 0.27 * s], [0.14 * s, 0.27 * s], [0.02, 0.24 * s]], 11, q.pick([0x8a5238, 0x7a4a34, 0x9a6248])); for (let i = 0; i < 5; i++) { const h = q.range(0.3, 0.5) * s; card(q.chance(0.6) ? 3 : 0, x + q.range(-0.04, 0.04) * s, y + 0.2 * s, z + q.range(-0.04, 0.04) * s, h, h, i * 0.63, q.range(-0.3, 0.3), tint(), [0, 0.4]); } }
  function shrub(x, y, z, R) { for (let i = 0; i < 46; i++) { const a = q() * TAU, e = q() * PI * 0.5, n = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)], s = q.range(0.28, 0.44), k = R * q.range(0.75, 1); card(0, x + n[0] * k, y + n[1] * k * 0.95 - s * 0.3, z + n[2] * k, s, s, q() * PI, q.range(-0.6, 0.6), tint(), [0.05, 0.22], n); } }
  function bench(x, z, yaw) { K.frame(x, 0, z, yaw); for (let i = 0; i < 4; i++) K.box('wood', -0.85, 0.44, -0.2 + i * 0.12, 1.7, 0.04, 0.1, 0x7a5a40, { swap: true }); for (let i = 0; i < 3; i++) K.box('wood', -0.85, 0.62 + i * 0.13, -0.3 - i * 0.02, 1.7, 0.09, 0.03, 0x7a5a40, { swap: true }); for (const s of [-0.72, 0.67]) { K.box('metal', s, 0, -0.18, 0.05, 0.44, 0.42, IRON); K.tube('metal', [[s + 0.025, 0.44, -0.22], [s + 0.025, 0.95, -0.34]], 0.02, 5, IRON); } solid(-0.85, -0.32, 1.7, 0.56, 0.5); }
  function limb(a, b, r0, r1, bend = 0.12, color = 0x5a4a3c) { const n = 6, p = []; for (let i = 0; i <= n; i++) { const t = i / n, w = Math.sin(t * PI) * bend; p.push([a[0] + (b[0] - a[0]) * t + w * Math.sin(a[2] * 9 + 1), a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t + w * Math.cos(a[0] * 7)]); } for (let i = 0; i < n; i++) K.tube('wood', [p[i], p[i + 1]], r0 + (r1 - r0) * (i + 0.5) / n, 7, color); return p; }
  function crown(cx, cy, cz, R, n, cell, size, ty = 0.75) { for (let i = 0; i < n; i++) { const a = q() * TAU, u = q.range(-0.75, 1), k = Math.pow(q(), 0.35), s = Math.sqrt(1 - u * u), N = [Math.cos(a) * s, u, Math.sin(a) * s], h = q.range(0.8, 1.2) * size, dark = 0.55 + 0.45 * k; col.set(tint()).multiplyScalar(dark); card(cell, cx + N[0] * R * k, cy + N[1] * R * k * ty - h / 2, cz + N[2] * R * k, h, h, q() * PI, q.range(-0.7, 0.7), col.getHex(), [0.12, 0.3], N); } }
  function pear(x, z, H) { K.frame(x, 0, z); const f = [0, H * 0.42, 0]; limb([0, -0.1, 0], f, 0.2, 0.14); for (let i = 0; i < 6; i++) { const a = i * 1.05 + q(), R = H * 0.27, e = [Math.cos(a) * R, H * q.range(0.62, 0.86), Math.sin(a) * R]; limb(f, e, 0.085, 0.03, 0.2); crown(...e, H * 0.21, 62, 0, 0.62); } crown(0, H * 0.86, 0, H * 0.25, 80, 0, 0.66); solid(-0.22, -0.22, 0.44, 0.44, 3); K.lathe('stone', 0, 0, 0, [[0.62, 0, 0.6], [0.62, 0.12], [0.5, 0.12], [0.5, 0.04]], 16, 0xa89c88); }
  function willow(x, z) { K.frame(x, 0, z); const f = [0.25, 2.3, -0.1]; limb([0, -0.1, 0], f, 0.34, 0.24, 0.1, 0x5f5446); for (let i = 0; i < 9; i++) { const a = i * 0.7 + q() * 0.4, R = q.range(1.5, 2.5), e = [Math.cos(a) * R, q.range(3.9, 4.9), Math.sin(a) * R]; limb(f, e, 0.12, 0.04, 0.3, 0x5f5446); for (let j = 0; j < 17; j++) { const b = q() * TAU, d = q() * 0.95, w = q.range(0.8, 1.15), h = q.range(1.7, 2.9), X = e[0] + Math.cos(b) * d, Zz = e[2] + Math.sin(b) * d, Y = e[1] + q.range(-0.1, 0.55); hang(X, Y, Zz, w, h, q() * PI, Math.hypot(X, Zz)); } } crown(0, 4.7, 0, 1.7, 90, 0, 0.7); solid(-0.36, -0.36, 0.72, 0.72, 3); }
  function hang(x, y, z, w, h, yaw, R) { // a streamer pinned at the top, free at the foot
    const u = 0.504, v = 0.004, k = 0.492, B = K.buf('leaf'), s = B.p.length / 3, cy = Math.cos(yaw), sy = Math.sin(yaw), n = [x / (R + 0.6), 0.55, z / (R + 0.6)]; col.set(tint()); h = Math.min(h, y - 0.9);
    for (let j = 0; j <= 3; j++) for (const a of [-1, 1]) { const t = j / 3, sh = 1 - t * 0.12; K.vert(B, x + a * w / 2 * cy + x / R * t * t * 0.25, y - t * h, z - a * w / 2 * sy + z / R * t * t * 0.25, ...n, u + (a + 1) / 2 * k, v + t * k, col.r * sh, col.g * sh, col.b * sh, 0.1 + t * t * 0.9); }
    for (let j = 0; j < 3; j++) { const a = s + j * 2; B.i.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); K.tris += 2; } }

  // ================================================================ Weighhouse Market
  zone('cut', () => {
    pave(6, 31.5, 15, 34.5, 0.001, 0xd8d0c4); pave(13, 34.5, 15, 37, 0.001, 0xd8d0c4); pave(19.5, 30, 22, 37, 0.001, 0xd8d0c4);
    covered(['cutE', 'cutE2'], 2.95, 'brick', 0xb0a090); covered(['cutS'], 2.95, 'brick', 0xa89890);
    K.frame(9, 0, 33); droplight(0, 2.35, 0, 0.17, A, 0.9); K.frame(14, 0, 33.5); droplight(0, 2.35, 0, 0.17, G, 0.9); K.frame(20.75, 0, 32.4); droplight(0, 2.35, 0, 0.16, A, 0.8); K.frame(20.75, 0, 35.4); droplight(0, 2.4, 0, 0.13, 0xff946a, 0.6);
    // coopers' staves and hoops along the first cut; coils of rope along the second
    for (let i = 0; i < 4; i++) barrel0(7.4 + i * 0.72, 34.1); K.frame(12.4, 0, 31.62); for (let i = 0; i < 12; i++) { K.push(i * 0.17, 0, 0.04, 0, -0.1); K.box('wood', 0, 0, 0, 0.11, q.range(1.5, 2.1), 0.025, q.pick([0x8a6a48, 0x7a5a3e, 0x9a7a54])); K.pop(); }
    for (let i = 0; i < 7; i++) { K.frame(19.5, 1.2 + (i % 2) * 0.75, 31.2 + i * 0.8, E); const p = []; for (let j = 0; j <= 130; j++) { const a = j / 130 * TAU * 5, R = 0.2 + 0.016 * Math.sin(a * 0.83 + i); p.push([Math.cos(a) * R, Math.sin(a) * R * 1.25, 0.03 + j * 0.00074]); } K.tube('cloth', p, 0.016, 4, q.pick([0xb09a70, 0x9a8458, 0xc0ac84])); K.box('wood', -0.03, 0.2, 0, 0.06, 0.05, 0.16, 0x4a3a2e); }
  });
  zone('hall', () => {
    pave(13, 37, 31, 55, 0, 0xf4ead8);
    // walls: brick piers and blind arches
    const wallH = 4.7, side = (x, z, yaw, w, holes = []) => { K.frame(x, 0, z, yaw); band('brick', w, 0, wallH, 0, 0xc8b4a4, holes.map(([a, b]) => ({ x: a, w: b - a, y: 0, h: 2.95 })), q() * 3, 0.5); K.box('stone', 0, wallH - 0.1, 0, w, 0.2, 0.2, 0xb8ac98);
      const n = Math.round(w / 4.5); for (let i = 0; i <= n; i++) { const X = Math.min(w - 0.24, Math.max(-0.24, i * w / n - 0.24)); if (holes.some(([a, b]) => X + 0.5 > a && X < b)) continue; K.box('brick', X, 0, 0, 0.48, wallH, 0.14, 0xb8a494, { ao: 0.5 }); K.box('stone', X - 0.04, 0, 0, 0.56, 0.4, 0.2, 0xa89c88, { ao: 0.5 }); }
      for (let i = 0; i < n; i++) { const cx = (i + 0.5) * w / n; if (holes.some(([a, b]) => cx > a - 1.6 && cx < b + 1.6)) continue; for (let j = 0; j < 13; j++) { const a = PI * (j + 0.5) / 13; K.push(cx + Math.cos(a) * 1.5, 2.6 + Math.sin(a) * 1.5, 0.0, 0, 0, a - PI / 2); K.box('stone', -0.19, -0.12, 0, 0.38, 0.24, 0.06, tint2()); K.pop(); } K.box('stone', cx - 1.62, 2.5, 0, 3.24, 0.1, 0.06, 0xb0a490); } };
    side(13, 55, E, 18); side(31, 37, W, 18); side(13, 37, 0, 18, [[0.02, 2], [6.5, 9]]); side(31, 55, PI, 18);
    K.frame(13, 0, 37); nameBoard(4, 6.75, 3.1, 0.16, 2); nameBoard(2, 0.2, 3.1, 0.16, 1.7);
    // iron: columns, brackets, arched ribs, purlins, glass
    const c0 = 5.5, c1 = 12.5, eave = 4.75, spring = 6.4, ridge = 9.9, bays = [0, 4.5, 9, 13.5, 18], arc = t => [9 - Math.cos(t * PI) * 3.5, spring + 0.5 + Math.sin(t * PI) * (ridge - spring - 0.5)]; K.frame(13, 0, 37);
    for (const z of bays) { const inner = z > 0 && z < 18; for (const X of [c0, c1]) { if (inner) { K.lathe('metal', X, 0, z, [[0.24, 0], [0.24, 0.12], [0.17, 0.2], [0.13, 0.9], [0.16, 0.95], [0.11, 1.02], [0.095, 4.6], [0.14, 4.7], [0.2, 4.95], [0.2, 5.02]], 12, IRON); solid(X - 0.18, z - 0.18, 0.36, 0.36, 5); K.box('metal', X - 0.06, 5, z - 0.06, 0.12, spring - 4.4, 0.12, IRON);
          for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * PI / 2; p.push([X, 4.6 + Math.sin(a) * 1.72, z + s * (1.3 - Math.cos(a) * 1.3)]); } K.tube('metal', p, 0.035, 5, IRON); K.tube('metal', Array.from({ length: 17 }, (_, i) => [X, 6.06 + Math.sin(i / 8 * PI) * 0.21, z + s * (0.27 + Math.cos(i / 8 * PI) * 0.21)]), 0.016, 5, IRON); } } }
      const p = []; for (let i = 0; i <= 18; i++) p.push([...arc(i / 18), z]); K.tube('metal', p, 0.06, 6, IRON); K.tube('metal', [[c0, spring, z], [c1, spring, z]], 0.03, 5, IRON); for (let i = 2; i < 18; i += 2) { const a = arc(i / 18); K.tube('metal', [[a[0], spring, z], [a[0], a[1], z]], 0.016, 4, IRON); }
      for (const [a, b] of [[0, c0], [18, c1]]) { K.tube('metal', [[a, eave, z], [b, spring - 0.1, z]], 0.05, 6, IRON); K.tube('metal', [[a, eave, z], [b, eave, z]], 0.026, 5, IRON); for (let i = 1; i < 5; i++) { const t = i / 5; K.tube('metal', [[a + (b - a) * t, eave, z], [a + (b - a) * t, eave + (spring - 0.1 - eave) * t, z]], 0.014, 4, IRON); } } }
    for (const X of [c0, c1]) { K.box('metal', X - 0.05, spring - 0.12, 0, 0.1, 0.16, 18, IRON); K.box('metal', X - 0.05, spring + 0.48, 0, 0.1, 0.08, 18, IRON); for (let z = 0.45; z < 18; z += 0.45) K.box('metal', X - 0.012, spring, z, 0.024, 0.5, 0.024, IRON); }
    for (let i = 1; i < 12; i++) { const a = arc(i / 12); K.box('metal', a[0] - 0.025, a[1] - 0.02, 0, 0.05, 0.05, 18, IRON); } for (let i = 1; i < 4; i++) for (const s of [0, 1]) { const t = i / 4, X = s ? 18 - 5.5 * t : 5.5 * t; K.box('metal', X - 0.02, eave + (spring - 0.1 - eave) * t, 0, 0.04, 0.05, 18, IRON); }
    for (let b = 0; b < 4; b++) { const z0 = bays[b] + 0.03, z1 = bays[b + 1] - 0.03, g = () => q.pick([0x8aa09a, 0x7c948e, 0x94a8a0, 0x6f8680]); for (let i = 0; i < 12; i++) { const a = arc(i / 12), d = arc((i + 1) / 12); K.quad('roof', [a[0], a[1], z0], [a[0], a[1], z1], [d[0], d[1], z1], [d[0], d[1], z0], [0, 0, 1, 1], g()); } for (const s of [0, 1]) for (let i = 0; i < 3; i++) { const X = t => s ? 18 - 5.5 * t : 5.5 * t, Y = t => eave + 0.05 + (spring - 0.1 - eave) * t, t0 = i / 3, t1 = (i + 1) / 3; K.quad('roof', [X(t0), Y(t0), z0], [X(t0), Y(t0), z1], [X(t1), Y(t1), z1], [X(t1), Y(t1), z0], [0, 0, 1, 1], g()); } }
    // fan lights in both gable ends
    for (const z of [0.02, 17.98]) { for (let i = 0; i < 12; i++) { const a = arc(i / 12), d = arc((i + 1) / 12); K.quad('roof', [a[0], spring, z], [d[0], spring, z], [d[0], d[1], z], [a[0], a[1], z], [0, 0, 1, 1], 0x9ab0a8); } for (let i = 1; i < 8; i++) { const a = arc(i / 8); K.tube('metal', [[9, spring, z], [a[0], a[1], z]], 0.02, 4, IRON); } for (const [a, b] of [[0, c0], [c1, 18]]) K.wall('brick', a, eave - 0.05, b, spring + 0.2, z > 9 ? 17.99 : 0.01, 0xb8a494); }
    // enamel pendants down the nave and over the stalls
    for (const [X, z] of [[9, 4.4], [9, 13.6], [2.75, 4.6], [2.75, 9.2], [2.75, 14], [15.25, 3.4], [15.25, 8.6], [15.25, 13.6]]) { const y = X === 9 ? 4.5 : 3.55; K.tube('metal', [[X, y + 0.3, z], [X, X === 9 ? ridge - 0.01 : 5.54, z]], 0.01, 4, 0x15181a); K.lathe('metal', X, y, z, [[0.34, 0], [0.3, 0.06], [0.12, 0.16], [0.06, 0.3], [0.03, 0.33], [0.001, 0.335]], 14, 0x35504a); K.lathe('metal', X, y + 0.07, z, [[0.001, 0], [0.035, 0], [0.04, 0.05], [0.03, 0.2]], 8, 0x2a2622); K.lathe('plain', X, y, z, [[0.06, 0.2], [0.29, 0.055], [0.33, 0]], 14, 0xe8e0cc); bulb(K.world(X, y + 0.02, z), 0.075, 0xffc88a, 5); lamp(X, y - 0.1, z, 0xffc68c, X === 9 ? 1.9 : 1.15, X === 9 ? 10 : 7.5, 1); }
    // bunting and trade banners along the nave
    for (const [z, m] of [[39.4, 'flags'], [43.8, 'bulbs'], [48.4, 'flags'], [52.6, 'bulbs']]) string([18.53, 6.36, z], [25.47, 6.36, z], 0.7, m, { a: true, b: true });
    for (const [X, z, h] of [[18.5, 43.75, 0x8a3a28], [18.5, 48.25, 0x2f5a58], [25.5, 43.75, 0xb08a4a], [25.5, 48.25, 0x54603a]]) { K.frame(X, 0, z, E); K.tube('metal', [[-0.6, 6.2, 0], [0.6, 6.2, 0]], 0.014, 6, 0x2a2622); for (const s of [-0.45, 0.45]) K.tube('metal', [[s, 6.2, 0], [s, 6.3, 0]], 0.008, 5, 0x2a2622); K.sheet('cloth', 8, 10, (u, v) => [-0.55 + u * 1.1, 6.2 - v * (1.9 - 0.25 * Math.abs(u - 0.5) * 2), Math.sin(u * 9) * 0.02 * v], (u, v) => new THREE.Color(Math.abs(u - 0.5) > 0.4 || Math.abs(v - 0.45) < 0.05 ? 0xd8c49a : h).multiplyScalar(0.85 + 0.15 * Math.sin(u * 9)), (u, v) => v * 0.5, 1.1, 1.9); }
    // stalls against the walls, a tea counter with tables in the south bay
    for (const [z, t] of [[41.4, 'fish'], [46, 'veg'], [50.6, 'cook']]) place(14.75, z, E, () => stall(t, 3.1, 1.3));
    for (const [z, t] of [[39.8, 'flowers'], [44.6, 'bread'], [49.4, 'cloth']]) place(29.25, z, W, () => stall(t, 3.1, 1.3));
    for (const [X, t] of [[19.4, 'spice'], [25.2, 'pots']]) place(X, 53.4, PI, () => stall(t, 3, 1.3));
    for (const [X, z] of TABLES) { K.frame(X, 0, z); K.lathe('wood', 0, 0.7, 0, [[0.001, 0], [0.42, 0], [0.42, 0.04], [0.001, 0.04]], 18, 0x7d5a3e); K.lathe('metal', 0, 0, 0, [[0.24, 0], [0.05, 0.06], [0.035, 0.7]], 10, IRON); K.lathe('glass', 0.05, 0.74, 0.1, [[0.05, 0], [0.09, 0.06], [0.07, 0.13], [0.03, 0.15]], 10, 0x35504a); for (const a of [0.4, 2.2, 4.4]) K.lathe('glass', Math.cos(a) * 0.25, 0.74, Math.sin(a) * 0.25, [[0.001, 0.003], [0.019, 0.003], [0.02, 0], [0.024, 0.002], [0.032, 0.026], [0.036, 0.06], [0.0335, 0.0605], [0.030, 0.028], [0.021, 0.008], [0.001, 0.007]], 16, 0xb8ab92); solid(-0.36, -0.36, 0.72, 0.72, 0.8); smoke.push({ p: K.world(0.05, 0.9, 0.1), k: 0 }); for (const s of [-1, 1]) { K.lathe('wood', s * 0.78, 0.44, 0, [[0.001, 0], [0.18, 0], [0.18, 0.04], [0.001, 0.04]], 12, 0x6e4a33); for (let j = 0; j < 3; j++) { const a = j * 2.1; K.tube('wood', [[s * 0.78 + Math.cos(a) * 0.1, 0.44, Math.sin(a) * 0.1], [s * 0.78 + Math.cos(a) * 0.17, 0, Math.sin(a) * 0.17]], 0.018, 4, 0x59402f); } solid(s * 0.78 - 0.18, -0.18, 0.36, 0.36, 0.5); } }
    for (const [X, z] of [[13.6, 53.8], [14.3, 54.2], [30.4, 53.9], [30.4, 37.7], [16.6, 37.6]]) barrel0(X, z); K.frame(0, 0, 0); box(29.4, 54.2, 0.6); box(17.7, 37.6, 0.55); sacks(30.3, 52.4, 3);
    // the Great Balance: stone drum and column (the beam and pans move)
    K.frame(SCALE.x, 0, SCALE.z); K.lathe('stone', 0, 0, 0, [[1.25, 0, 0.6], [1.25, 0.16], [1.05, 0.2], [1.05, 0.34], [0.8, 0.38], [0.74, 0.86], [0.86, 0.92], [0.86, 1.0], [0.001, 1.0]], 8, 0xb8ac98); K.lathe('metal', 0, 1, 0, [[0.3, 0], [0.26, 0.12], [0.13, 0.25], [0.11, 1.6], [0.17, 1.7], [0.11, 1.8], [0.09, 3.2], [0.16, 3.3], [0.1, 3.42], [0.05, 3.7], [0.12, 3.85], [0.12, 3.95], [0.02, 4.15], [0.001, 4.5]], 14, 0x9a7440);
    solid(-1.05, -1.05, 2.1, 2.1, 1); for (const s of [-1, 1]) solid(s * SCALE.arm - 0.62, -0.62, 1.24, 1.24, 1.2); const gauge = []; for (let i = 0; i <= 14; i++) { const a = -0.5 + i / 14; gauge.push([Math.sin(a) * 0.95, SCALE.h - 0.02 - Math.cos(a) * 0.95, 0.14]); } K.tube('metal', gauge, 0.018, 5, 0xb08a4a); K.box('metal', -0.025, SCALE.h - 0.99, 0.06, 0.05, 0.04, 0.09, 0x9a7440); for (let i = 0; i <= 10; i++) { const a = -0.5 + i / 10, l = i === 5 ? 0.16 : 0.08; K.tube('metal', [[Math.sin(a) * 0.95, SCALE.h - Math.cos(a) * 0.95, 0.14], [Math.sin(a) * (0.95 + l), SCALE.h - Math.cos(a) * (0.95 + l), 0.14]], 0.011, 4, i === 5 ? 0xf0d8a0 : 0xb08a4a); }
  });

  // name boards over the street mouths
  zone(null, () => { wallLampAt(10.8, 25.5, 0, 1.1); K.frame(6, 0, 56, PI); nameBoard(8, 4.4, 6.15, 0.08, 3.2); for (const [n, i] of [[6, 1], [11, 3], [65, 4], [35, 5]]) { const p = plots[n], [a, b] = PASS[n]; K.frame(p.x, 0, p.z, p.yaw); nameBoard(i, (a + b) / 2 - 1.15, p.jet ? p.GH - 0.5 : 3.02, p.jet ? p.jet + 0.115 : 0.2, 2.3); /* on the ends of the brackets, never behind them */ K.box('wood', a - 0.18, 0, 0, 0.18, 2.95, 0.12, 0x4a3a2e, { ao: 0.5 }); K.box('wood', b, 0, 0, 0.18, 2.95, 0.12, 0x4a3a2e, { ao: 0.5 }); lantern(a + 0.1, 2.5, 0.4, 0.15, A, 0.8); lantern(b - 0.1, 2.5, 0.4, 0.15, A, 0.4); for (const [X, s] of [[a, 1], [b, -1]]) K.tube('metal', [[X - s * 0.09, 2.78, 0.1], [X - s * 0.06, 2.87, 0.22], [X + s * 0.05, 2.89, 0.38], [X + s * 0.1, 2.83, 0.4], [X + s * 0.1, 2.67, 0.4]], 0.011, 5, 0x2a2622); } });

  return { rear, ...dynamics(scene, mats, c, q) };
}
export const BENCHES = [[-28.6, 29.2, -Math.PI / 2], [-28.6, 25.8, -Math.PI / 2], [-13.9, 29.2, -Math.PI / 2], [-21.5, 36.4, Math.PI]], TABLES = [[20.4, 50.4], [23.8, 50.2], [20.6, 41.4], [24, 41.6]];

export function paperBoat(K, x, y, z, s, yaw, color) {
  K.push(x, y, z, yaw); const L = 0.16 * s, w = 0.06 * s, h = 0.055 * s, P = [[-L, h, 0], [L, h, 0], [0, 0, 0], [0, h * 0.9, w], [0, h * 0.9, -w], [0, h * 2.1, 0]], m = 'plain', u = [0, 0, 1, 1];
  for (const [a, b, c] of [[0, 2, 3], [2, 1, 3], [1, 2, 4], [2, 0, 4], [3, 2, 0], [3, 1, 2], [4, 2, 1], [4, 0, 2]]) K.quad(m, P[a], P[b], P[c], P[c], u, color); K.quad(m, [-L * 0.55, h * 0.5, 0.001], [L * 0.55, h * 0.5, 0.001], P[5], P[5], u, color); K.quad(m, [L * 0.55, h * 0.5, -0.001], [-L * 0.55, h * 0.5, -0.001], P[5], P[5], u, color); K.pop();
}

/** A gas flame: round at the foot, drawn to a point. */
function flameGeo() { const g = new THREE.SphereGeometry(0.05, 14, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = (p.getY(i) + 0.05) / 0.1, k = t < 0.35 ? 1 : 1 - ((t - 0.35) / 0.65) ** 1.3; p.setXYZ(i, p.getX(i) * k, p.getY(i) + 0.03, p.getZ(i) * k); } return g; }

/** Things that move: the balance, the heron on the fountain, garden flames, water threads. */
function dynamics(scene, mats, c, q) {
  const part = (f, wind = []) => { const K = new Kit(); K.tag = 'dyn'; f(K); const g = new THREE.Group(); for (const m of K.build(scene, mats, wind)) { m.matrixAutoUpdate = true; g.add(m); } scene.add(g); return g; };
  const { arm, h } = SCALE, brass = 0xb08a4a;
  const beam = part(K => { for (const s of [-1, 1]) K.tube('metal', [[0, 0.1, 0], [s * arm * 0.5, 0.075, 0], [s * arm, 0, 0]], 0.05, 7, brass); K.tube('metal', [[-arm, 0, 0], [0, -0.09, 0], [arm, 0, 0]], 0.03, 6, brass); K.lathe('metal', 0, -0.13, 0, [[0.001, 0], [0.13, 0.05], [0.15, 0.13], [0.13, 0.21], [0.001, 0.26]], 12, brass); K.tube('metal', [[0, 0, 0.12], [0, -0.92, 0.12]], 0.014, 5, 0xf0d8a0); for (const s of [-1, 1]) K.lathe('metal', s * arm, -0.05, 0, [[0.001, 0], [0.05, 0.03], [0.05, 0.07], [0.001, 0.1]], 8, brass); });
  beam.position.set(SCALE.x, h, SCALE.z);
  const DROP = 3.0, pan = load => part(K => { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; K.tube('metal', [[0, 0, 0], [Math.cos(a) * 0.52, -DROP, Math.sin(a) * 0.52]], 0.011, 4, 0x8a6a38); } K.lathe('metal', 0, -DROP - 0.06, 0, [[0.001, 0], [0.4, 0.0], [0.58, 0.07], [0.6, 0.1], [0.56, 0.09], [0.38, 0.03], [0.001, 0.03]], 22, brass); load(K, -DROP - 0.02); }, ['cloth']);
  const goods = pan((K, y) => { for (const [x, z, s] of [[-0.14, 0.05, 1], [0.2, -0.1, 0.9], [0.05, 0.22, 0.75]]) K.lathe('cloth', x, y, z, [[0.13 * s, 0, 0.5], [0.2 * s, 0.1 * s], [0.2 * s, 0.26 * s], [0.14 * s, 0.4 * s], [0.07 * s, 0.46 * s], [0.12 * s, 0.53 * s]], 11, q.pick([0xb09a74, 0x9a8464, 0xc0ac88])); });
  const weights = pan((K, y) => { for (const [x, z, s] of [[-0.16, 0, 1.3], [0.14, 0.12, 1], [0.12, -0.18, 0.8], [0.32, 0.0, 0.55]]) K.lathe('metal', x, y, z, [[0.11 * s, 0], [0.11 * s, 0.17 * s], [0.08 * s, 0.2 * s], [0.03 * s, 0.22 * s], [0.03 * s, 0.26 * s], [0.055 * s, 0.29 * s], [0.03 * s, 0.33 * s], [0.001, 0.33 * s]], 12, 0xc09a50); });
  const setBeam = a => { beam.rotation.z = a; for (const [p, s] of [[goods, -1], [weights, 1]]) { p.position.set(SCALE.x + s * arm * Math.cos(a), h + s * arm * Math.sin(a), SCALE.z); } }; setBeam(0.05);
  // the bronze heron
  const heron = part(K => {
    const b = 0x5a9484, d = 0x3f7466, loft = (S, seg, c, n) => { const [p, r] = flow(S, n); K.loft('metal', p, r, seg, c, 0, true, [0, 1, 0.001]); };
    K.lathe('stone', 0, -0.06, 0, [[0.19, 0], [0.18, 0.08], [0.15, 0.13], [0.1, 0.155], [0.001, 0.16]], 18, 0xa89c88); K.push(0, 0.09, 0);
    // one unbroken form from tail to the tip of the bill
    loft([[0, 0.80, -0.47, 0.012, 0.006], [0, 0.85, -0.36, 0.045, 0.022], [0, 0.925, -0.2, 0.092, 0.078], [0, 0.99, -0.03, 0.118, 0.122], [0, 1.065, 0.1, 0.092, 0.1], [0, 1.14, 0.185, 0.056, 0.062], [0, 1.235, 0.225, 0.036, 0.04], [0, 1.34, 0.2, 0.029, 0.031], [0, 1.44, 0.14, 0.026, 0.027], [0, 1.54, 0.12, 0.025, 0.026], [0, 1.625, 0.155, 0.027, 0.029], [0, 1.67, 0.215, 0.035, 0.036], [0, 1.675, 0.28, 0.03, 0.03], [0, 1.664, 0.335, 0.016, 0.017], [0, 1.645, 0.44, 0.009, 0.009], [0, 1.625, 0.565, 0.0015, 0.0015]], 20, b, 6);
    for (const s of [-1, 1]) {
      loft([[s * 0.075, 1.09, 0.12, 0.012, 0.02], [s * 0.112, 1.05, 0.04, 0.026, 0.075], [s * 0.122, 0.985, -0.09, 0.024, 0.088], [s * 0.095, 0.915, -0.24, 0.017, 0.062], [s * 0.045, 0.85, -0.39, 0.008, 0.028], [s * 0.02, 0.81, -0.5, 0.003, 0.006]], 14, d, 5); // folded wing, then the long quills under it
      for (let i = 0; i < 6; i++) loft([[s * (0.122 - i * 0.003), 0.99 - i * 0.021, -0.04 - i * 0.012, 0.004, 0.008], [s * (0.125 - i * 0.005), 0.955 - i * 0.021, -0.13 - i * 0.012, 0.01, 0.014], [s * (0.088 - i * 0.004), 0.885 - i * 0.014, -0.28 - i * 0.012, 0.007, 0.012], [s * 0.035, 0.815 - i * 0.004, -0.44 - i * 0.014, 0.002, 0.003]], 7, i % 2 ? b : d, 4);
      loft([[s * 0.006, 1.70, 0.21, 0.006, 0.007], [s * 0.012, 1.722, 0.13, 0.006, 0.006], [s * 0.016, 1.69, 0.03, 0.004, 0.004], [s * 0.018, 1.63, -0.05, 0.001, 0.001]], 6, d, 5); K.push(s * 0.031, 1.683, 0.262); K.lathe('metal', 0, -0.007, 0, [[0.001, 0], [0.0065, 0.004], [0.0065, 0.01], [0.001, 0.014]], 8, 0x1c2422); K.pop();
      const x = s * 0.042, fz = s > 0 ? 0.03 : -0.03; loft([[x, 0.96, -0.02, 0.05, 0.05], [x, 0.86, -0.03, 0.034, 0.04], [x * 1.05, 0.72, -0.04, 0.014, 0.015], [x * 1.05, 0.55, -0.045, 0.011, 0.011], [x * 1.05, 0.47, -0.05, 0.016, 0.018], [x * 1.05, 0.39, -0.035, 0.011, 0.011], [x * 1.1, 0.16, fz - 0.01, 0.01, 0.011], [x * 1.1, 0.02, fz, 0.013, 0.014]], 9, d, 5);
      for (const a of [-0.5, 0, 0.5, 3.14]) { const l = a > 3 ? 0.06 : 0.1; loft([[x * 1.1, 0.02, fz, 0.011, 0.01], [x * 1.1 + Math.sin(a) * l * 0.5, 0.014, fz + Math.cos(a) * l * 0.5, 0.008, 0.008], [x * 1.1 + Math.sin(a) * l, -0.004, fz + Math.cos(a) * l, 0.003, 0.003]], 6, d, 4); }
    }
    K.pop();
  });
  heron.position.set(GARDEN.x, 1.15, GARDEN.z);
  // flames in the garden lamps
  const flames = LAMPS.map(([x, z]) => { const m = new THREE.Mesh(flameGeo(), new THREE.MeshBasicMaterial({ color: 0x14120f })); m.position.set(x, 2.18, z); m.scale.y = 1.35; scene.add(m); return m; });
  // water threads from the upper bowl
  const pts = [], uv = [], ix = [], nn = [], M = 22, SG = 8; for (let i = 0; i < 9; i++) { // nine round streams spilling over the lip into the basin
    const a = i / 9 * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), path = j => { const t = j / M; if (t < 0.18) { const u = t / 0.18; return [0.585 + u * 0.095, 1.199 + Math.sin(u * Math.PI * 0.62) * 0.024 - u * 0.004]; } const u = (t - 0.18) / 0.82; return [0.68 + u * 0.2, 1.217 - u * 0.03 - u * u * 0.757]; };
    for (let j = 0; j <= M; j++) { const [r, y] = path(j), q = path(Math.min(M, j + 1)), o = path(Math.max(0, j - 1)), l = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1, tr = (q[0] - o[0]) / l, ty = (q[1] - o[1]) / l, t = j / M, w = 0.024 * (1 - t) ** 2 + 0.0095, h = 0.006 * (1 - t) + 0.0085 * t;
      for (let k = 0; k <= SG; k++) { const b = k / SG * Math.PI * 2, s = Math.sin(b), c = Math.cos(b), er = -ty * c * h, ey = tr * c * h, R = r + er, S = s * w; pts.push(ca * R - sa * S, y + ey, sa * R + ca * S); nn.push(ca * -ty * c - sa * s, tr * c, sa * -ty * c + ca * s); uv.push(i, t); } }
    for (let j = 0; j < M; j++) for (let k = 0; k < SG; k++) { const e = i * (M + 1) * (SG + 1) + j * (SG + 1) + k, w = SG + 1; ix.push(e, e + w, e + 1, e + 1, e + w, e + w + 1); } }
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); wg.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); wg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); wg.setIndex(ix);
  const splash = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.62, 0.62).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { uTime: U.uTime, uGard: U.uGard }, vertexShader: 'varying vec2 q; varying float s; void main(){ q=uv*2.0-1.0; s=instanceMatrix[3][0]*7.0+instanceMatrix[3][2]*3.0; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0); }',
    fragmentShader: 'varying vec2 q; varying float s; uniform float uTime,uGard; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ float r=length(q); if(r>1.0) discard; float ring=pow(0.5+0.5*sin(r*26.0-uTime*9.0+s+n(q*4.0+uTime)*1.6),5.0)*pow(1.0-r,1.6); float foam=smoothstep(0.42,0.85,n(q*17.0+vec2(s,-uTime*3.0)))*smoothstep(0.34,0.05,r); vec3 c=vec3(0.24,0.28,0.35)+vec3(0.40,0.27,0.14)*uGard; gl_FragColor=vec4(c,ring*0.13+foam*0.42); }' }), 9);
  { const m4 = new THREE.Matrix4(); for (let i = 0; i < 9; i++) splash.setMatrixAt(i, m4.makeTranslation(Math.cos(i / 9 * Math.PI * 2) * 0.88, 0, Math.sin(i / 9 * Math.PI * 2) * 0.88)); splash.position.set(GARDEN.x, 0.446, GARDEN.z); splash.renderOrder = 3; splash.computeBoundingSphere(); scene.add(splash); }
  const jets = new THREE.Mesh(wg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, uniforms: { uTime: U.uTime, uGard: U.uGard }, vertexShader: 'varying vec2 q; varying vec3 nv,vv; void main(){ q=uv; vec4 v=modelViewMatrix*vec4(position,1.0); nv=normalMatrix*normal; vv=-v.xyz; gl_Position=projectionMatrix*v; }', fragmentShader: 'varying vec2 q; varying vec3 nv,vv; uniform float uTime,uGard; void main(){ vec3 n=normalize(nv); if(!gl_FrontFacing) n=-n; float f=pow(1.0-abs(dot(n,normalize(vv))),2.2), b=sin(q.y*q.y*46.0-uTime*13.0+q.x*2.1)*0.5+0.5, c=sin(q.y*q.y*117.0-uTime*21.0+q.x*5.0)*0.5+0.5; float g=smoothstep(0.62,1.0,b*0.6+c*0.4)*(0.35+0.65*q.y); vec3 k=vec3(0.13,0.16,0.21)+vec3(0.30,0.34,0.42)*(f*0.55+g*0.38)+vec3(0.35,0.23,0.11)*uGard*(0.4+f); gl_FragColor=vec4(k,(0.14+0.42*f+0.20*g)*smoothstep(0.0,0.10,q.y)); }' })); jets.position.set(GARDEN.x, 0, GARDEN.z); scene.add(jets);
  // fireflies wait for the lamps
  const n = 70, fp = new Float32Array(n * 3), fs = new Float32Array(n); for (let i = 0; i < n; i++) { fp[i * 3] = -29 + q() * 15.4; fp[i * 3 + 1] = 0.5 + q() * 2.4; fp[i * 3 + 2] = 23 + q() * 16; fs[i] = q() * 100; } const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fp, 3)); fg.setAttribute('s', new THREE.BufferAttribute(fs, 1));
  const flies = new THREE.Points(fg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { uTime: U.uTime }, vertexShader: 'attribute float s; varying float a; uniform float uTime; void main(){ vec3 p=position+vec3(sin(uTime*0.4+s)*0.7,sin(uTime*0.7+s*2.0)*0.3,cos(uTime*0.33+s*1.7)*0.7); a=pow(max(0.0,sin(uTime*1.1+s*3.0)),3.0); vec4 v=viewMatrix*vec4(p,1.0); gl_PointSize=min(22.0,60.0/-v.z); gl_Position=projectionMatrix*v; }', fragmentShader: 'varying float a; void main(){ float r=length(gl_PointCoord-0.5)*2.0; gl_FragColor=vec4(vec3(1.0,0.85,0.35)*a*pow(max(0.0,1.0-r),2.0)*1.6,1.0); }' })); flies.frustumCulled = false; flies.visible = false; scene.add(flies);
  return { setBeam, heron, flames, jets, flies, canal: c.canal, pool: c.pool, groups: { hall: [beam, goods, weights], garden: [heron, jets, splash, c.bowl, c.canal, c.pool, ...flames] } };
}
