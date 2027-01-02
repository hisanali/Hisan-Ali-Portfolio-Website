// What each real outline in the block is. The place, the footprint and the streets are the real ones; `sure` says how the kind and height are known:
// 2 from photographs of that very building, 1 from the map and open listings, 0 approximate (no photograph we may look at was found yet).
import { northLots, northTrucks } from './safa-plan.js';
import { box, OUTLINES, pairs, near, toSeg, ring, wall, post, WAYS, within } from './ground.js';
import { rng } from '../build-rng.js';
const PI = Math.PI, T = {}; const set = (kind, o, ...ids) => { for (const i of ids) T[i] = { kind, ...o }; };
set('bella', { h: 12.41, sure: 2 }, 0); set('mosque', { h: 8.5, sure: 2 }, 5); set('hotel', { floors: 10, h: 34.4, sure: 2 }, 3);
// along the main street and round Bella: shops below, flats or offices above
set('mixed', { floors: 2, h: 8.65, bare: 1, sure: 2 }, 1); set('mixed', { floors: 2, sure: 2 }, 2); set('mixed', { floors: 3, h: 12.05, sure: 2 }, 4); set('mixed', { floors: 2 }, 15, 9); set('mixed', { floors: 3, sure: 2 }, 8); set('mixed', { floors: 3 }, 72); set('mixed', { floors: 2 }, 11, 97, 48); set('mixed', { floors: 3 }, 6, 26, 78); set('mixed', { floors: 2 }, 109, 34, 35); set('mixed', { floors: 2, sure: 1 }, 44); set('row', { floors: 1, sure: 1 }, 7); set('row', { floors: 1, h: 5.62, sure: 1 }, 101); set('row', { floors: 1, h: 6.3, sure: 1 }, 38); set('mixed', { floors: 3 }, 40); set('mixed', { floors: 3, sure: 1 }, 14); set('row', { floors: 1, h: 5.4, sure: 1 }, 12); set('mixed', { floors: 2, sure: 1 }, 21, 29, 55); set('mixed', { floors: 2 }, 31, 41, 23, 64, 52, 30);
set('row', { floors: 1 }, 54, 131, 149, 156, 145, 70, 104); set('row', { floors: 1, sure: 1 }, 88); set('row', { floors: 2 }, 46, 16);
// the workshops west of the second cross street, and the big sheds south of the roundabout
set('work', { floors: 1 }, 56, 76, 81, 113, 133, 140, 143, 208, 203, 150, 220, 235, 239, 84); set('shed', { h: 8.2 }, 115, 139, 221); set('yard', { floors: 1 }, 60, 66, 77, 110, 96, 100, 123, 126, 141, 207, 61, 83, 231, 218);
set('twin', { floors: 2 }, 65, 98, 43, 63, 108, 130, 213);
// Real buildings the open map does not have, traced from the lie of the shops: opposite Bella, the City Lock block, the wing on the hotel's north side, the low restaurant behind Bella; then low rows where real shops are pinned but no outline exists (approximate).
const R4 = (x0, x1, z0, z1) => [x0, z0, x1, z0, x1, z1, x0, z1], MORE = [[1053, [-819, 494.6, -838.2, 495, -837.9, 507.5, -864.7, 508, -864.6, 512.7, -870.3, 512.8, -870.2, 518.3, -819, 517.3]], [1050, R4(-682, -664, 597, 616.1)], [1051, R4(-716.3, -711.8, 579.7, 615.8)], [1052, R4(-663.9, -657.2, 587.2, 615.6)], [300, R4(-1.6, 19.1, -62.6, -39.4)], [301, [22.8, -86.3, 41, -86.3, 41, -81.3, 44.5, -81.3, 45.6, -41.8, 22.8, -41.1]], [302, R4(33.9, 48.7, 13.5, 23.4)],
  // Open ground opposite Bassit. The paint shop is in the row beyond the car park.
  [320, R4(135.1, 153, -73.1, -51.8)], [321, R4(134.9, 152.8, -92.9, -73.55)], [306, R4(48, 97.5, 54, 66)], [307, R4(74, 96, 15, 33)], [308, R4(-149.5, -127, -10, 7)], [310, R4(-149, -127.5, 40, 66)], [311, R4(-26, -4, 101, 116)], [312, R4(-25, -9.6, 124, 146.5)], [313, R4(120, 168, 198, 212)], [314, R4(-16, 4, 56, 78)], [316, R4(-64, -45, 196.5, 211)], [317, R4(-45.4, -38.7, 16, 32.5)],
  // the second stretch, south along Halban Street, from the pins and photographs: the blue paint shop, the row of building showrooms beside it, the petrol station's shop, a tuner's shed on the back lane, a walled store with a roller gate
  [500, R4(-366, -349.6, -11.2, 2)], [501, R4(-418, -367.6, -15.2, -2.5)], [502, R4(-357, -334, -82.55, -74.6)], [503, R4(-473.5, -456.5, 65.4, 82)], [504, R4(-505, -487.4, -1, 15)],
  // the third stretch, from Brilliant Homes to the next side road: rows, sheds and blocks that stand on the pictures of the ground but not in the open map
  [700, R4(-649.2, -598.2, -18, -2.6)], [701, R4(-630, -603, -1.6, 17)], [702, R4(-645, -602, 17.6, 35.5)], [703, R4(-649, -632, 0, 17)], [704, R4(-694, -664, -17, -4)], [705, R4(-683, -665.5, 3, 20)], [706, R4(-684, -665.5, 50, 76)], [707, R4(-697, -687, 6, 24)], [708, R4(-686, -665, 124, 144)], [709, R4(-637, -606, 153.5, 163)], [710, R4(-583, -569.5, 133, 146)], [711, R4(-608, -600, 327.5, 334)],
  // Road 10: Ola, two rows and Gemstech's corner on its east side, the long three-storey block across the back lane, Al Mansoor, and Wolf by the junction; placed by the pins, sized from the photographs
  [720, R4(-730, -715.5, .5, 20.5)], [721, [-699, 24.6, -702.1, 95, -689.5, 95.5, -686.4, 25.1]], [722, [-731.2, 30, -716.8, 30.4, -718.3, 68.4, -732.8, 68]], [723, [-733, 74, -718.6, 74.3, -720, 108.3, -734.5, 108]], [724, [-736.5, 142, -723.8, 142, -723.8, 160.5, -733.6, 160.5, -736.5, 157.6]], [726, R4(-705.5, -692.5, 114.5, 141)],
  // further inland: the low end of the block marked GYM and the box at its corner, and the four-storey block past the junction, which the map runs together with the sheds behind it
  [950, [-707.2, 406.1, -706.65, 418.4, -697, 418.7, -697, 406.1]], [951, R4(-706.4, -702.6, 418.9, 422.9)], [952, R4(-707.1, -686, 509.7, 524)],
  // past the shops: the long cream wall with low rooms behind the glass fronts, and a tan shed beside the grey block
  [1150, R4(-690, -660.8, 767, 773)], // and the low wing by the road of the building with arched windows: the open map draws it longer and further in than the photograph shows
  [1152, R4(-803.7, -791.8, 595, 613.5)], [1151, R4(-656.4, -645.4, 808, 823.6)]];
