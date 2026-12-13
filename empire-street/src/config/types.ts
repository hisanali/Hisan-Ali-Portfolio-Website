// Shared configuration types. A business is pure data: the engine reads these
// definitions and builds stations, staff, customers and unlock pads from them.

export type ItemKind =
  | 'burger' | 'coffee' | 'beans' | 'croissant' | 'dough' | 'pizza' | 'bread' | 'donut'
  | 'produce' | 'fruit' | 'milk' | 'snack' | 'icecream' | 'shake' | 'soap' | 'wax'
  | 'fuel' | 'oil' | 'tee' | 'jeans' | 'sneakers' | 'parts' | 'phone' | 'laptop'
  | 'ticket' | 'popcorn' | 'soda' | 'towel' | 'smoothie' | 'water'
  | 'timber' | 'plank' | 'chair' | 'sidetable' | 'sofa' | 'keycard' | 'tray' | 'bottle'
  | 'coil' | 'panel' | 'gearbox' | 'appliance' | 'robot' | 'freight' | 'parcel'
  | 'handbag' | 'perfume' | 'noodles' | 'boba' | 'token' | 'boardingpass' | 'suitcase' | 'souvenir' | 'chocolate'
  | 'cash' | 'trash' | 'paperbag' | 'dessertbox' | 'grocerybag' | 'boutiquebag' | 'wastebag';

export type WeatherKind = 'mist' | 'drizzle' | 'squall' | 'sunny' | 'cloudy' | 'rain' | 'heat' | 'snow';

export type Vec2 = [number, number];

export interface ProductDef {
  id: string;
  name: string;
  item: ItemKind;
  /** Base selling price. */
  price: number;
  /** Ingredient cost per unit (cost of goods sold). */
  cost: number;
}

export interface UnlockDef {
  cost: number;
  label: string;
  /** Ids (stations, staff, 'expand') that must be unlocked first. */
  after?: string[];
  /** Where the pay pad sits, in site-local coordinates. */
  pad: Vec2;
}

interface StationBase {
  id: string;
  name: string;
  x: number;
  z: number;
  /** Y rotation in quarter turns (0 = faces the street). */
  rot?: number;
  unlock?: UnlockDef;
}

export interface ProducerDef extends StationBase {
  type: 'producer';
  model: 'grill' | 'espresso' | 'oven' | 'crates' | 'mixer' | 'pizzaoven' | 'fryer' | 'pallet' | 'softserve' | 'blender' | 'tank' | 'bench'
    | 'printer' | 'popper' | 'fountain' | 'washer' | 'saw' | 'joinery' | 'upholstery' | 'keys'
    | 'press' | 'assembly' | 'cnc' | 'robotcell' | 'inbound' | 'sorter' | 'wok' | 'teabar' | 'carousel' | 'changer';
  /** pallet and tank: the colour of the boxes or the liquid. */
  tint?: number;
  product: string;
  /** Seconds per unit before upgrades. */
  time: number;
  /** Output tray capacity before upgrades. */
  cap: number;
  /** Units finished together at the end of each cycle (`time` is then per batch). */
  batch?: number;
  /** Optional ingredient that must be carried in. One unit yields `yield` outputs. */
  input?: { product: string; yield: number; cap: number };
  /**
   * Overhead conveyors that carry this machine's output to another machine's input on their
   * own, once bought: nobody has to walk the goods across. `time` is seconds between items.
   */
  belts?: { id: string; to: string; time: number; unlock: UnlockDef }[];
  /**
   * The machine jams after about this many units and stands idle until somebody fixes it:
   * the player standing at it for a moment, or a mechanic.
   */
  jamEvery?: number;
  /** Makes nothing by itself: customers leave things here (suitcases at a bag drop). */
  fed?: boolean;
}

