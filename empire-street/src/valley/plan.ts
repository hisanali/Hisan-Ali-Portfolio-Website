// The master plan of the rebuilt city, as data. x runs east and z runs south, in metres.
// Everything else (terrain grading, meshes, collision, traffic, directions, the map) is
// derived from this file through `network.ts` and `terrain.ts`. Nothing else may hold a
// road position of its own.

export type RoadKind = 'avenue' | 'street' | 'lane' | 'road' | 'bikeway' | 'path' | 'trail' | 'yard';

export interface RoadSpec {
  /** Kerb to centre line: the drivable half width. */
  hw: number;
  /** Centre of a traffic lane, measured from the centre line (0 when there is no traffic). */
  lane: number;
  /** Pavement beyond the kerb, left and right of the direction the edge is written in. */
  wl: number; wr: number;
  /** Painted cycle lane inside each kerb. */
  bike: number;
  /** Cruising speed for traffic, metres a second. */
  speed: number;
  maxGrade: number;
}

export const SPECS: Record<RoadKind, RoadSpec> = {
  avenue: { hw: 4.9, lane: 1.72, wl: 3, wr: 3, bike: 1.4, speed: 7.4, maxGrade: 0.09 },
  street: { hw: 3.5, lane: 1.72, wl: 2.4, wr: 2.4, bike: 0, speed: 6.2, maxGrade: 0.13 },
  lane: { hw: 2.75, lane: 1.34, wl: 1.5, wr: 1.5, bike: 0, speed: 4.4, maxGrade: 0.14 },
  road: { hw: 3.7, lane: 1.82, wl: 2.5, wr: 0.7, bike: 0, speed: 7.8, maxGrade: 0.14 },
  bikeway: { hw: 1.6, lane: 0, wl: 0, wr: 0, bike: 0, speed: 0, maxGrade: 0.16 },
  path: { hw: 1.3, lane: 0, wl: 0, wr: 0, bike: 0, speed: 0, maxGrade: 0.2 },
  trail: { hw: 1.05, lane: 0, wl: 0, wr: 0, bike: 0, speed: 0, maxGrade: 0.26 },
  // A works entrance: lorries, bicycles and people share it, and through traffic keeps out.
  yard: { hw: 2.1, lane: 0, wl: 0, wr: 0, bike: 0, speed: 0, maxGrade: 0.16 },
};

/** The city's extent. Beyond it only scenery is drawn. */
export const BOUNDS = { x0: -308, z0: -344, x1: 332, z1: 268 };
export const SEA_LEVEL = 0.4;

export interface NodePlan { x: number; z: number; y: number; name: string }

/** Road junctions. `y` is the height of the road surface there. */
export const NODES: Record<string, NodePlan> = {
  // The coast
  cape: { x: -232, z: 150, y: 5.2, name: 'Cape Corner' },
  beach: { x: -152, z: 166, y: 3.8, name: 'Beach Gate' },
  promenade: { x: -78, z: 170, y: 3.8, name: 'Promenade' },
  marina: { x: 40, z: 168, y: 3.8, name: 'Marina Gate' },
  harbour: { x: 112, z: 164, y: 3.8, name: 'Harbour Corner' },
  port: { x: 184, z: 158, y: 4, name: 'Port Gate' },
  // Market Avenue, west to east
  westgate: { x: -206, z: 36, y: 10.5, name: 'West Gate' },
  oldtown: { x: -140, z: 50, y: 8, name: 'Old Town Square' },
  clock: { x: -84, z: 36, y: 6.2, name: 'Clock Corner' },
  bridge: { x: 6, z: 44, y: 5.4, name: 'Bridge Place' },
  evening: { x: 66, z: 52, y: 5, name: 'Evening Square' },
  station: { x: 126, z: 42, y: 5, name: 'Market Cross' },
  link: { x: 188, z: 32, y: 4.8, name: 'Airport Link' },
  terminal: { x: 238, z: 18, y: 4.6, name: 'Terminal Loop' },
  // Lantern Street, through downtown
  quay: { x: 8, z: 108, y: 4.4, name: 'Quay Corner' },
  lantern: { x: 72, z: 110, y: 4.4, name: 'Lantern Corner' },
  works: { x: 132, z: 102, y: 4.6, name: 'Works Corner' },
  depot: { x: 184, z: 94, y: 4.6, name: 'Depot Corner' },
  // Park Road
  green: { x: -150, z: -48, y: 13, name: "Weaver's Green" },
  mill: { x: -90, z: -70, y: 9.2, name: 'Mill Corner' },
  parknorth: { x: 0, z: -84, y: 8.4, name: 'Park North' },
  parkside: { x: 68, z: -68, y: 7.6, name: 'Parkside' },
  orchard: { x: 130, z: -74, y: 9.2, name: 'Orchard Cross' },
  hillfoot: { x: 190, z: -58, y: 8, name: 'Hillfoot' },
  // The two valley routes and the pass
  fork: { x: -172, z: -118, y: 20.4, name: 'Pine Fork' },
  village: { x: 152, z: -146, y: 15.4, name: 'Hillside Village' },
  summit: { x: -72, z: -288, y: 58, name: 'Summit Lookout' },
  falls: { x: 66, z: -268, y: 51, name: 'Falls View' },
  // Either end of the village lane
  chestnut: { x: 124, z: -109, y: 11.5, name: 'Chestnut Corner' },
  pump: { x: 202, z: -104, y: 12.7, name: 'Pump Corner' },
};

