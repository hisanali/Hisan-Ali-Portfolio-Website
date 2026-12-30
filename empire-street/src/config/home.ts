// The player's own home: a plot at the west end of the street, beside the burger shop, where the
// player builds a two-storey house piece by piece from pads, the same way they build a shop.
// Every piece makes the home more comfortable, and comfort adds to every price on the street.

/** Which floor a pad stands on: 0 = the ground (garden and ground floor), 1 = the upper floor. */
export type HomeFloor = 0 | 1;

export interface HomePiece {
  id: string;
  name: string;
  /** What the pad says. */
  label: string;
  cost: number;
  /** Built first. */
  after: string[];
  /** Where the pad sits, in world coordinates, and on which floor. */
  pad: [number, number];
  floor: HomeFloor;
  /** Percent added to every price on the street once it is built. */
  comfort: number;
  /** Extra hours of offline earnings. */
  offlineHours?: number;
  /** Said when it is built. */
  done: string;
}

/** The plot, the house on it and the stairs, in world coordinates (the plot's front is the pavement at z = 0). */
export const HOME = {
  /** The plot, inside its fence. */
  x0: -38.4,
  x1: -7.0,
  z0: -15.4,
  /** The house. */
  hx0: -27,
  hx1: -13,
  hz0: -13,
  hz1: -4,
  /** Height of the ground floor, where the upper floor's boards are. */
  storey: 3.0,
  /** The upper floor's walls. */
  upperWall: 2.8,
  /** The front door, and the balcony door above it, are centred here. */
  door: -20,
  /** The stairs run along the back wall from x0 (the bottom) to x1 (the top). */
  stairs: { x0: -19.0, x1: -14.6, z0: -12.75, z1: -11.55 },
  /** The balcony over the front door. */
  balcony: { x0: -23.2, x1: -16.8, z1: -2.2 },
  /** The garage, east of the house, and its door to the driveway. */
  garage: { x0: -12.4, x1: -7.6, z0: -11, z1: -4.6, h: 2.8 },
  /** The open parking court in front of the garage and beside its exit lane. */
  driveway: { x0: -15.8, x1: -7.8, back: -4.05 },
  /** The pool deck and the water in it, west of the house. */
  deck: { x0: -37.6, x1: -28.4, z0: -12.4, z1: -3.4 },
  water: { x0: -36.6, x1: -29.4, z0: -11.2, z1: -6.4 },
  /** The gate in the front fence, onto the garden path. */
  gate: [-21.2, -18.8] as [number, number],
};

export type HomeShape = typeof HOME;

/** The pieces, in the order the pads come up. */
export const HOME_PIECES: HomePiece[] = [
  { id: 'plot', name: 'Home Plot', label: 'Buy the Plot', cost: 20_000, after: [], pad: [HOME.door, 1.5], floor: 0, comfort: 0,
    done: 'The plot is yours! Build your home on it' },
  { id: 'ground', name: 'Ground Floor', label: 'Build the House', cost: 80_000, after: ['plot'], pad: [HOME.door, -1.9], floor: 0, comfort: 2,
    done: 'The ground floor is up. Walk in and furnish it' },
  { id: 'garden', name: 'Garden', label: 'Plant a Garden', cost: 50_000, after: ['plot'], pad: [-24.5, -2.0], floor: 0, comfort: 1,
    done: 'Flower beds, hedges and trees: the garden is planted' },
  { id: 'kitchen', name: 'Kitchen', label: 'Fit the Kitchen', cost: 150_000, after: ['ground'], pad: [-15.2, -7.0], floor: 0, comfort: 1,
    done: 'The kitchen is fitted' },
  { id: 'living', name: 'Living Room', label: 'Living Room', cost: 250_000, after: ['ground'], pad: [-24.2, -7.4], floor: 0, comfort: 1,
    done: 'A sofa, a TV and a rug: the living room is ready' },
  { id: 'dining', name: 'Dining Room', label: 'Dining Table', cost: 400_000, after: ['kitchen'], pad: [-18.0, -7.6], floor: 0, comfort: 1,
    done: 'The dining table is laid' },
  { id: 'stairs', name: 'Staircase', label: 'Build the Stairs', cost: 700_000, after: ['ground'], pad: [-20.2, -11.0], floor: 0, comfort: 0,
    done: 'The stairs are in. Build the first floor next' },
  { id: 'upper', name: 'First Floor', label: 'Build Upstairs', cost: 2_000_000, after: ['stairs'], pad: [-21.4, -11.0], floor: 0, comfort: 2,
    done: 'The first floor is built. Walk up the stairs' },
  { id: 'bedroom', name: 'Bedroom', label: 'Bedroom', cost: 5_000_000, after: ['upper'], pad: [-24.2, -8.2], floor: 1, comfort: 2, offlineHours: 2,
    done: 'A good night\'s sleep: offline earnings now run for 2 more hours' },
  { id: 'bathroom', name: 'Bathroom', label: 'Bathroom', cost: 8_000_000, after: ['upper'], pad: [-15.0, -6.8], floor: 1, comfort: 1,
    done: 'The bathroom is fitted' },
  { id: 'study', name: 'Study', label: 'Study', cost: 15_000_000, after: ['upper'], pad: [-18.4, -7.6], floor: 1, comfort: 2,
    done: 'The study is set up: a desk to run the empire from' },
  { id: 'balcony', name: 'Balcony', label: 'Balcony', cost: 25_000_000, after: ['upper'], pad: [-20.6, -5.1], floor: 1, comfort: 1,
    done: 'The balcony is open: a view over the street' },
  { id: 'garage', name: 'Garage', label: 'Build a Garage', cost: 60_000_000, after: ['ground'], pad: [-10.0, -2.2], floor: 0, comfort: 1,
    done: 'The garage is built' },
  { id: 'car', name: 'House Cars', label: 'Buy House Cars', cost: 250_000_000, after: ['garage'], pad: [-10.0, -2.2], floor: 0, comfort: 2,
    done: 'Your two cars are home. Walk up to the garage shutter or the outside bay.' },
  { id: 'pool', name: 'Swimming Pool', label: 'Swimming Pool', cost: 500_000_000, after: ['garden'], pad: [-33.0, -2.0], floor: 0, comfort: 3,
    done: 'Walk into the pool to jump in. Swim to an edge to climb out.' },
  { id: 'lights', name: 'Garden Lights', label: 'Garden Lights', cost: 100_000_000, after: ['garden'], pad: [-28.6, -1.6], floor: 0, comfort: 1,
    done: 'Lanterns along the path and lights over the garden for the evenings' },
];

/** The most comfort a finished home gives. */
export const HOME_COMFORT_MAX = HOME_PIECES.reduce((a, p) => a + p.comfort, 0);
