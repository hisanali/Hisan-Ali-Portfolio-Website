// Neon Harbour course data. Map units are metres: x runs east 0..6000, y runs south 0..4000, heights are metres above sea level.
// Kept in step with design/signal-flight/phase-00/src/world.mjs (the plan this course was drawn from).
export const MAP = {w: 6000, h: 4000};
const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const g = (v, c, s) => Math.exp(-(((v - c) / s) ** 2));
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return (hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u) * (1 - v) + (hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u) * v; };
export const noise = (x, y) => vnoise(x, y) * 0.6 + vnoise(x * 2.1, y * 2.1) * 0.28 + vnoise(x * 4.3, y * 4.3) * 0.12;

export const BAY = {x: 2200, y: 2500, rx: 750, ry: 1000};
export const coastY = (x) => 2900 + 110 * Math.sin(x / 700) + 40 * Math.sin(x / 190);
// Signed distance to water in metres (positive on land), good enough for shading and placement.
export const shore = (x, y) => {
  const open = coastY(x) - y;
  const e = Math.hypot((x - BAY.x) / BAY.rx, (y - BAY.y) / BAY.ry);
  return Math.min(open, (e - 1) * 820);
};
export const elevation = (x, y) => {
  const d = shore(x, y);
  if (d <= 0) return 0;
  const n = noise(x / 420, y / 420);
  const range = 760 * g(y, 250, 600) * (1 - 0.26 * g(x, 3600, 260)) * (0.78 + 0.44 * n);
  const west = 520 * g(x, 450, 650) * g(y, 1300, 900) * (0.8 + 0.4 * n);
  const spur = 250 * g(x, 2300, 380) * g(y, 950, 420);
  const heights = 190 * g(x, 4950, 800) * g(y, 1150, 520);
  const rough = 14 * (noise(x / 90, y / 90) - 0.5) * sm(60, 400, range + west + spur);
  return sm(0, 320, d) * (range + west + spur + heights + rough) + 4 + 4 * sm(0, 60, d);
};

export const PLACES = {
  spire: {x: 3760, y: 2110, h: 340, name: 'Signal Spire'},
  bridge: {x1: 1486, x2: 2914, y: 2800, deck: 68, clear: 62, towers: [1800, 2600], towerH: 214, name: 'Sidra Strait Bridge'},
  tunnel: {a: {x: 2760, y: 1000}, b: {x: 1840, y: 1050}, floor: 215, w: 30, h: 18, name: 'Qarn Tunnel'},
  downtown: {x: 3150, y: 1750, w: 1200, h: 900},
};

// Gates. alt = centre of the gate above sea level, w/h = opening, tier 1 (easy) .. 5 (expert).
export const GATES = [
  {n: 1, x: 2200, y: 3600, alt: 45, w: 90, h: 50, tier: 1, name: 'Start / finish pylons', note: 'Open sea, wide light pylons on buoys.'},
  {n: 2, x: 2200, y: 2800, alt: 31, w: 140, h: 44, tier: 3, name: 'Under the bridge', note: '62 m of air under the deck. Hold 20–50 m.'},
  {n: 3, x: 2700, y: 2330, alt: 95, w: 80, h: 50, tier: 2, name: 'Marina climb', note: 'Pull up over the breakwater and the masts.'},
  {n: 4, x: 3040, y: 2090, alt: 150, w: 64, h: 46, tier: 3, name: 'Hotel crescent', note: 'Between the two marina hotels.'},
  {n: 5, x: 3400, y: 2040, alt: 190, w: 46, h: 60, tier: 4, name: 'Tower canyon', note: 'Knife-edge bank between glass towers.'},
  {n: 6, x: 3800, y: 2230, alt: 228, w: 60, h: 50, tier: 3, name: 'Signal pass', note: 'Round the spire inside its blue light.'},
  {n: 7, x: 4120, y: 2540, alt: 140, w: 70, h: 50, tier: 2, name: 'Exchange dive', note: 'Drop 90 m toward the corniche.'},
  {n: 8, x: 4680, y: 2790, alt: 38, w: 80, h: 36, tier: 3, name: 'Corniche gantry', note: 'Low over the coastal highway.'},
  {n: 9, x: 5320, y: 2600, alt: 62, w: 70, h: 40, tier: 3, name: 'Interchange chicane', note: 'Left then right over the flyover.'},
  {n: 10, x: 5400, y: 1750, alt: 140, w: 80, h: 50, tier: 2, name: 'Heights climb', note: 'Sustained climb up the foothills.'},
  {n: 11, x: 4750, y: 1120, alt: 330, w: 70, h: 46, tier: 3, name: 'Terrace sweep', note: 'Long left turn over the villas.'},
  {n: 12, x: 3600, y: 640, alt: 480, w: 70, h: 50, tier: 4, name: 'Falcon Notch', note: 'Saddle in the main range, rock on both sides.'},
  {n: 13, x: 2330, y: 900, alt: 565, w: 80, h: 50, tier: 3, name: 'Qarn Ridge', note: 'Highest point. Crest the spur, or take the tunnel below.'},
  {n: 14, x: 1300, y: 1520, alt: 230, w: 70, h: 46, tier: 3, name: 'Wadi descent', note: 'Fast descent down the dry valley.'},
  {n: 15, x: 1150, y: 2700, alt: 72, w: 70, h: 40, tier: 2, name: 'Lighthouse', note: 'Level out over the west headland.'},
  {n: 16, x: 1480, y: 3380, alt: 42, w: 80, h: 40, tier: 2, name: 'Breakwater turn', note: 'Hard left back to the line.'},
];

