import {survey5} from './ground.js';
import {SurveyStream} from './radius.js';
import {gravelCourt,longCanopy,villaTruck,twinDrive,gardenCourt,bendDetails,roseShades,roseBush} from './bend.js';
import {arkanLot,shadesAndSign,rubbleSkip,playCorner,truckCourt,container} from './west-street.js';
import {roadParking} from "./halban-north.js";
// Building the block around the player: what is close is drawn in full, a square at a time; everything else is one light copy of the same walls, colours and windows.
import * as THREE from 'three';
import { vergeSigns } from './row8.js';
import { streetSheet } from './delivery-fronts.js';
import { Build, fuse, place } from '../build.js';
import { rng } from '../build-rng.js';
import { D, lay } from '../decals.js';
import { palmMesh } from '../props.js';
import { farTrees } from '../trees.js';
import { PLOTS, YARDS, residentialYards, MOSQUE, masjid } from './plan.js';
import { promoted, oldRoad } from './safa-plan.js';
import { FAR, FARROADS } from './data.js';
import { EMAAR, mappedBumps, WAYS, HALF, toSeg, near, pairs } from './ground.js';
import { BEYOND } from './ground-draw.js';
import { POSTS, TREES, SKIPS, HEAPS } from './map.js';
import { RING } from './net-plan.js';
import { mass, raise, yard, design } from './houses.js';
import { outside } from './outside.js';
import { row, ownWall, isRow, FRONT_GLOW } from './row13.js';
import { mosque, mosqueFar } from './mosque.js';
import { hotel, hotelFar, hotelWash, HOTEL_GLOW, KITCHEN_GLOW } from './special.js';

const CELL = 75, PI = Math.PI, hyp = Math.hypot, cells = new Map();
const cell = (x, z) => { const i = Math.floor(x / CELL), j = Math.floor(z / CELL), k = i + ',' + j; let c = cells.get(k); if (!c) cells.set(k, c = { k, x: (i + .5) * CELL, z: (j + .5) * CELL, plots: [], yards: [], posts: [], trees: [], skips: [], heaps: [], paint: [] }); return c; };
for (const L of PLOTS) if (L.kind !== 'bella') cell(L.x, L.z).plots.push(L); for (const Y of [...YARDS,...residentialYards]) cell(Y.L.x, Y.L.z).yards.push(Y);
for (const p of POSTS) cell(p[0], p[1]).posts.push(p); for (const t of TREES) cell(t[0], t[1]).trees.push(t); for (const s of SKIPS) cell(s[0], s[1]).skips.push(s); for (const h of HEAPS) cell(h[0], h[1]).heaps.push(h);
const span = L => L.box ||= [Math.min(...L.p.map(q => q[0])), Math.max(...L.p.map(q => q[0])), Math.min(...L.p.map(q => q[1])), Math.max(...L.p.map(q => q[1]))];

/** white lines: [x, z, along x, z, length, width, how worn]; broken wherever another street crosses */
{ const cross = (w, x, z, dx, dz, m) => WAYS.some(o => o !== w && Math.abs(o.p[0][0] - x) < 900 && o.p.some((p, i) => { if (!i) return 0; const a = o.p[i - 1], l = hyp(p[0] - a[0], p[1] - a[1]) || 1; return Math.abs((p[0] - a[0]) / l * dx + (p[1] - a[1]) / l * dz) < .9 && toSeg(x, z, a, p)[0] < o.w + m; }));
  for (const w of WAYS) { if (w.k !== 't' && w.k !== 'r' && w.w < 3.6) continue; const big = w.k === 't' || w.w >= 5.4, lines = big ? [[0, 3, 9], [-w.w + .35, 0, 3], [w.w - .35, 0, 3]] : [[0, 1.6, 7.5]]; let s0 = 0; const r = rng(w.id * 31 + 5), faint = r() < .55; if (!big && faint) continue;
    for (let i = 1; i < w.p.length; i++) { const [a, b] = [w.p[i - 1], w.p[i]], l = hyp(b[0] - a[0], b[1] - a[1]); if (l < .2) continue; const dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l; for (const [o, dash, step] of lines) { const len = dash || step; for (let s = dash ? (step - s0 % step) % step : 0; s < l - .3; s += step) { const m = Math.min(l, s + len), c = (s + m) / 2, x = a[0] + dx * c - dz * o, z = a[1] + dz * c + dx * o; if (x < -1640 || x > 1500 || z < -345 || z > (x < -556 ? 1250 : x < -260 ? 498 : 345) || cross(w, x, z, dx, dz, dash ? 1 : 1.5) || hyp(x - RING.x, z - RING.z) < 24) continue; if (o && near(x - dz * Math.sign(o) * .9, z + dx * Math.sign(o) * .9).d < -.05) continue; const intensity=r.r(.62,.95)*(big?1:.8);
      // Worn centre marks and no solid shoulder stripes past Arkan and Abu Zaki.
      const shops=x<-145&&x>-321&&Math.abs(z-(-24.3+.025*x))<6.4&&Math.abs(dx)>.98;
      if(shops&&(o||Math.abs(x+292.5)<3.2))continue;
      cell(x,z).paint.push([x,z,dx,dz,m-s,big?.13:.1,shops?intensity*.65:intensity]); } } s0 += l; } } }
