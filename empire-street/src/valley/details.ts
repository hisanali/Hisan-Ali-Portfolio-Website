// The small carpentry that makes one building differ from the next: hanging signs, oriels, dormers,
// ivy, painted walls, downpipes, back stairs and parapets. All sizes are in metres, built facing +z.

import * as THREE from 'three';
import { Builder, shade } from '../gfx/builder';
import { block, corners, gable, windowPane, type House } from './buildings';

export type Trade = 'bread' | 'tea' | 'book' | 'flower' | 'fish' | 'key' | 'clock' | 'cheese' | 'music' | 'hat' | 'boot' | 'bottle' | 'lamp' | 'paper' | 'pot' | 'wool' | 'toy' | 'frame';
export const IRON = 0x35494a, WOOD = 0x7a5139, OAK = 0x94694a, BEAM = 0x6e4a33;

/** What surface a colour stands for, so the shader can lay bricks, boards, tiles or limewash on it. */
export const enum Skin { Plain = 1, Brick, Boards, Tiles, Lime, Glass }
export function texture(g: THREE.BufferGeometry, skins: [number, Skin][]) {
  const c = new THREE.Color(), key = (r: number, gr: number, b: number) => Math.round(r * 4000) * 4001 * 4001 + Math.round(gr * 4000) * 4001 + Math.round(b * 4000);
  skins = [...skins, [0x4e6d78, Skin.Glass], [0x5e7f86, Skin.Glass], [0x8fb4b2, Skin.Glass], [0x7fa0a0, Skin.Glass], [0x9fc3c3, Skin.Glass], [0xa6c8c6, Skin.Glass]];
  const map = new Map(skins.map(([hex, skin]) => { c.set(hex); return [key(Math.fround(c.r), Math.fround(c.g), Math.fround(c.b)), skin]; }));
  const col = g.getAttribute('color'), nor = g.getAttribute('normal');
  if (!col) return g;
  // The length of a normal carries the surface: lighting only ever uses its direction.
  for (let i = 0; i < col.count; i++) { const k = map.get(key(col.getX(i), col.getY(i), col.getZ(i))); if (k && k > 1) nor.setXYZ(i, nor.getX(i) * k, nor.getY(i) * k, nor.getZ(i) * k); }
  return g;
}

