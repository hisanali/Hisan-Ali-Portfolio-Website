// Al Noor International Airport: the single source of positions for every drawing.
// Game coordinates: 1 unit = 1 metre. +X east, +Z south, +Y up. Origin O is the datum
// marker in the centre of the forecourt plaza. Every sheet reads from this file, so the
// master map and the Gate A01 drawings cannot drift apart.

export const WORLD = { x0: -3000, x1: 3000, z0: -2300, z1: 1900 };

// Noor Airways Aster 360 (fictional narrow-body). Metres.
export const ASTER = { name: 'Aster 360', length: 38.6, span: 35.4, height: 12.1, fuselage: 3.9, sill: 3.4, holdSill: 2.0, seats: 174, doorL1: 5.5, holdFwd: 9.5, holdAft: 28.5, noseGear: 5.0, mainGear: 18.6 };
export const TRACTOR = { length: 3.2, width: 1.5, height: 1.95 };
export const CART = { length: 3.0, width: 1.5, height: 1.85, pitch: 3.9 };
export const LOADER = { length: 7.6, width: 2.0 };
export const CATERING = { length: 8.0, width: 2.5 };

export const ZONES = [
  { id: 'A', name: 'Main Terminal', ar: 'المبنى الرئيسي', at: [0, -235], box: [-340, -440, 340, -120], does: 'Check-in hall, security, departures lounge and frontal gates A01 to A08. Gate A01 is the Phase 01 play space.' },
  { id: 'B', name: 'North Concourse', ar: 'الردهة الشمالية', at: [0, -590], box: [-160, -850, 160, -430], does: 'Pier with narrow-body gates B01 to B12 and a glazed rotunda lounge at its head.' },
  { id: 'C', name: 'East Concourse', ar: 'الردهة الشرقية', at: [720, -270], box: [320, -440, 930, -230], does: 'Linear concourse with narrow-body gates C01 to C11, served from the apron taxilane.' },
  { id: 'D', name: 'West Concourse', ar: 'الردهة الغربية', at: [-610, -220], box: [-930, -440, -320, -180], does: 'Long-haul concourse with wide-body gates D01 to D06 and twin boarding bridges.' },
  { id: 'E', name: 'Remote Apron', ar: 'ساحة الوقوف البعيدة', at: [1235, -640], box: [990, -810, 1480, -460], does: 'Bus-served stands E01 to E08 for overflow, night parking and later towing missions.' },
  { id: 'F', name: 'Cargo Village', ar: 'قرية الشحن', at: [-1550, -430], box: [-1960, -830, -1090, -240], does: 'Cargo terminal, freighter stands F01 to F04, cold store and the landside truck yard.' },
  { id: 'G', name: 'Maintenance Base', ar: 'قاعدة الصيانة', at: [1790, -515], box: [1590, -830, 2160, -370], does: 'Noor Technics hangar, wash bay and engine run-up bay behind blast walls.' },
  { id: 'H', name: 'Equipment Depot', ar: 'مستودع المعدات', at: [1150, -335], box: [990, -430, 1520, -240], does: 'Ground equipment garage, charging lines, workshop and the flight kitchen dock.' },
  { id: 'I', name: 'Administration and Tower', ar: 'الإدارة وبرج المراقبة', at: [535, -130], box: [420, -205, 650, -55], does: 'Airport offices, operations centre and the 78 m control tower.' },
  { id: 'J', name: 'Parking', ar: 'مواقف السيارات', at: [-180, 110], box: [-720, 10, 310, 330], does: 'Car parks P1 and P2 beside the forecourt and the shaded long-stay field P3.' },
  { id: 'K', name: 'Hotel', ar: 'الفندق', at: [470, 100], box: [370, 20, 590, 190], does: 'Al Noor Gateway Hotel, a crescent block joined to the terminal by a shaded walkway.' },
  { id: 'L', name: 'Staff Facilities', ar: 'مرافق الموظفين', at: [-500, -85], box: [-640, -165, -370, -20], does: 'Staff centre with lockers, canteen, training rooms, prayer room and Staff Gate 1.' },
  { id: 'M', name: 'Airfield', ar: 'ساحة الطيران', at: [-760, -1060], box: [-2200, -1330, 2000, -850], does: 'Runway 09/27, taxiways Alpha and Bravo, fire station, lights, beacons and the perimeter.' },
  { id: 'N', name: 'Al Noor Boulevard', ar: 'جادة النور', at: [250, 640], box: [-150, -110, 800, 900], does: 'Palm-lined approach from the coastal expressway to the forecourt, with the Light Fountain roundabout.' }
];

// Stands. heading: where the nose points, degrees clockwise from north. nose: [X, Z].
function row(prefix, n0, count, start, step, heading, type = 'N') {
  return Array.from({ length: count }, (_, i) => ({ id: prefix + String(n0 + i).padStart(2, '0'), nose: [start[0] + step[0] * i, start[1] + step[1] * i], heading, type }));
}
export const GATES = [
  ...row('A', 1, 4, [140, -352], [46, 0], 180),          // main terminal, east of the pier
  ...row('A', 5, 4, [-140, -352], [-46, 0], 180),        // main terminal, west of the pier
  ...row('B', 1, 6, [62, -480], [0, -50], 270),          // pier, east face
  ...row('B', 7, 6, [-62, -480], [0, -50], 90),          // pier, west face
  ...row('C', 1, 11, [366, -322], [50, 0], 180),         // east concourse
  ...row('D', 1, 6, [-372, -274], [-88, 0], 180, 'W'),   // west concourse, wide-body
  ...row('E', 1, 8, [1048, -520], [54, 0], 0),           // remote apron, nose out to the north taxilane
  ...row('F', 1, 4, [-1790, -520], [140, 0], 180, 'W')   // cargo
];
export const A01 = GATES[0];

