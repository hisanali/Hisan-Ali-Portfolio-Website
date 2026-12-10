import type { BusinessDef } from './types';

// Noodle bar across the road from Patty Palace. The woks stand in the shop window, turned
// to face into the room, so the cooking is on show to the street and to the camera alike.
// Bowls go over the counter; most people sit down at the back to eat.

export const NOODLES: BusinessDef = {
  id: 'noodles',
  name: 'Lucky Noodle',
  kind: 'Noodle Bar',
  blurb: 'Woks in the window, steam in the air, every seat taken.',
  icon: 'noodles',
  lotX: 4,
  side: 'south',
  rent: 90,
  weather: { rain: 1.3, snow: 1.35, heat: 0.9 },
  buy: { cost: 36_000, label: 'Buy Noodle Bar', pad: [7, 1.5], requires: 'coffee:espresso1' },
  theme: {
    wall: 0xfff4e4, wallTrim: 0xc8302c, floorA: 0xe8d2b4, floorB: 0xd9bf9b,
    accent: 0xc8302c, accent2: 0xf2c14e, counter: 0x7a2a22, counterTop: 0xfbf1e1,
    sign: 'LUCKY NOODLE', signBg: '#c8302c', signFg: '#ffe9b0', uniform: 0xc8302c,
  },
  shell: { w: 14, d: 10, door: [6, 8] },
  products: [{ id: 'noodles', name: 'Noodles', item: 'noodles', price: 70, cost: 17 }],
  stations: [
    { type: 'producer', id: 'wok1', name: 'Wok Range', model: 'wok', x: 2.6, z: -1.4, rot: 2, product: 'noodles', time: 2.8, cap: 6,
      unlock: { cost: 3500, label: 'Wok Range', pad: [2.6, -3.4] } },
    { type: 'producer', id: 'wok2', name: 'Second Wok Range', model: 'wok', x: 11.4, z: -1.4, rot: 2, product: 'noodles', time: 2.8, cap: 6,
      unlock: { cost: 38_000, label: 'Second Wok', after: ['cook'], pad: [11.4, -3.4] } },

    { type: 'service', id: 'counter', name: 'Noodle Counter', kind: 'counter', x: 7, z: -4.7,
      menu: [{ product: 'noodles', weight: 1 }],
      server: [7.4, -5.85], stock: [6.0, -4.7], restock: [6.0, -5.85], cash: [9.9, -5.9],
      queue: { start: [7.4, -3.5], step: [0, 1], max: 3 },
      interval: 4.4, orderMin: 1, orderMax: 2, priceMult: 1, dineIn: true, dineChance: 0.8 },

    { type: 'table', model: 'patio', id: 'gardenTable', name: 'Garden Table', for: 'counter', x: -3, z: -2.8 },
    { type: 'table', id: 'ntable1', name: 'Table', x: 2.3, z: -8.3, unlock: { cost: 4000, label: 'Dining Table', after: ['wok1'], pad: [2.3, -8.3] } },
    { type: 'table', id: 'ntable2', name: 'Table', x: 5.5, z: -8.3, unlock: { cost: 7000, label: 'Dining Table', after: ['ntable1'], pad: [5.5, -8.3] } },
    { type: 'table', id: 'ntable3', name: 'Table', x: 8.7, z: -8.3, unlock: { cost: 12_000, label: 'Dining Table', after: ['cashier'], pad: [8.7, -8.3] } },
    { type: 'table', id: 'ntable4', name: 'Table', x: 11.9, z: -8.3, unlock: { cost: 16_000, label: 'Dining Table', after: ['ntable3'], pad: [11.9, -8.3] } },
  ],
  staff: [
    { id: 'cashier', title: 'Cashier', role: 'server', station: 'counter', home: [7.4, -5.85], wage: 110,
      outfit: { shirt: 0xc8302c, pants: 0x2b2421, hat: 'cap', hatColor: 0xf2c14e },
      unlock: { cost: 7000, label: 'Hire Cashier', after: ['ntable1'], pad: [4.0, -6.0] } },
    { id: 'cook', title: 'Wok Cook', role: 'hauler', home: [4.4, -2.6], wage: 130,
      routes: [{ product: 'noodles', from: ['wok1', 'wok2'], to: ['counter'] }],
      outfit: { shirt: 0xffffff, pants: 0x2b2421, hat: 'chef', hatColor: 0xffffff },
      unlock: { cost: 12_000, label: 'Hire Wok Cook', after: ['cashier'], pad: [10.2, -6.2] } },
    { id: 'cleaner', title: 'Cleaner', role: 'cleaner', home: [12.6, -6.4], wage: 80,
      outfit: { shirt: 0x3fb8a9, pants: 0x2b2421, hat: 'cap', hatColor: 0x3fb8a9 },
      unlock: { cost: 9000, label: 'Hire Cleaner', after: ['ntable2'], pad: [12.2, -5.8] } },
    { id: 'manager', title: 'Manager', role: 'manager', home: [1.3, -5.6], wage: 520,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0xc8302c },
      unlock: { cost: 110_000, label: 'Hire Manager', after: ['cook', 'wok2', 'ntable4'], pad: [2.2, -5.8] } },
  ],
  upgrades: [
    { id: 'price', name: 'Hand-Pulled Noodles', desc: '+12% prices', icon: 'tag', effect: 'price', base: 4000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Jet Burners', desc: 'Woks cook faster', icon: 'flame', effect: 'prodSpeed', base: 3400, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Pass', desc: '+2 tray capacity', icon: 'tray', effect: 'prodCap', base: 2600, growth: 1.5 },
    { id: 'tips', name: 'Paper Lanterns', desc: '+20% dine-in tips', icon: 'chair', effect: 'tips', base: 4200, growth: 1.55, after: 'ntable1' },
    { id: 'traffic', name: 'Steam in the Window', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 6500, growth: 1.6 },
    { id: 'checkout', name: 'Order Tablets', desc: 'Quicker checkout', icon: 'register', effect: 'checkout', base: 5200, growth: 1.55, after: 'cashier' },
    { id: 'staff', name: 'Wok Drills', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 7600, growth: 1.6, after: 'cashier' },
  ],
  goals: [
    ['wok1', 'Fire up the wok range'],
    ['@stock', 'Carry noodles to the counter and serve'],
    ['ntable1', 'Add a dining table'],
    ['cashier', 'Hire a cashier'],
    ['cook', 'Hire a wok cook'],
    ['wok2', 'Add a second wok range'],
    ['manager', 'Hire a manager'],
  ],
};
