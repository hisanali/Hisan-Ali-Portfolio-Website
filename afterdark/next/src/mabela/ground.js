// The ground of Al Ma'bela as numbers, shared by feet, tyres, traffic, the camera and the scenery. The land here is flat gravel plain; what stands on it does not follow the axes, so walls are rings of points.
import { northWays } from './safa-plan.js';
import { ROADS, OUTLINES } from './data.js';
import { links } from './links.js';
import { deliveryWays } from './warehouse-data.js';
export const survey5 = globalThis.mabelaSurvey;
export const LIMIT = { x0: -1640, x1: 1500, z0: -338, z1: 1250 };
// Southern edge of the industrial road survey.
const steps = [[-776,-175]];
/** the land reaches further inland only along Road 10: a strip from the west edge to INNER.x, past INNER.z */
export const INNER = { x: -560, z: 338 };
// Forecourt opposite the workshop lane, up to the warehouse walls.
const eastApron = (x,m) => x>1112+m && x<1296-m;
// Cross street beside Quick Service Centre, bounded by the two corner blocks.
const crossing = (x,z,m) => x>1178+m && x<1280-m && z>189+m && z<212-m;
const eastLimit = (x,m) => x>=1215+m && x<=1239-m ? 201 : 83;
/** inside the walkable land by at least m */
export const inland = (x, z, m = 0) => steps.every(([a,b])=>x>a+m||z>b+m) && (x < 338 - m || Math.abs(z) < 74 - m || crossing(x,z,m) || (eastApron(x,m) && z > 0 && z < eastLimit(x,m) - m)) && x > LIMIT.x0 + m && x < LIMIT.x1 - m && z > LIMIT.z0 + m && z < (x < INNER.x - m ? LIMIT.z1 : x < -260-m ? 498 : INNER.z) - m;
// the harbour's stairs and terraces, which this place does not have
const NO = 9000; export const STAIR = { x0: NO, x1: NO + 1, z0: NO, z1: NO + 1, n: 1, run: 1, rise: 0 }, TERRACE = { ...STAIR, y: 0 }, RAMP = STAIR, CURB = { z0: NO, z1: NO, y: 0 }, STREET = { x0: LIMIT.x0, x1: LIMIT.x1 }, FRONT = NO, BEACH = { x0: NO, x1: NO + 1, z0: NO, z1: NO + 1 }, BEACHES = [BEACH, BEACH], LAND = [], KIOSK = [NO, NO], BEACHED = [];
export const BAYS = [], CROSS = [], BENCHES = [], LAMPS = [], PALMS = [];
/** half the width of the tarmac: through street, side street, lane behind the shops, track */
export const HALF = { s: 7, t: 5.4, r: 3.6, v: 2.7, k: 1.7 };