/** A painted board on an iron arm, with the shop's trade carved right through it. */
export function hangingSign(b: Builder, trade: Trade, x: number, y: number, z: number, color: number) {
  b.box(0.05, 0.05, 1.02, IRON, x, y + 0.36, z + 0.5); b.box(0.04, 0.04, 0.6, IRON, x, y + 0.2, z + 0.24, { rx: -0.62 });
  b.push(x, y, z + 0.62, Math.PI / 2);
  for (const s of [-1, 1]) b.box(0.025, 0.1, 0.025, IRON, s * 0.2, y ? 0.28 : 0, 0);
  b.cyl(0.33, 0.33, 0.05, color, 0, -0.025, 0, { rx: Math.PI / 2, seg: 14 }); b.cyl(0.37, 0.37, 0.03, 0xe9d3a0, 0, -0.015, 0, { rx: Math.PI / 2, seg: 14 });
  const cream = 0xf6e6c2, gold = 0xe0b04c, red = 0xc9553f, ball = (r: number, c: number, px: number, py: number, sx = 1, sy = 1) => b.sphere(r, c, px, py, 0, { seg: 8, rings: 5, sx, sy, sz: 0.09 / r });
  const bar = (w: number, h: number, c: number, px: number, py: number, rz = 0) => b.box(w, h, 0.13, c, px, py, 0, { rz, r: 0.015 });
  switch (trade) {
    case 'bread': ball(0.17, 0xc98544, 0, 0, 1.25, 0.72); for (const i of [-1, 0, 1]) bar(0.03, 0.16, 0xf0cf94, i * 0.1, -0.07, 0.5); break;
    case 'tea': bar(0.26, 0.2, cream, -0.03, -0.12); b.torus(0.075, 0.025, cream, 0.13, -0.02, 0, { seg: 10, rings: 5, sz: 2 }); bar(0.36, 0.035, gold, -0.02, -0.17); ball(0.04, cream, -0.08, 0.17); ball(0.032, cream, 0.03, 0.21); break;
    case 'book': bar(0.18, 0.26, cream, -0.1, -0.13, 0.12); bar(0.18, 0.26, 0xf0d9aa, 0.1, -0.13, -0.12); bar(0.03, 0.27, red, 0, -0.14); break;
    case 'flower': for (let i = 0; i < 5; i++) ball(0.075, 0xe88d78, Math.sin(i * 1.257) * 0.11, 0.06 + Math.cos(i * 1.257) * 0.11); ball(0.06, gold, 0, 0.06); bar(0.03, 0.2, 0x7fa05c, 0, -0.25); break;
    case 'fish': ball(0.14, 0x8fc0c4, -0.03, 0, 1.45, 0.75); b.cone(0.11, 0.14, 0x8fc0c4, 0.22, -0.07, 0, { rz: Math.PI / 2, seg: 4, sz: 0.5 }); ball(0.022, 0x2b3b40, -0.14, 0.03, 1, 1); break;
    case 'key': b.torus(0.085, 0.03, gold, -0.12, 0, 0, { seg: 12, rings: 5, sz: 2 }); bar(0.27, 0.05, gold, 0.09, -0.025); bar(0.05, 0.1, gold, 0.18, -0.11); bar(0.04, 0.08, gold, 0.1, -0.09); break;
    case 'clock': b.cyl(0.21, 0.21, 0.11, cream, 0, -0.055, 0, { rx: Math.PI / 2, seg: 14 }); bar(0.035, 0.16, IRON, 0, 0); bar(0.13, 0.035, IRON, 0.05, -0.02); break;
    case 'cheese': b.fin([[-0.2, -0.12], [0.2, -0.12], [0.2, 0.06], [-0.2, 0.13]], 0.13, 0xecb94e, 0, 0, 0); for (const [px, py] of [[-0.08, 0], [0.08, -0.05], [0.12, 0.03]]) ball(0.03, 0xc98f2e, px, py, 1, 1); break;
    case 'music': ball(0.075, cream, -0.09, -0.13, 1.2, 0.8); ball(0.075, cream, 0.12, -0.1, 1.2, 0.8); bar(0.03, 0.28, cream, -0.02, -0.12); bar(0.03, 0.28, cream, 0.19, -0.09); bar(0.24, 0.06, cream, 0.085, 0.16, 0.14); break;
    case 'hat': bar(0.24, 0.2, 0x3b3f4a, 0, -0.06); bar(0.42, 0.04, 0x3b3f4a, 0, -0.1); bar(0.245, 0.05, red, 0, -0.05); break;
    case 'boot': bar(0.13, 0.28, 0x8d5a35, -0.07, -0.12); bar(0.29, 0.11, 0x8d5a35, 0.02, -0.17); bar(0.31, 0.035, 0x3e2c22, 0.02, -0.2); break;
    case 'bottle': bar(0.18, 0.22, 0x6fa392, 0, -0.18); bar(0.07, 0.12, 0x6fa392, 0, 0.03); bar(0.09, 0.05, 0xb58450, 0, 0.14); bar(0.12, 0.09, cream, 0, -0.12); break;
    case 'lamp': b.cone(0.15, 0.2, gold, 0, 0.02, 0, { seg: 8, sz: 0.5 }); bar(0.04, 0.16, IRON, 0, -0.14); bar(0.18, 0.04, IRON, 0, -0.18); break;
    case 'paper': bar(0.3, 0.2, cream, 0, -0.1); b.fin([[-0.15, 0.1], [0, -0.03], [0.15, 0.1]], 0.15, 0xe2c790, 0, 0, 0); ball(0.035, red, 0, -0.02); break;
    case 'pot': ball(0.14, 0xb96b46, 0, -0.06, 1, 0.95); bar(0.14, 0.09, 0xb96b46, 0, 0.05); bar(0.2, 0.035, 0xd98d62, 0, 0.13); break;
    case 'wool': ball(0.17, 0xd9798a, 0, -0.02); for (const r of [-0.5, 0.2, 0.8]) bar(0.3, 0.02, 0xf2b7bd, 0, -0.03, r); break;
    case 'toy': for (let i = 0; i < 5; i++) { const a = i * 1.257; b.cone(0.07, 0.19, gold, -Math.sin(a) * 0.1, Math.cos(a) * 0.1 - 0.095, 0, { rz: a, seg: 4 }); } ball(0.08, gold, 0, 0); break;
    default: bar(0.34, 0.28, gold, 0, -0.14); bar(0.24, 0.18, 0x86b0ad, 0, -0.09); b.box(0.25, 0.08, 0.16, 0x7fa05c, 0, -0.09, 0); break;
  }
  b.pop();
}

