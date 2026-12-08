import type { BusinessDef, ServiceDef, ShelfDef } from './types';

// Furniture store: the longest supply chain on the street. Timber comes in at the back, the
// sawmill cuts it into planks, and the workshops turn planks into chairs, tables and sofas for
// the showroom floor. Each sale is worth a great deal, and delivery vans pull up at the dock
// to collect whole orders at a premium.

const EAST = Math.PI / 2;

const BROWSE: ServiceDef['browse'] = [
  { shelf: 'chairFloor1', chance: 0.4, max: 1 },
  { shelf: 'chairFloor2', chance: 0.4, max: 1 },
  { shelf: 'tableFloor1', chance: 0.3, max: 1 },
  { shelf: 'tableFloor2', chance: 0.3, max: 1 },
  { shelf: 'sofaFloor1', chance: 0.25, max: 1 },
  { shelf: 'sofaFloor2', chance: 0.25, max: 1 },
];

function till(n: number, x: number, extra: Partial<ServiceDef> = {}): ServiceDef {
  return {
    type: 'service', id: 'till' + n, name: 'Sales Desk ' + n, kind: 'counter', model: 'till', lane: 'checkout', x, z: -3.0,
    menu: [],
    server: [x + 0.9, -3.0], stock: [x, -3.0], restock: [x + 0.9, -4.3], cash: [x + 0.9, -1.05],
    queue: { start: [x - 0.9, -2.9], step: [0, -0.95], max: 5 },
    browse: BROWSE,
    interval: 9.0, orderMin: 0, orderMax: 0, priceMult: 1,
    ...extra,
  };
}

function floor(id: string, name: string, product: string, x: number, z: number, extra: Partial<ShelfDef> = {}): ShelfDef {
  return { type: 'shelf', id, name, model: 'plinth', x, z, product, cap: 6, browse: [x + 0.2, z + 1.2], restock: [x - 0.7, z + 1.25], ...extra };
}

