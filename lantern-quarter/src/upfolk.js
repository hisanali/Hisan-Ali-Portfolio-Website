// Who lives over the shops on Tallow Row: two at their supper over the clocks, and two by the stove over the cobbler's, one sewing, one reading out the paper;
// a painter and a sitter over the paper shop, a game of draughts over the bakery, and the evening's pressing over the tailor's.
import * as THREE from '../vendor/three.module.js';
import { fromShop, rng, UPS } from './layout.js';
import { DRAUGHTS, EASEL, HEARTH, IRONING, SUPPER } from './upstairs.js';
import { newCoat, randomLook } from './person.js';
import { BOARD, draughts, paint, press } from './lofts.js';
import { hanger } from './wardrobe.js';
import { employ } from './keep.js';

const PI = Math.PI;
export function upFolk(crowd, shops) {
  const H = crowd.habits, r = rng(8419), out = {};
  const sit = (key, as, x, z, yaw, o) => { const s = UPS.find(s => s.up.key === key), u = s.up, room = shops.find(r => r.up?.key === key && r.up.part === 'room'), w = fromShop(s, x, z + u.z), p = crowd.add({ ...randomLook(r, [as]), coat: 0, act: 'sit', height: 0.97, hat: '', y: u.y, ...o }, w[0], w[1], yaw + Math.atan2(s.nx, s.nz)); p.fixed = p.solid = true; p.shop = room; p.d = 99; return p; };
  out.ada = sit('clocks-up', 'vera', SUPPER.x - SUPPER.off, SUPPER.z, PI / 2); H.give(out.ada, s => H.supper(s));
  out.ben = sit('clocks-up', 'finn', SUPPER.x + SUPPER.off, SUPPER.z, -PI / 2); H.give(out.ben, s => H.tea(s));
  out.read = sit('cobbler-up', 'otto', ...HEARTH.read); employ(H, out.read, 'read', 90, 0.31);
  out.sew = sit('cobbler-up', 'june', ...HEARTH.sew); employ(H, out.sew, 'sew', 91, 0.31);
  const stand = (key, as, x, z, yaw, o) => { const p = sit(key, as, x, z, yaw, { act: 'listen', ...o }); return p; };
  out.sitter = sit('paper-up', 'bram', ...EASEL.sit); H.give(out.sitter, s => H.pipe(s));
  out.painter = stand('paper-up', 'iris', ...EASEL.at, { apron: 0x8a8470 }); H.give(out.painter, s => paint(H, s, out.sitter, { bald: true, hair: 0x5a4030, coat: 0x2e2a28, shirt: 0x5e5238 }));
  const G = { turn: 0 }, D = DRAUGHTS; out.white = sit('bakery-up', 'hugo', D.x - BOARD.off, D.z, PI / 2); out.black = sit('bakery-up', 'tess', D.x + BOARD.off, D.z, -PI / 2); H.give(out.white, s => draughts(H, s, G, 0, out.black)); H.give(out.black, s => draughts(H, s, G, 1, out.white));
  out.press = stand('tailor-up', 'lena', ...IRONING.at, { apron: 0x5a5448 }); H.give(out.press, s => press(H, s));
  out.eat = sit('tailor-up', 'milo', ...IRONING.eat); H.give(out.eat, s => H.bread(s));
  return crowd.upstairs = out;
}
/** Finished coats on the tailor's rail, each on a hanger hooked over it. */
export function newCoats(shops, mats) {
  const room = shops.find(r => r.up?.key === 'tailor-up' && r.up.part === 'room'), R = IRONING.rail, DYE = [0x4a6080, 0x8a6244, 0x66745c, 0x9a4a48, 0x8a8a90], G = new THREE.Group();
  DYE.forEach((c, i) => { const g = newCoat(c), n = g.geometry.neck; g.add(hanger(n, mats, [0x2a2c30, 0x3c3026, 0x2c302a, 0x2a2426, 0x34343a][i])); g.position.set(R.x, R.y + 0.0155, R.z0 + 0.30 + i * 0.245); g.rotation.y = 0.05 * Math.sin(i * 2.3); G.add(g); });
  room.g.add(G); return G;
}
