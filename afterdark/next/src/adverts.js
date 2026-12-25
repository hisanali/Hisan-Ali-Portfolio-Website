// What gets fixed to buildings after they are built: signs that stick out over shop doors, cloths tied to balconies, posters pasted low on a blank wall, and the big ones up high.
import * as THREE from 'three';
import { place, rng } from './build.js';
import { rod } from './boats.js';
import { cloth } from './flex.js';
import { printUV, BLADES } from './prints.js';
import { bare } from './outer.js';
import { rise } from './build-rng.js';
import { PLOTS } from './map.js';

const quad = (b, m, u, P, col = 0xffffff) => b.quad(m, ...P, col, [[u[0], u[1]], [u[2], u[1]], [u[2], u[3]], [u[0], u[3]]]);
/** a lit box on a bracket, square to the wall. x: along the front; z: how far out it starts */
export function blade(b, i, x, y, z, w, h) {
  const U = printUV('blade', i), T = .055, c = [0x2b2f33, 0xb4b8ba, 0x2b2f33, 0x5a4a3a][i & 3], z1 = z - w;
  b.box('metal', x - T, x + T, y - .02, y, z1 - .02, z + .02, c); b.box('metal', x - T, x + T, y + h, y + h + .02, z1 - .02, z + .02, c); b.box('metal', x - T, x + T, y, y + h, z1 - .02, z1, c); b.box('metal', x - T, x + T, y, y + h, z, z + .02, c);
  quad(b, 'advert2', U, [[x - T - .003, y, z1], [x - T - .003, y, z], [x - T - .003, y + h, z], [x - T - .003, y + h, z1]]); quad(b, 'advert2', U, [[x + T + .003, y, z], [x + T + .003, y, z1], [x + T + .003, y + h, z1], [x + T + .003, y + h, z]]);
  for (const v of [y + h * .16, y + h * .86]) { b.box('metal', x - .02, x + .02, v - .02, v + .02, z, 0, c); b.box('metal', x - .06, x + .06, v - .08, v + .08, -.014, 0, 0x6a6e70); }
}
/** bills pasted on a wall that looks towards -z, some over others, some half torn off */
export function bills(b, x, y, z, n, r) {
  let u = x; const k0 = r() * 4 | 0; for (let i = 0; i < n; i++) { const w = .52, h = .853, a = r.r(-.035, .035), v = y + r.r(-.07, .07), q = z - .002 - i * .0012, tear = r() < .2 ? r.r(.25, .6) : 0, U = printUV('poster', (k0 + (i * 3 + (r() < .3 ? 1 : 0))) % 4), P = (s, t) => [u + s * Math.cos(a) - t * Math.sin(a), v + s * Math.sin(a) + t * Math.cos(a), q], col = r.pick([0xffffff, 0xf4eee0, 0xe6dfd0]), V = [U[0], U[1], U[2], U[3] - (U[3] - U[1]) * tear];
    b.quad('flex2', P(w, 0), P(0, 0), P(0, h * (1 - tear)), P(w, h * (1 - tear * r.r(.5, .9))), col, [[V[0], V[1]], [V[2], V[1]], [V[2], V[3]], [V[0], V[3]]]); if (tear) b.quad('plain', P(w * .9, h * (1 - tear)), P(.05, h * (1 - tear)), P(.12, h * .97), P(w * .7, h * .99), 0xd8d0c0); u += r() < .3 ? .3 : .56 + r.r(0, .1); }
}
/** a cloth tied along a balcony rail */
const tied = (b, i, x, y, z, w) => { const h = w * .32, U = printUV('strip', i); cloth(b, 'flex2', U, [[x + w / 2, y, z], [x - w / 2, y, z], [x - w / 2, y + h, z], [x + w / 2, y + h, z]], { nu: 14, nv: 4, sag: .02, loose: .5, belly: .04, eyes: 4, back: 0, seed: Math.round(x * 9 + y * 5) + 11 }); };