/** speed humps where homes line the street, and give-way bars at the main road */
import { within } from './ground.js';
import { byId } from './plan.js';
import { infill } from './housing.js';
import { deliveryLots, deliveryRoute } from './warehouse-data.js';
// Keep only mapped and observed humps along delivery routes.
import { drives } from './drives.js';
const guided=[deliveryRoute,...Object.values(drives)];
const onDelivery=(x,z)=>guided.some(line=>line.some((p,i)=>i&&toSeg(x,z,line[i-1],p)[0]<8));
for(const h of mappedBumps)(cell(h[0],h[1]).humps ||= []).push(h);
const HUMPS = []; { const r = rng(88); for (const w of WAYS) if (w.k === 'r') for (let i = 1; i < w.p.length; i++) { const [a, b] = [w.p[i - 1], w.p[i]], l = hyp(b[0] - a[0], b[1] - a[1]); if (l < 55 || r() > .42) continue; const t = r.r(.35, .65), x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; if (!onDelivery(x,z) && x > -692 && x < 330 && Math.abs(z) < 330 && HUMPS.every(h => hyp(h[0] - x, h[1] - z) > 60)) { HUMPS.push([x, z, (b[0] - a[0]) / l, (b[1] - a[1]) / l]); (cell(x, z).humps ||= []).push(HUMPS.at(-1)); } } }

const ribbon = (b, m, x, z, dx, dz, l, w, y, c) => { const p = dx * l / 2, q = dz * l / 2, u = -dz * w / 2, v = dx * w / 2; b.quad(m, [x - p + u, y, z - q + v], [x + p + u, y, z + q + v], [x + p - u, y, z + q - v], [x - p - u, y, z - q - v], c); };
function hump(b, [x, z, dx, dz, W=3.45]) { if(x===-292.5||x===-980.1){
    // Clip each faded diagonal stripe to the width of the asphalt.
    for(const [a,h,c,k] of [[-1.5,.006,-.7,.075],[-.7,.075,.7,.075],[.7,.075,1.5,.006]]){
      const p=(s,v,y)=>[x+dx*s-dz*v,y,z+dz*s+dx*v];
      b.quad('stone',p(a,W,h),p(c,W,k),p(c,-W,k),p(a,-W,h),0x69655e);
      const edge=(s,u,y)=>p(s,Math.max(-W,Math.min(W,u+s*(x===-980.1?.14:.68))),y+.003);
      for(let u=-W-1.1;u<W+1.1;u+=.72){
        const slope=x===-980.1?.14:.68;
        if(u+.31+c*slope<=-W||u+a*slope>=W)continue;
        b.quad('paint',edge(a,u+.31,h),edge(c,u+.31,k),edge(c,u,k),edge(a,u,h),x===-980.1?0xb49a61:0xc6a356);
      }
    }
    return;
  }
  const N = W>4?13:9; for (const [o, h0, e, h1] of [[-1.5, .006, -.7, .075], [-.7, .075, .7, .075], [.7, .075, 1.5, .006]]) for (let i = 0; i < N; i++) { const u0 = -W + 2 * W * i / N, u1 = u0 + 2 * W / N, P = (s, u, y) => [x + dx * s - dz * u, y, z + dz * s + dx * u]; b.quad('stone', P(o, u1, h0), P(e, u1, h1), P(e, u0, h1), P(o, u0, h0), i % 2 ? (W>4?0xb89853:z===667?0x948360:0xcfa43c) : 0x4a4844); } }