set('row', { floors: 1, h: 6, sure: 1, bays: 4 }, 300); set('row', { floors: 1, sure: 1, bays: 3 }, 317); set('mixed', { floors: 2, sure: 1, bays: 5 }, 301); set('mixed', { floors: 2, h: 7.7, sure: 1, bays: 4 }, 302); set('row', { floors: 1 }, 306, 312, 314, 17); set('row', { floors: 1, sure: 1 }, 310, 311); set('mixed', { floors: 3 }, 70); set('mixed', { floors: 3, sure: 1 }, 308); set('work', { floors: 1 }, 313, 316); set('work', { floors: 1, sure: 1 }, 23); set('row', { floors: 1, sure: 1 }, 11); set('mixed', { floors: 2, h: 8.6, sure: 1 }, 320); set('mixed', { floors: 6, h: 22.2, sure: 1 }, 26); set('mixed', { floors: 3, sure: 1 }, 8); set('row', { floors: 1, h: 5.6, sure: 1 }, 6);
// read off photographs of these very fronts: Capital Marble's corner is cut off at an angle under two upper floors, and the building-material shops stand under a floor of flats
set('mixed', { floors: 3, h: 12.5, sure: 1 }, 34); set('work', { floors: 2, h: 10.2, sure: 1 }, 56); const CUT = {
  1006: [-877.9, 608.4, -878, 604.1, -885.4, 604.1, -885.2, 620.9, -800, 620.3, -800, 613.5, -803.7, 613.5, -803.7, 601.3, -807.5, 601.3, -807.5, 608.4], 1127: [-924.9, 857.7, -912.9, 857.5, -912.6, 881.3, -924.4, 881.6], 1102: [-738.8, 814.6, -745.4, 814.6, -745.4, 821, -738.8, 821], 1120: [-863.6, 827.5, -921.8, 827.5, -921.6, 855, -864, 855], 915: [-799.3, 515.8, -800.5, 466, -885.2, 467.7, -884.2, 512.7, -873.4, 512.5, -874.1, 480.4, -819, 479.2, -819, 517.3, -811.1, 517.1, -811.1, 516], 1003: [-710.5, 612.7, -685.4, 612.2, -686, 584, -711.6, 584.5], 1007: [-682.4, 583.1, -667, 582.8, -667, 594, -682.3, 594], 1009: [-868, 570.2, -881, 570.4, -880.4, 585.2, -867.6, 584.9], 1011: [-865, 603.5, -866.2, 600.7, -869, 599.5, -871.8, 600.7, -873, 603.5, -871.8, 606.3, -869, 607.5, -866.2, 606.3], 1015: [-630.1, 616.5, -609, 616.3, -609.6, 577.6, -625.6, 578, -625, 604.9, -630.3, 605], 902: [-694.8, 374.5, -708.5, 375.1, -707.2, 406, -693.6, 405.8, -693.4, 400.5, -682.1, 400, -682.5, 377.5, -694.6, 378], 910: [-708.4, 462, -708.9, 500.2, -699.1, 500.4, -698.7, 472.3, -689, 472.4, -689, 462.4], 929: [-637.4, 509.5, -685.8, 509.6, -685.8, 530.7, -659.2, 529.7, -651.6, 536.1, -649.4, 554.9, -623.8, 552.8, -623.9, 530.1, -637.3, 530.2], 34: [-152, 8, -153.3, -9.9, -171.71, -8.64, -176.34, -3.31, -175.4, 9.7], 800: R4(-717.4,-710.2,-29.6,-25.4), 830: [-810, 16.2, -802.4, 16.2, -802.4, 24, -810, 24], 600: [-546.3, -15.4, -587.0, -14.4, -586, 20.4, -575.6, 20, -576.5, -1.5, -556, -2.2, -554.9, 26.7, -542, 26.2, -543, 0, -545.7, 0], 632: [-688.3, 96.1, -688.2, 113.4, -664, 113.4, -664, 96.1], 602: [-544.7, -109.8, -565, -109.8, -565, -88.6, -586.9, -88.6, -586.9, -64.7, -544.7, -64.7] };
