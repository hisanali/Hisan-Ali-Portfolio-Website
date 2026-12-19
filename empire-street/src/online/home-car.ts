import {isBoat,slips} from '../config/marina';
import {motors,modelFor} from '../config/motors';
import { HOME } from '../config/home';

/** Live locations reset on ordinary re-entry. Older clients start at DRIVE. */
export interface CarLocation {
  x: number;
  z: number;
  rot: number;
}
export interface HomeCarState extends CarLocation {
  bay?: HomeBay;
  driving: boolean;
  guest?: number;
  riders?: number[];
  fuel?: number;
  dirt?: number;
}
export type CarAction = 'drive' | 'park' | 'join' | 'exit' | 'return';
export const DRIVE: CarLocation = { x: (HOME.garage.x0 + HOME.garage.x1) / 2, z: -2.42, rot: 0 };
const START_BAYS = ['garage', 'driveway', 'wheelEast', 'wheelWest', 'ridgeEast', 'ridgeWest'] as const;
export type VehicleKind = 'car' | 'taxi' | 'bus' | 'pickup' | 'truck' | 'van';
export const fleet = {
  westBus: [-37.6,'bus'], westVan: [-25.2,'van'],
  palaceCab: [12,'taxi'], plazaCar: [18.2,'car'], coffeeCar: [36.8,'car'], marketVan: [55.4,'van'],
  gardenBus:[74,'bus'], creamCar:[92.6,'car'], washCar:[105,'car'], fuelPickup:[111.2,'pickup'],
  cabEast:[123.6,'taxi'], cityCar:[148.4,'car'], cinemaBus:[179.4,'bus'], downtownCab:[210.4,'taxi'],
  shoreCab:[278.6,'taxi'], hotelBus:[322,'bus'], cargoTruck:[377.8,'truck'], airportBus:[446,'bus'],
  gardenVisitor:[70,'car'], bakeryVisitor:[67.8,'car'],
  rivaDemo:[motors[0].x,'car'],veloDemo:[motors[1].x,'car'],
  rivaGT:[motors[0].homeX,'car'],veloRS:[motors[1].homeX,'car'],
  speedboat:[slips.speedboat.x,'car'],yacht:[slips.yacht.x,'car'],
} as const;
type FleetKey = keyof typeof fleet;
// Negative owner IDs are stable bay indices on the wire. Append new bays at the end.
export const HOUSE_BAYS = [...START_BAYS,...Object.keys(fleet) as FleetKey[]] as const;
export const vehicleKind = (bay?: HomeBay):VehicleKind => fleet[bay as FleetKey]?.[1] ?? 'car';
export const visitorBay = (bay?:HomeBay) => bay==='gardenVisitor'||bay==='bakeryVisitor';
export function vehicleBody(c:CarLocation & {bay?:HomeBay}){
  if(isBoat(c.bay))return {x:c.x,z:c.z,rot:c.rot,width:1.12,length:c.bay==='yacht'?2.56:2.17};
  const kind=vehicleKind(c.bay);
  const [width,length]=kind==='bus'?[1.14,2.73]:kind==='truck'?[1.23,3.45]:
    kind==='pickup'?[1.04,2.33]:kind==='van'?[.97,2.2]:[.92,1.86];
  return {x:c.x,z:c.z,rot:c.rot,width,length};
}
export const publicBay = (bay?:HomeBay) => !!bay && bay!=='garage' && bay!=='driveway';
export type HomeBay = typeof HOUSE_BAYS[number];
export const HOME_PARKING: Record<HomeBay, CarLocation> = {
  ...Object.fromEntries(Object.entries(fleet).map(([key,[x,kind]])=>[key,
    modelFor(key)?{x,z:key.endsWith('Demo')?49:98,rot:0}:key==='gardenVisitor'?{x,z:18.9,rot:0}:{x,z:kind==='bus'||kind==='truck'?3.82:3.55,rot:Math.PI/2}
  ])) as Record<FleetKey,CarLocation>,
  ...slips,
  garage: { x: DRIVE.x, z: (HOME.garage.z0 + HOME.garage.z1) / 2, rot: 0 },
  wheelEast: { x:-62, z:3.58, rot:Math.PI/2 },
  wheelWest: { x:-75, z:3.58, rot:-Math.PI/2 },
  ridgeEast: { x:-90, z:3.58, rot:Math.PI/2 },
  ridgeWest: { x:-101, z:3.58, rot:-Math.PI/2 },
  driveway: { x: -14.1, z: -1.94, rot: 0 },
};
export const homeCar = (bay: HomeBay): HomeCarState => ({ ...HOME_PARKING[bay], bay, driving: false });
export const homeParkingFor = (car: HomeCarState): HomeCarState =>
  car.bay ? homeCar(car.bay) : { ...DRIVE, driving: false };
export const CAR_REACH = 3.15;
export const nearCar = (a: CarLocation | { x: number; z: number }, b: CarLocation, reach = CAR_REACH) =>
  Math.hypot(a.x - b.x, a.z - b.z) <= reach;

export const atHome = (c: HomeCarState) => !c.driving && nearCar(c, c.bay ? HOME_PARKING[c.bay] : DRIVE, 0.5);

export function besideCar(p: { x: number; z: number }, car: CarLocation & {bay?:HomeBay}) {
  if (!nearCar(p,car,isBoat(car.bay)?3.65:CAR_REACH)) return false;
  const g = HOME.garage;
  if (car.x < g.x0 || car.x > g.x1 || car.z < g.z0 || car.z > g.z1) return true;
  return p.x > g.x0 && p.x < g.x1 && p.z > g.z0 && p.z < g.z1;
}

export function seats(c:HomeCarState) {
  const count = {bus:5,car:3,taxi:3,truck:1,van:1,pickup:1}[vehicleKind(c.bay)];
  return Array.from({length:count},(_,i)=>i ? c.riders?.[i-1] || 0 : c.guest || 0);
}
export function riding(c:HomeCarState|undefined,n:number) {
  return !!c && (c.guest===n || !!c.riders?.includes(n));
}
export function changeSeat(c:HomeCarState,n:number,enter:boolean) {
  const row=seats(c), i=row.indexOf(enter ? 0 : n);
  if(i<0) return;
  row[i]=enter ? n : 0;
  return {...c,guest:row[0] || undefined,riders:row.slice(1)};
}
