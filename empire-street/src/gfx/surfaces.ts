import * as THREE from 'three';
import type { ThemeDef } from '../config/types';
import { MAT, shade } from './builder';
import { rng } from './decor';
import { paintStorefront, type StorefrontPalette } from './storefront-walls';

export type FloorStyle = 'checker' | 'plank' | 'tile' | 'concrete' | 'terrazzo' | 'carpet';
export type WallStyle = 'plain' | 'brick' | 'tiles' | 'wood' | 'stripes';

function rect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: number) {
  ctx.fillStyle = '#' + color.toString(16).padStart(6, '0');
  ctx.fillRect(x, y, w, h);
}

function rotated(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, angle: number, color: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  rect(ctx, -w / 2, -h / 2, w, h, color);
  ctx.restore();
}

function grid(ctx: CanvasRenderingContext2D, w: number, h: number, dx: number, dy: number, joint: number, color: number) {
  for (let x = dx; x < w; x += dx) rect(ctx, x - joint / 2, 0, joint, h, color);
  for (let y = dy; y < h; y += dy) rect(ctx, 0, y - joint / 2, w, joint, color);
}

function paintFloor(ctx: CanvasRenderingContext2D, style: FloorStyle, w: number, d: number, workWidth: number, theme: ThemeDef, seed: number) {
  const { floorA: a, floorB: b } = theme;
  const random = rng(seed);
  rect(ctx, 0, 0, w, d, a);
  switch (style) {
    case 'checker':
      for (let y = 0; y < d; y++) for (let x = y % 2; x < w; x += 2) rect(ctx, x + 0.02, y + 0.02, 0.96, 0.96, b);
      break;
    case 'plank': {
      const shades = [a, b, shade(a, -0.05)];
      for (let row = 0; row * 0.2 < d; row++) {
        let n = row;
        for (let x = -random() * 1.5; x < w;) {
          const length = 1.2 + random() * 1.4;
          rect(ctx, x + 0.01, row * 0.2 + 0.01, length - 0.02, 0.18, shades[n++ % 3]);
          x += length;
        }
      }
      break;
    }
    case 'tile':
      grid(ctx, w, d, 0.5, 0.5, 0.02, b);
      break;
    case 'concrete':
      for (let i = 0; i < w * d * 0.05; i++) {
        const width = 0.3 + random() * 0.8, height = 0.2 + random() * 0.6;
        const color = random() < 0.5 ? b : shade(a, 0.04);
        rotated(ctx, random() * w, random() * d, width, height, random() * 3, color);
      }
      grid(ctx, w, d, 3, 3, 0.03, shade(a, -0.12));
      break;
    case 'terrazzo': {
      const chips = [shade(a, -0.06), shade(a, -0.1), shade(b, -0.04)];
      for (let i = 0; i < w * d * 0.3; i++) {
        const size = 0.04 + random() * 0.05, color = chips[Math.floor(random() * chips.length)];
        rotated(ctx, random() * w, random() * d, size, size, random() * 3, color);
      }
      grid(ctx, w, d, 1.5, 1.5, 0.025, shade(a, -0.08));
      for (let x = 1.5; x < w; x += 3) for (let y = 1.5; y < d; y += 3) rotated(ctx, x, y, 0.3, 0.3, Math.PI / 4, b);
      break;
    }
    case 'carpet': {
      const line = shade(a, 0.25);
      for (const y of [0.69, d - 0.81]) rect(ctx, 0.45, y, w - 0.9, 0.12, line);
      for (const x of [0.45, w - 0.57]) rect(ctx, x, 0.75, 0.12, d - 1.5, line);
      for (let x = 1.6; x < w - 1; x += 2.4) for (let y = 1.6; y < d - 1; y += 2.4) rotated(ctx, x, y, 0.24, 0.24, Math.PI / 4, b);
      break;
    }
  }
  const edge = shade(a, -0.14);
  for (const y of [0, d - 0.28]) rect(ctx, 0, y, w, 0.28, edge);
  for (const x of [0, w - 0.28]) rect(ctx, x, 0, 0.28, d, edge);
  rect(ctx, 0.1, d - 2.4, workWidth - 0.2, 2.3, shade(b, -0.12));
}

