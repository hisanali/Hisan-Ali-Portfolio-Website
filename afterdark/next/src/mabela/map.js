import {containerPalms} from './west-street.js';
import {shadeFeet} from "./bend.js";
import {arkanWarnings,binSites,warning,separators} from './west-street.js';
// What stands and lies on the land of Al Ma'bela apart from the buildings: paving, poles, trees, bins, dumped rubble. Worked out from the real streets and outlines, so nothing stands on tarmac or in a doorway.
import { COURTS, YARDS, BEDS, STOP, masjid, PLOTS as REAL } from './plan.js';
import { SHADE } from './inland.js';
import { survey5, WAYS, near, within, toSeg, post, box, ring, LAMPS, collide } from './ground.js';
import { RING } from './net-plan.js';
import { rng } from '../build-rng.js';
/** the other town's plots and streets are kept as boxes along the axes; here the real outlines are in plan.js */
export const PLOTS = [], ROADS = [], SHADES = [], ROCKS = [], SIGNPOSTS = [], ALLEYS = [], PIERS = [], GROUND = [{ mat: 'sand', x0: -860, x1: 345, z0: -345, z1: 854 }];
const TONE = { grey: .1, hex: .18, red: .3, brown: .37, mix: .5, concrete: .7, dirt: .9 }, hyp = Math.hypot;
/** paved pieces for the ground sheet: corners and which paving */
// Interlocking paving follows the internal shop access lanes at Mabela Gate.
const gatePads = [
  [375,412,4,11],[423,445,3,10],[461,485,7.7,12],
  [499,534,7,14],[546,571,10,17],[582,607,13,17],
  [630,647,13,23],[694,718,12,17],[719,751,-25,-18],
  [845,868,-23,-16],[996,1018,-21,-14],[338,359,-13,-6]
];
export const PADS = [
  // The staggered parking rows leave a through aisle between them.
  {p:[[338.8,41.9],[360.1,41.9],[359.45,67.3],[339.2,67.3]],tone:TONE.brown},
  {p:[[-1012,3],[-1023,13],[-1040,-5],[-1029,-15]],tone:TONE.grey},
  {p:[[-1042,17],[-1057,30],[-1067,19],[-1052,6]],tone:TONE.mix},
  {p:[[-1098,-18],[-1088,-27],[-1076,-14],[-1086,-5]],tone:TONE.grey},
  {p:[[-632,-67],[-612,-67],[-612,-47],[-632,-47]],tone:TONE.grey},
  {p:[[-611,-67],[-591,-67],[-591,-54.5],[-596,-54.5],[-596,-44],[-611,-44]],tone:TONE.grey},
  {p:[[-511,-65],[-490,-65],[-490,-44],[-511,-44]],tone:TONE.grey},
  {p:[[-391,-63],[-372,-64],[-372,-45],[-391,-45]],tone:TONE.grey},
  {p:[[-437,-64],[-419,-64],[-419,-47],[-434,-47],[-434,-52],[-437,-52]],tone:TONE.grey},
  {p:[[-222,-77],[-217,-77],[-217,-42],[-222,-42]],tone:TONE.grey},
  {p:[[-1510,807],[-1490,807],[-1490,888],[-1510,887]],tone:TONE.grey},
  {p:[[-1539,889],[-1521,889],[-1522,944],[-1542,944]],tone:TONE.grey},
  {p:[[-1464,377],[-1478,364],[-1497,382],[-1484,396]],tone:TONE.grey},
  {p:[[-738,-35],[-705,-35],[-705,0],[-738,0]],tone:TONE.mix},
  {p:[[-844,-65],[-802,-67],[-802,-55],[-844,-54]],tone:TONE.grey},
  {p:[[-847,-22],[-838,-22],[-838,-34],[-847,-34]],tone:TONE.grey},
  {p:[[-329,-10],[-277,-11],[-277,-24],[-329,-24]],tone:TONE.grey},
  {p:[[-1504,633],[-1490,633],[-1490,662],[-1505,662]],tone:TONE.concrete},
  // Interlock forecourt in the Bella warehouse archive.
  {p:[[-1546,900],[-1528,899],[-1526,943],[-1544,944]],tone:TONE.mix},
  ...gatePads.map(([a,b,c,d])=>({p:[[a,c],[b,c],[b,d],[a,d]],tone:TONE.grey})),
  { p: [[10.6, -20.2], [10.6, -10.3], [-10.3, -10.3], [-10.3, 10.6], [-18.9, 10.6], [-18.6, -14], [-16.6, -18.6], [-13.6, -20.1]].reverse(), tone: .1, bella: 1 },
  { p: [[10.6, -20.2], [10.6, -10.3], [-19, -10.3], [-18.6, -14], [-16.4, -18.4], [-13.4, -20.1]], tone: .1 }, { p: [[-10.3, -10.6], [-10.3, 10.6], [-18.9, 10.6], [-18.7, -10.6]], tone: .1 },
  { p: [[.1, 0], [24.35, 0], [24.35, -13], [.1, -13]].map(([u, v]) => [-41.8 + u * .999 + v * .036, 202.4 - u * .036 + v * .999]), tone: .1 }, // Iron Dune's brick forecourt
  { p: [[-363.2, -74.6], [-328.6, -74.6], [-328.6, -52.6], [-363.2, -52.6]], tone: TONE.grey }, // Al Maha's forecourt
  ...COURTS.map(({ e, d, mat }) => ({ p: [e.a, e.b, [e.b[0] + e.n[0] * d, e.b[1] + e.n[1] * d], [e.a[0] + e.n[0] * d, e.a[1] + e.n[1] * d]], tone: TONE[mat] })),
  ...YARDS.map(y => ({ p: [[y.x0, y.z0], [y.x1, y.z0], [y.x1, y.z1], [y.x0, y.z1]], tone: [.1, .3, .5, .7][y.id * 7 % 4] }))];
