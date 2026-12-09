import type { BusinessDef, ServiceDef, ShelfDef } from './types';

// Fashion store: three lines of clothing on rails and racks, two tills, and a taste that
// changes every day. One line is "in fashion" each game day: nearly every shopper wants it
// and pays well over the usual price, so that is the rail to keep full.

const BROWSE: ServiceDef['browse'] = [
  { shelf: 'teeRail1', chance: 0.6, max: 2 },
  { shelf: 'teeRail2', chance: 0.6, max: 2 },
  { shelf: 'jeansRail1', chance: 0.55, max: 2 },
  { shelf: 'jeansRail2', chance: 0.55, max: 2 },
  { shelf: 'shoeRack1', chance: 0.5, max: 1 },
  { shelf: 'shoeRack2', chance: 0.5, max: 1 },
];

function till(n: number, x: number, extra: Partial<ServiceDef> = {}): ServiceDef {
  return {
    type: 'service', id: 'till' + n, name: 'Till ' + n, kind: 'counter', model: 'till', lane: 'checkout', x, z: -3.0,
    menu: [],
    server: [x + 0.9, -3.0], stock: [x, -3.0], restock: [x + 0.9, -4.3], cash: [x + 0.9, -1.05],
    queue: { start: [x - 0.9, -2.9], step: [0, -0.95], max: 5 },
    browse: BROWSE,
    interval: 6.0, orderMin: 0, orderMax: 0, priceMult: 1,
    ...extra,
  };
}

function rail(id: string, name: string, product: string, x: number, z: number, tint: number, extra: Partial<ShelfDef> = {}): ShelfDef {
  return { type: 'shelf', id, name, model: product === 'sneakers' ? 'rack' : 'rail', tint, x, z, product, cap: 10, browse: [x + 0.2, z + 1.2], restock: [x - 0.7, z + 1.25], ...extra };
}