// Alternate lines. Each replaces the racing line between two gates.
export const ALTS = [
  {id: 'A', name: 'Deck-top line', from: 1, to: 3, tier: 1, delta: '+1.8 s', pts: [[2200, 3600, 45], [2200, 3150, 130], [2210, 2800, 250], [2420, 2520, 170], [2700, 2330, 95]], note: 'Over the deck between the tower tops. Safe, slower, no proximity bonus.'},
  {id: 'B', name: 'Mast line', from: 3, to: 4, tier: 4, delta: '−0.6 s', pts: [[2700, 2330, 95], [2860, 2180, 52], [2960, 2110, 70], [3040, 2090, 150]], note: 'Dip between yacht masts, then pull hard into the hotels.'},
  {id: 'C', name: 'Flyover undercut', from: 8, to: 10, tier: 4, delta: '−0.9 s', pts: [[4680, 2790, 38], [5120, 2760, 16], [5420, 2480, 40], [5400, 1750, 140]], note: 'Under the interchange flyover: 14 m of clearance.'},
  {id: 'D', name: 'Tunnel line', from: 12, to: 14, tier: 5, delta: '−2.4 s', pts: [[3600, 640, 480], [3120, 880, 320], [2760, 1000, 224], [1840, 1050, 224], [1500, 1280, 232], [1300, 1520, 230]], note: 'Through Qarn Tunnel: 30 × 18 m bore, 920 m long. Expert only.'},
];

const cr = (p0, p1, p2, p3, t) => 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
// Closed racing line through every gate: [{x, y, alt, d (distance from gate 1), seg}]
export const racingLine = (step = 24) => {
  const P = GATES, out = [];
  for (let i = 0; i < P.length; i += 1) {
    const a = P[(i + P.length - 1) % P.length], b = P[i], c = P[(i + 1) % P.length], d = P[(i + 2) % P.length];
    for (let k = 0; k < step; k += 1) { const t = k / step; out.push({x: cr(a.x, b.x, c.x, d.x, t), y: cr(a.y, b.y, c.y, d.y, t), alt: 0, seg: i, t}); const q = out[out.length - 1]; q.alt = Math.max(14, elevation(q.x, q.y) + 38, cr(a.alt, b.alt, c.alt, d.alt, t)); }
  }
  let dist = 0;
  out.forEach((p, i) => { if (i) dist += Math.hypot(p.x - out[i - 1].x, p.y - out[i - 1].y, p.alt - out[i - 1].alt); p.d = dist; });
  const last = out[out.length - 1];
  out.length_m = dist + Math.hypot(out[0].x - last.x, out[0].y - last.y, out[0].alt - last.alt);
  return out;
};
export const openLine = (pts, step = 20) => { const out = []; for (let i = 0; i < pts.length - 1; i += 1) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)]; for (let k = 0; k <= step; k += 1) { const t = k / step; out.push([0, 1, 2].map((j) => cr(a[j], b[j], c[j], d[j], t))); } } return out; };