// Everything on Stand A01, in world metres. Aircraft points south at the terminal.
const nx = A01.nose[0], nz = A01.nose[1];
export const STAND = {
  facadeZ: -330, roadZ: [-340, -332], lane: [111, 115.5], rear: -402, taxilaneZ: -425,
  stop: [nx, nz - ASTER.noseGear],                         // nose wheel stop mark
  doorL1: [nx + 1.95, nz - ASTER.doorL1], doorR1: [nx - 1.95, nz - ASTER.doorL1],
  holdAft: [nx - 1.95, nz - ASTER.holdAft], holdFwd: [nx - 1.95, nz - ASTER.holdFwd],
  rotunda: [160, -344], cab: [144.6, nz - ASTER.doorL1],
  loader: { tip: [nx - 2.0, nz - ASTER.holdAft], rear: [nx - 9.6, nz - ASTER.holdAft] },
  catering: { tip: [nx - 2.1, nz - ASTER.doorL1], rear: [nx - 11.2, nz - ASTER.doorL1] },
  cartBox: { x: [126.5, 129.1], z: [-392.6, -376.4], centre: 127.8 },
  train: { tractor: [127.8, -378.5], carts: [[127.8, -382.5], [127.8, -386.4], [127.8, -390.3]] }, // parked, heading south
  crewDoor: [70, -330], zebraX: 70, bay: [66, -347],
  dock: { x: [79, 98], z: [-330, -325.4], tractor: [94, -327.7], carts: [[90, -327.7], [86.1, -327.7], [82.2, -327.7]] },
  masts: [[118, -343], [168, -343]], gpu: [147.5, -348.5], hydrant: [147, -371],
  detail: { x: [50, 192], z: [-434, -306] }             // extent of the enlarged drawing
};

// Mission 01 route, as waypoints in world metres. kind: walk | drive | tow.
export const MISSION = {
  walk: [[70, -322], [70, -330], [70, -341], [66.8, -344.6]],
  drive: [[66, -347], [66, -341], [66, -334, 'arc'], [73, -334], [86, -334], [89, -334, 'arc'], [90, -330.8], [91, -327.7, 'arc'], [94, -327.7]],
  tow: [[94, -327.7], [98, -327.7, 'arc'], [100, -330.8], [102, -334, 'arc'], [106, -334], [113.2, -334, 'arc'], [113.2, -341], [113.2, -393.5], [113.2, -401, 'arc'], [120.5, -401], [127.8, -401, 'arc'], [127.8, -393.5], [127.8, -378.5]]
};

export const STEPS = [
  { n: 1, at: [70, -322], t: 'Clock in', d: 'Ramp Crew Room RC-A. Read the board, take the radio and tablet, put on vest, gloves and ear defenders.', use: 'Use: locker, wall board, charging dock.' },
  { n: 2, at: [70, -336], t: 'Cross to the bays', d: 'Leave by the crew door and cross the service road on the marked crossing. Vehicles have priority off the crossing.', use: 'Walk. Look both ways prompt.' },
  { n: 3, at: [66, -347], t: 'Check the tractor', d: 'Walk round tractor T-07: tyres, hitch pin, charge level, beacon. Unplug the charger and take the seat.', use: 'Use: 4 check points, charger, seat.' },
  { n: 4, at: [94, -327.7], t: 'Couple three carts', d: 'Pull into the baggage dock ahead of the loaded carts, reverse on to the drawbar and drop the pin.', use: 'Reverse, align, Use: hitch pin.' },
  { n: 5, at: [106, -334], t: 'Tow along the road', d: 'Join the service road eastbound, hold the limit, signal, give way and turn into the A01 equipment lane.', use: 'Drive. Speed and give-way checks.' },
  { n: 6, at: [113.2, -372], t: 'Up the equipment lane', d: 'Keep the train inside the lane, clear of the wingtip cone line, at walking pace.', use: 'Drive. Lane and clearance checks.' },
  { n: 7, at: [120.5, -401], t: 'Turn behind the tail', d: 'Swing right through the marked turning arc behind the aircraft. The carts cut inside the tractor line.', use: 'Drive. Watch cart tracking.' },
  { n: 8, at: [127.8, -384], t: 'Park in the cart box', d: 'Roll south into the box and stop on the tractor stop line, short of the red wing line. Set the brake, uncouple.', use: 'Stop within tolerance, Use: brake, pin.' }
];

export const CAMERAS = [
  { id: 'C1', name: 'Shoulder follow', at: [72.4, -326.5], look: [70, -332], fov: 62, note: 'On foot. 1.6 m high, 2.4 m back. Collides with walls and vehicles.' },
  { id: 'C2', name: 'Tractor chase', at: [100.5, -343.5], look: [106, -334], fov: 68, note: 'Driving. 3.2 m high, 7 m back, eases with speed. Widens in turns so every cart stays in frame.' },
  { id: 'C3', name: 'Seat view', at: [113.2, -364], look: [113.2, -380], fov: 78, note: 'From the tractor seat, 1.45 m eye height. Mirrors show the carts.' },
  { id: 'C4', name: 'Parking overhead', at: [127.8, -384.5], look: [127.8, -384.5], fov: 40, note: 'Top-down assist over the cart box, 22 m up. Appears inside 20 m of the box, optional.' },
  { id: 'C5', name: 'Stand establishing', at: [100, -418], look: [140, -366], fov: 50, note: 'Mission start and end. 9 m high slow orbit that shows aircraft, bridge and facade together.' }
];
