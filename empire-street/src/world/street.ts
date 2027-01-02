import {ridgeInn} from '../gfx/ridge-inn';
import {airfieldBuildings} from '../gfx/airport-architecture';
import {southLinks} from '../config/southside';
import {sakura} from "./sakura";
import { SEAFRONT, COAST_OFFSET } from '../config/coast';
import {skyLife} from './sky-life';
import {cityBlock} from '../gfx/city-block';
import {drift} from '../gfx/understory';
import {shopfront} from './north-highway';
import { eastDistrict } from './east';
import { ridgeHeight, ridgeSlope } from '../config/ridge';
import { highlands } from './highlands';
import { westEdge } from '../config/ridge';
import { sweepGlass } from '../gfx/wipers';
import { setCarSignals } from '../gfx/night';
import { buildRidge } from './ridge';
import { apronLandscape, airfieldWindsock, runwayMarkings, taxiways } from '../gfx/airport-route';
import { AIRLINER, securityFootprints, SKYLINE } from '../config/airfield';
import { picnicPickup } from '../gfx/beach-picnic';
import { picnicShelf } from '../config/picnic';
import { ROAD } from '../config/road';
import { GardenPaving } from '../gfx/garden-paving';
import { blocksMove, boxBody, meshBody, type Body } from './vehicle-contact';
import { BeachLife, beachFurnitureObstacles } from './beach-life';
import { GardenLawn, lawnObstacles } from './garden-lawn';
import { ParkingVisit } from './parking-visitors';
import { NightBuilder, nightLens, vehicleLamps } from '../gfx/night';
import * as THREE from 'three';
import { BUSINESSES, FUTURE_LOTS } from '../config/businesses';
import { Builder, disposeObject, MAT } from '../gfx/builder';
import { airportShuttle, busShelter, streetStops } from '../gfx/bus-shelters';
import { newspaperBox } from '../gfx/newspaper-boxes';
import { bikeRack } from '../gfx/bicycles';
import { lightBicycleRoute } from '../gfx/bicycle';
import { beachGround } from '../gfx/beach-ground';
import { swimWaterMaterial } from '../gfx/swim-water';
import { pavedStrip, roadSurface } from '../gfx/surfaces';
import { signMesh } from '../gfx/labels';
import * as M from '../gfx/models';
import * as D from '../gfx/decor';
import { buildFountainGarden, gardenWater, GARDEN_X } from './fountain-garden';
import { gardenFurnitureObstacles, gardenLife, seatedInGarden, swingAngle } from './garden-life';
import { buildGardenAccess, gardenBay, gardenClearances, gardenGates } from './maple-garden';
import { beachBenches, beachBenchZ } from '../config/rest';
import {
  ALLEY_BACK, ALLEY_FRONT, BEACH_ACCESSES, BEACH_LANE, BEACH_SWIM, BEACH_TURN, SHORE,
  beachCourt, beachLaneWidth, beachRampLights, dryBeach, shorelineDepth,
} from './beach';
import { HOME } from '../config/home';
import type { Stage } from '../gfx/stage';
import type { AABB } from './nav';

// The neighbourhood around the shops: road, sidewalks, trees, parked cars, backdrop
// buildings and ambient traffic. Static geometry is merged into a few meshes; the far
// east end of the street is built lazily when the player first walks toward it.

export const SIDEWALK_Z = ROAD.near;
/** Where the front walls of the shops across the road stand: the inner edge of the far pavement. */
export const FAR_FRONT = 15.9;
// West of the drive-through the home occupies part of the alley strip. Use the
// centre of the remaining asphalt so the whole car clears the garden fence.
export const DRIVE_EXIT_Z = (ALLEY_BACK + HOME.z0) / 2;

/** Tyres follow the dropped kerb and descend onto the service road behind the shops. */
export function vehicleGround(z: number) {
  const street = THREE.MathUtils.smoothstep(z, ROAD.near - .18, ROAD.near + .32) * (1 - THREE.MathUtils.smoothstep(z, ROAD.far - .32, ROAD.far + .06));
  const alley = 1 - THREE.MathUtils.smoothstep(z, -15.4, -13.0);
  return -0.12 * Math.max(street, alley);
}

// Apply the world-space grade after yaw, including on interpolated guest positions.
export function placeRoadCar(mesh: THREE.Object3D, x:number, z:number, yaw:number) {
  mesh.position.set(x, ridgeHeight(x) + (x < westEdge+20 ? -.03 : vehicleGround(z)), z);
  mesh.rotation.set(0, yaw, x < -79 ? ridgeSlope(x) : 0, 'ZXY');
}

export const WORLD_X0 = westEdge;

export interface GateDef {
  district: string;
  /** Where the arch stands. */
  x: number;
  /** Where the pavement is closed off until the district opens. */
  wall: number;
  sign: string; bg: string; fg: string; post: number;
  /** Said once, when the district opens. */
  opened: string;
}

/** District gates along the street, west to east. */
export const GATES: GateDef[] = [
  { district: 'commercial', x: 81, wall: 77, sign: 'COMMERCIAL STREET', bg: '#f2a65a', fg: '#3a2a05', post: 0xf2a65a,
    opened: 'Commercial Street is open! Walk east past the bakery' },
  { district: 'downtown', x: 153.6, wall: 150, sign: 'DOWNTOWN', bg: '#4c8df6', fg: '#ffffff', post: 0x4c8df6,
    opened: 'Downtown is open! Walk east past the car wash' },
  { district: 'beach', x: 236.6, wall: 233, sign: 'BEACHFRONT', bg: '#29b6c9', fg: '#ffffff', post: 0x29b6c9,
    opened: 'The Beachfront is open! Walk east past the electronics store' },
  { district: 'luxury', x: 293.6, wall: 290, sign: 'LUXURY DISTRICT', bg: '#a36bf2', fg: '#ffffff', post: 0xa36bf2,
    opened: 'The Luxury District is open! Walk east past the gym' },
  { district: 'industrial', x: 354.6, wall: 351, sign: 'INDUSTRIAL ZONE', bg: '#7b8794', fg: '#ffffff', post: 0x7b8794,
    opened: 'The Industrial Zone is open! Walk east past the hotel' },
  { district: 'financial', x: 420.6, wall: 417, sign: 'FINANCIAL DISTRICT', bg: '#2fa66a', fg: '#ffffff', post: 0x2fa66a,
    opened: 'The Financial District is open! Walk east past the warehouse' },
  { district: 'international', x: 474.6, wall: 471, sign: 'INTERNATIONAL HUB', bg: '#e2507a', fg: '#ffffff', post: 0xe2507a,
    opened: 'The International Hub is open! Walk east past the mall' },
];
/** East end of the street once every gate has opened. */
export const WORLD_END = 900;
/** Where the Industrial Zone ends and the Financial District's square begins. */
const INDUSTRIAL_END = 413.9;
/** Where the Financial District ends and the International Hub's square begins. */
const FINANCIAL_END = 467.9;
/** How far the ground, the road and the park run east. */
const GROUND_END = 620;
/** Where the Luxury District's avenue ends and the Industrial Zone's square begins. */
const LUXURY_END = 347.9;
/** Where the beach behind the shops gives way to the Luxury District's avenue. */
const BEACH_END = SHORE.right;

/**
 * The Stock Exchange's pad on the pavement at the Financial District's gate: standing on it opens
 * the exchange, where the player can take the company public.
 */
export const EXCHANGE = { x: GATES[5].x + 3.4, z: 1.3, r: 0.85 };

/** How far east the player can walk when the first `open` gates are open. */
export function eastLimit(open: number): number {
  return open < GATES.length ? GATES[open].wall : WORLD_END;
}

const ASPHALT = 0x5b6170;
const PAVING = 0xd9d4c8;
const PAVING_D = 0xc7c1b3;
const GRASS = 0x8fd17a;
const GRASS_D = 0x7cc46a;
const SAND = 0xf0e2bd;
const SAND_D = 0xe4d3a6;
const SEA = 0x387e9b;
const MARBLE = 0xf4efe6;
const MARBLE_D = 0xe3dccf;
const GILT = 0xd9b24a;
const CONCRETE = 0xc9ccd1;
const CONCRETE_D = 0xb5b9bf;
const HAZARD = 0xf2c230;
const GRANITE = 0xd8dde2;
const GRANITE_D = 0xc3cad1;
const TERRAZZO = 0xf1e4e8;
const TERRAZZO_D = 0xe2cfd5;
const TARMAC = 0x737a87;

function medicalVan(){
  const mesh=M.vanMesh(0xd6422e,true);
  mesh.name='City ambulance';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const brakes=new THREE.MeshBasicMaterial({color:0x981d22});
  const rear=new Builder();
  for(const side of [-1,1])rear.box(.11,.32,.024,0xffffff,.817*side,.64,-2.18);
  mesh.add(rear.mesh(brakes,false));
  const lights=[-1,1].map(side=>{
    const panel=signMesh('AMBULANCE','#0c5261','#ffffff',1.36,.34);
    panel.position.set(side*.958,1.38,-.135);
    panel.rotation.y=side*Math.PI/2;
    mesh.add(panel);
    const color=side===1?0xff382e:0x328bff;
    const lens=new THREE.MeshBasicMaterial({color});
    const bar=new Builder();
    bar.box(.59,.16,.32,0xffffff,side*.36,2.14,.21,{r:.049});
    bar.box(.54,.14,.31,0xffffff,side*.445,2.055,-1.64,{r:.04});
    bar.box(.19,.078,.05,0xffffff,side*.29,.74,2.14);
    const halo=new NightBuilder();
    halo.halo(side*.39,2.22,.21,.98,color,.88);
    halo.halo(side*.47,2.13,-1.64,.79,color,.74);
    halo.pool(side*1.03,.25,1.48,color,{y:.024,strength:.22});
    const glow=halo.build();
    mesh.add(bar.mesh(lens,false),glow);
    // Pool and halo materials are shared across the city.
    const tint=glow.children.map(child=>{
      const attribute=(child as THREE.Mesh).geometry.getAttribute('color') as THREE.BufferAttribute;
      return {attribute,base:attribute.array.slice()};
    });
    return {side,lens,glow,tint};
  });
  return {mesh,update(time:number,night:number,range:number,stopping:boolean){
    brakes.color.set(stopping?0xff3826:0x981d22);
    const strength=THREE.MathUtils.smoothstep(night,.35,.88)*(1-THREE.MathUtils.smoothstep(range,35,65));
    const wave=reduced.matches?0:Math.sin(time*5.8);
    for(const {side,lens,glow,tint} of lights){
      const pulse=(1+wave*side)*.5;
      lens.color.set(side===1?0xff382e:0x328bff).multiplyScalar(.28+strength*(.42+1.6*pulse));
      glow.visible=strength>.01;
      if(glow.visible)for(const {attribute,base} of tint){
        for(let j=0;j<base.length;j++)attribute.array[j]=base[j]*strength*(.12+.88*pulse);
        attribute.needsUpdate=true;
      }
    }
  }};
}

interface Traffic { velocity:number; mesh: THREE.Mesh; x: number; speed: number; bounds: AABB }
interface RoadUser { x: number; z: number; passenger: boolean }

function carBounds(x: number, z: number): AABB {
  return { x0: x - 1.85, x1: x + 1.85, z0: z - .94, z1: z + .94 };
}

function yieldingLimit(x: number, user?: RoadUser) {
  if (!user || user.passenger || Math.abs(user.z - ROAD.westbound) > 1.55 || user.x > x) return -Infinity;
  return Math.min(x, user.x + 3.8);
}

/**
 * Stretches of the near pavement's kerb that street furniture keeps clear of: shop doors, street
 * windows and delivery hatches, forecourts and driveways, the home's gate and drive, the
 * pizzeria's scooter bay and every district gate.
 */
/** The shops on the near side of the road, which every street-side rule below is about. */
const NEAR = BUSINESSES.filter((b) => b.side !== 'south');
/** The lots across the road, from the west wall to the east wall, with a little room either side. */
export const FAR_LOTS: [number, number][] = BUSINESSES.filter((b) => b.side === 'south')
  .map((b) => [b.lotX - 0.6, b.lotX + b.shell.w + 0.6]);
/** Does [a, c] overlap a lot across the road, widened by `pad`? */
const onFarLot = (a: number, c: number, pad = 0) => FAR_LOTS.some(([x0, x1]) => c > x0 - pad && a < x1 + pad);


const inSouthLink=(x:number,margin=0)=>southLinks.some(a=>Math.abs(a-x)<3.3+margin);
const coastOpenings: [number,number][] = BEACH_ACCESSES.map(({x,halfWidth}) => {
  const lip = x === BEACH_LANE ? beachLaneWidth(ROAD.near) : halfWidth + .52;
  return [x-lip,x+lip];
});

const KERB_CLEAR: [number, number][] = (() => {
  const out: [number, number][] = gardenGates.map(x => [x - 1.8, x + 1.8]);
  for (const b of NEAR) {
    const sh = b.shell;
    out.push([b.lotX + sh.door[0] - 1.2, b.lotX + sh.door[1] + 1.2]);
    for (const st of b.stations) if (st.type === 'service' && st.z > -0.6) out.push([b.lotX + st.x - 2.8, b.lotX + st.x + 2.8]);
    for (const [a, c] of sh.frontWindows ?? []) out.push([b.lotX + a - 1.5, b.lotX + c + 1.5]);
    if (sh.forecourt) out.push([b.lotX - sh.forecourt - 1, b.lotX + 1]);
    if (b.driveway) out.push([b.lotX + b.driveway.x0 - 1, b.lotX + b.driveway.x1 + 1]);
  }
  out.push(...coastOpenings);
  out.push([HOME.gate[0] - 1, HOME.gate[1] + 1], [HOME.driveway.x0 - 0.5, HOME.driveway.x1 + 0.5], [40, 50.5]);
  for (const g of GATES) out.push([g.x - 5.5, g.x + 5.5]);
  return out;
})();
const kerbClear = (x: number, r: number) => !KERB_CLEAR.some(([a, c]) => x + r > a && x - r < c);
/** Where the zebra crossings are: in front of the first street's plaza and at every district gate. */
export const CROSSINGS = [...gardenGates, ...GATES.map((g) => g.x)];

