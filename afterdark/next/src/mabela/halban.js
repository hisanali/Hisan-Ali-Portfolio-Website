// Halban, walking north from Bella. Distances run along the two street walls in metres.
// Each row is [board key, board colour, bottom, top, projection].
export const SHOPS = [
  ['natural', 0xe3ded0, 3.38, 4.91, .27],
  ['golden', 0x241a1b, 3.36, 5.12, .43],
  ['pearl', 0x0e110f, 3.12, 5.06, .41],
  ['ceramic', 0x161919, 3.12, 4.86, .36],
  ['decor', 0xd8d8d4, 3.12, 4.83, .32],
  ['sawafi', 0x101114, 3.04, 4.94, .63]
];
export const DOUBLE = [
  ['sama', 0xeae9e4, 3.15, 4.74, .34],
  ['interlock', 0xd2d3cf, 3.15, 4.68, .32],
  ['topkapi', 0x393a3e, 3.11, 4.82, .46]
];

// A shop may have several displays with open space between them. Keep the centre
// of the glass entrance clear. The two staircases are display pieces, not steps
// to the building. Local z is negative on the forecourt.
export const SHOW_STAIRS = [[16.91, 17.87, -2.53, -.52, 2.06], [18.99, 19.95, -2.53, -.52, 2.06]];
export const DOORS = [[14.22, -1.27, -.4], [18.53, -1.1, .35], [19.51, -1.98, .85]];
export const DISPLAYS = {
  natural: [[.03, .87, -1.1, 0, 1.52]],
  golden: [[3.02, 3.82, -1.03, 0, 1.45], [6.25, 7.1, -1.63, 0, 1.49]],
  mawaleh: [[8.66, 10.08, -.77, 0, 1.58], [9.19, 10, -2.2, -.95, .65]],
  ceramic: [[10.28, 11.19, -1.79, -.36, 1.38], [12.36, 13.37, -1.2, 0, .78]],
  sawafi: SHOW_STAIRS,
  sama: [[.05, 1.12, -1.15, 0, 1.48], [3.07, 5.55, -1.3, 0, 1.0]],
  interlock: [[6.49, 7.51, -1.2, 0, .78], [9.43, 10.57, -1.96, -.56, 1.38], [11.93, 13.29, -1, 0, 1.1]],
  topkapi: DOORS.map(([x, z]) => [x - .49, x + .49, z - .38, z + .38, 2.15]),
};
