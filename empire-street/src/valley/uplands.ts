// The mountain: the lookout and Cloud Hut at the top, the rocks and the platform at the falls, the camp in
// Lantern Glade, the village green, the waymarks, and the rails, walls and bend boards along the hairpins.
// Like seaside.ts, everything is tried before it is placed and what found no room is in `missed`.

import { Builder } from '../gfx/builder';
import { house, houseGeometry, type House } from './buildings';
import { houseFar } from './buildings-far';
import * as C from './coast-kit';
import { festoon } from './details';
import { FALLS } from './falls';
import * as F from './furniture';
import { placer } from './placer';
import type { Edge } from './network';
import { river, riverAt } from './network';
import { deckAt } from './parkland';
import type { Perch } from './park';
import { low, solid } from './solids';
import type { Town } from './town';
import { GLADE, GREEN, HUT, OUTLOOK, UPLAND_DECKS } from './upland';
import * as K from './upland-kit';

export interface Graze { kind: 'deer' | 'goat' | 'rabbit'; x: number; z: number; r: number; n: number }
export interface Rail { x: number; y: number; z: number; ry: number; long: number; road: string }
export interface Uplands { perches: Perch[]; missed: string[]; fires: { x: number; y: number; z: number }[]; smoke: { x: number; y: number; z: number }[]; bell: { x: number; y: number; z: number }; herds: Graze[]; owls: { x: number; y: number; z: number; ry: number }[]; rails: Rail[]; walls: number; bends: { road: string; x: number; z: number }[] }
const TAU = Math.PI * 2;
/** The roads that climb. */
export const CLIMBS = ['hill', 'west-low', 'west-high', 'pass', 'east-high', 'east-low', 'east-mid', 'terrace', 'terrace-n', 'well'];
const INN: House = { w: 9.6, d: 6, floors: 2, roof: 'cross', ground: 'home', wall: 0xf0e0bd, trim: 0xf0e3c8, roofColor: 0x7a4f3c, accent: 0x9c4a3c, seed: 3, style: 'alp', footing: 1.2 };

export function uplandKinds(t: Pick<Town, 'flock'>) {
  const make = (f: (b: Builder) => void) => { const b = new Builder(); f(b); return b.geometry(); };
  const pair = (f: (b: Builder, lit: Builder) => void) => { const b = new Builder(), lit = new Builder(); f(b, lit); return { near: b.geometry(), lit: lit.geometry() }; };
  for (let i = 0; i < 4; i++) t.flock.kind('crag' + i, { near: make(b => K.crag(b, i)), far: make(b => K.cragFar(b, i)), nearRange: 84, farRange: 340, radius: 4 });
  for (let i = 0; i < 2; i++) t.flock.kind('guard' + i, { near: make(b => K.guard(b, i)), far: make(K.guardFar), nearRange: 46, farRange: 190, radius: 2 });
  for (let i = 0; i < 2; i++) t.flock.kind('holding' + i, { near: make(b => K.holding(b, i)), nearRange: 105, farRange: 0, radius: 2 });
  t.flock.kind('cloudhut', { ...pair(K.hut), far: make(K.hutFar), nearRange: 80, farRange: 430, radius: 5 });
  t.flock.kind('chapel', { ...pair(K.chapel), far: make(K.chapelFar), nearRange: 90, farRange: 430, radius: 7 });
  const b = new Builder(), lit = new Builder(), far = new Builder(); house(b, lit, INN); houseFar(far, INN);
  t.flock.kind('inn', { near: houseGeometry(b, INN), lit: lit.geometry(), far: far.geometry(), nearRange: 80, farRange: 430, radius: 9 });
  for (let i = 0; i < 2; i++) { t.flock.kind('fern' + i, { near: make(q => K.fern(q, i * 1.7)), nearRange: 38, farRange: 0, radius: 1, leaf: true, shadow: false }); t.flock.kind('log' + i, { near: make(q => K.fallenLog(q, i)), nearRange: 60, farRange: 0, radius: 2 }); t.flock.kind('stump' + i, { near: make(q => K.stump(q, i)), nearRange: 52, farRange: 0, radius: 1 }); }
}