export interface ServiceDef extends StationBase {
  type: 'service';
  /** counter and window serve people on foot; drive and delivery serve vehicles. */
  kind: 'counter' | 'window' | 'drive' | 'delivery' | 'bay';
  /**
   * Products that can be ordered here, with relative weights. Empty = checkout only.
   * An entry marked `every` is not chosen by weight: every customer buys one (a ticket, a day pass).
   */
  menu: { product: string; weight: number; every?: boolean }[];
  /** Where staff (or the player) stands to serve. */
  server: Vec2;
  /** Stock pile position (on the counter surface). */
  stock: Vec2;
  /** Where staff stand to restock the pile. */
  restock: Vec2;
  cash: Vec2;
  /** First queue slot and the direction the queue grows. */
  queue: { start: Vec2; step: Vec2; max: number };
  /** For drive-through and delivery: explicit vehicle slots [x, z, heading]. */
  carSlots?: [number, number, number][];
  /** Seconds between arrivals before modifiers. */
  interval: number;
  orderMin: number;
  orderMax: number;
  priceMult: number;
  /** Customers may sit at a table afterwards. */
  dineIn?: boolean;
  /** How likely a customer is to go on to a table (or a shop unit). Left out = the usual dine-in chance. */
  dineChance?: number;
  /** Shelves customers may browse before queueing (self-service). */
  browse?: { shelf: string; chance: number; max: number }[];
  /** 'till' (counter only) is a narrow checkout lane with a conveyor; 'pump' (bay only) is a fuel pump instead of a wash arch. */
  model?: 'till' | 'pump';
  /** Services sharing a lane name are one bank of checkouts: a customer joins whichever queue is shortest. */
  lane?: string;
  /** delivery only: a van or a lorry pulls up instead of a scooter. */
  vehicle?: 'van' | 'truck' | 'pickup';
  /**
   * Some of the vehicles here are express orders: they pay `bonus` times as much if they are
   * on their way again within `within` seconds of pulling up.
   */
  express?: { chance: number; within: number; bonus: number };
  /**
   * Every customer here needs a seat afterwards (a hotel room), so nobody is sent this way
   * unless a clean one is free. The seats, not the queue, are then what limits the business.
   */
  needsSeat?: boolean;
  /** Every customer served here leaves one of `product` on the output of the producer `at` (a suitcase on the bag belt). */
  drops?: { product: string; at: string };
}

export interface ShelfDef extends StationBase {
  type: 'shelf';
  product: string;
  cap: number;
  /** Where customers stand to pick items. */
  browse: Vec2;
  /** Where staff stand to restock. */
  restock: Vec2;
  /** Seconds an item stays fresh on display; older stock is thrown away. */
  staleAfter?: number;
  model?: 'case' | 'rack' | 'gondola' | 'fridge' | 'rail' | 'display' | 'plinth' | 'bar' | 'vitrine' | 'hold';
  /** rail: the colour of the garments hanging on it. */
  tint?: number;
}

export interface TableDef extends StationBase {
  roomNumber?: number;
  type: 'table';
  /**
   * Left out = a dining table with two chairs. 'seats' is a row of cinema seats; two are gym machines; 'room' is a hotel bedroom;
   * 'cabinet' is an arcade game, its screen to the back of the shop (towards the camera across the road), played standing.
   */
  model?: 'patio' | 'seats' | 'treadmill' | 'weights' | 'room' | 'unit' | 'cabinet';
  /** Letter printed on a cinema row's aisle seat. */
  rowLetter?: string;
  /** Seconds a customer stays. Left out = the usual time it takes to eat. */
  stay?: [number, number];
  /** Only customers of this service (or this bank of checkout lanes) come here. Left out = anyone who dines in. */
  for?: string;
  /**
   * unit: a shop the business leases to a tenant. A shopper who drops in leaves the business
   * `rent` on the unit's counter, and every open unit draws `draw` more customers to the business.
   */
  unit?: { shop: 'florist' | 'games' | 'watches' | 'sweets' | 'books'; sign: string; color: number; rent: number; draw: number };
  /** 'flight': the customer stays seated until the next departure and then boards (an airport gate). */
  waitFor?: 'flight';
}

export type StationDef = ProducerDef | ServiceDef | ShelfDef | TableDef;

export type StaffRole = 'server' | 'hauler' | 'cleaner' | 'mechanic' | 'manager';

export interface StaffDef {
  id: string;
  title: string;
  role: StaffRole;
  /** Idle post, site-local. */
  home: Vec2;
  /** server: the service station they run. */
  station?: string;
  /** hauler: what they move and between which stations. */
  routes?: { product: string; from: string[]; to: string[] }[];
  wage: number;
  baseCarry?: number;
  /** hauler: drives a forklift instead of walking, which carries a whole pallet load. */
  vehicle?: 'forklift';
  outfit: { shirt: number; pants: number; hat: 'cap' | 'chef' | 'none' | 'tie'; hatColor?: number };
  unlock: UnlockDef;
}