const CELL = 24, grid = new Map(), key = (a, b) => a * 4096 + b, G = v => Math.floor(v / CELL) + 2048, NONE = { flat: [], box: [], post: [], ring: [], way: [] }, owned = new Map();
const at = (x, z) => grid.get(key(G(x), G(z))) || NONE;
function put(kind, o, x0, x1, z0, z1, owner) { for (let a = G(x0); a <= G(x1); a++) for (let b = G(z0); b <= G(z1); b++) { const k = key(a, b); let c = grid.get(k); if (!c) grid.set(k, c = { flat: [], box: [], post: [], ring: [], way: [] }); c[kind].push(o); } if (owner) { if (!owned.has(owner)) owned.set(owner, new Set()); owned.get(owner).add(o); } return o; }
const span = p => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } return [x0, x1, z0, z1]; };
export const patch = (r, owner) => put('flat', r, r.x0, r.x1, r.z0, r.z1, owner);
export const road = (x0, x1, z0, z1, owner, y = 0) => patch({ x0, x1, z0, z1, y, road: 1 }, owner);
/** something solid; h is its top, so the camera can look over low walls */
export const box = (x0, x1, z0, z1, h = 9, owner, y = 0) => put('box', { x0, x1, z0, z1, h, y }, x0 - 1.4, x1 + 1.4, z0 - 1.4, z1 + 1.4, owner);
export const post = (x, z, r, owner) => put('post', { x, z, r }, x - r - 1.4, x + r + 1.4, z - r - 1.4, z + r + 1.4, owner);
/** a solid outline [[x, z] ...], any shape, any direction */
export const ring = (p, h = 9, owner, y = 0) => { const [x0, x1, z0, z1] = span(p); return put('ring', { p, h, y }, x0 - 1.4, x1 + 1.4, z0 - 1.4, z1 + 1.4, owner); };
/** a straight piece of wall from a to b, `t` thick */
export const wall = (a, b, t = .2, h = 2, owner) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l * t / 2, z = (b[0] - a[0]) / l * t / 2; return ring([[a[0] + x, a[1] + z], [b[0] + x, b[1] + z], [b[0] - x, b[1] - z], [a[0] - x, a[1] - z]], h, owner); };
export function release(owner) { const s = owned.get(owner); if (!s) return; for (const c of grid.values()) for (const k of ['flat', 'box', 'post', 'ring']) if (c[k].some(o => s.has(o))) c[k] = c[k].filter(o => !s.has(o)); owned.delete(owner); }
export const MOVING = new Set();
export const pairs = f => { const p = []; for (let i = 0; i < f.length; i += 2) p.push([f[i], f[i + 1]]); return p; };
/** ways the photograph shows as driven gravel with no tarmac on them */
const BARE = new Set([264, 267, 271, 272, 273, 277, 278, 279, 280, 281, 284, 285, 295, 300, 301, 302, 303, 304, 305, 306, 307, 312, 313, 314, 316, 317]);
// Two narrow service lanes flank Al Awami. The default 5.4 m road
// would leave less than the width of the building between them.
const laneWidth = { 117: 2, 118: 2 };
export const WAYS = [...ROADS,...northWays,...deliveryWays,...links, ['v',[-317.1,451.4,-403.7,449.5,-502.4,447.4,-569.5,444.4],5.4]].map(([k, f, width], id) => ({ id, k, w: width ?? laneWidth[id] ?? HALF[k], p: pairs(f), bare: BARE.has(id) }));
for (const w of WAYS) for (let i = 1; i < w.p.length; i++) { const [a, b] = [w.p[i - 1], w.p[i]], m = 30; put('way', { a, b, w: w.w, k: w.k, id: w.id }, Math.min(a[0], b[0]) - m, Math.max(a[0], b[0]) + m, Math.min(a[1], b[1]) - m, Math.max(a[1], b[1]) + m); }
export const toSeg = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], q = dx * dx + dz * dz, t = q ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / q)) : 0; return [Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t), t]; };
/** the nearest tarmac within about 30 m: how far its edge is (below nought: on it), and which street */
export function near(x, z, skip = '', pavedOnly = false) { let d = 99, k = null; for (const s of at(x, z).way) { if (pavedOnly && BARE.has(s.id) || skip.includes(s.k)) continue; const e = toSeg(x, z, s.a, s.b)[0] - s.w; if (e < d) { d = e; k = s; } } return { d, s: k }; }