export function uplands(t: Town, statics: Builder, glow: Builder): Uplands {
  const { solids, night, flock, net, terrain, rand, signs, lots } = t, missed: string[] = [], perches: Perch[] = [], { put, who, perch, local, bench, table, rail, land } = placer(t, missed, perches);
  const both = (x: number, y: number, z: number, ry: number, f: (b: Builder, lit: Builder) => void) => { statics.push(x, y, z, ry); glow.push(x, y, z, ry); f(statics, glow); statics.pop(); glow.pop(); };
  const decks = new Map(UPLAND_DECKS.map(d => [d.key, d])), fires: Uplands['fires'] = [], smoke: Uplands['smoke'] = [], herds: Graze[] = [], owls: Uplands['owls'] = [], rails: Rail[] = [], bends: Uplands['bends'] = [];
  const bed = (x: number, z: number) => terrain.landHeight(x, z);
  /** Is this spot off every path, out of the water and clear of what already stands? */
  const free = (x: number, z: number, r: number, gap = r) => { const hit = net.query(x, z); return (!hit || hit.d > gap) && riverAt(x, z).d > r + 0.4 && !deckAt(x, z, r) && !solids.near(x, z, r + 1).some(o => { const dx = x - o.x, dz = z - o.z; return Math.abs(dx * o.c - dz * o.s) < o.hw + r && Math.abs(dx * o.s + dz * o.c) < o.hd + r; }); };
  /** The nearest free spot to one asked for. */
  const near = (x: number, z: number, r: number, gap = r, reach = 4): { x: number; z: number } | undefined => { for (let d = 0; d <= reach; d += 0.4) for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + d, q = { x: x + Math.sin(a) * d, z: z + Math.cos(a) * d }; if (free(q.x, q.z, r, gap)) return q; } return undefined; };

  // ---- waymarks: a post whose arms really point where they say ----------------------------------------
  const way = (x: number, z: number, arms: { board: 'walk' | 'high'; which: number; to: [number, number] }[]) => {
    const p = near(x, z, 0.2, 0.35); if (!p) { missed.push(`waymark ${x},${z}`); return; }
    const turns = arms.map(a => { const dx = a.to[0] - p.x, dz = a.to[1] - p.z; return Math.atan2(-dz, dx); }), y = land(p.x, p.z);
    put('waymark', p.x, p.z, 0, 0.14, 0.14, b => K.waymark(b, turns), { y });
    arms.forEach((a, i) => { for (const back of [0, 1]) { const q = local(p, turns[i], 0.6, back ? 0.1 : 0.16); signs.add(a.board, a.which, q.x, y + 1.86 - i * 0.32, q.z, turns[i] + back * Math.PI, 1.08, 0.2, false); } });
  };
  const glade = { board: 'walk', which: 0 } as const, ford = { board: 'walk', which: 1 } as const, basin = { board: 'walk', which: 2 } as const, trail = { board: 'walk', which: 3 } as const, pass = { board: 'walk', which: 4 } as const, mist = { board: 'high', which: 4 } as const, cafe = { board: 'high', which: 0 } as const;
  way(-52.2, -158.6, [{ ...basin, to: [-49, -170] }, { ...pass, to: [-49, -178] }]);
  way(-43.6, -191.4, [{ ...basin, to: [-30, -205] }, { ...trail, to: [-60, -196] }, { ...glade, to: [-50, -172] }]);
  way(-3.6, -248.2, [{ ...mist, to: [10, -247.5] }, { ...glade, to: [-12, -236] }]);
  way(-43.2, -281.6, [{ ...trail, to: [-45, -268] }, { ...cafe, to: [HUT.x, HUT.z] }]);

  // ---- the summit lookout ------------------------------------------------------------------------------------
  const out = decks.get('outlook')!;
  both(out.x, out.y, out.z, out.ry, b => C.quay(b, out.hw, out.hd, out.y - Math.min(bed(out.x - out.hw, out.z + out.hd), bed(out.x + out.hw, out.z + out.hd), bed(out.x, out.z + out.hd)) + 1));
  rail(out, 'front', -out.hw + 0.1, out.hw - 0.1); rail(out, 'left', -out.hd + 0.4, out.hd - 0.1); rail(out, 'right', -out.hd + 0.4, out.hd - 0.1);
  for (const s of [-1, 1]) put('lookout telescope', out.x + s * 4.1, out.z + out.hd - 0.75, 0, 0.2, 0.2, C.telescope);
  put('relief table', out.x, out.z + 1.4, 0, 1.02, 0.5, K.reliefTable);
  for (const [u, taken] of [[-6.6, true], [-2.1, false], [2.1, false], [6.6, true]] as const) bench('lookout bench', out.x + u, out.z - 0.9, 0, taken);
  who(out.x + 5.6, out.z + out.hd - 0.55, 0.1, 'gaze', { from: 0.05 }); who(out.x + 6.3, out.z + out.hd - 0.55, -0.4, 'talk', { from: 0.05 }); who(out.x - 5.9, out.z + out.hd - 0.55, 0.15, 'gaze', { from: 0.3 }); who(out.x - 0.6, out.z + 0.55, 0, 'gaze', { from: 0.2 }); who(out.x + 0.9, out.z + 2.35, Math.PI, 'talk', { from: 0.4 });
  for (const s of [-1, 1]) { const x = out.x + s * (out.hw - 0.62), z = out.z - out.hd + 1.1; put('lookout lamp', x, z, 0, 0.14, 0.14, (b, lit) => C.pierLamp(b, lit)); night.fixture(x, out.y + 2.9, z, 0.3, 0xffcf8c, 7, 0.9); }
  put('flag', out.x - out.hw + 0.9, out.z + out.hd - 0.9, 0, 0.5, 0.5, K.flagpole); put('cairn', -69.4, -277.2, 0.4, 0.62, 0.62, K.cairn, { must: false });

  // Cloud Hut looks south over its tables and the road.
  { const s = solid(HUT.x, HUT.z, HUT.hw - 0.2, HUT.hd - 0.2, 0, true), y = land(HUT.x, HUT.z); if (solids.hits(s, 0)) missed.push('Cloud Hut'); solids.add(s); flock.add('cloudhut', HUT.x, y + 0.02, HUT.z, 0); smoke.push({ x: HUT.x - 1.7, y: y + 4.95, z: HUT.z - 0.7 });
    signs.add('high', 0, HUT.x + 1.05, y + 2.42, HUT.z + 2.62, 0, 1.9, 0.36, true); both(HUT.x + 1.05, y + 2.24, HUT.z + 2.56, 0, b => { b.box(2.1, 0.44, 0.06, 0x4e3a2e, 0, 0, 0, { r: 0.02 }); for (const s of [-0.8, 0.8]) { b.box(0.06, 0.7, 0.06, 0x3a2c22, s, -0.32, -0.06); b.box(0.05, 0.05, 0.5, 0x3a2c22, s, 0.3, -0.3); } });
    night.fixture(HUT.x - 0.85, y + 1.6, HUT.z + 2.7, 0.5, 0xffc87a, 5.5, 1); who(HUT.x - 0.85, HUT.z + 3.5, Math.PI, 'browse', { from: 0.02, deed: 'mug' }); who(HUT.x + 0.1, HUT.z + 3.9, Math.PI - 0.3, 'talk', { from: 0.3 }); }
  for (const [i, [x, z]] of ([[-54.2, -300.2], [-57.6, -301.8], [-54.6, -303.6]] as const).entries()) table('hut table', x, z, 0.4 + i, 3, [0xb8584a, 0x5f8a80, 0xe0a848][i], i !== 1, i === 1 ? 1 : 2);
  put('hut menu', HUT.x - 4.1, HUT.z + 2.9, 0.4, 0.34, 0.3, b => F.aBoard(b, 0x5f8a80), { must: false }); put('hut wood', HUT.x + 4.2, HUT.z - 0.4, Math.PI / 2, 1.3, 0.4, b => K.woodpile(b, 1), { must: false });
  // Three places to leave a car, marked with stones on a patch of gravel.
  both(-64.95, land(-64.95, -299.6), -299.6, 0, b => { b.box(11.4, 0.2, 7, 0xb3a68c, 0, -0.17, 0, { r: 0.09 }); b.box(10.2, 0.2, 8.4, 0xb3a68c, 0.2, -0.175, 0.1, { r: 0.09 }); });
  for (let i = 0; i < 4; i++) { const x = -69.6 + i * 3.1; put('bay marker', x, -302.4, 0, 0.3, 0.2, b => { b.sphere(0.3, 0xa39a88, 0, 0.1, 0, { seg: 7, rings: 5, sy: 0.7 }); b.box(0.12, 0.012, 3.6, 0xe6dcc4, 0, 0.034, 2.2); }, { must: false }); }

  // ---- the falls ---------------------------------------------------------------------------------------------------
  const stand = decks.get('falls-stand')!;
  both(stand.x, stand.y, stand.z, stand.ry, b => C.pier(b, stand.hw, stand.hd, stand.y - Math.min(...[-1, 1].map(u => { const p = local(stand, stand.ry, u * stand.hw, stand.hd); return bed(p.x, p.z); })) + 0.8));
  rail(stand, 'front', -stand.hw + 0.1, stand.hw - 0.1); rail(stand, 'left', -stand.hd + 0.5, stand.hd - 0.1); rail(stand, 'right', -stand.hd + 0.5, stand.hd - 0.1);
  { const a = local(stand, stand.ry, -1.1, stand.hd - 0.55), c = local(stand, stand.ry, 1.5, stand.hd - 0.55), d = local(stand, stand.ry, 0.2, 0.1); who(a.x, a.z, stand.ry, 'gaze', { from: 0.05 }); who(c.x, c.z, stand.ry + 0.2, 'gaze', { from: 0.35 }); bench('falls bench', d.x, d.z, stand.ry, false); }
  for (const f of FALLS) for (let i = Math.max(0, f.i0 - Math.round(3 / river.step)); i < Math.min(river.n - 1, f.i1 + 12 / river.step); i += Math.max(1, Math.round(2.9 / river.step))) for (const u of [-1, 1]) {
    // Rock on both sides of the drop and round the pool under it, lower as the gorge opens out.
    const nx = -river.tz[i], nz = river.tx[i], past = Math.max(0, (i - f.i1) * river.step), lat = u * (river.hw[i] + 1.5 + 0.7 * rand() + past * 0.09), x = river.x[i] + nx * lat, z = river.z[i] + nz * lat, y = Math.max(river.level[i] - 0.7, bed(x, z) - 2.6 - past * 0.1), over = net.query(x, z);
    if (over && over.d < 2.6 && over.y < y + 7) continue;
    flock.add('crag' + Math.floor(rand() * 4), x, y, z, Math.atan2(-u * nx, -u * nz) + (rand() - 0.5) * 0.6, 0.92 + rand() * 0.35, undefined, 0.86 + rand() * 0.4);
  }
  for (const f of FALLS) for (let i = 0; i < 15; i++) { const a = rand() * TAU, r = 2.6 + rand() * 4.5, x = f.foot.x + f.tx * 3 + Math.sin(a) * r, z = f.foot.z + f.tz * 3 + Math.cos(a) * r, q = riverAt(x, z), over = net.query(x, z); if (q.d > 0.4 || (over && over.d < 1.6 && Math.abs(over.y - q.level) < 4) || deckAt(x, z, 1)) continue; if (Math.abs((x - f.foot.x) * -f.tz + (z - f.foot.z) * f.tx) < 1.5) continue; flock.add('rock', x, q.level - 0.42, z, rand() * 6, 0.8 + rand() * 1.1); }

  // ---- Lantern Glade --------------------------------------------------------------------------------------------------
  const camp = near(-54.2, -148.4, 2.9, 2.9) ?? { x: -54.2, z: -148.4 }, cy = land(camp.x, camp.z);
  put('campfire', camp.x, camp.z, 0, 0.62, 0.62, C.fire); fires.push({ x: camp.x, y: cy, z: camp.z }); night.fixture(camp.x, cy + 0.5, camp.z, 0.9, 0xff9a4a, 7, 1);
  for (const [i, a] of [0.5, 2.1, 3.7, 5.2].entries()) { const x = camp.x + Math.sin(a) * 2, z = camp.z + Math.cos(a) * 2; if (!put('camp log', x, z, a, 0.95, 0.24, b => C.log(b, 1.9, i))) continue; for (const u of [-0.45, 0.45]) { const p = local({ x, z }, a, u, 0); if (i === 0 && u < 0) { const q = local({ x, z }, a, -1.35, -0.1); who(q.x, q.z, a + Math.PI + 0.3, 'play', { from: 0.35 }); } else if (i < 3 && u > 0) who(p.x, p.z, a + Math.PI, 'sit', { deed: i === 1 ? 'mug' : 'toast', seat: 0.42, from: 0.25 + 0.1 * i }); else perch(p.x, p.z, a + Math.PI, 'Sit by the fire', 'beach', 0.8, undefined, 0.42); } }
  for (const [i, [x, z]] of ([[-60, -151.8], [-59.4, -145.6], [-49.8, -144.8]] as const).entries()) { const ry = Math.atan2(camp.x - x, camp.z - z), p = near(x, z, 1.75, 1.5); if (!p || !put('tent', p.x, p.z, ry, 1.35, 1.35, (b, lit) => K.tent(b, lit, i), { gap: 0.1 })) { missed.push('tent ' + i); continue; } const q = local(p, ry, 0, 1); night.fixture(q.x, land(q.x, q.z) + 0.8, q.z, 0.35, 0xffc36e, 3.4, 0.7); }
  { const p = near(-43.6, -163.4, 2.5, 2.2), ry = p ? Math.atan2(GLADE.x - p.x, GLADE.z - p.z) : 0; if (!p || !put('shelter', p.x, p.z, ry, 2.1, 1.35, K.shelter, { tall: true, gap: 0.1, y: land(p.x, p.z) + 0.05 })) missed.push('shelter spot'); else { const c = local(p, ry, 1.5, 1.5); night.fixture(c.x, land(c.x, c.z) + 2, c.z, 0.3, 0xffcf8c, 5, 0.9); owls.push({ ...local(p, ry, -1.5, 0.8), y: land(p.x, p.z) + 2.82, ry }); } }
  { const p = near(-44.6, -152.4, 1.3, 1.1); if (p && put('picnic table', p.x, p.z, 0.4, 0.95, 0.85, K.picnicTable)) for (const s of [-1, 1]) for (const u of [-0.45, 0.45]) { const q = local(p, 0.4, u, s * 0.76), ry = 0.4 + (s > 0 ? Math.PI : 0); if (u * s > 0) who(q.x, q.z, ry, 'sit', { seat: 0.47, from: 0.08, child: s > 0 }); else perches.push({ x: q.x, y: land(q.x, q.z), z: q.z, ry, label: 'Sit at the table', kind: 'dining', seat: 0.47, outX: q.x - Math.sin(ry) * 0.7, outZ: q.z - Math.cos(ry) * 0.7 }); } }
  for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + 0.3, p = near(GLADE.x + Math.sin(a) * 9.6, GLADE.z + Math.cos(a) * 9.6, 0.2, 0.5, 2); if (!p) continue; put('glade lantern', p.x, p.z, a, 0.1, 0.1, (b, lit) => K.lanternPole(b, lit, [0xe8b45c, 0xd9785a, 0xf0dca8][i % 3])); const q = local(p, a, 0.42, 0); night.fixture(q.x, land(p.x, p.z) + 1.84, q.z, 0.3, 0xffc36e, 4.6, 0.85); }
  who(-46.4, -157.6, 2.2, 'dig', { child: true, from: 0.2 }); perch(-52.6, -160.8, 2.6, 'Sit on the grass', 'picnic', 0.9); perch(-48.2, -148.2, -1.2, 'Sit on the grass', 'picnic', 0.9);

  // ---- the forest floor beside the trails ---------------------------------------------------------------------------------
  for (const e of net.edges) if (e.kind === 'trail' || /forest|mist|falls|summit/.test(e.key)) for (let s = e.t0 + 2; s < e.t1 - 2; s += 1.7) {
    if (e.span && s > e.span.s0 - 1 && s < e.span.s1 + 1) continue;
    const u = rand() < 0.5 ? 1 : -1, w = u > 0 ? e.right : e.left, roll = rand(), p = net.frame(e, s, u * (w + 0.7 + rand() * 2.4)), y = terrain.ground(p.x, p.z);
    if (roll < 0.44) { if (free(p.x, p.z, 0.3, 0.45) && Math.hypot(p.x - GLADE.x, p.z - GLADE.z) > 10) flock.add('fern' + (roll < 0.22 ? 0 : 1), p.x, y - 0.02, p.z, rand() * 6, 0.6 + rand() * 0.55); }
    else if (roll < 0.5) { const ry = rand() * 6, o = solid(p.x, p.z, 1.5, 0.3, ry); if (free(p.x, p.z, 1.6, 1.8) && !solids.hits(o, 0.2)) { flock.lay('log' + (roll < 0.47 ? 0 : 1), p.x, y, p.z, ry, 1, 1, terrain.slope(p.x, p.z, Math.cos(ry), -Math.sin(ry), 1.2)); solids.add(low(o)); } }
    else if (roll < 0.58) { if (free(p.x, p.z, 0.5, 0.8)) { flock.add('stump' + (roll < 0.54 ? 0 : 1), p.x, y, p.z, rand() * 6, 0.85 + rand() * 0.4); solids.add(solid(p.x, p.z, 0.42, 0.42)); } }
    else if (roll < 0.68 && free(p.x, p.z, 0.8, 1.1)) { const k = 0.5 + rand() * 0.8; flock.add('rock', p.x, y - 0.16, p.z, rand() * 6, k); solids.add(solid(p.x, p.z, 0.75 * k, 0.6 * k)); }
  }

  // ---- the village green -----------------------------------------------------------------------------------------------------
  const { inn, chapel, lime, well } = GREEN, gy = land(GREEN.x, GREEN.z);
  const build = (name: string, kind: string, o: { x: number; z: number; hw: number; hd: number }, ry: number) => { const s = solid(o.x, o.z, o.hw, o.hd, ry, true); if (solids.hits(s, 0.05)) missed.push(name); solids.add(s); lots.push(s); flock.add(kind, o.x, land(o.x, o.z) + 0.02, o.z, ry); };
  build('inn', 'inn', inn, 0); build('chapel', 'chapel', chapel, Math.PI / 2);
  const front = inn.z + 3; both(inn.x, gy + 2.36, front + 0.16, 0, b => { b.box(3.3, 0.6, 0.08, 0x4e3a2e, 2.6, 0, 0, { r: 0.03 }); b.box(3.44, 0.06, 0.14, 0xd9ad58, 2.6, 0.62, 0); }); signs.add('high', 1, inn.x + 2.6, gy + 2.66, front + 0.215, 0, 3, 0.4, true);
  { const s = local(chapel, Math.PI / 2, 0, 3.32); both(s.x, gy + 2.62, s.z, Math.PI / 2, b => b.box(1.7, 0.34, 0.05, 0x7a4632, 0, 0, 0, { r: 0.02 })); signs.add('high', 2, s.x + 0.035, gy + 2.79, s.z, Math.PI / 2, 1.5, 0.24, true); night.fixture(s.x + 0.2, gy + 2.2, s.z - 0.9, 0.3, 0xffcf8c, 5, 0.9); }
  // Flagstones under the inn's tables and on the way to the chapel door.
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) both(inn.x - 4.5 + i * 1.12 + (k % 2) * 0.2, gy, front + 0.85 + k * 1, 0.04 * Math.sin(i * 5 + k), b => b.box(1.02, 0.09, 0.9, [0xb8ab94, 0xa89c88, 0xc4b79e, 0xaea391][(i * 3 + k * 5) % 4], 0, -0.05, 0, { r: 0.04 }));
  for (let i = 0; i < 5; i++) both(chapel.x + 5 + i * 0.95, gy, chapel.z + 0.25 * Math.sin(i * 2), 0.2 * Math.sin(i * 3), b => b.box(0.8, 0.08, 0.7, i % 2 ? 0xb8ab94 : 0xa89c88, 0, -0.045, 0, { r: 0.05 }));
  for (const [i, x] of [-3.3, 0, 3.3].entries()) table('inn table', inn.x + x, front + 2.6, 0.5 * i, 4, [0x9c4a3c, 0x3f6b55, 0x9c4a3c][i], false, [2, 3, 2][i]);
  who(inn.x - 1.5, front + 1.3, 0.3, 'sell', { from: 0.05 });
  for (const x of [-4.6, 0, 4.6]) put('light post', inn.x + x, front + 4.9, 0, 0.09, 0.09, b => { b.cyl(0.05, 0.07, 3.3, 0x54392a, 0, 0, 0, { seg: 7 }); b.sphere(0.09, 0xd9ad58, 0, 3.33, 0, { seg: 7, rings: 5 }); });
  for (const x of [-4.6, 0, 4.6]) { both(inn.x + x, gy, front, 0, (b, lit) => festoon(b, lit, 0, 3.3, 0.1, 0, 3.2, 4.9, 0.4, 0.6)); if (x < 4) both(inn.x + x, gy, front + 4.9, 0, (b, lit) => festoon(b, lit, 0, 3.2, 0, 4.6, 3.2, 0, 0.45, 0.6)); night.fixture(inn.x + x, gy + 3, front + 2.6, 0.12, 0xffcf8c, 5, 0.6); }
  flock.add('oak1', lime.x, gy - 0.1, lime.z, 1, 1.5, 0xfff2d8, 1.45); put('round bench', lime.x, lime.z, 0, 1.4, 1.4, K.roundBench); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + 0.3, x = lime.x + Math.sin(a) * 1.15, z = lime.z + Math.cos(a) * 1.15; if (i % 2) who(x, z, a, 'sit', { seat: 0.49, from: 0.1 }); else perch(x, z, a, 'Sit under the lime', 'beach', 0.85, undefined, 0.49); }
  put('village well', well.x, well.z, 0.3, 1.2, 1.2, F.well); who(well.x - 1.4, well.z + 1.9, 1.5, 'talk', { from: 0.05 }); who(well.x - 0.3, well.z + 2, -1.5, 'talk', { from: 0.05 });
  who(lime.x + 3.6, lime.z + 0.6, 1, 'volley', { child: true, from: 0.15, index: 0 }); who(lime.x + 5.2, lime.z - 0.9, 1 + Math.PI, 'talk', { child: true, from: 0.15 });
  { const p = near(172.4, -126, 1.7, 0.5); if (p && put('hives', p.x, p.z, Math.PI, 1.65, 0.5, K.hives)) { who(p.x - 0.4, p.z - 1.1, 0, 'tend', { from: 0.08 }); both(p.x, land(p.x, p.z), p.z + 0.34, Math.PI, b => b.box(1.3, 0.26, 0.04, 0x54392a, 0, 0.06, 0, { r: 0.02 })); } else missed.push('hives'); }
  { const p = near(150, -117.4, 1.5, 0.4); if (p && put('honey stall', p.x, p.z, 0.4, 1.25, 1.25, F.kiosk, { tall: true })) { const q = local(p, 0.4, 0, 1.34); signs.add('high', 3, q.x, land(p.x, p.z) + 2.72, q.z, 0.4, 1.2, 0.2, true); both(local(p, 0.4, 0, 1.3).x, land(p.x, p.z) + 2.58, local(p, 0.4, 0, 1.3).z, 0.4, b => b.box(1.36, 0.28, 0.05, 0x54392a, 0, 0, 0, { r: 0.02 })); } else missed.push('honey stall'); }
  { const p = near(158, -129, 1.3, 0.4, 3); if (p) put('inn wood', p.x, p.z, Math.PI / 2, 1.3, 0.4, b => K.woodpile(b, 2), { must: false }); }
  for (const x of [inn.x - 4.6, inn.x + 4.6]) put('inn planter', x, front + 0.5, 0, 0.62, 0.24, b => F.planterBox(b, 1.2, Math.round(x)), { must: false });

  // ---- the climbs: rails, walls, bend boards and seats with a view ----------------------------------------------------------------
  const STEP = 2.5; let walls = 0;
  const built = (x: number, z: number, r: number) => lots.some(o => Math.hypot(o.x - x, o.z - z) < Math.hypot(o.hw, o.hd) + r);
  const along = (e: Edge, s: number, u: 1 | -1, lat: number) => {
    const p = net.frame(e, s, u * lat), ry = Math.atan2(u * p.tz, -u * p.tx), a = net.frame(e, s - STEP / 2, u * lat), c = net.frame(e, s + STEP / 2, u * lat), run = (c.x - a.x) * Math.cos(ry) - (c.z - a.z) * Math.sin(ry);
    return { ...p, ry, px: run ? (c.y - a.y) / run : 0, long: Math.min(1.6, Math.abs(run) / STEP + 0.02) };
  };
  for (const key of CLIMBS) {
    const e = net.edge(key); if (!e) continue;
    const n = Math.floor((e.t1 - e.t0 - 2) / STEP), at = (i: number) => e.t0 + 1 + (i + 0.5) * STEP;
    for (const u of [1, -1] as const) {
      const w = u > 0 ? e.right : e.left, off = (s: number) => !!e.span && s > e.span.s0 - 0.6 && s < e.span.s1 + 0.6;
      const drop = [...Array(n)].map((_, i) => { const s = at(i), p = net.frame(e, s, u * (w + 0.45)); if (off(s)) return 0; for (const d of [2.6, 3.6, 4.6]) { const q = net.frame(e, s, u * (w + d)); const hit = net.query(q.x, q.z); if (hit && hit.d < 0.05 && Math.abs(hit.y - p.y) < 1.2) return 0; } return p.y - Math.min(bed(net.frame(e, s, u * (w + 3.2)).x, net.frame(e, s, u * (w + 3.2)).z), bed(net.frame(e, s, u * (w + 4.4)).x, net.frame(e, s, u * (w + 4.4)).z) + 0.5); });
      const want = drop.map((d, i) => { const p = net.frame(e, at(i), u * (w + 0.45)), other = net.query(p.x, p.z); return d > 1.5 && !!other && other.d > 0.3 && !built(p.x, p.z, 4.5); });
      // Close single gaps, and leave out runs too short to look meant.
      for (let i = 1; i < n - 1; i++) if (!want[i] && want[i - 1] && want[i + 1] && drop[i] > 0.6) want[i] = true;
      const above = [...Array(n)].map((_, i) => { const s = at(i), q = net.frame(e, s, u * (w + 3.8)); return off(s) ? 0 : bed(q.x, q.z) - net.frame(e, s, u * (w + 1.5)).y; }), hold = above.map(d => d > 1.7);
      for (let i = 1; i < n - 1; i++) if (!hold[i] && above[i] > 0.9 && (hold[i - 1] && (hold[i + 1] || hold[i + 2]))) hold[i] = true;
      for (let i = 0; i < n;) { if (!hold[i]) { i++; continue; } let j = i; while (j < n && hold[j]) j++; if (j - i < 4) hold.fill(false, i, j); i = j; }
      let best = { i: -1, d: 0 };
      for (let i = 0; i < n;) { if (!want[i]) { i++; continue; } let j = i; while (j < n && want[j]) j++; if (j - i < 3) want.fill(false, i, j); else if (j - i > 7) for (let k = i + 3; k < j - 3; k++) if (drop[k] > best.d) best = { i: k, d: drop[k] }; i = j; }
      for (let i = 0; i < n; i++) {
        if (want[i]) {
          const back = best.d > 3 && Math.abs(i - best.i) <= 1, q = along(e, at(i), u, w + (back ? 1.72 : 0.45)), o = solid(q.x, q.z, STEP / 2 * q.long, 0.13, q.ry);
          if (solids.hits(o, -0.05) && solids.near(q.x, q.z, 1.5).some(k => !rails.some(r => Math.hypot(r.x - k.x, r.z - k.z) < 0.01))) continue;
          flock.lay('guard' + (i % 2), q.x, q.y - 0.03, q.z, q.ry, q.long, 1, q.px); solids.add(low(o)); rails.push({ x: q.x, y: q.y, z: q.z, ry: q.ry, long: q.long, road: key });
          if (back && i === best.i) { const p = net.frame(e, at(i), u * (w + 0.42)); if (Math.abs(q.px) < 0.16) bench('viewpoint', p.x, p.z, q.ry + Math.PI, false); }
          continue;
        }
        // Uphill, a cutting is held back with stone.
        if (!hold[i]) continue;
        const p = along(e, at(i), u, w + 1.5), top = above[i]; if (built(p.x, p.z, 4.5)) continue;
        const o = solid(p.x, p.z, STEP / 2 * p.long, 0.26, p.ry), other = net.query(p.x, p.z); if (!other || other.d < 0.9 || solids.hits(o, -0.08)) continue;
        flock.lay('holding' + (i % 2), p.x, p.y - 0.12, p.z, p.ry, p.long, Math.min(1.5, 0.75 + top * 0.16), p.px); solids.add(low(o)); walls++;
      }
    }
    // A pair of boards at every sharp bend, one for each way.
    const head = (s: number) => { const p = net.frame(e, s); return Math.atan2(p.tx, p.tz); }, bend = (s: number) => { const d = head(Math.min(e.t1, s + 7)) - head(Math.max(e.t0, s - 7)); return Math.atan2(Math.sin(d), Math.cos(d)); };
    for (let s = e.t0 + 10; s < e.t1 - 10; s += 1) {
      const d = Math.abs(bend(s)); if (d < 0.95 || Math.abs(bend(s - 1)) > d || Math.abs(bend(s + 1)) > d || bends.some(b => Math.hypot(b.x - net.frame(e, s).x, b.z - net.frame(e, s).z) < 9)) continue;
      const c = net.frame(e, s); bends.push({ road: key, x: c.x, z: c.z });
      // Heading grows to the left (from +z towards +x), so a bend with a growing heading turns left.
      const left = bend(s) > 0, side: 1 | -1 = left ? 1 : -1, w = side > 0 ? e.right : e.left;
      for (const dir of [1, -1] as const) for (const more of [2, 3.4, 0.8]) { const from = net.frame(e, Math.max(e.t0, Math.min(e.t1, s - dir * 15)), -dir * 1.9), p = net.frame(e, s + dir * more, side * (w + 1.02)); if (!free(p.x, p.z, 0.35, 0.5)) continue; put('bend board', p.x, p.z, Math.atan2(from.x - p.x, from.z - p.z), 0.6, 0.08, b => K.bendBoard(b, (left ? -1 : 1) * dir as 1 | -1), { must: false, y: p.y - 0.05, gap: 0.02 }); break; }
    }
  }

  // ---- bare rock where the mountain is steepest, thickest in the gorge -------------------------------------------------
  for (let gx = -290; gx < 316; gx += 5.2) for (let gz = -334; gz < -96; gz += 5.2) {
    const x = gx + rand() * 4, z = gz + rand() * 4, sx = terrain.slope(x, z, 1, 0, 2), sz = terrain.slope(x, z, 0, 1, 2), steep = Math.hypot(sx, sz), gorge = Math.hypot(x - 18, z + 272) < 46;
    if (steep < (gorge ? 0.62 : 0.74) || rand() > (gorge ? 0.85 : 0.42)) continue;
    const size = (gorge ? 1.15 : 0.85) + rand() * 0.75, r = 2.1 * size; if (!free(x, z, r * 0.8, r + 0.9)) continue;
    const ry = Math.atan2(-sx, -sz) + (rand() - 0.5) * 0.7; flock.add('crag' + Math.floor(rand() * 4), x, terrain.ground(x, z) - 1.5 * size, z, ry, size, undefined, 0.8 + rand() * 0.5); solids.add(solid(x, z, 1.5 * size, 0.8 * size, ry, true));
    if (rand() < 0.6) { const a = ry + (rand() - 0.5) * 2, k = 0.6 + rand() * 0.8, px = x + Math.sin(a) * r * 1.3, pz = z + Math.cos(a) * r * 1.3; if (free(px, pz, 0.6, 1.6)) flock.add('rock', px, terrain.ground(px, pz) - 0.2, pz, rand() * 6, k); }
  }

  // ---- where the animals live ---------------------------------------------------------------------------------------------------
  const herd = (kind: Graze['kind'], x: number, z: number, r: number, n: number) => { const p = near(x, z, 1.2, 2.4, 9); if (p) herds.push({ kind, ...p, r, n }); };
  herd('deer', -24, -176, 5, 3); herd('deer', -78, -178, 5, 2); herd('deer', 34, -238, 5, 2); herd('rabbit', -58, -158, 4, 3); herd('rabbit', -30, -160, 4, 2); herd('rabbit', 160, -113, 4, 2); herd('goat', 184, -124, 6, 4); herd('goat', 136, -126, 5, 3); herd('goat', -72, -272, 4, 3);
  { const p = near(184, -124, 1, 2.4, 9); if (p) { const q = near(p.x + 2.5, p.z + 1, 1, 2, 5); if (q) put('hayrack', q.x, q.z, 0.6, 0.85, 0.35, K.hayrack, { must: false }); } }
  const bell = local(chapel, Math.PI / 2, 0, 2.3);
  return { perches, missed, fires, smoke, bell: { ...bell, y: gy + 6.7 }, herds, owls, rails, walls, bends };
}
