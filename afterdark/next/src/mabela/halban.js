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
export const STONE_RACKS = [[.38,1.58],[3.12,5.35],[6.92,8.91],[10.64,12.46],[14.05,16.21],[17.68,18.83]];
export const PALLETS = [4.1,11.26,15.03], SACKS = [4.12,7.52], DRUMS = [1.01,1.65,10.03];
export const DISPLAYS = {
  bassit: [[18.65, 24.78, -.69, -.15, 1.49]],
  roknSteps: [[4.62, 12, -1.1, 0, 1.58], [12, 15.1, -2.26, 0, .68], [15.1, 18.83, -1.1, 0, 1.58]],
  madina: [...STONE_RACKS.map(([a,e]) => [a,e,-.95,-.12,1.48]), ...PALLETS.map(x => [x-.61,x+.61,-2.45,-1.56,.73])],
  nooraei: [...SACKS.map(x => [x-.73,x+.73,-1.45,-.34,1.25]), ...DRUMS.map(x => [x-.29,x+.29,-.91,-.33,.94])],
  windscreens: [[5.28, 9.02, -1.23, -.22, 1.57]],
  natural: [[.03, .87, -1.1, 0, 1.52]],
  golden: [[3.02, 3.82, -1.03, 0, 1.45], [6.25, 7.1, -1.63, 0, 1.49]],
  mawaleh: [[8.66, 10.08, -.77, 0, 1.58], [9.19, 10, -2.2, -.95, .65]],
  ceramic: [[10.28, 11.19, -1.79, -.36, 1.38], [12.36, 13.37, -1.2, 0, .78]],
  sawafi: SHOW_STAIRS,
  sama: [[.05, 1.12, -1.15, 0, 1.48], [3.07, 5.55, -1.3, 0, 1.0]],
  interlock: [[6.49, 7.51, -1.2, 0, .78], [9.43, 10.57, -1.96, -.56, 1.38], [11.93, 13.29, -1, 0, 1.1]],
  topkapi: DOORS.map(([x, z]) => [x - .49, x + .49, z - .38, z + .38, 2.15]),
};