/** a galvanised street light with a thin tapering pole, hand hole, bracket and flat lantern */
function post(b, [x, z, dx, dz, h, arm], n) { b.at(place(x, 0, z, Math.atan2(dx, dz))); const c = n % 7 === 3 ? 0x8f9695 : 0xa9afae; b.box('stone', -.28, .28, 0, .09, -.28, .28, 0xa79f90, 'b'); b.cyl('metal', 0, .09, 0, .16, .16, .03, 12, c); b.cyl('metal', 0, .1, 0, .095, .05, h - .3, 12, c); b.box('metal', -.05, .05, .7, 1.05, .07, .1, 0x7f8685); for (const [u, v] of [[.12, .12], [-.12, .12], [.12, -.12], [-.12, -.12]]) b.cyl('metal', u, .1, v, .014, .014, .06, 6, 0x6d6c68); let p = [0, h - .3], N = 6; for (let i = 1; i <= N; i++) { const t = i / N, q = [arm * t, h - .3 + .3 * Math.sin(t * PI / 2)], l = hyp(q[0] - p[0], q[1] - p[1]), g = new THREE.CylinderGeometry(.035, .035, l + .01, 8).rotateX(Math.atan2(q[0] - p[0], q[1] - p[1])); b.geo('metal', g, c, place(0, (p[1] + q[1]) / 2, (p[0] + q[0]) / 2)); p = q; } b.box('metal', -.13, .13, h - .05, h + .05, arm - .15, arm + .5, 0x8a9190); b.box('glow', -.1, .1, h - .062, h - .05, arm - .02, arm + .42, 0xffffff, 't'); if (n % 5 === 2) { b.box('plain', -.17, .17, 2.1, 2.55, .085, .1, [0x1d4f86, 0xd8d3c6, 0x9a2f27][n % 3]); b.box('plain', -.13, .13, 2.15, 2.5, .1, .104, 0xf1eee4); } b.at(null); }
/** the municipality's wheeled skip: dented green steel, black lid ajar, bags beside it */
function skip(b, [x, z, a, n,style], s) {
  if(style==='rust'){
    b.at(place(x,0,z,a));
    b.box('metal',-.72,.72,.08,1.39,-.51,.51,0x9f623f);
    for(const s of [-1,1]){
      b.box('metal',s*.66-.05,s*.66+.05,.02,1.51,-.57,.57,0x795133);
      b.box('metal',-.59,.59,.89,1.25,s*.52-.02,s*.52+.02,0x704633);
      b.box('metal',-.39,.39,1.05,1.18,s*.55-.01,s*.55+.01,0x392f26);
    }
    for(let i=0;i<7;i++)b.box('metal',-.73,.73,1.39+i*.055,1.45+i*.055,-.52+i*.055,.52-i*.055,0x805638);
    b.at(null);return;
  }
  if(style==='rubble'){b.at(place(x,0,z,a));rubbleSkip(b);b.at(null);return;}
 const r = rng(s * 13 + 3); for (let i = 0; i < n; i++) { const c = style?(style==="grey"?0x898773:0x292c2b):r.pick([0x3f6b4a, 0x37614a, 0x4a7350, 0x60705f]), X = n > 1 ? (i - .5) * 1.62 : 0; b.at(place(x, 0, z, a).multiply(place(X, 0, 0, r.r(-.08, .08)))); const P = (u, y, v) => { const k = .82 + .18 * (y - .2) / .9; return [u * .68 * k, y, v * .5 * k]; }, A = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let j = 0; j < 4; j++) { const [p, q] = [A[j], A[(j + 1) % 4]]; b.quad('metal', P(q[0], .2, q[1]), P(p[0], .2, p[1]), P(p[0], 1.1, p[1]), P(q[0], 1.1, q[1]), c); } for (let u = -.5; u < .6; u += .25) for (const v of [-.49, .47]) b.box('metal', u - .02, u + .02, .24, 1.06, v - .02, v + .02, c, 'tb'); if(style){
    for(const side of [-1,1]){
      const z=side*.509;
      b.box('metal',-.22,.22,.58,.84,z-.01,z+.01,0xb7b9ae);
      b.box('metal',-.204,.204,.594,.826,z-.013,z+.013,0x313639);
      for(let i=-2;i<=2;i++)b.box('plain',i*.056-.011,i*.056+.012,.658,.764,z-.016,z+.016,0xadafa6);
    }
  }
  b.box('metal', -.72, .72, 1.06, 1.12, -.54, .54, c, ''); for (const e of [-1, 1]) { b.cyl('metal', e * .8, .84, 0, .035, .035, .06, 8, 0x8a8c88); b.box('metal', e * .74 - .06, e * .74 + .06, .8, .9, -.03, .03, 0x787a76); } const open = style==="full"||r() < .55; b.quad('dark', [-.7, 1.13, .52], [.7, 1.13, .52], [.7, open ? 1.75 : 1.24, open ? .72 : -.52], [-.7, open ? 1.75 : 1.24, open ? .72 : -.52], 0x2c2e2e); b.quad('dark', [.7, 1.12, .53], [-.7, 1.12, .53], [-.7, open ? 1.74 : 1.23, open ? .73 : -.51], [.7, open ? 1.74 : 1.23, open ? .73 : -.51], 0x242626); if (open) b.box('dark', -.62, .62, .9, 1.02, -.45, .45, 0x1b1a18, 'bnsew'); for (const u of [-.5, .5]) for (const v of [-.36, .36]) b.geo('dark', new THREE.CylinderGeometry(.1, .1, .06, 12).rotateZ(PI / 2), 0x3a3a38, place(u, .1, v)); }
  b.at(place(x, 0, z, a)); for (let i = 0; i < 1 + r() * 4; i++) { const g = new THREE.SphereGeometry(r.r(.17, .3), 9, 7), P = g.attributes.position; for (let k = 0; k < P.count; k++) { const q = 1 + .16 * Math.sin(P.getX(k) * 31 + i) * Math.cos(P.getZ(k) * 27); P.setXYZ(k, P.getX(k) * q, Math.max(-.12, P.getY(k)) * .85 * q, P.getZ(k) * q); } g.computeVertexNormals(); b.geo('plain', g, r.pick([0x23262a, 0xe9e7e0, 0x2f5f96, 0x24272b]), place(r.r(-1, 1) * (n + .5), .13, r() < .6 ? -.85 : .8, r() * 6)); } for (let i = 0; i < 3; i++) if (r() < .6) { const u = r.r(-1.8, 1.8), v = -.9; b.at(place(x, 0, z, a).multiply(place(u, 0, v, r() * 6))); b.box('stone', -.24, .24, 0, r.r(.12, .34), -.17, .17, 0xb08a5c, 'b'); } b.at(null); lay(b, D.spill, x, .012, z, 2.6 + n, 2.4, a); }
