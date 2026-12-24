// The things people leave out on a street: café tables, stalls, planters, barrels, washing lines.
// Everything in a 40 metre square becomes one mesh, hidden when the player is far from it.

import * as THREE from 'three';
import { Builder, shade } from '../gfx/builder';
import { Lean } from './lean';
import { nightLens } from '../gfx/night';
import { bench } from '../gfx/models';
import { wallMaterial } from './flock';
import { Skin, festoon, texture } from './details';

const CELL = 40, IRON = 0x35494a, WOOD = 0x8f6242, DARK = 0x5f4231, CREAM = 0xf3e4c4, LEAF = [0x5c8a4b, 0x76a058, 0x4f7a41], PETAL = [0xe2694f, 0xf2c25e, 0xd9798a, 0xf0e6d2, 0x9a7fb8];

export class Clutter {
  private cells = new Map<string, { b: Builder; lit: Builder; x: number; z: number }>();
  private shown: { group: THREE.Group; x: number; z: number }[] = [];
  readonly group = new THREE.Group();
  count = 0;

  /** Build something at a place in the world, in its own metres, facing `ry`. */
  put(x: number, y: number, z: number, ry: number, f: (b: Builder, lit: Builder) => void) {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL), key = cx + ',' + cz;
    let c = this.cells.get(key);
    if (!c) this.cells.set(key, c = { b: new Lean(), lit: new Builder(), x: (cx + 0.5) * CELL, z: (cz + 0.5) * CELL });
    c.b.push(x, y, z, ry); c.lit.push(x, y, z, ry); f(c.b, c.lit); c.b.pop(); c.lit.pop(); this.count++;
  }

  finish() {
    for (const c of this.cells.values()) {
      const group = new THREE.Group(), body = new THREE.Mesh(texture(c.b.geometry(), [[WOOD, Skin.Boards], [DARK, Skin.Boards], [0xb8653f, Skin.Tiles]]), wallMaterial);
      body.castShadow = body.receiveShadow = true; group.add(body);
      if (!c.lit.empty) { const lit = new THREE.Mesh(c.lit.geometry(), nightLens); lit.renderOrder = 2; group.add(lit); }
      this.group.add(group); this.shown.push({ group, x: c.x, z: c.z });
    }
    this.cells.clear();
  }

  update(x: number, z: number, detail: number) { for (const c of this.shown) c.group.visible = Math.hypot(c.x - x, c.z - z) < 28 + 62 * detail; }
}

export const posy = (b: Builder, x: number, y: number, z: number, wide: number, n: number, seed: number) => {
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? (i / (n - 1) - 0.5) * wide : 0, k = (i * 7 + seed) % 5;
    b.sphere(0.16 + 0.04 * (k % 3), LEAF[(i + seed) % 3], x + u, y, z + (k % 2 ? 0.04 : -0.04), { seg: 6, rings: 4 });
    b.sphere(0.075, PETAL[(seed + i) % 5], x + u + 0.05, y + 0.15 + 0.03 * (k % 2), z + 0.08, { seg: 5, rings: 4 });
    b.sphere(0.06, PETAL[(seed + i + 1) % 5], x + u - 0.08, y + 0.12, z + (k % 2 ? 0.12 : -0.06), { seg: 5, rings: 4 });
  }
};

