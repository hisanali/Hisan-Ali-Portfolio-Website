import * as THREE from 'three';
import { AIRLINER, fleet } from '../config/airfield';
import { Builder } from './builder';

const steel = 0x98a6a5,
  yellow = 0xd5a84d;
// A broad sun highlight slides over the enamel as the aircraft turns. Glass and rubber use their own finish.
const enamel = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 43, specular: 0x57616b });
const glass = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 88, specular: 0x738593 });
const darkMetal = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 24, specular: 0x3a424a });

// Preserve a passenger-sized window pitch on the longer cabin, including the unlit shades.
const cabinWindows = Array.from({ length: 29 }, (_, i) => -6 + i * 0.477)
  .filter(x => Math.abs(x - AIRLINER.doorX) > .64 && Math.abs(x + 5.2) > .62);

/** The same airfoil is cut at the hinge, so its moving flap fits flush when it retracts. */
function wingPoint(side: number, span: number, chord: number, top: boolean) {
  const leading = 2 - 0.62 * span,
    trailing = -2.4 - 0.29 * span;
  const camber = Math.sin(Math.PI * chord ** 0.65) * (1 - (0.57 * span) / 9);
  return new THREE.Vector3(
    THREE.MathUtils.lerp(leading, trailing, chord),
    1.41 + span * 0.07 + (top ? 0.046 + 0.238 * camber : -0.027 - 0.064 * camber),
    side * span,
  );
}
function wingPanel(side: number, from: number, to: number, first: number, last: number) {
  const parts = [first, ...[0.035, 0.1, 0.31, 0.62, 0.76, 0.96].filter((v) => v > first && v < last), last];
  const pts: number[] = [],
    rgb: number[] = [];
  const neutral = new THREE.Color();
  const quad = (corners: THREE.Vector3[], color: number, flip = false) => {
    neutral.setHex(color);
    const flipOrder = side < 0 !== flip;
    for (const n of flipOrder ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) {
      pts.push(...corners[n].toArray());
      rgb.push(neutral.r, neutral.g, neutral.b);
    }
  };
  for (let j = 0; j < parts.length - 1; j++) {
    const a = parts[j],
      b = parts[j + 1];
    const top = [
      wingPoint(side, from, a, true),
      wingPoint(side, from, b, true),
      wingPoint(side, to, b, true),
      wingPoint(side, to, a, true),
    ];
    const under = [
      wingPoint(side, from, a, false),
      wingPoint(side, from, b, false),
      wingPoint(side, to, b, false),
      wingPoint(side, to, a, false),
    ];
    const color = a < 0.035 ? 0xc2cdd3 : first > 0.7 ? 0xbac5ce : 0xd1dbe1;
    quad(top, color);
    quad(under, 0xacb9c3, true);
    quad([under[0], under[1], top[1], top[0]], 0xa8b5bf);
    quad([top[3], top[2], under[2], under[3]], 0xc0cbd2);
    if (j === 0) quad([under[0], top[0], top[3], under[3]], 0xa7b6c0);
    if (j === parts.length - 2) quad([top[1], under[1], under[2], top[2]], 0x95a7b2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3));
  geo.computeVertexNormals();
  return geo;
}

/** A curved decal or pane follows the skin without an overlapping planar face. */
function skinPatch(
  cols: number,
  rows: number,
  point: (u: number, v: number) => THREE.Vector3,
  outward: THREE.Vector3,
) {
  const pts: number[] = [],
    idx: number[] = [];
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) pts.push(...point(i / cols, j / rows).toArray());
  const a = point(0, 0),
    b = point(1 / cols, 0),
    c = point(0, 1 / rows);
  const flip = b.sub(a).cross(c.sub(a)).dot(outward) < 0;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const k = j * (cols + 1) + i,
        n = k + cols + 1;
      if (flip) idx.push(k, n, k + 1, k + 1, n, n + 1);
      else idx.push(k, k + 1, n, k + 1, n + 1, n);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}
