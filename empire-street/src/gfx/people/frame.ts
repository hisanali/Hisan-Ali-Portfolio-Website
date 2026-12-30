// The skeleton everybody shares, and which bone each point of skin or cloth goes with.
// Millimetres, standing on y 0 and facing +z, arms held 38 degrees out from the sides.
import * as THREE from 'three';

type P3 = readonly [number, number, number];
const clamp = (v: number, a: number, b: number) => v < a ? a : v > b ? b : v;
const ramp = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export const HEAD_AT: P3 = [0, 1536, 6];
/** How much larger the head stands on the body than it is drawn. */
export const HEAD_SIZE = 1.6;
/** Where a ponytail is tied. */
export const TIE: P3 = [0, 1631, -173];
const LEAN = 38 * Math.PI / 180;
/** Down the arm as it is held at rest, and out of its back. */
export const ALONG = [Math.sin(LEAN), -Math.cos(LEAN)] as const, OUT = [Math.cos(LEAN), Math.sin(LEAN)] as const;
export const UPPER = 296, FORE = 232, /** How much larger the hands are than life. */ HAND = 1.2, KNUCKLE = 88 * HAND, SECOND = 122 * HAND;
const SHOULDER: P3 = [152, 1290, -12], down = (t: number, u = 0, v = 0): P3 => [152 + ALONG[0] * t + OUT[0] * u, 1290 + ALONG[1] * t + OUT[1] * u, -12 + v];
export const HIP: P3 = [88, 848, -2], KNEE: P3 = [92, 456, 6], ANKLE: P3 = [96, 64, -12], TOE: P3 = [100, 20, 82];
export const WAIST: P3 = [0, 985, -12], CHEST: P3 = [0, 1130, -18], NECK: P3 = [0, 1345, -26], HEAD: P3 = [0, 1448, -10], COLLAR: P3 = [26, 1300, 0], PELVIS: P3 = [0, 848, -2];

/** Bones: five down the middle, seventeen on either side, eight lengths of skirt in two parts each, and two for long hair. */
export const SIDE = 17, LEFT = 5, RIGHT = LEFT + SIDE, DRAPE = RIGHT + SIDE, WAYS = 8, TAIL = DRAPE + WAYS * 2, BONES = TAIL + 2;
export const enum Mid { pelvis, waist, chest, neck, head }
/** `finger` and `tip` carry the two middle fingers; the first, the little one and the thumb go their own ways. */
export const enum Limb { collar, upper, fore, twist, hand, finger, tip, thumb, thigh, shin, foot, toe, first, firstTip, last, lastTip, thumbTip }
/** Where the joints of a hand of ordinary size are (mm): toward the fingertips, out of its back, toward the thumb. The sculpture in tools/people/body.mjs has the same. */
export const DIGITS = { first: [87, 1, 25.8], firstTip: [117.8, -1.4, 27.5], last: [81, 1, -24.6], lastTip: [105.7, -1.7, -26.7], thumb: [26, -9.5, 27], thumbTip: [71, -22, 54], thumbEnd: [95, -26.4, 64.2] } as const;
const digit = (d: readonly [number, number, number]) => down(UPPER + FORE + d[0] * HAND, d[1] * HAND, d[2] * HAND);
export const JOINTS: P3[] = [PELVIS, WAIST, CHEST, NECK, HEAD];
const limb: P3[] = [COLLAR, SHOULDER, down(UPPER), down(410), down(UPPER + FORE), down(UPPER + FORE + KNUCKLE, 1), down(UPPER + FORE + SECOND, -3), digit(DIGITS.thumb), HIP, KNEE, ANKLE, TOE,
  digit(DIGITS.first), digit(DIGITS.firstTip), digit(DIGITS.last), digit(DIGITS.lastTip), digit(DIGITS.thumbTip)];
