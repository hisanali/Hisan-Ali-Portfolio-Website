import {signMesh} from '../gfx/labels';
import {serviceElevation} from '../gfx/service-elevation';
import {leaseFront} from '../gfx/lease-front';
import { depotWall } from '../gfx/northgate';
import { factoryWall } from '../gfx/cogwell';
import { apartmentLights, NightBuilder, nightLens } from '../gfx/night';
import * as THREE from 'three';
import type { BusinessDef } from '../config/types';
import { SKYLINE } from '../config/airfield';
import { Builder, MAT, shade } from '../gfx/builder';
import { itemGeometry } from '../gfx/items';
import { dressForm } from '../gfx/shop-windows';
import { flowerBox } from '../gfx/flower-boxes';
import { mapleStorefront } from '../gfx/maple-storefronts';
import { CinemaProgramme } from '../gfx/starlight';
import { voltWall } from '../gfx/volt-house';
import { fashionWindow } from '../gfx/retail-shelves';
import { atelierWall, type FashionWindow } from '../gfx/thread-co';
import { fuelPylon, roadMartWall } from '../gfx/turbo-fuel';
import { washPlantWall, washPylon } from '../gfx/sparkle-bay';
import { lobbyWall, luggageCart } from '../gfx/gilded-key';
import { trainingWall } from '../gfx/iron-tide';
import { marketEntrance } from '../gfx/fresh-basket';
import { shopCanopy } from '../gfx/shop-canopies';
import { pavementSign } from '../gfx/pavement-signs';
import { SIGN_ASPECT, shopSign, cornerMark } from '../gfx/shop-signs';
import { bin, fence, menuBoard, plant } from '../gfx/models';
import { bistroSet, cornerPlant, facade, roofTerrace, framedArt, wallShelf, type FacadeStyle, rng, planter, sideWindow, wallClock } from '../gfx/decor';
import { shopSurfaces, type FloorStyle, type WallRun, type WallStyle } from '../gfx/surfaces';
import { storefrontCoping, storefrontPalette, storefrontPier } from '../gfx/storefront-walls';
import { glazedWindow, windowGlass, windowWidth, WINDOW_HEAD, WINDOW_SILL } from '../gfx/shop-windows';
import type { AABB } from './nav';
import { FAR_FRONT } from './street';

// The building itself: floor, cut-away walls, doorway, sign and fixed decor. Built in
// site-local coordinates and rebuilt whenever the business is bought or expanded.

export interface Shell {
  group: THREE.Group;
  /** Local-space collision boxes. */
  obstacles: AABB[];
  width: number;
  /** Where its lamps hang, and the colours its walls and floor throw back. */
  look?: { lamps: { x: number; y: number; z: number; k: number }[]; wall: number; floor: number };
  fashionDisplay?: FashionWindow;
  cinemaProgramme?: CinemaProgramme;
}

/** How the floors above each district's shops are built, and the colours they come in. */
const FACADES: Record<string, { style: FacadeStyle[]; colors: number[]; trim: number }> = {
  '': { style: ['stucco', 'brick', 'stucco', 'classic'], colors: [0xf3dcc0, 0xe9c9a8, 0xf6e7c8, 0xdfe6d2, 0xf2d4cc], trim: 0xfbf6ec },
  commercial: { style: ['brick', 'stucco', 'brick'], colors: [0xf0d6b4, 0xe3d2c4, 0xf4e2bc], trim: 0xf7f1e4 },
  downtown: { style: ['modern', 'modern', 'stucco'], colors: [0xd6dde6, 0xc9d4e0, 0xe6e2da], trim: 0xf4f6f8 },
  luxury: { style: ['classic'], colors: [0xf4efe6, 0xefe6d6, 0xf1e8ea], trim: 0xfffcf5 },
  industrial: { style: ['industrial'], colors: [0xb9c0c8, 0xa9b3bd, 0xc4b8a8], trim: 0xe2e6ea },
  financial: { style: ['modern', 'classic'], colors: [0xdde3ea, 0xece6da], trim: 0xf8f8f6 },
};

/** Each business's floor, the finish on its back wall above the panelling, and what hangs there. */
const INTERIOR: Record<string, { floor: FloorStyle; wall: WallStyle; deco: ('jars' | 'bottles' | 'plants' | 'books' | 'art')[] }> = {
  burger: { floor: 'checker', wall: 'tiles', deco: ['art', 'bottles'] },
  coffee: { floor: 'plank', wall: 'brick', deco: ['jars', 'plants'] },
  pizza: { floor: 'tile', wall: 'brick', deco: ['bottles', 'plants'] },
  bakery: { floor: 'plank', wall: 'tiles', deco: ['jars', 'art'] },
  supermarket: { floor: 'market', wall: 'market', deco: [] },
  icecream: { floor: 'parlour', wall: 'parlour', deco: [] },
  carwash: { floor: 'tile', wall: 'tiles', deco: [] },
  petrol: { floor: 'tile', wall: 'tiles', deco: [] },
  fashion: { floor: 'terrazzo', wall: 'stripes', deco: [] },
  electronics: { floor: 'tile', wall: 'plain', deco: [] },
  cinema: { floor: 'auditorium', wall: 'plain', deco: [] },
  gym: { floor: 'training', wall: 'plain', deco: [] },
  furniture: { floor: 'plank', wall: 'brick', deco: ['books', 'plants'] },
  hotel: { floor: 'hotel', wall: 'plain', deco: [] },
  factory: { floor: 'works', wall: 'brick', deco: [] },
  warehouse: { floor: 'depot', wall: 'plain', deco: [] },
  mall: { floor: 'terrazzo', wall: 'plain', deco: ['plants', 'art'] },
  airport: { floor: 'terrazzo', wall: 'plain', deco: [] },
  noodles: { floor: 'noodle', wall: 'plain', deco: [] },
  arcade: { floor: 'arcade', wall: 'plain', deco: [] },
  boba: { floor: 'teahouse', wall: 'plain', deco: [] },
};

/** Businesses with café tables out on the pavement. */
const CAFE = new Set(['hotel', 'gym']);