export const FURNITURE: BusinessDef = {
  id: 'furniture',
  name: 'Oak & Ember',
  kind: 'Furniture Store',
  blurb: 'Timber to planks to furniture. Keep the workshops fed and the showroom full.',
  icon: 'sofa',
  district: 'luxury',
  lotX: 304,
  rent: 4_000_000,
  weather: { rain: 1.15, heat: 0.9, snow: 1.1 },
  buy: { cost: 4_000_000_000, label: 'Buy Furniture Store', pad: [8.5, 1.5], requires: 'gym:juicebar' },
  theme: {
    wall: 0xf4ede2, wallTrim: 0x6b4a2e, floorA: 0xd9c3a3, floorB: 0xcdb592,
    accent: 0x6b4a2e, accent2: 0xd9a441, counter: 0x3b2c22, counterTop: 0xf8f1e4,
    sign: 'OAK & EMBER', signBg: '#3b2c22', signFg: '#f1d27a', uniform: 0x6b4a2e,
  },
  shell: { w: 18, d: 12, door: [7.5, 9.5], frontWindows: [[1.3, 3.1]] },
  products: [
    { id: 'timber', name: 'Timber', item: 'timber', price: 0, cost: 0 },
    { id: 'plank', name: 'Planks', item: 'plank', price: 0, cost: 0 },
    { id: 'chair', name: 'Chairs', item: 'chair', price: 2_100_000, cost: 600_000 },
    { id: 'table', name: 'Tables', item: 'sidetable', price: 3_900_000, cost: 1_100_000 },
    { id: 'sofa', name: 'Sofas', item: 'sofa', price: 5_800_000, cost: 1_600_000 },
  ],
  stations: [
    { type: 'producer', id: 'timberStack', name: 'Timber Delivery', model: 'pallet', tint: 0x9a6b3f, x: 1.6, z: -11.1, product: 'timber', time: 1.2, cap: 8 },
    { type: 'producer', id: 'sawmill', name: 'Sawmill', model: 'saw', x: 4.5, z: -11.05, product: 'plank', time: 1.3, cap: 8,
      input: { product: 'timber', yield: 3, cap: 6 } },
    { type: 'producer', id: 'chairShop', name: 'Chair Workshop', model: 'joinery', x: 7.5, z: -11.05, product: 'chair', time: 4.5, cap: 6,
      input: { product: 'plank', yield: 1, cap: 6 } },
    { type: 'producer', id: 'tableShop', name: 'Table Workshop', model: 'joinery', x: 10.5, z: -11.05, product: 'table', time: 5.5, cap: 6,
      input: { product: 'plank', yield: 1, cap: 6 },
      unlock: { cost: 300_000_000, label: 'Table Workshop', after: ['sawyer'], pad: [10.5, -8.9] } },
    { type: 'producer', id: 'sofaShop', name: 'Upholstery Workshop', model: 'upholstery', x: 13.5, z: -11.05, product: 'sofa', time: 5.5, cap: 6,
      input: { product: 'plank', yield: 1, cap: 6 },
      unlock: { cost: 520_000_000, label: 'Upholstery Workshop', after: ['porter1'], pad: [13.5, -8.9] } },

    floor('chairFloor1', 'Chair Display', 'chair', 2.6, -7.4),
    floor('chairFloor2', 'Chair Display', 'chair', 2.6, -4.6,
      { unlock: { cost: 320_000_000, label: 'Second Chair Display', after: ['cashier2'], pad: [2.6, -3.4] } }),
    floor('tableFloor1', 'Table Display', 'table', 5.9, -7.4,
      { unlock: { cost: 220_000_000, label: 'Table Display', after: ['tableShop'], pad: [5.9, -6.2] } }),
    floor('tableFloor2', 'Table Display', 'table', 5.9, -4.6,
      { unlock: { cost: 450_000_000, label: 'Second Table Display', after: ['sofaFloor1'], pad: [5.9, -3.4] } }),
    floor('sofaFloor1', 'Sofa Display', 'sofa', 9.2, -7.4,
      { unlock: { cost: 380_000_000, label: 'Sofa Display', after: ['sofaShop'], pad: [9.2, -6.2] } }),
    floor('sofaFloor2', 'Sofa Display', 'sofa', 9.2, -4.6,
      { unlock: { cost: 560_000_000, label: 'Second Sofa Display', after: ['porter2'], pad: [9.2, -3.4] } }),

    till(1, 12.4),
    till(2, 15.1, { unlock: { cost: 280_000_000, label: 'Second Sales Desk', after: ['tableFloor1'], pad: [15.1, -3.0] } }),

    { type: 'service', id: 'dock', name: 'Delivery Dock', kind: 'delivery', vehicle: 'pickup', x: 2.2, z: 0,
      menu: [{ product: 'sofa', weight: 3 }, { product: 'table', weight: 2 }, { product: 'chair', weight: 2 }],
      server: [2.2, -1.95], stock: [2.2, -0.8], restock: [1.15, -1.95], cash: [4.2, -1.1],
      queue: { start: [2.2, 1.0], step: [1, 0], max: 3 },
      carSlots: [[4.65, 4.55, EAST], [-1.65, 4.55, EAST]],
      interval: 18, orderMin: 1, orderMax: 2, priceMult: 1.3,
      unlock: { cost: 600_000_000, label: 'Delivery Dock', after: ['sofaFloor1'], pad: [2.2, -2.3] } },
  ],
  staff: [
    { id: 'cashier1', title: 'Sales Consultant', role: 'server', station: 'till1', home: [13.3, -3.0], wage: 2_400_000,
      outfit: { shirt: 0x6b4a2e, pants: 0x2b2420, hat: 'tie', hatColor: 0xd9a441 },
      unlock: { cost: 240_000_000, label: 'Hire Sales Consultant', pad: [13.3, -5.5] } },
    { id: 'sawyer', title: 'Sawyer', role: 'hauler', home: [3.2, -8.9], wage: 2_600_000, baseCarry: 5,
      routes: [
        { product: 'timber', from: ['timberStack'], to: ['sawmill'] },
        { product: 'plank', from: ['sawmill'], to: ['chairShop', 'tableShop', 'sofaShop'] },
      ],
      outfit: { shirt: 0xd9a441, pants: 0x3b2c22, hat: 'cap', hatColor: 0x6b4a2e },
      unlock: { cost: 280_000_000, label: 'Hire Sawyer', after: ['cashier1'], pad: [3.0, -9.3] } },
    { id: 'porter1', title: 'Showroom Porter', role: 'hauler', home: [7.4, -9.0], wage: 2_800_000, baseCarry: 5,
      routes: [
        { product: 'chair', from: ['chairShop'], to: ['chairFloor1', 'chairFloor2'] },
        { product: 'table', from: ['tableShop'], to: ['tableFloor1', 'tableFloor2'] },
      ],
      outfit: { shirt: 0xfdfdf8, pants: 0x3b2c22, hat: 'cap', hatColor: 0x6b4a2e },
      unlock: { cost: 340_000_000, label: 'Hire Showroom Porter', after: ['tableFloor1'], pad: [7.5, -9.3] } },
    { id: 'cashier2', title: 'Sales Consultant', role: 'server', station: 'till2', home: [16.0, -3.0], wage: 2_500_000,
      outfit: { shirt: 0x6b4a2e, pants: 0x2b2420, hat: 'tie', hatColor: 0xfdfdf8 },
      unlock: { cost: 300_000_000, label: 'Hire Second Consultant', after: ['till2'], pad: [16.0, -5.5] } },
    { id: 'porter2', title: 'Upholstery Porter', role: 'hauler', home: [12.0, -9.0], wage: 3_000_000, baseCarry: 5,
      routes: [
        { product: 'sofa', from: ['sofaShop'], to: ['sofaFloor1', 'sofaFloor2', 'dock'] },
        { product: 'plank', from: ['sawmill'], to: ['sofaShop', 'tableShop', 'chairShop'] },
        { product: 'table', from: ['tableShop'], to: ['dock', 'tableFloor2', 'tableFloor1'] },
        { product: 'chair', from: ['chairShop'], to: ['dock', 'chairFloor2', 'chairFloor1'] },
      ],
      outfit: { shirt: 0xb3563a, pants: 0x3b2c22, hat: 'cap', hatColor: 0xd9a441 },
      unlock: { cost: 420_000_000, label: 'Hire Upholstery Porter', after: ['chairFloor2'], pad: [12.0, -9.3] } },
    { id: 'dispatcher', title: 'Dispatcher', role: 'server', station: 'dock', home: [2.2, -1.95], wage: 2_800_000,
      outfit: { shirt: 0xd9a441, pants: 0x2b2420, hat: 'cap', hatColor: 0x3b2c22 },
      unlock: { cost: 400_000_000, label: 'Hire Dispatcher', after: ['dock'], pad: [5.4, -1.6] } },
    { id: 'manager', title: 'Showroom Manager', role: 'manager', home: [16.4, -10.6], wage: 12_000_000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0xd9a441 },
      unlock: { cost: 5_000_000_000, label: 'Hire Showroom Manager', after: ['sofaFloor2', 'tableFloor2', 'dispatcher'], pad: [16.2, -8.4] } },
  ],
  upgrades: [
    { id: 'price', name: 'Hand-Finished Detail', desc: '+12% prices', icon: 'tag', effect: 'price', base: 500_000_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Power Tools', desc: 'The sawmill and workshops run faster', icon: 'bolt', effect: 'prodSpeed', base: 400_000_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Racks', desc: '+2 workshop capacity', icon: 'tray', effect: 'prodCap', base: 280_000_000, growth: 1.5 },
    { id: 'traffic', name: 'Interior Magazine Ads', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 650_000_000, growth: 1.6 },
    { id: 'checkout', name: 'Tablet Checkout', desc: 'Quicker checkout', icon: 'register', effect: 'checkout', base: 500_000_000, growth: 1.55, after: 'cashier1' },
    { id: 'staff', name: 'Craft Apprenticeships', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 700_000_000, growth: 1.6, after: 'cashier1' },
  ],
  goals: [
    ['@timber', 'Carry timber from the stack to the sawmill'],
    ['@plank', 'Carry planks to the chair workshop'],
    ['@chair', 'Carry finished chairs to the showroom'],
    ['cashier1', 'Hire a sales consultant'],
    ['sawyer', 'Hire a sawyer'],
    ['tableShop', 'Set up a table workshop'],
    ['tableFloor1', 'Add a table display'],
    ['till2', 'Open a second sales desk'],
    ['porter1', 'Hire a showroom porter'],
    ['cashier2', 'Hire a second consultant'],
    ['sofaShop', 'Set up the upholstery workshop'],
    ['sofaFloor1', 'Add a sofa display'],
    ['chairFloor2', 'Add a second chair display'],
    ['dock', 'Open the delivery dock'],
    ['dispatcher', 'Hire a dispatcher'],
    ['porter2', 'Hire an upholstery porter'],
    ['tableFloor2', 'Add a second table display'],
    ['sofaFloor2', 'Add a second sofa display'],
    ['manager', 'Hire a showroom manager'],
  ],
};