export function planterBox(b: Builder, w: number, seed: number) {
  b.box(w, 0.4, 0.42, [WOOD, 0x9c8f80, 0x6f7f72][seed % 3], 0, 0, 0, { r: 0.03 }); b.box(w + 0.08, 0.06, 0.5, shade([WOOD, 0x9c8f80, 0x6f7f72][seed % 3], -0.15), 0, 0.38, 0, { r: 0.02 });
  posy(b, 0, 0.54, 0, w - 0.35, Math.max(2, Math.round(w / 0.32)), seed);
}
export function barrel(b: Builder, seed: number) {
  b.lathe([[0.2, 0], [0.27, 0.22], [0.27, 0.36], [0.22, 0.6]], DARK, 0, 0, 0, { seg: 10 }); for (const y of [0.13, 0.46]) b.cyl(0.262, 0.262, 0.05, IRON, 0, y, 0, { seg: 10 });
  b.cyl(0.21, 0.21, 0.03, 0x4b3a2d, 0, 0.57, 0, { seg: 10 }); posy(b, 0, 0.72, 0, 0.22, 2, seed);
}
export function fruitCrates(b: Builder, seed: number) {
  for (const [i, x] of [-0.42, 0.42].entries()) {
    b.box(0.74, 0.3, 0.46, WOOD, x, 0.34, 0, { rx: 0.2 }); for (const s of [-1, 1]) b.box(0.06, 0.42, 0.4, DARK, x + s * 0.3, 0, -0.02);
    for (let k = 0; k < 8; k++) b.sphere(0.088, [0xd9583f, 0xe99a3c, 0x8fae4c, 0xe8c24f][(seed + i) % 4], x - 0.25 + (k % 4) * 0.166, 0.67 - Math.floor(k / 4) * 0.045, -0.11 + Math.floor(k / 4) * 0.2, { seg: 6, rings: 4 });
  }
}
export function aBoard(b: Builder, color: number) {
  for (const s of [-1, 1]) { b.box(0.52, 0.86, 0.045, WOOD, 0, 0.02, s * 0.15, { rx: -s * 0.17, r: 0.015 }); b.box(0.42, 0.62, 0.02, 0x3a4744, 0, 0.16, s * 0.177, { rx: -s * 0.17 }); for (let i = 0; i < 3; i++) b.box(0.26 - i * 0.05, 0.03, 0.012, i ? CREAM : color, 0, 0.6 - i * 0.13, s * (0.142 + i * 0.022), { rx: -s * 0.17 }); }
}
export const chair = (b: Builder, x: number, z: number, ry: number, color: number) => {
  b.push(x, 0, z, ry);
  b.cyl(0.21, 0.2, 0.045, color, 0, 0.44, 0, { seg: 10 }); for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.032, 0.46, 0.032, IRON, s * 0.14, 0, q * 0.13);
  b.torus(0.18, 0.018, IRON, 0, 0.72, -0.18, { seg: 10, rings: 4 }); b.box(0.24, 0.16, 0.03, color, 0, 0.66, -0.18, { r: 0.01 });
  b.pop();
};
/** A round table for two or three, with or without a parasol. Chairs sit 0.72 m from the middle. */
export function cafe(b: Builder, lit: Builder, color: number, seats: number, shadeOver: boolean) {
  b.cyl(0.4, 0.38, 0.045, CREAM, 0, 0.71, 0, { seg: 14 }); b.cyl(0.04, 0.05, 0.7, IRON, 0, 0.02, 0, { seg: 6 }); b.cyl(0.24, 0.27, 0.04, IRON, 0, 0, 0, { seg: 10 });
  for (let i = 0; i < seats; i++) { const a = Math.PI / 2 + i * Math.PI * 2 / seats; chair(b, Math.sin(a) * 0.72, Math.cos(a) * 0.72, a + Math.PI, color); }
  for (const s of [-1, 1]) { b.cyl(0.05, 0.04, 0.075, 0xffffff, s * 0.18, 0.755, 0.05, { seg: 7 }); b.cyl(0.1, 0.09, 0.012, 0xf6efe0, s * 0.18, 0.753, 0.05, { seg: 9 }); }
  if (shadeOver) {
    b.cyl(0.03, 0.03, 1.75, WOOD, 0, 0.75, 0, { seg: 6 }); b.cone(1.35, 0.5, color, 0, 2.28, 0, { seg: 10 }); b.cyl(1.36, 1.35, 0.1, CREAM, 0, 2.2, 0, { seg: 10 });
  } else { b.cyl(0.045, 0.05, 0.1, 0xf0d79c, 0, 0.755, -0.12, { seg: 7 }); lit.cyl(0.05, 0.055, 0.1, 0xffc060, 0, 0.757, -0.12, { seg: 7 }); }
}
export function stall(b: Builder, lit: Builder, color: number, goods: number) {
  for (const s of [-1, 1]) for (const q of [-1, 1]) b.box(0.08, q > 0 ? 2.05 : 2.45, 0.08, DARK, s * 1.12, 0, q * 0.62);
  b.box(2.34, 0.08, 1.02, WOOD, 0, 0.84, 0.12, { rx: 0.09, r: 0.02 }); b.box(2.3, 0.62, 0.06, [0xb24d3e, 0x3f6b62, 0xd39a3f, 0x4c6687][goods % 4], 0, 0.2, 0.6);
  for (let i = 0; i < 8; i++) { const x = -1.225 + (i + 0.5) * 0.35, stripe = i % 2 ? CREAM : color; b.box(0.345, 0.045, 1.72, stripe, x, 2.24, 0.02, { rx: 0.27, r: 0.01 }); b.box(0.345, 0.2, 0.035, shade(stripe, -0.07), x, 1.8, 0.86, { r: 0.01 }); }
  for (let i = 0; i < 4; i++) {
    const x = -0.82 + i * 0.55; b.box(0.48, 0.12, 0.7, shade(WOOD, 0.14), x, 0.92, 0.12, { rx: 0.09 });
    for (let k = 0; k < 6; k++) {
      const px = x - 0.13 + (k % 3) * 0.13, pz = -0.06 + Math.floor(k / 3) * 0.32, py = 1.09 - Math.floor(k / 3) * 0.028;
      if (goods % 4 === 0) b.sphere(0.075, [0xd9583f, 0xe99a3c, 0x8fae4c, 0xe8c24f][i], px, py, pz, { seg: 6, rings: 4 });
      else if (goods % 4 === 1) { b.cyl(0.05, 0.04, 0.12, LEAF[k % 3], px, py - 0.06, pz, { seg: 6 }); b.sphere(0.08, PETAL[(i + k) % 5], px, py + 0.1, pz, { seg: 6, rings: 4 }); }
      else if (goods % 4 === 2) b.sphere(0.08, [0xc98544, 0xd9a05c, 0xb8733a][k % 3], px, py, pz, { seg: 6, rings: 4, sx: 1.25, sy: 0.7 });
      else b.cyl(0.06, 0.05, 0.13, [0x5f8d97, 0xb96b46, 0xe0c58a][(i + k) % 3], px, py - 0.06, pz, { seg: 8 });
    }
  }
  b.box(0.13, 0.16, 0.13, 0xf0d79c, 0, 1.72, 0.3); b.box(0.02, 0.4, 0.02, IRON, 0, 1.86, 0.3); lit.box(0.15, 0.15, 0.15, 0xffd48c, 0, 1.725, 0.3);
}
export function flowerCart(b: Builder) {
  b.box(1.7, 0.36, 0.86, 0x3f6b62, 0, 0.5, 0, { r: 0.03 }); b.box(1.78, 0.06, 0.94, CREAM, 0, 0.84, 0, { r: 0.02 });
  for (const s of [-1, 1]) { b.torus(0.4, 0.045, DARK, -0.35, 0.42, s * 0.52, { seg: 16, rings: 5 }); for (let i = 0; i < 4; i++) b.box(0.03, 0.76, 0.03, DARK, -0.35, 0.04, s * 0.52, { rz: 0 }); b.box(0.9, 0.06, 0.06, WOOD, 1.2, 0.66, s * 0.36, { rz: 0.12 }); b.box(0.06, 0.52, 0.06, WOOD, 0.72, 0, s * 0.36); b.box(0.05, 1.25, 0.05, WOOD, -0.8, 0.86, s * 0.4); b.box(0.05, 1.25, 0.05, WOOD, 0.8, 0.86, s * 0.4); }
  for (let i = 0; i < 7; i++) b.box(0.26, 0.04, 1.16, i % 2 ? CREAM : 0xe2a08d, -0.81 + i * 0.27, 2.12, 0, { r: 0.01 });
  for (const z of [-0.24, 0.02, 0.28]) posy(b, 0, 0.98 + (0.28 - z) * 0.35, z, 1.4, 5, Math.round(z * 100 + 40));
}
export function clockTower(b: Builder, lit: Builder) {
  const brick = 0xb97a55, stone = 0xe6d6b4;
  b.box(3.3, 3.6, 3.3, 0x9c8f80, 0, -3.2, 0); b.box(2.9, 7.4, 2.9, brick, 0, 0.4, 0); b.box(3.24, 0.24, 3.24, stone, 0, 3.4, 0, { r: 0.04 }); b.box(3.3, 0.3, 3.3, stone, 0, 7.7, 0, { r: 0.05 }); b.box(3.05, 2.6, 3.05, stone, 0, 8, 0); b.box(3.6, 0.28, 3.6, stone, 0, 10.55, 0, { r: 0.05 });
  for (let i = 0; i < 4; i++) {
    b.push(0, 0, 0, i * Math.PI / 2); lit.push(0, 0, 0, i * Math.PI / 2);
    b.cyl(1.05, 1.05, 0.12, 0x4f5e66, 0, 9.24, 1.55, { rx: Math.PI / 2, seg: 24 }); b.cyl(0.92, 0.92, 0.06, CREAM, 0, 9.27, 1.63, { rx: Math.PI / 2, seg: 24 }); lit.cyl(0.9, 0.9, 0.02, 0xffe0a0, 0, 9.29, 1.672, { rx: Math.PI / 2, seg: 24 });
    for (let k = 0; k < 12; k++) b.box(0.05, k % 3 ? 0.1 : 0.18, 0.04, 0x3e352c, Math.sin(k * Math.PI / 6) * 0.77, 9.24 + Math.cos(k * Math.PI / 6) * 0.77 + (k % 3 ? 0.01 : -0.03), 1.7, { rz: -k * Math.PI / 6 });
    b.box(0.07, 0.62, 0.04, 0x3e352c, 0.2, 9.38, 1.71, { rz: -0.75 }); b.box(0.09, 0.44, 0.04, 0x3e352c, -0.13, 9.3, 1.73, { rz: 0.7 });
    if (i) { b.box(0.7, 1.5, 0.1, stone, 0, 4.6, 1.46, { r: 0.03 }); b.box(0.5, 1.3, 0.06, 0x4e6d78, 0, 4.7, 1.5); lit.box(0.46, 1.2, 0.02, 0xffc070, 0, 4.74, 1.54); }
    b.fin([[-1.62, 0], [1.62, 0], [0, 1.5]], 0.3, brick, 0, 10.8, 1.5);
    b.pop(); lit.pop();
  }
  b.box(1.3, 2.3, 0.14, stone, 0, 0.4, 1.48, { r: 0.04 }); b.box(1, 2.1, 0.1, 0x3f6b62, 0, 0.42, 1.54, { r: 0.02 }); b.box(1.6, 0.4, 0.7, 0x9c8f80, 0, 0, 1.98, { r: 0.04 }); b.box(1.8, 0.2, 1.1, 0x9c8f80, 0, 0, 2.2, { r: 0.04 });
  b.cone(2.5, 3.6, 0xb8653f, 0, 10.85, 0, { seg: 4, ry: Math.PI / 4 }); b.sphere(0.16, 0xd9ad58, 0, 14.5, 0, { seg: 8, rings: 6 }); b.cone(0.05, 0.9, 0xd9ad58, 0, 14.6, 0, { seg: 5 });
}
export function well(b: Builder) {
  b.cyl(1.05, 1.12, 0.78, 0xb5a78f, 0, 0, 0, { seg: 14 }); b.cyl(1.16, 1.16, 0.12, 0xcdbfa4, 0, 0.76, 0, { seg: 14 }); b.cyl(0.86, 0.86, 0.02, 0x4c8290, 0, 0.88, 0, { seg: 14 });
  for (const s of [-1, 1]) b.box(0.13, 1.7, 0.13, DARK, s * 0.94, 0.84, 0); b.cyl(0.07, 0.07, 1.8, WOOD, 0, 2, 0, { rz: Math.PI / 2, seg: 7 });
  b.sphere(0.13, IRON, 0, 1.32, 0, { seg: 7, rings: 5 }); b.box(0.02, 0.66, 0.02, 0xd9c49a, 0, 1.4, 0);
  for (const s of [-1, 1]) b.box(2.5, 0.1, 1.05, 0xb8653f, 0, 2.68, s * 0.42, { rx: s * 0.62, r: 0.02 }); b.box(2.55, 0.1, 0.14, DARK, 0, 3, 0);
}
export function grandFountain(b: Builder) {
  const stone = 0xe0cfae, water = 0x7fb9c4;
  b.cyl(3.3, 3.45, 0.3, 0xb9a98c, 0, 0, 0, { seg: 24 }); b.cyl(3.1, 3.1, 0.36, stone, 0, 0.26, 0, { seg: 24 }); b.cyl(2.72, 2.72, 0.02, water, 0, 0.61, 0, { seg: 24 }); b.torus(2.92, 0.17, stone, 0, 0.64, 0, { rx: Math.PI / 2, seg: 28, rings: 6 });
  b.lathe([[0.72, 0.6], [0.6, 0.8], [0.32, 1.1], [0.3, 1.5], [0.5, 1.72], [1.45, 2.02], [1.5, 2.14], [1.36, 2.16]], stone, 0, 0, 0, { seg: 18 }); b.cyl(1.36, 1.36, 0.02, water, 0, 2.08, 0, { seg: 18 });
  b.lathe([[0.26, 2.08], [0.18, 2.5], [0.26, 2.72], [0.72, 2.92], [0.74, 3]], stone, 0, 0, 0, { seg: 14 }); b.cyl(0.68, 0.68, 0.02, water, 0, 2.95, 0, { seg: 14 });
  // A small brass kite on top, tail and all.
  b.cyl(0.03, 0.05, 0.6, 0xc79a45, 0, 2.95, 0, { seg: 6 }); b.box(0.5, 0.5, 0.07, 0xd9ad58, 0, 3.66, 0, { rz: Math.PI / 4, ry: 0.4 }); for (let i = 0; i < 3; i++) b.sphere(0.07, 0xc79a45, 0.12 + i * 0.13, 3.5 - i * 0.13, 0.05, { seg: 6, rings: 4 });
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; for (const [r, y, h] of [[1.52, 1.4, 0.7], [1.66, 0.62, 0.82]]) b.cyl(0.018, 0.04, h, 0xcfe8ea, Math.sin(a) * r, y, Math.cos(a) * r, { seg: 5 }); }
}
export function pergola(b: Builder, lit: Builder, w: number, d: number) {
  for (const x of [-w / 2, 0, w / 2]) for (const s of [-1, 1]) { b.box(0.36, 0.44, 0.36, 0x9c8f80, x, 0, s * d / 2, { r: 0.03 }); b.box(0.16, 2.2, 0.16, DARK, x, 0.4, s * d / 2); }
  for (const s of [-1, 1]) b.box(w + 0.9, 0.18, 0.12, DARK, 0, 2.6, s * d / 2);
  const n = Math.round(w / 0.55); for (let i = 0; i <= n; i++) b.box(0.07, 0.13, d + 0.9, WOOD, -w / 2 + i * w / n, 2.78, 0);
  for (let i = 0; i < n * 2; i++) { const x = (Math.sin(i * 7.3) * 0.5) * (w + 0.5), z = Math.sin(i * 3.1 + 1) * 0.5 * (d + 0.5); b.sphere(0.3 + 0.12 * Math.sin(i * 5), LEAF[i % 3], x, 2.96, z, { seg: 6, rings: 4, sy: 0.55 }); if (i % 2) b.sphere(0.11, 0xb58ac4, x + 0.1, 2.68 - 0.06 * (i % 3), z, { seg: 5, rings: 4, sy: 1.7 }); }
  for (const s of [-1, 1]) festoon(b, lit, -w / 2, 2.52, s * d * 0.25, w / 2, 2.52, s * d * 0.25, 0.22, 0.7);
}
export function kiosk(b: Builder, lit: Builder) {
  b.cyl(1.2, 1.26, 0.2, 0x9c8f80, 0, 0, 0, { seg: 8, ry: Math.PI / 8 }); b.cyl(1.1, 1.1, 2.3, 0x3f6b62, 0, 0.2, 0, { seg: 8, ry: Math.PI / 8 }); b.cyl(1.5, 1.18, 0.16, CREAM, 0, 2.46, 0, { seg: 8, ry: Math.PI / 8 });
  b.lathe([[1.46, 2.6], [1.1, 2.86], [0.5, 3.12], [0.3, 3.5], [0.02, 3.76]], 0x6f9a8b, 0, 0, 0, { seg: 8, ry: Math.PI / 8 }); b.sphere(0.12, 0xd9ad58, 0, 3.86, 0, { seg: 7, rings: 5 });
  for (let i = -1; i <= 1; i++) { b.push(0, 0, 0, i * Math.PI / 4); lit.push(0, 0, 0, i * Math.PI / 4); b.box(0.7, 1.05, 0.05, 0x4e5f5c, 0, 1.15, 1.02); b.box(0.84, 0.07, 0.36, WOOD, 0, 1.06, 1.12, { r: 0.02 }); lit.box(0.66, 1, 0.02, 0xffd08a, 0, 1.17, 1.055); for (let k = 0; k < 4; k++) b.box(0.13, 0.19, 0.025, [0xd9583f, 0xf2c25e, 0x5f8d97, CREAM][(k + i + 4) % 4], -0.24 + k * 0.16, 1.14, 1.2, { rx: -0.3 }); b.pop(); lit.pop(); }
}
export function postbox(b: Builder) { b.cyl(0.24, 0.27, 0.16, 0x7d2f28, 0, 0, 0, { seg: 12 }); b.cyl(0.22, 0.22, 1.06, 0xc2463a, 0, 0.14, 0, { seg: 12 }); b.cyl(0.27, 0.27, 0.07, 0xa63a30, 0, 1.18, 0, { seg: 12 }); b.sphere(0.25, 0xc2463a, 0, 1.23, 0, { seg: 12, rings: 6, sy: 0.4 }); b.box(0.24, 0.05, 0.04, 0x2b2b2b, 0, 0.98, 0.21); b.box(0.16, 0.2, 0.03, CREAM, 0, 0.66, 0.21); }
export function bikes(b: Builder, seed: number) {
  for (let i = 0; i < 2; i++) {
    b.push(0, 0, (i - 0.5) * 0.52, 0); const c = [0xc9553f, 0x3f6b62, 0xe0a848, 0x4c6687][(seed + i) % 4], lean = { rx: (i ? 1 : -1) * 0.07 };
    for (const s of [-1, 1]) b.torus(0.31, 0.025, 0x3a3a38, s * 0.5, 0.33, 0, { seg: 14, rings: 4, ...lean });
    b.box(0.6, 0.035, 0.035, c, 0.04, 0.68, 0, { rz: 0.06 }); b.box(0.62, 0.035, 0.035, c, 0.1, 0.46, 0, { rz: 0.72 }); b.box(0.46, 0.035, 0.035, c, -0.34, 0.5, 0, { rz: -0.9 }); b.box(0.035, 0.44, 0.035, c, -0.2, 0.34, 0, { rz: 0.2 }); b.box(0.035, 0.6, 0.035, c, 0.42, 0.33, 0, { rz: 0.24 });
    b.box(0.24, 0.05, 0.13, DARK, -0.26, 0.82, 0, { r: 0.02 }); b.box(0.04, 0.03, 0.42, IRON, 0.33, 0.95, 0); if (i) { b.box(0.28, 0.2, 0.26, 0xb98a52, 0.52, 0.76, 0, { r: 0.03 }); b.sphere(0.09, 0xf2c25e, 0.52, 1, 0, { seg: 5, rings: 4 }); } b.pop();
    b.box(0.05, 0.72, 0.05, IRON, (i - 0.5) * 1.5, 0, 0);
  }
  b.box(1.54, 0.05, 0.05, IRON, 0, 0.7, 0);
}
export function bollard(b: Builder) { b.lathe([[0.12, 0], [0.12, 0.1], [0.075, 0.16], [0.07, 0.72], [0.1, 0.78], [0.08, 0.88], [0.01, 0.95]], IRON, 0, 0, 0, { seg: 8 }); }
export function cat(b: Builder, seed: number) {
  const c = [0xd98f4f, 0x4a4643, 0xe9dcc2, 0x9a9187][seed % 4];
  b.sphere(0.15, c, 0, 0.14, 0, { seg: 8, rings: 6, sy: 1.15 }); b.sphere(0.105, c, 0, 0.36, 0.06, { seg: 8, rings: 6 }); for (const s of [-1, 1]) { b.cone(0.045, 0.08, c, s * 0.055, 0.43, 0.05, { seg: 4 }); b.sphere(0.013, 0x2a3a2a, s * 0.04, 0.38, 0.155, { seg: 5, rings: 4 }); }
  b.torus(0.13, 0.03, c, 0.06, 0.05, -0.08, { rx: Math.PI / 2, seg: 10, rings: 5 });
}
const CLOTH = [0xf0e6d2, 0x86a7b0, 0xd98a72, 0xe3c06c, 0xa9b78f];
/** Shirts and sheets drying on a line between two houses. */
export function washing(b: Builder, l: number, seed: number) {
  const n = Math.max(3, Math.floor(l / 0.85));
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, sag = 0.28 * 4 * u * (1 - u), x = (u - 0.5) * l; b.box(l / n + 0.02, 0.018, 0.018, 0xe9dcc2, x, -sag, 0);
    const k = (i * 3 + seed) % 5, c = CLOTH[k]; if ((i + seed) % 6 === 5) continue;
    if (k % 2) b.box(0.62, 0.72, 0.025, c, x, -sag - 0.74, 0, { rx: 0.06 }); else { b.box(0.36, 0.5, 0.05, c, x, -sag - 0.53, 0, { r: 0.02 }); b.box(0.7, 0.16, 0.05, c, x, -sag - 0.18, 0, { r: 0.02 }); } }
}
/** Lets the wind at the washing: each corner of cloth moves the more, the further it hangs below the line at `top`. */
export function loosen(g: THREE.BufferGeometry, top: number) {
  const c = new THREE.Color(), dye = CLOTH.map(h => { c.set(h); return [Math.fround(c.r), Math.fround(c.g), Math.fround(c.b)]; }), col = g.getAttribute('color'), pos = g.getAttribute('position'), nor = g.getAttribute('normal');
  for (let i = 0; i < col.count; i++) {
    const down = top - 0.2 - pos.getY(i); if (down < 0 || down > 1.3 || !dye.some(d => Math.abs(d[0] - col.getX(i)) + Math.abs(d[1] - col.getY(i)) + Math.abs(d[2] - col.getZ(i)) < 0.004)) continue;
    const k = (6 + Math.min(0.95, 0.05 + down)) / Math.hypot(nor.getX(i), nor.getY(i), nor.getZ(i)); nor.setXYZ(i, nor.getX(i) * k, nor.getY(i) * k, nor.getZ(i) * k);
  }
  return g;
}
export const seat = (b: Builder) => bench(b);
/** A four-faced clock on a fluted post, for a square where people have something to catch. */
export function streetClock(b: Builder, lit: Builder) {
  const iron = 0x2f5b58;
  b.cyl(0.3, 0.36, 0.22, 0x9c8f80, 0, 0, 0, { seg: 8 }); b.cyl(0.2, 0.26, 0.5, iron, 0, 0.22, 0, { seg: 8 }); b.cyl(0.075, 0.12, 2.7, iron, 0, 0.72, 0, { seg: 8 });
  b.cyl(0.17, 0.09, 0.16, 0xd9ad58, 0, 3.36, 0, { seg: 8 }); b.box(0.74, 0.8, 0.74, iron, 0, 3.5, 0, { r: 0.05 }); b.cone(0.62, 0.36, iron, 0, 4.3, 0, { seg: 4, ry: Math.PI / 4 }); b.sphere(0.08, 0xd9ad58, 0, 4.72, 0, { seg: 7, rings: 5 });
  for (let i = 0; i < 4; i++) {
    b.push(0, 0, 0, i * Math.PI / 2); lit.push(0, 0, 0, i * Math.PI / 2);
    b.cyl(0.31, 0.31, 0.04, CREAM, 0, 3.88, 0.385, { rx: Math.PI / 2, seg: 18 }); lit.cyl(0.29, 0.29, 0.015, 0xffe6b0, 0, 3.8925, 0.404, { rx: Math.PI / 2, seg: 18 });
    for (let k = 0; k < 12; k += 3) b.box(0.025, 0.06, 0.012, IRON, Math.sin(k * Math.PI / 6) * 0.24, 3.87 + Math.cos(k * Math.PI / 6) * 0.24, 0.418);
    b.box(0.022, 0.2, 0.012, IRON, 0.055, 3.9, 0.424, { rz: -0.6 }); b.box(0.03, 0.14, 0.012, IRON, -0.05, 3.88, 0.43, { rz: 0.8 });
    b.pop(); lit.pop();
  }
}
/** Cases left standing together while their owners say goodbye. */
export function luggage(b: Builder, n: number) {
  const hues = [0xb4623f, 0x3f6b7c, 0xd0a24c, 0x6f7f52, 0x8a4a55, 0x5b6f9a];
  for (let i = 0; i < n; i++) {
    const h = 0.44 + (i * 7 % 5) * 0.07, w = 0.42 + (i % 3) * 0.08, c = hues[(i + n) % 6], x = ((i % 3) - (Math.min(n, 3) - 1) / 2) * 0.62 + (i > 2 ? 0.12 : 0), z = i > 2 ? -0.24 : 0.08;
    b.push(x, 0, z, (i * 1.7) % 0.6 - 0.3);
    b.box(w, h, 0.22, c, 0, 0.05, 0, { r: 0.04 }); for (const s of [-1, 1]) { b.box(0.035, h + 0.012, 0.234, shade(c, -0.25), s * w * 0.28, 0.044, 0); b.cyl(0.035, 0.035, 0.05, IRON, s * w * 0.36, 0, 0, { seg: 6 }); }
    b.box(0.03, 0.2, 0.02, IRON, -0.08, h + 0.04, 0); b.box(0.03, 0.2, 0.02, IRON, 0.08, h + 0.04, 0); b.box(0.19, 0.035, 0.035, IRON, 0, h + 0.23, 0);
    b.pop();
  }
}