function cockpit() {
  const b = new Builder();
  function surface(left: number, right: number, bottom: number, top: number, lift: number) {
    return skinPatch(
      7,
      4,
      (u, v) => {
        const az = THREE.MathUtils.lerp(left, right, u),
          outer = Math.abs(az) / 1.34;
        const h = THREE.MathUtils.lerp(
          0.48 - 0.13 * outer,
          0.85 - 0.21 * outer,
          THREE.MathUtils.lerp(bottom, top, v),
        );
        const x = Math.cos(az) * Math.cos(h),
          r = 1.5 + lift;
        return new THREE.Vector3(
          7.6 + 1.95 * r * x,
          2.4 + r * Math.sin(h) - 0.25 * x * x,
          r * Math.cos(h) * Math.sin(az),
        );
      },
      new THREE.Vector3(1, 0, 0),
    );
  }
  b.custom(surface(-1.34, 1.34, 0, 1, 0.023), 0x465b66, 0, 0, 0);
  const edges = [-1.32, -0.94, -0.55, 0, 0.55, 0.94, 1.32];
  for (let i = 0; i < edges.length - 1; i++) {
    const pane = surface(edges[i] + 0.017, edges[i + 1] - 0.017, 0.075, 0.93, 0.043),
      colors = [];
    const n = pane.attributes.position.count;
    for (let j = 0; j < n; j++) {
      const t = Math.floor(j / 8) / 4;
      const c = new THREE.Color(i === 2 || i === 3 ? 0x263e50 : 0x324f61).lerp(new THREE.Color(0x82a6b2), t * 0.76);
      colors.push(c.r, c.g, c.b);
    }
    pane.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    b.custom(pane, null, 0, 0, 0);
  }
  return b.mesh(glass, false);
}
function aftLivery(b: Builder, side: number, livery: number) {
  const axis = new THREE.Vector3(0, 0, side);
  const profile = [
    [-5, 0],
    [-4.95, 0.32],
    [-4.4, 0.62],
    [-3.4, 0.95],
    [-2.2, 1.22],
    [-1, 1.42],
    [0, 1.5],
  ];
  for (const [lower, upper, color] of [
    [-0.32, 0.28, livery],
    [0.31, 0.369, 0xedbc64],
  ]) {
    const skin = skinPatch(
      28,
      6,
      (u, v) => {
        const x = -10.75 + 6.22 * u,
          h = Math.min(0, x + 6.5),
          k = profile.findIndex((p) => p[0] >= h),
          p = profile[Math.max(0, k - 1)],
          q = profile[k];
        const r = THREE.MathUtils.lerp(p[1], q[1], (h - p[0]) / (q[0] - p[0] || 1)) + 0.03;
        const angle = 1.15 - 1.8 * u * u + THREE.MathUtils.lerp(lower, upper, v) * (1 - 0.76 * u);
        return new THREE.Vector3(x, 2.4 - 0.17 * h + r * Math.sin(angle), side * r * Math.cos(angle));
      },
      axis,
    );
    b.custom(skin, color, 0, 0, 0);
  }
}

