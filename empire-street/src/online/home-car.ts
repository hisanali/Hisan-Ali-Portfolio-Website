import { HOME } from '../config/home';

/** Live only. One car per owner. An empty driveway is where a fresh session starts. */
export interface CarLocation {
  x: number;
  z: number;
  rot: number;
}
export interface HomeCarState extends CarLocation {
  driving: boolean;
  guest?: number;
}
export type CarAction = 'drive' | 'park' | 'join' | 'exit';
export const DRIVE: CarLocation = { x: (HOME.garage.x0 + HOME.garage.x1) / 2, z: -2.42, rot: 0 };
export const CAR_REACH = 3.15;
export const nearCar = (a: CarLocation | { x: number; z: number }, b: CarLocation, reach = CAR_REACH) =>
  Math.hypot(a.x - b.x, a.z - b.z) <= reach;

export const atHome = (c: HomeCarState) => !c.driving && nearCar(c, DRIVE, 0.5);