type StreetSpan = [number, number];

const DRIVEWAYS: StreetSpan[] = [...coastOpenings, [HOME.driveway.x0, HOME.driveway.x1]];
const LOADING_BAYS: StreetSpan[] = [];
for (const site of NEAR) {
  if (site.driveway) DRIVEWAYS.push([site.lotX + site.driveway.x0, site.lotX + site.driveway.x1]);
  if (site.shell.forecourt) DRIVEWAYS.push([site.lotX - site.shell.forecourt, site.lotX]);
  for (const station of site.stations) {
    if (station.type !== 'service' || station.kind !== 'delivery') continue;
    const slots = station.carSlots!.map(([x]) => site.lotX + x);
    const half = station.vehicle === 'truck' ? 3.6 : station.vehicle === 'van' ? 2.4 : 1.2;
    // And room ahead to swing out into the lane: the nose of a lorry would catch whoever parks right in front.
    const swing = station.vehicle === 'truck' ? 4.2 : station.vehicle ? 3 : 0.8;
    LOADING_BAYS.push([Math.min(...slots) - half, Math.max(...slots) + half + swing]);
  }
}
const CROSSWALKS: StreetSpan[] = CROSSINGS.map(x => [x - 1.55, x + 1.55]);
const WALK_ACCESSES = [
  { x: (HOME.driveway.x0 + HOME.driveway.x1) / 2, halfWidth: (HOME.driveway.x1 - HOME.driveway.x0) / 2, name: 'Driveway' },
  ...BEACH_ACCESSES,
  ...CROSSINGS.map(x => ({ x, halfWidth: 1.55, name: 'Crosswalk' })),
];
const PARKING_CLEAR = [...CROSSWALKS, ...DRIVEWAYS, ...LOADING_BAYS];
const BAY_LENGTH = 6.2;
const bayCentre = (index: number) => -0.4 + index * BAY_LENGTH;
const HALF_BAY = .5 * BAY_LENGTH;
const canPark = (x: number) => !PARKING_CLEAR.some(([a, b]) => x + HALF_BAY > a - 0.3 && x - HALF_BAY < b + 0.3);

export const streetBays:number[]=[];
for(let i=-12;bayCentre(i)+HALF_BAY<GROUND_END;i++){
  if(canPark(bayCentre(i)))streetBays.push(bayCentre(i));
}

/** Level kerbs at crossings and vehicle entrances. The dropped section slopes down to the asphalt. */
function kerb(b: Builder, z: number, roadSide: number, openings: StreetSpan[]) {
  let from = -80;
  const solid = (a: number, end: number) => {
    if (end > a) b.box(end - a, 0.2, 0.3, 0xb9b3a6, (a + end) / 2, -0.2, z, { r: 0.04 });
  };
  for (const [a, end] of [...openings].sort((left, right) => left[0] - right[0])) {
    solid(from, a);
    const start = Math.max(a, from);
    if (end <= start) continue;
    // The pavement is level at the inside lip and the outside lip meets the road.
    const drop = 0.112, width = 0.3;
    b.box(end - start, 0.025, Math.hypot(width, drop), 0xc4beb1,
      (start + end) / 2, -drop / 2 - 0.025, z, { rx: roadSide * Math.atan2(drop, width) });
    from = end;
  }
  solid(from, GROUND_END);
}

export class Street {
  readonly streetSeats:{x:number;stop:boolean}[]=[];
  readonly northBlocks:{x:number;z:number;w:number;h:number}[]=[];
  readonly carTrees:AABB[]=[];
  private trunk(x:number,z:number) {
    this.carTrees.push({x0:x-.32,x1:x+.32,z0:z-.32,z1:z+.32});
  }
  readonly bikeRacks: {x:number;z:number}[]=[];
  obstacles: AABB[] = [];

  private roadVehicles: AABB[] = [];
  private serviceVehicles = new Map<THREE.Mesh, AABB>();
  private nearRoad: AABB[] = [];
  readonly lawn: GardenLawn;
  readonly gardenVisit: ParkingVisit;
  readonly bakeryVisit: ParkingVisit;
  raining=false;
  private birds:ReturnType<typeof skyLife>;
  private scenery:ReturnType<typeof highlands>;
  updateHighway?:ReturnType<typeof import('./north-highway').northHighway>;
  updateBay?:ReturnType<typeof import('./bay-traffic').bayTraffic>;
  private traffic: Traffic[] = [];
  private ambulance=medicalVan();
  private fountain = gardenWater();
  /** Where the westbound snowplough is: the traffic behind it queues instead of driving through. */
  private plough: number | null = null;

  private eastBuilt = false;
  private commercialBuilt = false;
  private downtownBuilt = false;
  private garden!: ReturnType<typeof gardenLife>;
  beachLife?: BeachLife;
  private beachBuilt = false;
  private luxuryBuilt = false;
  private industrialBuilt = false;
  private financialBuilt = false;
  private internationalBuilt = false;
  private windsock?: THREE.Group;
  private exchangeBuilt = false;
  /** How many gates are open, counting from the west. */
  private open = 0;
  private requires: string[] = [];
  private gateMesh: (THREE.Group | null)[] = GATES.map(() => null);
  private eastWall: AABB = { x0: GATES[0].wall, x1: GATES[0].wall + 3, z0: -134, z1: 214 };
  private yard: THREE.Object3D | null = null;

  /** The Stock Exchange's ticker board, and the line it shows. */
  private ticker: THREE.Mesh | null = null;
  private tickerLine = '';

  private signals: {x:number, lenses:THREE.Mesh[], stop:boolean}[]=[];
  private crossing: ReturnType<typeof sakura>;
  constructor(private stage: Stage, private playGardenNote: (frequency: number) => void, crossingSound:(phase:number,volume:number)=>void,
    private siren?:(volume:number,approaching:boolean)=>void) {
    this.gardenVisit = new ParkingVisit(stage.scene,true,70);
    this.bakeryVisit = new ParkingVisit(stage.scene,false,bayCentre(11));
    this.trackRoadVehicle(this.gardenVisit.car);
    this.trackRoadVehicle(this.bakeryVisit.car);
    const paving = new GardenPaving();
    this.lawn = new GardenLawn(stage.scene, paving);
    this.buildGround(paving);
    this.buildSea();
    stage.scene.add(paving.mesh(-.051));
    this.buildWest();
    buildRidge(stage.scene, this.obstacles,stage.roadWetness);
    this.birds=skyLife(stage.scene);
    this.scenery=highlands(stage.scene,this.obstacles,stage.roadWetness);
    this.buildBackdrop(-56, 60, 1);
    this.buildProps(-44, 46);
    stage.scene.add(this.fountain.mesh);
    this.buildCollision();
    eastDistrict(stage.scene,this.obstacles,stage.roadWetness);
    this.crossing=sakura(stage.scene,this.obstacles,crossingSound);
    for (let i = 0; i < 4; i++) {
      const mesh = i===1?this.ambulance.mesh:M.carMesh(M.CAR_COLORS[(i * 3 + 1) % M.CAR_COLORS.length]);
      mesh.rotation.y = -Math.PI / 2;
      mesh.add(vehicleLamps(i===1?'van':'car', 0.01, mesh));
      const x = -30 + i * 42;
      const t = { mesh, x, velocity:0, speed: 5.5 + i * 0.7, bounds: carBounds(x, ROAD.westbound) };
      this.roadVehicles.push(t.bounds);
      mesh.position.set(t.x, -0.12, ROAD.westbound);
      this.traffic.push(t);
      stage.scene.add(mesh);
    }
  }

  clearSightline(p:THREE.Vector3Like){
    for(const t of this.traffic)this.stage.cutVehicle(t.mesh,p);
    for(const mesh of this.serviceVehicles.keys())this.stage.cutVehicle(mesh,p);
  }

  trackRoadVehicle(mesh: THREE.Mesh) {
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    this.serviceVehicles.set(mesh, {x0: 0, x1: 0, z0: 0, z1: 0});
    mesh.addEventListener('removed', () => this.serviceVehicles.delete(mesh));
  }

  blocksVehicle(next: Body, from?: Body, ignore?: THREE.Mesh, ignoreBox?: AABB) {
    for (const box of this.roadVehicles) {
      if (box === ignoreBox || next.x < box.x0-next.length-next.width || next.x > box.x1+next.length+next.width) continue;
      if (blocksMove(next,boxBody(box),from)) return true;
    }
    for (const mesh of this.serviceVehicles.keys()) {
      if (mesh === ignore || !mesh.visible || Math.abs(mesh.position.x-next.x)>15 || Math.abs(mesh.position.z-next.z)>15) continue;
      if (blocksMove(next,meshBody(mesh,mesh.position.x,mesh.position.z,mesh.rotation.y),from)) return true;
    }
    return false;
  }

  vehiclesNear(player: {x: number; z: number}): AABB[] {
    const nearby = this.nearRoad;
    nearby.length = 0;
    for (const box of this.roadVehicles) {
      if (player.x >= box.x0-2 && player.x <= box.x1+2 && player.z >= box.z0-2 && player.z <= box.z1+2)
        nearby.push(box);
    }
    for (const [mesh, box] of this.serviceVehicles) {
      const {x, z} = mesh.position;
      if (!mesh.visible || Math.abs(x - player.x) > 8 || Math.abs(z - player.z) > 8) continue;
      const bounds = mesh.geometry.boundingBox!;
      const co = Math.cos(mesh.rotation.y), si = Math.sin(mesh.rotation.y);
      const halfX = (bounds.max.x - bounds.min.x) * .5, halfZ = (bounds.max.z - bounds.min.z) * .5;
      const midX = bounds.min.x + halfX, midZ = bounds.min.z + halfZ;
      const cx = x + co * midX + si * midZ, cz = z - si * midX + co * midZ;
      const rx = Math.abs(co) * halfX + Math.abs(si) * halfZ;
      const rz = Math.abs(si) * halfX + Math.abs(co) * halfZ;
      box.x0 = cx - rx; box.x1 = cx + rx;
      box.z0 = cz - rz; box.z1 = cz + rz;
      nearby.push(box);
    }
    return nearby;
  }

  private add(b: Builder, shadows = true): THREE.Mesh {
    const m = b.mesh(MAT.solid, shadows);
    this.stage.scene.add(m);
    return m;
  }

