// The aircraft: a light twin-engine jet, modelled in code, and the small stage it is lit on.
// Nose points along -z, +x is the right wing, +y is up. One unit is one metre.

import * as THREE from '/evermile/vendor/three.module.js';
import { skyRadiance } from './atmosphere.js?v=10';

// ---------- building surfaces ----------

// Collects triangles, then works out which way is out and where the surface is smooth or creased.
class Mesher {
  constructor() { this.tris = []; this.g = 0; }
  group(n) { this.g = n; return this; }
  tri(a, b, c) { this.tris.push([a, b, c, this.g]); }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  // Skin stretched over a row of rings. Each ring is a list of [x, y, z, u, v]; a closed ring repeats its first point.
  skin(rings, { capStart = false, capEnd = false } = {}) {
    for (let j = 0; j < rings.length - 1; j++) {
      const r0 = rings[j], r1 = rings[j + 1];
      for (let i = 0; i < r0.length - 1; i++) this.quad(r0[i], r1[i], r1[i + 1], r0[i + 1]);
    }
    const centre = (ring) => { const c = [0, 0, 0, 0, 0]; for (const p of ring) for (let k = 0; k < 5; k++) c[k] += (p[k] || 0) / ring.length; return c; };
    if (capStart) { const r = rings[0], c = centre(r); for (let i = 0; i < r.length - 1; i++) this.tri(c, r[i], r[i + 1]); }
    if (capEnd) { const r = rings[rings.length - 1], c = centre(r); for (let i = 0; i < r.length - 1; i++) this.tri(c, r[i + 1], r[i]); }
    return this;
  }
  build({ crease = 42, matrix = null, flip = null } = {}) {
    const tris = this.tris.slice().sort((a, b) => a[3] - b[3]);
    const n = tris.length, pos = new Float32Array(n * 9), uv = new Float32Array(n * 6), nor = new Float32Array(n * 9);
    const v = new THREE.Vector3();
    tris.forEach((t, i) => { for (let k = 0; k < 3; k++) { v.set(t[k][0], t[k][1], t[k][2]); if (matrix) v.applyMatrix4(matrix); pos.set([v.x, v.y, v.z], i * 9 + k * 3); uv.set([t[k][3] || 0, t[k][4] || 0], i * 6 + k * 2); } });
    // Which way is out: a closed skin has positive volume when its faces look outward.
    let cx = 0, cy = 0, cz = 0;
    for (let i = 0; i < n * 9; i += 3) { cx += pos[i]; cy += pos[i + 1]; cz += pos[i + 2]; }
    cx /= n * 3; cy /= n * 3; cz /= n * 3;
    let vol = 0;
    for (let i = 0; i < n; i++) {
      const o = i * 9, ax = pos[o] - cx, ay = pos[o + 1] - cy, az = pos[o + 2] - cz, bx = pos[o + 3] - cx, by = pos[o + 4] - cy, bz = pos[o + 5] - cz, ex = pos[o + 6] - cx, ey = pos[o + 7] - cy, ez = pos[o + 8] - cz;
      vol += ax * (by * ez - bz * ey) + ay * (bz * ex - bx * ez) + az * (bx * ey - by * ex);
    }
    if (flip === null ? vol < 0 : flip) for (let i = 0; i < n; i++) {
      const o = i * 9, q = i * 6;
      for (let k = 0; k < 3; k++) { const t = pos[o + 3 + k]; pos[o + 3 + k] = pos[o + 6 + k]; pos[o + 6 + k] = t; }
      for (let k = 0; k < 2; k++) { const t = uv[q + 2 + k]; uv[q + 2 + k] = uv[q + 4 + k]; uv[q + 4 + k] = t; }
    }
    // Face normals, then each corner takes the faces round its point that lie within the crease angle.
    const face = new Float32Array(n * 3), unit = new Float32Array(n * 3), at = new Map();
    for (let i = 0; i < n; i++) {
      const o = i * 9, ux = pos[o + 3] - pos[o], uy = pos[o + 4] - pos[o + 1], uz = pos[o + 5] - pos[o + 2], wx = pos[o + 6] - pos[o], wy = pos[o + 7] - pos[o + 1], wz = pos[o + 8] - pos[o + 2];
      const x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx, l = Math.hypot(x, y, z);
      face.set([x, y, z], i * 3);
      if (l > 1e-12) unit.set([x / l, y / l, z / l], i * 3);
      for (let k = 0; k < 3; k++) {
        const key = Math.round(pos[o + k * 3] * 2000) + ',' + Math.round(pos[o + k * 3 + 1] * 2000) + ',' + Math.round(pos[o + k * 3 + 2] * 2000);
        let list = at.get(key); if (!list) at.set(key, list = []);
        list.push(i);
      }
    }
    const cosC = Math.cos(crease * Math.PI / 180);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) {
      const o = i * 9 + k * 3;
      const key = Math.round(pos[o] * 2000) + ',' + Math.round(pos[o + 1] * 2000) + ',' + Math.round(pos[o + 2] * 2000);
      let x = 0, y = 0, z = 0;
      for (const f of at.get(key)) if (unit[f * 3] * unit[i * 3] + unit[f * 3 + 1] * unit[i * 3 + 1] + unit[f * 3 + 2] * unit[i * 3 + 2] >= cosC) { x += face[f * 3]; y += face[f * 3 + 1]; z += face[f * 3 + 2]; }
      const l = Math.hypot(x, y, z) || 1;
      nor.set([x / l, y / l, z / l], o);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    let start = 0;
    for (let i = 1; i <= n; i++) if (i === n || tris[i][3] !== tris[start][3]) { g.addGroup(start * 3, (i - start) * 3, tris[start][3]); start = i; }
    return g;
  }
}