export const FASHION: BusinessDef = {
  id: 'fashion',
  name: 'Thread & Co.',
  kind: 'Fashion Store',
  blurb: 'Whatever is in fashion today flies off the rail. Keep it stocked.',
  icon: 'shirt',
  district: 'downtown',
  lotX: 190,
  rent: 90_000,
  weather: { rain: 0.85, cloudy: 1.1, snow: 1.2 },
  trend: { price: 1.6 },
  buy: { cost: 45_000_000, label: 'Buy Fashion Store', pad: [8.5, 1.5], requires: 'petrol:kioskShelf' },
  theme: {
    wall: 0xfbf1f4, wallTrim: 0xc2457a, floorA: 0xf3e9df, floorB: 0xe9dccd,
    accent: 0xc2457a, accent2: 0xf4d58d, counter: 0x3a2f3a, counterTop: 0xfdf6f0,
    sign: 'THREAD & CO.', signBg: '#c2457a', signFg: '#fff3e0', uniform: 0xc2457a,
  },
  shell: { w: 17, d: 12, door: [7.5, 9.5], frontWindows: [[3.25, 5.8]] },
  products: [
    { id: 'tee', name: 'T-Shirts', item: 'tee', price: 17_000, cost: 4_800 },
    { id: 'jeans', name: 'Jeans', item: 'jeans', price: 24_000, cost: 7_000 },
    { id: 'sneakers', name: 'Sneakers', item: 'sneakers', price: 34_000, cost: 10_500 },
  ],
  stations: [
    { type: 'producer', id: 'teeBoxes', name: 'T-Shirt Delivery', model: 'pallet', tint: 0x2bb3a3, x: 2.4, z: -11.1, product: 'tee', time: 1.5, cap: 8 },
    { type: 'producer', id: 'jeansBoxes', name: 'Jeans Delivery', model: 'pallet', tint: 0x3b5ba5, x: 6.2, z: -11.1, product: 'jeans', time: 1.7, cap: 8,
      unlock: { cost: 6_000_000, label: 'Jeans Delivery', after: ['clerk1'], pad: [6.2, -9.3] } },
    { type: 'producer', id: 'shoeBoxes', name: 'Sneaker Delivery', model: 'pallet', tint: 0xf28a2e, x: 10.0, z: -11.1, product: 'sneakers', time: 2.0, cap: 8,
      unlock: { cost: 12_000_000, label: 'Sneaker Delivery', after: ['clerk2'], pad: [10.0, -9.3] } },

    rail('teeRail1', 'T-Shirt Rail', 'tee', 2.6, -7.6, 0x2bb3a3),
    rail('teeRail2', 'T-Shirt Rail', 'tee', 2.6, -4.4, 0xf2a65a,
      { unlock: { cost: 7_000_000, label: 'Second T-Shirt Rail', after: ['cashier2'], pad: [2.6, -3.2] } }),
    rail('jeansRail1', 'Jeans Rail', 'jeans', 5.9, -7.6, 0x3b5ba5,
      { unlock: { cost: 5_000_000, label: 'Jeans Rail', after: ['jeansBoxes'], pad: [5.9, -6.4] } }),
    rail('jeansRail2', 'Jeans Rail', 'jeans', 5.9, -4.4, 0x22262e,
      { unlock: { cost: 10_000_000, label: 'Second Jeans Rail', after: ['shoeRack1'], pad: [5.9, -3.2] } }),
    rail('shoeRack1', 'Sneaker Wall', 'sneakers', 9.2, -7.6, 0xf28a2e,
      { unlock: { cost: 9_000_000, label: 'Sneaker Wall', after: ['shoeBoxes'], pad: [9.2, -6.4] } }),
    rail('shoeRack2', 'Sneaker Wall', 'sneakers', 9.2, -4.4, 0xf28a2e,
      { unlock: { cost: 13_000_000, label: 'Second Sneaker Wall', after: ['clerk3'], pad: [9.2, -3.2] } }),

    till(1, 12.4),
    till(2, 15.1, { unlock: { cost: 7_000_000, label: 'Second Till', after: ['jeansRail1'], pad: [15.1, -3.0] } }),
  ],
  staff: [
    { id: 'cashier1', title: 'Sales Assistant', role: 'server', station: 'till1', home: [13.3, -3.0], wage: 36_000,
      outfit: { shirt: 0xc2457a, pants: 0x2f3542, hat: 'cap', hatColor: 0xf4d58d },
      unlock: { cost: 4_000_000, label: 'Hire Sales Assistant', pad: [13.3, -5.5] } },
    { id: 'clerk1', title: 'Stock Clerk', role: 'hauler', home: [3.6, -9.4], wage: 38_000, baseCarry: 4,
      routes: [{ product: 'tee', from: ['teeBoxes'], to: ['teeRail1', 'teeRail2'] }],
      outfit: { shirt: 0x2bb3a3, pants: 0x2f3542, hat: 'cap', hatColor: 0xc2457a },
      unlock: { cost: 5_000_000, label: 'Hire Stock Clerk', after: ['cashier1'], pad: [4.2, -9.6] } },
    { id: 'cashier2', title: 'Sales Assistant', role: 'server', station: 'till2', home: [16.0, -3.0], wage: 38_000,
      outfit: { shirt: 0xc2457a, pants: 0x2f3542, hat: 'cap', hatColor: 0xfdfdf8 },
      unlock: { cost: 6_000_000, label: 'Hire Second Assistant', after: ['till2'], pad: [16.0, -5.5] } },
    { id: 'clerk2', title: 'Denim Clerk', role: 'hauler', home: [7.6, -9.4], wage: 40_000, baseCarry: 4,
      routes: [{ product: 'jeans', from: ['jeansBoxes'], to: ['jeansRail1', 'jeansRail2'] }],
      outfit: { shirt: 0x3b5ba5, pants: 0x2f3542, hat: 'cap', hatColor: 0xfdfdf8 },
      unlock: { cost: 8_000_000, label: 'Hire Denim Clerk', after: ['teeRail2'], pad: [8.0, -9.6] } },
    { id: 'clerk3', title: 'Floor Runner', role: 'hauler', home: [11.6, -9.4], wage: 44_000, baseCarry: 4,
      routes: [
        { product: 'sneakers', from: ['shoeBoxes'], to: ['shoeRack1', 'shoeRack2'] },
        { product: 'tee', from: ['teeBoxes'], to: ['teeRail1', 'teeRail2'] },
        { product: 'jeans', from: ['jeansBoxes'], to: ['jeansRail1', 'jeansRail2'] },
      ],
      outfit: { shirt: 0xf28a2e, pants: 0x2f3542, hat: 'cap', hatColor: 0xc2457a },
      unlock: { cost: 11_000_000, label: 'Hire Floor Runner', after: ['jeansRail2'], pad: [11.8, -9.6] } },
    { id: 'manager', title: 'Store Manager', role: 'manager', home: [15.2, -10.6], wage: 180_000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0xc2457a },
      unlock: { cost: 56_000_000, label: 'Hire Store Manager', after: ['shoeRack2', 'cashier2'], pad: [14.4, -8.6] } },
  ],
  upgrades: [
    { id: 'price', name: 'Designer Labels', desc: '+12% prices', icon: 'tag', effect: 'price', base: 5_000_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Next-Day Deliveries', desc: 'Stock arrives faster', icon: 'clock', effect: 'prodSpeed', base: 4_000_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Stock Room', desc: '+2 delivery capacity', icon: 'tray', effect: 'prodCap', base: 2_800_000, growth: 1.5 },
    { id: 'traffic', name: 'Window Displays', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 7_000_000, growth: 1.6 },
    { id: 'checkout', name: 'Contactless Tills', desc: 'Quicker checkout', icon: 'register', effect: 'checkout', base: 5_500_000, growth: 1.55, after: 'cashier1' },
    { id: 'staff', name: 'Style Training', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 8_000_000, growth: 1.6, after: 'cashier1' },
  ],
  goals: [
    ['@tee', 'Carry T-shirts from the boxes to the rail'],
    ['cashier1', 'Hire a sales assistant'],
    ['clerk1', 'Hire a stock clerk'],
    ['jeansBoxes', 'Order a jeans delivery'],
    ['jeansRail1', 'Put up a jeans rail'],
    ['till2', 'Open a second till'],
    ['cashier2', 'Hire a second assistant'],
    ['teeRail2', 'Add a second T-shirt rail'],
    ['clerk2', 'Hire a denim clerk'],
    ['shoeBoxes', 'Order a sneaker delivery'],
    ['shoeRack1', 'Build the sneaker wall'],
    ['jeansRail2', 'Add a second jeans rail'],
    ['clerk3', 'Hire a floor runner'],
    ['shoeRack2', 'Add a second sneaker wall'],
    ['manager', 'Hire a store manager'],
  ],
};