const inside = (x, z, m = 0) => REAL.some(L => hyp(L.x - x, L.z - z) < L.r + m && (within(L.p, x, z) || m && L.p.some((a, i) => toSeg(x, z, a, L.p[(i + 1) % L.p.length])[0] < m))) || YARDS.some(y => x > y.x0 - m && x < y.x1 + m && z > y.z0 - m && z < y.z1 + m), court = (x, z) => COURTS.some(({ e, d }) => { const u = (x - e.a[0]) * (e.b[0] - e.a[0]) / e.len + (z - e.a[1]) * (e.b[1] - e.a[1]) / e.len, v = (x - e.a[0]) * e.n[0] + (z - e.a[1]) * e.n[1]; return u > -1 && u < e.len + 1 && v > 0 && v < d + .6; }) || x > -20 && x < 12 && z > -21 && z < 12 || x > -364.5 && x < -327.5 && z > -86 && z < -51.5;
const bed = (x, z) => BEDS.some(([e, n]) => { const p = masjid(e, n); return hyp(p[0] - x, p[1] - z) < 4.5; }) || hyp(x - STOP[0], z - STOP[1]) < 2 || (x > -114 && x < -37 && z > -32 && z < 36);
/** the block was laid out in stretches: first the land round Bella, then south along Halban Street in two parts. Each has its own dice, so adding one never moves what stands in another. */
const SOUTH = -334, W0 = -542, W2 = -694, W3 = (-776) + 4, ZONES = [[-336, 336], [-544, -336], [-696, -544], [(-776) + 2, -696], [(-776) + 2, -562, 336, 464], [(-776) + 2, -562, 464, 648], [(-776) + 2, -562, 648, 838]];
export const open = (x, z, m = 1, [x0, x1, z0 = -336, z1 = 336] = ZONES[0]) => !bed(x, z) && x > x0 && x < x1 && z > z0 && z < z1 && near(x, z).d > m && !inside(x, z, m) && !court(x, z);
const along = (w, step, from, f) => { let s = from; for (let i = 1; i < w.p.length; i++) { const [a, b] = [w.p[i - 1], w.p[i]], l = hyp(b[0] - a[0], b[1] - a[1]); for (; s < l; s += step) { const u = s / l, n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; f(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, n, [n[1], -n[0]]); } s -= l; } };
/** tall street lights: [x, z, towards the road x, z, height, arm] */
export const POSTS = []; for (const [x0, x1, z0 = -334, z1 = 334] of [[SOUTH, 334], [W0, SOUTH], [W2, W0], [W3, W2], [W3, -562, 334, 462], [W3, -562, 462, 646], [W3, -562, 646, 836], [334, 1498, -73, 73],[-1640,-560,837,1250],[-1640,-777,-175,837]]) for (const w of WAYS) { if (w.k !== 't' && w.k !== 'r' && w.w < (x1===-777?3.6:5.4)) continue; const big = w.k === 't' || w.w>=5.4, side = w.id % 2 ? 1 : -1; along(w, big ? 36 : 47, big ? 12 : 17, (x, z, n) => { for (const s of [side, -side]) { const X = x + n[0] * s * (w.w + 1.1), Z = z + n[1] * s * (w.w + 1.1); if (X < x0 || X > x1 || Z < z0 || Z > z1 || near(X, Z).d < .7 || inside(X, Z, .5) || POSTS.some(p => hyp(p[0] - X, p[1] - Z) < 20)) continue; if (X > -34 && X < 14 && Z < 12 && Z > -42) continue; if (X > -126 && X < -78 && Z > -30 && Z < -12) continue; POSTS.push([X, Z, -n[0] * s, -n[1] * s, big ? 9.5 : 7.5, big ? 1.9 : 1.2]); break; } }); }
// The corner restaurant has trees along the terrace and a clear parking apron.
for (let i=POSTS.length-1;i>=0;i--) {
  const [x,z] = POSTS[i];
  if(Math.hypot(x+1474.34,z-389.21)<.4||Math.hypot(x+1406.67,z-323.96)<.5||Math.hypot(x+1440.5,z-356.59)<.5||Math.hypot(x+1372.83,z-291.34)<.4||Math.hypot(x+1323.91,z-243.13)<.4||Math.hypot(x+1211.9,z-152)<.4||Math.hypot(x+1143.33,z-72.97)<.4){POSTS.splice(i,1);continue;}
  if(Math.hypot(x+1058.3,z+8.96)<.4||Math.hypot(x+1092.26,z-23.53)<.4){POSTS.splice(i,1);continue;}
  if(Math.hypot(x+1007.22,z+54.94)<.3||Math.hypot(x+1024.33,z+41.44)<.3){POSTS.splice(i,1);continue;}
  if(Math.hypot(x+602.31,z+46.04)<.5 || Math.hypot(x+442.64,z+41.88)<.5 || Math.hypot(x+512.81,z+43.54)<.5){POSTS.splice(i,1);continue;}
  if ((Math.abs(x+1109.58)<.2&&Math.abs(z-40.26)<.2)||
      (Math.abs(x+736.11)<.2&&Math.abs(z+49.66)<.2)||
      (Math.abs(x+975.93)<.2&&Math.abs(z+53.71)<.2)||
      (Math.abs(x+787.98)<.2&&Math.abs(z+49.21)<.2)||
      (x>-155&&x<-152&&z>-23&&z<-20)|| (x>-11 && x<9 && z>34 && z<39)|| (x>-238 && x<-222 && z>-39 && z<-33)) POSTS.splice(i,1);
}
for(const [kind,x,z,u,v] of survey5?.features||[])
  if(kind==='street_lamp'&&!POSTS.some(([a,b])=>Math.hypot(a-x,b-z)<3))POSTS.push([x,z,u,v,7,1.6]);