// One section of a lifting surface between chord fractions t0 and t1: over the top, back underneath.
// A station is { x (along the span), y, z (leading edge), chord, thick, lean, v }.
function foil(s, mirror, t0 = 0, t1 = 1, K = 10) {
  const half = (t) => 5 * s.thick * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1036 * t ** 4) * s.chord;
  const c = Math.cos(s.lean || 0), sn = Math.sin(s.lean || 0);
  const at = (i) => t0 === 0 ? t1 * (1 - Math.cos(i / K * Math.PI / 2)) : t0 + (t1 - t0) * i / K;
  const pt = (t, sign) => { const yy = sign * half(t); return [(s.x - yy * sn) * mirror, s.y + yy * c, s.z + t * s.chord, sign > 0 ? t * 0.5 : 1 - t * 0.5, s.v]; };
  const ring = [];
  for (let i = 0; i <= K; i++) ring.push(pt(at(i), 1));
  for (let i = K; i >= 0; i--) ring.push(pt(at(i), -1));
  ring.push(ring[0].slice());
  return ring;
}
// A station part-way along a tapering surface.
function station(list, x, span) {
  let i = 1; while (i < list.length - 1 && x > list[i].x) i++;
  const a = list[i - 1], b = list[i], k = (x - a.x) / (b.x - a.x);
  const mix = (p) => a[p] + (b[p] - a[p]) * k;
  return { x, y: mix('y'), z: mix('z'), chord: mix('chord'), thick: mix('thick'), v: x / span };
}
// An egg shape: fairings, the bullet on the tail.
function blob(m, cx, cy, cz, ax, ay, az, nose = 1) {
  const rings = [];
  for (let j = 0; j <= 14; j++) {
    const a = j / 14 * Math.PI, r = Math.sin(a), z = -Math.cos(a) * (Math.cos(a) > 0 ? nose : 1), ring = [];
    for (let k = 0; k <= 16; k++) { const b = k / 16 * Math.PI * 2; ring.push([cx + Math.sin(b) * r * ax, cy - Math.cos(b) * r * ay, cz + z * az, 0.02, 0.02]); }
    rings.push(ring);
  }
  return m.skin(rings);
}

// ---------- the body's shape ----------

const L = 14.6, NOSE_Z = -0.42 * L;
// Radius along the body (0 nose, 1 tail), as a smooth curve through these points.
const PROF = [[0, 0], [0.004, 0.078], [0.012, 0.142], [0.03, 0.238], [0.06, 0.355], [0.1, 0.485], [0.15, 0.625], [0.2, 0.735], [0.26, 0.82], [0.33, 0.86], [0.5, 0.86], [0.6, 0.83], [0.7, 0.71], [0.8, 0.52], [0.9, 0.33], [0.97, 0.19], [1, 0.09]];
const radius = (t) => {
  let i = 1; while (i < PROF.length - 1 && t > PROF[i][0]) i++;
  const a = PROF[i - 1], b = PROF[i], h = b[0] - a[0], k = Math.min(1, Math.max(0, (t - a[0]) / h));
  const slope = (j) => { const p = PROF[Math.max(0, j - 1)], q = PROF[Math.min(PROF.length - 1, j + 1)]; return (q[1] - p[1]) / (q[0] - p[0]); };
  const k2 = k * k, k3 = k2 * k;
  return Math.max(0.004, (2 * k3 - 3 * k2 + 1) * a[1] + (k3 - 2 * k2 + k) * h * slope(i - 1) + (-2 * k3 + 3 * k2) * b[1] + (k3 - k2) * h * slope(i));
};
// The centreline droops to the nose and rises to the tail.
const lift = (t) => 0.58 * Math.pow(Math.max(0, t - 0.52) / 0.48, 1.7) - 0.22 * Math.pow(Math.max(0, 0.2 - t) / 0.2, 1.6);
const bodyX = (t) => radius(t) * 0.97, bodyY = (t) => radius(t) * 1.05;
// How far round the body (0 at the belly, right side first, 1 back at the belly) its skin is at height y, s metres back from the nose.
const around = (s, y, right) => { const t = s / L, u = Math.acos(Math.min(1, Math.max(-1, (lift(t) - y) / bodyY(t)))) / (Math.PI * 2); return right ? u : 1 - u; };

// ---------- paint ----------

// Windows are drawn twice: once in the paint, once as the glow that shows through them after dark.
function drawWindows(g, W, H, glass, frame) {
  const path = (pts, right) => { g.beginPath(); for (const [s, y] of pts) g.lineTo(around(s, y, right) * W, s / L * H); g.closePath(); };
  const oval = (s, y, rs, ry) => { const pts = []; for (let i = 0; i < 20; i++) pts.push([s + Math.cos(i / 20 * 6.2832) * rs, y + Math.sin(i / 20 * 6.2832) * ry]); return pts; };
  for (const right of [true, false]) {
    for (let i = 0; i < 6; i++) {
      const s = 4.5 + i * 0.76;
      if (frame) { g.fillStyle = frame; path(oval(s, 0.34, 0.185, 0.235), right); g.fill(); }
      g.fillStyle = glass; path(oval(s, 0.34, 0.15, 0.2), right); g.fill();
    }
  }
}
function drawScreen(g, W, H, glass, frame) {
  // Two panes wrapped over the nose and a side window each side, with narrow posts between them.
  const v = (s) => s / L * H;
  for (const m of [1, -1]) {
    const U = (u) => (0.5 + (u - 0.5) * m) * W;
    const shape = (pts) => { g.beginPath(); for (const [s, u] of pts) g.lineTo(U(u), v(s)); g.closePath(); };
    const front = [[1.52, 0.4935], [2.46, 0.4935], [2.52, 0.392], [2.2, 0.378], [1.86, 0.392], [1.62, 0.43]];
    const sidew = [[2.6, 0.385], [3.16, 0.378], [3.1, 0.335], [2.3, 0.325], [2.3, 0.36]];
    if (frame) { g.strokeStyle = frame; g.lineWidth = W / 150; g.lineJoin = 'round'; shape(front); g.stroke(); shape(sidew); g.stroke(); }
    g.fillStyle = glass; shape(front); g.fill(); shape(sidew); g.fill();
  }
}

