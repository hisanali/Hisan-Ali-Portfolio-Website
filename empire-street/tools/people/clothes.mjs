// The clothes, cut from the body's own shapes a little larger, so they fit wherever the body goes. Millimetres, arms held out as in body.mjs.
// A garment is a list of pieces { zone, at(level) }: level 0 is for close by, 1 for across the street, 2 for far away.
import { bone, carve, clamp, cloud, egg, join, meet, mix, oval, step, table } from './sdf.mjs';
import { ARM, JOINT, alongArm, armAt, armOf, bust, legOf, seat, trunkOf, yoke } from './body.mjs';
import { AXIS, around, band, cloth, cord, crewBand, neckHole, neckline, onto, patch, round, sheet, shirtCollar, stud, unround } from './tailor.mjs';

/** Which colour: the garment's own, a second one, its trim, bare skin, buttons and buckles, and dark seams. */
export const ZONE = { main: 0, second: 1, trim: 2, skin: 3, metal: 4, dark: 5 };
const ease = rows => { const f = table(rows); return (at, E) => f(at, E); };
const along = (ax, y) => (ax - JOINT.shoulder[0]) * ARM.along[0] + (y - JOINT.shoulder[1]) * ARM.along[1], outward = (ax, y) => (ax - JOINT.shoulder[0]) * ARM.out[0] + (y - JOINT.shoulder[1]) * ARM.out[1];
/** A piece of the garment's own cloth. Its light is worked out with the openings left open. */
const piece = (zone, spec, counts, f = spec.f) => { const c = cloth(spec), cuts = spec.cuts ?? []; return { zone, f: (x, y, z) => { let d = f(x, y, z, x); for (const q of cuts) d = Math.max(d, q(x, y, z, x)); return d; }, at: k => counts[k] ? c.at(counts[k], k < 2) : null }; };
const holed = f => (x, y, z) => Math.max(f(x, y, z), hole(x, y, z)), hole = neckHole(58);
const sewn = (zone, make, f, upto = 1) => ({ zone, f: holed(f), at: k => k <= upto ? make(k) : null });

// ---- folds ----------------------------------------------------------------------------------
/** Soft valleys with narrow crests between them, the way cloth gathers. */
const crease = (x, y, z) => { const n = Math.abs(cloud(x, y, z) * 2 - 1); return Math.pow(1 - n, 3) - 0.3; };
const sleeveFolds = (ax, y, z, to, much = 1) => {
  const t = along(ax, y); if (t < 40 || ax < 170) return 0; const u = outward(ax, y), v = z - JOINT.shoulder[2], a = Math.atan2(v, u), s = Math.sin(a), c = Math.cos(a);
  const inside = 0.5 - 0.5 * c, bend = Math.exp(-(((t - 292) / 62) ** 2)), low = to > 300 ? step(to - 150, to - 30, t) * step(to + 4, to - 22, t) : 0;
  return 0.6 * much * (6.5 * bend * (0.35 + inside * 0.65) * crease(t / 34 + s * 0.7, c * 1.1 + 5, s * 1.1) + 6 * low * crease(t / 31 - c * 0.8, c * 1.2 + 11, s * 1.2 + 3) + 3.2 * step(50, 130, t) * step(to, to - 60, t) * crease(t / 92 + s, c * 1.5 + 20, s * 1.5 + 8));
};
const bodyFolds = (ax, y, z, hem, much = 1) => {
  const a = Math.atan2(ax, z), s = Math.sin(a), c = Math.cos(a), under = Math.hypot(ax - 140, y - 1180), way = Math.atan2(1180 - y, 150 - ax);
  return 0.6 * much * (3 * Math.exp(-(((under - 34) / 40) ** 2)) * crease(way * 2.6, under / 90 + 3, z > 0 ? 2 : 9) + 3.6 * step(1110, 1030, y) * step(hem - 10, hem + 60, y) * crease(y / 68 + s * 1.5, s * 1.6 + 4, c * 1.2 + 7) + 4.2 * step(1090, hem + 40, y) * crease(a * 2.1 + y / 260, y / 230, 5));
};
const legFolds = (ax, y, z, hem, much = 1) => {
  const x = ax - 91, a = Math.atan2(x, z), s = Math.sin(a), c = Math.cos(a), low = hem < 200 ? step(260, 110, y) * step(hem, hem + 34, y) : 0;
  return 0.6 * much * (3.4 * Math.exp(-(((y - 806) / 46) ** 2)) * step(-30, 50, z) * crease((y + ax * 0.8) / 46, ax / 90, 3) + 6 * Math.exp(-(((y - 462) / 66) ** 2)) * (0.45 + 0.55 * step(20, -40, z)) * crease(y / 37 + s * 0.6, s * 1.2, c * 1.2 + 6) + 7 * low * crease(y / 38 + s * 0.8, s * 1.3 + 9, c * 1.3) + 3.4 * step(860, 720, y) * step(hem, hem + 120, y) * crease(y / 120 + s * 0.4, s * 1.7 + 15, c * 1.7));
};

