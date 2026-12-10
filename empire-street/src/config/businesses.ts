import { BAKERY } from './bakery';
import { CARWASH } from './carwash';
import { CINEMA } from './cinema';
import { ELECTRONICS } from './electronics';
import { FACTORY } from './factory';
import { FASHION } from './fashion';
import { GYM } from './gym';
import { FURNITURE } from './furniture';
import { HOTEL } from './hotel';
import { MALL } from './mall';
import { AIRPORT } from './airport';
import { ICECREAM } from './icecream';
import { PETROL } from './petrol';
import { WAREHOUSE } from './warehouse';
import { PIZZA } from './pizza';
import { NOODLES } from './noodles';
import { ARCADE } from './arcade';
import { BOBA } from './boba';
import { SUPERMARKET } from './supermarket';
import type { BusinessDef, DistrictDef, PlannedBusiness, StyleDef, UpgradeDef } from './types';

// Coordinates are site-local: x grows east from the lot's west edge, z is 0 at the
// front wall and negative going into the shop. The street is at positive z.

const BURGER: BusinessDef = {
  id: 'burger',
  name: 'Patty Palace',
  kind: 'Burger Restaurant',
  blurb: 'Grill, stack, serve. Where every empire starts.',
  icon: 'burger',
  lotX: 0,
  rent: 12,
  driveway: { x0: -5, x1: -0.6 },
  theme: {
    wall: 0xfff1dc, wallTrim: 0xe8503a, floorA: 0xf6e2c2, floorB: 0xefd3a8,
    accent: 0xe8503a, accent2: 0xffc23d, counter: 0xd9523f, counterTop: 0xfdf6ec,
    sign: 'PATTY PALACE', signBg: '#e8503a', signFg: '#fff6e0', uniform: 0xe8503a,
  },
  shell: {
    w: 14, d: 12, door: [7, 9],
    frontWindows: [[1.6, 3.4]],
    westWindows: [[-8.4, -6.6]],
    expand: { id: 'expand', w: 8, unlock: { cost: 7000, label: 'Expand Restaurant', after: ['drive'], pad: [16, 1.5] } },
  },
  products: [{ id: 'burger', name: 'Burger', item: 'burger', price: 8, cost: 2 }],
  stations: [
    { type: 'producer', id: 'grill1', name: 'Grill', model: 'grill', x: 3.4, z: -11.05, product: 'burger', time: 2.5, cap: 6,
      unlock: { cost: 40, label: 'Grill', pad: [3.4, -8.9] } },
    { type: 'producer', id: 'grill2', name: 'Second Grill', model: 'grill', x: 6.1, z: -11.05, product: 'burger', time: 2.5, cap: 6,
      unlock: { cost: 600, label: 'Second Grill', after: ['chef'], pad: [6.1, -8.9] } },
    { type: 'producer', id: 'grill3', name: 'Third Grill', model: 'grill', x: 8.8, z: -11.05, product: 'burger', time: 2.5, cap: 6,
      unlock: { cost: 3000, label: 'Third Grill', after: ['expand'], pad: [8.8, -8.9] } },

    { type: 'service', id: 'counter', name: 'Counter', kind: 'counter', x: 7, z: -6.5,
      menu: [{ product: 'burger', weight: 1 }],
      server: [7.4, -7.65], stock: [6.0, -6.5], restock: [6.0, -7.65], cash: [10.0, -7.4],
      queue: { start: [7.4, -5.3], step: [0, 1], max: 7 },
      interval: 4.4, orderMin: 1, orderMax: 2, priceMult: 1, dineIn: true },

    { type: 'service', id: 'takeaway', name: 'Takeaway Window', kind: 'window', x: 2.5, z: 0,
      menu: [{ product: 'burger', weight: 1 }],
      server: [2.5, -1.95], stock: [2.5, -0.8], restock: [1.45, -1.95], cash: [4.5, -1.1],
      queue: { start: [2.5, 1.0], step: [1, 0], max: 4 },
      interval: 7.5, orderMin: 1, orderMax: 3, priceMult: 1.15,
      unlock: { cost: 1200, label: 'Takeaway Window', after: ['grill2'], pad: [2.5, -2.3] } },

    { type: 'service', id: 'drive', name: 'Drive-Through', kind: 'drive', x: 0, z: -7.5,
      menu: [{ product: 'burger', weight: 1 }],
      server: [1.95, -7.5], stock: [0.85, -7.5], restock: [1.95, -6.35], cash: [1.3, -5.5],
      queue: { start: [-2.8, -7.5], step: [0, 1], max: 3 },
      carSlots: [[-2.8, -7.5, Math.PI], [-2.8, -2.3, Math.PI], [-9.2, 4.55, Math.PI / 2]],
      interval: 10.5, orderMin: 2, orderMax: 4, priceMult: 1.3,
      unlock: { cost: 3500, label: 'Drive-Through', after: ['takeaway'], pad: [2.3, -7.5] } },

    { type: 'table', id: 'table1', name: 'Table', x: 12, z: -9.6, unlock: { cost: 60, label: 'Dining Table', after: ['grill1'], pad: [12, -9.6] } },
    { type: 'table', id: 'table2', name: 'Table', x: 12, z: -6.4, unlock: { cost: 120, label: 'Dining Table', after: ['table1'], pad: [12, -6.4] } },
    { type: 'table', id: 'table3', name: 'Table', x: 12, z: -3.2, unlock: { cost: 300, label: 'Dining Table', after: ['table2'], pad: [12, -3.2] } },
    { type: 'table', id: 'table4', name: 'Table', x: 16.3, z: -9.6, unlock: { cost: 700, label: 'Dining Table', after: ['expand'], pad: [16.3, -9.6] } },
    { type: 'table', id: 'table5', name: 'Table', x: 16.3, z: -6.4, unlock: { cost: 900, label: 'Dining Table', after: ['table4'], pad: [16.3, -6.4] } },
    { type: 'table', id: 'table6', name: 'Table', x: 16.3, z: -3.2, unlock: { cost: 1100, label: 'Dining Table', after: ['table5'], pad: [16.3, -3.2] } },
    { type: 'table', id: 'table7', name: 'Table', x: 19.8, z: -9.6, unlock: { cost: 1400, label: 'Dining Table', after: ['table6'], pad: [19.8, -9.6] } },
    { type: 'table', id: 'table8', name: 'Table', x: 19.8, z: -6.4, unlock: { cost: 1800, label: 'Dining Table', after: ['table7'], pad: [19.8, -6.4] } },
    { type: 'table', model: 'patio', id: 'patio', name: 'Pavement Table', for: 'counter', x: 12.6, z: 0.4 },
  ],
  staff: [
    { id: 'cashier', title: 'Cashier', role: 'server', station: 'counter', home: [7.4, -7.65], wage: 20,
      outfit: { shirt: 0xe8503a, pants: 0x2f3542, hat: 'cap', hatColor: 0xe8503a },
      unlock: { cost: 150, label: 'Hire Cashier', after: ['table1'], pad: [9.0, -8.6] } },
    { id: 'chef', title: 'Chef', role: 'hauler', home: [4.9, -9.1], wage: 30,
      routes: [{ product: 'burger', from: ['grill1', 'grill2', 'grill3'], to: ['counter', 'takeaway', 'drive'] }],
      outfit: { shirt: 0xffffff, pants: 0x2f3542, hat: 'chef', hatColor: 0xffffff },
      unlock: { cost: 350, label: 'Hire Chef', after: ['cashier'], pad: [4.9, -7.5] } },
    { id: 'cleaner', title: 'Cleaner', role: 'cleaner', home: [10.4, -11], wage: 16,
      outfit: { shirt: 0x3fb8a9, pants: 0x2f3542, hat: 'cap', hatColor: 0x3fb8a9 },
      unlock: { cost: 450, label: 'Hire Cleaner', after: ['table2', 'cashier'], pad: [10.3, -10.4] } },
    { id: 'takeawayClerk', title: 'Takeaway Clerk', role: 'server', station: 'takeaway', home: [2.5, -1.95], wage: 24,
      outfit: { shirt: 0xffc23d, pants: 0x2f3542, hat: 'cap', hatColor: 0xe8503a },
      unlock: { cost: 700, label: 'Hire Takeaway Clerk', after: ['takeaway'], pad: [4.6, -2.9] } },
    { id: 'driveClerk', title: 'Drive-Through Clerk', role: 'server', station: 'drive', home: [1.95, -7.5], wage: 28,
      outfit: { shirt: 0xffc23d, pants: 0x2f3542, hat: 'cap', hatColor: 0x2f3542 },
      unlock: { cost: 1800, label: 'Hire Drive-Through Clerk', after: ['drive'], pad: [3.3, -5.4] } },
    { id: 'chef2', title: 'Line Cook', role: 'hauler', home: [7.6, -9.1], wage: 34,
      routes: [{ product: 'burger', from: ['grill1', 'grill2', 'grill3'], to: ['counter', 'takeaway', 'drive'] }],
      outfit: { shirt: 0xffffff, pants: 0x2f3542, hat: 'chef', hatColor: 0xffffff },
      unlock: { cost: 4500, label: 'Hire Line Cook', after: ['expand'], pad: [10.4, -8.9] } },
    { id: 'manager', title: 'Manager', role: 'manager', home: [20.6, -1.5], wage: 160,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0xe8503a },
      unlock: { cost: 15000, label: 'Hire Manager', after: ['expand', 'driveClerk'], pad: [19.4, -2.2] } },
  ],
  upgrades: [
    { id: 'price', name: 'Secret Sauce', desc: '+12% burger price', icon: 'tag', effect: 'price', base: 80, growth: 1.5 },
    { id: 'prodSpeed', name: 'Hotter Grills', desc: 'Grills cook faster', icon: 'flame', effect: 'prodSpeed', base: 60, growth: 1.55 },
    { id: 'prodCap', name: 'Bigger Trays', desc: '+2 tray capacity', icon: 'tray', effect: 'prodCap', base: 50, growth: 1.5 },
    { id: 'tips', name: 'Comfy Seating', desc: '+20% dine-in tips', icon: 'chair', effect: 'tips', base: 90, growth: 1.55, after: 'table1' },
    { id: 'traffic', name: 'Advertising', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 140, growth: 1.6 },
    { id: 'checkout', name: 'Faster Registers', desc: 'Quicker checkout', icon: 'register', effect: 'checkout', base: 110, growth: 1.55, after: 'cashier' },
    { id: 'staff', name: 'Staff Training', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 180, growth: 1.6, after: 'cashier' },
  ],
  goals: [
    ['grill1', 'Stand on the pad to build your grill'],
    ['@carry', 'Pick up burgers at the grill'],
    ['@stock', 'Carry burgers to the counter'],
    ['@serve', 'Stay behind the counter to serve'],
    ['@cash', 'Collect your cash'],
    ['table1', 'Add a dining table'],
    ['cashier', 'Hire a cashier'],
    ['table2', 'Add a second table'],
    ['chef', 'Hire a chef'],
    ['grill2', 'Build a second grill'],
    ['cleaner', 'Hire a cleaner'],
    ['takeaway', 'Open the takeaway window'],
    ['takeawayClerk', 'Hire a takeaway clerk'],
    ['drive', 'Open the drive-through'],
    ['driveClerk', 'Hire a drive-through clerk'],
    ['expand', 'Expand the restaurant'],
    ['manager', 'Hire a manager'],
    ['@buy:coffee', 'Buy the coffee shop down the street'],
  ],
};

