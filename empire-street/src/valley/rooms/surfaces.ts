// The painted surfaces of a room: its floor, and its plaster with whatever shows through it. Both are
// drawn once on a canvas, with the lamplight and the shade of the corners painted in.

import * as THREE from 'three';
import { shade } from '../../gfx/builder';
import { polish } from '../../gfx/finish';
import { surfaceMaterial } from '../../gfx/surfaces';
import { dice, type Rand } from './props';
import type { RoomStyle } from './style';

export const WALL = 3.56, DADO = 0.9;
/** How smooth each kind of floor is worn: 0 a mirror, 1 dull. */
const SHEEN: Record<string, number> = { plank: 0.36, herring: 0.32, parquet: 0.3, checker: 0.16, hex: 0.2, slab: 0.24, flag: 0.5, brick: 0.7, carpet: 0.9 };
const css = (c: number, a = 1) => `rgba(${c >> 16},${(c >> 8) & 255},${c & 255},${a})`;
const vary = (c: number, r: Rand, k = 0.07) => css(shade(c, (r() - 0.5) * k * 2));
function sheet(w: number, h: number, scale: number) {
  const c = document.createElement('canvas'), k = Math.min(scale, 2048 / w, 2048 / h);
  c.width = Math.max(8, Math.round(w * k)); c.height = Math.max(8, Math.round(h * k));
  const g = c.getContext('2d')!; g.scale(c.width / w, c.height / h); return { c, g };
}
type Pen = CanvasRenderingContext2D;
function glowAt(g: Pen, x: number, y: number, r: number, color: number, a: number) {
  const l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, css(color, a)); l.addColorStop(1, css(color, 0)); g.fillStyle = l; g.fillRect(x - r, y - r, r * 2, r * 2);
}
function boards(g: Pen, x0: number, y0: number, w: number, h: number, a: number, b: number, r: Rand, wide = 0.2) {
  for (let y = 0, n = 0; y < h; y += wide, n++) {
    let x = -r() * 2.4;
    while (x < w) {
      const long = 1.5 + r() * 1.4; g.fillStyle = vary(n % 2 ? a : b, r); g.fillRect(x0 + Math.max(0, x), y0 + y, Math.min(w, x + long) - Math.max(0, x), wide);
      g.strokeStyle = css(shade(b, -0.2), 0.35); g.lineWidth = 0.008;
      for (let i = 0; i < 2; i++) { const yy = y0 + y + wide * (0.25 + 0.5 * r()); g.beginPath(); g.moveTo(x0 + Math.max(0, x + 0.1), yy); g.lineTo(x0 + Math.min(w, x + long * (0.4 + r() * 0.5)), yy + (r() - 0.5) * 0.02); g.stroke(); }
      x += long; g.fillStyle = css(shade(b, -0.32), 0.8); if (x < w && x > 0) g.fillRect(x0 + x, y0 + y, 0.014, wide);
    }
    g.fillStyle = css(shade(b, -0.32), 0.7); g.fillRect(x0, y0 + y, w, 0.014);
  }
}
function bricks(g: Pen, x0: number, y0: number, w: number, h: number, c: number, r: Rand, keep: (x: number, y: number) => boolean = () => true) {
  for (let y = 0, n = 0; y < h; y += 0.13, n++) for (let x = n % 2 ? -0.16 : 0; x < w; x += 0.32) {
    if (!keep(x + 0.16, y + 0.065)) continue;
    const a = Math.max(0, x), e = Math.min(w, x + 0.3); if (e <= a) continue;
    g.fillStyle = css(shade(c, 0.22), 0.9); g.fillRect(x0 + a - 0.01, y0 + y - 0.01, e - a + 0.03, 0.15);
    g.fillStyle = vary(c, r, 0.09); g.fillRect(x0 + a, y0 + y, e - a, 0.112);
  }
}

