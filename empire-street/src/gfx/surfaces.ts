import { ROAD } from '../config/road';
import * as THREE from 'three';
import type { ThemeDef } from '../config/types';
import { lightBicycleRoute } from './bicycle';
import { MAT, shade } from './builder';
import { parlourMenu } from './polar-scoop';
import { rng } from './decor';
import { paintStorefront, type StorefrontPalette } from './storefront-walls';

export type FloorStyle = 'checker' | 'plank' | 'tile' | 'concrete' | 'terrazzo' | 'carpet' | 'auditorium' | 'depot' | 'works' | 'hotel' | 'training' | 'market' | 'parlour' | 'noodle' | 'arcade' | 'teahouse';
export type WallStyle = 'plain' | 'brick' | 'tiles' | 'wood' | 'stripes' | 'market' | 'parlour';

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
    case 'noodle':
      grid(ctx, w, d, 1.14, 1.14, 0.025, b);
      for (const inset of [0.33, 0.58]) {
        const c = inset < 0.5 ? 0xaf7655 : 0xb4936a;
        for (const x of [inset, w - inset - 0.065]) rect(ctx, x, inset, 0.065, d - 2 * inset, c);
        for (const y of [inset, d - inset - 0.065]) rect(ctx, inset, y, w - 2 * inset, 0.065, c);
      }
      // A darker quarry-tile strip marks the two working cook bays.
      for (const x of [0.65, w - 4.4]) {
        rect(ctx, x, 0.66, 3.75, 1.85, 0xba8c72);
        for (let i = 1; i < 6; i++) rect(ctx, x + i * 0.625, 0.66, 0.024, 1.85, 0xcfab8d);
        rect(ctx, x, 1.57, 3.75, 0.027, 0xcfab8d);
      }
      break;
    case 'arcade':
      for (let i = 0; i < w * d * 1.4; i++) {
        const x = random() * w,
          y = random() * d;
        rect(ctx, x, y, 0.085, 0.042, i % 3 ? 0x75677d : 0xa99183);
        if (i % 5 === 0) rect(ctx, x + 0.025, y - 0.025, 0.036, 0.1, 0x99869a);
      }
      // Geometric inlay around the cabinet row ends outside the walking aisle.
      for (const [offset, color] of [
        [0, 0xa68b82],
        [0.17, 0x759599],
      ]) {
        ctx.beginPath();
        ctx.moveTo(0.55, d - 3.15 + offset);
        ctx.lineTo(w - 2.65, d - 3.15 + offset);
        ctx.lineTo(w - 1.66, d - 4.14 + offset);
        ctx.lineTo(w - 0.53, d - 4.14 + offset);
        ctx.strokeStyle = '#' + color.toString(16);
        ctx.lineWidth = 0.068;
        ctx.stroke();
        for (const x of [0.34, w - 0.44]) rect(ctx, x + offset, 0.45, 0.06, d - 0.9, color);
      }
      break;
    case 'teahouse':
      for (let i = 0; i < w * d * 3; i++) {
        const s = 0.035 + random() * 0.065;
        rotated(ctx, random() * w, random() * d, s * 1.4, s, random() * 3, [0xc7b49d, 0xb1bfad, 0xdfb29a][i % 3]);
      }
      for (const y of [0.39, d - 0.52]) {
        rect(ctx, 0.39, y, w - 0.78, 0.095, 0x80a696);
        for (let x = 0.65; x < w - 0.4; x += 0.6) rotated(ctx, x, y + 0.05, 0.13, 0.13, Math.PI / 4, 0xc48f74);
      }
      for (const x of [0.39, w - 0.49]) rect(ctx, x, 0.39, 0.095, d - 0.83, 0x80a696);
      break;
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
    case 'parlour': {
      // Terrazzo with a two-colour border. The centre stays calm under the queue and floor pads.
      grid(ctx, w, d, 1.15, 1.15, 0.023, b);
      for (let i = 0; i < w * d * 2.2; i++) {
        const size = 0.035 + random() * 0.04;
        rotated(ctx, random() * w, random() * d, size, size * 0.58, random() * 3, i % 2 ? 0xd6c4aa : 0xc3d4c7);
      }
      for (const y of [0.44, d - 2.57]) {
        rect(ctx, 0.45, y, w - 0.9, 0.071, 0x8ab1a5);
        for (let x = 0.78; x < w - 0.45; x += 0.67) rotated(ctx, x, y + 0.14, 0.12, 0.12, Math.PI / 4, 0xc98f8b);
      }
      for (const x of [0.45, w - 0.52]) rect(ctx, x, 0.44, 0.071, d - 2.12, 0x8ab1a5);
      break;
    }
    case 'depot':
      rect(ctx, 0, 0, w, d, 0xa9afa9);
      grid(ctx, w, d, 2.4, 2.4, .025, 0x969d99);
      // Mark the forklift aisle and the pedestrian crossing directly in the floor finish.
      for (const y of [7.85, 9.35]) rect(ctx, .4, y, w-.8, .077, 0xe1b760);
      for (let y=7.98; y<9.32; y+=.31) rect(ctx, 9.82, y, 1.51, .16, 0xe4e2cc);
      for (const x of [9.83,11.26]) rect(ctx,x,.5,.066,4.88,0x5e8079);
      for (const y of [1.62,2.62,3.62,4.62]) rect(ctx,10.28,y,.55,.075,0xe4e2cc);
      break;
    case 'works':
      rect(ctx,0,0,w,d,0xa5acaa);
      grid(ctx,w,d,2.1,2.1,.029,0x949b97);
      for(const x of [4.8,8.2,11.6,15.0]) {
        rect(ctx,x-1.45,10.05,2.90,1.9,0x667572);
        for(const dx of [-1.45,1.385]) rect(ctx,x+dx,10.05,.065,1.9,0xdfb764);
        rect(ctx,x-1.45,10.05,2.90,.067,0xdfb764);
      }
      for(const z of [7.72,8.65]) rect(ctx,.35,z,w-.70,.055,0xe9d6a4);
      break;
    case 'hotel': {
      rect(ctx, 0, 0, w, d, 0xccbb9e);
      grid(ctx, w, d, 1.35, 1.35, 0.023, 0xbba98c);
      // Inlaid oak in the lobby, a woven runner to each wing.
      for (let y=0.67; y<d; y+=1.35) for (let x=0.67; x<w; x+=1.35)
        rotated(ctx,x,y,.115,.115,Math.PI/4,0xa89273);
      rect(ctx,8.90,0,w-8.90,d,0x89746b);
      for (const y of [2.1,7.35]) {
        rect(ctx,8.90,y,w-8.90,1.29,0x783d49);
        for (const edge of [.10,1.13]) rect(ctx,8.90,y+edge,w-8.90,.045,0xc7996b);
        for (let x=9.28; x<w; x+=.75) rotated(ctx,x,y+.65,.15,.15,Math.PI/4,0xaa7365);
      }
      rect(ctx,6.70,0,1.80,3.2,0x783d49);
      for(const x of [6.81,8.31]) rect(ctx,x,0,.05,3.2,0xc7996b);
      break;
    }
    case 'training': {
      rect(ctx, 0, 0, w, d, 0xb4b4a4);
      grid(ctx, w, d, 1.6, 1.6, 0.023, 0x999f92);
      const left = 9.62, top = 2.74;
      rect(ctx, left-.06, top-.06, w-left+.06, d-top+.06, 0x709c8a);
      rect(ctx, left, top, w-left, d-top, 0x37484c);
      for (let x=left; x<w; x+=1.08) for (let z=top; z<d; z+=1.08)
        rect(ctx, x+.013, z+.013, 1.05, 1.05, 0x435455);
      for (let i=0; i<330; i++) rect(ctx,left+random()*(w-left),top+random()*(d-top),.033,.027,0x667774);
      break;
    }
    case 'market':
      // One continuous walking aisle. Queue markers are inlaid in the same floor texture.
      rect(ctx, 0.27, 3.35, 2.03, 5.0, 0xd5e1db);
      for (const y of [4.23, 7.73]) rect(ctx, 3.23, y, 5.75, 1.39, b);
      grid(ctx, w, d, 1.25, 1.25, 0.028, 0xd5cbb6);
      for (let i = 0; i < w * d * 0.45; i++) {
        rotated(ctx, random()*w, random()*d, 0.043, 0.025, random()*3, 0xd6c9ab);
      }
      for (const x of [9.08, 10.92]) rect(ctx, x, 0.97, 0.06, d - 3.55, 0x81a38a);
      for (const x of [11.5, 14.2, 16.9]) for (let y = 3.86; y < 7.0; y += 0.95) {
        for (const side of [-1, 1]) rect(ctx, x + side*0.32, y, 0.13, 0.065, 0xaf9b79);
      }
      break;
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
    case 'auditorium': {
      // Printed into the carpet atlas so the central runner and aisle lines stay flush with the floor.
      rect(ctx, 10.1, 0.8, w - 10.8, d - 2.0, 0x513343);
      rect(ctx, 13.18, 1.27, 1.04, d - 2.7, 0x7d4950);
      for (const x of [13.23, 14.11]) rect(ctx, x, 1.3, 0.055, d - 2.77, 0xb38a68);
      for (const y of [3.15, 5.45, 7.75]) {
        for (const x of [10.58, 16.99]) rotated(ctx, x, y, 0.16, 0.16, Math.PI / 4, 0xa57860);
      }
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
  if (style === 'parlour') {
    parlourMenu(ctx, w, h);
  } else if (style === 'market') {
    // Continuous orchard illustration, printed into the existing back-wall texture.
    ctx.save();
    ctx.scale(w / 20, h / 1.74);
    const field = (color: string, path: string) => { ctx.fillStyle = color; ctx.fill(new Path2D(path)); };
    const oval = (x: number, y: number, rx: number, ry: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    };
    rect(ctx, 0, 0, 20, 1.74, 0xeedab1);
    oval(12.4, 0.96, 0.54, 0.54, '#e4a35d');
    field('#b4be96','M0 .56 Q2.6 1.6 5.9 .89 T12.2 .8 Q15.6 1.85 20 .94 V0 H0Z');
    field('#82a28a','M0 .33 Q3.8 .9 7 .55 T14.3 .62 Q17 1.2 20 .66 V0 H0Z');
    field('#527c66','M0 .29 Q3.6 .21 6 .44 T13.7 .31 Q18 .64 20 .34 V0 H0Z');
    for (const [x,y,size] of [[1.2,.24,1.23],[2.26,.30,.84],[3.12,.35,.62],[14.1,.32,.58],[15,.33,.75],[16.2,.30,.99],[18.1,.27,1.21]]) {
      rect(ctx, x-.046, y, .092, .40*size, 0x745b42);
      oval(x,y+.65*size,.40*size,.39*size,'#48775b');
      oval(x-.18*size,y+.60*size,.31*size,.26*size,'#658962');
      for (const [dx,dy] of [[-.19,.6],[.09,.79],[.21,.56]]) oval(x+dx*size,y+dy*size,.063*size,.063*size,'#e9ac59');
    }
    ctx.restore();
  } else if (style === 'brick') {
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

export function surfaceMaterial(canvas: HTMLCanvasElement) {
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
  // A wall top below the panelling (0) leaves the back wall bare: a floor only.
  const bare = wallTop <= wallBottom;
  const h = bare ? 0.1 : wallTop - wallBottom;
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
  const indices = bare ? [0, 1, 2, 2, 1, 3] : [0, 1, 2, 2, 1, 3, 4, 5, 6, 6, 5, 7];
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
  const random=rng(812),edge=.51;
  // Staggered fired-clay edging and hand-cut slabs, baked once per strip.
  const start=nearSidewalk?0:edge,run=(width-edge)/3;
  for(let row=0;row<3;row++){
    const y=start+row*run;
    for(let j=-1;j<3;j++){
      const x=(j+(row%2)*.5)*period/2;
      rect(ctx,x,y,period/2,run,joint);
      rect(ctx,x+.014,y+.017,period/2-.022,run-.024,base);
      ctx.fillStyle='rgba(124,78,44,'+random()*.105+')';
      ctx.fillRect(x+.015,y+.018,period/2-.025,run-.03);
      ctx.fillStyle='#fff3d861';
      ctx.fillRect(x+.019,y+.019,period/2-.034,.016);
    }
  }
  const band=nearSidewalk?width-edge:0;
  rect(ctx,0,band,period,edge,0x846251);
  for(let j=0;j<8;j++){
    rect(ctx,j*period/8+.009,band+.045,period/8-.018,edge-.09,[0xc88a66,0xd59b72,0xca8e70,0xb8785e][j%4]);
    rect(ctx,j*period/8+.012,band+.046,period/8-.03,.021,0xe3b18d);
  }
  for(let j=0;j<460;j++){
    ctx.fillStyle=random()<.5?'#4637211a':'#fff9ea35';
    ctx.fillRect(random()*period,random()*width,.022,.019);
  }
  return repeatingStrip(canvas, length, width, period);
}

/** A single filtered asphalt tile shared by the whole road, including the cycle lane and gutters. */
export function roadSurface(length: number, nearZ: number, farZ: number, wetness: {value:number}, lanes?:number[]) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const pixels = ctx.createImageData(canvas.width, canvas.height);
  const random = rng(391);
  for (let row = 0; row < canvas.height; row++) {
    const z = nearZ + (row + 0.5) / canvas.height * (farZ - nearZ);
    const parking = !lanes && z < ROAD.parkingEdge;
    const cycle = !lanes && z >= ROAD.cycleEdge && z < farZ - .37;
    const gutter = z < nearZ + .27 || z > farZ - .33;
    const base = gutter ? [73, 79, 80] : cycle ? [69, 115, 99] : parking ? [103, 102, 100] : [85, 85, 91];
    const tyreTrack = Math.min(...(lanes??[ROAD.eastbound,ROAD.westbound]).flatMap(v=>[v-.72,v+.72]).map(centre => Math.abs(z - centre)));
    const wear = 10 * Math.max(0, 1 - tyreTrack / 0.36);
    for (let x = 0; x < canvas.width; x++) {
      // Integer harmonics meet at the repeat seam. Broad changes in the
      // aggregate remain visible after mipmapping at a shallow angle.
      const u=x*Math.PI/256;
      const aggregate=2.7*Math.sin(3*u+row*.063)+1.8*Math.cos(7*u-row*.14)+1.1*Math.sin(19*u+row*.31);
      const grain=(random()-.5)*8-wear*.72+aggregate*.83-(gutter?9:0);
      const i = 4 * (row * canvas.width + x);
      pixels.data[i] = base[0] + grain;
      pixels.data[i + 1] = base[1] + grain;
      pixels.data[i + 2] = base[2] + grain;
      pixels.data[i + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  // Scuffed longitudinal joints separate the resurfaced travel lanes.
  const edges=lanes?lanes.slice(1).map((v,i)=>(v+lanes[i])/2):[ROAD.parkingEdge,ROAD.centre,ROAD.cycleEdge];
  for(const edge of edges){
    const y=(edge-nearZ)*canvas.height/(farZ-nearZ);
    ctx.strokeStyle='rgba(23,30,34,.37)';ctx.lineWidth=1.6;
    ctx.beginPath();ctx.moveTo(0,y);
    for(let i=1;i<=64;i++)ctx.lineTo(i*8,y+(i===64?0:random()-.5));
    ctx.stroke();
  }
  for(let i=0;i<900;i++){
    ctx.fillStyle=i%3?'rgba(21,29,32,.22)':'rgba(225,214,185,.2)';
    ctx.fillRect(random()*512,random()*256,.6+random()*1.6,.9);
  }
  // Drain grates and sealed patches are baked into the mipmapped road texture.
  for(const y of [1,246]){
    ctx.fillStyle='#343e44';ctx.fillRect(105,y,23,9);
    ctx.fillStyle='#798286';
    for(let i=0;i<7;i++)ctx.fillRect(107+i*3,y+1,1,7);
  }
  ctx.strokeStyle='rgba(30,40,48,.32)';ctx.lineWidth=1.2;
  ctx.beginPath();ctx.moveTo(343,0);
  for(let j=0;j<12;j++)ctx.lineTo(343+random()*7,j*4);
  ctx.stroke();
  const road = repeatingStrip(canvas, length, farZ - nearZ, 16);
  roadWeather(road.material,wetness);
  return road;
}

function roadWeather(material:THREE.MeshLambertMaterial,wetness:{value:number}){
  // Reuse the surface shader's world coordinates. No reflection pass or extra geometry.
  const base = material.onBeforeCompile;
  material.customProgramCacheKey = () => 'asphalt-rain-v2';
  material.onBeforeCompile = (shader,renderer) => {
    base.call(material,shader,renderer);
    shader.uniforms.uRoadWet = wetness;
    shader.fragmentShader = 'uniform float uRoadWet;\n' + shader.fragmentShader.replace(
      '#include <opaque_fragment>', `
      if (uRoadWet > 0.002 && uSnow < 0.01) {
        float ripple = snowNoise(vSnowW.xz * vec2(5.5, 14.0));
        float pool = smoothstep(0.33,0.69,snowNoise(vSnowW.xz * vec2(0.55,1.4)) + .15*(ripple-.5));
        float grazing = 1.0 - abs(normalize(cameraPosition - vSnowW).y);
        float film = uRoadWet * (0.48 + 0.52 * pool);
        outgoingLight *= 1.0 - 0.39 * film;
        outgoingLight += fogColor * (.24 * film * grazing * grazing);
        // Project the existing lamp map along the reflected sightline.
        // Grain breaks up the glints while the road dries after a shower.
        if (uNightSpill > .01) {
          vec3 view = vSnowW - cameraPosition;
          vec2 point = vSnowW.xz + view.xz * (3.8 / max(.5,-view.y)) * (.9+.2*ripple);
          vec2 uv = (point-uBounds.xy)*uBounds.zw;
          float lamp = texture2D(uSpill,uv).r;
          outgoingLight += vec3(.62,.37,.16)*lamp*lamp*uNightSpill*film*(.12+.88*grazing)
            * (1.-smoothstep(14.,32.,length(view)));
        }
      }
      #include <opaque_fragment>`);
  };
}

// A single repeat spans the two lanes and both pavements. Mesh UVs follow
// distance along each street, keeping tyre wear parallel through bends.
export function avenueSurface(wetness:{value:number}){
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=512;
  const ctx=canvas.getContext('2d')!,pixels=ctx.createImageData(512,512),random=rng(9081);
  for(let y=0;y<512;y++){
    const offset=Math.abs((y+.5)/512-.5)*17;
    const walk=offset>6.24;
    const wear=Math.min(Math.abs(offset-1.76),Math.abs(offset-3.41));
    for(let x=0;x<512;x++){
      const grain=(random()-.5)*(walk?10:31);
      const base=walk?246:offset>5.58?187:231-19*Math.exp(-wear*wear*9);
      const value=base+grain+3*Math.sin(y*.24+Math.cos(x*Math.PI/256));
      const i=4*(y*512+x);
      pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=value;
      pixels.data[i+3]=255;
    }
  }
  ctx.putImageData(pixels,0,0);
  for(const side of [-1,1]){
    ctx.save();ctx.translate(0,256);ctx.scale(1,side);
    ctx.fillStyle='#b6b6b6';
    for(let i=0;i<16;i++)ctx.fillRect(i*32,179,1.35,10);
    for(let i=0;i<8;i++)ctx.fillRect(i*64,189,1.2,67);
    ctx.fillRect(0,222,512,1.15);
    ctx.fillStyle='#747474';ctx.fillRect(150,165,25,12);
    ctx.fillStyle='#d4d4d4';
    for(let j=0;j<7;j++)ctx.fillRect(152+j*3.3,166,1.4,10);
    ctx.restore();
  }
  // Neutral texel for markings and junction details.
  ctx.fillStyle='#fff';ctx.fillRect(0,254,5,4);
  const material=surfaceMaterial(canvas);
  material.map!.wrapS=THREE.RepeatWrapping;
  material.side=THREE.DoubleSide;material.vertexColors=true;material.depthWrite=false;
  lightBicycleRoute(material);
  roadWeather(material,wetness);
  return material;

}

function repeatingStrip(canvas: HTMLCanvasElement, length: number, width: number, period: number) {
  const material = surfaceMaterial(canvas);
  lightBicycleRoute(material);
  material.map!.wrapS = THREE.RepeatWrapping;
  material.map!.repeat.x = length / period;
  const geometry = new THREE.PlaneGeometry(length, width);
  geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  return mesh;
}
