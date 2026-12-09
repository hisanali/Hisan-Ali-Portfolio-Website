import type { BusinessDef, ServiceDef, TableDef } from './types';

// Cinema: everybody buys a ticket, most add popcorn or a drink, and then they sit through the
// film and leave their rubbish behind. The crowd is not steady: when the doors open for the
// next show a queue forms at once, and between shows the lobby is nearly empty. Stock the
// counter during the lull.

const MENU: ServiceDef['menu'] = [
  { product: 'ticket', weight: 0, every: true },
  { product: 'popcorn', weight: 5 },
  { product: 'soda', weight: 4 },
];

function row(id: string, rowLetter: string, x: number, z: number, extra: Partial<TableDef> = {}): TableDef {
  return { type: 'table', id, name: 'Row of Seats', model: 'seats', rowLetter, stay: [13, 18], x, z, ...extra };
}

export const CINEMA: BusinessDef = {
  id: 'cinema',
  name: 'Starlight Cinema',
  kind: 'Cinema',
  blurb: 'Tickets, popcorn, and a rush every time the doors open.',
  icon: 'film',
  district: 'beach',
  lotX: 247,
  rent: 600_000,
  weather: { rain: 1.3, heat: 1.15, sunny: 0.9, snow: 1.4 },
  shows: { every: 80, doors: 24, boost: 2.4, lull: 0.55 },
  buy: { cost: 500_000_000, label: 'Buy Cinema', pad: [9, 1.5], requires: 'electronics:laptopTable1' },
  theme: {
    wall: 0x2b2438, wallTrim: 0xd9a441, floorA: 0x7a2633, floorB: 0x6a1f2b,
    accent: 0xb3263a, accent2: 0xffd166, counter: 0x3a2f4a, counterTop: 0xfdf3dc,
    sign: 'STARLIGHT CINEMA', signBg: '#1f1a2b', signFg: '#ffd166', uniform: 0xb3263a,
  },
  shell: { w: 18, d: 12, door: [7.6, 9.6], frontWindows: [[1.6, 3.4]], screen: [10.6, 16.8] },
  products: [
    { id: 'ticket', name: 'Tickets', item: 'ticket', price: 280_000, cost: 50_000 },
    { id: 'popcorn', name: 'Popcorn', item: 'popcorn', price: 160_000, cost: 35_000 },
    { id: 'soda', name: 'Soda', item: 'soda', price: 120_000, cost: 25_000 },
  ],
  stations: [
    { type: 'producer', id: 'printer', name: 'Ticket Printer', model: 'printer', x: 1.6, z: -11.05, product: 'ticket', time: 1.5, cap: 8 },
    { type: 'producer', id: 'popper', name: 'Popcorn Machine', model: 'popper', x: 4.2, z: -11.05, product: 'popcorn', time: 2.3, cap: 6,
      unlock: { cost: 50_000_000, label: 'Popcorn Machine', after: ['cashier1'], pad: [4.2, -8.9] } },
    { type: 'producer', id: 'fountain', name: 'Soda Fountain', model: 'fountain', x: 6.9, z: -11.05, product: 'soda', time: 2.0, cap: 6,
      unlock: { cost: 105_000_000, label: 'Soda Fountain', after: ['runner1'], pad: [6.9, -8.9] } },

    { type: 'service', id: 'boxoffice', name: 'Box Office', kind: 'counter', x: 5.2, z: -6.3, menu: MENU,
      server: [6.1, -7.45], stock: [4.4, -6.3], restock: [4.4, -7.45], cash: [8.3, -7.3],
      queue: { start: [6.1, -5.1], step: [0, 1], max: 6 },
      interval: 5.0, orderMin: 0, orderMax: 2, priceMult: 1, dineIn: true },
    { type: 'service', id: 'window', name: 'Street Window', kind: 'window', x: 2.5, z: 0, menu: MENU,
      server: [2.5, -1.95], stock: [2.5, -0.8], restock: [1.45, -1.95], cash: [4.6, -1.1],
      queue: { start: [2.5, 1.0], step: [1, 0], max: 4 },
      interval: 7.5, orderMin: 0, orderMax: 2, priceMult: 1.1, dineIn: true,
      unlock: { cost: 135_000_000, label: 'Street Window', after: ['rowA2'], pad: [2.5, -2.9] } },

    row('rowA1', 'A', 11.9, -8.3),
    row('rowB1', 'A', 15.5, -8.3, { unlock: { cost: 45_000_000, label: 'Second Row', after: ['cashier1'], pad: [15.5, -9.6] } }),
    row('rowA2', 'B', 11.9, -6.0, { unlock: { cost: 75_000_000, label: 'Third Row', after: ['usher'], pad: [11.9, -7.3] } }),
    row('rowB2', 'B', 15.5, -6.0, { unlock: { cost: 105_000_000, label: 'Fourth Row', after: ['cashier2'], pad: [15.5, -7.3] } }),
    row('rowA3', 'C', 11.9, -3.7, { unlock: { cost: 135_000_000, label: 'Fifth Row', after: ['runner2'], pad: [11.9, -5.0] } }),
    row('rowB3', 'C', 15.5, -3.7, { unlock: { cost: 165_000_000, label: 'Sixth Row', after: ['rowA3'], pad: [15.5, -5.0] } }),
  ],
  staff: [
    { id: 'cashier1', title: 'Box Office Clerk', role: 'server', station: 'boxoffice', home: [6.1, -7.45], wage: 260_000,
      outfit: { shirt: 0xb3263a, pants: 0x22262e, hat: 'cap', hatColor: 0xffd166 },
      unlock: { cost: 60_000_000, label: 'Hire Box Office Clerk', pad: [7.6, -8.8] } },
    { id: 'usher', title: 'Usher', role: 'cleaner', home: [13.7, -1.4], wage: 240_000,
      outfit: { shirt: 0x3a2f4a, pants: 0x22262e, hat: 'cap', hatColor: 0xb3263a },
      unlock: { cost: 70_000_000, label: 'Hire Usher', after: ['rowB1'], pad: [13.7, -2.0] } },
    { id: 'runner1', title: 'Concessions Runner', role: 'hauler', home: [2.9, -9.2], wage: 280_000, baseCarry: 4,
      routes: [
        { product: 'ticket', from: ['printer'], to: ['boxoffice', 'window'] },
        { product: 'popcorn', from: ['popper'], to: ['boxoffice', 'window'] },
      ],
      outfit: { shirt: 0xffd166, pants: 0x22262e, hat: 'cap', hatColor: 0xb3263a },
      unlock: { cost: 90_000_000, label: 'Hire Concessions Runner', after: ['popper'], pad: [2.0, -8.6] } },
    { id: 'cashier2', title: 'Window Clerk', role: 'server', station: 'window', home: [2.5, -1.95], wage: 280_000,
      outfit: { shirt: 0xb3263a, pants: 0x22262e, hat: 'cap', hatColor: 0xfdfdf8 },
      unlock: { cost: 120_000_000, label: 'Hire Window Clerk', after: ['window'], pad: [1.2, -3.6] } },
    { id: 'runner2', title: 'Drinks Runner', role: 'hauler', home: [8.3, -9.4], wage: 300_000, baseCarry: 4,
      routes: [
        { product: 'soda', from: ['fountain'], to: ['boxoffice', 'window'] },
        { product: 'popcorn', from: ['popper'], to: ['window', 'boxoffice'] },
        { product: 'ticket', from: ['printer'], to: ['window', 'boxoffice'] },
      ],
      outfit: { shirt: 0x7ee0ff, pants: 0x22262e, hat: 'cap', hatColor: 0x3a2f4a },
      unlock: { cost: 165_000_000, label: 'Hire Drinks Runner', after: ['rowB2'], pad: [8.6, -9.9] } },
    { id: 'manager', title: 'Cinema Manager', role: 'manager', home: [0.9, -4.9], wage: 1_400_000,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0xb3263a },
      unlock: { cost: 750_000_000, label: 'Hire Cinema Manager', after: ['rowB3'], pad: [1.2, -5.4] } },
  ],
  upgrades: [
    { id: 'price', name: 'Premium Screenings', desc: '+12% prices', icon: 'tag', effect: 'price', base: 60_000_000, growth: 1.5 },
    { id: 'prodSpeed', name: 'Faster Machines', desc: 'Tickets and snacks come quicker', icon: 'bolt', effect: 'prodSpeed', base: 45_000_000, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Hoppers', desc: '+2 machine capacity', icon: 'tray', effect: 'prodCap', base: 32_000_000, growth: 1.5 },
    { id: 'traffic', name: 'Blockbuster Posters', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 75_000_000, growth: 1.6 },
    { id: 'checkout', name: 'Tap to Pay', desc: 'Quicker checkout', icon: 'register', effect: 'checkout', base: 60_000_000, growth: 1.55, after: 'cashier1' },
    { id: 'tips', name: 'Reclining Seats', desc: '+20% tips after the film', icon: 'chair', effect: 'tips', base: 50_000_000, growth: 1.55 },
    { id: 'staff', name: 'Front-of-House Training', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 80_000_000, growth: 1.6, after: 'cashier1' },
  ],
  goals: [
    ['@ticket', 'Carry tickets from the printer to the box office'],
    ['cashier1', 'Hire a box office clerk'],
    ['popper', 'Buy a popcorn machine'],
    ['rowB1', 'Put in a second row of seats'],
    ['usher', 'Hire an usher to clear up after each film'],
    ['runner1', 'Hire a concessions runner'],
    ['rowA2', 'Put in a third row of seats'],
    ['fountain', 'Install a soda fountain'],
    ['window', 'Open a ticket window on the street'],
    ['cashier2', 'Hire a window clerk'],
    ['rowB2', 'Put in a fourth row of seats'],
    ['runner2', 'Hire a drinks runner'],
    ['rowA3', 'Put in a fifth row of seats'],
    ['rowB3', 'Put in the last row of seats'],
    ['manager', 'Hire a cinema manager'],
  ],
};