// Al Imar St across from the KFC corner, June 2024. Offsets estimated.
if(!POSTS.some(([x,z])=>Math.hypot(x+1501,z-1115)<5))POSTS.push([-1501,1115,0,-1,8,1.65]);
for (const p of POSTS) { post(p[0], p[1], .14, 'poles'); LAMPS.push([p[0] + p[2] * p[5], p[1] + p[3] * p[5]]); }
/** neem, ghaf and date palms: beside walls and along shop rows, thick in some yards and missing from most of the open land */
export const TREES = []; { let r = rng(4021); const far = (x, z, d) => TREES.every(t => hyp(t[0] - x, t[1] - z) > d) && POSTS.every(t => hyp(t[0] - x, t[1] - z) > 2.2), add = (x, z, d = 3) => { if (far(x, z, d) && near(x, z).d > .5 && !REAL.some(L => within(L.p, x, z)) && !REAL.some(L => hyp(L.x - x, L.z - z) < L.r + 1.4 && L.p.some((a, i) => toSeg(x, z, a, L.p[(i + 1) % L.p.length])[0] < 1.25))) TREES.push([x, z]); };
  const planted = l => { for (const y of l) { const n = r() < .3 ? 0 : 1 + r() * 2.4 | 0; for (let i = 0; i < n; i++) { const c = r() * 4 | 0, x = c % 2 ? y.x1 - r.r(.9, 1.5) : y.x0 + r.r(.9, 1.5), z = c > 1 ? y.z1 - r.r(.9, 1.5) : y.z0 + r.r(.9, 1.5); if (!within(y.L.p, x, z)) add(x, z); } if (r() < .34) { const f = y.sides.find(s => s.front); for (let u = r.r(1, 3); u < f.len - 1; u += r.r(3.4, 6)) { if (u > f.gate[0] - 1 && u < f.gate[1] + 1 || Math.abs(u - (f.door[0] + f.door[1]) / 2) < 1.4) continue; const x = f.a[0] + (f.b[0] - f.a[0]) * u / f.len + f.n[0] * 1.2, z = f.a[1] + (f.b[1] - f.a[1]) * u / f.len + f.n[1] * 1.2; if (near(x, z).d > .9) add(x, z, 2.6); } } } }; planted(YARDS.filter(y => y.id < 400));
  for (let i = 0; i < 10; i++) r(); // the row of palms that stood round an imagined court wall is gone: photographs show open gravel there
  for (const a of [.4, 2.5, 4.6]) TREES.push([RING.x + Math.cos(a) * 1.9, RING.z + Math.sin(a) * 1.9]);
  for (let i = 0; i < 900 && TREES.length < 190; i++) { const x = r.r(-330, 330), z = r.r(-330, 330); if (open(x, z, 1.6) && Math.sin(x * .021 + 1) + Math.sin(z * .017 + x * .008) > .55) add(x, z, r.r(4, 15)); }
  r = rng(4022); planted(YARDS.filter(y => y.id >= 400 && y.id < 600)); for (let i = 0, n = TREES.length + 44; i < 500 && TREES.length < n; i++) { const x = r.r(W0, SOUTH), z = r.r(-330, 330); if (open(x, z, 3.4, ZONES[1]) && Math.sin(x * .021 + 1) + Math.sin(z * .017 + x * .008) > .3) add(x, z, r.r(4, 15)); }
  r = rng(4023); planted(YARDS.filter(y => y.id >= 600 && y.id < 800)); for (let i = 0, n = TREES.length + 40; i < 500 && TREES.length < n; i++) { const x = r.r(W2, W0), z = r.r(-330, 330); if (open(x, z, 3.4, ZONES[2]) && Math.sin(x * .021 + 1) + Math.sin(z * .017 + x * .008) > .1) add(x, z, r.r(4, 15)); }
  r = rng(4024); planted(YARDS.filter(y => y.id >= 800 && y.id < 900)); for (let i = 0, n = TREES.length + 16; i < 400 && TREES.length < n; i++) { const x = r.r(W3, W2), z = r.r(-330, 330); if (open(x, z, 3.4, ZONES[3])) add(x, z, r.r(5, 15)); } }
