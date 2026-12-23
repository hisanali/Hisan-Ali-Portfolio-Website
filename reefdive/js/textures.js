import * as THREE from '/templates/lib/three.module.min.js';
import { clamp, random } from './world.js?v=1';
// Everything on screen is painted here at load: no downloads.
const rand = random(41), T = new Float32Array(4096); for (let i = 0; i < 4096; i++) T[i] = rand();
const cellAt = (i, j, n, k) => T[((((i % n) + n) % n) * 57 + (((j % n) + n) % n) * 131 + k * 977) & 4095];
function tileNoise(u, v, n, k) { u *= n; v *= n; const i = Math.floor(u), j = Math.floor(v); let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); return (cellAt(i, j, n, k) * (1 - a) + cellAt(i + 1, j, n, k) * a) * (1 - b) + (cellAt(i, j + 1, n, k) * (1 - a) + cellAt(i + 1, j + 1, n, k) * a) * b; }
const tileFbm = (u, v, n, k, o = 5) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++, n *= 2, a *= 0.5) s += a * tileNoise(u, v, n, k + i); return s; };
function worley(u, v, n, k) { u *= n; v *= n; const i = Math.floor(u), j = Math.floor(v); let a = 9, b = 9; for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const x = i + p + cellAt(i + p, j + q, n, k) - u, y = j + q + cellAt(i + p, j + q, n, k + 3) - v, d = x * x + y * y; if (d < a) { b = a; a = d; } else if (d < b) b = d; } return [Math.sqrt(a), Math.sqrt(b)]; }
// Packed as normal x, normal y, height, variation.
function relief(size, strength, height, variation) {
  const h = new Float32Array(size * size), d = new Uint8Array(size * size * 4); for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) h[j * size + i] = height(i / size, j / size);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) { const at = (a, b) => h[((j + b + size) % size) * size + ((i + a + size) % size)], x = (at(-1, 0) - at(1, 0)) * strength * size / 256, y = (at(0, -1) - at(0, 1)) * strength * size / 256, l = 1 / Math.hypot(x, y, 1), k = (j * size + i) * 4; d[k] = (x * l * 0.5 + 0.5) * 255; d[k + 1] = (y * l * 0.5 + 0.5) * 255; d[k + 2] = clamp(at(0, 0), 0, 1) * 255; d[k + 3] = clamp(variation(i / size, j / size), 0, 1) * 255; }
  return finish(new THREE.DataTexture(d, size, size));
}
function finish(t) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; }
export const rockMap = size => relief(size, 3.4, (u, v) => { const [a, b] = worley(u + tileNoise(u, v, 6, 1) * 0.05, v + tileNoise(u, v, 6, 2) * 0.05, 7, 5), f = tileFbm(u, v, 5, 20), [p] = worley(u, v, 26, 9); return 0.25 + f * 0.75 - 0.34 * Math.max(0, 1 - (b - a) * 5) - 0.24 * Math.max(0, 1 - p * 2.6); }, (u, v) => tileFbm(u, v, 3, 31));
export const sandMap = size => relief(size, 2.2, (u, v) => { const bend = tileNoise(u, v, 3, 3) * 0.2 + tileNoise(u, v, 7, 4) * 0.05, p = (v + bend) * 9 % 1, r = p < 0.68 ? p / 0.68 : (1 - p) / 0.32; return (r * r * (3 - 2 * r)) * (0.42 + 0.3 * tileNoise(u, v, 4, 8)) + tileFbm(u, v, 40, 12, 3) * 0.15; }, (u, v) => tileFbm(u, v, 30, 50, 3) * 0.7 + tileNoise(u, v, 4, 60) * 0.3);
export const coralMap = size => relief(size, 2.6, (u, v) => { const [a, b] = worley(u, v, 22, 14); return 0.35 + 0.65 * Math.min(1, (b - a) * 2.4) - 0.5 * Math.max(0, 1 - a * 3.4); }, (u, v) => tileFbm(u, v, 5, 70));
export const brainMap = size => relief(size, 3.2, (u, v) => { const w = tileFbm(u, v, 4, 80, 3) * 26 + tileNoise(u, v, 9, 84) * 7; return 0.5 + 0.5 * Math.sin(w * Math.PI); }, (u, v) => tileFbm(u, v, 6, 90));

// Real caustics: bend a sheet of rays through a wavy surface and count where they land.
export function causticMap(size) {
  const acc = new Float32Array(size * size), waves = []; for (let i = 0; i < 26; i++) { const a = rand() * 6.283, k = 2 + rand() * 6; waves.push([Math.round(Math.cos(a) * k), Math.round(Math.sin(a) * k), rand() * 6.283, 0.0135 / Math.pow(k, 0.55)]); }
  const n = size * 3; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = i / n, v = j / n; let x = u, y = v; for (const [a, b, p, m] of waves) { const c = Math.cos(6.283 * (a * u + b * v) + p) * m, l = Math.hypot(a, b) || 1; x += a / l * c; y += b / l * c; } const fx = ((x % 1) + 1) % 1 * size, fy = ((y % 1) + 1) % 1 * size, ix = fx | 0, iy = fy | 0, a = fx - ix, b = fy - iy, ix1 = (ix + 1) % size, iy1 = (iy + 1) % size; acc[iy * size + ix] += (1 - a) * (1 - b); acc[iy * size + ix1] += a * (1 - b); acc[iy1 * size + ix] += (1 - a) * b; acc[iy1 * size + ix1] += a * b; }
  const d = new Uint8Array(size * size * 4); for (let i = 0; i < size * size; i++) { d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = Math.min(255, acc[i] / 9 * 62); d[i * 4 + 3] = 255; } return finish(new THREE.DataTexture(d, size, size));
}
export function canvasTexture(w, h, paint, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
export const glowMap = () => canvasTexture(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(0.2, 'rgba(255,255,255,.55)'); r.addColorStop(0.5, 'rgba(255,255,255,.12)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
export const fanMap = () => canvasTexture(512, 512, g => {
  const r = random(9); g.lineCap = 'round'; const branch = (x, y, a, w, len, d) => { if (d > 8 || w < 0.8) return; const n = 5; g.lineWidth = w; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.28; x += Math.cos(a) * len / n; y += Math.sin(a) * len / n; g.lineTo(x, y); } g.stroke(); const m = d < 2 ? 3 : 2; for (let i = 0; i < m; i++) branch(x, y, a + (i - (m - 1) / 2) * 0.62 + (r() - 0.5) * 0.3, w * 0.74, len * 0.84, d + 1); if (r() < 0.6) branch(x, y, a + (r() - 0.5) * 1.7, w * 0.6, len * 0.7, d + 1); };
  branch(256, 510, -Math.PI / 2, 15, 88, 0); branch(256, 500, -2.1, 10, 80, 1); branch(256, 500, -1.04, 10, 80, 1); });
