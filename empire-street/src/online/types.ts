import type { PumpTicket } from '../gfx/turbo-fuel';
import type { WashPhase } from '../gfx/sparkle-bay';
import type { FurniturePiece, LoadState } from '../gfx/furniture-pickup';
import type { ItemKind } from '../config/types';
import type { SaveData } from '../core/state';
import type { StreetEvent } from '../core/empire';
import type { CharacterRenderer } from '../gfx/characters';
import type { Bubbles } from '../gfx/labels';
import type { BoatState } from '../config/boating';
import type { StudioState } from '../config/sunprint';
import type { Profile } from './avatar';
import type { Reaction } from './reactions';
import type { Player } from '../world/actors';

export interface Position {
  x: number;
  y: number;
  z: number;
  rot: number;
  stride: number;
  cycling?: boolean;
}
/** What the new city adds to a player's pose: their own cars, and what they are riding in or resting on. */
export interface ValleyState {
  cars?: { paint: number; x: number; y: number; z: number; rot: number; driving: boolean;
    /** What it is, when it is not their own car, and the side whose door they are using. */
    kind?: string; door?: number }[];
  /** Out of sight on a bus, in a taxi, on the train or away by air. */
  aboard?: string;
  /** The seat or bed they are on, and what kind of place it is. */
  rest?: string; place?: string;
  /** The friend whose car they are in. */
  driver?: number;
  /** Food and shopping in their hands, where nobody keeps count of stock. */
  carry?: [string, ItemKind][];
}
/** What the game itself needs to know about an online room. */
export interface Room {
  readonly host: boolean; readonly connected: boolean; readonly myNumber: number; readonly friends: Player[];
  /** Ask the host to do something. False when this player may do it alone. */
  action(action: string, id: string, scope: string): boolean;
  changeCharacter(slot: number): void;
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
  /** A stand-in for who somebody is, to remember whom the player has muted. */
  tag?: string;
  profile: Profile;
  character?:number;
  state: PlayerState | null;
  pose?: Position;
  bikeSeats?: boolean;
  driver?: number;
  braking?: boolean;
  car?: import('./home-car').HomeCarState;
  water?: import('../world/swimming').WaterPose;
  valley?: ValleyState;
  /** In the talk between friends, and whether their microphone is on. */
  voice?: { mic: boolean };
  reaction?: { id: Reaction; remaining: number; paired?: boolean };
}
export interface Welcome {
  /** The city the room was opened in. Maple Street's rooms say nothing. */
  map?: 'valley' | 'meet';
  /** A public city, which anybody may walk into. */
  open?: boolean;
  /** How many it holds. */
  size?: number;
  /** The server's clock, in milliseconds. */
  now?: number;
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
  event?: StreetEvent | null;
  powerSite?: string;
  players: Record<number, PlayerState>;
}