export type BridgeStyle = 'stone' | 'market' | 'timber' | 'pass' | 'foot';
export interface RoadPlan {
  key: string; name: string; kind: RoadKind; a: string; b: string;
  /** Points the road passes through; a third number fixes its height there. */
  via?: [number, number, number?][];
  /** How the road crosses the river. `reach` is how far the span runs past the water's edge. */
  bridge?: { style: BridgeStyle; reach: number };
  /** Swap the wide and the narrow pavement of a valley road. */
  flip?: boolean;
}

export const ROADS: RoadPlan[] = [
  // Corniche
  { key: 'corniche-w', name: 'Corniche', kind: 'avenue', a: 'cape', b: 'beach', via: [[-194, 166, 4.2]] },
  { key: 'corniche-b', name: 'Corniche', kind: 'avenue', a: 'beach', b: 'promenade', via: [[-114, 175, 3.8]] },
  { key: 'corniche-h', name: 'Harbour Bridge', kind: 'avenue', a: 'promenade', b: 'marina', via: [[-40, 162, 5], [-8, 160, 5.6], [16, 164, 4.8]], bridge: { style: 'stone', reach: 5 } },
  { key: 'corniche-m', name: 'Corniche', kind: 'avenue', a: 'marina', b: 'harbour', via: [[76, 172, 3.8]] },
  { key: 'corniche-e', name: 'Corniche', kind: 'avenue', a: 'harbour', b: 'port', via: [[148, 156, 3.8]] },
  // Market Avenue
  { key: 'market-w', name: 'Old Market Street', kind: 'lane', a: 'westgate', b: 'oldtown', via: [[-172, 52]] },
  { key: 'market-o', name: 'Old Market Street', kind: 'street', a: 'oldtown', b: 'clock', via: [[-112, 50]] },
  { key: 'market-b', name: 'Market Bridge', kind: 'avenue', a: 'clock', b: 'bridge', via: [[-62, 34, 6.4], [-38, 38, 6.8], [-14, 44, 6.2]], bridge: { style: 'market', reach: 4 } },
  { key: 'market-d', name: 'Market Avenue', kind: 'avenue', a: 'bridge', b: 'evening', via: [[36, 42]] },
  { key: 'market-e', name: 'Market Avenue', kind: 'avenue', a: 'evening', b: 'station', via: [[96, 54]] },
  { key: 'market-l', name: 'Airport Road', kind: 'avenue', a: 'station', b: 'link', via: [[158, 30]] },
  { key: 'market-t', name: 'Airport Road', kind: 'avenue', a: 'link', b: 'terminal', via: [[212, 32]] },
  // Lantern Street
  { key: 'lantern-w', name: 'Lantern Street', kind: 'street', a: 'quay', b: 'lantern', via: [[38, 100]] },
  { key: 'lantern-e', name: 'Lantern Street', kind: 'street', a: 'lantern', b: 'works', via: [[102, 114]] },
  { key: 'lantern-p', name: 'Lantern Street', kind: 'street', a: 'works', b: 'depot', via: [[158, 90]] },
  // Park Road
  { key: 'park-w', name: 'Park Road', kind: 'street', a: 'green', b: 'mill', via: [[-120, -66]] },
  { key: 'park-b', name: 'Timber Bridge', kind: 'street', a: 'mill', b: 'parknorth', via: [[-62, -76, 9], [-36, -82, 9], [-14, -86, 8.8]], bridge: { style: 'timber', reach: 4 } },
  { key: 'park-m', name: 'Park Road', kind: 'street', a: 'parknorth', b: 'parkside', via: [[34, -70]] },
  { key: 'park-o', name: 'Park Road', kind: 'street', a: 'parkside', b: 'orchard', via: [[98, -78]] },
  { key: 'park-e', name: 'Park Road', kind: 'street', a: 'orchard', b: 'hillfoot', via: [[160, -58]] },
  // North and south, west bank
  { key: 'cape', name: 'Cape Road', kind: 'road', a: 'cape', b: 'westgate', via: [[-252, 108], [-240, 66]], flip: true },
  { key: 'westway', name: 'Westway', kind: 'street', a: 'westgate', b: 'green', via: [[-206, 0], [-184, -34]] },
  { key: 'fig', name: 'Fig Lane', kind: 'lane', a: 'beach', b: 'oldtown', via: [[-160, 130], [-134, 96]] },
  { key: 'bakers', name: "Bakers' Row", kind: 'lane', a: 'promenade', b: 'clock', via: [[-94, 134], [-74, 96], [-90, 66]] },
  { key: 'chapel', name: 'Chapel Lane', kind: 'lane', a: 'oldtown', b: 'green', via: [[-152, 18], [-136, -14]] },
  { key: 'mill', name: 'Mill Lane', kind: 'lane', a: 'clock', b: 'mill', via: [[-98, 2], [-88, -36]] },
  { key: 'hill', name: 'Hill Road', kind: 'road', a: 'westgate', b: 'fork', via: [[-240, 6, 13.6], [-256, -44, 19.4], [-226, -96, 22.6]], flip: true },
  // North and south, east bank
  { key: 'quay-s', name: 'Quay Street', kind: 'street', a: 'marina', b: 'quay', via: [[30, 140]] },
  { key: 'quay-n', name: 'Quay Street', kind: 'street', a: 'quay', b: 'bridge', via: [[-1, 76]] },
  { key: 'harbour-s', name: 'Harbour Street', kind: 'street', a: 'harbour', b: 'lantern', via: [[90, 142]] },
  { key: 'harbour-n', name: 'Harbour Street', kind: 'street', a: 'lantern', b: 'evening', via: [[65, 80]] },
  { key: 'station-s', name: 'Joiner Street', kind: 'street', a: 'works', b: 'station', via: [[138, 72]] },
  { key: 'port-s', name: 'Port Road', kind: 'street', a: 'port', b: 'depot', via: [[192, 126]] },
  { key: 'port-n', name: 'Port Road', kind: 'street', a: 'depot', b: 'link', via: [[178, 64]] },
  { key: 'cargo', name: 'Cargo Road', kind: 'road', a: 'port', b: 'terminal', via: [[224, 140], [240, 88], [232, 52]] },
  { key: 'parkstreet', name: 'Park Street', kind: 'street', a: 'evening', b: 'parkside', via: [[60, 14], [76, -28]] },
  { key: 'orchard', name: 'Orchard Road', kind: 'street', a: 'station', b: 'orchard', via: [[131.4, 3], [120, -38]] },
  { key: 'airfield', name: 'Airfield Road', kind: 'street', a: 'link', b: 'hillfoot', via: [[204, -12]] },
  // The valley routes, the pass and the bridge over the falls
  { key: 'west-low', name: 'West Valley Road', kind: 'road', a: 'green', b: 'fork', via: [[-150, -84]] },
  { key: 'west-high', name: 'West Valley Road', kind: 'road', a: 'fork', b: 'summit', bridge: undefined,
    via: [[-198, -144], [-210, -160], [-196, -177], [-140, -166], [-110, -166], [-97, -179], [-108, -197], [-134, -204], [-172, -206], [-198, -213], [-207, -228], [-194, -244], [-164, -246], [-122, -240], [-94, -246], [-88, -266]] },
  { key: 'pass', name: 'Falls Bridge', kind: 'road', a: 'summit', b: 'falls', via: [[-30, -286, 56], [8, -272, 53], [36, -264, 51.5]], bridge: { style: 'pass', reach: 13 } },
  { key: 'east-high', name: 'East Valley Road', kind: 'road', a: 'village', b: 'falls', flip: true,
    via: [[174, -164], [180, -180], [166, -193], [134, -186], [96, -176], [77, -181], [74, -199], [92, -212], [130, -216], [150, -224], [154, -240], [134, -252], [96, -252]] },
  { key: 'east-low', name: 'East Valley Road', kind: 'road', a: 'orchard', b: 'chestnut', via: [[122, -92]], flip: true },
  { key: 'east-mid', name: 'East Valley Road', kind: 'road', a: 'chestnut', b: 'village', via: [[134, -132]], flip: true },
  { key: 'terrace', name: 'Terrace Road', kind: 'street', a: 'hillfoot', b: 'pump', via: [[203, -82]] },
  { key: 'terrace-n', name: 'Terrace Road', kind: 'street', a: 'pump', b: 'village', via: [[186, -128]] },
  { key: 'well', name: 'Well Lane', kind: 'lane', a: 'chestnut', b: 'pump', via: [[140, -113, 12.3], [156, -107, 13.2], [172, -110, 13.6], [188, -102, 13.1]] },
];