// Keep the surveyed gravel forecourt clear. Filter after placement so
// the same random sequence still lays out all other neighbourhoods.
for (let i = TREES.length - 1; i >= 0; i--) {
  const [x, z] = TREES[i];
  if (x < -485 && x > -512 && z < -50 && z > -64) TREES.splice(i, 1);
  else if (x > 56 && x < 137 && z > -17.8 && z < 14) TREES.splice(i, 1);
}
for(let i=TREES.length-1;i>=0;i--){
  const [x,z]=TREES[i];
  if(Math.hypot(x+705.16,z+53.2)<.5)TREES.splice(i,1);
  else if(Math.hypot(x+628.66,z+63.21)<.5)TREES.splice(i,1);
  else if(x>-610&&x<-600&&z>-51&&z<-47)TREES.splice(i,1);
  else if(x>-740&&x<-719&&z>-70&&z<-64)TREES.splice(i,1);
}
// Short date palms along the gravel court and three separate planters by the container.
TREES.push([-1057.61,33],[-1062.52,37],[-1066.67,32],[-1068.97,39],[-1073.76,35],
  [-1063.7,44],[-1059.7,39],...containerPalms);
TREES.push([-747,-61],[-972.6,-64],[-1330.87,231],[-800,-66]);
TREES.push([-149.9,-17.5],[-149.1,-12.8]);
TREES.push(...SHADE, [-12.35,34.68], [-15,34.72], [-18.43,34.7]);
// Western side lane and the planted strip behind the compound wall.
TREES.push([-1095,47],[-1098,53],[-1103,58],[-1107,62],[-1089,50],[-1196,101],[-1217.61,116],[-1226,123],[-1221.97,128],[-1224.88,130],[-1233,137]);
TREES.push([-982.96,-64],[-989.84,-66],[-992.6,-34],[-975.68,-28],[-1004.92,-22],[-888.91,-34],[-912.97,-34],[-833.91,-27],[-846,-30],[-855,-30],[-822,-62],[-838.7,-57],[-841.7,-57],[-1184,81],[-1187,78],[-1541,690],[-1539,701]);
TREES.push([-1463.97,369],[-1383.94,291],[-1365.88,276],[-1307.91,316]);
TREES.push([-1157.46,68],[-1161.7,73]);
// Side-on cargo truck. Keep the diagonal body clear of the access lane.
ring([[-1.13,-4.78],[1.13,-4.78],[1.13,4.74],[-1.13,4.74]].map(([u,v])=>[-1309+(v-u)*Math.SQRT1_2,211-(v+u)*Math.SQRT1_2]),3.2,'truck');
post(-1364,276,.54,"cabinet");
post(-1221,131,.53,"cabinet");
post(-1236,139,.86,"pallet");
for(const [kind,x,z,u,v] of survey5?.features||[])
  if(kind==='tree'&&!TREES.some(([a,b])=>Math.hypot(a-x,b-z)<2))TREES.push([x,z]);
