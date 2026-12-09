import type { BusinessDef, TableDef } from './types';

// Gym: a day pass comes with a fresh towel, so the laundry has to keep up with the front desk.
// Visitors work out on the machines, leave their towel behind, and some of them enjoy it
// enough to join. Members pay a fee every morning whether they turn up or not, and every
// machine on the floor makes room for more of them.

function treadmill(id: string, x: number, z: number, extra: Partial<TableDef> = {}): TableDef {
  return { type: 'table', id, name: 'Treadmill', model: 'treadmill', stay: [9, 13], x, z, ...extra };
}

function weights(id: string, x: number, z: number, extra: Partial<TableDef> = {}): TableDef {
  return { type: 'table', id, name: 'Weights Bench', model: 'weights', stay: [9, 13], x, z, ...extra };
}

export const GYM: BusinessDef = {
  id: 'gym',
  name: 'Iron Tide Gym',
  kind: 'Gym',
  blurb: 'Sell day passes, keep the towels coming, and sign up members who pay every morning.',
  icon: 'dumbbell',
  district: 'beach',
  lotX: 269,
  rent: 1_500_000,
  weather: { rain: 1.15, heat: 0.85, snow: 0.9 },
  membership: { fee: 500_000, chance: 0.5, perStation: 10 },
  buy: { cost: 1_200_000_000, label: 'Buy Gym', pad: [8, 1.5], requires: 'cinema:window' },
  theme: {
    wall: 0xeaf4f4, wallTrim: 0x12a3a8, floorA: 0x4f5d6b, floorB: 0x45525f,
    accent: 0x12a3a8, accent2: 0xffb84d, counter: 0x263238, counterTop: 0xf5f7f9,
    sign: 'IRON TIDE GYM', signBg: '#12a3a8', signFg: '#ffffff', uniform: 0x12a3a8,
  },
  shell: { w: 16, d: 12, door: [7, 9], frontWindows: [[12.3, 14.1]] },
  products: [
    { id: 'pass', name: 'Day Passes', item: 'towel', price: 600_000, cost: 90_000 },
    { id: 'fruit', name: 'Fruit', item: 'produce', price: 0, cost: 0 },
    { id: 'smoothie', name: 'Smoothies', item: 'smoothie', price: 420_000, cost: 110_000 },
    { id: 'water', name: 'Water', item: 'water', price: 260_000, cost: 60_000 },
  ],
  stations: [
    { type: 'producer', id: 'washer', name: 'Towel Laundry', model: 'washer', x: 1.5, z: -11.05, product: 'pass', time: 2.2, cap: 8 },
    { type: 'producer', id: 'fruitCrate', name: 'Fruit Delivery', model: 'pallet', tint: 0xf28a2e, x: 3.9, z: -11.1, product: 'fruit', time: 1.5, cap: 8,
      unlock: { cost: 40_000_000, label: 'Fruit Delivery', after: ['receptionist'], pad: [3.9, -9.3] } },
    { type: 'producer', id: 'blender', name: 'Smoothie Blenders', model: 'blender', x: 6.4, z: -11.05, product: 'smoothie', time: 2.0, cap: 6,
      input: { product: 'fruit', yield: 2, cap: 6 },
      unlock: { cost: 110_000_000, label: 'Smoothie Blenders', after: ['fruitCrate'], pad: [6.4, -8.9] } },
    { type: 'producer', id: 'waterCrate', name: 'Water Delivery', model: 'pallet', tint: 0x4c8df6, x: 8.9, z: -11.1, product: 'water', time: 1.4, cap: 8,
      unlock: { cost: 80_000_000, label: 'Water Delivery', after: ['attendant'], pad: [8.9, -9.3] } },

    { type: 'service', id: 'desk', name: 'Front Desk', kind: 'counter', x: 4.6, z: -6.3,
      menu: [{ product: 'pass', weight: 0, every: true }, { product: 'smoothie', weight: 1 }],
      server: [5.5, -7.45], stock: [3.8, -6.3], restock: [3.8, -7.45], cash: [7.7, -7.3],
      queue: { start: [5.5, -5.1], step: [0, 1], max: 6 },
      browse: [{ shelf: 'fridge', chance: 0.5, max: 2 }],
      interval: 5.5, orderMin: 0, orderMax: 2, priceMult: 1, dineIn: true },
    { type: 'service', id: 'juicebar', name: 'Juice Window', kind: 'window', x: 13.2, z: 0,
      menu: [{ product: 'smoothie', weight: 1 }],
      server: [13.2, -1.95], stock: [13.2, -0.8], restock: [12.15, -1.95], cash: [15.0, -1.1],
      queue: { start: [13.2, 1.0], step: [1, 0], max: 4 },
      interval: 7.0, orderMin: 1, orderMax: 2, priceMult: 1.15,
      unlock: { cost: 260_000_000, label: 'Juice Window', after: ['fridge'], pad: [13.2, -2.9] } },

    { type: 'shelf', id: 'fridge', name: 'Water Fridge', model: 'fridge', x: 1.5, z: -3.6, product: 'water', cap: 10,
      browse: [1.7, -2.4], restock: [0.8, -2.35],
      unlock: { cost: 120_000_000, label: 'Water Fridge', after: ['waterCrate'], pad: [2.9, -2.4] } },

    treadmill('tread1', 10.9, -9.9),
    treadmill('tread2', 12.9, -9.9, { unlock: { cost: 90_000_000, label: 'Second Treadmill', after: ['receptionist'], pad: [12.9, -8.3] } }),
    weights('bench1', 11.4, -6.6, { unlock: { cost: 150_000_000, label: 'Weights Bench', after: ['cleaner'], pad: [11.4, -5.5] } }),
    weights('bench2', 14.4, -6.6, { unlock: { cost: 200_000_000, label: 'Second Weights Bench', after: ['bench1'], pad: [14.4, -5.5] } }),
    treadmill('tread3', 14.9, -9.9, { unlock: { cost: 240_000_000, label: 'Third Treadmill', after: ['juiceClerk'], pad: [14.9, -8.3] } }),
    weights('bench3', 11.4, -4.1, { unlock: { cost: 300_000_000, label: 'Third Weights Bench', after: ['tread3'], pad: [11.4, -3.0] } }),
    weights('bench4', 14.4, -4.1, { unlock: { cost: 360_000_000, label: 'Fourth Weights Bench', after: ['bench3'], pad: [14.4, -3.0] } }),
  ],
  staff: [
    { id: 'receptionist', title: 'Receptionist', role: 'server', station: 'desk', home: [5.5, -7.45], wage: 700_000,
      outfit: { shirt: 0x12a3a8, pants: 0x263238, hat: 'none' },
      unlock: { cost: 120_000_000, label: 'Hire Receptionist', pad: [7.0, -8.8] } },
    { id: 'cleaner', title: 'Towel Attendant', role: 'cleaner', home: [9.6, -6.0], wage: 650_000,
      outfit: { shirt: 0xfdfdf8, pants: 0x263238, hat: 'cap', hatColor: 0x12a3a8 },
      unlock: { cost: 130_000_000, label: 'Hire Towel Attendant', after: ['tread2'], pad: [9.6, -7.2] } },
    { id: 'attendant', title: 'Floor Attendant', role: 'hauler', home: [2.6, -9.2], wage: 750_000, baseCarry: 4,
      routes: [
        { product: 'pass', from: ['washer'], to: ['desk'] },
        { product: 'fruit', from: ['fruitCrate'], to: ['blender'] },
        { product: 'smoothie', from: ['blender'], to: ['desk', 'juicebar'] },
      ],
      outfit: { shirt: 0xffb84d, pants: 0x263238, hat: 'cap', hatColor: 0x12a3a8 },
      unlock: { cost: 170_000_000, label: 'Hire Floor Attendant', after: ['blender'], pad: [2.2, -8.6] } },
    { id: 'juiceClerk', title: 'Juice Clerk', role: 'server', station: 'juicebar', home: [13.2, -1.95], wage: 760_000,
      outfit: { shirt: 0xffb84d, pants: 0x263238, hat: 'cap', hatColor: 0xfdfdf8 },
      unlock: { cost: 220_000_000, label: 'Hire Juice Clerk', after: ['juicebar'], pad: [10.9, -1.9] } },
    { id: 'stocker', title: 'Stock Hand', role: 'hauler', home: [8.6, -8.7], wage: 800_000, baseCarry: 4,
      routes: [
        { product: 'water', from: ['waterCrate'], to: ['fridge'] },
        { product: 'smoothie', from: ['blender'], to: ['juicebar', 'desk'] },
        { product: 'fruit', from: ['fruitCrate'], to: ['blender'] },
        { product: 'pass', from: ['washer'], to: ['desk'] },
      ],
      outfit: { shirt: 0x4c8df6, pants: 0x263238, hat: 'cap', hatColor: 0xffb84d },
      unlock: { cost: 300_000_000, label: 'Hire Stock Hand', after: ['juiceClerk'], pad: [8.2, -7.6] } },
    { id: 'manager', title: 'Gym Manager', role: 'manager', home: [0.9, -8.6], wage: 4_000_000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0x12a3a8 },
      unlock: { cost: 1_500_000_000, label: 'Hire Gym Manager', after: ['bench4', 'stocker'], pad: [1.2, -5.6] } },
  ],
  upgrades: [
    { id: 'price', name: 'Premium Kit', desc: '+12% prices and member fees', icon: 'tag', effect: 'price', base: 180_000_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Industrial Washers', desc: 'Towels and smoothies come quicker', icon: 'bolt', effect: 'prodSpeed', base: 140_000_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Baskets', desc: '+2 machine capacity', icon: 'tray', effect: 'prodCap', base: 100_000_000, growth: 1.5 },
    { id: 'traffic', name: 'Free Trial Flyers', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 220_000_000, growth: 1.6 },
    { id: 'checkout', name: 'Key Fob Entry', desc: 'Quicker check-in', icon: 'register', effect: 'checkout', base: 180_000_000, growth: 1.55, after: 'receptionist' },
    { id: 'tips', name: 'Personal Trainers', desc: '+20% tips after a workout', icon: 'chair', effect: 'tips', base: 150_000_000, growth: 1.55 },
    { id: 'staff', name: 'Team Fitness', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 240_000_000, growth: 1.6, after: 'receptionist' },
  ],
  goals: [
    ['@pass', 'Carry fresh towels from the laundry to the front desk'],
    ['receptionist', 'Hire a receptionist'],
    ['fruitCrate', 'Order a fruit delivery'],
    ['tread2', 'Add a second treadmill'],
    ['blender', 'Set up the smoothie blenders'],
    ['cleaner', 'Hire a towel attendant'],
    ['attendant', 'Hire a floor attendant'],
    ['bench1', 'Add a weights bench'],
    ['waterCrate', 'Order a water delivery'],
    ['fridge', 'Put in a water fridge'],
    ['bench2', 'Add a second weights bench'],
    ['juicebar', 'Open a juice window on the street'],
    ['juiceClerk', 'Hire a juice clerk'],
    ['tread3', 'Add a third treadmill'],
    ['stocker', 'Hire a stock hand'],
    ['bench3', 'Add a third weights bench'],
    ['bench4', 'Add a fourth weights bench'],
    ['manager', 'Hire a gym manager'],
  ],
};