// south along Halban Street. Photographs show the fronts of 500-503, 411 and 437 and the inside of 447; the heights of the other blocks are estimates
set('mixed', { floors: 2, h: 8.3, sure: 1 }, 500); set('row', { floors: 1, h: 5.5, sure: 1 }, 501); set('row', { floors: 1, h: 4.7, sure: 1 }, 502, 411); set('work', { floors: 1, h: 7.2, sure: 1 }, 503); set('yard', { floors: 1, h: 4.4, sure: 1 }, 504); set('mixed', { floors: 3, sure: 1 }, 437, 447); set('mixed', { floors: 3 }, 407, 418, 424, 449, 456, 416); set('row', { floors: 1, sure: 1 }, 431);
set('twin', { floors: 2 }, 452, 458, 463); set('shed', { h: 7.4 }, 414, 433, 446); set('shed', { h: 6.2 }, 409, 436, 469); set('shed', { h: 8.6 }, 457, 472); set('yard', { floors: 1 }, 464, 443, 408); set('work', { floors: 1 }, 415, 419, 421, 423);
// the third stretch. Photographs show the fronts of 600, 602, 616, 629, 700, 703 to 706, 708 to 710 and the North America building (469); the rest are estimates
set('mixed', { floors: 4, h: 15.4, sure: 1 }, 602); set('row', { floors: 1, h: 5.5, sure: 1 }, 600); set('mixed', { floors: 3, h: 12.9, sure: 1 }, 616, 614); set('shed', { h: 9.2, sure: 1 }, 629); set('shed', { h: 6.6, sure: 1 }, 469); set('mixed', { floors: 3, h: 12.7, sure: 1 }, 700); set('mixed', { floors: 4, h: 15.6, sure: 1 }, 701, 708); set('mixed', { floors: 3 }, 702, 601, 606, 607, 611, 622, 624); set('mixed', { floors: 4 }, 612); set('shed', { h: 5.4, sure: 1 }, 703); set('mixed', { floors: 3, h: 11.8, sure: 1 }, 704); set('work', { floors: 1, h: 8.2, sure: 1 }, 705); set('work', { floors: 1, h: 6.6, sure: 1 }, 706); set('mixed', { floors: 3, h: 11.4, sure: 1 }, 707); set('mixed', { floors: 2, h: 8.8, sure: 1 }, 709); set('work', { floors: 1, h: 5.9, sure: 1 }, 710); set('hut', { floors: 1, h: 3.6, sure: 1 }, 711); set('shed', { h: 7.8 }, 627, 642); set('work', { floors: 1 }, 613, 632);
// both sides of Road 10. Photographs show the fronts of 720, 721, 724 and part of 722 and 726; 723 only from inside. The homes beyond the road are plain
set('mixed', { floors: 3, h: 13.2, sure: 1 }, 720, 721); set('mixed', { floors: 3, h: 13.2 }, 722, 723, 726); set('mixed', { floors: 3, h: 12.9, sure: 1 }, 724); set('villa', { floors: 2 }, 801, 802, 806, 812, 815, 825, 826, 830, 844); set('twin', { floors: 2 }, 827, 840, 838); set('mixed', { floors: 3 }, 832, 842, 843); set('row', { floors: 1 }, 804); set('hut', { floors: 1 }, 800, 809, 818, 819, 823, 828, 839, 841, 846);
// Road 10 further inland, up to and past the big junction. The college's drone photograph shows the outsides of 900, 902, 950, 951, 910, 922, 952, 927, 915 and 936 and the roofs behind them; heights are measured in it, to about half a metre. `bare`: its roof is drawn with its front
set('mixed', { floors: 3, h: 13.3, sure: 2, bare: 1 }, 900); set('mixed', { floors: 3, h: 12.9 }, 901); set('mixed', { floors: 2, h: 8, sure: 2, bare: 1 }, 902); set('row', { floors: 1, h: 5.2, sure: 2, bare: 1 }, 950); set('row', { floors: 1, h: 3.3, sure: 2, bare: 1 }, 951); set('row', { floors: 1, h: 4.5, sure: 2, bare: 1 }, 910);
set('mixed', { floors: 3, h: 10.9, sure: 2, bare: 1 }, 952); set('mixed', { floors: 2, h: 7.6, sure: 2, bare: 1 }, 927); set('mixed', { floors: 3, h: 12.4, sure: 2, bare: 1 }, 915); set('mixed', { floors: 4, h: 15.2, sure: 2, bare: 1 }, 936); set('mixed', { floors: 2, h: 7.8, sure: 1, bare: 1 }, 922);
set('shed', { h: 5.4, sure: 1 }, 903, 906, 907, 908, 911, 913, 918, 920); set('shed', { h: 6.4, sure: 1 }, 912, 917, 919, 929, 933, 937); set('row', { floors: 1, sure: 1 }, 926, 909, 916); set('row', { floors: 1 }, 904, 924, 930, 931, 932, 934); set('hut', { floors: 1 }, 905, 914, 921, 923, 925, 928, 935);
// beyond the big junction, in the same photograph, two to four hundred metres from it: heights to about a metre. 1007 is two buildings in it, 1003 has a lean-to along the road; 1000 to 1002, 1004, 1013 and 1022 to 1025 are hidden or too small to read and stay plain
set('shed', { h: 12.4, sure: 2, bare: 1 }, 1005); set('mixed', { floors: 3, h: 13.3, sure: 2, bare: 1 }, 1006); set('shed', { h: 6.3, sure: 2, bare: 1 }, 1003); set('row', { floors: 1, h: 2.9, sure: 1, bare: 1 }, 1051); set('mixed', { floors: 2, h: 7, sure: 2, bare: 1 }, 1007); set('mixed', { floors: 3, h: 11, sure: 2, bare: 1 }, 1050); set('row', { floors: 1, h: 5.4, sure: 2, bare: 1 }, 1008); set('row', { floors: 1, h: 4.6, sure: 2, bare: 1 }, 1010, 1012); set('mixed', { floors: 3, h: 9.8, sure: 1, bare: 1 }, 1015); set('shed', { h: 3.3, sure: 1, bare: 1 }, 1009); set('hut', { floors: 1, h: 6.2, sure: 1, bare: 1 }, 1011);
set('row', { floors: 1, h: 4.4, sure: 1, bare: 1 }, 1021, 1053); set('mixed', { floors: 2, h: 7.6, sure: 1, bare: 1 }, 1023); set('row', { floors: 1, h: 4.9, sure: 2, bare: 1 }, 1018); set('shed', { h: 5.6, sure: 1 }, 1017, 1020, 1016); set('row', { floors: 1 }, 1004, 1022, 1025, 1052); set('hut', { floors: 1 }, 1000, 1001, 1002, 1013, 1019, 1024);
// on to the next cross road. In the photograph, five to eight hundred metres from it: the glass fronts (1100), the grey block (1103) whose roof edge is at the very top of the picture, the one with the deep grid beyond (1108, height taken from its neighbour), the cabin, and across the road the walled lot, the cream house and the long row of shops. The rest stays plain
set('row', { floors: 1, h: 4.6, sure: 2, bare: 1 }, 1100); set('mixed', { floors: 3, h: 12.8, sure: 2, bare: 1 }, 1103); set('mixed', { floors: 3, h: 12.4, sure: 1, bare: 1 }, 1108); set('mixed', { floors: 2, h: 4.4, sure: 2, bare: 1 }, 1102); set('mixed', { floors: 2, h: 8.7, sure: 2, bare: 1 }, 1109); set('row', { floors: 1, h: 4.5, sure: 2, bare: 1 }, 1111); set('shed', { h: 4.5, sure: 2, bare: 1 }, 1120); set('mixed', { floors: 3, h: 12.1, sure: 2, bare: 1 }, 1127); set('mixed', { floors: 2, h: 8.6, sure: 1, bare: 1 }, 1122); set('row', { floors: 1, h: 3.2, sure: 1, bare: 1 }, 1121); set('mixed', { floors: 2, h: 8.6, sure: 2, bare: 1 }, 1152);
set('shed', { h: 4.2, sure: 1, bare: 1 }, 1126); set('shed', { h: 3.2, sure: 1, bare: 1 }, 1124); set('row', { floors: 1, h: 3.4, sure: 1, bare: 1 }, 1150, 1105); set('shed', { h: 6.8, sure: 1, bare: 1 }, 1112, 1151); set('shed', { h: 5.2, sure: 1, bare: 1 }, 1107, 1101); set('shed', { h: 5.6 }, 1113, 1115, 1119, 1129); set('hut', { floors: 1 }, 1104, 1106, 1110, 1114, 1116, 1117, 1118, 1123, 1128, 1130); set('row', { floors: 1 }, 1125);
const cen = p => { let a = 0, x = 0, z = 0; for (let i = 0; i < p.length; i++) { const [ax, az] = p[i], [bx, bz] = p[(i + 1) % p.length], c = ax * bz - bx * az; a += c; x += (ax + bx) * c; z += (az + bz) * c; } return [x / 3 / a, z / 3 / a, Math.abs(a) / 2]; };
/** every building: outline, middle, kind, height, and for each wall its outward side, the street it looks at, and whether a neighbour stands close */
/** outlines the open map draws twice, one inside another; and 1014, where the photograph shows open gravel */
// Hut 935 is wholly inside the long shed (929).
// Superseded by the truck apron and the service cabinet in front of Nama Majan.
const TWICE = new Set([2433,2449,2458,62, 82, 85, 625, 640, 643, 935, 1014]);
// Keep survey data intact. These small game clearances compensate for assumed
// road widths and overlapping roof outlines. They are not survey corrections.
// Translate whole fronts with fitted shop bays to keep the glazing aligned.
const SHIFT = {
  28: [0, 2.6], 84: [0, -.1], 96: [-.1, 0], 114: [0, .1],
  137: [.45, 0], 155: [.4, 0], 240: [-.75, 0],
  404: [0, .75], 427: [-.1, 0], 431: [-2.2, 0], 447: [0, -.5], 451: [-1.8, 0], 454: [-1.5, 0],
  466: [0, -1.7], 1013: [-.45, 0]
};
// Shorten individual wall returns where moving the entire block would move a
// second frontage. Coordinates are in the same local metres as CUT.
// The two-storey parts shop shares a party wall with the six-storey corner.
set('mixed', { floors: 6, h: 22.2, sure: 1 }, 321);
set('mixed', { floors: 7, h: 25.55, sure: 1 }, 15);
set('row', { floors: 1, h: 5.62, sure: 1 }, 307);
set('hut', { floors: 1, h: 3.25, bare: 1 }, 27);
Object.assign(CUT, {
  26: R4(112, 134.95, -73.35, -51.45),
  27: R4(149.7, 154, -38.3, -33.25),
  65: [221.3,-117.4,220.9,-134,164.4,-133.5,164.5,-125.5,163.3,-125.5,163.6,-108.8,182.3,-109.2,182.2,-113.8,209.3,-114.6,209.3,-117.2],
  101: [-266.5,-45.6,-249.3,-45.7,-249.3,-95.8,-266.5,-95.7],
  108: [94.6,-272.9,95.3,-262.3,89.5,-261.9,91.2,-235.9,117.3,-237.6,116.4,-251.5,119.5,-251.7,118.1,-274.4],
  135: [55.4,-315.1,49.2,-314.6,50.7,-292.7,68.5,-293.9,67.8,-304.7,56.1,-303.9],
  154: [109.65,-325.6,104.85,-325.2,105.1,-322.3,109.9,-322.7],
  228: [-239.1,-324.9,-252,-324.5,-252.2,-329.5,-257.1,-329.3,-256.2,-308.1,-238.4,-308.8],
  415: [-391,74.3,-392,65.8,-407.7,66.6,-406.85,75.25],
  419: [-403.2,76.1,-408,76.3,-408.4,66.6,-417.8,66.9,-417.2,81.1,-403,80.5],
  423: [-416.1,145.3,-403.8,143.5,-405,134.8,-408.7,135.4,-409.5,130.5,-413.9,131,-413.1,136,-417.4,136.6],
  443: [-402,282.7,-402.4,272.9,-410.6,273.3,-411,262.7,-418.7,263,-418.2,276.4,-421.3,276.5,-421,283.5],
  914: [-582.7,337.8,-583.1,332.4,-590.9,333,-590.6,338.3],
  916: [-681.65,488.8,-681.5,492.15,-686.4,492.6,-686.2,498.2,-675.4,497.8,-675.7,488.5],
  1019: [-612.9,642.5,-608.1,642.3,-608.55,631.4,-613.4,631.6]
});
// The two commercial towers face the truck apron. Split their lower
// rear wings so that they do not inherit the street-facing roof heights.
CUT[78]=R4(222,245.6,-74,-49);
CUT[109]=R4(248,269,-74,-48);
CUT[75]=R4(240,246,-37,-33);
set('mixed',{floors:9,h:31.2,bare:1},78,109,97);
set('mixed',{floors:3,h:11.8,bare:1},72);
set('hut',{floors:1,h:2.92,bare:1},75);
for (const [id,a,b,c,d,floors,h] of northLots) {
  MORE.push([id,R4(a,b,c,d)]);
  set(floors===1?'row':'mixed',{floors,h:id===1601?13:id===1600?6.8:h,bare:1},id);
}
import { infill, replaced, compounds } from './housing.js';
import { blocks } from './links.js';
import { deliveryLots } from './warehouse-data.js';
for(const [id,f,kind,floors,h] of [...deliveryLots,...blocks].filter(([id])=>!replaced.has(id)).concat(infill)){
  MORE.push([id,f]);
  set(kind,{floors,h,bare:kind==='mixed'||kind==='twin'?0:1},id);
}
// Residential block at the end of the showroom strip. Main elevation has three houses.
set('twin',{floors:2,h:8.35},845);
set('villa',{floors:1,h:4.6},806);
set('twin',{floors:1,h:4.65},2306);
set('mixed',{floors:2,h:9.6},407);
set('mixed',{floors:3,h:12.7},424);
set('row',{floors:1,h:3.85},429);
set('row',{floors:1,h:3.65},609);
set('mixed',{floors:3,h:12.6},612);
// July 2024 white showroom. Estimated depth leaves rear building 619 intact.
MORE.push([699,R4(-632,-612.2,-86,-67)]);
set('row',{floors:1,h:6.45},699);
set('mixed',{floors:5,h:17.9},622);
set('row',{floors:1,h:3.25,bare:true},800);
// Keep the original boundary walls. The two houses sit behind their front courts.
CUT[2099]=[-839.9,-12,-856.2,-12,-856,35.8,-835.9,35.8,-835.9,27.4,-826.3,27.4,-821.7,26.4,-821.7,9.8,-839.7,9.8];
CUT[3615]=R4(-941.4,-929.6,-11,3.4);
CUT[3614]=R4(-874.4,-861.6,-13,5.3);
// At the bend the short end of the yellow pair faces the main route.
set('twin',{floors:1,h:4.45,bare:true},3041);
// The setback in the angular footprint is a court in front of the pink house.
CUT[2228]=[-1026.2,19.2,-1041.8,32.4,-1052.7,41.6,-1042.9,53.2,-1015.7,31.6];
// Residential frontage after the palm court. Rear depths estimated.
MORE.push([6991,[-1152,46,-1164,56,-1171,47,-1159,37]]);
set('row',{floors:2,h:8.25,bare:true},6991);
set('twin',{floors:1,h:4.65},2223);
CUT[2273]=[-1187.7,67.9,-1183.6,72.5,-1166.2,61.6,-1172.9,54.9];
// Garden driveway and adjoining stone villa, around 1.28 km.
set('twin',{floors:1,h:4.7},2355);
CUT[2347]=[-1240.6,102.8,-1248.2,109.6,-1236.6,123,-1228.9,115.9];
CUT[2402]=[-1245,116.8,-1256,126.5,-1243,139.7,-1232.3,130];
// Paired balcony villa and the shaded forecourt next to the stone house.
CUT[2298]=[-1287.6,170.4,-1301.6,152.8,-1307.2,157.3,-1304.9,160,-1310.3,164.4,-1296.9,181.3];
CUT[2220]=[-1266,157,-1248.6,141.6,-1257,131.8,-1261.6,135.6,-1264.7,132,-1277.9,143.2];
// Straighten the white villa's road face while retaining the rear wings.
CUT[2306]=[-1345.9,212.1,-1338.9,221.3,-1317.7,207.2,-1326.6,195.6,-1333.6,201,-1330.8,204.8,-1335.4,208.3,-1337.5,205.6];
// Low houses separated by a gravel lot. The narrow mapped roof is open parking.
set('twin',{floors:1,h:4.72},2330,2280);
// Leave a return around the back corner of compound 825.
CUT[2100]=[-798.2,16.02,-802.45,15.98,-803.3,15.5,-803.3,7.2,-810.4,7.2,-810.4,18,-810,15.9,-802.27,16.11,-802.1,18,-798.2,18];
// Split the former continuous workshop outline at the rear of Building 15.
CUT[145]=[326.7,42.1,326.7,67.3,339.2,67.3,338.8,41.9];
set('mixed',{floors:9,h:31.75,sure:2},145);
CUT[1736]=[319.4,42.1,319.4,45.4,296.4,45.7,296.8,67.8,326.5,67.3,326.5,42.1];
export const PLOTS = [...OUTLINES, ...MORE].filter(([id]) => !TWICE.has(id)).map(([id, f]) => {
  const p = pairs(CUT[id] || f);
  if (SHIFT[id]) for (const v of p) { v[0] += SHIFT[id][0]; v[1] += SHIFT[id][1]; }
  const [x, z, area] = cen(p), t = T[id] || (area < 72 ? { kind: 'hut', floors: 1 } : z > 95 || z > -100 ? { kind: 'mixed', floors: 2 } : { kind: 'villa', floors: 2 }), r = rng(id * 131 + 7), floors = t.floors || 1;
  if (t.kind === 'villa' && !t.h && r() < .13) t.floors = 3; const fh = t.kind === 'work' || t.kind === 'yard' ? r.r(4.3, 5.6) : t.kind === 'row' && floors === 1 ? r.r(4.4, 5.2) : t.kind === 'hut' ? r.r(2.7, 3.3) : t.kind === 'mixed' || t.kind === 'row' ? 4.3 : 3.55, h = t.h || fh + ((t.floors || floors) - 1) * 3.4 + (t.kind === 'hut' ? .2 : r.r(.8, 1.25));
  return { id, p, x, z, area, seed: id * 131 + 7, sure: 0, ...t, floors: t.floors || floors, fh, h };
});
for (const L of PLOTS) L.r = Math.max(...L.p.map(q => Math.hypot(q[0] - L.x, q[1] - L.z)));
for (const L of PLOTS) { L.near = PLOTS.filter(o => o !== L && Math.hypot(o.x - L.x, o.z - L.z) < o.r + L.r + 9);
  L.edges = L.p.map((a, i) => { const b = L.p[(i + 1) % L.p.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / len, -(b[0] - a[0]) / len], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (within(L.p, m[0] + n[0] * .05, m[1] + n[1] * .05)) { n[0] = -n[0]; n[1] = -n[1]; }
    // the street in front, looked for straight out from the wall
    let rd = 99, cls = ''; for (let d = 1; d < 26; d += 1.5) { const q = near(m[0] + n[0] * d, m[1] + n[1] * d); if (q.d < .4) { rd = d; cls = q.s.k; break; } } let gap = 99; for (const o of L.near) if (o.id !== 5 || L.id !== 317) for (let d = .4; d < 12; d += .8) if (within(o.p, m[0] + n[0] * d, m[1] + n[1] * d)) { gap = Math.min(gap, d); break; }
    if (gap < rd) { rd = 99; cls = ''; } return { a, b, len, n, m, rd, cls, gap }; });
  const w = { t: 0, s: 0, r: 4, v: 9, k: 14 }; let best = null; for (const e of L.edges) { e.score = e.cls && e.len > 3 ? e.rd + w[e.cls] - Math.min(12, e.len) * .3 : 99; if (!best || e.score < best.score) best = e; } if (best.score > 98) best = [...L.edges].sort((a, b) => Math.min(b.gap, 12) + b.len * .3 - Math.min(a.gap, 12) - a.len * .3)[0]; if(L.id===2389)best=L.edges.find(e=>e.n.every(v=>v>.5));
  if(L.id===2263)best=L.edges.find(e=>e.n[0]>.6&&e.n[1]>.6);
  best.front = 1; L.front = best;
}
export const byId = new Map(PLOTS.map(L => [L.id, L]));
// Bella is walked into, so her walls are laid by the room itself; the mosque stands inside its own court
const [B, M] = [byId.get(0), byId.get(5)]; void B;
for (const L of PLOTS) if (L.kind !== 'bella' && L.kind !== 'mosque' && L.id !== 501 && L.id !== 602) ring(L.p, L.h); // 501 and 602 have a room in them: lots.js lays their walls
/** Al Shurah mosque. Its shape was worked out from two photographs of December 2024 together with the open map: sizes in metres east (e) and north (n) of the hall's south-west corner. It is turned some 25 degrees from the street, to face the way of prayer; only the low women's room in front stands square to the street. */
const MO = [-78.8, 2.5], ME = [.4163, .9092], MN = [.9092, -.4163]; export const masjid = (e, n) => [MO[0] + e * ME[0] + n * MN[0], MO[1] + e * ME[1] + n * MN[1]];
/** e0, e1, n0, n1, underside of the moulding */
export const MOSQUE = { hall: [0, 24.6, 0, 22.2, 6.9], stone: [12, 24.6, -9, 0, 5.35], entry: [9.6, 19.6, 22.2, 31, 5.35], side: [19.6, 24.6, 22.2, 29, 5.35], niche: [-1.78, 0, 7.8, 14, 5.35], women: [-81.5, -75.8, 8.3, 16, 3.56], minaret: [16.2, 24.1, 1.13], bay: [-1.78, 10.9, 2.1], porch: [8, 19.6, 31, 33, 1.04], over: .37 };
{ const q = MOSQUE, R = ([a, c, e, f], h) => ring([[a, e], [c, e], [c, f], [a, f]].map(v => masjid(...v)), h), [be, bn, br] = q.bay; for (const k of ['hall', 'stone', 'entry', 'side', 'niche']) R(q[k], q[k][4] + 1.6); R(q.porch, 1.04); R([8, 9.6, 22.2, 31], 1.04); R([-.4, 0, 2.6, 5.45], 4); R([-.4, 0, 16.3, 19.1], 4); R([-1.25, -.4, 2.7, 4.3], .6); ring(Array.from({ length: 13 }, (_, i) => masjid(be - Math.sin(i * PI / 12) * br, bn - Math.cos(i * PI / 12) * br)), 5.6); const [a, c, e, f, h] = q.women; ring([[a, e], [c, e], [c, f], [a, f]], h + 1.6); wall([-80.4, 16], [-80.4, 17.1], .2, 2); }
/** raised beds with low palms and flowers in front of the west wall: e, n, length, width */
export const BEDS = [[-6.4, 15.6, 4.6, 2.6], [-6.9, 21.2, 4.2, 2.3], [-7.0, 26.4, 3.8, 2.2], [-6.6, 31.2, 3.2, 2]]; for (const [e, n, l, w] of BEDS) ring(Array.from({ length: 12 }, (_, i) => masjid(e + Math.cos(i * PI / 6) * w / 2, n + Math.sin(i * PI / 6) * l / 2)), .5);
export const STOP = [-88.6, -17.7]; post(...STOP, .06);
/** boundary walls of the homes: a ring set out from the house towards its streets and halfway to its neighbours, with a car gate and a door gate */
export const YARDS = [];
{ const homes = PLOTS.filter(L => L.kind === 'villa' || (L.kind === 'twin' && L.id<1900&&L.id!==845)), take = homes.map(L => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of L.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } return { L, x0, x1, z0, z1 }; });
  const clear = (q, side) => { let g = 3.2; const o = { x0: q.x0, x1: q.x1, z0: q.z0, z1: q.z1 }; for (; g > .5; g -= .3) { const s = { ...o }; s[side] += side.endsWith('0') ? -g : g; let ok = 1; for (let i = 0; i <= 8 && ok; i++) { const u = i / 8, x = side[0] === 'x' ? s[side] : s.x0 + (s.x1 - s.x0) * u, z = side[0] === 'z' ? s[side] : s.z0 + (s.z1 - s.z0) * u; if (near(x, z).d < 1.6) ok = 0; for (const n of q.L.near) if (ok && (within(n.p, x, z) || n.p.some((a, k) => toSeg(x, z, a, n.p[(k + 1) % n.p.length])[0] < 1.1))) ok = 0; } if (ok) return g; } return .35; };
  for (const q of take) { const g = {}; for (const s of ['x0', 'x1', 'z0', 'z1']) g[s] = clear(q, s); const Y = { L: q.L, id: q.L.id, x0: q.x0 - g.x0, x1: q.x1 + g.x1, z0: q.z0 - g.z0, z1: q.z1 + g.z1 }; YARDS.push(Y); }
  // a wall between two yards is one wall: pull back whichever overlaps
  for (const A of YARDS) for (const B2 of YARDS) if (A !== B2 && A.x0 < B2.x1 && A.x1 > B2.x0 && A.z0 < B2.z1 && A.z1 > B2.z0) { const ox = Math.min(A.x1, B2.x1) - Math.max(A.x0, B2.x0), oz = Math.min(A.z1, B2.z1) - Math.max(A.z0, B2.z0); if (ox < oz) { if (A.x0 < B2.x0) { const m = (Math.max(...A.L.p.map(p => p[0])) + Math.min(...B2.L.p.map(p => p[0]))) / 2; A.x1 = m; B2.x0 = m; } } else if (A.z0 < B2.z0) { const m = (Math.max(...A.L.p.map(p => p[1])) + Math.min(...B2.L.p.map(p => p[1]))) / 2; A.z1 = m; B2.z0 = m; } }
  // The neighbouring outbuilding tapers towards the northwest corner.
  for(const yard of YARDS)if(yard.id===806)yard.x0=-743.3;
  // Follow the angled kerb at tight corners instead of projecting a square
  // corner into the carriageway. Keep the wall mesh and collision on one path.
  const cornerOffsets={
    39:[0,.36,0],65:[3,.39,0],108:[0,.58,0],
    135:[3,0,-.45],137:[0,.3,0],138:[3,0,-.9]
  };
  for(const Y of YARDS){
    const r=rng(Y.L.seed+5),C=[[Y.x0,Y.z0],[Y.x1,Y.z0],[Y.x1,Y.z1],[Y.x0,Y.z1]];
    const offset=cornerOffsets[Y.id];
    if(offset){
      const [i,dx,dz]=offset;
      C[i][0]+=dx; C[i][1]+=dz;
    }
    if(Y.id===108)C.push([89.26,-262]);
    if(Y.id===135)C[2][1]-=.12;
    const n=[806,826].includes(Y.id)?[0,1]:Y.L.front.n;
    Y.h=r.r(1.9,2.7);
    Y.sides=C.map((a,i)=>{
      const b=C[(i+1)%C.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      const N=[dz/len,-dx/len];
      return {a,b,n:N,len,dot:N[0]*n[0]+N[1]*n[1]};
    });
    const f = Y.sides.reduce((a, b) => b.dot > a.dot ? b : a); f.front = 1; const car = r.r(3.4, 4.2), door = 1.15, flip = r() < .5, u0 = r.r(1.2, 2.2); f.gate = flip ? [f.len - u0 - car, f.len - u0] : [u0, u0 + car]; const d0 = flip ? f.gate[0] - r.r(2, 3.5) - door : f.gate[1] + r.r(2, 3.5); f.door = [d0, d0 + door]; Y.open = r() < .16;
    if(Y.id===806||Y.id===826){
      Y.open=false;
      f.gate=Y.id===806?[f.len-5.3,f.len-.95]:[1.1,5.8];
      f.door=[f.len*.47,f.len*.47+1.18];
    }
    for (const s of Y.sides) { const at = u => [s.a[0] + (s.b[0] - s.a[0]) * u / s.len, s.a[1] + (s.b[1] - s.a[1]) * u / s.len]; if (s.gate && Y.open) { wall(at(0), at(s.gate[0]), .2, Y.h); wall(at(s.gate[1]), at(s.len), .2, Y.h); } else wall(s.a, s.b, .2, Y.h); } }
}
/** paved forecourts where cars stand nose-in: a rectangle in front of a wall, out to the tarmac */
export const COURTS = [];
{ const no = new Set(['villa', 'twin', 'hut', 'mosque', 'bella', 'shed']); for (const L of PLOTS) { if (no.has(L.kind) || L.id === 145 || L.id >= 900) continue; /* inland it is all gravel up to the walls */ const r = rng(L.seed + 11); for (const e of L.edges) { if (L.id === 1 && e.n[0] < -.9) continue; if ((L.id === 26 || L.id === 320) && e.n[1] > .9 || (L.id === 15 || L.id === 307) && e.n[1] < -.9) continue; if (!e.cls || e.len < 7 || e.rd < 3.5 || e.rd > 22) continue; if (L.id === 34 || L.id === 56 && e.n[0] > .9) ; else if (!e.front && !(e.cls === 't' || r() < .4)) continue; COURTS.push({ L, e, d: Math.min(e.rd - .3, 13), mat: L.id === 720 || L.id === 721 || L.id === 724 || L.id === 726 ? 'grey' : L.id === 722 || L.id === 723 ? 'mix' : L.id === 616 ? 'brown' : L.id === 300 && e.n[0] < -.9 ? 'mix' : L.id === 710 ? 'hex' : L.id === 706 ? 'concrete' : L.id === 300 || L.id === 301 ? 'red' : L.id === 101 || L.id === 38 || L.id === 44 || L.id === 34 || L.id === 35 || L.id === 56 && e.n[0] > .9 ? 'grey' : L.id === 501 || L.id === 502 ? 'concrete' : L.id === 602 || L.id === 616 || L.id === 709 || L.id === 704 || L.id === 710 ? 'grey' : L.id === 40 || L.id === 46 || L.id === 26 ? 'red' : L.id === 308 ? 'hex' : L.id === 6 || L.id === 306 ? 'grey' : L.id === 500 || L.id === 407 || L.id === 700 || L.id === 600 ? 'mix' : L.kind === 'work' || L.kind === 'yard' ? r.pick(['concrete', 'dirt', 'concrete']) : r.pick(['grey', 'red', 'grey', 'mix', 'concrete']) }); } } }
// open yards that do not touch a street: Arsalan's big car park, AWS's forecourt and the sign works' yard
for (const [id, n, d, mat] of [[1, 0, 9.4, 'brown'], [26, 1, 21.4, 'brown'], [320, 1, 21.75, 'brown'], [307, -1, 2.45, 'grey'], [616, -1, 20.5, 'brown'], [710, 1, 12, 'hex'], [629, 1, 8, 'brown'], [703, 0, 2.4, 'brown'], [469, 0, 9.5, 'grey'], [300, 0, 4.8, 'mix'], [6, 0, 4.8, 'grey'], [26, -1, 4.8, 'mix'], [724, 1, 5.2, 'grey'], [724, 0, 5.2, 'grey'], [726, 0, 5.4, 'grey'], [720, 0, 6.4, 'grey'], [721, 0, 5.6, 'grey']]) { const L = byId.get(id), e = L.edges.filter(e => n ? e.n[1] * n > .9 : e.n[0] < -.9).sort((a, b) => b.len - a.len)[0]; if (!COURTS.some(c => c.e === e)) COURTS.push({ L, e, d, mat }); }
export { WAYS };