/** A path starts and ends at a path junction, or on the pavement of a road near a point. */
export type PathEnd = string | { road: string; near: [number, number] };
export interface PathPlan {
  key: string; name: string; kind: RoadKind; a: PathEnd; b: PathEnd;
  via?: [number, number, number?][];
  bridge?: { style: BridgeStyle; reach: number };
}

export const PATH_NODES: Record<string, NodePlan> = {
  willow: { x: -39, z: -20, y: 5.6, name: 'Willow Bank' },
  lawn: { x: -10, z: 14, y: 5.8, name: 'Lawn Gate' },
  gardens: { x: 34, z: 12, y: 5.8, name: 'Rose Gate' },
  pond: { x: 42, z: -32, y: 6.4, name: 'Pond Corner' },
  bandstand: { x: 2, z: -46, y: 6.8, name: 'Bandstand' },
  // On the mountain
  glade: { x: -50, z: -156, y: 15.8, name: 'Lantern Glade' },
  ford: { x: -46, z: -192, y: 20.4, name: 'Two Ways' },
  basin: { x: -1, z: -250, y: 29.6, name: 'Falls Basin' },
  halt: { x: -279.8, z: 9.2, y: 11.45, name: 'Westgate Halt' },
  // On the wharf
  wharf: { x: 229.4, z: 167.6, y: 2.55, name: 'Harbour Wharf' },
  alder: { x: 254.6, z: 134.5, y: 4.15, name: 'Alder & Sons' },
  slip: { x: 210.8, z: 167.6, y: 2.55, name: 'Harbour Wharf' },
};

