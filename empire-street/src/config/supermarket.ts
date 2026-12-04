import type { BusinessDef, ServiceDef, ShelfDef } from './types';

// Supermarket: the first shop on Commercial Street. Goods arrive on pallets in the stock
// room, are carried out to the shelves, and shoppers fill a basket from several aisles
// before joining whichever checkout lane is shortest.

const BROWSE: ServiceDef['browse'] = [
  { shelf: 'produceShelf1', chance: 0.7, max: 2 },
  { shelf: 'produceShelf2', chance: 0.7, max: 2 },
  { shelf: 'fridge1', chance: 0.6, max: 2 },
  { shelf: 'fridge2', chance: 0.6, max: 2 },
  { shelf: 'snackShelf1', chance: 0.55, max: 2 },
  { shelf: 'snackShelf2', chance: 0.55, max: 2 },
];

function till(n: number, x: number, extra: Partial<ServiceDef> = {}): ServiceDef {
  return {
    type: 'service', id: 'till' + n, name: 'Checkout ' + n, kind: 'counter', model: 'till', lane: 'checkout', x, z: -3.0,
    menu: [],
    server: [x + 0.9, -3.0], stock: [x, -3.0], restock: [x + 0.9, -4.3], cash: [x + 0.9, -1.05],
    queue: { start: [x - 0.9, -2.9], step: [0, -0.95], max: 5 },
    browse: BROWSE,
    interval: 6.5, orderMin: 0, orderMax: 0, priceMult: 1,
    ...extra,
  };
}

function gondola(id: string, name: string, product: string, x: number, z: number, extra: Partial<ShelfDef> = {}): ShelfDef {
  return { type: 'shelf', id, name, model: 'gondola', x, z, product, cap: 12, browse: [x + 0.2, z + 1.2], restock: [x - 0.7, z + 1.25], ...extra };
}

function fridge(id: string, z: number, extra: Partial<ShelfDef> = {}): ShelfDef {
  return { type: 'shelf', id, name: 'Dairy Chiller', model: 'fridge', x: 0.7, z, rot: 1, product: 'milk', cap: 12, browse: [1.95, z], restock: [2.0, z - 1.1], ...extra };
}

