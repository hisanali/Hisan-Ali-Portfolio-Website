// All surface textures are synthesised at load: no image downloads.
import * as THREE from '../vendor/three.module.js';
import { rng } from './layout.js';

const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const mix = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// ---- tileable noise fields -------------------------------------------------
const NS = 512;
function makeNoise(seed, base, oct) {
  const out = new Float32Array(NS * NS), r = rng(seed);
  let amp = 1, tot = 0;
  for (let o = 0; o < oct; o++) {
    const p = base << o, lat = new Float32Array(p * p);
    for (let i = 0; i < lat.length; i++) lat[i] = r();
    const k = p / NS;
    for (let y = 0; y < NS; y++) {
      const fy = y * k, iy = fy | 0, ty = fy - iy, sy = ty * ty * (3 - 2 * ty), y0 = iy * p, y1 = ((iy + 1) % p) * p;
      for (let x = 0; x < NS; x++) {
        const fx = x * k, ix = fx | 0, tx = fx - ix, sx = tx * tx * (3 - 2 * tx), x1 = (ix + 1) % p;
        const a = lat[y0 + ix], b = lat[y0 + x1], c = lat[y1 + ix], d = lat[y1 + x1];
        out[y * NS + x] += amp * (a + (b - a) * sx + (c - a + (a - b - c + d) * sx) * sy);
      }
    }
    tot += amp; amp *= 0.55;
  }
  for (let i = 0; i < out.length; i++) out[i] /= tot;
  return out;
}
let nLow, nMid, nHi;
/** One of the noise fields, once buildTextures has begun: 0 broad, 1 middling, 2 fine. */
export const field = (k, u, v) => at(k === 0 ? nLow : k === 1 ? nMid : nHi, u, v);
const at = (f, u, v) => { // u,v in tiles, nearest is fine at these sizes
  const x = ((u * NS) | 0) & (NS - 1), y = ((v * NS) | 0) & (NS - 1);
  return f[y * NS + x];
};

export let ANISO = 4;
function tex(data, size, srgb) {
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = ANISO;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}
// fn(u, v, o): writes o.r,g,b (0..1 sRGB), o.h (height), o.k (roughness)
export function surface(size, metres, depth, fn) {
  const N = size * size, col = new Uint8Array(N * 4), nor = new Uint8Array(N * 4), rough = new Uint8Array(N * 4), H = new Float32Array(N);
  const o = { r: 0, g: 0, b: 0, h: 0, k: 0.8 };
  for (let y = 0, i = 0; y < size; y++) for (let x = 0; x < size; x++, i++) {
    fn(x / size, y / size, o);
    H[i] = o.h;
    const j = i * 4;
    col[j] = clamp(o.r) * 255; col[j + 1] = clamp(o.g) * 255; col[j + 2] = clamp(o.b) * 255; col[j + 3] = 255;
    rough[j] = 255; rough[j + 1] = clamp(o.k) * 255; rough[j + 2] = 0; rough[j + 3] = 255;
  }
  const s = depth * size / metres * 0.5;
  for (let y = 0, i = 0; y < size; y++) {
    const yu = ((y + size - 1) % size) * size, yd = ((y + 1) % size) * size;
    for (let x = 0; x < size; x++, i++) {
      const dx = (H[y * size + (x + size - 1) % size] - H[y * size + (x + 1) % size]) * s;
      const dy = (H[yu + x] - H[yd + x]) * s;
      const l = 1 / Math.hypot(dx, dy, 1), j = i * 4;
      nor[j] = (dx * l * 0.5 + 0.5) * 255; nor[j + 1] = (dy * l * 0.5 + 0.5) * 255; nor[j + 2] = (l * 0.5 + 0.5) * 255; nor[j + 3] = 255;
    }
  }
  return { map: tex(col, size, true), normalMap: tex(nor, size), roughnessMap: tex(rough, size) };
}

function brickAt(u, v, cols, rows, o) { // returns mortar mask 0..1 and cell hash
  const r = Math.floor(v * rows), fv = v * rows - r;
  const uu = u * cols + (r & 1) * 0.5, c = Math.floor(uu), fu = uu - c;
  const e = Math.min(fu * 2.2, (1 - fu) * 2.2, fv, 1 - fv);
  o.id = Math.abs(Math.sin((c % cols) * 127.1 + r * 311.7) * 43758.5453) % 1;
  return sstep(0.05, 0.16, e);
}