const COFFEE: BusinessDef = {
  id: 'coffee',
  name: 'Bean Scene',
  kind: 'Coffee Shop',
  blurb: 'Feed beans to the machines, keep the pastry case full.',
  icon: 'coffee',
  lotX: 30,
  rent: 60,
  weather: { rain: 1.3, heat: 0.85, snow: 1.45 },
  buy: { cost: 24000, label: 'Buy Coffee Shop', pad: [6.5, 1.5], requires: 'burger:expand' },
  theme: {
    wall: 0xe9f3ec, wallTrim: 0x2f7d67, floorA: 0xd9c3a3, floorB: 0xcdb48f,
    accent: 0x2f7d67, accent2: 0xf2a65a, counter: 0x6b4a36, counterTop: 0xf4ead9,
    sign: 'BEAN SCENE', signBg: '#2f7d67', signFg: '#fdf3e1', uniform: 0x2f7d67,
  },
  shell: { w: 12, d: 10, door: [5.9, 7.9] },
  products: [
    { id: 'beans', name: 'Coffee Beans', item: 'beans', price: 0, cost: 0 },
    { id: 'coffee', name: 'Coffee', item: 'coffee', price: 30, cost: 7 },
    { id: 'croissant', name: 'Croissant', item: 'croissant', price: 24, cost: 6 },
  ],
  stations: [
    { type: 'producer', id: 'crates', name: 'Bean Delivery', model: 'crates', x: 1.5, z: -9.0, product: 'beans', time: 1.4, cap: 6 },
    { type: 'producer', id: 'espresso1', name: 'Espresso Machine', model: 'espresso', x: 4.5, z: -9.1, product: 'coffee', time: 2.3, cap: 6,
      input: { product: 'beans', yield: 3, cap: 6 },
      unlock: { cost: 600, label: 'Espresso Machine', pad: [4.5, -7.0] } },
    { type: 'producer', id: 'espresso2', name: 'Second Espresso Machine', model: 'espresso', x: 7.1, z: -9.1, product: 'coffee', time: 2.3, cap: 6,
      input: { product: 'beans', yield: 3, cap: 6 },
      unlock: { cost: 7000, label: 'Second Machine', after: ['barista'], pad: [7.1, -7.0] } },
    { type: 'producer', id: 'oven', name: 'Pastry Oven', model: 'oven', x: 10.2, z: -9.1, product: 'croissant', time: 3.6, cap: 6,
      unlock: { cost: 2500, label: 'Pastry Oven', after: ['espresso1'], pad: [10.2, -7.0] } },
    { type: 'shelf', id: 'pastry', name: 'Pastry Case', x: 0.75, z: -3.0, rot: 1, product: 'croissant', cap: 10,
      browse: [2.0, -3.0], restock: [2.0, -4.3],
      unlock: { cost: 1800, label: 'Pastry Case', after: ['oven'], pad: [2.1, -3.0] } },
    { type: 'service', id: 'bar', name: 'Coffee Bar', kind: 'counter', x: 6.5, z: -5.4,
      menu: [{ product: 'coffee', weight: 1 }],
      server: [6.9, -6.5], stock: [5.5, -5.4], restock: [5.5, -6.5], cash: [9.4, -6.6],
      queue: { start: [6.9, -4.2], step: [0, 1], max: 6 },
      browse: [{ shelf: 'pastry', chance: 0.6, max: 2 }],
      interval: 4.2, orderMin: 1, orderMax: 2, priceMult: 1, dineIn: true },
    { type: 'table', id: 'ctable1', name: 'Table', x: 10.3, z: -2.1, unlock: { cost: 1500, label: 'Cafe Table', after: ['espresso1'], pad: [10.3, -2.1] } },
    { type: 'table', id: 'ctable2', name: 'Table', x: 10.3, z: -4.6, unlock: { cost: 3000, label: 'Cafe Table', after: ['ctable1'], pad: [10.3, -4.6] } },
    { type: 'table', model: 'patio', id: 'patio', name: 'Pavement Table', for: 'bar', x: 2.35, z: 0.4 },
  ],
  staff: [
    { id: 'cashier', title: 'Cashier', role: 'server', station: 'bar', home: [6.9, -6.5], wage: 60,
      outfit: { shirt: 0x2f7d67, pants: 0x3a2d26, hat: 'cap', hatColor: 0x2f7d67 },
      unlock: { cost: 2000, label: 'Hire Cashier', after: ['espresso1'], pad: [8.6, -7.6] } },
    { id: 'barista', title: 'Barista', role: 'hauler', home: [3.2, -7.6], wage: 80,
      routes: [
        { product: 'beans', from: ['crates'], to: ['espresso1', 'espresso2'] },
        { product: 'coffee', from: ['espresso1', 'espresso2'], to: ['bar'] },
      ],
      outfit: { shirt: 0xf4ead9, pants: 0x3a2d26, hat: 'cap', hatColor: 0x6b4a36 },
      unlock: { cost: 3500, label: 'Hire Barista', after: ['cashier'], pad: [2.8, -6.4] } },
    { id: 'baker', title: 'Baker', role: 'hauler', home: [9.6, -7.6], wage: 70,
      routes: [{ product: 'croissant', from: ['oven'], to: ['pastry'] }],
      outfit: { shirt: 0xffffff, pants: 0x3a2d26, hat: 'chef', hatColor: 0xffffff },
      unlock: { cost: 4500, label: 'Hire Baker', after: ['pastry'], pad: [11.1, -6.2] } },
    { id: 'cleaner', title: 'Cleaner', role: 'cleaner', home: [11.2, -0.9], wage: 44,
      outfit: { shirt: 0x3fb8a9, pants: 0x3a2d26, hat: 'cap', hatColor: 0x3fb8a9 },
      unlock: { cost: 3000, label: 'Hire Cleaner', after: ['ctable1'], pad: [8.7, -1.2] } },
    { id: 'manager', title: 'Manager', role: 'manager', home: [1.2, -0.9], wage: 320,
      outfit: { shirt: 0x34495e, pants: 0x22262e, hat: 'tie', hatColor: 0xf2a65a },
      unlock: { cost: 60000, label: 'Hire Manager', after: ['barista', 'baker'], pad: [2.4, -1.2] } },
  ],
  upgrades: [
    { id: 'price', name: 'Premium Beans', desc: '+12% menu prices', icon: 'tag', effect: 'price', base: 1500, growth: 1.5 },
    { id: 'prodSpeed', name: 'Pressure Boilers', desc: 'Machines brew faster', icon: 'flame', effect: 'prodSpeed', base: 1200, growth: 1.55 },
    { id: 'prodCap', name: 'Wider Trays', desc: '+2 tray capacity', icon: 'tray', effect: 'prodCap', base: 900, growth: 1.5 },
    { id: 'tips', name: 'Cozy Corners', desc: '+20% dine-in tips', icon: 'chair', effect: 'tips', base: 1400, growth: 1.55, after: 'ctable1' },
    { id: 'traffic', name: 'Loyalty Cards', desc: '+12% customers', icon: 'megaphone', effect: 'traffic', base: 2200, growth: 1.6 },
    { id: 'checkout', name: 'Tap to Pay', desc: 'Quicker checkout', icon: 'register', effect: 'checkout', base: 1800, growth: 1.55, after: 'cashier' },
    { id: 'staff', name: 'Barista School', desc: '+7% staff speed', icon: 'whistle', effect: 'staff', base: 2600, growth: 1.6, after: 'cashier' },
  ],
  goals: [
    ['espresso1', 'Install an espresso machine'],
    ['@beans', 'Carry beans from the crates to the machine'],
    ['@stock', 'Bring coffee to the bar and serve'],
    ['cashier', 'Hire a cashier'],
    ['oven', 'Install the pastry oven'],
    ['pastry', 'Add a self-service pastry case'],
    ['barista', 'Hire a barista'],
    ['baker', 'Hire a baker'],
    ['ctable1', 'Add a cafe table'],
    ['espresso2', 'Install a second machine'],
    ['manager', 'Hire a manager'],
    ['@buy:pizza', 'Buy the pizzeria next door'],
  ],
};

