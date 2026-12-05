import type { BusinessDef, ServiceDef } from './types';

// Petrol station: the first business Downtown, and two trades on one lot. Cars pull up to
// the pumps on the forecourt and are filled from cans carried out of the store room, while
// people on foot come in for snacks at the kiosk. Each side has its own staff.

const NORTH = Math.PI;
const MENU: ServiceDef['menu'] = [{ product: 'fuel', weight: 3 }, { product: 'oil', weight: 1 }];

function pump(n: number, x: number, extra: Partial<ServiceDef> = {}): ServiceDef {
  return {
    type: 'service', id: 'pump' + n, name: 'Pump ' + n, kind: 'bay', model: 'pump', x, z: -7.4,
    menu: MENU,
    server: [x + 1.9, -7.4], stock: [x + 2.0, -5.2], restock: [x + 2.0, -6.3], cash: [x + 1.9, -9.6],
    queue: { start: [x, -7.4], step: [0, 1], max: 2 },
    carSlots: [[x, -7.4, NORTH], [x, -2.5, NORTH]],
    interval: 8.5, orderMin: 2, orderMax: 4, priceMult: 1,
    ...extra,
  };
}

export const PETROL: BusinessDef = {
  id: 'petrol',
  name: 'Turbo Fuel',
  kind: 'Petrol Station',
  blurb: 'Pumps outside, a kiosk inside. Keep both sides of the business moving.',
  icon: 'pump',
  district: 'downtown',
  lotX: 176,
  rent: 36_000,
  weather: { rain: 0.9 },
  buy: { cost: 30_000_000, label: 'Buy Petrol Station', pad: [4.5, 1.5], requires: 'carwash:bay2' },
  theme: {
    wall: 0xfdf3ee, wallTrim: 0xd9412f, floorA: 0xe9eaee, floorB: 0xd9dbe2,
    accent: 0xd9412f, accent2: 0xffd23f, counter: 0x3a4250, counterTop: 0xf5f7f9,
    sign: 'TURBO FUEL', signBg: '#d9412f', signFg: '#fff6d6', uniform: 0xd9412f,
  },
  shell: { w: 9, d: 12, door: [3.5, 5.5], westDoor: [-8.4, -6.4], forecourt: 13.4, lanes: [-3.0, -7.2, -11.4] },
  products: [
    { id: 'fuel', name: 'Fuel', item: 'fuel', price: 9_000, cost: 2_400 },
    { id: 'oil', name: 'Engine Oil', item: 'oil', price: 16_000, cost: 4_500 },
    { id: 'snack', name: 'Road Snacks', item: 'snack', price: 5_200, cost: 1_400 },
  ],
  stations: [
    { type: 'producer', id: 'fuelTank', name: 'Fuel Store', model: 'tank', tint: 0xd9412f, x: 1.9, z: -11.1, product: 'fuel', time: 1.3, cap: 8 },
    { type: 'producer', id: 'oilTank', name: 'Oil Store', model: 'tank', tint: 0x3a4250, x: 4.6, z: -11.1, product: 'oil', time: 3.0, cap: 6,
      unlock: { cost: 7_000_000, label: 'Oil Store', after: ['stocker'], pad: [4.6, -8.9] } },
    { type: 'producer', id: 'snackPallet', name: 'Snack Delivery', model: 'pallet', tint: 0xf28a2e, x: 7.6, z: -11.1, product: 'snack', time: 1.6, cap: 8,
      unlock: { cost: 2_000_000, label: 'Snack Delivery', after: ['kioskShelf'], pad: [7.6, -9.3] } },

    pump(1, -3.0),
    pump(2, -7.2, { unlock: { cost: 6_000_000, label: 'Second Pump', after: ['runner'], pad: [-7.2, -5.0] } }),
    pump(3, -11.4, { unlock: { cost: 9_000_000, label: 'Third Pump', after: ['oilTank'], pad: [-11.4, -5.0] } }),

    { type: 'shelf', id: 'kioskShelf', name: 'Snack Shelf', model: 'gondola', x: 7.2, z: -7.4, product: 'snack', cap: 12,
      browse: [7.4, -6.2], restock: [6.5, -6.15],
      unlock: { cost: 5_000_000, label: 'Kiosk Shelves', after: ['attendant2'], pad: [7.3, -5.6] } },
    { type: 'service', id: 'till', name: 'Kiosk Till', kind: 'counter', model: 'till', x: 6.6, z: -2.9,
      menu: [],
      server: [7.5, -2.9], stock: [6.6, -2.9], restock: [7.5, -4.2], cash: [7.5, -1.0],
      queue: { start: [5.7, -2.8], step: [0, -0.95], max: 4 },
      browse: [{ shelf: 'kioskShelf', chance: 1, max: 3 }],
      interval: 5.5, orderMin: 0, orderMax: 0, priceMult: 1,
      unlock: { cost: 2_000_000, label: 'Kiosk Till', after: ['snackPallet'], pad: [5.6, -1.5] } },
  ],
  staff: [
    { id: 'attendant1', title: 'Pump Attendant', role: 'server', station: 'pump1', home: [-1.1, -7.4], wage: 15_000,
      outfit: { shirt: 0xd9412f, pants: 0x2f3542, hat: 'cap', hatColor: 0xffd23f },
      unlock: { cost: 2_500_000, label: 'Hire Attendant', pad: [-1.1, -3.6] } },
    { id: 'runner', title: 'Fuel Runner', role: 'hauler', home: [3.2, -8.8], wage: 16_000, baseCarry: 4,
      routes: [
        { product: 'fuel', from: ['fuelTank'], to: ['pump1', 'pump2', 'pump3'] },
        { product: 'oil', from: ['oilTank'], to: ['pump1', 'pump2', 'pump3'] },
      ],
      outfit: { shirt: 0xffd23f, pants: 0x2f3542, hat: 'cap', hatColor: 0xd9412f },
      unlock: { cost: 3_000_000, label: 'Hire Fuel Runner', after: ['attendant1'], pad: [3.2, -6.6] } },
    { id: 'attendant2', title: 'Pump Attendant', role: 'server', station: 'pump2', home: [-5.3, -7.4], wage: 16_000,
      outfit: { shirt: 0xd9412f, pants: 0x2f3542, hat: 'cap', hatColor: 0xfdfdf8 },
      unlock: { cost: 4_000_000, label: 'Hire Second Attendant', after: ['pump2'], pad: [-5.3, -3.6] } },
    { id: 'cashier', title: 'Kiosk Cashier', role: 'server', station: 'till', home: [7.5, -2.9], wage: 15_000,
      outfit: { shirt: 0xfdfdf8, pants: 0x2f3542, hat: 'cap', hatColor: 0xd9412f },
      unlock: { cost: 3_000_000, label: 'Hire Kiosk Cashier', after: ['till'], pad: [7.9, -4.9] } },
    { id: 'stocker', title: 'Kiosk Stocker', role: 'hauler', home: [5.0, -9.0], wage: 15_000, baseCarry: 4,
      routes: [{ product: 'snack', from: ['snackPallet'], to: ['kioskShelf'] }],
      outfit: { shirt: 0xf28a2e, pants: 0x2f3542, hat: 'cap', hatColor: 0x2f3542 },
      unlock: { cost: 3_000_000, label: 'Hire Kiosk Stocker', after: ['cashier'], pad: [4.4, -5.6] } },
    { id: 'attendant3', title: 'Pump Attendant', role: 'server', station: 'pump3', home: [-9.5, -7.4], wage: 17_000,
      outfit: { shirt: 0xd9412f, pants: 0x2f3542, hat: 'cap', hatColor: 0x2f3542 },
      unlock: { cost: 5_000_000, label: 'Hire Third Attendant', after: ['pump3'], pad: [-9.5, -3.6] } },
    { id: 'runner2', title: 'Second Runner', role: 'hauler', home: [1.6, -6.2], wage: 18_000, baseCarry: 4,
      routes: [
        { product: 'oil', from: ['oilTank'], to: ['pump3', 'pump2', 'pump1'] },
        { product: 'fuel', from: ['fuelTank'], to: ['pump3', 'pump2', 'pump1'] },
      ],
      outfit: { shirt: 0xffd23f, pants: 0x2f3542, hat: 'cap', hatColor: 0x2f3542 },
      unlock: { cost: 6_000_000, label: 'Hire Second Runner', after: ['pump3'], pad: [1.6, -4.4] } },
    { id: 'manager', title: 'Station Manager', role: 'manager', home: [1.4, -1.4], wage: 75_000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0xd9412f },
      unlock: { cost: 32_000_000, label: 'Hire Station Manager', after: ['attendant3', 'runner2'], pad: [2.4, -2.4] } },
  ],
  upgrades: [
    { id: 'price', name: 'Premium Blend', desc: '+12% prices', icon: 'tag', effect: 'price', base: 2_200_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Tanker Contract', desc: 'Stock arrives faster', icon: 'clock', effect: 'prodSpeed', base: 1_800_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Store Room', desc: '+2 store capacity', icon: 'tray', effect: 'prodCap', base: 1_200_000, growth: 1.5 },
    { id: 'traffic', name: 'Motorway Sign', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 3_000_000, growth: 1.6 },
    { id: 'checkout', name: 'Fast-Flow Nozzles', desc: 'Quicker fill-ups', icon: 'bolt', effect: 'checkout', base: 2_500_000, growth: 1.55 },
    { id: 'staff', name: 'Forecourt Drills', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 3_500_000, growth: 1.6, after: 'attendant1' },
  ],
  goals: [
    ['@fuel', 'Carry fuel out to the pump'],
    ['attendant1', 'Hire a pump attendant'],
    ['runner', 'Hire a fuel runner'],
    ['pump2', 'Open a second pump'],
    ['attendant2', 'Hire a second attendant'],
    ['kioskShelf', 'Fit out the kiosk shelves'],
    ['snackPallet', 'Order snacks for the kiosk'],
    ['till', 'Install the kiosk till'],
    ['cashier', 'Hire a kiosk cashier'],
    ['stocker', 'Hire a kiosk stocker'],
    ['oilTank', 'Add the oil store'],
    ['pump3', 'Open a third pump'],
    ['attendant3', 'Hire a third attendant'],
    ['runner2', 'Hire a second runner'],
    ['manager', 'Hire a station manager'],
  ],
};