const step = () => new Promise(r => setTimeout(r));
export async function buildTextures(progress) {
  nLow = makeNoise(11, 4, 5); nMid = makeNoise(23, 16, 4); nHi = makeNoise(37, 64, 3);
  const T = {}, b = { id: 0 };
  await step();
  // --- setts: 4 m tile, 24 courses, irregular widths and heights
  {
    const rows = 24, r = rng(5), rowsDef = [];
    for (let i = 0; i < rows; i++) {
      const cuts = [], n = 15 + (r() * 4 | 0), off = r();
      let w = []; for (let k = 0; k < n; k++) w.push(0.7 + r() * 0.6);
      const s = w.reduce((a, c) => a + c); let a = 0;
      for (const q of w) { cuts.push({ a: a / s, b: (a + q) / s, h: r(), t: r(), tilt: r() - 0.5 }); a += q; }
      rowsDef.push({ cuts, off });
    }
    T.sett = surface(1024, 4, 0.05, (u, v, o) => {
      const wob = (at(nMid, u, v) - 0.5) * 0.012;
      let vv = v + wob; vv -= Math.floor(vv);
      const ri = Math.min(rows - 1, vv * rows | 0), R = rowsDef[ri], fv = vv * rows - ri;
      let uu = u + R.off + (at(nMid, v, u) - 0.5) * 0.012; uu -= Math.floor(uu);
      let c = R.cuts[0]; for (const q of R.cuts) if (uu >= q.a) c = q; else break;
      const cw = (c.b - c.a) * rows, fu = (uu - c.a) / (c.b - c.a);
      const ex = Math.min(fu, 1 - fu) * cw, ey = Math.min(fv, 1 - fv);
      const rr = 0.3, qx = Math.max(rr - ex, 0), qy = Math.max(rr - ey, 0), d = 1 - Math.hypot(qx, qy) / rr;
      const dome = Math.pow(clamp(d * 1.05), 0.5), n = at(nHi, u, v), m = at(nLow, u, v);
      o.h = dome * (0.75 + c.h * 0.3) + (n - 0.5) * 0.14 + c.tilt * (fu - 0.5) * 0.3;
      const g = (0.27 + c.t * 0.13) * (0.75 + n * 0.5) * mix(0.28, 1, dome) * (0.8 + m * 0.4);
      o.r = g * 1.03; o.g = g * 0.99; o.b = g * (0.95 + c.h * 0.14);
      o.k = mix(0.95, 0.52 + n * 0.25, dome);
    });
  }
  progress(0.2); await step();
  // --- lime plaster with flaking patches down to brick, 6 m tile
  T.plaster = surface(1024, 6, 0.03, (u, v, o) => {
    const l = at(nLow, u, v), m = at(nMid, u, v), h = at(nHi, u * 2, v * 2);
    const flake = sstep(0.615, 0.635, l * 0.72 + m * 0.33);
    const crack = (1 - sstep(0.0, 0.008, Math.abs(at(nLow, u + 0.37, v + 0.61) - 0.5 + (m - 0.5) * 0.3))) * sstep(0.42, 0.6, at(nLow, u + 0.7, v + 0.2));
    const streak = at(nMid, u * 3, v * 0.25) * at(nLow, u * 2, v * 0.5);
    const mort = brickAt(u, v, 24, 78, b);
    let g = 0.80 - (1 - l) * 0.24 - streak * 0.46 - sstep(0.45, 0.7, at(nLow, u * 2 + 0.2, v + 0.4)) * 0.16 + (h - 0.5) * 0.12 - crack * 0.2;
    const br = (0.40 + b.id * 0.16) * mix(0.7, 1, mort) * (0.8 + h * 0.4);
    o.r = mix(g, br * 1.12, flake); o.g = mix(g * 0.975, br * 0.78, flake); o.b = mix(g * 0.93, br * 0.62, flake);
    o.h = mix(1 + (m - 0.5) * 0.22 + (h - 0.5) * 0.12 - crack * 0.35, 0.25 + mort * 0.4 + h * 0.1, flake);
    o.k = mix(0.78 + h * 0.15, 0.95, flake);
  });
  progress(0.36); await step();
  T.brick = surface(512, 3, 0.02, (u, v, o) => {
    const mort = brickAt(u, v, 12, 39, b), h = at(nHi, u, v), l = at(nLow, u, v);
    const g = (0.40 + b.id * 0.24) * (0.72 + h * 0.5) * (0.72 + l * 0.5);
    const lime = sstep(0.62, 0.72, l) * 0.3;
    o.r = mix(0.36, g * 1.10, mort) + lime; o.g = mix(0.34, g * 0.74, mort) + lime; o.b = mix(0.31, g * 0.58, mort) + lime;
    o.h = mort * (0.8 + b.id * 0.2) + h * 0.2; o.k = 0.92;
  });
  T.stone = surface(512, 3, 0.025, (u, v, o) => {
    const mort = brickAt(u, v, 4, 8, b), h = at(nHi, u, v), l = at(nLow, u, v), m = at(nMid, u, v);
    const g = (0.46 + b.id * 0.13) * (0.7 + h * 0.35 + m * 0.3) * (0.7 + l * 0.5) * mix(0.72, 1, mort) * (1 - 0.35 * sstep(0.5, 0.75, m * 0.5 + l * 0.5));
    o.r = g * 1.02; o.g = g * 0.97; o.b = g * 0.89; o.h = mort * 0.7 + h * 0.4 + m * 0.6; o.k = 0.86;
  });
  progress(0.48); await step();
  T.wood = surface(512, 2, 0.012, (u, v, o) => { // planks run along v
    const n = 10, p = Math.floor(u * n), f = u * n - p, id = Math.abs(Math.sin(p * 91.7 + 3) * 4375.3) % 1;
    const gap = sstep(0.0, 0.07, Math.min(f, 1 - f)), grain = at(nMid, u * 4 + id, v * 0.25 + id), fine = at(nHi, u * 4, v * 0.125 + id);
    const g = (0.42 + id * 0.22) * (0.55 + grain * 0.6 + (fine - 0.5) * 0.5) * mix(0.3, 1, gap);
    o.r = g * 1.04; o.g = g * 0.91; o.b = g * 0.76; o.h = gap + grain * 0.35 + fine * 0.2; o.k = 0.72 + fine * 0.2;
  });
  T.iron = surface(512, 2, 0.045, (u, v, o) => { // corrugated sheet, ridges along v, rust
    const w = Math.sin(u * Math.PI * 2 * 22) * 0.5 + 0.5, l = at(nLow, u, v), h = at(nHi, u, v), m = at(nMid, u, v * 0.5);
    const rust = sstep(0.44, 0.62, l * 0.6 + m * 0.4), seam = 1 - sstep(0, 0.006, Math.abs(v - 0.5));
    const g = 0.42 + h * 0.12;
    o.r = mix(g, 0.40 + h * 0.18, rust) * (0.65 + w * 0.35) - seam * 0.2; o.g = mix(g * 1.03, 0.22 + h * 0.1, rust) * (0.65 + w * 0.35) - seam * 0.2;
    o.b = mix(g * 1.05, 0.13 + h * 0.06, rust) * (0.65 + w * 0.35) - seam * 0.2;
    o.h = w * 0.55 + rust * h * 0.1 - seam * 0.3; o.k = mix(0.45, 0.92, rust);
  });
  T.tile = surface(512, 2, 0.05, (u, v, o) => { // overlapping clay pantiles
    const rows = 8, cols = 10, r = Math.floor(v * rows), fv = v * rows - r, c = Math.floor(u * cols), fu = u * cols - c;
    const id = Math.abs(Math.sin(c * 57.3 + r * 113.1) * 9871.3) % 1, h = at(nHi, u, v), l = at(nLow, u, v);
    const curve = Math.sin(fu * Math.PI), g = (0.36 + id * 0.18) * (0.7 + h * 0.4) * (0.45 + curve * 0.55) * (0.5 + 0.5 * sstep(0, 0.2, fv));
    const moss = sstep(0.55, 0.7, l) * 0.6;
    o.r = mix(g * 1.12, g * 0.7, moss); o.g = mix(g * 0.76, g * 0.78, moss); o.b = mix(g * 0.62, g * 0.5, moss);
    o.h = curve * 0.6 + fv * 0.5; o.k = 0.85;
  });
  progress(0.6); await step();
  T.cloth = surface(256, 0.5, 0.0035, (u, v, o) => {
    const a = Math.sin(u * Math.PI * 2 * 64), c = Math.sin(v * Math.PI * 2 * 64), h = at(nHi, u, v), l = at(nLow, u, v);
    const w = (Math.sin((u + v) * Math.PI * 2 * 32) > 0 ? a : c) * 0.5 + 0.5, g = 0.80 + w * 0.10 + (h - 0.5) * 0.18 + (l - 0.5) * 0.2;
    o.r = o.g = o.b = g; o.h = w + (l - 0.5) * 3; o.k = 0.93;
  });
  T.plain = surface(256, 1, 0.004, (u, v, o) => {
    const h = at(nHi, u, v), l = at(nLow, u, v), m = at(nMid, u, v), g = 0.72 + (h - 0.5) * 0.3 + (l - 0.5) * 0.4;
    o.r = o.g = o.b = g; o.h = h * 0.6 + m; o.k = 0.5 + l * 0.5;
  });
  Object.assign(T, goodsAtlas(), signAtlas());
  progress(0.7); await step();
  return T;
}

