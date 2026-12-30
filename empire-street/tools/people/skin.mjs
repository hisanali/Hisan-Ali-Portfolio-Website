// What clothes leave bare: the head with its neck, the arms and the lower legs, and the eyes and lashes.
import { ball, clamp, join, mix, step } from './sdf.mjs';
import { slope } from './mesh.mjs';
import { ARM, HEAD_AT, JOINT, armOf, body, foot, handAt, legOf } from './body.mjs';
import { EYE, EYE_WIDE, MOUTH, head, lid, lips } from './head.mjs';
import { cloth, facing, onto, round, sheet } from './tailor.mjs';

const R = [0, 0, 0], G = [0, 0, 0], woman = head(0), man = head(1), OUT = HEAD_AT;
const whole = H => (ax, y, z) => { let d = y > 1262 ? H(ax, y - OUT[1], z - OUT[2]) : 1e3; if (y < 1400) d = join(d, body(ax, y, z) + 40 * step(1345, 1400, y), 14); return d; };
const face = whole(woman);
/** How each point of the face moves: the upper lid (radians it turns shut), the jaw, a smile and the brow, each 0 to 1. */
function moves(P) {
  const n = P.length / 3, out = new Uint8Array(n * 4), hill = (x, y, z, a, b, c, r) => Math.exp(-(((x - a) ** 2 + (y - b) ** 2 + (z - c) ** 2) / (r * r)));
  for (let i = 0; i < n; i++) {
    const x = Math.abs(P[i * 3]), y = P[i * 3 + 1] - OUT[1], z = P[i * 3 + 2] - OUT[2], ex = x - EYE.x, u = clamp(ex / EYE_WIDE, -1, 1), open = lid(u);
    if (z > 40 && Math.abs(ex) < EYE_WIDE + 7) { const t = Math.atan2(y, Math.max(1, z - EYE.z + 4)), top = Math.atan2(open.up, 14), shut = Math.atan2(open.low + 1.2, 14), k = y > open.up - 1.6 || y > (open.up + open.low) / 2 && z < EYE.z + 13 ? 1 - step(top + 0.04, 1.02, t) : 0; out[i * 4] = clamp((top - shut) * k * (1 - step(EYE_WIDE - 1, EYE_WIDE + 7, Math.abs(ex))) * 255, 0, 255); }
    const m = lips(x), under = step(m.line + 0.5, m.line - 1.2, y) * step(MOUTH.wide + 20, MOUTH.wide - 8, x) * step(20, 62, z); out[i * 4 + 1] = clamp((under + (1 - under) * 0.8 * step(-72, -92, y) * step(-20, 40, z) * step(70, 30, x)) * step(-140, -112, y) * 255, 0, 255);
    out[i * 4 + 2] = clamp((hill(x, y, z, MOUTH.wide - 1, MOUTH.y, 76, 15) + 0.42 * hill(x, y, z, 38, -38, 70, 17)) * 255, 0, 255);
    out[i * 4 + 3] = clamp(step(10, 20, y) * step(56, 34, y) * step(30, 60, z) * step(62, 44, x) * 255, 0, 255);
  }
  return out;
}
/** Where the same point lies on a man's head, as a small step from here. */
function change(P) {
  const other = whole(man), out = new Float32Array(P.length), q = [0, 0, 0];
  for (let i = 0; i < P.length; i += 3) { for (let k = 0; k < 3; k++) q[k] = P[i + k]; if (q[1] > 1330) for (let n = 0; n < 6; n++) { const d = other(Math.abs(q[0]), q[1], q[2]); slope((x, y, z) => other(Math.abs(x), y, z), ...q, 1, G); const l = G[0] ** 2 + G[1] ** 2 + G[2] ** 2 || 1, s = clamp(d / l, -2.5, 2.5); for (let k = 0; k < 3; k++) q[k] -= G[k] * s; } for (let k = 0; k < 3; k++) out[i + k] = clamp(q[k] - P[i + k], -15, 15); if (!P[i]) out[i] = 0; }
  return out;
}
const eyeball = k => { const [nu, nv] = [[14, 7], [9, 4], [6, 2]][k], m = sheet((u, v) => { const a = u * Math.PI * 2, w = v * 1.35; return [OUT[0] + EYE.x + Math.sin(w) * Math.cos(a) * EYE.wide, OUT[1] + EYE.y + Math.sin(w) * Math.sin(a) * EYE.r, OUT[2] + EYE.z + Math.cos(w) * EYE.r]; }, nu, nv, { round: true }); for (let i = 0; i < m.pos.length; i += 3) { const p = [m.pos[i] - EYE.x - OUT[0], m.pos[i + 1] - EYE.y - OUT[1], m.pos[i + 2] - EYE.z - OUT[2]]; p[0] *= EYE.r / EYE.wide; for (let c = 0; c < 3; c++) m.nor[i + c] = p[c] / EYE.r; } if (!outward(m)) turn(m); return m; };
const outward = m => { const [a, b, c] = [m.tri[0] * 3, m.tri[1] * 3, m.tri[2] * 3], P = m.pos, e = [0, 1, 2].map(k => P[b + k] - P[a + k]), f = [0, 1, 2].map(k => P[c + k] - P[a + k]), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; return n[0] * m.nor[a] + n[1] * m.nor[a + 1] + n[2] * m.nor[a + 2] > 0; };
const turn = m => { for (let i = 0; i < m.tri.length; i += 3) { const t = m.tri[i + 1]; m.tri[i + 1] = m.tri[i + 2]; m.tri[i + 2] = t; } };
/** Upper lashes as one thin leaf standing out from the edge of the lid. */
const lashes = k => { const n = [14, 7][k]; const m = sheet((a, v) => { const i = Math.round(v * 3), u = mix(-0.84, 0.93, a), x = EYE.x + u * EYE_WIDE, y = lid(clamp(u, -1, 1)).up + 0.5, z = onto(face, x, y + OUT[1] + 1) , l = (0.4 + 3.6 * step(-0.8, 0.66, u)) * step(0, 0.16, a) * step(1, 0.80, a) * (i === 1 || i === 2 ? 1 : 0), d = [0.35 * u, 0.42, 0.84]; return [x + d[0] * l, OUT[1] + y + d[1] * l + (i < 2 ? 0.9 : -0.5), z + d[2] * l + (i === 0 || i === 3 ? -1.2 : 0) - 2.4 * (1 - step(0, 0.12, a) * step(1, 0.88, a))]; }, n, 3, { flip: true, soft: false }); return m; };
const lidOf = P => { const out = new Uint8Array(P.length / 3 * 4); for (let i = 0; i < P.length / 3; i++) { const u = clamp((Math.abs(P[i * 3]) - EYE.x) / EYE_WIDE, -1, 1), o = lid(u); out[i * 4] = (Math.atan2(o.up, 14) - Math.atan2(o.low + 1.2, 14)) * 255; } return out; };
export function headPart() {
  const far = (ax, y, z) => { if (y > 1410) return -60; round(ax, y, z, R); return Math.max(R[1] - 106, -mix(110, 46, step(1.45, 2.5, R[2])) - R[0]); }, c = cloth({ f: face, cuts: [far], box: [-10, 1185, -190, 170, 1612, 150], h: 1.5, hem: 0, fine: 0.9, error: 0.02, normal: 0.55 });
  const with_ = (m, zone, move) => ({ ...m, zone, move: move ?? new Uint8Array(m.pos.length / 3 * 4), man: new Float32Array(m.pos.length) });
  return [{ zone: 0, f: face, at: async k => { const m = await c.at([3000, 760, 190][k], false); return { ...m, move: moves(m.pos), man: change(m.pos) }; } }, { zone: 1, at: k => with_(eyeball(k), 1) }, { zone: 2, at: k => { if (k > 1) return null; const m = lashes(k); return with_(m, 2, lidOf(m.pos)); } }];
}
const none = (at, E) => { E[0] = E[1] = E[2] = 0; };
export function armPart() { const a = armOf(none), f = (ax, y, z) => join(a(ax, y, z), handAt(ax, y, z), 12), c = cloth({ f, cuts: [(ax, y) => 96 - ((ax - JOINT.shoulder[0]) * ARM.along[0] + (y - JOINT.shoulder[1]) * ARM.along[1])], box: [150, 640, -90, 620, 1260, 90], h: 2.4, hem: 0, whole: true, fine: 1.2, error: 0.02, normal: 0.5 }); return [{ zone: 0, f, at: k => c.at([2300, 560, 130][k], false) }]; }
export function legPart() { const l = legOf(none), f = (ax, y, z) => { const d = l(ax, y, z); return y < 180 ? join(d, foot(ax, y, z), 10) : d; }, c = cloth({ f, cuts: [(ax, y) => y - 660], box: [10, -6, -90, 180, 690, 190], h: 3, hem: 0, whole: true, fine: 1.5, error: 0.02, normal: 0.5 }); return [{ zone: 0, f, at: k => c.at([1300, 320, 90][k], false) }]; }