export const PATHS: PathPlan[] = [
  { key: 'wharf-in', name: 'Wharf Road', kind: 'yard', a: { road: 'cargo', near: [236, 137] }, b: 'wharf', via: [[233.8, 139.4], [231.6, 148], [229.8, 158]] },
  { key: 'wharf-out', name: 'Wharf Road', kind: 'yard', a: 'slip', b: { road: 'cargo', near: [208, 156] }, via: [[210.4, 161.5]] },
  { key: 'store-yard', name: 'Harbour Wharf Stores', kind: 'yard', a: { road: 'cargo', near: [245, 89] }, b: { road: 'cargo', near: [242, 121] }, via: [[246.4, 92.5], [247.4, 104], [244.6, 116.6]] },
  { key: 'timber-yard', name: 'Alder & Sons', kind: 'yard', a: { road: 'cargo', near: [236, 129.5] }, b: 'alder', via: [[243, 131.5]] },
  { key: 'joiners', name: "Joiner's Passage", kind: 'path', a: { road: 'lantern-p', near: [168, 97] }, b: { road: 'lantern-e', near: [127, 117] }, via: [[163.5, 107.5], [157, 115.4], [150, 118.9], [142, 119.4]] },
  { key: 'river-s', name: 'River Path', kind: 'bikeway', a: { road: 'corniche-h', near: [22, 156] }, b: { road: 'market-b', near: [-10, 54] }, via: [[6, 142], [-8, 118], [-22, 92], [-20, 68]] },
  { key: 'river-n', name: 'River Path', kind: 'bikeway', a: { road: 'market-b', near: [-14, 34] }, b: 'willow', via: [[-24, 14]] },
  { key: 'river-p', name: 'River Path', kind: 'bikeway', a: 'willow', b: { road: 'park-b', near: [-12, -78] }, via: [[-36, -44], [-22, -64]] },
  { key: 'willow', name: 'Willow Footbridge', kind: 'path', a: { road: 'mill', near: [-88, -20] }, b: 'willow', via: [[-74, -22, 6.4], [-58, -22, 6.4]], bridge: { style: 'foot', reach: 2.5 } },
  { key: 'park-1', name: 'Park Loop', kind: 'path', a: 'lawn', b: 'gardens', via: [[12, 18]] },
  { key: 'park-2', name: 'Park Loop', kind: 'path', a: 'gardens', b: 'pond', via: [[46, -8]] },
  { key: 'park-3', name: 'Park Loop', kind: 'path', a: 'pond', b: 'bandstand', via: [[24, -48]] },
  { key: 'park-4', name: 'Park Loop', kind: 'path', a: 'bandstand', b: 'lawn', via: [[-14, -26], [-16, -4]] },
  { key: 'park-w', name: 'Willow Walk', kind: 'path', a: 'willow', b: 'bandstand', via: [[-20, -36]] },
  { key: 'park-s', name: 'Bridge Gate', kind: 'path', a: 'lawn', b: { road: 'market-d', near: [18, 38] }, via: [[4, 26]] },
  { key: 'park-e', name: 'Rose Gate', kind: 'path', a: 'gardens', b: { road: 'parkstreet', near: [58, 14] } },
  { key: 'park-ne', name: 'Pond Gate', kind: 'path', a: 'pond', b: { road: 'park-m', near: [52, -66] } },
  { key: 'park-n', name: 'North Gate', kind: 'path', a: 'bandstand', b: { road: 'park-m', near: [12, -76] } },
  { key: 'tailor', name: "Tailor's Passage", kind: 'path', a: { road: 'fig', near: [-133, 107] }, b: { road: 'bakers', near: [-80, 104] }, via: [[-110, 112]] },
  { key: 'chapel-steps', name: 'Chapel Steps', kind: 'path', a: { road: 'chapel', near: [-131, -8] }, b: { road: 'mill', near: [-100, 4] }, via: [[-118, -4]] },
  { key: 'print', name: 'Print Alley', kind: 'path', a: { road: 'lantern-w', near: [36, 94] }, b: { road: 'market-d', near: [36, 50] }, via: [[30, 72]] },
  { key: 'fountain', name: 'Fountain Passage', kind: 'path', a: { road: 'lantern-e', near: [100, 106] }, b: { road: 'market-e', near: [96, 62] }, via: [[104, 84]] },
  { key: 'beachwalk', name: 'Beach Walk', kind: 'bikeway', a: { road: 'corniche-w', near: [-206, 172] }, b: { road: 'corniche-b', near: [-92, 182] }, via: [[-180, 186, 2.6], [-146, 191, 2.2], [-114, 192, 2.4]] },
  { key: 'forest-w', name: 'Forest Trail', kind: 'trail', a: { road: 'west-low', near: [-146, -92] }, b: 'glade', via: [[-116, -108, 18], [-78, -132, 17]] },
  { key: 'forest-e', name: 'Forest Trail', kind: 'trail', a: 'glade', b: { road: 'east-low', near: [120, -102] },
    via: [[-18, -160, 15.6], [14, -140, 14], [54, -122, 13], [90, -112, 13]], bridge: { style: 'foot', reach: 3 } },
  { key: 'falls-a', name: 'Falls Trail', kind: 'trail', a: 'glade', b: 'ford', via: [[-50, -175, 18]] },
  { key: 'falls-b', name: 'Falls Trail', kind: 'trail', a: 'ford', b: 'basin', via: [[-38, -209, 23.05], [-22, -230, 26.25], [-11, -243, 28.4]] },
  { key: 'mist', name: 'Mist Bridge', kind: 'trail', a: 'basin', b: { road: 'pass', near: [53, -260] },
    via: [[24, -247, 30.8], [35, -240, 33.8], [51, -238, 37.6], [68, -241, 41.4], [79, -247, 44.3], [70, -253, 46.9], [59, -255.5, 49.5]], bridge: { style: 'foot', reach: 2.5 } },
  { key: 'summit', name: 'Summit Trail', kind: 'trail', a: 'ford', b: { road: 'pass', near: [-45, -283] },
    via: [[-60, -196, 22.95], [-73, -204, 26.7], [-75, -215, 29.9], [-62, -220, 33], [-47, -222, 36.3], [-39, -229, 38.8], [-41, -239.5, 41.5], [-50, -246, 44.5], [-61, -253, 47.9], [-51, -259, 50.85], [-45, -268, 53.65]] },
  { key: 'village-steps', name: 'Bell Steps', kind: 'path', a: { road: 'well', near: [174, -114] }, b: { road: 'terrace-n', near: [177, -132] }, via: [[178, -122]] },
  { key: 'halt', name: 'Halt Path', kind: 'path', a: { road: 'hill', near: [-252, 0] }, b: 'halt', via: [[-267, 1.4, 11.6], [-275, 6.6, 11.52]] },
];

