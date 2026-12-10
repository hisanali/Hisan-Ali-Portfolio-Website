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
}
export type CarAction = 'drive' | 'park' | 'join' | 'exit' | 'return';
export const DRIVE: CarLocation = { x: (HOME.garage.x0 + HOME.garage.x1) / 2, z: -2.42, rot: 0 };
export const HOUSE_BAYS = ['garage', 'driveway'] as const;
export type HomeBay = typeof HOUSE_BAYS[number];
export const HOME_PARKING: Record<HomeBay, CarLocation> = {
  garage: { x: DRIVE.x, z: (HOME.garage.z0 + HOME.garage.z1) / 2, rot: 0 },
  driveway: { x: -14.1, z: -1.94, rot: 0 },
};
export const homeCar = (bay: HomeBay): HomeCarState => ({ ...HOME_PARKING[bay], bay, driving: false });
export const homeParkingFor = (car: HomeCarState): HomeCarState =>
  car.bay ? homeCar(car.bay) : { ...DRIVE, driving: false };
export const CAR_REACH = 3.15;
export const nearCar = (a: CarLocation | { x: number; z: number }, b: CarLocation, reach = CAR_REACH) =>
  Math.hypot(a.x - b.x, a.z - b.z) <= reach;

export const atHome = (c: HomeCarState) => !c.driving && nearCar(c, c.bay ? HOME_PARKING[c.bay] : DRIVE, 0.5);

export function besideCar(p: { x: number; z: number }, car: CarLocation) {
  if (!nearCar(p,car)) return false;
  const g = HOME.garage;
  if (car.x < g.x0 || car.x > g.x1 || car.z < g.z0 || car.z > g.z1) return true;
  return p.x > g.x0 && p.x < g.x1 && p.z > g.z0 && p.z < g.z1;
}