/** Along the street, west to east: Maple Street's shops, then the ones across the road from them, then the rest. */
export const BUSINESSES: BusinessDef[] = [BURGER, COFFEE, PIZZA, BAKERY, NOODLES, ARCADE, BOBA, SUPERMARKET, ICECREAM, CARWASH, PETROL, FASHION, ELECTRONICS, CINEMA, GYM, FURNITURE, HOTEL, FACTORY, WAREHOUSE, MALL, AIRPORT];

export const PLAYER_UPGRADES: UpgradeDef[] = [
  { id: 'playerSpeed', name: 'Running Shoes', desc: 'Move faster', icon: 'shoe', effect: 'playerSpeed', base: 35, growth: 1.6 },
  { id: 'playerCarry', name: 'Stronger Arms', desc: '+1 carry capacity', icon: 'stack', effect: 'playerCarry', base: 45, growth: 1.5 },
];

/** Lots that are visibly reserved on the street for upcoming industries. */
export const FUTURE_LOTS: { lotX: number; w: number; name: string }[] = [];

/** Colour schemes for owned businesses. The first entry keeps each shop's own colours. */
export const STYLES: StyleDef[] = [
  { id: 'classic', name: 'Classic', level: 1, swatch: '', theme: {} },
  { id: 'midnight', name: 'Midnight', level: 4, swatch: '#2c3e66',
    theme: { wallTrim: 0x2c3e66, accent: 0x2c3e66, accent2: 0xffc23d, counter: 0x34497a, signBg: '#2c3e66', signFg: '#fff6e0' } },
  { id: 'forest', name: 'Forest', level: 7, swatch: '#2f7d4f',
    theme: { wallTrim: 0x2f7d4f, accent: 0x2f7d4f, accent2: 0xf4d58d, counter: 0x4a6b3c, signBg: '#2f7d4f', signFg: '#fdf3e1' } },
  { id: 'bubblegum', name: 'Bubblegum', level: 10, swatch: '#e86fa0',
    theme: { wallTrim: 0xe86fa0, accent: 0xe86fa0, accent2: 0x8fe0d0, counter: 0xc9577f, signBg: '#e86fa0', signFg: '#ffffff' } },
  { id: 'sunshine', name: 'Sunshine', level: 13, swatch: '#f2a51e',
    theme: { wallTrim: 0xf2a51e, accent: 0xf2a51e, accent2: 0x4c8df6, counter: 0xd98c12, signBg: '#f2a51e', signFg: '#3a2a05' } },
  { id: 'onyx', name: 'Onyx & Gold', level: 16, swatch: '#2b2d33',
    theme: { wallTrim: 0x2b2d33, accent: 0x2b2d33, accent2: 0xd9b24a, counter: 0x3a3d45, signBg: '#2b2d33', signFg: '#f1d27a' } },
];