function canvas(w, h, bg = '#000') { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, w, h); return [c, g]; }
function ctex(c, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO; return t; }


// 1024x1024 of small printed things for shop interiors, 8 x 8 cells of 128: dials, envelopes, labels, maps, paintings.
function goodsAtlas() {
  const [c, g] = canvas(1024, 1024, '#b8a888'), r = rng(515), cell = (i, w = 1) => [(i % 8) * 128, (i >> 3) * 128, 128 * w], line = (x, y, w, col, lw = 2) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(x, y); for (let k = 1; k <= 8; k++) g.lineTo(x + w * k / 8, y + (r() - 0.5) * lw * 2.4); g.stroke(); };
  const age = (x, y, w, h, k = 1) => { for (let n = 0; n < 60 * k; n++) { g.fillStyle = `rgba(${r() < 0.7 ? '70,44,20' : '240,226,190'},${r() * 0.09})`; const s = 2 + r() * r() * w * 0.2; g.beginPath(); g.ellipse(x + r() * w, y + r() * h, Math.min(s, w / 2), s * 0.7, 0, 0, 7); g.save(); g.clip(); g.fillRect(x, y, w, h); g.restore(); } const G = g.createRadialGradient(x + w / 2, y + h / 2, w * 0.3, x + w / 2, y + h / 2, w * 0.75); G.addColorStop(0, 'rgba(50,28,10,0)'); G.addColorStop(1, 'rgba(50,28,10,.4)'); g.fillStyle = G; g.fillRect(x, y, w, h); };
  for (let i = 0; i < 4; i++) { const [x, y] = cell(i); g.save(); g.fillStyle = ['#e9dfc4', '#d8c79c', '#efe9d6', '#26241f'][i]; g.fillRect(x, y, 128, 128); g.translate(x + 64, y + 64); const ink = i === 3 ? '#d8b468' : '#1d1610'; g.strokeStyle = g.fillStyle = ink; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, 58, 0, 7); g.stroke(); g.lineWidth = 1; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 15px Georgia, serif'; for (let k = 1; k <= 12; k++) { const a = k * Math.PI / 6; g.save(); g.rotate(a); g.translate(0, -40); if (i === 2) g.fillRect(-2, -8, 4, k % 3 ? 9 : 15); else g.fillText(['', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][k], 0, 0); g.restore(); } for (const [a, l, w] of [[-0.42 + i * 1.9, 42, 4], [-2.55 + i * 1.1, 28, 6]]) { g.save(); g.rotate(a); g.beginPath(); g.moveTo(-w / 2, 8); g.lineTo(0, -l); g.lineTo(w / 2, 8); g.fill(); g.restore(); } g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); g.restore(); }
  for (let i = 4; i < 8; i++) { const [x, y] = cell(i); g.fillStyle = ['#d9cba8', '#c9b48a', '#e2d9c2', '#b89a6a'][i - 4]; g.fillRect(x, y, 128, 128); for (let k = 0; k < 3; k++) line(x + 26 + k * 6, y + 58 + k * 17, 60 - k * 10, '#2b2018', 3); g.fillStyle = ['#7a2a20', '#2e4a5a', '#3f5a34', '#6a3a5a'][i - 4]; g.fillRect(x + 92, y + 12, 26, 32); g.fillStyle = 'rgba(240,226,196,.8)'; g.beginPath(); g.arc(x + 105, y + 28, 7, 0, 7); g.fill(); g.strokeStyle = 'rgba(30,20,20,.55)'; g.lineWidth = 2; for (const q of [15, 11]) { g.beginPath(); g.arc(x + 82, y + 28, q, 0, 7); g.stroke(); } if (i & 1) { g.strokeStyle = 'rgba(80,60,30,.6)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 64, y + 50); g.lineTo(x + 128, y); g.stroke(); } age(x, y, 128, 128, 0.5); }
  const L = ['TEA', 'CLOVE', 'SALVE', 'ROSE', 'LAMP OIL', 'SOAP', 'INK', 'No. 4'], LC = [['#7a1f18', '#f0d9a0'], ['#e6d6ac', '#4a2414'], ['#20403c', '#e2cf98'], ['#e8d8c4', '#7a2a3a'], ['#c8922c', '#2a1408'], ['#d8d4c0', '#26415a'], ['#1d2436', '#d8c48c'], ['#e2d4a8', '#1f1a14']];
  L.forEach((t, i) => { const [x, y] = cell(8 + i), [bg, fg] = LC[i]; g.fillStyle = bg; g.fillRect(x, y, 128, 128); g.strokeStyle = g.fillStyle = fg; g.lineWidth = 3; g.strokeRect(x + 7, y + 7, 114, 114); g.lineWidth = 1; g.strokeRect(x + 12, y + 12, 104, 104); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${t.length > 6 ? 21 : 32}px Georgia, serif`; g.fillText(t, x + 64, y + 48, 98); g.lineWidth = 3; g.beginPath(); g.arc(x + 64, y + 88, 15, 0, 7); g.stroke(); for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(x + 64, y + 88); g.lineTo(x + 64 + Math.cos(k * 1.047) * 15, y + 88 + Math.sin(k * 1.047) * 15); g.stroke(); } age(x, y, 128, 128, 0.5); });
  for (let i = 0; i < 4; i++) { const x = i * 256, y = 256; g.fillStyle = ['#cdb98c', '#b7b79a', '#d5c39a', '#c1a673'][i]; g.fillRect(x, y, 256, 256); g.save(); g.beginPath(); g.rect(x, y, 256, 256); g.clip(); // coast, soundings, roads
    const P = []; for (let k = 0; k <= 24; k++) { const a = k / 24 * 6.283; P.push([x + 128 + Math.cos(a) * (62 + 28 * Math.sin(a * 3 + i * 2) + 16 * Math.sin(a * 7 + i)), y + 128 + Math.sin(a) * (58 + 22 * Math.sin(a * 2 + i) + 14 * Math.sin(a * 5 + i * 3))]); } for (const [w, col] of [[16, 'rgba(70,110,116,.25)'], [8, 'rgba(60,100,106,.35)'], [2.5, '#3a2a1c']]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); P.forEach((p, k) => k ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); } g.fillStyle = 'rgba(190,150,84,.5)'; g.fill();
    g.strokeStyle = 'rgba(122,40,26,.8)'; g.lineWidth = 2; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(...P[k * 5]); g.quadraticCurveTo(x + 90 + r() * 76, y + 90 + r() * 76, ...P[(k * 5 + 11) % 24]); g.stroke(); } g.strokeStyle = 'rgba(40,30,20,.28)'; g.lineWidth = 1; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(x + k * 32, y); g.lineTo(x + k * 32, y + 256); g.moveTo(x, y + k * 32); g.lineTo(x + 256, y + k * 32); g.stroke(); } g.fillStyle = '#2a1c12'; g.font = 'italic 13px Georgia, serif'; g.textAlign = 'center'; for (let k = 0; k < 9; k++) g.fillText(['Eel Pt', 'Heron', 'Mire', 'Cold Bay', 'Saltgate', 'Low Isle', 'The Teeth', 'Quoin', 'Ferry'][k], x + 34 + r() * 190, y + 24 + r() * 210); g.strokeStyle = '#2a1c12'; g.lineWidth = 4; g.strokeRect(x + 5, y + 5, 246, 246); g.restore(); age(x, y, 256, 256); }
  for (let i = 0; i < 4; i++) { const x = i * 256, y = 512; g.save(); g.beginPath(); g.rect(x, y, 256, 256); g.clip(); const S = g.createLinearGradient(0, y, 0, y + 170), sk = [['#39506a', '#d8935a'], ['#6f8088', '#d8ccac'], ['#1d2a3e', '#6a7484'], ['#8a5a48', '#e8c48a']][i]; S.addColorStop(0, sk[0]); S.addColorStop(1, sk[1]); g.fillStyle = S; g.fillRect(x, y, 256, 256);
    for (let k = 0; k < 50; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,232,196' : '60,60,80'},${r() * 0.14})`; g.beginPath(); g.ellipse(x + r() * 256, y + r() * 130, 20 + r() * 50, 4 + r() * 9, 0, 0, 7); g.fill(); }
    const hill = (yy, col, f, a) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + 256); for (let k = 0; k <= 32; k++) g.lineTo(x + k * 8, y + yy + Math.sin(k * f + i) * a + Math.sin(k * f * 2.7) * a * 0.4); g.lineTo(x + 256, y + 256); g.fill(); };
    if (i === 1 || i === 3) { hill(150, '#6a7468', 0.21, 18); hill(180, '#4c5a3c', 0.3, 14); hill(214, '#38422a', 0.17, 12); for (let k = 0; k < 9; k++) { const tx = x + 20 + r() * 216, ty = y + 178 + r() * 40; g.fillStyle = '#2a331f'; g.fillRect(tx, ty, 3, 14); g.beginPath(); g.ellipse(tx, ty - 6, 11, 15, 0, 0, 7); g.fill(); } }
    else { g.fillStyle = i ? '#1a2734' : '#3d5560'; g.fillRect(x, y + 160, 256, 96); for (let k = 0; k < 120; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '232,206,164' : '20,34,44'},${r() * 0.35})`; g.fillRect(x + r() * 256, y + 162 + r() * 94, 6 + r() * 30, 1.6); } for (const [sx, q] of i ? [[128, 1.35]] : [[84, 1], [190, 0.6]]) { const X = x + sx, Y = y + 176; g.fillStyle = '#2a1a12'; g.beginPath(); g.moveTo(X - 44 * q, Y - 10 * q); g.quadraticCurveTo(X, Y + 16 * q, X + 48 * q, Y - 14 * q); g.lineTo(X + 34 * q, Y + 8 * q); g.lineTo(X - 34 * q, Y + 8 * q); g.fill(); g.fillStyle = i ? '#b0a68c' : '#dcc9a0'; for (const [a, h, w] of [[-22, 74, 26], [6, 92, 30]]) { g.beginPath(); g.moveTo(X + a * q, Y - h * q); g.quadraticCurveTo(X + (a + w * 1.3) * q, Y - h * 0.4 * q, X + (a + w * 0.7) * q, Y - 8 * q); g.lineTo(X + a * q, Y - 8 * q); g.fill(); } } }
    g.restore(); age(x, y, 256, 256); }
  for (let i = 0; i < 2; i++) { const [x, y] = cell(48 + i); g.fillStyle = '#ddd0b0'; g.fillRect(x, y, 128, 128); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { g.fillStyle = [['#7a2a20', '#8c3a2a'], ['#2e4a5a', '#3f6a5a']][i][(a + b) & 1]; g.fillRect(x + 6 + a * 30, y + 6 + b * 30, 25, 25); g.fillStyle = 'rgba(240,226,196,.85)'; g.beginPath(); g.ellipse(x + 18 + a * 30, y + 18 + b * 30, 6, 8, 0, 0, 7); g.fill(); } age(x, y, 128, 128, 0.4); }
  for (const i of [50, 51]) { const [x, y] = cell(i); g.fillStyle = '#e2d7bc'; g.fillRect(x, y, 128, 128); g.fillStyle = 'rgba(60,40,20,.35)'; g.fillRect(x + 62, y, 4, 128); for (const o of [8, 70]) for (let k = 0; k < 11; k++) line(x + o, y + 14 + k * 10, i === 50 ? 26 + r() * 22 : 48, i === 50 ? '#2b2018' : 'rgba(90,50,40,.6)', 1.4); age(x, y, 128, 128, 0.5); }
  { const [x, y] = cell(52); g.fillStyle = '#dcd0b2'; g.fillRect(x, y, 128, 128); g.strokeStyle = g.fillStyle = '#1f1712'; g.lineWidth = 1; for (let s = 0; s < 4; s++) for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(x + 8, y + 14 + s * 29 + k * 4); g.lineTo(x + 120, y + 14 + s * 29 + k * 4); g.stroke(); } for (let k = 0; k < 40; k++) { const a = x + 14 + r() * 100, b = y + 14 + (r() * 4 | 0) * 29 + (r() * 5 | 0) * 4; g.beginPath(); g.ellipse(a, b, 3, 2, -0.4, 0, 7); g.fill(); g.fillRect(a + 2, b - 11, 1, 11); } }
  { const [x, y] = cell(53); g.fillStyle = '#3a1c22'; g.fillRect(x, y, 128, 128); for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) { const X = x + 14 + a * 25, Y = y + 14 + b * 25, G = g.createRadialGradient(X - 3, Y - 3, 1, X, Y, 9); G.addColorStop(0, '#f6e2a4'); G.addColorStop(1, r() < 0.6 ? '#8a6a2a' : '#7c7c80'); g.fillStyle = G; g.beginPath(); g.arc(X, Y, 8.5, 0, 7); g.fill(); g.strokeStyle = 'rgba(40,24,10,.6)'; g.lineWidth = 1; g.beginPath(); g.arc(X, Y, 5, 0, 7); g.stroke(); } }
  for (const i of [54, 55]) { const [x, y] = cell(i); g.fillStyle = i === 54 ? '#c9b48e' : '#22262c'; g.fillRect(x, y, 128, 128); const q = i === 54 ? ['#7a2a24', '#2e4a54', '#a8782c', '#54603a'] : ['#c8a24a', '#7a8a90', '#a84a30', '#d8c8a0']; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let t = 0; t < 4; t++) { g.fillStyle = q[(a * 3 + b * 5 + t) % 4]; g.beginPath(); g.moveTo(x + a * 32 + 16, y + b * 32 + 16); g.lineTo(x + a * 32 + [0, 32, 32, 0][t], y + b * 32 + [0, 0, 32, 32][t]); g.lineTo(x + a * 32 + [32, 32, 0, 0][t], y + b * 32 + [0, 32, 32, 0][t]); g.fill(); } g.strokeStyle = 'rgba(240,226,196,.3)'; g.setLineDash([3, 3]); g.lineWidth = 1; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(x + k * 16, y); g.lineTo(x + k * 16, y + 128); g.moveTo(x, y + k * 16); g.lineTo(x + 128, y + k * 16); g.stroke(); } g.setLineDash([]); }
  for (let i = 56; i < 64; i++) { const [x, y] = cell(i), t = ['NO TICK', 'OPEN', 'CLOSED', 'TODAY', 'MENDING', 'KEYS', 'POST 6 PM', 'WET PAINT'][i - 56]; g.fillStyle = i & 1 ? '#e0d4b4' : '#24302c'; g.fillRect(x, y, 128, 128); g.fillStyle = i & 1 ? '#3a1a12' : '#e4d6ac'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 26px Georgia, serif'; g.fillText(t, x + 64, y + 40, 112); for (let k = 0; k < 3; k++) g.fillRect(x + 26, y + 70 + k * 15, 76 - k * 12, 3); age(x, y, 128, 128, 0.5); }
  return { goods: ctex(c) };
}

// The Quarter's own script: vertical stems with hooks, bowls and dots on a headline.
function glyph(g, x, y, s, r) {
  g.lineWidth = s * 0.12; g.lineCap = 'round'; g.lineJoin = 'round';
  const P = (a, b) => [x + a * s, y + b * s];
  g.beginPath(); g.moveTo(...P(0.05, 0.12)); g.lineTo(...P(0.92, 0.12));
  const stem = r() * 0.6 + 0.2; g.moveTo(...P(stem, 0.12)); g.lineTo(...P(stem, 0.62 + r() * 0.3));
  switch (r.int(0, 4)) {
    case 0: g.moveTo(...P(stem, 0.5)); g.quadraticCurveTo(...P(stem + 0.5, 0.45), ...P(stem + 0.32, 0.9)); break;
    case 1: g.moveTo(...P(stem + 0.24, 0.62)); g.arc(...P(stem, 0.62), s * 0.24, 0, 4.4); break;
    case 2: g.moveTo(...P(0.05, 0.92)); g.lineTo(...P(stem, 0.55)); g.lineTo(...P(0.9, 0.9)); break;
    case 3: g.moveTo(...P(0.1, 0.4)); g.quadraticCurveTo(...P(0.1, 0.95), ...P(0.85, 0.8)); break;
    default: g.moveTo(...P(0.1, 0.55)); g.lineTo(...P(0.9, 0.55)); g.moveTo(...P(0.8, 0.55)); g.lineTo(...P(0.8, 0.95));
  }
  g.stroke();
  if (r.chance(0.35)) { g.beginPath(); g.arc(...P(r() * 0.7 + 0.15, 0.98), s * 0.075, 0, 7); g.fill(); }
}
// 2048x2048. Top half: 32 boards (4 x 8, 512x128). Then 16 blades (128x512), then 8 cells of 256x512:
// 0-4 posters, 5 price tickets (2 x 8), 6-7 chalked slates.
const NAMES = ['MARROW · LETTERS & PARCELS', 'ILYA VENN · LAMPWRIGHT', 'HARBOUR TEAS', 'E. PELL · COBBLER', 'PAPER & INK', 'CLOCKS MENDED', 'ROPE & SAILCLOTH', 'SHIP LAMPS', 'SALT FISH DAILY', 'THE LOW KETTLE', 'OIL & WICKS', 'TINCTURES', 'BRASS & BONE', 'WICKS · TALLOW · WAX', 'BOOTS RESOLED', 'NOODLES TILL LATE',
  'QUILTER & DAUGHTER', 'COATS TURNED', 'SECOND-HAND MAPS', 'KNIVES GROUND', 'ROOMS BY THE WEEK', 'POTS & CROCKERY', 'VESPER TAILORS', 'SEED & GRAIN', 'HERON COFFEE ROOM', 'PIANOS TUNED', 'OLD COIN BOUGHT', 'BREAD', 'BOOKS BOUGHT & SOLD', 'UMBRELLAS', 'STAMPS & SEALS', 'EELS'];
export const WARES = [['Salmon', '8d lb'], ['Fillet', '1/- lb'], ['Mackerel', '2d ea'], ['Bream', '4d ea'], ['Plaice', '5d ea'], ['Crab', '6d ea'], ['Apples', '2d lb'], ['Oranges', '3 for 2d'], ['Lemons', '1d ea'], ['Cabbage', '2d ea'], ['Aubergine', '3d ea'], ['Peppers', '4d lb'], ['Potatoes', '1d lb'], ['Onions', '1d lb'], ['Plums', '3d lb'], ['Pumpkin', '4d ea'], ['Carrots', '1d lb'], ['Leeks', '2d ea']];
/** Price tickets that name what they stand in: 4 x 5 cells of 256 x 128, brushed by hand on card or slate. */
export function tickets() {
  const [c, g] = canvas(1024, 640, '#cbbd9c'), r = rng(616); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  [...WARES, ['Closed', 'till morning'], ['Gone out', 'back at eight']].forEach(([name, price], i) => { const x = (i % 4) * 256, y = (i >> 2) * 128, dark = i % 5 === 3; g.save(); g.beginPath(); g.rect(x, y, 256, 128); g.clip(); g.fillStyle = dark ? '#24211e' : i % 2 ? '#cdbf9e' : '#d6cab0'; g.fillRect(x, y, 256, 128);
    for (let k = 0; k < 26; k++) { g.fillStyle = dark ? `rgba(200,200,190,${r() * 0.05})` : `rgba(90,60,30,${r() * 0.08})`; g.beginPath(); g.ellipse(x + r() * 256, y + (r() < 0.5 ? r() * 20 : 108 + r() * 20), 6 + r() * 30, 3 + r() * 9, 0, 0, 7); g.fill(); }
    g.strokeStyle = dark ? 'rgba(230,223,204,.5)' : 'rgba(60,36,20,.55)'; g.lineWidth = 3; g.strokeRect(x + 8, y + 8, 240, 112); g.fillStyle = dark ? '#ece5d2' : '#2a1a14'; g.font = 'italic 700 46px Georgia, serif'; g.fillText(name, x + 128, y + 54, 222); g.fillStyle = dark ? '#f0c878' : '#8a2014'; g.font = '700 48px Georgia, serif'; g.fillText(price, x + 128, y + 106, 222); g.restore(); });
  return ctex(c);
}
function signAtlas() {
  const [c, g] = canvas(2048, 2048, '#222'), r = rng(909);
  const pal = [['#16302f', '#e8c987'], ['#3a1a14', '#f0c27a'], ['#b9a987', '#4e2418'], ['#22283a', '#d9b98a'], ['#5c1f16', '#e8cfa0'], ['#2c2a1a', '#d49a50'], ['#a88a54', '#2a1710'], ['#1d3a2c', '#d8c89e'], ['#8d9488', '#26302e'], ['#43474a', '#c8c0ac'], ['#6a3a22', '#e4c795'], ['#2b4756', '#d8cfb4']];
  const faces = ['600 {} Georgia, serif', '700 {} "Trebuchet MS", sans-serif', 'italic 600 {} Georgia, serif', '700 {} "Courier New", monospace'];
  const wear = (x, y, w, h, bg, k = 1) => { // flaked paint, runs from the fixings, soot from the top
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    for (let n = 0; n < 26 * k; n++) { const cx = x + r() * w, cy = y + (r() < 0.6 ? (r() < 0.5 ? r() * 0.2 : 0.8 + r() * 0.2) : r()) * h, s = 2 + r() * r() * 22, base = r.pick(['#57432f', '#6b5a45', '#3a2c20', bg]); g.fillStyle = base; g.globalAlpha = 0.45 + r() * 0.5; g.beginPath(); for (let a = 0; a < 9; a++) { const q = s * (0.5 + r() * 0.8), t = a / 9 * 6.283; g.lineTo(cx + Math.cos(t) * q * 1.4, cy + Math.sin(t) * q); } g.fill(); }
    for (let n = 0; n < 10; n++) { const sx = x + (r() < 0.5 ? 14 + r() * 8 : r() < 0.5 ? w - 22 + r() * 8 : r() * w), l = h * (0.25 + r() * 0.7), G = g.createLinearGradient(0, y, 0, y + l); G.addColorStop(0, 'rgba(72,34,14,.55)'); G.addColorStop(1, 'rgba(72,34,14,0)'); g.globalAlpha = 0.7; g.fillStyle = G; g.fillRect(sx, y + 4, 2 + r() * 7, l); }
    g.globalAlpha = 1; const G = g.createLinearGradient(0, y, 0, y + h); G.addColorStop(0, 'rgba(12,9,7,.55)'); G.addColorStop(0.3, 'rgba(12,9,7,.08)'); G.addColorStop(0.75, 'rgba(12,9,7,.05)'); G.addColorStop(1, 'rgba(12,9,7,.42)'); g.fillStyle = G; g.fillRect(x, y, w, h);
    for (let n = 0; n < 300 * k; n++) { g.fillStyle = `rgba(${r() < 0.6 ? '14,10,7' : '200,185,155'},${r() * 0.14})`; g.fillRect(x + r() * w, y + r() * h, 1 + r() * r() * 34, 1 + r() * 3); }
    g.restore();
  };
  const frame = (x, y, w, h, bg, fg, k) => { g.fillStyle = bg; g.fillRect(x, y, w, h); g.strokeStyle = g.fillStyle = fg; if (k === 1) return; g.lineWidth = k === 2 ? 9 : 3; g.strokeRect(x + 9, y + 9, w - 18, h - 18); if (k === 0) { g.lineWidth = 1.5; g.strokeRect(x + 15, y + 15, w - 30, h - 30); } };
  for (let i = 0; i < 32; i++) {
    const x = (i % 4) * 512, y = (i >> 2) * 128, [bg, fg] = pal[i < 2 ? i : (i * 5 + 1) % 12], name = NAMES[i], lay = i < 2 ? 0 : r.int(0, 2);
    frame(x, y, 512, 128, bg, fg, i < 2 ? 3 : r.int(0, 2)); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const put = (px, tx, ty, w) => { g.font = faces[i < 2 ? 0 : i % 4].replace('{}', px + 'px'); g.fillText(name, x + tx, y + ty, w); };
    if (!name) { const n = r.int(3, 6), s = 66, sx = x + 256 - n * 38; for (let k = 0; k < n; k++) glyph(g, sx + k * 76 + 5, y + 30, s, r); }
    else if (lay === 0) { for (let k = 0; k < 7; k++) glyph(g, x + 92 + k * 48, y + 22, 40, r); put(26, 256, 104, 470); }
    else if (lay === 1) put(name.length < 8 ? 82 : 50, 256, name.length < 8 ? 92 : 80, 460);
    else { glyph(g, x + 26, y + 32, 62, r); put(38, 300, 77, 370); }
    wear(x, y, 512, 128, bg);
  }
  for (let i = 0; i < 16; i++) {
    const x = i * 128, y = 1024, [bg, fg] = pal[(i * 7 + 3) % 12], n = r.int(3, 6), s = Math.min(78, 440 / n - 12);
    frame(x, y, 128, 512, bg, fg, r.int(0, 2));
    if (i % 5 === 4) { g.save(); g.translate(x + 64, y + 256); g.rotate(-Math.PI / 2); g.textAlign = 'center'; g.font = '700 58px Georgia, serif'; g.fillText(['ROOMS', 'TEAS', 'LAMPS'][(i / 5) | 0], 0, 20, 440); g.restore(); }
    else for (let k = 0; k < n; k++) glyph(g, x + 64 - s / 2, y + 40 + k * (440 / n), s, r);
    wear(x, y, 128, 512, bg, 1.3);
  }
  for (let i = 0; i < 5; i++) { // paste-up posters
    const x = i * 256, y = 1536, [bg, fg] = [['#a39272', '#3a1c14'], ['#8c5a3a', '#f0dcb0'], ['#7f8a80', '#1d2a2c'], ['#b0a184', '#6a2418'], ['#5a4634', '#dcc08a']][i];
    g.fillStyle = bg; g.fillRect(x, y, 256, 512); g.fillStyle = g.strokeStyle = fg; g.textAlign = 'center'; g.font = '700 44px Georgia, serif'; g.fillText(['BELL NIGHT', 'REGATTA', 'LOST CAT', 'SOLDER!', 'THE OWLS'][i], x + 128, y + 66, 226);
    if (i === 0 || i === 4) { g.lineWidth = 7; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + 128, y + 230, 26 + k * 20, 3.3, 6.1); g.stroke(); } g.beginPath(); g.arc(x + 128, y + 240, 30, 0, 7); g.fill(); }
    else if (i === 1) { for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x + 40 + k * 66, y + 300); g.lineTo(x + 70 + k * 66, y + 120 + k * 22); g.lineTo(x + 96 + k * 66, y + 300); g.fill(); } g.fillRect(x + 24, y + 312, 208, 9); }
    else { g.beginPath(); g.ellipse(x + 128, y + 250, 58, 74, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(x + 74, y + 220); g.lineTo(x + 82, y + 130); g.lineTo(x + 128, y + 190); g.lineTo(x + 174, y + 130); g.lineTo(x + 182, y + 220); g.fill(); }
    for (let k = 0; k < 7; k++) g.fillRect(x + 34 + r() * 20, y + 356 + k * 18, 140 + r() * 50, 6); wear(x, y, 256, 512, bg, 1.4);
    g.fillStyle = 'rgba(20,14,10,.28)'; for (let k = 1; k < 4; k++) g.fillRect(x, y + k * 128, 256, 2); g.fillRect(x + 128, y, 2, 512);
  }
  for (let k = 0; k < 16; k++) { const x = 1280 + (k & 1) * 128, y = 1536 + (k >> 1) * 64; g.fillStyle = k % 3 ? '#cbbd9c' : '#23201d'; g.fillRect(x, y, 128, 64); g.fillStyle = k % 3 ? (k % 4 ? '#2a1a14' : '#7a2014') : '#e6dfcc'; g.font = 'italic 700 42px Georgia, serif'; g.textAlign = 'center'; g.fillText(['2d', '4d', '1/6', '3 for 5', '8d', '6d', '1/-', '2/4'][k >> 1], x + 64, y + 46, 112); }
  for (let i = 0; i < 2; i++) { const x = 1536 + i * 256, y = 1536; g.fillStyle = '#1c1f1d'; g.fillRect(x, y, 256, 512); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(200,205,195,${r() * 0.05})`; g.fillRect(x + r() * 200, y + r() * 480, 60 * r() + 10, 30 * r()); } g.fillStyle = g.strokeStyle = 'rgba(232,226,208,.86)'; g.textAlign = 'center'; g.font = 'italic 700 46px Georgia, serif'; g.fillText(i ? 'Tonight' : 'Hot Pots', x + 128, y + 66, 220); g.textAlign = 'left'; g.font = '30px Georgia, serif'; (i ? ['Eel & leek', 'Barley broth', 'Black bread', 'Plum tea', 'Ginger cake'] : ['Bone broth', 'Dumplings', 'Fried onion', 'Pickles', 'Tea, any']).forEach((t, k) => { g.fillText(t, x + 22, y + 140 + k * 62, 150); g.fillText(['4d', '6d', '2d', '1d', '8d'][k], x + 192, y + 140 + k * 62); }); }
  return { sign: ctex(c) };
}