const STREET = new Set(['flats', 'tower', 'merchant', 'house', 'hotel']);
/** the small things, for one building, close to */
export function dressed(b, p, M) {
  const r = rng((p.seed >>> 0) % 99991 + 211), hang = b.hang; b.hang = null; if (!STREET.has(p.kind) && p.kind !== 'shed') return;
  for (const s of b.shops || []) { const k = BLADES.indexOf(s.id), tall = p.kind === 'tower'; if (k < 0 || r() > .62) continue; b.at(s.M); const left = r() < .5, x = left ? s.x0 + .09 : s.x1 - .09, h = tall ? r.r(1.5, 1.9) : r.r(1.05, 1.3), w = h * .305; blade(b, k, x, tall ? 2.5 : 2.32, tall ? -.2 : -.16, w, h); }
  b.at(M);
  if (hang && hang.length) { const used = new Set(); for (const [x, y, W, f] of hang) { if (f > 6 || r() > (f < 3 ? .34 : .16)) continue; let i = f === 1 ? r.pick([1, 2, 4, 0]) : r.pick([0, 0, 4, 2]); if (used.has(i)) i = 0; if (used.has(i) && r() < .6) continue; used.add(i); const w = Math.min(W - .1, r.r(2.3, 3)); tied(b, i, x + (W - w) * r.r(-.4, .4), y + .06, -1.285, w); } }
  if (p.kind !== 'hotel') { const B = bare(p); [[0, p.d, Math.PI / 2, p.d], [p.w, 0, -Math.PI / 2, p.d]].forEach(([x, z, a, n], i) => { if (!B[i] || r() > .5) return; b.at(M.clone().multiply(place(x, 0, z, a))); const k = 2 + r() * 4 | 0, w = k * .55; if (n > w + 3) bills(b, i ? r.r(1, Math.min(4, n - w - 1)) : n - w - r.r(1, Math.min(4, n - w - 1)), r.r(1.0, 1.35), -.066, k, r); }); }
  b.at(null);
}

