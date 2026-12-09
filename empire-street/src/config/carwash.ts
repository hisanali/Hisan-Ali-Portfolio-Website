import type { BusinessDef, ServiceDef } from './types';

// Car wash: no walk-in customers at all. Cars pull off the road into one of two bays on
// the forecourt, are washed with soap carried out from the supply room, and drive out the
// back. Nobody washes a car in the rain.

const NORTH = Math.PI;
const MENU: ServiceDef['menu'] = [{ product: 'soap', weight: 3 }, { product: 'wax', weight: 1 }];

function bay(n: number, x: number, extra: Partial<ServiceDef> = {}): ServiceDef {
  return {
    type: 'service', id: 'bay' + n, name: 'Wash Bay ' + n, kind: 'bay', x, z: -7.4,
    menu: MENU,
    server: [x + 1.9, -7.4], stock: [x + 2.0, -5.2], restock: [x + 2.0, -6.3], cash: [x + 1.9, -9.6],
    queue: { start: [x, -7.4], step: [0, 1], max: 2 },
    carSlots: [[x, -7.4, NORTH], [x, -2.5, NORTH]],
    interval: 9, orderMin: 2, orderMax: 3, priceMult: 1,
    ...extra,
  };
}

export const CARWASH: BusinessDef = {
  id: 'carwash',
  name: 'Sparkle Bay',
  kind: 'Car Wash',
  blurb: 'Soap, rinse, repeat. Keep the bays supplied and the cars moving.',
  icon: 'drop',
  district: 'commercial',
  lotX: 138,
  rent: 14_000,
  weather: { sunny: 1.15, rain: 0.4, snow: 0.55 },
  buy: { cost: 9_000_000, label: 'Buy Car Wash', pad: [3.5, 1.5], requires: 'icecream:scoopWindow' },
  theme: {
    wall: 0xeaf6fd, wallTrim: 0x297782, floorA: 0xe3edf3, floorB: 0xd3e2ec,
    accent: 0x148c99, accent2: 0xffbd55, counter: 0x3b6f95, counterTop: 0xf5fbff,
    sign: 'SPARKLE BAY', signBg: '#246574', signFg: '#ffffff', uniform: 0x2f8fd0,
  },
  shell: { w: 7, d: 12, door: [2.5, 4.5], westDoor: [-8.4, -6.4], forecourt: 9.2, lanes: [-3.0, -7.2] },
  products: [
    { id: 'soap', name: 'Wash & Rinse', item: 'soap', price: 6000, cost: 1200 },
    { id: 'wax', name: 'Hot Wax', item: 'wax', price: 9500, cost: 2000 },
  ],
  stations: [
    { type: 'producer', id: 'soapTank', name: 'Soap Mixer', model: 'tank', tint: 0x4c8df6, x: 2.0, z: -11.1, product: 'soap', time: 1.5, cap: 8 },
    { type: 'producer', id: 'waxTank', name: 'Wax Melter', model: 'tank', tint: 0xffb52e, x: 5.0, z: -11.1, product: 'wax', time: 3.2, cap: 6,
      unlock: { cost: 4_000_000, label: 'Wax Melter', after: ['runner'], pad: [5.0, -8.9] } },

    bay(1, -3.0),
    bay(2, -7.2, { unlock: { cost: 3_000_000, label: 'Second Wash Bay', after: ['washer1'], pad: [-7.2, -5.0] } }),
  ],
  staff: [
    { id: 'washer1', title: 'Washer', role: 'server', station: 'bay1', home: [-1.1, -7.4], wage: 6000,
      outfit: { shirt: 0x2f8fd0, pants: 0x2f3542, hat: 'cap', hatColor: 0xffd23f },
      unlock: { cost: 1_200_000, label: 'Hire Washer', pad: [-1.1, -3.6] } },
    { id: 'runner', title: 'Supply Runner', role: 'hauler', home: [3.5, -8.6], wage: 6500, baseCarry: 4,
      routes: [
        { product: 'soap', from: ['soapTank'], to: ['bay1', 'bay2'] },
        { product: 'wax', from: ['waxTank'], to: ['bay1', 'bay2'] },
      ],
      outfit: { shirt: 0xffd23f, pants: 0x2f3542, hat: 'cap', hatColor: 0x2f8fd0 },
      unlock: { cost: 1_600_000, label: 'Hire Supply Runner', after: ['washer1'], pad: [3.5, -6.6] } },
    { id: 'washer2', title: 'Washer', role: 'server', station: 'bay2', home: [-5.3, -7.4], wage: 6500,
      outfit: { shirt: 0x2f8fd0, pants: 0x2f3542, hat: 'cap', hatColor: 0xfdfdf8 },
      unlock: { cost: 2_000_000, label: 'Hire Second Washer', after: ['bay2'], pad: [-5.3, -3.6] } },
    { id: 'runner2', title: 'Second Runner', role: 'hauler', home: [1.6, -6.2], wage: 7000, baseCarry: 4,
      routes: [
        { product: 'wax', from: ['waxTank'], to: ['bay1', 'bay2'] },
        { product: 'soap', from: ['soapTank'], to: ['bay1', 'bay2'] },
      ],
      outfit: { shirt: 0xffd23f, pants: 0x2f3542, hat: 'cap', hatColor: 0x2f3542 },
      unlock: { cost: 3_500_000, label: 'Hire Second Runner', after: ['waxTank'], pad: [1.6, -4.4] } },
    { id: 'manager', title: 'Site Manager', role: 'manager', home: [5.6, -3.2], wage: 30_000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0x2f8fd0 },
      unlock: { cost: 15_000_000, label: 'Hire Site Manager', after: ['washer2', 'runner2'], pad: [3.6, -2.6] } },
  ],
  upgrades: [
    { id: 'price', name: 'Triple Foam', desc: '+12% wash prices', icon: 'tag', effect: 'price', base: 900_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Bulk Concentrate', desc: 'Supplies mix faster', icon: 'clock', effect: 'prodSpeed', base: 750_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Racks', desc: '+2 supply capacity', icon: 'tray', effect: 'prodCap', base: 500_000, growth: 1.5 },
    { id: 'traffic', name: 'Roadside Banner', desc: '+12% cars', icon: 'megaphone', effect: 'traffic', base: 1_200_000, growth: 1.6 },
    { id: 'checkout', name: 'Power Jets', desc: 'Quicker washes', icon: 'bolt', effect: 'checkout', base: 1_000_000, growth: 1.55 },
    { id: 'staff', name: 'Pit Crew Drills', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 1_400_000, growth: 1.6, after: 'washer1' },
  ],
  goals: [
    ['@soap', 'Carry soap out to the wash bay'],
    ['washer1', 'Hire a washer'],
    ['runner', 'Hire a supply runner'],
    ['bay2', 'Open a second wash bay'],
    ['washer2', 'Hire a second washer'],
    ['waxTank', 'Install the wax melter'],
    ['runner2', 'Hire a second runner'],
    ['manager', 'Hire a site manager'],
  ],
};