// ---- the shapes underneath --------------------------------------------------------------------
const loose = (a, b) => rows => rows.map(([y, w, f, k]) => [y, w * a + b, f * a + b, k * a + b]);
const TEE = [[1372, 5, 5, 5], [1318, 7, 7, 7], [1290, 9, 9, 9], [1200, 10, 13, 12], [1150, 12, 18, 14], [1095, 17, 26, 19], [1040, 24, 31, 26], [995, 27, 31, 30], [955, 21, 27, 26], [915, 13, 22, 18], [870, 9, 19, 13], [820, 9, 18, 12], [740, 14, 24, 20]];
const torso = (rows, g) => { const t = trunkOf(ease(rows)); return (ax, y, z) => { let d = t(ax, y, z); if (y > 1180) d = join(d, yoke(ax, y, z, g), 28); if (y < 1310 && y > 1010) d = join(d, bust(ax, y, z, g * 0.7), 46); if (y < 940) d = join(d, seat(ax, y, z, g + 9), 30); return d; }; };
const SHORT = [[-40, 6, 6, 6], [0, 9, 9, 9], [60, 11, 11, 11], [170, 17, 15, 16], [230, 20, 18, 18]], LONG = [[-40, 7, 7, 7], [0, 10, 10, 10], [80, 12, 11, 11], [200, 13, 12, 12], [296, 14, 13, 14], [400, 16, 14, 15], [470, 17, 14, 14], [505, 13, 10, 10], [540, 12, 9, 9]];
const sleeve = rows => armOf(ease(rows), -50, 600);
/** The outside of a top: trunk and sleeves in one. */
const top = (rows, g, arms, hem, to, much = 1) => { const t = torso(rows, g), s = sleeve(arms); return (ax, y, z) => { let d = t(ax, y, z); if (ax < 260) d -= bodyFolds(ax, y, z, hem, much); if (ax > 90) d = join(d, s(ax, y, z) - sleeveFolds(ax, y, z, to, much), 22); return d; }; };
const onArm = (ax, y) => ax > 170 && outward(ax, y) > -105;
const TOP = [-10, 700, -200, 520, 1425, 200], below = y0 => (ax, y) => onArm(ax, y) ? -99 : y0 - y, past = t0 => (ax, y) => onArm(ax, y) ? along(ax, y) - t0 : -99;
const RING = { trunk: t => ({ c: [0, t, -6], a: [0, 0, 1], b: [1, 0, 0] }), arm: t => ({ c: armAt(t, 0, 0), a: ARM.out, b: [0, 0, 1] }), leg: y => ({ c: [y > 500 ? 90 : 95, y, y < 260 ? -10 : 0], a: [1, 0, 0], b: [0, 0, 1] }) };
const N = (k, a, b = a >> 1) => k ? b : a;
/** Ribbing round the hem, or a cuff round the wrist; `r` is how far it stands off at each step. */
const hemBand = (f, y0, y1, zone, off = [1.5, 4, 3, 1, -3]) => sewn(zone, k => around(f, RING.trunk, [[y0 + 3, off[0]], [y0 - 3, off[1]], [(y0 + y1) / 2, off[2]], [y1 + 3, off[3] + 1], [y1, off[3] - 1], [y1 + 1, off[4]], [y1 + 26, off[4] - 1]], N(k, 26), { half: true, flip: true }), f);
const cuff = (f, t0, t1, zone, off = [1, 3.5, 1, -2, -5]) => sewn(zone, k => around(f, RING.arm, [[t0 - 3, off[0]], [t0 + 2, off[1]], [(t0 + t1) / 2, off[2]], [t1 - 3, off[3]], [t1, off[3] - 1.6], [t1 - 1, off[4] - 1], [t1 - 30, off[4] - 1.5]], N(k, 18, 10), {}), f);

