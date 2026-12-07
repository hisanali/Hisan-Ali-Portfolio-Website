import type { BusinessDef, ServiceDef, ShelfDef, TableDef } from './types';

// Shopping mall: three businesses under one glass roof. The department store on the left
// sells handbags and perfume from self-service displays through a bank of checkouts. Along
// the back wall are shop units the mall leases out: shoppers who have paid wander into one,
// and every visit earns the mall its cut of the takings, left on the unit's counter. Each
// unit that opens also draws more people in. The food court on the right cooks noodles
// and bubble tea for anyone who wants to sit down.

const BROWSE: ServiceDef['browse'] = [
  { shelf: 'bagDisplay1', chance: 0.65, max: 2 },
  { shelf: 'bagDisplay2', chance: 0.65, max: 2 },
  { shelf: 'perfumeCase1', chance: 0.55, max: 2 },
  { shelf: 'perfumeCase2', chance: 0.55, max: 2 },
];

function till(n: number, x: number, extra: Partial<ServiceDef> = {}): ServiceDef {
  return {
    type: 'service', id: 'till' + n, name: 'Checkout ' + n, kind: 'counter', model: 'till', lane: 'checkout', x, z: -3.0,
    menu: [],
    server: [x + 0.9, -3.0], stock: [x, -3.0], restock: [x + 0.9, -4.3], cash: [x + 0.9, -1.05],
    queue: { start: [x - 0.9, -2.9], step: [0, -0.95], max: 5 },
    browse: BROWSE,
    interval: 6.5, orderMin: 0, orderMax: 0, priceMult: 1,
    dineIn: true, dineChance: 0.6,
    ...extra,
  };
}

function display(id: string, x: number, z: number, extra: Partial<ShelfDef> = {}): ShelfDef {
  return { type: 'shelf', id, name: 'Handbag Display', model: 'display', x, z, product: 'handbag', cap: 8, browse: [x + 0.2, z + 1.2], restock: [x - 0.7, z + 1.25], ...extra };
}

function vitrine(id: string, x: number, z: number, extra: Partial<ShelfDef> = {}): ShelfDef {
  return { type: 'shelf', id, name: 'Perfume Counter', model: 'vitrine', x, z, product: 'perfume', cap: 8, browse: [x + 0.2, z + 1.2], restock: [x - 0.7, z + 1.25], ...extra };
}

type Shop = NonNullable<TableDef['unit']>['shop'];

/** A leased shop unit against the back wall. Shoppers stand at its counter, at z + 1. */
function unit(n: number, x: number, shop: Shop, sign: string, color: number, rent: number, cost: number, after: string[]): TableDef {
  return {
    type: 'table', id: 'unit' + n, name: sign, model: 'unit', x, z: -10.4, for: 'checkout', stay: [5, 9],
    unit: { shop, sign, color, rent, draw: 0.06 },
    unlock: { cost, label: 'Lease Unit: ' + sign, after, pad: [x, -8.6] },
  };
}

