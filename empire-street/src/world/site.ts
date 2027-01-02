import { minding, reachOf, TASTE, turnNow, workOf, type Turn, type Work } from './handwork';
import type { DeedName } from '../gfx/people/deeds';
import { styleFor, styleMesh } from '../gfx/car-styles';
import { fitAirliner, planeMesh, PLANE_LIGHTS } from '../gfx/skyline-airliner';
import { securityFootprints, SKYLINE, SKYLINE_DOCK } from '../config/airfield';
import type { PlaneFrame } from '../gfx/airport-route';
import { airportBench, checkinDetails } from '../gfx/airport-terminal';
import { DepotMotion, receivingHeader } from '../gfx/northgate';
import { FactoryMotion } from '../gfx/cogwell';
import { breakfastKitchen, concierge, GuestSuite, HotelServiceMotion, type BedState } from '../gfx/gilded-key';
import { WorkoutStation, GymUtilityMotion, gymUtility } from '../gfx/iron-tide';
import { Dispenser, motorStore, pumpIsland, type PumpTicket } from '../gfx/turbo-fuel';
import { chemicalStation, washGantry, WashEquipment, type WashPhase } from '../gfx/sparkle-bay';
import { auditoriumRow, concessionMachine, ConcessionMotion, screenSurround } from '../gfx/starlight';
import { CinemaFilm } from '../gfx/cinema-film';
import { testBench, BenchDiagnostics, partsDelivery } from '../gfx/volt-house';
import { retailDisplay } from '../gfx/retail-shelves';
import { ParlourMotion, shakeMixer, twistFreezer } from '../gfx/polar-scoop';
import { CookingEffects } from '../gfx/kitchen';
import { CABINET_GAMES, CabinetScreen } from '../gfx/arcade-screens';
import { mapleTable, teaEquipment, TeaShaker } from '../gfx/maple-furniture';
import { furniture, isFurniture, LOAD_SECONDS, pickupMesh, showPickup, type FurniturePiece, type LoadState } from '../gfx/furniture-pickup';
import { shopSign } from '../gfx/shop-signs';
import { arcadeCabinet, CLAW, ClawMachine, PRIZE_SHELF, prizeShelf, tokenMachine } from '../gfx/pixel-arcade';
import type { Vehicle } from '../online/types';
import * as THREE from 'three';
import { STYLES } from '../config/businesses';
import { CONTRACTS } from '../config/contracts';
import { ECON } from '../config/economy';
import type {
  BusinessDef, ItemKind, ProducerDef, ProductDef, ServiceDef, ShelfDef, StaffDef, TableDef, ThemeDef, UnlockDef,
} from '../config/types';
import type { AudioSystem } from '../core/audio';
import type { SaveData, SiteSave } from '../core/state';
import { Builder, crafted, disposeObject, finished, MAT, unfurnished } from '../gfx/builder';
import { sweepGlass } from '../gfx/wipers';
import { lightWorkSurface, NightBuilder, registerWorkLamp, setCarSignals, vehicleLamps } from '../gfx/night';
import { type CharacterRenderer, type Look, type Pose, randomLook, riderLook, staffLook, vipLook } from '../gfx/characters';
import type { FloatText, Particles } from '../gfx/fx';
import { type Flights, type ItemPool, Pile } from '../gfx/items';
import { type Bubbles, PadLabel, signMesh } from '../gfx/labels';
import * as M from '../gfx/models';
import { laneFurniture, receivingPallet } from '../gfx/fresh-basket';
import { checkoutLane, pickupWindow, serviceCounter } from '../gfx/counters';
import type { Stage } from '../gfx/stage';
import { Actor, type Player, TRANSFER } from './actors';
import { type AABB, NavGrid } from './nav';
import { ROAD } from '../config/road';
import { DRIVE_EXIT_Z, FAR_FRONT, placeRoadCar } from './street';
import { Placement } from './placement';
import { buildShell, type Shell } from './shell';

export interface Ctx {
  stage: Stage;
  items: ItemPool;
  flights: Flights;
  particles: Particles;
  floats: FloatText;
  /** Seconds of the timetable, where that is not simply the save's clock. */
  seconds?: () => number;
  chars: CharacterRenderer;
  bubbles: Bubbles;
  audio: AudioSystem;
  save: SaveData;
  player: Player;
  friends?: () => Player[];
  streetObstacles: AABB[];
  trafficEntry(x: number, side: number): number;
  vehicleBlocked(mesh: THREE.Mesh, x: number, z: number, rot: number, spawning?: boolean, slim?: number): boolean;
  trackRoadVehicle(mesh: THREE.Mesh): void;
  addCash(amount: number, x: number, z: number, quiet?: boolean): void;
  /** Nobody runs a business here: visitors take nothing from the shelves and earn nothing. */
  visiting?: boolean;
  onCashPickup?(player: Player, site: string, station: string, amount: number, remaining: number): void;
  addXp(n: number): void;
  track(type: string, n: number, site: string): void;
  setFlag(key: string): void;
  isRush(): boolean;
  /** How busy this kind of business is at this time of day (late-night food, morning coffee, quiet shops at night). */
  hourTraffic(def: BusinessDef): number;
  /** Multipliers from the street event that is running, if any. */
  eventTraffic(): number;
  eventPrice(): number;
  /** How the current weather multiplies this business's customers. */
  weatherTraffic(def: BusinessDef): number;
  raining(): boolean;
  /** Has the player opened this district yet? */
  districtOpen(id: string | undefined): boolean;
  /** Is the street without power right now? Machines stop and tills slow down. */
  powerOut(): boolean;
  /** The share of its estimated profit a managed business earns while the player is elsewhere. */
  awayEfficiency(def: BusinessDef): number;
  /** What the district's reputation does to this business's prices and to how often a VIP turns up. */
  reputationPrice(def: BusinessDef): number;
  /** What the player's shares in their listed companies add to every price (1 = none held). */
  shareMult(): number;
  reputationVip(def: BusinessDef): number;
  /** Adds to (or, below zero, takes from) the reputation of the district this business is in. */
  addReputation(def: BusinessDef, points: number): void;
  toast(text: string, kind?: string): void;
  onCritic(site: Site, happy: boolean): void;
  onUnlock(site: Site, id: string, def: UnlockDef): void;
}

/** A lot away from the original street: where the shop stands and how people and cars reach it. */
export interface Lot {
  place: Placement;
  access?: LotAccess;
  /** Called with the building each time it is put up. */
  dress?(shell: Shell, site: Site): void;
  /** Its own rooms, in place of the ones on the original street, and the colours of what stands in them. */
  room?(expanded: boolean, owned: boolean, theme: ThemeDef, lamp: (x: number, z: number) => [number, number, number]): Shell;
  theme?(theme: ThemeDef): ThemeDef;
  fittings?(theme: ThemeDef): Fittings;
}
/** Its own counters, tables and joinery. Each keeps the footprint and heights of the one it stands in for. */
export interface Fittings {
  counter(b: Builder, glass: Builder, d: ServiceDef): M.WorkLight;
  checkout(b: Builder): M.WorkLight;
  table(b: Builder): void;
  /** Bring what is already built into the colours of the room. */
  tone(o: THREE.Object3D): void;
  machine(model: string): THREE.Object3D | null;
  frame(shelf: THREE.Object3D): THREE.Object3D | null;
}
/** A vehicle sent for by a business, which comes by road and is handed over where it turns in. */
export interface Visit {
  mesh: THREE.Mesh; kind: 'car' | 'van' | 'pickup' | 'truck' | 'scooter'; rider?: Look;
  /** x of the point where it leaves its lane, in the shop's frame. */
  gate(): number;
  /** Is there room for it? */
  ready(): boolean;
  arrive(x: number, z: number, rot: number, v: number): void;
}
/** Everything is given in the shop's own frame. */
export interface LotAccess {
  /** The way here along the pavement as x, z pairs, from beside the shop outwards. */
  walk(west: boolean): number[];
  /** Middle of the nearest lane in front of x. It runs towards +x. */
  lane(x: number): { x: number; z: number };
  send(v: Visit): boolean;
  /** Ask for room to follow this route out into the lane. Once given, the road is kept free until release. */
  claim(mesh: THREE.Mesh, kind: Visit['kind'], x: number, z: number, rot: number, route: number[], dt: number): boolean;
  release(mesh: THREE.Mesh): void;
  /** Top speed on the way out, given who stands in the lane ahead. */
  pace(kind: Visit['kind'], x: number, z: number, rot: number): number;
  join(mesh: THREE.Mesh, kind: Visit['kind'], x: number, z: number, rot: number, v: number, rider?: Look): void;
  /** Would nobody notice something vanish from here? */
  unseen(x: number, z: number): boolean;
  /** Set a vehicle down on the ground. */
  stand(mesh: THREE.Object3D, x: number, z: number, rot: number): void;
}

interface Zone { x: number; z: number; r: number }

// Diners approach the wall-side chairs from the clear aisle in front of them.
const PATIO_AISLE = 0.85;
const v1 = new THREE.Vector3();
const v2 = new THREE.Vector3();
const v3 = new THREE.Vector3();

function inZone(a: { x: number; z: number }, zn: Zone): boolean {
  const dx = a.x - zn.x;
  const dz = a.z - zn.z;
  return dx * dx + dz * dz < zn.r * zn.r;
}

/** 1 for a machine that faces the street, -1 for one turned round to face the back (rot 2). */
function facing(d: { rot?: number }): number { return d.rot === 2 ? -1 : 1; }

function rand(a: number, b: number) { return a + Math.random() * (b - a); }
/** Services whose customers arrive in vehicles and wait in fixed slots. */
function vehicular(d: ServiceDef): boolean { return d.kind === 'drive' || d.kind === 'delivery' || d.kind === 'bay'; }
function randInt(a: number, b: number) { return Math.floor(rand(a, b + 1)); }
/** Deliveries just sit there: no steam, no noise. */
function quiet(d: ProducerDef): boolean { return d.model === 'crates' || d.model === 'pallet' || d.model === 'tank' || d.model === 'inbound'; }

/** Physical money waiting to be picked up. */
class CashPile {
  amount = 0;
  pile: Pile;

  constructor(pool: ItemPool, public x: number, y: number, public z: number, private unit: number, small = false) {
    this.pile = small ? new Pile(pool, 'cash', x, y, z, 1, 2, 0.4, 0.23, 0, 12) : new Pile(pool, 'cash', x, y, z, 2, 3, 0.4, 0.23, 0, 54);
  }

  add(v: number) { this.amount += v; this.sync(); }

  set(v: number) { this.amount = v; this.sync(); }

  private sync() {
    const n = this.amount <= 0 ? 0 : Math.min(54, Math.max(1, Math.ceil(this.amount / this.unit)));
    this.pile.setCount(n);
  }

  /** Remove one visible bundle and return its value. */
  takeChunk(): number {
    if (this.amount <= 0) return 0;
    const n = Math.max(1, this.pile.count);
    const chunk = Math.min(this.amount, Math.ceil(this.amount / n));
    this.amount -= chunk;
    this.pile.setCount(this.amount <= 0 ? 0 : Math.max(1, this.pile.count - 1));
    return chunk;
  }
}

interface Source { machine: ProducerRT; station: string; product: string; kind: ItemKind; pile: Pile; stand: [number, number]; zone: Zone }
interface Sink {
  station: string; product: string; kind: ItemKind; pile: Pile; cap: () => number;
  stand: [number, number]; zones: Zone[]; urgency: () => number; isService: boolean;
}

interface ProducerRT {
  def: ProducerDef; timer: number; buffer: number; out: Pile; inp: Pile | null;
  zone: Zone; mesh: THREE.Object3D | null; tier: number; smoke: number; working: boolean; heat?: CookingEffects | ParlourMotion | BenchDiagnostics | ConcessionMotion | GymUtilityMotion | HotelServiceMotion | FactoryMotion | DepotMotion | TeaShaker; roomHeat?: boolean;
  /** A jammed machine makes nothing until it is fixed. `made` counts units towards the next jam at `jamAt`. */
  jammed: boolean; made: number; jamAt: number; fixT: number; claimed: Employee | null;
  /** Seconds since each of its conveyors last sent an item. */
  beltT: number[];
}

type BeltDef = NonNullable<ProducerDef['belts']>[number];

interface OrderLine { product: string; need: number; got: number; sent: number }

interface ServiceRT {
  def: ServiceDef; stock: Map<string, Pile>; cap: number; cash: CashPile; queue: Customer[]; cars: Car[];
  awayAges: number[];
  expected: number; coming: number; spawnTimer: number; handTimer: number; payTimer: number; server: Employee | null;
  zone: Zone; mesh: THREE.Object3D | null;
  dockHand?: Look;
  wash?: WashEquipment;
  roomWash?: WashPhase;
  dispenser?: Dispenser;
  roomPump?: PumpTicket;
  /** Sales rung up here since the game was loaded. */
  sales: number;
}

interface ShelfRT {
  def: ShelfDef; pile: Pile; zone: Zone; mesh: THREE.Object3D | null;
  /** Seconds each item has been on display, oldest first. */
  ages: number[]; warn: boolean;
}

interface Seat { x: number; z: number; rot: number; who: Customer | null }
interface TableRT {
  screen?: CabinetScreen;
  suite?: GuestSuite; roomBed?: BedState;
  workout?: WorkoutStation; roomWorkout?: boolean;
  def: TableDef; seats: Seat[]; trash: Pile; tip: CashPile; cleanT: number; claimed: Employee | null;
  zone: Zone; mesh: THREE.Object3D | null; x: number; z: number;
}

interface Pad {
  id: string; def: UnlockDef; x: number; z: number; mesh: THREE.Mesh; label: PadLabel;
  dwell: number; flyT: number; frac: number;
}

/** Between two customers at a counter, waiting for the next thing to do, and waiting in a queue. */
const COUNTER: readonly Turn[] = [{ deed: 'polish' }, null, { deed: 'note' }, { deed: 'polish' }, null], WAITING: readonly Turn[] = [null, { deed: 'note' }, null, null, { deed: 'phone' }], QUEUEING: readonly Turn[] = [null, { deed: 'phone' }, null, null, { deed: 'phone' }, null];

type CustomerState = 'come' | 'walk' | 'browse' | 'queue' | 'security' | 'screened' | 'seat' | 'eat' | 'board' | 'jetbridge' | 'leave';

class Customer extends Actor {
  state: CustomerState = 'walk';
  order: OrderLine[] = [];
  extras: { product: string; count: number }[] = [];
  slot = -1;
  patience = ECON.customers.patience;
  vip = false;
  mood: '' | 'angry' | 'happy' = '';
  moodT = 0;
  browse: { shelf: ShelfRT; want: number; wait: number; t: number } | null = null;
  /** Shelves still to visit after the current one. */
  plan: { shelf: ShelfRT; want: number }[] = [];
  critic = false;
  table: TableRT | null = null;
  seat: Seat | null = null;
  eatT = 0;
  eatStep = 0;
  checkTime = 0;
  bill = 0;
  dead = false;
  counted = false;

  constructor(pool: ItemPool, public service: ServiceRT) {
    super(pool, randomLook());
  }

  override draw(chars: CharacterRenderer, dt: number, visible = true) {
    // Their face says what the wait, the goods and the food are like.
    const waited = this.state === 'queue' ? 1 - this.patience / ECON.customers.patience : 0;
    [this.feeling, this.moodK] = this.mood === 'angry' ? ['anger', .8] : this.mood === 'happy' ? ['happiness', 1] : waited > .7 ? ['frustration', waited] : waited > .35 ? ['boredom', .8]
      : this.state === 'browse' ? ['curiosity', .7] : this.state === 'eat' ? ['relaxation', .8] : [undefined, 1];
    super.draw(chars, dt, visible);
  }

  get remaining() {
    let n = 0;
    for (const o of this.order) n += o.need - o.got;
    return n;
  }
}

type EmployeeState = 'arrive' | 'idle' | 'toSrc' | 'load' | 'toDst' | 'unload' | 'toTable' | 'clean' | 'toBin' | 'dump' | 'toCash' | 'home' | 'toFix' | 'fix';

class Employee extends Actor {
  state: EmployeeState = 'arrive';
  atPost = false;
  window: ServiceRT | null = null;
  timer = 0;
  wait = 0;
  src: Source | null = null;
  sink: Sink | null = null;
  table: TableRT | null = null;
  cash: CashPile | null = null;
  machine: ProducerRT | null = null;
  /** The machine they work at when nothing is to be carried. */
  work: Work | null = null;
  /** A forklift the employee drives instead of walking. */
  rig: THREE.Mesh | null = null;

  constructor(pool: ItemPool, public def: StaffDef, seed: number) {
    super(pool, staffLook(def.outfit, seed, def.role));
  }

  /** A forklift carries its load on the forks, low down in front. */
  override stackBase(out: THREE.Vector3): THREE.Vector3 {
    if (!this.rig) return super.stackBase(out);
    return out.set(this.x + Math.sin(this.rot) * 1.0, 0.16, this.z + Math.cos(this.rot) * 1.0);
  }

  override draw(chars: CharacterRenderer, dt: number, visible = true) {
    if (!this.rig) { super.draw(chars, dt, visible); return; }
    this.rig.visible = visible;
    this.rig.position.set(this.x, 0, this.z);
    this.rig.rotation.y = this.rot;
    if (visible) {
      const item = this.stack.items[0]?.kind;
      chars.draw(this.x - Math.sin(this.rot) * 0.32, 0.54, this.z - Math.cos(this.rot) * 0.32, this.rot, this.look,
        { ...RIDING, forklift: this.def.id, forkItem: item === 'parcel' || item === 'freight' ? item : undefined, forkCount: this.stack.count });
    }
    this.stackBase(v3);
    this.stack.update(dt, v3.x, v3.y, v3.z, this.rot, visible);
  }
}

type CarState = 'drive' | 'wait' | 'exit';

/** The top of the chairs at a shop's own tables. */
const SHOP_CHAIR = 0.362;
const RIDING: Pose = { phase: 0, stride: 0, carrying: false, sitting: true, hop: 0, riding: true };
const STANDING: Pose = { phase: 0, stride: 0, carrying: false, sitting: false, hop: 0 };

class Car {
  highwayReturn = false;
  x = 0;
  z = 0;
  rot = Math.PI / 2;
  v = 0;
  route: number[] = [];
  state: CarState = 'drive';
  slot = -1;
  order: OrderLine[] = [];
  patience = ECON.customers.patience * 1.3;
  atSlot = false;
  indicator = false;
  brakes = 0;
  dead = false;
  /** Waiting at the edge of a lot for a gap in the traffic. */
  merging = false;
  /** On its way out of the bay by the kerb, and how long it has waited for a gap or for somebody beside it. */
  pulled = false;
  stuck = 0;
  /** Where it stood when it was let out onto the road, how long it has been stuck on the way, and whether it is backing up again. */
  from?: { x: number; z: number; rot: number };
  stall = 0;
  backing = false;
  /** Has set off round the back of the building. */
  rounding = false;
  /** Seconds spent waiting for a place in that row: the longest wait goes first. */
  held = 0;
  /** Handed back to the city's traffic. */
  joined = false;
  get kind(): Visit['kind'] { const v = this.mesh.userData.vehicle; return v.pickup ? 'pickup' : v.kind; }
  vip = false;
  /** Scooters carry a visible rider; cars do not. */
  rider: Look | null = null;
  /** An express order pays more if it is on its way again soon enough. `age` is seconds since it was sent. */
  express = false;
  age = 0;

  washPhase?: WashPhase;
  dispensing?: PumpTicket['dispensing'];
  fuelFlow?: { readyAt: number; line: OrderLine }[];
  loader?: Look;
  cargo: FurniturePiece[] = [];
  loading?: LoadState & { line: OrderLine };
  constructor(public service: ServiceRT, public mesh: THREE.Mesh) {}

  get remaining() {
    let n = 0;
    for (const o of this.order) n += o.need - o.got;
    return n;
  }
}

/** Machines with signal lamps of their own: where each bulb is, and its colour. */
const MACHINE_BULBS: Record<string, [number, number, number, number][]> = {
  cnc: [[0.38, 2.51, -0.38, 0xe8503a], [0.38, 2.6, -0.38, 0xffc23d], [0.38, 2.68, -0.38, 0x57c785]],
  inbound: [[1.04, 3.04, -0.35, 0x57c785], [1.16, 3.04, -0.35, 0xe8503a]],
};
const SERVICE_STOCK_CAP = { counter: 16, window: 12, drive: 12, delivery: 12, bay: 8 };

export class Site {
  group = new THREE.Group();
  save: SiteSave;
  /** The shop the player is in: their hands and the HUD work on this one. */
  active = false;
  /**
   * Simulated in full, with customers and staff at work: the player's shop, and any managed
   * shop close enough to be on screen. Any other runs on its estimates.
   */
  live = false;
  x0: number;
  x1 = 0;
  depth: number;
  obstacles: AABB[] = [];
  nav!: NavGrid;
  products = new Map<string, ProductDef>();

  private shell: Shell | null = null;
  /** The lamps of its room and the colours round them. */
  get look() { return this.shell?.look; }
  producers: ProducerRT[] = [];
  services: ServiceRT[] = [];
  private shelves: ShelfRT[] = [];
  private tables: TableRT[] = [];
  private sources: Source[] = [];
  private sinks: Sink[] = [];
  staff: Employee[] = [];
  private customers: Customer[] = [];
  private cars: Car[] = [];
  pads: Pad[] = [];
  private pops: { obj: THREE.Object3D; t: number }[] = [];
  private extras = new Map<string, THREE.Object3D>();
  private beltMeshes = new Map<string, THREE.Object3D>();
  private passiveAcc = 0;
  private arrivalElapsed = 0;
  /** Takings of an unmanaged shop's staff while the player is away, not yet in the till. */
  private tillAcc = 0;
  /** estimateProfit() for a shop that is not live, refreshed once a second. */
  private estCache = 0;
  private estT = 0;
  /** The tenant behind each shop unit's counter. */
  private keepers = new Map<string, Look>();

  private branchAcc = 0;
  private trendDay = -1;
  private trendOpen = -1;
  private trendId: string | null = null;

  // upgrade multipliers
  priceMult = 1;
  /** What goods cost to make after supply contracts (1 = list cost). */
  costMult = 1;
  prodTimeMult = 1;
  capBonus = 0;
  trafficMult = 1;
  checkoutMult = 1;
  staffMult = 1;
  tipsMult = 1;
  private film?: CinemaFilm;
  /** The arcade's claw machine, which the player plays themselves. */
  claw: ClawMachine | null = null;
  /** A place with showtimes: were the doors open on the last frame? */
  private doorsOpen = true;
  /** Seconds into the current departure cycle at the last update, to see when a plane leaves. */
  private flightT = -1;
  /** Who has boarded the plane at the stand since the last departure, and what they paid. */
  private flight = { pax: 0, missing: 0, total: 0 };
  private plane: THREE.Mesh | null = null;
  private gateDoors: THREE.Mesh[] = [];
  private screeningLine: Customer[] = [];
  get screeningProgress() {
    const front = this.screeningLine[0];
    return front?.arrived && front.checkTime > 0 ? Math.min(1, front.checkTime / SKYLINE.checkSeconds) : undefined;
  }
  private aircraftDetails?: ReturnType<typeof fitAirliner>;
  private bridge: { tunnel: THREE.Mesh; cab: THREE.Mesh } | null = null;
  freshMult = 1;

  /**
   * A shop across the road, or on a lot of its own, runs in a frame laid out like the near side's;
   * its placement moves what it shows and what it is shown. Null for a shop on the near side.
   */
  readonly place: Placement | null = null;
  private tickPlaced?: (dt: number) => void;
  /** Holds what the shop puts on the ground outside its own building: vehicles and forklifts. */
  private yard: THREE.Object3D;

  constructor(public def: BusinessDef, private ctx: Ctx, readonly lot: Lot | null = null) {
    this.save = ctx.save.sites[def.id];
    this.x0 = def.lotX;
    this.depth = def.shell.d;
    this.yard = ctx.stage.scene;
    if (lot) this.place = lot.place;
    else if (def.side === 'south') {
      const walkIn = !def.shell.expand && !def.shell.forecourt && !def.shell.westDoor && !def.driveway && !def.departures
        && def.stations.every((d) => d.type !== 'service' || !vehicular(d)) && def.staff.every((d) => !d.vehicle);
      if (!walkIn) throw new Error(`${def.id}: a shop across the road is walk-in only`);
      this.place = Placement.opposite(def.lotX, def.shell.w, FAR_FRONT);
    }
    if (this.place) {
      const view = this.place.wrap(ctx), corner = this.place.toWorld({ x: def.lotX, z: 0 });
      this.ctx = view.ctx;
      this.tickPlaced = view.tick;
      this.group.position.set(corner.x, this.place.floor, corner.z);
      this.group.rotation.y = this.place.turn;
      if (lot) ctx.stage.scene.add(this.yard = this.place.frame());
    } else this.group.position.set(def.lotX, 0, 0);
    ctx.stage.scene.add(this.group);
    for (const p of def.products) this.products.set(p.id, p);
    if (lot) {
      // In the city everything a shop is made of has its own grain, polish and wear.
      const self = this as unknown as Record<string, (...a: unknown[]) => unknown>;
      for (const k of ['rebuildShell', 'buildBeltMesh', 'buildProducerMesh', 'buildServiceMesh', 'buildShelfMesh', 'buildTableMesh']) { const make = self[k]; self[k] = (...a) => crafted('room', () => make.apply(this, a)); }
    }
    this.applyUpgrades();
    this.createStations();
    this.rebuildShell();
    this.refreshPads();
    for (const s of def.staff) if (this.isUnlocked(s.id)) this.spawnStaff(s, true);
  }

  // ---- queries ------------------------------------------------------------

  doorBusy(){ const [a,b]=this.def.shell.door, x=this.wx((a+b)/2); return this.customers.some(c=>Math.abs(c.x-x)<2.4 && Math.abs(c.z)<3.5)
    || this.ctx.friends?.().some(p=>Math.hypot(p.x-x,p.z)<4); }
  get owned() { return this.save.owned; }
  get expanded() { return !!this.def.shell.expand && !!this.save.unlocked[this.def.shell.expand.id]; }
  /** West edge of everything the business uses, forecourt included. */
  /** Where the breaker cabinet stands, on the pavement against the front wall. */
  get meter(): { x: number; z: number } {
    return { x: this.wx(this.def.shell.meter ?? this.def.shell.door[1] + 1.0), z: 0.36 };
  }

  /** Where players and cleaners can reach the outdoor waste bin. */
  get bin(): { x: number; z: number } {
    return { x: this.wx(this.def.shell.bin ?? this.def.shell.door[0] - 0.75), z: 0.4 };
  }