/** The river, from the mountains to the ocean: x, z, half width, water level. */
export const RIVER: [number, number, number, number][] = [
  [14, -420, 4, 66], [12, -352, 4, 60], [10, -318, 4, 54], [19, -300, 4.6, 49.8],
  // The falls: a high curtain, a ledge, a second leap and the pool below.
  [20, -296, 5, 41.6], [21, -289.5, 5.8, 40.8], [21.4, -285.5, 6, 32.2], [20.4, -276, 7.4, 31.4], [10, -248, 5, 27], [-24, -212, 5.4, 19.5], [-34, -170, 6, 12.8], [-12, -130, 6.4, 8.6],
  [-34, -92, 7.2, 5.4], [-62, -46, 8, 3.9], [-60, 2, 8.6, 2.9], [-38, 44, 9, 2.1], [-46, 92, 10, 1.4],
  [-28, 134, 12, 0.8], [-10, 164, 15, 0.46], [-4, 200, 20, 0.38], [0, 250, 32, 0.3],
];

/** The shoreline, west to east: x, z. South of it is the ocean. */
export const COAST: [number, number][] = [
  [-900, 40], [-460, 120], [-330, 160], [-280, 186], [-238, 200], [-190, 212], [-130, 217], [-70, 214], [-24, 206],
  [24, 200], [80, 196], [150, 192], [216, 188], [290, 184], [360, 170], [520, 130], [900, 60],
];