export const MALL: BusinessDef = {
  id: 'mall',
  name: 'Grand Arcade',
  kind: 'Shopping Mall',
  blurb: 'A department store, leased shop units and a food court under one roof.',
  icon: 'bag',
  district: 'financial',
  lotX: 431,
  rent: 90_000_000,
  weather: { rain: 1.15, heat: 1.1, snow: 1.25 },
  buy: { cost: 600_000_000_000, label: 'Buy Shopping Mall', pad: [18, 1.5], requires: 'warehouse:forklift2' },
  theme: {
    wall: 0xf6f1e4, wallTrim: 0x1f7a5a, floorA: 0xf1ece0, floorB: 0xe4dccb,
    accent: 0x1f7a5a, accent2: 0xd9a93c, counter: 0x1f5c46, counterTop: 0xfaf6ec,
    sign: 'GRAND ARCADE', signBg: '#1f7a5a', signFg: '#f4d27a', uniform: 0x1f7a5a,
  },
  shell: { w: 36, d: 13, door: [17, 19] },
  products: [
    { id: 'handbag', name: 'Handbags', item: 'handbag', price: 380_000_000, cost: 100_000_000 },
    { id: 'perfume', name: 'Perfume', item: 'perfume', price: 290_000_000, cost: 75_000_000 },
    { id: 'noodles', name: 'Noodles', item: 'noodles', price: 210_000_000, cost: 55_000_000 },
    { id: 'boba', name: 'Bubble Tea', item: 'boba', price: 160_000_000, cost: 40_000_000 },
  ],
  stations: [
    { type: 'producer', id: 'bagPallet', name: 'Handbag Delivery', model: 'pallet', tint: 0x1f7a5a, x: 2.0, z: -12.1, product: 'handbag', time: 2.2, cap: 8 },
    { type: 'producer', id: 'perfumePallet', name: 'Perfume Delivery', model: 'pallet', tint: 0xc77dba, x: 5.4, z: -12.1, product: 'perfume', time: 2.2, cap: 8,
      unlock: { cost: 70_000_000_000, label: 'Perfume Delivery', after: ['stocker1'], pad: [5.4, -9.9] } },

    display('bagDisplay1', 2.4, -8.0),
    display('bagDisplay2', 6.0, -8.0, { unlock: { cost: 90_000_000_000, label: 'Second Handbag Display', after: ['unit2'], pad: [6.0, -6.8] } }),
    vitrine('perfumeCase1', 2.4, -4.9, { unlock: { cost: 80_000_000_000, label: 'Perfume Counter', after: ['perfumePallet'], pad: [2.4, -3.7] } }),
    vitrine('perfumeCase2', 6.0, -4.9, { unlock: { cost: 120_000_000_000, label: 'Second Perfume Counter', after: ['stocker2'], pad: [6.0, -3.7] } }),

    till(1, 9.4),
    till(2, 12.1, { unlock: { cost: 110_000_000_000, label: 'Second Checkout', after: ['perfumeCase1'], pad: [12.1, -3.0] } }),

    unit(1, 13.2, 'florist', 'BLOOM & STEM', 0xd9577a, 210_000_000, 45_000_000_000, ['cashier1']),
    unit(2, 16.6, 'games', 'PIXEL PIT', 0x4c6ef5, 250_000_000, 85_000_000_000, ['stocker1']),
    unit(3, 20.0, 'watches', 'TICK & TOCK', 0x2b2d42, 340_000_000, 150_000_000_000, ['cashier2']),
    unit(4, 23.4, 'sweets', 'SUGAR LOOP', 0xf28a2e, 230_000_000, 180_000_000_000, ['unit3']),
    unit(5, 26.8, 'books', 'PAGE TURNER', 0x8a5a3c, 270_000_000, 220_000_000_000, ['unit4']),

    { type: 'producer', id: 'wok', name: 'Noodle Wok', model: 'wok', x: 30.0, z: -12.05, product: 'noodles', time: 3.0, cap: 8,
      unlock: { cost: 100_000_000_000, label: 'Food Court: Noodle Wok', after: ['unit2'], pad: [30.0, -10.0] } },
    { type: 'producer', id: 'teabar', name: 'Tea Bar', model: 'teabar', x: 33.4, z: -12.05, product: 'boba', time: 2.4, cap: 8,
      unlock: { cost: 140_000_000_000, label: 'Bubble Tea Bar', after: ['server'], pad: [33.4, -10.0] } },
    { type: 'service', id: 'foodCounter', name: 'Food Court Counter', kind: 'counter', x: 31.6, z: -7.6,
      menu: [{ product: 'noodles', weight: 1.2 }, { product: 'boba', weight: 1 }],
      server: [32.0, -8.75], stock: [30.6, -7.6], restock: [30.6, -8.75], cash: [34.5, -9.0],
      queue: { start: [32.0, -6.4], step: [0, 1], max: 3 },
      interval: 6, orderMin: 1, orderMax: 2, priceMult: 1, dineIn: true },

    { type: 'table', id: 'ftable1', name: 'Table', x: 24.6, z: -4.6, for: 'foodCounter',
      unlock: { cost: 60_000_000_000, label: 'Food Court Table', after: ['wok'], pad: [24.6, -4.6] } },
    { type: 'table', id: 'ftable2', name: 'Table', x: 28.0, z: -4.6, for: 'foodCounter',
      unlock: { cost: 80_000_000_000, label: 'Food Court Table', after: ['ftable1'], pad: [28.0, -4.6] } },
    { type: 'table', id: 'ftable3', name: 'Table', x: 24.6, z: -1.8, for: 'foodCounter',
      unlock: { cost: 100_000_000_000, label: 'Food Court Table', after: ['cleaner'], pad: [24.6, -1.8] } },
    { type: 'table', id: 'ftable4', name: 'Table', x: 28.0, z: -1.8, for: 'foodCounter',
      unlock: { cost: 120_000_000_000, label: 'Food Court Table', after: ['ftable3'], pad: [28.0, -1.8] } },
  ],
  staff: [
    { id: 'cashier1', title: 'Cashier', role: 'server', station: 'till1', home: [10.3, -3.0], wage: 30_000_000,
      outfit: { shirt: 0x1f7a5a, pants: 0x22262e, hat: 'cap', hatColor: 0xd9a93c },
      unlock: { cost: 30_000_000_000, label: 'Hire Cashier', pad: [10.3, -5.6] } },
    { id: 'stocker1', title: 'Stock Clerk', role: 'hauler', home: [3.8, -10.4], wage: 32_000_000, baseCarry: 4,
      routes: [{ product: 'handbag', from: ['bagPallet'], to: ['bagDisplay1', 'bagDisplay2'] }],
      outfit: { shirt: 0xd9a93c, pants: 0x22262e, hat: 'cap', hatColor: 0x1f7a5a },
      unlock: { cost: 55_000_000_000, label: 'Hire Stock Clerk', after: ['unit1'], pad: [3.8, -10.2] } },
    { id: 'cook', title: 'Food Court Cook', role: 'hauler', home: [31.8, -10.1], wage: 34_000_000, baseCarry: 4,
      routes: [
        { product: 'noodles', from: ['wok'], to: ['foodCounter'] },
        { product: 'boba', from: ['teabar'], to: ['foodCounter'] },
      ],
      outfit: { shirt: 0xffffff, pants: 0x22262e, hat: 'chef', hatColor: 0xffffff },
      unlock: { cost: 90_000_000_000, label: 'Hire Food Court Cook', after: ['wok'], pad: [28.4, -9.6] } },
    { id: 'server', title: 'Food Server', role: 'server', station: 'foodCounter', home: [32.0, -8.75], wage: 30_000_000,
      outfit: { shirt: 0xf28a2e, pants: 0x22262e, hat: 'cap', hatColor: 0x1f7a5a },
      unlock: { cost: 95_000_000_000, label: 'Hire Food Server', after: ['cook'], pad: [34.6, -6.6] } },
    { id: 'stocker2', title: 'Perfume Clerk', role: 'hauler', home: [7.4, -10.4], wage: 34_000_000, baseCarry: 4,
      routes: [
        { product: 'perfume', from: ['perfumePallet'], to: ['perfumeCase1', 'perfumeCase2'] },
        { product: 'handbag', from: ['bagPallet'], to: ['bagDisplay1', 'bagDisplay2'] },
      ],
      outfit: { shirt: 0xc77dba, pants: 0x22262e, hat: 'cap', hatColor: 0x1f7a5a },
      unlock: { cost: 110_000_000_000, label: 'Hire Perfume Clerk', after: ['perfumeCase1'], pad: [8.0, -10.2] } },
    { id: 'cashier2', title: 'Cashier', role: 'server', station: 'till2', home: [13.0, -3.0], wage: 32_000_000,
      outfit: { shirt: 0x1f7a5a, pants: 0x22262e, hat: 'cap', hatColor: 0x22262e },
      unlock: { cost: 120_000_000_000, label: 'Hire Second Cashier', after: ['till2'], pad: [14.4, -5.0] } },
    { id: 'cleaner', title: 'Cleaner', role: 'cleaner', home: [26.3, -0.9], wage: 26_000_000,
      outfit: { shirt: 0x3fb8a9, pants: 0x22262e, hat: 'cap', hatColor: 0x3fb8a9 },
      unlock: { cost: 70_000_000_000, label: 'Hire Cleaner', after: ['ftable2'], pad: [21.8, -1.6] } },
    { id: 'manager', title: 'Mall Manager', role: 'manager', home: [34.6, -2.6], wage: 150_000_000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0xd9a93c },
      unlock: { cost: 1_800_000_000_000, label: 'Hire Mall Manager', after: ['unit5', 'teabar', 'ftable4', 'perfumeCase2', 'bagDisplay2'], pad: [34.0, -4.4] } },
  ],
  upgrades: [
    { id: 'price', name: 'Designer Labels', desc: '+12% prices', icon: 'tag', effect: 'price', base: 50_000_000_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Priority Deliveries', desc: 'Pallets and kitchens work faster', icon: 'clock', effect: 'prodSpeed', base: 40_000_000_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Stock Room', desc: '+2 capacity at the pallets and kitchens', icon: 'tray', effect: 'prodCap', base: 30_000_000_000, growth: 1.5 },
    { id: 'tips', name: 'Lease Reviews', desc: '+20% rent from the shop units', icon: 'shop', effect: 'tips', base: 60_000_000_000, growth: 1.55, after: 'unit1' },
    { id: 'traffic', name: 'Billboard Campaign', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 70_000_000_000, growth: 1.6 },
    { id: 'checkout', name: 'Tap to Pay', desc: 'Quicker checkout', icon: 'register', effect: 'checkout', base: 50_000_000_000, growth: 1.55, after: 'cashier1' },
    { id: 'staff', name: 'Customer Service Training', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 75_000_000_000, growth: 1.6, after: 'cashier1' },
  ],
  goals: [
    ['@handbag', 'Carry handbags from the delivery to the display'],
    ['cashier1', 'Hire a cashier'],
    ['unit1', 'Lease the first shop unit'],
    ['@rent', 'Collect the rent a tenant leaves on their counter'],
    ['stocker1', 'Hire a stock clerk'],
    ['unit2', 'Lease a second shop unit'],
    ['wok', 'Open the food court'],
    ['cook', 'Hire a food court cook'],
    ['ftable1', 'Put a table in the food court'],
    ['server', 'Hire a food server'],
    ['perfumePallet', 'Order a perfume delivery'],
    ['perfumeCase1', 'Open a perfume counter'],
    ['till2', 'Open a second checkout'],
    ['cashier2', 'Hire a second cashier'],
    ['unit3', 'Lease a third shop unit'],
    ['stocker2', 'Hire a perfume clerk'],
    ['teabar', 'Open the bubble tea bar'],
    ['cleaner', 'Hire a cleaner'],
    ['unit5', 'Lease every shop unit'],
    ['manager', 'Hire a mall manager'],
  ],
};