  private buildGround(paving: GardenPaving) {
    const b = new Builder();
    // The long strips are one mesh; everything repeated along the street goes into 40 m chunks
    // so that the camera only draws the chunks it can see.
    const chunks = new Map<number, Builder>();
    const at = (x: number) => {
      const k = Math.floor((x + 80) / 40);
      let c = chunks.get(k);
      if (!c) { c = new Builder(); chunks.set(k, c); }
      return c;
    };
    // grass, road, sidewalks, alley
    const L = GROUND_END + 80;
    const cx = (GROUND_END - 80) / 2;
    b.box(L + 20, 0.2, 120, GRASS, cx, -0.36, -10);
    const asphalt = roadSurface(L, ROAD.near, ROAD.far, this.stage.roadWetness);
    asphalt.position.set(cx, -0.12, (ROAD.near + ROAD.far) / 2);
    this.stage.scene.add(asphalt);
    b.box(L, 0.14, SIDEWALK_Z, PAVING, cx, -0.16, SIDEWALK_Z / 2);
    kerb(b, SIDEWALK_Z + 0.15, 1, [...CROSSWALKS, ...DRIVEWAYS]);
    const farWidth = FAR_FRONT - ROAD.far;
    const farMid = (FAR_FRONT + ROAD.far) / 2;
    b.box(L, 0.14, farWidth, PAVING, cx, -0.16, farMid);
    for (const [a, end] of [[-80, dryBeach.left], [dryBeach.right, GROUND_END]]) {
      b.box(end-a, .1, ALLEY_FRONT-ALLEY_BACK, 0x6a7080, (a+end)/2, -.22, (ALLEY_FRONT+ALLEY_BACK)/2);
    }
    this.stage.scene.add(beachGround(ALLEY_BACK, ALLEY_FRONT));
    const nearPavement = pavedStrip(L, SIDEWALK_Z, 2, PAVING, PAVING_D, true);
    nearPavement.position.set(cx, 0, SIDEWALK_Z / 2);
    const farPavement = pavedStrip(L, farWidth, 2.5, PAVING, PAVING_D);
    farPavement.position.set(cx, 0, farMid);
    this.stage.scene.add(nearPavement, farPavement);
    for (let x = -50; x <= GROUND_END - 20; x += 18) {
      const q = at(x);
      if (CROSSINGS.some((c) => Math.abs(c - x) < 3)) continue;
      // A bicycle seen side-on and stencilled onto the cycle lane.
      for (const dx of [-0.26, 0.26]) q.torus(0.125, 0.023, 0xe2e3d2, x + dx, -0.101, ROAD.cycle, { rx: -Math.PI / 2, seg: 12, rings: 4 });
      const stroke = (x0: number, z0: number, x1: number, z1: number) =>
        q.box(Math.hypot(x1 - x0, z1 - z0), 0.006, 0.04, 0xe2e3d2,
          x + (x0 + x1) / 2, -0.108, ROAD.cycle + (z0 + z1) / 2, { ry: Math.atan2(z0 - z1, x1 - x0) });
      stroke(-0.26, 0, -0.09, -0.15); stroke(-0.09, -0.15, 0, 0);
      stroke(-0.26, 0, 0, 0); stroke(0, 0, 0.14, -0.17); stroke(0.14, -0.17, 0.26, 0);
      stroke(-0.09, -0.15, 0.14, -0.17); stroke(0.14, -0.17, 0.12, -0.24);
    }
    kerb(b, ROAD.far - .15, -1, [...CROSSWALKS, [gardenBay.left, gardenBay.right], ...southLinks.map((x):StreetSpan=>[x-3,x+3])]);
    buildGardenAccess(b, paving);
    this.garden = gardenLife(this.stage.scene, paving);
    const parkingSign = signMesh('GARDEN PARKING', '#24594f', '#fff4cd', 2.5, .78);
    parkingSign.position.set(gardenBay.right + 1, 1.9, 17);
    this.stage.scene.add(parkingSign);
    b.box(.13, 1.9, .13, 0x51675b, gardenBay.right + 1, 0, 17);
    // road details: manholes, drains at the kerb, patches of newer asphalt
    for (let x = -52; x <= GROUND_END - 20; x += 23) {
      const q = at(x);
      const k = Math.abs(Math.round(x * 13)) % 7;
      D.manhole(q.push(x + k, -0.12, 6.6 + (k % 3) * 1.6)); q.pop();
      if (k % 3 === 0) q.box(2.2 + k * 0.3, 0.004, 1.4, 0x535967, x + 9, -0.121, 7.4 + (k % 2) * 2.6);
    }
    for (let x = -55; x <= GROUND_END - 20; x += 16) {
      const q = at(x);
      if (CROSSINGS.some((c) => Math.abs(c - x) < 3)) continue;
      D.drain(q.push(x, -0.12, SIDEWALK_Z + 0.35)); q.pop();
      D.drain(q.push(x + 8, -0.12, ROAD.far - .38)); q.pop();
    }
    for (const x of [gardenBay.left - 0.7, gardenBay.right + 0.7]) {
      const q = at(x);
      D.drain(q.push(x, -0.12, ROAD.far - .38)); q.pop();
    }
    const paint = 0xe4dfcf;
    // Leave the crossing and its approaches free of parking and centre-line paint.
    for (const c of CROSSINGS) {
      const q = at(c);
      const lenses=[0x46ff9a,0xffba22,0xff3435].map((color,i)=>{
        const bulbs=new Builder();
        for(const side of [-1,1]){
          const x=c+side*2.55,z=side===1?ROAD.far+.32:ROAD.near-.32;
          if(!i){
            q.cyl(.065,.092,2.5,0x283744,x,0,z);
            q.box(.32,1.05,.44,0x182636,x,2.32,z,{r:.06});
            q.cyl(.16,.19,.28,0x354758,x,0,z);
          }
          const y=2.52+i*.32;
          q.sphere(.133,0x3f4848,x+side*.105,y,z);
          bulbs.sphere(.121,color,x+side*.153,y,z);
          q.box(.26,.035,.34,0x182636,x+side*.21,y+.14,z);
        }
        const mesh=bulbs.mesh(MAT.glow,false);
        this.stage.scene.add(mesh);
        return mesh;
      });
      this.signals.push({x:c,lenses,stop:false});
      // Tactile pads belong on the level landings, clear of the kerb ramps.
      for(const side of [-1,1]){
        const landing=side<0?ROAD.near-.38:ROAD.far+.38;
        q.box(2.62,.014,.59,0xc99148,c,.003,landing);
        for(let col=-7;col<=7;col++)for(const row of [-1,0,1])
          q.cyl(.031,.041,.013,0xf5c477,c+col*.172,.017,landing+row*.17,{seg:6});
        const lane=side<0?ROAD.eastbound:ROAD.westbound;
        q.box(.25,.007,2.91,paint,c+side*2.55,-.114,lane);
        // Direction chevrons upstream of the stop line.
        const approach=c+side*7;
        if(!CROSSINGS.some(other=>Math.abs(approach-other)<4)&&!inSouthLink(approach,2)){
          q.box(1.58,.006,.134,paint,approach+side*.24,-.114,lane);
          for(const wing of [-1,1])
            q.box(.89,.005,.14,paint,approach-side*.24,-.112,lane+wing*.227,{ry:-side*wing*.56});
        }
      }
      for(let z=ROAD.near+.58;z<ROAD.far-.34;z+=.89)
        q.box(2.8,.008,.42,paint,c,-.114,z);
    }
    for (let x = -76; x < GROUND_END - 2; x += 5.2) {
      if (CROSSINGS.some(c => Math.abs(c - x) < 3.8)) continue;
      at(x).box(2.15, 0.005, 0.13, 0xdabb7f, x, -0.115, ROAD.centre);
    }
    for (const x of streetBays) {
      const q = at(x);
      // Short L-shaped corners leave more of the kerb visible than a full white grid.
      for (const side of [-1, 1]) {
        const edge = x + side * (HALF_BAY - 0.17);
        q.box(0.09, 0.006, 0.58, paint, edge, -0.114, ROAD.parkingEdge - .32);
        q.box(0.56, 0.006, 0.09, paint, edge - side * 0.325, -0.114, ROAD.parkingEdge - .074);
      }
    }
    for (let x = -77; x < GROUND_END - 1; x += 2.6) {
      if (!CROSSINGS.some(c => Math.abs(c - x) < 2.7)) at(x).box(1.65, 0.005, 0.09, paint, x, -0.115, ROAD.cycleEdge);
    }
    // park across the street
    // (none where a shop stands across the road: the trees there would grow through its floor)
    for (let x = -50; x <= GROUND_END - 28; x += 7) {
      const tx = x + (x % 3);
      if(inSouthLink(tx,1.4))continue;
      if ((tx > -18 && tx < -2) || (tx > 76 && tx < 90) || (tx > 18 && tx < 25)) continue;
      if (gardenClearances.some(([a,c]) => tx > a-2 && tx < c+2) || onFarLot(tx, tx, 2.6)) continue;
      const q = at(x);
      const tz = 18 + Math.abs((x * 7) % 5);
      this.obstacles.push({ x0: tx-.22, x1: tx+.22, z0: tz-.22, z1: tz+.22 });
      drift(q,tx,-.16,tz,.96,'garden');
      M.tree(q.push(tx, -0.16, tz), 1.04 + (Math.abs(x) % 5) * 0.054, x, 'park'); q.pop();
    }
    for (let x = -46; x <= GROUND_END - 28; x += 11) {
      if (gardenClearances.some(([a,c]) => x > a-1 && x < c+1) || onFarLot(x, x, 1)) continue;
      if(inSouthLink(x,1))continue;
      const q = at(x); M.bush(q.push(x, -0.16, 16.2), 1.2); q.pop();
    }
    // The same beam reaches paint, drains and kerbs as it passes across the textured asphalt.
    const roadDetails = MAT.solid.clone();
    lightBicycleRoute(roadDetails);
    for (const part of [b, ...chunks.values()]) {
      const mesh = part.mesh(roadDetails, false);
      mesh.receiveShadow = true;
      this.stage.scene.add(mesh);
    }
  }

  /** Burger shop driveway and the neighbour to the west. */
  private buildWest() {
    const b = new Builder();
    const burger = BUSINESSES[0];
    const dw = burger.driveway!;
    const cx = (dw.x0 + dw.x1) / 2;
    b.box(dw.x1 - dw.x0, .012, SIDEWALK_Z + 13.5, ASPHALT, cx, 0, (SIDEWALK_Z - 13.5) / 2);
    b.box(dw.x1 - dw.x0, 0.2, 13.5, ASPHALT, cx, -0.2, -6.9);
    for (const z of [0.8, -9.6]) {
      b.slab([[-0.14, 0.68], [0.14, 0.68], [0.14, -0.02], [0.46, -0.02],
        [0, -0.72], [-0.46, -0.02], [-0.14, -0.02]], 0.006, 0xe7d4a5, cx, 0.017, z);
    }
    b.box(0.2, 0.16, 12.6, 0xe8e2d2, dw.x0 - 0.1, 0, -6.3);
    // far west, past the home plot
    ridgeInn(b,this.stage.scene);
    this.add(b);
  }

  private buildBackdrop(x0: number, x1: number, seed: number, tall = 1, colors = [0xf6c8a8, 0xbfd9f2, 0xf7e3a1, 0xc9e4c5, 0xe8c6ee, 0xf2b8b0, 0xcfd8e6]) {
    const b = new Builder();
    const glow = new Builder();
    let x = x0;
    let i = seed;
    while (x < x1) {
      let w = 7 + ((i * 5) % 4) * 1.5;
      // the last one is cut to fit, so it never stands inside the next stretch's first building
      if (x + w > x1) { w = x1 - x; if (w < 4) break; }
      const h = (6.5 + ((i * 7) % 5) * 1.9) * tall;
      const mid=x+w/2,shops=mid<227||mid>309;
      // Recess some addresses into planted courts and vary the skyline.
      const inset=[0,1.15,0,3.8,.5,2.1,0,4.45,1.6][i%9];
      const z=-42-inset;
      this.northBlocks.push({x:mid,z,w:w-.6,h});
      if(inset>0){
        b.box(w,.061,inset,0xcdbfa9,mid,-.16,-38-inset/2);
        for(let t=.72;t<inset;t+=.77)b.box(w-.05,.009,.026,0x978a7b,mid,-.096,-38-t);
      }
      if(inset>3){
        for(const side of [-1,1]){
          const px=mid+side*(w*.5-1.15);
          b.cyl(.75,.62,.46,0xb58864,px,-.1,-39.22,{seg:10});
          M.topiary(b.push(px,.35,-39.22),1.23);b.pop();
          this.obstacles.push({x0:px-.71,x1:px+.71,z0:-39.93,z1:-38.51});
        }
        b.box(w-.45,.12,1.82,0x3a5554,mid,3.09,-37.18-inset);
        for(let k=0;k<7;k++)b.box(.105,.117,1.89,0xb88a56,mid+(k-3)*(w-.63)/6,3.2,-37.18-inset);
      }
      cityBlock(b.push(mid,-.16,z),glow.push(mid,-.16,z),w-.6,8,h,i,colors[i%colors.length],shops);
      b.pop();glow.pop();
      this.obstacles.push({ x0: x + .3, x1: x + w - .3, z0: z-4, z1: z+4 });
      if(shops){
        shopfront(this.stage.scene,b.push(0,0,-inset),mid,w-.65,i,inset);
        b.pop();
      }
      x += w;
      i++;
    }
    b.addSpatialMeshes(this.stage.scene, 16);
    if(!glow.empty)this.stage.scene.add(glow.mesh(nightLens, false));
  }

  private frontFence(b: Builder, x: number, width: number, color: number) {
    M.fence(b.push(x, 0, -.1), width, color); b.pop();
    this.obstacles.push({ x0: x-width/2, x1: x+width/2, z0: -.21, z1: .01 });
  }

