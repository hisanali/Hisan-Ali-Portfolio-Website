// Supply contracts tie two businesses the player owns together: one supplies the other,
// and the one being supplied does better for good. Each is paid for once.

export interface ContractDef {
  id: string;
  name: string;
  /** Key into the HUD icon set. */
  icon: string;
  /** The business that supplies. It needs a manager, so somebody is there to send the goods. */
  from: string;
  /** The business that benefits. */
  to: string;
  cost: number;
  desc: string;
  /** Share taken off what the buyer's goods cost to make (0.4 = 40% cheaper). */
  costCut?: number;
  /** Multiplies the buyer's prices. */
  price?: number;
  /** Multiplies the buyer's customers. */
  traffic?: number;
}

export const CONTRACTS: ContractDef[] = [
  { id: 'buns', name: 'Fresh Buns Daily', icon: 'bread', from: 'bakery', to: 'burger', cost: 4_000, costCut: 0.5,
    desc: 'The bakery bakes the burger buns' },
  { id: 'pastry', name: 'Pastry Counter', icon: 'coffee', from: 'bakery', to: 'coffee', cost: 9_000, price: 1.15,
    desc: 'Fresh pastries beside the till at the café' },
  { id: 'toppings', name: 'Wholesale Toppings', icon: 'cart', from: 'supermarket', to: 'pizza', cost: 30_000, costCut: 0.5,
    desc: 'The supermarket supplies the pizzeria at trade prices' },
  { id: 'dairy', name: 'Dairy Run', icon: 'drop', from: 'supermarket', to: 'icecream', cost: 500_000, costCut: 0.4,
    desc: 'Milk and cream straight from the supermarket chillers' },
  { id: 'cones', name: 'Waffle Cones', icon: 'cone', from: 'bakery', to: 'icecream', cost: 700_000, price: 1.12,
    desc: 'Cones baked fresh every morning' },
  { id: 'voucher', name: 'Shop & Shine', icon: 'tag', from: 'supermarket', to: 'carwash', cost: 1_800_000, traffic: 1.2,
    desc: 'Every supermarket receipt carries a car wash voucher' },
  { id: 'fillshine', name: 'Fill & Shine', icon: 'pump', from: 'petrol', to: 'carwash', cost: 6_000_000, traffic: 1.25,
    desc: 'A wash coupon with every full tank' },
  { id: 'fleet', name: 'Company Vans', icon: 'pump', from: 'petrol', to: 'fashion', cost: 30_000_000, costCut: 0.3,
    desc: 'Deliveries run on fuel from your own pumps' },
  { id: 'paypump', name: 'Pay at the Pump', icon: 'chip', from: 'electronics', to: 'petrol', cost: 70_000_000, traffic: 1.25,
    desc: 'Card terminals built in your own workshop' },
  { id: 'moviesnack', name: 'Movie Snacks', icon: 'cart', from: 'supermarket', to: 'cinema', cost: 200_000_000, costCut: 0.35,
    desc: 'Popcorn kernels and syrup at trade prices' },
  { id: 'trailers', name: 'Lobby Screens', icon: 'chip', from: 'electronics', to: 'cinema', cost: 350_000_000, price: 1.15,
    desc: 'Trailers playing on screens from your own workshop' },
  { id: 'fruitrun', name: 'Fresh Fruit Run', icon: 'cart', from: 'supermarket', to: 'gym', cost: 500_000_000, costCut: 0.35,
    desc: 'Smoothie fruit straight from the produce aisle' },
  { id: 'clubkit', name: 'Club Kit', icon: 'shirt', from: 'fashion', to: 'gym', cost: 800_000_000, traffic: 1.2,
    desc: 'Gym kit from your own fashion store' },
  { id: 'smarthome', name: 'Smart Home Showroom', icon: 'chip', from: 'electronics', to: 'furniture', cost: 2_000_000_000, price: 1.12,
    desc: 'Volt House wires up the display rooms' },
  { id: 'fabrics', name: 'Designer Fabrics', icon: 'shirt', from: 'fashion', to: 'furniture', cost: 2_500_000_000, traffic: 1.18,
    desc: 'Thread & Co. dresses the sofas in this season\'s colours' },
  { id: 'breakfast', name: 'Bakery Breakfast', icon: 'bread', from: 'bakery', to: 'hotel', cost: 4_000_000_000, costCut: 0.3,
    desc: 'The bakery sends the breakfast trays every morning' },
  { id: 'suites', name: 'Furnished Suites', icon: 'sofa', from: 'furniture', to: 'hotel', cost: 6_000_000_000, price: 1.15,
    desc: 'Oak & Ember furnishes every room' },
  { id: 'components', name: 'Own-Brand Components', icon: 'gear', from: 'factory', to: 'electronics', cost: 24_000_000_000, costCut: 0.4,
    desc: 'Cogwell Works mills the parts for every phone and laptop' },
  { id: 'hardware', name: 'Steel Frames', icon: 'gear', from: 'factory', to: 'furniture', cost: 30_000_000_000, price: 1.1,
    desc: 'Sofa frames and fittings from your own factory' },
  { id: 'restock', name: 'Overnight Restock', icon: 'box', from: 'warehouse', to: 'supermarket', cost: 36_000_000_000, traffic: 1.15,
    desc: 'Northgate refills the shelves before the doors open' },
  { id: 'nextday', name: 'Next-Day Delivery', icon: 'box', from: 'warehouse', to: 'fashion', cost: 42_000_000_000, traffic: 1.15,
    desc: 'Online orders shipped from your own warehouse' },
  { id: 'justintime', name: 'Just-in-Time Steel', icon: 'box', from: 'warehouse', to: 'factory', cost: 60_000_000_000, costCut: 0.3,
    desc: 'Steel arrives exactly when the press needs it' },
  { id: 'flagship', name: 'Flagship Store', icon: 'shirt', from: 'fashion', to: 'mall', cost: 160_000_000_000, traffic: 1.15,
    desc: 'Thread & Co. opens its flagship store in the arcade' },
  { id: 'gadgets', name: 'Gadget Kiosk', icon: 'chip', from: 'electronics', to: 'mall', cost: 220_000_000_000, price: 1.1,
    desc: 'Volt House runs a gadget kiosk by the checkouts' },
  { id: 'storefront', name: 'Store Deliveries', icon: 'box', from: 'warehouse', to: 'mall', cost: 300_000_000_000, costCut: 0.3,
    desc: 'Northgate stocks the arcade straight from the depot' },
  { id: 'shuttle', name: 'Hotel Shuttle', icon: 'bed', from: 'hotel', to: 'airport', cost: 1_500_000_000_000, traffic: 1.15,
    desc: 'The Grand Royale runs a shuttle bus to the terminal' },
  { id: 'dutyfree', name: 'Duty-Free Range', icon: 'bag', from: 'mall', to: 'airport', cost: 2_000_000_000_000, price: 1.1,
    desc: 'Grand Arcade brands on the duty-free shelves' },
  { id: 'airfreight', name: 'Air Freight', icon: 'box', from: 'warehouse', to: 'airport', cost: 2_500_000_000_000, costCut: 0.3,
    desc: 'Northgate fills the hold with paying cargo' },
];

export function contractEffect(c: ContractDef): string {
  const parts: string[] = [];
  if (c.costCut) parts.push(`costs −${Math.round(c.costCut * 100)}%`);
  if (c.price) parts.push(`prices +${Math.round((c.price - 1) * 100)}%`);
  if (c.traffic) parts.push(`customers +${Math.round((c.traffic - 1) * 100)}%`);
  return parts.join(' · ');
}
