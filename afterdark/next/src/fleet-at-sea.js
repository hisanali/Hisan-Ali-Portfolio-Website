// Which boats lie where, as numbers only, so the people aboard can be placed without drawing anything.
// kind, x, z, yaw, size, and what it does: speed in m/s along its heading for the ones under way, `r` a mooring line to the quay
export const FLEET = [
  ['moor', -31, -14.5, 1.62, 1, {}], ['moor2', 47, -16, -1.50, 1.05, {}], ['s0', -11, -10.2, 1.7, 1, {}], ['s1', -4.5, -13, 1.35, 1, {}], ['s2', 61, -11, -1.7, 1, {}], ['s0', -52, -10, 1.5, 1, {}],
  ['sail', -60, -88, 1.25, 1.1, { v: 1.5 }], ['sail', 70, -135, -1.75, 1.2, { v: 1.8 }], ['sail', -190, -170, 1.5, 1.2, { v: 1.4 }], ['s1', 10, -60, 1.62, 1, { v: 4.6 }], ['moor2', -150, -36, .3, 1, {}], ['moor', -96, -17, 1.5, 1, {}], ['s2', -122, -12, 1.8, 1, {}], ['sail', 250, -105, -1.4, 1.1, { v: 1.3 }], ['s0', -520, -52, 1.5, 1, {}], ['moor2', -590, -70, 1.2, 1.1, {}], ['s1', 128, -49, -.5, 1, {}], ['s2', 171, -52, .8, 1, {}],
];
export const AFLOAT = { list: null };
/** height of the deck of boat n above still ground, for those standing on it */
export const deck = (n, up = 0) => -1.5 + .92 * FLEET[n][4] + up + (AFLOAT.list?.[n] ? AFLOAT.list[n].body.position.y : 0);
