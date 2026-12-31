// Inside Brilliant Homes: baths, toilets and basins behind the glass as in its photograph, and further in the showers, tiles, taps and heaters a shop like it sells. The arrangement is our own.
import * as THREE from 'three';
import { place, Build, far } from '../build.js';
import { furniture } from '../props.js';
import { BRILLIANT, STEPS } from './lots.js';
import { doors, china } from './showroom.js';
/** the room with its goods, in a group of its own, lifted to the height of the steps */
export function brilliant(W, LIVE) {
  const g = new THREE.Group(), b = new Build(), R = BRILLIANT, { x0, x1, z0, z1, h: H } = R, C = 0xf3f1ec, F = z1 + .22, w = x1 - x0;
  b.flat('tile', x0, x1, z0, F, .014, 0xe9e5dc); b.quad('plaster', [x0, H, z0], [x1, H, z0], [x1, H, F], [x0, H, F], 0xf6f4ef); b.quad('plaster', [x0, 0, z0], [x1, 0, z0], [x1, H, z0], [x0, H, z0], 0xe6ddcd); b.quad('plaster', [x0, 0, F], [x0, 0, z0], [x0, H, z0], [x0, H, F], C); b.quad('plaster', [x1, 0, z0], [x1, 0, F], [x1, H, F], [x1, H, z0], C);
  // the backs of the columns between the bays, and the wall over the glass
  const X = v => -544.7 - v; for (const [a, e] of [[9.85, 10.45], [14.6, 15.2], [19.4, 20]]) b.box('plaster', X(e), X(a), 0, H, F - .3, F - .06, C, ''); b.quad('plaster', [x1, 3.1, F - .08], [x0, 3.1, F - .08], [x0, H, F - .08], [x1, H, F - .08], C);
  const [a, e] = R.doors[0]; doors(W, g, a, e, F - .14, LIVE); for (const x of [a, e]) b.box('metal', x - .03, x + .03, 0, 3.1, F - .16, F - .06, 0x8f9698);
  // skirting, square lights in the ceiling, a slatted wall behind the counter with a line of light over it
  for (const [p, q, s, t] of [[x0, x1, z0, z0 + .015], [x0, x0 + .015, z0, F], [x1 - .015, x1, z0, F]]) b.box('tile', p, q, 0, .1, s, t, 0xcfc8ba, 'b');
  for (let i = 0; i < 6; i++) for (let k = 0; k < 4; k++) { const x = x0 + w * (i + .5) / 6, z = z0 + (z1 - z0) * (k + .5) / 4; b.box('metal', x - .32, x + .32, H - .02, H - .004, z - .32, z + .32, 0xe4e4e0, ''); b.box('neon', x - .29, x + .29, H - .024, H - .02, z - .29, z + .29, 0xfff6e6, ''); }
  b.at(place(x0 + 12.6, 0, z0 + 2.6)); b.box('wood', -1.9, 1.9, 0, 2.5, -.08, 0, 0x6b4a30, ''); for (let x = -1.86; x < 1.86; x += .13) b.box('wood', x, x + .065, 0, 2.5, 0, .03, 0x8a6440, 'b'); b.box('neon', -1.86, 1.86, 2.52, 2.55, -.03, .02, 0xffe2b4, ''); b.at(null); furniture(b, R);
  for (const m of b.done(g, { ...W.inner, china: china(W) }, { cast: true })) far(m, 120); g.position.y = STEPS.h; g.userData.at = [(x0 + x1) / 2, (z0 + z1) / 2]; (W.rooms ||= []).push(g); W.scene.add(g);
  const l = []; for (const x of [2.6, 7.4, 12.2, 17]) for (const z of [2.6, 8.4]) l.push([x0 + x, STEPS.h + 1.9, z0 + z, 0, 1, 0xfff0da]); W.lamps(l); return g;
}