for (const [x, z] of TREES) post(x, z, .2, 'trees');
/** what is put down outside: k, x, z, turned by */
export const FURN = [], SKIPS = []; for (const [seed, zone] of [[77, ZONES[0]], [78, ZONES[1]], [79, ZONES[2]], [80, ZONES[3]], [81, ZONES[4]], [82, ZONES[5]], [83, ZONES[6]]]) { const r = rng(seed); for (const w of WAYS) if (w.k === 'r' || w.k === 's') along(w, 88, 30, (x, z, n) => { for (const s of [1, -1]) { const X = x + n[0] * s * (w.w + 1.5), Z = z + n[1] * s * (w.w + 1.5); if (open(X, Z, 1.1, zone) && !TREES.some(t => hyp(t[0] - X, t[1] - Z) < 1.6) && SKIPS.every(k => hyp(k[0] - X, k[1] - Z) > 40)) { SKIPS.push([X, Z, Math.atan2(-n[0] * s, -n[1] * s) + r.r(-.12, .12), r() < .45 ? 2 : 1]); break; } } }); }
SKIPS.push([-1516,1128,.1,2],...binSites,[-1257,207,.76,1,'rust'],[-508,-27,0,1,'rubble'],[-1120,68,-2.37,1,'full']);
box(-717.7,-716.15,-30.94,-29.82,2.06);
box(-722.18,-721.82,-34.13,-31.87,.105);
for(const z of [-33.71,-32.29])post(-722,z,.055,'poles');
post(-749,-53,.045,'poles');
box(-591.9,-588.6,-47.7,-46.54,.38);
box(-360.7,-357.3,-60,-56,3.55);
box(-441,-438.7,-44.6,-42.65,.84);
box(-1483.6,-1483.1,888,948,3.4);
for(const z of [911,932])box(-1505,-1493,z-1.24,z+1.24,1.35);
ring([[-1117.94,42.45],[-1119.69,44.15],[-1128.06,35.55],[-1126.31,33.85]],2.61);
for(const [x,z] of [warning,...arkanWarnings,...separators])post(x,z,.052);
box(-56,-52.4,-48,-46.2,1.18);
for(const [x,z] of [[-775,-24],[-807,-22],[-882,-62]])box(x-.84,x+.84,z-.55,z+.55,.75);
// Transform the two villa canopies from their street-facing edges.
for(const [x,z] of [[-1471.26,360.5],[-1481.27,370.07]]){
  const len=Math.hypot(8.79,8.39);
  for(const u of [.8,6])for(const d of [5,10])post(x+(8.39*d-8.79*u)/len,z+(8.79*d+8.39*u)/len,.055,"poles");
}
for(const [x,z] of shadeFeet)post(x,z,.045,"poles");
box(-1010.8,-1009.2,-62.58,-61.42,1.82);
box(-1006.7,-1000.3,-70.1,-67.9,.67);
for(const z of [-33,-25])box(-989.5,-979.5,z-.04,z+.04,.71);
for(const x of [-989.5,-979.5])box(x-.04,x+.04,-33,-25,.71);
box(-844.1,-802.5,-67.5,-65.9,1.8);
for(let z=630;z<=671;z+=4.1)post(-1528.24,z,.1);

