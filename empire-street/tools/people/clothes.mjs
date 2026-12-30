// The clothes, cut from the body's own shapes a little larger, so they fit wherever the body goes. Millimetres, arms held out as in body.mjs.
// Each is { f: the solid, zone(x, y, z): which colour, box, fine: how small its details are }.
import { bone, carve, clamp, cloud, egg, join, meet, mix, oval, speck, step, table, tube } from './sdf.mjs';
import { ARM, JOINT, armOf, bust, legOf, seat, trunkOf, yoke } from './body.mjs';

/** Which colour: the garment's own, a second one, its trim, bare skin, buttons and buckles, and dark seams. */
export const ZONE = { main: 0, second: 1, trim: 2, skin: 3, metal: 4, dark: 5 };
const ease = rows => { const f = table(rows); return (at, E) => f(at, E); };
const alongArm = (ax, y) => (ax - JOINT.shoulder[0]) * ARM.along[0] + (y - JOINT.shoulder[1]) * ARM.along[1], outArm = (ax, y) => (ax - JOINT.shoulder[0]) * ARM.out[0] + (y - JOINT.shoulder[1]) * ARM.out[1];
/** Cut open where `inside` runs out, and hollow for `deep` behind the edge. */
const open = (d, inside, deep = 46, thick = 3) => Math.max(d, -inside, -Math.max(d + thick, inside - deep));

// ---- folds ----------------------------------------------------------------------------------
const wave = (v, n) => { const s = Math.sin(v + 1.7 * n); return s > 0 ? s * s * (3 - 2 * s) : 0.35 * s; };
/** Creases where a sleeve bends and where it bunches at the wrist. */
const sleeveFolds = (ax, y, z, to, much = 1) => {
  const t = alongArm(ax, y), u = outArm(ax, y), v = z - JOINT.shoulder[2]; if (t < 60) return 0; const n = cloud(t / 60, u / 40 + 9, v / 40), way = v * 0.35 + u * 0.12;
  return much * (3.4 * Math.exp(-(((t - 292) / 58) ** 2)) * wave((t + way) / 3.9, n * 2) * step(-46, 20, v) + 2.6 * Math.exp(-(((t - 292) / 70) ** 2)) * wave((t - way * 1.4) / 5.4, n * 2.4 + 2) + (to > 300 ? 3.6 * step(to - 120, to - 26, t) * wave((t + way * 0.6) / 4.2, n * 2.6) : 0) + 1.6 * step(60, 140, t) * step(to + 10, to - 60, t) * wave((u * 1.4 + t * 0.35) / 9, n * 3));
};
/** Pulls that run from the underarm, and soft slack round the waist. */
const bodyFolds = (ax, y, z, hem, much = 1) => {
  const n = cloud(ax / 70, y / 80, z / 60 + 4), a = Math.atan2(ax, z), under = Math.hypot(ax - 142, y - 1185), round = Math.atan2(y - 1185, 142 - ax);
  return much * (2.8 * Math.exp(-((under / 105) ** 2)) * wave(round * 6.2 + under / 60, n * 1.6) * step(16, 60, under) + 3 * step(1130, 1010, y) * step(hem - 40, hem + 90, y) * wave(y / 13.5 + a * 1.6, n * 4) * (0.5 + 0.5 * n) + 3.4 * step(1060, hem, y) * wave(a * 7.5 + y / 120, n * 2));
};
/** The seat, the knees and the ankles of trousers. */
const legFolds = (ax, y, z, hem, much = 1) => {
  const n = cloud(ax / 50 + 3, y / 60, z / 50), x = ax - 90;
  return much * (3 * Math.exp(-(((y - 805) / 60) ** 2)) * step(-20, 50, z) * wave((y + ax * 0.75) / 5.6, n * 1.5) + 2.8 * Math.exp(-(((y - 470) / 62) ** 2)) * wave((y + z * 0.3 + x * 0.2) / 5.2, n * 2.4) * step(60, -40, z) + 1.7 * Math.exp(-(((y - 520) / 70) ** 2)) * wave((y - z * 0.5) / 7, n * 2) + (hem < 200 ? 4.4 * step(215, 85, y) * step(hem - 10, hem + 26, y) * wave((y + x * 0.35 + z * 0.12) / 5.6, n * 3) : 0) + 1.4 * wave((x * 0.5 + z) / 13 + y / 160, n * 3) * step(850, 700, y));
};

