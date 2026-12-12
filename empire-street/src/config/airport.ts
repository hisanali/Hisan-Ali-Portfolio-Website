import { SKYLINE } from './airfield';
import type { BusinessDef, ServiceDef, ShelfDef, TableDef } from './types';

// Airport: passengers pick up something from duty-free, check in for a boarding pass and drop
// a suitcase on the bag belt, then wait in the gate lounge. A plane leaves on a timetable
// whether the lounge is full or not: the airline pays a fee for every passenger who boards,
// and pays less for a passenger whose suitcase did not make it into the hold. The baggage
// handlers (or the player) carry the bags from the belt to the hold before the doors close.

const DUTY_FREE: ServiceDef['browse'] = [
  { shelf: 'souvenirShelf', chance: 0.45, max: 2 },
  { shelf: 'chocolateShelf', chance: 0.45, max: 2 },
];

function desk(n: number, x: number, extra: Partial<ServiceDef> = {}): ServiceDef {
  return {
    type: 'service', id: 'desk' + n, name: 'Check-in Desk ' + n, kind: 'counter', lane: 'checkin', x, z: -7.0,
    menu: [{ product: 'boarding', weight: 0, every: true }],
    server: [x + 0.4, -8.15], stock: [x - 1.0, -7.0], restock: [x - 1.0, -8.15], cash: [x + 2.8, -8.4],
    queue: { start: [x + 0.4, -5.8], step: [0, 1], max: 4 },
    browse: DUTY_FREE,
    interval: 6.5, orderMin: 0, orderMax: 0, priceMult: 1,
    dineIn: true, needsSeat: true, drops: { product: 'suitcase', at: 'bagbelt' },
    ...extra,
  };
}

function row(n: number, x: number, z: number, cost = 0, after: string[] = []): TableDef {
  const def: TableDef = { type: 'table', id: 'row' + n, name: 'Gate Seats', model: 'seats', x, z, for: 'checkin', waitFor: 'flight' };
  if (cost) def.unlock = { cost, label: 'Gate Seats', after, pad: [x, z - 1.3] };
  return def;
}

function shelf(id: string, name: string, model: ShelfDef['model'], product: string, x: number, z: number, extra: Partial<ShelfDef> = {}): ShelfDef {
  return { type: 'shelf', id, name, model, x, z, product, cap: 8, browse: [x + 0.2, z + 1.2], restock: [x - 0.7, z + 1.25], ...extra };
}