// ---- tops -----------------------------------------------------------------------------------
export function tee() {
  const f = top(TEE, 7, SHORT, 858, 172), cuts = [below(858), past(172), neckHole(61)];
  return [piece(0, { f, cuts, box: TOP, h: 5 }, [1500, 420, 130]), sewn(2, () => crewBand(f, 61, 12), f)];
}
export function shirt() {
  const f = top(loose(0.72, 2)(TEE), 8, LONG, 842, 456, 0.85), cuts = [(ax, y) => onArm(ax, y) ? -99 : 838 + 34 * step(40, 160, ax) - y, past(460), neckHole(58)];
  return [piece(0, { f, cuts, box: TOP, h: 5, turn: 9 }, [1900, 520, 160]), cuff(f, 458, 520, 2, [1, 3, 0, -2, -5]), sewn(2, () => shirtCollar(f, 58), f), sewn(0, () => patch(f, (u, v) => [u * 14, mix(846, 1290, v)], 1, 16, { high: 1.8 }), f), sewn(0, () => patch(f, (u, v) => [mix(46, 104, u), mix(1118, 1202, v) - (v < 0.5 ? 9 * (1 - Math.abs(2 * u - 1)) * (1 - 2 * v) : 0)], 4, 4, { high: 2 }), f, 0), ...[0, 1, 2, 3, 4, 5].map(i => sewn(4, () => stud(f, 0.01, 1262 - i * 72, 5, 4), f, 0))];
}
export function knit() {
  const f = top(loose(1, 5)(TEE), 13, loose(1.12, 4)(LONG), 896, 470, 1.2), cuts = [below(902), past(474), neckHole(59)];
  return [piece(0, { f, cuts, box: TOP, h: 5 }, [1900, 520, 160]), hemBand(f, 902, 850, 2, [0, 1, -5, -8, -12]), cuff(f, 474, 526, 2, [0, 0.5, -4, -6, -9]), sewn(2, () => crewBand(f, 59, 20, 6, 0.3), f)];
}
/** A hood lying on the shoulders: a soft roll round the neck that widens behind into the empty bag, with the fold of its opening along the top. */
const hoodDown = big => (x, y, z) => {
  const ax = Math.abs(x); round(ax, y, z, R); const back = step(0.8, 2.6, R[2]), q = egg(R[1] - 74 - 10 * back, R[0] - 14 - 8 * back, 0, 15 + 13 * back * big, 25 + 15 * back * big, 60), bag = egg(ax, y - 1286 - 0.0010 * ax * ax, z + 102 - 0.12 * ax, 112, 92 * big, 33);
  const whole = join(q, bag, 40) + 3 * Math.exp(-((ax / 7) ** 2)) * step(1330, 1290, y), lip = R[1] - 88 - 10 * back + 0.0011 * ax * ax, fold = Math.max(Math.hypot(lip * 0.55, (R[0] - 66 - 8 * back) * 0.42) - 9, 60 * (1.75 - R[2]));
  return carve(carve(whole, fold, 9), Math.max(R[1] - 60, -40 - R[0]), 10);
}, R = [0, 0, 0];
export function hoodie() {
  const f = top(loose(1.05, 7)(TEE), 15, loose(1.2, 5)(LONG), 892, 470, 1.25), cuts = [below(896), past(474), neckHole(64)], h = hoodDown(1), pocket = (u, v) => [u * mix(116, 78, step(0.15, 1, v)), mix(902, 1016, v)];
  return [piece(0, { f, cuts, box: TOP, h: 5 }, [1900, 520, 170]), hemBand(f, 896, 846, 2, [0, 1, -5, -8, -12]), cuff(f, 474, 526, 2, [0, 0.5, -4, -6, -9]), piece(0, { f: h, box: [-10, 1180, -185, 130, 1420, 130], h: 5, hem: 0 }, [620, 200, 60], (x, y, z) => Math.min(h(x, y, z), f(x, y, z))), sewn(0, () => patch(f, pocket, 6, 5, { high: 3, puff: 7 }), f), sewn(1, () => cord([[22, 1300], [26, 1262], [27, 1220], [28, 1186]].map(([x, y]) => [x, y, onto(f, x, y) + 4]), 3), f, 0)];
}
/** A short jacket worn open over a tee; `kind` decides its collar, pockets and hem. */
const jacket = kind => {
  const rib = kind === 'varsity', f = top(loose(1.05, rib ? 11 : 10)(TEE), 17, loose(1.12, 7)(LONG), rib ? 910 : 836, 468, 1.1), under = top(loose(0.7, 2)(TEE), 8, SHORT, 852, 172), gap = y => mix(42, 80, clamp((1290 - y) / 400, 0, 1)) + 4 * Math.sin(y / 60), open = (ax, y, z) => z > -30 && ax < 200 ? gap(y) - ax : -99, wide = rib ? 63 : 68, hem = rib ? 914 : 836, wrist = rib ? 474 : 462;
  const main = { f, cuts: [below(hem), past(wrist), neckHole(wide), open], box: TOP, h: 5, hem: 5, turn: 16 }, arm = (ax, y) => Math.min(ax - 149 - (y - 1200) * 0.05, outward(ax, y) + 68);
  const body = rib ? [piece(0, { ...main, cuts: [...main.cuts, arm] }, [900, 260, 90]), piece(4, { ...main, cuts: [past(wrist), (ax, y) => -arm(ax, y), ax => 100 - ax], box: [90, 780, -200, 520, 1425, 200], whole: true }, [1000, 260, 80])] : [piece(0, main, [2000, 540, 170])];
  const inner = [piece(1, { f: under, cuts: [below(852), neckHole(60), ax => ax - 132, (ax, y, z) => -30 - z], box: [-10, 840, -40, 140, 1400, 190], h: 6 }, [420, 130, 50]), sewn(2, () => { const l = neckline(under, 60, 10, 0, 1.5); return band(l, [[4, -8], [4, 0], [2, 7], [-3, 12], [-5, 12], [-4, -8]]); }, under)];
  const edge = sewn(rib ? 2 : 0, () => sheet((u, v) => { const y = mix(hem - (rib ? 50 : 0), 1296, v), x = gap(y) + mix(-3, 20, u), z = onto(f, Math.max(x, gap(y)), y); return [x, y, z + (u === 0 || u === 1 ? -1 : 2.6)]; }, 3, 16, { soft: false }), f);
  if (rib) return [...body, ...inner, hemBandOpen(f, 914, 862, gap, 2), cuff(f, 474, 526, 2, [0, 0.5, -4, -6, -9]), sewn(2, () => { const l = neckline(f, wide, 16, 0.62, Math.PI); return band(l, [[4, -8], [6, 2], [3, 14], [-3, 22], [-7, 20], [-6, -8]]); }, f), edge, sewn(5, () => patch(f, (u, v) => { const a = 0.52, p = mix(-6, 6, u), q = mix(-50, 50, v); return [106 + p * Math.cos(a) + q * Math.sin(a) * -1, 985 + p * Math.sin(a) + q * Math.cos(a)]; }, 1, 5, { high: 1.4 }), f, 0)];
  const flap = (x0, x1, y0, y1, dip) => sewn(0, () => patch(f, (u, v) => [mix(x0, x1, u), mix(y0 - dip * (1 - Math.abs(2 * u - 1)), y1, v)], 4, 4, { high: 3 }), f);
  return [...body, ...inner, cuff(f, 460, 522, 0, [1, 4, 0, -2, -5]), sewn(0, () => shirtCollar(f, wide, { stand: 22, fall: 46, point: 34, gap: 0.62, leaf: 26 }), f), edge, flap(70, 126, 1112, 1196, 0), flap(68, 128, 1172, 1202, 7), flap(98, 158, 876, 982, 0), sewn(4, () => stud(f, 98, 1180, 4.5, 6), f, 0)];
};
const hemBandOpen = (f, y0, y1, gap, zone) => sewn(zone, k => { const rows = [[y0 + 3, 0], [y0 - 3, 1], [(y0 + y1) / 2, -5], [y1 + 3, -7], [y1, -9], [y1 + 1, -12], [y1 + 26, -13]], n = N(k, 24, 12), from = Math.atan2(gap((y0 + y1) / 2), 118); return around((ax, y, z, x) => f(ax, y, z, x), t => { const w = from; return { c: [0, t, -6], a: [Math.sin(w), 0, Math.cos(w)], b: [Math.cos(w), 0, -Math.sin(w)] }; }, rows, n, { half: true, flip: true, arc: Math.PI - from }); }, f);
export const overshirt = () => jacket('overshirt'), varsity = () => jacket('varsity');
/** A coat to the thigh, done up; with a hood, or with a wide collar and two rows of buttons. */
const coat = kind => {
  const parka = kind === 'parka', hem = parka ? 706 : 610, rows = loose(1.05, 13)(TEE).filter(r => r[0] > 900).concat([[900, 30, 40, 36], [820, 32, 50, 42], [700, 46, 62, 56]]), t = trunkOf(ease(rows)), low = table([[780, 176, 134, 138], [700, 184, 140, 144], [560, 206, 158, 164]]), L = [0, 0, 0];
  const trunk = (ax, y, z) => { const a = y > 705 ? t(ax, y, z) : 1e3; if (y > 800) return a; low(y, L); const b = oval(ax, z + 4, ...L, 2.3) * 0.88; return y < 740 ? b : mix(b, a, step(740, 800, y)); };
  const s = sleeve(loose(1.2, 9)(LONG)), f = (ax, y, z) => { let d = trunk(ax, y, z); if (y > 1180) d = join(d, yoke(ax, y, z, 20), 28); if (y < 1310 && y > 1010) d = join(d, bust(ax, y, z, 13), 50); if (ax < 262) { const a = Math.atan2(ax, z + 4); d -= bodyFolds(ax, y, z, 850, 1.05) + 5 * step(900, hem, y) * crease(a * 2.6 + y / 500, y / 340, 12); } if (ax > 90) d = join(d, s(ax, y, z) - sleeveFolds(ax, y, z, 462, 1.35), 26); return d; };
  const vee = (ax, y, z) => z > 0 ? (y - 1168) * 0.36 - ax : -99, cuts = [below(hem), past(468), neckHole(parka ? 66 : 68), ...(parka ? [] : [vee])], box = [-10, hem - 12, -210, 520, 1430, 210], h = hoodDown(1.12);
  const pocket = sewn(0, () => patch(f, (u, v) => [mix(74, 152, u), mix(772, 884, v)], 4, 4, { high: 4, puff: 4 }), f), flap = sewn(0, () => patch(f, (u, v) => [mix(70, 156, u), mix(862 - 6 * (1 - Math.abs(2 * u - 1)), 900, v)], 4, 2, { high: 8 }), f), sleeveEnd = cuff(f, 466, 524, 2, parka ? [1, 4, 2, 0, -6] : [2, 6, 4, 2, -5]);
  if (parka) return [piece(0, { f, cuts, box, h: 5.4, hem: 7, turn: 20 }, [2300, 620, 190]), sleeveEnd, piece(0, { f: h, box: [-10, 1170, -195, 135, 1430, 130], h: 5, hem: 0 }, [640, 200, 60], (x, y, z) => Math.min(h(x, y, z), f(x, y, z))), sewn(2, () => patch(f, (u, v) => [u * 27, mix(hem + 3, 1296, v)], 2, 18, { high: 5 }), f), pocket, flap, ...[0, 1, 2, 3, 4].map(i => sewn(4, () => { const y = 1240 - i * 96, z = onto(f, 0, y) + 10; return cord([[0, y, z], [10, y, z + 1], [20, y, z], [26, y, z - 2]], 5.2, 6); }, f, 0))];
  const under = top(loose(0.7, 3)(TEE), 8, SHORT, 852, 172), lapel = sewn(2, () => { const wide = v => 66 * Math.pow(Math.sin(Math.PI * clamp(v * 0.62 + 0.0, 0, 1)), 0.8); return sheet((u, v) => { const y = mix(1166, 1318, v), x0 = Math.max(0, (y - 1168) * 0.36), x = x0 + wide(v) * u, y1 = y - 26 * u * (0.3 + v), z = onto(f, Math.max(x, x0 + 1), y1); return [x, y1, z + 3 + 6 * Math.sin(Math.PI * Math.min(1, u * 1.2)) * (1 - 0.4 * u)]; }, 6, 10, {}); }, f);
  return [piece(0, { f, cuts, box, h: 5.4, hem: 7, turn: 20 }, [2500, 660, 200]), sleeveEnd, piece(1, { f: under, cuts: [below(1130), neckHole(60), ax => ax - 90, (ax, y, z) => -10 - z], box: [-10, 1110, -20, 100, 1400, 190], h: 6 }, [180, 60, 0]), lapel, sewn(2, () => shirtCollar(f, 70, { stand: 26, fall: 52, point: 30, gap: 0.75, leaf: 34, thick: 5 }), f), pocket, flap, sewn(0, () => patch(f, (u, v) => [u * 72, mix(hem + 3, 1150, v)], 3, 14, { high: 4 }), f), ...[0, 1, 2, 3].map(i => sewn(4, () => stud(f, 40, 1118 - i * 82, 8, 8), f, 0))];
};
export const parka = () => coat('parka'), overcoat = () => coat('overcoat');
export function chef() {
  const f = top(loose(0.8, 6)(TEE), 11, LONG, 820, 420, 0.8), cuts = [below(804), past(424), neckHole(57)];
  return [piece(0, { f, cuts, box: [-10, 790, -200, 520, 1425, 200], h: 5 }, [1800, 500, 160]), cuff(f, 420, 474, 2, [1, 6, 5, 3, -4]), sewn(2, () => band(neckline(f, 57, 16, 0.1), [[4, -8], [4, 2], [2, 16], [-2, 27], [-5, 27], [-5, -8]]), f), sewn(0, () => patch(f, (u, v) => [u * mix(52, 78, v), mix(900, 1286, v)], 3, 14, { high: 3 }), f), ...[0, 1, 2, 3].map(i => sewn(4, () => stud(f, 48 - i * 3, 1222 - i * 66, 6.4, 7), f, 0))];
}
/** A light top drawn in at the waist, for skirts and dresses. */
export function blouse() {
  const arms = [[-40, 6, 6, 6], [0, 9, 9, 9], [60, 13, 13, 13], [110, 19, 18, 18], [150, 12, 12, 12], [230, 12, 12, 12]], f = top([[1372, 5, 5, 5], [1290, 7, 7, 7], [1150, 8, 9, 8], [1040, 8, 14, 9], [985, 9, 11, 9], [960, 9, 11, 9], [900, 9, 11, 9]], 6, arms, 900, 150, 0.55), wide = a => 58 + 28 * step(1.7, 0, a);
  return [piece(0, { f, cuts: [below(950), past(148), neckHole(wide, 92)], box: [-10, 940, -180, 330, 1425, 190], h: 5 }, [1300, 380, 120]), cuff(f, 146, 164, 2, [1, 3, 3, 2, -4]), sewn(2, () => band(neckline(f, wide, 22, 0, Math.PI, 92), [[3, -8], [4, 0], [2, 5], [-2, 6], [-3, -8]]), f)];
}
/** For the water: close-fitting, to the elbow and the knee. */
export function swim() {
  const t = torso([[1372, 4, 4, 4], [700, 4, 4, 4]], 4), s = sleeve([[-40, 4, 4, 4], [300, 5, 5, 5]]), l = legOf(ease([[905, 4, 4, 4], [400, 6, 6, 6]]), 20), f = (ax, y, z) => { let d = y > 690 ? t(ax, y, z) : 1e3; if (ax > 90) d = join(d, s(ax, y, z), 22); if (y < 906) d = join(d, l(ax, y, z), y > 660 ? 20 : 2); return d; };
  return [piece(0, { f, cuts: [past(190), neckHole(56), (ax, y) => 560 - y], box: [-10, 545, -190, 360, 1420, 190], h: 5.4, hem: 2.5 }, [1700, 460, 160]), cuff(f, 186, 204, 1, [1, 1.6, 1, 0, -4]), sewn(1, k => around(f, RING.leg, [[566, 1], [563, 1.8], [546, 1.2], [543, 0], [544, -4], [570, -4]], N(k, 18, 10)), f), sewn(1, () => crewBand(f, 56, 10, 3.4), f)];
}