function fanRotor() {
  const b = new Builder();
  const blade = (r: number, a: number, x: number) => new THREE.Vector3(x, r * Math.cos(a), r * Math.sin(a));
  for (let i = 0; i < 13; i++) {
    const a = (i * 2 * Math.PI) / 13;
    const geo = skinPatch(
      3,
      4,
      (u, v) => blade(0.095 + 0.357 * v, a + 0.4 * v + u * (0.35 - 0.11 * v), 0.023 + 0.064 * (1 - v) - 0.061 * u),
      new THREE.Vector3(1, 0, 0),
    );
    b.custom(geo, i % 2 ? 0x8c9aa1 : 0x647680, 0, 0, 0);
  }
  b.custom(new THREE.ConeGeometry(0.126, 0.235, 16), 0x99a7af, 0.13, 0, 0, { rz: -Math.PI / 2 });
  return b.mesh(darkMetal.clone(), false);
}
function gearLeg(x: number, z: number, nose = false) {
  const pivot = new THREE.Group(),
    leg = new Builder(),
    wheels = new Builder();
  const pivotY = nose ? 1.09 : 1.56,
    radius = nose ? 0.29 : 0.395,
    axleY = radius - 0.09 - pivotY;
  pivot.name = nose ? 'Nose landing gear' : z < 0 ? 'Port landing gear' : 'Starboard landing gear';
  pivot.position.set(x, pivotY, z);
  leg.cyl(0.073, 0.083, -axleY - 0.04, 0xaeb9bc, 0, axleY, 0, { seg: 10 });
  leg.cyl(0.053, 0.05, -axleY * 0.47, 0x647681, 0.042, axleY * 0.8, 0.011, { rz: -0.19, seg: 8 });
  leg.box(0.056, 0.1, 0.55, 0x8596a1, 0, axleY - 0.04, 0, { r: 0.02 });
  for (const s of [-1, 1]) {
    const dz = s * (nose ? 0.158 : 0.189),
      tube = nose ? 0.067 : 0.083;
    wheels.torus(radius - tube, tube, 0x31363b, 0, 0, dz, { seg: 22, rings: 7 });
    wheels.custom(new THREE.CylinderGeometry(radius - tube, radius - tube, tube * 1.7, 20), 0x333b40, 0, 0, dz, {
      rx: Math.PI / 2,
    });
    wheels.custom(new THREE.CylinderGeometry(radius * 0.47, radius * 0.47, tube * 1.84, 18), 0x99a5ab, 0, 0, dz, {
      rx: Math.PI / 2,
    });
    for (let k = 0; k < 6; k++) {
      const theta = (k * Math.PI) / 3;
      wheels.sphere(
        0.025,
        0x56636b,
        Math.cos(theta) * radius * 0.32,
        Math.sin(theta) * radius * 0.32,
        dz + s * tube * 0.94,
        { sz: 0.26, seg: 6, rings: 4 },
      );
    }
  }
  const axle = wheels.mesh(darkMetal);
  axle.position.y = axleY;
  pivot.add(leg.mesh(darkMetal), axle);
  return { pivot, axle };
}
function flightSurfaces(plane: THREE.Mesh) {
  const gears = [gearLeg(AIRLINER.noseWheelX, 0, true), gearLeg(AIRLINER.mainWheelX, -1.58), gearLeg(AIRLINER.mainWheelX, 1.58)];
  for (const leg of gears) plane.add(leg.pivot);
  const fans: THREE.Mesh[] = [],
    flaps: { panel: THREE.Mesh; axis: THREE.Vector3; pivot: THREE.Vector3; side: number }[] = [];
  const fan = fanRotor();
  for (const side of [-1, 1]) {
    const rotor = side < 0 ? fan : fan.clone();
    rotor.name = side < 0 ? 'Port fan' : 'Starboard fan';
    rotor.position.set(1.345, 1.35 + 3.5 * Math.sin(0.07) - 0.34 - 0.56, side * 3.5);
    plane.add(rotor);
    fans.push(rotor);
    const pivot = wingPoint(side, 1.5, 0.763, true),
      end = wingPoint(side, 5.95, 0.763, true);
    const geo = wingPanel(side, 1.504, 5.946, 0.765, 1);
    geo.translate(-pivot.x, -pivot.y, -pivot.z);
    const panel = new THREE.Mesh(geo, enamel);
    panel.castShadow = true;
    panel.name = side < 0 ? 'Port trailing flap' : 'Starboard trailing flap';
    panel.position.copy(pivot);
    plane.add(panel);
    flaps.push({ panel, axis: end.sub(pivot).normalize(), pivot, side });
  }
  const ease = THREE.MathUtils.smoothstep;
  return (t: number) => {
    const retract = ease(t, 14.25, 16.65) * (1 - ease(t, 18.7, 21.85));
    for (let i = 0; i < gears.length; i++) {
      const gear = gears[i];
      gear.pivot.visible = retract < 0.995;
      if (i === 0) gear.pivot.rotation.z = -retract * 1.51;
      else gear.pivot.rotation.x = (i === 1 ? -1 : 1) * retract * 1.54;
      if (gear.pivot.visible)
        gear.axle.rotation.z =
          2 * Math.PI * (7 * ease(t, 2, 10) + 24 * ease(t, 10, 15) + 19 * ease(t, 24, 29) + 6 * ease(t, 29, 35));
    }
    const extension =
      ease(t, 3, 7.5) * (1 - ease(t, 15.15, 17.8)) + ease(t, 18.55, 22.6) * (1 - ease(t, 27.15, 32));
    for (const { panel, axis, pivot, side } of flaps) {
      panel.position.set(pivot.x - 0.21 * extension, pivot.y - 0.085 * extension, pivot.z);
      panel.quaternion.setFromAxisAngle(axis, side * 0.47 * extension);
    }
    const spin = 2 * Math.PI * (0.12 * t + 10 * ease(t, 1, 10) + 31 * ease(t, 8, 22) + 14 * ease(t, 22, 35));
    // Lower the blade contrast at speed so their rotation reads smoothly on a phone display.
    (fan.material as THREE.MeshPhongMaterial).color.setScalar(1 - 0.54 * ease(t, 5, 12) * (1 - ease(t, 26, 34)));
    for (const rotor of fans) rotor.rotation.x = spin;
  };
}

