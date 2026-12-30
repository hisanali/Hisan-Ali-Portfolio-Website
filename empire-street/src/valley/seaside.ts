// The coast: what stands on the beach, the pier, the lookout, the marina and the breakwater, and who is
// there. Like park.ts, everything is tried before it is placed and what found no room is in `missed`.

import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import * as F from './furniture';
import * as K from './coast-kit';
import * as P from './park-kit';
import { festoon } from './details';
import { deckY } from './deck';
import { BERTHS, CAFE, COAST_DECKS, FINGERS, FLOAT, LIGHT, LOOKOUT, MOLE, PIER, QUAY, SPINES } from './coast';
import { deckAt } from './parkland';
import { riverAt } from './network';
import { SEA_LEVEL } from './plan';
import { placer } from './placer';
import { solid } from './solids';
import { VOLLEY } from './motion';
import { coastZ } from './terrain';
import type { Perch } from './park';
import type { Town } from './town';

export interface Seaside { perches: Perch[]; missed: string[]; court: { x: number; y: number; z: number }; fires: { x: number; y: number; z: number }[]; gulls: { x: number; y: number; z: number; ry: number }[]; crabs: { x: number; z: number }[]; sets: number }
const TAU = Math.PI * 2;

export function coastKinds(t: Pick<Town, 'flock'>) {
  const make = (f: (b: Builder) => void) => { const b = new Builder(); f(b); return b.geometry(); };
  const pair = (f: (b: Builder, lit: Builder) => void) => { const b = new Builder(), lit = new Builder(); f(b, lit); return { near: b.geometry(), lit: lit.geometry() }; };
  const tower = (b: Builder) => { for (let i = 0; i < 6; i++) b.cyl(1.9 - 0.116 * (i + 1), 1.9 - 0.116 * i, 1.55, i % 2 ? 0xc25745 : 0xf3e8d0, 0, 0.5 + i * 1.55, 0, { seg: 10 }); b.cyl(1.95, 1.4, 0.5, 0x35494a, 0, 9.8, 0, { seg: 10 }); b.cyl(0.9, 0.95, 1.8, 0xf0d79c, 0, 10.3, 0, { seg: 8 }); b.cone(1.25, 1.5, 0xa8473a, 0, 12.05, 0, { seg: 8 }); };
  const lantern = (b: Builder) => { for (let i = 0; i < 8; i++) b.cyl(0.1, 0.1, 2.9, 0xefe6d2, Math.sin((i + 0.5) * TAU / 8) * 3.1, 0, Math.cos((i + 0.5) * TAU / 8) * 3.1, { seg: 4 }); b.cyl(1.05, 3.65, 1.5, 0xa5b9ac, 0, 3.05, 0, { seg: 8 }); b.cyl(0.8, 0.9, 0.8, 0xe9d6a4, 0, 4.5, 0, { seg: 8 }); b.cone(1.1, 1.35, 0x3f7d84, 0, 5.3, 0, { seg: 8 }); };
  t.flock.kind('lighthouse', { ...pair(K.lighthouse), far: make(tower), nearRange: 110, farRange: 700, radius: 8 });
  t.flock.kind('pavilion', { ...pair(K.pavilion), far: make(lantern), nearRange: 84, farRange: 420, radius: 6 });
  for (let i = 0; i < 5; i++) t.flock.kind('parasol' + i, { near: make(b => K.parasol(b, i)), nearRange: 95, farRange: 0, radius: 2 });
  for (let i = 0; i < 5; i++) t.flock.kind('lounger' + i, { near: make(b => K.lounger(b, i)), nearRange: 62, farRange: 0, radius: 1.5 });
  for (let i = 0; i < 6; i++) t.flock.kind('hut' + i, { ...pair((b, lit) => K.hut(b, lit, i)), nearRange: 130, farRange: 0, radius: 3 });
  for (let i = 0; i < 2; i++) t.flock.kind('dune' + i, { near: make(b => K.duneGrass(b, i * 1.9 + 1)), nearRange: 48, farRange: 0, radius: 1, leaf: true, shadow: false });
}

