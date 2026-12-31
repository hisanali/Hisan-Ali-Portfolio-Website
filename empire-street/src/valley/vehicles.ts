// Everything on wheels that a player can take the wheel of: how big it is, how it goes, where its
// driver sits and which door opens.

import type { VehicleKind } from '../online/home-car';
import { cabin } from '../gfx/car-seats';
import { CAR_STYLES, type CarStyle } from '../gfx/car-styles';

export type DriveKind = VehicleKind | 'scooter' | 'engine' | 'ambulance' | 'patrol' | 'saloon' | 'flatbed' | CarStyle;
export const DRIVE_KINDS: DriveKind[] = ['car', 'taxi', 'pickup', 'van', 'truck', 'bus', 'scooter', 'engine', 'ambulance', 'patrol', 'saloon', 'flatbed', ...CAR_STYLES];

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
  door?: DoorSpec;
}
/** The piece of the body that swings. +x is the left side seen from behind. */
export interface DoorSpec {
  side: 1 | -1;
  /** Its lining, and how far the outer skin is inside the vehicle's widest point. */
  x: number; skin: number;
  z0: number; z1: number; y0: number; y1: number;
  /** Where the panel ends and any window begins. */
  belt: number; tall?: boolean;
  /** One door, or a pair, and how far it swings. */
  leaves?: 1 | 2; swing?: number;
  /** The room inside, and the height of its seat. Open cars show their own. */
  cab: { y0: number; y1: number; z0: number; z1: number; seat: number; /** A low roof that leans in: its height, half width and ends. */ roof?: { y: number; x: number; z0: number; z1: number } };
}