/** Businesses announced on the map but not built yet. */
export const PLANNED: PlannedBusiness[] = [];

export const DISTRICTS: DistrictDef[] = [
  { id: 'neighborhood', name: 'Maple Neighborhood', blurb: 'Your first street.', requires: 0, color: '#ef6b4a' },
  { id: 'commercial', name: 'Commercial Street', blurb: 'Busy retail strip.', requires: 250_000, color: '#f2a65a' },
  { id: 'downtown', name: 'Downtown', blurb: 'Offices and big crowds.', requires: 100_000_000, color: '#4c8df6' },
  { id: 'beach', name: 'Beachfront', blurb: 'Tourists and sunshine.', requires: 1_500_000_000, color: '#29b6c9' },
  { id: 'luxury', name: 'Luxury District', blurb: 'High prices, high standards.', requires: 20_000_000_000, color: '#a36bf2' },
  { id: 'industrial', name: 'Industrial Zone', blurb: 'Factories that supply your shops.', requires: 150_000_000_000, color: '#7b8794' },
  { id: 'financial', name: 'Financial District', blurb: 'Where money multiplies.', requires: 3_000_000_000_000, color: '#2fa66a' },
  { id: 'international', name: 'International Hub', blurb: 'Go global.', requires: 20_000_000_000_000, color: '#e2507a' },
];