export function seaside(t: Town, statics: Builder, glow: Builder): Seaside {
  const { solids, night, flock, net, terrain, rand } = t, missed: string[] = [], perches: Perch[] = [], place = placer(t, missed, perches), { put, who, perch, bench, table, rail, land, local } = place;
  const decks = new Map(COAST_DECKS.map(d => [d.key, d])), fires: Seaside['fires'] = [], gulls: Seaside['gulls'] = [], crabs: Seaside['crabs'] = [];
  const both = (x: number, y: number, z: number, ry: number, f: (b: Builder, lit: Builder) => void) => { statics.push(x, y, z, ry); glow.push(x, y, z, ry); f(statics, glow); statics.pop(); glow.pop(); };
  /** The sand `d` metres above the waterline. */
  const sand = (x: number, d: number) => coastZ(x) - d;
  const bed = (x: number, z: number) => terrain.landHeight(x, z);

  // ---- floors --------------------------------------------------------------------------------------
  for (const d of COAST_DECKS) {
    const deep = d.y - Math.min(bed(d.x, d.z), ...[-1, 1].flatMap(u => [-1, 1].map(v => { const p = local(d, d.ry, u * d.hw, v * d.hd); return bed(p.x, p.z); }))) + 0.5;
    if (d.key === 'pier') {
      // In lengths, each with piles that suit the depth there.
      for (let i = 0; i < 6; i++) { const l = d.hd / 6, z = d.z - d.hd + l * (2 * i + 1); both(d.x, d.y, z, 0, b => K.pier(b, d.hw, l, d.y - bed(d.x, z + l) + 0.6)); }
    } else if (d.kind === 'pier') both(d.x, d.y, d.z, d.ry, b => K.pier(b, d.hw, d.hd, deep));
    else if (d.kind === 'steps') both(d.x, d.y, d.z, d.ry, b => K.steps(b, d.hw, d.hd, d.fall));
    else if (d.kind === 'quay') both(d.x, d.y, d.z, d.ry, b => K.quay(b, d.hw, d.hd, deep));
    else if (d.kind === 'gangway') both(d.x, d.y, d.z, d.ry, b => K.gangway(b, d.hw, d.hd, d.fall));
    else if (d.kind === 'pontoon' || d.kind === 'finger') both(d.x, d.y, d.z, d.ry, b => { K.pontoon(b, d.hw, d.hd, deep); if (d.kind === 'finger') for (const s of [-1, 1]) for (const v of [-1.9, 1.9]) K.cleat(b, s * 0.42, v); });
    else if (d.kind === 'raft') both(d.x, d.y, d.z, d.ry, b => K.raft(b));
    else if (d.kind === 'mole') both(d.x, d.y - (d.round ? 0.012 : 0), d.z, d.ry, b => d.round ? K.moleJoint(b, d.hw, deep) : K.mole(b, d.hw, d.hd, deep));
  }

  // ---- the long pier --------------------------------------------------------------------------------
  const pier = decks.get('pier')!, head = decks.get('pier-head')!, gap = 207 - pier.z;
  // Turned to the right-hand edge, a rail runs from south to north; to the left, from north to south.
  for (const [a, c] of [[-pier.hd + 1, gap - 1.6], [gap + 1.6, pier.hd]]) { rail(pier, 'left', a, c); rail(pier, 'right', -c, -a); }
  rail(head, 'front', -6.9, 6.9); rail(head, 'left', -4.9, 4.9); rail(head, 'right', -4.9, 4.9);
  { const back = { ...head, ry: Math.PI, c: -1, s: 0 }; rail(back, 'front', 2.3, 6.9); rail(back, 'front', -6.9, -2.3); }
  flock.add('pavilion', head.x, head.y, head.z, 0); for (let i = 0; i < 8; i++) { const a = (i + 0.5) * TAU / 8; solids.add(solid(head.x + Math.sin(a) * 3.1, head.z + Math.cos(a) * 3.1, 0.11, 0.11)); }
  night.fixture(head.x, head.y + 5, head.z, 0.9, 0xffc877, 9, 1);
  for (let i = 0; i < 6; i++) { const z = 200 + i * 9, s = i % 2 ? 1 : -1; put('pier lamp', PIER.x + s * 1.78, z, 0, 0.12, 0.12, K.pierLamp); night.fixture(PIER.x + s * 1.78, PIER.y + 2.9, z, 0.3, 0xffcf8c, 6.5, 0.9); }
  for (let i = 0; i < 4; i++) { const z = 214 + i * 9, s = i % 2 ? 1 : -1; bench('pier bench', PIER.x + s * 1.62, z, -s * Math.PI / 2, i % 2 === 0); }
  for (const s of [-1, 1]) { put('pier telescope', head.x + s * 5.9, head.z + 3.6, 0, 0.2, 0.2, K.telescope); bench('pavilion bench', head.x + s * 1.1, head.z - 0.1, s < 0 ? Math.PI : 0, s > 0); }
  who(head.x - 3.4, head.z + 4.2, 0, 'gaze', { from: 0.3 }); who(head.x + 0.9, head.z + 4.2, 0, 'talk', { from: 0.35 }); who(head.x - 0.1, head.z + 4.3, 0.5, 'gaze', { from: 0.35 });
  put('pier life ring', PIER.x - 1.78, 197, Math.PI / 2, 0.3, 0.12, K.lifeRing);
  // Anglers sit on crates along the west side of the head, rods over the rail.
  for (const [z, from] of [[-3, 0.1], [0.4, 0.3], [2.6, 0.55]]) { const x = head.x - head.hw + 0.95; put('angler', x, head.z + z, -Math.PI / 2, 0.3, 0.3, b => { b.box(0.5, 0.42, 0.42, 0x8a6a48, 0, 0, -0.02, { r: 0.02 }); b.cyl(0.14, 0.11, 0.26, 0x7f9a8c, 0.52, 0, 0.1, { seg: 8 }); }); who(x, head.z + z, -Math.PI / 2, 'sit', { seat: 0.42, from, rod: SEA_LEVEL - head.y }); }
  who(PIER.x - 0.7, 199, 0, 'stroll', { reach: 42, from: 0.05 }); who(PIER.x + 0.6, 240, Math.PI, 'stroll', { reach: 36, from: 0.4 }); who(PIER.x + 1.05, 240, Math.PI, 'stroll', { reach: 36, from: 0.4 });
  sign('The Long Pier', 1, PIER.x, 195.6, PIER.y);
  /** An arch of two posts with the painted name between them, read from the land and from the sea. */
  function sign(_: string, which: number, x: number, z: number, y: number, w = 4.3) {
    both(x, y, z, 0, (b, lit) => { for (const s of [-1, 1]) { b.box(0.16, 3.0, 0.16, 0xefe6d2, s * (w / 2 - 0.05), 0, 0, { r: 0.02 }); b.sphere(0.13, 0xe0a848, s * (w / 2 - 0.05), 3.1, 0, { seg: 8, rings: 5 }); } b.box(w, 0.6, 0.1, 0x3f7d84, 0, 2.42, 0, { r: 0.03 }); b.box(w + 0.1, 0.07, 0.16, 0xefe6d2, 0, 3.0, 0); b.box(w + 0.1, 0.07, 0.16, 0xefe6d2, 0, 2.38, 0); festoon(b, lit, -w / 2, 2.38, 0.1, w / 2, 2.38, 0.1, 0.22, 0.42); });
    for (const r of [0, Math.PI]) t.signs.add('coast', which, x, y + 2.72, z + (r ? -0.056 : 0.056), r, w - 0.5, 0.5, true);
    for (const s of [-1, 1]) solids.add(solid(x + s * (w / 2 - 0.05), z, 0.1, 0.1));
  }

  // ---- the beach ------------------------------------------------------------------------------------
  const walk = net.edges.find(e => e.name === 'Beach Walk')!;
  for (const [s0, look, n] of [[25, 0, 6], [51, 3, 5]]) for (let i = 0; i < n; i++) {
    const p = net.frame(walk, s0 + i * 2.75, -(walk.hw + 3)), ry = Math.atan2(-p.tz, p.tx), s = solid(p.x, p.z, 1.15, 1.6, ry), out = local(p, ry, 0, 0.35); s.x = out.x; s.z = out.z;
    if (solids.hits(s, 0.05)) { missed.push('beach hut'); continue; }
    flock.add('hut' + (i + look) % 6, p.x, net.frame(walk, s0 + i * 2.75, 0).y - 0.18, p.z, ry); solids.add({ ...s, tall: true });
  }
  const guard = { x: -148, z: sand(-148, 8.5) }; put('lifeguard tower', guard.x, guard.z, 0, 1.2, 1.6, K.guardTower, { tall: true }); who(guard.x, guard.z + 1.0, 0, 'gaze', { deed: 'lookout', y: land(guard.x, guard.z) + 2.22, raised: true, from: 0 });
  const court = { x: -177, z: sand(-177, 15) }, courtY = land(court.x, court.z); put('volleyball net', court.x, court.z, 0, 4.3, 0.12, K.net); solids.add(solid(court.x, court.z, 4.3, 0.12)); VOLLEY.forEach(([x, z], i) => who(court.x + x, court.z + z, 0, 'volley', { index: i, from: 0.02 }));
  put('surf rack', -200, sand(-200, 17), 0.25, 1.7, 0.6, K.surfRack); for (const r of [0, Math.PI]) { const o = local({ x: -200, z: sand(-200, 17) }, 0.25 + r, 0, 0.036); t.signs.add('coast', 3, o.x, land(-200, sand(-200, 17)) + 1.93, o.z, 0.25 + r, 1.3, 0.34, true); } put('surf board', -204, sand(-204, 13), 0.6, 0.9, 0.3, b => { for (let i = 0; i < 2; i++) { b.sphere(0.5, [0x7fb0ae, 0xe0a848][i], -0.5 + i * 0.75, 0.06, 0, { seg: 9, rings: 8, sx: 0.46, sy: 0.12, sz: 2.1 }); b.box(0.035, 0.02, 1.8, 0xf3e8cf, -0.5 + i * 0.75, 0.115, 0); } });
  who(-200.6, sand(-200, 15.4), 0.4, 'talk', { from: 0.2 }); who(-199.7, sand(-200, 15.2), -0.6, 'talk', { from: 0.2 });
  for (const s of [34, 74]) { const p = net.frame(walk, s, walk.hw + 1.2); put('beach shower', p.x, p.z, 0, 0.78, 0.78, K.shower, { must: false }); }
  { const p = net.frame(walk, 49.4, walk.hw + 1.9); put('ice cream cart', p.x, p.z, 0, 0.9, 0.5, P.iceCart); who(p.x + 0.1, p.z - 0.85, 0, 'sell', { from: 0 }); }
  for (const [x, d] of [[-166, 3.2], [-141, 3.6], [-104, 3.4], [-74, 3.8]]) { put('sandcastle', x, sand(x, d), x, 0.6, 0.6, P.sandcastle); who(x + 0.95, sand(x, d) + 0.1, -Math.PI / 2, 'dig', { child: true, from: 0.1 }); who(x - 0.9, sand(x, d) - 0.35, 1.1, 'dig', { child: true, from: 0.35 }); }
  let sets = 0;
  // Parasols in loose rows, always with a clear way down to the water.
  for (const [row, d] of [[0, 8.2], [1, 12.6], [2, 17]] as const) for (let x = -222 + row * 2.1; x < -46; x += 6.6) {
    const px = x + (rand() - 0.5) * 2.6, pz = sand(px, d + (rand() - 0.5) * 1.8), tilt = (rand() - 0.5) * 0.4, roll = rand(), look = Math.floor(rand() * 5), g = land(px, pz);
    if (roll > [0.82, 0.62, 0.42][row] || Math.abs(px - PIER.x) < 9 || Math.abs(px - court.x) < 7.5 && Math.abs(pz - court.z) < 7 || Math.abs(px - guard.x) < 3.4 || px < -206 && row > 0) continue;
    if (solids.hits(solid(px, pz, 1.7, 1.3, tilt), 0.4) || (net.query(px, pz)?.d ?? 9) < 2.4 || deckAt(px, pz, 2.5)) continue;
    flock.add('parasol' + look, px, g, pz, rand() * TAU, 1); solids.add(solid(px, pz, 0.06, 0.06)); sets++;
    for (const s of [-1, 1]) {
      const p = local({ x: px, z: pz }, tilt, s * 0.95, 0.25), y = land(p.x, p.z);
      if (roll < 0.36) { flock.add('lounger' + (look + (s > 0 ? 1 : 0)) % 5, p.x, y, p.z, tilt); solids.add(solid(p.x, p.z, 0.32, 0.85, tilt)); if (rand() < 0.5) who(p.x, p.z, tilt, 'sit', { seat: 0.39, recline: true, from: rand() }); else perch(p.x, p.z, tilt, 'Lie back', 'beach', 1.25, undefined, 0.39, true); }
      else { t.clutter.put(p.x, y, p.z, tilt, b => K.towel(b, look + s + 1)); if (rand() < 0.62) who(p.x, p.z + 0.25, tilt, 'sun', { from: rand() * 0.8 }); else perch(p.x, p.z + 0.2, tilt, 'Sit in the sun', 'picnic', 1.2); }
    }
  }
  for (const [x, d, doing, from] of [[-190, -8, 'bathe', 0.1], [-160, -10, 'float', 0.2], [-161.4, -10.6, 'float', 0.2], [-139, -9, 'bathe', 0.3], [-107, -11, 'bathe', 0.15], [-86, -9, 'float', 0.35], [-70, -12, 'bathe', 0.45], [-152, -15, 'bathe', 0.5]] as const) t.places.push({ x, z: sand(x, d), y: SEA_LEVEL - 0.78, ry: Math.PI, doing, from });
  for (const x of [-183, -136, -84, -58]) gulls.push({ x, z: sand(x, 2.6), y: land(x, sand(x, 2.6)), ry: x });
  for (let i = 0; i < 9; i++) crabs.push({ x: -214 + i * 18, z: sand(-214 + i * 18, 2.4) });
  for (let i = 0; i < 26; i++) { const x = -216 + i * 6.6, d = 2 + (i * 7 % 5) * 0.7; if (terrain.depth(x, sand(x, d)) !== -1) put('shells', x, sand(x, d), i, 0, 0, b => K.shells(b, i)); }
  // Dune grass where the sand meets the green, and along the river's mouth.
  for (let i = 0; i < 260; i++) { const x = -226 + rand() * 330, d = 21 + rand() * 12, z = sand(x, d), h = net.query(x, z); if ((h && h.d < 1) || riverAt(x, z).d < 1 || terrain.depth(x, z) > -0.3 || solids.hits(solid(x, z, 0.3, 0.3), 0.3) || COAST_DECKS.some(o => Math.abs(o.x - x) < Math.max(o.hw, o.hd) + 1 && Math.abs(o.z - z) < Math.max(o.hw, o.hd) + 1)) continue; flock.add('dune' + i % 2, x, terrain.landHeight(x, z), z, rand() * 6, 0.9 + rand() * 0.7); }

  // ---- Driftwood Café ---------------------------------------------------------------------------------
  const cafe = decks.get('beach-cafe')!; rail(cafe, 'front', -5.3, 5.3); rail(cafe, 'left', -3.9, 3.9); rail(cafe, 'right', -3.9, 3.9);
  put('café kiosk', cafe.x - 3.4, cafe.z - 1.9, Math.PI / 2 - 0.35, 1.2, 1.2, F.kiosk, { tall: true, y: cafe.y }); who(cafe.x - 1.4, cafe.z - 2.3, -Math.PI / 2, 'browse', { from: 0.25, deed: 'sip' });
  for (const [i, [u, v]] of [[-3.3, 2.1], [0, 2.1], [3.3, 2.1], [2.6, -1.4]].entries()) table('café table', cafe.x + u, cafe.z + v, i * 0.7, 3, K.STRIPE[i], i % 2 === 0, [2, 1, 2, 0][i]);
  both(cafe.x, cafe.y, cafe.z, 0, (b, lit) => P.deckLights(b, lit, cafe.hw - 0.2, cafe.hd - 0.12)); for (const u of [-3.6, 0, 3.6]) night.fixture(cafe.x + u, cafe.y + 2.5, cafe.z + cafe.hd - 0.2, 0.2, 0xffc877, 3.4, 0.7);
  t.clutter.put(cafe.x - 0.2, cafe.y, cafe.z - 3.4, Math.PI, (b, lit) => { P.board(b, lit); }); solids.add(solid(cafe.x - 0.2, cafe.z - 3.4, 0.95, 0.15)); t.signs.add('coast', 0, cafe.x - 0.2, cafe.y + 1.35, cafe.z - 3.45, Math.PI, 1.6, 0.5, true);

  // ---- the lookout -------------------------------------------------------------------------------------
  const look = decks.get('lookout')!; rail(look, 'front', -8.9, -7.1); rail(look, 'front', -3.9, 8.9); rail(look, 'left', -3.4, 5.5); rail(look, 'right', -5.5, 3.4);
  for (const u of [-1.5, 6.6]) put('lookout telescope', look.x + u, look.z + look.hd - 0.75, 0, 0.2, 0.2, K.telescope); for (const u of [1.2, 4]) bench('lookout bench', look.x + u, look.z + look.hd - 1.5, 0, u > 2);
  put('lookout kiosk', look.x + 6.6, look.z - 2.4, -0.5, 1.2, 1.2, F.kiosk, { tall: true, y: look.y }); for (const [i, u] of [-6.4, -2.9, 0.8].entries()) table('lookout table', look.x + u, look.z - 1.5 + (i % 2) * 0.8, i, i === 1 ? 2 : 3, K.STRIPE[(i + 2) % 5], true, [2, 1, 1][i]);
  who(look.x - 1.5, look.z + look.hd - 1.45, 0, 'gaze', { from: 0.4 }); for (const u of [-8.3, 8.3]) { put('lookout lamp', look.x + u, look.z + look.hd - 0.7, 0, 0.12, 0.12, K.pierLamp); night.fixture(look.x + u, look.y + 2.9, look.z + look.hd - 0.7, 0.3, 0xffcf8c, 6.5, 0.9); }
  put('lookout planter', look.x - 4.6, look.z - look.hd + 0.6, Math.PI, 1, 0.3, b => F.planterBox(b, 1.8, 3)); put('lookout planter', look.x + 2.2, look.z - look.hd + 0.6, Math.PI, 1, 0.3, b => F.planterBox(b, 1.8, 5));

  // ---- the marina ----------------------------------------------------------------------------------------
  const q = decks.get('quay')!; sign('Lantern Marina', 2, q.x, q.z - q.hd + 0.7, q.y, 5);
  for (let u = -22; u <= 22; u += 4) if (!SPINES.some(x => Math.abs(q.x + u - x) < 1.8)) put('bollard', q.x + u, q.z + q.hd - 0.42, 0, 0.12, 0.12, F.bollard);
  for (let i = 0; i < 6; i++) { const x = q.x - 21.5 + i * 8.6, z = q.z + q.hd - 1.5; put('quay lamp', x, z, 0, 0.12, 0.12, K.pierLamp); night.fixture(x, q.y + 2.9, z, 0.3, 0xffcf8c, 6.5, 0.95); }
  for (const [i, u] of [-17.2, -8.6, 0, 8.8, 17.4].entries()) bench('quay bench', q.x + u, q.z + q.hd - 1.9, 0, i % 2 === 0);
  put('quay stall', q.x - 19, q.z - 4.6, 0, 1.25, 0.85, (b, lit) => F.stall(b, lit, K.STRIPE[1], 1)); who(q.x - 19, q.z - 5.42, 0, 'sell', { from: 0 }); who(q.x - 18.4, q.z - 3.45, Math.PI, 'browse', { from: 0.3 });
  put('oyster stall', q.x - 14.6, q.z - 4.9, 0.12, 1.25, 0.85, (b, lit) => F.stall(b, lit, K.STRIPE[4], 3)); who(q.x - 14.7, q.z - 5.73, 0.12, 'sell', { from: 0 });
  put('marina kiosk', q.x + 9.5, q.z - 4.8, -0.2, 1.2, 1.2, F.kiosk, { tall: true, y: q.y }); for (const [i, [u, v]] of [[13, -5], [16.4, -3.6], [13.6, -1.4], [6, -2.4], [20, -5.6]].entries()) table('quay table', q.x + u, q.z + v, i * 1.1, 2 + i % 2, K.STRIPE[(i + 1) % 5], i % 2 === 0, [2, 2, 1, 1, 2][i]);
  put('quay bikes', q.x - 8.4, q.z - 7.1, 0, 1.4, 0.8, b => F.bikes(b)); t.bikes.stand(q.x - 8.4, q.y, q.z - 7.1, 0, 2); put('quay flowers', q.x + 4.6, q.z - 7.4, 0, 1, 0.5, F.flowerCart, { must: false }); for (const u of [-7.4, 4.6, 20.6]) put('quay planter', q.x + u, q.z + 1.2, 0, 1, 0.3, b => F.planterBox(b, 1.8, Math.round(u + 20)));
  put('quay life ring', q.x + 3.2, q.z + q.hd - 1.2, Math.PI, 0.3, 0.12, K.lifeRing); put('barrels', q.x - 22.6, q.z + 2.5, 0.4, 0.5, 0.5, b => F.barrel(b, 1)); put('quay telescope', q.x + 11, q.z + q.hd - 1.1, 0, 0.2, 0.2, K.telescope);
  { const x = q.x - 2.2, z = q.z - 1.6; who(x, z, 0.3, 'play', { from: 0.05 }); for (const [u, v] of [[-1.5, 2.6], [0.4, 3], [2.1, 2.4]]) who(x + u, z + v, Math.atan2(-u, -v), 'listen', { from: 0.2 + 0.2 * Math.abs(u) }); }
  who(q.x - 20, q.z + 5.4, Math.PI / 2, 'stroll', { reach: 34, from: 0.1 }); who(q.x + 19, q.z + 4.3, -Math.PI / 2, 'stroll', { reach: 32, from: 0.45 });
  // Side walls of the quay stand above the slope towards the breakwater.
  rail(q, 'right', -7.4, 6.4, 0xefe6d2); rail(q, 'left', -6.4, 7.4, 0xefe6d2);
  for (const x of SPINES) {
    for (const s of [-1, 1]) solids.add(solid(x + s * 0.95, 205.4, 0.05, 4.4));
    put('marina post', x + 0.95, 211.2, 0, 0.12, 0.12, K.pedestal); night.fixture(x + 0.95, FLOAT + 0.9, 211.2, 0.2, 0xffd592, 3.2, 0.6);
    for (const z of FINGERS) for (const s of [-1, 1]) { const px = x + s * 1.02; both(px, FLOAT, z - 0.75, 0, (b, lit) => K.pedestal(b, lit)); solids.add(solid(px, z - 0.75, 0.12, 0.12)); night.fixture(px, FLOAT + 0.9, z - 0.75, 0.18, 0xffd592, 2.8, 0.55); }
    who(x, 214, 0, 'stroll', { reach: 24, from: x < 70 ? 0.2 : 0.55 });
    perch(x + (x < 70 ? 0.5 : -0.5), 243.55, 0, 'Dangle your feet', 'fishing', -1.1, FLOAT, 0);
    both(x, FLOAT, 244, 0, b => { b.push(-0.75, 0, 0); K.ladder(b, 1.1); b.pop(); });
  }
  for (const b of BERTHS) solids.add(solid(b.x, b.z, b.kind === 'cruiser' ? 1.15 : b.kind === 'sail' ? 1 : 0.8, b.kind === 'skiff' ? 2 : 3, b.ry));
  who(SPINES[0] - 1.9, FINGERS[1], 0.4, 'stand', { deed: 'note', from: 0.1 }); who(SPINES[1] + 2.4, FINGERS[2], Math.PI, 'gaze', { from: 0.3 });

  // ---- the breakwater --------------------------------------------------------------------------------------
  flock.add('lighthouse', LIGHT.x, LIGHT.y - 0.05, LIGHT.z, Math.PI / 2 + 0.5); solids.add(solid(LIGHT.x, LIGHT.z, 2.0, 2.0, 0, true)); solids.add(solid(LIGHT.x, LIGHT.z, 2.0, 2.0, Math.PI / 4, true)); night.fixture(LIGHT.x, LIGHT.y + 11.4, LIGHT.z, 1.6, 0xffe0a0, 12, 0.7);
  for (let i = 0; i < MOLE.length - 1; i++) {
    const [ax, az] = MOLE[i], [bx, bz] = MOLE[i + 1], l = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / l, tz = (bz - az) / l;
    for (let s = i ? 0.5 : 5; s < l; s += 1.5) for (const side of [-1, 1]) for (let k = 0; k < 2; k++) {
      const out = 2.75 + k * 1.35 + rand() * 0.5, x = ax + tx * s - tz * side * out, z = az + tz * s + tx * side * out; if (Math.hypot(x - LIGHT.x, z - LIGHT.z) < 5.4 || COAST_DECKS.some(d => d.kind === 'mole' && inside(d, x, z, 0.35))) continue;
      flock.add('rock', x, SEA_LEVEL - 0.35 - k * 0.55 + rand() * 0.4, z, rand() * 6, 1.25 + rand() * 0.75);
    }
    if (i % 2 === 0 || i === 3) { const s = l * 0.55, x = ax + tx * s + tz * 1.75, z = az + tz * s - tx * 1.75; put('breakwater lamp', x, z, 0, 0.12, 0.12, K.pierLamp); night.fixture(x, LIGHT.y + 2.9, z, 0.3, 0xffcf8c, 6.5, 0.9); }
  }
  for (let i = 0; i < 22; i++) { const a = i * TAU / 22; if (Math.sin(a) > 0.5 && Math.cos(a) < 0.35 && Math.cos(a) > -0.9) continue; const x = LIGHT.x + Math.sin(a) * 6, z = LIGHT.z + Math.cos(a) * 6; flock.add('rock', x, SEA_LEVEL - 0.3 + rand() * 0.3, z, rand() * 6, 1.4 + rand() * 0.7); }
  function inside(d: (typeof COAST_DECKS)[number], x: number, z: number, g: number) { const dx = x - d.x, dz = z - d.z; return d.round ? Math.hypot(dx, dz) < d.hw + g : Math.abs(dx * d.c - dz * d.s) < d.hw + g && Math.abs(dx * d.s + dz * d.c) < d.hd + g; }
  bench('lighthouse bench', LIGHT.x - 3.6, LIGHT.z - 0.4, -Math.PI / 2, false); bench('lighthouse bench', LIGHT.x - 0.4, LIGHT.z + 3.6, 0, true); put('light telescope', LIGHT.x - 3, LIGHT.z + 3, -0.8, 0.2, 0.2, K.telescope);
  for (const [i, k] of [[1, 0.4], [2, 0.6], [3, 0.45]]) { const [ax, az] = MOLE[i], [bx, bz] = MOLE[i + 1], l = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / l, tz = (bz - az) / l, x = ax + tx * l * k - tz * -1.55, z = az + tz * l * k + tx * -1.55, ry = Math.atan2(tz, -tx); put('breakwater angler', x, z, ry, 0.3, 0.3, b => { b.box(0.5, 0.42, 0.42, 0x8a6a48, 0, 0, -0.02, { r: 0.02 }); }); who(x, z, ry, 'sit', { seat: 0.42, from: 0.1 + i * 0.15, rod: SEA_LEVEL - land(x, z) }); }

  // ---- fishermen's beach -------------------------------------------------------------------------------------
  put('net shed', 128, 178.5, 0, 2.5, 1.8, K.netShed, { tall: true }); t.signs.add('coast', 4, 128 - 1.15, land(128, 178.5) + 2.3, 178.5 + 1.62, 0, 1.5, 0.4, true);
  put('net shed', 143.5, 176.4, 0.06, 2.5, 1.8, K.netShed, { tall: true });
  for (const [i, x] of [121, 134.5, 141, 156].entries()) { const z = sand(x, 6.5 + (i % 2) * 2), y = land(x, z); put('beached boat', x, z, Math.PI + 0.15 * (i - 1.5), 0.95, 2.2, b => { b.push(0, 0.32, 0); K.skiff(b, i); b.pop(); for (const v of [-1.2, 1.2]) b.box(1.5, 0.14, 0.2, 0x5f4231, 0, -0.02, v); }, { y }); }
  put('creels', 133.4, 178.6, 0.3, 1.3, 0.35, b => K.creels(b, 1)); put('creels', 145, sand(145, 11), -0.2, 1.3, 0.35, b => K.creels(b, 2)); put('nets', 138.6, sand(138.6, 14.5), 0.1, 2, 0.35, K.nets); put('nets', 157, sand(157, 13), -0.2, 2, 0.35, K.nets);
  who(138.2, sand(138.6, 13.6), Math.PI, 'tend', { from: 0.05 }); who(130, 181.2, 0.5, 'talk', { from: 0.2 }); who(131, 181.6, -1.2, 'talk', { from: 0.2 }); gulls.push({ x: 145, z: sand(145, 5), y: land(145, sand(145, 5)), ry: 2 });

  // ---- quiet corners: the cove below the cape, and the river's mouth --------------------------------------------
  const cove = { x: -217, z: sand(-217, 14.5) }, fy = land(cove.x, cove.z); put('campfire', cove.x, cove.z, 0, 0.62, 0.62, K.fire); fires.push({ x: cove.x, y: fy, z: cove.z }); night.fixture(cove.x, fy + 0.5, cove.z, 0.9, 0xff9a4a, 6, 1);
  for (const [i, a] of [0.2, 1.9, 3.6].entries()) { const x = cove.x + Math.sin(a) * 1.95, z = cove.z + Math.cos(a) * 1.95; if (!put('driftwood seat', x, z, a, 0.95, 0.24, b => K.log(b, 1.9, i))) continue; for (const u of [-0.45, 0.45]) { const p = local({ x, z }, a, u, 0); if (i === 0 || u > 0) who(p.x, p.z, a + Math.PI, 'sit', { deed: i === 1 ? 'mug' : 'toast', seat: 0.42, from: 0.56 + 0.1 * i }); else perch(p.x, p.z, a + Math.PI, 'Sit by the fire', 'beach', 0.8, undefined, 0.42); } }
  who(cove.x + Math.sin(5.1) * 2, cove.z + Math.cos(5.1) * 2, 5.1 + Math.PI, 'play', { from: 0.6 });
  for (let i = 0; i < 26; i++) { const x = -232 + rand() * 13 - (i % 3) * 3, z = sand(x, -4 + rand() * 9); if (Math.hypot(x - cove.x, z - cove.z) < 4.6) continue; flock.add('rock', x, bed(x, z) - 0.15, z, rand() * 6, 1 + rand() * 1.6); if (terrain.depth(x, z) < 1.2) solids.add(solid(x, z, 0.6, 0.6)); }
  for (const [i, [x, d]] of ([[-207, 5], [-183, 4], [-34, 9], [-26, 12], [20, 9], [34, 11], [101, 9]] as const).entries()) put('driftwood', x, sand(x, d), i * 1.3, 0.9, 0.3, b => K.driftwood(b, i), { must: false });
  perch(-34.6, sand(-34, 7.6), 0, 'Watch the waves', 'picnic', 0.9); perch(30, sand(30, 8), 0, 'Watch the waves', 'picnic', 0.9);
  for (const d of COAST_DECKS) if (d.kind === 'finger' && (d.x + d.z) % 3 < 1) gulls.push({ x: d.x + (d.x > 72 ? 1 : -1) * 2.4 * (d.s > 0 === d.x > 72 ? 1 : 0), z: d.z, y: deckY(d, d.x, d.z), ry: d.ry });
  return { perches, missed, court: { ...court, y: courtY }, fires, gulls, crabs, sets };
}