const ins = (r, x, z) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1;
const slope = (r, x, z) => r.f ? r.f(x, z) : r.axis === 'x' ? r.y + (r.y1 - r.y) * (x - r.x0) / (r.x1 - r.x0) : r.axis === 'z' ? r.y + (r.y1 - r.y) * (z - r.z0) / (r.z1 - r.z0) : r.y;
export function height(x, z) { const f = at(x, z).flat; for (let i = f.length - 1; i >= 0; i--) if (ins(f[i], x, z)) return slope(f[i], x, z); return 0; }
export const surface = (x, z) => { const f = at(x, z).flat; for (let i = f.length - 1; i >= 0; i--) if (ins(f[i], x, z)) return f[i].road ? 'road' : f[i].kind || 'pave'; return near(x, z, '', true).d < 0 ? 'road' : 'earth'; };
export function normal(x, z) { const h = height(x, z), e = .12, a = height(x + e, z), b = height(x - e, z), c = height(x, z + e), d = height(x, z - e); let sx = Math.abs(a - h) > Math.abs(b - h) ? (h - b) / e : (a - h) / e, sz = Math.abs(c - h) > Math.abs(d - h) ? (h - d) / e : (c - h) / e; if (Math.abs(sx) > .7) sx = 0; if (Math.abs(sz) > .7) sz = 0; const l = Math.hypot(sx, 1, sz); return [-sx / l, 1 / l, -sz / l]; }
export const onStairs = () => false;
/** keep a whole shoe on one side of a raised edge */
export function foothold(x, z, fx, fz) {
  for (const r of at(x, z).flat) {
    if (r.f) continue;
    if (x < r.x0 - .3 || x > r.x1 + .3 || z < r.z0 - .3 || z > r.z1 + .3) continue;
    for (const [ax, e, low] of [[1, r.z0, 1], [1, r.z1, -1], [0, r.x0, 1], [0, r.x1, -1]]) {
      const p = ax ? z : x, f = ax ? fz : fx, d = p - e; if (Math.abs(d) > .2) continue;
      const A = ax ? height(x, e - .05) : height(e - .05, z), B = ax ? height(x, e + .05) : height(e + .05, z); if (Math.abs(A - B) < .05) continue; // flush: no edge here
      const lowSide = A < B ? -1 : 1, set = v => ax ? [x, v] : [v, z];
      if (Math.abs(f) > .4) { const g = Math.sign(f); if (d * g > -.11 && d * g < .19) return set(e + g * (d * g < .04 ? -.11 : .19)); } // ball sits .09 behind the toe tip and .17 in front of the heel
      else if (Math.abs(d) < .10) return set(e - lowSide * .10); // walking along a kerb: keep the whole shoe on top
    }
  }
  return [x, z];
}
const inRing = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, zi] = p[i], [xj, zj] = p[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
export const within = inRing;
function out(p, x, z, r) { let bd = 1e9, bx = 0, bz = 0, nx = 0, nz = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[j], b = p[i], [d, t] = toSeg(x, z, a, b); if (d < bd) { bd = d; bx = a[0] + (b[0] - a[0]) * t; bz = a[1] + (b[1] - a[1]) * t; nx = b[1] - a[1]; nz = a[0] - b[0]; } } const c = inRing(p, x, z); if (!c && bd >= r) return null; let dx = x - bx, dz = z - bz, l = Math.hypot(dx, dz); if (l < 1e-4) { l = Math.hypot(nx, nz) || 1; dx = nx; dz = nz; if (inRing(p, bx + dx / l * .02, bz + dz / l * .02)) { dx = -dx; dz = -dz; } } else if (c) { dx = -dx; dz = -dz; } return [bx + dx / l * r, bz + dz / l * r]; }
/** push a circle out of everything solid */
export function collide(x, z, r = .27, self, y = 0) {
  if(survey5){
    const d=Math.hypot(x,z);
    if(d>5000-r){x*=(5000-r)/d;z*=(5000-r)/d;}
  }else{
  if(x>1178-r && x<1280+r && z>189-r){
    x=Math.max(1178+r,Math.min(1280-r,x));
    if(x<1215+r || x>1239-r)z=Math.max(189+r,z);
    z=Math.min(212-r,z);
  }else if (eastApron(x,r) && z>0) {
    // Slide along either curb instead of snapping back to the service road.
    if(z>83-r && x>=1215-r && x<=1239+r){
      if(x<1215+r && 1215-x<z-83)x=1215+r;
      if(x>1239-r && x-1239<z-83)x=1239-r;
    }
    z=Math.min(z,eastLimit(x,r)-r);
  }
  else if (x > 338-r && Math.abs(z) > 74-r) {
    if (x-338 < Math.abs(z)-74) x=338-r; else z=Math.sign(z)*(74-r);
  }
  for(const [a,b] of steps) if(x<a+r && z<b+r){ if(a-x<b-z)x=a+r;else z=b+r; }
  x = Math.min(LIMIT.x1 - r, Math.max(LIMIT.x0 + r, x)); z = Math.min(LIMIT.z1 - r, Math.max(LIMIT.z0 + r, z)); for(const [a,b] of [[INNER.x,498],[-260,INNER.z]]) if(x>a-r&&z>b-r){if(x-a<z-b)x=a-r;else z=b-r;}
  }
  for (let k = 0; k < 2; k++) { const c = at(x, z);
    for (const b of c.box) { if (b.y > y + 1.9) continue; const nx = Math.min(b.x1, Math.max(b.x0, x)), nz = Math.min(b.z1, Math.max(b.z0, z)), dx = x - nx, dz = z - nz, d = dx * dx + dz * dz; if (d >= r * r) continue; if (d > 1e-9) { const l = Math.sqrt(d); x = nx + dx / l * r; z = nz + dz / l * r; } else { const e = [x - b.x0, b.x1 - x, z - b.z0, b.z1 - z], m = Math.min(...e); if (m === e[0]) x = b.x0 - r; else if (m === e[1]) x = b.x1 + r; else if (m === e[2]) z = b.z0 - r; else z = b.z1 + r; } }
    for (const o of c.ring) { if (o.y > y + 1.9) continue; const q = out(o.p, x, z, r); if (q) [x, z] = q; }
    for (const p of c.post) { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz), m = p.r + r; if (d < m) { if (d < 1e-4) x += m; else { x = p.x + dx / d * m; z = p.z + dz / d * m; } } }
    for (const m of MOVING) { if (m === self || m.who && m.who === self || m.r && self?.hl) continue; if (Math.abs(m.x - x) > 5 || Math.abs(m.z - z) > 5) continue; [x, z] = push(m, x, z, r); } }
  return [x, z];
}
export function push(m, x, z, r) {
  if (m.r) { const dx = x - m.x, dz = z - m.z, d = Math.hypot(dx, dz), q = m.r + r; return d < q && d > 1e-4 ? [m.x + dx / d * q, m.z + dz / d * q] : [x, z]; }
  const s = Math.sin(m.yaw), c = Math.cos(m.yaw), dx = x - m.x, dz = z - m.z, a = dx * c - dz * s, b = dx * s + dz * c, na = Math.max(-m.hw, Math.min(m.hw, a)), nb = Math.max(-m.hl, Math.min(m.hl, b)); let ea = a - na, eb = b - nb; const d = ea * ea + eb * eb; if (d >= r * r) return [x, z]; let A, B; if (d > 1e-9) { const l = Math.sqrt(d); A = na + ea / l * r; B = nb + eb / l * r; } else if (m.hw - Math.abs(a) < m.hl - Math.abs(b)) { A = (a < 0 ? -1 : 1) * (m.hw + r); B = b; } else { A = a; B = (b < 0 ? -1 : 1) * (m.hl + r); } return [m.x + A * c + B * s, m.z - A * s + B * c];
}
export function solid(x, y, z) { const c = at(x, z); for (const b of c.box) if (y < b.h && y > b.y - .1 && x > b.x0 - .12 && x < b.x1 + .12 && z > b.z0 - .12 && z < b.z1 + .12) return true; for (const o of c.ring) if (y < o.h && y > o.y - .1 && inRing(o.p, x, z)) return true; return y < height(x, z) + .14; }
export { OUTLINES };