export type UpgradeEffect =
  | 'price' | 'prodSpeed' | 'prodCap' | 'traffic' | 'checkout' | 'staff' | 'tips' | 'fresh'
  | 'playerSpeed' | 'playerCarry' | 'upperFloors';

export interface UpgradeDef {
  id: string;
  name: string;
  desc: string;
  icon: string;
  effect: UpgradeEffect;
  base: number;
  growth: number;
  /** Only offered once this id is unlocked. */
  after?: string;
}

export interface ShellDef {
  w: number;
  d: number;
  door: Vec2; // x range of the doorway on the front wall
  /** Where the breaker cabinet stands on the front wall. Defaults to just right of the door. */
  meter?: number;
  /** Position along the shopfront for the outdoor waste bin. */
  bin?: number;
  /** Optional wing that extends the building east. */
  expand?: { id: string; w: number; unlock: UnlockDef };
  /** Openings in the front wall for service windows: x ranges. */
  frontWindows?: Vec2[];
  /** Openings in the west wall: z ranges. */
  westWindows?: Vec2[];
  /** A walk-through doorway in the west wall: z range. */
  westDoor?: Vec2;
  /** Width of an open, fenced yard on the west side of the building (cars are served there). */
  forecourt?: number;
  /** Where the car lanes run across the forecourt: x positions. */
  lanes?: number[];
  /** A cinema screen on the back wall: x range. */
  screen?: Vec2;
}

export interface ThemeDef {
  wall: number;
  wallTrim: number;
  floorA: number;
  floorB: number;
  accent: number;
  accent2: number;
  counter: number;
  counterTop: number;
  sign: string;
  signBg: string;
  signFg: string;
  uniform: number;
}

export interface BusinessDef {
  id: string;
  name: string;
  kind: string;
  blurb: string;
  /** Icon key used on the world map. */
  icon: string;
  /** World X of the lot's west edge. */
  lotX: number;
  /**
   * Which side of the road the business stands on. A `south` one faces north across the road,
   * built as a near-side shop turned half a circle, and is walk-in only (no cars, no wing).
   */
  side?: 'north' | 'south';
  /** The district the lot is in. Left out for the first street. */
  district?: string;
  /** How each kind of weather multiplies the number of customers. Left out = weather makes no difference. */
  weather?: Partial<Record<WeatherKind, number>>;
  /**
   * A shop whose customers follow fashion. Each game day one of its shelf products is in
   * fashion: nearly every shopper picks it up, and it sells for `price` times as much.
   */
  trend?: { price: number };
  /**
   * A place with showtimes. A show starts every `every` seconds: for the first `doors` seconds
   * customers arrive `boost` times as fast, and for the rest of the cycle `lull` times.
   */
  shows?: { every: number; doors: number; boost: number; lull: number };
  /**
   * A place people can join. A customer who has used a machine joins with probability `chance`
   * (less if the rating is poor), each open machine makes room for `perStation` members, and
   * every member pays `fee` each morning.
   */
  membership?: { fee: number; chance: number; perStation: number };
  /**
   * A place with departures. A plane leaves every `every` seconds with everybody seated at a gate
   * (tables with `waitFor: 'flight'`). Each passenger pays `fee`, or half of it if no suitcase of
   * theirs is in the shelf `hold`. Passengers walk out through `door`; the plane parks at `stand`.
   */
  departures?: { every: number; fee: number; hold: string; door: Vec2; stand: Vec2 };
  /** Cost to buy the business (0 = starter). */
  buy?: UnlockDef & { requires?: string };
  theme: ThemeDef;
  shell: ShellDef;
  products: ProductDef[];
  stations: StationDef[];
  staff: StaffDef[];
  upgrades: UpgradeDef[];
  /** Daily rent & utilities. */
  rent: number;
  /** Driveway for cars on the west side (drive-through). */
  driveway?: { x0: number; x1: number };
  /** Ordered tutorial goals: [unlock id or special key, hint text]. */
  goals: [string, string][];
}

/** A colour scheme the player can apply to a business they own. */
export interface StyleDef {
  id: string;
  name: string;
  /** Player level needed. */
  level: number;
  swatch: string;
  theme: Partial<ThemeDef>;
}

export interface PlannedBusiness {
  id: string;
  name: string;
  district: string;
  icon: string;
}

export interface DistrictDef {
  id: string;
  name: string;
  blurb: string;
  /** Lifetime earnings needed to open the district. */
  requires: number;
  color: string;
}