/** A lantern on the wall, always beside a door. */
export function wallLantern(b: Builder, night: Builder, x: number, y: number, z: number, ry = 0) {
  b.push(x, y, z, ry); night.push(x, y, z, ry);
  b.box(0.05, 0.2, 0.04, IRON, 0, -0.02, 0.02); b.box(0.035, 0.035, 0.2, IRON, 0, 0.14, 0.12);
  b.box(0.15, 0.2, 0.15, 0xf0d79c, 0, -0.11, 0.2); b.cone(0.14, 0.11, IRON, 0, 0.09, 0.2, { seg: 4, ry: Math.PI / 4 });
  night.box(0.17, 0.18, 0.17, 0xffd48c, 0, -0.1, 0.2);
  b.pop(); night.pop();
}

/** Glass standing out over the pavement on carved brackets. */
export function oriel(b: Builder, night: Builder, x: number, y: number, z: number, h: House, w = 2) {
  const deep = 0.72, glass = 0x5e7f86;
  block(b, corners(w * 0.62, 0.3, x, z + 0.12), corners(w, deep, x, z + deep / 2), y - 0.52, y - 0.08, shade(h.trim, -0.16));
  b.box(w + 0.1, 0.12, deep + 0.06, h.trim, x, y - 0.1, z + deep / 2, { r: 0.03 });
  b.box(w, 0.62, deep, h.accent, x, y, z + deep / 2, { r: 0.03 });
  b.box(w - 0.1, 1.36, deep - 0.06, glass, x, y + 0.6, z + deep / 2);
  night.box(w - 0.18, 1.24, 0.02, 0xffc67c, x, y + 0.66, z + deep - 0.015);
  for (const s of [-1, 1]) night.box(0.02, 1.24, deep - 0.24, 0xffbe70, x + s * (w / 2 - 0.035), y + 0.66, z + deep / 2 + 0.02);
  for (let i = 0; i <= 3; i++) b.box(0.09, 1.44, 0.09, h.trim, x - w / 2 + 0.045 + i * (w - 0.09) / 3, y + 0.58, z + deep - 0.03);
  for (const s of [-1, 1]) b.box(0.08, 1.4, 0.08, h.trim, x + s * (w / 2 - 0.02), y + 0.58, z + 0.08);
  b.box(w, 0.06, 0.05, h.trim, x, y + 1.42, z + deep - 0.01);
  b.box(w + 0.2, 0.1, deep + 0.12, h.trim, x, y + 1.96, z + deep / 2, { r: 0.03 });
  block(b, corners(w + 0.24, deep + 0.16, x, z + deep / 2), corners(w * 0.7, 0.2, x, z + 0.12), y + 2.05, y + 2.5, h.roofColor);
}

export function dormer(b: Builder, night: Builder, x: number, y: number, z: number, h: House, r: number) {
  b.box(1.24, 1.5, 1.7, h.wall, x, y - 0.42, z - 0.85);
  gable(b, 1.3, 1.9, y + 1.06, 0.5, 0.14, h.roofColor, h.wall, false, x, z - 0.86);
  windowPane(b, night, x, y + 0.12, z + 0.02, 0.72, 0.86, h, r);
}