const planeCache = new Map<number, THREE.BufferGeometry>();

/** The airliner (see planeGeometry), one shared geometry per livery colour. */
function airframe(livery:number){
  let g = planeCache.get(livery);
  if (!g) g = planeGeometry(livery);
  planeCache.set(livery, g);
  return g;
}
export function planeMesh(livery: number): THREE.Mesh {
  const m = new THREE.Mesh(airframe(livery), enamel);
  m.scale.set(AIRLINER.lengthScale, AIRLINER.heightScale, AIRLINER.spanScale);
  m.castShadow = true;
  return m;
}

/** Where the plane's lights are, in the plane's own frame: wing tips, tail and the beacon on top. */
export const PLANE_LIGHTS = {
  port: [-3.6, 2.2, -9.05] as const,
  starboard: [-3.6, 2.2, 9.05] as const,
  tail: [-11.55, 3.3, 0] as const,
  beacon: [0.5, 3.92, 0] as const,
};

/**
 * A narrow-body airliner, nose towards +x, its passenger door on the +z side at x = 6.5 where
 * the jet bridge meets it. A round body with a pointed nose and an upswept tail cone, swept low
 * wings with winglets, two engines on pylons under them, a tail fin and tailplanes.
 */
function planeGeometry(livery: number): THREE.BufferGeometry {
  const b = new Builder();
  const WHITE = 0xfff4da;
  const GREY = 0xd3d9e0;
  const DARK = 0x253445;
  const GOLD = 0xf2b134;
  const Y = 2.4; // the body's axis
  const R = 1.5;
  const X0 = -6.5; // where the tail cone starts
  const X1 = 7.6; // where the nose starts
  const along = { rz: -Math.PI / 2 }; // a part made round the vertical axis, laid along x

  // ---- body ---------------------------------------------------------------------------------
  b.custom(new THREE.CylinderGeometry(R, R, X1 - X0, 36, 1, true), WHITE, (X0 + X1) / 2, Y, 0, along);
  const nose = new THREE.SphereGeometry(R, 40, 22);
  const np = nose.attributes.position;
  for (let i = 0; i < np.count; i++) {
    const dx = np.getX(i);
    np.setXYZ(i, dx * 1.95, np.getY(i) - 0.25 * Math.max(0, dx / R) ** 2, np.getZ(i));
  }
  nose.computeVertexNormals();
  b.custom(nose, WHITE, X1, Y, 0);
  // the tail cone, tapering and sweeping up towards the tail
  const cone = new THREE.LatheGeometry(
    [
      [0.0, -5.0],
      [0.32, -4.95],
      [0.62, -4.4],
      [0.95, -3.4],
      [1.22, -2.2],
      [1.42, -1.0],
      [R, 0],
    ].map(([r, h]) => new THREE.Vector2(r, h)),
    24,
  );
  cone.rotateZ(-Math.PI / 2); // its axis now runs along -x from the join
  cone.applyMatrix4(new THREE.Matrix4().makeShear(-0.17, 0, 0, 0, 0, 0)); // y rises as x goes back
  b.custom(cone, WHITE, X0, Y, 0);

  // livery: the belly in the airline's colour, a cheat line under the windows and a gold pinstripe
  const band = (theta: number, width: number, color: number, r: number) => {
    b.custom(
      new THREE.CylinderGeometry(r, r, X1 - X0 - 0.2, 24, 1, true, theta - width / 2, width),
      color,
      (X0 + X1) / 2 - 0.1,
      Y,
      0,
      along,
    );
  };
  band(Math.PI / 2, 1.9, livery, R + 0.008);
  for (const side of [0, Math.PI]) {
    const down = side === 0 ? 1 : -1; // towards the belly on this side
    band(side + down * 0.13, 0.1, livery, R + 0.01);
    band(side + down * 0.23, 0.04, GOLD, R + 0.01);
  }

  for (const side of [-1, 1]) aftLivery(b, side, livery);
  // cabin windows, both sides, leaving room for the doors
  const wy = 0.28;
  const wz = Math.sqrt(R * R - wy * wy);
  for (const x of cabinWindows) {
    for (const s of [-1, 1]) {
      const rx = s * -.19;
      b.box(.245,.345,.054,0xaeb6ae,x,Y+wy-.1725,s*wz,{r:.026,rx});
      b.box(.184,.27,.042,DARK,x,Y+wy-.135,s*(wz+.026),{r:.02,rx});
      b.box(.123,.033,.014,0x92bcc1,x,Y+wy+.063,s*(wz+.033),{rx});
    }
  }
  // doors: a curved panel with a dark outline, front and back, on both sides
  for (const x of [AIRLINER.doorX, -5.2]) {
    for (const s of [-1, 1]) {
      const mid = s > 0 ? 0.07 : Math.PI - 0.07;
      b.custom(
        new THREE.CylinderGeometry(R + 0.012, R + 0.012, 0.9, 10, 1, true, mid - 0.56, 1.12),
        0x9aa6b4,
        x,
        Y,
        0,
        along,
      );
      b.custom(
        new THREE.CylinderGeometry(R + 0.026, R + 0.026, 0.78, 10, 1, true, mid - 0.5, 1.0),
        GREY,
        x,
        Y,
        0,
        along,
      );
    }
  }

  // ---- wings --------------------------------------------------------------------------------
  // Low wings, swept back, a little dihedral, joined to the belly; each ends in a winglet.
  const WY = Y - 1.05; // underside of the wing root
  const lead = (z: number) => 2.0 - 0.62 * z;
  const trail = (z: number) => -2.4 - 0.29 * z;
  const SPAN = 9.0;
  const DIH = 0.07;
  for (const s of [-1, 1]) {
    for (const [start, end, chord] of [
      [0, 1.5, 1],
      [1.5, 5.95, 0.76],
      [5.95, SPAN, 1],
    ]) {
      b.custom(wingPanel(s, start, end, 0, chord), null, 0, 0, 0);
    }
    // Slender track fairings below the flap rails.
    for (const d of [2.05, 4.58])
      b.sphere(0.105, 0xacb9c2, trail(d) + 0.17, WY + d * DIH - 0.07, s * d, {
        sx: 4.5,
        sy: 0.84,
        seg: 12,
        rings: 6,
      });
    // winglet, standing at the tip
    const tipY = WY + SPAN * Math.sin(DIH);
    b.fin(
      [
        [0, 0],
        [1.4, 0],
        [1.3, 0.3],
        [0.55, 1.15],
        [0.2, 1.15],
        [0.05, 0.25],
      ],
      0.12,
      livery,
      trail(SPAN),
      tipY + 0.1,
      s * (SPAN - 0.05),
      { rx: s * 0.18 },
    );

    // engine on a pylon under the wing
    const ez = s * 3.5;
    const wingAt = WY + 3.5 * Math.sin(DIH);
    const ER = 0.56;
    const ey = wingAt - 0.34 - ER;
    // A hollow intake lip turns in to a recessed fan. The taper at the rear surrounds a separate exhaust.
    const nacelle = new THREE.LatheGeometry(
      [
        [0.32, 0],
        [0.45, 0.29],
        [0.56, 0.82],
        [0.615, 1.63],
        [0.626, 2.14],
        [0.6, 2.39],
        [0.577, 2.49],
        [0.555, 2.5],
        [0.527, 2.42],
      ].map(([r, h]) => new THREE.Vector2(r, h)),
      32,
    );
    b.custom(nacelle, livery, -0.85, ey, ez, along);
    b.custom(new THREE.CylinderGeometry(0.635, 0.631, 0.094, 32, 1, true), GOLD, 1.17, ey, ez, along);
    const throat = new THREE.LatheGeometry(
      [
        [0.527, 2.42],
        [0.505, 2.36],
        [0.455, 2.18],
        [0.397, 2.12],
      ].map(([r, h]) => new THREE.Vector2(r, h)),
      32,
    );
    b.custom(throat, 0x4a535b, -0.85, ey, ez, along);
    b.custom(new THREE.TorusGeometry(0.563, 0.039, 8, 32), 0xb3c2c9, 1.629, ey, ez, { ry: Math.PI / 2 });
    b.custom(new THREE.CylinderGeometry(0.45, 0.45, 0.04, 28), 0x222d35, 1.28, ey, ez, along);
    b.custom(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 20), 0x3c4851, -0.85, ey, ez, along);
    b.custom(new THREE.ConeGeometry(0.187, 0.47, 16), 0x89959d, -1.09, ey, ez, { rz: Math.PI / 2 });
    b.custom(new THREE.TorusGeometry(0.344, 0.034, 6, 24), 0x78868e, -0.855, ey, ez, { ry: Math.PI / 2 });
    b.box(1.7, wingAt - (ey + ER) + 0.1, 0.18, GREY, -0.1, ey + ER - 0.06, ez, { r: 0.05 }); // pylon
  }

  // the belly fairing where the wings meet the body
  b.sphere(1, WHITE, -0.3, WY + 0.12, 0, { sx: 2.7, sy: 0.5, sz: 1.22, seg: 20, rings: 10 });

  // ---- tail ---------------------------------------------------------------------------------
  const finRoot = Y + 0.55;
  b.fin(
    [
      [-6.8, 0],
      [-10.9, 0.55],
      [-11.7, 3.75],
      [-10.3, 3.75],
    ],
    0.24,
    livery,
    0,
    finRoot,
    0,
  );
  // Raised sunburst on both sides of the fin, kept inside its swept outline.
  for(const side of [-1,1]){
    b.cyl(.52,.52,.038,GOLD,-10.33,finRoot+2.28-.019,side*.142,{seg:20,rx:Math.PI/2});
    b.fin([[-10.78,2.26],[-10.4,2.38],[-10.28,2.72],[-10.18,2.39],
      [-9.91,2.28],[-10.22,2.22],[-10.34,1.88],[-10.44,2.19]],.022,WHITE,0,finRoot,side*.171);
    for(let j=0;j<3;j++){
      const v=.9+.25*j;
      b.fin([[-10.9,v],[-8.1-.28*j,v+.08],[-8.26-.28*j,v+.19],[-10.94,v+.14]],
        .027,j===1?GOLD:WHITE,0,finRoot,side*.136);
    }
  }
  b.fin(
    [
      [-6.8, 0],
      [-8.8, 0],
      [-8.8, 0.25],
      [-7.6, 0.25],
    ],
    0.36,
    livery,
    0,
    finRoot - 0.08,
    0,
  ); // dorsal fillet
  const tpY = Y + 0.35;
  for (const s of [-1, 1]) {
    const lz = (z: number) => -8.7 - 0.55 * z;
    const tz = (z: number) => -10.6 - 0.25 * z;
    b.slab(
      [
        [lz(0), 0],
        [lz(3.8), s * 3.8],
        [tz(3.8), s * 3.8],
        [tz(0), 0],
      ],
      0.16,
      GREY,
      0,
      tpY,
      0,
      { rx: -s * 0.1 },
    );
  }

  // ---- lights (lit at night by the airport) --------------------------------------------------
  b.sphere(0.1, 0xff3b30, ...PLANE_LIGHTS.port);
  b.sphere(0.1, 0x37d67a, ...PLANE_LIGHTS.starboard);
  b.sphere(0.09, 0xffffff, ...PLANE_LIGHTS.tail);
  b.box(0.22, 0.12, 0.22, 0xff3b30, PLANE_LIGHTS.beacon[0], PLANE_LIGHTS.beacon[1] - 0.06, 0, { r: 0.05 });

  // A slim aerial and the cargo door sills break up the cabin roof and lower fuselage.
  b.fin(
    [
      [0, 0],
      [0.37, 0],
      [0.08, 0.23],
      [-0.05, 0.24],
    ],
    0.052,
    0xc6ced2,
    2.1,
    3.88,
    0,
  );
  for (const s of [-1, 1])
    for (const x of [AIRLINER.doorX, -5.2]) {
      b.box(0.14, 0.048, 0.028, 0x657a89, x + 0.2, 2.47, s * 1.534, { r: 0.008 });
      b.box(0.15, 0.2, 0.026, 0x486373, x, 2.73, s * 1.488, { rx: s * -0.2, r: 0.031 });
    }
  const geo=b.geometry();
  const {position,color}=geo.attributes;
  const paint=new THREE.Color(WHITE),shadow=new THREE.Color(0x91abb6),tone=new THREE.Color();
  for(let i=0;i<position.count;i++){
    if(Math.abs(color.getY(i)-paint.g)>.001 || Math.abs(color.getZ(i)-paint.b)>.001)continue;
    tone.copy(shadow).lerp(paint,THREE.MathUtils.smoothstep(position.getY(i),1.04,3.18));
    color.setXYZ(i,tone.r,tone.g,tone.b);
  }
  return geo;
}