  get left() { return this.x0 - (this.def.shell.forecourt ?? 0); }
  /** The breaker cabinet on the street, or a spot `out` metres in front of it. */
  worldMeter(out = 0): { x: number; z: number } {
    const m = this.meter;
    return this.toWorld({ x: m.x, z: m.z + out });
  }

  /** Which side of the road the shop is on. */
  get south() { return this.def.side === 'south'; }

  /** A point in the shop's own frame, on the street (the same point on this side of the road). */
  toWorld(p: { x: number; z: number }): { x: number; z: number } {
    return this.place ? this.place.toWorld(p) : { x: p.x, z: p.z };
  }

  /** What stands in the player's way, on the street. */
  get worldObstacles(): AABB[] {
    const m = this.place;
    return m ? this.obstacles.map((o) => m.boxOut(o)) : this.obstacles;
  }

  /** A walking route inside the shop between two points on the street, as [x, z, x, z…]. */
  findPath(x: number, z: number, tx: number, tz: number): number[] {
    const m = this.place;
    if (!m) return this.nav.findPath(x, z, tx, tz);
    const from = m.in({ x, z }), to = m.in({ x: tx, z: tz });
    const path = this.nav.findPath(from.x, from.z, to.x, to.z);
    for (let i = 0; i < path.length; i += 2) { const p = m.out({ x: path[i], z: path[i + 1] }); path[i] = p.x; path[i + 1] = p.z; }
    return path;
  }

  /** Where someone arriving at the shop stands: on the pavement, facing the door. */
  doorFront(): { x: number; z: number; rot: number } {
    const door = this.def.shell.door;
    const p = this.toWorld({ x: this.wx((door[0] + door[1]) / 2), z: 1.7 });
    return { ...p, rot: this.south && !this.lot ? 0 : Math.PI + (this.place?.turn ?? 0) };
  }
  get width() { return this.def.shell.w + (this.expanded ? this.def.shell.expand!.w : 0); }
  get hasManager() { return this.def.staff.some((s) => s.role === 'manager' && this.isUnlocked(s.id)); }

  /** The shop's colours with the player's chosen style applied. */
  get theme(): ThemeDef {
    const theme = this.decor;
    return this.lot?.theme?.(theme) ?? theme;
  }
  private get fit(): Fittings | undefined { return this.fitted ??= this.lot?.fittings?.(this.decor); }
  private fitted?: Fittings;
  /** The colour scheme its owner has chosen. */
  private get decor(): ThemeDef {
    const style = STYLES[this.save.style];
    return style && this.save.style > 0 ? { ...this.def.theme, ...style.theme } : this.def.theme;
  }

  setStyle(index: number) {
    if (!STYLES[index] || this.save.style === index) return;
    this.save.style = index;
    this.fitted = undefined;
    this.rebuildShell();
    for (const s of this.services) if (this.stationOpen(s.def)) this.buildServiceMesh(s);
    for (const s of this.shelves) if (this.stationOpen(s.def)) this.buildShelfMesh(s);
    for (const t of this.tables) if (this.stationOpen(t.def)) this.buildTableMesh(t);
    this.pop(this.shell!.group, 0.4);
    for (let i = 0; i < 4; i++) this.confetti(this.wx(rand(1, this.width - 1)), 2.4, rand(-2, 0.5));
  }

  isUnlocked(id: string): boolean {
    return !!this.save.unlocked[id];
  }

  private stationOpen(def: { id: string; unlock?: UnlockDef }): boolean {
    return this.owned && (!def.unlock || this.isUnlocked(def.id));
  }

  private wx(x: number) { return this.x0 + x; }

  /** Where a light at a point in the shop's frame shines on the street: [x, z, facing]. */
  private lamp(x: number, z: number, yaw = 0): [number, number, number] {
    const m = this.place;
    if (!m) return [x, z, yaw];
    const p = m.toWorld({ x, z });
    return [p.x, p.z, yaw + m.turn];
  }

  upgradeLevel(id: string) { return this.save.upgrades[id] ?? 0; }

  applyUpgrades() {
    const u = ECON.upgrades;
    const lv = (effect: string) => {
      const def = this.def.upgrades.find((d) => d.effect === effect);
      return def ? this.upgradeLevel(def.id) : 0;
    };
    this.priceMult = u.price(lv('price')) * this.ctx.reputationPrice(this.def) * this.ctx.shareMult();
    this.prodTimeMult = u.prodTime(lv('prodSpeed'));
    this.capBonus = u.prodCap(lv('prodCap'));
    this.trafficMult = u.traffic(lv('traffic'));
    this.checkoutMult = u.checkout(lv('checkout'));
    this.staffMult = u.staff(lv('staff'));
    this.tipsMult = u.tips(lv('tips'));
    this.freshMult = u.fresh(lv('fresh'));
    // Supply contracts signed in favour of this business.
    this.costMult = 1;
    for (const c of CONTRACTS) {
      if (c.to !== this.def.id || !this.ctx.save.contracts[c.id]) continue;
      this.costMult *= 1 - (c.costCut ?? 0);
      this.priceMult *= c.price ?? 1;
      this.trafficMult *= c.traffic ?? 1;
    }
    const tier = Math.min(2, Math.floor(lv('prodSpeed') / 3));
    for (const p of this.producers) {
      if (p.tier !== tier) {
        p.tier = tier;
        if (p.mesh) { this.buildProducerMesh(p); this.pop(p.mesh!); this.confetti(this.wx(p.def.x), 1.6, p.def.z); }
      }
    }
  }

  // ---- construction -------------------------------------------------------

  private createStations() {
    const pool = this.ctx.items;
    const baseUnit = Math.max(1, ...this.def.products.map((p) => p.price)) * 0.9;
    for (const d of this.def.stations) {
      if (d.type === 'producer') {
        const lay = M.PRODUCER_LAYOUT[d.model];
        const kind = this.products.get(d.product)!.item;
        // A machine turned round (rot 2) is worked from its north side.
        const f = facing(d);
        const out = new Pile(pool, kind, this.wx(d.x + f * lay.out[0]), lay.out[1], d.z + f * lay.out[2], 2, 2, 0.38, 0.38);
        let inp: Pile | null = null;
        if (d.input && lay.in) {
          inp = new Pile(pool, this.products.get(d.input.product)!.item, this.wx(d.x + f * lay.in[0]), lay.in[1], d.z + f * lay.in[2], 1, 2, 0.4, 0.32);
        }
        const p: ProducerRT = {
          def: d, timer: 0, buffer: 0, out, inp, zone: { x: this.wx(d.x), z: d.z + f * (lay.d / 2 + 0.85), r: 1.2 },
          mesh: null, tier: Math.min(2, Math.floor(this.upgradeLevel('prodSpeed') / 3)), smoke: 0, working: false,
          jammed: !!this.save.stock[d.id + ':jam'], made: 0, jamAt: (d.jamEvery ?? 0) * rand(0.7, 1.3), fixT: 0, claimed: null,
          beltT: (d.belts ?? []).map(() => 0),
        };
        out.setCount(this.save.stock[d.id + ':out'] ?? 0);
        inp?.setCount(this.save.stock[d.id + ':in'] ?? 0);
        this.producers.push(p);
        this.sources.push({ machine: p, station: d.id, product: d.product, kind, pile: out, stand: [p.zone.x, p.zone.z - f * 0.1], zone: p.zone });
        if (inp && d.input) {
          const inputDef = d.input;
          this.sinks.push({
            station: d.id, product: inputDef.product, kind: inp.kind, pile: inp, cap: () => inputDef.cap,
            stand: [p.zone.x - f * 0.5, p.zone.z - f * 0.1], zones: [p.zone], isService: false,
            urgency: () => (inp!.count === 0 && p.buffer <= 0 ? 2 : 0),
          });
        }
      } else if (d.type === 'service') {
        const stock = new Map<string, Pile>();
        const cap = SERVICE_STOCK_CAP[d.kind];
        const zone: Zone = { x: this.wx(d.server[0]), z: d.server[1], r: 1.3 };
        const restock: Zone = { x: this.wx(d.restock[0]), z: d.restock[1], r: 1.0 };
        const s: ServiceRT = {
          def: d, stock, cap, cash: new CashPile(pool, this.wx(d.cash[0]), 0.03, d.cash[1], baseUnit),
          queue: [], cars: [], awayAges: [], expected: 0, coming: 0, spawnTimer: 1.5, handTimer: 0, payTimer: 0, server: null, zone, mesh: null, sales: 0,
        };
        d.menu.forEach((m, i) => {
          const kind = this.products.get(m.product)!.item;
          const along = d.kind === 'drive';
          const cart = d.kind === 'bay';
          const off = (i - (d.menu.length - 1) / 2) * (cart ? 0.44 : 0.9);
          const pile = cart
            ? new Pile(pool, kind, this.wx(d.stock[0] + off), 0.79, d.stock[1], 1, 2, 0.4, 0.32)
            : new Pile(pool, kind, this.wx(d.stock[0] + (along ? 0 : off)), d.kind === 'counter' ? 1.01 : 0.95, d.stock[1] + (along ? off : 0), 2, 2, 0.4, 0.36, along ? Math.PI / 2 : 0);
          pile.setCount(this.save.stock[d.id + ':' + m.product] ?? 0);
          stock.set(m.product, pile);
          this.sinks.push({
            station: d.id, product: m.product, kind, pile, cap: () => cap, stand: [restock.x, restock.z], zones: [zone, restock], isService: true,
            urgency: () => {
              const waiting = s.queue.length + s.cars.length;
              return waiting > 0 ? (pile.count === 0 ? 2.5 : 1) : 0;
            },
          });
        });
        s.cash.set(this.save.cashPiles[d.id] ?? 0);
        this.services.push(s);
      } else if (d.type === 'shelf') {
        const kind = this.products.get(d.product)!.item;
        const ry = (d.rot ?? 0) * Math.PI / 2;
        const deep = d.model === 'gondola' || d.model === 'fridge' || d.model === 'hold';
        const y = d.model === 'hold' ? 0.34 : deep ? 0.84 : d.model === 'plinth' ? 0.5 : 0.88;
        const pile = d.model === 'plinth'
          ? new Pile(pool, kind, this.wx(d.x), 0.092, d.z + 0.04, 1, 1, 0, 0, ry, 1)
          : new Pile(pool, kind, this.wx(d.x), y, d.z, 5, deep ? 2 : 1, 0.4, 0.3, ry);
        pile.setCount(this.save.stock[d.id + ':' + d.product] ?? 0);
        const zone: Zone = { x: this.wx(d.restock[0]), z: d.restock[1], r: 1.25 };
        const sh: ShelfRT = { def: d, pile, zone, mesh: null, ages: [], warn: false };
        this.shelves.push(sh);
        this.sinks.push({
          station: d.id, product: d.product, kind, pile, cap: () => d.cap, stand: [zone.x, zone.z], zones: [zone, { x: this.wx(d.browse[0]), z: d.browse[1], r: 1.0 }],
          isService: false, urgency: () => (pile.count === 0 ? 1 : 0.3),
        });
      } else {
        const x = this.wx(d.x);
        const z = d.z;
        let seats: Seat[];
        // Where the rubbish and the tip are left: [x offset, height, z offset].
        let left: [number, number, number];
        let tipAt: [number, number, number];
        if (d.model === 'seats') {
          seats = [-0.8, 0, 0.8].map((off) => ({ x: x + off, z, rot: Math.PI, who: null }));
          left = [-0.5, 0.03, -0.72];
          tipAt = [0.6, 0.03, -0.72];
        } else if (d.model === 'treadmill') {
          seats = [{ x, z: z + 0.1, rot: Math.PI, who: null }];
          left = [0.66, 0.03, 0.5];
          tipAt = [-0.66, 0.03, 0.5];
        } else if (d.model === 'weights') {
          seats = [{ x, z: z + 0.05, rot: 0, who: null }];
          left = [0.66, 0.03, 0.3];
          tipAt = [-0.66, 0.03, 0.3];
        } else if (d.model === 'room') {
          // Guests approach and leave from the clear floor beyond the footboard.
          seats = [{ x, z: z + 1.26, rot: 0, who: null }];
          left = [0.93, 0.03, 0.35];
          tipAt = [-0.94, 0.46, -0.76];
        } else if (d.model === 'cabinet') {
          // The player of an arcade game stands at its controls, on the screen side.
          seats = [{ x, z: z - 0.8, rot: 0, who: null }];
          left = [0.66, 0.03, -0.55];
          tipAt = [0.3, 1.04, -0.42];
        } else if (d.model === 'unit') {
          // Shoppers stand at the counter; the rent is left on the counter top.
          seats = [{ x: x - 0.75, z: z + 0.95, rot: Math.PI, who: null }, { x: x + 0.45, z: z + 0.95, rot: Math.PI, who: null }];
          left = [0, 0.03, 0.6];
          tipAt = [0.42, 0.98, -0.32];
        } else {
          seats = [
            { x: x - 1.02, z, rot: Math.PI / 2, who: null },
            { x: x + 1.02, z, rot: -Math.PI / 2, who: null },
          ];
          left = [0, 0.78, 0.12];
          tipAt = [0, 0.78, -0.22];
        }
        const linen = d.model === 'treadmill' || d.model === 'weights' || d.model === 'room';
        const t: TableRT = {
          def: d, x, z, seats,
          trash: new Pile(pool, linen ? 'towel' : 'trash', x + left[0], left[1], z + left[2], 2, 1, 0.4, 0.3, 0.3, 2),
          tip: new CashPile(pool, x + tipAt[0], tipAt[1], z + tipAt[2], baseUnit * 0.6, true),
          cleanT: 0, claimed: null, zone: d.model === 'unit' ? { x, z: z + 1.0, r: 1.6 } : d.model === 'cabinet' ? { x, z: z - 0.8, r: 1.3 } : { x, z, r: d.model === 'seats' ? 1.9 : 1.75 }, mesh: null,
        };
        t.trash.setCount(this.save.stock[d.id + ':trash'] ?? 0);
        t.tip.set(this.save.cashPiles[d.id] ?? 0);
        this.tables.push(t);
      }
    }
    for (const p of this.producers) if (this.stationOpen(p.def)) this.buildProducerMesh(p);
    for (const s of this.services) if (this.stationOpen(s.def)) this.buildServiceMesh(s);
    for (const s of this.shelves) if (this.stationOpen(s.def)) this.buildShelfMesh(s);
    for (const t of this.tables) if (this.stationOpen(t.def)) this.buildTableMesh(t);
    for (const p of this.producers) for (const belt of p.def.belts ?? []) if (this.owned && this.isUnlocked(belt.id)) this.buildBeltMesh(p, belt);
    this.syncPileVisibility();
  }

  /** Every conveyor in the business, in order, with the machine at each end. */
  private beltList(): { p: ProducerRT; to: ProducerRT; belt: BeltDef; i: number; n: number }[] {
    const out: { p: ProducerRT; to: ProducerRT; belt: BeltDef; i: number; n: number }[] = [];
    let n = 0;
    for (const p of this.producers) {
      (p.def.belts ?? []).forEach((belt, i) => {
        const to = this.producers.find((x) => x.def.id === belt.to);
        if (to) out.push({ p, to, belt, i, n: n++ });
      });
    }
    return out;
  }

  /** Where a conveyor runs, in the business's own coordinates: overhead, behind the machines. */
  private beltPath(p: ProducerRT, to: ProducerRT, n: number) {
    const a = M.PRODUCER_LAYOUT[p.def.model];
    const b = M.PRODUCER_LAYOUT[to.def.model];
    const x0 = p.def.x + a.out[0];
    const x1 = to.def.x + b.in![0];
    // Short hops run low; a conveyor that passes over other machines runs higher.
    const long = Math.abs(to.def.x - p.def.x) > 5;
    return { x0, x1, y: long ? 3.2 : 2.6 + (n % 2) * 0.12, z: p.def.z - 0.32 };
  }

  private buildBeltMesh(p: ProducerRT, belt: BeltDef) {
    const entry = this.beltList().find((x) => x.belt === belt);
    if (!entry) return;
    const { x0, x1, y, z } = this.beltPath(p, entry.to, entry.n);
    const b = new Builder();
    M.conveyor(b, x0, x1, y, z);
    const m = b.mesh();
    this.fit?.tone(m);
    const old = this.beltMeshes.get(belt.id);
    if (old) disposeObject(old);
    this.group.add(m);
    this.beltMeshes.set(belt.id, m);
  }

  private syncPileVisibility() {
    for (const p of this.producers) { const on = this.stationOpen(p.def); p.out.setVisible(on); p.inp?.setVisible(on); }
    for (const s of this.services) { const on = this.stationOpen(s.def); for (const pile of s.stock.values()) pile.setVisible(on); s.cash.pile.setVisible(on); }
    for (const s of this.shelves) s.pile.setVisible(this.stationOpen(s.def));
    for (const t of this.tables) { const on = this.stationOpen(t.def); t.trash.setVisible(on); t.tip.pile.setVisible(on); }
  }

  private setMesh(holder: { mesh: THREE.Object3D | null }, obj: THREE.Object3D, x: number, z: number, ry = 0) {
    if (holder.mesh) disposeObject(holder.mesh);
    this.fit?.tone(obj);
    obj.position.set(x, 0, z);
    obj.rotation.y = ry;
    this.group.add(obj);
    holder.mesh = obj;
  }

  private buildProducerMesh(p: ProducerRT) {
    const b = new Builder();
    const g = new THREE.Group();
    let light: M.WorkLight | undefined;
    let concession: ConcessionMotion | undefined;
    if (this.def.id === 'hotel' && p.def.model === 'grill') breakfastKitchen(b);
    else if (p.def.model === 'grill') light = M.grill(b, p.tier);
    else if (p.def.model === 'espresso') light = M.espresso(b, p.tier);
    else if (p.def.model === 'mixer') M.mixer(b, p.tier);
    else if (p.def.model === 'fryer') light = M.fryer(b, p.tier);
    else if (p.def.model === 'softserve') light = twistFreezer(b, this.theme, p.tier);
    else if (p.def.model === 'blender' && this.def.id === 'icecream') light = shakeMixer(b, this.theme, p.tier);
    else if (this.def.id === 'gym' && (p.def.model === 'washer' || p.def.model === 'blender')) gymUtility(b, p.def.model, p.tier);
    else if (p.def.model === 'blender') M.blender(b, p.tier);
    else if (p.def.model === 'bench') light = testBench(b, p.def.product === 'laptop', p.tier);
    else if (this.def.id === 'cinema' && (p.def.model === 'printer' || p.def.model === 'popper' || p.def.model === 'fountain')) {
      light = concessionMachine(b, p.def.model, p.tier);
      concession = new ConcessionMotion(p.def.model);
    } else if (p.def.model === 'printer') M.ticketPrinter(b, p.tier);
    else if (p.def.model === 'saw') M.sawmill(b, p.tier);
    else if (p.def.model === 'joinery') M.joineryBench(b, p.tier);
    else if (p.def.model === 'upholstery') M.upholsteryBench(b, p.tier);
    else if (p.def.model === 'keys') concierge(b, p.tier);
    else if (p.def.model === 'press') M.steelPress(b, p.tier);
    else if (p.def.model === 'assembly') M.assemblyLine(b, p.tier);
    else if (p.def.model === 'cnc') M.cncMill(b, p.tier);
    else if (p.def.model === 'robotcell') M.robotCell(b, p.tier);
    else if (p.def.model === 'inbound') { M.inboundDoor(b); receivingHeader(b, p.def.id === 'inbound2'); }
    else if (p.def.model === 'sorter') M.parcelSorter(b, p.tier);
    else if (p.def.model === 'wok') light = M.wokStation(b, p.tier);
    else if (p.def.model === 'teabar') teaEquipment(b, p.tier);
    else if (p.def.model === 'changer') tokenMachine(b, p.tier);
    else if (p.def.model === 'carousel') M.bagCarousel(b, p.tier);
    else if (p.def.model === 'pallet' && this.def.id === 'electronics') partsDelivery(b);
    else if (p.def.model === 'pallet' && ['supermarket', 'icecream', 'petrol', 'fashion', 'gym', 'hotel'].includes(this.def.id)) receivingPallet(b, p.def.product);
    else if (p.def.model === 'pallet') M.pallet(b, p.def.tint ?? 0x57c785);
    else if (p.def.model === 'tank' && this.def.id === 'carwash') {
      chemicalStation(b, p.def.product === 'wax', p.tier);
      light = [0.54, 1.24, -0.15];
    }
    else if (p.def.model === 'tank' && this.def.id === 'petrol') motorStore(b, p.def.product === 'oil', p.tier, this.theme);
    else if (p.def.model === 'tank') M.tank(b, p.def.tint ?? 0x4c8df6, p.tier);
    else if (p.def.model === 'oven') M.oven(b, p.tier);
    else if (p.def.model === 'pizzaoven') M.pizzaOven(b, p.tier);
    else M.crates(b);
    if (p.heat instanceof CookingEffects) p.heat.release();
    if (p.def.model === 'press' || p.def.model === 'assembly' || p.def.model === 'cnc' || p.def.model === 'robotcell') p.heat = new FactoryMotion(p.def.model, p.tier);
    else if (p.def.model === 'inbound' || p.def.model === 'sorter') p.heat = new DepotMotion(p.def.model);
    else if (this.def.id === 'hotel' && (p.def.model === 'keys' || p.def.model === 'grill')) p.heat = new HotelServiceMotion(p.def.model);
    else if (this.def.id === 'gym' && (p.def.model === 'washer' || p.def.model === 'blender')) p.heat = new GymUtilityMotion(p.def.model);
    else if (concession) p.heat = concession;
    else if (p.def.model === 'bench') p.heat = new BenchDiagnostics(p.def.product === 'laptop');
    else if (p.def.model === 'teabar') p.heat = new TeaShaker();
    else if (this.def.id === 'icecream' && (p.def.model === 'softserve' || p.def.model === 'blender')) p.heat = new ParlourMotion(p.def.model);
    else p.heat = CookingEffects.forMachine(p.def.model);
    if (p.heat) g.add(p.heat);
    const body = b.mesh();
    g.add(body);
    if (light) {
      const [x, y, z] = light;
      lightWorkSurface(body, x, y, z, 3.5);
      const f = facing(p.def);
      const [lx, lz] = this.lamp(this.wx(p.def.x) + f * x, p.def.z + f * z);
      registerWorkLamp(body, lx, lz, 3.8, 0.56);
    }
    const bulbs = MACHINE_BULBS[p.def.model];
    if (bulbs) {
      const night = new NightBuilder();
      for (const [x, y, z, color] of bulbs) night.halo(x, y, z, 0.16, color, 0.55);
      g.add(night.build());
    }
    const joinery = facing(p.def) > 0 && p.def.z < 1.8 - this.depth ? this.fit?.machine(p.def.model) : null;
    if (joinery) { this.fit!.tone(g); g.add(joinery); }
    this.setMesh(p, g, p.def.x, p.def.z, facing(p.def) < 0 ? Math.PI : 0);
  }

  private buildServiceMesh(s: ServiceRT) {
    if (s.def.vehicle === 'pickup' && !s.dockHand) {
      s.dockHand = staffLook({ shirt: 0x4c7879, pants: 0x37414b, hat: 'cap', hatColor: 0xb36c42 }, this.x0);
    }
    const b = new Builder();
    const d = s.def;
    const glass = new Builder();
    let light: M.WorkLight | undefined;
    if (d.model === 'pump') {
      pumpIsland(b, this.theme, this.services.indexOf(s) + 1, d.stock[0] - d.x, d.stock[1] - d.z);
      s.dispenser = new Dispenser();
      light = [0.78, 2.969, -1.19];
    } else if (d.kind === 'bay') {
      washGantry(b, this.services.indexOf(s) + 1, d.stock[0] - d.x, d.stock[1] - d.z);
      s.wash = new WashEquipment();
      light = [0, 2.555, 1.55];
    }
    else if (d.model === 'till') {
      light = this.fit?.checkout(b) ?? checkoutLane(b, this.theme, this.def.id);
      if (this.def.id === 'supermarket') laneFurniture(b, this.services.indexOf(s) + 1, this.theme);
    }
    else if (d.kind === 'counter') light = this.fit?.counter(b, glass, d) ?? serviceCounter(b, glass, this.def.id, this.theme, d);
    else light = pickupWindow(b, this.theme, d, this.def.id);
    const cashX = d.cash[0] - d.x, cashZ = d.cash[1] - d.z;
    const mat = new Builder();
    mat.box(1.15, 0.03, 1.0, 0x2f7d67, cashX, 0, cashZ, { r: 0.012 });
    mat.box(0.95, 0.032, 0.8, 0x3c9a7f, cashX, 0, cashZ, { r: 0.012 });
    const cashMat = mat.mesh(MAT.solid, false);
    cashMat.geometry.userData.toned = true; // the same green everywhere, so it is always known
    const g = new THREE.Group();
    if (this.def.departures && d.lane === 'checkin') checkinDetails(g, b, this.services.indexOf(s) + 1);
    const counter = b.mesh();
    g.add(counter);
    if (!glass.empty) g.add(glass.mesh(MAT.glass, false));
    if (light) {
      const [x, y, z] = light;
      const night = new NightBuilder();
      if (d.kind !== 'counter') {
        const drive = d.kind === 'drive';
        night.tube(x, y - 0.007, z, drive ? 0.064 : 1.54, 0.012, drive ? 1.54 : 0.064, 0xffe5bd);
      }
      lightWorkSurface(counter, x, y, z, 5.2);
      const [lx, lz] = this.lamp(this.wx(d.x) + x, d.z + z);
      registerWorkLamp(counter, lx, lz, 4.8, 0.73);
      lightWorkSurface(cashMat, x, y, z, 5.2);
      night.halo(x, y - 0.014, z, 0.24, 0xffdeb1, 0.48);
      g.add(night.build());
    }
    if (s.wash) g.add(s.wash);
    if (s.dispenser) g.add(s.dispenser);
    g.add(cashMat);
    this.setMesh(s, g, d.x, d.z);
  }