/** Leaves that have climbed a wall for years. `ry` turns it to the side it grows on. */
export function ivy(b: Builder, x: number, z: number, ry: number, wide: number, tall: number, rand: () => number) {
  b.push(x, 0, z, ry);
  for (let i = 0, n = Math.round(9 + wide * tall * 0.9); i < n; i++) {
    const v = Math.pow(rand(), 1.3), spread = wide * (0.5 - 0.3 * v), r = 0.24 + rand() * 0.2;
    b.sphere(r, [0x4f7a41, 0x628c4b, 0x7a9a4e, 0x587f3f][i % 4], (rand() * 2 - 1) * spread, 0.25 + v * tall, 0.02 + rand() * 0.03, { seg: 6, rings: 4, sz: 0.42, sy: 0.85 });
  }
  b.pop();
}

/** Advertisements and pictures painted straight on to a gable end, faded by the sun. */
export function mural(b: Builder, x: number, y: number, z: number, ry: number, w: number, t: number, kind: number, h: House) {
  const fade = (c: number) => new THREE.Color(c).lerp(new THREE.Color(h.wall), 0.28).getHex();
  b.push(x, y, z, ry);
  b.box(w + 0.16, t + 0.16, 0.03, fade(0xf0e0bd), 0, -0.08, 0.01);
  const sky = fade([0x9cc3c0, 0xe7a76a, 0x5d7f8c][kind % 3]);
  b.box(w, t, 0.03, sky, 0, 0, 0.022);
  const ridge = (c: number, base: number, amp: number, k: number, d: number) => {
    const pts: [number, number][] = [[w / 2, 0], [w / 2, base]];
    for (let i = 0; i <= 10; i++) { const u = 1 - i / 10; pts.push([(u - 0.5) * w, base + amp * (0.5 + 0.5 * Math.sin(u * k + kind * 1.9))]); }
    pts.push([-w / 2, 0]);
    b.fin(pts.reverse(), 0.02, fade(c), 0, 0, d);
  };
  b.cyl(t * 0.17, t * 0.17, 0.02, fade([0xf5d078, 0xf7e6b8, 0xf0d9a0][kind % 3]), (kind % 2 ? -0.2 : 0.22) * w, t * 0.7 - 0.01, 0.045, { rx: Math.PI / 2, seg: 18 });
  ridge([0x7ba08a, 0xc26b4c, 0x7f9aa0][kind % 3], t * 0.3, t * 0.22, 5, 0.047); ridge([0x55805f, 0x95503f, 0x4d6c70][kind % 3], t * 0.16, t * 0.16, 7.5, 0.062);
  b.box(w, t * 0.11, 0.02, fade(0xe6cd96), 0, 0, 0.076);
  b.pop();
}

export function downpipe(b: Builder, x: number, z: number, top: number) {
  b.cyl(0.055, 0.055, top - 0.5, 0x5d6a66, x, 0.32, z, { seg: 6 }); b.box(0.2, 0.2, 0.18, 0x5d6a66, x, top - 0.28, z, { r: 0.03 });
  for (let y = 1.2; y < top - 0.6; y += 1.7) b.box(0.17, 0.05, 0.14, 0x4d5956, x, y, z);
  b.box(0.12, 0.12, 0.22, 0x5d6a66, x, 0.24, z + 0.05);
}

export interface Yard { x: number; z: number; hw: number; hd: number }
/** What stands behind a building: stairs to the flat above, or a lean-to for the bins. */
export function yardOf(h: House): Yard | undefined {
  const kind = h.seed % 3;
  if (h.ground === 'home' || h.style === 'flat' || h.floors < 2 || h.w < 6.2 || kind === 2) return undefined;
  return kind ? { x: -h.w * 0.22, z: -h.d / 2 - 0.86, hw: h.w * 0.25, hd: 0.8 } : { x: 0.1, z: -h.d / 2 - 0.58, hw: h.w / 2 - 0.35, hd: 0.5 };
}
/** Stone ground in front of a door that may stand over falling land, with steps down from it. Where the land is level
 * it is a row of flags with everything else under the earth. The wall is at z 0 of its own frame, and out is +z. */