// The local y coordinate here runs up the wall from the dado rail.
function paintWall(ctx: CanvasRenderingContext2D, style: WallStyle, w: number, h: number, wall: number, seed: number) {
  const base = style === 'brick' ? 0xc0735a : style === 'wood' ? 0xb98a5e : style === 'tiles' ? 0xfbfbf8 : wall;
  rect(ctx, 0, 0, w, h, base);
  if (style === 'brick') {
    const random = rng(seed);
    const rows = Math.ceil(h / 0.17);
    for (let i = 0; i < w * 1.2; i++) {
      const row = Math.floor(random() * rows);
      const x = Math.floor(random() * w * 2) * 0.5 - (row % 2) * 0.25;
      rect(ctx, x, row * 0.17, 0.5, 0.17, shade(base, (random() - 0.5) * 0.2));
    }
    for (let row = 0; row < rows; row++) {
      rect(ctx, 0, row * 0.17, w, 0.025, 0xe9dccd);
      for (let x = row % 2 ? 0.25 : 0.5; x < w; x += 0.5) rect(ctx, x - 0.0125, row * 0.17, 0.025, 0.17, 0xe9dccd);
    }
  } else if (style === 'tiles') {
    grid(ctx, w, h, 0.3, 0.15, 0.015, 0xdfe3e6);
  } else if (style === 'wood') {
    for (let x = 0.22; x < w; x += 0.22) rect(ctx, x - 0.01, 0, 0.02, h, shade(base, -0.18));
  } else if (style === 'stripes') {
    for (let x = 0; x < w; x += 0.8) rect(ctx, x, 0, 0.4, h, shade(wall, -0.06));
  }
}

function surfaceMaterial(canvas: HTMLCanvasElement) {
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.anisotropy = 4;
  const material = new THREE.MeshLambertMaterial({ map });
  material.userData.ownTexture = true;
  material.onBeforeCompile = MAT.solid.onBeforeCompile;
  material.customProgramCacheKey = MAT.solid.customProgramCacheKey;
  return material;
}

export interface WallRun {
  from: [number, number];
  to: [number, number];
  bottom?: number;
  height: number;
}
interface Storefront {
  palette: StorefrontPalette;
  runs: WallRun[];
  height: number;
}

/** Fine joints share the face they colour, so distance filtering also applies while walking. */
export function shopSurfaces(w: number, d: number, workWidth: number, wallTop: number, floor: FloorStyle, wall: WallStyle, theme: ThemeDef, seed: number, storefront?: Storefront) {
  const wallBottom = 1.66;
  const h = wallTop - wallBottom;
  const canvas = document.createElement('canvas');
  canvas.width = Math.min(1024, Math.ceil(w * 40));
  const scale = canvas.width / w;
  const floorPixels = Math.ceil(d * scale), wallPixels = Math.ceil(h * scale), gap = 16;
  const stripWidth = Math.max(w, d);
  const stripPixels = storefront ? Math.ceil(storefront.height * scale) : 0;
  const backEnd = floorPixels + gap + wallPixels;
  canvas.height = backEnd + (storefront ? gap + stripPixels : 0);
  const ctx = canvas.getContext('2d')!;
  ctx.save();
  ctx.scale(scale, floorPixels / d);
  paintFloor(ctx, floor, w, d, workWidth, theme, seed);
  ctx.restore();
  ctx.save();
  ctx.translate(0, backEnd);
  ctx.scale(scale, -wallPixels / h);
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.clip();
  paintWall(ctx, wall, w, h, theme.wall, seed);
  ctx.restore();
  if (storefront) {
    ctx.save();
    ctx.translate(0, canvas.height);
    ctx.scale(canvas.width / stripWidth, -stripPixels / storefront.height);
    ctx.beginPath();
    ctx.rect(0, 0, stripWidth, storefront.height);
    ctx.clip();
    paintStorefront(ctx, stripWidth, storefront.height, storefront.palette);
    ctx.restore();
    ctx.drawImage(canvas, 0, backEnd - 1, canvas.width, 1, 0, backEnd, canvas.width, gap / 2);
    ctx.drawImage(canvas, 0, backEnd + gap, canvas.width, 1, 0, backEnd + gap / 2, canvas.width, gap / 2);
  }
  // Extend both edges into the gutter for the coarser mip levels.
  ctx.drawImage(canvas, 0, floorPixels - 1, canvas.width, 1, 0, floorPixels, canvas.width, gap / 2);
  ctx.drawImage(canvas, 0, floorPixels + gap, canvas.width, 1, 0, floorPixels + gap / 2, canvas.width, gap / 2);

  const surfaceY = 0.009, wallZ = -d + 0.029;
  const geometry = new THREE.BufferGeometry();
  const positions = [
    0, surfaceY, 0,  w, surfaceY, 0,  0, surfaceY, -d,  w, surfaceY, -d,
    0, wallBottom, wallZ,  w, wallBottom, wallZ,  0, wallTop, wallZ,  w, wallTop, wallZ,
  ];
  const floorBack = 1 - floorPixels / canvas.height;
  const wallLower = 1 - backEnd / canvas.height, wallUpper = wallLower + wallPixels / canvas.height;
  const uv = [
    0, 1,  1, 1,  0, floorBack,  1, floorBack,
    0, wallLower,  1, wallLower,  0, wallUpper,  1, wallUpper,
  ];
  const indices = [0, 1, 2, 2, 1, 3, 4, 5, 6, 6, 5, 7];
  if (storefront) {
    for (const { from: [x0, z0], to: [x1, z1], bottom = 0, height } of storefront.runs) {
      const vertex = positions.length / 3;
      const alongX = x0 !== x1;
      const u0 = (alongX ? x0 : z0 + d) / stripWidth, u1 = (alongX ? x1 : z1 + d) / stripWidth;
      const v0 = bottom / storefront.height * stripPixels / canvas.height;
      const v1 = height / storefront.height * stripPixels / canvas.height;
      positions.push(x0, bottom, z0, x1, bottom, z1, x0, height, z0, x1, height, z1);
      uv.push(u0, v0, u1, v0, u0, v1, u1, v1);
      indices.push(vertex, vertex + 1, vertex + 2, vertex + 2, vertex + 1, vertex + 3);
    }
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, surfaceMaterial(canvas));
  mesh.receiveShadow = true;
  return mesh;
}