// ---- the neck -------------------------------------------------------------------------------
/** Round the neck: height over the collar's own slanting plane, distance out, and the way round from the front (0) to the nape (pi). */
const round = (ax, y, z, out) => { const p = y - 1336, q = z + 20, f = -p * 0.4226 + q * 0.9063; out[0] = p * 0.9063 + q * 0.4226; out[1] = Math.hypot(ax, f * 1.06); out[2] = Math.atan2(ax, f); return out; };
const R = [0, 0, 0];
const crew = (d, ax, y, z, wide = 64, high = 9, thick = 3.6) => { round(ax, y, z, R); d = Math.max(d, -Math.max(R[1] - wide + 1, -34 - R[0])); const q = Math.max(Math.abs(R[0] - 1) - high, Math.abs(R[1] - wide - 1.5 + R[0] * 0.28) - thick + 2.5); return join(d, q - 2.5, 3); };
/** A stand and two leaves folded over it, open at the throat. */
const collar = (d, ax, y, z, { wide = 61, stand = 26, fall = 34, point = 30, gap = 0.3, leaf = 24 } = {}) => {
  round(ax, y, z, R); const [h, r, a] = R; d = Math.max(d, -Math.max(r - wide + 1, -30 - h));
  const open = (gap - a) * r, up = Math.max(Math.abs(r - wide - 1 + h * 0.12) - 2.4, h - stand, -10 - h, open * 0.9);
  // The leaf runs from the top of the stand outward and down, longest at the front corner.
  const low = stand - fall - point * step(1.3, gap + 0.1, a), t = clamp((stand - h) / (stand - low), 0, 1), at = wide + 4 + (leaf + 7 * step(1.6, 0.5, a)) * Math.pow(t, 0.75), fold = Math.max(Math.abs(r - at) * 0.8 - 2.6, low - h, h - stand - 3, (gap - 0.02 + 0.1 * t - a) * r * 0.85);
  return Math.min(d, up, fold);
};

// ---- tops -----------------------------------------------------------------------------------
const loose = (a, b) => rows => rows.map(([y, w, f, k]) => [y, w * a + b, f * a + b, k * a + b]);
const TEE = [[1372, 5, 5, 5], [1318, 7, 7, 7], [1290, 9, 9, 9], [1200, 10, 13, 12], [1150, 12, 18, 14], [1095, 17, 26, 19], [1040, 24, 31, 26], [995, 27, 31, 30], [955, 21, 27, 26], [915, 13, 22, 18], [870, 9, 19, 13], [820, 9, 18, 12], [740, 14, 24, 20]];
/** The trunk of any top: `rows` how loose it hangs, `g` how thick over the shoulders. */
const torso = (rows, g, hem, deep) => { const t = trunkOf(ease(rows)); return (ax, y, z, more = 0) => { let d = t(ax, y, z); if (y > 1180) d = join(d, yoke(ax, y, z, g), 28); if (y < 1310 && y > 1010) d = join(d, bust(ax, y, z, g * 0.7), 46); if (y < 940) d = join(d, seat(ax, y, z, g), 30); return open(d - more, y - hem, deep); }; };
const sleeve = (rows, to, deep = 46) => { const a = armOf(ease(rows), -50, 600); return (ax, y, z, more = 0) => open(a(ax, y, z) - more, to - alongArm(ax, y), deep); };
const SHORT = [[-40, 6, 6, 6], [0, 9, 9, 9], [60, 11, 11, 11], [170, 17, 15, 16], [230, 20, 18, 18]], LONG = [[-40, 7, 7, 7], [0, 10, 10, 10], [80, 12, 11, 11], [200, 13, 12, 12], [296, 14, 13, 14], [400, 16, 14, 15], [470, 17, 14, 14], [505, 11, 8, 8], [540, 10, 8, 8]];
const BOX = [-520, 600, -190, 520, 1420, 190];
const button = (d, ax, x, y, z, at, r = 5.4) => { for (const [bx, by, bz] of at) d = Math.min(d, Math.max(Math.hypot((bx ? ax : x) - bx, y - by, (z - bz) * 0.4) - r, 0)); return d; };
const box = (v, a, b) => Math.max(a - v, v - b);