export interface Terrace { x: number; z: number; ry: number; x0: number; x1: number; deep: number; /** The steps: where they begin, which way they go, how far, and how far out from the wall. */ from: number; dir: 1 | -1; n: number; out: number }
const TREAD = 0.27, RISE = 0.2, FLIGHT = 0.86, FLAGS = 0.05;
/** Whether an end wall has a door in it, or something else. */
export const endWall = (h: House, s: number) => Math.floor(Math.abs(Math.sin(h.seed * 12.9898 + s * 4.1414) * 43758.5453) % 5);
export function terracesOf(h: House, doorX: number): Terrace[] {
  const out: Terrace[] = [], W = h.w / 2, y = yardOf(h), back = { x: 0, z: -h.d / 2, ry: Math.PI }, most = Math.ceil(h.footing / RISE), steps = (room: number) => Math.max(2, Math.min(most, Math.floor(room / TREAD)));
  // Seen from behind, x runs the other way.
  if (y && h.seed % 3 === 0) out.push({ ...back, x0: -W + 0.1, x1: W - 0.1, deep: 1.16, from: W - 0.1, dir: -1, n: steps(h.w - 1.2), out: 1.16 });
  else if (y) { const edge = -(y.x + y.hw); out.push({ ...back, x0: -W + 0.1, x1: edge, deep: 1.16, from: -W + 0.1, dir: 1, n: steps(edge + W - 1.1), out: 1.16 }); }
  else { const x = -doorX, dir = x > 0 ? -1 : 1; out.push({ ...back, x0: x - 0.8, x1: x + 0.8, deep: 1, from: x + dir * 0.8, dir, n: steps(W - dir * x - 0.8), out: 0 }); }
  for (const s of [-1, 1]) if (endWall(h, s) === 2) { const turn = s * Math.PI / 2; out.push({ x: s * h.w / 2, z: h.d * 0.12, ry: turn, x0: -0.8, x1: 0.8, deep: 1, from: s * 0.8, dir: s as 1 | -1, n: steps(h.d * 0.62 - 0.8), out: 0 }); }
  return out;
}
/** The ground it covers, in its own frame. */
export function terraceReach(t: Terrace) {
  const end = t.from + t.dir * (t.out ? 0.9 + t.n * TREAD : t.n * TREAD), x0 = Math.min(t.x0, end), x1 = Math.max(t.x1, end), deep = t.out ? t.out + FLIGHT : t.deep; return { x: (x0 + x1) / 2, z: deep / 2, hw: (x1 - x0) / 2, hd: deep / 2 };
}
export function terrace(b: Builder, h: House, t: Terrace) {
  const stone = h.brick ? 0x9c8f80 : 0xa59a88, F = h.footing; b.push(t.x, 0, t.z, t.ry);
  const slab = (x0: number, x1: number, z0: number, z1: number, top: number, tone: number) => { b.box(x1 - x0, F + top - 0.06, z1 - z0, shade(stone, tone), (x0 + x1) / 2, -F, (z0 + z1) / 2); b.box(x1 - x0 + 0.05, 0.06, z1 - z0 + 0.05, shade(stone, tone + 0.12), (x0 + x1) / 2, top - 0.06, (z0 + z1) / 2, { r: 0.015 }); };
  slab(t.x0, t.x1, 0, t.deep, FLAGS, -0.06); let x = t.from; const z0 = t.out || 0.06, z1 = z0 + FLIGHT;
  if (t.out) { slab(Math.min(x, x + t.dir * 0.9), Math.max(x, x + t.dir * 0.9), z0, z1, FLAGS - 0.004, -0.06); x += t.dir * 0.9; }
  for (let i = 1; i <= t.n; i++, x += t.dir * TREAD) slab(Math.min(x, x + t.dir * TREAD), Math.max(x, x + t.dir * TREAD), z0, z1, FLAGS - i * RISE, i % 2 ? -0.03 : -0.08);
  b.pop();
}
export function backyard(b: Builder, night: Builder, h: House, ground: number) {
  const y = yardOf(h);
  if (!y) return;
  if (h.seed % 3) {
    const w = y.hw * 2, z = -h.d / 2;
    b.box(w, 1.62 + h.footing, 1.5, shade(h.wall, -0.14), y.x, -h.footing, z - 0.76, { r: 0.03 });
    b.box(w + 0.26, 0.12, 1.84, h.roofColor, y.x, 1.72, z - 0.8, { rx: -0.2, r: 0.03 });
    b.box(0.86, 1.5, 0.07, WOOD, y.x - w * 0.22, 0, z - 1.53, { r: 0.02 }); b.box(0.5, 0.36, 0.05, 0x5e7f86, y.x + w * 0.24, 0.85, z - 1.52);
    night.box(0.42, 0.3, 0.02, 0xffc070, y.x + w * 0.24, 0.88, z - 1.555);
    for (const i of [0, 1]) { b.cyl(0.24, 0.21, 0.66, [0x5e6f68, 0x7d8b86][i], y.x + w / 2 + 0.36 + i * 0.52, 0, z - 0.42, { seg: 10 }); b.cyl(0.26, 0.26, 0.06, 0x49564f, y.x + w / 2 + 0.36 + i * 0.52, 0.66, z - 0.42, { seg: 10 }); }
    return;
  }
  // An open wooden stair up to a landing and the flat's own door.
  const z = -h.d / 2 - 0.6, x1 = h.w / 2 - 1.1, run = Math.min(3.5, h.w - 2.4), n = 13;
  b.box(1.5, 0.12, 1, WOOD, x1, ground - 0.06, z, { r: 0.02 });
  for (const s of [-1, 1]) b.box(0.11, ground, 0.11, WOOD, x1 + s * 0.66, 0, z - 0.42);
  for (let i = 0; i < n; i++) b.box(run / n + 0.05, 0.07, 0.86, i % 2 ? WOOD : shade(WOOD, 0.08), x1 - 0.75 - run * (i + 0.5) / n, ground - 0.02 - ground * (i + 1) / (n + 1), z);
  const slope = Math.atan2(ground, run), mid = x1 - 0.75 - run / 2;
  for (const q of [-0.43, 0.43]) b.box(Math.hypot(run, ground), 0.2, 0.07, shade(WOOD, -0.12), mid, ground / 2 - 0.26, z + q, { rz: slope });
  b.box(Math.hypot(run, ground), 0.07, 0.07, shade(WOOD, -0.12), mid, ground / 2 + 0.84, z - 0.43, { rz: slope });
  b.box(1.5, 0.07, 0.07, shade(WOOD, -0.12), x1, ground + 0.86, z - 0.43); b.box(0.07, 0.07, 0.86, shade(WOOD, -0.12), x1 + 0.7, ground + 0.86, z);
  for (let i = 0; i <= 5; i++) b.box(0.06, 0.9, 0.06, shade(WOOD, -0.12), x1 - 0.68 + i * 0.275, ground, z - 0.43);
  for (let i = 1; i < 5; i++) b.box(0.06, 0.9, 0.06, shade(WOOD, -0.12), x1 - 0.75 - run * i / 5, ground - ground * i / 5, z - 0.43);
  b.box(1.02, 2.1, 0.1, h.trim, x1, ground + 0.02, -h.d / 2 - 0.03, { r: 0.02 }); b.box(0.84, 1.98, 0.08, h.accent, x1, ground + 0.03, -h.d / 2 - 0.07, { r: 0.02 });
  wallLantern(b, night, x1 - 0.72, ground + 1.75, -h.d / 2 - 0.02, Math.PI);
  for (const i of [0, 1]) { b.cyl(0.13, 0.1, 0.22, 0xb4623f, x1 + 0.45 - i * 0.3, ground + 0.06, z - 0.24, { seg: 8 }); b.sphere(0.16, [0x6d9a52, 0xd97862][i], x1 + 0.45 - i * 0.3, ground + 0.38, z - 0.24, { seg: 7, rings: 5 }); }
}

