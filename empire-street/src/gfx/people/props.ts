import * as THREE from 'three';
import type { Builder } from '../builder';

/**
 * Small things people hold while they do something. Each is drawn round the place where it is held:
 * upright ones (a cup, a microphone) stand along y with their front to +z, tools point their working end to +z,
 * flat ones (a phone, a book) stand along y and show their face to +z.
 */
export const PROPS = ['cup', 'boba', 'mug', 'phone', 'wateringCan', 'waterFall', 'spatula', 'brush', 'palette', 'handSpade', 'mic', 'reel', 'book', 'bookLeaf', 'newspaper', 'clipboard', 'pen', 'wand', 'cone', 'apple',
  'slice', 'croissant', 'donut', 'popcorn', 'driver', 'peel', 'plane', 'chopsticks', 'fork', 'rake', 'hoe', 'knife', 'pan', 'pitcher', 'cloths', 'guitarBody', 'rod', 'spanner', 'mallet', 'secateurs', 'towelRoll', 'barbell', 'oar', 'tongs', 'camera', 'halfBurger',
  'noodleBox', 'roundTray', 'toastStick', 'glasses', 'flag', 'sponge', 'swab', 'nozzle', 'weight', 'passport'] as const;
export type PropName = typeof PROPS[number];
const names = new Set<string>(PROPS);
export const isProp = (name: string): name is PropName => names.has(name);

const at = new THREE.Vector3(), to = new THREE.Vector3(), way = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), turn = new THREE.Quaternion(), place = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1);
type P = readonly [number, number, number];
/** A round bar from one place to another. */
function bar(b: Builder, a: P, c: P, r0: number, color: number, r1 = r0, seg = 7) {
  at.set(...a); to.set(...c); const long = way.subVectors(to, at).length(), g = new THREE.CylinderGeometry(r1, r0, long, seg, 1);
  g.applyMatrix4(place.compose(at.add(to).multiplyScalar(.5), turn.setFromUnitVectors(up, way.normalize()), one)); b.custom(g, color, 0, 0, 0);
}
/** A bent bar through several places. */
function wire(b: Builder, through: P[], r: number, color: number, parts = 14, seg = 6, closed = false) {
  b.custom(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(through.map(p => new THREE.Vector3(...p)), closed), parts, r, seg, closed), color, 0, 0, 0);
}
const WOOD = 0xb98352, DARK = 0x3b3a42, STEEL = 0xc3c9cd, CREAM = 0xfbf1dd, PAPER = 0xfaf5e8;