/** Livery follows the curve of the fuselage. The rear cargo hatch opens towards the belt, away from the bridge. */
export function fitAirliner(plane: THREE.Mesh, destination?:string) {
  plane.add(cockpit());
  const moveParts = flightSurfaces(plane);
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 92;
  const ink = canvas.getContext('2d')!;
  ink.fillStyle = '#274e68';
  ink.font = 'italic bold 69px system-ui';
  ink.textAlign = 'center';
  ink.textBaseline = 'middle';
  const paint=(destination:string)=>{
    const {name,color}=fleet[destination];
    plane.name=name;
    plane.geometry=airframe(color);
    ink.clearRect(0,0,512,92);
    ink.fillStyle='#'+color.toString(16).padStart(6,'0');
    ink.fillText(name.toUpperCase(), 213, 50, 396);
    ink.fillStyle = '#d09c4c';
    ink.beginPath();
    ink.moveTo(430, 58);
    ink.lineTo(468, 27);
    ink.lineTo(452, 58);
    ink.fill();
    tex.needsUpdate=true;
  };
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if(destination)paint(destination);
  const livery = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
  for (const side of [-1, 1]) {
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(5.45, 0.85, 1, 8), livery);
    const p = mark.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const height = 0.78 + p.getY(i);
      p.setZ(i, Math.sqrt(1.539 ** 2 - height ** 2));
    }
    mark.position.set(2.45, 3.18, 0);
    mark.rotation.y = side > 0 ? 0 : Math.PI;
    plane.add(mark);
  }
  const hatch = new THREE.Group(),
    skin = new Builder();
  hatch.position.set(AIRLINER.cargoX, AIRLINER.cargoSill + .78, AIRLINER.cargoSide + .015);
  skin.box(1.32, 0.77, 0.065, 0xd9dee0, 0, -0.77, 0, { r: 0.042 });
  skin.box(0.25, 0.035, 0.026, steel, 0.29, -0.6, 0.039);
  hatch.add(skin.mesh());
  plane.add(hatch);
  const hatchFrame = new Builder();
  hatchFrame.box(1.34, 0.77, 0.045, 0x384952, AIRLINER.cargoX, AIRLINER.cargoSill, AIRLINER.cargoSide - .016, { r: 0.035 });
  hatchFrame.box(1.33, 0.058, 0.15, yellow, AIRLINER.cargoX, AIRLINER.cargoSill, AIRLINER.cargoSide);
  const opening = hatchFrame.mesh();
  plane.add(opening);
  const warm = new Builder();
  for (const [i, x] of cabinWindows.entries()) {
    if (i % 6 === 2) continue;
    for (const side of [-1, 1])
      warm.box(0.148, 0.206, 0.033, i % 3 === 1 ? 0xffe1a7 : 0xb6d5da, x, 2.577, side * 1.507, {
        r: 0.038,
        rx: side * -0.19,
      });
  }
  const cabinMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });
  const windows = warm.mesh(cabinMaterial, false);
  plane.add(windows);
  return (phase: number, night: number, destination?:string) => {
    if(destination && plane.name!==fleet[destination].name)paint(destination);
    moveParts(phase);
    const lift = THREE.MathUtils.smoothstep(phase, 35.4, 38) * (1 - THREE.MathUtils.smoothstep(phase, 46, 49));
    hatch.rotation.x = -lift * 1.36;
    opening.visible = lift > 0.013;
    cabinMaterial.opacity = THREE.MathUtils.smoothstep(night, 0.25, 0.76) * 0.74;
    windows.visible = cabinMaterial.opacity > 0.01;
  };
}