  private buildProps(x0: number, x1: number) {
    const b = new Builder();
    const glow = new Builder();
    const night = new NightBuilder();
    // lamps and street trees along the kerb (none in front of a gate's billboard)
    for (let x = Math.ceil(x0 / 8) * 8; x < x1; x += 8) {
      if (DRIVEWAYS.some(([a, b]) => x + 1 > a - 0.3 && x + 1 < b + 0.3)) continue;
      if (CROSSINGS.some(c => Math.abs(x + 1 - c) < 1.8)) continue;
      if (GATES.some((g) => Math.abs(x + 1 - g.x) < 4.7)) continue;
      const z = SIDEWALK_Z - .07;
      const lampX=x===8?11.85:x+1;
      M.streetLamp(b, glow, night, lampX, z, 1);
      this.obstacles.push({ x0: lampX-.2, x1: lampX+.2, z0: z - .2, z1: z + .2 });
    }
    // street furniture along the kerb, between the lamps
    for (let x = Math.ceil(x0 / 8) * 8 + 5; x < x1; x += 8) {
      // A bicycle stand beside the fountain serves the first shops.
      const k = x === GARDEN_X + 3 ? 1 : Math.abs(Math.round(x / 8)) % 5;
      const r = k === 1 ? 0.95 : 0.4;
      if (!kerbClear(x, r)) continue;
      const z = SIDEWALK_Z - .01;
      b.push(x, 0, z);
      if (k === 0 || k === 3) D.planter(b, k === 0 ? 0xe9e1d3 : 0x8b919c, x);
      else if (k === 1) { this.bikeRacks.push({x,z}); bikeRack(b, x); }
      else if (k === 2) {
        const edition = x < GATES[0].x ? 'maple' : x >= GATES[2].x && x < GATES[3].x ? 'coast' : 'city';
        const box = newspaperBox(b, edition);
        box.position.set(x, 0, z);
        this.stage.scene.add(box);
      } else for (const dx of [-0.5, 0, 0.5]) { D.bollard(b.push(dx, 0, 0)); b.pop(); }
      b.pop();
      this.obstacles.push({ x0: x - r, x1: x + r, z0: z - 0.32, z1: z + 0.32 });
    }
    // the far pavement: trees in pits, lamps facing the road, benches, bus stops, a hedge to the park
    for (let x = Math.ceil(x0 / 9) * 9; x < x1; x += 9) {
      if (inSouthLink(x) || (x >= gardenBay.left-4 && x <= gardenBay.right+4)) continue;
      if (CROSSINGS.some((c) => Math.abs(c - x) < 2.4)) continue;
      // (a canopy in front of a shop across the road would hide its name)
      if (onFarLot(x, x, 1.5)) continue;
      const species = x >= GATES[2].x && x < GATES[3].x ? 'palm'
        : Math.abs(x - GARDEN_X) < 13 ? 'flowering' : 'shade';
      // Plant the whole grate on the paved side of the kerb, behind the cycle lane.
      this.obstacles.push({ x0: x-.21, x1: x+.21, z0: ROAD.far+.47, z1: ROAD.far+.89 });
      D.treePit(b.push(x, 0, ROAD.far + .68), 0.94 + Math.abs(Math.sin(x)) * 0.12, x, species); b.pop();
    }
    for (let x = Math.ceil((x0 - 4) / 16) * 16 + 4.5; x < x1; x += 16) {
      if (inSouthLink(x) || (x >= gardenBay.left-4 && x <= gardenBay.right+4)) continue;
      if (CROSSINGS.some((c) => Math.abs(c - x) < 2)) continue;
      M.streetLamp(b, glow, night, x, ROAD.far + .29, -1);
      // Hanging baskets use the existing pole, above heads and cycle traffic.
      const z=ROAD.far+.29,metal=0x344646;
      b.box(1.34,.058,.07,metal,x,2.98,z);
      for(const side of [-1,1]){
        const px=x+side*.57;
        for(const a of [-1,1])b.box(.022,.42,.024,metal,px+a*.105,2.59,z,{rz:a*.51});
        b.cyl(.26,.14,.21,0xb66c46,px,2.38,z,{seg:8});
        b.sphere(.34,0x3a6947,px,2.64,z,{sy:.64,seg:6,rings:4});
        for(let j=0;j<5;j++){
          const a=j*1.257;
          b.sphere(.106,x<152?0xff9d52:x<290?0xff7771:0xf6ddae,px+.24*Math.cos(a),2.69+.05*Math.sin(3*a),z+.24*Math.sin(a),{seg:5,rings:3});
        }
      }
      this.obstacles.push({ x0: x-.19, x1: x+.19, z0: ROAD.far+.10, z1: ROAD.far+.48 });
    }
    for (let x = Math.ceil(x0 / 24) * 24 + 13; x < x1; x += 24) {
      if (inSouthLink(x) || (x >= gardenBay.left-4 && x <= gardenBay.right+4)) continue;
      if (CROSSINGS.some((c) => Math.abs(c - x) < 4)) continue;
      if (inSouthLink(x,3.6)||onFarLot(x - 1.2, x + 3.6)) continue;
      const stop = streetStops.get(x);
      if (stop) {
        this.streetSeats.push({x:x-.42,stop:true});
        this.stage.scene.add(busShelter(b, glow, night, stop, x, 0, 15.2, Math.PI));
        this.obstacles.push({ x0: x-1.78, x1: x+1.78, z0: 15.47, z1: 15.56 },
          { x0: x-1.48, x1: x+.59, z0: 15.02, z1: 15.43 });
      }
      else for (const bx of [x, x + 2.4]) {
        if(bx===x)this.streetSeats.push({x:bx,stop:false});
        M.bench(b.push(bx, 0, 15.25, Math.PI)); b.pop();
        this.obstacles.push({ x0: bx-.9, x1: bx+.9, z0: 14.98, z1: 15.52 });
      }
    }
    for (let x = Math.ceil(x0 / 12) * 12; x < x1; x += 12) {
      if (CROSSINGS.some((c) => Math.abs(c - x - 6) < 2.5)) continue;
      // The hedge stops at the shops across the road, which stand on its line.
      let runs: [number, number][] = [[x + 1.55, x + 10.45]];
      for (const [a, c] of [...FAR_LOTS, ...gardenClearances,...southLinks.map(x=>[x-3.35,x+3.35])]) runs = runs.flatMap(([p, q]): [number, number][] => c <= p || a >= q ? [[p, q]] : [[p, a], [c, q]]);
      for (const [p, q] of runs) {
        if (q - p < 0.8) continue;
        this.obstacles.push({x0:p, x1:q, z0:15.72, z1:16.18});
        b.box(q - p, 0.62, 0.55, 0x4f9a55, (p + q) / 2, -0.16, 15.95, { r: 0.12 });
        b.box(q - p - 0.2, 0.16, 0.45, 0x5fb066, (p + q) / 2, 0.38, 15.95, { r: 0.06 });
      }
    }
    // plaza between the burger wing and the coffee shop
    if (x0 < GARDEN_X && x1 > GARDEN_X) buildFountainGarden(b, night, this.obstacles, this.stage.scene);
    if (x0 < 44 && x1 > 44) {
      M.floweringTree(b.push(44, 0, -3), 1.12, 2); b.pop();
      this.trunk(43.6, -7.5);
      M.tree(b.push(43.6, 0, -7.5), 1.0, 2); b.pop();
      this.frontFence(b, 44, 3.6, 0xf2efe6);
      M.hydrant(b.push(43.2, 0, 2.6)); b.pop();
    }
    // Curbside vehicles are managed by HomeCars so they can leave their bays.
    if (x0 <= 46 && x1 > 46) {
      for (const z of [ROAD.parking - .9, ROAD.parking + .9]) b.box(9.4, 0.006, 0.1, 0xf4d35e, 45.2, -0.117, z);
      for (let x = 40.6; x <= 49.9; x += 1.55) b.box(0.1, 0.006, 1.7, 0xf4d35e, x, -0.12, ROAD.parking, { ry: 0.5 });
    }
    if (x0 <= 20.5 && x1 > 20.5) { M.hydrant(b.push(20.5, 0, ROAD.near - .45)); b.pop(); }
    b.addSpatialMeshes(this.stage.scene, 16);
    if (!night.empty) this.stage.scene.add(night.build());
    if (!glow.empty) this.stage.scene.add(glow.mesh(nightLens, false));
  }

  /** The east end of the first street and the gate to Commercial Street. Built on first approach. */
  private buildEast() {
    this.eastBuilt = true;
    picnicPickup(this.stage.scene);
    const b = new Builder();
    this.trunk(60, -4);
    M.tree(b.push(60, 0, -4), 1.2, 3); b.pop();
    M.bush(b.push(60.2, 0, -1.4), 1.1); b.pop();
    this.frontFence(b, 60, 3.6, 0xf2efe6);
    // gate plaza between the bakery and the supermarket
    // (the lot pavings stop a centimetre short of the shop walls and run a centimetre onto the
    // pavement, so their edges never lie in the same plane as a wall's face)
    b.box(13.38, 0.02, 12.01, 0xe6dccb, 81, 0, -5.995);
    for (let i = 0; i < 6; i++) b.box(13.4, 0.006, 0.08, 0xd6cab6, 81, 0.02, -1 - i * 2);
    this.trunk(76.4, -5);
    M.tree(b.push(76.4, 0, -5), 1.3, 1); b.pop();
    this.trunk(85.6, -8.4);
    M.tree(b.push(85.6, 0, -8.4), 1.2, 2); b.pop();
    this.trunk(77.2, -10);
    M.tree(b.push(77.2, 0, -10), 1.05, 4); b.pop();
    M.bench(b.push(78.2, 0, -6.6, Math.PI / 2)); b.pop();
    M.bench(b.push(84.2, 0, -4.2, -Math.PI / 2)); b.pop();
    M.bush(b.push(75.2, 0, -1.3), 1.1); b.pop();
    M.bush(b.push(86.8, 0, -1.3), 1.1); b.pop();
    b.cyl(1.5, 1.6, 0.36, 0xcfd6dd, 81, 0, -7.6, { seg: 16 });
    b.cyl(1.32, 1.32, 0.05, GRASS_D, 81, 0.34, -7.6, { seg: 16 });
    this.trunk(81, -7.6);
    M.tree(b.push(81, 0.3, -7.6), 0.95, 0); b.pop();
    this.arch(b, GATES[0]);
    this.add(b);
    this.buildBackdrop(60, 124, 9);
    this.buildProps(46, 88);
    this.buildGate(0);
  }