/** A repeating strip of pavement or parking setts, with all its joints in one texture. */
export function pavedStrip(length: number, width: number, period: number, base: number, joint: number, nearSidewalk = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 128; canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(canvas.width / period, canvas.height / width);
  rect(ctx, 0, 0, period, width, base);
  const line = nearSidewalk ? 0.05 : 0.035;
  for (const x of [0, period]) rect(ctx, x - line / 2, 0, line, width, joint);
  if (nearSidewalk) {
    rect(ctx, 0, width / 2 - 0.025, period, 0.05, joint);
    rect(ctx, 0, width - 0.6, period, 0.6, joint);
    for (const x of [0.5, 1.5]) rect(ctx, x - 0.02, width - 0.6, 0.04, 0.6, 0xb9b3a6);
  }
  return repeatingStrip(canvas, length, width, period);
}

/** A single filtered asphalt tile shared by the whole road, including the cycle lane and gutters. */
export function roadSurface(length: number, nearZ: number, farZ: number) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const pixels = ctx.createImageData(canvas.width, canvas.height);
  const random = rng(391);
  for (let row = 0; row < canvas.height; row++) {
    const z = nearZ + (row + 0.5) / canvas.height * (farZ - nearZ);
    const parking = z < 5.7;
    const cycle = z >= 11.24 && z < 12.03;
    const gutter = z < 3.73 || z > 12.05;
    const base = gutter ? [73, 79, 80] : cycle ? [69, 115, 99] : parking ? [103, 102, 100] : [91, 97, 102];
    const tyreTrack = Math.min(...[6.6, 8.05, 9.5, 10.94].map(centre => Math.abs(z - centre)));
    const wear = 3 * Math.max(0, 1 - tyreTrack / 0.36);
    for (let x = 0; x < canvas.width; x++) {
      const grain = (random() - 0.5) * 8 - wear;
      const i = 4 * (row * canvas.width + x);
      pixels.data[i] = base[0] + grain;
      pixels.data[i + 1] = base[1] + grain;
      pixels.data[i + 2] = base[2] + grain;
      pixels.data[i + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  return repeatingStrip(canvas, length, farZ - nearZ, 16);
}

function repeatingStrip(canvas: HTMLCanvasElement, length: number, width: number, period: number) {
  const material = surfaceMaterial(canvas);
  material.map!.wrapS = THREE.RepeatWrapping;
  material.map!.repeat.x = length / period;
  const geometry = new THREE.PlaneGeometry(length, width);
  geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  return mesh;
}