const seat = { x: -cabin.side, y: 0, z: cabin.front };
/** The hardtop cars people keep on their drives. */
const SALOON: VehicleSpec = { hw: 0.91, hd: 1.89, axle: 1.155, top: 21, back: 6.5, pull: 8.8, turn: 2.05, name: 'car', seat: { x: -0.33, y: 0, z: -0.02 }, open: false, door: { side: -1, x: 0.6, skin: 0.03, z0: -0.36, z1: 0.58, y0: 0.33, y1: 1.26, belt: 0.88, tall: true, cab: { y0: 0.3, y1: 0.88, z0: -0.78, z1: 0.86, seat: 0.46, roof: { y: 1.27, x: 0.51, z0: -0.66, z1: 0.14 } } } };
export const VEHICLES: Record<DriveKind, VehicleSpec> = {
  car: { hw: 0.91, hd: 1.89, axle: 1.155, top: 21.5, back: 6.5, pull: 9, turn: 2.05, name: 'car', seat, open: true, door: { side: -1, x: 0.68, skin: 0.03, z0: -0.37, z1: 0.5, y0: 0.4, y1: 1.02, belt: 0.88, cab: { y0: 0.35, y1: 1, z0: -0.4, z1: 0.6, seat: 0.6 } } },
  taxi: { hw: 0.91, hd: 1.89, axle: 1.155, top: 20, back: 6.5, pull: 8.5, turn: 2.05, name: 'taxi', seat, open: true, door: { side: -1, x: 0.68, skin: 0.03, z0: -0.37, z1: 0.5, y0: 0.4, y1: 1.7, belt: 0.88, cab: { y0: 0.35, y1: 1, z0: -0.4, z1: 0.6, seat: 0.6 } } },
  pickup: { hw: 0.98, hd: 2.2, axle: 1.4, top: 19.5, back: 6, pull: 7.5, turn: 1.85, name: 'pickup', seat: { x: -0.36, y: 0, z: 0.5 }, open: false, door: { side: -1, x: 0.72, skin: 0.08, z0: 0, z1: 1.02, y0: 0.5, y1: 1.66, belt: 1.12, tall: true, cab: { y0: 0.46, y1: 1.08, z0: -0.05, z1: 1.3, seat: 0.7, roof: { y: 1.68, x: 0.7, z0: 0, z1: 0.88 } } } },
  van: { hw: 0.98, hd: 2.35, axle: 1.45, top: 18, back: 6, pull: 6.5, turn: 1.75, name: 'van', seat: { x: -0.38, y: 0, z: 0.68 }, open: false, door: { side: -1, x: 0.74, skin: 0.06, z0: 0.5, z1: 1.36, y0: 0.76, y1: 1.62, belt: 1.2, tall: true, cab: { y0: 0.62, y1: 1.1, z0: 0.4, z1: 1.66, seat: 0.6, roof: { y: 1.9, x: 0.78, z0: 0.4, z1: 1.06 } } } },
  truck: { hw: 1.14, hd: 3.05, axle: 2, top: 16.5, back: 5, pull: 5, turn: 1.4, name: 'lorry', seat: { x: -0.5, y: 0, z: 2.3 }, open: false, door: { side: -1, x: 0.9, skin: 0.02, z0: 1.85, z1: 2.9, y0: 0.98, y1: 2.28, belt: 1.42, tall: true, cab: { y0: 0.82, y1: 1.4, z0: 1.7, z1: 3.06, seat: 0.98, roof: { y: 2.3, x: 0.92, z0: 1.7, z1: 2.86 } } } },
  bus: { hw: 1.08, hd: 2.72, axle: 1.65, top: 16, back: 5, pull: 5, turn: 1.4, name: 'bus', seat: { x: -0.45, y: 0, z: 1.7 }, open: false, door: { side: 1, x: 0.92, skin: 0.0, z0: -0.22, z1: 0.98, y0: 0.42, y1: 2.24, belt: 0.72, tall: true, leaves: 2, swing: 1.4, cab: { y0: 0.38, y1: 2.26, z0: -1.4, z1: 2.4, seat: 0.8 } } },
  scooter: { hw: 0.42, hd: 0.95, axle: 0.62, top: 17, back: 3, pull: 8, turn: 2.4, name: 'scooter', seat: { x: 0, y: 0.49, z: -0.2 }, open: true },
  engine: { hw: 1.16, hd: 3.02, axle: 1.8, top: 19, back: 5, pull: 6, turn: 1.4, name: 'fire engine', seat: { x: -0.5, y: 0, z: 2.0 }, open: false, door: { side: -1, x: 0.88, skin: 0.07, z0: 1.7, z1: 2.52, y0: 0.98, y1: 2.32, belt: 1.7, tall: true, cab: { y0: 0.82, y1: 1.7, z0: 1.2, z1: 2.76, seat: 0.98, roof: { y: 2.46, x: 0.93, z0: 1.2, z1: 2.54 } } } },
  ambulance: { hw: 0.98, hd: 2.35, axle: 1.45, top: 20, back: 6, pull: 7.5, turn: 1.75, name: 'ambulance', seat: { x: -0.38, y: 0, z: 0.68 }, open: false, door: { side: -1, x: 0.74, skin: 0.06, z0: 0.5, z1: 1.36, y0: 0.76, y1: 1.62, belt: 1.2, tall: true, cab: { y0: 0.62, y1: 1.1, z0: 0.4, z1: 1.66, seat: 0.6, roof: { y: 1.9, x: 0.78, z0: 0.4, z1: 1.06 } } } },
  patrol: { ...SALOON, top: 22, pull: 9.5, name: 'patrol car' },
  saloon: SALOON,
  bubble: { hw: 0.84, hd: 1.55, axle: 0.985, top: 18.5, back: 6.5, pull: 9.5, turn: 2.35, name: 'bubble car', seat: { x: -0.31, y: 0, z: -0.04 }, open: false, door: { side: -1, x: 0.56, skin: 0.03, z0: -0.42, z1: 0.55, y0: 0.31, y1: 1.31, belt: 0.88, tall: true, cab: { y0: 0.3, y1: 0.9, z0: -0.8, z1: 0.78, seat: 0.46, roof: { y: 1.32, x: 0.48, z0: -0.7, z1: 0.28 } } } },
  estate: { hw: 0.92, hd: 1.96, axle: 1.21, top: 20, back: 6.5, pull: 8, turn: 1.95, name: 'estate', seat: { x: -0.35, y: 0, z: -0.02 }, open: false, door: { side: -1, x: 0.62, skin: 0.035, z0: -0.35, z1: 0.56, y0: 0.33, y1: 1.37, belt: 0.9, tall: true, cab: { y0: 0.32, y1: 0.9, z0: -0.82, z1: 0.86, seat: 0.48, roof: { y: 1.38, x: 0.58, z0: -0.8, z1: 0.28 } } } },
  coupe: { hw: 0.95, hd: 1.97, axle: 1.22, top: 25, back: 7, pull: 12, turn: 2.15, name: 'sports car', seat: { x: -0.34, y: 0, z: -0.16 }, open: false, door: { side: -1, x: 0.58, skin: 0.03, z0: -0.44, z1: 0.56, y0: 0.28, y1: 1.16, belt: 0.78, tall: true, cab: { y0: 0.25, y1: 0.79, z0: -0.76, z1: 0.7, seat: 0.36, roof: { y: 1.17, x: 0.47, z0: -0.62, z1: 0.08 } } } },
  offroad: { hw: 0.96, hd: 1.9, axle: 1.11, top: 19, back: 7, pull: 9, turn: 1.95, name: '4×4', seat: { x: -0.4, y: 0, z: -0.04 }, open: false, door: { side: -1, x: 0.66, skin: 0.09, z0: -0.38, z1: 0.56, y0: 0.61, y1: 1.65, belt: 1.11, tall: true, cab: { y0: 0.58, y1: 1.11, z0: -0.82, z1: 0.62, seat: 0.7, roof: { y: 1.67, x: 0.7, z0: -0.8, z1: 0.38 } } } },
  limousine: { hw: 0.93, hd: 2.02, axle: 1.32, top: 18, back: 5.5, pull: 6.5, turn: 1.75, name: 'limousine', seat: { x: -0.28, y: 0, z: -0.04 }, open: false, door: { side: -1, x: 0.6, skin: 0.03, z0: -0.38, z1: 0.5, y0: 0.42, y1: 1.53, belt: 1.0, tall: true, cab: { y0: 0.4, y1: 1.0, z0: -0.8, z1: 0.64, seat: 0.62, roof: { y: 1.55, x: 0.55, z0: -0.8, z1: 0.38 } } } },
  camper: { hw: 0.94, hd: 1.99, axle: 1.2, top: 16.5, back: 5.5, pull: 6, turn: 1.8, name: 'camper', seat: { x: -0.38, y: 0, z: 0.86 }, open: false, door: { side: -1, x: 0.68, skin: 0.02, z0: 0.62, z1: 1.53, y0: 0.35, y1: 1.7, belt: 1.06, tall: true, cab: { y0: 0.33, y1: 1.06, z0: 0.3, z1: 1.74, seat: 0.5, roof: { y: 1.72, x: 0.68, z0: 0.3, z1: 1.38 } } } },
  buggy: { hw: 0.95, hd: 1.74, axle: 1.13, top: 21, back: 7, pull: 11, turn: 2.4, name: 'beach buggy', seat, open: true, door: { side: -1, x: 0.7, skin: 0.05, z0: -0.37, z1: 0.5, y0: 0.42, y1: 0.8, belt: 0.79, cab: { y0: 0.4, y1: 0.79, z0: -0.6, z1: 0.58, seat: 0.6 } } },
  baron: { hw: 0.99, hd: 2.2, axle: 1.38, top: 22, back: 7, pull: 10, turn: 1.9, name: 'Baron 4×4', seat: { x: -0.4, y: 0, z: 0.04 }, open: false, door: { side: -1, x: 0.68, skin: 0.08, z0: -0.42, z1: 0.64, y0: 0.56, y1: 1.86, belt: 1.16, tall: true, cab: { y0: 0.53, y1: 1.16, z0: -0.86, z1: 0.68, seat: 0.74, roof: { y: 1.88, x: 0.75, z0: -0.84, z1: 0.5 } } } },
  fellrunner: { hw: 1.0, hd: 2.24, axle: 1.36, top: 21, back: 7, pull: 9.5, turn: 1.9, name: 'Fellrunner 4×4', seat: { x: -0.41, y: 0, z: 0.08 }, open: false, door: { side: -1, x: 0.69, skin: 0.07, z0: -0.4, z1: 0.72, y0: 0.62, y1: 1.76, belt: 1.18, tall: true, cab: { y0: 0.58, y1: 1.18, z0: -0.86, z1: 0.8, seat: 0.76, roof: { y: 1.79, x: 0.72, z0: -0.84, z1: 0.46 } } } },
  grandee: { hw: 1.02, hd: 2.44, axle: 1.515, top: 22, back: 6.5, pull: 9.5, turn: 1.75, name: 'Grandee', seat: { x: -0.43, y: 0, z: 0.12 }, open: false, door: { side: -1, x: 0.71, skin: 0.02, z0: -0.32, z1: 0.78, y0: 0.48, y1: 1.82, belt: 1.21, tall: true, cab: { y0: 0.45, y1: 1.21, z0: -0.86, z1: 1.04, seat: 0.76, roof: { y: 1.84, x: 0.71, z0: -0.84, z1: 0.54 } } } },
  solenne: { hw: 0.96, hd: 2.2, axle: 1.37, top: 24.5, back: 7, pull: 11, turn: 1.95, name: 'Solenne', seat: { x: -0.36, y: 0, z: 0.0 }, open: false, door: { side: -1, x: 0.62, skin: 0.03, z0: -0.33, z1: 0.62, y0: 0.33, y1: 1.27, belt: 0.89, tall: true, cab: { y0: 0.3, y1: 0.89, z0: -0.82, z1: 0.92, seat: 0.42, roof: { y: 1.28, x: 0.53, z0: -0.78, z1: 0.1 } } } },
  drover: { hw: 1.03, hd: 2.18, axle: 1.3, top: 20, back: 7, pull: 9.5, turn: 1.95, name: 'Drover 4×4', seat: { x: -0.38, y: 0, z: 0.04 }, open: false, door: { side: -1, x: 0.61, skin: 0.2, z0: -0.4, z1: 0.64, y0: 0.63, y1: 1.84, belt: 1.2, tall: true, cab: { y0: 0.6, y1: 1.2, z0: -0.86, z1: 0.68, seat: 0.78, roof: { y: 1.86, x: 0.68, z0: -0.84, z1: 0.46 } } } },
  falchion: { hw: 0.95, hd: 2.19, axle: 1.22, top: 27, back: 7, pull: 13.5, turn: 2.1, name: 'Falchion', seat: { x: -0.33, y: 0, z: -0.06 }, open: false, door: { side: -1, x: 0.57, skin: 0.03, z0: -0.48, z1: 0.62, y0: 0.3, y1: 1.17, belt: 0.79, tall: true, cab: { y0: 0.27, y1: 0.79, z0: -0.86, z1: 0.8, seat: 0.36, roof: { y: 1.18, x: 0.47, z0: -0.84, z1: 0.12 } } } },
  halcyon: { hw: 0.99, hd: 2.34, axle: 1.41, top: 21.5, back: 6.5, pull: 9, turn: 1.85, name: 'Halcyon', seat: { x: -0.41, y: 0, z: 0.08 }, open: false, door: { side: -1, x: 0.69, skin: 0.02, z0: -0.33, z1: 0.76, y0: 0.4, y1: 1.66, belt: 1.12, tall: true, cab: { y0: 0.37, y1: 1.12, z0: -0.86, z1: 1.0, seat: 0.64, roof: { y: 1.68, x: 0.67, z0: -0.84, z1: 0.36 } } } },
  larkspur: { hw: 0.94, hd: 2.17, axle: 1.305, top: 22.5, back: 7, pull: 10.5, turn: 2.0, name: 'Larkspur', seat: { x: -0.36, y: 0, z: 0.04 }, open: false, door: { side: -1, x: 0.63, skin: 0.03, z0: -0.33, z1: 0.7, y0: 0.4, y1: 1.51, belt: 1.02, tall: true, cab: { y0: 0.36, y1: 1.02, z0: -0.86, z1: 0.9, seat: 0.54, roof: { y: 1.53, x: 0.58, z0: -0.84, z1: 0.14 } } } },
} as Record<DriveKind, VehicleSpec>;
VEHICLES.flatbed = { ...VEHICLES.truck };

/** Settings 60, 80 and 100: an easy cruise, a brisk drive, and everything it has. */
export const PACES = [60, 80, 100] as const;
export const paceOf = (speed: number) => speed <= 60 ? 0.4 : speed <= 80 ? 0.66 : 1;