function fuselageTextures() {
  const W = 2048, H = 2048, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  // Across the picture runs round the body from the belly (right side first); down it runs nose to tail.
  g.fillStyle = '#f3f4f2'; g.fillRect(0, 0, W, H);
  // Faint skin joints.
  g.strokeStyle = 'rgba(40,50,60,.1)'; g.lineWidth = 2;
  for (const s of [0.82, 2.1, 3.3, 4.2, 5.6, 6.9, 8.2, 9.3, 10.6, 12.0]) { g.beginPath(); g.moveTo(0, s / L * H); g.lineTo(W, s / L * H); g.stroke(); }
  for (const u of [0.07, 0.18, 0.43, 0.57, 0.82, 0.93]) { g.beginPath(); g.moveTo(u * W, 0.07 * H); g.lineTo(u * W, 0.93 * H); g.stroke(); }
  g.strokeStyle = 'rgba(40,50,60,.3)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0.82 / L * H); g.lineTo(W, 0.82 / L * H); g.stroke();   // radome
  for (const right of [true, false]) {
    const X = (s, y) => around(s, y, right) * W, Y = (s) => s / L * H;
    // Cheat line: red over green, level along the cabin, following the body down to the nose and up to the tail.
    for (const [col, lo, hi] of [['#c8102e', -0.01, 0.13], ['#0b7a3b', -0.115, -0.05]]) {
      const grow = (s) => Math.min(1, Math.max(0, (s - 0.9) / 1.6)), mid = (lo + hi) / 2 - 0.02;
      const at = (s, y) => lift(s / L) * 1.25 + mid + (y - mid) * grow(s);
      g.fillStyle = col; g.beginPath();
      for (let s = 0.9; s <= 14.2; s += 0.1) g.lineTo(X(s, at(s, lo)), Y(s));
      for (let s = 14.2; s >= 0.9; s -= 0.1) g.lineTo(X(s, at(s, hi)), Y(s));
      g.fill();
    }
    // Door on the left, a hatch over the wing on the right.
    g.strokeStyle = 'rgba(60,70,80,.5)'; g.lineWidth = 3.5; g.lineJoin = 'round';
    const box = (s0, s1, y0, y1) => { g.beginPath(); for (let y = y0; y <= y1 + 1e-6; y += 0.05) g.lineTo(X(s0, y), Y(s0)); for (let y = y1; y >= y0 - 1e-6; y -= 0.05) g.lineTo(X(s1, y), Y(s1)); g.closePath(); g.stroke(); };
    if (!right) box(3.42, 4.08, -0.5, 0.72); else box(5.66, 6.14, 0.08, 0.62);
  }
  drawWindows(g, W, H, '#0b1016', '#c9cdd0');
  drawScreen(g, W, H, '#0a0f15', '#9aa1a8');
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; map.flipY = false;

  // Glass is smoother than paint; and after dark the cabin shows through it.
  const mk = (size) => { const k = document.createElement('canvas'); k.width = k.height = size; return k; };
  const rc = mk(1024), rg = rc.getContext('2d');
  rg.fillStyle = 'rgb(0,118,0)'; rg.fillRect(0, 0, 1024, 1024);
  drawWindows(rg, 1024, 1024, 'rgb(0,20,0)', null); drawScreen(rg, 1024, 1024, 'rgb(0,14,0)', null);
  const rough = new THREE.CanvasTexture(rc); rough.flipY = false; rough.anisotropy = 4;
  const ec = mk(1024), eg = ec.getContext('2d');
  eg.fillStyle = '#000'; eg.fillRect(0, 0, 1024, 1024);
  drawWindows(eg, 1024, 1024, '#ffd9a0', null); drawScreen(eg, 1024, 1024, '#17130e', null);
  const glow = new THREE.CanvasTexture(ec); glow.colorSpace = THREE.SRGBColorSpace; glow.flipY = false; glow.anisotropy = 4;
  return { map, rough, glow };
}

// Wings and tail share one picture: across is leading edge to trailing edge (top half, then underside), down is root to tip.
function surfaceTextures() {
  const W = 512, H = 512, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#f1f2f0'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#e4e6e6'; g.fillRect(W / 2, 0, W / 2, H);                // underside a touch greyer
  for (const [x0, x1] of [[0, 0.028], [0.972, 1]]) { g.fillStyle = '#eef0f2'; g.fillRect(x0 * W, 0, (x1 - x0) * W, H); }
  g.strokeStyle = 'rgba(40,50,60,.15)'; g.lineWidth = 1.5;
  for (const t of [0.14, 0.34]) for (const x of [t * 0.5, 1 - t * 0.5]) { g.beginPath(); g.moveTo(x * W, 0); g.lineTo(x * W, H); g.stroke(); }
  for (let i = 1; i < 9; i++) { g.beginPath(); g.moveTo(0, i / 9 * H); g.lineTo(W, i / 9 * H); g.stroke(); }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; map.flipY = false;
  // Polished bare metal along the leading edge: green carries roughness, blue carries metal.
  const k = document.createElement('canvas'); k.width = 256; k.height = 8;
  const o = k.getContext('2d');
  o.fillStyle = 'rgb(0,118,0)'; o.fillRect(0, 0, 256, 8);
  o.fillStyle = 'rgb(0,44,255)'; o.fillRect(0, 0, 256 * 0.028, 8); o.fillRect(256 * 0.972, 0, 256 * 0.028, 8);
  const orm = new THREE.CanvasTexture(k); orm.flipY = false;
  return { map, orm };
}