// Paved strips only on the public fronts. Retain gravel in the truck yards.
for (const [id] of northLots) {
  if (id>=1730 || [1704,1706,1707,1713,1714,1715,1718,1723,1725,1726,1620,1621].includes(id)) continue;
  const L=byId.get(id);
  for(const e of L.edges) if(e.n[1]*Math.sign(L.z)<-.9 && e.cls==='t' && e.rd>2.5) {
    COURTS.push({L,e,d:Math.min(e.rd-.5,10),mat:id===1601?'mix':id===1719?'brown':'grey'});
  }
}

for(const [,,x,z,len] of northTrucks) box(x-len/2,x+len/2,z-1.2,z+1.2,3.1);

// Short aprons between a mapped front and its road. Keep the shoulder exposed.
for(const L of PLOTS){
  if(L.id<1900||L.id===2000||L.kind==='twin'||L.kind==='hut')continue;
  for(const e of L.edges){
    const storefront=[2615,2056,2087].includes(L.id)&&e.n[1]>.95&&e.len>20;
    if(storefront&&e.gap>7){
      COURTS.push({L,e,d:Math.min(e.rd-1.2,10),mat:L.id===2056?'concrete':'mix'});
      continue;
    }
    if(!e.cls||e.len<6||e.rd<3||e.gap<e.rd||e.rd>24)continue;
    if(!e.front&&L.kind!=='mixed')continue;
    COURTS.push({L,e,d:Math.min(e.rd-1.2,L.kind==='shed'?10:7),mat:L.kind==='shed'?'concrete':L.id%2?'grey':'mix'});
  }
}