/** Parapet gables: stepped like a stair, or swept in curves. Drawn just in front of the roof they hide. */
export function parapet(b: Builder, w: number, rise: number, y: number, z: number, wall: number, trim: number, curved: boolean) {
  const pts: [number, number][] = [], tall = rise + 0.75;
  if (curved) {
    const half: [number, number][] = [[w / 2, 0], [w / 2, 0.35], [w * 0.45, 0.42]];
    for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; half.push([w * (0.45 - 0.17 * Math.sin(a)), 0.42 + (tall * 0.52 - 0.42) * (1 - Math.cos(a))]); }
    half.push([w * 0.235, tall * 0.55]);
    for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; half.push([w * 0.2 * Math.cos(a), tall * 0.6 + tall * 0.4 * Math.sin(a)]); }
    pts.push(...half, ...half.slice(0, -1).reverse().map(([px, py]) => [-px, py] as [number, number]));
  } else {
    const n = 5;
    for (let i = 0; i < n; i++) { const x = w / 2 * (1 - i / n), y0 = tall * i / n, y1 = tall * (i + 1) / n; pts.push([x, y0], [x, y1]); }
    pts.push(...pts.slice().reverse().map(([px, py]) => [-px, py] as [number, number]));
  }
  b.fin(pts, 0.34, wall, 0, y, z);
  if (curved) {
    for (let i = 1; i < pts.length - 1; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay); if (l > 0.08) b.box(l + 0.07, 0.1, 0.46, trim, (ax + bx) / 2, y + (ay + by) / 2 - 0.02, z, { rz: Math.atan2(by - ay, bx - ax) }); }
    b.sphere(0.2, trim, 0, y + tall + 0.24, z, { seg: 9, rings: 6 }); b.cyl(0.1, 0.16, 0.16, trim, 0, y + tall, z, { seg: 8 });
  } else for (let i = 0; i < 5; i++) {
    const step = w / 10, py = y + tall * (i + 1) / 5;
    if (i === 4) b.box(step * 2 + 0.14, 0.12, 0.48, trim, 0, py - 0.02, z, { r: 0.03 });
    else for (const s of [-1, 1]) b.box(step + 0.1, 0.12, 0.48, trim, s * (w / 2 * (1 - i / 5) - step / 2), py - 0.02, z, { r: 0.03 });
  }
}