export const tee = (() => {
  const t = torso(TEE, 7, 858), s = sleeve(SHORT, 172, 40);
  const f = (x, y, z) => { const ax = Math.abs(x); let d = t(ax, y, z, bodyFolds(ax, y, z, 858)); d = join(d, s(ax, y, z, sleeveFolds(ax, y, z, 172)), 22); return crew(d, ax, y, z, 65, 8); };
  return { f, box: BOX, zone: (ax, y, z) => { round(ax, y, z, R); return R[1] < 74 && R[0] > -9 && Math.abs(R[1] - 67) < 9 ? ZONE.trim : ZONE.main; } };
})();
const front = z => z > 0;
export const shirt = (() => {
  const t = torso(loose(0.72, 2)(TEE), 8, 842), s = sleeve(LONG, 520, 34), strip = (x, y, z) => z > 20 && y > 842 ? 1.8 * step(16.5, 14.5, Math.abs(x)) : 0;
  const f = (x, y, z) => {
    const ax = Math.abs(x), a = alongArm(ax, y), cuff = 2.4 * step(456, 460, a); let d = t(ax, y, z, bodyFolds(ax, y, z, 842, 0.85) + strip(x, y, z) + (z > 30 ? 1.6 * step(0, 2, -Math.max(box(ax, 44, 104), box(y, 1118, 1212))) : 0));
    d = join(d, s(ax, y, z, sleeveFolds(ax, y, z, 456) * step(470, 452, a) + cuff), 22); d = collar(d, ax, y, z);
    for (let i = 0; i < 6; i++) { const by = 1262 - i * 72; if (Math.abs(y - by) < 14 && ax < 12 && z > 40) d = Math.min(d, Math.max(Math.hypot(x, y - by) - 5.2, t(ax, y, z, 3.6))); }
    return d;
  };
  return { f, box: BOX, fine: 3, zone: (ax, y, z, x) => { round(ax, y, z, R); if (z > 40 && ax < 6) for (let i = 0; i < 6; i++) if (Math.hypot(ax, y - 1262 + i * 72) < 5.6) return ZONE.metal; return R[0] > -46 && R[1] < 100 && (R[0] > 2 || z > 0) && y > 1268 || alongArm(ax, y) > 458 && ax > 300 ? ZONE.trim : ZONE.main; } };
})();
export const knit = (() => {
  const t = torso(loose(1, 5)(TEE), 13, 850), s = sleeve(loose(1.12, 4)(LONG), 520, 34);
  const f = (x, y, z) => { const ax = Math.abs(x), a = alongArm(ax, y), hem = step(906, 900, y), cuff = step(472, 478, a); let d = t(ax, y, z, bodyFolds(ax, y, z, 850, 1.2) * (1 - hem) - 7 * hem); d = join(d, s(ax, y, z, sleeveFolds(ax, y, z, 474, 1.3) * (1 - cuff) - 5 * cuff), 26); return crew(d, ax, y, z, 63, 13, 5.2); };
  return { f, box: BOX, zone: (ax, y, z) => { round(ax, y, z, R); return y < 903 && ax < 260 || alongArm(ax, y) > 475 && ax > 300 || R[1] < 78 && R[0] > -14 && Math.abs(R[1] - 66) < 12 ? ZONE.trim : ZONE.main; } };
})();
/** A hood lying open on the back and round the neck. */
const hood = (d, ax, y, z, big = 1) => { round(ax, y, z, R); const back = step(0.9, 2.6, R[2]), r = 76 + 10 * back, q = egg(R[1] - r, R[0] - 10 - 6 * back, 0, 17 + 12 * back * big, 24 + 14 * back * big, 60), pouch = egg(ax, y - 1286, z + 112, 92, 72 * big, 40); d = join(d, q, 10); d = join(d, pouch, 26); return carve(d, egg(ax, y - 1382, z + 62, 58, 44, 46), 14); };
const DRAWN = tube([[24, 1300, 70, 3.2], [30, 1262, 92, 3.2], [33, 1210, 108, 3.2], [34, 1172, 116, 3.2]], 3);
export const hoodie = (() => {
  const t = torso(loose(1.05, 7)(TEE), 15, 846), s = sleeve(loose(1.2, 5)(LONG), 520, 34), pocket = (ax, y) => Math.max(box(y, 896, 1016), ax - mix(112, 74, clamp((y - 920) / 90, 0, 1)));
  const f = (x, y, z) => { const ax = Math.abs(x), a = alongArm(ax, y), hem = step(898, 892, y), cuff = step(472, 478, a); let d = t(ax, y, z, bodyFolds(ax, y, z, 846, 1.25) * (1 - hem) - 7 * hem + (z > 30 ? 5 * step(1, -3, pocket(ax, y)) : 0)); d = join(d, s(ax, y, z, sleeveFolds(ax, y, z, 474, 1.4) * (1 - cuff) - 6 * cuff), 26); round(ax, y, z, R); d = Math.max(d, -Math.max(R[1] - 60, -32 - R[0])); d = hood(d, ax, y, z); if (z > 40) d = Math.min(d, DRAWN(ax, y, z)); return d; };
  return { f, box: [-520, 600, -210, 520, 1440, 190], zone: (ax, y, z) => z > 40 && DRAWN(ax, y, z) < 1.2 ? ZONE.second : y < 895 && ax < 260 || alongArm(ax, y) > 475 && ax > 300 ? ZONE.trim : ZONE.main };
})();
/** A short jacket worn open over a shirt; `kind` decides its collar, pockets and hem. */
const jacket = kind => {
  const rib = kind === 'varsity', t = torso(loose(1.05, rib ? 11 : 10)(TEE), 17, rib ? 862 : 836, 60), under = torso(loose(0.7, 2)(TEE), 8, 852), s = sleeve(loose(1.12, 7)(LONG), 516, 34), gap = y => mix(46, 88, clamp((1290 - y) / 400, 0, 1)) + 5 * Math.sin(y / 60);
  const f = (x, y, z) => {
    const ax = Math.abs(x), a = alongArm(ax, y), hem = rib ? step(916, 910, y) : 0, cuff = step(rib ? 470 : 458, rib ? 476 : 462, a);
    let d = t(ax, y, z, bodyFolds(ax, y, z, 836, 1.1) * (1 - hem) - 8 * hem + (z > 20 ? 2.4 * step(0, -3, rib ? 9 : Math.max(box(ax, 58, 128), box(y, 1108, 1200))) + (rib ? -3 * step(0, -3, Math.abs(ax * 0.86 + (y - 985) * 0.5 - 104) - 5 + Math.max(0, Math.abs(y - 985) - 52)) : 2.6 * step(0, -3, Math.max(box(ax, 78, 160), box(y, 880, 985)))) : 0));
    d = join(d, s(ax, y, z, sleeveFolds(ax, y, z, 474, 1.25) * (1 - cuff) + (rib ? -6 : 2) * cuff), 26);
    // Open down the front, with a turned edge, over what is worn beneath.
    if (z > -20) { const edge = ax - gap(y); d = Math.max(d, -edge); d = Math.max(d, -Math.max(t(ax, y, z) + 5, edge - 44)); }
    if (rib) { round(ax, y, z, R); d = Math.max(d, -Math.max(R[1] - 64, -30 - R[0])); d = Math.min(d, Math.max(Math.abs(R[1] - 70 + R[0] * 0.1) - 5, Math.abs(R[0] - 4) - 18, (0.62 - R[2]) * R[1]) - 1); }
    else d = collar(d, ax, y, z, { wide: 70, stand: 26, fall: 50, point: 40, gap: 0.62, leaf: 30 });
    return Math.min(d, crew(under(ax, y, z), ax, y, z, 65, 8));
  };
  const zone = (ax, y, z) => { round(ax, y, z, R); if (under(ax, y, z) < 2.5 && z > 0 && ax < gap(y) + 12 || R[1] < 75 && Math.abs(R[0]) < 9 && Math.abs(R[1] - 67) < 9 && z > 10 && ax < 48) return ZONE.second; if (rib) return y < 913 && ax < 260 || alongArm(ax, y) > 473 && ax > 300 || R[1] < 84 && R[0] > -15 && R[1] > 58 ? ZONE.trim : alongArm(ax, y) > 14 && outArm(ax, y) > -70 && ax > 158 ? ZONE.metal : ZONE.main; return ZONE.main; };
  return { f, box: [-520, 600, -190, 520, 1420, 200], fine: 3.2, zone };
};
export const overshirt = jacket('overshirt'), varsity = jacket('varsity');
/** A coat to the thigh, done up; with a hood, or with a wide collar and two rows of buttons. */
const coat = kind => {
  const parka = kind === 'parka', hem = parka ? 700 : 600, rows = loose(1.05, 14)(TEE).filter(r => r[0] > 900).concat([[900, 32, 42, 38], [820, 36, 52, 44], [700, 50, 62, 56], [560, 74, 84, 78]]), t = trunkOf(ease(rows)), low = table([[720, 0], [700, 0], [560, 0]]);
  const trunkLong = (() => { const g = table([[1372, 0], [720, 0], [700, 2], [560, 22]]), E = [0]; return (ax, y, z) => { if (y > 720) return t(ax, y, z); g(y, E); return oval(ax, z + 4, 184 + E[0], 128 + E[0], 138 + E[0], 2.3) * 0.88; }; })();
  const s = sleeve(loose(1.22, 9)(LONG), 516, 34), pocket = (ax, y) => Math.max(box(ax, 74, 156), box(y, 800, 916)), over = parka ? 26 : 62;
  const f = (x, y, z) => {
    const ax = Math.abs(x), a = alongArm(ax, y), cuff = step(462, 468, a), flap = z > 20 ? 4 * step(1.5, -1.5, parka ? ax - over : Math.abs(x + 8) - over - 8) : 0;
    let d = trunkLong(ax, y, z); if (y > 1180) d = join(d, yoke(ax, y, z, 20), 28); if (y < 1310 && y > 1010) d = join(d, bust(ax, y, z, 13), 50);
    d -= bodyFolds(ax, y, z, 880, 1.1) + flap + (z > 0 ? 4 * step(1, -2, pocket(ax, y)) + 2 * step(1, -2, Math.max(box(ax, 72, 158), box(y, 892, 924))) : 0) + 3 * step(860, hem, y) * wave(Math.atan2(ax, z) * 7, cloud(ax / 80, y / 200, z / 80) * 2);
    d = open(d, y - hem, 260, 4); d = join(d, s(ax, y, z, sleeveFolds(ax, y, z, 470, 1.4) * (1 - cuff) + 2.4 * cuff), 28);
    round(ax, y, z, R); d = Math.max(d, -Math.max(R[1] - 62, -30 - R[0]));
    d = parka ? hood(d, ax, y, z, 1.15) : collar(d, ax, y, z, { wide: 72, stand: 30, fall: 60, point: 58, gap: 0.5, leaf: 38 });
    const surface = trunkLong(ax, y, z); for (let i = 0; i < (parka ? 5 : 4); i++) { const by = parka ? 1236 - i * 92 : 1140 - i * 84, bx = parka ? 0 : 38; if (Math.abs(y - by) < 24 && z > 30) d = Math.min(d, parka ? Math.max(egg(x, y - by, 0, 21, 5.4, 999), surface - 14) : Math.max(Math.hypot(ax - bx, y - by) - 8.4, surface - 9)); }
    return d;
  };
  const zone = (ax, y, z) => { if (z > 30 && ax < 60) for (let i = 0; i < (parka ? 5 : 4); i++) if (parka ? egg(ax, y - 1236 + i * 92, 0, 22, 6.2, 999) < 0 : Math.hypot(ax - 38, y - 1140 + i * 84) < 8.8) return ZONE.metal; return alongArm(ax, y) > 465 && ax > 300 ? ZONE.trim : ZONE.main; };
  return { f, box: [-520, hem - 10, -215, 520, 1450, 215], fine: 3.6, zone, hem };
};
export const parka = coat('parka'), overcoat = coat('overcoat');
export const chef = (() => {
  const t = torso(loose(0.8, 6)(TEE), 11, 800), s = sleeve(LONG, 470, 40);
  const f = (x, y, z) => {
    const ax = Math.abs(x), a = alongArm(ax, y), flap = z > 20 && y > 960 ? 3 * step(1.5, -1.5, Math.abs(x + 4) - mix(60, 84, clamp((y - 960) / 300, 0, 1))) : 0; let d = t(ax, y, z, bodyFolds(ax, y, z, 800, 0.8) + flap); d = join(d, s(ax, y, z, sleeveFolds(ax, y, z, 420) + 3 * step(424, 428, a)), 24);
    round(ax, y, z, R); d = Math.max(d, -Math.max(R[1] - 59, -30 - R[0])); d = Math.min(d, Math.max(Math.abs(R[1] - 62) - 2.6, Math.abs(R[0] - 8) - 20, (0.16 - R[2]) * R[1]) - 0.8);
    for (let i = 0; i < 4; i++) { const by = 1218 - i * 64, bx = 50 - i * 3; if (Math.abs(y - by) < 14 && z > 30 && ax < 70) d = Math.min(d, Math.max(Math.hypot(ax - bx, y - by) - 6.6, t(ax, y, z) - 7)); } return d;
  };
  return { f, box: BOX, fine: 3, zone: (ax, y, z) => { if (z > 30) for (let i = 0; i < 4; i++) if (Math.hypot(ax - 50 + i * 3, y - 1218 + i * 64) < 7) return ZONE.metal; round(ax, y, z, R); return R[1] < 70 && R[0] > -13 && R[1] > 56 && R[0] < 30 || alongArm(ax, y) > 426 && ax > 260 ? ZONE.trim : ZONE.main; } };
})();
/** A light top drawn in at the waist, for skirts and dresses. */
export const blouse = (() => {
  const t = torso([[1372, 5, 5, 5], [1290, 7, 7, 7], [1150, 8, 9, 8], [1040, 8, 14, 9], [985, 9, 11, 9], [960, 9, 11, 9], [900, 9, 11, 9]], 6, 950), s = sleeve([[-40, 6, 6, 6], [0, 9, 9, 9], [60, 13, 13, 13], [120, 19, 18, 18], [150, 13, 13, 13], [230, 13, 13, 13]], 160, 40);
  const f = (x, y, z) => { const ax = Math.abs(x); let d = t(ax, y, z, bodyFolds(ax, y, z, 950, 0.7)); d = join(d, s(ax, y, z, 1.6 * wave(Math.atan2(z + 12, outArm(ax, y)) * 9, 0) * step(40, 110, alongArm(ax, y))), 20); round(ax, y, z, R); const wide = 72 + 16 * step(1.1, 0, R[2]); d = Math.max(d, -Math.max(R[1] - wide, -44 - R[0])); return join(d, Math.max(Math.abs(R[0] + 3) - 6, Math.abs(R[1] - wide - 2) - 2.4) - 1.5, 3); };
  return { f, box: BOX, zone: () => ZONE.main };
})();
/** For the water: close-fitting, to the elbow and the knee. */
export const swim = (() => {
  const t = torso([[1372, 3, 3, 3], [700, 3, 3, 3]], 3, 700, 1), s = sleeve([[-40, 3, 3, 3], [300, 3, 3, 3]], 190, 12), l = legOf(ease([[905, 3, 3, 3], [400, 4, 4, 4]]), 0);
  const f = (x, y, z) => { const ax = Math.abs(x); let d = t(ax, y, z); d = join(d, s(ax, y, z), 22); d = join(d, open(l(ax, y, z), y - 560, 14, 2), 20); return crew(d, ax, y, z, 60, 6, 3); };
  return { f, box: [-420, 540, -190, 420, 1420, 190], zone: (ax, y, z) => ax > 118 && y < 1150 && ax < 230 && Math.abs(z + 6) < 34 || alongArm(ax, y) > 176 && ax > 200 || y < 580 ? ZONE.second : ZONE.main };
})();