// Keep the oblique streets' compound walls aligned to their actual lot edges.
export const residentialYards=[];
for(const [key,f] of Object.entries(compounds)){
  const L=byId.get(+key),p=pairs(f);
  const sides=p.map((a,i)=>{
    const b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
    return {a,b,len,n:[-dz/len,dx/len]};
  });
  const score=s=>s.n[0]*L.front.n[0]+s.n[1]*L.front.n[1];
  const roadSide=[2228,2248,2365].includes(L.id)?sides.find(s=>s.n.every(v=>v<-.5)&&s.len>11):[2099,3614,2381,3615].includes(L.id)?sides.find(s=>s.n[1]<-.95):[3058,3059,2306,3042].includes(L.id)
    ? sides.filter(s=>s.n[1]>.5&&s.n[0]>-.1).sort((a,b)=>b.len-a.len)[0]
    : [2330,2280,2224,2298,2220,2355,2347,2223,2273,2263,2206,2407,3701].includes(L.id)
    ? sides.find(s=>s.n.every(v=>v>.5))
    : [2225,2261].includes(L.id) && sides.find(s=>s.len>20&&s.n.every(v=>v<-.5));
  const front=roadSide||sides.filter(s=>s.len>=11).sort((a,b)=>score(b)-score(a))[0];
  if(!front)continue;
  const offset=(front.len-8)/2;
  front.front=1;
  front.gate=[offset,offset+3.9];
  front.door=[offset+5.7,offset+6.85];
  // Street-facing double gate on the right, walk-in gate left of centre.
  if(L.id===2229 || L.id===2311){
    front.gate=[front.len-5.45,front.len-.75];
    front.door=[front.len*.31,front.len*.31+1.16];
  }
  if(L.id===3058||L.id===3059){
    front.gate=[.52,3.7];front.door=[front.len-2,front.len-.9];
  }
  if(L.id===2306){front.gate=[front.len-5.1,front.len-.45];front.door=[front.len-11,front.len-9.7];}
  if(L.id===2381){front.gate=[8.1,10.35];front.door=[12.2,13.25];}
  if(L.id===3615){front.gate=[.65,4.45];front.door=[7,8.2];}
  if(L.id===2206){front.gate=[.65,5.15];front.door=[6.05,7.16];}
  if(L.id===2407){front.gate=[front.len-5.1,front.len-.6];front.door=[5.3,6.55];}
  if(L.id===2330){front.gate=[.5,4.4];front.door=[front.len-2,front.len-.62];}
  if(L.id===2280){front.gate=[.4,4.94];front.door=[8.7,10.1];}
  if(L.id===2224){front.gate=[11,16];front.door=[4,5.3];}
  if(L.id===2298){front.gate=[.5,4.35];front.door=[front.len/2-1.55,front.len/2-.4];}
  if(L.id===2355){front.gate=[.8,5.6];front.door=[front.len-2.6,front.len-1.4];}
  if(L.id===2225){
    const second=sides.find(s=>s!==front&&s.len>16&&s.n.every(v=>v<-.5));
    if(second){second.gate=[1,5.4];second.door=[7,8.2];}
  }
  if(L.id===2261){front.gate=[.9,5.6];front.door=[10,11.2];}
  if(L.id===2099){front.gate=[4.1,8.5];front.door=[2,3.1];}
  if(L.id===3614){front.gate=[1.6,6.3];front.door=[7.1,8.3];}
  const h=L.id===2355?2.45:1.75+(L.id%5)*.09;
  ring(p,h);
  residentialYards.push({L,id:L.id,h,sides,open:false});
}

// Closed steel entrance between the Road 14 parking shades.
ring([[-1530.6,672.5],[-1530.6,712.6],[-1530.3,712.6],[-1530.3,672.5]],2.14);