  private buildShelfMesh(s: ShelfRT) {
    const display = retailDisplay(s.def, this.theme, s.pile.kind, this.def.id);
    if (display) {
      s.pile.showSample(display.stock);
      const frame = this.fit?.frame(display.group);
      if (frame) { this.fit!.tone(display.group); display.group.add(frame); }
      this.setMesh(s, display.group, s.def.x, s.def.z, (s.def.rot ?? 0) * Math.PI / 2);
      return;
    }
    const b = new Builder();
    if (s.def.model === 'rack') M.displayRack(b, this.theme);
    else if (s.def.model === 'gondola') M.gondola(b, this.theme);
    else if (s.def.model === 'fridge') M.fridge(b, this.theme);
    else if (s.def.model === 'rail') M.clothesRail(b, this.theme, s.def.tint ?? this.theme.accent);
    else if (s.def.model === 'display') M.displayTable(b, this.theme);
    else if (s.def.model === 'plinth') M.showroomStage(b, this.theme);
    else if (s.def.model === 'vitrine') M.vitrine(b, this.theme);
    else if (s.def.model === 'hold') M.bagCart(b, this.theme);
    else M.pastryCase(b, this.theme);
    if (s.def.model === 'plinth') {
      const night = new NightBuilder();
      night.fixture(0.96, 1.42, -0.27, 0.45, 0xffd99a, 3.1, 0.55);
      const g = new THREE.Group();
      const yaw = (s.def.rot ?? 0) * Math.PI / 2;
      g.add(b.mesh(), night.build(...this.lamp(this.wx(s.def.x), s.def.z, yaw)));
      if (isFurniture(s.pile.kind)) {
        const furnishing = new Builder();
        furniture(furnishing, s.pile.kind);
        const sample = furnishing.mesh();
        sample.name = 'showroom-' + s.pile.kind;
        sample.position.set(0,.092,.04);
        g.add(sample);
        s.pile.showSample(sample);
      }
      this.setMesh(s, g, s.def.x, s.def.z, yaw);
      return;
    }
    const built = new THREE.Group();
    built.add(b.mesh());
    const frame = this.fit?.frame(built);
    if (frame) { this.fit!.tone(built); built.add(frame); }
    this.setMesh(s, built, s.def.x, s.def.z, (s.def.rot ?? 0) * Math.PI / 2);
  }

  private buildTableMesh(t: TableRT) {
    const b = new Builder();
    if (t.def.model === 'seats' && t.def.rowLetter) auditoriumRow(b, this.theme, t.def.rowLetter);
    else if (t.def.waitFor === 'flight') airportBench(b, [-.8, 0, .8]);
    else if (t.def.model === 'seats') M.seatRow(b, this.theme);
    else if (t.def.model === 'treadmill' || t.def.model === 'weights') {
      t.workout = new WorkoutStation(t.def.model);
      this.setMesh(t, t.workout, t.def.x, t.def.z);
      return;
    }
    else if (t.def.model === 'room') {
      t.suite = new GuestSuite(t.def.roomNumber!, this.theme);
      const night = new NightBuilder();
      night.fixture(-0.94, 0.72, -0.96, 0.45, 0xffd99a, 2.9, 0.53);
      t.suite.add(night.build(...this.lamp(this.wx(t.def.x), t.def.z)));
      this.setMesh(t, t.suite, t.def.x, t.def.z);
      return;
    }
    else if (t.def.model === 'cabinet') {
      const game = this.tables.filter(table => table.def.model === 'cabinet').indexOf(t) % CABINET_GAMES.length;
      arcadeCabinet(b, game);
      t.screen = new CabinetScreen(game);
      const g = new THREE.Group();
      g.add(b.mesh(), t.screen);
      this.setMesh(t, g, t.def.x, t.def.z, Math.PI);
      return;
    }
    else if (t.def.model === 'unit') {
      const u = t.def.unit!;
      M.tenantUnit(b, this.theme, u.shop, u.color);
      const g = new THREE.Group();
      const sign = shopSign(u.shop, u.sign, '', '#' + u.color.toString(16).padStart(6, '0'), '#fff5de', 3.08, 0.77, false);
      sign.position.set(0, 2.97, 0.035);
      g.add(b.mesh(), sign);
      this.setMesh(t, g, t.def.x, t.def.z);
      return;
    }
    else {
      // a dining table, with a candle that is lit in the evening
      if ((this.def.id === 'noodles' || this.def.id === 'boba') && !this.fit) {
        const upholstery = this.save.style > 0 ? this.theme.accent : undefined;
        mapleTable(b, this.def.id === 'noodles', t.def.model === 'patio', upholstery);
      } else if (this.fit && t.def.model !== 'patio') this.fit.table(b);
      else M.table(b, this.theme, this.def.id, t.def.model === 'patio' && t.def.id !== 'gardenTable');
      M.tableCandle(b);
      const night = new NightBuilder();
      night.fixture(0, 0.93, 0, 0.34, 0xffbe68, 2.5, 0.48);
      const table = b.mesh();
      lightWorkSurface(table, 0, 1.02, 0, 1.3);
      const g = new THREE.Group();
      g.add(table, night.build(...this.lamp(this.wx(t.def.x), t.def.z)));
      this.setMesh(t, g, t.def.x, t.def.z);
      return;
    }
    this.setMesh(t, b.mesh(), t.def.x, t.def.z);
  }

  private rebuildShell() {
    if (this.shell) disposeObject(this.shell.group);
    this.shell = this.lot?.room?.(this.expanded, this.owned, this.decor, (x, z) => this.lamp(x, z)) ?? buildShell(this.def, this.expanded, this.owned, this.theme, this.lot ? (x, z) => this.lamp(x, z) : undefined);
    this.lot?.dress?.(this.shell, this);
    this.group.add(this.shell.group);
    this.x1 = this.x0 + this.shell.width;
    // manager desk appears with the manager
    const mgr = this.def.staff.find((s) => s.role === 'manager');
    const old = this.extras.get('desk');
    if (old) { disposeObject(old); this.extras.delete('desk'); }
    if (mgr && this.isUnlocked(mgr.id)) {
      const b = new Builder();
      M.managerDesk(b, this.theme);
      const m = b.mesh();
      m.position.set(mgr.home[0], 0, mgr.home[1] + 0.75);
      this.group.add(m);
      this.extras.set('desk', m);
    }
    const screenOld = this.extras.get('screen');
    if (screenOld) { disposeObject(screenOld); this.extras.delete('screen'); }
    const screen = this.def.shell.screen;
    if (screen && this.owned) {
      const b = new Builder();
      screenSurround(b, screen[1] - screen[0], this.theme);
      this.film = new CinemaFilm(screen[1] - screen[0]);
      const g = new THREE.Group();
      g.add(b.mesh(), this.film);
      g.position.set((screen[0] + screen[1]) / 2, 0, -this.def.shell.d + 0.5);
      this.group.add(g);
      this.extras.set('screen', g);
    }
    const gateOld = this.extras.get('gate');
    if (gateOld) { disposeObject(gateOld); this.extras.delete('gate'); }
    const dep = this.def.departures;
    if (dep) {
      // The gate lounge looks out onto the apron, where the plane is parked by the jet bridge.
      const b = new Builder();
      const glass = new Builder();
      M.gateFixtures(b, glass, this.theme, dep.door[0], this.def.shell.d);
      const g = new THREE.Group();
      this.gateDoors = M.gateLeaves(dep.door[0], this.def.shell.d);
      g.add(b.mesh(), glass.mesh(M.terminalGlass, false), ...this.gateDoors);
      g.visible = this.owned;
      this.group.add(g);
      this.extras.set('gate', g);
      if (!this.plane) {
        this.plane = planeMesh(this.def.theme.accent);
        this.plane.position.set(dep.stand[0], 0, dep.stand[1]);
        // its navigation lights glow after dark: red to port, green to starboard, white at the tail
        const nav = new NightBuilder();
        nav.halo(...PLANE_LIGHTS.port, 0.55, 0xff4a3d, 0.85);
        nav.halo(...PLANE_LIGHTS.starboard, 0.55, 0x4be08a, 0.85);
        nav.halo(...PLANE_LIGHTS.tail, 0.45, 0xffffff, 0.7);
        nav.halo(...PLANE_LIGHTS.beacon, 0.6, 0xff4a3d, 0.8);
        this.plane.add(nav.build());
        this.group.add(this.plane);
        const tb = new Builder();
        const glazing = new Builder();
        M.jetBridgeTunnel(tb, glazing, this.def.theme.accent);
        const cb = new Builder();
        M.jetBridgeCab(cb);
        this.bridge = { tunnel: tb.mesh(), cab: cb.mesh() };
        this.bridge.tunnel.add(glazing.mesh(MAT.glass,false));
        this.bridge.tunnel.position.set(dep.door[0], 0, -this.def.shell.d - 0.25);
        this.group.add(this.bridge.tunnel, this.bridge.cab);
      }
    }
    const box = this.extras.get('meter');
    if (box) { disposeObject(box); this.extras.delete('meter'); }
    if (this.owned) {
      const b = new Builder();
      M.breakerBox(b);
      const m = b.mesh();
      m.position.set(this.meter.x - this.x0, 0, this.meter.z);
      this.group.add(m);
      this.extras.set('meter', m);
    }
    const oldBin = this.extras.get('bin');
    if (oldBin) { disposeObject(oldBin); this.extras.delete('bin'); }
    if (this.owned) {
      const b = new Builder();
      M.wasteBin(b, this.theme.accent);
      const m = b.mesh();
      m.position.set(this.bin.x - this.x0, 0, this.bin.z);
      this.group.add(m);
      this.extras.set('bin', m);
    }
    if (this.def.id === 'arcade' && this.owned) {
      if (!this.claw) {
        this.claw = new ClawMachine();
        // it faces the back of the shop, where the player stands to play, in view of the camera
        this.claw.position.set(CLAW.x, 0, CLAW.z);
        this.claw.rotation.y = Math.PI;
        this.group.add(this.claw);
      }
      this.refreshPrizes();
    }
    this.rebuildCollision();
  }

  /** Rebuilds the arcade's prize shelf from the plushies won so far. */
  refreshPrizes() {
    if (!this.claw) return;
    const old = this.extras.get('prizes');
    if (old) { disposeObject(old); this.extras.delete('prizes'); }
    const g = prizeShelf(this.ctx.save.plushies, this.theme.accent);
    g.position.set(PRIZE_SHELF.x, 0, PRIZE_SHELF.z);
    g.rotation.y = -Math.PI / 2;
    this.group.add(g);
    this.extras.set('prizes', g);
  }

  /** Where the player stands to play the claw machine, in world space; null until the arcade is owned. */
  clawSpot(): { x: number; z: number } | null {
    return this.claw ? this.toWorld({ x: this.x0 + CLAW.spot[0], z: CLAW.spot[1] }) : null;
  }

  private rebuildCollision() {
    const obs: AABB[] = [];
    const add = (x0: number, z0: number, x1: number, z1: number) => obs.push({ x0: this.wx(x0), z0, x1: this.wx(x1), z1 });
    if (this.def.departures && this.owned) obs.push(...securityFootprints(SKYLINE.terminalSecurity));
    for (const o of this.shell!.obstacles) add(o.x0, o.z0, o.x1, o.z1);
    for (const p of this.producers) {
      if (!this.stationOpen(p.def)) continue;
      const lay = M.PRODUCER_LAYOUT[p.def.model];
      add(p.def.x - lay.w / 2, p.def.z - lay.d / 2, p.def.x + lay.w / 2, p.def.z + lay.d / 2);
    }
    for (const s of this.services) {
      if (!this.stationOpen(s.def)) continue;
      const d = s.def;
      if (d.model === 'till') add(d.x - 0.5, d.z - 1.2, d.x + 0.5, d.z + 1.2);
      else if (d.model === 'pump') {
        // the pump and the can rack; the lane itself stays clear
        add(d.x + 1.27, d.z - 1.58, d.x + 1.93, d.z - 1.02);
        add(d.stock[0] - 0.47, d.stock[1] - 0.37, d.stock[0] + 0.47, d.stock[1] + 0.37);
      }
      else if (d.kind === 'bay') {
        // arch legs, the rollers behind them and the supply cart; the lane itself stays clear
        for (const side of [-1, 1]) {
          const x = d.x + side * 1.45;
          add(x - 0.16, d.z - 1.66, x + 0.16, d.z - 1.34);
          add(x - 0.16, d.z + 1.34, x + 0.16, d.z + 1.66);
          add(x - side * 0.24 - 0.22, d.z - 1.12, x - side * 0.24 + 0.22, d.z - 0.68);
        }
        add(d.stock[0] - 0.47, d.stock[1] - 0.37, d.stock[0] + 0.47, d.stock[1] + 0.37);
      }
      else if (d.kind === 'counter') add(d.x - 2.05, d.z - 0.5, d.x + 2.05, d.z + 0.5);
      else if (d.kind === 'drive') add(d.x + 0.45, d.z - 1.0, d.x + 1.25, d.z + 1.0);
      else add(d.x - 1.0, d.z - 1.2, d.x + 1.0, d.z - 0.42);
    }
    for (const s of this.shelves) {
      if (!this.stationOpen(s.def)) continue;
      const turned = (s.def.rot ?? 0) % 2 !== 0;
      const hw = turned ? 0.42 : 1.12;
      const hd = turned ? 1.12 : 0.42;
      add(s.def.x - hw, s.def.z - hd, s.def.x + hw, s.def.z + hd);
    }
    for (const t of this.tables) {
      if (!this.stationOpen(t.def)) continue;
      const { x, z } = t.def;
      if (t.def.model === 'seats') { add(x - 1.25, z - 0.3, x + 1.25, z + 0.4); continue; }
      if (t.def.model === 'cabinet') { add(x - 0.48, z - 0.4, x + 0.48, z + 0.46); continue; }
      // A shop unit: its walls, counter and shelves; shoppers stand in front of the counter.
      if (t.def.model === 'unit') { add(x - 1.6, z - 2.6, x + 1.6, z + 0.02); continue; }
      // Only the console end of a treadmill blocks the way: the belt is walked on.
      if (t.def.model === 'treadmill') { add(x - 0.45, z - 0.95, x + 0.45, z - 0.55); continue; }
      if (t.def.model === 'weights') { add(x - 0.8, z - 0.72, x + 0.8, z - 0.42); add(x - 0.25, z - 0.42, x + 0.25, z + 0.62); continue; }
      if (t.def.model === 'room') {
        // bed, bedside table, the wall behind and the stub walls either side
        add(x - 0.61, z - 1.05, x + 0.61, z + 0.95);
        add(x - 1.14, z - 1.06, x - 0.74, z - 0.66);
        add(x - 1.3, z - 1.26, x + 1.3, z - 1.14);
        add(x - 1.34, z - 1.2, x - 1.26, z - 0.16);
        add(x + 1.26, z - 1.2, x + 1.34, z - 0.16);
        continue;
      }
      if (t.def.model === 'patio') add(x - 0.67, z - 0.385, x + 0.67, z + 0.315);
      else add(x - 0.58, z - 0.58, x + 0.58, z + 0.58);
      add(x - 1.3, z - 0.27, x - 0.76, z + 0.27);
      add(x + 0.76, z - 0.27, x + 1.3, z + 0.27);
    }
    if (this.claw) {
      add(CLAW.x - CLAW.w / 2, CLAW.z - CLAW.d / 2, CLAW.x + CLAW.w / 2, CLAW.z + CLAW.d / 2);
      add(PRIZE_SHELF.x - 0.2, PRIZE_SHELF.z - 1.16, PRIZE_SHELF.x + 0.2, PRIZE_SHELF.z + 1.16);
    }
    const mgr = this.def.staff.find((s) => s.role === 'manager');
    if (mgr && this.isUnlocked(mgr.id)) add(mgr.home[0] - 0.8, mgr.home[1] + 0.35, mgr.home[0] + 0.8, mgr.home[1] + 1.15);
    if (this.owned) { const mx = this.meter.x - this.x0; add(mx - 0.34, 0.08, mx + 0.34, 0.6); }
    if (this.owned) { const bx = this.bin.x - this.x0; add(bx - 0.24, 0.15, bx + 0.24, 0.65); }
    this.obstacles = obs;
    const maxW = this.def.shell.w + (this.def.shell.expand?.w ?? 0);
    if (!this.nav) this.nav = new NavGrid(this.x0 - 12, -this.depth - 1, this.x0 + maxW + 12, 3.3);
    this.refreshRoutes();
  }

  private stairBlock?: AABB;
  stairRoute(box?: AABB, local=false) {
    this.stairBlock=box && this.place && !local ? this.place.boxIn(box) : box;
    this.refreshRoutes();
  }

  private refreshRoutes() {
    const blocks=[...this.obstacles,...this.ctx.streetObstacles.filter(o=>o.z1<=.2)];
    if(this.stairBlock) blocks.push(this.stairBlock);
    this.nav.rebuild(blocks,.32);
  }

  // ---- unlock pads --------------------------------------------------------

  private unlockables(): { id: string; def: UnlockDef }[] {
    const list: { id: string; def: UnlockDef }[] = [];
    if (!this.owned) {
      if (this.def.buy) list.push({ id: '@buy', def: this.def.buy });
      return list;
    }
    for (const s of this.def.stations) if (s.unlock) list.push({ id: s.id, def: s.unlock });
    for (const s of this.def.stations) if (s.type === 'producer') for (const belt of s.belts ?? []) list.push({ id: belt.id, def: belt.unlock });
    for (const s of this.def.staff) list.push({ id: s.id, def: s.unlock });
    if (this.def.shell.expand) list.push({ id: this.def.shell.expand.id, def: this.def.shell.expand.unlock });
    return list;
  }

  /** Is the purchase requirement for an unowned business met? */
  buyAvailable(): boolean {
    if (!this.ctx.districtOpen(this.def.district)) return false;
    const req = this.def.buy?.requires;
    if (!req) return true;
    const [siteId, id] = req.split(':');
    return !!this.ctx.save.sites[siteId]?.unlocked[id];
  }