// ---- below the waist ------------------------------------------------------------------------
const HIPS = [[1000, 5, 5, 5], [955, 5, 6, 6], [870, 6, 7, 7], [705, 6, 7, 7]];
const bottoms = (legs, hem, much = 1) => { const t = trunkOf(ease(HIPS)), l = legOf(ease(legs), 10); return (ax, y, z) => { const fold = legFolds(ax, y, z, hem, much); let d = 1e3; if (y > 660) d = join(t(ax, y, z), seat(ax, y, z, 7), 30) - fold * 0.8; if (y < 906) d = join(d, l(ax, y, z) - fold, y > 660 ? 20 : 2); return d; }; };
const waistband = f => sewn(2, k => around(f, RING.trunk, [[934, 0], [937, 3], [968, 3], [971, 0], [969, -5]], N(k, 24), { half: true }), f), buckle = f => sewn(4, () => { const z = onto(f, 0, 952) + 5; return sheet((u, v) => { const i = Math.round(u * 4), x = [0, 19, 19, 0, 0][i], y = [964, 964, 940, 940, 940][i]; return [x, y, z + (v ? 0 : 3)]; }, 4, 1, { soft: false }); }, f, -1);
const legHem = (f, y0, y1, off) => sewn(0, k => around(f, RING.leg, [[y0 + 2, 0], [y0 - 1, off], [y1 + 3, off], [y1, off - 2], [y1 + 1, -4], [y1 + 26, -5]], N(k, 18, 10)), f);
export function trousers() {
  const f = bottoms([[905, 0, 0, 0], [850, 6, 6, 8], [740, 8, 8, 9], [650, 9, 10, 11], [560, 13, 12, 15], [456, 16, 13, 19], [350, 14, 21, 10], [200, 26, 28, 25], [110, 30, 33, 29], [50, 31, 35, 32]], 48);
  return [piece(0, { f, cuts: [(ax, y) => y - 972, (ax, y) => 52 - y], box: [-10, 40, -190, 250, 985, 190], h: 5.4 }, [1900, 520, 160]), waistband(f), legHem(f, 84, 48, 1.8), sewn(0, () => patch(f, (u, v) => [mix(26, 106, u), mix(782 + Math.abs(u - 0.5) * 18, 876, v)], 4, 4, { back: true, high: 2 }), f, 0), sewn(5, () => cord([[92, 932], [100, 916], [114, 898], [132, 886]].map(([x, y]) => [x, y, onto(f, x, y) + 0.4]), 1.5, 4), f, 0)];
}
export function shorts() {
  const f = bottoms([[905, 0, 0, 0], [850, 7, 7, 9], [740, 14, 15, 16], [560, 32, 32, 34], [500, 38, 38, 40]], 540);
  return [piece(0, { f, cuts: [(ax, y) => y - 972, (ax, y) => 552 - y], box: [-10, 535, -190, 250, 985, 190], h: 5.4 }, [1100, 320, 120]), waistband(f), legHem(f, 580, 546, 1.8)];
}
const skirtOf = (hem, wide, deep, folds, rows) => () => {
  const at = table([[1010, 116, 90, 72], [985, 118, 92, 73], [955, 129, 97, 83], [915, 147, 103, 99], [870, 165, 108, 116], [820, 177, 113, 126], [740, mix(180, wide, 0.3), mix(118, deep, 0.32), mix(130, deep, 0.32)], [hem, wide, deep, deep]]), T = [0, 0, 0], spot = (u, y, off) => { at(y, T); const a = u * Math.PI, s = Math.sin(a), c = Math.cos(a), drop = Math.pow(step(945, hem, y), 1.2), w = folds * drop * (Math.sin(a * 9 + 0.8 * Math.sin(y / 140)) + 0.5 * Math.sin(a * 16 + 2 + y / 190)); return [(Math.pow(s, 0.95) * (T[0] + off + w)), y, -4 + Math.sign(c) * Math.pow(Math.abs(c), 0.95) * ((c > 0 ? T[1] : T[2]) + off + w)]; };
  const f = (ax, y, z) => { at(y, T); return oval(ax, z + 4, ...T, 2.1) * 0.9; };
  return [sewn(0, k => sheet((u, v) => { const j = v * (rows + 2); if (j > rows + 1.5) { const p = spot(u, hem + 30, -5); if (u === 0 || u === 1) p[0] = 0; return p; } const p = j > rows + 0.5 ? spot(u, hem, -5) : spot(u, mix(958, hem, Math.pow(j / rows, 0.9)), 0); if (u === 0 || u === 1) p[0] = 0; return p; }, [44, 24, 12][k], rows + 2, { ends: true, flip: true }), f, 2), sewn(2, k => sheet((u, v) => { const p = spot(u, [956, 958, 984, 986, 984][Math.round(v * 4)], [0, 3, 3, 0, -5][Math.round(v * 4)]); if (u === 0 || u === 1) p[0] = 0; return p; }, N(k, 26), 4, { ends: true }), f)];
};
export const skirt = skirtOf(478, 214, 174, 8, 14), longSkirt = skirtOf(330, 224, 184, 10, 18);