// Engine cowl: across runs round it from the bottom, down runs front to back. The registration sits on the outer side.
function cowlTexture(reg) {
  const W = 512, H = 512, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#f1f2f0'; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(40,50,60,.14)'; g.lineWidth = 2;
  for (const v of [0.2, 0.62]) { g.beginPath(); g.moveTo(0, v * H); g.lineTo(W, v * H); g.stroke(); }
  g.fillStyle = '#18222e'; g.font = '700 50px "Helvetica Neue", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.save(); g.setTransform(0, -1, -1, 0, 0.275 * W, 0.42 * H); g.fillText(reg, 0, 0); g.restore();
  g.save(); g.setTransform(0, 1, 1, 0, 0.725 * W, 0.42 * H); g.fillText(reg, 0, 0); g.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.flipY = false;
  return t;
}

function fanTexture() {
  const S = 256, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#0a0c0f'; g.fillRect(0, 0, S, S);
  g.translate(S / 2, S / 2);
  for (let i = 0; i < 22; i++) {
    g.rotate(Math.PI * 2 / 22);
    const gr = g.createLinearGradient(-8, 0, 12, 0);
    gr.addColorStop(0, '#0d0f12'); gr.addColorStop(0.55, '#5b626a'); gr.addColorStop(1, '#15181c');
    g.fillStyle = gr; g.beginPath(); g.moveTo(-3, -22); g.quadraticCurveTo(18, -70, 8, -124); g.lineTo(-9, -124); g.quadraticCurveTo(2, -70, -7, -22); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- the aircraft ----------

export function createAircraft({ registration = 'A4O-HSN' } = {}) {
  const plane = new THREE.Group();
  // Polyurethane over primer: a soft white under a hard, mirror-smooth clear coat.
  const gloss = { clearcoat: 1, clearcoatRoughness: 0.045, roughness: 0.46, metalness: 0 };
  const body = fuselageTextures(), surf = surfaceTextures();
  const paint = new THREE.MeshPhysicalMaterial({ color: 0xacacac, map: body.map, ...gloss, roughness: 1, roughnessMap: body.rough, emissive: 0xffffff, emissiveMap: body.glow, emissiveIntensity: 0 });
  const skin = new THREE.MeshPhysicalMaterial({ color: 0xacacac, map: surf.map, ...gloss, roughness: 1, metalness: 1, roughnessMap: surf.orm, metalnessMap: surf.orm });
  const white = new THREE.MeshPhysicalMaterial({ color: 0xa9aaa8, ...gloss });
  const cowlPaint = new THREE.MeshPhysicalMaterial({ color: 0xacacac, map: cowlTexture(registration), ...gloss });
  const red = new THREE.MeshPhysicalMaterial({ color: 0x8e0b20, ...gloss });
  const dark = new THREE.MeshStandardMaterial({ color: 0x0c0e11, roughness: 0.6, metalness: 0.5 });
  const metal = new THREE.MeshStandardMaterial({ color: 0xd3d7db, roughness: 0.16, metalness: 1 });
  const hot = new THREE.MeshStandardMaterial({ color: 0x4a443d, roughness: 0.34, metalness: 0.95 });
  const add = (geometry, material, parent = plane) => { const m = new THREE.Mesh(geometry, material); m.castShadow = m.receiveShadow = true; m.layers.enable(1); parent.add(m); return m; };

  // A surface that swings on a hinge line from A to B; down() tips its trailing edge down by an angle.
  const hinged = (geometry, material, A, B) => {
    const X = new THREE.Vector3().subVectors(B, A).normalize();
    const Z = new THREE.Vector3(0, 0, 1); Z.addScaledVector(X, -Z.dot(X)).normalize();
    const Y = new THREE.Vector3().crossVectors(Z, X);
    const frame = new THREE.Matrix4().makeBasis(X, Y, Z).setPosition(A);
    geometry.applyMatrix4(frame.clone().invert());
    const pivot = new THREE.Group();
    pivot.applyMatrix4(frame);
    const spin = new THREE.Group();
    pivot.add(spin); add(geometry, material, spin); plane.add(pivot);
    const sign = Y.y >= 0 ? 1 : -1;
    return { down: (a) => { spin.rotation.x = a * sign; }, swing: (a) => { spin.rotation.x = a; } };
  };

  // Fuselage.
  {
    const SEG = 40, rings = [], ts = [];
    for (let i = 0; i <= 60; i++) ts.push(i < 24 ? (i / 24) ** 2 * 0.2 : 0.2 + (i - 24) / 36 * 0.8);
    for (const t of ts) {
      const ring = [];
      for (let k = 0; k <= SEG; k++) { const a = k / SEG * Math.PI * 2; ring.push([Math.sin(a) * bodyX(t), lift(t) - Math.cos(a) * bodyY(t), NOSE_Z + t * L, k / SEG, t]); }
      rings.push(ring);
    }
    add(new Mesher().skin(rings, { capStart: true, capEnd: true }).build({ crease: 60 }), paint);
  }
  // Fairing where the wing meets the belly.
  add(blob(new Mesher(), 0, -0.56, -0.35, 0.9, 0.44, 2.7).build({ crease: 80 }), white);

  // Wings: a fixed front, a flap inboard and an aileron outboard, ending in a winglet.
  const wing = [
    { x: 0.5, y: -0.5, z: -1.75, chord: 2.75, thick: 0.13 },
    { x: 3.2, y: -0.3, z: -1.05, chord: 1.9, thick: 0.115 },
    { x: 6.7, y: -0.02, z: -0.05, chord: 1.02, thick: 0.1 },
  ];
  const winglet = [
    { x: 7.0, y: 0.12, z: 0.1, chord: 0.86, thick: 0.1, lean: 0.75, v: 0.95 },
    { x: 7.16, y: 0.55, z: 0.42, chord: 0.6, thick: 0.09, lean: 1.3, v: 0.97 },
    { x: 7.2, y: 1.05, z: 0.74, chord: 0.36, thick: 0.08, lean: 1.48, v: 1 },
  ];
  const HW = 0.7, ailerons = [], elevators = [];
  for (const m of [1, -1]) {
    const W = (x) => station(wing, x, 7.4);
    const front = [[0.5, 1], [0.84, 1], [0.85, HW], [3.2, HW], [4.28, HW], [6.45, HW], [6.46, 1], [6.7, 1]].map(([x, t1]) => foil(W(x), m, 0, t1));
    for (const s of winglet) front.push(foil(s, m));
    add(new Mesher().skin(front, { capStart: true, capEnd: true }).build(), skin);
    add(new Mesher().skin([0.85, 3.2, 4.27].map(x => foil(W(x), m, HW, 1, 4)), { capStart: true, capEnd: true }).build(), skin);
    const a0 = W(4.29), a1 = W(6.45);
    ailerons.push(hinged(new Mesher().skin([foil(a0, m, HW, 1, 4), foil(a1, m, HW, 1, 4)], { capStart: true, capEnd: true }).build(), skin,
      new THREE.Vector3(a0.x * m, a0.y, a0.z + HW * a0.chord), new THREE.Vector3(a1.x * m, a1.y, a1.z + HW * a1.chord)));
    // Canoe fairings over the flap tracks.
    for (const x of [1.9, 3.55]) { const s = W(x); add(blob(new Mesher(), x * m, s.y - 0.1, s.z + s.chord * 0.74, 0.075, 0.11, 0.62, 1.5).build({ crease: 80 }), white); }

    // Tailplane on top of the fin, with an elevator.
    const tail = [{ x: 0, y: 2.82, z: 6.35, chord: 1.5, thick: 0.1 }, { x: 2.55, y: 2.9, z: 7.2, chord: 0.72, thick: 0.09 }];
    const T = (x) => station(tail, x, 2.55), HT = 0.62;
    add(new Mesher().skin([[0, 1], [0.13, 1], [0.14, HT], [2.42, HT], [2.43, 1], [2.55, 1]].map(([x, t1]) => foil(T(x), m, 0, t1)), { capStart: true, capEnd: true }).build(), skin);
    const e0 = T(0.14), e1 = T(2.42);
    elevators.push(hinged(new Mesher().skin([foil(e0, m, HT, 1, 4), foil(e1, m, HT, 1, 4)], { capStart: true, capEnd: true }).build(), skin,
      new THREE.Vector3(e0.x * m, e0.y, e0.z + HT * e0.chord), new THREE.Vector3(e1.x * m, e1.y, e1.z + HT * e1.chord)));

    // Pylon.
    add(new Mesher().skin([{ x: 0.45, y: 0.58, z: 2.75, chord: 1.9, thick: 0.1, v: 0.1 }, { x: 1.2, y: 0.72, z: 2.85, chord: 1.7, thick: 0.1, v: 0.2 }].map(s => foil(s, m)), { capStart: true, capEnd: true }).build(), white);
  }

  // Fin, built lying on its side and stood up, with the rudder behind it.
  const stand = new THREE.Matrix4().makeRotationZ(Math.PI / 2);
  const finS = [{ x: 0.45, y: 0, z: 3.75, chord: 3.1, thick: 0.1 }, { x: 2.95, y: 0, z: 6.15, chord: 1.75, thick: 0.1 }];
  const F = (x) => station(finS, x, 2.95), HF = 0.68;
  add(new Mesher().skin([[0.45, 1], [0.94, 1], [0.95, HF], [2.68, HF], [2.69, 1], [2.95, 1]].map(([x, t1]) => foil(F(x), 1, 0, t1)), { capStart: true, capEnd: true }).build({ matrix: stand }), red);
  const r0 = F(0.95), r1 = F(2.68);
  const rudder = hinged(new Mesher().skin([foil(r0, 1, HF, 1, 4), foil(r1, 1, HF, 1, 4)], { capStart: true, capEnd: true }).build({ matrix: stand }), red,
    new THREE.Vector3(0, r0.x, r0.z + HF * r0.chord), new THREE.Vector3(0, r1.x, r1.z + HF * r1.chord));
  add(blob(new Mesher(), 0, 2.88, 7.0, 0.14, 0.15, 1.05, 1.25).build({ crease: 80 }), white);

  // Engines: cowl, polished lip, the duct inside, a turning fan and the hot end.
  const fans = [];
  const ringAt = (z, r) => { const ring = []; for (let k = 0; k <= 28; k++) { const a = k / 28 * Math.PI * 2; ring.push([Math.sin(a) * r, -Math.cos(a) * r, z, k / 28, z / 2.52]); } return ring; };
  const fanMap = fanTexture();
  for (const m of [1, -1]) {
    const eng = new THREE.Group();
    eng.position.set(1.44 * m, 0.72, 2.3);
    plane.add(eng);
    const mesh = new Mesher();
    const lip = [[0.14, 0.3], [0.05, 0.312], [0.008, 0.335], [0, 0.365], [0.012, 0.393], [0.06, 0.415]];
    const cowl = [[0.06, 0.415], [0.25, 0.452], [0.7, 0.465], [1.3, 0.445], [1.9, 0.385], [2.35, 0.312], [2.52, 0.272]];
    const pipe = [[2.52, 0.272], [2.52, 0.25], [2.25, 0.258], [1.7, 0.3]];
    const duct = [[1.7, 0.3], [0.8, 0.305], [0.14, 0.3]];
    mesh.group(0).skin(cowl.map(([z, r]) => ringAt(z, r)));
    mesh.group(1).skin(lip.map(([z, r]) => ringAt(z, r)));
    mesh.group(2).skin(duct.map(([z, r]) => ringAt(z, r)));
    mesh.group(3).skin(pipe.map(([z, r]) => ringAt(z, r)));
    add(mesh.build({ crease: 62 }), [cowlPaint, metal, dark, hot], eng);
    const fan = add(new THREE.CircleGeometry(0.3, 28), new THREE.MeshStandardMaterial({ map: fanMap, roughness: 0.45, metalness: 0.7 }), eng);
    fan.rotation.y = Math.PI; fan.position.z = 0.42; fan.castShadow = false;
    fans.push(fan);
    const spinner = add(new THREE.ConeGeometry(0.1, 0.24, 16), metal, eng); spinner.rotation.x = -Math.PI / 2; spinner.position.z = 0.31;
    const plug = add(new THREE.ConeGeometry(0.17, 0.75, 16), hot, eng); plug.rotation.x = Math.PI / 2; plug.position.z = 2.42;
    const back = add(new THREE.CircleGeometry(0.26, 20), dark, eng); back.position.z = 2.1; back.castShadow = false;
  }

  // Aerials: two small blades on top, one below.
  for (const [z, up] of [[-1.7, 1], [0.8, 1], [1.5, -1]]) {
    const t = (z - NOSE_Z) / L, y = lift(t) + up * bodyY(t);
    const a = add(new THREE.BoxGeometry(0.012, 0.13, 0.16), white); a.position.set(0, y + up * 0.05, z); a.rotation.x = -0.4 * up;
  }

  // ---------- lights ----------
  const glow = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.07, 'rgba(255,255,255,.95)'); gr.addColorStop(0.16, 'rgba(255,255,255,.32)'); gr.addColorStop(0.42, 'rgba(255,255,255,.07)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const lamp = (color, x, y, z) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }));
    s.position.set(x, y, z); plane.add(s);
    return { s, set(power, size) { s.material.opacity = Math.min(1, power); s.scale.setScalar(size); s.visible = power > 0.003; } };
  };
  const cast = (color, x, y, z, reach) => { const l = new THREE.PointLight(color, 0, reach, 2); l.position.set(x, y, z); plane.add(l); return l; };
  const lights = {
    left: lamp(0xff2222, -7.2, 1.0, 0.8), right: lamp(0x22ff66, 7.2, 1.0, 0.8), tail: lamp(0xffffff, 0, lift(1) + 0.02, NOSE_Z + L + 0.05),
    strobeL: lamp(0xffffff, -7.22, 1.06, 0.95), strobeR: lamp(0xffffff, 7.22, 1.06, 0.95),
    beaconTop: lamp(0xff2a22, 0, 3.08, 6.9), beaconLow: lamp(0xff2a22, 0, lift(0.5) - bodyY(0.5) - 0.06, 1.2),
    landL: lamp(0xfff4e2, -0.95, -0.46, -1.72), landR: lamp(0xfff4e2, 0.95, -0.46, -1.72),
    castBeacon: cast(0xff2a22, 0, 3.6, 6.9, 16), castL: cast(0xffffff, -7.6, 1.5, 0.9, 12), castR: cast(0xffffff, 7.6, 1.5, 0.9, 12),
  };
  // darkness 0 (noon) .. 1 (night); ahead 0..1 is how squarely the eye is in front of the nose; landing 0..1.
  plane.userData.setLights = (time, darkness, ahead = 0, landing = 0) => {
    const d = Math.min(1, Math.max(0, darkness)), steady = 0.5 + 0.5 * d, size = 0.34 + 1.5 * d;
    lights.left.set(steady, size); lights.right.set(steady, size); lights.tail.set(steady * 0.8, size * 0.8);
    const p = time % 1.25, flash = (p < 0.045 || (p > 0.14 && p < 0.185)) ? 1 : 0;
    lights.strobeL.set(flash, 1.6 + 4.4 * d); lights.strobeR.set(flash, 1.6 + 4.4 * d);
    const b = Math.pow(Math.max(0, Math.sin(time * 5.6)), 10);
    lights.beaconTop.set(b * (0.6 + 0.4 * d), 0.8 + 2.6 * d); lights.beaconLow.set(b * (0.6 + 0.4 * d), 0.8 + 2.6 * d);
    const beam = landing * ahead;
    lights.landL.set(beam * 1.2, 0.5 + beam * (1.6 + 6 * d)); lights.landR.set(beam * 1.2, 0.5 + beam * (1.6 + 6 * d));
    // After dark the lamps light the airframe itself, and the cabin shows through the windows.
    lights.castBeacon.intensity = b * d * 9;
    lights.castL.intensity = lights.castR.intensity = flash * d * 5;
    paint.emissiveIntensity = d * d * 0.05;
  };
  // Control surfaces follow the stick: roll (+ right), pitch (+ nose up), yaw (+ nose right), each -1..1.
  plane.userData.setControls = (roll, pitch, yaw) => {
    ailerons[0].down(-roll * 0.36); ailerons[1].down(roll * 0.36);
    for (const e of elevators) e.down(-pitch * 0.34);
    rudder.swing(yaw * 0.2);
  };
  plane.userData.spin = (dt, power) => { for (const f of fans) f.rotation.z += dt * (5 + power * 9); };
  plane.userData.tips = [new THREE.Vector3(-7.2, 1.0, 1.0), new THREE.Vector3(7.2, 1.0, 1.0)];
  return plane;
}

// ---------- the stage: sunlight, the sky and ground it reflects, its own shadows ----------

const SHADOW_HALF = 10.5, SHADOW_NEAR = 5, SHADOW_FAR = 45, SHADOW_AT = 25;

export class AircraftStage {
  constructor(renderer, atmosphere, { mapSize = 2048 } = {}) {
    this.renderer = renderer;
    this.atmosphere = atmosphere;
    this.scene = new THREE.Scene();
    this.plane = createAircraft();
    this.sun = new THREE.DirectionalLight(0xffffff, 6.45);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(mapSize, mapSize);
    const sc = this.sun.shadow.camera;
    sc.left = sc.bottom = -SHADOW_HALF; sc.right = sc.top = SHADOW_HALF; sc.near = SHADOW_NEAR; sc.far = SHADOW_FAR; sc.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0005; this.sun.shadow.normalBias = 0.025;
    // Moonlight, so the aircraft is never just a hole in the night.
    this.moon = new THREE.DirectionalLight(0xffffff, 0);
    this.scene.add(this.plane, this.sun, this.sun.target, this.moon, this.moon.target);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // What the paint reflects: the sky above, the land or sea below.
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene();
    const dome = new THREE.Mesh(atmosphere.dome.geometry, atmosphere.domeMaterial); dome.frustumCulled = false;
    const bowl = new THREE.SphereGeometry(5, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    bowl.setAttribute('color', new THREE.BufferAttribute(new Float32Array(bowl.attributes.position.count * 3), 3));
    this.bowl = new THREE.Mesh(bowl, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, toneMapped: false, depthTest: false, depthWrite: false }));
    this.bowl.renderOrder = 5;
    this.envScene.add(dome, this.bowl);
    this.env = null; this.envSun = new THREE.Vector3(); this.envAt = -10;
    this.ground = new THREE.Color(0.3, 0.25, 0.19); this.envGround = new THREE.Color(-1, 0, 0);
    this.lit = 1;

    // The aircraft's outline as the sun sees it, for the shadow it drops on the land.
    this.outline = new THREE.WebGLRenderTarget(128, 128, { format: THREE.RGBAFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: true });
    this.outlineCamera = new THREE.OrthographicCamera(-SHADOW_HALF, SHADOW_HALF, SHADOW_HALF, -SHADOW_HALF, SHADOW_NEAR, SHADOW_FAR);
    this.outlineCamera.layers.set(1);
    this.outlineMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    this.shadowMatrix = new THREE.Matrix4();
    this._m = new THREE.Matrix4(); this._c = new THREE.Color(); this._v = new THREE.Vector3(); this._rgb = [0, 0, 0];
    this._q = new THREE.Quaternion(); this.dark = 0;

    // Vapour off the wingtips in a hard pull.
    const N = 28;
    this.trails = this.plane.userData.tips.map(() => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3));
      g.setAttribute('alpha', new THREE.BufferAttribute(new Float32Array(N * 2), 1));
      const idx = []; for (let i = 0; i < N - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      g.setIndex(idx);
      const mat = new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color(1, 1, 1) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        vertexShader: 'attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform vec3 uColor; varying float vA; void main(){ gl_FragColor = vec4(uColor, vA); }',
      });
      const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 3;
      this.scene.add(mesh);
      return { mesh, pts: [], N };
    });
    this.vapour = 0; this._trailAt = 0;
  }

  // sun: unit vector toward the sun. lit: 0..1, how much direct sun reaches the aircraft past the mountains.
  // ground: colour of the surface below (reflectance). load: how hard the wings are working, 0..1.
  update(dt, time, sun, { lit = 1, ground = null, load = 0, camera = null, landing = null, power = 0.5 } = {}) {
    const a = this.atmosphere, p = this.plane.position;
    // Lamps: how dark it is, and whether the eye is in front of the nose where the landing lights point.
    const dark = Math.min(1, a.night * 0.8 + (1 - THREE.MathUtils.smoothstep(sun.y, -0.02, 0.24)) * 0.45);
    let ahead = 0;
    if (camera) { const v = this._v.copy(camera.position).sub(p).applyQuaternion(this._q.copy(this.plane.quaternion).invert()).normalize(); ahead = Math.pow(Math.max(0, -v.z), 2.2); }
    this.dark = dark;
    this.plane.userData.setLights(time, dark, ahead, landing === null ? THREE.MathUtils.smoothstep(dark, 0.2, 0.45) : landing);
    this.plane.userData.spin(dt, power);
    this.lit += (lit - this.lit) * Math.min(1, dt * 4);
    this.sun.color.copy(a.sunColor);
    this.sun.intensity = 6.45 * this.lit;
    this.sun.position.copy(p).addScaledVector(sun, SHADOW_AT);
    this.sun.target.position.copy(p); this.sun.target.updateMatrixWorld();
    this.moon.color.setRGB(0.08, 0.112, 0.19); this.moon.intensity = a.night * 1.7;
    this.moon.position.set(p.x - 42, p.y + 66, p.z + 62); this.moon.target.position.copy(p); this.moon.target.updateMatrixWorld();
    if (ground) this.ground.lerp(ground, Math.min(1, dt * 1.5));

    const moved = sun.distanceToSquared(this.envSun) > 0.00012;
    const turned = Math.abs(this.ground.r - this.envGround.r) + Math.abs(this.ground.g - this.envGround.g) + Math.abs(this.ground.b - this.envGround.b) > 0.03;
    const wall = performance.now() / 1000;
    if (!this.env || ((moved || turned) && wall - this.envAt > 0.5)) {
      // Lit ground as seen from above, thinning to the colour of the haze at the horizon.
      const up = this._c.copy(a.sunColor).multiplyScalar(2.05 * Math.max(sun.y, 0) * (0.35 + 0.65 * this.lit));
      up.r += a.skyColor.r / Math.PI; up.g += a.skyColor.g / Math.PI; up.b += a.skyColor.b / Math.PI;
      const gr = up.r * this.ground.r, gg = up.g * this.ground.g, gb = up.b * this.ground.b;
      const hz = [0, 0, 0];
      for (let i = 0; i < 4; i++) {
        const c = skyRadiance(this._v.set(Math.sin(i * 1.5708 + 0.6), 0.03, Math.cos(i * 1.5708 + 0.6)).normalize(), sun, Math.max(p.y, 50), this._rgb);
        for (let k = 0; k < 3; k++) hz[k] += c[k] / 4;
      }
      const pos = this.bowl.geometry.attributes.position, col = this.bowl.geometry.attributes.color;
      for (let i = 0; i < pos.count; i++) {
        const k = Math.pow(1 - Math.min(1, Math.abs(pos.getY(i)) / 5), 5);
        col.setXYZ(i, gr + (hz[0] - gr) * k, gg + (hz[1] - gg) * k, gb + (hz[2] - gb) * k);
      }
      col.needsUpdate = true;
      const rt = this.pmrem.fromScene(this.envScene, 0, 0.1, 10);
      this.scene.environment = rt.texture;
      if (this.env) this.env.dispose();
      this.env = rt; this.envSun.copy(sun); this.envGround.copy(this.ground); this.envAt = wall;
    }

    // Wingtip vapour.
    this.vapour += ((load > 0.55 ? (load - 0.55) / 0.45 : 0) - this.vapour) * Math.min(1, dt * 3);
    this._trailAt += dt;
    const drop = this._trailAt > 0.035;
    if (drop) this._trailAt = 0;
    this.plane.updateMatrixWorld(true);
    const ux = camera ? camera.matrixWorld.elements[4] : 0, uy = camera ? camera.matrixWorld.elements[5] : 1, uz = camera ? camera.matrixWorld.elements[6] : 0;
    this.trails.forEach((t, i) => {
      const tip = this._v.copy(this.plane.userData.tips[i]).applyMatrix4(this.plane.matrixWorld);
      if (drop) { t.pts.unshift({ x: tip.x, y: tip.y, z: tip.z, a: this.vapour, age: 0 }); if (t.pts.length > t.N) t.pts.pop(); }
      const pos = t.mesh.geometry.attributes.position, al = t.mesh.geometry.attributes.alpha;
      t.mesh.position.copy(p);
      let any = false;
      for (let k = 0; k < t.N; k++) {
        const q = k < t.pts.length ? t.pts[k] : null;
        if (q) q.age += dt;
        const x = (k === 0 || !q ? tip.x : q.x) - p.x, y = (k === 0 || !q ? tip.y : q.y) - p.y, z = (k === 0 || !q ? tip.z : q.z) - p.z;
        const w = q ? 0.1 + Math.min(q.age, 1.2) * 0.5 : 0.1;
        pos.setXYZ(k * 2, x + ux * w, y + uy * w, z + uz * w); pos.setXYZ(k * 2 + 1, x - ux * w, y - uy * w, z - uz * w);
        const fade = q && k > 0 ? q.a * Math.max(0, 1 - k / (t.pts.length - 0.5)) * 0.7 : 0;
        al.setX(k * 2, fade); al.setX(k * 2 + 1, fade);
        if (fade > 0.004) any = true;
      }
      pos.needsUpdate = al.needsUpdate = true;
      t.mesh.visible = any;
      t.mesh.material.uniforms.uColor.value.copy(a.sunColor).multiplyScalar(0.5 * this.lit).add(this._c.copy(a.skyColor).multiplyScalar(0.3));
    });

    // Outline for the ground shadow, and the matrix that takes a point (relative to the eye) into it.
    const oc = this.outlineCamera;
    oc.position.copy(this.sun.position); oc.up.set(0, 1, 0); if (Math.abs(sun.y) > 0.995) oc.up.set(0, 0, -1);
    oc.lookAt(p); oc.updateMatrixWorld();
    const r = this.renderer, prev = r.getRenderTarget(), auto = r.shadowMap.autoUpdate;
    this.scene.overrideMaterial = this.outlineMaterial;
    r.shadowMap.autoUpdate = false;
    r.setRenderTarget(this.outline); r.setClearColor(0x000000, 1); r.clear(); r.render(this.scene, oc);
    r.setRenderTarget(prev);
    r.shadowMap.autoUpdate = auto;
    this.scene.overrideMaterial = null;
    if (camera) {
      this.shadowMatrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
        .multiply(oc.projectionMatrix).multiply(oc.matrixWorldInverse)
        .multiply(this._m.makeTranslation(camera.position.x, camera.position.y, camera.position.z));
    }
  }
}

export const PLANE_SHADOW = { half: SHADOW_HALF, near: SHADOW_NEAR, far: SHADOW_FAR, at: SHADOW_AT, size: 128 };
