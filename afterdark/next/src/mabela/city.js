// Who is about on the block: staff and customers at Bella, men talking outside shops, mechanics by the open bays, boys on walls, worshippers in the court.
import { PLOTS, COURTS, YARDS, masjid } from './plan.js';
import { rng } from '../build-rng.js';
import { collide, near } from './ground.js';
import { BELLA, STUDIO, BRILLIANT } from './lots.js';
import { keeper } from './trades.js';
export { city, SIGNALS } from './net-plan.js';
const PI = Math.PI, free = (x, z, r = .5) => near(x, z).d > .6 && collide(x, z, r).every((v, i) => Math.abs(v - [x, z][i]) < .03);
export function gather(people, shops = []) {
  const talk = (x, z, n, o) => { const r = n > 2 ? .82 : .7, who = []; for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + x; who.push({ dx: Math.sin(a) * r, dz: Math.cos(a) * r, yaw: a + PI, act: 'talk' }); } people.scene(x, z, who, { chance: .75, from: 7, to: 1, ...o }); }, at = (x, z) => [BELLA.x0 + x, BELLA.z0 + z];
  // Bella: open 8:30 to 13:30 and 16:00 to 21:30
  for (const [from, to] of [[8.5, 13.5], [16, 21.5]]) { const o = { always: 1, from, to, room: 'bella' }; people.scene(...at(7.6, 12.1), [{ yaw: PI, act: 'stand', male: 1, body: 'polo' }], o); people.scene(...at(12.0, 7.6), [{ yaw: 1.2, act: 'stand', male: 1, body: 'polo' }], { ...o, chance: .9 }); people.scene(...at(17.0, 5.4), [{ yaw: 1.4, act: 'talk' }, { dx: .1, dz: 1.1, yaw: 2.2, act: 'talk' }], { ...o, chance: .8 }); people.scene(...at(9.0, 5.4), [{ yaw: -1.2, act: 'call' }], { ...o, chance: .5 }); }
  // the Flooring Studio's one salesperson behind the desk, now and then somebody choosing; two attendants at Al Maha's pumps
  for (const [from, to] of [[8.5, 13.2], [16, 22]]) { const o = { always: 1, from, to, room: 'brilliant' }, s = (x, z) => [BRILLIANT.x0 + x, BRILLIANT.z0 + z]; people.scene(...s(12.6, 3.3), [{ yaw: 0, act: 'stand', male: 1, body: 'shirt' }], o); people.scene(...s(4.4, 6.6), [{ yaw: 3.0, act: 'talk', male: 1, body: 'polo' }, { dx: 1.0, dz: .2, yaw: -2.7, act: 'stand', male: 1, body: 'robe' }], { ...o, chance: .8 }); }
  for (const [from, to] of [[8.5, 13.5], [16, 21.5]]) { const o = { always: 1, from, to, room: 'studio' }, s = (x, z) => [STUDIO.x0 + x, STUDIO.z0 + z]; people.scene(...s(7.6, 8.45), [{ yaw: PI, act: 'stand', male: 1, body: 'polo' }], o); people.scene(...s(1.5, 5.6), [{ yaw: -1.5, act: 'talk' }, { dx: .25, dz: .95, yaw: -2, act: 'stand' }], { ...o, chance: .75 }); }
  for (const [x, z, a] of [[-346, -61, 1.2], [-353.6, -61.4, -1]]) people.scene(x, z, [{ yaw: a, act: 'stand', male: 1, body: 'shirt' }], { chance: .95, from: 0, to: 24 });
  talk(-4.9, -12.0, 2, { chance: .55, from: 9, to: 22 });
  for (const L of PLOTS) { const r = rng(L.seed + 71); if (['mixed', 'row', 'hotel', 'work', 'yard'].includes(L.kind)) for (const e of L.edges) { if (!e.cls || e.len < 9) continue; const n = Math.max(1, Math.round(e.len / 17)); for (let i = 0; i < n; i++) { const u = r.r(2, e.len - 2), v = r.r(1.0, 2.0), x = e.a[0] + (e.b[0] - e.a[0]) * u / e.len + e.n[0] * v, z = e.a[1] + (e.b[1] - e.a[1]) * u / e.len + e.n[1] * v, out = Math.atan2(e.n[0], e.n[1]); if (!free(x, z, .9)) continue; const k = r(); if (k < .5) talk(x, z, k < .14 ? 3 : 2, { chance: .6, from: 7.5, to: 23.5 }); else people.scene(x, z, [{ yaw: out + r.r(-.9, .9), act: r.pick(['call', 'text', 'stand', 'stand']), male: 1, body: L.kind === 'work' ? 'polo' : undefined }], { chance: .5, from: 7.5, to: 23.5 }); } } }
  for (const y of YARDS) { const r = rng(y.L.seed + 9); if (r() > .3) continue; const f = y.sides.find(s => s.front), u = (f.door[0] + f.door[1]) / 2, x = f.a[0] + (f.b[0] - f.a[0]) * u / f.len + f.n[0] * 1.3, z = f.a[1] + (f.b[1] - f.a[1]) * u / f.len + f.n[1] * 1.3; if (free(x, z, .9)) talk(x, z, 2, { chance: .5, from: 16, to: 23 }); }
  for (const [a, b] of [[4.6, 5.6], [11.9, 13], [15, 16], [17.4, 18.6], [18.8, 20]]) for (const [x, z, n] of [[13.4, 35.2, 3], [6.2, 29.5, 2], [21.4, 33.0, 2]].map(([e, n, k]) => [...masjid(e, n), k])) talk(x, z, n, { chance: .9, from: a, to: b });
  for (const s of shops) { const k = keeper(s); if (!k) continue; const e = s.M.elements, X = s.x0 + k[0], x = e[0] * X + e[8] * k[1] + e[12], z = e[2] * X + e[10] * k[1] + e[14], out = Math.atan2(-e[8], -e[10]); people.scene(x, z, [{ yaw: out + (k[2] || 0), act: 'stand', male: 1 }], { chance: .85, from: 7, to: 23 }); }
}
void COURTS;