export interface DistrictPlan { id: string; name: string; note: string; x: number; z: number; r: number; tint: number }
export const DISTRICTS: DistrictPlan[] = [
  { id: 'downtown', name: 'Downtown', note: 'Lantern Street, Harbour Street and Evening Square', x: 76, z: 82, r: 62, tint: 0xd99a5b },
  { id: 'park', name: 'Central Park', note: 'Lawns, the pond and the river path', x: 14, z: -20, r: 46, tint: 0x7faf62 },
  { id: 'oldtown', name: 'Old Town', note: "Bakers' Row, Fig Lane and Chapel Lane", x: -120, z: 46, r: 64, tint: 0xc77a58 },
  { id: 'hill', name: 'West Hill', note: 'Hillside homes along Hill Road', x: -232, z: -30, r: 56, tint: 0xb9a36a },
  { id: 'beach', name: 'Willow Beach', note: 'The broad beach below the Corniche', x: -140, z: 190, r: 62, tint: 0xe9cf93 },
  { id: 'marina', name: 'Marina', note: 'Harbour Bridge and the boats', x: 66, z: 178, r: 48, tint: 0x6fa9b8 },
  { id: 'orchard', name: 'Orchard Park', note: 'Family homes near the park', x: 130, z: -30, r: 46, tint: 0xa9bd6e },
  { id: 'village', name: 'Hillside Village', note: 'Terraces below the mountain', x: 160, z: -128, r: 46, tint: 0xc08f6f },
  { id: 'industry', name: 'Port & Works', note: 'Workshops, warehouses and the port', x: 158, z: 116, r: 48, tint: 0x8d99a0 },
  { id: 'airport', name: 'Airport', note: 'The terminal and the runway by the sea', x: 262, z: 40, r: 60, tint: 0x9fb6c6 },
  { id: 'mountain', name: 'Cloud Pass', note: 'Hairpins, the falls and the summit lookout', x: -40, z: -250, r: 90, tint: 0x7f94a0 },
];

/** Ground levelled for something other than a road: a rectangle turned by `rot`. */
export interface PadPlan { key: string; x: number; z: number; w: number; d: number; rot: number; y: number }
export const PADS: PadPlan[] = [
  { key: 'runway', x: 300, z: 40, w: 52, d: 252, rot: 0, y: 4.5 },
  { key: 'garage', x: 230.5, z: -1, w: 31, d: 46, rot: 0, y: 4.62 },
  { key: 'terminal', x: 260, z: 34, w: 36, d: 96, rot: 0, y: 4.5 },
  { key: 'lookout', x: -56, z: -300, w: 30, d: 12, rot: 0, y: 57.5 },
  { key: 'green', x: 161, z: -122.5, w: 25, d: 15, rot: 0, y: 14.3 },
  { key: 'halt', x: -272.5, z: -5, w: 16, d: 27, rot: 0, y: 11.5 },
];

/**
 * The railway: two short lines, each from its buffers north into the hills, and the same train on both.
 * Between the two portals it runs under the mountains. `y` is the trackbed at the buffers and at the portal.
 */
export interface RailPlan { key: 'airport' | 'westgate'; name: string; x: number; buffers: number; portal: number; y: [number, number]; level: number; platform: [number, number] }
export const RAILS: RailPlan[] = [
  { key: 'airport', name: 'Airport Station', x: 251.4, buffers: 15, portal: -80, y: [4.5, 6.2], level: -14, platform: [-13, 14] },
  { key: 'westgate', name: 'Westgate Halt', x: -284, buffers: 6, portal: -47, y: [11.2, 9.7], level: -20, platform: [-20, 4] },
];
/** Height of the trackbed at z. */
export function railY(r: RailPlan, z: number) {
  const u = Math.min(1, Math.max(0, (r.level - z) / (r.level - r.portal)));
  return r.y[0] + (r.y[1] - r.y[0]) * u * u * (3 - 2 * u);
}
/** The line whose bed or cutting lies within `gap` of a point. */
export const railAt = (x: number, z: number, gap = 0) => RAILS.find(r => Math.abs(x - r.x) < 2.6 + gap && z > r.portal - gap && z < r.buffers + 1.6 + gap);

