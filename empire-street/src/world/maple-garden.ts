import { ROAD } from '../config/road';
import { KITE_ENTRANCE } from '../config/kites';
import { DOCK } from '../config/boating';
import { STUDIO } from '../config/sunprint';
import type { GardenPaving } from '../gfx/garden-paving';
import { flowerDrift, grasses } from '../gfx/garden-planting';
import { Builder } from '../gfx/builder';

export const gardenBay = { left: 65, right: 75, front: ROAD.far - .15, back: 21.6 };
export const gardenGates = [0, 26, 61, KITE_ENTRANCE, DOCK.x, STUDIO.x - 4.25];
export const gardenClearances: [number, number][] = [
  ...gardenGates.map(x => [x - 1.8, x + 1.8] as [number, number]),
  [gardenBay.left - .6, gardenBay.right + .6],
];

export function buildGardenAccess(b: Builder, paving: GardenPaving) {
  // The front pavement links the three shop doors. The rear walk and green cycle strip
  // run behind their back walls, with connections through the gaps between lots.
  paving.rect(35.5, 27.25, 73, 1.62);
  // Both ends curve into the pavers. The cycle surfacing and its paint run below
  // their top face, so the pedestrian crossings continue across at every spur.
  const centre = (x: number) => {
    const t = Math.min(1, Math.max(0, Math.min(x, 71-x) / 6));
    return 27.25 + 1.75 * t*t*(3-2*t);
  };
  function ribbon(half: number, base: number, color: number) {
    const left: [number, number][] = [], right: [number, number][] = [];
    for (let x=0; x<=71; x++) {
      const slope=(centre(x+.05)-centre(x-.05))/.1, n=half/Math.hypot(1,slope);
      left.push([x-slope*n,centre(x)+n]); right.push([x+slope*n,centre(x)-n]);
    }
    b.slab([...left,...right.reverse()],.014,color,0,base,0);
  }
  ribbon(.80,-.111,0xbdab8c);
  ribbon(.65,-.089,0x568980);

  // The end spurs are shared brick landings with clipped corners. Both routes
  // meet at grade, with the turning space contained inside the two path ends.
  for (const [x,dir] of [[0,1],[70,-1]]) {
    const landing: [number,number][] = [[-1.0,26.65],[1.36,26.65],[1.85,27.15],[1.85,28.02],
      [1.26,28.56],[.72,29.20],[-.70,29.20],[-1.0,28.62]];
    paving.polygon(landing.map(([dx,z])=>[x+dir*dx,z]));
    // The planted corner follows the turn from the marked lane into the landing.
    b.push(x+dir*3.35,-.133,30.06,dir*.16);
    const bed: [number,number][] = [[-1.42,-.03],[-1.08,-.26],[.42,-.43],[1.34,-.18],
      [1.19,.10],[.59,.35],[-.64,.32],[-1.32,.18]];
    b.slab(bed,.052,0xc59d76,0,0,0);
    b.slab(bed.map(([px,pz])=>[px*.91,pz*.72]),.045,0x735c46,0,.046,0);
    b.push(-.45,.052,0,0,.78); flowerDrift(b,0,0,false,32); b.pop();
    b.push(.43,.051,-.03,.5,.75); flowerDrift(b,0,0,true,46); b.pop(); b.pop();
  }
  // The outside corner of the western crossing has a crescent bed of daisies and grass.
  // Its pointed end returns to the edge of the footway, clear of the cycle turning space.
  b.push(-3.35,-.128,29.24,-.12);
  const crescent: [number,number][] = [[-1.74,-.08],[-1.16,-.32],[-.25,-.46],[.66,-.39],
    [1.46,-.22],[1.79,-.03],[1.23,.04],[.58,.22],[-.20,.37],[-.98,.32],[-1.53,.16]];
  b.slab(crescent,.058,0xb99c74,0,0,0);
  b.slab(crescent.map(([x,z])=>[x*.93,z*.74]),.039,0x826543,0,.051,0);
  b.push(-.7,.033,.01,.15,.85); grasses(b,0,0,29); b.pop();
  b.push(.07,.045,-.05,0,.79); flowerDrift(b,0,0,false,31); b.pop();
  b.push(.81,.046,-.12,-.33,.60); flowerDrift(b,0,0,true,12); b.pop(); b.pop();
  // Clay headers cross the painted lane at the pedestrian right of way.
  for (const x of [9,26,38,55]) for (const dir of [-1,1]) {
    for (let j=0; j<5; j++)
      b.box(.24,.012,.247,j%3===0?0xb78366:0xcb9a77,x+dir*.82,-.069,29+(j-2)*.267);
    for (const z of [28.71,29.04,29.37])
      b.slab([[0,-.105],[0,.105],[-dir*.24,0]],.005,0xeee4c9,x+dir*1.34,-.069,z);
  }
  // Repeat a small bicycle stencil on the lane, including both curved approaches.
  for (const x of [4.15,32.6,66.85]) {
    const rot=-Math.atan2(centre(x+.4)-centre(x-.4),.8);
    b.push(x,-.067,centre(x),rot);
    for (const dx of [-.30,.30]) b.torus(.155,.025,0xffefd2,dx,.004,0,{rx:-Math.PI/2,seg:12,rings:4});
    const strokes=[[-.30,0,-.10,-.19],[-.10,-.19,0,0],[0,0,-.30,0],[0,0,.19,-.22],[.19,-.22,.30,0],[-.10,-.19,.19,-.22]];
    for (const [ax,az,bx,bz] of strokes)
      b.box(Math.hypot(bx-ax,bz-az),.006,.041,0xffefd2,(ax+bx)/2,.003,(az+bz)/2,{ry:Math.atan2(az-bz,bx-ax)});
    b.pop();
  }
  for (const x of [6.2,15,20.2,30,35,44,49.6,59,63.5]) b.box(.62,.006,.055,0xe8e5cf,x,-.069,centre(x));
  for (const x of gardenGates) paving.rect(x, 21.5, 1.54, 11.5);
  const bay = gardenBay, width = bay.right - bay.left, x = (bay.right + bay.left) / 2;
  b.box(width, .055, bay.back - bay.front, 0x596565, x, .002, (bay.back + bay.front) / 2);
  // Paired rubber marks curve into the centre bay and fade before the crossing.
  for (const offset of [-0.7, 0.7]) for (let i = 0; i < 6; i++) {
    const turn = (i + 0.5) * 0.13;
    const radius = 4 + offset;
    b.box(0.13, 0.009, radius * 0.12, i < 3 ? 0x545f60 : 0x515d5e,
      x + 4 - Math.cos(turn) * radius, 0.061, 16.85 - Math.sin(turn) * radius, { ry: -turn });
  }
  // Footway crossing over the driveway; leave the turn and both sides of each car clear.
  for (let dx = -4.4; dx < 5; dx += .88) b.box(.46, .012, 1.55, 0xe2ddc5, x + dx, .064, 14.35);
  for (const dx of [-4.65, -1.55, 1.55, 4.65]) b.box(.09, .012, 4.8, 0xe2ddc5, x+dx, .064, 19);
  for (const dx of [-3.1, 0, 3.1]) b.box(1.45, .13, .22, 0xc0ae81, x+dx, .065, 21.35);
  paving.rect(x, 24.4, 1.48, 5.6);
}
