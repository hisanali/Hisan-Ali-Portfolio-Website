import type { BusinessDef, TableDef } from './types';

// Hotel: the rooms are the business. Every guest checks in for a key card, and nobody is sent
// to reception unless a clean room is waiting, so the number of rooms and how fast they are
// turned around is what the hotel can earn. A guest sleeps, leaves the laundry on the floor
// and a tip on the bedside table, and the room earns nothing until housekeeping has been.

function room(n: number, x: number, z: number, extra: Partial<TableDef> = {}): TableDef {
  return { type: 'table', id: 'room' + n, name: 'Room ' + n, model: 'room', roomNumber: n, stay: [20, 26], x, z, ...extra };
}

const BACK = -10.3;
const FRONT = -5.2;

export const HOTEL: BusinessDef = {
  id: 'hotel',
  name: 'The Gilded Key',
  kind: 'Hotel',
  blurb: 'Eight rooms, one front desk. A room earns only while it is clean.',
  icon: 'bed',
  district: 'luxury',
  lotX: 326,
  rent: 9_000_000,
  weather: { rain: 1.2, heat: 1.1, snow: 1.3 },
  buy: { cost: 9_000_000_000, label: 'Buy Hotel', pad: [7.6, 1.5], requires: 'furniture:sofaFloor1' },
  theme: {
    wall: 0xf3ecf7, wallTrim: 0x5b3f8f, floorA: 0x7b2f45, floorB: 0x6d283c,
    accent: 0x5b3f8f, accent2: 0xe2b857, counter: 0x2c2238, counterTop: 0xfaf3e3,
    sign: 'THE GILDED KEY', signBg: '#2c2238', signFg: '#e2b857', uniform: 0x5b3f8f,
  },
  shell: { w: 20, d: 12, door: [6.6, 8.6] },
  products: [
    { id: 'room', name: 'Room Keys', item: 'keycard', price: 9_000_000, cost: 1_400_000 },
    { id: 'breakfast', name: 'Breakfast', item: 'tray', price: 2_400_000, cost: 700_000 },
    { id: 'champagne', name: 'Champagne', item: 'bottle', price: 3_600_000, cost: 1_100_000 },
  ],
  stations: [
    { type: 'producer', id: 'keys', name: 'Key Card Desk', model: 'keys', x: 1.5, z: -11.05, product: 'room', time: 2.4, cap: 6 },
    { type: 'producer', id: 'kitchen', name: 'Breakfast Kitchen', model: 'grill', x: 4.2, z: -11.05, product: 'breakfast', time: 2.6, cap: 6,
      unlock: { cost: 700_000_000, label: 'Breakfast Kitchen', after: ['receptionist'], pad: [4.2, -8.9] } },
    { type: 'producer', id: 'cellar', name: 'Champagne Delivery', model: 'pallet', tint: 0x2f6b4f, x: 7.1, z: -11.1, product: 'champagne', time: 2.2, cap: 6,
      unlock: { cost: 900_000_000, label: 'Champagne Delivery', after: ['porter'], pad: [7.1, -9.3] } },

    { type: 'service', id: 'reception', name: 'Reception', kind: 'counter', x: 4.6, z: -6.3,
      menu: [{ product: 'room', weight: 0, every: true }, { product: 'breakfast', weight: 1 }],
      server: [5.5, -7.45], stock: [3.8, -6.3], restock: [3.8, -7.45], cash: [7.7, -7.3],
      queue: { start: [5.5, -5.1], step: [0, 1], max: 5 },
      browse: [{ shelf: 'bar', chance: 0.45, max: 1 }],
      interval: 4.6, orderMin: 0, orderMax: 1, priceMult: 1, dineIn: true, needsSeat: true },

    { type: 'shelf', id: 'bar', name: 'Lobby Bar', model: 'bar', x: 1.5, z: -3.6, product: 'champagne', cap: 8,
      browse: [1.7, -2.4], restock: [0.8, -2.35],
      unlock: { cost: 800_000_000, label: 'Lobby Bar', after: ['cellar'], pad: [2.9, -2.4] } },

    room(1, 10.3, BACK),
    room(2, 12.9, BACK, { unlock: { cost: 600_000_000, label: 'Second Room', after: ['receptionist'], pad: [12.9, BACK + 2.1] } }),
    room(3, 15.5, BACK, { unlock: { cost: 800_000_000, label: 'Third Room', after: ['maid1'], pad: [15.5, BACK + 2.1] } }),
    room(4, 18.1, BACK, { unlock: { cost: 1_000_000_000, label: 'Fourth Room', after: ['kitchen'], pad: [18.1, BACK + 2.1] } }),
    room(5, 10.3, FRONT, { unlock: { cost: 1_200_000_000, label: 'Fifth Room', after: ['porter'], pad: [10.3, FRONT + 2.1] } }),
    room(6, 12.9, FRONT, { unlock: { cost: 1_400_000_000, label: 'Sixth Room', after: ['maid2'], pad: [12.9, FRONT + 2.1] } }),
    room(7, 15.5, FRONT, { unlock: { cost: 1_600_000_000, label: 'Seventh Room', after: ['room6'], pad: [15.5, FRONT + 2.1] } }),
    room(8, 18.1, FRONT, { unlock: { cost: 1_800_000_000, label: 'Eighth Room', after: ['steward'], pad: [18.1, FRONT + 2.1] } }),
  ],
  staff: [
    { id: 'receptionist', title: 'Receptionist', role: 'server', station: 'reception', home: [5.5, -7.45], wage: 6_000_000,
      outfit: { shirt: 0x5b3f8f, pants: 0x2c2238, hat: 'tie', hatColor: 0xe2b857 },
      unlock: { cost: 600_000_000, label: 'Hire Receptionist', pad: [7.0, -8.8] } },
    { id: 'maid1', title: 'Housekeeper', role: 'cleaner', home: [14.2, -7.9], wage: 5_500_000,
      outfit: { shirt: 0xfdfdf8, pants: 0x2c2238, hat: 'cap', hatColor: 0x5b3f8f },
      unlock: { cost: 700_000_000, label: 'Hire Housekeeper', after: ['room2'], pad: [9.4, -7.9] } },
    { id: 'porter', title: 'Porter', role: 'hauler', home: [2.6, -9.2], wage: 6_000_000, baseCarry: 4,
      routes: [
        { product: 'room', from: ['keys'], to: ['reception'] },
        { product: 'breakfast', from: ['kitchen'], to: ['reception'] },
      ],
      outfit: { shirt: 0x8f2f45, pants: 0x2c2238, hat: 'cap', hatColor: 0xe2b857 },
      unlock: { cost: 900_000_000, label: 'Hire Porter', after: ['kitchen'], pad: [2.2, -8.6] } },
    { id: 'maid2', title: 'Housekeeper', role: 'cleaner', home: [14.2, -2.4], wage: 5_800_000,
      outfit: { shirt: 0xfdfdf8, pants: 0x2c2238, hat: 'cap', hatColor: 0xe2b857 },
      unlock: { cost: 1_000_000_000, label: 'Hire Second Housekeeper', after: ['room5'], pad: [9.4, -2.4] } },
    { id: 'steward', title: 'Bar Steward', role: 'hauler', home: [6.6, -3.2], wage: 6_500_000, baseCarry: 4,
      routes: [
        { product: 'champagne', from: ['cellar'], to: ['bar'] },
        { product: 'breakfast', from: ['kitchen'], to: ['reception'] },
        { product: 'room', from: ['keys'], to: ['reception'] },
      ],
      outfit: { shirt: 0x2c2238, pants: 0x2c2238, hat: 'tie', hatColor: 0x8f2f45 },
      unlock: { cost: 1_300_000_000, label: 'Hire Bar Steward', after: ['bar'], pad: [4.6, -3.0] } },
    { id: 'manager', title: 'General Manager', role: 'manager', home: [0.9, -8.6], wage: 30_000_000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0xe2b857 },
      unlock: { cost: 11_000_000_000, label: 'Hire General Manager', after: ['room8', 'room7'], pad: [1.2, -5.6] } },
  ],
  upgrades: [
    { id: 'price', name: 'Five-Star Linen', desc: '+12% prices', icon: 'tag', effect: 'price', base: 1_200_000_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Faster Kitchen', desc: 'Key cards and breakfasts come quicker', icon: 'bolt', effect: 'prodSpeed', base: 900_000_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Trolleys', desc: '+2 capacity', icon: 'tray', effect: 'prodCap', base: 650_000_000, growth: 1.5 },
    { id: 'traffic', name: 'Travel Guide Listing', desc: '+12% guests', icon: 'megaphone', effect: 'traffic', base: 1_500_000_000, growth: 1.6 },
    { id: 'checkout', name: 'Express Check-In', desc: 'Quicker check-in', icon: 'register', effect: 'checkout', base: 1_200_000_000, growth: 1.55, after: 'receptionist' },
    { id: 'tips', name: 'Turndown Service', desc: '+20% tips from every room', icon: 'chair', effect: 'tips', base: 1_000_000_000, growth: 1.55 },
    { id: 'staff', name: 'Hospitality School', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 1_600_000_000, growth: 1.6, after: 'receptionist' },
  ],
  goals: [
    ['@room', 'Carry key cards from the desk at the back to reception'],
    ['receptionist', 'Hire a receptionist'],
    ['room2', 'Open a second room'],
    ['maid1', 'Hire a housekeeper to turn the rooms around'],
    ['kitchen', 'Build the breakfast kitchen'],
    ['room3', 'Open a third room'],
    ['porter', 'Hire a porter'],
    ['room4', 'Open a fourth room'],
    ['cellar', 'Order a champagne delivery'],
    ['room5', 'Open a fifth room'],
    ['bar', 'Put in the lobby bar'],
    ['maid2', 'Hire a second housekeeper'],
    ['steward', 'Hire a bar steward'],
    ['room6', 'Open a sixth room'],
    ['room7', 'Open a seventh room'],
    ['room8', 'Open the last room'],
    ['manager', 'Hire a general manager'],
  ],
};