  /**
   * A district gate: a big billboard between two pylons in the district's colour, standing back from
   * the pavement so that nothing is ever in front of it, and a pair of low lantern pillars either
   * side of the pavement that the player walks between.
   */
  private arch(b: Builder, gate: GateDef) {
    const gx = gate.x;
    const night = new NightBuilder();
    const lamps = gate.district === 'international'
      ? [[gx-2.65,-1.05],[gx+2.65,-1.05]] : [[gx,-.45],[gx,ROAD.near-.43]];
    for (const [lx,z] of lamps) {
      this.obstacles.push({ x0: lx - .31, x1: lx + .31, z0: z - .31, z1: z + .31 });
      b.box(0.62, 0.22, 0.62, 0x4f5d6b, lx, 0, z, { r: 0.03 });
      b.box(0.42, 1.2, 0.42, gate.post, lx, 0.22, z, { r: 0.05 });
      b.box(0.54, 0.1, 0.54, 0x39404d, lx, 1.42, z);
      for (const [dx, dz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]] as [number, number][]) b.box(0.05, 0.34, 0.05, 0x39404d, lx + dx, 1.52, z + dz);
      b.box(0.32, 0.3, 0.32, 0xffe6a8, lx, 1.54, z);
      b.box(0.54, 0.08, 0.54, 0x39404d, lx, 1.86, z);
      b.cone(0.3, 0.2, 0x39404d, lx, 1.94, z, { seg: 4, ry: Math.PI / 4 });
      night.fixture(lx, 1.7, z, 0.55, 0xffc878, 4.2, 0.59);
    }
    // the billboard
    for (const s of [-1, 1]) {
      const x = gx + s * 3.98;
      b.box(0.66, 0.26, 0.66, 0x4f5d6b, x, 0, -2.3, { r: 0.03 });
      b.box(0.46, 4.7, 0.46, gate.post, x, 0.26, -2.3, { r: 0.06 });
      b.box(0.58, 0.12, 0.58, 0x39404d, x, 4.96, -2.3);
      b.sphere(0.26, 0xffc23d, x, 5.3, -2.3, { seg: 10, rings: 6 });
      night.fixture(x, 5.3, -2.3, 0.7, 0xffc878, 4.2, 0.59);
    }
    b.box(7.54, 2.26, 0.18, 0x39404d, gx, 2.22, -2.3, { r: 0.06 });
    b.box(7.54, 0.14, 0.4, gate.post, gx, 4.42, -2.25, { r: 0.04 });
    // a row of pennants along the top of the frame, above the sign
    for (let i = 0; i < 9; i++) b.cone(0.16, 0.3, [0xe8503a, 0xffc23d, 0x4c8df6, 0x57c785][i % 4], gx - 3.4 + i * 0.85, 4.56, -2.25, { seg: 3 });
    // festoon lights over the square behind, from the billboard's pylons to two poles at the back
    // (not in the Financial District, whose square is the Stock Exchange's)
    if (gate.district !== 'financial') {
      const bulb = (x: number, y: number, z: number) => night.halo(x, y, z, 0.32, 0xffd08a, 0.7);
      const back = -11.4;
      // At the Luxury square the western pole follows the inside edge of the beach approach.
      const rearSpan = (side: number) => {
        if (gate.district === 'luxury' && side < 0) return 3;
        if (gate.district === 'international' && side > 0) return 4.15;
        return 5.2;
      };
      for (const s of [-1, 1]) {
        const x = gx + s * rearSpan(s);
        b.box(0.4, 0.2, 0.4, 0x4f5d6b, x, 0, back, { r: 0.03 });
        b.cyl(0.07, 0.08, 4.5, 0x39404d, x, 0.2, back, { seg: 8 });
        b.sphere(0.1, gate.post, x, 4.72, back, { seg: 6 });
        this.obstacles.push({ x0: x - 0.25, x1: x + 0.25, z0: back - 0.25, z1: back + 0.25 });
        D.festoon(b, gx + s * 3.98, 4.3, -2.3, x, 4.5, back, 0.45, bulb);
      }
      for (let i = 0; i < 4; i++) {
        const t0 = (i + 0.5) / 4, t1 = (i + 1) / 4;
        const z0 = -2.3 + (back + 2.3) * t0, z1 = -2.3 + (back + 2.3) * t1;
        D.festoon(b, gx - 3.98 - (rearSpan(-1)-3.98) * t0, 4.3, z0, gx + 3.98 + (rearSpan(1)-3.98) * t1, 4.3, z1, 0.6, bulb);
      }
    }
    this.stage.scene.add(night.build());
  }

  /** The sign on a gate's billboard and, while its district is closed, the barrier across the pavement. */
  private buildGate(i: number) {
    const gate = GATES[i];
    const old = this.gateMesh[i];
    if (old) disposeObject(old);
    const open = i < this.open;
    const g = new THREE.Group();
    const sign = signMesh(gate.sign, gate.bg, gate.fg, 7.2, 1.98, open ? 'BUSINESSES OPEN' : this.requires[i] ?? '');
    sign.position.set(gate.x, 3.35, -2.2);
    g.add(sign);
    this.stage.scene.add(g);
    this.gateMesh[i] = g;
  }

  roadAccess(from: { x: number; z: number }, to: { x: number; z: number }) {
    let best = WALK_ACCESSES[0], shortest = Infinity;
    for (const access of WALK_ACCESSES) {
      if (access.x >= this.eastWall.x0) continue;
      const distance = Math.hypot(from.x - access.x, from.z - SIDEWALK_Z)
        + Math.hypot(to.x - access.x, to.z - SIDEWALK_Z);
      if (distance < shortest) { best = access; shortest = distance; }
    }
    return best;
  }

  /** Opens the first `open` gates. `requires` holds the line each billboard shows while its gate is closed. */
  setGates(open: number, requires: string[]) {
    this.open = open;
    this.requires = requires;
    // Mutate in place: the game keeps a reference to this box.
    this.eastWall.x0 = WORLD_END;
    this.eastWall.x1 = this.eastWall.x0 + 3;
    if (this.eastBuilt) this.buildGate(0);
    if (this.commercialBuilt) this.buildGate(1);
    if (this.downtownBuilt) this.buildGate(2);
    if (this.beachBuilt) this.buildGate(3);
    if (this.luxuryBuilt) this.buildGate(4);
    if (this.industrialBuilt) this.buildGate(5);
    if (this.financialBuilt) this.buildGate(6);
  }

  /** Commercial Street itself: the gaps between its shops, the lot under construction and the far end. */
  private buildCommercial() {
    this.commercialBuilt = true;
    const b = new Builder();
    for (const lot of FUTURE_LOTS) {
      if (lot.lotX >= GATES[1].x) continue;
      const cx = lot.lotX + lot.w / 2;
      b.box(lot.w, 0.02, 10, 0xcbbf9f, cx, 0, -5);
      this.frontFence(b, cx, lot.w, 0xffc23d);
      b.box(0.18, 2.4, 0.18, 0x6b7280, cx - 2, 0, -1.2);
      b.box(0.18, 2.4, 0.18, 0x6b7280, cx + 2, 0, -1.2);
      b.box(4.8, 1.5, 0.14, 0x39404d, cx, 1.3, -1.2, { r: 0.05 });
      // construction clutter
      b.box(1.6, 0.5, 1.0, 0xb9824f, cx - 3.5, 0, -5, { ry: 0.3 });
      b.box(1.2, 0.5, 0.9, 0xb9824f, cx - 3.2, 0.5, -5.1, { ry: -0.2 });
      b.cone(0.22, 0.6, 0xff8c42, cx + 3.2, 0, -3.5, { seg: 8 });
      b.cone(0.22, 0.6, 0xff8c42, cx + 4.1, 0, -4.4, { seg: 8 });
      b.cyl(0.5, 0.5, 1.2, 0x9aa4b0, cx + 2.5, 0, -7, { rz: Math.PI / 2, seg: 10 });
      const sign = signMesh(lot.name, '#39404d', '#ffc23d', 4.4, 1.1, 'COMING SOON');
      sign.position.set(cx, 2.05, -1.12);
      this.stage.scene.add(sign);
    }
    // green gaps between the shops
    for (const x of [110.5, 126.4]) {
      b.box(4.2, 0.02, 10, GRASS_D, x, 0, -5.2);
      this.trunk(x, -3.4);
      M.tree(b.push(x, 0, -3.4), 1.2, x > 120 ? 3 : 0); b.pop();
      this.trunk(x - 0.4, -8);
      M.tree(b.push(x - 0.4, 0, -8), 1.0, 2); b.pop();
      M.bush(b.push(x + 1.1, 0, -1.5), 1.1); b.pop();
      this.frontFence(b, x, 4.4, 0xf2efe6);
    }
    M.hydrant(b.push(109.4, 0, 2.7)); b.pop();
    // the square at the far end, and the gate to Downtown
    const px = GATES[1].x;
    b.box(13.38, 0.02, 12.01, 0xdfe3ea, px, 0, -5.995);
    for (let i = 0; i < 6; i++) b.box(13.4, 0.006, 0.08, 0xcdd3dc, px, 0.02, -1 - i * 2);
    this.trunk(px - 4.8, -8.6);
    M.tree(b.push(px - 4.8, 0, -8.6), 1.25, 3); b.pop();
    this.trunk(px + 4.9, -5.2);
    M.tree(b.push(px + 4.9, 0, -5.2), 1.15, 1); b.pop();
    M.bench(b.push(px - 3.2, 0, -5.0, Math.PI / 2)); b.pop();
    M.bench(b.push(px + 3.2, 0, -8.4, -Math.PI / 2)); b.pop();
    M.bush(b.push(px - 5.8, 0, -1.3), 1.1); b.pop();
    M.bush(b.push(px + 5.8, 0, -1.3), 1.1); b.pop();
    // a clock on a column in the middle of the square
    b.cyl(1.2, 1.3, 0.3, 0xcfd6dd, px, 0, -7.4, { seg: 16 });
    b.box(0.5, 3.2, 0.5, 0x4f5d6b, px, 0.3, -7.4, { r: 0.05 });
    b.box(1.0, 1.0, 0.6, 0x39404d, px, 3.5, -7.4, { r: 0.08 });
    b.cyl(0.38, 0.38, 0.62, 0xfdfdf8, px, 4.0, -7.71, { seg: 16, rx: Math.PI / 2 });
    b.box(0.05, 0.26, 0.03, 0x22262e, px, 4.0, -7.08);
    b.box(0.2, 0.05, 0.03, 0x22262e, px + 0.09, 4.0, -7.08);
    this.arch(b, GATES[1]);
    this.add(b);
    this.buildBackdrop(124, 196, 23);
    this.buildProps(88, 152);
    this.buildGate(1);
  }

  /** Downtown: the gaps between its shops, taller towers behind them, and the far end. */
  private buildDowntown() {
    this.downtownBuilt = true;
    const b = new Builder();
    for (const lot of FUTURE_LOTS) {
      if (lot.lotX < GATES[1].x) continue;
      const cx = lot.lotX + lot.w / 2;
      b.box(lot.w, 0.02, 10, 0xcbbf9f, cx, 0, -5);
      this.frontFence(b, cx, lot.w, 0xffc23d);
      b.box(0.18, 2.4, 0.18, 0x6b7280, cx - 2, 0, -1.2);
      b.box(0.18, 2.4, 0.18, 0x6b7280, cx + 2, 0, -1.2);
      b.box(4.8, 1.5, 0.14, 0x39404d, cx, 1.3, -1.2, { r: 0.05 });
      b.box(1.6, 0.5, 1.0, 0xb9824f, cx - 3.5, 0, -5, { ry: 0.3 });
      b.cone(0.22, 0.6, 0xff8c42, cx + 3.2, 0, -3.5, { seg: 8 });
      const sign = signMesh(lot.name, '#39404d', '#ffc23d', 4.4, 1.1, 'COMING SOON');
      sign.position.set(cx, 2.05, -1.12);
      this.stage.scene.add(sign);
    }
    // strip of grass between the square and the petrol station
    b.box(1.88, 0.02, 12.01, GRASS_D, 161.4, 0, -5.995);
    M.bush(b.push(161.4, 0, -1.4), 1.0); b.pop();
    M.bush(b.push(161.4, 0, -6.2), 1.2); b.pop();
    // green gaps between the shops
    for (const x of [187.5, 209.5]) {
      b.box(4.2, 0.02, 10, GRASS_D, x, 0, -5.2);
      this.trunk(x, -3.4);
      M.tree(b.push(x, 0, -3.4), 1.2, x > 200 ? 3 : 0); b.pop();
      this.trunk(x - 0.4, -8);
      M.tree(b.push(x - 0.4, 0, -8), 1.0, 2); b.pop();
      M.bush(b.push(x + 1.1, 0, -1.5), 1.1); b.pop();
      this.frontFence(b, x, 4.4, 0xf2efe6);
    }
    // the promenade at the far end, and the gate to the Beachfront
    const px = GATES[2].x;
    b.box(13.38, 0.02, 12.01, SAND, px, 0, -5.995);
    for (let i = 0; i < 6; i++) b.box(13.4, 0.006, 0.08, SAND_D, px, 0.02, -1 - i * 2);
    this.trunk(px - 4.9, -8.4);
    M.palm(b.push(px - 4.9, 0, -8.4), 1.15, 0.5); b.pop();
    this.trunk(px + 4.8, -5.0);
    M.palm(b.push(px + 4.8, 0, -5.0), 1.05, -0.6); b.pop();
    this.trunk(px + 2.4, -10.2);
    M.palm(b.push(px + 2.4, 0, -10.2), 0.95, 0.3); b.pop();
    M.parasol(b.push(px - 2.2, 0, -5.6, 0.4), 0xe8503a); b.pop();
    M.parasol(b.push(px + 0.8, 0, -8.2, -0.5), 0x29b6c9); b.pop();
    M.bush(b.push(px - 5.8, 0, -1.3), 1.1); b.pop();
    M.bush(b.push(px + 5.8, 0, -1.3), 1.1); b.pop();
    // surfboards leaning on a rack
    b.box(2.4, 0.08, 0.08, 0x8a5c36, px - 4.2, 1.1, -3.0);
    for (const x of [-1.1, 1.1]) b.box(0.08, 1.1, 0.08, 0x8a5c36, px - 4.2 + x, 0, -3.0);
    [0xe8503a, 0xffc23d, 0x29b6c9, 0xfdfdf8].forEach((c, i) => b.box(0.42, 1.9, 0.07, c, px - 5.0 + i * 0.55, 0.05, -2.86, { r: 0.03, rx: 0.14 }));
    this.arch(b, GATES[2]);
    this.add(b);
    this.buildBackdrop(196, 240, 31, 1.7);
    this.buildProps(152, 232);
    this.buildGate(2);
  }

  /** The Beachfront: sand and sea behind the shops instead of towers, palms in the gaps. */
  private buildSea() {
    // A single vertex-coloured surface blends the wet sand into clear shallows.
    const vertices: number[] = [], colors: number[] = [], indices: number[] = [];
    const bands = [[dryBeach.waterJoin, 0xefdab0],
      [-23.13, 0xe6cba6], [-23.8, 0xd8c09c], [-24.1, 0xe3f3df], [-24.45, 0xa0decc],
      [-26, 0x79d2c7], [-30, 0x54b6bc], [-36.5, 0x399eaf], [-42.5, 0x398ba2], [-49, SEA]];
    // Continue the surf beyond the sailboats without a seam at the swim rope.
    for(let z=-50;z>=-84;z--) bands.push([z,SEA]);
    for(let i=bands.length-2;i>=0;i--){
      const [z,tint]=bands[i], [end,next]=bands[i+1];
      const n=Math.ceil((z-end)/.85);
      for(let j=n-1;j>0;j--)bands.splice(i+1,0,[z+(end-z)*j/n,new THREE.Color(tint).lerp(new THREE.Color(next),j/n).getHex()]);
    }
    const xs = [
      ...Array.from({length:120},(_,i)=>SEAFRONT.left+(SHORE.left-SEAFRONT.left)*i/120),
      ...Array.from({length:41},(_,i)=>SHORE.left+(SHORE.right-SHORE.left)*i/40),
      ...Array.from({length:60},(_,i)=>SHORE.right+(SEAFRONT.right-SHORE.right)*(i+1)/60),
    ];
    for (const [i,x] of xs.entries()) {
      const inlet = 24.1 + COAST_OFFSET - shorelineDepth(x);
      for (const [z, tint] of bands) {
        const coast = THREE.MathUtils.smoothstep(-z, -dryBeach.waterJoin, 23.5);
        vertices.push(x, -.096 + .021 * THREE.MathUtils.smoothstep(-z, 23, 24.1), z - COAST_OFFSET + inlet * coast);
        const color = new THREE.Color(tint);
        if (z < dryBeach.waterJoin && z > -24) color.multiplyScalar(.992 + .016 * Math.sin(i * .56 + z * .63));
        colors.push(color.r, color.g, color.b);
      }
      if (i) for (let j = 0; j < bands.length - 1; j++) {
        const a = (i - 1) * bands.length + j, c = a + bands.length;
        indices.push(a, c, c+1, a, c+1, a+1);
      }
    }
    const surf = new THREE.BufferGeometry();
    surf.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    surf.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    surf.setIndex(indices);
    surf.computeVertexNormals();
    const shoreline = new THREE.Mesh(surf, swimWaterMaterial(true));
    shoreline.name = 'Beach sand and surf';
    shoreline.receiveShadow = true;
    this.stage.scene.add(shoreline);
  }

  private buildBeach() {
    this.beachBuilt = true;
    const b = new Builder();
    for (const lot of FUTURE_LOTS) {
      if (lot.lotX < GATES[2].x) continue;
      const cx = lot.lotX + lot.w / 2;
      b.box(lot.w, 0.02, 10, 0xcbbf9f, cx, 0, -5);
      this.frontFence(b, cx, lot.w, 0xffc23d);
      const sign = signMesh(lot.name, '#39404d', '#ffc23d', 4.4, 1.1, 'COMING SOON');
      sign.position.set(cx, 2.05, -1.12);
      this.stage.scene.add(sign);
    }
    // the beach itself, behind everything
    const x0 = SHORE.left;
    const x1 = BEACH_END;
    const w = x1 - x0;
    const cx = (x0 + x1) / 2;

    this.beachLife = new BeachLife(this.stage.scene);
    // Coral/cream floats and a slack rope enclose three sides. Sand is the open fourth side.
    const cove = BEACH_SWIM;
    const rope = (ax:number, az:number, bx:number, bz:number) => {
      const count = Math.ceil(Math.hypot(bx-ax,bz-az)/2);
      for (let i=0; i<count; i++) {
        const t = i/count, next = (i+1)/count;
        const start = new THREE.Vector3(ax+(bx-ax)*t,.075,az+(bz-az)*t);
        const end = new THREE.Vector3(ax+(bx-ax)*next,.075,az+(bz-az)*next);
        const mid = start.clone().lerp(end,.5); mid.y=-.025;
        b.custom(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(start,mid,end),4,.024,4,false),0xe7ca89,0,0,0);
        b.sphere(.145,i%2 ? 0xf9edcb : 0xe78053,start.x,.09,start.z,{sy:.78});
      }
    };
    rope(cove.x0,cove.z1,cove.x0,cove.z0);
    rope(cove.x0,cove.z0,cove.x1,cove.z0);
    rope(cove.x1,cove.z0,cove.x1,cove.z1);
    for (const x of [cove.x0,cove.x1]) {
      b.cyl(.085,.115,1.2,0xf2e4c5,x,-.1,cove.z1+.35,{seg:8});
      b.box(.53,.30,.05,0x3c9b8b,x+.25,.79,cove.z1+.35);
      b.sphere(.22,0xe58252,x,.12,cove.z0,{sy:1.15});
      b.cyl(.18,.20,.06,0xffe3b2,x,.17,cove.z0,{seg:12});
    }
    {
      const lip = beachLaneWidth(SIDEWALK_Z), half = beachLaneWidth(0);
      const apron = new THREE.BufferGeometry();
      apron.setAttribute('position', new THREE.Float32BufferAttribute([
        BEACH_LANE-lip, -.105, SIDEWALK_Z+.5, BEACH_LANE+lip, -.105, SIDEWALK_Z+.5,
        BEACH_LANE-half, .045, 0, BEACH_LANE+half, .045, 0,
        BEACH_LANE-lip, .045, SIDEWALK_Z-.25, BEACH_LANE+lip, .045, SIDEWALK_Z-.25,
      ], 3));
      apron.setIndex([0,1,4,1,5,4,4,5,2,5,3,2]);
      apron.computeVertexNormals();
      b.custom(apron, 0xcfb68d, 0, 0, 0);
    }
    const neck = beachLaneWidth(0);
    // A road marking points through the dropped kerb towards the sea.
    b.box(.17,.012,1.1,0xfff4cf,BEACH_LANE,.064,1.8);
    for (const side of [-1,1]) b.box(.15,.012,.68,0xfff4cf,BEACH_LANE+side*.19,.065,1.44,{ry:side*.65});
    const {front, back} = BEACH_TURN, turnZ = (front+back)/2;
    // One clipped gravel court carries the middle lane into its parking pocket.
    b.slab(beachCourt,.037,0xc3b091,0,.015,0);
    for (const side of [-1,1]) {
      const x=BEACH_LANE+side*(neck-.10);
      for (let z=-.58; z>front+.75; z-=1.15)
        b.box(.20,.020,1.11,0xa99c86,x,.052,z);
    }
    // Small variations in the exposed aggregate sit between the wheel paths.
    for (let i=0;i<42;i++) {
      const x=BEACH_LANE+Math.sin(i*27.21)*1.48, z=-.45-(i*.79%12.15);
      b.box(.07+(i%3)*.025,.006,.051,i%3 ? 0xb5a285 : 0xd2c2a2,x,.054,z,{ry:i*.84});
    }
    // The single marked bay leaves the through lane free for the next driver.
    const bayX = BEACH_TURN.left + 2.55;
    for (const dz of [-1.28, 1.28]) b.box(4.55,.009,.075,0xf3e2be,bayX,.056,turnZ+dz);
    b.box(.075,.009,2.63,0xf3e2be,bayX-2.275,.056,turnZ);
    const sign = signMesh('BEACH', '#236e70', '#fff7db', 2.1, .64, 'SHORE ACCESS');
    sign.position.set(BEACH_LANE - 2.65, 1.65, 1.15);
    b.box(.11, 1.65, .11, 0x376661, BEACH_LANE - 2.65, 0, 1.15);
    this.stage.scene.add(sign);
    for (const x of beachBenches) { M.bench(b.push(x, 0, beachBenchZ, Math.PI)); b.pop(); }

    for (let x = x0 + 3; x < x1 - 2; x += 6.5) {
      const k = Math.round(x * 7) % 5;
      const px = x + k * .5;
      if (BEACH_ACCESSES.every(lane => Math.abs(px - lane.x) > lane.halfWidth + .55)) {
        // Keep the service alley continuous as its asphalt gives way to sand at each end.
        const pz = (px < SHORE.left + 8 || px > SHORE.right - 8) ? -20.4-COAST_OFFSET : -18.1 - k * .14-COAST_OFFSET;
        this.obstacles.push({ x0: px-.23, x1: px+.23, z0: pz-.23, z1: pz+.23 });
        M.palm(b.push(px, -.1, pz), 1 + k * .07, (k - 2) * .3); b.pop();
      }
    }
    // Both sails meet the mast. Their hulls stay on the seaward side of the swim rope.
    for (const [x,z,dye,yaw] of [[255,-48,0xf4e8cd,-.35],[276,-53,0xe3af62,.50],[290,-49.5,0xcb7764,-.24]]) {
      b.push(x,-.15,z-COAST_OFFSET,yaw);
      const hull: [number,number][] = [[-1.24,0],[-.92,-.29],[.62,-.36],[1.26,0],[.62,.36],[-.92,.29]];
      b.slab(hull,.22,0x477a84,0,0,0);
      b.slab(hull,.073,0xf4e4c2,0,.21,0);
      b.cyl(.029,.044,2.56,0x917458,-.12,.23,0,{seg:6});
      b.box(1.08,.045,.05,0xa28562,.37,.65,.012);
      b.fin([[0,0],[1.02,0],[0,1.98]],.024,dye,-.075,.69,0);
      b.fin([[-.94,0],[0,.15],[0,1.56]],.022,0xf5ecd9,-.17,.66,-.024);
      b.pop();
    }
    // the marble square at the far end, and the gate to the Luxury District
    const px = GATES[3].x;
    b.box(13.38, 0.02, 12.01, MARBLE, px, 0, -5.995);
    for (let i = 0; i < 6; i++) b.box(13.4, 0.006, 0.08, MARBLE_D, px, 0.02, -1 - i * 2);
    for (let i = 0; i < 5; i++) b.box(0.08, 0.006, 12, MARBLE_D, px - 5.2 + i * 2.6, 0.02, -6);
    b.box(13.4, 0.008, 0.16, GILT, px, 0.02, -0.2);
    M.fountain(b.push(px, 0, -7.0)); b.pop();
    for (const [x, z, s] of [[-3.25, -10.4, 1.15], [5.4, -10.4, 1.15], [-2.7, -4.2, 1.0], [5.6, -4.2, 1.0]] as [number, number, number][]) {
      M.topiary(b.push(px + x, 0, z), s); b.pop();
      this.obstacles.push({ x0: px+x-.35*s, x1: px+x+.35*s, z0: z-.35*s, z1: z+.35*s });
    }
    M.bench(b.push(px - 3.6, 0, -3.0, Math.PI)); b.pop();
    M.bench(b.push(px + 3.6, 0, -3.0, Math.PI)); b.pop();
    // a red carpet under the arch
    b.box(2.4, 0.012, 3.4, 0x8f2f45, px, 0.004, SIDEWALK_Z / 2);
    for (const z of [0.12, SIDEWALK_Z - 0.12]) b.box(2.4, 0.014, 0.1, GILT, px, 0.004, z);
    this.arch(b, GATES[3]);
    this.add(b);
    this.buildProps(232, 290);
    this.buildGate(3);
  }

  /** The Luxury District: a marble avenue, clipped trees between the shops, pale towers behind. */
  private buildLuxury() {
    this.luxuryBuilt = true;
    const b = new Builder();
    for (const lot of FUTURE_LOTS) {
      if (lot.lotX < GATES[3].x) continue;
      const cx = lot.lotX + lot.w / 2;
      b.box(lot.w, 0.02, 10, 0xcbbf9f, cx, 0, -5);
      this.frontFence(b, cx, lot.w, 0xffc23d);
      const sign = signMesh(lot.name, '#39404d', '#ffc23d', 4.4, 1.1, 'COMING SOON');
      sign.position.set(cx, 2.05, -1.12);
      this.stage.scene.add(sign);
    }
    // marble gaps between the shops, each with clipped trees and a gilded rail
    for (const [x, gw] of [[302.2, 3.2], [324, 3.6]] as [number, number][]) {
      b.box(gw, 0.02, 10, MARBLE, x, 0, -5.2);
      M.topiary(b.push(x, 0, -3.4), 1.1); b.pop();
      M.topiary(b.push(x, 0, -7.6), 0.95); b.pop();
      this.frontFence(b, x, gw + 0.2, GILT);
    }
    b.box(1.88, 0.02, 12.01, MARBLE, 346.95, 0, -5.995);
    M.topiary(b.push(346.95, 0, -1.6), 0.8); b.pop();
    // a long lawn with hedges behind the shops, in front of the towers
    const lawnStart = dryBeach.right;
    b.box(LUXURY_END-lawnStart, .06, 5, 0x6fbf73, (lawnStart+LUXURY_END)/2, -.16, -19);
    for (let x = 303; x < LUXURY_END - 1; x += 5.5) {
      drift(b,x,-.1,-19,1.76,'garden');
      M.topiary(b.push(x, -0.12, -18.2 - (Math.round(x) % 2) * 1.4), 1.25); b.pop(); }
    // the works yard at the far end, and the gate to the Industrial Zone
    const px = GATES[4].x;
    b.box(13.38, 0.02, 12.01, CONCRETE, px, 0, -5.995);
    for (let i = 0; i < 6; i++) b.box(13.4, 0.006, 0.08, CONCRETE_D, px, 0.02, -1 - i * 2);
    for (const x of [-6.5, 6.5]) b.box(0.16, 0.008, 12, HAZARD, px + x, 0.02, -6);
    for (let i = 0; i < 8; i++) b.box(0.7, 0.008, 0.16, HAZARD, px - 2.45 + i * 0.7, 0.02, -4.2, { ry: 0.6 });
    // a shipping container on each side, and pallets
    for (const [x, c] of [[px - 5.0, 0x1f6f78], [px + 5.0, 0xe8503a]] as [number, number][]) {
      b.box(2.0, 1.9, 3.6, c, x, 0, -9.6, { r: 0.04 });
      for (let i = 0; i < 4; i++) b.box(2.04, 1.7, 0.06, c, x, 0.1, -11.0 + i * 0.95);
    }
    for (const [x, z] of [[px - 5.0, -3.6], [px - 3.8, -3.2], [px + 3.6, -4.6]] as [number, number][]) {
      b.box(1.0, 0.14, 1.0, 0xb9824f, x, 0, z);
      b.box(0.9, 0.6, 0.9, 0xc9a26b, x, 0.14, z, { r: 0.02 });
    }
    // a water tower behind the arch
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as [number, number][]) b.box(0.18, 6.4, 0.18, 0x5a6472, px + x * 1.0, 0, -9.0 + z * 1.0);
    b.box(2.4, 0.14, 2.4, 0x5a6472, px, 6.3, -9.0);
    b.cyl(1.3, 1.3, 2.0, 0x9aa4b0, px, 6.44, -9.0, { seg: 16 });
    b.cone(1.4, 0.8, 0x7b8794, px, 8.44, -9.0, { seg: 16 });
    for (const x of [-6.0, 6.0]) { b.cyl(0.12, 0.12, 0.9, HAZARD, px + x, 0, -0.6, { seg: 8 }); }
    this.arch(b, GATES[4]);
    this.add(b);
    this.buildBackdrop(BEACH_END, LUXURY_END, 47, 2.1, [0xf3ead8, 0xe6d7f2, 0xfaf3e3, 0xd9cfe8, 0xf0e0c0, 0xdfe3ea]);
    this.buildProps(290, LUXURY_END);
    this.buildGate(4);
  }

  /** The Industrial Zone: concrete yards between the works, chimneys and sheds behind. */
  private buildIndustrial() {
    this.industrialBuilt = true;
    const b = new Builder();
    const square = GATES[4].x + 6.7;
    const factory = BUSINESSES.find((x) => x.id === 'factory');
    const warehouse = BUSINESSES.find((x) => x.id === 'warehouse');
    const fx0 = factory ? factory.lotX : 365;
    const fx1 = factory ? factory.lotX + factory.shell.w : 387;
    const wx0 = warehouse ? warehouse.lotX : 391;
    const wx1 = warehouse ? warehouse.lotX + warehouse.shell.w : 413;
    // concrete strips between the square, the works and the end of the street
    for (const [x0, x1] of [[square, fx0], [fx1, wx0]] as [number, number][]) {
      const w = x1 - x0;
      const cx = (x0 + x1) / 2;
      b.box(w - 0.02, 0.02, 12.01, CONCRETE, cx, 0, -5.995);
      b.box(0.12, 0.008, 11, HAZARD, cx, 0.02, -6.5);
      for (const x of [x0 + 0.6, x1 - 0.6]) b.cyl(0.11, 0.11, 0.9, HAZARD, x, 0, -0.6, { seg: 8 });
      b.box(0.9, 0.14, 0.9, 0xb9824f, cx, 0, -9.5);
      b.box(0.8, 0.5, 0.8, 0x1f6f78, cx, 0.14, -9.5, { r: 0.02 });
    }
    this.buildBackdrop(LUXURY_END, INDUSTRIAL_END, 61, 1.3, [0xbfc5cc, 0xd5d9de, 0xa9b3bd, 0xcfc6b8, 0xb8c4cf, 0xd9d2c4]);
    // a yard of containers behind the works
    const x0 = LUXURY_END;
    const x1 = Math.max(wx1, INDUSTRIAL_END);
    b.box(x1 - x0, 0.06, 5, 0x9aa0a8, (x0 + x1) / 2, -0.16, -49);
    this.obstacles.push({x0,x1,z0:-54,z1:-48});
    const colors = [0x1f6f78, 0xe8503a, 0xf2a51e, 0x3c5a78, 0x57a773];
    for (let x = x0 + 3, i = 0; x < x1 - 3; x += 6.6, i++) {
      // No container stands inside a building that reaches back into the yard.
      if (this.northBlocks.some(n => n.z - 4 < -48.2 && Math.abs(n.x - x - 0.15) < n.w / 2 + 3.25)) continue;
      b.box(6.0, 2.4, 2.3, colors[i % colors.length], x, -0.13, -49.4, { r: 0.04 });
      if (i % 2 === 0) b.box(6.0, 2.4, 2.3, colors[(i + 2) % colors.length], x + 0.3, 2.27, -49.4, { r: 0.04 });
    }
    // chimneys
    for (const [x, h] of [[372, 15], [386, 18], [398, 14], [409, 16]] as [number, number][]) {
      b.cyl(0.9, 1.2, h, 0xb07a63, x, -0.1, -53, { seg: 12 });
      b.cyl(0.95, 0.95, 0.5, 0xf4f1e6, x, h - 2.1, -53, { seg: 12 });
      b.cyl(0.95, 0.95, 0.5, 0xe8503a, x, h - 1.4, -53, { seg: 12 });
    }
    // the square at the far end, and the gate to the Financial District
    const px = GATES[5].x;
    b.box(13.38, 0.02, 12.01, GRANITE, px, 0, -5.995);
    for (let i = 0; i < 6; i++) b.box(13.4, 0.006, 0.08, GRANITE_D, px, 0.02, -1 - i * 2);
    for (let i = 0; i < 7; i++) b.box(0.08, 0.006, 12, GRANITE_D, px - 6 + i * 2, 0.02, -6);
    // a bronze bull on a plinth, and a row of flagpoles behind it
    b.box(2.6, 0.7, 1.6, 0x39404d, px, 0, -7.2, { r: 0.05 });
    b.box(2.7, 0.08, 1.7, GILT, px, 0.7, -7.2);
    b.box(1.6, 0.62, 0.66, 0x8a5a2c, px, 1.12, -7.2, { r: 0.18 });
    b.box(0.6, 0.5, 0.5, 0x8a5a2c, px + 0.95, 1.36, -7.2, { r: 0.14, rz: -0.25 });
    for (const [x, z] of [[-0.6, -0.22], [-0.6, 0.22], [0.55, -0.22], [0.55, 0.22]] as [number, number][]) b.box(0.16, 0.42, 0.16, 0x7a4f26, px + x, 0.78, -7.2 + z);
    for (const s of [-1, 1]) b.cone(0.07, 0.42, 0xf4f1e6, px + 1.25, 1.62, -7.2 + s * 0.2, { rz: -1.0, seg: 6 });
    b.box(0.1, 0.36, 0.1, 0x7a4f26, px - 0.86, 1.2, -7.2, { rz: 0.7 });
    this.buildExchange(b, px);
    M.topiary(b.push(px - 5.6, 0, -3.0), 1.1); b.pop();
    M.topiary(b.push(px + 5.6, 0, -3.0), 1.1); b.pop();
    M.bench(b.push(px - 4.0, 0, -6.0, Math.PI / 2)); b.pop();
    M.bench(b.push(px + 4.0, 0, -6.0, -Math.PI / 2)); b.pop();
    this.arch(b, GATES[5]);
    this.add(b);
    this.buildProps(LUXURY_END, INDUSTRIAL_END);
    this.buildGate(5);
  }

  /**
   * The Stock Exchange at the back of the square behind the bull: steps, a portico of columns
   * under a pediment, a ticker board in front, and the pad on the pavement where a company lists.
   */
  private buildExchange(b: Builder, px: number) {
    // steps up to the podium
    b.box(12.6, 0.16, 1.5, MARBLE_D, px, 0, -11.35);
    b.box(12.0, 0.16, 1.1, MARBLE, px, 0.16, -11.55);
    b.box(11.4, 0.16, 0.7, MARBLE_D, px, 0.32, -11.75);
    b.box(11.4, 0.48, 8.4, MARBLE_D, px, 0, -16.2);
    // the hall, its doors and tall windows
    b.box(10.2, 6.4, 6.6, MARBLE, px, 0.48, -16.8);
    b.box(1.7, 3.3, 0.06, 0x39404d, px, 0.48, -13.5, { r: 0.04 });
    b.box(1.9, 0.18, 0.08, GILT, px, 3.78, -13.48);
    for (const s of [-1, 1]) {
      b.box(1.1, 2.6, 0.05, 0x9fcde8, px + s * 3.1, 1.6, -13.5);
      b.box(1.2, 0.12, 0.08, MARBLE_D, px + s * 3.1, 1.5, -13.46);
    }
    // the portico
    for (let i = 0; i < 6; i++) {
      const x = px - 4.5 + i * 1.8;
      b.box(0.8, 0.2, 0.8, MARBLE_D, x, 0.48, -12.6);
      b.cyl(0.29, 0.33, 5.2, MARBLE, x, 0.68, -12.6, { seg: 12 });
      b.box(0.82, 0.22, 0.82, MARBLE_D, x, 5.88, -12.6);
    }
    b.box(11.4, 0.9, 2.0, MARBLE, px, 6.1, -12.95);
    b.box(11.6, 0.16, 2.1, MARBLE_D, px, 6.96, -12.95);
    // the pediment: stepped infill under two sloping cornices
    for (const [y, w] of [[7.12, 8.6], [7.6, 5.6], [8.08, 2.6]] as [number, number][]) b.box(w, 0.48, 0.5, MARBLE, px, y, -12.3);
    for (const s of [-1, 1]) b.box(6.1, 0.24, 0.8, MARBLE_D, px + s * 2.85, 7.95, -12.3, { rz: -s * 0.322 });
    b.sphere(0.32, GILT, px, 7.62, -12.0, { seg: 10 });
    // a flag either side of the steps
    for (const s of [-1, 1]) {
      b.cyl(0.07, 0.07, 6.6, 0xdfe3ea, px + s * 6.0, 0, -10.9, { seg: 6 });
      b.box(1.2, 0.72, 0.03, s < 0 ? 0x2fa66a : 0xffc23d, px + s * 6.0 + 0.62, 5.6, -10.9);
    }
    // the ticker board's posts and frame (the line itself is setTicker's)
    for (const s of [-1, 1]) b.box(0.14, 2.3, 0.14, 0x39404d, px + s * 3.4, 0, -9.7);
    b.box(7.2, 0.9, 0.14, 0x22262e, px, 2.05, -9.72, { r: 0.04 });
    // the pad on the pavement, and its sign
    const ex = EXCHANGE;
    b.cyl(ex.r, ex.r, 0.03, 0x2fa66a, ex.x, 0.0, ex.z, { seg: 24 });
    b.torus(ex.r, 0.06, GILT, ex.x, 0.04, ex.z, { rx: Math.PI / 2, seg: 24 });
    b.cyl(0.16, 0.26, 0.3, GILT, ex.x, 0.03, ex.z, { seg: 10 });
    b.sphere(0.06, GILT, ex.x, 0.36, ex.z, { seg: 6 });
    // its sign stands on the square just behind the pad, clear of the gate's billboard
    const sx = ex.x - 0.9;
    for (const d of [-1.3, 1.3]) b.box(0.12, 1.15, 0.12, 0x39404d, sx + d, 0, -0.62);
    b.box(2.86, 1.0, 0.1, GILT, sx, 1.0, -0.66, { r: 0.04 });
    const sign = signMesh('STOCK EXCHANGE', '#1f7a4c', '#ffffff', 2.74, 0.9, 'STAND ON THE BELL');
    sign.position.set(sx, 1.5, -0.6);
    this.stage.scene.add(sign);
    const night = new NightBuilder();
    night.fixture(ex.x, 0.4, ex.z, 0.5, 0xffd27a, 2.6, 0.58);
    this.stage.scene.add(night.build());
    this.exchangeBuilt = true;
    this.setTicker(this.tickerLine);
  }

  /** What the Stock Exchange's ticker board shows. */
  setTicker(line: string) {
    this.tickerLine = line;
    if (!this.exchangeBuilt) return;
    if (this.ticker) disposeObject(this.ticker);
    this.ticker = signMesh(line, '#0f1a14', '#3df58a', 6.9, 0.66);
    this.ticker.position.set(GATES[5].x, 2.5, -9.63);
    this.stage.scene.add(this.ticker);
  }

  /** The Financial District: granite plazas, glass towers behind the shops, and the gate to the International Hub. */
  private buildFinancial() {
    this.financialBuilt = true;
    const b = new Builder();
    const glow = new Builder();
    const mall = BUSINESSES.find((x) => x.id === 'mall');
    const mx0 = mall ? mall.lotX : 431;
    const mx1 = mall ? mall.lotX + mall.shell.w : 467;
    // granite between the square and the mall, and from the mall to the next square
    for (const [x0, x1] of [[GATES[5].x + 6.7, mx0], [mx1, FINANCIAL_END]] as [number, number][]) {
      if (x1 - x0 < 2) continue;
      const w = x1 - x0;
      const cx = (x0 + x1) / 2;
      b.box(w - 0.02, 0.02, 12.01, GRANITE, cx, 0, -5.995);
      for (let i = 0; i < 6; i++) b.box(w, 0.006, 0.08, GRANITE_D, cx, 0.02, -1 - i * 2);
      M.topiary(b.push(cx, 0, -3.2), 1.0); b.pop();
      M.topiary(b.push(cx, 0, -8.6), 1.15); b.pop();
    }
    // glass towers well behind the shops, clear of the planes coming in to land at the airport
    const towers: [number, number, number, number][] = [
      [418, 9, 30, 0x7fb4d2], [429, 8, 38, 0x9cc8e0], [440, 10, 26, 0x6aa3c4], [452, 9, 44, 0x8fc3df], [463, 9, 34, 0x7aaecb],
    ];
    for (const [x, w, h, c] of towers) {
      const z = SKYLINE.runwayZ - 35 - 4 * Math.cos(x);
      b.box(w, h, 9, c, x, -0.16, z);
      // mullions and floor bands
      for (let k = 1; k < 4; k++) b.box(0.18, h, 0.06, 0xe9f2f8, x - w / 2 + (w * k) / 4, -0.16, z + 4.53);
      for (let y = 3; y < h - 1; y += 3) b.box(w + 0.04, 0.16, 0.06, 0xdfe9f0, x, y, z + 4.54);
      b.box(w - 1.2, 1.2, 7.6, 0x5a6472, x, h - 0.16, z);
      b.box(w + 0.2, 0.3, 9.2, 0xe9f2f8, x, h - 0.3, z);
      for (let k = 0; k < 4; k++) glow.box(1.1, 0.8, 0.05, 0xffe9a8, x - w / 2 + 1.4 + ((k * 3 + Math.round(x)) % 5) * 1.5, 2 + ((k * 7 + Math.round(h)) % 6) * 3, z + 4.6);
    }
    // the square at the far end, and the gate to the International Hub
    const px = GATES[6].x;
    b.box(13.38, 0.02, 12.01, TERRAZZO, px, 0, -5.995);
    for (let i = 0; i < 6; i++) b.box(13.4, 0.006, 0.08, TERRAZZO_D, px, 0.02, -1 - i * 2);
    // Leave the centre aisle clear from the gate to the highway.
    b.push(-4.9,0,0);
    b.cyl(1.3, 1.45, 0.6, 0x39404d, px, 0, -7.2, { seg: 16 });
    b.cyl(1.36, 1.36, 0.06, GILT, px, 0.6, -7.2, { seg: 16 });
    b.cyl(0.12, 0.16, 0.7, GILT, px, 0.66, -7.2, { seg: 8 });
    b.sphere(1.0, 0x3f8fd8, px, 2.3, -7.2, { seg: 16 });
    for (const [x, y, z, s] of [[-0.35, 2.6, 0.55, 0.42], [0.45, 2.1, 0.62, 0.36], [-0.1, 1.8, 0.7, 0.3], [0.2, 2.9, 0.4, 0.3]] as [number, number, number, number][]) {
      b.sphere(s, 0x57c785, px + x, y, -7.2 + z, { seg: 8, sz: 0.5 });
    }
    b.torus(1.2, 0.05, GILT, px, 2.3, -7.2, { rx: Math.PI / 2 - 0.4, seg: 24 });
    b.pop();
    const flags = [0xe2507a, 0xffc23d, 0x4c8df6, 0x2fa66a, 0xe8503a, 0xa36bf2, 0x29b6c9];
    for (let i = 0; i < 7; i++) {
      const x = px - 6 + i * 1.52;
      if(Math.abs(x-px)<3.4)continue;
      b.cyl(0.07, 0.07, 6.2, 0xdfe3ea, x, 0, -11.2, { seg: 6 });
      b.box(1.1, 0.68, 0.03, flags[i], x + 0.58, 5.2, -11.2);
      b.box(1.12, 0.16, 0.035, 0xffffff, x + 0.58, 5.46, -11.2);
    }
    M.topiary(b.push(px - 5.6, 0, -3.0), 1.1); b.pop();
    M.topiary(b.push(SKYLINE.visitorSecurity.x + 2.39, 0, -3.1), 1.1); b.pop();
    this.obstacles.push({x0:px-6.35,x1:px-3.45,z0:-8.65,z1:-5.75});
    M.bench(b.push(px + 3.65, 0, -5.45, -Math.PI / 2)); b.pop();
    this.arch(b, GATES[6]);
    this.add(b);
    this.stage.scene.add(glow.mesh(nightLens, false));
    this.buildBackdrop(INDUSTRIAL_END, 446, 83, 1.6, [0xdfe3ea, 0xc9d6e3, 0xf1ece0, 0xb8c4cf, 0xe6e9ee]);
    this.buildProps(INDUSTRIAL_END, FINANCIAL_END);
    this.buildGate(6);
  }

  /**
   * The International Hub: the airport's apron and runway behind the terminal, a control tower,
   * a hangar, and a car park closing off the end of the street.
   */
  private buildInternational() {
    this.internationalBuilt = true;
    const b = new Builder();
    const glow = new Builder();
    const airport = BUSINESSES.find((x) => x.id === 'airport');
    const ax0 = airport ? airport.lotX : 485;
    const ax1 = airport ? airport.lotX + airport.shell.w : 525;
    // terrazzo either side of the terminal
    for (const [x0, x1] of [[GATES[6].x + 6.7, ax0], [ax1, 531]] as [number, number][]) {
      if (x1 - x0 < 1) continue;
      const cx = (x0 + x1) / 2;
      b.box(x1 - x0 - 0.02, 0.02, 12.01, TERRAZZO, cx, 0, -5.995);
      for (let i = 0; i < 6; i++) b.box(x1 - x0, 0.006, 0.08, TERRAZZO_D, cx, 0.02, -1 - i * 2);
    }
    // a bus stop for the airport shuttle
    const runway = new NightBuilder();
    this.stage.scene.add(busShelter(b, glow, runway, airportShuttle, ax1 + 2.6, 0.022, -2.2, 0));
    // apron behind the terminal, from the square to the end of the ground
    const x0 = FINANCIAL_END;
    const x1 = GROUND_END;
    b.box(x1 - x0, 0.04, 26, TARMAC, (x0 + x1) / 2, -0.15, -27);
    apronLandscape(b, runway);
    taxiways(b, runway);
    runwayMarkings(b, runway, x0, x1);
    for (let x = ax0 + 2; x < x1; x += 3) b.box(1.6, 0.006, 0.14, 0xfdfdf8, x, -0.105, -19.2);
    // the stand: a lead-in line and a stop bar
    b.box(0.135, 0.006, 2.8, 0xe3ba68, ax0 + SKYLINE.standX + AIRLINER.noseWheelX * AIRLINER.lengthScale, -.092, SKYLINE.standZ);
    // the runway, with white edges and blue lights on the connecting taxiways
    const { runwayZ, runwayWidth } = SKYLINE;
    const runwayHalf = runwayWidth / 2;
    b.box(x1 - x0, 0.04, runwayWidth, 0x5a6070, (x0 + x1) / 2, -0.15, runwayZ);
    for (let x = x0 + 15; x < x1 - 14; x += 8) b.box(4.4, 0.006, 0.3, 0xfdfdf8, x, -0.105, runwayZ);
    for (const side of [-1, 1]) b.box(x1 - x0, 0.006, 0.2, 0xfdfdf8, (x0 + x1) / 2, -0.105, runwayZ + side * (runwayHalf - .4));
    for (let x = x0; x < x1; x += 6) for (const side of [-1, 1]) {
      const z = runwayZ + side * (runwayHalf + .2);
      b.cyl(0.1, 0.1, 0.12, 0xfdfdf8, x, -0.12, z, { seg: 6 });
      glow.sphere(0.085, 0xfff0cd, x, 0.055, z, { seg: 6 });
      runway.halo(x, 0.09, z, 0.56, 0xffefd6, 0.77);
      runway.pool(x, z, 0.67, 0xf3deb5, { y: -0.085, strength: 0.13 });
    }
    // control tower and a hangar behind the apron
    const windsock = airfieldWindsock();
    this.stage.scene.add(windsock.group); this.windsock = windsock.sock;
    b.box(37,.06,18,0x747e82,ax1+48,-.19,-88);
    const tx = ax1 + 26, tz = -88;
    airfieldBuildings(this.stage.scene,b,glow,tx,tz);
    glow.sphere(0.2, 0xff5a4a, tx, 21.7, tz, { seg: 8 });
    runway.halo(tx, 21.7, tz, 1.4, 0xff5a4a, 1.0);
    this.stage.scene.add(runway.build());
    // the far end: a multi-storey car park across the end of the street
    const ex = 539.5;
    b.box(12, 0.5, 12, TERRAZZO_D, ex, 0, -6.5);
    b.box(11, 7.4, 10, 0xd5d9de, ex, 0.5, -7.2);
    for (let k = 0; k < 3; k++) {
      b.box(11.1, 0.5, 10.1, 0xb5bcc6, ex, 0.5 + 2.3 * k + 1.7, -7.2);
      b.box(10.4, 1.3, 0.05, 0x3a3e4a, ex, 0.5 + 2.3 * k + 0.4, -2.17);
      for (let i = 0; i < 3; i++) glow.box(1.4, 0.3, 0.05, 0xffe9a8, ex - 3.5 + i * 3.5, 0.5 + 2.3 * k + 1.0, -2.1);
    }
    b.box(11.4, 0.3, 10.4, 0xe2507a, ex, 7.9, -7.2);
    this.add(b);
    this.stage.scene.add(glow.mesh(nightLens, false));
    this.buildProps(FINANCIAL_END, 535);
    const sign = signMesh('AIRPORT PARKING', '#e2507a', '#ffffff', 7, 1.0);
    sign.position.set(ex, 7.2, -2.0);
    this.stage.scene.add(sign);
  }

  /** Static collision for everything that is not a shop. */
  private buildCollision() {
    const o = this.obstacles;
    o.push({x0:picnicShelf.x-.78,x1:picnicShelf.x+.78,z0:picnicShelf.z-.28,z1:picnicShelf.z+.28});
    o.push(...securityFootprints(SKYLINE.visitorSecurity));
    const deck = SKYLINE.terrace;
    for (const side of [-1,1]) o.push({x0:deck.x+side*3.22-.055, x1:deck.x+side*3.22+.055, z0:deck.z-2.28, z1:deck.z+2.49});
    o.push({x0:deck.x-3.22,x1:deck.x+3.22,z0:deck.z-2.33,z1:deck.z-2.23},
      {x0:deck.x-2.02,x1:deck.x+2.02,z0:deck.z-.26,z1:deck.z+.33},
      {x0:deck.x+2.0,x1:deck.x+2.58,z0:deck.z-1.32,z1:deck.z-.73},
      {x0:deck.x-2.84,x1:deck.x-2.60,z0:deck.z+1.39,z1:deck.z+1.60});
    o.push(...gardenFurnitureObstacles(),...lawnObstacles,...beachFurnitureObstacles);
    o.push({ x0: -16.5, x1: -3.5, z0: 17.22, z1: 17.4 },
      { x0: 81.8, x1: 84.2, z0: 21.65, z1: 23.95 },
      { x0: 32.65, x1: 35.35, z0: 34.125, z1: 35.875 },
      { x0: 40.65, x1: 43.35, z0: 34.125, z1: 35.875 });
    for (const gate of GATES) for (const side of [-1, 1]) {
      const x = gate.x + side * 3.98;
      o.push({ x0: x - .33, x1: x + .33, z0: -2.63, z1: -1.97 });
    }
    for (const {x,z} of beachRampLights)
      o.push({x0:x-.16,x1:x+.16,z0:z-.16,z1:z+.16});
    // Land stays continuous around shop corners and along the entire dry shoreline.
    // The water outside the marked swimming cove and the actual map edges are solid.
    o.push({ x0: SEAFRONT.left, x1: BEACH_SWIM.x0, z0: -135, z1: BEACH_SWIM.z1 },
      { x0: BEACH_SWIM.x1, x1: SEAFRONT.right, z0: -135, z1: BEACH_SWIM.z1 },
      { x0: BEACH_SWIM.x0, x1: BEACH_SWIM.x1, z0: -135, z1: BEACH_SWIM.z0 },
      { x0: WORLD_X0-3, x1: WORLD_X0, z0: -70, z1: 52 }, this.eastWall,
      { x0: WORLD_X0-3, x1: -631, z0: -244, z1: -68 },
      { x0: -221, x1: SEAFRONT.left, z0: -244, z1: -68 },
      { x0: -632, x1: -220, z0: -244, z1: -226 },
      { x0: SEAFRONT.right, x1: 620, z0: -135, z1: -68 },
      { x0: WORLD_X0-3, x1: -60, z0: 49, z1: 215 },
      { x0: -60, x1: -43, z0: 83, z1: 215 },
      { x0: 55, x1: 620, z0: 83, z1: 215 },
      { x0: -43, x1: 55, z0: 115, z1: 215 },
      ...[-1,1].map(s=>({x0:6+s*41-8,x1:6+s*41+8,z0:96,z1:115})),
      { x0: 620, x1: WORLD_END+3, z0:-135, z1:-130 },
      { x0: 620, x1: WORLD_END+3, z0:210, z1:215 },
      { x0:533.5,x1:545.5,z0:-12.5,z1:-.5 },
      { x0: GATES[3].x - 1.6, x1: GATES[3].x + 1.6, z0: -8.6, z1: -5.4 });

  }

  /** The fenced yard east of the burger shop, replaced by the wing when it is built. */
  setYard(expanded: boolean) {
    const burger = BUSINESSES[0];
    const ex = burger.shell.expand!;
    const x0 = burger.lotX + burger.shell.w + 0.3;
    // Mutate in place: sites hold a reference to this array.
    for (let i = this.obstacles.length - 1; i >= 0; i--) if ((this.obstacles[i] as any).yard) this.obstacles.splice(i, 1);
    if (this.yard) { this.yard.traverse((n) => (n as THREE.Mesh).geometry?.dispose()); this.yard.removeFromParent(); this.yard = null; }
    if (expanded) return;
    const b = new Builder();
    const cx = x0 + ex.w / 2;
    b.box(ex.w - 0.3, 0.02, 11, GRASS_D, cx, 0, -6);
    M.fence(b.push(cx, 0, -0.1), ex.w - 0.4, 0xf2efe6); b.pop();
    M.floweringTree(b.push(cx + 1.5, 0, -8), 1.17, 5); b.pop();
    M.bush(b.push(cx - 2.2, 0, -3), 1.2); b.pop();
    M.bush(b.push(cx + 2.4, 0, -4.4), 1.0); b.pop();
    b.box(0.14, 1.5, 0.14, 0x6b7280, cx - 1.5, 0, -1.3);
    b.box(2.6, 0.9, 0.1, 0x39404d, cx - 1.5, 1.1, -1.3, { r: 0.04 });
    const g = new THREE.Group();
    g.add(b.mesh());
    const sign = signMesh('EXPANSION', '#39404d', '#ffc23d', 2.4, 0.6, 'YOUR NEXT WING');
    sign.position.set(cx - 1.5, 1.55, -1.24);
    g.add(sign);
    this.stage.scene.add(g);
    this.yard = g;
    const box: AABB & { yard?: boolean } = { x0: x0 - 0.3, x1: x0 + ex.w, z0: -1, z1: 0.02 };
    box.yard = true;
    this.obstacles.push(box);
  }

  /** Find an entry point upstream of all observers, including overlapping camera ranges. */
  trafficEntry(x: number, side: number, playerX: number, friends?: readonly {x: number}[]) {
    const radius = this.stage.trafficViewRadius;
    let previous: number;
    do {
      previous = x;
      if (Math.abs(x-playerX) < radius) x = playerX + side*(radius+1);
      if (friends) for (const friend of friends) {
        // Remote clients can be landscape tablets; their zoom is local to each device.
        const reach = Math.max(70, radius);
        if (Math.abs(x-friend.x) < reach) x = friend.x + side*(reach+1);
      }
    } while (x !== previous);
    return x;
  }

  /** Cars already on the road brake behind the plough in their regular movement step. */
  setPlough(x: number | null) {
    this.plough = x;
  }

  homeVehicleBlocked?: (next:Body,from?:Body)=>boolean;
  homeCarLimit?: (x: number) => number;

  update(dt: number, playerX: number, rider?: RoadUser, friends?: readonly RoadUser[], seconds=this.fountain.time.value) {
    this.crossing(seconds,rider,friends);
    this.birds(seconds,playerX,rider?.z??0,this.stage.night,this.raining);
    this.scenery(seconds,playerX,rider?.z??0);
    this.updateHighway?.(dt,playerX,rider,friends);
    this.updateBay?.(dt,playerX,rider,friends,seconds,this.raining);
    for(const s of this.signals){
      const phase=(seconds+Math.abs(s.x)*.14)%22;
      const light=phase<13?0:phase<15?1:2;
      s.stop=light!==0;
      s.lenses.forEach((m,i)=>m.visible=i===light);
    }
    this.fountain.time.value = (this.fountain.time.value + dt) % (Math.PI * 10);
    if (this.windsock && Math.abs(playerX-SKYLINE.lotX)<72) {
      this.windsock.rotation.y=.33+.23*Math.sin(this.fountain.time.value*.6);
      this.windsock.rotation.z=.08+.065*Math.sin(this.fountain.time.value*2.4);
    }
    if (rider) this.garden.updateShow(dt, rider, friends ?? [], this.playGardenNote);
    this.garden.updateFireflies(this.fountain.time.value, playerX);
    if (playerX > -35 && playerX < 110) {
      for (const [i,arm] of this.garden.swings.entries()) {
        const occupied = (p: RoadUser) => seatedInGarden(p.x,p.z)?.swing === i;
        arm.rotation.x = (rider && occupied(rider)) || friends?.some(occupied) ? swingAngle(i) : 0;
      }
      this.garden.spill.scale.y = 1 + .055 * Math.sin(this.fountain.time.value * 4);
    }
    const inSight = playerX + this.stage.trafficViewRadius;
    if (!this.eastBuilt && inSight > 46) this.buildEast();
    if (!this.commercialBuilt && inSight > 88) this.buildCommercial();
    if (!this.downtownBuilt && inSight > 152) this.buildDowntown();
    if (!this.beachBuilt && inSight > 232) this.buildBeach();
    if (!this.luxuryBuilt && inSight > 290) this.buildLuxury();
    if (!this.industrialBuilt && inSight > LUXURY_END) this.buildIndustrial();
    if (!this.financialBuilt && inSight > INDUSTRIAL_END) this.buildFinancial();
    if (!this.internationalBuilt && inSight > FINANCIAL_END) this.buildInternational();
    // A passing car finishes its visible journey before it can re-enter upstream.
    const reach = Math.max(70, this.stage.trafficViewRadius + 6);
    let entry = playerX + reach + 8;
    for (const t of this.traffic) {
      if (t.x >= playerX - reach && t.x <= playerX + 2*reach) continue;
      while (this.traffic.some(other => other !== t && Math.abs(other.x-entry)<7) ||
        this.homeVehicleBlocked?.(meshBody(t.mesh,entry,ROAD.westbound,t.mesh.rotation.y)) ||
        this.blocksVehicle(meshBody(t.mesh,entry,ROAD.westbound,t.mesh.rotation.y),undefined,t.mesh,t.bounds)) entry += 9;
      t.x = entry;
      t.velocity=0;
      t.speed = 5 + Math.random() * 3;
      entry += 14 + Math.random() * 10;
    }
    this.traffic.sort((a, b) => a.x - b.x);
    let ahead = -Infinity;
    for (const t of this.traffic) {
      let limit = Math.max(ahead + 5.3, this.homeCarLimit?.(t.x) ?? -Infinity);
      if (this.plough !== null && t.x >= this.plough - 4) limit = Math.max(limit, this.plough + 6.6);
      limit = Math.max(limit, yieldingLimit(t.x, rider));
      if (friends) for (const friend of friends) limit = Math.max(limit, yieldingLimit(t.x, friend));
      for(const s of this.signals) if(s.stop && t.x>=s.x+4.55) limit=Math.max(limit,s.x+4.55);
      const target=Math.min(t.speed,Math.sqrt(8*Math.max(0,t.x-limit)));
      const old=t.velocity;
      t.velocity=Math.min(target,old+3*dt);
      const from=meshBody(t.mesh,t.x,ROAD.westbound,-Math.PI/2);
      const blocked=(step:number)=>{
        const next={...from,x:from.x-step};
        return this.blocksVehicle(next,from,t.mesh,t.bounds)||this.homeVehicleBlocked?.(next,from);
      };
      // Service vehicles can turn across the lane between two traffic ticks.
      if(t.velocity>0 && blocked(t.velocity*dt+(old===0?1.1:.62)))t.velocity=0;
      t.x-=Math.min(t.velocity*dt,Math.max(0,t.x-limit));
      const medical=t.mesh===this.ambulance.mesh;
      if(medical){
        const dx=t.x-playerX;
        const range=Math.hypot(dx,ROAD.westbound-(rider?.z??0));
        this.ambulance.update(seconds,this.stage.night,range,t.velocity<old||t.velocity===0);
        if(this.stage.night>.55 && range<29 && t.velocity>1){
          const volume=(1-THREE.MathUtils.smoothstep(range,3,29))*this.stage.night;
          this.siren?.(volume,dx>0);
        }
      }
      t.bounds.x0 = t.x - (medical?2.22:1.85);
      t.bounds.x1 = t.x + (medical?2.22:1.85);
      ahead = t.x;
      sweepGlass(t.mesh,this.raining && Math.abs(playerX-t.x)<45,seconds);
      if(!medical)setCarSignals(t.mesh,false,t.velocity<old || t.velocity===0 ? 1 : 0);
      placeRoadCar(t.mesh,t.x,ROAD.westbound,-Math.PI/2);
    }
  }
}