// ---- below the waist ------------------------------------------------------------------------
const waistOf = (rows, top) => { const t = trunkOf(ease(rows)); return (ax, y, z, more) => { let d = t(ax, y, z); d = join(d, seat(ax, y, z, 7), 30); return open(d - more, top - y, 60); }; };
const HIPS = [[1000, 5, 5, 5], [955, 5, 6, 6], [870, 6, 7, 7], [705, 6, 7, 7]];
export const trousers = (() => {
  const w = waistOf(HIPS, 972), l = legOf(ease([[905, 0, 0, 0], [850, 6, 6, 8], [740, 8, 8, 9], [650, 9, 10, 11], [560, 13, 12, 15], [456, 16, 13, 19], [350, 14, 21, 10], [200, 26, 28, 25], [110, 31, 34, 30], [50, 33, 37, 34]]), 20);
  const slit = (ax, y) => Math.max(Math.abs((ax - 118) * 0.86 + (y - 895) * 0.3) - 1.4, Math.abs(y - 902) - 50), patch = (ax, y) => Math.max(box(ax, 26, 108), box(y, 772 + Math.abs(ax - 67) * -0.22 + 8, 880));
  const f = (x, y, z) => { const ax = Math.abs(x), fold = legFolds(ax, y, z, 48); let d = 1e3; if (y > 660) { d = w(ax, y, z, fold * 0.8 + 2.2 * step(934, 937, y) + (z > 0 ? 1.4 * step(1.5, -1.5, Math.max(box(x, -4, 26), 815 - y)) - 2.6 * step(1.4, 0, slit(ax, y)) : 2 * step(1.5, -1.5, patch(ax, y)))); } if (y < 906) d = join(d, open(l(ax, y, z) - fold - 1.4 * step(84, 81, y), y - 48, 44), y > 660 ? 20 : 2); return d; };
  return { f, box: [-250, 40, -190, 250, 980, 190], zone: (ax, y, z) => z > 0 && y > 850 && slit(ax, y) < 1.6 ? ZONE.dark : y > 936 ? (z > 60 && ax < 17 && y > 938 && y < 968 ? ZONE.metal : ZONE.trim) : ZONE.main };
})();
export const shorts = (() => {
  const w = waistOf(HIPS, 972), l = legOf(ease([[905, 0, 0, 0], [850, 7, 7, 9], [740, 14, 15, 16], [560, 34, 34, 36], [500, 42, 40, 44]]), 20);
  const f = (x, y, z) => { const ax = Math.abs(x), fold = legFolds(ax, y, z, 540); let d = 1e3; if (y > 640) d = w(ax, y, z, fold * 0.8 + 2.2 * step(934, 937, y)); if (y < 906) d = join(d, open(l(ax, y, z) - fold - 1.8 * step(572, 569, y), y - 540, 60), y > 640 ? 20 : 2); return d; };
  return { f, box: [-250, 530, -190, 250, 980, 190], zone: (ax, y) => y > 936 ? ZONE.trim : ZONE.main };
})();
const skirtOf = (hem, wide, deep, folds) => {
  const at = table([[1010, 116, 90, 72, 4], [985, 118, 92, 73, 4], [955, 129, 96, 82, 4], [915, 146, 100, 97, 4], [870, 163, 104, 113, 4], [820, 175, 109, 122, 4], [740, mix(178, wide, 0.3), mix(114, deep, 0.32), mix(126, deep, 0.32), 4], [hem, wide, deep, deep, 4]]), T = [0, 0, 0, 0];
  const f = (x, y, z) => { const ax = Math.abs(x), a = Math.atan2(ax, z + 4), drop = step(930, hem, y); at(y, T); const n = cloud(ax / 90, y / 260, z / 90); let d = oval(ax, z + 4, T[0], T[1], T[2], 2.12) * 0.9 - drop * folds * (Math.sin(a * 9 + 0.6 * Math.sin(y / 120) + n * 1.4) + 0.35 * Math.sin(a * 17 + 2)) - 2 * step(958, 961, y) - 1.4 * step(hem + 24, hem + 21, y); return Math.max(open(d, y - hem, 340, 3), y - 985); };
  return { f, box: [-wide - 30, hem - 8, -deep - 40, wide + 30, 992, deep + 40], zone: (ax, y) => y > 959.5 ? ZONE.trim : ZONE.main, hem };
};
export const skirt = skirtOf(478, 226, 184, 7.5), longSkirt = skirtOf(330, 236, 196, 9);

