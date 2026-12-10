import type { BusinessDef, ServiceDef } from './types';

// Bubble tea bar across the road from Crust & Co. It starts as a hole in the wall: a window
// onto the far pavement, where the queue forms along the shopfront. The tea bar stands in
// the shop window facing into the room; later a bar inside and a couple of tables open up.

const MENU: ServiceDef['menu'] = [{ product: 'boba', weight: 1 }];

export const BOBA: BusinessDef = {
  id: 'boba',
  name: 'Pearl Tea',
  kind: 'Bubble Tea Bar',
  blurb: 'Brown sugar pearls, shaken to order through the window.',
  icon: 'boba',
  lotX: 49,
  side: 'south',
  rent: 700,
  weather: { heat: 1.6, sunny: 1.2, rain: 0.75, snow: 0.6 },
  buy: { cost: 420_000, label: 'Buy Bubble Tea Bar', pad: [4.5, 1.5], requires: 'bakery:breadOven' },
  theme: {
    wall: 0xf0ddc4, wallTrim: 0x486e61, floorA: 0xf0dfcd, floorB: 0xdfcbbb,
    accent: 0x548775, accent2: 0xe6b69b, counter: 0x6e998a, counterTop: 0xffeed3,
    sign: 'PEARL TEA', signBg: '#365f54', signFg: '#ffead4', uniform: 0x2f8f6b,
  },
  shell: { w: 9, d: 8, door: [3.6, 5.4], frontWindows: [[0.6, 2.4]] },
  products: [{ id: 'boba', name: 'Bubble Tea', item: 'boba', price: 520, cost: 125 }],
  stations: [
    { type: 'producer', id: 'teabar1', name: 'Tea Bar', model: 'teabar', x: 7.0, z: -1.4, rot: 2, product: 'boba', time: 2.6, cap: 8,
      unlock: { cost: 30_000, label: 'Tea Bar', pad: [7.0, -3.4] } },

    { type: 'service', id: 'window', name: 'Tea Window', kind: 'window', x: 1.5, z: 0,
      menu: MENU,
      server: [1.5, -1.95], stock: [1.5, -0.8], restock: [2.55, -1.95], cash: [3.0, -1.1],
      queue: { start: [1.8, 1.0], step: [-1, 0], max: 3 },
      interval: 4.6, orderMin: 1, orderMax: 2, priceMult: 1 },
    { type: 'service', id: 'bar', name: 'Tea Counter', kind: 'counter', x: 5.0, z: -4.4,
      menu: MENU,
      server: [5.4, -5.55], stock: [4.0, -4.4], restock: [4.0, -5.55], cash: [7.4, -5.6],
      queue: { start: [4.6, -3.2], step: [0, 1], max: 2 },
      interval: 5.2, orderMin: 1, orderMax: 3, priceMult: 1.1, dineIn: true, dineChance: 0.7,
      unlock: { cost: 160_000, label: 'Tea Counter', after: ['barista'], pad: [5.0, -3.0] } },

    { type: 'table', model: 'patio', id: 'gardenTable', name: 'Garden Table', for: 'bar', x: 10.4, z: -3.8 },
    { type: 'table', id: 'btable1', name: 'Table', x: 2.2, z: -7.0, unlock: { cost: 90_000, label: 'Tea Table', after: ['bar'], pad: [2.2, -7.0] } },
    { type: 'table', id: 'btable2', name: 'Table', x: 6.6, z: -7.0, unlock: { cost: 140_000, label: 'Tea Table', after: ['btable1'], pad: [6.6, -7.0] } },
  ],
  staff: [
    { id: 'cashier', title: 'Window Clerk', role: 'server', station: 'window', home: [1.5, -1.95], wage: 700,
      outfit: { shirt: 0x2f8f6b, pants: 0x2b2421, hat: 'cap', hatColor: 0xf3a6c4 },
      unlock: { cost: 70_000, label: 'Hire Window Clerk', after: ['teabar1'], pad: [3.0, -3.2] } },
    { id: 'barista', title: 'Tea Shaker', role: 'hauler', home: [6.6, -2.8], wage: 800,
      routes: [{ product: 'boba', from: ['teabar1'], to: ['window', 'bar'] }],
      outfit: { shirt: 0xf3a6c4, pants: 0x2b2421, hat: 'cap', hatColor: 0x2f8f6b },
      unlock: { cost: 110_000, label: 'Hire Tea Shaker', after: ['cashier'], pad: [7.6, -5.0] } },
    { id: 'server', title: 'Counter Server', role: 'server', station: 'bar', home: [5.4, -5.55], wage: 750,
      outfit: { shirt: 0x2f8f6b, pants: 0x2b2421, hat: 'cap', hatColor: 0xffffff },
      unlock: { cost: 120_000, label: 'Hire Counter Server', after: ['bar'], pad: [7.6, -6.4] } },
    { id: 'cleaner', title: 'Cleaner', role: 'cleaner', home: [8.2, -3.0], wage: 500,
      outfit: { shirt: 0x3fb8a9, pants: 0x2b2421, hat: 'cap', hatColor: 0x3fb8a9 },
      unlock: { cost: 80_000, label: 'Hire Cleaner', after: ['btable1'], pad: [4.4, -6.2] } },
    { id: 'manager', title: 'Manager', role: 'manager', home: [1.0, -4.6], wage: 3600,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0x2f8f6b },
      unlock: { cost: 900_000, label: 'Hire Manager', after: ['barista', 'server', 'btable2'], pad: [1.4, -5.6] } },
  ],
  upgrades: [
    { id: 'price', name: 'Brown Sugar Pearls', desc: '+12% prices', icon: 'tag', effect: 'price', base: 50_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Shaker Machine', desc: 'The tea bar works faster', icon: 'flame', effect: 'prodSpeed', base: 42_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Pass', desc: '+2 tray capacity', icon: 'tray', effect: 'prodCap', base: 30_000, growth: 1.5 },
    { id: 'tips', name: 'Window Seats', desc: '+20% dine-in tips', icon: 'chair', effect: 'tips', base: 48_000, growth: 1.55, after: 'btable1' },
    { id: 'traffic', name: 'Pastel A-Board', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 70_000, growth: 1.6 },
    { id: 'checkout', name: 'Tap to Pay', desc: 'Quicker checkout', icon: 'register', effect: 'checkout', base: 56_000, growth: 1.55, after: 'cashier' },
    { id: 'staff', name: 'Shake Drills', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 80_000, growth: 1.6, after: 'cashier' },
  ],
  goals: [
    ['teabar1', 'Set up the tea bar'],
    ['@stock', 'Carry bubble tea to the window and serve'],
    ['cashier', 'Hire a window clerk'],
    ['barista', 'Hire a tea shaker'],
    ['bar', 'Open the tea counter inside'],
    ['btable1', 'Add a tea table'],
    ['server', 'Hire a counter server'],
    ['manager', 'Hire a manager'],
  ],
};