// ---- over everything --------------------------------------------------------------------------
/** The largest thing an apron or a strap has to lie on. */
export const OVER = (() => { const g = torso(loose(0.96, 10)(TEE), 17), low = table([[780, 188, 130, 142], [560, 204, 148, 154]]), L = [0, 0, 0]; return (ax, y, z) => { if (y > 800) return g(ax, y, z); low(y, L); const b = oval(ax, z + 4, ...L, 2.3) * 0.88; return y < 740 ? b : mix(b, g(ax, y, z), step(740, 800, y)); }; })();
const lie = (a, y, off, f = OVER) => { let r0 = 0, r1 = 300; const d = [Math.sin(a), 0, Math.cos(a)]; for (let i = 0; i < 26; i++) { const m = (r0 + r1) / 2; if (f(Math.abs(d[0] * m), y, d[2] * m - 6) < 0) r0 = m; else r1 = m; } return [d[0] * (r0 + off), y, d[2] * (r0 + off) - 6]; };
const apronSkirt = (hem, reach) => sewn(0, k => sheet((u, v) => { const y = mix(972, hem, v), a = u * reach * (1 - 0.1 * v), p = lie(a, y, 5 + 5 * v * (crease(a * 3, y / 200, 3) + 0.3) - (u === 1 ? 4 : 0)); return p; }, [14, 8, 4][k], [12, 7, 3][k], { flip: true }), OVER, 2);
/** The strings round the back; over a tucked-in top they come in to the waist. */
const WAIST = torso(loose(1, 4)([[1372, 5, 5, 5], [1150, 8, 9, 8], [1040, 8, 14, 9], [985, 9, 11, 9], [900, 9, 11, 9]]), 6);
const strings = tucked => sewn(2, k => sheet((u, v) => { const a = mix(1.3, Math.PI, u), y = mix(976, 958, v), p = lie(a, y, 5); if (tucked) { const q = lie(a, y, 2, WAIST), t = step(1.3, 1.75, a); for (let i = 0; i < 3; i++) p[i] = mix(p[i], q[i], t); } if (u === 1) p[0] = 0; return p; }, N(k, 12), 1, { flip: true }), OVER);
/** The strap: up from the corners of the bib, over the shoulders and round behind the neck, lying on the cloth. */
const NAPE = torso(loose(0.96, 4)(TEE), 11);
const strap = sewn(2, k => { const round = neckline(NAPE, 72, 14, 1.35, Math.PI, 40, true, 26).map(l => l.at.map((e, i) => e + l.out[i] * 2 + l.up[i] * 3)), [x1, y1] = round[0], pts = []; for (let i = 0; i < 5; i++) { const t = i / 5, x = mix(76, x1, t), y = mix(1216, y1, t); pts.push([x, y, mix(onto(OVER, x, y) + 4, onto(NAPE, x, y) + 4, step(0, 1, t))]); } return cord([...pts, ...round], 5, 4); }, OVER);
const apronPocket = sewn(0, () => sheet((u, v) => { const e = u === 1 || v === 0 || v === 1, a = u * 0.62, y = mix(890, 800, v); return lie(a, y, e ? 6 : 10); }, 5, 5, { flip: true }), OVER, 0);
const bibOf = tucked => () => [apronSkirt(620, 1.52), strings(tucked), apronPocket, sewn(0, k => sheet((u, v) => { const y = mix(1222, 970, v), x = u * mix(82, 150, Math.pow(v, 1.6)), z = onto(OVER, x, y); return [x, y, z + 5]; }, N(k, 6, 4), N(k, 10, 5), { flip: true }), OVER, 2), strap];
export const bib = bibOf(false), bibTucked = bibOf(true);
export const waistApron = () => [apronSkirt(640, 1.62), strings(false), apronPocket];
/** Bright, sleeveless and open at the neck, with silver bands. */
/** The front of a buttoned shirt, for a tie to lie on. */
export const SHIRTED = torso(loose(0.9, 4)(TEE), 13);
export function vest() {
  const f = top(loose(1, 13)(TEE), 20, LONG, 850, 460, 0.45), cuts = [below(850), (ax, y) => y > 1080 ? ax - 136 : ax - 262, (ax, y, z) => z > 0 ? (y - 1150) * 0.42 - ax : -99, neckHole(66)], stripe = (y0, y1) => sewn(1, k => around(f, RING.trunk, [[y0, 0], [y0 + 1, 2], [y1 - 1, 2], [y1, 0]], N(k, 26), { half: true }), f);
  return [piece(0, { f, cuts, box: [-10, 840, -200, 260, 1425, 200], h: 5.4, hem: 4 }, [1100, 320, 110]), stripe(960, 1000), stripe(1058, 1078), sewn(1, () => patch(f, (u, v) => [mix(92, 116, u), mix(1082, 1316, v)], 1, 9, { high: 1.8 }), f), sewn(1, () => patch(f, (u, v) => [mix(80, 104, u), mix(1082, 1300, v)], 1, 9, { high: 1.8, back: true }), f), sewn(5, () => patch(f, (u, v) => [u * 3, mix(856, 1146, v)], 1, 10, { high: 1 }), f, 0)];
}

