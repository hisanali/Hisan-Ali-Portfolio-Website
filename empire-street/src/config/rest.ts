import { COAST_OFFSET } from './coast';
import { flats, gardens } from './east';
import { wheel } from './wheel';
import { summit,tram,peakY } from './ridge';
import { SKYLINE } from './airfield';
import { HOME } from './home';
import { picnicMat } from './picnic';
import { STUDIO, STUDIO_MARKS } from './sunprint';

export interface RestSpot {
  id: string;
  group: string;
  kind: 'gondola' | 'fishing' | 'cruise' | 'lake' | 'loft' | 'penthouse' | 'beach' | 'picnic' | 'bed' | 'toilet' | 'portrait' | 'terrace' | 'living' | 'dining' | 'ridge' | 'wheel';
  label: string;
  /** The height of the seat above `y`, and whether it is one to lie back in. */
  seat?: number; recline?: boolean;
  x: number;
  y: number;
  z: number;
  rot: number;
  exitX: number;
  exitZ: number;
}

/** Seat heights above the floor in the valley's house, by what the seat is for, and in the bus and the train. */
export const HOUSE_SEATS: Partial<Record<string, number>> = { living: 0.475, dining: 0.503 };
export const COACH_SEATS = { bus: 0.41, train: 0.47 };

export const beachBenches = [272, 273.8, 275.6];
export const beachBenchZ = -21.5-COAST_OFFSET;
export const beachSeats: RestSpot[] = beachBenches.flatMap((x, i) =>
  [-1, 1].map((side) => ({
    id: 'beach-' + i + '-' + (side < 0 ? 'left' : 'right'),
    group: 'bench-' + i,
    kind: 'beach',
    label: 'Sit by the sea',
    x: x + side * 0.4,
    y: 0,
    z: beachBenchZ,
    rot: Math.PI,
    exitX: x + side * 0.4,
    exitZ: beachBenchZ + 0.85,
  })),
);
export const picnicSeats: RestSpot[] = [-1, 1].map(side => ({
  id: side < 0 ? 'picnic-left' : 'picnic-right', group: 'shore-picnic', kind: 'picnic',
  label: 'Sit for a picnic', x: picnicMat.x + side*.60, y: 0, z: picnicMat.z + .13,
  rot: Math.PI + side * .91,
  exitX: picnicMat.x + side * .55, exitZ: picnicMat.z + 1.28,
}));
export const bedX = -24.2,
  bedPillowZ = HOME.hz0 + 0.57;
