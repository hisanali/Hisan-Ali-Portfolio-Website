// Eighteen gates weaving along the crest lines, a few thermals, and an oasis to land beside.
import { PERIOD, WIND, duneHeight, pans, noise, smooth } from './terrain.js?v=1';

export const GATES = 18;
export const GATE_WIDTH = 36, PYLON = 25;

// Straight-line plan first; the sand is shaped around it afterwards.
const plan = [];
{ let x = 0, z = 0;
  for (let i = 0; i < GATES; i++) {
    const heading = Math.atan2(WIND.x, -WIND.z) + Math.sin(i * 0.9) * 0.62, d = i ? 268 : 300;
    x += Math.cos(heading) * d; z += Math.sin(heading) * d; plan.push({ x, z });
  } }
const a = plan[GATES - 2], b = plan[GATES - 1], l = Math.hypot(b.x - a.x, b.z - a.z);
const out = { x: (b.x - a.x) / l, z: (b.z - a.z) / l };
export const oasis = { x: b.x + out.x * 470, z: b.z + out.z * 470, y: 14, dir: out };
export const target = { x: oasis.x - out.x * 105, z: oasis.z - out.z * 105 };
export const pond = { x: oasis.x + out.x * 30 - out.z * 22, z: oasis.z + out.z * 30 + out.x * 22, r: 46 };
// A low saddle opens the last leg so the oasis can be glided to.
pans.push({ x: oasis.x - out.x * 330, z: oasis.z - out.z * 330, y: 19, inner: 50, outer: 270 });
{ const px = pond.x - oasis.x, pz = pond.z - oasis.z;
  pans.push({ x: oasis.x, z: oasis.z, y: oasis.y, inner: 175, outer: 540, dish: (x, z) => {
    const ax = Math.atan2(z - pz, x - px), r = pond.r * (1 + 0.16 * Math.sin(ax * 2 + 1) + 0.08 * Math.sin(ax * 5));
    return -2.6 * (1 - smooth(r * 0.55, r * 1.25, Math.hypot(x - px, z - pz))); } }); }
export const WATER = oasis.y - 1.05;

// The launch dune is the highest sand just upwind of the first gate.
export const launch = { x: 0, z: 0, y: -1e9 };
for (let x = -190; x <= 190; x += 5) for (let z = -90; z <= 30; z += 6) { const h = duneHeight(x, z); if (h > launch.y) Object.assign(launch, { x, z, y: h }); }
launch.heading = Math.atan2(plan[0].z - launch.z, plan[0].x - launch.x);

// Most gates sit on the windward shoulder of a crest, where the ridge lift is. Every fourth stays low for a dive.
// Whatever the shape, the sand between two gates never climbs more than a glider can trade speed for.
plan.forEach((p, i) => {
  const from = plan[i - 1] || launch, fromY = duneHeight(from.x, from.z), low = i % 4 === 3 || i === GATES - 1;
  let best = -1e9, at = 0;
  for (let s = -100; s <= 100; s += 5) {
    const x = p.x + WIND.x * s, z = p.z + WIND.z * s, h = duneHeight(x, z), rise = (duneHeight(x + WIND.x * 14, z + WIND.z * 14) - duneHeight(x - WIND.x * 14, z - WIND.z * 14)) / 28;
    let wall = h; for (let k = 1; k < 8; k++) wall = Math.max(wall, duneHeight(from.x + (x - from.x) * k / 8, from.z + (z - from.z) * k / 8));
    const score = h * (low ? -0.4 : 0.4) + Math.min(rise, 0.35) * 90 - Math.abs(s) * 0.1 - Math.max(0, wall - fromY - 14) * 3;
    if (score > best) { best = score; at = s; }
  }
  p.x += WIND.x * at; p.z += WIND.z * at;
});

export const gates = plan.map((p, i) => {
  const from = plan[i - 1] || launch, to = plan[i + 1] || oasis, d = Math.hypot(to.x - from.x, to.z - from.z);
  const dir = { x: (to.x - from.x) / d, z: (to.z - from.z) / d }, w = GATE_WIDTH / 2;
  const posts = [-1, 1].map(s => { const x = p.x - dir.z * s * w, z = p.z + dir.x * s * w; return { x, z, y: duneHeight(x, z) }; });
  const ground = Math.max(posts[0].y, posts[1].y, duneHeight(p.x, p.z));
  return { ...p, dir, posts, y: ground + 12, top: Math.max(posts[0].y, posts[1].y) + PYLON, index: i };
});

export const thermals = [3, 7, 9, 11, 13, 15].map((g, i) => {
  const p = plan[g], q = plan[g + 1], x = (p.x + q.x) / 2, z = (p.z + q.z) / 2;
  return { x, z, y: duneHeight(x, z), r: 52, lift: 7, seed: i };
});

const wrapNoise = (x, z, c, s) => noise(((x % PERIOD) + PERIOD) % PERIOD, ((z % PERIOD) + PERIOD) % PERIOD, c, s);

// What the air is doing at a point: drift with the wind, rise on windward sand, sink in the lee, rise in thermals.
export function makeAir(terrain, speed = 6) {
  const g = {};
  return (x, y, z, time, out) => {
    const agl = Math.max(0, y - terrain.height(x, z)), od = Math.hypot(x - oasis.x, z - oasis.z);
    const shelter = 0.2 + 0.8 * smooth(150, 420, od), w = speed * shelter * (0.45 + 0.55 * Math.min(1, agl / 28));
    terrain.slope(x, z, 16, g);
    const rise = (g.x * WIND.x + g.z * WIND.z) * speed * shelter;
    let up = (rise > 0 ? rise * 3.3 : Math.max(-1.5, rise * 0.4)) * Math.exp(-agl / 75) * Math.min(1, agl / 5 + 0.25);
    for (const t of thermals) {
      const lean = agl * 0.12, d = Math.hypot(x - t.x - WIND.x * lean, z - t.z - WIND.z * lean) / t.r;
      if (d < 2.4) up += t.lift * (Math.exp(-d * d) - 0.07 * Math.exp(-(d - 1.7) * (d - 1.7) * 5)) * Math.min(1, agl / 8 + 0.3) * (1 - smooth(170, 260, agl));
    }
    out.x = WIND.x * w; out.z = WIND.z * w;
    out.y = up + wrapNoise(x + time * 9, z + y, 90, 5) * 0.35;
    return out;
  };
}
