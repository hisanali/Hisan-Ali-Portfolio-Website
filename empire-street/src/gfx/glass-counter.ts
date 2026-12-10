import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { PLAYER_LOOK, type CharacterRenderer, type Look, type Pose } from './characters';
import { buyerTimes, glassColors, GLASSWORKS, type GlassColor, type GlassState } from '../config/glassworks';

export function shelfSpot(slot: number) {
  return { x: 2.44 + (slot % 4) * 0.73, y: 1.27, z: -0.57 - Math.floor(slot / 4) * 0.4 };
}
const ink = 0x244c48,
  brass = 0xba924f,
  oak = 0xab8158,
  paper = 0xe9d5ac;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (n: number) => {
  const f = clamp(n);
  return f * f * (3 - 2 * f);
};
const turn = (a: number, b: number, f: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * f;
const buyerLooks: Look[] = [
  {
    ...PLAYER_LOOK,
    hat: 'sunhat',
    hatColor: 0xd4ad73,
    shirt: 0x738b8e,
    skin: 0xb07f5e,
    pants: 0x41585c,
    hairStyle: 2,
    bag: 0,
    scale: 0.97,
  },
  {
    ...PLAYER_LOOK,
    hat: 'none',
    shirt: 0xc78264,
    skin: 0x956e54,
    pants: 0x566071,
    hairStyle: 4,
    bag: 0,
    scale: 0.92,
  },
];
const assistantLook: Look = {
  ...PLAYER_LOOK,
  shirt: 0xe2c7a0,
  apron: ink,
  pants: 0x525454,
  skin: 0xb48568,
  hairStyle: 3,
  bag: 0,
  hat: 'none',
  scale: 0.97,
};
const restSpots = [
  [7.72, 4.92, -2.28],
  [8.05, 5.78, -2.42],
];
type Stop = [time: number, x: number, z: number, facing: number];
function follow(stops: Stop[], t: number) {
  let end = 1;
  while (end < stops.length - 1 && t > stops[end][0]) end++;
  const [a, x, z, rot] = stops[end - 1],
    [b, tx, tz, face] = stops[end];
  const f = clamp((t - a) / (b - a)),
    dx = tx - x,
    dz = tz - z,
    walk = Math.abs(dx) + Math.abs(dz) > 0.03;
  const facing = walk ? Math.atan2(dx, dz) : face;
  return {
    x: x + dx * smooth(f),
    z: z + dz * smooth(f),
    rot: turn(turn(rot, facing, smooth(f * 5)), face, smooth((f - 0.83) / 0.17)),
    stride: walk ? 0.84 * Math.min(1, f * 7, (1 - f) * 7) : 0,
  };
}
export function buildGlassCounter(
  group: THREE.Group,
  makeVase: (b: Builder, c: GlassColor, x: number, y: number, z: number, scale?: number) => void,
) {
  const b = new Builder(),
    cx = 4.83,
    cz = 1.62;
  // An open-ended counter keeps a walking aisle between the display and the oven.
  for (const x of [-0.79, 0.79]) for (const z of [-0.38, 0.38]) b.box(0.1, 0.82, 0.12, ink, cx + x, 0.12, cz + z);
  b.box(1.77, 0.5, 0.085, ink, cx, 0.24, cz + 0.39);
  for (let i = 0; i < 9; i++) b.box(0.075, 0.45, 0.045, 0x528273, cx - 0.72 + i * 0.18, 0.265, cz + 0.445);
  b.box(1.78, 0.08, 0.11, brass, cx, 0.7, cz + 0.43);
  b.box(1.93, 0.16, 1.03, oak, cx, 0.86, cz, { r: 0.045 });
  b.box(1.98, 0.04, 1.055, 0xc7a67a, cx, 1.02, cz, { r: 0.023 });
  b.box(0.76, 0.013, 0.58, paper, cx + 0.14, 1.065, cz + 0.18);
  b.cyl(0.083, 0.083, 0.56, 0xf2dfb8, cx - 0.73, 1.075, cz - 0.02, { rx: Math.PI / 2, seg: 12 });
  for (const dz of [-0.32, 0.28]) b.box(0.14, 0.14, 0.065, ink, cx - 0.73, 1.06, cz + dz);
  b.cyl(0.074, 0.074, 0.16, brass, cx - 0.39, 1.06, cz - 0.28, { seg: 9 });
  b.box(0.67, 0.14, 0.48, oak, 4.7, 0.105, 0.82, { r: 0.022 });
  b.box(0.36, 0.09, 0.35, ink, cx + 0.59, 1.065, cz + 0.1, { r: 0.035, rx: -0.1 });
  b.box(0.24, 0.02, 0.13, 0x91c3af, cx + 0.59, 1.16, cz + 0.045, { rx: -0.1 });
  for (let i = 0; i < 3; i++) b.box(0.03, 0.014, 0.025, 0xd6c7a0, cx + 0.52 + i * 0.07, 1.16, cz + 0.18);
  // A few stones skirt the flower bed and join the paved edge of the stall.
  for (const [x, z, ry] of [
    [7.55, 4.45, 0.2],
    [7.45, 3.57, -0.3],
    [6.98, 2.76, 0.33],
    [6.4, 2.15, -0.2],
  ]) {
    b.cyl(0.49, 0.53, 0.047, 0xbda98d, x, 0.024, z, { seg: 7, sx: 1.08, sz: 0.74, ry });
  }
  group.add(b.mesh());
  const goods = new Map<GlassColor, THREE.Mesh>();
  const glaze = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 82, specular: 0x92b9ae });
  for (const c of Object.keys(glassColors) as GlassColor[]) {
    const v = new Builder();
    makeVase(v, c, 0, 0, 0, 0.74);
    const m = v.mesh(glaze);
    m.visible = false;
    m.name = 'Vase chosen by customer';
    goods.set(c, m);
    group.add(m);
  }
  // Folded kraft paper, tissue and a twine handle; the origin is the parcel base.
  const wrap = new Builder();
  wrap.slab(
    [
      [-0.25, -0.18],
      [0.22, -0.19],
      [0.27, 0.11],
      [0.18, 0.21],
      [-0.22, 0.21],
      [-0.28, 0.1],
    ],
    0.49,
    0xc39767,
    0,
    0,
    0,
  );
  wrap.box(0.44, 0.43, 0.02, 0xd6ad79, 0, 0.04, 0.207);
  wrap.box(0.082, 0.5, 0.024, ink, -0.062, 0.012, 0.221);
  wrap.box(0.082, 0.018, 0.4, ink, -0.062, 0.543, 0);
  for (const side of [-1, 1]) {
    wrap.box(0.24, 0.06, 0.4, paper, side * 0.116, 0.48, 0, { rz: side * -0.2 });
    wrap.box(0.035, 0.46, 0.025, 0xd3ae69, 0.1 * side, 0.03, 0.218);
    wrap.box(0.027, 0.19, 0.032, 0x9a7541, side * 0.117, 0.47, 0, { rz: side * -0.33 });
  }
  wrap.box(0.19, 0.026, 0.034, 0x9a7541, 0, 0.65, 0);
  const parcel = wrap.mesh();
  parcel.visible = false;
  parcel.name = 'Wrapped glass vase';
  group.add(parcel);
  const tag = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.025), new THREE.MeshLambertMaterial());
  tag.position.set(0.086, 0.31, 0.233);
  tag.rotation.z = -0.12;
  parcel.add(tag);
  const cardParts = new Builder();
  cardParts.box(0.19, 0.025, 0.116, 0x76483e, 0, 0, 0, { r: 0.008 });
  cardParts.box(0.064, 0.009, 0.054, 0xeac78a, -0.045, 0.025, 0);
  const card = cardParts.mesh();
  card.visible = false;
  card.name = 'Customer payment card';
  group.add(card);
  const lampParts = new Builder();
  lampParts.box(0.074, 0.013, 0.036, 0xbce5a5, cx + 0.6, 1.177, cz + 0.055);
  const lamp = lampParts.mesh(MAT.glow, false);
  lamp.visible = false;
  group.add(lamp);
  const clerkHand = new THREE.Vector3(),
    buyerHand = new THREE.Vector3(),
    from = new THREE.Vector3(),
    to = new THREE.Vector3();
  const wrapPad = new THREE.Vector3(cx + 0.14, 1.081, cz + 0.18);
  const paperPose: Pose = { phase: 0, stride: 0, sitting: false, carrying: false, hop: 0 };
  let routeKey = '',
    approach: Stop[] = [],
    leave: Stop[] = [];
  function drawActor(
    chars: CharacterRenderer,
    x: number,
    z: number,
    rot: number,
    look: Look,
    stride: number,
    reach: number,
    carry: boolean,
    now: number,
    hand?: THREE.Vector3,
    height = 0,
  ) {
    paperPose.phase = now * (stride ? 0.0075 : 0.0021) + x;
    paperPose.stride = stride;
    paperPose.reach = reach;
    paperPose.carrying = carry;
    chars.draw(GLASSWORKS.x + x, height - 0.012, GLASSWORKS.z + z, rot, look, paperPose, hand);
    if (hand) hand.sub(group.position);
  }
  function draw(chars: CharacterRenderer, s: GlassState, now: number) {
    const m = s.market,
      o = m?.order,
      age = o ? (now - o.opened) / 1000 : 0,
      paidAge = o?.paid ? (now - o.paid) / 1000 : -1;
    const visiting = !!o && (!o.paid || paidAge < buyerTimes.departure / 1000);
    const active = (m ? m.sold - Number(!!o?.paid) : 0) % 2;
    const chosen = o ? shelfSpot(o.slot) : shelfSpot(0);
    if (o && routeKey !== o.opened + '/' + o.slot) {
      routeKey = o.opened + '/' + o.slot;
      const [x, z, rot] = restSpots[active],
        shelfX = chosen.x + 0.24;
      approach = [
        [0, x, z, rot],
        [1.3, 7.63, 3.25, -2.94],
        [2.8, 6.28, 0.23, Math.PI],
        [4.8, shelfX, 0.13, Math.PI],
        [5.95, shelfX, 0.13, Math.PI],
        [7.85, 6.31, 0.22, Math.PI / 2],
        [9.15, 6.32, 2.8, 0],
        [10.18, 5.9, 2.42, -2.3],
        [10.8, 5.9, 2.42, -2.3],
      ];
      leave = [
        [0, 5.9, 2.42, -2.3],
        [2.72, 5.9, 2.42, -2.3],
        [3.8, 6.26, 2.7, Math.PI / 2],
        [5.02, 7.46, 3.2, 1.0],
        [6.35, 7.66, 4.34, 0.1],
        [8.5, x, z, rot],
      ];
    }
    for (let i = 0; i < 2; i++) {
      const [rx, rz, rr] = restSpots[i],
        shopping = i === active && visiting;
      const p = shopping
        ? follow(paidAge < 0 ? approach : leave, paidAge < 0 ? age : paidAge)
        : { x: rx, z: rz, rot: rr + 0.12 * Math.sin(now / 2700 + i), stride: 0 };
      let reach = 0;
      if (shopping) {
        if (paidAge >= 0) reach = paidAge < 0.95 ? 0.93 : paidAge < 2.84 ? 0.82 : 0.08;
        else if ((age >= 4.72 && age < 5.82) || age >= 9.93) reach = 0.78;
      }
      drawActor(
        chars,
        p.x,
        p.z,
        p.rot,
        buyerLooks[i],
        p.stride,
        reach,
        shopping && (paidAge >= 2.26 || (paidAge < 0 && age >= 5.18 && age <= 10.3)),
        now,
        shopping ? buyerHand : undefined,
      );
    }
    const clerkReach = visiting ? (paidAge >= 0 && paidAge < 2.7 ? 0.66 : age > 9.9 ? 0.36 : 0.1) : 0.13;
    drawActor(chars, 4.7, 0.82, 0.65, assistantLook, 0, clerkReach, false, now, clerkHand, 0.14);
    const picked = visiting && age >= buyerTimes.pickup / 1000;
    goods.forEach((mesh, c) => {
      mesh.visible = !!o && c === o.color && picked && paidAge < 1.02;
      if (!mesh.visible) return;
      from.set(chosen.x, chosen.y, chosen.z);
      to.copy(buyerHand);
      to.y -= 0.24;
      mesh.position.lerpVectors(from, to, smooth((age - 5.2) / 0.47));
      mesh.position.lerp(wrapPad, smooth((age - 9.94) / 0.64));
      mesh.scale.setScalar(paidAge < 0 ? 1 : 1 - 0.76 * smooth((paidAge - 0.56) / 0.46));
    });
    parcel.visible = visiting && paidAge >= 0.47;
    if (parcel.visible && o) {
      tag.material.color.setHex(glassColors[o.color].body);
      const fold = smooth((paidAge - 0.47) / 0.79);
      parcel.scale.set(1 + 0.36 * (1 - fold), 0.045 + 0.955 * fold, 1 + 0.48 * (1 - fold));
      parcel.position.copy(wrapPad);
      from.copy(clerkHand);
      from.y = Math.max(wrapPad.y + 0.04, from.y - 0.08);
      parcel.position.lerp(from, smooth((paidAge - 1.34) / 0.4));
      to.copy(buyerHand);
      const lower = smooth((paidAge - 2.72) / 0.7);
      to.y = Math.max(wrapPad.y + 0.04, to.y - 0.1) * (1 - lower) + (to.y - 0.64) * lower;
      parcel.position.lerp(to, smooth((paidAge - 1.81) / 0.69));
      parcel.position.y += 0.06 * Math.sin(Math.PI * smooth((paidAge - 1.81) / 0.69));
      parcel.rotation.y = paidAge < 2.52 ? -0.2 + 0.2 * smooth(paidAge - 0.75) : 0.1 * Math.sin(now / 230);
    }
    card.visible = visiting && paidAge >= 0 && paidAge < 0.96;
    if (card.visible) {
      card.position.copy(buyerHand);
      to.set(cx + 0.59, 1.19, cz + 0.09);
      card.position.lerp(to, smooth(paidAge / 0.32) * (1 - smooth((paidAge - 0.65) / 0.31)));
      card.rotation.z = -0.1 * (1 - smooth(paidAge / 0.35));
    }
    lamp.visible = visiting && paidAge > 0.32 && paidAge < 0.97;
  }
  return { draw };
}