/** A number from a string, to pick the same style for a business every time. */
export function hash(s: string): number {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function ranges(total: [number, number], cuts: [number, number][]): [number, number][] {
  const out: [number, number][] = [];
  let cur = total[0];
  for (const [a, b] of [...cuts].sort((p, q) => p[0] - q[0])) {
    if (a > cur) out.push([cur, a]);
    cur = Math.max(cur, b);
  }
  if (cur < total[1]) out.push([cur, total[1]]);
  return out;
}

/** The open yard west of the building where cars are served: paving, lanes, fences and a roadside sign. */
export function buildForecourt(b: Builder, def: BusinessDef, D: number, owned: boolean, t: BusinessDef['theme'], obstacles: AABB[]) {
  const sh = def.shell;
  const F = sh.forecourt!;
  const lanes = sh.lanes ?? [];
  b.box(F + 0.3, 0.12, D + 0.56, 0x6f7886, -F / 2 - 0.15, -0.135, -D / 2);
  b.box(F, 0.1, D, 0x99a2af, -F / 2, -0.1, -D / 2);
  for (const lx of lanes) {
    // The lane carries on out the back to the service road.
    b.box(2.5, 0.012, D + 1.8, 0x7b8492, lx, 0, -D / 2 - 0.9);
    for (const z of [-1.2, -3.4]) {
      b.box(0.14, 0.006, 0.8, 0xf4d35e, lx - 0.22, 0.014, z, { ry: -0.5 });
      b.box(0.14, 0.006, 0.8, 0xf4d35e, lx + 0.22, 0.014, z, { ry: 0.5 });
    }
    for (const x of [lx - 1.25, lx + 1.25]) b.box(0.08, 0.006, D - 0.4, 0xf4f1e6, x, 0.014, -D / 2);
  }
  // fences: all down the west side, and along the back except where the lanes leave
  fence(b.push(-F, 0, -D / 2, Math.PI / 2), D, 0xf2efe6); b.pop();
  for (const [a, c] of ranges([-F, 0], lanes.map((lx) => [lx - 1.4, lx + 1.4] as [number, number]))) {
    if (c - a < 0.4) continue;
    fence(b.push((a + c) / 2, 0, -D), c - a, 0xf2efe6); b.pop();
    obstacles.push({ x0: a, x1: c, z0: -D - .16, z1: -D + .05 });
  }
  obstacles.push({ x0: -F - 0.3, x1: -F, z0: -D, z1: 0 });
  if (!owned) {
    fence(b.push(-F / 2, 0, 0.12), F, 0xf2efe6); b.pop();
    obstacles.push({ x0: -F, x1: 0, z0: -0.3, z1: 0 });
    return;
  }
  // roadside price totem between the lanes
  const tx = lanes.length > 1 ? (lanes[0] + lanes[1]) / 2 : -F + 0.8;
  obstacles.push({ x0: tx - 0.3, x1: tx + 0.3, z0: -0.9, z1: -0.3 });
  if (def.id === 'petrol') fuelPylon(b, tx, t);
  else washPylon(b, tx);
}

function entryReveal(b: Builder, door: [number, number], height: number, trim: number) {
  const [left, right] = door;
  for (const x of [left - 0.10, right + 0.10]) {
    b.box(0.16, height - 0.10, 0.27, shade(trim, -0.25), x, 0, -0.47);
    b.box(0.105, height - 0.10, 0.06, shade(trim, 0.28), x, 0, -0.62);
  }
  b.box(right - left + 0.36, 0.10, 0.27, trim, (left + right) / 2, height - 0.1, -0.47);
  b.box(right - left, 0.035, 0.24, 0xcab99d, (left + right) / 2, 0.012, 0.035);
}

function streetBadge(group:THREE.Group,b:Builder,def:BusinessDef,t:BusinessDef['theme'],far:boolean){
  const x=def.shell.w-.26;
  const iron=0x334046;
  b.box(.105,far?.92:1.86,.115,iron,x,far?2.42:1.48,-.08);
  b.box(.095,.08,1.79,iron,x,3.28,.745);
  for(const z of [.79,1.28])b.cyl(.019,.019,.31,0xc19962,x,3,z,{seg:6});
  const badge=cornerMark(def.id,t.signBg,t.signFg);
  badge.position.set(x,2.57,1.035);
  group.add(badge);
}

/**
 * `lamp` says where a light in the shop's frame shines in the world. It is given for a shop that
 * stands on its own lot, whose building around these rooms is made elsewhere: the shell then
 * leaves out its own upper floors, rear elevation, roof sign and corner badge.
 */
export function buildShell(def: BusinessDef, expanded: boolean, owned: boolean, theme = def.theme, lamp?: (x: number, z: number) => [number, number, number]): Shell {
  if (def.side === 'south') return buildFarShell(def, owned, theme, lamp);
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
  if(!lamp&&!def.departures&&!sh.forecourt)streetBadge(group,b,def,t,false);

  const finish = owned ? storefrontPalette(def.id, t) : undefined;
  const runs: WallRun[] = [];
  // Stand proud of the structural face, behind window frames and sill projections.
  const facing = 0.014;
  function coping(x: number, y: number, z: number, w: number, d: number, height: number) {
    if (finish) storefrontCoping(b, x, y, z, w, d, finish);
    else b.box(w, height, d, t.wallTrim, x, y, z);
  }

  const market = owned && def.id === 'supermarket';
  const petrol = owned && def.id === 'petrol';
  const wash = owned && def.id === 'carwash';
  const warehouse = owned && def.id === 'warehouse';
  const factory = owned && def.id === 'factory';
  const hotel = owned && def.id === 'hotel';
  const airport = owned && !!def.departures;
  const gym = owned && def.id === 'gym';
  const cinema = owned && def.id === 'cinema';
  let cinemaProgramme: CinemaProgramme | undefined;
  const electronics = owned && def.id === 'electronics';
  const fashion = owned && def.id === 'fashion';
  let fashionDisplay: FashionWindow | undefined;
  const parlour = owned && def.id === 'icecream';
  const inside = INTERIOR[def.id] ?? { floor: 'checker', wall: 'plain', deco: [] };
  b.box(W + .6, .15, D + .6, shade(t.floorA, -.25), W / 2, -.18, -D / 2);

  // back wall
  if (airport) {
    // Duty-free and check-in share the lounge's long window wall onto the runway.
    const { windowStart: start, windowEnd: end, windowSill: sill, windowHead: head } = SKYLINE;
    const span = end - start, z = -D-WALL_T/2;
    b.box(start+WALL_T, BACK_H+.04, WALL_T, t.wall, (start-WALL_T)/2, -.04, z);
    const gx=def.departures!.door[0];
    for(const [a,c] of [[start,gx-.83],[gx+.83,end]]) b.box(c-a,sill+.04,WALL_T,t.wall,(a+c)/2,-.04,z);
    b.box(span, BACK_H-head, WALL_T, t.wall, start+span/2, head, z);
    b.box(W+WALL_T-end, BACK_H+.04, WALL_T, t.wall, (W+WALL_T+end)/2, -.04, z);
  } else b.box(W + WALL_T * 2, BACK_H + .04, WALL_T, t.wall, W / 2, -.04, -D - WALL_T / 2);
  b.box(W + WALL_T * 2 + 0.1, 0.22, WALL_T + 0.1, t.wallTrim, W / 2, BACK_H, -D - WALL_T / 2);
  const rearWallRuns=airport ? ranges([0,W], [[def.departures!.door[0]-.83,def.departures!.door[0]+.83]]) : [[0,W]];
  for(const [a,c] of rearWallRuns) {
    b.box(c-a, .5, .06, t.wallTrim, (a+c)/2, 0, -D+.03);
    if (airport) continue;
    b.box(c-a, .1, .05, shade(t.wall,-.1), (a+c)/2, 1.6, -D+.03);
    b.box(c-a, .06, .07, shade(t.wallTrim,-.08), (a+c)/2, 1.1, -D+.04);
    for(let x=a+.55;x<c-.3;x+=1.1)b.box(.05,.6,.06,shade(t.wall,-.09),x,.5,-D+.035);
  }
  // the floors above, facing the street (not at the beach or the airport, where the view behind matters)
  const fac = lamp ? undefined : FACADES[def.district ?? ''];
  const rearDepth = lamp ? 0 : fac && !def.departures ? 3.2 : def.district === 'beach' && owned ? 3 : 0;
  if (rearDepth) {
    // Carry the full upper storey or terrace down to the service alley, including its end faces.
    const width = W + WALL_T * 2, rear = -D - WALL_T - rearDepth;
    const center = rear + rearDepth / 2, body = shade(t.wall, -.13);
    b.box(width, BACK_H + .17, rearDepth, body, W / 2, -.17, center);
    b.box(width + .12, .32, rearDepth + .10, shade(body, -.17), W / 2, -.17, center);
    for (const x of [0, W]) b.box(.3, BACK_H - .18, .09, shade(body, .07), x, .15, rear - .035);
    obstacles.push({ x0: -WALL_T - .06, x1: W + WALL_T + .06, z0: rear - .05, z1: -D - WALL_T });
  }
  const exteriorLights=new Builder();
  if(!airport&&!lamp){
    const z=-D-WALL_T-rearDepth;
    serviceElevation(b.push(0,0,z),exteriorLights.push(0,0,z),W,BACK_H,hash(def.id),t.accent,true);
    b.pop();exteriorLights.pop();
  }
  if (fac && !def.departures) {
    const k = hash(def.id);
    const tall = 2 + (k % 3) * 1.1 + (W > 24 ? 1.2 : 0);
    const panes = apartmentLights.map(() => new Builder());
    facade(b.push(W / 2, BACK_H, -D - WALL_T), W + WALL_T * 2 + 0.2, tall + 1.4, rearDepth,
      fac.colors[k % fac.colors.length], fac.trim, k, fac.style[k % fac.style.length], panes);
    b.pop();
    const z=-D-WALL_T-rearDepth;
    serviceElevation(b.push(0,BACK_H,z),exteriorLights.push(0,BACK_H,z),W,tall+1.4,k,t.accent,false);
    b.pop();exteriorLights.pop();
    panes.forEach((pane, i) => {
      if (pane.empty) return;
      const windows = pane.mesh(apartmentLights[i], false);
      windows.name = 'apartment-windows';
      windows.position.set(W / 2, BACK_H, -D - WALL_T);
      group.add(windows);
    });
  } else if (def.district === 'beach' && owned && !lamp) {
    // at the beach, a roof terrace instead, low enough to keep the sea in view
    roofTerrace(b.push(W / 2, BACK_H, -D - WALL_T), W + WALL_T * 2, rearDepth, t.accent, hash(def.id));
    b.pop();
  }
  obstacles.push({ x0: -WALL_T, x1: W + WALL_T, z0: -D - WALL_T, z1: -D });
  if(!exteriorLights.empty)group.add(exteriorLights.mesh(nightLens,false));
  // striped awning under the roofline
  if (airport || market || parlour || wash || petrol || fashion || electronics || cinema || gym || hotel || factory || warehouse) {
    b.box(W, 0.12, 0.36, t.wallTrim, W / 2, 3.12, -D + 0.135);
    b.box(W - 0.05, 0.035, 0.045, 0xcaa275, W / 2, 3.11, -D + 0.317);
  } else {
    const stripes = Math.round(W);
    for (let i = 0; i < stripes; i++) {
      if (sh.screen && (i + .5)*W/stripes > sh.screen[0]-.7 && (i+.5)*W/stripes < sh.screen[1]+.7) continue;
      b.box(W / stripes, 0.08, 0.66, i % 2 ? 0xfffaf0 : t.accent, (i + 0.5) * (W / stripes), 3.02, -D + 0.3, { rx: 0.38 });
    }
  }

  // side walls
  const westWindows = owned ? (sh.westWindows ?? []) : [];
  const westDoor: [number, number][] = owned && sh.westDoor ? [sh.westDoor] : [];
  const glazing = new Builder();
  const opening = windowWidth(finish?.finish ?? 'simple');
  function wallPiece(x: number, a: number, c: number, bottom: number, top: number) {
    if (a >= c) return;
    const foot = bottom === 0 ? -.04 : bottom;
    b.box(WALL_T, top - foot, c - a, t.wall, x, foot, (a + c) / 2);
    if (finish) {
      const left = x - WALL_T / 2 - facing,
        right = x + WALL_T / 2 + facing;
      runs.push(
        { from: [left, a], to: [left, c], bottom, height: top },
        { from: [right, c], to: [right, a], bottom, height: top },
      );
    }
  }
  function sideSection(x: number, a: number, c: number, east: boolean) {
    // Keep a jamb at the building ends and beside every door and service hatch.
    const start = a + (a === -D ? 0.6 : 0.5),
      end = c - (c === 0 ? 0.6 : 0.5);
    const count = Math.max(0, Math.floor((end - start - 1.2) / 3.2));
    let edge = a;
    for (let i = 0; i < count; i++) {
      const z = start + ((end - start) * (i + 0.5)) / count;
      if (!owned) {
        sideWindow(b.push(x, 0.78, z), 1.5, 0.8, WALL_T, t.wallTrim);
        b.pop();
        continue;
      }
      const left = z - opening / 2,
        right = z + opening / 2;
      wallPiece(x, edge, left, 0, SIDE_H);
      wallPiece(x, left, right, 0, WINDOW_SILL);
      wallPiece(x, left, right, WINDOW_HEAD, SIDE_H);
      const angle = east ? Math.PI / 2 : -Math.PI / 2;
      b.push(x, WINDOW_SILL, z, angle);
      glazing.push(x, WINDOW_SILL, z, angle);
      glazedWindow(b, glazing, opening, WALL_T, finish?.frame ?? t.wallTrim, finish, c === 0 && i === count - 1);
      glazing.pop();
      b.pop();
      edge = right;
    }
    wallPiece(x, edge, c, 0, SIDE_H);
    coping(x, SIDE_H, (a + c) / 2, WALL_T + 0.08, c - a, 0.12);
  }
  for (const [a, c] of ranges([-D, 0], [...westWindows, ...westDoor])) sideSection(-WALL_T / 2, a, c, false);
  for (const [a, c] of westWindows) wallPiece(-WALL_T / 2, a, c, 0, 0.9);
  for (const [a, c] of ranges([-D, 0], westDoor)) obstacles.push({ x0: -WALL_T, x1: 0, z0: a, z1: c });
  for (const [a, c] of westDoor) {
    for (const z of [a - 0.1, c + 0.1]) b.box(0.34, 2.5, 0.24, t.wallTrim, -WALL_T / 2, 0, z, { r: 0.05 });
    b.box(0.36, 0.24, c - a + 0.5, t.wallTrim, -WALL_T / 2, 2.4, (a + c) / 2, { r: 0.06 });
    b.box(0.9, 0.02, c - a - 0.3, t.accent, -0.2, 0.005, (a + c) / 2, { r: 0.008 });
  }
  if (sh.forecourt) buildForecourt(b, def, D, owned, t, obstacles);
  sideSection(W + WALL_T / 2, -D, 0, true);
  obstacles.push({ x0: W, x1: W + WALL_T, z0: -D, z1: 0 });
  // corner pillars
  for (const x of [-WALL_T / 2, W + WALL_T / 2]) {
    if (finish) {
      storefrontPier(b, x, -D - WALL_T / 2, BACK_H + 0.2, finish);
      storefrontPier(b, x, -WALL_T / 2, SIDE_H + 0.3, finish);
      continue;
    }
    b.box(0.44, BACK_H + 0.2, 0.44, t.wallTrim, x, 0, -D - WALL_T / 2, { r: 0.05 });
    b.box(0.44, SIDE_H + 0.3, 0.44, t.wallTrim, x, 0, -WALL_T / 2, { r: 0.05 });
  }

  // Only the doorway opens at pavement level. The same low wall becomes the sill
  // below a service counter when the player builds it.
  for (const [a, c] of ranges([0, W], owned ? [sh.door] : [])) {
    b.box(c - a, FRONT_H, WALL_T, t.wall, (a + c) / 2, 0, -WALL_T / 2);
    coping((a + c) / 2, FRONT_H, -WALL_T / 2, c - a, WALL_T + 0.1, 0.1);
    if (finish) runs.push(
      { from: [a, facing], to: [c, facing], height: FRONT_H },
      { from: [c, -WALL_T - facing], to: [a, -WALL_T - facing], height: FRONT_H },
    );
    obstacles.push({ x0: a, x1: c, z0: -WALL_T, z1: 0 });
  }
  const glow = new Builder();
  const bulbs = new NightBuilder();
  if (owned) {
    for (const [a, c] of ranges([0, W], [sh.door, ...(sh.frontWindows ?? [])])) {
      if (c - a <= 1.0) continue;
      flowerBox(b.push((a + c) / 2, FRONT_H + 0.1, -WALL_T / 2), c - a - 0.5, rng(hash(def.id) + Math.round(a)), def.id);
      b.pop();
    }

    if (def.id === 'bakery') {
      b.push(2.6, 0.85, -0.46);
      b.box(2.15, 0.10, 0.68, 0x965d3e, 0, 0, 0, { rx: 0.16 });
      for (const [i, kind] of (['bread', 'croissant', 'donut'] as const).entries())
        b.custom(itemGeometry(kind), null, (i - 1) * 0.64, 0.14, 0, { sx: 1.25, sy: 1.25, sz: 1.25 });
      b.pop();
    }
    entryReveal(b, sh.door, 2.63, t.wallTrim);
    // doorway arch and welcome mat
    const [d0, d1] = sh.door;
    // (each pillar laps 2 cm past the wall's end and stands proud of both faces, so no face is shared)
    b.box(0.26, 2.7, 0.34, t.wallTrim, d0 - 0.11, 0, -WALL_T / 2, { r: 0.05 });
    b.box(0.26, 2.7, 0.34, t.wallTrim, d1 + 0.11, 0, -WALL_T / 2, { r: 0.05 });
    b.box(d1 - d0 + 0.6, 0.185, 0.36, t.wallTrim, (d0 + d1) / 2, 2.6, -WALL_T / 2, { r: 0.033 });
    b.box(d1 - d0 - 0.3, 0.02, 0.9, t.accent, (d0 + d1) / 2, 0.005, -0.6, { r: 0.008 });
    obstacles.push({ x0: d0 - 0.24, x1: d0, z0: -WALL_T, z1: 0 }, { x0: d1, x1: d1 + 0.24, z0: -WALL_T, z1: 0 });

    const entrance = (d0 + d1) / 2;
    glow.box(0.8, 0.04, 0.12, 0xffdda6, entrance, 2.56, -WALL_T / 2 + 0.1);
    bulbs.fixture(entrance, 2.56, -WALL_T / 2 + 0.12, 0.46, 0xffd99a, 4.6, 0.56);

    // decor
    if (market) {
      marketEntrance(b, t);
      obstacles.push({ x0: 7.96, x1: 8.64, z0: 0.01, z1: 0.52 });
    } else if (warehouse) {
      depotWall(b, D);
      obstacles.push({x0: 15.37, x1: 19.34, z0: -D, z1: -D + 0.85});
    } else if (factory) {
      factoryWall(b,D);
    } else if (hotel) {
      lobbyWall(b, D);
      luggageCart(b.push(3.46, 0, -0.74, -0.10)); b.pop();
      obstacles.push({ x0: 2.80, x1: 4.12, z0: -1.15, z1: -0.33 });
    } else if (gym) {
      trainingWall(b, D);
    } else if (cinema) {
      cinemaProgramme = new CinemaProgramme();
      cinemaProgramme.position.set(4.65, 1.87, -D + 0.13);
      cinemaProgramme.scale.y = 0.82;
      group.add(cinemaProgramme);
    } else if (electronics) {
      voltWall(b, D);
    } else if (fashion) {
      atelierWall(b, D);
      dressForm(b.push(5.72, 0.48, -0.76, 0.16, 1.95));
      b.pop();
      fashionDisplay = fashionWindow();
      b.box(2.16, 0.46, 0.79, 0x725040, 4.52, 0, -0.91, { r: 0.035 });
      fashionDisplay.position.set(4.52, 0.45, -0.91);
      group.add(fashionDisplay);
      obstacles.push({ x0: 3.40, x1: 5.64, z0: -1.33, z1: -0.49 });
    } else if (petrol) {
      roadMartWall(b, D, t);
    } else if (wash) {
      washPlantWall(b, D);
    } else if (!parlour && !airport) {
      menuBoard(b.push(sh.w * 0.32, 1.85, -D + 0.08), t, 2.4); b.pop();
      menuBoard(b.push(sh.w * 0.68, 1.85, -D + 0.08), t, 2.4); b.pop();
    }
    // shelves and pictures in the back corners, above the machines; plants on the floor there
    const spots: [number, number][] = [[0.45, sh.w * 0.32 - 1.35], [sh.w * 0.68 + 1.35, sh.w - 0.45]];
    spots.forEach(([a, c], i) => {
      const kind = inside.deco[i];
      if (!kind || c - a < 0.9) return;
      const w = Math.min(2.2, c - a);
      const x = i === 0 ? a + w / 2 : c - w / 2;
      if (kind === 'art') {
        const n = w > 1.7 ? 2 : 1;
        for (let k = 0; k < n; k++) { framedArt(b.push(x - w / 2 + (w / n) * (k + 0.5), 1.95, -D + 0.05), Math.min(0.9, w / n - 0.2), 0.75, t.wallTrim, hash(def.id) + i * 3 + k); b.pop(); }
      } else {
        wallShelf(b.push(x, 2.1, -D + 0.02), w, 0x8a5c36, hash(def.id) + i, kind); b.pop();
        wallShelf(b.push(x, 2.55, -D + 0.02), w * 0.8, 0x8a5c36, hash(def.id) + i + 9, kind === 'plants' ? 'jars' : 'plants'); b.pop();
      }
    });
    const pads = def.stations.flatMap((st) => [[st.x, st.z], ...(st.unlock ? [st.unlock.pad] : [])] as [number, number][]);
    for (const [px, pz] of [[0.6, -D + 0.6], [sh.w - 0.6, -D + 0.6], [0.6, -0.9]] as [number, number][]) {
      if (pads.some(([x, z]) => Math.hypot(x - px, z - pz) < 1.9)) continue;
      if (px < 1 && (sh.westDoor || sh.forecourt || def.driveway)) continue;
      cornerPlant(b.push(px, 0, pz), shade(t.wallTrim, 0.15), hash(def.id) + Math.round(pz));
      b.pop();
      obstacles.push({ x0: px - 0.3, x1: px + 0.3, z0: pz - 0.3, z1: pz + 0.3 });
    }
    if (!airport && !market && !parlour && !petrol && !fashion && !electronics && !cinema && !gym && !hotel && !factory && !warehouse && sh.w * 0.36 - 2.4 > 0.9) { wallClock(b.push(sh.w * 0.5, 2.3, -D + 0.06), t.wallTrim); b.pop(); }
    // outside the door: a planter either side, and a chalkboard on the pavement, wherever they
    // are clear of the street windows and hatches
    const front = def.stations.filter((st) => st.type === 'service' && st.z > -0.6).map((st) => st.x);
    const patios = def.stations.filter(st => st.type === 'table' && st.model === 'patio');
    const clear = (x: number, r: number) => x > 0.4 && x < W - 0.4
      && !patios.some(st => Math.abs(st.x - x) < 1.34 + r)
      && !front.some((fx) => Math.abs(fx - x) < r + 1.3)
      && !(sh.frontWindows ?? []).some(([a, c]) => x > a - r - 0.3 && x < c + r + 0.3);
    const pots: number[] = [d1 + 0.75].filter((x) => clear(x, 0.35));
    // (small, and flush against the wall, so walking in and out of the door is never snagged)
    for (const x of pots) {
      planter(b.push(x, 0, 0.3, 0, 0.72), shade(t.wallTrim, -0.05), hash(def.id) + Math.round(x * 10)); b.pop();
      obstacles.push({ x0: x - 0.24, x1: x + 0.24, z0: 0, z1: 0.54 });
    }
    // a canopy over the door
    if (!airport) shopCanopy(b, bulbs, def.id, entrance, d1 - d0 + 0.7, t);
    if (airport) {
      for (const side of [-1,1]) obstacles.push({ x0: entrance+side*2.38-.11, x1: entrance+side*2.38+.11, z0:0, z1:.24 });
      obstacles.push({ x0:35.79, x1:36.57, z0:-13.11, z1:-12.47 });
    }
    // café tables on the pavement outside the places that sell food and drink
    if (CAFE.has(def.id)) {
      for (const x of [d0 - 2.7, d1 + 3.4, d0 - 4.6]) {
        if (!clear(x, 0.9)) continue;
        // tucked against the shop front, so the pavement in front stays clear to walk along
        bistroSet(b.push(x, 0, 0.42), shade(t.accent, -0.1), t.accent2, Math.round(x));
        b.pop();
        obstacles.push({ x0: x - 0.8, x1: x + 0.8, z0: 0, z1: 0.72 });
      }
    }
    const ax = d1 + 1.9;
    if (!airport && clear(ax, 0.35)) {
      group.add(pavementSign(b, def, t, ax));
      obstacles.push({ x0: ax - 0.34, x1: ax + 0.34, z0: 0, z1: 0.56 });
    }
    plant(b.push(W - 0.6, 0, -0.75)); b.pop();
    obstacles.push({ x0: W - 0.9, x1: W - 0.3, z0: -1.05, z1: -0.45 });
    bin(b.push(d1 + 0.75, 0, -0.7), t.accent); b.pop();
    obstacles.push({ x0: d1 + 0.5, x1: d1 + 1.0, z0: -0.95, z1: -0.45 });
    if (expanded) {
      plant(b.push(sh.w + 0.2, 0, -D + 0.7), 1.15); b.pop();
      obstacles.push({ x0: sh.w - 0.15, x1: sh.w + 0.55, z0: -D + 0.35, z1: -D + 1.05 });
      menuBoard(b.push(sh.w + sh.expand!.w / 2, 1.85, -D + 0.08), t, 3); b.pop();
      // wall art strip in the new wing
      for (let i = 0; i < 3; i++) b.box(0.9, 0.9, 0.05, [t.accent, t.accent2, 0x57c785][i], sh.w + 1.6 + i * 2.2, 0.6, -D + 0.065, { r: 0.05 });
    }
    // Shielded downlights mount flush to the back wall and wash the equipment below.
    for (let x = 1.4; x < W - 0.45; x += 3.4) {
      if (sh.screen && x > sh.screen[0] - 0.6 && x < sh.screen[1] + 0.6) continue;
      const z = -D + 0.065, y = airport ? SKYLINE.windowHead + .04 : 2.73;
      b.box(0.27, 0.23, 0.12, 0x525c5c, x, y, z, { r: 0.025 });
      b.box(0.34, 0.13, 0.24, 0x636e6e, x, y+.09, z + 0.085, { r: 0.025 });
      b.box(0.25, 0.020, 0.12, 0xe2d8bd, x, y+.075, z + 0.10);
      bulbs.tube(x, y+.070, z + 0.10, 0.23, 0.009, 0.095, 0xffe6ba);
      bulbs.fixture(x, y+.065, z + 0.11, 0.19, 0xffdeb1, 7.0, 0.56);
    }
  } else {
    // Removed automatically when ownership rebuilds the shell.
    group.name = "lease-preview";
    leaseFront(b,glazing,bulbs,def,W);
    b.box(3.2, 2.2, 0.1, 0x9aa4b0, (sh.door[0] + sh.door[1]) / 2, 0, -D + 0.06);
    for (let i = 0; i < 6; i++) b.box(3.2, 0.05, 0.12, 0x7f8894, (sh.door[0] + sh.door[1]) / 2, 0.3 + i * 0.34, -D + 0.07);
  }

  group.add(b.mesh());
  if (!glazing.empty) {
    const glass = glazing.mesh(windowGlass, false);
    glass.name = 'shop-window-glass';
    group.add(glass);
  }
  group.add(shopSurfaces(W, D, sh.w, airport ? 0 : BACK_H, !owned && (inside.floor === 'market' || inside.floor === 'parlour' || inside.floor === 'training' || inside.floor === 'hotel' || inside.floor === 'works') ? 'tile' : inside.floor,
    !owned && (inside.wall === 'market' || inside.wall === 'parlour') ? 'plain' : inside.wall, t, hash(def.id),
    finish ? { palette: finish, runs, height: SIDE_H } : undefined));
  if (!glow.empty) group.add(glow.mesh(MAT.glow, false));
  if (!bulbs.empty) {
    const fixtures = lamp ? bulbs.build(...lamp(def.lotX, 0)) : bulbs.build(def.lotX);
    fixtures.name = 'shop-fixtures';
    group.add(fixtures);
  }

  if (lamp) return { group, obstacles, width: W, fashionDisplay, cinemaProgramme };
  const signW = Math.min(8.2, sh.w * 0.71);
  const supports = new Builder();
  for (const side of [-1, 1]) {
    supports.box(0.13, 1.13, 0.16, 0x53545a, sh.w / 2 + side * signW * 0.29, BACK_H - 0.1, -D - 0.12);
  }

  const subtitle = owned ? def.kind : 'For sale';
  const sign = shopSign(def.id, t.sign, subtitle,
    t.signBg, t.signFg, signW, signW/SIGN_ASPECT, owned || !!def.departures);
  sign.position.set(sh.w / 2, BACK_H + 1.04, -D + 0.06);
  const posts=supports.mesh();
  posts.position.copy(sign.position).multiplyScalar(-1);
  sign.add(posts);
  group.add(sign);

  return { group, obstacles, width: W, fashionDisplay, cinemaProgramme };
}

/**
 * A shop across the road, in its own frame (front wall at z 0 facing the road, rooms at
 * negative z). The camera looks at it from behind, so the walls are built the other way
 * round: the wall nearest the camera (the back) is low, and the shopfront on the road is
 * glass between slim piers under a fascia that carries the name, facing into the shop and
 * up at the camera. Nothing hangs out over the pavement, where it would hide the player.
 */
function buildFarShell(def: BusinessDef, owned: boolean, t: BusinessDef['theme'], lamp?: (x: number, z: number) => [number, number, number]): Shell {
  const sh = def.shell;
  const W = sh.w, D = sh.d;
  const group = new THREE.Group();
  const obstacles: AABB[] = [];
  const b = new Builder();
  const glazing = new Builder();
  const glow = new Builder();
  const bulbs = new NightBuilder();
  // The fascia stays low enough that the camera, looking over it, still sees someone on the far pavement.
  const WALL_T = 0.3, LOW = 0.72, SIDE_H = 1.8, SILL = 0.72, FASCIA = 2.36, TOP = 2.86;
  const inside = INTERIOR[def.id] ?? { floor: 'checker', wall: 'plain', deco: [] };
  const [d0, d1] = sh.door;
  b.box(W + .6, .15, D + .6, shade(t.floorA, -.25), W / 2, -.18, -D / 2);

  // the back wall, nearest the camera: low, with flowers along the top once the shop is open
  b.box(W + WALL_T * 2, LOW + .04, WALL_T, t.wall, W / 2, -.04, -D - WALL_T / 2);
  b.box(W + WALL_T * 2 + 0.1, 0.1, WALL_T + 0.1, t.wallTrim, W / 2, LOW, -D - WALL_T / 2);
  obstacles.push({ x0: -WALL_T, x1: W + WALL_T, z0: -D - WALL_T, z1: -D });
  if (owned && def.id === 'arcade') {
    for (let x = .7; x < W-.3; x += .78) {
      b.box(.52,.06,.22,0xa9a6b1,x,LOW+.11,-D-WALL_T/2);
      b.box(.32,.026,.16,0x45445c,x,LOW+.17,-D-WALL_T/2);
    }
  } else if (owned) {
    flowerBox(b.push(W / 2, LOW + 0.1, -D - WALL_T / 2), W - 1.2, rng(hash(def.id) + 5), def.id);
    b.pop();
  }

  // side walls, as tall as the near side's
  for (const x of [-WALL_T / 2, W + WALL_T / 2]) {
    b.box(WALL_T, SIDE_H + .04, D, t.wall, x, -.04, -D / 2);
    b.box(WALL_T + 0.08, 0.12, D, t.wallTrim, x, SIDE_H, -D / 2);
    // (piers lap past both faces of the walls they meet, so no face is shared)
    b.box(0.44, SIDE_H + 0.3, 0.44, t.wallTrim, x, 0, -D - WALL_T / 2, { r: 0.05 });
    b.box(0.44, TOP + 0.12, 0.44, t.wallTrim, x, 0, -WALL_T / 2, { r: 0.05 });
  }
  obstacles.push({ x0: -WALL_T, x1: 0, z0: -D, z1: 0 }, { x0: W, x1: W + WALL_T, z0: -D, z1: 0 });

  // The shopfront: a low wall, glass above it, piers at the door, and the fascia over all.
  const openings: [number, number][] = owned ? [sh.door, ...(sh.frontWindows ?? [])] : [];
  for (const [a, c] of ranges([0, W], openings)) {
    b.box(c - a, SILL, WALL_T, t.wall, (a + c) / 2, 0, -WALL_T / 2);
    b.box(c - a - 0.02, 0.08, WALL_T + 0.08, t.wallTrim, (a + c) / 2, SILL, -WALL_T / 2);
    obstacles.push({ x0: a, x1: c, z0: -WALL_T, z1: 0 });
    // mullions every couple of metres, and the glass between them
    const n = Math.max(1, Math.round((c - a) / 2.2));
    for (let i = 0; i < n; i++) {
      const x0 = a + ((c - a) * i) / n, x1 = a + ((c - a) * (i + 1)) / n;
      glazing.box(x1 - x0 - 0.1, FASCIA - SILL - 0.1, 0.03, 0xd6ecf2, (x0 + x1) / 2, SILL + 0.08, -WALL_T / 2);
      if (i > 0) b.box(0.07, FASCIA - SILL - 0.08, 0.12, t.wallTrim, x0, SILL + 0.08, -WALL_T / 2);
    }
  }
  for (const [a, c] of owned ? sh.frontWindows ?? [] : []) {
    // a service window: the counter sill, with the glass lifted clear above it
    b.box(c - a, 0.98, WALL_T, t.wall, (a + c) / 2, 0, -WALL_T / 2);
    glazing.box(c - a - 0.1, FASCIA - 2.1, 0.03, 0xd6ecf2, (a + c) / 2, 2.06, -WALL_T / 2);
  }
  b.box(W + 0.2, TOP - FASCIA, WALL_T + 0.12, t.wallTrim, W / 2, FASCIA, -WALL_T / 2);
  b.box(W + 0.26, 0.06, WALL_T + 0.08, shade(t.wallTrim, -0.18), W / 2, TOP, -WALL_T / 2 - 0.02);
  mapleStorefront(b, bulbs, def.id, W, D, owned);
  if(!lamp)streetBadge(group,b,def,t,true);
  // Fit-out displays behind closed glazing. Purchasing replaces these with the working shop.
  if(!owned){
    const noodle=def.id==='noodles',arcade=def.id==='arcade';
    const frame=noodle?0x71362a:arcade?0x2d2646:0x315950;
    const count=Math.max(2,Math.floor(W/3.3));
    const title=signMesh(t.sign.toUpperCase(),t.signBg,t.signFg,Math.min(5.8,W*.54),.73);
    title.position.set(W/2,3.15,.245);
    group.add(title);
    b.box(W+.18,.21,.5,frame,W/2,2.61,-.04);
    b.box(W+.12,.064,.44,0xe4b879,W/2,2.81,-.074);
    for(let i=0;i<count;i++){
      const x=(i+.5)*W/count, w=W/count-.17;
      const colour=i%2?t.accent:t.wallTrim;
      b.box(w,1.54,.09,0x293a41,x,.81,-.53);
      b.box(w+.16,.76,.083,frame,x,.012,.05);
      for(let j=0;j<12;j++)b.box(.058,.68,.054,0x936343,x+w*((j+.5)/12-.5),.048,.1);
      b.box(w+.14,.098,.32,0xffdfae,x,.74,.091,{r:.032});
      b.box(w+.11,.041,.078,0xc1864b,x,.712,.186);
      for(const side of [-1,1]){
        const post=x+side*w*.5;
        b.box(.167,2.33,.234,frame,post,0,.062,{r:.035});
        for(const y of [.16,2.19])b.box(.206,.077,.259,0xd9a96d,post,y,.065,{r:.019});
        const lamp=x+side*w*.36;
        b.cyl(.015,.015,.27,frame,lamp,1.99,.29);
        if(noodle){
          glow.sphere(.157,0xff6333,lamp,1.86,.29,{sy:1.47,seg:10});
          for(const y of [1.63,2.04])b.cyl(.099,.099,.05,0x3a2723,lamp,y,.29);
          for(let k=-1;k<=1;k++)b.torus(.157,.008,0xa0391f,lamp,1.86+k*.06,.29,{rx:1.57,seg:10,rings:4});
        }else if(arcade){
          glow.box(.05,1.48,.06,side>0?0x68eeee:0xfc7298,post,.82,.168);
        }else glow.sphere(.113,0xffdcac,lamp,1.98,.29);
      }
      if(i%2===0){
        const board=signMesh(noodle?'RAMEN':arcade?'ARCADE':'MILK TEA','#193c3e','#ffe6ad',1.21,.39);
        board.position.set(x,1.62,.058);
        group.add(board);
      }
      b.box(w,.12,.36,0xa47346,x,.86,-.36);
      b.box(w,.05,.33,0xe8c990,x,2.25,-.36);
      for(let j=-2;j<=2;j++){
        const px=x+j*w*.165;
        if(def.id==='boba'){
          b.cyl(.146,.111,.36,j%2?0xeab681:0xd48c80,px,.99,-.34);
          b.cyl(.15,.15,.043,0xfff2d8,px,1.35,-.34);
          b.cyl(.018,.018,.19,colour,px,1.39,-.34);
        }else if(def.id==='arcade'){
          for(let k=0;k<3;k++)if((j+k+i)%3!==0)
            glow.box(.21,.21,.06,k%2?0xe894cf:0x76e6df,px,1.12+.27*k,-.4);
        }else{
          b.cyl(.185,.09,.15,0xd38a49,px,.99,-.33);
          b.sphere(.134,0xf3cb81,px,1.139,-.33,{sy:.49,seg:7});
        }
      }
      glow.box(w*.67,.035,.055,0xffdb96,x,2.19,-.28);
      for(let j=0;j<7;j++)b.box(w/7,.075,.64,j%2?0xffe3b0:colour,x+w*(j-3)/7,2.32,.28,{rx:.24});
    }
  }
  if (owned) {
    entryReveal(b, sh.door, FASCIA - 0.02, t.wallTrim);
    for (const x of [d0 - 0.11, d1 + 0.11]) b.box(0.26, FASCIA - 0.02, 0.36, t.wallTrim, x, 0, -WALL_T / 2, { r: 0.04 });
    obstacles.push({ x0: d0 - 0.24, x1: d0, z0: -WALL_T, z1: 0 }, { x0: d1, x1: d1 + 0.24, z0: -WALL_T, z1: 0 });
    b.box(d1 - d0 - 0.3, 0.02, 0.9, t.accent, (d0 + d1) / 2, 0.005, -0.75, { r: 0.008 });
    // planters either side of the door, tight to the glass
    for (const x of [d0 - 0.75, d1 + 0.75]) {
      if (x < 0.5 || x > W - 0.5 || (sh.frontWindows ?? []).some(([a, c]) => x > a - 0.6 && x < c + 0.6)) continue;
      planter(b.push(x, 0, 0.3, 0, 0.72), shade(t.wallTrim, -0.05), hash(def.id) + Math.round(x * 10)); b.pop();
      obstacles.push({ x0: x - 0.24, x1: x + 0.24, z0: 0, z1: 0.54 });
    }
    const entrance = (d0 + d1) / 2;
    glow.box(0.8, 0.04, 0.12, 0xffdda6, entrance, FASCIA - 0.082, -WALL_T - 0.08);
    bulbs.fixture(entrance, FASCIA - 0.06, -WALL_T - 0.1, 0.46, 0xffd99a, 4.6, 0.56);
    // corner plants on the camera side, where no station stands
    const spots = def.stations.flatMap((st) => [[st.x, st.z], ...(st.unlock ? [st.unlock.pad] : [])] as [number, number][]);
    for (const [px, pz] of [[0.6, -D + 0.6], [W - 0.6, -D + 0.6]] as [number, number][]) {
      if (spots.some(([x, z]) => Math.hypot(x - px, z - pz) < 1.9)) continue;
      cornerPlant(b.push(px, 0, pz), shade(t.wallTrim, 0.15), hash(def.id) + Math.round(pz));
      b.pop();
      obstacles.push({ x0: px - 0.3, x1: px + 0.3, z0: pz - 0.3, z1: pz + 0.3 });
    }
  }

  group.add(b.mesh());
  const glass = glazing.mesh(windowGlass, false);
  glass.name = 'shop-window-glass';
  group.add(glass);
  group.add(shopSurfaces(W, D, sh.w, 0, owned ? inside.floor : 'tile', 'plain', t, hash(def.id)));
  if (!glow.empty) group.add(glow.mesh(MAT.glow, false));
  if (!bulbs.empty) {
    const fixtures = lamp ? bulbs.build(...lamp(def.lotX, 0)) : bulbs.build(def.lotX + W, FAR_FRONT, Math.PI);
    fixtures.name = 'shop-fixtures';
    group.add(fixtures);
  }
  if (lamp) return { group, obstacles, width: W };
  // The name on the fascia, facing into the shop so the camera reads it over the roofline.
  const signW = Math.min(4.8, W * 0.58);
  const sign = shopSign(def.id, t.sign, owned ? def.kind : 'For sale',
    t.signBg, t.signFg, signW, signW/SIGN_ASPECT, owned);
  sign.position.set(W / 2, 2.43, -0.63);
  sign.rotation.y = Math.PI;
  group.add(sign);
  return { group, obstacles, width: W };
}