/** A sagging wire with small warm bulbs. */
export function festoon(b: Builder, night: Builder | undefined, ax: number, ay: number, az: number, bx: number, by: number, bz: number, sag = 0.6, gap = 0.75) {
  const l = Math.hypot(bx - ax, bz - az), n = Math.max(3, Math.round(l / gap)), ry = -Math.atan2(bz - az, bx - ax);
  const at = (u: number) => [ax + (bx - ax) * u, ay + (by - ay) * u - sag * 4 * u * (1 - u), az + (bz - az) * u];
  for (let i = 0; i < n; i++) {
    const p = at(i / n), q = at((i + 1) / n), rise = Math.atan2(q[1] - p[1], l / n);
    b.box(l / n / Math.cos(rise) + 0.01, 0.022, 0.022, 0x3a3f3e, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2, { ry, rz: rise });
    if (i) { b.cyl(0.02, 0.03, 0.06, 0x3a3f3e, p[0], p[1] - 0.065, p[2], { seg: 6 }); b.sphere(0.075, 0xf4dfae, p[0], p[1] - 0.12, p[2], { seg: 6, rings: 4 }); night?.sphere(0.085, [0xffd68e, 0xffc873, 0xffe0a8][i % 3], p[0], p[1] - 0.12, p[2], { seg: 6, rings: 4 }); }
  }
}
