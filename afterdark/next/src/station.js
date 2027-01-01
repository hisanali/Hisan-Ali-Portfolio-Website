// The filling station: forecourt slabs, islands, pumps with hoses, canopy, price board, and the wear a forecourt collects.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { place } from './build.js';
import { FUEL } from './lots.js';
import { sign } from './props.js';
import { number, vent, pipe, lantern } from './fittings.js';
import { D, lay, stick } from './decals.js';

const G = 0x0f6b5c, W = 0xf2f0ea, K = 0x1a1b1d, Y = 0xe8b23a;
const hose = (b, pts, r = .017) => b.geo('plain', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 14, r, 6), 0x141516);
/** one island with its two machines, each with a face on both sides */
function pump(b, no) {
  b.box('stone', -1.9, 1.9, 0, .14, -.55, .55, 0xc9c3b6, 'b'); b.box('stone', -1.92, 1.92, .10, .15, -.57, .57, 0xd8d2c6, 'b'); for (let i = 0; i < 16; i++) for (const s of [-1, 1]) b.box('plain', -1.9 + i * .2375, -1.9 + (i + 1) * .2375, .015, .10, s > 0 ? .55 : -.552, s > 0 ? .552 : -.55, i & 1 ? Y : 0x2a2a2a, s > 0 ? 'nbt' : 'sbt');
  for (const [m, x] of [-.95, .95].entries()) {
    b.box('metal', x - .33, x + .33, .15, .26, -.24, .24, 0x55585a, 'b'); b.geo('plain', new RoundedBoxGeometry(.66, 1.0, .46, 2, .03), W, place(x, .76, 0)); b.box('metal', x - .30, x + .30, 1.26, 1.80, -.20, .20, 0xc9cccb, 'b'); b.geo('plain', new RoundedBoxGeometry(.72, .30, .52, 2, .04), G, place(x, 1.94, 0)); b.box('plain', x - .362, x + .362, 1.86, 1.89, -.262, .262, Y);
    for (const s of [-1, 1]) { b.at((b.M0 || new THREE.Matrix4()).clone().multiply(place(x, 0, 0, s > 0 ? 0 : Math.PI)));
      b.box('dark', -.26, .26, 1.34, 1.74, .20, .215, 0x0b0d10, 'n'); b.box('neon', -.20, .20, 1.56, 1.69, .215, .2165, 0x3a4a3c, 'n'); b.box('neon', -.20, .20, 1.40, 1.51, .215, .2165, 0x3a4a3c, 'n'); for (const [y, t] of [[1.575, '0000'], [1.412, '0229']]) { const M = b.M; b.at(M.clone().multiply(place(0, 0, .2165, Math.PI))); number(b, t, .13, y, 0, .085, 0x101610); b.at(M); }
      b.box('plain', -.27, -.06, .98, 1.18, .23, .236, 0x23282b, 'n'); for (let i = 0; i < 12; i++) b.box('plain', -.25 + (i % 3) * .035, -.225 + (i % 3) * .035, 1.12 - (i / 3 | 0) * .036, 1.145 - (i / 3 | 0) * .036, .236, .241, 0xd9d8d2, 'n'); b.box('plain', -.13, -.075, 1.03, 1.045, .236, .239, 0x0a0a0a, 'n'); b.box('neon', -.135, -.07, 1.09, 1.15, .236, .2375, 0x4a6a74, 'n');
      b.box('plain', -.27, .27, .36, .86, .23, .2325, 0xe6e3da, 'n'); b.box('metal', .2, .23, .56, .66, .2325, .238, 0x85888a, 'n'); b.box('plain', -.24, .02, .46, .52, .2325, .2335, 0xb01c14, 'n'); b.box('plain', -.24, -.05, .72, .80, .2325, .2335, G, 'n');
      // nozzles in their holsters, hoses looping back to the head
      for (const [i, c] of [0x2f8a4a, 0xb01c14].entries()) { const X = .10 + i * .15; b.box('dark', X - .05, X + .05, .94, 1.20, .225, .235, 0x0e0f10, 'n'); b.geo('plain', new RoundedBoxGeometry(.05, .19, .055, 1, .015), c, place(X, 1.08, .265, 0, [1, 1, 1])); b.geo('metal', new THREE.CylinderGeometry(.012, .014, .14, 8).rotateX(.5), 0xb4b8ba, place(X, 1.20, .245)); b.geo('plain', new THREE.TorusGeometry(.034, .007, 5, 10), K, place(X, 1.03, .30, Math.PI / 2)); hose(b, [[X, .99, .275], [X + .02, .62, .34], [X + .10, .40 + i * .06, .36], [X + .19, .66, .32], [.36, 1.3, .16], [.34, 1.78, .05]]); }
      b.at(b.M0 || null); }
    number(b, String(no + m), x + .03, 1.88, -.262, .13, 0xf4efe0);
  }
  // bin, squeegee bucket, card of rules on the column, bollards
  b.box('plain', -.42, -.14, .15, .82, -.15, .15, 0x3a4446, 'b'); b.box('dark', -.38, -.18, .62, .72, -.152, .152, 0x0c0d0e, 'ew'); b.cyl('plain', .45, .15, -.3, .11, .13, .24, 14, 0x2a62a0); b.cyl('metal', .47, .2, -.3, .008, .008, .62, 6, 0xb9bcbe); b.box('plain', .40, .54, .80, .84, -.32, -.28, K); b.cyl('plain', .38, .15, .32, .06, .06, .42, 12, 0xb01c14); b.cyl('dark', .38, .57, .32, .018, .03, .08, 8, K);
  for (const x of [-1.72, 1.72]) for (const z of [-.36, .36]) { b.cyl('plain', x, .15, z, .055, .055, .86, 12, Y); b.geo('plain', new THREE.SphereGeometry(.055, 12, 6, 0, 6.3, 0, 1.58), Y, place(x, 1.01, z)); for (const y of [.42, .72]) b.cyl('plain', x, y, z, .0565, .0565, .09, 12, 0x222222); }
}
const panel = (b, m, x0, x1, y0, y1, z, c) => b.box(m, x0, x1, y0, y1, z - .012, z, c, 's');
export function station(b) {
  const F = FUEL, [cx0, cx1, cz0, cz1, H] = F.canopy; b.M0 = null;
  b.flat('stone', F.x0, F.x1, 18, 38, .004, 0xb0aba1); for (let x = F.x0 + 4; x < F.x1; x += 4) b.box('plain', x - .008, x + .008, .004, .0055, 18, 38, 0x5a554d, 'bnsew'); for (let z = 22; z < 38; z += 4) b.box('plain', F.x0, F.x1, .004, .0055, z - .008, z + .008, 0x5a554d, 'bnsew');
  F.pumps.forEach(([x, z], i) => {
    b.M0 = place(x, 0, z); b.at(b.M0); pump(b, i * 2 + 1); b.M0 = null; b.at(null);
    b.cyl('plain', x, .14, z, .2, .2, H - .14, 20, W); b.cyl('plain', x, .14, z, .24, .23, .34, 20, 0x6a6d6c); b.cyl('plain', x, 1.9, z, .203, .203, .5, 20, G); b.cyl('plain', x, H - .25, z, .2, .42, .25, 20, W); b.box('plain', x - .15, x + .15, 1.45, 1.85, z - .215, z - .205, 0xf4efe0, 's'); b.box('plain', x - .12, x + .12, 1.74, 1.81, z - .217, z - .215, 0xb01c14, 's'); for (let k = 0; k < 5; k++) b.box('plain', x - .12, x + .04 + (k * 7 % 3) * .03, 1.67 - k * .04, 1.68 - k * .04, z - .217, z - .215, 0x3a3a3a, 's');
    for (const s of [-1, 1]) { lay(b, D.oil, x - .9, .012, z + s * 1.7, 1.7, 1.5, s); lay(b, D.oil, x + 1.1, .012, z + s * 1.55, 1.3, 1.6, 2 + s); lay(b, D.skid, x + 3.6, .011, z + s * 1.7, 1.75, 5, Math.PI / 2); for (const e of [-1.0]) b.box('paint', x - 2.6, x + 2.6, .006, .008, z + s * 2.75 - .05, z + s * 2.75 + .05, 0xd9c27a, 'b'); }
  });
  // canopy: fascia in panels, a pale lining underneath, sunk lights, a gutter pipe down each column
  b.box('plain', cx0, cx1, H, H + .75, cz0, cz1, W, 'b'); b.quad('neon', [cx0, H, cz0], [cx1, H, cz0], [cx1, H, cz1], [cx0, H, cz1], 0x636a6c);
  for (let x = cx0 + 1.2; x < cx1; x += 1.2) b.box('plain', x - .012, x + .012, H - .004, H, cz0, cz1, 0x6a6d6c, 't'); b.box('plain', cx0 - .05, cx1 + .05, H - .03, H + .02, cz0 - .05, cz0 + .02, 0xb9bcbe); b.box('plain', cx0 - .05, cx1 + .05, H - .03, H + .02, cz1 - .02, cz1 + .05, 0xb9bcbe); for (const x of [cx0 - .05, cx1 - .02]) b.box('plain', x, x + .07, H - .03, H + .02, cz0, cz1, 0xb9bcbe);
  b.box('plain', cx0 - .05, cx1 + .05, H + .12, H + .58, cz0 - .05, cz1 + .05, G, 'tb'); b.box('neon', cx0 - .055, cx1 + .055, H + .08, H + .12, cz0 - .055, cz1 + .055, 0xf0e2b8, 'tb'); b.box('plain', cx0 - .06, cx1 + .06, H + .58, H + .62, cz0 - .06, cz1 + .06, Y, 'tb'); for (let x = cx0 + 3; x < cx1; x += 3) b.box('plain', x - .006, x + .006, H, H + .75, cz0 - .053, cz0, 0x0a3a34, 'tbs');
  sign(b, 2, (cx0 + cx1) / 2, H + .10, cz0 - .22, 5, .52);
  for (let x = cx0 + 3; x < cx1; x += 4.5) for (const z of [23.4, 28.6]) { b.box('metal', x - .78, x + .78, H - .035, H, z - .26, z + .26, 0xd6d8d6, 't'); b.box('neon', x - .70, x + .70, H - .04, H - .035, z - .19, z + .19, 0xffffff, 't'); }
  // walls round the plot, capped, with piers
  const c = 0xe9dcc6, cap = 0xd6c4a2; for (const [x0, x1, z0, z1] of [[F.x0 - .3, F.x0, 13, 46], [F.x1, F.x1 + .3, 18, 46], [F.x0, -243.2, 38, 38.4], [-234.8, F.x1, 38, 38.4]]) { b.box('stone', x0, x1, 0, 1.6, z0, z1, c, 'b'); b.box('stone', x0 - .05, x1 + .05, 1.6, 1.69, z0 - .05, z1 + .05, cap); }
  for (let x = F.x0 + 1; x < F.x1; x += 4.3) if (x < -244 || x > -234) b.box('stone', x - .18, x + .18, 0, 1.76, 37.93, 38, c, 'bs'); for (const [x, y] of [[-222, .2], [-229.5, .3]]) stick(b, D.rust, x - .9, x + .9, y, 1.58, 37.99, 0xffffff);
  // the shop's own roof, sides and fittings
  b.box('plain', -243.4, -234.6, 3.5, 4.2, 37.8, 45, W); b.box('plain', -243.45, -234.55, 3.66, 4.04, 37.7, 38, G); b.box('plain', -243.46, -234.54, 4.04, 4.08, 37.69, 38, Y); b.box('neon', -243.46, -234.54, 3.62, 3.66, 37.69, 38, 0xf0e2b8); b.quad('wall', [-243.2, 0, 38], [-243.2, 0, 44.8], [-243.2, 3.5, 44.8], [-243.2, 3.5, 38], W); b.quad('wall', [-234.8, 0, 44.8], [-234.8, 0, 38], [-234.8, 3.5, 38], [-234.8, 3.5, 44.8], W);
  b.at(place(0, 0, 38)); lantern(b, -240.05, 2.0); vent(b, -235.0, 2.75, .3, .22); pipe(b, -243.05, 0, 3.5); b.at(null);
  // free-standing ice chest and gas bottle cage against the wall, clear of the door
  b.box('plain', -233.9, -232.5, .06, 1.75, 37.2, 37.9, 0xe9eef0, 's'); b.box('plain', -233.9, -232.5, 1.42, 1.75, 37.19, 37.2, 0x2a62a0, 's'); for (const x of [-233.87, -233.18]) { panel(b, 'plain', x, x + .65, .16, 1.38, 37.2, 0xf6f8f8); b.box('metal', x + .56, x + .585, .6, 1.0, 37.15, 37.188, 0x8c8f92); } for (let i = 0; i < 6; i++) { b.box('neon', -233.6 + i * .15, -233.52 + i * .15, 1.52, 1.66, 37.186, 37.19, 0xc9e6f0, 's'); }
  for (let i = 0; i < 6; i++) for (const y of [.1, .78]) { const x = -231.6 + i * .34; b.cyl('metal', x, y, 37.55, .145, .145, .42, 14, [0x9aa2a4, 0x3f7f7c][(i + (y > .5)) % 2]); b.cyl('metal', x, y + .42, 37.55, .145, .05, .07, 14, 0x9aa2a4); b.cyl('metal', x, y + .49, 37.55, .07, .07, .05, 10, 0x6a6d6c); } for (let x = -231.86; x <= -229.6; x += .113) b.box('metal', x - .005, x + .005, .04, 1.5, 37.3, 37.31, 0x7d8284, 'tbs'); for (const y of [.04, .74, 1.5]) b.box('metal', -231.87, -229.62, y, y + .03, 37.28, 37.85, 0x6d7274); 
  // air and water point by the side wall
  b.box('metal', -215.0, -214.5, 0, 1.35, 30.2, 30.6, 0xc4322a, 'b'); b.box('dark', -215.008, -215, .95, 1.2, 30.27, 30.53, 0x0e1012, 'e'); b.geo('plain', new THREE.TorusGeometry(.17, .018, 6, 20), K, place(-215.03, .62, 30.4, Math.PI / 2)); b.geo('plain', new THREE.TorusGeometry(.15, .018, 6, 20), K, place(-215.06, .60, 30.4, Math.PI / 2));
  // price board: name, two grades and diesel, each with its figures
  const x = -232.2, z = 18.6; b.box('plain', x - .8, x + .8, 0, 6.4, z, z + .5, G, 'b'); b.box('stone', x - 1.0, x + 1.0, 0, .3, z - .2, z + .7, 0xc9c3b6, 'b'); b.box('plain', x - .82, x + .82, 6.4, 6.46, z - .02, z + .52, Y); for (const e of [-1, 1]) b.box('metal', x + e * .78 - .03, x + e * .78 + .03, .3, 6.4, z - .03, z, 0xb9bcbe, 's');
  sign(b, 2, x, 5.72, z - .11, 1.5, .30); b.geo('neon', new THREE.CircleGeometry(.24, 28).rotateY(Math.PI), 0xf4efe0, place(x, 5.28, z - .02)); b.geo('neon', new THREE.CircleGeometry(.12, 20).rotateY(Math.PI), 0x0f8a70, place(x, 5.22, z - .024)); b.quad('neon', [x + .105, 5.27, z - .024], [x - .105, 5.27, z - .024], [x, 5.47, z - .024], [x, 5.47, z - .024], 0x0f8a70);
  [['95', '0239', 0xc23b22], ['91', '0229', 0x2f8a4a], ['', '0258', 0x2b2b2d]].forEach(([g, p, k], i) => { const y = 4.2 - i * .72; b.box('dark', x - .68, x + .68, y, y + .6, z - .03, z, 0x090a0c, 's'); b.box('plain', x + .28, x + .66, y + .02, y + .58, z - .035, z - .03, k, 's'); if (g) number(b, g, x + .59, y + .18, z - .035, .24, 0xf4efe0); else { b.quad('plain', [x + .56, y + .16, z - .038], [x + .38, y + .16, z - .038], [x + .47, y + .46, z - .038], [x + .47, y + .46, z - .038], 0xf4efe0); } digits(b, p, x + .20, y + .13, z - .034, .34); });
  // painted arrows and lines for the way in and out
  b.box('paint', -247, -240, .008, .01, 18.1, 18.3, 0xe6e2d8, 'b'); b.box('paint', -224, -217, .008, .01, 18.1, 18.3, 0xe6e2d8, 'b'); for (const [ax, d] of [[-243.5, 1], [-220.5, -1]]) { const A = (u, v) => [ax + u * d, .012, 20.3 + v * d]; b.quad('paint', A(-.08, -.9), A(-.08, .2), A(.08, .2), A(.08, -.9), 0xe6e2d8); b.quad('paint', A(-.32, .2), A(0, .95), A(0, .95), A(.32, .2), 0xe6e2d8); }
  for (const [i, X, Z, w, l, a] of [[D.gully, -232, 21, .5, .5, 0], [D.gully, -232, 31.4, .5, .5, 0], [D.cover, -241.5, 33.5, .75, .75, 0], [D.cover, -240.2, 34, .5, .5, .4], [D.web, -219, 27, 3, 3, .5], [D.spall, -247, 28, 1.2, 1, .2], [D.spill, -236, 34, 1.6, 1.6, 0], [D.seal, -228, 34, 3, 3.4, 1.5], [D.leaves, -249, 36.8, 1.6, 1.6, 0], [D.drift, -217, 37.0, 5, 2, Math.PI], [D.oil, -238, 35.4, 1.6, 1.9, 1]]) lay(b, i, X, .013, Z, w, l, a);
}
/** lit figures, with the point after the first */
function digits(b, text, x, y, z, h) { const w = h * .5, t = h * .14, S = [0x77, 0x24, 0x5d, 0x6d, 0x2e, 0x6b, 0x7b, 0x25, 0x7f, 0x6f], c = 0xffa030; [...text].forEach((ch, i) => { const s = S[+ch], X = x - i * w * 1.36 - (i ? .04 : 0), f = (a, e, l, u) => b.quad('neon', [X - a, y + l, z], [X - e, y + l, z], [X - e, y + u, z], [X - a, y + u, z], c); if (s & 1) f(0, w, h - t, h); if (s & 8) f(0, w, h / 2 - t / 2, h / 2 + t / 2); if (s & 64) f(0, w, 0, t); if (s & 2) f(0, t, h / 2, h); if (s & 4) f(w - t, w, h / 2, h); if (s & 16) f(0, t, 0, h / 2); if (s & 32) f(w - t, w, 0, h / 2); if (!i) f(w + .02, w + .06, 0, t); }); }