export function prop(name: PropName, b: Builder) {
  switch (name) {
    case 'cup':
      // A paper cup with a sleeve and a lid with a little rim to drink from.
      b.lathe([[.001, -.068], [.029, -.068], [.030, -.064], [.0385, .056], [.040, .058], [.040, .062]], CREAM, 0, 0, 0, { seg: 18 });
      b.lathe([[.0335, -.034], [.0395, .030], [.0400, .030], [.0342, -.036]], 0xb5814f, 0, 0, 0, { seg: 18 });
      b.lathe([[.042, .058], [.0425, .064], [.040, .068], [.036, .070], [.035, .077], [.032, .079], [.001, .077]], 0x4a4650, 0, 0, 0, { seg: 18 });
      b.box(.010, .002, .005, 0x2b2930, 0, .0785, .024);
      break;
    case 'boba':
      b.lathe([[.001, -.074], [.029, -.074], [.030, -.070], [.040, .058], [.0415, .060], [.0415, .064]], 0xe9c9a4, 0, 0, 0, { seg: 18 });
      b.lathe([[.0415, .062], [.038, .072], [.027, .086], [.010, .093], [.001, .094]], 0xf4f7f6, 0, 0, 0, { seg: 18 });
      for (let i = 0; i < 17; i++) { const a = i * 2.4, r = .010 + .0185 * ((i * .37) % 1); b.sphere(.0062, 0x3a2620, Math.cos(a) * r * 1.0, -.066 + .010 * ((i * .61) % 1), Math.sin(a) * r, { seg: 6 }); }
      bar(b, [0, -.060, .004], [.0, .168, -.016], .0052, 0xef7f6d, .0052, 8);
      break;
    case 'noodleBox':
      // A folded paper box, wider at the top, with noodles and greens showing.
      b.custom(new THREE.CylinderGeometry(.066, .050, .105, 4, 1).rotateY(Math.PI / 4), 0xfbf4e6, 0, 0, 0); b.custom(new THREE.CylinderGeometry(.0668, .0640, .016, 4, 1, true).rotateY(Math.PI / 4), 0xd2604f, 0, .044, 0);
      b.box(.034, .036, .001, 0xd2604f, 0, -.022, .0415, { rx: .11 }); b.sphere(.040, 0xf0cd7d, 0, .046, 0, { sy: .34, seg: 12 }); for (let i = 0; i < 5; i++) wire(b, [[-.028 + .012 * i, .054, -.022], [-.022 + .010 * i, .064, .002], [-.030 + .014 * i, .055, .026]], .0030, 0xe8bd62, 7, 5);
      for (const [x, z] of [[-.016, .008], [.018, -.010], [.006, .020]]) b.sphere(.008, 0x7fae5a, x, .061, z, { sy: .5, seg: 7 }); b.sphere(.009, 0xe07a5a, -.004, .062, -.014, { sy: .6, seg: 8 });
      break;
    case 'roundTray':
      b.lathe([[.001, 0], [.172, 0], [.182, .012], [.186, .012], [.178, -.004], [.001, -.004]], 0x9a6a43, 0, 0, 0, { seg: 28 }); b.lathe([[.001, .0012], [.168, .0012]], 0x6b4a34, 0, 0, 0, { seg: 26 });
      for (const [x, z, c] of [[-.070, .034, 0xf2e6cf], [.066, .058, 0xf2e6cf]] as const) { b.lathe([[.001, .002], [.048, .004], [.052, .010]], c, x, 0, z, { seg: 16 }); b.lathe([[.020, .008], [.031, .020], [.034, .058], [.031, .058], [.029, .050], [.001, .050]], c, x, 0, z, { seg: 16 }); b.cyl(.029, .029, .001, 0x6b4029, x, .0505, z, { seg: 14 }); }
      b.lathe([[.001, .002], [.054, .004], [.060, .011]], 0xf7efe0, .006, 0, -.074, { seg: 18 }); b.lathe([[.001, .050], [.026, .046], [.038, .028], [.030, .010], [.001, .010]], 0xe39ba4, .006, 0, -.074, { seg: 14 });
      break;
    case 'toastStick': bar(b, [0, 0, -.120], [0, .004, .820], .0062, 0x9a7350, .0040, 7); b.cyl(.0165, .0165, .038, 0xfdf6ea, 0, -.015, .800, { rx: Math.PI / 2, seg: 12 }); b.cyl(.0168, .0168, .014, 0xe0b070, 0, -.003, .812, { rx: Math.PI / 2, seg: 12 }); break;
    case 'glasses':
      for (const s of [-1, 1]) { b.cyl(.024, .020, .052, 0x33363c, s * .031, -.026, .002, { rx: Math.PI / 2, seg: 16 }); b.cyl(.031, .025, .050, 0x3f434a, s * .038, -.025, .052, { rx: Math.PI / 2, seg: 16 }); b.cyl(.0255, .0255, .004, 0x7fa9c0, s * .038, -.002, .077, { rx: Math.PI / 2, seg: 16 }); }
      b.box(.040, .018, .040, 0x33363c, 0, -.009, .016, { r: .006 }); b.cyl(.009, .009, .026, STEEL, 0, -.013, .034, { rx: Math.PI / 2, seg: 10 }); break;
    case 'flag': bar(b, [0, -.070, 0], [0, .420, 0], .0090, WOOD, .0075, 9); b.sphere(.012, 0xf5d76e, 0, .424, 0, { seg: 10 }); b.box(.004, .200, .260, 0x4f9d69, 0, .205, .136); b.box(.0046, .036, .260, 0xf7f3e8, 0, .287, .136); break;
    case 'sponge': b.box(.090, .130, .044, 0xf5cf5a, 0, -.065, 0, { r: .012 }); b.box(.092, .132, .012, 0x6aa77f, 0, -.066, .019, { r: .004 }); for (let i = 0; i < 9; i++) b.sphere(.012 + .006 * ((i * .37) % 1), 0xffffff, -.038 + .085 * ((i * .62) % 1), -.056 + .115 * ((i * .41) % 1), .030, { sz: .7, seg: 8 }); break;
    case 'swab': b.box(.100, .150, .010, 0x8fc1cf, 0, -.075, .010, { r: .004 }); b.box(.112, .026, .012, 0x7cb2c2, 0, -.088, .008, { r: .005, rz: .1 }); b.box(.026, .140, .012, 0xa8d2dc, .050, -.072, .008, { r: .005 }); break;
    case 'nozzle': b.box(.030, .034, .150, 0x33363c, 0, -.017, .010, { r: .010 }); b.box(.034, .052, .070, 0x4f9d69, 0, -.026, .112, { r: .012 }); bar(b, [0, .004, .140], [0, -.020, .235], .0125, STEEL); bar(b, [0, -.020, .235], [0, -.075, .305], .0125, STEEL, .0115); wire(b, [[0, -.020, .095], [0, -.050, .055], [0, -.048, .0], [0, -.022, -.050]], .0050, 0x33363c, 10); wire(b, [[0, .0, -.062], [0, -.030, -.130], [0, -.200, -.150], [0, -.420, -.060], [.05, -.620, .10]], .0135, 0x24252b, 18, 8); break;
    case 'weight':
      bar(b, [0, 0, -.070], [0, 0, .070], .0148, STEEL, .0148, 12); for (const s of [-1, 1]) { b.cyl(.056, .056, .062, 0x3a3c44, 0, -.031, s * .100, { rx: Math.PI / 2, seg: 6 }); b.cyl(.058, .058, .010, 0xd2604f, 0, -.005, s * .100, { rx: Math.PI / 2, seg: 6 }); b.cyl(.024, .024, .008, STEEL, 0, -.004, s * .071, { rx: Math.PI / 2, seg: 12 }); }
      break;
    case 'mug':
      b.lathe([[.001, -.050], [.034, -.050], [.039, -.045], [.041, .045], [.0385, .050], [.036, .046], [.0345, .034]], 0xf2e6cf, 0, 0, 0, { seg: 18 });
      b.lathe([[.0345, .034], [.001, .034]], 0x6b4029, 0, 0, 0, { seg: 18 });
      b.lathe([[.0398, .020], [.0412, .021], [.0414, .032], [.0402, .033]], 0x5f9ea0, 0, 0, 0, { seg: 18 });
      wire(b, [[.039, .032, 0], [.060, .030, 0], [.067, .003, 0], [.058, -.024, 0], [.037, -.030, 0]], .0055, 0xf2e6cf);
      break;
    case 'passport':
      // Open at the picture page: a dark red cover, cream pages, a small portrait and the lines beside it.
      for (const e of [-1, 1]) { b.box(.128, .092, .0035, 0x8c3b40, 0, e * .047 - .046, .001, { rx: -e * .16, r: .002 }); b.box(.120, .086, .0030, 0xf6ecd6, 0, e * .046 - .043, .0040, { rx: -e * .16, r: .002 }); }
      b.box(.034, .044, .0010, 0x9fc3cc, -.036, -.066, .0088, { rx: .16 }); b.sphere(.0095, 0xe0a987, -.036, -.041, .0092, { sz: .25, seg: 10, rings: 6 }); b.sphere(.0145, 0x5d6d8f, -.036, -.064, .0100, { sz: .16, sy: .6, seg: 10, rings: 6 });
      for (let i = 0; i < 4; i++) b.box(i % 2 ? .040 : .056, .0036, .0008, 0xa79a86, i % 2 ? .012 : .020, -.032 - i * .010, .0094 - i * .0014, { rx: .16 });
      b.cyl(.017, .017, .0008, 0xc96f5a, .022, .046, .0092, { rx: Math.PI / 2 - .16, seg: 16 }); b.box(.050, .0036, .0008, 0xb8ab97, -.030, .056, .0104, { rx: -.16 }); b.box(.040, .0036, .0008, 0xb8ab97, -.034, .040, .0082, { rx: -.16 });
      break;
    case 'phone':
      b.box(.082, .168, .0105, 0x33343d, 0, -.084, 0, { r: .009 }); b.box(.074, .156, .0012, 0xcfe9f5, 0, -.078, .0052);
      // A picture, two lines and a row of small buttons on the lit screen.
      b.box(.062, .058, .0008, 0xf6b27a, 0, .008, .0060); b.box(.026, .024, .0008, 0x5fa8b8, -.012, .014, .0065); b.box(.062, .007, .0008, 0x7b8a99, 0, -.008, .0060); b.box(.042, .007, .0008, 0x9aa8b4, -.010, -.021, .0060);
      for (let i = 0; i < 4; i++) b.box(.010, .010, .0008, [0xef7f6d, 0x7fb685, 0xf2c14e, 0x6c8ebf][i], -.0255 + .017 * i, -.064, .0060);
      b.box(.026, .026, .003, 0x22232a, -.022, .046, -.0062, { r: .004 });
      break;
    case 'camera':
      b.box(.112, .070, .042, 0x3a3c44, 0, -.035, 0, { r: .008 }); b.box(.112, .018, .044, 0xc8c2b4, 0, .018, 0, { r: .005 }); b.cyl(.026, .028, .040, 0x24252b, 0, -.022, .038, { rx: Math.PI / 2, seg: 16 }); b.cyl(.020, .020, .004, 0x7fa9c0, 0, -.004, .058, { rx: Math.PI / 2, seg: 16 });
      b.box(.030, .016, .026, 0x3a3c44, 0, .034, 0, { r: .004 }); b.cyl(.007, .007, .008, 0xe0604f, -.038, .035, 0, { seg: 10 });
      break;
    case 'wateringCan':
      // Held by the bar over the top; the spout runs forward.
      b.lathe([[.001, -.262], [.082, -.262], [.086, -.256], [.086, -.250], [.079, -.244], [.074, -.120], [.077, -.114], [.077, -.108], [.070, -.106]], 0x5f9c8a, 0, 0, -.010, { seg: 20 });
      b.lathe([[.071, -.112], [.001, -.112]], 0x86b9c9, 0, 0, -.010, { seg: 20 });
      wire(b, [[0, -.112, .066], [0, -.030, .076], [0, .0, .034], [0, .0, -.034], [0, -.040, -.090], [0, -.135, -.092], [0, -.205, -.084]], .0085, 0x3f7a6b, 24, 7);
      bar(b, [0, -.232, .062], [0, -.092, .262], .017, 0x5f9c8a, .0105, 9); bar(b, [0, -.095, .256], [0, -.076, .284], .012, 0x3f7a6b, .030, 14); bar(b, [0, -.0765, .2835], [0, -.0735, .288], .030, 0xd9c58c, .028, 14);
      bar(b, [0, -.125, .058], [0, -.118, .216], .0045, 0x3f7a6b);
      break;
    case 'waterFall':
      // Fine threads of water that fall away from the rose: they repeat every .10, so moving them along by that much shows no seam.
      for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { const a = i * 2.4, r = .006 + .021 * Math.sqrt(i / 9), y = -j * .10 - .033 * (i % 3), wide = 1 + 2.2 * (-y); b.sphere(.0042, 0xd9f1f7, Math.cos(a) * r * wide, y, Math.sin(a) * r * wide, { sy: 3.4, seg: 5 }); }
      break;
    case 'spatula':
      bar(b, [0, 0, -.075], [0, .002, .070], .0105, 0x5a3a2a, .0095, 9); bar(b, [0, .002, .068], [0, .010, .185], .0042, STEEL); b.box(.074, .004, .100, STEEL, 0, .004, .232, { r: .002, rx: .10 }); for (const x of [-.018, 0, .018]) b.box(.006, .001, .060, 0x7d8489, x, .0085, .232, { rx: .10 });
      break;
    case 'tongs':
      for (const s of [-1, 1]) { bar(b, [0, 0, -.060], [s * .020, 0, .090], .0055, STEEL, .0050); bar(b, [s * .020, 0, .088], [s * .010, -.004, .225], .0050, STEEL, .0045); b.box(.006, .022, .034, STEEL, s * .010, -.015, .232, { r: .002 }); }
      bar(b, [0, 0, -.074], [0, 0, -.052], .009, 0xd2604f);
      break;
    case 'brush':
      bar(b, [0, 0, -.150], [0, 0, .010], .0034, 0xd9a15b, .0062, 8); bar(b, [0, 0, .010], [0, 0, .036], .0066, STEEL, .0062, 8); bar(b, [0, 0, .035], [0, 0, .062], .0066, 0x5a4334, .0072, 8); bar(b, [0, 0, .060], [0, 0, .078], .0072, 0xe2695a, .0014, 8);
      break;
    case 'driver': b.cyl(.0085, .0070, .080, 0xc2542d, 0, 0, -.045, { rx: Math.PI / 2, seg: 8 }); bar(b, [0, 0, -.010], [0, 0, .078], .0022, STEEL, .0016, 6); break;
    case 'peel': bar(b, [0, 0, 0], [0, .90, 0], .0130, WOOD, .0120, 9); b.box(.066, .014, .110, WOOD, 0, -.050, -.007, { r: .004, rx: Math.PI / 2 }); b.box(.300, .009, .320, 0xd9a15b, 0, -.245, -.0045, { r: .004, rx: Math.PI / 2 }); break;
    case 'plane': // a joiner's plane, seen from the grip at its back: the sole is .078 below the fist
      b.box(.058, .046, .270, 0xb9793f, 0, -.078, .075, { r: .006 }); b.box(.050, .010, .262, STEEL, 0, -.080, .075, { r: .002 }); b.cyl(.0125, .0150, .088, 0x6b3d22, 0, -.036, -.004, { rx: -.22, seg: 9 }); b.cyl(.0110, .0140, .030, 0x6b3d22, 0, -.034, .172, { seg: 9 }); b.sphere(.0190, 0x6b3d22, 0, .006, .172, { seg: 10 }); b.box(.040, .070, .006, STEEL, 0, -.050, .070, { rx: -.75 });
      b.torus(.014, .0050, 0xe3b679, .006, -.018, .108, { rx: .5, seg: 9 }); break;
    case 'popcorn': {
      // A striped paper tub, heaped.
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; b.box(.0245, .118, .004, i % 2 ? 0xf6efe0 : 0xc93a34, Math.sin(a) * .0425, -.060, Math.cos(a) * .0425, { ry: a, rx: .13 }); }
      b.cyl(.044, .036, .110, 0xf6efe0, 0, -.058, 0, { seg: 12 });
      for (let i = 0; i < 17; i++) { const a = i * 2.4, r = i < 11 ? .034 : .016; b.sphere(.0115, i % 4 ? 0xfbf0cf : 0xf2d27c, Math.sin(a) * r, i < 11 ? .058 : .068, Math.cos(a) * r, { seg: 6 }); }
      break;
    }
    case 'donut': b.torus(.034, .0175, 0xd59a55, 0, 0, 0, { seg: 18 }); b.torus(.034, .0165, 0xe58aa6, 0, 0, .0042, { seg: 18 }); for (let i = 0; i < 12; i++) b.box(.0025, .0025, .0085, [0xfff3d6, 0x7fc7c0, 0xf2c14e][i % 3], Math.sin(i * 2.4) * (.028 + i % 3 * .006), Math.cos(i * 2.4) * (.028 + i % 3 * .006), .0195, { rz: i, rx: Math.PI / 2 }); break;
    case 'pen': bar(b, [0, 0, -.095], [0, 0, .030], .0048, 0x2f5d8a, .0054, 8); bar(b, [0, 0, .030], [0, 0, .044], .0052, 0x24252b, .0010, 8); bar(b, [.0062, 0, -.090], [.0062, 0, -.050], .0014, STEEL); break;
    case 'palette': {
      // The thumb goes through the hole; the dabs of paint lie round the far edge.
      const s = new THREE.Shape(); s.absellipse(0, 0, .150, .112, 0, Math.PI * 2); const h = new THREE.Path(); h.absellipse(-.096, -.030, .018, .014, 0, Math.PI * 2); s.holes.push(h);
      const g = new THREE.ExtrudeGeometry(s, { depth: .006, bevelEnabled: true, bevelSize: .002, bevelThickness: .0015, bevelSegments: 1, curveSegments: 26 }); b.custom(g, 0xd8ab74, 0, 0, 0);
      [0xe2695a, 0xf2a65a, 0xf5d76e, 0x7fb685, 0x5fa8b8, 0x6c6fb0, 0xf7f3e8].forEach((c, i) => { const a = .55 + i * .46; b.sphere(.017, c, Math.cos(a) * .112, Math.sin(a) * .078, .010, { sz: .45, seg: 9 }); });
      break;
    }
    case 'handSpade':
      bar(b, [0, 0, -.060], [0, 0, .062], .0125, 0xd2604f, .0110, 9); bar(b, [0, 0, .060], [0, -.004, .120], .0055, STEEL); b.sphere(.040, STEEL, 0, -.002, .176, { sx: .92, sy: .16, sz: 1.75, seg: 12 }); b.sphere(.030, 0x9a7350, 0, .005, .168, { sx: 1, sy: .42, sz: 1.35, seg: 9 });
      break;
    case 'mic':
      b.cyl(.0165, .0115, .150, 0x2d2e36, 0, -.105, 0, { seg: 14 }); b.cyl(.0205, .0170, .018, STEEL, 0, .044, 0, { seg: 14 }); b.sphere(.0270, 0xa9b0b6, 0, .080, 0, { seg: 14 }); b.torus(.0272, .0028, 0x565b63, 0, .080, 0, { rx: Math.PI / 2, seg: 18 }); b.box(.006, .014, .003, 0xe2695a, 0, .010, .0145);
      break;
    case 'reel':
      // Two grips with the wound line between them.
      for (const s of [-1, 1]) { bar(b, [s * .115, 0, 0], [s * .040, 0, 0], .0130, WOOD, .0130, 10); b.cyl(.046, .046, .007, 0x8a5f3a, s * .038, -.0035, 0, { rz: Math.PI / 2, seg: 18 }); }
      b.cyl(.034, .034, .070, 0xf5e9d0, 0, -.035, 0, { rz: Math.PI / 2, seg: 18 }); for (let i = 0; i < 6; i++) b.torus(.0345, .0016, 0xddc9a4, -.030 + .012 * i, 0, 0, { ry: Math.PI / 2, seg: 18 });
      break;
    case 'book':
      // Open toward the reader, the two halves in a shallow V round the spine.
      for (const s of [-1, 1]) { b.box(.148, .212, .005, 0x9a4f45, s * .073, -.106, .006, { ry: -s * .24, r: .002 }); b.box(.138, .200, .014, PAPER, s * .070, -.100, .0165, { ry: -s * .24, r: .003 }); for (let i = 0; i < 9; i++) b.box(i % 4 === 3 ? .066 : .100, .0042, .0006, 0xb9ae9c, s * .072 - (i % 4 === 3 ? .017 : 0), .068 - i * .0175, .0245, { ry: -s * .24 }); }
      b.box(.012, .212, .010, 0x7d3d36, 0, -.106, -.006, { r: .003 });
      break;
    case 'bookLeaf': b.box(.130, .196, .0012, PAPER, .065, -.098, 0); break;
    case 'newspaper':
      for (const s of [-1, 1]) { b.box(.200, .330, .004, 0xf0eadb, s * .099, -.165, .008, { ry: -s * .20 }); b.box(.150, .022, .0008, 0x5b5a5e, s * .096, .112, .0225, { ry: -s * .20 }); b.box(.082, .076, .0008, 0x9fb0b8, s * .120 - .012, .018, .024, { ry: -s * .20 }); for (let i = 0; i < 12; i++) b.box(i < 5 ? .056 : .150, .0046, .0008, 0xaaa59a, i < 5 ? s * .096 - .046 : s * .096, .082 - i * .0165 - (i > 4 ? .004 : 0), .0225, { ry: -s * .20 }); }
      // The outside, which everybody else sees: a title over the front page, and the back page.
      for (const s of [-1, 1]) { const k = { ry: -s * .20 }; b.box(.164, s > 0 ? .012 : .030, .0008, s > 0 ? 0x77726a : 0x4a4d55, s * .1035, .112, .0054, k); if (s < 0) b.box(.164, .098, .0008, 0xc58d63, s * .1035, .000, .0054, k); for (let i = 0; i < 14; i++) { const low = s > 0 || i > 8; if (low) for (const c of [-.058, 0, .058]) b.box(.048, .0046, .0008, 0xaaa59a, s * .1035 + c, .090 - i * .0162, .0054 - c * Math.sin(k.ry), k); } }
      break;
    case 'clipboard':
      b.box(.225, .305, .007, 0xa8743f, 0, -.1525, 0, { r: .006 }); b.box(.200, .262, .003, PAPER, 0, -.142, .0048); b.box(.082, .026, .012, STEEL, 0, .122, .008, { r: .004 }); b.cyl(.010, .010, .050, 0x8f979c, 0, .118, .014, { rz: Math.PI / 2, seg: 8 });
      for (let i = 0; i < 8; i++) { b.box(.010, .010, .0008, i < 4 ? 0x7fb685 : 0xcfc7b4, -.080, .084 - i * .028, .0066); b.box(i % 3 === 2 ? .080 : .124, .0046, .0008, 0xb4ab9a, i % 3 === 2 ? -.020 : .002, .087 - i * .028, .0066); }
      break;
    case 'wand': bar(b, [0, -.060, 0], [0, .050, 0], .0150, 0x2d2e36, .0150, 10); bar(b, [0, .050, 0], [0, .330, 0], .0200, 0xff8a3c, .0160, 12); b.sphere(.0160, 0xffd9a8, 0, .330, 0, { seg: 10 }); break;
    case 'cone':
      b.cone(.030, .110, 0xd9a15b, 0, -.055, 0, { rx: Math.PI, seg: 12 }); b.torus(.030, .0045, 0xc88b45, 0, .054, 0, { rx: Math.PI / 2, seg: 16 }); b.sphere(.034, 0xf6cdd3, 0, .074, 0, { seg: 14, sy: .92 }); b.sphere(.029, 0xfaeccb, .004, .106, .002, { seg: 14 }); b.sphere(.0080, 0xd2453f, .004, .138, .002, { seg: 8 });
      break;
    case 'apple': b.lathe([[.001, -.034], [.014, -.037], [.030, -.026], [.040, -.002], [.038, .020], [.024, .034], [.010, .031], [.001, .025]], 0xd9503f, 0, 0, 0, { seg: 16 }); bar(b, [0, .024, 0], [.006, .050, 0], .0022, 0x5a4334); b.sphere(.014, 0x7fae5a, .018, .046, 0, { sx: 1.2, sy: .25, sz: .7, rz: .4, seg: 8 }); break;
    case 'slice': {
      // Point to the mouth; the crust in the hand.
      const s = new THREE.Shape(); s.moveTo(-.052, -.052); s.quadraticCurveTo(0, -.068, .052, -.052); s.lineTo(.006, .092); s.quadraticCurveTo(0, .098, -.006, .092); s.closePath();
      b.custom(new THREE.ExtrudeGeometry(s, { depth: .010, bevelEnabled: true, bevelSize: .002, bevelThickness: .002, bevelSegments: 1, curveSegments: 10 }).rotateX(Math.PI / 2), 0xf4c65c, 0, .010, 0); b.custom(new THREE.ExtrudeGeometry(s, { depth: .006, bevelEnabled: false, curveSegments: 10 }).rotateX(Math.PI / 2), 0xd99a52, 0, -.004, 0);
      wire(b, [[-.053, .004, -.054], [0, .006, -.070], [.053, .004, -.054]], .0115, 0xc98544, 12, 8); for (const [x, z] of [[-.018, -.024], [.022, -.012], [.0, .030]]) b.cyl(.0125, .0125, .004, 0xc9463a, x, .010, z, { seg: 12 });
      break;
    }
    case 'croissant':
      // Five ridges that get smaller toward the horns.
      for (let i = -3; i <= 3; i++) { const a = i * .36, k = 1 - Math.abs(i) * .20; b.sphere(.027, i % 2 ? 0xd18a45 : 0xdf9c54, Math.sin(a) * .058, .006 * k, Math.cos(a) * .046 - .040, { sx: .62, sy: .88 * k + .12, sz: 1.02 * k, ry: a, seg: 12 }); }
      break;
    case 'halfBurger':
      b.lathe([[.001, .062], [.028, .059], [.050, .045], [.060, .024], [.060, .012], [.054, .008], [.001, .008]], 0xdc9348, 0, 0, 0, { seg: 22 }); for (let i = 0; i < 12; i++) { const a = i * 2.4, r = .008 + .036 * Math.sqrt(i / 12); b.sphere(.0036, 0xfaf0d2, Math.cos(a) * r, .060 - r * r * 9.6, Math.sin(a) * r, { sx: .7, sz: 1.2, sy: .6, ry: a, seg: 6 }); }
      b.lathe([[.001, .008], [.061, .007], [.066, .003], [.060, -.001], [.001, -.001]], 0x86b356, 0, 0, 0, { seg: 22 }); b.lathe([[.001, .000], [.058, .000], [.060, -.004], [.001, -.005]], 0xf3b63f, 0, 0, 0, { seg: 4 }); b.lathe([[.001, -.004], [.057, -.004], [.060, -.012], [.057, -.021], [.001, -.021]], 0x6b3d2a, 0, 0, 0, { seg: 22 });
      b.lathe([[.001, -.021], [.056, -.021], [.059, -.028], [.055, -.042], [.046, -.046], [.001, -.046]], 0xd68c42, 0, 0, 0, { seg: 22 });
      break;
    case 'chopsticks': bar(b, [.004, .003, -.090], [.002, 0, .135], .0042, 0xa5603c, .0026, 7); bar(b, [-.006, -.005, -.085], [-.003, 0, .135], .0042, 0xa5603c, .0026, 7); break;
    case 'fork': b.box(.012, .004, .110, STEEL, 0, -.002, -.030, { r: .002 }); b.box(.007, .0035, .050, STEEL, 0, -.0018, .045); b.box(.024, .003, .020, STEEL, 0, -.001, .078, { r: .002 }); for (let i = 0; i < 4; i++) b.box(.0030, .0026, .034, STEEL, -.0098 + .0065 * i, .0005, .102, { rx: -.12 }); break;
    case 'knife': bar(b, [0, 0, -.060], [0, 0, .056], .0105, DARK, .0100, 8); b.box(.0035, .030, .150, STEEL, 0, -.022, .134, { r: .001 }); break;
    case 'pan': bar(b, [0, 0, -.070], [0, -.004, .085], .0105, DARK, .0090, 9); bar(b, [0, -.004, .083], [0, -.020, .130], .0080, 0x5b5f66, .0095); b.lathe([[.001, -.046], [.105, -.046], [.128, -.016], [.130, -.016], [.108, -.052], [.001, -.052]], 0x3f4249, 0, 0, .250, { seg: 24 }); b.sphere(.046, 0xfaf3e2, .018, -.044, .245, { sy: .14, seg: 14 }); b.sphere(.018, 0xf3b63f, .018, -.038, .245, { sy: .5, seg: 10 }); break;
    case 'pitcher': b.lathe([[.001, -.060], [.040, -.060], [.046, -.050], [.046, -.010], [.036, .040], [.038, .056], [.036, .056], [.034, .042], [.043, -.012]], STEEL, 0, 0, .062, { seg: 20 }); b.lathe([[.0355, .030], [.001, .030]], 0xfaf5e8, 0, 0, .062, { seg: 18 }); b.cone(.013, .030, STEEL, 0, .040, .100, { rx: .9, seg: 8 }); wire(b, [[0, .036, .026], [0, .038, .002], [0, .0, -.004], [0, -.036, .002], [0, -.044, .022]], .0060, STEEL); break;
    case 'rake':
      bar(b, [0, 0, 0], [0, 1.46, 0], .0125, WOOD, .0115, 8); b.box(.340, .022, .022, 0x9a7a55, 0, -.006, .004, { r: .006 }); for (let i = 0; i < 9; i++) bar(b, [-.152 + .038 * i, -.004, .004], [-.152 + .038 * i, -.070, .014], .0050, 0x9a7a55, .0036); break;
    case 'hoe': bar(b, [0, 0, 0], [0, 1.46, 0], .0125, WOOD, .0115, 8); bar(b, [0, .010, 0], [0, -.016, .050], .0070, 0x6f757b); b.box(.150, .100, .006, 0x7f878d, 0, -.100, .062, { r: .003, rx: -.42 }); break;
    case 'cloths': b.box(.44, .50, .006, 0xffffff, 0, -.50, 0); break;
    case 'guitarBody': {
      // Waisted body with a bound edge, a sound hole, frets, six strings and pegs. The neck runs along +x, the strings face +z.
      const s = new THREE.Shape(); s.moveTo(-.262, 0); s.bezierCurveTo(-.268, .112, -.182, .172, -.098, .164); s.bezierCurveTo(-.030, .158, -.012, .108, .042, .110); s.bezierCurveTo(.090, .112, .098, .130, .140, .126); s.bezierCurveTo(.200, .118, .218, .060, .216, 0);
      s.bezierCurveTo(.218, -.060, .200, -.118, .140, -.126); s.bezierCurveTo(.098, -.130, .090, -.112, .042, -.110); s.bezierCurveTo(-.012, -.108, -.030, -.158, -.098, -.164); s.bezierCurveTo(-.182, -.172, -.268, -.112, -.262, 0);
      const side = new THREE.ExtrudeGeometry(s, { depth: .078, bevelEnabled: true, bevelSize: .004, bevelThickness: .004, bevelSegments: 2, curveSegments: 14 }); b.custom(side, 0xa8693a, 0, 0, -.044);
      const top = new THREE.ShapeGeometry(s, 14); top.scale(.965, .955, 1); b.custom(top, 0xe8b46a, 0, 0, .0388); b.torus(.047, .0048, 0x6b4029, .052, 0, .0396, { seg: 26 }); b.cyl(.044, .044, .001, 0x2c211d, .052, -.0005, .0396, { rx: Math.PI / 2, seg: 26 });
      b.box(.150, .016, .012, 0x5a3a2a, -.128, -.008, .044, { r: .004, rz: Math.PI / 2 }); b.box(.440, .050, .020, 0xa87445, .418, -.025, .034, { r: .006 }); b.box(.470, .048, .006, 0x46322a, .360, -.024, .047, { r: .002 }); for (let i = 0; i < 13; i++) b.box(.0026, .046, .0016, 0xd8d3c4, .606 - .036 * i, -.023, .0507);
      b.box(.112, .074, .018, 0x7d5230, .690, -.037, .030, { r: .008, ry: .16 }); for (let i = 0; i < 3; i++) for (const y of [-1, 1]) { b.cyl(.0045, .0045, .020, STEEL, .660 + .028 * i, y * .044 - .010, .030, { seg: 7 }); b.sphere(.0085, 0xf3ecd8, .660 + .028 * i, y * .058, .030, { sz: .6, seg: 8 }); }
      for (let i = 0; i < 6; i++) b.box(.760, .0016, .0016, 0xf4efe2, .254, -.0160 + .0063 * i, .0545);
      break;
    }
    case 'rod':
      bar(b, [0, 0, -.200], [0, 0, .075], .0135, 0xc49a6c, .0130, 9); bar(b, [0, 0, .075], [0, 0, .100], .0120, DARK, .0100, 9); bar(b, [0, 0, .100], [0, 0, 1.900], .0085, 0x5f3f33, .0022, 7); b.cyl(.026, .026, .034, 0x59616a, 0, -.050, .020, { rz: Math.PI / 2, seg: 14 }); bar(b, [.017, -.033, .020], [.040, -.033, .020], .004, STEEL); b.sphere(.009, 0xefe6d2, .046, -.033, .020, { seg: 8 });
      for (const z of [.42, .86, 1.28, 1.62, 1.88]) b.torus(.0085, .0014, STEEL, 0, -.011, z, { seg: 10 }); break;
    case 'mallet': b.cyl(.0112, .0098, .27, 0xb98a55, 0, -.135, .085, { rx: Math.PI / 2, seg: 10 }); b.cyl(.037, .037, .108, 0x9a6a3c, 0, -.054, .215, { seg: 16 }); for (const y of [-.054, .048]) b.cyl(.0385, .0385, .006, 0x7d532d, 0, y, .215, { seg: 16 }); break;
    case 'secateurs': b.box(.012, .012, .108, 0xb8402f, 0, -.020, -.008, { r: .005, rx: .10 }); b.box(.012, .012, .108, 0xb8402f, 0, .006, -.008, { r: .005, rx: -.10 }); b.cyl(.008, .008, .014, STEEL, 0, -.007, .040, { rz: Math.PI / 2, seg: 10 }); b.box(.004, .019, .062, STEEL, .002, -.004, .074, { r: .002, rx: -.14 }); b.box(.004, .012, .054, STEEL, -.002, -.016, .070, { r: .002, rx: .20 }); break;
    case 'spanner': b.box(.016, .006, .150, STEEL, 0, -.003, .015, { r: .002 }); b.torus(.016, .0055, STEEL, 0, 0, .104, { rx: Math.PI / 2, seg: 12 }); b.torus(.013, .0050, STEEL, 0, 0, -.070, { rx: Math.PI / 2, seg: 12 }); break;
    case 'towelRoll': b.cyl(.040, .040, .150, 0xf4f1ea, 0, -.075, 0, { rz: Math.PI / 2, seg: 14 }); break;
    case 'barbell': bar(b, [-.72, 0, 0], [.72, 0, 0], .0125, STEEL, .0125, 10); for (const s of [-1, 1]) { b.cyl(.150, .150, .034, 0x3a3c44, s * .560, -.017, 0, { rz: Math.PI / 2, seg: 24 }); b.cyl(.116, .116, .026, 0xd2604f, s * .600, -.013, 0, { rz: Math.PI / 2, seg: 24 }); b.cyl(.022, .022, .030, STEEL, s * .632, -.015, 0, { rz: Math.PI / 2, seg: 12 }); } break;
    case 'oar': bar(b, [0, 0, -.110], [0, 0, .110], .0145, 0x8a5f3a, .0145, 9); bar(b, [0, 0, .110], [0, 0, 1.50], .0190, WOOD, .0190, 9); b.box(.130, .014, .420, 0xd9a15b, 0, -.007, 1.68, { r: .006 }); break;
  }
}