  refreshPads() {
    const wanted = new Map<string, UnlockDef>();
    for (const u of this.unlockables()) {
      if (u.id === '@buy') { if (this.buyAvailable()) wanted.set(u.id, u.def); continue; }
      if (this.isUnlocked(u.id)) continue;
      if ((u.def.after ?? []).every((a) => this.isUnlocked(a))) wanted.set(u.id, u.def);
    }
    for (let i = this.pads.length - 1; i >= 0; i--) {
      const p = this.pads[i];
      if (wanted.has(p.id)) { wanted.delete(p.id); continue; }
      p.label.dispose();
      (p.mesh.material as THREE.Material).dispose();
      p.mesh.geometry.dispose();
      p.mesh.removeFromParent();
      this.pads.splice(i, 1);
    }
    for (const [id, def] of wanted) {
      const label = new PadLabel(def.label, def.cost);
      const mat = new THREE.MeshBasicMaterial({ map: label.texture, transparent: true, depthWrite: false });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), mat);
      mesh.rotation.x = -Math.PI / 2;
      // Across the road the shop is turned round: turn the writing back to face the camera.
      if (this.place && !this.lot) mesh.rotation.z = -this.place.turn;
      mesh.position.set(def.pad[0], 0.035, def.pad[1]);
      mesh.renderOrder = 2;
      this.group.add(mesh);
      const paid = this.save.paid[id] ?? 0;
      label.draw(paid);
      this.pads.push({ id, def, x: this.wx(def.pad[0]), z: def.pad[1], mesh, label, dwell: 0, flyT: 0, frac: 0 });
    }
  }

  padFor(id: string): Pad | undefined { return this.pads.find((p) => p.id === id); }

  private updatePads(dt: number, time: number) {
    const save = this.ctx.save;
    for (const pad of this.pads) {
      const s = 1 + Math.sin(time * 4 + pad.x) * 0.03;
      pad.mesh.scale.set(s, s, 1);
      const onPad = (p: Player) => !p.unavailable && Math.abs(p.x - pad.x) < 0.95 && Math.abs(p.z - pad.z) < 0.95;
      const pl = onPad(this.ctx.player) ? this.ctx.player : this.ctx.friends?.().find(onPad);
      if (!pl) { pad.dwell = 0; continue; }
      pad.dwell += dt;
      if (pad.dwell < 0.3) continue;
      const paid = this.save.paid[pad.id] ?? 0;
      const remaining = pad.def.cost - paid;
      if (remaining > 0 && save.cash >= 1) {
        pad.frac += Math.max(25, pad.def.cost / ECON.padFillSeconds) * dt;
        const pay = Math.min(Math.floor(pad.frac), Math.floor(save.cash), remaining);
        if (pay > 0) {
          pad.frac -= pay;
          save.cash -= pay;
          this.save.paid[pad.id] = paid + pay;
          pad.label.draw(paid + pay);
          pad.flyT -= dt;
          if (pad.flyT <= 0) {
            pad.flyT = 0.07;
            pl.stackBase(v1);
            v1.y += 0.4;
            v2.set(pad.x + rand(-0.4, 0.4), 0.1, pad.z + rand(-0.4, 0.4));
            this.ctx.flights.launch('cash', v1, v2.clone(), null, 0.22, 0.7);
            this.ctx.audio.payTick();
          }
        }
      } else if (remaining > 0 && pad.dwell > 0.3 && pad.dwell - dt <= 0.3) {
        this.ctx.audio.deny();
      }
      if ((this.save.paid[pad.id] ?? 0) >= pad.def.cost) {
        delete this.save.paid[pad.id];
        this.unlock(pad.id);
        return;
      }
    }
  }

  unlock(id: string, replica = false) {
    const ctx = this.ctx;
    let def: UnlockDef | undefined;
    let fx = 0;
    let fz = 0;
    if (id === '@buy') {
      def = this.def.buy!;
      this.save.owned = true;
      this.rebuildShell();
      for (const s of this.services) if (this.stationOpen(s.def)) this.buildServiceMesh(s);
      for (const p of this.producers) if (this.stationOpen(p.def)) this.buildProducerMesh(p);
      for (const sh of this.shelves) if (this.stationOpen(sh.def)) this.buildShelfMesh(sh);
      for (const t of this.tables) if (this.stationOpen(t.def)) this.buildTableMesh(t);
      this.syncPileVisibility();
      this.rebuildCollision();
      fx = this.wx(this.def.shell.w / 2);
      fz = -this.depth / 2;
      for (let i = 0; i < 5; i++) this.confetti(this.wx(rand(1, this.def.shell.w - 1)), 2, rand(-this.depth + 1, -1));
      this.pop(this.shell!.group, 0.5);
    } else {
      this.save.unlocked[id] = true;
      const station = this.def.stations.find((s) => s.id === id);
      const staff = this.def.staff.find((s) => s.id === id);
      const belt = this.beltList().find((x) => x.belt.id === id);
      if (belt) {
        def = belt.belt.unlock;
        this.buildBeltMesh(belt.p, belt.belt);
        const path = this.beltPath(belt.p, belt.to, belt.n);
        fx = this.wx((path.x0 + path.x1) / 2);
        fz = path.z;
        this.pop(this.beltMeshes.get(id)!);
      } else if (station) {
        def = station.unlock;
        fx = this.wx(station.x);
        fz = station.z;
        const holder = this.holderOf(id)!;
        if (station.type === 'producer') this.buildProducerMesh(holder as ProducerRT);
        else if (station.type === 'service') this.buildServiceMesh(holder as ServiceRT);
        else if (station.type === 'shelf') this.buildShelfMesh(holder as ShelfRT);
        else this.buildTableMesh(holder as TableRT);
        this.pop(holder.mesh!);
        this.syncPileVisibility();
        this.rebuildCollision();
      } else if (staff) {
        def = staff.unlock;
        const e = this.spawnStaff(staff, false);
        fx = e.x;
        fz = e.z;
        if (staff.role === 'manager') this.rebuildShell();
      } else if (this.def.shell.expand?.id === id) {
        def = this.def.shell.expand.unlock;
        this.rebuildShell();
        fx = this.wx(this.def.shell.w + this.def.shell.expand.w / 2);
        fz = -this.depth / 2;
        for (let i = 0; i < 6; i++) this.confetti(this.wx(this.def.shell.w + rand(0.5, this.def.shell.expand.w - 0.5)), 1.5, rand(-this.depth + 1, -1));
        this.pop(this.shell!.group, 0.35);
      }
    }
    // Nudge the player out of anything that just appeared on top of them.
    this.refreshPads();
    this.confetti(fx, 1.4, fz);
    ctx.audio.build();
    if (replica) return;
    ctx.addXp(5);
    if (def) ctx.onUnlock(this, id, def);
  }

  private holderOf(id: string): { mesh: THREE.Object3D | null } | undefined {
    return this.producers.find((p) => p.def.id === id) ?? this.services.find((s) => s.def.id === id)
      ?? this.shelves.find((s) => s.def.id === id) ?? this.tables.find((t) => t.def.id === id);
  }

  private pop(obj: THREE.Object3D, strength = 1) {
    obj.userData.popStrength = strength;
    this.pops.push({ obj, t: 0 });
  }

  private confetti(x: number, y: number, z: number) {
    this.ctx.particles.burst(x, y, z, [0xffc93c, 0xff6b6b, 0x57c785, 0x4c8df6, 0xffffff, 0xa97bf0], 22, 3.4, 0.13);
  }

  // ---- staff --------------------------------------------------------------

  private staffStats(e: Employee) {
    const st = this.save.staff[e.def.id] ?? { lvl: 0, xp: 0 };
    const rank = Math.min(ECON.staff.maxRank, Math.floor(st.xp / ECON.staff.xpRank));
    const eff = 1 + rank * ECON.staff.efficiencyPerRank;
    return {
      speed: ECON.staff.baseSpeed * (1 + st.lvl * ECON.staff.speedPerLevel) * this.staffMult * (e.def.vehicle === 'forklift' ? 1.3 : 1),
      carry: (e.def.baseCarry ?? ECON.staff.baseCarry) + Math.floor((st.lvl + 1) / 2),
      work: (1 + st.lvl * ECON.staff.workPerLevel) * eff,
    };
  }

  private spawnStaff(def: StaffDef, atHome: boolean): Employee {
    if (!this.save.staff[def.id]) this.save.staff[def.id] = { lvl: 0, xp: 0 };
    const e = new Employee(this.ctx.items, def, this.staff.length + def.id.length);
    if (def.vehicle === 'forklift') {
      const rig = M.forkliftMesh();
      rig.visible = false;
      e.rig = rig;
      this.yard.add(rig);
    }
    const door = this.def.shell.door;
    if (atHome) {
      e.x = this.wx(def.home[0]);
      e.z = def.home[1];
      e.state = 'idle';
      e.atPost = true;
    } else {
      e.x = this.wx((door[0] + door[1]) / 2);
      e.z = 0.9;
      e.goTo(this.nav, this.wx(def.home[0]), def.home[1]);
      e.hop = 1;
    }
    if (def.role === 'server') {
      const s = this.services.find((x) => x.def.id === def.station)!;
      s.server = e;
      if (s.def.kind === 'window' || s.def.kind === 'drive') e.window = s;
      const q = vehicular(s.def) ? s.def.carSlots![0] : s.def.queue.start;
      e.faceAfter = Math.atan2(q[0] - def.home[0], q[1] - def.home[1]);
      if (this.fit && s.def.kind === 'counter') e.faceAfter = s.def.model === 'till' ? -Math.PI / 2 : 0;
    } else if (def.role === 'manager') {
      e.faceAfter = 0;
    } else if (this.fit && def.role === 'hauler' && !e.rig) {
      for (const q of this.def.stations) { const w = workOf(q); if (w && Math.hypot(w.x - def.home[0], w.z - def.home[1]) < .05) e.work = w; }
    }
    this.staff.push(e);
    return e;
  }

  private gainXp(e: Employee) {
    const st = this.save.staff[e.def.id];
    if (st) st.xp += ECON.staff.xpPerTask;
  }

  private updateStaff(dt: number) {
    for (const e of this.staff) {
      const stats = this.staffStats(e);
      e.speed = stats.speed;
      e.step(dt);
      if (e.state === 'arrive') {
        if (e.arrived) { e.state = 'idle'; e.atPost = true; }
        continue;
      }
      if (e.wait > 0) { e.wait -= dt; continue; }
      switch (e.def.role) {
        case 'server': if (e.window) this.updateWindowClerk(e, e.window, dt, stats); break;
        case 'hauler': this.updateHauler(e, dt, stats); break;
        case 'cleaner': this.updateCleaner(e, dt, stats.work); break;
        case 'mechanic': this.updateMechanic(e, dt, stats.work); break;
        case 'manager': this.updateManager(e); break;
      }
    }
  }

  private freeSpace(s: Sink) { return s.cap() - s.pile.count - s.pile.incoming - s.pile.carriedIn; }

  /** Fetch missing menu items. Serve anything already available and collect payment first. */
  private clerkSupply(e: Employee, window: ServiceRT): { src: Source; sink: Sink } | null {
    const order = (window.cars[0] ?? window.queue[0])?.order;
    if (order && (order.every(line => line.sent >= line.need) ||
      order.some(line => line.sent < line.need && (window.stock.get(line.product)?.count ?? 0) > 0))) return null;

    let best: { src: Source; sink: Sink } | null = null;
    let bestScore = -Infinity;
    for (const sink of this.sinks) {
      if (sink.station !== window.def.id || sink.pile.count + sink.pile.incoming + sink.pile.carriedIn > 0) continue;
      if (order && !order.some(line => line.product === sink.product && line.sent < line.need)) continue;
      for (const src of this.sources) {
        if (src.product !== sink.product || !this.stationOpen(src.machine.def)) continue;
        if (!src.pile.count && !src.machine.working) continue;
        const others = this.staff.filter(worker => worker !== e && worker.src === src &&
          (worker.state === 'toSrc' || worker.state === 'load')).length;
        const distance = Math.hypot(e.x - src.stand[0], e.z - src.stand[1]);
        const score = (src.pile.count ? 100 : 0) + Math.min(src.pile.count, 4) - others * 8 - distance;
        if (score > bestScore) { bestScore = score; best = { src, sink }; }
      }
    }
    return best;
  }

  private updateWindowClerk(e: Employee, window: ServiceRT, dt: number, stats: { carry: number; work: number }) {
    const returnToWindow = () => {
      e.goTo(this.nav, this.wx(e.def.home[0]), e.def.home[1]);
      e.state = 'toDst';
    };
    switch (e.state) {
      case 'idle': {
        const job = this.clerkSupply(e, window);
        if (!job) {
          if (!e.atPost) returnToWindow();
          else e.wait = 0.18;
          return;
        }
        e.src = job.src;
        e.sink = job.sink;
        e.atPost = false;
        e.goTo(this.nav, ...job.src.stand);
        e.state = 'toSrc';
        return;
      }
      case 'toSrc':
        if (e.arrived) { e.state = 'load'; e.timer = 0; }
        return;
      case 'load': {
        const src = e.src!, sink = e.sink!;
        e.timer -= dt;
        if (e.timer > 0) return;
        e.timer = 0.18 / stats.work;
        if (src.pile.count && this.freeSpace(sink) > 0 &&
          (e.stack.count > 0 || sink.pile.count + sink.pile.incoming + sink.pile.carriedIn === 0)) {
          src.pile.topPos(v1);
          src.pile.take();
          e.reachToward(v1.x, v1.z);
          e.give(src.product, src.kind, v1);
          // Reserve the destination slot at pickup. Checkpoints retain stock carried by the clerk.
          sink.pile.carriedIn++;
        }
        if (e.stack.count) {
          if (e.stack.count >= stats.carry || !src.pile.count || this.freeSpace(sink) <= 0) returnToWindow();
        } else {
          const next = this.clerkSupply(e, window);
          if (next?.src !== src || next.sink !== sink) e.state = 'idle';
        }
        return;
      }
      case 'toDst':
        if (e.arrived) { e.atPost = true; e.state = 'unload'; e.timer = 0; }
        return;
      case 'unload':
        if (!e.stack.count) { e.state = 'idle'; e.src = null; e.sink = null; return; }
        e.timer -= dt;
        if (e.timer <= 0) {
          e.timer = 0.18 / stats.work;
          const sink = e.sink!;
          sink.pile.carriedIn--; // dropInto transfers this reservation to the item in flight.
          this.dropInto(e, sink);
          if (!e.stack.count) this.gainXp(e);
        }
        return;
    }
  }

  private bestSink(e: Employee, product: string): Sink | null {
    let best: Sink | null = null;
    let score = -Infinity;
    for (const route of e.def.routes ?? []) {
      if (route.product !== product) continue;
      for (const id of route.to) {
        const sink = this.sinks.find((s) => s.station === id && s.product === product);
        if (!sink || !this.isOpenId(id)) continue;
        const space = this.freeSpace(sink);
        if (space <= 0) continue;
        const sc = Math.min(space, e.stack.count) + sink.urgency() * 5 - Math.hypot(sink.stand[0] - e.x, sink.stand[1] - e.z) * 0.05;
        if (sc > score) { score = sc; best = sink; }
      }
    }
    return best;
  }

  private isOpenId(id: string): boolean {
    const st = this.def.stations.find((s) => s.id === id);
    return !!st && this.stationOpen(st);
  }

  private updateHauler(e: Employee, dt: number, stats: { carry: number; work: number }) {
    const xfer = 0.22 / stats.work;
    switch (e.state) {
      case 'idle':
      case 'home': {
        if (e.stack.count > 0) {
          const sink = this.bestSink(e, e.stack.items[0].product);
          if (sink) { e.sink = sink; e.goTo(this.nav, sink.stand[0], sink.stand[1]); e.state = 'toDst'; }
          else e.wait = 0.5;
          return;
        }
        let best: { src: Source; sink: Sink } | null = null;
        let bestScore = 0.9;
        for (const route of e.def.routes ?? []) {
          for (const from of route.from) {
            const src = this.sources.find((s) => s.station === from && s.product === route.product);
            if (!src || !this.isOpenId(from) || src.pile.count <= 0) continue;
            for (const to of route.to) {
              const sink = this.sinks.find((s) => s.station === to && s.product === route.product);
              if (!sink || !this.isOpenId(to)) continue;
              const space = this.freeSpace(sink);
              if (space <= 0) continue;
              const amount = Math.min(src.pile.count, space, stats.carry);
              const urgent = sink.urgency();
              // Do not run across the shop for a single item unless someone is waiting on it.
              if (amount < Math.min(2, stats.carry) && urgent < 2 && src.pile.count < 2) continue;
              const sc = amount + urgent * 5;
              if (sc > bestScore) { bestScore = sc; best = { src, sink }; }
            }
          }
        }
        if (best) {
          e.src = best.src;
          e.sink = best.sink;
          e.goTo(this.nav, best.src.stand[0], best.src.stand[1]);
          e.state = 'toSrc';
          e.atPost = false;
        } else if (e.state === 'idle' && Math.hypot(e.x - this.wx(e.def.home[0]), e.z - e.def.home[1]) > (this.fit ? 0.12 : 0.6)) {
          e.goTo(this.nav, this.wx(e.def.home[0]), e.def.home[1]);
          e.state = 'home';
        } else {
          if (e.arrived) e.state = 'idle';
          e.wait = 0.25;
        }
        return;
      }
      case 'toSrc':
        if (e.arrived) { e.state = 'load'; e.timer = 0; }
        return;
      case 'load': {
        const src = e.src!;
        const want = Math.min(stats.carry, e.sink ? Math.max(1, this.freeSpace(e.sink)) : stats.carry);
        if (e.stack.count >= want || src.pile.count <= 0) {
          if (e.stack.count === 0) { e.state = 'idle'; e.wait = 0.3; return; }
          const sink = this.bestSink(e, src.product) ?? e.sink!;
          e.sink = sink;
          e.goTo(this.nav, sink.stand[0], sink.stand[1]);
          e.state = 'toDst';
          return;
        }
        e.timer += dt;
        if (e.timer >= xfer) {
          e.timer = 0;
          src.pile.topPos(v1);
          if (src.pile.take()) { e.reachToward(v1.x, v1.z); e.give(src.product, src.kind, v1); }
        }
        return;
      }
      case 'toDst':
        if (e.arrived) { e.state = 'unload'; e.timer = 0; }
        return;
      case 'unload': {
        const sink = e.sink!;
        if (e.stack.count === 0) { this.gainXp(e); e.state = 'idle'; return; }
        if (this.freeSpace(sink) <= 0 || e.stack.countOf(sink.product) === 0) { e.state = 'idle'; e.wait = 0.2; return; }
        e.timer += dt;
        if (e.timer >= xfer) {
          e.timer = 0;
          this.dropInto(e, sink);
        }
        return;
      }
    }
  }

  private dropInto(a: Actor, sink: Sink): boolean {
    const kind = a.stack.remove(sink.product, v1);
    if (!kind) return false;
    sink.pile.incoming++;
    sink.pile.nextPos(v2);
    if (a instanceof Employee) a.reachToward(v2.x, v2.z);
    this.ctx.flights.launch(kind, v1, v2.clone(), () => { sink.pile.incoming--; sink.pile.add(1); }, 0.22, 0.6);
    return true;
  }

  private updateCleaner(e: Employee, dt: number, work: number) {
    switch (e.state) {
      case 'idle':
      case 'home': {
        const t = this.tables.find((x) => this.stationOpen(x.def) && x.trash.count > 0 && !x.claimed && x.seats.every((s) => !s.who || s.who.state !== 'eat'));
        if (t) {
          t.claimed = e;
          e.table = t;
          e.goTo(this.nav, t.x, t.z + (t.def.model === 'room' ? 1.5 : 1.0));
          e.state = 'toTable';
        } else if (e.state === 'idle' && Math.hypot(e.x - this.wx(e.def.home[0]), e.z - e.def.home[1]) > (this.fit ? 0.12 : 0.6)) {
          e.goTo(this.nav, this.wx(e.def.home[0]), e.def.home[1]);
          e.state = 'home';
        } else {
          if (e.arrived) e.state = 'idle';
          e.wait = 0.3;
        }
        return;
      }
      case 'toTable':
        if (e.arrived) { e.state = 'clean'; e.wiping = true; e.timer = 0; e.faceAfter = Math.PI; }
        return;
      case 'clean': {
        const t = e.table!;
        e.timer += dt * work;
        if (e.timer >= 1.1 || t.trash.count === 0) {
          const collected = t.trash.count > 0;
          const waste = collected && t.trash.kind === 'trash';
          this.cleanTable(t, false);
          t.claimed = null;
          e.table = null;
          e.wiping = false;
          e.faceAfter = null;
          if (collected) this.gainXp(e);
          if (waste) {
            e.give('@waste', 'wastebag', e.stackBase(v1));
            e.goTo(this.nav, this.bin.x, this.bin.z + 0.76);
            e.faceAfter = Math.PI;
            e.state = 'toBin';
          } else e.state = 'idle';
        }
        return;
      }
      case 'toBin':
        if (e.arrived) {
          e.reachToward(this.bin.x, this.bin.z);
          e.timer = 0;
          e.state = 'dump';
        }
        return;
      case 'dump':
        e.timer += dt;
        if (e.timer >= 0.22 && e.stack.remove('@waste', v1)) {
          const bin = this.bin;
          this.ctx.flights.handover('wastebag', v1, v2.set(bin.x, 1.12, bin.z + 0.33), v3.set(bin.x, 0.84, bin.z + 0.13), null);
        }
        if (e.timer >= 0.78) { e.faceAfter = null; e.state = 'idle'; }
        return;
    }
  }

  /** The mechanic walks to whichever machine has jammed and gets it going again. */
  private updateMechanic(e: Employee, dt: number, work: number) {
    switch (e.state) {
      case 'idle':
      case 'home': {
        const p = this.producers.find((x) => x.jammed && !x.claimed && this.stationOpen(x.def));
        if (p) {
          p.claimed = e;
          e.machine = p;
          e.goTo(this.nav, p.zone.x, p.zone.z);
          e.state = 'toFix';
          e.atPost = false;
        } else if (e.state === 'idle' && Math.hypot(e.x - this.wx(e.def.home[0]), e.z - e.def.home[1]) > (this.fit ? 0.12 : 0.6)) {
          e.goTo(this.nav, this.wx(e.def.home[0]), e.def.home[1]);
          e.state = 'home';
        } else {
          if (e.arrived) e.state = 'idle';
          e.wait = 0.3;
        }
        return;
      }
      case 'toFix':
        if (e.arrived) { e.state = 'fix'; e.timer = 0; e.faceAfter = Math.PI; }
        return;
      case 'fix': {
        const p = e.machine!;
        e.timer += dt * work;
        if (e.timer >= 1.6 || !p.jammed) {
          if (p.jammed) this.fixMachine(p, false);
          p.claimed = null;
          e.machine = null;
          e.faceAfter = null;
          this.gainXp(e);
          e.state = 'idle';
        }
        return;
      }
    }
  }

  private fixMachine(p: ProducerRT, byPlayer: boolean) {
    p.jammed = false;
    p.fixT = 0;
    const ctx = this.ctx;
    if (this.active) {
      ctx.particles.burst(this.wx(p.def.x), 1.2, p.def.z + 0.3, [0xffc23d, 0xffffff, 0x9aa4b0], 10, 2.2, 0.08);
      ctx.audio.build();
    }
    ctx.save.stats.repairs++;
    ctx.track('repair', 1, this.def.id);
    if (byPlayer) { ctx.setFlag('@repair'); ctx.addXp(1); }
  }

  private cleanTable(t: TableRT, byPlayer: boolean) {
    if (t.trash.count === 0) return;
    t.trash.setCount(0);
    t.cleanT = 0;
    this.ctx.particles.burst(t.x, 0.95, t.z, [0xffffff, 0xbfe6f5, 0xfff2b8], 8, 1.6, 0.08);
    if (this.active) this.ctx.audio.clean();
    this.ctx.save.stats.cleaned++;
    this.ctx.track('clean', 1, this.def.id);
    if (byPlayer) this.ctx.addXp(1);
  }

  /** The manager walks the floor banking any cash that has piled up. */
  private updateManager(e: Employee) {
    switch (e.state) {
      case 'idle':
      case 'home': {
        let best: CashPile | null = null;
        for (const s of this.services) if (this.stationOpen(s.def) && s.cash.amount > 0 && (!best || s.cash.amount > best.amount)) best = s.cash;
        for (const t of this.tables) if (t.tip.amount > 0 && (!best || t.tip.amount > best.amount)) best = t.tip;
        if (best) {
          e.cash = best;
          e.goTo(this.nav, best.x + 0.2, best.z + 0.75);
          e.state = 'toCash';
          e.atPost = false;
        } else if (e.state === 'idle' && Math.hypot(e.x - this.wx(e.def.home[0]), e.z - e.def.home[1]) > (this.fit ? 0.12 : 0.6)) {
          e.goTo(this.nav, this.wx(e.def.home[0]), e.def.home[1]);
          e.state = 'home';
        } else {
          if (e.arrived) e.state = 'idle';
          e.wait = 1.2;
        }
        return;
      }
      case 'toCash':
        if (e.arrived) {
          const c = e.cash!;
          if (c.amount > 0) {
            const amount = c.amount;
            c.set(0);
            this.ctx.addCash(amount, c.x, c.z, !this.active);
            this.ctx.particles.burst(c.x, 0.4, c.z, [0x4fbf6b, 0xffc93c], 8, 2, 0.1);
            this.gainXp(e);
          }
          e.cash = null;
          e.state = 'idle';
          e.wait = 0.4;
        }
        return;
    }
  }

  // ---- production ---------------------------------------------------------

  private updateProducers(dt: number) {
    const dark = this.ctx.powerOut();
    for (const p of this.producers) {
      p.working = false;
      if (!this.stationOpen(p.def) || p.def.fed) continue;
      if (dark && !quiet(p.def)) continue; // nothing electric runs in a power cut
      if (p.jammed) {
        p.smoke -= dt;
        if (p.smoke <= 0 && this.active) { p.smoke = 0.5; this.ctx.particles.puff(this.wx(p.def.x), 1.6, p.def.z, 0x5a6472); }
        continue;
      }
      const cap = p.def.cap + this.capBonus;
      if (p.out.count >= cap) { p.timer = 0; continue; }
      if (p.def.input) {
        if (p.buffer <= 0) {
          if (!p.inp!.take()) continue;
          p.buffer = p.def.input.yield;
        }
      }
      p.working = true;
      p.timer += dt;
      const time = p.def.time * this.prodTimeMult;
      p.smoke -= dt;
      if (p.smoke <= 0 && this.active && (p.def.model === 'washer' || p.def.model === 'teabar')) {
        p.smoke = 0.35;
        const lay = M.PRODUCER_LAYOUT[p.def.model];
        this.ctx.particles.puff(this.wx(p.def.x) - lay.w * 0.2, 1.25, p.def.z, 0xffffff);
      }
      if (p.timer >= time) {
        p.timer -= time;
        const n = Math.min(p.def.batch ?? 1, cap - p.out.count);
        p.out.add(n);
        if (n > 1 && this.active) {
          // A whole tray comes out at once.
          p.out.topPos(v1);
          this.ctx.particles.burst(v1.x, v1.y + 0.2, v1.z, [0xffffff, 0xffe2a8], 8, 1.6, 0.08);
          this.ctx.audio.pop(n);
        }
        if (p.def.input) p.buffer--;
        if (p.def.jamEvery) {
          p.made += n;
          if (p.made >= p.jamAt) {
            p.made = 0;
            p.jamAt = p.def.jamEvery * rand(0.7, 1.3);
            p.jammed = true;
            p.timer = 0;
            if (this.active) {
              this.ctx.particles.burst(this.wx(p.def.x), 1.4, p.def.z + 0.2, [0x3a3e4a, 0x5a6472, 0xffc23d], 10, 1.8, 0.1);
              this.ctx.audio.deny();
              if (!this.ctx.save.flags['@repair'] && !this.staff.some((e) => e.def.role === 'mechanic')) {
                this.ctx.toast(`The ${p.def.name} has jammed! Stand next to it to fix it`, 'gold');
              }
            }
          }
        }
      }
    }
    if (!dark) this.updateBelts(dt);
  }

  /** Conveyors move one item at a time from a machine's output to the next machine's input. */
  private updateBelts(dt: number) {
    for (const { p, to, belt, i, n } of this.beltList()) {
      if (!this.isUnlocked(belt.id) || !this.stationOpen(p.def) || !this.stationOpen(to.def) || !to.inp || !to.def.input) continue;
      p.beltT[i] = Math.min(belt.time, p.beltT[i] + dt);
      if (p.beltT[i] < belt.time || p.out.count <= 0) continue;
      if (to.inp.count + to.inp.incoming >= to.def.input.cap) continue;
      p.beltT[i] = 0;
      const path = this.beltPath(p, to, n);
      const inp = to.inp;
      const kind = p.out.kind;
      p.out.topPos(v1);
      p.out.take();
      inp.incoming++;
      const up = new THREE.Vector3(this.wx(path.x0), path.y + 0.12, path.z);
      const over = new THREE.Vector3(this.wx(path.x1), path.y + 0.12, path.z);
      const ride = Math.max(0.6, Math.abs(path.x1 - path.x0) / 2.2);
      const flights = this.ctx.flights;
      flights.launch(kind, v1, up, () => {
        flights.launch(kind, up, over, () => {
          inp.nextPos(v2);
          flights.launch(kind, over, v2.clone(), () => { inp.incoming--; inp.add(1); }, 0.32, 0.1);
        }, ride, 0);
      }, 0.32, 0.2);
      this.ctx.setFlag('@' + to.def.input.product);
    }
  }

  /** Is there a conveyor (bought) feeding this machine? */
  private beltInto(p: ProducerRT): boolean {
    return this.beltList().some((x) => x.to === p && this.isUnlocked(x.belt.id));
  }

  /** Display stock ages; anything past its shelf life is thrown away at cost. */
  private updateShelves(dt: number) {
    for (const sh of this.shelves) {
      const life = sh.def.staleAfter;
      if (!life || !this.stationOpen(sh.def)) continue;
      const ages = sh.ages;
      while (ages.length < sh.pile.count) ages.push(0);
      while (ages.length > sh.pile.count) ages.shift(); // customers take the oldest first
      for (let i = 0; i < ages.length; i++) ages[i] += dt;
      const max = life * this.freshMult;
      sh.warn = ages.length > 0 && ages[0] > max * 0.8;
      if (ages.length === 0 || ages[0] < max) continue;
      ages.shift();
      sh.pile.topPos(v1);
      sh.pile.take();
      const cost = this.costOf(sh.def.product);
      this.save.accrued += cost;
      this.save.stats.costs += cost;
      this.save.stats.dayCosts += cost;
      this.save.stats.wasted++;
      this.ctx.particles.puff(v1.x, v1.y + 0.15, v1.z, 0x9aa4b0);
      this.ctx.floats.show(v1.x, v1.y + 0.7, v1.z, 'Stale', 'bad');
    }
  }

  // ---- customers ----------------------------------------------------------

  /** What one unit costs to make, after supply contracts. */
  private costOf(product: string): number {
    return this.products.get(product)!.cost * this.costMult;
  }

  /**
   * The product in fashion today, in a shop whose customers follow fashion. It changes with the
   * game day and is picked from the lines that have a shelf open; with one line there is nothing to pick.
   */
  get trending(): string | null {
    if (!this.def.trend) return null;
    const day = this.ctx.save.day;
    const open = this.shelves.filter((s) => this.stationOpen(s.def));
    if (day !== this.trendDay || open.length !== this.trendOpen) {
      this.trendDay = day;
      this.trendOpen = open.length;
      const lines = [...new Set(open.map((s) => s.def.product))];
      this.trendId = lines.length > 1 ? lines[(day * 7 + 3) % lines.length] : null;
    }
    return this.trendId;
  }

  /** How likely a shopper is to stop at a shelf: what is in fashion is hard to walk past. */
  private browseChance(br: { chance: number }, product: string): number {
    return product === this.trending ? Math.max(br.chance, 0.95) : br.chance;
  }

  private priceOf(product: string, service: ServiceDef): number {
    const trend = this.def.trend && product === this.trending ? this.def.trend.price : 1;
    return this.products.get(product)!.price * service.priceMult * this.priceMult * trend;
  }

  private makeOrder(s: ServiceRT): { order: OrderLine[]; vip: boolean } {
    const c = ECON.customers;
    const d = s.def;
    let n = randInt(d.orderMin, d.orderMax);
    let vip = false;
    const checkoutOnly = d.menu.length === 0;
    if (this.ctx.save.level >= 3 && Math.random() < c.bulkChance) n = randInt(c.bulkSize[0], c.bulkSize[1]);
    if (this.ctx.save.level >= 5 && Math.random() < c.vipChance * this.ctx.reputationVip(this.def)) { vip = true; n = randInt(c.vipSize[0], c.vipSize[1]); }
    // Spread the order over the menu by weight.
    const order: OrderLine[] = [];
    if (checkoutOnly) return { order, vip };
    // Nobody orders something the shop has no machine for yet.
    const chosen = d.menu.filter((m) => !m.every);
    const makeable = chosen.filter((m) => this.made(m.product));
    const menu = makeable.length || d.menu.some((m) => m.every) ? makeable : chosen;
    const total = menu.reduce((a, m) => a + m.weight, 0);
    // What everybody buys (a ticket, a day pass): one each, two for a group.
    for (const m of d.menu) if (m.every) order.push({ product: m.product, need: n >= c.bulkSize[0] ? 2 : 1, got: 0, sent: 0 });
    if (menu.length === 0) n = 0;
    for (let i = 0; i < n; i++) {
      let r = Math.random() * total;
      let pick = menu[0].product;
      for (const m of menu) { r -= m.weight; if (r <= 0) { pick = m.product; break; } }
      const line = order.find((o) => o.product === pick);
      if (line) line.need++;
      else order.push({ product: pick, need: 1, got: 0, sent: 0 });
    }
    return { order, vip };
  }

  private slotPos(s: ServiceRT, i: number): [number, number] {
    const q = s.def.queue;
    return [this.wx(q.start[0] + q.step[0] * i), q.start[1] + q.step[1] * i];
  }

  private made(product: string): boolean {
    return this.producers.some((p) => p.def.product === product && this.stationOpen(p.def));
  }

  private canProduce(s: ServiceRT): boolean {
    if (s.def.menu.some((m) => this.made(m.product))) return true;
    return (s.def.browse ?? []).some((br) => {
      const shelf = this.shelves.find((x) => x.def.id === br.shelf);
      return !!shelf && this.stationOpen(shelf.def) && this.made(shelf.def.product);
    });
  }

  private trafficRate(): number {
    const r = ECON.rating;
    return this.trafficMult * (r.trafficBase + r.trafficPerStar * this.save.rating) * (this.ctx.isRush() ? ECON.day.rushTraffic : 1)
      * this.ctx.hourTraffic(this.def) * this.ctx.eventTraffic() * this.ctx.weatherTraffic(this.def) * this.showTraffic() * this.unitDraw();
  }

  /** Every open shop unit brings more people in. */
  unitDraw(): number {
    let k = 1;
    for (const t of this.tables) if (t.def.unit && this.stationOpen(t.def)) k += t.def.unit.draw;
    return k;
  }

  /** What one shopper's visit to this unit pays the business. */
  private rentOf(t: TableRT): number {
    return t.def.unit!.rent * this.priceMult * this.tipsMult * (1 + (this.ctx.save.level - 1) * ECON.xp.levelCashBonus);
  }

  /** Does this table (or shop unit) take customers from this service? */
  private serves(t: TableRT, s: ServiceRT): boolean {
    return !t.def.for || t.def.for === (s.def.lane ?? s.def.id) || t.def.for === s.def.id;
  }

  /** Is somebody there to serve at this checkout: its cashier, or the player standing in? */
  private onCounter(s: ServiceRT): boolean {
    return (this.active && !this.ctx.player.unavailable && inZone(this.ctx.player, s.zone)) || !!this.ctx.friends?.().some(p => !p.unavailable && inZone(p, s.zone));
  }

  private staffed(s: ServiceRT): boolean {
    return !!s.server || this.onCounter(s);
  }

  /** The open checkouts that share a bank of lanes with this one (just itself when it stands alone). */
  private lanes(s: ServiceRT): ServiceRT[] {
    if (!s.def.lane) return [s];
    return this.services.filter((x) => x.def.lane === s.def.lane && this.stationOpen(x.def));
  }

  /** No room for another shopper: the queues this one could join are full. */
  private queueFull(s: ServiceRT): boolean {
    if (!s.def.lane) return s.queue.length + s.expected >= s.def.queue.max;
    const all = this.lanes(s);
    const open = all.filter((x) => this.staffed(x));
    const room = (open.length ? open : [all[0]]).reduce((a, x) => a + x.def.queue.max, 0);
    return all.reduce((a, x) => a + x.queue.length + x.expected, 0) >= room;
  }

  private spawnCustomers(dt: number) {
    const rate = this.trafficRate();
    for (const s of this.services) {
      if (!this.stationOpen(s.def) || !this.canProduce(s)) continue;
      s.spawnTimer -= dt * rate;
      if (s.spawnTimer > 0) continue;
      s.spawnTimer = s.def.interval * rand(0.65, 1.35);
      this.admitVisitor(s, 0);
    }
  }

  /** A distant arrival joins the same queue, with its journey already in progress. */
  private admitVisitor(s: ServiceRT, age: number) {
    if (vehicular(s.def)) {
      // With a line of cars still trying to leave, no more are sent for until some have gone.
      if (this.lot?.access && this.cars.reduce((n, c) => n + (c.state === 'exit' ? 1 : 0), 0) > 4) return;
      if (this.lot?.access && age < 8 ? s.cars.length + s.coming > s.def.carSlots!.length : s.cars.length >= s.def.carSlots!.length) return;
      const { order, vip } = this.makeOrder(s);
      const color = M.CAR_COLORS[randInt(0, M.CAR_COLORS.length - 1)];
      const van = !!s.def.vehicle;
      const pickup = s.def.vehicle === 'pickup' && order.reduce((units, line) => units + line.need, 0) <= 2;
      const kind = s.def.vehicle === 'truck' ? 'truck' : van ? 'van' : s.def.kind === 'delivery' ? 'scooter' : 'car';
      // The city has every shape of car; Maple Street keeps the one it always had.
      const style = kind === 'car' && !pickup && this.lot?.access ? styleFor(color) : undefined;
      const shape = () => pickup ? pickupMesh(color) : kind === 'truck' ? M.truckMesh(color) : kind === 'van' ? M.vanMesh(color) : kind === 'scooter' ? M.scooterMesh(color) : style ? styleMesh(style, color) : M.carMesh(color);
      const mesh = this.lot?.access ? finished(crafted('body', () => style === 'buggy' ? shape() : unfurnished(shape))) : shape();
      mesh.add(vehicleLamps(pickup ? 'pickup' : style ?? kind, 0.025, mesh));
      if (!this.lot?.access) this.ctx.trackRoadVehicle(mesh);
      mesh.userData.vehicle = { kind, color, pickup: pickup || undefined, style };
      const car = new Car(s, mesh);
      if (pickup) car.loader = s.dockHand;
      const access = this.lot?.access;
      car.express = !!s.def.express && Math.random() < s.def.express.chance;
      const entry = this.x0 - 38;
      car.x = this.ctx.trafficEntry(entry + Math.min(age, 7) * 3, -1);
      car.z = ROAD.eastbound;
      car.order = order;
      car.vip = vip;
      if (s.def.kind === 'delivery' && !van) car.rider = riderLook(color);
      if (access && age < 8) {
        const slots = this.carSlots(s), take = () => {
          // Nearly always the slot at the end of the line; the lane decides where to turn in for it.
          const x = this.wx(slots[Math.min(s.cars.length, slots.length - 1)][0]);
          return s.def.kind === 'delivery' ? Math.max(this.x0 - 8.6, x - 8) : s.def.kind === 'bay' ? x - 5 : this.x0 - 7.8;
        };
        // Whoever has left the kerb to pull out crosses the way in; only one of the two may be under way.
        const leaving = () => { const x = take(); return s.def.kind === 'delivery' && this.cars.some(o => o.state === 'exit' && o.service.def.kind === 'delivery' && (o.merging || o.z > 4.55) && o.x > x - 4 && o.x < x + 11); };
        const sent = access.send({
          mesh, kind: pickup ? 'pickup' : kind, rider: car.rider ?? undefined, gate: take,
          ready: () => { const ok = this.live && s.cars.length < slots.length && !leaving(); s.coming = Math.max(0, s.coming - 1); return ok; },
          arrive: (x, z, rot, v) => { car.x = x; car.z = z; car.rot = rot; car.v = v; this.yard.add(mesh); this.ctx.trackRoadVehicle(mesh); s.cars.push(car); this.cars.push(car); access.stand(mesh, x, z, rot); },
        });
        if (sent) s.coming++; else s.spawnTimer = Math.min(s.spawnTimer, 2);
        return;
      }
      this.yard.add(car.mesh);
      if (access) this.ctx.trackRoadVehicle(mesh);
      s.cars.push(car);
      this.cars.push(car);
      const slotX = this.wx(s.def.carSlots![s.cars.length - 1][0]);
      if (age >= 8 && this.ctx.trafficEntry(slotX, -1) === slotX) {
        car.slot = s.cars.length - 1;
        const [x, z] = this.carSlots(s)[car.slot];
        car.x = this.wx(x); car.z = z; car.age = age;
        car.atSlot = true; car.state = 'wait';
        const route = this.routeToSlot({ x: this.x0 - 38, z: ROAD.eastbound }, car.slot, s);
        const last = route.length - 2;
        car.rot = Math.atan2(route[last] - route[last-2], route[last+1] - route[last-1]);
      } else {
        // Rehydrated demand approaches in order. A waiting car cannot be created in sight.
        for (let i = 0; i < 6 && this.ctx.vehicleBlocked(mesh,car.x,car.z,car.rot,true); i++)
          car.x = this.ctx.trafficEntry(car.x - 8,-1);
      }
      if (this.ctx.vehicleBlocked(mesh,car.x,car.z,car.rot,true)) {
        s.cars.pop();
        this.cars.pop();
        mesh.removeFromParent();
        return;
      }
      this.standCar(car);
      return;
    }
    if (this.queueFull(s) || (s.def.needsSeat && this.seatsReady() <= this.seatsPromised())) return;
    // Those already on their way count too, with a little slack, so a busy shop doesn't draw a crowd it can't serve.
    if (this.lot?.access && age === 0 && this.customers.reduce((n, c) => n + (c.state === 'come' && c.service.def === s.def ? 1 : 0), 0) > 2 + Math.max(0, s.def.queue.max - s.queue.length - s.expected)) return;
    const walker = this.spawnWalker(s, false, age > 0);
    if (walker && age > 0) walker.step(age);
  }

  /** Only keep arrival ages outside everyone's view. The existing away-income ledger handles turnover. */
  private updateAwayVisitors(dt: number) {
    this.arrivalElapsed += dt;
    if (this.arrivalElapsed < 1) return;
    const elapsed = this.arrivalElapsed;
    this.arrivalElapsed = 0;
    const traffic = this.trafficRate();
    for (const s of this.services) {
      if (!this.stationOpen(s.def) || !this.canProduce(s)) continue;
      const ages = s.awayAges;
      const dwell = s.server && this.estCache > 0 ? Math.max(9, s.def.interval * 1.7) : ECON.customers.patience;
      for (let i = 0; i < ages.length; i++) ages[i] += elapsed;
      while (ages.length && ages[0] > dwell) ages.shift();
      s.spawnTimer -= elapsed * traffic;
      if (s.spawnTimer > 0) continue;
      s.spawnTimer = s.def.interval * rand(0.65, 1.35);
      let capacity = vehicular(s.def) ? s.def.carSlots!.length : s.def.queue.max;
      if (s.def.needsSeat) capacity = Math.min(capacity, this.seatsReady());
      if (ages.length < capacity) ages.push(0);
    }
  }

  /** Clean, empty seats (rooms) that a new arrival could be given. */
  private seatsReady(): number {
    let n = 0;
    for (const t of this.tables) {
      if (!this.stationOpen(t.def) || t.trash.count > 0) continue;
      for (const seat of t.seats) if (!seat.who) n++;
    }
    return n;
  }

  /** Customers on their way to a service that owes each of them a seat. */
  private seatsPromised(): number {
    let n = 0;
    for (const c of this.customers) {
      if (c.service.def.needsSeat && (c.state === 'walk' || c.state === 'browse' || c.state === 'queue')) n++;
    }
    return n;
  }

  /** A customer on foot: may visit self-service shelves first, then queues at the service. */
  private spawnWalker(s: ServiceRT, critic: boolean, seeded = false) {
    const { order, vip } = this.makeOrder(s);
    const plan: { shelf: ShelfRT; want: number }[] = [];
    const openShelves: { shelf: ShelfRT; max: number }[] = [];
    for (const br of s.def.browse ?? []) {
      const shelf = this.shelves.find((x) => x.def.id === br.shelf);
      if (!shelf || !this.stationOpen(shelf.def)) continue;
      openShelves.push({ shelf, max: br.max });
      if (Math.random() >= this.browseChance(br, shelf.def.product)) continue;
      // Two shelves of the same thing: go to the fuller one, not both.
      const same = plan.findIndex((x) => x.shelf.def.product === shelf.def.product);
      if (same < 0) plan.push({ shelf, want: randInt(1, br.max) });
      else if (shelf.pile.count > plan[same].shelf.pile.count) plan[same].shelf = shelf;
    }
    if (order.length === 0 && plan.length === 0) {
      // Nobody walks into a self-service shop for nothing.
      if (openShelves.length === 0) return;
      const pick = openShelves[randInt(0, openShelves.length - 1)];
      plan.push({ shelf: pick.shelf, want: randInt(1, pick.max) });
    }
    const c = new Customer(this.ctx.items, s);
    c.order = order;
    c.vip = vip || critic;
    c.critic = critic;
    if (critic) {
      // Critics order a proper tasting and want a bit of everything on display.
      for (const o of c.order) o.need = Math.max(o.need, 2);
      for (const p of plan) p.want = Math.max(p.want, 2);
    }
    c.plan = plan;
    c.gymTowel = this.def.id === 'gym';
    c.groceryBasket = this.def.id === 'supermarket';
    if (c.vip) c.look = vipLook();
    c.speed = ECON.customers.walkSpeed * rand(0.9, 1.15);
    const fromWest = Math.random() < 0.5, way = this.lot?.access?.walk(fromWest);
    if (way) {
      const drift = rand(-0.35, 0.35), n = way.length;
      this.customers.push(c);
      if (seeded) { c.x = way[0]; c.z = way[1]; this.enter(c); return c; }
      c.x = way[n - 2]; c.z = way[n - 1];
      const path: number[] = [];
      for (let i = n - 4; i >= 0; i -= 2) path.push(way[i], way[i + 1] + drift * (i ? 1 : 0));
      c.rot = Math.atan2(path[0] - c.x, path[1] - c.z);
      c.state = 'come';
      c.followPath(path);
      return c;
    }
    c.x = fromWest ? this.x0 - 10.5 : this.x0 + this.def.shell.w + (this.def.shell.expand?.w ?? 0) + 10.5;
    c.z = rand(1.1, 2.7);
    c.rot = fromWest ? Math.PI / 2 : -Math.PI / 2;
    this.customers.push(c);
    this.enter(c);
    return c;
  }

  /** At the shop: first to the shelves on their list, or straight to the queue. */
  private enter(c: Customer) {
    if (c.plan.length > 0) {
      c.service.expected++;
      c.counted = true;
      this.nextBrowse(c);
    } else {
      this.joinQueue(c);
    }
  }
  /** Someone who walked here finds it full, and strolls on by. */
  private arriveOnFoot(c: Customer) {
    const s = c.service;
    if (!c.critic && (this.queueFull(s) || (s.def.needsSeat && this.seatsReady() <= this.seatsPromised()))) this.leave(c);
    else this.enter(c);
  }

  private nextBrowse(c: Customer): boolean {
    const next = c.plan.shift();
    if (!next) return false;
    c.browse = { shelf: next.shelf, want: next.want, wait: 0, t: 0 };
    const bp = next.shelf.def.browse;
    c.faceAfter = null;
    c.goTo(this.nav, this.wx(bp[0]) + rand(-0.3, 0.3), bp[1] + rand(-0.5, 0.5));
    c.state = 'walk';
    return true;
  }

  /** Called when a customer has visited every shelf on their list. */
  private doneBrowsing(c: Customer) {
    c.browse = null;
    if (c.order.length > 0 || c.extras.length > 0) { this.joinQueue(c); return; }
    // Every shelf was empty: they leave with nothing.
    if (c.counted) { c.service.expected--; c.counted = false; }
    c.mood = 'angry';
    c.moodT = 2;
    this.save.rating = Math.max(1, this.save.rating - ECON.rating.noSeatLoss);
    if (c.critic) this.ctx.onCritic(this, false);
    this.leave(c);
  }

  /** A food critic walks in (street event). Returns false if there is nowhere for them to queue. */
  spawnCritic(): boolean {
    if (!this.active) return false;
    const s = this.services.find((x) => this.stationOpen(x.def) && !vehicular(x.def) && this.canProduce(x));
    if (!s || this.queueFull(s)) return false;
    this.spawnWalker(s, true);
    return true;
  }

  private joinQueue(c: Customer) {
    if (c.counted) { c.service.expected--; c.counted = false; }
    if (c.service.def.lane) {
      const all = this.lanes(c.service);
      const open = all.filter((x) => this.staffed(x));
      // Shortest queue wins; equally short ones are picked between at random so every lane gets used.
      const pool = open.length ? open : all;
      const load = Math.min(...pool.map((x) => x.queue.length));
      const best = pool.filter((x) => x.queue.length === load);
      c.service = best[randInt(0, best.length - 1)];
    }
    const s = c.service;
    s.queue.push(c);
    c.slot = s.queue.length - 1;
    const [x, z] = this.slotPos(s, c.slot);
    c.goTo(this.nav, x, z);
    c.state = 'queue';
    const face = s.def.kind === 'window' ? Math.PI : Math.atan2(this.wx(s.def.server[0]) - x, s.def.server[1] - z);
    c.faceAfter = face;
  }

  private exitPoint(c: Customer): [number, number] {
    const west = Math.random() < 0.5;
    return [west ? this.x0 - 11 : this.x0 + this.def.shell.w + (this.def.shell.expand?.w ?? 0) + 11, rand(1.2, 2.8)];
  }

  private leave(c: Customer, fromPatio = false) {
    c.mealTray = false;
    if (c.groceryBasket) { c.stack.clear(); c.groceryBasket = false; }
    const way = this.lot?.access?.walk(Math.random() < 0.5);
    const [x, z] = way ? [way[0], way[1]] : this.exitPoint(c);
    c.faceAfter = null;
    c.sitting = false;
    c.y = 0;
    if (fromPatio) {
      const aisleZ = c.z + PATIO_AISLE;
      c.followPath([c.x, aisleZ, ...this.nav.findPath(c.x, aisleZ, x, z)]);
    } else c.goTo(this.nav, x, z);
    if (way) { const drift = rand(-0.35, 0.35); const on: number[] = []; for (let i = 2; i < way.length; i += 2) on.push(way[i], way[i + 1] + drift); c.andThen(on); }
    c.state = 'leave';
  }

  private updateCustomers(dt: number) {
    const cfg = ECON.customers;
    for (let i = this.customers.length - 1; i >= 0; i--) {
      const c = this.customers[i];
      // Someone who has already gone (boarded a plane, say) is cleared before anything looks at them.
      if (c.dead) { c.stack.clear(); this.customers.splice(i, 1); continue; }
      if (this.lot && !c.arrived && this.behind(c)) { const pace = c.speed; c.speed *= 0.3; c.step(dt); c.speed = pace; } else c.step(dt);
      if (c.moodT > 0) { c.moodT -= dt; if (c.moodT <= 0) c.mood = ''; }
      switch (c.state) {
        case 'come':
          if (c.arrived) this.arriveOnFoot(c);
          break;
        case 'walk':
          if (c.arrived && c.browse) { c.state = 'browse'; c.faceAfter = Math.atan2(this.wx(c.browse.shelf.def.x) - c.x, c.browse.shelf.def.z - c.z); }
          break;
        case 'browse': {
          const br = c.browse!;
          br.t += dt;
          if (br.want > 0 && br.shelf.pile.count > 0) {
            if (br.t >= cfg.shelfTakeTime) {
              br.t = 0;
              br.shelf.pile.topPos(v1);
              br.shelf.pile.take();
              if (c.groceryBasket || this.def.id === 'fashion' || this.def.id === 'electronics' || this.def.id === 'gym' || this.def.id === 'hotel') c.reachToward(v1.x, v1.z);
              const product = br.shelf.def.product;
              let item = br.shelf.pile.kind;
              if (br.shelf.def.model === 'plinth') item = 'ticket';
              if (c.groceryBasket && item === 'produce') item = 'fruit';
              c.give(product, item, v1);
              const ex = c.extras.find((e) => e.product === product);
              if (ex) ex.count++; else c.extras.push({ product, count: 1 });
              br.want--;
            }
          } else if (br.want > 0) {
            br.wait += dt;
          }
          if (br.want <= 0 || br.wait > cfg.shelfWait) { if (!this.nextBrowse(c)) this.doneBrowsing(c); }
          break;
        }
        case 'queue': {
          const idx = c.service.queue.indexOf(c);
          if (idx !== c.slot && idx >= 0) {
            c.slot = idx;
            const [x, z] = this.slotPos(c.service, idx);
            c.goStraight(x, z);
          }
          break;
        }
        case 'security': {
          const lane = SKYLINE.terminalSecurity;
          const slot = this.screeningLine.indexOf(c);
          if (slot !== c.slot) {
            c.slot = slot;
            c.goTo(this.nav, lane.x - Math.min(slot, 4) * 0.83, lane.z + Math.max(0, slot - 4) * 0.83);
          }
          if (slot || !c.arrived) break;
          if (c.checkTime === 0) c.reachToward(lane.x - 0.48, lane.z + 0.84);
          c.checkTime += dt;
          if (c.checkTime >= SKYLINE.checkSeconds) {
            this.screeningLine.shift();
            c.state = 'screened';
            c.faceAfter = Math.PI / 2;
            c.goStraight(lane.x + 1.06, lane.z);
          }
          break;
        }
        case 'screened':
          if (c.arrived) {
            c.state = 'seat';
            c.faceAfter = c.seat!.rot;
            c.goTo(this.nav, c.seat!.x, c.seat!.z);
          }
          break;
        case 'seat':
          if (c.arrived) {
            const td = c.table!.def;
            c.state = 'eat';
            c.rot = c.seat!.rot;
            if (td.model === 'treadmill') { c.jog = true; c.y = 0.14; c.stack.clear(); }
            else if (td.model === 'weights') { c.sitting = true; c.curling = true; c.y = 0; c.seatHigh = 0.47; c.stack.clear(); }
            else if (td.model === 'room') {
              c.lying = true; c.y = 0.64; c.z = c.table!.z + 0.84; c.rot = 0; c.stack.clear();
            }
            else if (td.model === 'cabinet') { if (!this.fit) c.reachToward(c.table!.x, c.table!.z, 0); }
            else if (td.model !== 'unit') { c.sitting = true; c.y = 0; c.seatHigh = td.rowLetter ? 0.41 : td.waitFor === 'flight' ? 0.48 : SHOP_CHAIR; }
            const stay = td.stay ?? cfg.eatSeconds;
            c.eatT = td.waitFor ? Infinity : rand(stay[0], stay[1]);
            c.eatStep = c.eatT / Math.max(1, c.stack.count);
          }
          break;
        case 'eat':
          c.eatT -= dt;
          // a game in full swing: hands on the stick and the buttons
          if (!this.fit && c.table!.def.model === 'cabinet' && Math.random() < dt * 2.2) c.reachToward(c.table!.x + rand(-0.25, 0.25), c.table!.z);
          if (c.table!.def.waitFor) {
            // waits for the boarding call, then walks down the jet bridge to the plane
            if (this.boardingOpen()) this.startBoarding(c);
            break;
          }
          if (c.table!.def.unit) {
            if (c.eatT <= 0) this.leaveUnit(c);
            break;
          }
          if (c.stack.count > 0 && c.eatT < c.eatStep * (c.stack.count - 1)) c.stack.remove(c.stack.items[c.stack.count - 1].product, v1);
          if (c.eatT <= 0) {
            c.stack.clear();
            const t = c.table!;
            const tip = Math.max(1, Math.round(c.bill * rand(cfg.tipShare[0], cfg.tipShare[1]) * this.tipsMult));
            t.tip.add(tip);
            t.trash.add(1);
            c.jog = false;
            c.curling = false;
            c.lying = false;
            if (t.def.model === 'room') {
              c.z = c.seat!.z;
              this.ctx.save.stats.guests++;
            }
            if (this.def.shows) this.ctx.save.stats.films++;
            if (this.def.membership) this.tryJoin(c);
            c.seat!.who = null;
            c.table = null;
            c.seat = null;
            this.leave(c, t.def.model === 'patio');
          }
          break;
        case 'board':
          // Close the scanner while there is still time for the last passenger to cross.
          if (c.arrived && this.departureCountdown() >= 3.8) this.board(c);
          break;
        case 'jetbridge': {
          const wall = -this.depth - 0.25;
          const fraction = THREE.MathUtils.clamp((wall - c.z) / (wall - SKYLINE_DOCK.doorZ - 1.1), 0, 1);
          c.y = THREE.MathUtils.lerp(.105, SKYLINE_DOCK.floorY, fraction);
          if (c.arrived) c.dead = true;
          break;
        }
        case 'leave':
          if (c.arrived) c.dead = true;
          break;
      }
      if (c.dead) {
        c.stack.clear();
        this.customers.splice(i, 1);
      }
    }
  }

  /** A shopper is done at a shop unit: the tenant's takings pay the business its rent. */
  private leaveUnit(c: Customer) {
    const t = c.table!;
    const rent = Math.max(1, Math.round(this.rentOf(t) * (c.vip ? ECON.customers.vipPayMult : 1) * this.ctx.eventPrice()));
    t.tip.add(rent);
    this.save.stats.revenue += rent;
    this.save.stats.dayRevenue += rent;
    this.ctx.save.stats.visits++;
    this.ctx.track('visit', 1, this.def.id);
    if (this.active) {
      v1.set(c.x, 1.2, c.z);
      t.tip.pile.topPos(v2);
      this.ctx.flights.launch('cash', v1, v2.clone(), null, 0.3, 1.1);
    }
    c.mood = 'happy';
    c.moodT = 1.4;
    c.seat!.who = null;
    c.table = null;
    c.seat = null;
    this.leave(c);
  }

  /** Somebody who has just finished a workout may sign up, if there is room for another member. */
  private tryJoin(c: Customer) {
    const m = this.def.membership!;
    if (this.members >= this.memberCap()) return;
    if (Math.random() >= m.chance * Math.min(1, this.save.rating / 5)) return;
    this.save.members = this.members + 1;
    c.mood = 'happy';
    c.moodT = 1.6;
    if (this.active) this.ctx.floats.show(c.x, 2.1, c.z, 'New member!', 'good');
  }

  get members(): number { return this.save.members ?? 0; }

  /** How many members the place has room for: every open machine adds some. */
  memberCap(): number {
    const m = this.def.membership;
    return m ? m.perStation * this.tables.filter((t) => this.stationOpen(t.def)).length : 0;
  }

  memberFee(): number {
    return (this.def.membership?.fee ?? 0) * this.priceMult;
  }

  /**
   * Each morning: a poorly rated place loses members, a managed one nobody is watching gains a
   * few, and everyone still on the books pays the fee. Returns what was paid.
   */
  collectFees(): number {
    if (!this.def.membership || !this.owned) return 0;
    const a = ECON.automation;
    let n = this.members;
    if (this.save.rating < a.memberRating) n -= Math.ceil(n * a.memberChurn);
    else if (!this.active && this.hasManager) n += Math.ceil((this.memberCap() - n) * a.memberDrift);
    n = Math.max(0, Math.min(this.memberCap(), n));
    this.save.members = n;
    const paid = Math.round(n * this.memberFee());
    if (paid > 0) {
      this.save.stats.revenue += paid;
      this.save.stats.dayRevenue += paid;
      this.ctx.addCash(paid, 0, 0, true);
    }
    return paid;
  }

  /** Seconds until the doors open for the next show, or 0 while they are open. */
  showCountdown(): number {
    const sh = this.def.shows;
    if (!sh) return 0;
    const t = (this.ctx.save.clock * ECON.day.length) % sh.every;
    return t < sh.doors ? 0 : sh.every - t;
  }

  /** Seconds into the current departure cycle. */
  private flightPhase(): number {
    const dep = this.def.departures!;
    return (this.ctx.seconds?.() ?? (this.ctx.save.day - 1 + this.ctx.save.clock) * ECON.day.length) % dep.every;
  }

  /** Seconds until the next plane leaves (0 when the business has no departures). */
  departureCountdown(): number {
    const dep = this.def.departures;
    return dep ? dep.every - this.flightPhase() : 0;
  }

  /** What one passenger pays the business for a seat on the plane, with a suitcase in the hold. */
  fareOf(): number {
    const dep = this.def.departures;
    return dep ? dep.fee * this.priceMult * (1 + (this.ctx.save.level - 1) * ECON.xp.levelCashBonus) : 0;
  }

  /** A passenger who has checked in leaves a suitcase on the bag belt, if there is room on it. */
  private dropBag(s: ServiceRT, c: Customer) {
    const drop = s.def.drops!;
    const belt = this.producers.find((p) => p.def.id === drop.at);
    if (!belt || !this.stationOpen(belt.def) || belt.out.count + belt.out.incoming >= belt.def.cap + this.capBonus) return;
    if (this.active) {
      v1.set(c.x, 1.0, c.z);
      belt.out.incoming++;
      belt.out.nextPos(v2);
      this.ctx.flights.launch(belt.out.kind, v1, v2.clone(), () => { belt.out.incoming--; belt.out.add(1); }, 0.5, 1.1);
    } else belt.out.add(1);
  }

  /**
   * Boarding opens this many seconds before a plane leaves: long enough for everybody at the gate
   * to walk down the jet bridge while the plane is still at the stand.
   */
  static readonly BOARDING = SKYLINE.boarding;

  /** True while the plane at the stand is boarding: from the boarding call until its door closes. */
  boardingOpen(): boolean {
    const dep = this.def.departures;
    return !!dep && this.owned && this.flightPhase() >= dep.every - Site.BOARDING;
  }

  /** A passenger at the gate gets up at the boarding call and walks to the boarding door. Their seat is kept until they are on. */
  private startBoarding(c: Customer) {
    const dep = this.def.departures!;
    c.sitting = false;
    c.y = 0;
    c.faceAfter = null;
    c.state = 'board';
    c.goTo(this.nav, this.wx(dep.door[0]), dep.door[1]);
  }

  /**
   * A passenger steps through the boarding door onto the plane and pays the fare: the full fare if
   * a suitcase of theirs is in the hold, half of it if not.
   */
  private board(c: Customer) {
    const dep = this.def.departures!;
    const ctx = this.ctx;
    const hold = this.shelves.find((x) => x.def.id === dep.hold);
    const bag = !!hold && hold.pile.count > 0;
    if (bag) hold!.pile.setCount(hold!.pile.count - 1);
    const t = c.table!;
    const paid = Math.max(1, Math.round(this.fareOf() * ctx.eventPrice() * (bag ? 1 : 0.5) * (c.vip ? ECON.customers.vipPayMult : 1)));
    t.tip.add(paid);
    this.flight.pax++;
    this.flight.total += paid;
    if (!bag) this.flight.missing++;
    this.save.stats.revenue += paid;
    this.save.stats.dayRevenue += paid;
    ctx.save.stats.passengers++;
    ctx.addReputation(this.def, ECON.reputation.perSale);
    ctx.addXp(ECON.xp.perItem * 2);
    ctx.track('passenger', 1, this.def.id);
    c.stack.clear();
    c.seat!.who = null;
    c.table = null;
    c.seat = null;
    if (c.state === 'board') {
      c.state = 'jetbridge';
      c.speed = Math.max(c.speed, 4.5);
      c.faceAfter = null;
      c.goStraight(this.wx(dep.door[0]), SKYLINE_DOCK.doorZ - .25);
    } else {
      c.state = 'leave';
      c.dead = true;
    }
  }

  /**
   * The plane's door closes and it leaves with everybody who boarded. Anybody still on the way to
   * the door goes back to their seat for the next flight.
   */
  private depart() {
    const dep = this.def.departures!;
    const ctx = this.ctx;
    for (const c of this.customers) {
      if (c.state === 'jetbridge') { c.dead = true; continue; }
      if (c.state !== 'board' || !c.seat) continue;
      c.state = 'seat';
      c.faceAfter = c.seat.rot;
      c.goTo(this.nav, c.seat.x, c.seat.z);
    }
    const { pax, missing } = this.flight;
    this.flight = { pax: 0, missing: 0, total: 0 };
    if (pax === 0) return;
    const hold = this.shelves.find((x) => x.def.id === dep.hold);
    if (this.active && hold) this.ctx.particles.burst(this.wx(hold.def.x), 0.9, hold.def.z, [0xffffff, 0x2f6fb5, 0xf2b134], 10, 2.2, 0.1);
    if (missing > 0) this.save.rating = Math.max(1, this.save.rating - ECON.rating.slowLoss * missing);
    else this.save.rating = Math.min(5, this.save.rating + ECON.rating.happyGain * (5 - this.save.rating) * pax);
    ctx.save.stats.flights++;
    ctx.track('flight', 1, this.def.id);
    ctx.setFlag('@flight');
    if (this.active) {
      const x = this.wx(dep.door[0]);
      ctx.floats.show(x, 3.4, dep.door[1], `${pax} on board`, 'good');
      if (missing > 0) ctx.floats.show(x, 2.7, dep.door[1], `${missing} ${missing === 1 ? 'bag' : 'bags'} left behind`, 'bad');
      ctx.audio.sale();
    }
  }

  /** Each viewer animates the same aircraft and bridge from the host's flight clock. */
  /** The parked aircraft and the bridge to its door. */
  apronParts(): THREE.Object3D[] { return this.plane && this.bridge ? [this.plane, this.bridge.tunnel, this.bridge.cab] : []; }
  placePlane(frame: PlaneFrame, phase: number, destination:string) {
    const dep = this.def.departures;
    if (!dep || !this.plane || !this.bridge) return;
    this.aircraftDetails ??= fitAirliner(this.plane);
    this.aircraftDetails(phase, this.ctx.stage.night, destination);
    this.plane.position.set(frame.x, frame.y, frame.z);
    this.plane.rotation.set(0, frame.yaw, frame.pitch, 'YXZ');
    const doorOpen = phase >= 38 ? THREE.MathUtils.smoothstep(phase,38,38.5) : phase < .55 ? 1-THREE.MathUtils.smoothstep(phase,0,.55) : 0;
    this.gateDoors.forEach((leaf,i)=>{leaf.position.x=dep.door[0]+(i?1:-1)*(.405+.765*doorOpen);});
    const reach = frame.bridge;
    // The cab meets the plane's door, at the fuselage's side.
    const wall = -this.def.shell.d - 0.25;
    const docked = SKYLINE_DOCK.doorZ;
    const len = 2.2 + (wall - docked - 3.3) * reach;
    this.bridge.tunnel.scale.z = len;
    this.bridge.cab.position.set(dep.door[0], 0, wall - len - 1.1);
  }

  /** How showtimes multiply the customers arriving right now. */
  private showTraffic(): number {
    const sh = this.def.shows;
    if (!sh) return 1;
    return this.showCountdown() === 0 ? sh.boost : sh.lull;
  }

  private freeSeat(s: ServiceRT): { table: TableRT; seat: Seat } | null {
    const options: { table: TableRT; seat: Seat }[] = [];
    for (const t of this.tables) {
      if (!this.stationOpen(t.def) || t.trash.count > 0 || !this.serves(t, s)) continue;
      for (const seat of t.seats) if (!seat.who) options.push({ table: t, seat });
    }
    return options.length ? options[randInt(0, options.length - 1)] : null;
  }

  private angryLeave(c: Customer) {
    const s = c.service;
    const i = s.queue.indexOf(c);
    if (i >= 0) s.queue.splice(i, 1);
    c.mood = 'angry';
    c.moodT = 2.5;
    this.save.rating = Math.max(1, this.save.rating - ECON.rating.angryLoss);
    this.save.stats.angry++;
    this.ctx.addReputation(this.def, -ECON.reputation.perAngry);
    if (this.active) this.ctx.audio.angry();
    if (c.critic) this.ctx.onCritic(this, false);
    this.leave(c);
  }

  // ---- service ------------------------------------------------------------

  private attended(s: ServiceRT): number {
    if (s.server && s.server.atPost) return this.staffStats(s.server).work;
    if (this.onCounter(s)) return 1.25;
    return 0;
  }

  private updateServices(dt: number) {
    const cfg = ECON.customers;
    const grace = !this.ctx.save.flags['@serve'];
    for (const s of this.services) {
      if (!this.stationOpen(s.def)) continue;
      const drive = vehicular(s.def);
      const front: Customer | Car | undefined = drive
        ? (s.cars[0]?.atSlot && s.cars[0].slot === 0 ? s.cars[0] : undefined)
        : (s.queue[0]?.arrived && s.queue[0].slot === 0 ? s.queue[0] : undefined);
      if (!front) continue;
      const washCar = s.wash && front instanceof Car ? front : undefined;
      if (washCar) washCar.washPhase = 'hold';
      const pumpCar = s.dispenser && front instanceof Car ? front : undefined;
      if (pumpCar) pumpCar.dispensing = undefined;
      if (front instanceof Car && front.loading) {
        const job = front.loading;
        job.progress = Math.min(1, job.progress + dt / LOAD_SECONDS);
        if (job.progress === 1) {
          front.cargo.push(job.kind);
          job.line.got++;
          front.loading = undefined;
        }
        continue;
      }
      const work = this.attended(s);
      let progressed = false;
      if (work > 0) {
        // Hand over the next item that is in stock.
        let line: OrderLine | undefined;
        for (const o of front.order) {
          const reserved = front instanceof Car && front.loader ? o.sent : 0;
          if (o.sent < o.need && (s.stock.get(o.product)?.count ?? 0) > reserved) { line = o; break; }
        }
        const pending = front.order.some((o) => o.sent < o.need);
        if (washCar || pumpCar) {
          const supply = front.order.find(o => o.sent > o.got) ?? line;
          if (washCar) {
            if (supply) washCar.washPhase = supply.product === 'wax' ? 'wax' : 'soap';
            else if (!pending && front.remaining === 0) washCar.washPhase = 'rinse';
          }
          if (pumpCar && (supply?.product === 'fuel' || supply?.product === 'oil')) pumpCar.dispensing = supply.product;
        }
        if (line) {
          progressed = true;
          s.handTimer += dt * work * (this.ctx.powerOut() ? ECON.events.powercut.checkout : 1);
          if (s.handTimer >= cfg.handTime * this.checkoutMult) {
            s.handTimer = 0;
            const pile = s.stock.get(line.product)!;
            pile.topPos(v1);
            // A pickup reserves the pieces until it pays. A room reload or staff handoff
            // can discard a transient vehicle without consuming an unpaid order.
            if (!(front instanceof Car && front.loader)) pile.take();
            line.sent++;
            const takeaway = (s.def.kind === 'window' && !s.def.dineIn) || s.def.kind === 'drive';
            const dessertBox = this.def.id === 'icecream' && (front.order.length > 1 || line.need > 1);
            const needsPacking = takeaway && !(this.def.id === 'boba' && line.need === 1 && front.order.length === 1) && (this.def.id !== 'icecream' || dessertBox);
            const packed = needsPacking && front.order.every(o => o.sent === o.need);
            const packageKind = dessertBox ? 'dessertbox' : 'paperbag';
            const kind = packed ? packageKind : pile.kind;
            const product = line.product;
            const ln = line;
            const target = front;
            const destination = () => target instanceof Customer ? target.stackTop(v2) : v2.set(target.x, 1, target.z);
            const received = () => {
              if (target.dead) return;
              ln.got++;
              if (target instanceof Customer) {
                if (!needsPacking || packed) target.give(product, kind, target.stackTop(v2));
                target.hop = 0.25;
              }
            };
            const server = s.server;
            if (target instanceof Car && target.loader && isFurniture(kind)) {
              server?.reachToward(target.x, target.z);
              target.loading = { kind, progress: 0, line: ln };
            } else if (pumpCar) {
              if (product === 'fuel') {
                // A metered unit arrives through the hose after the same transfer time as a handoff.
                (pumpCar.fuelFlow ??= []).push({ readyAt: pumpCar.age + 0.30, line: ln });
                if (server?.atPost) server.reachToward(pumpCar.x + 0.90, pumpCar.z + 0.69);
              } else {
                const hoodX = this.wx(s.def.x) + 0.76, hoodZ = s.def.z - 1.45;
                if (server?.atPost) server.reachToward(hoodX, hoodZ);
                this.ctx.flights.launch(kind, v1, v2.set(hoodX, 0.86, hoodZ), received, 0.30, 0.28);
              }
            } else if (washCar) {
              const feedX = this.wx(s.def.x) + 1.45, feedZ = s.def.z + 1.50;
              if (server?.atPost) server.reachToward(feedX, feedZ);
              this.ctx.flights.launch(kind, v1, v2.set(feedX, 0.91, feedZ), received, 0.30, 0.32);
            } else if (needsPacking && !packed) {
              // This item goes into the order at the packing ledge. The completed order crosses the window together.
              this.ctx.flights.launch(kind, v1, v2.set(this.wx(s.def.x), 1.04, s.def.z), received, 0.24, 0.14);
            } else if (packed) {
              const windowX = this.wx(s.def.x) + (s.def.kind === 'window' ? 0.32 : 0);
              const dir = s.def.kind === 'drive' ? -1 : 0;
              const forward = dir === 0 ? 1 : 0;
              const shelfY = dir === 0 ? 0.988 : 1.009;
              const hand = new THREE.Vector3(windowX + dir * 0.32, shelfY, s.def.z + forward * 0.32);
              v1.set(windowX - dir * 1.25, 0.95, s.def.z - forward * 1.25);
              const clerk = server?.atPost ? server : [this.ctx.player, ...(this.ctx.friends?.() ?? [])].find(actor => !actor.unavailable && inZone(actor, s.zone));
              clerk?.reachToward(target.x, target.z);
              if (target instanceof Customer) target.reachToward(windowX, s.def.z, 0.2);
              const to = target instanceof Car
                ? v3.set(target.x + 0.80, 1.00, target.z + 0.15)
                : destination;
              this.ctx.flights.handover(kind, v1, hand, to, received);
            } else if (server?.atPost && s.def.kind !== 'bay') {
              server.reachToward(target.x, target.z);
              if (target instanceof Customer) target.reachToward(server.x, server.z, 0.14);
              const dir = Math.atan2(target.x - server.x, target.z - server.z);
              const scale = server.look.scale;
              const hand = new THREE.Vector3(server.x + 0.51 * scale * Math.sin(dir), server.y + scale * 1.02, server.z + 0.51 * scale * Math.cos(dir));
              this.ctx.flights.handover(kind, v1, hand, destination, received);
            } else {
              this.ctx.flights.launch(kind, v1, destination, received, target instanceof Customer ? 0.24 : 0.3, target instanceof Customer ? 0.7 : 0.9);
            }
            if (this.active) this.ctx.audio.drop(line.sent);
            if (s.server) this.gainXp(s.server);
          }
        } else if (!pending && front.remaining === 0) {
          progressed = true;
          if (s.payTimer === 0 && s.server?.atPost && s.def.kind === 'counter') {
            if (!this.fit) s.server.reachToward(this.wx(s.def.x) + (s.def.model === 'till' ? 0.2 : 1.25), s.def.z);
          }
          s.payTimer += dt * work;
          if (s.payTimer >= cfg.payTime * this.checkoutMult) {
            s.payTimer = 0;
            this.completeSale(s, front);
          }
        } else if (!pending) {
          progressed = true; // items are still in the air
        }
      }
      if (!progressed && !grace) {
        front.patience -= dt;
        if (front.patience <= 0) {
          if (front instanceof Customer) this.angryLeave(front);
          else {
            s.cars.shift();
            front.cargo.length = 0;
            front.state = 'exit';
            front.atSlot = false;
            this.setCarRoute(front, this.exitRoute(front));
            this.save.rating = Math.max(1, this.save.rating - ECON.rating.angryLoss);
            if (this.active) this.ctx.audio.honk();
          }
        }
      } else if (progressed) {
        front.patience = Math.min(cfg.patience * 1.3, front.patience + dt * 0.5);
      }
    }
  }

  private completeSale(s: ServiceRT, who: Customer | Car) {
    const ctx = this.ctx;
    let gross = 0;
    let cogs = 0;
    let units = 0;
    for (const o of who.order) {
      if (who instanceof Car && who.loader) {
        const stock = s.stock.get(o.product)!;
        stock.setCount(stock.count - o.got);
      }
      gross += this.priceOf(o.product, s.def) * o.need;
      cogs += this.costOf(o.product) * o.need;
      units += o.need;
    }
    if (who instanceof Customer) {
      for (const ex of who.extras) {
        gross += this.priceOf(ex.product, s.def) * ex.count;
        cogs += this.costOf(ex.product) * ex.count;
        units += ex.count;
      }
    }
    if (who.vip) gross *= ECON.customers.vipPayMult;
    const express = who instanceof Car && who.express && !!s.def.express && who.age <= s.def.express.within;
    if (express) gross *= s.def.express!.bonus;
    gross *= ctx.eventPrice();
    gross *= 1 + (ctx.save.level - 1) * ECON.xp.levelCashBonus;
    let net = gross - cogs;
    const settle = Math.min(this.save.accrued, net * ECON.costs.settleShare);
    this.save.accrued -= settle;
    net = Math.max(1, Math.round(net - settle));
    const st = this.save.stats;
    st.revenue += gross;
    st.costs += cogs + settle;
    st.dayRevenue += gross;
    st.dayCosts += cogs + settle;
    st.served++;
    s.sales++;
    s.cash.add(net);

    const fromX = who.x;
    const fromZ = who.z;
    for (let i = 0; i < Math.min(4, 1 + Math.floor(units / 2)); i++) {
      v1.set(fromX, 1.1, fromZ);
      s.cash.pile.topPos(v2);
      ctx.flights.launch('cash', v1, v2.clone(), null, 0.34, 1.2, i * 0.05);
    }
    if (this.active) {
      ctx.audio.sale();
      ctx.particles.burst(s.cash.x, 0.5, s.cash.z, [0x4fbf6b, 0xffc93c, 0xffffff], 6, 1.8, 0.09);
    }
    // Fast service earns stars; customers who nearly ran out of patience take some away.
    const mood = who.patience / (who instanceof Customer ? ECON.customers.patience : ECON.customers.patience * 1.3);
    if (mood > 0.45) this.save.rating = Math.min(5, this.save.rating + ECON.rating.happyGain * (5 - this.save.rating) * (who.vip ? 3 : 1));
    else this.save.rating = Math.max(1, this.save.rating - ECON.rating.slowLoss);
    if (who instanceof Customer && who.critic) ctx.onCritic(this, mood > 0.45);
    ctx.save.stats.served++;
    ctx.addReputation(this.def, who.vip ? ECON.reputation.perVip : ECON.reputation.perSale);
    ctx.addXp(units * ECON.xp.perItem);
    ctx.track('serve', 1, this.def.id);
    ctx.track('sell', units, this.def.id);
    if (s.def.kind === 'window') ctx.track('takeaway', 1, this.def.id);
    if (s.def.kind === 'drive') ctx.track('drive', 1, this.def.id);
    if (s.def.kind === 'delivery') ctx.track('delivery', 1, this.def.id);
    if (s.def.model === 'pump') {
      ctx.track('fuel', 1, this.def.id);
      ctx.save.stats.fills++;
    } else if (s.def.kind === 'bay') {
      ctx.track('wash', 1, this.def.id);
      ctx.save.stats.washes++;
      if (this.active) ctx.particles.burst(who.x, 1.5, who.z, [0xffffff, 0xfff2b8, 0x9fd4f2], 14, 2.6, 0.1);
    }
    if (who.vip) { ctx.save.stats.vip++; ctx.track('vip', 1, this.def.id); }
    if (express) {
      ctx.save.stats.express++;
      ctx.track('express', 1, this.def.id);
      ctx.setFlag('@express');
      if (this.active) ctx.particles.burst(who.x, 1.4, who.z, [0xffc933, 0xffffff, 0x2b2d42], 12, 2.4, 0.1);
    }
    ctx.setFlag('@serve');

    if (who instanceof Customer && s.def.drops) this.dropBag(s, who);
    if (who instanceof Customer) {
      s.queue.shift();
      who.bill = gross;
      who.mood = 'happy';
      who.moodT = 1.2;
      const seat = s.def.dineIn && (s.def.needsSeat || Math.random() < (s.def.dineChance ?? ECON.customers.dineInChance)) ? this.freeSeat(s) : null;
      if (seat) {
        seat.seat.who = who;
        who.table = seat.table;
        who.seat = seat.seat;
        who.mealTray = !seat.table.def.model || seat.table.def.model === 'patio';
        who.faceAfter = seat.seat.rot;
        const { x, z } = seat.seat;
        if (seat.table.def.waitFor === 'flight') {
          who.state = 'security';
          who.slot = -1;
          who.faceAfter = Math.PI / 2;
          this.screeningLine.push(who);
        } else {
          who.state = 'seat';
          if (seat.table.def.model === 'patio') who.followPath([...this.nav.findPath(who.x, who.z, x, z + PATIO_AISLE), x, z]);
          else who.goTo(this.nav, x, z);
        }
      } else {
        // Wanted to eat in but every free table was dirty or taken.
        if (s.def.dineIn && this.tables.some((t) => this.stationOpen(t.def) && t.trash.count > 0 && this.serves(t, s))) {
          this.save.rating = Math.max(1, this.save.rating - ECON.rating.noSeatLoss);
        }
        const boutique = this.def.id === 'fashion' && units > 0;
        if (who.groceryBasket || boutique) {
          who.groceryBasket = false;
          who.stack.clear();
          v1.set(this.wx(s.def.x) - 0.08, 0.94, s.def.z + 0.65);
          const kind = boutique ? 'boutiquebag' : 'grocerybag';
          who.give('@' + kind, kind, v1);
          who.stack.animatePass(v1);
        }
        this.leave(who);
      }
    } else {
      s.cars.shift();
      who.state = 'exit';
      who.atSlot = false;
      this.setCarRoute(who, this.exitRoute(who));
    }
  }

  // ---- drive-through cars -------------------------------------------------

  private exitRoute(car: Car): number[] {
    if (this.lot?.access) {
      if (car.service.def.kind === 'delivery') return [car.x + 2.4, 4.9, car.x + 4.4, 6.3];
      // Round behind the building and back to the street on its other side.
      const x = this.x0 + this.def.shell.w + (this.def.shell.expand?.w ?? 0) + 2.8;
      return [car.x, -this.depth - 2.9, x, -this.depth - 2.9, x, 0.2];
    }
    // Scooters pull out of the kerb bay and carry on east along the road.
    if (car.service.def.kind === 'delivery') return [car.x + 2.5, ROAD.parkingEdge, car.x + 6, ROAD.eastbound, this.x0 + 46, ROAD.eastbound];
    // Washed cars leave by the back of the bay and turn east down the service road.
    if (car.service.def.kind === 'bay') return [car.x, -this.depth - 1.4, car.x + 2.6, DRIVE_EXIT_Z, this.x0 + 50, DRIVE_EXIT_Z];
    // Stay in the window lane until the rear axle is clear of the house plot.
    // setCarRoute rounds the turn into the westbound service road.
    return [car.x, DRIVE_EXIT_Z, this.x0 - 44, DRIVE_EXIT_Z];
  }

  // The service alley ends at the lake. Use the outer North Highway loop
  // until the straight section is outside every player's view.
  private continueHighwayExit(car: Car, side: number) {
    car.highwayReturn = true;
    const west = side < 0;
    const turn = west ? -48 : 219;
    const radius = 5.62;
    const joining = west && car.z === DRIVE_EXIT_Z;
    if (joining) {
      car.route.push(-47, DRIVE_EXIT_Z, -50, -18.4, -52, -20.6, -53.3, -23.6);
    } else car.route.push(turn, car.z);
    for (let j = joining ? 6 : 1; j <= 12; j++) {
      const a = Math.PI*j/12;
      car.route.push(turn + side*radius*Math.sin(a), -26.5 - side*radius*Math.cos(a));
    }
    car.route.push(west ? 210 : -44, west ? -32.12 : -20.88);
  }

  private setCarRoute(car: Car, pts: number[]) {
    // Round the corners once, as the route changes. Keep the exact final service slot.
    const path = [car.x, car.z, ...pts];
    const route: number[] = [];
    for (let i = 2; i < path.length - 2; i += 2) {
      const x = path[i], z = path[i + 1];
      const dx = x - path[i - 2], dz = z - path[i - 1];
      const ex = path[i + 2] - x, ez = path[i + 3] - z;
      const incoming = Math.hypot(dx, dz), outgoing = Math.hypot(ex, ez);
      if (Math.min(incoming, outgoing) < 0.05) continue;
      const radius = Math.min(1.6, incoming * 0.45, outgoing * 0.45);
      const ax = x - dx / incoming * radius, az = z - dz / incoming * radius;
      const bx = x + ex / outgoing * radius, bz = z + ez / outgoing * radius;
      route.push(ax, az, (ax + 2 * x + bx) / 4, (az + 2 * z + bz) / 4, bx, bz);
    }
    route.push(pts[pts.length - 2], pts[pts.length - 1]);
    car.route = route;
  }

  private standCar(car: Car) {
    if (this.lot?.access) this.lot.access.stand(car.mesh, car.x, car.z, car.rot);
    else placeRoadCar(car.mesh, car.x, car.z, car.rot);
  }
  /** Where vehicles stop. On a lot of its own a drive-through queues in its lane rather than at the kerb. */
  private carSlots(s: ServiceRT) {
    const slots = s.def.carSlots!;
    return this.lot && s.def.kind === 'drive' ? slots.map((p, i) => i === 2 ? [slots[1][0], slots[1][1] + 4.05, p[2]] as typeof p : p) : slots;
  }

  private routeToSlot(car: Pick<Car, 'z' | 'x'>, slot: number, s: ServiceRT): number[] {
    const [sx, sz] = this.carSlots(s)[slot];
    const tx = this.wx(sx);
    if (this.lot?.access) {
      // Turn in from the lane, which may lie at any distance on a curving street.
      if (s.def.kind === 'delivery') return car.z <= 5.6 ? [tx, sz] : [tx - 4.2, 6.1, tx - 1.8, sz, tx, sz];
      if (car.z < 2.2 || Math.abs(car.x - tx) < 0.6) return [tx, sz];
      const z = this.lot.access.lane(tx).z;
      return sz > 1 ? [tx - 1.6, z - 0.5, tx, sz] : [tx - 1.6, z - 0.5, tx, 1.6, tx, sz];
    }
    if (s.def.kind === 'delivery') {
      if (car.z <= 5.6) return [tx, sz];
      return [tx - 4.5, ROAD.eastbound, tx - 2, sz, tx, sz];
    }
    if (s.def.kind === 'bay') return car.z > 3.2 ? [tx - 5, ROAD.eastbound, tx - 1.2, 5.4, tx, 2.6, tx, sz] : [tx, sz];
    if (car.z > 3.2) {
      if (slot === 2) return [tx - 5, ROAD.eastbound, tx - 1.8, sz, tx, sz];
      const lane = this.x0 - 2.8;
      return [lane - 5, ROAD.eastbound, lane - 1.2, 5.4, lane, 2.6, tx, sz];
    }
    return [tx, sz];
  }

  private updateCars(dt: number) {
    const pl = this.ctx.player;
    for (let i = this.cars.length - 1; i >= 0; i--) {
      const car = this.cars[i];
      const s = car.service;
      car.age += dt;
      while (car.fuelFlow?.length && car.fuelFlow[0].readyAt <= car.age) car.fuelFlow.shift()!.line.got++;
      if (car.state !== 'exit') {
        const idx = s.cars.indexOf(car);
        if (idx !== car.slot) {
          car.slot = idx;
          car.atSlot = false;
          car.state = 'drive';
          const approach = this.routeToSlot(car, idx, s);
          while (approach.length > 2 && approach[0] < car.x - 0.15) approach.splice(0, 2);
          this.setCarRoute(car, approach);
        }
      }
      const access = this.lot?.access;
      if (car.merging && access) {
        // Wait at the pavement for a gap, then pull out to the left.
        const x = car.x + (s.def.kind === 'delivery' ? 5.5 : 6);
        if (!car.route.length) {
          const a = access.lane(x - 2.4), b = access.lane(x), out = s.def.kind === 'delivery' ? [a.x, a.z, b.x, b.z] : [car.x + 0.5, a.z - 1.9, a.x, a.z, b.x, b.z];
          if (access.claim(car.mesh, car.kind, car.x, car.z, car.rot, out, dt)) { this.setCarRoute(car, out); car.from = { x: car.x, z: car.z, rot: car.rot }; car.stall = 0; }
        } else if (car.from) {
          // Half out, and whoever stands in front is waiting for it: neither would ever move. It lets the road go,
          // backs up to the pavement and waits its turn again, or is gone already if nobody is there to see.
          car.stall = car.backing || Math.abs(car.v) > 0.05 ? 0 : car.stall + dt;
          if (car.stall > 20) {
            access.release(car.mesh); car.stall = 0;
            if (access.unseen(car.x, car.z)) car.dead = true; else car.backing = true;
          }
        }
      }
      // Lanes join behind the building. A car stops short of the bend until its place in the row is clear, and
      // once round the bend it never waits for one that has not set off.
      let after = false;
      if (access && car.state === 'exit' && s.def.kind !== 'delivery' && !car.merging && !car.rounding && car.route.length > 2) {
        const row = Math.min(...car.route.filter((_, k) => k % 2)), near = car.z - row;
        if (near < 4.1) {
          if (this.cars.some(o => o !== car && !o.rounding && o.held > car.held) || this.cars.some(o => o !== car && o.rounding && !o.merging && o.x > car.x - 6.5 && o.x < car.x + 4.2 && o.z < row + 4.1)) { after = true; car.held += dt; }
          else { car.rounding = true; car.held = 0; }
        }
      }
      // Along a loading yard, let whoever is turning in off the road come past before setting off across their way.
      if (access && car.state === 'exit' && s.def.kind === 'delivery' && !car.merging && car.z < 4.8
        && this.cars.some(o => o !== car && o.state === 'drive' && o.z > 5.6 && o.x > car.x - 6 && o.x < car.x + 8)) after = true;
      // Half out of the bay with somebody beside it who waits for it too: back in, and out again once they have gone.
      if (!access && car.pulled && car.from) {
        if (!car.backing && car.stuck > 4 && car.z < 6.2) { car.backing = true; car.stuck = 0; }
      }
      // follow route
      let target = 0;
      if (after) car.v = 0;
      else if (car.backing && car.from) {
        const { from } = car, dx = from.x - car.x, dz = from.z - car.z, d = Math.hypot(dx, dz), step = Math.min(d, 1.3 * dt), k = d > 1e-6 ? step / d : 1;
        const x = car.x + dx * k, z = car.z + dz * k, rot = car.rot + Math.atan2(Math.sin(from.rot - car.rot), Math.cos(from.rot - car.rot)) * k;
        // Looking the other way, so that what counts is whatever is behind it.
        if (d < 0.02) { car.x = from.x; car.z = from.z; car.rot = from.rot; car.backing = false; car.from = undefined; car.v = 0; car.route = []; if (!access) { car.pulled = false; this.setCarRoute(car, this.exitRoute(car)); } }
        else if (this.ctx.vehicleBlocked(car.mesh, x, z, rot + Math.PI)) { car.v = 0; if ((car.held += dt) > 8) { car.held = 0; car.backing = false; } }
        else { car.x = x; car.z = z; car.rot = rot; car.v = 0; car.held = 0; }
      }
      else if (car.route.length >= 2) {
        const tx = car.route[0];
        const tz = car.route[1];
        const dx = tx - car.x;
        const dz = tz - car.z;
        const d = Math.hypot(dx, dz);
        const last = car.route.length === 2;
        target = last && car.state !== 'exit' ? Math.min(6.5, 1 + d * 2.2) : 6.5;
        if (access && car.merging) target = Math.min(target, access.pace(car.kind, car.x, car.z, car.rot));
        // Brake for the player crossing in front.
        const ax = car.x + Math.sin(car.rot) * 2.4;
        const az = car.z + Math.cos(car.rot) * 2.4;
        const crossing = (p: Player) => !p.unavailable && Math.hypot(p.x - ax, p.z - az) < 1.7;
        if (crossing(pl) || this.ctx.friends?.().some(crossing)) target = 0;
        car.v += (target - car.v) * Math.min(1, dt * 4);
        // Wait in the service lane, clear of the swept path of westbound cars.
        // Once committed, follow the bend without repeatedly yielding mid-turn.
        const merging = car.state==='exit' && car.x===-47 && car.z===DRIVE_EXIT_Z && tx===-50;
        if(merging){
          for(let x=-49;x<=-34;x+=3){
            if(this.ctx.vehicleBlocked(car.mesh,x,-20.88,-Math.PI/2,true)){
              target=car.v=0;
              break;
            }
          }
        }
        // A delivery leaves the kerb only when nobody is beside it or coming up behind in the lane. Those who stand still there wait for it, so after a while it goes.
        if (!access && car.state === 'exit' && s.def.kind === 'delivery' && !car.pulled) {
          let clear = car.z > 5 || car.stuck > 5;
          if (!clear) { clear = true; for (let x = car.x - 11; x <= car.x + 8 && clear; x += 3.8) clear = !this.ctx.vehicleBlocked(car.mesh, x, ROAD.eastbound, Math.PI / 2, true, 0.25); }
          if (clear) { car.pulled = true; car.stuck = 0; car.from = { x: car.x, z: car.z, rot: car.rot }; } else { target = car.v = 0; car.stuck += dt; }
        }
        const stepLen = car.v * dt;
        const snap = d <= stepLen || (target>0 && d<=.12);
        const fraction = snap ? 1 : stepLen/Math.max(d,1e-8);
        const diff = Math.atan2(Math.sin(Math.atan2(dx,dz)-car.rot),Math.cos(Math.atan2(dx,dz)-car.rot));
        const nextRot = snap || stepLen===0 ? car.rot : car.rot + diff * Math.min(1,dt*5);
        const clearance = Math.min(1,(stepLen+(car.v<.1?.68:.34))/Math.max(d,1e-8));
        // Two that have waited side by side for long squeeze past each other, mirrors in.
        const slim = !access && car.stuck > 9 ? 0.35 : 0;
        if (this.ctx.vehicleBlocked(car.mesh,car.x+dx*clearance,car.z+dz*clearance,nextRot,false,slim) ||
            this.ctx.vehicleBlocked(car.mesh,car.x+dx*fraction,car.z+dz*fraction,nextRot,false,slim)) {
          target = car.v = 0; car.stuck += dt;
        } else if (snap) {
          car.x = tx;
          car.z = tz;
          car.route.splice(0, 2);
          if (car.route.length === 0) {
            if (access && car.state === 'exit') {
              if (!car.merging) { car.merging = true; car.v = Math.min(car.v, 1.5); }
              else { car.dead = true; car.joined = true; }
            } else if (car.state === 'exit') {
              const side = Math.sin(car.rot) >= 0 ? 1 : -1;
              const end = this.ctx.trafficEntry(car.x,side);
              if (end === car.x) car.dead = true;
              else if (s.def.kind === 'drive') this.continueHighwayExit(car, side);
              else car.route.push(end + side*8, car.z);
            }
            else { car.atSlot = true; car.state = 'wait'; car.v = 0; }
          }
        } else {
          car.x += (dx / d) * stepLen;
          car.z += (dz / d) * stepLen;
          car.rot = nextRot;
          if (car.v > 1) car.stuck = Math.max(0, car.stuck - dt * 3);
        }
      }
      // Retire a returning visitor on the straight once outside every camera.
      // Keeping it until the far end of the highway adds an unnecessary queue.
      if(car.highwayReturn && car.route.length===2 && this.ctx.trafficEntry(car.x,1)===car.x)car.dead=true;
      if (s.def.kind === 'drive') {
        const turning = car.state !== 'exit' && car.x > this.x0 - 21 && car.z > 2.35;
        car.indicator = turning && car.age % 0.8 < 0.4;
        const slowing = car.atSlot || target < car.v - 0.08 || (target === 0 && car.route.length > 0);
        car.brakes = THREE.MathUtils.damp(car.brakes, slowing ? 1 : 0, slowing ? 13 : 6, dt);
        setCarSignals(car.mesh, car.indicator, car.brakes);
        if(car.mesh.userData.glassSlope!==undefined)sweepGlass(car.mesh,this.ctx.raining(),car.age);
      }
      this.standCar(car);
      if (car.loader) showPickup(car.mesh, car.cargo, car.loading);
      if (car.dead) {
        car.mesh.removeFromParent();
        access?.release(car.mesh);
        if (car.joined) access!.join(car.mesh, car.kind, car.x, car.z, car.rot, car.v, car.rider ?? undefined);
        this.cars.splice(i, 1);
      }
    }
  }

  /** Whoever has called here on wheels. */
  get callers(): readonly { mesh: THREE.Mesh; v: number; rider: Look | null }[] { return this.cars; }
  /** The player has taken a customer's vehicle: their order goes with it. */
  release(mesh: THREE.Mesh) {
    const i = this.cars.findIndex(c => c.mesh === mesh); if (i < 0) return;
    const [car] = this.cars.splice(i, 1), at = car.service.cars.indexOf(car); if (at >= 0) car.service.cars.splice(at, 1);
    mesh.removeFromParent(); this.lot?.access?.release(mesh);
  }

  // ---- player interaction -------------------------------------------------

  /** With nobody in charge the takings are put away and machines set right by themselves. */
  tidy() {
    for (const s of this.services) if (s.cash.amount > 0) s.cash.set(0);
    for (const t of this.tables) if (t.tip.amount > 0) t.tip.set(0);
    for (const p of this.producers) if (p.jammed) { this.fixMachine(p, false); if (p.claimed) { p.claimed.machine = null; p.claimed.state = 'idle'; p.claimed = null; } }
  }
  /** What a visitor standing here could ask for at the counter. */
  counterAt(at: { x: number; z: number }) {
    for (const { def } of this.services) {
      if ((def.kind !== 'counter' && def.kind !== 'window') || !this.stationOpen(def)) continue;
      const { start, step } = def.queue;
      if (![0, 1].some(i => { const q = this.toWorld({ x: this.wx(start[0] + step[0] * i), z: start[1] + step[1] * i }); return Math.hypot(q.x - at.x, q.z - at.z) < 1.5; })) continue;
      const ids = new Set([...def.menu.map(m => m.product), ...(def.browse ?? []).map(b => this.shelves.find(s => s.def.id === b.shelf)?.def.product)]);
      const goods = this.def.products.filter(p => ids.has(p.id)); if (goods.length) return { goods, at: this.toWorld({ x: this.wx(def.stock[0]), z: def.stock[1] }) };
    }
    return undefined;
  }

  private playerInteract(dt: number, pl: Player) {
    if (pl.unavailable || this.ctx.visiting) return;
    const ctx = this.ctx;
    const save = ctx.save;
    pl.transferTimer -= dt;

    // cash collection
    const collect = (c: CashPile, station: string, tip: boolean) => {
      if (c.amount <= 0 || pl.transferTimer > 0) return false;
      pl.transferTimer = 0.035;
      c.pile.topPos(v1);
      const chunk = c.takeChunk();
      const from = v1.clone();
      const bank = () => ctx.addCash(chunk, pl.x, pl.z, pl !== ctx.player);
      if (ctx.friends) {
        bank(); // Bank before a room checkpoint can capture this pile.
        ctx.onCashPickup?.(pl, this.def.id, station, chunk, c.amount);
      }
      ctx.flights.launch('cash', from, () => v2.set(pl.x, 1.1, pl.z), ctx.friends ? null : bank, 0.2, 0.9);
      ctx.setFlag('@cash');
      if (tip && c.amount <= 0) ctx.track('tips', 1, this.def.id);
      return true;
    };
    for (const s of this.services) {
      if (!this.stationOpen(s.def)) continue;
      if (Math.hypot(pl.x - s.cash.x, pl.z - s.cash.z) < 1.15 && collect(s.cash, s.def.id, false)) return;
    }
    for (const p of this.producers) {
      if (!p.jammed || !this.stationOpen(p.def)) continue;
      if (!inZone(pl, p.zone)) { if (!inZone(ctx.player, p.zone) && !ctx.friends?.().some(friend => inZone(friend, p.zone))) p.fixT = 0; continue; }
      p.fixT += dt;
      if (this.active && Math.random() < dt * 12) ctx.particles.burst(this.wx(p.def.x) + rand(-0.4, 0.4), 1.0, p.def.z + 0.4, [0xffc23d, 0xffffff], 2, 1.4, 0.05);
      if (p.fixT >= ECON.jam.fixSeconds) { this.fixMachine(p, true); if (p.claimed) { p.claimed.machine = null; p.claimed.state = 'idle'; p.claimed = null; } }
    }
    for (const t of this.tables) {
      if (!this.stationOpen(t.def) || !inZone(pl, t.zone)) continue;
      if (collect(t.tip, t.def.id, true)) { if (t.def.unit) ctx.setFlag('@rent'); return; }
      if (t.trash.count > 0 && t.seats.every((s) => !s.who || s.who.state !== 'eat')) {
        t.cleanT += dt;
        if (t.cleanT > 0.45) this.cleanTable(t, true);
      }
    }
    if (pl.transferTimer > 0) return;

    const cap = pl.capacity(save.playerUp.playerCarry ?? 0);
    // drop goods where they are accepted
    for (const sink of this.sinks) {
      if (!this.isOpenId(sink.station)) continue;
      if (pl.stack.countOf(sink.product) === 0 || this.freeSpace(sink) <= 0) continue;
      if (!sink.zones.some((zn) => inZone(pl, zn))) continue;
      if (this.dropInto(pl, sink)) {
        pl.transferTimer = TRANSFER;
        ctx.audio.drop(pl.stack.count);
        ctx.audio.haptic(6);
        save.stats.carried++;
        ctx.track('carry', 1, this.def.id);
        if (sink.isService) ctx.setFlag('@stock');
        ctx.setFlag('@' + sink.product);
        return;
      }
    }
    // pick goods up
    if (pl.stack.count >= cap) return;
    for (const src of this.sources) {
      if (!this.isOpenId(src.station) || src.pile.count <= 0 || !inZone(pl, src.zone)) continue;
      // Skip ingredients nothing can accept yet.
      if (!this.sinks.some((s) => s.product === src.product && this.isOpenId(s.station))) continue;
      src.pile.topPos(v1);
      src.pile.take();
      pl.give(src.product, src.kind, v1);
      pl.transferTimer = TRANSFER;
      ctx.audio.pop(pl.stack.count);
      ctx.audio.haptic(8);
      ctx.setFlag('@carry');
      return;
    }
  }

  // ---- economy ------------------------------------------------------------

  dailyCosts(): number {
    let wages = this.def.rent;
    for (const e of this.staff) {
      const st = this.save.staff[e.def.id];
      wages += e.def.wage * (1 + (st?.lvl ?? 0) * ECON.staff.wagePerLevel);
    }
    return wages;
  }

  /** Estimated profit per second if the business ran itself (used for away and offline income). */
  estimateProfit(): number {
    if (!this.owned) return 0;
    const r = ECON.rating;
    const sh = this.def.shows;
    // Showtimes average out over a cycle.
    const shows = sh ? (sh.doors * sh.boost + (sh.every - sh.doors) * sh.lull) / sh.every : 1;
    const traffic = this.trafficMult * (r.trafficBase + r.trafficPerStar * this.save.rating) * shows * this.unitDraw();
    // Shoppers sent on to a shop unit each pay its rent, as many as the units have room for.
    const visitors: { rate: number; products: string[] }[] = [];
    const production = new Map<string, number>();
    const hauled = new Set(this.staff.flatMap(e => (e.def.routes ?? []).map(route => route.product)));
    const clerkProducts = new Set(this.services.filter(s => s.server?.window && this.stationOpen(s.def))
      .flatMap(s => s.def.menu.map(line => line.product)));
    const mechanics = this.staff.some((e) => e.def.role === 'mechanic');
    for (const p of this.producers) {
      if (!this.stationOpen(p.def) || p.def.model === 'crates') continue;
      if (!hauled.has(p.def.product) && !clerkProducts.has(p.def.product)) continue;
      if (p.def.input && !hauled.has(p.def.input.product) && !this.beltInto(p)) continue;
      // A machine that jams loses the time it stands idle waiting to be fixed.
      const down = p.def.jamEvery ? (mechanics ? ECON.jam.mechanicDowntime : ECON.jam.unattendedDowntime) / p.def.jamEvery : 0;
      production.set(p.def.product, (production.get(p.def.product) ?? 0) + (p.def.batch ?? 1) / (p.def.time * this.prodTimeMult + down));
    }
    const demand = new Map<string, { units: number; value: number }>();
    // Seats are shared by every desk that needs them.
    let seatRoom = this.seatTurnover();
    const flyers: { rate: number; products: string[] }[] = [];
    for (const s of this.services) {
      if (!this.stationOpen(s.def) || !s.server) continue;
      let perSec = (1 / s.def.interval) * traffic;
      if (s.def.needsSeat) { perSec = Math.min(perSec, seatRoom); seatRoom -= perSec; }
      if (this.def.departures && s.def.needsSeat) flyers.push({ rate: perSec, products: s.def.menu.filter((m) => m.every).map((m) => m.product) });
      if (s.def.dineIn && this.tables.some((t) => t.def.unit && this.stationOpen(t.def) && this.serves(t, s))) {
        const products = [...s.def.menu.map((m) => m.product), ...(s.def.browse ?? []).map((br) => this.shelves.find((x) => x.def.id === br.shelf)?.def.product ?? '')];
        visitors.push({ rate: perSec * (s.def.dineChance ?? ECON.customers.dineInChance), products });
      }
      const avg = (s.def.orderMin + s.def.orderMax) / 2;
      const total = s.def.menu.reduce((a, m) => a + (m.every ? 0 : m.weight), 0);
      const ex = s.def.express;
      const bonus = ex ? 1 + ex.chance * (ex.bonus - 1) * ECON.expressOnTime : 1;
      for (const m of s.def.menu) {
        if (!s.server.window && !hauled.has(m.product)) continue;
        const units = m.every ? perSec : perSec * avg * (m.weight / total);
        const d = demand.get(m.product) ?? { units: 0, value: 0 };
        d.units += units;
        d.value += units * (this.priceOf(m.product, s.def) * bonus - this.costOf(m.product));
        demand.set(m.product, d);
      }
      // A shopper visits one shelf per product, however many shelves carry it.
      const pass = new Map<string, { miss: number; max: number }>();
      for (const br of s.def.browse ?? []) {
        const shelf = this.shelves.find((x) => x.def.id === br.shelf);
        if (!shelf || !this.stationOpen(shelf.def)) continue;
        const seen = pass.get(shelf.def.product) ?? { miss: 1, max: br.max };
        seen.miss *= 1 - this.browseChance(br, shelf.def.product);
        pass.set(shelf.def.product, seen);
      }
      for (const [product, seen] of pass) {
        if (!hauled.has(product)) continue;
        const units = perSec * (1 - seen.miss) * (1 + seen.max) / 2;
        const d = demand.get(product) ?? { units: 0, value: 0 };
        d.units += units;
        d.value += units * (this.priceOf(product, s.def) - this.costOf(product));
        demand.set(product, d);
      }
    }
    let profit = 0;
    for (const [product, d] of demand) {
      const made = production.get(product) ?? 0;
      if (d.units <= 0) continue;
      profit += d.value * Math.min(1, made / d.units);
    }
    // Only shoppers who found something to buy get as far as a unit.
    let visits = 0;
    for (const v of visitors) {
      let want = 0;
      let got = 0;
      for (const [product, d] of demand) {
        if (!v.products.includes(product)) continue;
        want += d.units;
        got += Math.min(d.units, production.get(product) ?? 0);
      }
      if (want > 0) visits += v.rate * (got / want);
    }
    const units = this.tables.filter((t) => t.def.unit && this.stationOpen(t.def));
    if (units.length > 0 && visits > 0) {
      let room = 0;
      let rent = 0;
      for (const t of units) {
        const stay = t.def.stay ?? ECON.customers.eatSeconds;
        room += t.seats.length / ((stay[0] + stay[1]) / 2 + ECON.customers.unitWalk);
        rent += this.rentOf(t);
      }
      profit += Math.min(visits, room) * (rent / units.length);
    }
    // Passengers who got a boarding pass fly, and pay the fare: half of it without their suitcase.
    if (flyers.length > 0) {
      const loaded = this.staff.some((e) => e.def.role === 'hauler' && e.def.routes!.some((rt) => rt.product === this.def.departures!.hold || rt.to.includes(this.def.departures!.hold)));
      let pax = 0;
      for (const f of flyers) {
        let fill = 1;
        for (const product of f.products) {
          const d = demand.get(product);
          if (d && d.units > 0) fill = Math.min(fill, (production.get(product) ?? 0) / d.units);
        }
        pax += f.rate * Math.min(1, fill);
      }
      profit += pax * this.fareOf() * (loaded ? 1 : 0.5);
    }
    profit += (this.members * this.memberFee()) / ECON.day.length;
    profit -= this.dailyCosts() / ECON.day.length;
    return Math.max(0, profit);
  }

  /** Guests per second the open rooms can take: each is slept in, then cleaned, then walked to. */
  private seatTurnover(): number {
    const dep = this.def.departures;
    if (dep) {
      // Every seat at the gate takes one passenger per flight.
      let seats = 0;
      for (const t of this.tables) if (t.def.waitFor && this.stationOpen(t.def)) seats += t.seats.length;
      return seats / dep.every;
    }
    const cleaners = this.staff.filter((e) => e.def.role === 'cleaner').length;
    if (cleaners === 0) return 0;
    let perSec = 0;
    for (const t of this.tables) {
      if (!this.stationOpen(t.def)) continue;
      const stay = t.def.stay ?? ECON.customers.eatSeconds;
      perSec += t.seats.length / ((stay[0] + stay[1]) / 2 + ECON.customers.roomTurnaround);
    }
    return perSec;
  }

  staffInfo(id: string) {
    const e = this.staff.find((x) => x.def.id === id);
    if (!e) return null;
    const st = this.save.staff[id];
    const stats = this.staffStats(e);
    const rank = Math.min(ECON.staff.maxRank, Math.floor(st.xp / ECON.staff.xpRank));
    return {
      level: st.lvl, xp: st.xp, rank, speed: stats.speed, carry: stats.carry, work: stats.work,
      wage: e.def.wage * (1 + st.lvl * ECON.staff.wagePerLevel),
      trainCost: Math.round(e.def.wage * ECON.staff.trainCostMult * Math.pow(ECON.staff.trainGrowth, st.lvl)),
    };
  }

  trainStaff(id: string) {
    const st = this.save.staff[id];
    if (!st) return;
    st.lvl++;
    const e = this.staff.find((x) => x.def.id === id);
    if (e) { e.hop = 1; this.confetti(e.x, 1.6, e.z); }
  }

  // ---- lifecycle ----------------------------------------------------------

  hasTrafficInView() {
    return this.cars.some(car => this.ctx.trafficEntry(car.x,1) !== car.x);
  }

  setActive(on: boolean) {
    this.active = on;
  }

  /** A shop that stops being live is emptied, and its staff go back to their posts. */
  setLive(on: boolean) {
    if (this.live === on) return;
    this.live = on;
    this.flightT = -1;
    this.arrivalElapsed = 0;
    if (on) {
      for (const s of this.services) {
        for (const age of s.awayAges) this.admitVisitor(s, age);
        s.awayAges.length = 0;
      }
    } else {
      for (const s of this.services) {
        // Retain demand across the boundary, including people still walking to a shelf.
        const count = vehicular(s.def) ? s.cars.length : s.queue.length + s.expected;
        s.awayAges = Array.from({length: count}, (_, i) => Math.max(1, 10 - i));
      }
      for (const c of this.customers) { c.dead = true; c.stack.clear(); if (c.seat) c.seat.who = null; }
      this.customers = [];
      this.screeningLine.length = 0;
      for (const car of this.cars) car.mesh.removeFromParent();
      this.cars = [];
      for (const s of this.services) { s.queue = []; s.cars = []; s.expected = 0; s.coming = 0; }
      for (const t of this.tables) { t.claimed = null; for (const seat of t.seats) seat.who = null; }
      for (const p of this.producers) { p.claimed = null; p.fixT = 0; }
      for (const e of this.staff) {
        e.machine = null;
        if (e.rig) e.rig.visible = false;
        if (e.window && e.sink && e.stack.count) {
          e.sink.pile.carriedIn -= e.stack.count;
          e.sink.pile.add(e.stack.count);
        }
        e.src = e.sink = null;
        e.stack.clear();
        e.wiping = false;
        e.stop();
        e.x = this.wx(e.def.home[0]);
        e.z = e.def.home[1];
        e.state = 'idle';
        e.atPost = true;
        e.table = null;
        e.cash = null;
      }
    }
  }

  animateProps(dt: number) {
    for (let i = this.pops.length - 1; i >= 0; i--) {
      const p = this.pops[i];
      p.t += dt * 2.6;
      const k = Math.min(1, p.t);
      const strength = (p.obj.userData.popStrength as number) ?? 1;
      // Small props spring up from nothing (ease-out-back); whole buildings just pulse.
      const back = 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);
      const e = strength >= 1 ? Math.max(0.05, back) : 1 + Math.sin(k * Math.PI) * 0.06 * strength;
      p.obj.scale.setScalar(k >= 1 ? 1 : e);
      if (k >= 1) this.pops.splice(i, 1);
    }
  }

  update(dt: number, time: number) {
    this.tickPlaced?.(dt);
    this.claw?.update(dt);
    this.animateProps(dt);
    this.updatePads(dt, time);
    if (!this.owned) return;
    // Branches in other towns pay in whether or not the player is standing in this shop.
    const branches = this.ctx.save.branches[this.def.id] ?? 0;
    if (branches > 0 && this.hasManager) {
      this.branchAcc += this.estimateProfit() * ECON.franchise.share * branches * dt;
      if (this.branchAcc >= 1) {
        const whole = Math.floor(this.branchAcc);
        this.branchAcc -= whole;
        this.save.stats.revenue += whole;
        this.save.stats.dayRevenue += whole;
        this.ctx.addCash(whole, 0, 0, true);
      }
    }
    if (!this.live) {
      this.estT -= dt;
      if (this.estT <= 0) { this.estT = 1; this.estCache = this.estimateProfit(); }
      this.updateAwayVisitors(dt);
      if (this.hasManager) {
        this.passiveAcc += this.estCache * this.ctx.awayEfficiency(this.def) * dt;
        if (this.passiveAcc >= 1) {
          const whole = Math.floor(this.passiveAcc);
          this.passiveAcc -= whole;
          this.save.stats.revenue += whole;
          this.save.stats.dayRevenue += whole;
          this.ctx.addCash(whole, 0, 0, true);
        }
      } else this.fillTill(this.estCache, dt);
      return;
    }
    this.estT = 0;
    if (this.def.shows && this.owned) {
      const open = this.showCountdown() === 0;
      if (open && !this.doorsOpen) this.ctx.toast(`Doors are open at ${this.def.name}: here comes the crowd`, 'gold');
      this.doorsOpen = open;
    }
    if (this.def.departures && this.owned) {
      const t = this.flightPhase();
      if (this.flightT >= 0 && t < this.flightT) this.depart();
      this.flightT = t;
    }
    const daily = this.dailyCosts();
    this.save.accrued = Math.min(daily * ECON.costs.accrualCapDays, this.save.accrued + (daily / ECON.day.length) * dt);
    this.updateProducers(dt);
    this.updateShelves(dt);
    this.spawnCustomers(dt);
    this.updateCustomers(dt);
    this.updateServices(dt);
    this.updateCars(dt);
    this.updateStaff(dt);
    this.playerInteract(dt, this.ctx.player);
    for (const friend of this.ctx.friends?.() ?? []) this.playerInteract(dt, friend);
  }

  /**
   * A shop without a manager keeps going on its staff while the player is elsewhere, more
   * slowly, and the takings wait in the till until the player comes back to collect them.
   */
  private fillTill(est: number, dt: number) {
    const a = ECON.automation;
    if (est <= 0) return;
    this.tillAcc += est * a.unattended * dt;
    if (this.tillAcc < 1) return;
    const whole = Math.floor(this.tillAcc);
    this.tillAcc -= whole;
    const till = this.services.find((s) => this.stationOpen(s.def) && s.server);
    if (!till || this.uncollected() >= est * a.unattended * a.unattendedCap) return;
    till.cash.add(whole);
    this.save.stats.revenue += whole;
    this.save.stats.dayRevenue += whole;
  }

  get waitingCustomers() {
    return this.services.reduce((sum, s) => sum + (this.live ? s.queue.length + s.expected + s.cars.length : s.awayAges.length), 0);
  }

  /** What an unmanaged shop's staff take while the player is elsewhere, in $/s (0 with a manager). */
  unattendedRate(): number {
    return this.owned && !this.hasManager ? this.estimateProfit() * ECON.automation.unattended : 0;
  }

  /** How busy nearby equipment is (drives the sizzle sound). */
  equipmentNoise(): number {
    const pl = this.ctx.player;
    let level = 0;
    for (const p of this.producers) {
      if (!p.working || quiet(p.def)) continue;
      const d = Math.hypot(pl.x - this.wx(p.def.x), pl.z - p.def.z);
      level = Math.max(level, Math.max(0, 1 - d / 9));
    }
    return level;
  }

  /** What somebody who works here does with their hands just now, on the thing itself. */
  private employ(e: Employee) {
    const d = e.def, home = e.arrived && Math.hypot(e.x - this.wx(d.home[0]), e.z - d.home[1]) < .2, s = d.role === 'server' ? e.window ?? this.services.find(q => q.server === e) : undefined;
    e.deed = undefined; e.deedAt = undefined;
    if (d.role === 'hauler') e.faceAfter = e.work && home && e.state === 'idle' ? e.work.face : null;
    if (e.rig || e.stack.count || !e.arrived || e.reachTime > 0) return;
    const at = (deed: DeedName, x: number, y: number, z: number) => { e.deed = deed; e.deedAt = reachOf(e.look, e.x, e.z, e.rot, [x, y, z], e.deedAt0); };
    const turn = (t: Turn) => { if (t) { if (t.at) at(t.deed, this.wx(t.at[0]), t.at[1], t.at[2]); else e.deed = t.deed; } };
    if (e.state === 'clean' && e.table) {
      const dx = e.table.x - e.x, dz = e.table.z - e.z, l = Math.hypot(dx, dz) || 1, k = Math.min(.58, Math.max(.42, l - .12)) / l;
      at('polish', e.x + dx * k, .80, e.z + dz * k); return;
    }
    if (e.state === 'fix') { e.deed = 'fix'; return; }
    if (!home || e.state !== 'idle') return;
    if (s) {
      const c = s.queue[0], car = s.cars[0], q = s.def, open = this.stationOpen(q); if (!open) return;
      if (q.kind === 'bay') {
        if (!car?.atSlot || car.slot !== 0) { turn(turnNow(WAITING, e.look)); return; }
        const pump = !s.wash && !s.roomWash; e.deed = pump ? 'fuel' : 'scrub'; return;
      }
      const busy = c?.arrived && c.slot === 0 || car?.atSlot && car.slot === 0;
      if (q.kind !== 'counter') { turn(busy ? { deed: 'note' } : turnNow(WAITING, e.look)); return; }
      const till = q.model === 'till', x = this.wx(q.x);
      if (busy) { if (till) at('till', x + .36, 1.05, q.z + .30); else at('till', x + 1.07, 1.15, q.z - .07); return; }
      const t = turnNow(COUNTER, e.look);
      if (t?.deed === 'polish') { if (till) at('polish', x + .34, .93, q.z + .26); else at('polish', x + 1.02, 1.01, q.z - .34); } else turn(t);
      return;
    }
    if (e.work) { if (this.stationOpen(e.work.station)) turn(turnNow(e.work.turns, e.look)); else turn(turnNow(WAITING, e.look)); return; }
    turn(turnNow(WAITING, e.look));
  }

  /** The same for a customer: looking through a rack, waiting with a phone, eating what they bought. */
  private occupy(c: Customer) {
    c.deed = undefined; c.deedAt = undefined; c.inHand = 0;
    if (!c.arrived || c.reachTime > 0) return;
    if (c.state === 'eat') {
      const model = c.table?.def.model;
      if (model === 'cabinet') { c.deed = 'play'; return; }
      const top = c.stack.items[c.stack.count - 1], bite = top && TASTE[top.kind];
      if (c.sitting && !c.curling && bite) { c.deed = bite.deed; c.inHand = bite.whole ? 1 : 0; }
      return;
    }
    if (c.stack.count) return;
    if (c.state === 'browse') c.deed = 'browse';
    else if (c.state === 'queue') { const t = turnNow(QUEUEING, c.look, 17); if (t) c.deed = t.deed; }
  }

  /** Somebody is walking close in front, the same way or across: this one lets them go first. */
  private behind(c: Customer) {
    const s = Math.sin(c.rot), k = Math.cos(c.rot);
    for (const o of this.customers) {
      if (o === c || o.arrived) continue;
      const dx = o.x - c.x, dz = o.z - c.z, d = dx * dx + dz * dz; if (d > 0.72) continue;
      const on = dx * s + dz * k, along = Math.sin(o.rot) * s + Math.cos(o.rot) * k; if (along < -0.3) continue;
      // Level with each other: the one who came in later waits, so that it is never both.
      if (Math.abs(on) < 0.12 || along < 0.5 ? this.customers.indexOf(o) < this.customers.indexOf(c) : on > 0) return true;
    }
    return false;
  }

  draw(dt: number) {
    const { chars, bubbles } = this.ctx;
    for (const e of this.staff) { if (this.fit) this.employ(e); e.draw(chars, dt, this.owned); }
    for (const t of this.tables) {
      if (!t.def.unit || !this.stationOpen(t.def)) continue;
      let look = this.keepers.get(t.def.id);
      if (!look) {
        look = staffLook({ shirt: t.def.unit.color, pants: 0x22262e, hat: 'none' }, t.def.id.length * 7 + t.def.unit.rent % 13);
        this.keepers.set(t.def.id, look);
      }
      STANDING.phase = performance.now() / 400 + t.x;
      STANDING.deed = minding(look);
      chars.draw(t.x - 0.3, 0, t.z - 1.0, 0, look, STANDING);
    }
    if (!this.live) return;
    for (const c of this.customers) {
      c.umbrella=this.ctx.raining() && c.z>.94 && !c.sitting && !c.stack.count;
      if (this.fit) this.occupy(c);
      c.draw(chars, dt);
      const front = c.state === 'queue' && c.slot === 0 && c.arrived;
      if (c.lying) { bubbles.draw(c.x + 0.5, 1.75, c.z - 1.3, 'zzz', 0, false, 0.62 + Math.sin(c.phase * 0.5) * 0.04); continue; }
      if (c.mood === 'angry') bubbles.draw(c.x, 2.45, c.z, 'angry', 0);
      else if (front && c.remaining > 0) {
        // Keep the space over the counter clear while the player watches the pass.
        if (c.service.server?.atPost && c.order.some(o => o.sent > o.got)) continue;
        const line = c.order.find((o) => o.got < o.need)!;
        const urgent = c.patience < 12 ? 1 + Math.sin(c.phase * 3) * 0.06 : 1;
        bubbles.draw(c.x, 2.5, c.z, this.products.get(line.product)!.item, line.need - line.got, c.vip, urgent);
      } else if (c.mood === 'happy' && c.state !== 'queue') bubbles.draw(c.x, 2.4, c.z, 'happy', 0, false, 0.75);
    }
    const trend = this.shell?.fashionDisplay ? null : this.trending;
    for (const sh of this.shelves) {
      if (sh.warn) bubbles.draw(this.wx(sh.def.x), 2.35, sh.def.z, 'stale', 0, false, 0.7);
      else if (trend && sh.def.product === trend && this.stationOpen(sh.def)) bubbles.draw(this.wx(sh.def.x), 2.7, sh.def.z, 'trend', 0, false, 0.7);
    }
    for (const p of this.producers) {
      if (!p.jammed || !this.stationOpen(p.def)) continue;
      bubbles.draw(this.wx(p.def.x), 2.75, p.def.z + 0.3, 'wrench', 0, false, 0.78 + Math.sin(performance.now() / 160) * 0.05);
    }
    for (const dock of this.services) {
      if (!dock.dockHand) continue;
      const car = dock.cars[0];
      const mark = car?.loading && car.mesh.getObjectByName('pickup-loader');
      if (mark && car.loading) {
        mark.getWorldPosition(v1);
        const t = car.loading.progress;
        chars.draw(v1.x, v1.y, v1.z, car.rot + mark.rotation.y, dock.dockHand, {
          carrying: true, sitting: false, hop: 0, phase: t * 33,
          stride: t < 0.42 || t > 0.76 ? 0.72 : 0, reach: t > 0.42 && t < 0.76 ? 0.65 : 0,
        });
      } else {
        STANDING.deed = minding(dock.dockHand);
        chars.draw(this.wx(dock.def.x), 0.14, dock.def.z + 0.5, 0, dock.dockHand, STANDING);
      }
    }
    for (const car of this.cars) {
      if (car.rider) {
        chars.draw(car.x - Math.sin(car.rot) * 0.2, car.mesh.position.y + 0.48, car.z - Math.cos(car.rot) * 0.2, car.rot, car.rider, RIDING);
      }
      const top = car.service.def.vehicle === 'truck' ? 3.75 : 2.5;
      if (car.atSlot && car.slot === 0 && car.remaining > 0) {
        const line = car.order.find((o) => o.got < o.need)!;
        bubbles.draw(car.x, top, car.z, this.products.get(line.product)!.item, line.need - line.got, car.vip);
      }
      const ex = car.service.def.express;
      if (car.express && ex && car.state !== 'exit') {
        const left = Math.ceil(ex.within - car.age);
        if (left > 0) bubbles.draw(car.x, top + (car.atSlot && car.slot === 0 ? 0.85 : 0), car.z + 0.2, 'express', left, false, 0.72);
      }
    }
  }

  workingKitchens(): string[] {
    if (!this.live || !this.owned) return [];
    const active = this.producers.filter(p => p.heat && p.working).map(p => this.def.id + ':' + p.def.id);
    if (this.def.id === 'gym') {
      for (const t of this.tables) if (t.workout && t.seats[0]?.who?.state === 'eat') active.push(this.def.id + ':' + t.def.id);
    }
    if (this.def.id === 'hotel') {
      for (const t of this.tables) {
        if (!t.suite) continue;
        if (t.trash.count) active.push('hotel:' + t.def.id + '-linen');
        else if (t.seats[0].who?.lying) active.push('hotel:' + t.def.id);
      }
    }
    return active;
  }

  applyKitchenScene(hot: Set<string>) {
    if (this.def.id === 'gym') {
      for (const t of this.tables) if (t.workout) t.roomWorkout = hot.has(this.def.id + ':' + t.def.id);
    }
    if (this.def.id === 'hotel') {
      for (const t of this.tables) if (t.suite) {
        const key = 'hotel:' + t.def.id;
        t.roomBed = hot.has(key) ? 'occupied' : hot.has(key + '-linen') ? 'used' : 'ready';
      }
    }
    for (const p of this.producers) if (p.heat) p.roomHeat = hot.has(this.def.id + ':' + p.def.id);
  }

  drawEquipment(time: number, seconds: number, remote: boolean) {
    if (!this.owned || this.ctx.player.x < this.x0 - 25 || this.ctx.player.x > this.x1 + 25) return;
    const powered = !this.ctx.powerOut();
    if (this.def.id === 'arcade') for (const t of this.tables) t.screen?.update(seconds, powered);
    if (this.def.id === 'gym') {
      for (const t of this.tables) t.workout?.update(remote ? !!t.roomWorkout : this.live && t.seats[0]?.who?.state === 'eat', powered, time);
    }
    if (this.def.id === 'hotel') {
      for (const t of this.tables) {
        if (!t.suite) continue;
        const state = t.trash.count ? 'used' : t.seats[0].who?.lying ? 'occupied' : 'ready';
        t.suite.show(remote ? t.roomBed ?? state : state);
      }
    }
    this.shell?.fashionDisplay?.show(this.trending);
    if (this.def.id === 'carwash') {
      for (const s of this.services) {
        const car = s.cars[0];
        const phase = car?.atSlot && car.slot === 0 ? car.washPhase ?? 'hold' : undefined;
        s.wash?.update(remote ? s.roomWash : phase, time);
      }
    }
    if (this.def.id === 'petrol') {
      for (const s of this.services) s.dispenser?.update(remote ? s.roomPump : this.pumpTicket(s.cars[0]), time);
    }
    const show = this.def.shows;
    if (this.film && show) {
      const dayTime = seconds % ECON.day.length;
      const phase = dayTime % show.every;
      const feature = dayTime - phase >= ECON.day.length * 2 / 3 ? 'express' : 'coast';
      this.film.update(phase, show.doors, powered, feature);
      this.shell?.cinemaProgramme?.update(feature, phase < show.doors, powered);
    }
    for (const p of this.producers) {
      if (!p.heat) continue;
      const active = powered && (remote ? !!p.roomHeat : this.live && p.working);
      if (p.heat instanceof ParlourMotion || p.heat instanceof BenchDiagnostics || p.heat instanceof ConcessionMotion || p.heat instanceof HotelServiceMotion || p.heat instanceof FactoryMotion || p.heat instanceof DepotMotion) {
        const duration = p.def.time * this.prodTimeMult;
        const phase = (remote ? (time + p.def.x) % duration : p.timer) / duration;
        p.heat.update(active, time + p.def.x, phase);
      } else p.heat.update(active, time + p.def.x);
    }
  }

  applyWashScene(cars: Vehicle[]) {
    for (const s of this.services) s.roomWash = cars.find(c => c.wash?.bay === s.def.id)?.wash?.phase;
  }

  private pumpTicket(c?: Car): PumpTicket | undefined {
    if (!c?.service.dispenser || !c.atSlot || c.slot !== 0) return;
    return { id: c.service.def.id, dispensing: c.dispensing, units: c.order.find(o => o.product === 'fuel')?.got ?? 0 };
  }

  applyPumpScene(cars: Vehicle[]) {
    for (const s of this.services) s.roomPump = cars.find(c => c.pump?.id === s.def.id)?.pump;
  }

  drawRoomForklift(id: string, item: 'freight' | 'parcel' | undefined, count: number, x: number, z: number, rot: number, dt: number) {
    const driver = this.staff.find(e => e.def.id === id);
    if (!driver?.rig) return;
    driver.x = x + Math.sin(rot) * .32;
    driver.z = z + Math.cos(rot) * .32;
    driver.rot = rot;
    driver.rig.visible = true;
    driver.rig.position.set(driver.x, 0, driver.z);
    driver.rig.rotation.y = rot;
    driver.stackBase(v3);
    if (driver.stack.count !== count || driver.stack.items[0]?.kind !== item) {
      driver.stack.clear();
      if (item) for (let i = 0; i < count; i++) driver.stack.push(item, item, v3.x, v3.y, v3.z);
    }
    driver.stack.update(dt, v3.x, v3.y, v3.z, rot, true);
  }

  roomCars(): Vehicle[] {
    return this.cars.map(c => ({
      id: c.mesh.id, ...c.mesh.userData.vehicle, x: c.x, z: c.z, rot: c.rot,
      wash: c.service.wash && c.atSlot && c.slot === 0 ? { bay: c.service.def.id, phase: c.washPhase ?? 'hold' } : undefined,
      pump: this.pumpTicket(c),
      cargo: c.loader ? c.cargo : undefined,
      loading: c.loading ? { kind: c.loading.kind, progress: Math.round(c.loading.progress * 1000) / 1000 } : undefined,
      indicator: c.indicator || undefined, brakes: c.brakes > 0.03 ? Math.round(c.brakes * 100) / 100 : undefined,
    }));
  }

  showRoomPickup(station: string, remaining: number, collector?: Player) {
    const pile = this.services.find(s => s.def.id === station)?.cash ?? this.tables.find(t => t.def.id === station)?.tip;
    if (!pile) return;
    pile.pile.topPos(v1);
    pile.set(remaining);
    const who = collector && this.place ? this.place.actor(collector) : collector;
    if (who) this.ctx.flights.launch('cash', v1, () => v2.set(who.x, who.y + 1.1, who.z), null, 0.2, 0.9);
  }

  applyRoomSave(next: SiteSave) {
    if (next.owned && !this.owned) this.unlock('@buy', true);
    for (const id of Object.keys(next.unlocked)) if (next.unlocked[id] && !this.isUnlocked(id)) this.unlock(id, true);
    if (next.style !== this.save.style) this.setStyle(next.style);
    const previousPaid = this.save.paid;
    this.save = next;
    this.applyUpgrades();
    for (const p of this.producers) {
      p.out.setCount(next.stock[p.def.id + ':out'] || 0);
      p.inp?.setCount(next.stock[p.def.id + ':in'] || 0);
      p.jammed = !!next.stock[p.def.id + ':jam'];
    }
    for (const s of this.services) {
      for (const [product, pile] of s.stock) {
        const key = s.def.id + ':' + product;
        // The guest already draws these items in the walking clerk's hands.
        pile.setCount((next.stock[key] ?? 0) - (next.stock[key + ':carried'] ?? 0));
      }
      s.cash.set(next.cashPiles[s.def.id] || 0);
    }
    for (const sh of this.shelves) sh.pile.setCount(next.stock[sh.def.id + ':' + sh.def.product] || 0);
    for (const t of this.tables) {
      t.tip.set(next.cashPiles[t.def.id] || 0);
      t.trash.setCount(next.stock[t.def.id + ':trash'] || 0);
    }
    for (const p of this.pads) if (next.paid[p.id] !== previousPaid[p.id]) p.label.draw(next.paid[p.id] || 0);
  }

  /** Copy transient pile state into the save object. */
  persist() {
    const st: Record<string, number> = {};
    const cash: Record<string, number> = {};
    for (const p of this.producers) { st[p.def.id + ':out'] = p.out.count; if (p.inp) st[p.def.id + ':in'] = p.inp.count; if (p.jammed) st[p.def.id + ':jam'] = 1; }
    for (const s of this.services) {
      for (const [product, pile] of s.stock) {
        const key = s.def.id + ':' + product;
        // A reload starts staff at their posts, so include their undelivered food once.
        st[key] = pile.count + pile.incoming + pile.carriedIn;
        if (pile.carriedIn) st[key + ':carried'] = pile.carriedIn;
      }
      if (s.cash.amount > 0) cash[s.def.id] = s.cash.amount;
    }
    for (const s of this.shelves) st[s.def.id + ':' + s.def.product] = s.pile.count + s.pile.incoming;
    for (const t of this.tables) {
      if (t.tip.amount > 0) cash[t.def.id] = t.tip.amount;
      if ((this.ctx.friends || t.def.model === 'room') && t.trash.count) st[t.def.id + ':trash'] = t.trash.count;
    }
    this.save.waiting = this.waitingCustomers;
    this.save.stock = st;
    this.save.cashPiles = cash;
  }

  /** World position the tutorial arrow should point at for a goal key. */
  goalTarget(key: string): { x: number; z: number } | null {
    const p = this.goalLocal(key);
    return p && this.toWorld(p);
  }

  private goalLocal(key: string): { x: number; z: number } | null {
    if (key === '@carry') { const p = this.producers.find((x) => this.stationOpen(x.def) && x.def.model !== 'crates'); return p ? { x: p.zone.x, z: p.zone.z } : null; }
    if (key === '@beans') { const p = this.producers.find((x) => x.def.model === 'crates'); return p ? { x: p.zone.x, z: p.zone.z } : null; }
    if (key === '@stock' || key === '@serve') { const s = this.services[0]; return { x: s.zone.x, z: s.zone.z }; }
    if (key.startsWith('@') && this.products.has(key.slice(1))) {
      // "Carry <product> to where it is needed": point at the drop-off once the player holds some.
      const product = key.slice(1);
      if (this.ctx.player.stack.countOf(product) > 0) {
        const sink = this.sinks.find((s) => s.product === product && this.isOpenId(s.station));
        if (sink) return { x: sink.zones[0].x, z: sink.zones[0].z };
      }
      const src = this.sources.find((s) => s.product === product && this.isOpenId(s.station));
      return src ? { x: src.zone.x, z: src.zone.z } : null;
    }
    if (key === '@cash') { const s = this.services[0]; return { x: s.cash.x, z: s.cash.z }; }
    if (key === '@claw') return this.claw ? { x: this.x0 + CLAW.spot[0], z: CLAW.spot[1] } : null;
    if (key === '@repair') {
      const p = this.producers.find((x) => x.jammed && this.stationOpen(x.def)) ?? this.producers.find((x) => x.def.jamEvery && this.stationOpen(x.def));
      return p ? { x: p.zone.x, z: p.zone.z } : null;
    }
    if (key === '@rent') {
      const open = this.tables.filter((x) => x.def.unit && this.stationOpen(x.def));
      const t = open.find((x) => x.tip.amount > 0) ?? open[0];
      return t ? { x: t.zone.x, z: t.zone.z } : null;
    }
    if (key === '@flight' && this.def.departures) {
      const t = this.tables.find((x) => x.def.waitFor && this.stationOpen(x.def));
      return t ? { x: t.zone.x, z: t.zone.z } : null;
    }
    if (key === '@express') {
      const s = this.services.find((x) => x.def.express && this.stationOpen(x.def));
      return s ? { x: s.zone.x, z: s.zone.z } : null;
    }
    const pad = this.padFor(key);
    return pad ? { x: pad.x, z: pad.z } : null;
  }

  /** True while the main counter has nothing left to hand over. */
  counterEmpty(): boolean {
    const s = this.services[0];
    if (!s) return false;
    for (const pile of s.stock.values()) if (pile.count > 0) return false;
    return true;
  }

  /** Total cash sitting uncollected in the shop. */
  uncollected(): number {
    let n = 0;
    for (const s of this.services) n += s.cash.amount;
    for (const t of this.tables) n += t.tip.amount;
    return n;
  }

  /** Snapshot of everything interactive, for the automated playtest bot. */
  debugTargets() {
    const t = this.localTargets();
    const m = this.place;
    if (m) for (const list of Object.values(t)) if (Array.isArray(list)) for (const p of list) if (typeof p === 'object') m.out(p);
    return t;
  }

  private localTargets() {
    const open = (id: string) => this.isOpenId(id);
    return {
      pads: this.pads.map((p) => ({ id: p.id, x: p.x, z: p.z, remaining: p.def.cost - (this.save.paid[p.id] ?? 0) })),
      cash: [
        ...this.services.filter((s) => this.stationOpen(s.def) && s.cash.amount > 0).map((s) => ({ x: s.cash.x, z: s.cash.z + 0.3, amount: s.cash.amount })),
        ...this.tables.filter((t) => t.tip.amount > 0).map((t) => ({ x: t.x, z: t.z + 1.1, amount: t.tip.amount })),
      ],
      sources: this.sources.filter((s) => open(s.station)).map((s) => ({ x: s.zone.x, z: s.zone.z, count: s.pile.count, product: s.product })),
      sinks: this.sinks.filter((s) => open(s.station)).map((s) => ({
        x: s.stand[0], z: s.stand[1], space: this.freeSpace(s), product: s.product, urgency: s.urgency(), service: s.isService, count: s.pile.count,
      })),
      services: this.services.filter((s) => this.stationOpen(s.def)).map((s) => ({
        x: s.zone.x, z: s.zone.z, waiting: s.queue.length + s.cars.length, staffed: !!s.server,
        // A checkout-only till needs no stock of its own.
        stock: s.def.menu.length === 0 ? 1 : [...s.stock.values()].reduce((a, pile) => a + pile.count, 0),
      })),
      dirty: this.tables.filter((t) => this.stationOpen(t.def) && t.trash.count > 0).map((t) => ({ x: t.x, z: t.z + 1.1 })),
      haulers: this.staff.filter((e) => e.def.role === 'hauler').flatMap((e) => e.def.routes!.map((r) => r.product)),
      hasCleaner: this.staff.some((e) => e.def.role === 'cleaner'),
      jams: this.producers.filter((p) => p.jammed && this.stationOpen(p.def)).map((p) => ({ x: p.zone.x, z: p.zone.z })),
      hasMechanic: this.staff.some((e) => e.def.role === 'mechanic'),
      customers: this.customers.length,
    };
  }

  /** True when one of this business's customers' vehicles (`cars`) or customers on foot stands in the box. */
  occupied(x0: number, x1: number, z0: number, z1: number, cars: boolean): boolean {
    if (this.place) ({ x0, x1, z0, z1 } = this.place.boxIn({ x0, x1, z0, z1 }));
    if (cars) {
      for (const c of this.cars) if (c.x > x0 - 2 && c.x < x1 + 2 && c.z > z0 && c.z < z1) return true;
      return false;
    }
    for (const c of this.customers) if (c.x > x0 && c.x < x1 && c.z > z0 && c.z < z1) return true;
    return false;
  }
}