for(const [kind,x,z,u,v] of survey5?.features||[])
  if(kind==='waste_disposal'&&!SKIPS.some(([a,b])=>Math.hypot(a-x,b-z)<3))SKIPS.push([x,z,Math.atan2(u,v),1]);
// Shared by approaches 442/443, then the driveway at 472.
if(survey5)SKIPS.push([1542,3416,1.72,1,'full'],[1063,3903,2.65,1],[175.5,4099,-1.8,1,'full']);
for (const [x, z, a, n] of SKIPS) { const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), w = n > 1 ? 1.55 : .75; box(x - w * c - .45 * s, x + w * c + .45 * s, z - w * s - .45 * c, z + w * s + .45 * c, 1.25, 'skips'); }
SKIPS.push([-54.2,-47.1,0,1,'rubble']);
/** heaps of sand, gravel and broken block left on the empty plots, with a spread each */
export const HEAPS = []; for (const [seed, x0, x1, n, zone, z0 = -325, z1 = 325] of [[910, -325, 325, 46, ZONES[0]], [911, W0 + 5, SOUTH, 64, ZONES[1]], [912, W2 + 5, W0, 80, ZONES[2]], [913, W3 + 5, W2, 92, ZONES[3]], [914, -680, -564, 98, ZONES[4], 340, 460], [915, -770, -566, 104, ZONES[5], 470, 645], [916, -770, -566, 112, ZONES[6], 655, 834]]) { const r = rng(seed); for (let i = 0; i < 500 && HEAPS.length < n; i++) { const x = r.r(x0, x1), z = r.r(z0, z1); if (open(x, z, 3.5, zone) && HEAPS.every(h => hyp(h[0] - x, h[1] - z) > 14) && !(x > -112 && x < -78 && z > -94 && z < -50) && TREES.every(t => hyp(t[0] - x, t[1] - z) > 3)) HEAPS.push([x, z, r.r(.8, 2.3), r() * 3 | 0, r() * 1e5 | 0]); }}
// Fixed gravel banks belong outside the zone loop.
HEAPS.push([-1222,189,3.4,1,1311],[-1227,185,2.5,2,1312],[-1234,203,2.2,2,1313],[-1195,169,6.2,1,1215],[-1202,174,4,1,1217],[-1208,179,3.6,1,1218],[-1215,176,3.5,1,1216],[-1183,150,2.6,0,1201],[-1185,154,1.6,1,1202],[-1420,313,1.3,2,1203],[-768,-25,2.4,0,1204]);
HEAPS.push([-781,-16,3.8,1,782],[-788,-12,2.8,1,785],[-797,-17,3.25,1,787],
  [-816,-19,1.45,1,788],[-864,-29,1.75,0,861],[-868,-27,2.1,1,863]);
