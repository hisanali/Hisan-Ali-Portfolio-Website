// Everything on wheels that a player can take the wheel of: how big it is, how it goes, where its
// driver sits and which door opens.

import type { VehicleKind } from '../online/home-car';
import { cabin } from '../gfx/car-seats';

export type DriveKind = VehicleKind | 'scooter';
export const DRIVE_KINDS: DriveKind[] = ['car', 'taxi', 'pickup', 'van', 'truck', 'bus', 'scooter'];

export interface VehicleSpec {
  /** Half width, half length, and how far the axles are from the middle. */
  hw: number; hd: number; axle: number;
  /** Metres a second flat out, forwards and backwards, how hard it pulls away, and how sharply it turns. */
  top: number; back: number; pull: number; turn: number;
  name: string;
  /** Where the driver's root goes. */
  seat: { x: number; y: number; z: number };
  /** The driver can be seen while driving; otherwise the body hides them once the door is shut. */
  open: boolean;
  /** The piece of the body that swings. The hinge is at its front edge. +x is the left side seen from behind. */
  door?: { side: 1 | -1; x: number; z0: number; z1: number; y0: number; y1: number };
}

const seat = { x: -cabin.side, y: 0, z: cabin.front };
export const VEHICLES: Record<DriveKind, VehicleSpec> = {
  car: { hw: 0.92, hd: 1.86, axle: 1.18, top: 21.5, back: 6.5, pull: 9, turn: 2.05, name: 'car', seat, open: true, door: { side: -1, x: 0.66, z0: -0.37, z1: 0.5, y0: 0.4, y1: 1.1 } },
  taxi: { hw: 0.92, hd: 1.86, axle: 1.18, top: 20, back: 6.5, pull: 8.5, turn: 2.05, name: 'taxi', seat, open: true, door: { side: -1, x: 0.66, z0: -0.37, z1: 0.5, y0: 0.4, y1: 1.86 } },
  pickup: { hw: 0.98, hd: 2.2, axle: 1.4, top: 19.5, back: 6, pull: 7.5, turn: 1.85, name: 'pickup', seat: { x: -0.4, y: 0.1, z: 0.42 }, open: false, door: { side: -1, x: 0.7, z0: 0.05, z1: 1.05, y0: 0.5, y1: 1.72 } },
  van: { hw: 0.98, hd: 2.35, axle: 1.45, top: 18, back: 6, pull: 6.5, turn: 1.75, name: 'van', seat: { x: -0.42, y: 0.18, z: 1.0 }, open: false, door: { side: -1, x: 0.7, z0: 0.6, z1: 1.55, y0: 0.5, y1: 2.0 } },
  truck: { hw: 1.14, hd: 3.05, axle: 2, top: 16.5, back: 5, pull: 5, turn: 1.4, name: 'lorry', seat: { x: -0.5, y: 0.45, z: 2.3 }, open: false, door: { side: -1, x: 0.8, z0: 1.85, z1: 2.95, y0: 0.62, y1: 2.3 } },
  bus: { hw: 1.08, hd: 2.72, axle: 1.65, top: 16, back: 5, pull: 5, turn: 1.4, name: 'bus', seat: { x: -0.45, y: 0.1, z: 1.7 }, open: false, door: { side: 1, x: 0.85, z0: -0.22, z1: 0.98, y0: 0.42, y1: 2.24 } },
  scooter: { hw: 0.42, hd: 0.95, axle: 0.62, top: 17, back: 3, pull: 8, turn: 2.4, name: 'scooter', seat: { x: 0, y: 0, z: 0 }, open: true },
};

/** Settings 60, 80 and 100: an easy cruise, a brisk drive, and everything it has. */
export const PACES = [60, 80, 100] as const;
export const paceOf = (speed: number) => speed <= 60 ? 0.4 : speed <= 80 ? 0.66 : 1;