export const bedSpots: RestSpot[] = [-1, 1].map((side) => ({
  id: side < 0 ? 'bed-left' : 'bed-right',
  group: 'double-bed',
  kind: 'bed',
  label: 'Lie down',
  x: bedX + side * 0.45,
  y: HOME.storey + 0.66,
  z: bedPillowZ + 1.57,
  rot: 0,
  exitX: bedX + side * 0.48,
  exitZ: -9.93,
}));
export const toiletSpot: RestSpot = {
  id: 'home-toilet',
  group: 'toilet',
  kind: 'toilet',
  label: 'Sit on the toilet',
  x: HOME.hx1 - 0.8,
  y: HOME.storey + 0.12,
  z: -8.35,
  rot: -Math.PI / 2,
  exitX: HOME.hx1 - 1.78,
  exitZ: -8.35,
};
export const portraitSpots: RestSpot[] = STUDIO_MARKS.map((dx, i) => ({
  id: 'sunprint-' + i, group: 'sunprint', kind: 'portrait', label: 'Pose for postcard',
  x: STUDIO.x + dx, z: STUDIO.z, y: 0, rot: -.11 * dx,
  exitX: STUDIO.x + dx, exitZ: STUDIO.z + 1.15,
}));
export const terraceSeats: RestSpot[] = SKYLINE.seats.map((offset, index) => ({
  id: 'skyline-seat-' + index, group: 'skyline-deck', kind: 'terrace', label: 'Sit by the runway',
  x: SKYLINE.terrace.x + offset, z: SKYLINE.terrace.z, y: .055, rot: Math.PI,
  exitX: SKYLINE.terrace.x + offset, exitZ: SKYLINE.terrace.z + 1.15,
}));
export const sofaSeats: RestSpot[] = [-1, 1].map(side => ({
  id: side < 0 ? 'sofa-left' : 'sofa-right', group: 'sofa', kind: 'living', label: 'Watch TV',
  x: -24.5 + side*.55, y: .09, z: -9.39, rot: Math.PI + side*.14,
  exitX: -24.5 + side*.58, exitZ: -8.16,
}));
export const dinnerSeats: RestSpot[] = [-1, 1].flatMap(row => [-1, 1].map((side): RestSpot => ({
  id: 'dinner-' + row + '-' + side, group: 'dinner', kind: 'dining', label: 'Have dinner',
  x: -18 + side*.45, y: .075, z: -7.6 + row*.78, rot: row > 0 ? Math.PI : 0,
  exitX: -18 + side*.45, exitZ: -7.6 + row*1.62,
})));
export const ridgeSeats: RestSpot[] = [-1,1].map(side => ({
  id: side < 0 ? 'ridge-left' : 'ridge-right', group: 'ridge', kind: 'ridge', label: 'Watch the lake',
  x: summit.x + side*.4, z: summit.z, y: summit.height+.045, rot: Math.PI,
  exitX: summit.x + side*.4, exitZ: summit.z+.96,
}));
for(const x of [-433,-419])for(const side of [-1,1])ridgeSeats.push({
  id:'peak-'+x+'-'+side,group:'peak-'+x,kind:'ridge',label:'Watch the city',
  x:x+side*.45,z:-222,y:peakY+.045,rot:Math.PI,exitX:x+side*.45,exitZ:-221
});
for(const x of [-442,-439])for(const side of [-1,1])ridgeSeats.push({
  id:'cafe-'+x+'-'+side,group:'cafe-'+x,kind:'ridge',label:'Sit at Sky Café',
  x,z:-220+side*1.2,y:peakY+.045,rot:side>0?Math.PI:0,exitX:x+1,exitZ:-220+side*1.2
});
for(const x of [-433,-419])ridgeSeats.push({
  id:'scope-'+Math.abs(x),group:'peak-scope-'+x,kind:'ridge',label:'Use telescope',
  x:x+1.9,z:-223.5,y:peakY+.045,rot:Math.PI,exitX:x+1.9,exitZ:-223
});
export const cabins: RestSpot[][] = Array.from({length:wheel.count},(_,i)=>[-1,1].map((side): RestSpot=>({
  id:'wheel-'+i+(side<0?'-left':'-right'),group:'wheel-'+i,kind:'wheel',label:'Ride Sunset Wheel',
  x:wheel.x+side*.45,y:0,z:wheel.z+1.44,rot:0,exitX:wheel.x+side*.65,exitZ:wheel.z+2.35,
})));
export const flatSeats:RestSpot[]=flats.flatMap(f=>[-1,1].map(side=>({
  id:f.id+'-seat-'+side,group:f.id,kind:f.id,label:'Sit on balcony',
  x:746+side*.54,z:98.5,y:f.y+.075,rot:0,exitX:746+side*.54,exitZ:97.47,
})));
export const lakeSeats:RestSpot[]=[-1,1].map(side=>({
  id:'willow-'+side,kind:'lake',group:'willow',label:'Sit by the lake',
  x:815+side*.4,y:-.12,z:-13.65,rot:Math.PI,exitX:815+side*.4,exitZ:-14.75
}));
gardens.forEach(([x,z],i)=>{
  for(const side of [-1,1]){
    const px=x-4+side*.39;
    lakeSeats.push({id:'garden-'+i+'-'+side,kind:'lake',group:'garden-'+i,label:'Sit in garden',
      x:px,y:-.12,z:z-3,rot:0,exitX:px,exitZ:z-1.92});
  }
});
export const cruiseSeats:RestSpot[]=[-1,1].map(side=>({
  id:side<0?'cruise-port':'cruise-starboard',kind:'cruise',group:'willow-launch',label:'Lake cruise',
  x:811+side*.39,y:-.12,z:-21.35,rot:Math.PI/2,exitX:811+side*.39,exitZ:-19.16
}));
export const fishingSeats:RestSpot[]=[-1,1].map(side=>({
  id:side<0?'angler-west':'angler-east',kind:'fishing',group:'willow-anglers',label:'Fish together',
  x:804+side*.95,y:-.12,z:-22.1,rot:Math.PI,exitX:804+side*.95,exitZ:-20.45
}));
export const gondolaSeats:RestSpot[]=[-1,1].map(side=>({
  id:'falls-seat-'+side,kind:'gondola',group:'falls-express',label:'Board cable car',
  x:tram.x+side*.46,y:tram.base,z:tram.z,rot:0,exitX:tram.x+side*.5,exitZ:tram.z-1.56
}));
export const sharedSpots = [...gondolaSeats,...fishingSeats,...cruiseSeats,...lakeSeats,...flatSeats,...cabins.flat(), ...ridgeSeats, ...sofaSeats, ...dinnerSeats, ...beachSeats, ...picnicSeats, ...bedSpots, toiletSpot, ...portraitSpots, ...terraceSeats];
export const restById = (id: unknown) => sharedSpots.find((spot) => spot.id === id);
export const onBeachSeat = (x: number, z: number) =>
  Math.abs(z - beachBenchZ) < 0.035 && beachSeats.some((seat) => Math.abs(seat.x - x) < 0.035);