// Roads as polylines (drawn on the map and draped in the concept scene).
export const ROADS = {
  coastal: [[0, 2700], [700, 2690], [1150, 2740], [1486, 2800], [2200, 2800], [2914, 2800], [3250, 2795], [3700, 2800], [4300, 2810], [4900, 2790], [5300, 2640], [6000, 2620]],
  loop: [[5300, 2640], [5450, 2200], [5300, 1600], [4900, 1250], [4300, 1130], [3500, 1080], [2760, 1000], [1840, 1050], [1500, 1400], [1380, 2000], [1300, 2730]],
};

// Deterministic city blocks. Buildings clear of the racing line are kept.
export const buildings = () => {
  const line = racingLine(16), out = [], D = PLACES.downtown;
  const near = (x, y, r) => line.some((p) => Math.hypot(p.x - x, p.y - y) < r);
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let bx = 0; bx < 8; bx += 1) for (let by = 0; by < 6; by += 1) {
    const cx = D.x + 75 + bx * 150, cy = D.y + 75 + by * 150;
    for (let k = 0; k < 2; k += 1) {
      const x = cx + (k ? 34 : -34) + (rnd() - 0.5) * 10, y = cy + (rnd() - 0.5) * 60;
      const core = Math.exp(-(((x - 3700) / 420) ** 2) - (((y - 2150) / 330) ** 2));
      const h = 46 + rnd() * 60 + core * (120 + rnd() * 120);
      const w = 38 + rnd() * 14, d = 40 + rnd() * 22;
      if (shore(x, y) < 40 || near(x, y, 62)) continue;
      if (Math.hypot(x - PLACES.spire.x, y - PLACES.spire.y) < 70) continue;
      out.push({x, y, w, d, h, kind: h > 150 ? 'glass' : rnd() > 0.5 ? 'glass' : 'stone', rot: (rnd() - 0.5) * 0.1});
    }
  }
  // Landmarks that frame gates.
  out.push({x: 3400, y: 1990, w: 44, d: 52, h: 262, kind: 'glass', rot: 0, name: 'Meridian One'}, {x: 3404, y: 2092, w: 44, d: 50, h: 246, kind: 'glass', rot: 0, name: 'Meridian Two'});
  out.push({x: 3030, y: 2030, w: 40, d: 70, h: 176, kind: 'hotel', rot: 0.25, name: 'Almas Hotel'}, {x: 3052, y: 2152, w: 40, d: 70, h: 168, kind: 'hotel', rot: -0.2, name: 'Bahri Hotel'});
  [[2990, 2300, 96], [3000, 2420, 84], [2985, 1900, 110], [2960, 2540, 70]].forEach(([x, y, h]) => out.push({x, y, w: 36, d: 84, h, kind: 'hotel', rot: 0.05}));
  // Residential Heights: low villas and mid-rise blocks.
  for (let i = 0; i < 230; i += 1) {
    const x = 4250 + rnd() * 1450, y = 760 + rnd() * 900, e = elevation(x, y);
    if (e < 60 || e > 330 || near(x, y, 50)) continue;
    const mid = rnd() > 0.9;
    out.push({x, y, w: mid ? 26 : 14 + rnd() * 6, d: mid ? 40 : 14 + rnd() * 8, h: mid ? 28 + rnd() * 22 : 7 + rnd() * 5, kind: 'villa', rot: rnd() * 3});
  }
  // Low town east of downtown and west of the bay.
  for (let i = 0; i < 260; i += 1) {
    const west = rnd() > 0.55;
    const x = west ? 250 + rnd() * 1050 : 4400 + rnd() * 1500, y = west ? 1900 + rnd() * 750 : 1850 + rnd() * 850;
    if (shore(x, y) < 50 || elevation(x, y) > 140 || near(x, y, 60)) continue;
    out.push({x, y, w: 20 + rnd() * 16, d: 20 + rnd() * 20, h: 9 + rnd() * 22, kind: 'stone', rot: rnd() * 0.3});
  }
  return out;
};