/** which block carries which big picture, spread about so that no two alike are seen together */
export const BIG = (() => {
  const out = [], near = (x, z, k, i, d) => out.some(q => Math.hypot(q.x - x, q.z - z) < (q.k === k && q.i === i ? 150 : d)); PLOTS.forEach((p, n) => { if (p.kind !== 'tower' && p.kind !== 'flats' || p.z0 > 440 || p.x0 < 270) return; const r = rng((p.seed >>> 0) % 9973 + n * 5), x = (p.x0 + p.x1) / 2, z = (p.z0 + p.z1) / 2, H = p.kind === 'tower' ? p.floors * 3.7 + 1.5 : rise(p).h, B = bare(p), add = o => { out.push({ p, x, z, H, ...o }); };
    const pickOf = (k, m, d) => { const s = r() * m | 0; for (let j = 0; j < m; j++) if (!near(x, z, k, (s + j) % m, d)) return (s + j) % m; return -1; };
    if (p.kind === 'tower' && r() < .62) { const i = pickOf('drape', 4, 42), w = Math.min(p.w * .42, H * .34, r.r(7, 11)); if (i >= 0 && H > 28) add({ k: 'drape', i, side: 0, u: r.r(.2, .8), y: r.r(9, 13), w }); }
    if (p.kind === 'tower' && B[2] && r() < .4) { const i = pickOf('drape', 4, 42); if (i >= 0 && H > 28) add({ k: 'drape', i, side: 3, u: r.r(.25, .75), y: r.r(9, 14), w: Math.min(p.w * .4, H * .3, r.r(7, 10)) }); } if (p.kind === 'flats') { const s = B[0] && B[1] ? r() * 2 | 0 : B[0] ? 0 : B[1] ? 1 : -1; if (s >= 0 && r() < .6) { const tall = r() < .5, k = tall ? 'drape' : 'wide', i = pickOf(k, tall ? 4 : 2, 34); if (i >= 0) add({ k, i, side: s + 1, u: r.r(.35, .65), y: r.r(5, 6.6), w: tall ? Math.min((H - 7) / 1.758, r.r(4.6, 6)) : Math.min(p.d - 3, r.r(8, 11)) }); } if (B[2] && r() < .42) { const tall = r() < .55, k = tall ? 'drape' : 'wide', i = pickOf(k, tall ? 4 : 2, 34); if (i >= 0) add({ k, i, side: 3, u: r.r(.25, .75), y: r.r(5.4, 7), w: tall ? Math.min((H - 7.4) / 1.758, r.r(4.6, 6.2)) : Math.min(p.w - 3, r.r(8, 11)) }); } if (r() < .5) { const i = pickOf('board', 5, 30); if (i >= 0) add({ k: 'board', i, side: 0, u: r.r(.35, .65), y: H + 1.6, w: Math.min(p.w * .8, r.r(9, 12)) }); } } });
  return out;
})();
/** the big ones: seen from across the district, so they belong to the ground */
export function big(b) {
  for (const q of BIG) { const { p, k, i, side, u, y, w } = q, M = place(p.ox, 0, p.oz, p.ry), n = side === 1 || side === 2 ? p.d : p.w, roof = k === 'board', h = w * (k === 'drape' ? 900 / 512 : k === 'wide' ? 400 / 1024 : 1 / 3), x = Math.max(w / 2 + .5, Math.min(n - w / 2 - .5, n * u)), z = roof ? .9 : side ? -.42 : -.66, r = rng(i * 7 + (p.seed >>> 0) % 997), first = roof ? [0, 1, 2, 3, 6][i] : i, U = printUV(k, first), steel = r.pick([0x7c8488, 0x5d6266, 0x8a8478]);
    b.at(side ? M.clone().multiply(side === 1 ? place(0, 0, p.d, Math.PI / 2) : side === 2 ? place(p.w, 0, 0, -Math.PI / 2) : place(p.w, 0, p.d, Math.PI)) : M); const X0 = x - w / 2, X1 = x + w / 2, lit = roof || k === 'wide' || p.kind === 'tower';
    cloth(b, lit ? roof ? 'advert' : 'advert2' : 'flex2', U, [[X1, y, z], [X0, y, z], [X0, y + h, z], [X1, y + h, z]], { nu: 10, nv: k === 'drape' ? 14 : 4, sag: 0, edge: .1, loose: lit ? .06 : .3, belly: lit ? .02 : .14, eyes: 4, back: 0, seed: i + 5 + side * 3 + Math.round(p.x0) });
    b.quad('metal', [X0, y, z + .05], [X1, y, z + .05], [X1, y + h, z + .05], [X0, y + h, z + .05], 0x8c9290); b.quad('metal', [X1, y, z + .1], [X0, y, z + .1], [X0, y + h, z + .1], [X1, y + h, z + .1], 0x8c9290);
    b.box('metal', X0 - .08, X1 + .08, y - .09, y, z - .03, z + .12, steel); b.box('metal', X0 - .08, X1 + .08, y + h, y + h + .08, z - .03, z + .12, steel); for (const s of [X0 - .08, X1]) b.box('metal', s, s + .08, y, y + h, z - .03, z + .12, steel);
    if (roof) for (let c = X0 + w * .08; c < X1; c += w * .28) { b.box('metal', c - .07, c + .07, q.H, y + h, z + .12, z + .26, steel); rod(b, 'metal', [c, q.H, z + 2.1], [c, y + h * .7, z + .2], .05, .05, 6, steel); b.box('stone', c - .3, c + .3, q.H, q.H + .22, z + 1.8, z + 2.4, 0xb8b0a0, 'b'); }
    else for (let v = y + h * .12; v < y + h; v += h * .25) for (const s of [X0 + w * .1, X1 - w * .1]) b.box('metal', s - .04, s + .04, v - .04, v + .04, z + .1, 0, steel);
    if (lit) for (let c = 0; c < 4; c++) { const e = X0 + w * (c + .5) / 4, d = z - 1.0; rod(b, 'metal', [e, y + h + .04, z], [e, y + h + .32, d], .02, .02, 5, 0x4a5256); b.box('metal', e - .16, e + .16, y + h + .28, y + h + .4, d - .08, d + .08, 0x2c3134); b.box('glow', e - .13, e + .13, y + h + .268, y + h + .28, d - .06, d + .06, 0xffffff, 'nsewb'); }
  } b.at(null);
}