for (const [x, z, s] of HEAPS) post(x, z, s * .75, 'heaps');
/** homes keep a car on the drive */
export const YARD = []; for (const y of YARDS) { const r = rng(y.L.seed + 3), f = y.sides.find(s => s.front), m = (f.gate[0] + f.gate[1]) / 2, at = v => [f.a[0] + (f.b[0] - f.a[0]) * m / f.len + f.n[0] * v, f.a[1] + (f.b[1] - f.a[1]) * m / f.len + f.n[1] * v]; if (r() < .72) { const [x, z] = at(2.9); if (near(x + f.n[0] * 2.3, z + f.n[1] * 2.3).d > .1 && TREES.every(t => hyp(t[0] - x, t[1] - z) > 2.2) && !SKIPS.some(k => hyp(k[0] - x, k[1] - z) < 3.4) && collide(x, z, .9).every((v, i) => Math.abs(v - [x, z][i]) < .01)) YARD.push([x, z, Math.atan2(-f.n[0], -f.n[1]) + (r() < .3 ? Math.PI : 0) + r.r(-.05, .05), y.L.seed]); } }

import { arcades } from './arcade.js';
for(const [id,{start,end,bays}] of Object.entries(arcades)){
  for(let i=0;i<=bays;i++){
    const z=start+(end-start)*i/bays;
    box(-1490,-1489.56,Math.max(start,z-.12),Math.min(end,z+.12),3.5);
  }
  if(id==='3224')box(-1490,-1489.94,end-(end-start)/2,end,3.5);
}
box(-147,-109.6,-34.61,-34.41,2.26); // temporary site fence

// Abu Zaki safety rails and tile sample stands outside Al Bdoor.
for(let i=0;i<9;i++){
  if(i===4)continue;
  const x=-284.2-.7-i*1.26;
  box(x-.36,x+.36,-39.66,-39.54,.67);
}
box(-171.64,-170.6,-10.85,-10.1,1.42);
box(-163.84,-162.8,-11.38,-10.63,1.42);
box(-284.11,-283.06,-43.28,-41.87,.88);
// Shade supports at the recessed drive before the bend.
for(const u of [1.5,9.407])for(const d of [.55,5.8])
  post(-967.1+.99933*u+.03667*d,-74.7-.03667*u+.99933*d,.065);

// Hoarding along the unfinished units opposite Brilliant Homes.
for(const [a,e,z] of [[-537.4,-520.5,-19.4],[-520,-497,-19.6]])
  box(a,e,z-.09,z+.09,2.32);