/** `hole` leaves an opening, given as x0, x1 and the depths from the back wall between which it lies. */
export function floor(w: number, d: number, st: RoomStyle, seed: number, lamps: { x: number; z: number }[], hole?: [number, number, number, number], stands: { x0: number; x1: number; z0: number; z1: number }[] = []) {
  const { c, g } = sheet(w, d, 52), r = dice(seed), { kind, a, b } = st.floor;
  g.fillStyle = css(a); g.fillRect(0, 0, w, d);
  const joint = css(shade(b, -0.22), 0.8);
  if (kind === 'plank') boards(g, 0, 0, w, d, a, b, r);
  else if (kind === 'brick') bricks(g, 0, 0, w, d, a, r);
  else if (kind === 'checker') { const s = 0.62; for (let y = 0; y < d / s; y++) for (let x = 0; x < w / s; x++) { g.fillStyle = vary((x + y) % 2 ? a : b, r, 0.035); g.fillRect(x * s, y * s, s, s); g.strokeStyle = css(0x4a3a2c, 0.35); g.lineWidth = 0.016; g.strokeRect(x * s, y * s, s, s); } }
  else if (kind === 'herring' || kind === 'parquet') {
    const l = kind === 'herring' ? 0.72 : 0.6, t = kind === 'herring' ? 0.18 : 0.15;
    if (kind === 'herring') {
      g.save(); g.rotate(Math.PI / 4); const R = Math.hypot(w, d);
      for (let i = -R / t; i < R / t; i++) for (let j = -2; j < R / l; j++) { const x = j * l * 2 + i * t, y = i * t; for (const up of [0, 1]) { g.fillStyle = vary(up ? a : b, r, 0.06); g.strokeStyle = joint; g.lineWidth = 0.012; const q = up ? [x + l, y, t, l] : [x, y, l, t]; g.fillRect(q[0], q[1], q[2], q[3]); g.strokeRect(q[0], q[1], q[2], q[3]); } }
      g.restore();
    } else for (let y = 0; y < d / l; y++) for (let x = 0; x < w / l; x++) for (let i = 0; i < 4; i++) { const up = (x + y) % 2; g.fillStyle = vary(i % 2 ? a : b, r, 0.06); const q = up ? [x * l + i * t, y * l, t, l] : [x * l, y * l + i * t, l, t]; g.fillRect(q[0], q[1], q[2], q[3]); g.strokeStyle = joint; g.lineWidth = 0.011; g.strokeRect(q[0], q[1], q[2], q[3]); }
  } else if (kind === 'hex') {
    const s = 0.24, H = s * Math.sqrt(3); g.fillStyle = css(shade(b, 0.2)); g.fillRect(0, 0, w, d);
    for (let i = 0; i * s * 1.5 < w + s; i++) for (let j = -1; j * H < d + H; j++) { const x = i * s * 1.5, y = j * H + (i % 2) * H / 2; g.beginPath(); for (let k = 0; k < 6; k++) g.lineTo(x + Math.cos(k * Math.PI / 3) * s * 0.94, y + Math.sin(k * Math.PI / 3) * s * 0.94); g.closePath(); g.fillStyle = vary(r() > 0.5 ? a : b, r, 0.06); g.fill(); }
  } else if (kind === 'flag' || kind === 'slab') {
    const s = kind === 'flag' ? 0.8 : 1.6; for (let y = 0, n = 0; y < d; y += s, n++) { let x = -r() * s; while (x < w) { const q = s * (kind === 'flag' ? 0.8 + r() * 0.9 : 1); g.fillStyle = vary(r() > 0.5 ? a : b, r, 0.05); g.fillRect(x, y, q, s); g.strokeStyle = joint; g.lineWidth = 0.022; g.strokeRect(x, y, q, s); x += q; } }
  } else if (kind === 'carpet') {
    boards(g, 0, 0, w, d, st.wood, shade(st.wood, -0.06), r); const m = 0.45; g.fillStyle = css(b); g.fillRect(m, m, w - m * 2, d - m * 2); g.fillStyle = css(a); g.fillRect(m + 0.1, m + 0.1, w - m * 2 - 0.2, d - m * 2 - 0.2);
    for (let y = m + 0.6, n = 0; y < d - m - 0.3; y += 0.7, n++) for (let x = m + 0.6 + (n % 2) * 0.35; x < w - m - 0.3; x += 0.7) { g.fillStyle = css(b, 0.75); g.beginPath(); for (let k = 0; k < 8; k++) { const q = k % 2 ? 0.05 : 0.14; g.lineTo(x + Math.cos(k * Math.PI / 4) * q, y + Math.sin(k * Math.PI / 4) * q); } g.fill(); g.strokeStyle = css(b, 0.35); g.lineWidth = 0.018; g.beginPath(); g.moveTo(x - 0.35, y); g.lineTo(x, y - 0.35); g.lineTo(x + 0.35, y); g.lineTo(x, y + 0.35); g.closePath(); g.stroke(); }
  }
  // Worn along the middle, darker by the walls, and lit in pools under the lamps.
  for (const [x0, y0, x1, y1] of [[0, 0, 0, 0.9], [0, d, 0, d - 0.6], [0, 0, 0.8, 0], [w, 0, w - 0.8, 0]]) { const l = g.createLinearGradient(x0, y0, x1, y1); l.addColorStop(0, 'rgba(50,28,18,.42)'); l.addColorStop(1, 'rgba(50,28,18,0)'); g.fillStyle = l; g.fillRect(0, 0, w, d); }
  for (const l of lamps) glowAt(g, l.x, l.z, 2.1, 0xffc878, 0.26);
  // Soft shade under and round whatever stands on it.
  for (const o of stands) for (let i = 0; i < 6; i++) { const e = 0.34 - i * 0.065, x0 = o.x0 - e, y0 = o.z0 - e, wide = o.x1 - o.x0 + e * 2, long = o.z1 - o.z0 + e * 2, q = Math.min(e + 0.12, wide / 2, long / 2); if (wide <= 0 || long <= 0) continue; g.fillStyle = 'rgba(34,18,12,.085)'; g.beginPath(); g.roundRect(x0, y0, wide, long, Math.max(0, q)); g.fill(); }
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], up: number[] = [];
  const quad = (x0: number, x1: number, z0: number, z1: number) => {
    if (x1 - x0 < 0.005 || z1 - z0 < 0.005) return; const v = pos.length / 3;
    for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) { pos.push(x, 0, z - d); uv.push(x / w, 1 - z / d); up.push(0, 1, 0); } idx.push(v, v + 2, v + 1, v + 2, v + 3, v + 1);
  };
  if (hole) { const [a, e, p, q] = hole; quad(0, w, 0, p); quad(0, w, q, d); quad(0, a, p, q); quad(e, w, p, q); } else quad(0, w, 0, d);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(up, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, polish(surfaceMaterial(c), SHEEN[kind] ?? 0.5, true));
  mesh.receiveShadow = true; return mesh;
}