type Poly = [number, number][];
/** A neighbourhood whose ground is paved between the buildings, as far as `depth` metres from a street. */
export interface TownPlan { key: string; poly: Poly; depth: number; tone: number; turn: number }
export const TOWNS: TownPlan[] = [
  { key: 'downtown', depth: 11.5, tone: 0xb3a187, turn: 0.1, poly: [[-8, 48], [2, 43], [36, 41], [66, 50], [96, 53], [126, 41], [146, 40], [150, 74], [142, 106], [118, 128], [118, 160], [76, 168], [42, 164], [34, 142], [4, 116], [-10, 88], [-12, 62]] },
  { key: 'oldtown', depth: 9.5, tone: 0xa98468, turn: -0.28, poly: [[-150, 162], [-118, 168], [-82, 164], [-84, 134], [-63, 106], [-63, 88], [-77, 66], [-73, 42], [-76, 24], [-84, -6], [-110, -2], [-126, 0], [-148, 8], [-160, 30], [-184, 40], [-184, 62], [-154, 64], [-148, 92], [-170, 122], [-170, 142]] },
  { key: 'airfield', depth: 15, tone: 0xb9ab94, turn: 0, poly: [[243, 19], [262, 19], [262, 82], [236, 82], [234, 46], [240, 32]] },
];
export interface PlazaPlan { key: string; name: string; poly: Poly; tone: number; cx: number; cz: number; laid: 'rings' | 'slabs' | 'setts'; /** Height of the shops' floors round it, where that is not the lie of the land. */ y?: number }
/** Places to stop. Buildings and trees keep out of them; the paving, furniture and map read them from here. */
export const PLAZAS: PlazaPlan[] = [
  { key: 'evening', name: 'Evening Square', poly: [[69, 18.5], [106, 18.5], [110, 48], [66, 48]], tone: 0xcdb08a, cx: 87, cz: 32, laid: 'rings' },
  { key: 'oldtown', name: 'Old Town Square', poly: [[-134, 25], [-128, 22], [-109, 23], [-106, 46], [-134, 46]], tone: 0xb98f70, cx: -120, cz: 34, laid: 'rings' },
  { key: 'clock', name: 'Clock Corner', poly: [[-109, 23], [-90, 18], [-86, 38], [-102, 46], [-106, 46]], tone: 0xc09a7c, cx: -97, cz: 34, laid: 'slabs' },
  { key: 'print', name: 'Print Court', poly: [[20, 64], [27, 61], [45, 63], [47, 76], [43, 86], [24, 87], [19, 78]], tone: 0xa9947a, cx: 38, cz: 74, laid: 'setts' },
  { key: 'skyline', name: 'Skyline Court', poly: [[245.4, 20], [259, 20], [259, 30], [248.6, 30.4], [248.6, 80], [244.6, 80], [240.6, 68], [238.2, 57], [238, 46], [241.6, 34]], tone: 0xcbbd9f, cx: 243.4, cz: 44, y: 4.5, laid: 'slabs' },
];

/**
 * Where a business stands. On a street: how far along which road, and on which side of it (1 is right
 * of the way the road is written). On a square: the middle of its front, and the way it faces.
 */
export type LotPlan = { id: string; setback?: number } & (
  { road: string; at: number; side: 1 | -1; square?: undefined } |
  { square: string; x: number; z: number; face: number });
/** The player's own plot, across the road from Central Park. */
export const HOME_PLOT: LotPlan = { id: 'home', road: 'park-m', at: 32, side: -1 };
/** Public car parks: in at one end, out at the other, with bays along the back. The way out has to meet the road short of the next stop line. */
export type CarParkPlan = Extract<LotPlan, { road: string }> & { name: string; bays: number; style: 'wall' | 'hedge' | 'dune' };
export const CAR_PARKS: CarParkPlan[] = [
  { id: 'park-bridge', name: 'Market Bridge car park', road: 'market-d', at: 25.4, side: -1, bays: 3, style: 'wall' },
  { id: 'park-green', name: 'Central Park car park', road: 'park-m', at: 40, side: 1, bays: 5, style: 'hedge' },
  { id: 'park-street', name: 'Park Street car park', road: 'parkstreet', at: 54, side: -1, bays: 4, style: 'hedge' },
  { id: 'park-beach', name: 'Palm Beach car park', road: 'corniche-w', at: 46, side: -1, bays: 5, style: 'dune' },
  { id: 'park-harbour', name: 'Harbour car park', road: 'corniche-e', at: 45, side: 1, bays: 4, style: 'dune' },
];
/** Valley Rescue: the fire engine, the ambulance and the police car stand here nose out, ready to go. */
export const RESCUE: Extract<LotPlan, { road: string }> = { id: 'rescue', road: 'port-n', at: 38, side: 1 };
export const LOTS: LotPlan[] = [
  // Downtown
  { id: 'burger', road: 'harbour-n', at: 28, side: 1 },
  { id: 'boba', road: 'market-d', at: 13, side: 1 },
  { id: 'coffee', road: 'quay-n', at: 22, side: 1 },
  { id: 'noodles', road: 'lantern-w', at: 26, side: 1 },
  { id: 'arcade', road: 'lantern-e', at: 41, side: 1 },
  { id: 'electronics', road: 'lantern-e', at: 52, side: -1 },
  { id: 'fashion', road: 'harbour-s', at: 27, side: 1 },
  { id: 'pizza', road: 'quay-s', at: 24, side: 1 },
  { id: 'cinema', square: 'evening', x: 87.5, z: 18.1, face: 0 },
  // Old Town and the parks
  { id: 'bakery', road: 'bakers', at: 100, side: 1 },
  { id: 'supermarket', road: 'park-e', at: 46, side: -1 },
  // The coast
  { id: 'icecream', road: 'corniche-b', at: 16, side: -1 },
  { id: 'gym', road: 'corniche-b', at: 44, side: -1 },
  { id: 'hotel', road: 'corniche-m', at: 25, side: -1 },
  { id: 'mall', road: 'corniche-e', at: 47.5, side: -1 },
  { id: 'carwash', road: 'corniche-e', at: 15.6, side: -1 },
  // The main road and the port
  { id: 'petrol', road: 'market-l', at: 36.9, side: -1 },
  { id: 'furniture', road: 'port-n', at: 35, side: -1 },
  { id: 'factory', road: 'port-s', at: 49, side: 1 },
  { id: 'warehouse', road: 'cargo', at: 125, side: -1 },
  // The airport
  { id: 'airport', square: 'skyline', x: 248, z: 52, face: -Math.PI / 2 },
];