for (const side of [-1, 1]) for (const j of limb) JOINTS.push([j[0] * side, j[1], j[2]]);
/** Skirts hang from the hips in eight directions, from the front round to the side, and give again at the knee. */
export const wayAt = (i: number) => i * Math.PI * 2 / WAYS;
for (const y of [HIP[1], KNEE[1]]) for (let i = 0; i < WAYS; i++) JOINTS.push([clamp(Math.sin(wayAt(i)) * 1.3, -1, 1) * HIP[0], y, y === HIP[1] ? HIP[2] : KNEE[2]]);
JOINTS.push([0, 1628, -178], [0, 1478, -270]);
export const REST = JOINTS.map(j => new THREE.Vector3(j[0], j[1], j[2]).multiplyScalar(.001));

export type Cloth = 'skin' | 'fitted' | 'leg' | 'drape' | 'shoe' | 'head' | 'hair' | 'tail' | 'pack';
const id = new Uint8Array(20), amount = new Float32Array(20); let used = 0;
const give = (bone: number, w: number) => { if (w <= .004) return; for (let i = 0; i < used; i++) if (id[i] === bone) { amount[i] += w; return; } id[used] = bone; amount[used++] = w; };
function middle(x: number, y: number, z: number, w: number, upTo = 4) {
  const ax = Math.abs(x), up = 1440 - clamp(z + 10, 0, 110) * .8, parts = [ramp(905, 1015, y), ramp(1030, 1150, y), ramp(1312, 1382, y) * ramp(104, 62, ax), ramp(up - 26, up + 26, y) * Math.max(ramp(118, 96, ax), ramp(1425, 1445, y))];
  let left = w; for (let i = 3; i >= 0; i--) { const part = i < upTo ? left * parts[i] : 0; give(i + 1, part); left -= part; } give(0, left);
}
function leg(x: number, y: number, z: number, w: number, shoe: boolean) {
  const right = ramp(-22, 22, x); if (!shoe) y = Math.max(y, 150);
  const knee = 1 - ramp(396, 516, y), foot = shoe ? 1 - ramp(68, 122, y) : 0, toe = foot * ramp(60, 98, z) * ramp(74, 46, y);
  for (const [base, share] of [[LEFT, 1 - right], [RIGHT, right]]) { const s = w * share; give(base + Limb.thigh, s * (1 - knee)); give(base + Limb.shin, s * knee * (1 - foot)); give(base + Limb.foot, s * (foot - toe)); give(base + Limb.toe, s * toe); }
}
function arm(x: number, y: number, z: number, w: number) {
  const base = x < 0 ? LEFT : RIGHT, p = Math.abs(x) - SHOULDER[0], q = y - SHOULDER[1], t = p * ALONG[0] + q * ALONG[1], v = z - SHOULDER[2], h = t - UPPER - FORE;
  const fore = ramp(UPPER - 46, UPPER + 46, t), twist = ramp(372, 452, t), hand = ramp(-22, 20, h); give(base + Limb.upper, w * (1 - fore)); give(base + Limb.fore, w * fore * (1 - twist));
  // The hand in its own millimetres. The thumb's side of a line that runs out between it and the first finger is the thumb.
  const a = h / HAND, c = v / HAND, u = (p * OUT[0] + q * OUT[1]) / HAND, edge = clamp(27 + .3 * (a - 34), 23, 44), thumb = hand * ramp(edge - 4, edge + 4, c) * ramp(6, 40, a);
  const end = thumb * ramp(-5, 5, (a - DIGITS.thumbTip[0]) * .82 + (u - DIGITS.thumbTip[1]) * -.15 + (c - DIGITS.thumbTip[2]) * .55), loose = 5 - 3.8 * ramp(92, 104, a);
  const little = ramp(loose, -loose, c + 17 + (a - 85) * .058), start = 88 - 7 * little, fingers = (hand - thumb) * ramp(start - 9, start + 8, a), first = ramp(-loose, loose, c - 17.4 - (a - 89) * .034);
  const joint = first * DIGITS.firstTip[0] + little * DIGITS.lastTip[0] + (1 - first - little) * (c > 0 ? 125 : 119.8), tip = ramp(joint - 6, joint + 6, a);
  give(base + Limb.twist, w * (fore * twist - hand)); give(base + Limb.hand, w * (hand - thumb - fingers)); give(base + Limb.thumb, w * (thumb - end)); give(base + Limb.thumbTip, w * end);
  for (const [bone, next, share] of [[Limb.first, Limb.firstTip, first], [Limb.last, Limb.lastTip, little], [Limb.finger, Limb.tip, 1 - first - little]]) { give(base + bone, w * fingers * share * (1 - tip)); give(base + next, w * fingers * share * tip); }
}
/** Writes four bones and their shares (out of 255) for one point. */
export function bind(x: number, y: number, z: number, cloth: Cloth, bones: Uint8Array, shares: Uint8Array, at: number, root?: P3) {
  used = 0; const ax = Math.abs(x);
  if (cloth === 'head') give(Mid.head, 1);
  else if (cloth === 'pack') give(Mid.chest, 1);
  else if (cloth === 'hair' || cloth === 'tail') {
    const free = cloth === 'tail' ? ramp(22, 150, Math.hypot(x - root![0], y - root![1], z - root![2])) : ramp(1440, 1340, y) * ramp(60, -10, z), end = free * (cloth === 'tail' ? ramp(1530, 1400, y) : ramp(1380, 1270, y)); give(Mid.head, 1 - free); give(TAIL, free - end); give(TAIL + 1, end);
  } else {
    const edge = y > 1190 ? SHOULDER[0] + 6 + .72 * Math.max(0, y - 1288) : 158 + (1190 - y) * .42, half = y > 1235 ? 36 : 22 + 14 * ramp(1190, 1235, y), over = cloth === 'shoe' || y < 700 && ax < 260 ? 0 : ramp(edge - half, edge + half, ax);
    if (over) arm(x, y, z, over);
    const rest = 1 - over;
    if (rest > .004) {
      const collar = y > 1130 && y < 1420 ? rest * .8 * ramp(40, 128, ax) * ramp(1150, 1262, y) : 0; if (collar) give((x < 0 ? LEFT : RIGHT) + Limb.collar, collar);
      const w = rest - collar;
      if (cloth === 'drape' && y < 960) {
        const free = ramp(958, 838, y), below = ramp(536, 376, y), turn = (Math.atan2(x, z + 14) / (Math.PI * 2) + 1) % 1 * WAYS, i = Math.floor(turn), f = turn - i;
        if (free < 1) middle(x, y, z, w * (1 - free), 2);
        for (const [way, share] of [[i % WAYS, 1 - f], [(i + 1) % WAYS, f]]) { give(DRAPE + way, w * free * share * (1 - below)); give(DRAPE + WAYS + way, w * free * share * below); }
      } else {
        const front = clamp((z + 10) / 80, -1, 1), crease = (front > 0 ? 880 - 14 * front : 880 + 62 * front) + 44 * ramp(108, 164, ax), low = cloth === 'shoe' ? 1 : 1 - ramp(crease - 72, crease + 72, y);
        if (low) leg(x, y, z, w * low, cloth === 'shoe' || cloth === 'skin'); if (low < 1) middle(x, y, z, w * (1 - low));
      }
    }
  }
  // The four strongest, adding up to exactly one.
  let sum = 0; for (let k = 0; k < 4; k++) { let best = -1; for (let i = 0; i < used; i++) if (amount[i] > 0 && (best < 0 || amount[i] > amount[best])) best = i; if (best < 0) { bones[at + k] = bones[at]; shares[at + k] = 0; continue; } bones[at + k] = id[best]; weights[k] = amount[best]; sum += amount[best]; amount[best] = 0; shares[at + k] = 1; }
  let left = 255; for (let k = 3; k > 0; k--) if (shares[at + k]) { const w = Math.round(weights[k] / sum * 255); shares[at + k] = w; left -= w; } shares[at] = left;
}
const weights = new Float32Array(4);