/** builders' leavings: a slumped cone of sand or gravel, or broken block and tile */
function heap(b, [x, z, s, k, seed]) { const r = rng(seed); if (k < 2) { const g = new THREE.CylinderGeometry(0, s, s * .55, 22, 7), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const X = P.getX(i), y = P.getY(i) + s * .275, Z = P.getZ(i), a = Math.atan2(Z, X), t = y / (s * .55), q = 1 + .2 * Math.sin(a * 3 + seed) + .1 * Math.sin(a * 7 + y * 9), f = t > .8 ? 1 - (t - .8) * 1.1 : 1; P.setXYZ(i, X * q, y * f - .02, Z * q * (1.15)); } g.computeVertexNormals(); b.geo('sand', g, k ? 0xb5ada0 : 0xe2c190, place(x, 0, z, r() * 6)); if (k) for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = s * r.r(.5, 1.5); const q = new THREE.IcosahedronGeometry(r.r(.03, .09), 0); b.geo('stone', q, 0x9d958a, place(x + Math.cos(a) * d, .03, z + Math.sin(a) * d, r() * 6)); } return; }
  for (let i = 0; i < 44; i++) { const a = r() * 6.28, d = s * Math.sqrt(r()) * 1.1, y = Math.max(0, (s - d) * .34) * r.r(.6, 1), whole = r() < .4; b.at(place(x + Math.cos(a) * d, y, z + Math.sin(a) * d, r() * 6).multiply(new THREE.Matrix4().makeRotationZ(r.r(-.5, .5)))); const w = whole ? .2 : r.r(.05, .16); b.box(i % 5 === 3 ? 'plain' : 'stone', -w, w, 0, whole ? .19 : r.r(.05, .14), -.1, .1, i % 5 === 3 ? 0xe8e4da : i % 7 === 1 ? 0xb5704e : 0xa9a49b); } b.at(null); }
