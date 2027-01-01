// Who lives over the shops on Tallow Row: two at their supper over the clocks, and two by the stove over the cobbler's, one sewing, one reading out the paper.
import { fromShop, rng, UPS } from './layout.js';
import { HEARTH, SUPPER } from './upstairs.js';
import { randomLook } from './person.js';
import { employ } from './keep.js';

const PI = Math.PI;
export function upFolk(crowd, shops) {
  const H = crowd.habits, r = rng(8419), out = {};
  const sit = (key, as, x, z, yaw, o) => { const s = UPS.find(s => s.up.key === key), u = s.up, room = shops.find(r => r.up?.key === key && r.up.part === 'room'), w = fromShop(s, x, z + u.z), p = crowd.add({ ...randomLook(r, [as]), coat: 0, act: 'sit', height: 0.97, hat: '', y: u.y, ...o }, w[0], w[1], yaw + Math.atan2(s.nx, s.nz)); p.fixed = p.solid = true; p.shop = room; p.d = 99; return p; };
  out.ada = sit('clocks-up', 'vera', SUPPER.x - SUPPER.off, SUPPER.z, PI / 2); H.give(out.ada, s => H.supper(s));
  out.ben = sit('clocks-up', 'finn', SUPPER.x + SUPPER.off, SUPPER.z, -PI / 2); H.give(out.ben, s => H.tea(s));
  out.read = sit('cobbler-up', 'otto', ...HEARTH.read); employ(H, out.read, 'read', 90, 0.31);
  out.sew = sit('cobbler-up', 'june', ...HEARTH.sew); employ(H, out.sew, 'sew', 91, 0.31);
  return crowd.upstairs = out;
}
