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
function surface(size, metres, depth, fn) {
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
    const crack = 1 - sstep(0.0, 0.012, Math.abs(at(nLow, u + 0.37, v + 0.61) - 0.5 + (m - 0.5) * 0.12));
    const streak = at(nMid, u * 3, v * 0.25) * at(nLow, u * 2, v * 0.5);
    const mort = brickAt(u, v, 24, 78, b);
    let g = 0.80 - (1 - l) * 0.24 - streak * 0.34 + (h - 0.5) * 0.10 - crack * 0.28;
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
    o.r = g * 1.12; o.g = g * 0.90; o.b = g * 0.70; o.h = gap + grain * 0.35 + fine * 0.2; o.k = 0.72 + fine * 0.2;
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
  Object.assign(T, windowAtlas(), signAtlas());
  progress(0.7); await step();
  return T;
}

function canvas(w, h, bg = '#000') { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, w, h); return [c, g]; }
function ctex(c, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO; return t; }

// 2048x1024. Top row: 8 windows of 256x512 (0-4 lit, 5-7 dark). Bottom row: 4 lit shop interiors of 512x512.
function windowAtlas() {
  const [c, g] = canvas(2048, 1024, '#0b1016'), [e, k] = canvas(2048, 1024), r = rng(77);
  for (let i = 0; i < 8; i++) {
    const x = i * 256, lit = i < 5;
    for (const q of [g, k]) {
      q.save(); q.beginPath(); q.rect(x, 0, 256, 512); q.clip();
      const gr = q.createLinearGradient(x, 0, x, 512);
      if (lit) {
        const pal = [['#ffce85', '#b8642a'], ['#ffb765', '#7d3a16'], ['#ffdca2', '#c47c38'], ['#f1a457', '#5e2a12'], ['#e9c48e', '#8a5a34']][i];
        gr.addColorStop(0, pal[0]); gr.addColorStop(1, pal[1]);
      } else if (q === g) { gr.addColorStop(0, '#2c3947'); gr.addColorStop(0.5, '#131a22'); gr.addColorStop(1, '#090c10'); }
      else { gr.addColorStop(0, '#000'); gr.addColorStop(1, '#000'); }
      q.fillStyle = gr; q.fillRect(x, 0, 256, 512);
      if (lit) {
        const s = rng(100 + i);
        const lamp = q.createRadialGradient(x + 60 + s() * 130, 120 + s() * 80, 4, x + 128, 200, 260);
        lamp.addColorStop(0, 'rgba(255,240,200,.95)'); lamp.addColorStop(0.25, 'rgba(255,190,100,.35)'); lamp.addColorStop(1, 'rgba(20,6,0,.55)');
        q.fillStyle = lamp; q.fillRect(x, 0, 256, 512);
        q.fillStyle = 'rgba(38,16,8,.75)'; // furniture and figures against the light
        for (let n = 0; n < 5; n++) { const w = 20 + s() * 60, h = 40 + s() * 140; q.fillRect(x + s() * 220, 512 - h, w, h); }
        if (i % 2 === 0) { const px = x + 70 + s() * 100; q.beginPath(); q.arc(px, 270, 24, 0, 7); q.fill(); q.beginPath(); q.ellipse(px, 420, 52, 130, 0, 0, 7); q.fill(); }
        q.fillStyle = ['rgba(140,40,24,.72)', 'rgba(200,160,110,.6)', 'rgba(50,60,40,.72)', 'rgba(150,80,30,.65)', 'rgba(210,190,160,.5)'][i];
        const cw = 40 + s() * 40;
        for (let n = 0; n < 6; n++) { q.fillRect(x + n * cw / 6, 0, cw / 6 - 2, 512); q.fillRect(x + 256 - (n + 1) * cw / 6, 0, cw / 6 - 2, 512); }
      } else if (q === g) { q.fillStyle = 'rgba(130,140,150,.13)'; q.fillRect(x + 20, 0, 60, 512); q.fillRect(x + 190, 40, 40, 460); }
      // glazing bars
      q.fillStyle = q === g ? '#2a221b' : '#000';
      q.fillRect(x + 122, 0, 12, 512); for (const y of [0, 160, 330, 500]) q.fillRect(x, y, 256, 11); q.fillRect(x, 0, 10, 512); q.fillRect(x + 246, 0, 10, 512);
      q.restore();
    }
  }
  for (let i = 0; i < 4; i++) for (const q of [g, k]) {
    const x = i * 512, y = 512, s = rng(300 + i);
    q.save(); q.beginPath(); q.rect(x, y, 512, 512); q.clip();
    const gr = q.createLinearGradient(0, y, 0, y + 512); gr.addColorStop(0, '#ffc57a'); gr.addColorStop(0.55, '#b0622c'); gr.addColorStop(1, '#35170b');
    q.fillStyle = gr; q.fillRect(x, y, 512, 512);
    for (let sh = 0; sh < 4; sh++) {
      const yy = y + 110 + sh * 100; let px = x + 14;
      while (px < x + 490) {
        const w = 12 + s() * 30, h = 26 + s() * 52;
        q.fillStyle = `hsl(${[18, 8, 30, 22][i] + s() * 34},${30 + s() * 40}%,${16 + s() * 38}%)`;
        if (s() < 0.4) { q.beginPath(); q.ellipse(px + w / 2, yy - h / 2, w / 2, h / 2, 0, 0, 7); q.fill(); } else q.fillRect(px, yy - h, w, h);
        px += w + 3 + s() * 12;
      }
      q.fillStyle = '#2a120a'; q.fillRect(x, yy, 512, 9);
    }
    for (let l = 0; l < 3; l++) {
      const lx = x + 90 + l * 165, ly = y + 60 + s() * 30, rg = q.createRadialGradient(lx, ly, 3, lx, ly, 130);
      rg.addColorStop(0, 'rgba(255,248,220,1)'); rg.addColorStop(0.12, 'rgba(255,214,140,.8)'); rg.addColorStop(1, 'rgba(255,150,60,0)');
      q.fillStyle = rg; q.fillRect(x, y, 512, 300);
    }
    q.fillStyle = 'rgba(24,9,4,.88)'; const px = x + 130 + s() * 240;
    q.beginPath(); q.arc(px, y + 205, 26, 0, 7); q.fill(); q.beginPath(); q.ellipse(px, y + 400, 62, 170, 0, 0, 7); q.fill(); q.fillRect(x, y + 420, 512, 92);
    q.fillStyle = q === g ? '#241a13' : '#000';
    for (const bx of [0, 166, 334, 500]) q.fillRect(x + bx, y, 12, 512); q.fillRect(x, y, 512, 12); q.fillRect(x, y + 84, 512, 8); q.fillRect(x, y + 500, 512, 12);
    q.restore();
  }
  return { window: ctex(c), windowE: ctex(e) };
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
// 1024x1024: top half 2x4 boards (512x128), bottom half 8 vertical banners (128x512)
export const BOARD_NAMES = ['MARROW · LETTERS & PARCELS', 'ILYA VENN · LAMPWRIGHT', null, null, null, null, null, null];
function signAtlas() {
  const [c, g] = canvas(1024, 1024, '#222'), r = rng(909);
  const pal = [['#16302f', '#e8c987'], ['#3a1a14', '#f0c27a'], ['#cdbb93', '#5a2015'], ['#22283a', '#d9b98a'], ['#5c1f16', '#f2d9a6'], ['#2c2a1a', '#e2a24e'], ['#c9a45a', '#2a1710'], ['#1d3a2c', '#e6d6a8']];
  const wear = (x, y, w, h) => { for (let n = 0; n < 130; n++) { g.fillStyle = `rgba(${r() < 0.5 ? '15,10,6' : '190,170,140'},${r() * 0.16})`; g.fillRect(x + r() * w, y + r() * h, r() * 26, r() * 5 + 1); } };
  for (let i = 0; i < 8; i++) {
    const x = (i & 1) * 512, y = (i >> 1) * 128, [bg, fg] = pal[i];
    g.fillStyle = bg; g.fillRect(x, y, 512, 128); g.strokeStyle = g.fillStyle = fg; g.lineWidth = 4; g.strokeRect(x + 9, y + 9, 494, 110);
    if (BOARD_NAMES[i]) {
      for (let k = 0; k < 7; k++) glyph(g, x + 92 + k * 48, y + 22, 40, r);
      g.font = '600 25px Georgia, serif'; g.textAlign = 'center'; g.fillText(BOARD_NAMES[i], x + 256, y + 104, 470);
    } else { const n = r.int(4, 6), s = 66, sx = x + 256 - n * 38; for (let k = 0; k < n; k++) glyph(g, sx + k * 76 + 5, y + 30, s, r); }
    wear(x, y, 512, 128);
  }
  for (let i = 0; i < 8; i++) {
    const x = i * 128, y = 512, [bg, fg] = pal[(i * 3 + 1) % 8];
    g.fillStyle = bg; g.fillRect(x, y, 128, 512); g.strokeStyle = g.fillStyle = fg; g.lineWidth = 4; g.strokeRect(x + 9, y + 9, 110, 494);
    for (let k = 0; k < 5; k++) glyph(g, x + 30, y + 34 + k * 92, 68, r);
    wear(x, y, 128, 512);
  }
  return { sign: ctex(c) };
}