export interface Side { long: number; /** Local frame: where it starts and which way it runs, with its face to the left of that. */ at: [number, number]; run: [number, number]; holes: { a: number; b: number; lo: number; hi: number }[]; lamps: number[]; brick: number }
/** All the walls of a room as one mesh, and one picture: plaster above, panelling below, with openings left out. */
export function walls(sides: Side[], st: RoomStyle, seed: number, high = WALL) {
  const w = Math.max(...sides.map(s => s.long)), gap = 0.1, tall = sides.length * (high + gap), { c, g } = sheet(w, tall, 46), r = dice(seed + 17);
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  sides.forEach((s, n) => {
    const top = n * (high + gap), y = (h: number) => top + high - h;
    g.save(); g.beginPath(); g.rect(0, top - 0.02, w, high + 0.06); g.clip();
    g.fillStyle = css(st.plaster); g.fillRect(0, top - 0.02, w, high + 0.06);
    for (let i = 0; i < s.long * 12; i++) glowAt(g, r() * s.long, top + r() * high, 0.2 + r() * 0.5, shade(st.plaster, r() > 0.5 ? 0.07 : -0.07), 0.16);
    // Where the plaster has come away: soft-edged patches of brick.
    for (let i = 0; i < s.brick; i++) {
      const px = s.long * (i + 0.2 + r() * 0.6) / s.brick, py = 0.7 + r() * 1.5, rx = 0.55 + r() * 0.6, ry = 0.35 + r() * 0.4, k = r() * 6, edge = (x: number, y: number) => Math.hypot((x - px) / rx, (y - py) / ry) + 0.16 * Math.sin(x * 7 + k) + 0.13 * Math.cos(y * 9 + k);
      g.fillStyle = css(shade(st.plaster, -0.14)); for (let q = 0; q < 40; q++) { const a = q / 40 * 6.283; g.beginPath(); g.arc(px + Math.cos(a) * rx * 0.92, top + py + Math.sin(a) * ry * 0.92, 0.09, 0, 6.3); g.fill(); }
      bricks(g, 0, top, s.long, high - DADO - 0.05, st.brick, r, (x, yy) => edge(x, yy) < 1);
    }
    const p = st.panelColor, h = DADO;
    if (st.panel === 'brick') bricks(g, 0, y(h), s.long, h, p, r);
    else if (st.panel === 'tile') { g.fillStyle = css(shade(p, -0.16)); g.fillRect(0, y(h), s.long, h); for (let yy = 0, k = 0; yy < h; yy += 0.15, k++) for (let x = k % 2 ? -0.15 : 0; x < s.long; x += 0.3) { g.fillStyle = vary(p, r, 0.05); g.fillRect(x + 0.008, y(h) + yy + 0.008, 0.284, 0.134); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + 0.02, y(h) + yy + 0.02, 0.24, 0.018); } g.fillStyle = css(st.accent); g.fillRect(0, y(h) + 0.15, s.long, 0.07); }
    else { const step = st.panel === 'slat' ? 0.09 : 0.16; for (let x = 0; x < s.long; x += step) { g.fillStyle = vary(p, r, 0.045); g.fillRect(x, y(h), step, h); g.fillStyle = css(shade(p, -0.22), 0.85); g.fillRect(x, y(h), 0.013, h); g.fillStyle = css(shade(p, 0.16), 0.5); g.fillRect(x + 0.018, y(h), 0.012, h); } }
    // Shade under the ceiling, along the floor and in the corners; warm round each lamp.
    const dim = (x0: number, y0: number, x1: number, y1: number, a: number) => { const l = g.createLinearGradient(x0, y0, x1, y1); l.addColorStop(0, `rgba(48,26,16,${a})`); l.addColorStop(1, 'rgba(48,26,16,0)'); g.fillStyle = l; g.fillRect(0, top - 0.02, s.long, high + 0.06); };
    dim(0, top, 0, top + 0.9, 0.3); dim(0, y(0), 0, y(0.5), 0.34); dim(0, 0, 0.7, 0, 0.3); dim(s.long, 0, s.long - 0.7, 0, 0.3);
    for (const x of s.lamps) { glowAt(g, x, y(2.05), 1.35, 0xffce84, 0.5); glowAt(g, x, y(2.05), 0.6, 0xffe9b8, 0.45); }
    g.restore();
    const quad = (a: number, b: number, lo: number, hi: number) => {
      if (b - a < 0.005 || hi - lo < 0.005) return;
      const v = pos.length / 3; for (const [q, h2] of [[a, lo], [b, lo], [a, hi], [b, hi]]) { pos.push(s.at[0] + s.run[0] * q, h2, s.at[1] + s.run[1] * q); uv.push(q / w, 1 - y(h2) / tall); }
      idx.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
    };
    let at = 0; for (const o of [...s.holes].sort((p2, q) => p2.a - q.a)) { quad(at, o.a, 0, high); quad(o.a, o.b, 0, o.lo); quad(o.a, o.b, o.hi, high); at = o.b; } quad(at, s.long, 0, high);
  });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, polish(surfaceMaterial(c), st.panel === 'tile' ? 0.5 : 0.78)); mesh.receiveShadow = true; return mesh;
}