// ---- feet -----------------------------------------------------------------------------------
const last = table([[-70, 20, 20, 60], [-58, 33, 32, 84], [-30, 38, 37, 90], [10, 38, 36, 86], [50, 43, 37, 72], [95, 50, 42, 55], [135, 52, 45, 46], [170, 47, 40, 40], [196, 34, 28, 34], [208, 16, 14, 26]]), K = [0, 0, 0];
const shoeOf = (x0, y, z, grow, floor) => { last(z, K); const x = x0 - 99 - (z - 40) * 0.07, w = (x < 0 ? K[1] : K[0]) + grow, h = K[2] + grow, u = Math.abs(x) / w, v = Math.max(0, y - floor) / Math.max(8, h - floor); return Math.max((Math.pow(Math.pow(u, 2.6) + Math.pow(v, 2.3), 1 / 2.45) - 1) * Math.min(w, h) * 0.8, z - 208 - grow, -70 - grow - z); };
const soleOf = (grow, top) => (ax, y, z) => Math.max(shoeOf(ax, Math.min(y, 20), z, grow, 20), y - top - 3 * step(120, 190, z), -y + 0.5 + 9 * step(150, 212, z) * step(150, 212, z));
const SHOE = [26, -4, -110, 188, 126, 262];
/** Shoes a size larger than life, and still their own size where the trousers fall over them. */
const big = f => (ax, y, z) => { const s = step(108, 66, y); return f(99 + (ax - 99) / (1 + 0.17 * s), y, -12 + (z + 12) / (1 + 0.06 * s)); };
export function sneaker() {
  const upper = big((ax, y, z) => { let d = shoeOf(ax, y, z, 0, 20); d = join(d, bone(ax, y, z, 97, 60, -14, 97, 116, -14, 43, 42), 14); return d; }), sole = big(soleOf(4.5, 29)), tongue = big((ax, y, z) => bone(ax, y, z, 99, 106, 30, 103, 62, 98, 17, 19)), whole = (ax, y, z) => Math.min(upper(ax, y, z), sole(ax, y, z), tongue(ax, y, z));
  const lace = i => { const z = 50 + i * 18, y = 91 - i * 8.6, s = (x, dz) => { let a = 140; for (let q = 0; q < 60 && Math.min(upper(x, a, z + dz), tongue(x, a, z + dz)) > 0; q++) a -= 1.5; return [x, a + 2, z + dz]; }; void y; return cord([s(73, 0), s(87, 2), s(101, 3), s(115, 2), s(129, 0)], 4, 4); };
  return [piece(0, { f: upper, cuts: [big((ax, y, z) => y - 97 - 10 * step(20, 60, z) + 8 * step(-20, 10, z) * step(40, 15, z)), (ax, y) => 20 - y, big((ax, y, z) => z > 44 && y > 52 ? 13 - Math.abs(ax - 101 - (z - 60) * 0.04) - step(96, 112, z) * 20 : -9)], box: SHOE, h: 4, whole: true, hem: 4, turn: 24 }, [620, 190, 60], whole), piece(1, { f: sole, box: SHOE, h: 4, whole: true, hem: 0 }, [260, 90, 40], whole), piece(2, { f: tongue, cuts: [(ax, y) => 58 - y], box: SHOE, h: 4, whole: true, hem: 0 }, [140, 50, 0], whole), ...[0, 1, 2, 3].map(i => sewn(1, () => lace(i), whole, 0))];
}
export function boot() {
  const shaft = legOf(ease([[240, 18, 16, 14], [150, 15, 14, 13], [64, 12, 12, 12]]), 40), upper = big((ax, y, z) => join(shoeOf(ax, y, z, 2, 22), shaft(ax, y, z) - 2.4 * crease(y / 34, ax / 50, z / 50) * step(150, 100, y) * step(60, 80, y), 16)), sole = big((ax, y, z) => Math.max(shoeOf(ax, Math.min(y, 20), z, 6, 20), y - 26, -y + 0.5 + 6 * step(160, 212, z), -Math.max(z - 34, -10 - z, y - 9))), whole = (ax, y, z) => Math.min(upper(ax, y, z), sole(ax, y, z));
  const box = [22, -4, -114, 190, 215, 264];
  return [piece(0, { f: upper, cuts: [(ax, y) => y - 196, (ax, y) => 18 - y], box, h: 4.4, whole: true, hem: 5, turn: 30 }, [760, 220, 70], whole), piece(5, { f: sole, box, h: 4, whole: true, hem: 0 }, [260, 90, 40], whole), sewn(2, () => around(upper, y => ({ c: [96, y, -12], a: [1, 0, 0], b: [0, 0, 1] }), [[180, 0], [182, 4], [198, 4], [201, 1], [199, -5]], 16), whole), ...[0, 1, 2, 3, 4].map(i => sewn(1, () => { const y = 170 - i * 20, s = x => { let a = 130; for (let q = 0; q < 80 && upper(x, y - Math.abs(x - 98) * 0.3, a) > 0; q++) a -= 1.5; return [x, y - Math.abs(x - 98) * 0.3, a + 2]; }; return cord([s(78), s(88), s(98), s(108), s(118)], 3.4, 4); }, whole, 0))];
}
void unround; void AXIS; void alongArm; void meet;
export const GARMENTS = { tee, shirt, knit, hoodie, overshirt, varsity, parka, overcoat, chef, blouse, swim, trousers, shorts, skirt, longSkirt, bib, bibTucked, waistApron, vest, sneaker, boot };