/** the round island: painted kerb, gravel, a planted ring and a tall date palm bed in stone */
export const ISLE = 9.6;
const emaarCell=cell(EMAAR.x,EMAAR.z);
function isle(b,centre=RING,radius=ISLE) { const { x, z } = centre, N = centre===RING?56:120; b.at(place(x, 0, z)); for (let i = 0; i < N; i++) { const a = i / N * PI * 2, e = (i + 1) / N * PI * 2, P = (R, t, y) => [Math.cos(t) * R, y, Math.sin(t) * R], c = i % 2 ? 0xe9e6dc : 0x34332f; b.quad('stone', P(radius, e, 0), P(radius, a, 0), P(radius - .04, a, .16), P(radius - .04, e, .16), c); b.quad('stone', P(radius - .04, e, .16), P(radius - .04, a, .16), P(radius - .3, a, .16), P(radius - .3, e, .16), c); } const disc = (m, R0, R1, y, c, w = 0) => { const g = new THREE.RingGeometry(R0, R1, 56, 3).rotateX(-PI / 2), P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) { U.setXY(i, P.getX(i), P.getZ(i)); if (w) P.setY(i, .04 * Math.sin(P.getX(i) * 2.1) * Math.cos(P.getZ(i) * 1.7)); } g.computeVertexNormals(); b.geo(m, g, c, place(0, y, 0)); }; disc('sand', 5.2, radius - .28, .15, 0xd9c09a, 1); disc('pave', 3.3, 5.2, .19, 0xf0dcc0); b.geo('stone', new THREE.CylinderGeometry(3.3, 3.45, .55, 40), 0xcdb48c, place(0, .275, 0)); b.geo('stone', new THREE.CylinderGeometry(3.5, 3.5, .1, 40), 0xe4d4b6, place(0, .58, 0)); disc('sand', 0, 3.2, .64, 0x9a7a58, 1); b.at(null); }