export const AIRPORT: BusinessDef = {
  id: 'airport',
  name: 'Skyline International',
  kind: 'Airport',
  blurb: 'Check them in, get their bags on board, and wave the plane off on time.',
  icon: 'plane',
  district: 'international',
  lotX: SKYLINE.lotX,
  rent: 400_000_000,
  weather: { rain: 0.95, heat: 1.1, snow: 0.9 },
  buy: { cost: 4_000_000_000_000, label: 'Buy Airport', pad: [20, 1.5], requires: 'mall:unit5' },
  departures: { every: SKYLINE.period, fee: 10_000_000_000, hold: 'hold', door: [SKYLINE.gateX, -13.3], stand: [SKYLINE.standX, SKYLINE.standZ] },
  theme: {
    wall: 0xf4f7fa, wallTrim: 0x2f6fb5, floorA: 0xeef1f4, floorB: 0xe1e6eb,
    accent: 0x2f6fb5, accent2: 0xf2b134, counter: 0x2f4a6b, counterTop: 0xf8fafc,
    sign: 'SKYLINE INTERNATIONAL', signBg: '#2f6fb5', signFg: '#ffffff', uniform: 0x2f6fb5,
  },
  shell: { w: 40, d: 14, door: [19, 21] },
  products: [
    { id: 'boarding', name: 'Boarding Passes', item: 'boardingpass', price: 6_000_000_000, cost: 1_400_000_000 },
    { id: 'suitcase', name: 'Suitcases', item: 'suitcase', price: 0, cost: 0 },
    { id: 'souvenir', name: 'Souvenirs', item: 'souvenir', price: 3_600_000_000, cost: 900_000_000 },
    { id: 'chocolate', name: 'Chocolates', item: 'chocolate', price: 2_600_000_000, cost: 640_000_000 },
  ],
  stations: [
    { type: 'producer', id: 'printer', name: 'Boarding Pass Printer', model: 'printer', x: 1.8, z: -13.05, product: 'boarding', time: 1.6, cap: 8 },
    { type: 'producer', id: 'bagbelt', name: 'Bag Belt', model: 'carousel', x: 6.8, z: -13.0, product: 'suitcase', time: 1, cap: 12, fed: true },
    { type: 'producer', id: 'souvenirPallet', name: 'Duty-Free Delivery', model: 'pallet', tint: 0xe2507a, x: 11.4, z: -13.1, product: 'souvenir', time: 2.4, cap: 8,
      unlock: { cost: 650_000_000_000, label: 'Duty-Free Delivery', after: ['handler1'], pad: [11.4, -10.9] } },
    { type: 'producer', id: 'chocolatePallet', name: 'Chocolate Delivery', model: 'pallet', tint: 0x7a4a2a, x: 14.6, z: -13.1, product: 'chocolate', time: 2.4, cap: 8,
      unlock: { cost: 950_000_000_000, label: 'Chocolate Delivery', after: ['stocker'], pad: [14.6, -10.9] } },

    desk(1, 4.4),
    desk(2, 10.4, { unlock: { cost: 800_000_000_000, label: 'Second Check-in Desk', after: ['row2'], pad: [10.4, -4.6] } }),

    shelf('souvenirShelf', 'Duty-Free Souvenirs', 'display', 'souvenir', 15.6, -4.4,
      { unlock: { cost: 500_000_000_000, label: 'Duty-Free Shop', after: ['souvenirPallet'], pad: [15.6, -3.2] } }),
    shelf('chocolateShelf', 'Duty-Free Chocolates', 'vitrine', 'chocolate', 15.6, -7.8,
      { unlock: { cost: 700_000_000_000, label: 'Chocolate Counter', after: ['chocolatePallet'], pad: [15.6, -6.6] } }),
    { type: 'shelf', id: 'hold', name: "Plane's Hold", model: 'hold', x: 23.0, z: -13.1, product: 'suitcase', cap: 18, browse: [23.2, -11.9], restock: [23.0, -11.75] },

    row(1, 27.0, -10.4),
    row(2, 31.4, -10.4, 350_000_000_000, ['agent1']),
    row(3, 35.8, -10.4, 550_000_000_000, ['handler1']),
    row(4, 27.0, -6.8, 750_000_000_000, ['agent2']),
    row(5, 31.4, -6.8, 1_000_000_000_000, ['row4']),
    row(6, 35.8, -6.8, 1_300_000_000_000, ['handler2']),
  ],
  staff: [
    { id: 'agent1', title: 'Check-in Agent', role: 'server', station: 'desk1', home: [4.8, -8.15], wage: 120_000_000,
      outfit: { shirt: 0x2f6fb5, pants: 0x22262e, hat: 'cap', hatColor: 0xf2b134 },
      unlock: { cost: 300_000_000_000, label: 'Hire Check-in Agent', pad: [7.0, -5.0] } },
    { id: 'handler1', title: 'Baggage Handler', role: 'hauler', home: [9.4, -10.8], wage: 130_000_000, baseCarry: 4,
      routes: [{ product: 'suitcase', from: ['bagbelt'], to: ['hold'] }],
      outfit: { shirt: 0xf28a2e, pants: 0x2f3542, hat: 'cap', hatColor: 0xf2b134 },
      unlock: { cost: 450_000_000_000, label: 'Hire Baggage Handler', after: ['row2'], pad: [19.0, -11.0] } },
    { id: 'runner', title: 'Pass Runner', role: 'hauler', home: [2.6, -10.6], wage: 120_000_000, baseCarry: 6,
      routes: [{ product: 'boarding', from: ['printer'], to: ['desk1', 'desk2'] }],
      outfit: { shirt: 0xf8fafc, pants: 0x2f4a6b, hat: 'cap', hatColor: 0x2f6fb5 },
      unlock: { cost: 600_000_000_000, label: 'Hire Pass Runner', after: ['row3'], pad: [1.6, -8.6] } },
    { id: 'stocker', title: 'Duty-Free Clerk', role: 'hauler', home: [12.8, -10.6], wage: 130_000_000, baseCarry: 4,
      routes: [
        { product: 'souvenir', from: ['souvenirPallet'], to: ['souvenirShelf'] },
        { product: 'chocolate', from: ['chocolatePallet'], to: ['chocolateShelf'] },
      ],
      outfit: { shirt: 0xe2507a, pants: 0x22262e, hat: 'cap', hatColor: 0x2f6fb5 },
      unlock: { cost: 700_000_000_000, label: 'Hire Duty-Free Clerk', after: ['souvenirShelf'], pad: [17.6, -9.6] } },
    { id: 'agent2', title: 'Check-in Agent', role: 'server', station: 'desk2', home: [10.8, -8.15], wage: 125_000_000,
      outfit: { shirt: 0x2f6fb5, pants: 0x22262e, hat: 'cap', hatColor: 0x22262e },
      unlock: { cost: 900_000_000_000, label: 'Hire Second Check-in Agent', after: ['desk2'], pad: [13.0, -5.0] } },
    { id: 'handler2', title: 'Baggage Handler', role: 'hauler', home: [20.0, -10.8], wage: 135_000_000, baseCarry: 4,
      routes: [{ product: 'suitcase', from: ['bagbelt'], to: ['hold'] }],
      outfit: { shirt: 0xf28a2e, pants: 0x2f3542, hat: 'cap', hatColor: 0x2f6fb5 },
      unlock: { cost: 1_100_000_000_000, label: 'Hire Second Baggage Handler', after: ['row5'], pad: [21.0, -9.0] } },
    { id: 'manager', title: 'Airport Manager', role: 'manager', home: [38.0, -2.8], wage: 600_000_000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0xf2b134 },
      unlock: { cost: 8_000_000_000_000, label: 'Hire Airport Manager', after: ['row6', 'chocolateShelf', 'runner'], pad: [37.4, -4.4] } },
  ],
  upgrades: [
    { id: 'price', name: 'Premium Lounge', desc: '+12% prices and fees', icon: 'tag', effect: 'price', base: 200_000_000_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Faster Printers', desc: 'Passes and deliveries come quicker', icon: 'clock', effect: 'prodSpeed', base: 170_000_000_000, growth: 1.55 },
    { id: 'prodCap', name: 'Longer Bag Belt', desc: '+2 capacity at the printer and belt', icon: 'tray', effect: 'prodCap', base: 140_000_000_000, growth: 1.5 },
    { id: 'traffic', name: 'New Routes', desc: '+12% passengers', icon: 'megaphone', effect: 'traffic', base: 300_000_000_000, growth: 1.6 },
    { id: 'checkout', name: 'Self Bag Drop', desc: 'Quicker check-in', icon: 'register', effect: 'checkout', base: 240_000_000_000, growth: 1.55, after: 'agent1' },
    { id: 'staff', name: 'Ground Crew Drills', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 300_000_000_000, growth: 1.6, after: 'agent1' },
  ],
  goals: [
    ['@boarding', 'Carry boarding passes from the printer to the check-in desk'],
    ['@suitcase', "Carry suitcases from the bag belt to the plane's hold"],
    ['@flight', 'See a flight off with passengers on board'],
    ['agent1', 'Hire a check-in agent'],
    ['row2', 'Add more gate seats'],
    ['handler1', 'Hire a baggage handler'],
    ['row3', 'Add more gate seats'],
    ['runner', 'Hire a pass runner'],
    ['souvenirPallet', 'Order duty-free stock'],
    ['souvenirShelf', 'Open the duty-free shop'],
    ['stocker', 'Hire a duty-free clerk'],
    ['row4', 'Add more gate seats'],
    ['desk2', 'Open a second check-in desk'],
    ['agent2', 'Hire a second check-in agent'],
    ['row5', 'Add more gate seats'],
    ['handler2', 'Hire a second baggage handler'],
    ['row6', 'Fill the gate lounge'],
    ['manager', 'Hire an airport manager'],
  ],
};
