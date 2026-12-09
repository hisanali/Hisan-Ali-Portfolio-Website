import type { BusinessDef, ServiceDef, ShelfDef } from './types';

// Electronics store: nothing arrives ready to sell. Crates of parts come in at the back,
// technicians' workbenches turn them into phones and laptops, and only then do they go out
// on the display tables. Few sales, big tickets: an empty table is an expensive mistake.

const BROWSE: ServiceDef['browse'] = [
  { shelf: 'phoneTable1', chance: 0.6, max: 1 },
  { shelf: 'phoneTable2', chance: 0.6, max: 1 },
  { shelf: 'laptopTable1', chance: 0.45, max: 1 },
  { shelf: 'laptopTable2', chance: 0.45, max: 1 },
];

function till(n: number, x: number, extra: Partial<ServiceDef> = {}): ServiceDef {
  return {
    type: 'service', id: 'till' + n, name: 'Sales Desk ' + n, kind: 'counter', model: 'till', lane: 'checkout', x, z: -3.0,
    menu: [],
    server: [x + 0.9, -3.0], stock: [x, -3.0], restock: [x + 0.9, -4.3], cash: [x + 0.9, -1.05],
    queue: { start: [x - 0.9, -2.9], step: [0, -0.95], max: 5 },
    browse: BROWSE,
    interval: 6.5, orderMin: 0, orderMax: 0, priceMult: 1,
    ...extra,
  };
}

function table(id: string, name: string, product: string, x: number, z: number, extra: Partial<ShelfDef> = {}): ShelfDef {
  return { type: 'shelf', id, name, model: 'display', x, z, product, cap: 8, browse: [x + 0.2, z + 1.2], restock: [x - 0.7, z + 1.25], ...extra };
}

