import * as THREE from 'three';
import type { BusinessDef } from '../config/types';
import { Builder, MAT, shade } from '../gfx/builder';
import { signMesh } from '../gfx/labels';
import { bin, fence, menuBoard, plant } from '../gfx/models';
import type { AABB } from './nav';

// The building itself: floor, cut-away walls, doorway, sign and fixed decor. Built in
// site-local coordinates and rebuilt whenever the business is bought or expanded.

export interface Shell {
  group: THREE.Group;
  /** Local-space collision boxes. */
  obstacles: AABB[];
  width: number;
}

function ranges(total: [number, number], cuts: [number, number][]): [number, number][] {
  const out: [number, number][] = [];
  let cur = total[0];
  for (const [a, b] of [...cuts].sort((p, q) => p[0] - q[0])) {
    if (a > cur) out.push([cur, a]);
    cur = Math.max(cur, b);
  }
  if (cur < total[1]) out.push([cur, total[1]]);
  return out;
}

export function buildShell(def: BusinessDef, expanded: boolean, owned: boolean, theme = def.theme): Shell {
  const t = theme;
  const sh = def.shell;
  const W = sh.w + (expanded && sh.expand ? sh.expand.w : 0);
  const D = sh.d;
  const group = new THREE.Group();
  const obstacles: AABB[] = [];
  const b = new Builder();
  const WALL_T = 0.3;
  const BACK_H = 3.4;
  const SIDE_H = 1.8;
  const FRONT_H = 0.72;

  // floor: base colour with a checker of inset tiles
  b.box(W + 0.6, 0.12, D + 0.6, shade(t.floorA, -0.25), W / 2, -0.13, -D / 2);
  b.box(W, 0.1, D, t.floorA, W / 2, -0.1, -D / 2);
  for (let x = 0; x < W; x++) {
    for (let z = 0; z < D; z++) {
      if ((x + z) % 2 === 0) b.box(0.96, 0.012, 0.96, t.floorB, x + 0.5, 0, -z - 0.5);
    }
  }
  // kitchen / work area floor strip along the back wall
  b.box(Math.min(W, sh.w) - 0.2, 0.014, 2.3, shade(t.floorB, -0.12), Math.min(W, sh.w) / 2, 0, -D + 1.25);

  // back wall
  b.box(W + WALL_T * 2, BACK_H, WALL_T, t.wall, W / 2, 0, -D - WALL_T / 2);
  b.box(W + WALL_T * 2 + 0.1, 0.22, WALL_T + 0.1, t.wallTrim, W / 2, BACK_H, -D - WALL_T / 2);
  b.box(W, 0.5, 0.06, t.wallTrim, W / 2, 0, -D + 0.03);
  b.box(W, 0.1, 0.05, shade(t.wall, -0.1), W / 2, 1.6, -D + 0.03);
  obstacles.push({ x0: -WALL_T, x1: W + WALL_T, z0: -D - WALL_T, z1: -D });
  // striped awning under the roofline
  const stripes = Math.round(W);
  for (let i = 0; i < stripes; i++) {
    b.box(W / stripes, 0.08, 0.66, i % 2 ? 0xfffaf0 : t.accent, (i + 0.5) * (W / stripes), 3.02, -D + 0.3, { rx: 0.38 });
  }

  // side walls
  const westCuts = owned ? (sh.westWindows ?? []) : [];
  for (const [a, c] of ranges([-D, 0], westCuts)) {
    b.box(WALL_T, SIDE_H, c - a, t.wall, -WALL_T / 2, 0, (a + c) / 2);
    b.box(WALL_T + 0.08, 0.12, c - a, t.wallTrim, -WALL_T / 2, SIDE_H, (a + c) / 2);
  }
  for (const [a, c] of westCuts) b.box(WALL_T, 0.9, c - a, t.wall, -WALL_T / 2, 0, (a + c) / 2);
  obstacles.push({ x0: -WALL_T, x1: 0, z0: -D, z1: 0 });
  b.box(WALL_T, SIDE_H, D, t.wall, W + WALL_T / 2, 0, -D / 2);
  b.box(WALL_T + 0.08, 0.12, D, t.wallTrim, W + WALL_T / 2, SIDE_H, -D / 2);
  obstacles.push({ x0: W, x1: W + WALL_T, z0: -D, z1: 0 });
  // corner pillars
  for (const x of [-WALL_T / 2, W + WALL_T / 2]) {
    b.box(0.44, BACK_H + 0.2, 0.44, t.wallTrim, x, 0, -D - WALL_T / 2, { r: 0.05 });
    b.box(0.44, SIDE_H + 0.3, 0.44, t.wallTrim, x, 0, -WALL_T / 2, { r: 0.05 });
  }

  // front wall: low, so the camera sees inside
  const frontCuts: [number, number][] = owned ? [sh.door, ...(sh.frontWindows ?? [])] : [];
  for (const [a, c] of ranges([0, W], frontCuts)) {
    b.box(c - a, FRONT_H, WALL_T, t.wall, (a + c) / 2, 0, -WALL_T / 2);
    b.box(c - a, 0.1, WALL_T + 0.1, t.wallTrim, (a + c) / 2, FRONT_H, -WALL_T / 2);
    obstacles.push({ x0: a, x1: c, z0: -WALL_T, z1: 0 });
  }
  for (const [a, c] of owned ? (sh.frontWindows ?? []) : []) {
    obstacles.push({ x0: a, x1: c, z0: -WALL_T, z1: 0 });
  }

  const glow = new Builder();
  if (owned) {
    // doorway arch and welcome mat
    const [d0, d1] = sh.door;
    b.box(0.22, 2.7, 0.3, t.wallTrim, d0 - 0.11, 0, -WALL_T / 2, { r: 0.05 });
    b.box(0.22, 2.7, 0.3, t.wallTrim, d1 + 0.11, 0, -WALL_T / 2, { r: 0.05 });
    b.box(d1 - d0 + 0.6, 0.26, 0.34, t.wallTrim, (d0 + d1) / 2, 2.6, -WALL_T / 2, { r: 0.06 });
    b.box(d1 - d0 - 0.3, 0.02, 0.9, t.accent, (d0 + d1) / 2, 0.005, -0.6, { r: 0.008 });
    obstacles.push({ x0: d0 - 0.24, x1: d0, z0: -WALL_T, z1: 0 }, { x0: d1, x1: d1 + 0.24, z0: -WALL_T, z1: 0 });

    // decor
    menuBoard(b.push(sh.w * 0.32, 1.85, -D + 0.08), t, 2.4); b.pop();
    menuBoard(b.push(sh.w * 0.68, 1.85, -D + 0.08), t, 2.4); b.pop();
    plant(b.push(W - 0.6, 0, -0.75)); b.pop();
    obstacles.push({ x0: W - 0.9, x1: W - 0.3, z0: -1.05, z1: -0.45 });
    bin(b.push(d1 + 0.75, 0, -0.7), t.accent); b.pop();
    obstacles.push({ x0: d1 + 0.5, x1: d1 + 1.0, z0: -0.95, z1: -0.45 });
    if (expanded) {
      plant(b.push(sh.w + 0.2, 0, -D + 0.7), 1.15); b.pop();
      obstacles.push({ x0: sh.w - 0.15, x1: sh.w + 0.55, z0: -D + 0.35, z1: -D + 1.05 });
      menuBoard(b.push(sh.w + sh.expand!.w / 2, 1.85, -D + 0.08), t, 3); b.pop();
      // wall art strip in the new wing
      for (let i = 0; i < 3; i++) b.box(0.9, 0.9, 0.05, [t.accent, t.accent2, 0x57c785][i], sh.w + 1.6 + i * 2.2, 0.6, -D + 0.04, { r: 0.05 });
    }
    // glowing window strip + sign lights
    for (let i = 0; i < Math.floor(W / 2); i++) glow.sphere(0.09, 0xfff2b8, 1 + i * 2, 2.84, -D + 0.62, { seg: 6 });
  } else {
    // shuttered and fenced until purchased
    fence(b.push(W / 2, 0, 0.12), W, 0xf2efe6); b.pop();
    b.box(3.2, 2.2, 0.1, 0x9aa4b0, (sh.door[0] + sh.door[1]) / 2, 0, -D + 0.06);
    for (let i = 0; i < 6; i++) b.box(3.2, 0.05, 0.12, 0x7f8894, (sh.door[0] + sh.door[1]) / 2, 0.3 + i * 0.34, -D + 0.07);
  }

  group.add(b.mesh());
  if (!glow.empty) group.add(glow.mesh(MAT.glow, false));

  // sign above the back wall
  const signW = Math.min(7.5, sh.w * 0.6);
  const frame = new Builder();
  frame.box(signW + 0.3, 1.75, 0.22, owned ? shade(t.accent, -0.2) : 0x8a93a0, sh.w / 2, BACK_H + 0.12, -D - 0.12, { r: 0.1 });
  frame.box(0.16, 0.5, 0.16, 0x5a6270, sh.w / 2 - signW * 0.3, BACK_H, -D - 0.12);
  frame.box(0.16, 0.5, 0.16, 0x5a6270, sh.w / 2 + signW * 0.3, BACK_H, -D - 0.12);
  group.add(frame.mesh());
  const sign = owned
    ? signMesh(t.sign, t.signBg, t.signFg, signW, signW / 4, def.kind.toUpperCase())
    : signMesh('FOR SALE', '#f4f1ea', '#c0392b', signW, signW / 4, def.kind.toUpperCase());
  sign.position.set(sh.w / 2, BACK_H + 1.0, -D + 0.01);
  group.add(sign);

  return { group, obstacles, width: W };
}