/** Where a new visitor starts: on the pavement at Bridge Place, facing downtown. */
export const SPAWN = { x: 17, z: 36.4, rot: 1.2 };

/** Somewhere a bus or a taxi draws in: beside one lane of a road, on the kerb to its left. */
export interface KerbPlan { name: string; road: string; dir: 1 | -1; at: number }
export const BUS_STOPS: Record<string, KerbPlan> = {
  square: { name: 'Evening Square', road: 'market-e', dir: 1, at: 24 }, airport: { name: 'Valley Airport', road: 'market-t', dir: 1, at: 23 },
  harbour: { name: 'Harbour Mall', road: 'corniche-e', dir: -1, at: 18 },
  marina: { name: 'Lantern Marina', road: 'corniche-m', dir: -1, at: 38 }, pier: { name: 'The Long Pier', road: 'corniche-h', dir: -1, at: 50 },
  beach: { name: 'Palm Beach', road: 'corniche-b', dir: -1, at: 42 }, cape: { name: 'Cape Point', road: 'corniche-w', dir: -1, at: 34 },
  westway: { name: 'Westgate Halt', road: 'westway', dir: 1, at: 34 }, chapel: { name: 'Chapel Green', road: 'park-w', dir: 1, at: 36 },
  park: { name: 'Central Park', road: 'park-b', dir: 1, at: 78 }, home: { name: 'Park Side', road: 'park-m', dir: 1, at: 30 },
  village: { name: 'Hillside Village', road: 'terrace-n', dir: 1, at: 34 }, orchard: { name: 'Orchard Walk', road: 'park-o', dir: -1, at: 28 },
  parkstreet: { name: 'Park Street', road: 'parkstreet', dir: -1, at: 62 }, bridge: { name: 'Market Bridge', road: 'market-d', dir: -1, at: 28 },
  lantern: { name: 'Lantern Street', road: 'lantern-w', dir: 1, at: 34 }, works: { name: 'The Works', road: 'station-s', dir: 1, at: 34 },
  gardens: { name: 'Orchard Homes', road: 'orchard', dir: 1, at: 62 }, hillfoot: { name: 'Hillfoot Market', road: 'park-e', dir: 1, at: 34 },
};
/** The bus lines, each a round trip that never turns back on itself. `buses` run on it at once. */
export const BUS_LINES = [
  { no: '1', name: 'Coast & Airport', color: 0x2f7f7a, buses: 3, stops: ['square', 'airport', 'harbour', 'marina', 'pier', 'beach', 'cape', 'westway', 'chapel', 'park', 'home', 'parkstreet'] },
  { no: '2', name: 'Village & Town', color: 0xb24d3e, buses: 2, stops: ['village', 'orchard', 'parkstreet', 'bridge', 'lantern', 'works', 'gardens', 'hillfoot'] },
];
/** Where taxis wait. One stands at each; there is always a rank free for the next. */
export const TAXI_RANKS: KerbPlan[] = [
  { name: 'Airport taxis', road: 'market-t', dir: -1, at: 23 }, { name: 'Evening Square taxis', road: 'market-e', dir: -1, at: 26 }, { name: 'Marina taxis', road: 'corniche-h', dir: 1, at: 88 },
  { name: 'Old Town taxis', road: 'market-o', dir: 1, at: 28 }, { name: 'Village taxis', road: 'terrace-n', dir: -1, at: 26 }, { name: 'Beach taxis', road: 'corniche-b', dir: 1, at: 30 },
];
