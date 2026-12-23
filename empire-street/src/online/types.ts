import type { PumpTicket } from '../gfx/turbo-fuel';
import type { WashPhase } from '../gfx/sparkle-bay';
import type { FurniturePiece, LoadState } from '../gfx/furniture-pickup';
import type { ItemKind } from '../config/types';
import type { SaveData } from '../core/state';
import type { CharacterRenderer } from '../gfx/characters';
import type { Bubbles } from '../gfx/labels';
import type { BoatState } from '../config/boating';
import type { StudioState } from '../config/sunprint';
import type { Profile } from './avatar';
import type { Reaction } from './reactions';

export interface Position {
  x: number;
  y: number;
  z: number;
  rot: number;
  stride: number;
  cycling?: boolean;
}
export interface PlayerState {
  pose: Position;
  carry: [string, ItemKind][];
}
export interface Member {
  flightSlot?:number;
  kite?: import('../config/kites').BorrowedKite;
  rest?: string;
  number: number;
  profile: Profile;
  character?:number;
  state: PlayerState | null;
  pose?: Position;
  bikeSeats?: boolean;
  driver?: number;
  braking?: boolean;
  car?: import('./home-car').HomeCarState;
  water?: import('../world/swimming').WaterPose;
  reaction?: { id: Reaction; remaining: number; paired?: boolean };
}
export interface Welcome {
  groupFlights?:boolean;
  boating?: { state: BoatState; now: number };
  airportTerrace?: boolean;
  sunprint?: { state: StudioState; now: number };
  kiteMeadow?: boolean;
  glassSales?: boolean;
  glassworks?: {state: import('../config/glassworks').GlassState; now:number};
  railway?: {state: import('../config/railway').RailwayState; now:number};
  picnic?: import('../config/picnic').PicnicState;
  carRecovery?: boolean;
  sharedRest?: boolean;
  houseBays?: boolean;
  parkedFleet?: import('./home-car').HomeCarState[];
  number: number;
  host: boolean;
  foodPass?: boolean;
  bikeSeats?: boolean;
  world: SaveData | null;
  players: Member[];
}
export type Vehicle = {
  id: number;
  pickup?: boolean;
  pump?: PumpTicket;
  wash?: { bay: string; phase: WashPhase };
  cargo?: FurniturePiece[];
  loading?: LoadState;
  indicator?: boolean;
  brakes?: number;
  kind: 'truck' | 'van' | 'scooter' | 'car';
  color: number;
  x: number;
  z: number;
  rot: number;
};
export interface CashPickup {
  player: number;
  site: string;
  station: string;
  amount: number;
  remaining: number;
}

type CharacterDraw = Parameters<CharacterRenderer['draw']>;
export type SceneCharacter = [x:number, y:number, z:number, rot:number, look:CharacterDraw[4], pose:CharacterDraw[5]];
export interface StreetScene {
  chars: SceneCharacter[];
  charIds?: number[];
  bubbles: Parameters<Bubbles['draw']>[];
  cars: Vehicle[];
  /** Active machines, workouts and hotel bedding states, keyed by site and station ID. */
  kitchens?: string[];
  screenClock?: number;
  screenDay?: number;
  airportCheck?: number;
  players: Record<number, PlayerState>;
}