/** low spots, tyre marks and litter on the streets of one square */
function wear(b, c) { const r = rng(Math.abs(c.x * 7 + c.z * 13) | 0); for (let i = 0; i < 34; i++) { const x = c.x + r.r(-.5, .5) * CELL, z = c.z + r.r(-.5, .5) * CELL, q = near(x, z), a = r() * 6.28; if (q.d < -.9) { const k = r(); lay(b, k < .3 ? D.web : k < .5 ? D.seal : k < .72 ? D.oil : k < .8 ? D.cover : D.spill, x, .012, z, k > .72 && k < .8 ? .7 : r.r(.8, 2.2), k > .72 && k < .8 ? .7 : r.r(.8, 2.4), a); } else if (q.d > .1 && q.d < 1.6) lay(b, r() < .6 ? D.drift : D.leaves, x, .011, z, r.r(1.4, 3.6), r.r(.8, 1.6), a, 0xfff2dc); } }
function* detail(W, c, tier, g) {
  const b = new Build(); const flush = function* () { const all = b.b; b.b = {}; for (const [m, B] of Object.entries(all)) { b.b = { [m]: B }; b.done(g, W.m); b.b = {}; yield; } };
  for (const [x, z, dx, dz, l, w, k] of c.paint) ribbon(b, 'paint', x, z, dx, dz, l, w, .014, [k, k, k * .97].reduce((s, v) => s << 8 | Math.round(v * 238), 0)); for (const h of c.humps || []) hump(b, h); c.posts.forEach((p, i) => post(b, p, i + Math.abs(p[0] | 0))); c.skips.forEach((s, i) => skip(b, s, i + Math.abs(s[1] | 0))); for (const h of c.heaps) heap(b, h); if (Math.abs(c.x - RING.x) < CELL / 2 && Math.abs(c.z - RING.z) < CELL / 2) isle(b); if(c===emaarCell)isle(b,EMAAR,EMAAR.r); wear(b, c); yield; yield* flush();
  if (c.trees.length) g.add(palmMesh(c.trees, W.m, tier)); yield;
  for (const Y of c.yards) { yard(b, Y); b.at(null); b.edge = null; yield; }
  if(c.plots.some(l=>l.id===3213)){ b.at(null); roadParking(b); shadesAndSign(b); }
  if(c.plots.some(l=>l.id===34)){
    b.at(null);
    for(let i=0;i<8;i++)ribbon(b,'paint',-149.7-i*2.77,-18.55+i*.16,.066,.998,4.7,.065,.048,0xe2dcd0);
  }
  if(c.plots.some(l=>l.id===3273)){b.at(null);arkanLot(b);}
  if(c.plots.some(l=>l.id===2268))bendDetails(b);
  if(c.plots.some(l=>l.id===2273))roseShades(b);
  if(c.plots.some(l=>l.id===2225))roseBush(b);
  if(c.plots.some(l=>l.id===2347))gardenCourt(b);
  if(c.plots.some(l=>l.id===2298))twinDrive(b);
  if(c.plots.some(l=>l.id===2306))villaTruck(b);
  if(c.plots.some(l=>l.id===2224))longCanopy(b);
  if(c.plots.some(l=>l.id===2330))gravelCourt(b);
  if(c.plots.some(l=>l.id===800))vergeSigns(b);
  if(c.plots.some(l=>l.id===447)){
    b.at(null);
    for(const x of [-510.8,-495.4])for(let z=-62;z<-44;z+=2.75)
      b.box("plain",x,x+5.1,.045,.055,z,z+.095,0xd3bc78);
  }
  if(c.plots.some(l=>l.id===502)){
    // Approximate forecourt position, clear of the fuel access lane.
    b.at(null);
    b.box('wall',-360.7,-357.3,0,3.55,-60,-56,0xedece6);
    b.box('metal',-357.32,-357.24,.32,2.52,-58.6,-57.4,0xbab4a7);
    for(let i=0;i<2;i++)b.box('stone',-357.3,-356.95+i*.32,0,.32-i*.16,-58.8,-57.2,0xaaa8a2);
    for(let i=0;i<4;i++){
      const angle=Math.PI+i*Math.PI/2,r=i%2?2:1.7,depth=i%2?1.7:2;
      b.at(place(-359-Math.sin(angle)*depth,0,-58-Math.cos(angle)*depth,angle));
      streetSheet.sign(b,'nbo',-r,r,2.65,3.49,.09,0x142958,false);
    }
    b.at(null);
  }
  if(c.plots.some(l=>l.id===3224)){b.at(null);truckCourt(b);}
  if(c.plots.some(l=>l.id===3058)){b.at(null);container(b);}
  if(c.plots.some(l=>l.id===2099)){b.at(null);playCorner(b);}
  for (const L of c.plots) { if (L.kind === 'mosque') mosque(b); else if (L.kind === 'hotel') hotel(b, L); else { yield* raise(b, L, ownWall); if (isRow(L)) { row(b, L); yield; } outside(b, L); } b.at(null); b.edge = null; if (b.shops) { (g.userData.shops ||= []).push(...b.shops); b.shops = null; } yield; } yield* flush();
}
export { detail, cells };