// OSM traffic_calming=bump nodes 8644525869–72. Profile estimated in metres.
export const mappedBumps = [
  [-292.5,-31.56,-1,-.025,5.25], // striped hump between Abu Zaki and RAK, July 2024
  [-1180.7,114.7,-.72,.694],[-980.1,-49.1,-1,-.024],
  [-1050.3,-93.1,-.692,-.722],[-1094.8,-139.6,-.692,-.722],
  // Street View at 23.6462496,58.0915405 and 23.6348702,58.0940171.
  [-411,-34.6,-1,-.025,5.2],[-1510.38,667,-.026,1,3.45]
].map(([x,z,u,v,w=3.45])=>[x,z,u/Math.hypot(u,v),v/Math.hypot(u,v),w]);
for(const [key,x,z,u,v,w] of survey5?.features||[]){
  if(key==='hump'&&!mappedBumps.some(([a,b])=>Math.hypot(a-x,b-z)<12))mappedBumps.push([x,z,u,v,w]);
}
for(const [x,z,u,v,w] of mappedBumps){
  const r=Math.ceil(Math.hypot(w,1.5));
  patch({x0:x-r,x1:x+r,z0:z-r,z1:z+r,road:true,f:(a,b)=>{
    const along=Math.abs((a-x)*u+(b-z)*v),across=Math.abs((b-z)*u-(a-x)*v);
    return across>w?0:.075*Math.max(0,Math.min(1,(1.5-along)/.8));
  }});
}

// OSM way 327200940 traces the circulating lane, ~30 m radius.
// Leave the road and its inner shoulder clear of the raised kerb.
export const EMAAR={x:-780.4,z:1118.3,r:23.5};
post(EMAAR.x,EMAAR.z,EMAAR.r);

// Keep survey roads separate from the authored traffic network.
export function indexSurvey(){
  for(const [h,p] of survey5.buildings)ring(p,h||4.1);
  for(const [k,p] of survey5.outdoors)if(['gate','wall','fence'].includes(k)){
    for(let i=1;i<p.length;i++)wall(p[i-1],p[i],.2,k==='fence'?1.68:2.05);
  }
  let id=WAYS.length;
  // Level paved aisle, with clearance to the curved road edge.
  patch({x0:339.2,x1:359.4,z0:42,z1:67.3,y:0,kind:'pave'});
  patch({x0:1186.4,x1:1193.5,z0:4510,z1:4545,y:.039,kind:'pave'});
  // Liaqat display racks below the centre of the Al Hossam sign.
  box(339.35,340.86,50.15,55.42,1.65);
  // Coffee terrace on the east wall of the block at pin 436.
  for(const z of [2503.5,2509.6])wall([1299.6,z],[1305,z-.2],.12,.92);
  for(const z of [2503.3,2507.4])wall([1305,z],[1305,z+2],.12,.92);
  for(const z of [2504.5,2508.5])box(1301.7,1302.6,z-.6,z+.6,.84);
  for(const line of survey5.utility?.localLines||[])for(const [x,z] of line)post(x,z,.14);
  for(const [kind,x,z] of survey5.utility?.items||[])post(x,z,kind==='block'?.65:.065);
  for(const [x,z] of survey5.utility?.towers||[])for(const a of [-3,3])for(const c of [-3,3])post(x+a,z+c,.48);
  for(const [w,p,k,material] of survey5.roads){
    if(material==='unpaved'||(!material&&k==='track'))BARE.add(id);
    for(let i=1;i<p.length;i++){
      const a=p[i-1],b=p[i],pad=w+6;
      put('way',{a,b,w,k,id},Math.min(a[0],b[0])-pad,Math.max(a[0],b[0])+pad,
        Math.min(a[1],b[1])-pad,Math.max(a[1],b[1])+pad);
    }
    id++;
  }
}
