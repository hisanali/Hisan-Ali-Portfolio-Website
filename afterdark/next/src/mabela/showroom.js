// Inside Bella's showroom: the bathtubs, basins, showers, taps and tiles the shop says it shows, and the displays in the windows upstairs. The displays and room arrangement are approximate. The entry fittings and dark ceiling follow the showroom photographs and walk-through.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { place, Build, far, rng } from '../build.js';
import { inside } from '../indoors.js';
import { furniture, FURN } from '../props.js';
import { potted } from '../fittings.js';
import { D as K, stick } from '../decals.js';
import { BELLA } from './lots.js';
import { SHOWN, doorDecal } from './bella.js';
const PI = Math.PI, CER = 0xfbfbf8, CH = 0xdfe2e4, BK = 0x1f2022, GD = 0xc9a254, OAKS = [0x8a6440, 0xb48a5c, 0x5a4030], soft = (b, m, x, y, z, w, h, d, c, r = .02, s = 2) => b.geo(m, new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), c, place(x, y + h / 2, z)), ring = (R, t, m = 7, n = 18, a = PI * 2) => new THREE.TorusGeometry(R, t, m, n, a);
const lathe = (b, m, pts, x, y, z, c, sx = 1, sz = 1, n = 22) => b.geo(m, new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n), c, place(x, y, z, 0, [sx, 1, sz]));
/** a basin mixer: body, curved neck, lever */
const mixer = (b, x, y, z, a, c, h = .16) => { const M = b.M; b.at(M.clone().multiply(place(x, y, z, a))); b.cyl('metal', 0, 0, 0, .026, .023, h, 12, c); b.geo('metal', ring(.055, .013, 7, 12, PI).rotateY(PI / 2), c, place(0, h, .055)); b.cyl('metal', 0, h - .035, .11, .013, .013, .035, 8, c); b.box('metal', -.009, .009, h + .005, h + .018, -.075, .01, c); b.at(M); };
const round = (b, x, y, z, R, c = BK) => { b.geo('metal', ring(R, .014, 6, 30), c, place(x, y, z - .008)); b.geo('tile', new THREE.CircleGeometry(R, 30).rotateY(PI), 0xd3dde0, place(x, y, z - .012)); b.geo('neon', ring(R + .012, .006, 4, 30), 0xfff0d2, place(x, y, z + .004)); };
const bath = (b, x, y, z, a = 0, col = CER) => { const M = b.M; b.at(M.clone().multiply(place(x, y + .012, z, a))); lathe(b, 'china', [[.02, .1], [.30, .11], [.35, .30], [.395, .54], [.42, .57], [.435, .555], [.425, .5], [.36, .12], [.32, .0], [.0, 0]], 0, 0, 0, col, 2.02, .93, 30); b.cyl('metal', 0, .108, 0, .03, .03, .008, 12, CH); b.at(M); };
const stand = (b, x, z, a, c) => { const M = b.M; b.at(M.clone().multiply(place(x, 0, z, a))); b.cyl('metal', 0, 0, 0, .07, .07, .012, 14, c); b.cyl('metal', 0, 0, 0, .019, .019, .98, 10, c); b.geo('metal', ring(.10, .015, 7, 14, PI).rotateY(PI / 2), c, place(0, .98, .10)); b.cyl('metal', 0, .92, .20, .015, .015, .06, 9, c); for (const s of [-1, 1]) b.box('metal', s * .03, s * .09, .74, .755, -.008, .008, c); b.cyl('metal', .10, .60, .02, .012, .012, .22, 8, c); b.cyl('metal', .10, .82, .035, .03, .012, .03, 10, c); b.at(M); };
const pan = (b, x, y, c = CER, up = 0) => { lathe(b, 'china', [[.0, .02], [.10, .03], [.155, .16], [.178, .36], [.186, .385], [.196, .375], [.19, .30], [.14, .05], [.115, 0], [0, 0]], x, y, .20, c, .96, 1.32, 24); soft(b, 'china', x, y + .0, .02, .34, .385, .2, c, .04); if (up) b.geo('china', new RoundedBoxGeometry(.36, .43, .025, 2, .012).rotateX(-.12), c, place(x, y + .62, .0)); else b.geo('china', new THREE.CylinderGeometry(.19, .19, .022, 24), c, place(x, y + .398, .20, 0, [.98, 1, 1.32])); };
const stoneWall = (b, x0, x1, y0, y1, z, c, w, h, m = 'tile') => { const n = Math.max(1, Math.round((x1 - x0) / w)), k = Math.max(1, Math.round((y1 - y0) / h)); for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const t = 1 + ((i * 7 + j * 13) % 5 - 2) * .018, q = new THREE.Color(c).multiplyScalar(t).getHex(); const a = x0 + (x1 - x0) * i / n, e = x0 + (x1 - x0) * (i + 1) / n, p = y0 + (y1 - y0) * j / k, f = y0 + (y1 - y0) * (j + 1) / k; b.quad(m, [a + .002, p + .002, z], [e - .002, p + .002, z], [e - .002, f - .002, z], [a + .002, f - .002, z], q); } };
Object.assign(FURN, {
  tub(b, o) { b.box('wood', -1.0, 1.0, 0, .06, -.5, .5, OAKS[(o.c || 0) + (o.x > 15 ? 2 : 0)] || OAKS[1], 'b'); bath(b, 0, .06, 0, 0, o.c ? 0x3a3d40 : CER); const M = b.M; b.at(M.clone().multiply(place(0, .06, 0))); stand(b, .1, -.46, 0, o.c ? GD : o.x > 15 ? BK : CH); soft(b, 'wood', -.3, .56, 0, .2, .018, .82, OAKS[1], .005); b.cyl('plain', -.3, .578, .12, .03, .034, .12, 12, 0xe9ded0); soft(b, 'fabric', -.3, .578, -.12, .16, .05, .24, 0xf2ede4, .02); b.at(M); },
  basins(b, o) { const v = o.v || 0, w = [0xe9e4da, 0x4a5a5c, 0xcfc2ae][v]; stoneWall(b, -1.5, 1.5, 0, 2.7, -.27, w, v === 1 ? .15 : .6, v === 1 ? .3 : 1.2); for (let i = 0; i < 2; i++) { const x = -.75 + i * 1.5, c = [CH, BK, GD][(v + i) % 3]; soft(b, 'wood', x, .38, .02, 1.1, .42, .5, OAKS[(v + i) % 3], .006, 1); b.box('dark', x - .55, x + .55, .585, .592, .268, .272, 0x20160f); soft(b, 'tile', x, .8, .02, 1.14, .035, .53, [0xf1efe9, 0x2f3133, 0xd9cfc0][(v + i) % 3], .006, 1); if ((v + i) % 2) lathe(b, 'china', [[0, .02], [.14, .025], [.19, .10], [.205, .13], [.213, .125], [.20, .07], [.14, 0], [0, 0]], x, .835, .04, CER, 1.05, .95); else { soft(b, 'china', x, .835, .04, .52, .12, .36, CER, .03); b.box('dark', x - .2, x + .2, .955, .957, -.08, .17, 0xb9bcbc); } mixer(b, x, .835, -.18, 0, c, .24); round(b, x, 1.62, -.25, .36, c); b.cyl('plain', x + .42, .835, .12, .03, .03, .13, 10, 0xd8c7ae); soft(b, 'fabric', x - .42, .835, .1, .16, .06, .22, 0xf4efe6, .025); } },
  wcs(b, o) { const v = o.v || 0; stoneWall(b, -1.5, 1.5, 0, 1.35, -.40, [0xd9d3c8, 0x5a6064, 0xcdbba0][v], .6, .6); b.box('wood', -1.5, 1.5, 1.35, 1.39, -.44, -.34, OAKS[v], ''); b.box('plaster', -1.5, 1.5, 0, 1.35, -.44, -.405, 0xf0ede6, 's'); const M = b.M; b.at(M.clone().multiply(place(0, 0, -.38))); [-1.05, -.35, .35, 1.05].forEach((x, i) => { pan(b, x, i % 2 ? .06 : .0, v === 1 && i === 2 ? 0x2c2e30 : CER, i === 3); if (i % 2) b.box('metal', x - .11, x + .11, 1.02, 1.16, -.018, 0, i === 1 ? CH : BK); else soft(b, 'china', x, .40, .04, .36, .36, .15, CER, .02); if (i < 3) { b.cyl('metal', x + .3, .55, .02, .014, .014, .12, 8, CH); b.geo('metal', ring(.10, .006, 5, 12, PI), CH, place(x + .24, .56, .02)); } }); b.at(M); },
  shower(b, o) { const v = o.v || 0, c = [BK, CH, GD][v], w = [0xd8d2c6, 0x7d8a88, 0xece7dd][v]; stoneWall(b, -1.0, 1.0, 0, 2.7, -.94, w, v ? .6 : .3, v ? 1.2 : .6); soft(b, 'china', 0, 0, -.1, 1.96, .06, 1.6, 0xf3f2ee, .015, 1); b.box('metal', -.06, .06, .06, .066, -.86, -.74, CH); for (const [x0, x1, z] of [[-.98, .1, .68]]) { b.quad('glass', [x0, .08, z], [x1, .08, z], [x1, 2.05, z], [x0, 2.05, z]); for (const x of [x0, x1]) b.box('metal', x - .014, x + .014, .06, 2.07, z - .014, z + .014, c); b.box('metal', x0, x1, 2.05, 2.08, z - .014, z + .014, c); } b.quad('glass', [-.98, .08, -.92], [-.98, .08, .68], [-.98, 2.05, .68], [-.98, 2.05, -.92]); b.box('metal', -.99, -.965, 2.05, 2.08, -.92, .68, c); b.cyl('metal', .1, 1.02, -.90, .012, .012, 1.12, 8, c); b.box('metal', .088, .112, 2.13, 2.155, -.9, -.5, c); b.cyl('metal', .1, 2.1, -.5, .15, .15, .012, 26, c); b.box('metal', -.05, .25, 1.0, 1.05, -.93, -.87, c); b.cyl('metal', .32, 1.35, -.86, .012, .012, .2, 8, c); b.cyl('metal', .32, 1.55, -.84, .045, .02, .03, 14, c); b.geo('metal', ring(.13, .007, 5, 14, PI).rotateZ(PI), c, place(.2, 1.3, -.88)); b.box('stone', -.75, -.3, 1.1, 1.13, -.93, -.8, 0xf1efe9); for (const [x, q] of [[-.65, 0xe6d7bd], [-.52, 0x5a7a70], [-.4, 0xf0ede4]]) b.cyl('plain', x, 1.13, -.86, .03, .028, .16, 10, q); },
  taps(b, o) { const v = o.v || 0; b.box('wood', -1.25, 1.25, 0, 1.95, -.28, -.22, OAKS[(v + 1) % 3], ''); b.box('wood', -1.25, 1.25, 0, .55, -.22, .22, OAKS[v % 3], 'b'); for (let j = 0; j < 3; j++) { const y = .56 + j * .46; b.box('plain', -1.18, 1.18, y - .012, y + .012, -.22, .1, 0xf4f2ec); b.box('neon', -1.18, 1.18, y + .425, y + .433, -.2, -.18, 0xfff0d4, 't'); for (let i = 0; i < 8; i++) mixer(b, -1.05 + i * .3, y + .012, -.08, 0, [CH, BK, GD, CH, 0x8c6b52][(i + j * 2 + v) % 5], .10 + ((i * 5 + j * 3 + v) % 4) * .05); } },
  tiles(b, o) { const v = o.v || 0, C = [[0xe9e3d7, 0xcdbda3, 0x8c8a86, 0x54585a, 0xb99a78, 0xf4f3ef], [0x9cb3b2, 0xe7ddcb, 0x6b4e3c, 0xc9c5bc, 0x2e3a44, 0xd9b98e]][v]; b.box('metal', -.95, .95, .02, .08, -.45, .45, 0x3a3c3e); for (let i = 0; i < 6; i++) { const z = -.38 + i * .15, t = place(0, .08, z); t.multiply(new THREE.Matrix4().makeRotationX(-.12)); const M = b.M; b.at(M.clone().multiply(t)); b.box('metal', -.92, .92, 0, 1.85, -.018, -.002, 0x2f3133); for (let k = 0; k < 3; k++) stoneWall(b, -.9 + k * .6, -.31 + k * .6, .03, 1.82, 0, C[(i + k * 2) % 6], .6, i % 2 ? .6 : .9); b.at(M); } },
  heater(b) { b.box('plaster', -.8, .8, 0, 2.6, -.25, -.2, 0xf4f2ec, ''); for (const [x, y, R, h] of [[-.45, 1.35, .2, .8], [.1, 1.45, .17, .62], [.55, 1.5, .15, .46]]) { b.cyl('plain', x, y, 0, R, R, h, 20, CER); b.geo('plain', new THREE.SphereGeometry(R, 20, 6, 0, PI * 2, 0, PI / 2), CER, place(x, y + h, 0, 0, [1, .25, 1])); b.cyl('plain', x, y + .1, R - .01, .035, .035, .02, 12, 0x8a8f92); for (const s of [-.06, .06]) b.cyl('metal', x + s, y - .18, 0, .01, .01, .18, 7, CH); } b.box('wood', -.7, .7, 0, .6, -.2, .2, OAKS[0], 'b'); for (let i = 0; i < 5; i++) b.box('plain', -.6 + i * .25, -.42 + i * .25, .6, .85, -.1, .1, [0xf0eee8, 0x8c1f2a, 0xf0eee8, 0x2f5f9c, 0xf0eee8][i]); },
  reception(b) { b.box('stone', -1.35, 1.35, 1.06, 1.11, -.30, .42, 0xf3f1ec); b.box('wood', -1.3, 1.3, 0, 1.06, .30, .38, OAKS[0]); for (let i = 0; i < 26; i++) b.box('wood', -1.28 + i * .1, -1.22 + i * .1, .08, 1.02, .38, .40, OAKS[1], 's'); b.box('wood', -1.3, -1.22, 0, 1.06, -.28, .3, OAKS[0]); b.box('wood', 1.22, 1.3, 0, 1.06, -.28, .3, OAKS[0]); b.box('plain', -.5, .02, 1.17, 1.48, -.10, -.08, BK); b.box('plain', -.28, -.2, 1.11, 1.2, -.12, -.06, BK); b.box('plain', .35, .62, 1.11, 1.16, -.05, .18, BK); b.box('plain', .75, 1.0, 1.11, 1.135, 0, .3, 0x74252b); potted(b, -1.0, .1, .32, 1, 1.11); b.box('neon', -1.25, 1.25, .04, .06, .385, .40, 0xffdca4, ''); }
});
export const doors = (W, g, a, e, z, LIVE, branded = false) => {
  const w = (e - a) / 2;
  const leaves = [0, 1].map(s => {
    const l = new Build(), frame = branded ? .016 : .05;
    l.quad(branded ? 'front' : 'glass', [w, .06, 0], [0, .06, 0], [0, 2.28, 0], [w, 2.28, 0]);
    for (const [x0, x1, y0, y1] of [[0, frame, .02, 2.32], [w - frame, w, .02, 2.32], [0, w, .02, .1], [0, w, 2.26, 2.32]]) {
      l.box('metal', x0, x1, y0, y1, -.025, .025, branded ? 0x888e8d : 0x2a2c2e);
    }
    const x = s ? .12 : w - .12;
    if (branded) {
      doorDecal(l, w * (s ? .55 : .45));
      for (const side of [-1, 1]) {
        l.cyl('metal', x, .78, side * .085, .017, .017, .85, 10, CH);
      }
      for (const y of [.86, 1.55]) l.box('metal', x - .014, x + .014, y, y + .028, -.085, .085, CH);
      for (const y of [.1, 2.19]) l.box('metal', x - .095, x + .095, y, y + .073, -.02, .02, 0xb7bdbb);
    } else {
      l.box('metal', x - .014, x + .014, .8, 1.5, -.07, -.045, CH);
      l.box('plain', .2, w - .2, 1.38, 1.46, -.004, -.002, 0xf6f4ee, 's');
    }
    const p = new THREE.Group();
    l.done(p, W.m, { moves: 1 });
    p.position.set(a + s * w, 0, z);
    g.add(p);
    return p;
  });
  LIVE.push({ x: (a + e) / 2, z, k: 0, set: k => {
    leaves[0].position.x = a - k * w * .94;
    leaves[1].position.x = a + w + k * w * .94;
  } });
};
/** what is set out behind each first-floor window */
function shown(b, M, h, out, i, r) {
  b.at(M.clone().multiply(place(0, 0, -out))); const a = h.x0 - .5, e = h.x1 + .5, d = h.d, D = d + 3.1, y0 = h.y0 - .28, y1 = h.y1 + .35, wall = [0xe9d9bd, 0xf0ead9, 0xd9c19a, 0xf1ece0, 0xe4cfa8, 0xeadfc8, 0xe2cba0][i]; b.quad('front', [h.x1, h.y0, d - .04], [h.x0, h.y0, d - .04], [h.x0, h.y1, d - .04], [h.x1, h.y1, d - .04]); for (const x of h.x1 - h.x0 > 2.6 ? [h.x0 + .02, (h.x0 + h.x1) / 2, h.x1 - .02] : [h.x0 + .02, h.x1 - .02]) b.box('metal', x - .02, x + .02, h.y0, h.y1, d - .06, d, 0x2a2c2e, 's');
  b.flat('tile', a, e, d, D, y0, 0xdcd6ca); b.quad('plaster', [e, y0, D], [a, y0, D], [a, y1, D], [e, y1, D], wall); b.quad('plaster', [a, y0, D], [a, y0, d], [a, y1, d], [a, y1, D], wall); b.quad('plaster', [e, y0, d], [e, y0, D], [e, y1, D], [e, y1, d], wall); b.quad('plaster', [a, y1, D], [a, y1, d], [e, y1, d], [e, y1, D], 0xf3f0ea); b.quad('plaster', [a, y0, d], [e, y0, d], [e, h.y0, d], [a, h.y0, d], wall); b.quad('plaster', [a, h.y1, d], [e, h.y1, d], [e, y1, d], [a, y1, d], wall);
  const m = (a + e) / 2, B = b.M; for (let k = 0; k < 3; k++) b.box('neon', a + (e - a) * (k + .5) / 3 - .12, a + (e - a) * (k + .5) / 3 + .12, y1 - .02, y1 - .005, d + 1.2, d + 1.44, 0xffecc8, 't'); b.at(B.clone().multiply(place(m, y0, d + 1.0)));
  if (i === 0) { b.box('wood', -2.1, 2.1, 0, 2.2, 1.9, 2.0, OAKS[1]); for (let x = -2; x < 2; x += .5) b.box('dark', x, x + .012, 0, 2.2, 1.89, 1.9, 0x3a2a1c, 's'); bath(b, .5, 0, .6, .1); stand(b, -.7, .7, 1.2, BK); } else if (i === 1) { bath(b, 0, 0, .1, 0); stand(b, .3, .8, PI, CH); round(b, -.3, 1.6, 2.0, .4); } else if (i === 2) { for (let k = 0; k < 3; k++) { b.box('wood', -1.1, 1.1, .7 + k * .55, .74 + k * .55, 1.5, 1.95, OAKS[1]); for (let q = 0; q < 6; q++) mixer(b, -.9 + q * .36, .74 + k * .55, 1.7, PI, [CH, GD, BK][(q + k) % 3], .18); } } else if (i === 3) { bath(b, 1.0, 0, .2, .08); stand(b, 1.2, .9, PI, CH); b.box('tile', -1.9, .1, 0, .5, .1, .8, 0x26282a); round(b, -.9, 1.5, 1.9, .5, GD); potted(b, -.1, 1.5, 1.1, 1, 0); } else if (i === 4) { for (let k = 0; k < 5; k++) b.box('tile', -1.2 + k * .5, -.75 + k * .5, 0, 2.0, 1.6 + k * .02, 1.66 + k * .02, [0xe9e3d7, 0xbfa27c, 0x8c8a86, 0xcdbda3, 0x54585a][k]); potted(b, .9, .4, 1.2, 0, 0); } else if (i === 5) { soft(b, 'wood', 0, .4, 1.2, 1.3, .42, .5, OAKS[0], .01, 1); lathe(b, 'china', [[0, .02], [.16, .03], [.22, .13], [.23, .125], [.15, 0], [0, 0]], 0, .82, 1.2, CER); b.geo('tile', new THREE.CircleGeometry(.5, 34).rotateY(PI), 0xcfd9dc, place(0, 1.7, 2.04)); b.geo('neon', ring(.51, .012, 5, 34), 0xfff0d2, place(0, 1.7, 2.05)); } else { b.box('wood', -.9, .9, 0, .75, .9, 1.3, OAKS[2]); pan(b, 0, 0); }
  // White roller heads, pull loops and aluminium joints in the upper windows.
  b.at(B);
  if (i > 0 && i < 6) {
    const z = d + .025, top = h.y1, x = h.x0 + .1;
    b.box('fabric', h.x0, h.x1, top - .24, top, z, z + .045, 0xe5e0d7, 't');
    b.box('metal', h.x0, h.x1, top - .265, top - .24, z - .005, z + .045, 0x9c9d96);
    for (const u of [x, x + .045]) b.cyl('plain', u, top - .82, z, .004, .004, .57, 4, 0xe0dcd1);
    b.box('plain', x, x + .045, top - .82, top - .803, z, z + .01, 0xe0dcd1);
  }
  // blinds of upright slats drawn to one side
  b.at(B); if (i === 0 || i === 3 || i === 5) { const from = i === 3 ? h.x1 - .9 : h.x0 + .05; for (let k = 0; k < 9; k++) b.box('fabric', from + k * .1, from + k * .1 + .02, h.y0 - .1, h.y1 + .1, d + .08, d + .17, 0xe6dfd0, 'tb'); } b.at(null); void r;
}
/** glazed white ware: smooth and glossy, without the joints of a tiled wall */
export const china = W => { const p = W.m.plain, c = p.clone(); c.onBeforeCompile = p.onBeforeCompile; c.customProgramCacheKey = p.customProgramCacheKey; c.roughness = .16; c.envMap = W.m.tile.envMap; c.envMapIntensity = .8; return inside(c, 'none', W.dt); };
/** the whole room with its windows, in a group of its own so it is only drawn nearby */
export function showroom(W, LIVE) {
  const g = new THREE.Group(), b = new Build(), R = BELLA, { x0, x1, z0, z1, h: H } = R, F = -10.4, r = rng(5), wall = 0xf4f1ea;
  b.flat('tile', x0, x1, z0, z1, .012, 0xe6e1d7); b.flat('tile', x0 - .2, x1 + .2, F, z0, .012, 0xcfcac0); b.quad('plaster', [x0, H, z0], [x1, H, z0], [x1, H, z1], [x0, H, z1], 0x252425); b.quad('plaster', [x1, 0, z0], [x1, 0, z1], [x1, H, z1], [x1, H, z0], wall); b.quad('plaster', [x1, 0, z1], [x0, 0, z1], [x0, H, z1], [x1, H, z1], 0xe8dcc6);
  // front wall, seen from inside, round the glass
  const lining = (n, a, e, holes, q) => { let u = a; const seg = (p, t, y0, y1) => t - p > .01 && b.quad('plaster', ...q(p, t, y0, y1), wall); for (const [p, t] of [...holes].sort((m, k) => m[0] - k[0])) { seg(u, p, 0, H); seg(p, t, 3.0, H); u = t; } seg(u, e, 0, H); }; lining(0, x0, x1, [...R.doors, ...R.wins], (p, t, a, c) => [[p, a, z0], [t, a, z0], [t, c, z0], [p, c, z0]]); lining(1, z0, z1, R.side, (p, t, a, c) => [[x0, a, t], [x0, a, p], [x0, c, p], [x0, c, t]]);
  const glaze = (a, e, M) => { b.at(M); b.quad('front', [e, .06, 0], [a, .06, 0], [a, 3.0, 0], [e, 3.0, 0]); const n = Math.max(1, Math.round((e - a) / 1.3)); for (let i = 0; i <= n; i++) { const x = a + (e - a) * i / n; b.box('metal', x - .009, x + .009, 0, 3.0, -.014, .014, 0x424344, 'tb'); } for (const y of [[0, .07], [2.93, 3.0]]) b.box('metal', a, e, ...y, -.03, .03, 0x2a2c2e); b.at(null); }; for (const [a, e] of R.wins) glaze(a, e, place(0, 0, F + .12)); for (const [a, e] of R.side) glaze(a, e, place(-9.88, 0, a + e, PI / 2));
  { const [a, e] = R.doors[0]; b.quad('front', [e, 2.36, F + .12], [a, 2.36, F + .12], [a, 3.0, F + .12], [e, 3.0, F + .12]); b.box('metal', a, e, 2.32, 2.4, F + .06, F + .3, 0x2a2c2e); for (const x of [a, e]) b.box('metal', x - .03, x + .03, 0, 3.0, F + .08, F + .16, 0x2a2c2e); doors(W, g, a, e, z0 - .1, LIVE, true);
    // Two warm recessed strips behind the threshold, and the dark door sensor.
    b.box('dark', a, e, .012, .017, z0, z0 + 1.3, 0x282422, 'b');
    for (const d of [.18, .31, 1.16]) b.box('neon', a + .11, e - .11, .017, .019, z0 + d, z0 + d + .019, 0xffd593, 'b');
    const mid = (a + e) / 2;
    b.box('dark', mid - .14, mid + .14, 2.33, 2.414, F + .003, F + .065, 0x17191b);
    b.box('neon', mid - .01, mid + .01, 2.35, 2.36, F, F + .004, 0x55cc87, 's');
   }
  // ceiling: dark field with a lowered panel, tracks and small lights
  b.box('plaster', x0 + 1.2, x1 - 1.2, H - .16, H, z0 + 3, z1 - 2.6, 0x252426, 't'); for (const [a, e, c, d] of [[x0 + 1.18, x1 - 1.18, z0 + 2.98, z0 + 3.0], [x0 + 1.18, x1 - 1.18, z1 - 2.6, z1 - 2.58]]) b.box('neon', a, e, H - .06, H - .03, c, d, 0xffe6ba, ''); for (let i = 0; i < 7; i++) for (let k = 0; k < 5; k++) { const x = x0 + (x1 - x0) * (i + .5) / 7, z = z0 + (z1 - z0) * (k + .5) / 5, y = z > z0 + 3 && z < z1 - 2.6 && x > x0 + 1.2 && x < x1 - 1.2 ? H - .172 : H - .012; b.cyl('neon', x, y, z, .075, .075, .012, 14, 0xfff1d8); b.cyl('metal', x, y + .002, z, .092, .092, .012, 14, 0xe9e7e0); } for (const z of [z0 + 1.3, z1 - 1.4]) { b.box('metal', x0 + 1, x1 - 1, H - .05, H - .02, z - .015, z + .015, BK); for (let x = x0 + 1.8; x < x1 - 1; x += 2.2) { b.cyl('metal', x, H - .2, z, .045, .045, .15, 12, BK); b.cyl('neon', x, H - .206, z, .036, .036, .008, 12, 0xffeac6); } }
  b.box('metal', x0 + 3.2, x0 + 4.1, H - .19, H - .16, z0 + 6, z0 + 6.9, 0xe9e9e6); b.box('metal', x0 + 12.2, x0 + 13.1, H - .19, H - .16, z0 + 6, z0 + 6.9, 0xe9e9e6); b.at(place(x0 + 7.6, 0, z1 - .02)); b.box('wood', -1.8, 1.8, 0, 2.7, -.05, 0, OAKS[2], 's'); for (let x = -1.76; x < 1.8; x += .12) b.box('wood', x, x + .06, 0, 2.7, -.08, -.05, OAKS[0], 's'); b.at(null); furniture(b, R);
  for (const [M, h, out, i] of SHOWN) shown(b, M, h, out, i, r);
  for (const m of b.done(g, { ...W.inner, china: china(W) }, { cast: true })) far(m, 160); g.userData.at = [0, -3]; (W.rooms ||= []).push(g); W.scene.add(g); void stick; void K;
  const l = []; for (const x of [-7, -2.4, 2.4, 7]) for (const z of [-7.5, -1.5]) l.push([x, 1.9, z, 0, 1, 0xffe4bf]); for (const [M, h, out] of SHOWN) { const v = new THREE.Vector3((h.x0 + h.x1) / 2, h.y1 - .3, 1.6 - out).applyMatrix4(M); l.push([v.x, v.y - .6, v.z, 0, .8, 0xffdcab]); } for (const x of [-7.2, -1.5, 7.6]) l.push([x, 2.4, -12.6, 8, .3]); for (const z of [-8, -3.2]) l.push([-12, 2.6, z, 7, .35]); W.lamps(l); return g;
}
