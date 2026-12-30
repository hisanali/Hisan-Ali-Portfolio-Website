// What clothes leave bare: the head with its neck, the arms and the lower legs, and the eyes and lashes.
import { ball, clamp, join, mix, step } from './sdf.mjs';
import { slope } from './mesh.mjs';
import { ARM, HEAD_AT, JOINT, armOf, body, foot, handAt, legOf } from './body.mjs';
import { EYE, EYE_WIDE, MOUTH, SIZE, eyeDeep, head, lid, lips, neck } from './head.mjs';
import { cloth, facing, round, sheet } from './tailor.mjs';

const R = [0, 0, 0], G = [0, 0, 0], AT = HEAD_AT, onBody = H => (ax, y, z) => SIZE * H(ax / SIZE, (y - AT[1]) / SIZE, (z - AT[2]) / SIZE), out3 = (x, y, z) => [AT[0] + x * SIZE, AT[1] + y * SIZE, AT[2] + z * SIZE];
const whole = (H, N) => (ax, y, z) => { let d = y > 1335 ? H(ax, y, z) : 1e3; if (y < 1500) d = join(d, N(ax, y, z), 16); if (y < 1400) d = join(d, body(ax, y, z) + 40 * step(1345, 1400, y), 14); return d; };
const face = whole(onBody(head(0)), neck(0)), other = whole(onBody(head(1)), neck(1));
const CY = Math.cos(EYE.yaw), SY = Math.sin(EYE.yaw), round_ = (ex, y, ez) => Math.atan2(y, Math.max(1, ex * SY + ez * CY));
/** How far round the eye the lids' edges lie at `ex` from its middle: the upper one, and where that one comes to when the eye is shut. */
const lidTurn = ex => { const u = clamp(ex / EYE_WIDE, -1, 1), open = lid(u), at = y => { let a = 0, b = 44; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (eyeDeep(ex, y, m) < EYE.r + 1.6) a = m; else b = m; } return round_(ex, y, a); }; return [at(open.up), at(open.low + 1), (open.up + open.low) / 2]; };
/** How each point of the face moves: the upper lid (radians it turns shut), the jaw, a smile and the brow, each 0 to 1. */
function moves(P) {
  const n = P.length / 3, out = new Uint8Array(n * 4), hill = (x, y, z, a, b, c, r) => Math.exp(-(((x - a) ** 2 + (y - b) ** 2 + (z - c) ** 2) / (r * r)));
  for (let i = 0; i < n; i++) {
    const x = Math.abs(P[i * 3]) / SIZE, y = (P[i * 3 + 1] - AT[1]) / SIZE, z = (P[i * 3 + 2] - AT[2]) / SIZE, ex = x - EYE.x;
    if (z > EYE.z - 6 && Math.abs(ex) < EYE_WIDE + 8 && y < 50) { const [top, shut, half] = lidTurn(ex), t = round_(ex, y, z - EYE.z), k = y > half ? 1 - step(top + 0.05, 1.04, t) : 0; out[i * 4] = clamp((top - shut) / 1.3 * k * (1 - step(EYE_WIDE - 1, EYE_WIDE + 8, Math.abs(ex))) * 255, 0, 255); }
    const m = lips(x), under = step(m.line + 0.5, m.line - 1.2, y) * step(48, 17, x) * step(20, 60, z); out[i * 4 + 1] = clamp((under + (1 - under) * 0.8 * step(-63, -82, y) * step(-10, 45, z) * step(64, 26, x)) * step(-122, -101, y) * 255, 0, 255);
    out[i * 4 + 2] = clamp((hill(x, y, z, MOUTH.wide - 1, MOUTH.y + 2, 85, 16) + 0.46 * hill(x, y, z, 42, -37, 80, 19)) * 255, 0, 255);
    out[i * 4 + 3] = clamp(step(18, 27, y) * step(64, 44, y) * step(30, 60, z) * step(68, 48, x) * 255, 0, 255);
  }
  return out;
}
/** Where the same point lies on a man's head, as a small step from here. */
function change(P) {
  const out = new Float32Array(P.length), q = [0, 0, 0];
  for (let i = 0; i < P.length; i += 3) { for (let k = 0; k < 3; k++) q[k] = P[i + k]; if (q[1] > 1330) for (let n = 0; n < 6; n++) { const d = other(Math.abs(q[0]), q[1], q[2]); slope((x, y, z) => other(Math.abs(x), y, z), ...q, 1, G); const l = G[0] ** 2 + G[1] ** 2 + G[2] ** 2 || 1, s = clamp(d / l, -2.5, 2.5); for (let k = 0; k < 3; k++) q[k] -= G[k] * s; } for (let k = 0; k < 3; k++) out[i + k] = clamp(q[k] - P[i + k], -15, 15); if (!P[i]) out[i] = 0; }
  return out;
}
const outward = m => { const [a, b, c] = [m.tri[0] * 3, m.tri[1] * 3, m.tri[2] * 3], P = m.pos, e = [0, 1, 2].map(k => P[b + k] - P[a + k]), f = [0, 1, 2].map(k => P[c + k] - P[a + k]), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; return n[0] * m.nor[a] + n[1] * m.nor[a + 1] + n[2] * m.nor[a + 2] > 0; };
const turn = m => { for (let i = 0; i < m.tri.length; i += 3) { const t = m.tri[i + 1]; m.tri[i + 1] = m.tri[i + 2]; m.tri[i + 2] = t; } };
const eyeball = k => {
  const [nu, nv] = [[20, 8], [12, 5], [8, 3]][k], cy = Math.cos(EYE.yaw), sy = Math.sin(EYE.yaw), m = sheet((u, v) => { const a = u * Math.PI * 2, w = v * 1.3, p = Math.sin(w) * Math.cos(a) * EYE.wide, q = Math.cos(w) * EYE.r; return out3(EYE.x + p * cy + q * sy, EYE.y + Math.sin(w) * Math.sin(a) * EYE.r, EYE.z - p * sy + q * cy); }, nu, nv, { round: true });
  for (let i = 0; i < m.pos.length; i += 3) { slope((x, y, z) => eyeDeep(x / SIZE - EYE.x, (y - AT[1]) / SIZE, (z - AT[2]) / SIZE - EYE.z), m.pos[i], m.pos[i + 1], m.pos[i + 2], 0.5, G); const l = Math.hypot(...G) || 1; for (let j = 0; j < 3; j++) m.nor[i + j] = G[j] / l; } if (!outward(m)) turn(m); return m;
};
/** The first surface met going straight back from in front of the face. */
const meets = (x, y) => { let z = 190; while (z > 0 && face(x, y, z) > 0) z -= 1.5; let a = z + 1.5, b = z; for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (face(x, y, m) > 0) a = m; else b = m; } return (a + b) / 2; };
/** Upper lashes as one thick dark leaf standing out from the edge of the lid, longest toward the temple; a man's are short. */
const lashes = k => {
  const n = [18, 8][k], at = (a, v, long) => { const i = Math.round(v * 3), u = mix(-0.93, 0.97, a), x = EYE.x + u * EYE_WIDE, y = lid(clamp(u, -1, 1)).up, z = (meets(x * SIZE, y * SIZE + AT[1] + 2.6) - AT[2]) / SIZE, l = (1.1 + 5.2 * step(-0.7, 0.72, u)) * long * step(0, 0.2, a) * step(1, 0.84, a) * (i === 1 || i === 2 ? 1 : 0), d = [0.5 * step(-0.2, 1, u) - 0.1, 0.5, 0.72], end = step(0, 0.1, a) * step(1, 0.92, a); return out3(x + d[0] * l, y + d[1] * l + (i < 2 ? 1.5 * end : -0.6), z + d[2] * l + (i === 0 || i === 3 ? -1.2 : 0.3) - 1.6 * (1 - end)); };
  const m = sheet((a, v) => at(a, v, 1), n, 3, { flip: true, soft: false }), short = sheet((a, v) => at(a, v, 0.34), n, 3, { flip: true, soft: false }); m.man = short.pos.map((v, i) => v - m.pos[i]); return m;
};
const lidOf = P => { const out = new Uint8Array(P.length / 3 * 4); for (let i = 0; i < P.length / 3; i++) { const [top, shut] = lidTurn(clamp(Math.abs(P[i * 3]) / SIZE - EYE.x, -EYE_WIDE, EYE_WIDE)); out[i * 4] = clamp((top - shut) / 1.3 * 255, 0, 255); } return out; };
export function headPart() {
  const far = (ax, y, z) => { if (y > 1370) return -60; round(ax, y, z, R); return Math.max(R[1] - 106, -mix(110, 46, step(1.45, 2.5, R[2])) - R[0]); }, c = cloth({ f: face, cuts: [far], box: [-10, 1185, -172, 178, 1724, 192], h: 1.9, hem: 0, fine: 1.1, error: 0.02, normal: 0.55 });
  const with_ = (m, zone, move) => ({ ...m, zone, move: move ?? new Uint8Array(m.pos.length / 3 * 4), man: m.man ?? new Float32Array(m.pos.length) });
  return [{ zone: 0, f: face, at: async k => { const m = await c.at([3000, 760, 190][k], false); return { ...m, move: moves(m.pos), man: change(m.pos) }; } }, { zone: 1, at: k => with_(eyeball(k), 1) }, { zone: 2, at: k => { if (k > 1) return null; const m = lashes(k); return with_(m, 2, lidOf(m.pos)); } }];
}
const none = (at, E) => { E[0] = E[1] = E[2] = 0; };
export function armPart() { const a = armOf(none), f = (ax, y, z) => join(a(ax, y, z), handAt(ax, y, z), 12), c = cloth({ f, cuts: [(ax, y) => 96 - ((ax - JOINT.shoulder[0]) * ARM.along[0] + (y - JOINT.shoulder[1]) * ARM.along[1])], box: [150, 640, -95, 660, 1260, 108], h: 2.4, hem: 0, whole: true, fine: 1.2, error: 0.02, normal: 0.5 }); return [{ zone: 0, f, at: k => c.at([2300, 560, 130][k], false) }]; }
export function legPart() { const l = legOf(none), f = (ax, y, z) => { const d = l(ax, y, z); return y < 180 ? join(d, foot(ax, y, z), 10) : d; }, c = cloth({ f, cuts: [(ax, y) => y - 660], box: [10, -6, -90, 180, 690, 190], h: 3, hem: 0, whole: true, fine: 1.5, error: 0.02, normal: 0.5 }); return [{ zone: 0, f, at: k => c.at([1300, 320, 90][k], false) }]; }