export const restExit = (s: RestSpot) => ({ x: s.exitX, y: s.kind==='gondola'?s.y:s.kind==='fishing'||s.kind==='lake'||s.kind==='cruise'?-.12:s.kind==='loft'||s.kind==='penthouse'?s.y-.075:s.kind === 'ridge' ? s.y-.045 : s.kind === 'bed' || s.kind === 'toilet' ? HOME.storey : 0, z: s.exitZ });

export function canReachSpot(p: { x: number; y: number; z: number }, s: RestSpot) {
  if(s.kind==='gondola')return Math.abs(p.y-s.y)<.4 && Math.hypot(p.x-s.x,p.z-s.z)<2.45;
  if(s.kind==='fishing'||s.kind==='cruise'||s.kind==='lake'||s.kind==='loft'||s.kind==='penthouse')return Math.abs(p.y-s.y)<.35 && Math.hypot(p.x-s.x,p.z-s.z)<1.85;
  if (s.kind === 'wheel') return Math.abs(p.y)<.4 && Math.hypot(p.x-wheel.x,p.z-wheel.z-2)<2.25;
  if (s.kind === 'ridge') return Math.abs(p.y-s.y)<.35 && Math.hypot(p.x-s.x,p.z-s.z)<2.5;
  if (s.kind === 'living' || s.kind === 'dining')
    return Math.abs(p.y) < .35 && Math.hypot(p.x - s.x, p.z - s.z) < 2.05;
  if (s.kind === 'portrait') return Math.abs(p.y) < .48 && Math.hypot(p.x - s.x, p.z - s.z) < 2.85;
  if (s.kind === 'picnic') return Math.abs(p.y) < .48 && Math.hypot(p.x - s.x, p.z - s.z) < 2.65;
  if (s.kind === 'terrace' || s.kind === 'beach') return Math.abs(p.y) < 0.5 && Math.hypot(p.x - s.x, p.z - s.z) < 2.65;
  if (p.y < HOME.storey - 0.24 || p.y > HOME.storey + 0.9) return false;
  if (s.kind === 'bed' && p.x >= -22.31) return false;
  if (s.kind === 'toilet' && (p.x <= -16.02 || p.z < -9.56)) return false;
  return Math.hypot(p.x - s.x, p.z - s.z) < (s.kind === 'bed' ? 2.24 : 1.5);
}

export function closestSpot(spots: readonly RestSpot[], x: number, z: number, taken: (s: RestSpot) => boolean) {
  let closest: RestSpot | undefined,
    distance = Infinity;
  for (const s of spots) {
    const d = (x - s.x) ** 2 + (z - s.z) ** 2;
    if (d < distance && !taken(s)) {
      closest = s;
      distance = d;
    }
  }
  return closest;
}