export const ELECTRONICS: BusinessDef = {
  id: 'electronics',
  name: 'Volt House',
  kind: 'Electronics Store',
  blurb: 'Parts in, gadgets out. Keep the workbenches fed and the tables full.',
  icon: 'chip',
  district: 'downtown',
  lotX: 212,
  rent: 220_000,
  weather: { rain: 1.1, heat: 0.9, snow: 1.15 },
  buy: { cost: 100_000_000, label: 'Buy Electronics Store', pad: [8, 1.5], requires: 'fashion:shoeRack1' },
  theme: {
    wall: 0xeef2f8, wallTrim: 0x3457d5, floorA: 0xe6e9f0, floorB: 0xd6dbe6,
    accent: 0x3457d5, accent2: 0x7ee0ff, counter: 0x22262e, counterTop: 0xf5f7f9,
    sign: 'VOLT HOUSE', signBg: '#22262e', signFg: '#7ee0ff', uniform: 0x3457d5,
  },
  shell: { w: 16, d: 12, door: [7, 9] },
  products: [
    { id: 'parts', name: 'Parts', item: 'parts', price: 0, cost: 0 },
    { id: 'phone', name: 'Phones', item: 'phone', price: 130_000, cost: 42_000 },
    { id: 'laptop', name: 'Laptops', item: 'laptop', price: 220_000, cost: 72_000 },
  ],
  stations: [
    { type: 'producer', id: 'partsCrate', name: 'Parts Delivery', model: 'pallet', tint: 0x6b7280, x: 2.2, z: -11.1, product: 'parts', time: 1.3, cap: 8 },
    { type: 'producer', id: 'phoneBench1', name: 'Phone Workbench', model: 'bench', x: 5.6, z: -11.05, product: 'phone', time: 2.6, cap: 6,
      input: { product: 'parts', yield: 2, cap: 6 } },
    { type: 'producer', id: 'laptopBench', name: 'Laptop Workbench', model: 'bench', x: 8.9, z: -11.05, product: 'laptop', time: 3.8, cap: 6,
      input: { product: 'parts', yield: 1, cap: 6 },
      unlock: { cost: 22_500_000, label: 'Laptop Workbench', after: ['tech1'], pad: [8.9, -8.9] } },
    { type: 'producer', id: 'phoneBench2', name: 'Second Phone Workbench', model: 'bench', x: 12.2, z: -11.05, product: 'phone', time: 2.6, cap: 6,
      input: { product: 'parts', yield: 2, cap: 6 },
      unlock: { cost: 35_000_000, label: 'Second Phone Workbench', after: ['tech2'], pad: [12.2, -8.9] } },

    table('phoneTable1', 'Phone Table', 'phone', 2.6, -6.6),
    table('phoneTable2', 'Phone Table', 'phone', 2.6, -3.6,
      { unlock: { cost: 20_000_000, label: 'Second Phone Table', after: ['cashier2'], pad: [2.6, -2.4] } }),
    table('laptopTable1', 'Laptop Table', 'laptop', 5.9, -6.6,
      { unlock: { cost: 15_000_000, label: 'Laptop Table', after: ['laptopBench'], pad: [5.9, -5.4] } }),
    table('laptopTable2', 'Laptop Table', 'laptop', 5.9, -3.6,
      { unlock: { cost: 30_000_000, label: 'Second Laptop Table', after: ['phoneBench2'], pad: [5.9, -2.4] } }),

    till(1, 10.6),
    till(2, 13.3, { unlock: { cost: 20_000_000, label: 'Second Sales Desk', after: ['laptopTable1'], pad: [13.3, -3.0] } }),
  ],
  staff: [
    { id: 'cashier1', title: 'Sales Advisor', role: 'server', station: 'till1', home: [11.5, -3.0], wage: 90_000,
      outfit: { shirt: 0x3457d5, pants: 0x22262e, hat: 'cap', hatColor: 0x7ee0ff },
      unlock: { cost: 12_500_000, label: 'Hire Sales Advisor', pad: [11.5, -5.5] } },
    { id: 'tech1', title: 'Technician', role: 'hauler', home: [4.0, -8.8], wage: 100_000, baseCarry: 4,
      routes: [
        { product: 'parts', from: ['partsCrate'], to: ['phoneBench1', 'phoneBench2'] },
        { product: 'phone', from: ['phoneBench1', 'phoneBench2'], to: ['phoneTable1', 'phoneTable2'] },
      ],
      outfit: { shirt: 0xfdfdf8, pants: 0x22262e, hat: 'cap', hatColor: 0x3457d5 },
      unlock: { cost: 15_000_000, label: 'Hire Technician', after: ['cashier1'], pad: [3.6, -8.6] } },
    { id: 'tech2', title: 'Laptop Technician', role: 'hauler', home: [7.4, -8.8], wage: 105_000, baseCarry: 4,
      routes: [
        { product: 'parts', from: ['partsCrate'], to: ['laptopBench'] },
        { product: 'laptop', from: ['laptopBench'], to: ['laptopTable1', 'laptopTable2'] },
      ],
      outfit: { shirt: 0x7ee0ff, pants: 0x22262e, hat: 'cap', hatColor: 0x22262e },
      unlock: { cost: 22_500_000, label: 'Hire Laptop Technician', after: ['till2'], pad: [7.3, -8.6] } },
    { id: 'cashier2', title: 'Sales Advisor', role: 'server', station: 'till2', home: [14.2, -3.0], wage: 95_000,
      outfit: { shirt: 0x3457d5, pants: 0x22262e, hat: 'cap', hatColor: 0xfdfdf8 },
      unlock: { cost: 20_000_000, label: 'Hire Second Advisor', after: ['phoneBench2'], pad: [14.2, -5.5] } },
    { id: 'tech3', title: 'Floor Technician', role: 'hauler', home: [10.6, -8.8], wage: 115_000, baseCarry: 4,
      routes: [
        { product: 'phone', from: ['phoneBench2', 'phoneBench1'], to: ['phoneTable2', 'phoneTable1'] },
        { product: 'laptop', from: ['laptopBench'], to: ['laptopTable2', 'laptopTable1'] },
        { product: 'parts', from: ['partsCrate'], to: ['phoneBench2', 'laptopBench', 'phoneBench1'] },
      ],
      outfit: { shirt: 0xffc23d, pants: 0x22262e, hat: 'cap', hatColor: 0x3457d5 },
      unlock: { cost: 35_000_000, label: 'Hire Floor Technician', after: ['phoneTable2'], pad: [10.6, -8.6] } },
    { id: 'manager', title: 'Store Manager', role: 'manager', home: [14.6, -10.6], wage: 450_000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0x3457d5 },
      unlock: { cost: 150_000_000, label: 'Hire Store Manager', after: ['laptopTable2', 'tech3'], pad: [14.2, -8.2] } },
  ],
  upgrades: [
    { id: 'price', name: 'Extended Warranty', desc: '+12% prices', icon: 'tag', effect: 'price', base: 12_000_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Precision Tools', desc: 'Benches build faster', icon: 'bolt', effect: 'prodSpeed', base: 10_000_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Trays', desc: '+2 bench capacity', icon: 'tray', effect: 'prodCap', base: 7_000_000, growth: 1.5 },
    { id: 'traffic', name: 'Launch Events', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 16_000_000, growth: 1.6 },
    { id: 'checkout', name: 'Handheld Tills', desc: 'Quicker checkout', icon: 'register', effect: 'checkout', base: 13_000_000, growth: 1.55, after: 'cashier1' },
    { id: 'staff', name: 'Certification', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 18_000_000, growth: 1.6, after: 'cashier1' },
  ],
  goals: [
    ['@parts', 'Carry parts from the crate to the workbench'],
    ['@phone', 'Carry finished phones to the display table'],
    ['cashier1', 'Hire a sales advisor'],
    ['tech1', 'Hire a technician'],
    ['laptopBench', 'Set up a laptop workbench'],
    ['laptopTable1', 'Add a laptop table'],
    ['till2', 'Open a second sales desk'],
    ['tech2', 'Hire a laptop technician'],
    ['phoneBench2', 'Add a second phone workbench'],
    ['cashier2', 'Hire a second advisor'],
    ['phoneTable2', 'Add a second phone table'],
    ['tech3', 'Hire a floor technician'],
    ['laptopTable2', 'Add a second laptop table'],
    ['manager', 'Hire a store manager'],
  ],
};