/** every building as plain walls and windows in one mesh, a square's share of which is switched off while its full version stands */
export function* skyline(W) {
  const f = new Build(), spans = new Map(), order = [...cells.values()].filter(c => c.plots.length), count = () => Object.fromEntries(Object.entries(f.b).map(([k, B]) => [k, B.i.length])); f.bin('wall'); f.bin('pane'); let n = 0;
  for (const c of order) {
    const a = count();
    for (const L of c.plots) {
      if (L.kind === 'mosque') mosqueFar(f);
      else if (L.kind === 'hotel') hotelFar(f, L);
      else { mass(f, L, ownWall); if (isRow(L)) row(f, L, true); }
      f.at(null);
      if (++n % 12 === 0) yield;
    }
    // Small trim otherwise gets split into 50 m meshes with the same material
    // as the parent. Merge it BEFORE measuring each cell's contiguous ranges.
    f.whole();
    const e = count();
    spans.set(c.k, Object.fromEntries(Object.keys(e).map(k => [k, [a[k] || 0, e[k]]])));
  }
  const keys = Object.keys(f.b), made = f.done(W.town, W.m, { cast: false }), mesh = {};
  keys.forEach((k, i) => { mesh[k] = made[i]; made[i].frustumCulled = false; });
  W.skyline = { spans, mesh, full: Object.fromEntries(Object.entries(mesh).map(([k, o]) => [k, o.geometry.index.array.slice()])) };
  yield;
}
const TONES = [0xe9e0cf, 0xf1ece2, 0xdccfb8, 0xe4d6bd, 0xcfc3b0, 0xf4f1ea, 0xd9cab0, 0xc9b594];
/** the real town beyond the block: true outlines as boxes, walls round the homes, streets, and low hills in the haze to the south */
export function* land(W) {
  const S = W.town, b = new Build(), r = rng(5); let n = 0;
  const promotedLots=[...deliveryLots,...infill].map(([id])=>byId.get(id));
  for (const [x, z, l, w, deg, fill] of (survey5?[]:FAR)) { if ((x> -560&&x< -260&&z>338&&z<498)||(x< -755&&z> -175&&z<1150)||promoted(x,z)||promotedLots.some(L=>Math.abs(L.x-x)<L.r&&Math.abs(L.z-z)<L.r&&within(L.p,x,z))) continue; const A = l * w, big = A > 700, home = A > 110 && A < 620, h = big ? (l > 45 ? r.r(7, 10) : r.r(9, 22)) * (A > 1300 && x < -400 && z > 300 ? .55 : 1) : home ? (r() < .82 ? r.r(7.4, 9.2) : 4.4) : A < 60 ? r.r(2.8, 3.6) : r.r(4, 8), c = big && r() < .4 ? 0xb9c0c2 : TONES[r() * 8 | 0], d = hyp(x, z), M = place(x, 0, z, -deg * PI / 180), L = l / 2, V = w / 2 * (fill < .8 ? .85 : 1); b.at(M); b.box('wall', -L, L, 0, h, -V, V, c, 'b'); if (home && h > 5) { b.box('wall', -L * .35, L * .3, h, h + 2.3, -V * .4, V * .45, c, 'b'); if (d < 900 && r() < .6) { const y = 1.9, p = L + r.r(2, 4), q = V + r.r(2.5, 5); for (const [x0, x1, z0, z1] of [[-p, p, -q - .1, -q + .1], [-p, p, q - .1, q + .1], [-p - .1, -p + .1, -q, q], [p - .1, p + .1, -q, q]]) b.box('wall', x0, x1, 0, y, z0, z1, c, 'b'); } }
    if (d < 760 && h > 3.8) { const F = Math.min(6, Math.floor(h / 3.6)); for (const [q, len] of [[0, L], [1, V], [2, L], [3, V]]) { b.at(M.clone().multiply(place(0, 0, 0, q * PI / 2))); const m = Math.min(9, Math.floor(len * 2 / 3.7)), o = q % 2 ? L : V; for (let f = 0; f < F; f++) for (let i = 0; i < m; i++) if (r() < .72) { const u = (i + .5) / m * len * 2 - len, y = 1.1 + f * 3.6; b.pane(u - .6, u + .6, y, y + 1.4, -o - .03, r() < .25 ? 1 : 0, r() * 64 | 0); } } } if (++n % 120 === 0) yield; }
  b.at(null); for (const [k, f] of [...(survey5?[]:FARROADS).filter(w=>!oldRoad(w)&&!(w[1][0]<-755&&w[1][1]>-175&&w[1][1]<1150)&&!(w[0]==="t"&&w[1][0]<=-317&&w[1][1]>430&&w[1][1]<460)), ...BEYOND()]) { const p = pairs(f), w = HALF[k] || 3; for (let i = 1; i < p.length; i++) { const [a, c] = [p[i - 1], p[i]], l = hyp(c[0] - a[0], c[1] - a[1]); if (l > .3) ribbon(b, 'road', (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (c[0] - a[0]) / l, (c[1] - a[1]) / l, l + w * .5, w * 2, .02 + (k === 't' ? .012 : 0), 0xffffff); } } yield;
  b.done(S, W.m, { cell: 640, cast: false }); yield; W.farTrees = farTrees(TREES); S.add(W.farTrees); yield;
  { const l = []; for (const [x, z, dx, dz, h, arm] of POSTS) l.push([x + dx * arm, h - .1, z + dz * arm, h > 8 ? 16 : 13]); for (const L of PLOTS) { if (!['mixed', 'row', 'bella', 'hotel'].includes(L.kind)) continue; const Q = L.kind === 'mixed' || L.kind === 'row' ? design(L) : null, E = Q ? Q.E.filter(q => q.holes.some(h => h.k === 'shop')).map(q => q.e || q) : []; for (const e of E) if (e.a) for (let u = 3; u < e.len; u += 6.5) { const t = u / e.len; l.push([e.a[0] + (e.b[0] - e.a[0]) * t + e.n[0] * 2.2, 1.5, e.a[1] + (e.b[1] - e.a[1]) * t + e.n[1] * 2.2, 6, .55]); } } { const m = masjid(...MOSQUE.minaret); for (const [e, n, y, d, k] of [[12.2, 32.6, 4.8, 8, .8], [16.8, 32.6, 4.8, 8, .8], [7.4, 27, 4.8, 7, .6], [3.3, -.9, 5.6, 6, .5], [2.4, -.7, 6.3, 5, .35], [-.7, 4.6, 6.3, 5, .35], [-.7, 17.4, 6.3, 5, .35], [15.5, -9.9, 5.4, 6, .5]]) { const q = masjid(e, n); l.push([q[0], y, q[1], d, k]); } l.push([m[0], 20.6, m[1], 9, .8], ...HOTEL_GLOW, ...KITCHEN_GLOW, ...FRONT_GLOW); hotelWash(W, PLOTS.find(L => L.kind === 'hotel')); } W.lamps(l); } yield; yield* fuse(S, W.m, 120, new Set(Object.values(W.skyline.mesh)));
}

export class Stream {
  constructor(W, tier) { if(survey5)this.survey=new SurveyStream(W,tier); this.W = W; this.tier = tier; this.up = new Map(); this.r = tier ? 135 : 85; this.t = 0; this.job = null; this.ready = 0; }
  dist(c, x, z) { let d = hyp(Math.max(0, Math.abs(x - c.x) - CELL / 2), Math.max(0, Math.abs(z - c.z) - CELL / 2)); for (const L of c.plots) if (d > 0) { const [x0, x1, z0, z1] = span(L); d = Math.min(d, hyp(Math.max(0, x0 - x, x - x1), Math.max(0, z0 - z, z - z1))); } return d; }
  far(c, on) { const S = this.W.skyline, s = S.spans.get(c.k); if (!s) return; for (const [m, o] of Object.entries(S.mesh)) { if (!s[m]) continue; const [a, e] = s[m]; if (e <= a) continue; const ix = o.geometry.index; if (on) ix.array.set(S.full[m].subarray(a, e), a); else ix.array.fill(0, a, e); ix.addUpdateRange(a, e - a); ix.needsUpdate = true; } }
  trees(c, on) { const T = this.W.farTrees; if (T) for (const t of c.trees) T.userData.show(t, on); }
  drop(c, g) { if (this.up.get(c) === 'up') { this.far(c, 1); this.trees(c, 1); } this.up.delete(c); this.W.scene.remove(g); g.traverse(o => { if (o.isInstancedMesh) o.dispose(); else if (o.isMesh) o.geometry.dispose(); }); }
  update(dt, x, z, vx = 0, vz = 0, budget = 5) {
    if (!this.ready) return 0; const pending=this.survey?.update(x,z); const W = this.W; if ((this.t -= dt) <= 0) { this.t = .2; const ax = x + vx * 2.5, az = z + vz * 2.5, d = c => Math.min(this.dist(c, x, z), this.dist(c, ax, az) + 12); for (const [c] of [...this.up]) if (d(c) > this.r + 60) { if (this.job?.c === c) this.job = null; this.drop(c, c.g); } if (!this.job) { let best = null, bd = this.r; for (const c of cells.values()) { if (this.up.has(c)) continue; const q = d(c); if (q < bd) { bd = q; best = c; } } if (best) { best.g = new THREE.Group(); best.g.visible = false; W.scene.add(best.g); this.up.set(best, 'making'); this.job = { c: best, it: detail(W, best, this.tier, best.g) }; } } }
    if (!this.job) return pending?1:0; const t0 = performance.now(); do { if (this.job.it.next().done) { const c = this.job.c; c.g.visible = true; this.up.set(c, 'up'); this.far(c, 0); this.trees(c, 0); this.job = null; this.t = 0; break; } } while (performance.now() - t0 < budget); return 1;
  }
  settle(x, z) { this.t = 0; for (let i = 0; i < 40000; i++) { this.t = 0; if (!this.update(0, x, z, 0, 0, 1e9)) break; } }
}