export const SUPERMARKET: BusinessDef = {
  id: 'supermarket',
  name: 'Fresh Basket',
  kind: 'Supermarket',
  blurb: 'Keep three aisles stocked and the checkout lanes moving.',
  icon: 'cart',
  district: 'commercial',
  lotX: 88,
  rent: 2400,
  buy: { cost: 900_000, label: 'Buy Supermarket', pad: [10, 1.5], requires: 'bakery:breadBaker' },
  theme: {
    wall: 0xf4f8ee, wallTrim: 0x3d9a4a, floorA: 0xeef1ea, floorB: 0xe2e7dc,
    accent: 0x3d9a4a, accent2: 0xffc23d, counter: 0x4f5d6b, counterTop: 0xf5f7f9,
    sign: 'FRESH BASKET', signBg: '#3d9a4a', signFg: '#fffbe6', uniform: 0x3d9a4a,
  },
  shell: { w: 20, d: 13, door: [9, 11] },
  products: [
    { id: 'produce', name: 'Fresh Produce', item: 'produce', price: 1200, cost: 320 },
    { id: 'milk', name: 'Milk', item: 'milk', price: 1050, cost: 280 },
    { id: 'snack', name: 'Snacks', item: 'snack', price: 900, cost: 240 },
  ],
  stations: [
    { type: 'producer', id: 'producePallet', name: 'Produce Delivery', model: 'pallet', tint: 0x57c785, x: 3.0, z: -12.1, product: 'produce', time: 1.5, cap: 8 },
    { type: 'producer', id: 'milkPallet', name: 'Dairy Delivery', model: 'pallet', tint: 0x4c8df6, x: 7.6, z: -12.1, product: 'milk', time: 1.5, cap: 8 },
    { type: 'producer', id: 'snackPallet', name: 'Snack Delivery', model: 'pallet', tint: 0xf28a2e, x: 12.2, z: -12.1, product: 'snack', time: 1.5, cap: 8,
      unlock: { cost: 180_000, label: 'Snack Delivery', after: ['stocker1'], pad: [12.2, -9.9] } },

    gondola('produceShelf1', 'Produce Aisle', 'produce', 4.7, -8.4),
    gondola('produceShelf2', 'Produce Aisle', 'produce', 7.5, -8.4,
      { unlock: { cost: 220_000, label: 'Second Produce Shelf', after: ['stocker1'], pad: [7.5, -7.2] } }),
    fridge('fridge1', -7.2),
    fridge('fridge2', -3.9, { unlock: { cost: 240_000, label: 'Second Chiller', after: ['stocker2'], pad: [2.0, -3.9] } }),
    gondola('snackShelf1', 'Snack Aisle', 'snack', 4.7, -4.9,
      { unlock: { cost: 140_000, label: 'Snack Shelf', after: ['snackPallet'], pad: [4.7, -3.7] } }),
    gondola('snackShelf2', 'Snack Aisle', 'snack', 7.5, -4.9,
      { unlock: { cost: 260_000, label: 'Second Snack Shelf', after: ['snackShelf1'], pad: [7.5, -3.7] } }),

    till(1, 12.4),
    till(2, 15.1, { unlock: { cost: 280_000, label: 'Second Checkout', after: ['stocker1'], pad: [15.1, -3.0] } }),
    till(3, 17.8, { unlock: { cost: 500_000, label: 'Third Checkout', after: ['cashier2'], pad: [17.8, -3.0] } }),
  ],
  staff: [
    { id: 'cashier1', title: 'Cashier', role: 'server', station: 'till1', home: [13.3, -3.0], wage: 900,
      outfit: { shirt: 0x3d9a4a, pants: 0x2f3542, hat: 'cap', hatColor: 0x3d9a4a },
      unlock: { cost: 60_000, label: 'Hire Cashier', pad: [13.3, -5.5] } },
    { id: 'stocker1', title: 'Produce Clerk', role: 'hauler', home: [5.6, -10.3], wage: 1000, baseCarry: 4,
      routes: [{ product: 'produce', from: ['producePallet'], to: ['produceShelf1', 'produceShelf2'] }],
      outfit: { shirt: 0x57c785, pants: 0x2f3542, hat: 'cap', hatColor: 0x3d9a4a },
      unlock: { cost: 150_000, label: 'Hire Produce Clerk', after: ['cashier1'], pad: [5.3, -10.1] } },
    { id: 'stocker2', title: 'Dairy Clerk', role: 'hauler', home: [1.8, -10.4], wage: 1000, baseCarry: 4,
      routes: [{ product: 'milk', from: ['milkPallet'], to: ['fridge1', 'fridge2'] }],
      outfit: { shirt: 0x4c8df6, pants: 0x2f3542, hat: 'cap', hatColor: 0xfdfdf8 },
      unlock: { cost: 240_000, label: 'Hire Dairy Clerk', after: ['stocker1'], pad: [1.6, -10.3] } },
    { id: 'cashier2', title: 'Cashier', role: 'server', station: 'till2', home: [16.0, -3.0], wage: 950,
      outfit: { shirt: 0x3d9a4a, pants: 0x2f3542, hat: 'cap', hatColor: 0xffc23d },
      unlock: { cost: 200_000, label: 'Hire Second Cashier', after: ['till2'], pad: [16.0, -5.5] } },
    { id: 'stocker3', title: 'Shelf Stocker', role: 'hauler', home: [10.0, -10.3], wage: 1100, baseCarry: 4,
      routes: [
        { product: 'snack', from: ['snackPallet'], to: ['snackShelf1', 'snackShelf2'] },
        { product: 'produce', from: ['producePallet'], to: ['produceShelf1', 'produceShelf2'] },
        { product: 'milk', from: ['milkPallet'], to: ['fridge1', 'fridge2'] },
      ],
      outfit: { shirt: 0xf28a2e, pants: 0x2f3542, hat: 'cap', hatColor: 0x3d9a4a },
      unlock: { cost: 360_000, label: 'Hire Shelf Stocker', after: ['snackShelf1'], pad: [9.9, -9.9] } },
    { id: 'cashier3', title: 'Cashier', role: 'server', station: 'till3', home: [18.7, -3.0], wage: 1000,
      outfit: { shirt: 0x3d9a4a, pants: 0x2f3542, hat: 'cap', hatColor: 0x2f3542 },
      unlock: { cost: 340_000, label: 'Hire Third Cashier', after: ['till3'], pad: [18.7, -5.5] } },
    { id: 'manager', title: 'Store Manager', role: 'manager', home: [17.6, -11.3], wage: 5000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0x3d9a4a },
      unlock: { cost: 2_000_000, label: 'Hire Store Manager', after: ['cashier3', 'stocker2', 'stocker3'], pad: [15.8, -9.2] } },
  ],
  upgrades: [
    { id: 'price', name: 'Organic Range', desc: '+12% prices', icon: 'tag', effect: 'price', base: 100_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Express Deliveries', desc: 'Pallets refill faster', icon: 'clock', effect: 'prodSpeed', base: 90_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Pallets', desc: '+2 pallet capacity', icon: 'tray', effect: 'prodCap', base: 60_000, growth: 1.5 },
    { id: 'traffic', name: 'Weekly Flyer', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 150_000, growth: 1.6 },
    { id: 'checkout', name: 'Barcode Scanners', desc: 'Quicker checkout', icon: 'register', effect: 'checkout', base: 120_000, growth: 1.55, after: 'cashier1' },
    { id: 'staff', name: 'Team Briefings', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 170_000, growth: 1.6, after: 'cashier1' },
  ],
  goals: [
    ['@produce', 'Carry produce from the pallet to the shelf'],
    ['cashier1', 'Hire a cashier'],
    ['stocker1', 'Hire a produce clerk'],
    ['snackPallet', 'Order a snack delivery'],
    ['snackShelf1', 'Add a snack shelf'],
    ['till2', 'Open a second checkout'],
    ['cashier2', 'Hire a second cashier'],
    ['stocker2', 'Hire a dairy clerk'],
    ['produceShelf2', 'Add a second produce shelf'],
    ['stocker3', 'Hire a shelf stocker'],
    ['fridge2', 'Add a second chiller'],
    ['snackShelf2', 'Add a second snack shelf'],
    ['till3', 'Open a third checkout'],
    ['cashier3', 'Hire a third cashier'],
    ['manager', 'Hire a store manager'],
    ['@buy:icecream', 'Buy the ice cream shop next door'],
  ],
};