// ---- feet -----------------------------------------------------------------------------------
const last = table([[-70, 20, 20, 60], [-58, 33, 32, 84], [-30, 38, 37, 90], [10, 38, 36, 86], [50, 43, 37, 72], [95, 50, 42, 55], [135, 52, 45, 46], [170, 47, 40, 40], [196, 34, 28, 34], [208, 16, 14, 26]]), L = [0, 0, 0];
const shoeOf = (x0, y, z, grow, high, sole) => { last(z, L); const x = x0 - 99 - (z - 40) * 0.07, w = (x < 0 ? L[1] : L[0]) + grow, h = (high ?? L[2]) + grow, u = Math.abs(x) / w, v = Math.max(0, y - sole) / Math.max(8, h - sole); return Math.max((Math.pow(Math.pow(u, 2.6) + Math.pow(v, 2.3), 1 / 2.45) - 1) * Math.min(w, h) * 0.8, z - 208 - grow, -70 - grow - z); };
const LACES = [0, 1, 2, 3, 4].map(i => { const z = 44 + i * 15, y = 88 - i * 8.4; return [[72 + i * 0.6, y - 7, z], [100 + i, y + 3, z + 2], [127 + i, y - 8, z]]; });
export const sneaker = (() => {
  const f = (x, y, z) => {
    const ax = Math.abs(x); let d = shoeOf(ax, y, z, 0, undefined, 20); d = join(d, bone(ax, y, z, 97, 60, -14, 97, 112, -14, 43, 42), 14);
    d = Math.max(d, y - 98 - 10 * step(20, 60, z) + 8 * step(-20, 10, z) * step(40, 15, z)); d = Math.max(d, -Math.max(bone(ax, y, z, 97, 74, -12, 97, 160, -12, 37, 37), 60 - y));
    d = join(d, bone(ax, y, z, 99, 104, 30, 103, 62, 98, 17, 19), 6); for (const [a, b, c] of LACES) d = Math.min(d, bone(ax, y, z, ...a, ...b, 3.4, 3.4), bone(ax, y, z, ...b, ...c, 3.4, 3.4));
    const s = Math.max(shoeOf(ax, Math.min(y, 20), z, 4.5, undefined, 20), y - 27 - 3 * step(120, 190, z), -y + 0.5 + 9 * step(150, 212, z) * step(150, 212, z)); return Math.min(d, s - 0.6);
  };
  return { f, box: [40, -4, -90, 170, 125, 225], fine: 2.6, half: true, zone: (ax, y, z) => { if (y < 27.6 + 3 * step(120, 190, z) && shoeOf(ax, Math.min(y, 20), z, 1.5, undefined, 20) > 0) return ZONE.second; for (const [a, b, c] of LACES) if (Math.min(bone(ax, y, z, ...a, ...b, 3.9, 3.9), bone(ax, y, z, ...b, ...c, 3.9, 3.9)) < 0) return ZONE.second; return z > 38 && y > 58 && Math.abs(ax - 101) < 19 || y > 78 && z < -40 ? ZONE.trim : ZONE.main; } };
})();
export const boot = (() => {
  const shaft = legOf(ease([[240, 18, 16, 14], [150, 15, 14, 13], [64, 12, 12, 12]]), 40);
  const f = (x, y, z) => {
    const ax = Math.abs(x); let d = shoeOf(ax, y, z, 2, undefined, 22); d = join(d, open(shaft(ax, y, z) - 1.6 * wave(y / 7, cloud(ax / 30, y / 30, z / 30) * 2) * step(130, 90, y) - 2.5 * step(182, 185, y), 200 - y, 50, 4), 16);
    for (let i = 0; i < 6; i++) { const y0 = 172 - i * 17, z0 = 44 + (i > 2 ? (i - 2) * 11 : i * 1.2) - 6; d = Math.min(d, bone(ax, y, z, 76, y0, z0 - 10, 98, y0 - 3, z0 + 6, 3.6, 3.6), bone(ax, y, z, 98, y0 - 3, z0 + 6, 120, y0, z0 - 10, 3.6, 3.6)); }
    const s = Math.max(shoeOf(ax, Math.min(y, 20), z, 6, undefined, 20), y - 24, -y + 0.5 + 6 * step(160, 212, z), -Math.max(z - 34, 2 - z - 12, y - 9)); return Math.min(d, s - 0.8);
  };
  return { f, box: [35, -4, -95, 170, 215, 225], fine: 3, half: true, zone: (ax, y, z) => { if (y < 25) return ZONE.dark; for (let i = 0; i < 6; i++) { const y0 = 172 - i * 17, z0 = 44 + (i > 2 ? (i - 2) * 11 : i * 1.2) - 6; if (Math.min(bone(ax, y, z, 76, y0, z0 - 10, 98, y0 - 3, z0 + 6, 4.2, 4.2), bone(ax, y, z, 98, y0 - 3, z0 + 6, 120, y0, z0 - 10, 4.2, 4.2)) < 0) return ZONE.second; } return y > 183 ? ZONE.trim : ZONE.main; } };
})();
