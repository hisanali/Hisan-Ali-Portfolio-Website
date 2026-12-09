import { BufferGeometry, Color, Float32BufferAttribute, LatheGeometry, Vector2, Vector3 } from 'three';
import { Builder } from './builder';

type Point = [number, number, number];
type Style = 'city' | 'courier' | 'road';
const styles: Style[] = ['city', 'courier', 'road'];
const paint = { city: 0x47847c, courier: 0xac5841, road: 0x47779d };
const alloy = 0xa9b0aa;
const tyre = 0x303539;
const leather = 0x75533e;
const TAU = 2 * Math.PI;

/** A continuous round tube follows the bends, with no seams at its elbows. */
function tube(b: Builder, points: Point[], radius: number, color: number, sides = 6) {
  const positions: number[] = [], normals: number[] = [], faces: number[] = [];
  const path = points.map(p => new Vector3(...p));
  const first = path[1].clone().sub(path[0]).normalize();
  const normal = Math.abs(first.z) < 0.85 ? new Vector3(0, 0, 1) : new Vector3(0, 1, 0);
  const tangent = new Vector3(), across = new Vector3(), radial = new Vector3();
  for (let i = 0; i < path.length; i++) {
    tangent.subVectors(path[Math.min(i + 1, path.length - 1)], path[Math.max(0, i - 1)]).normalize();
    normal.addScaledVector(tangent, -normal.dot(tangent)).normalize();
    across.crossVectors(tangent, normal);
    for (let j = 0; j < sides; j++) {
      const angle = TAU * j / sides;
      radial.copy(normal).multiplyScalar(Math.cos(angle)).addScaledVector(across, Math.sin(angle));
      positions.push(path[i].x + radius * radial.x, path[i].y + radius * radial.y, path[i].z + radius * radial.z);
      normals.push(radial.x, radial.y, radial.z);
      if (i === path.length - 1) continue;
      const v = i * sides + j, next = i * sides + (j + 1) % sides;
      faces.push(v, next, v + sides, next, next + sides, v + sides);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new Float32BufferAttribute(normals, 3));
  g.setIndex(faces);
  b.custom(g, color, 0, 0, 0);
}

function wheel(b: Builder, x: number, r: number, slim: boolean) {
  const w = slim ? 0.019 : 0.027, wall = slim ? 0x454b4a : 0xbf9b70;
  // The rim, sidewalls and tread share their edges; the spokes meet the inner lip.
  const profile: [number, number, number][] = [
    [r - 0.048, -0.011, alloy], [r - 0.034, -w * 0.78, alloy], [r - 0.029, -w, wall],
    [r - 0.016, -w, wall], [r - 0.007, -w * 0.89, tyre], [r, 0, tyre],
    [r - 0.007, w * 0.89, tyre], [r - 0.016, w, wall], [r - 0.029, w, wall],
    [r - 0.034, w * 0.78, alloy], [r - 0.048, 0.011, alloy], [r - 0.048, -0.011, alloy],
  ];
  const ring = new LatheGeometry(profile.map(([rad, axial]) => new Vector2(rad, axial)), 20);
  const tones = profile.map(([, , c]) => new Color(c)), colors: number[] = [];
  for (let i = 0; i < ring.getAttribute('position').count; i++) {
    const c = tones[i % tones.length];
    colors.push(c.r, c.g, c.b);
  }
  ring.setAttribute('color', new Float32BufferAttribute(colors, 3));
  b.custom(ring, null, x, r, 0, { rx: Math.PI / 2 });
  tube(b, [[x, r, -0.052], [x, r, 0.052]], 0.029, 0x727d7a, 8);
  for (let i = 0; i < 10; i++) {
    const angle = TAU * i / 10 + 0.16, side = i % 2 ? 1 : -1;
    const inner = angle + side * 0.95, rim = r - 0.044;
    tube(b, [[x + 0.024 * Math.cos(inner), r + 0.024 * Math.sin(inner), side * 0.029],
      [x + rim * Math.cos(angle), r + rim * Math.sin(angle), side * 0.006]], 0.007, 0x939d99, 4);
  }
}

/** A pressed mudguard arches over the tyre, with a rolled edge on each side. */
function mudguard(b: Builder, axle: number, r: number, front: boolean, color: number) {
  const positions: number[] = [], indices: number[] = [];
  const start = Math.PI * (front ? 0.18 : 0.13), end = Math.PI * (front ? 0.94 : 1.065);
  const crossSection = [[0.019, -0.031], [0.029, -0.025], [0.033, 0], [0.029, 0.025], [0.019, 0.031]];
  for (let i = 0; i <= 14; i++) {
    const a = start + (end - start) * i / 14;
    for (const [offset, z] of crossSection) positions.push(axle + (r + offset) * Math.cos(a), r + (r + offset) * Math.sin(a), z);
    if (i === 14) continue;
    for (let j = 0; j < crossSection.length - 1; j++) {
      const v = i * crossSection.length + j, next = v + crossSection.length;
      indices.push(v, next, v + 1, v + 1, next, next + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(positions, 3));
  g.setIndex(indices); g.computeVertexNormals();
  b.custom(g, color, 0, 0, 0);
  for (const side of [-1, 1]) {
    const a = front ? 0.84 * Math.PI : 0.93 * Math.PI;
    tube(b, [[axle, r, side * 0.048], [axle + (r + 0.025) * Math.cos(a), r + (r + 0.025) * Math.sin(a), side * 0.028]], 0.008, alloy, 4);
  }
}

function handlebars(b: Builder, road: boolean) {
  const y = road ? 0.878 : 0.953, x = road ? 0.46 : 0.366;
  tube(b, [[0.356, 0.81, 0], [0.337, y - 0.046, 0], [x, y, 0]], 0.021, alloy);
  tube(b, [[x, y, -0.145], [x, y, 0.145]], 0.018, alloy);
  for (const side of [-1, 1]) {
    if (road) {
      tube(b, [[x, y, side * 0.139], [x + 0.057, y, side * 0.178], [x + 0.089, y - 0.038, side * 0.186],
        [x + 0.084, y - 0.092, side * 0.186], [x + 0.047, y - 0.116, side * 0.186],
        [x - 0.012, y - 0.115, side * 0.186]], 0.022, 0x344147);
    } else {
      tube(b, [[x, y, side * 0.14], [x - 0.026, y + 0.018, side * 0.17], [x - 0.096, y + 0.029, side * 0.20]], 0.021, leather);
    }
  }
}

function basket(b: Builder) {
  const base = 0.737;
  b.box(0.246, 0.022, 0.206, 0x9b7755, 0.615, base, 0);
  for (const side of [-1, 1]) {
    tube(b, [[0.52, 0.314, side * 0.043], [0.66, base, side * 0.085]], 0.012, alloy);
    tube(b, [[0.37, 0.84, side * 0.03], [0.48, 0.836, side * 0.094]], 0.014, alloy);
    for (const t of [0, 0.5, 1]) {
      tube(b, [[0.495 + t * 0.24, base, side * 0.099], [0.46 + t * 0.321, 0.937, side * 0.144]], 0.012, 0xaa8054, 5);
    }
  }
  for (const h of [0.31, 0.64, 1]) {
    const left = 0.493 - 0.033 * h, right = 0.736 + 0.045 * h, z = 0.103 + 0.041 * h, y = base + 0.2 * h;
    tube(b, [[left, y, -z + 0.019], [left + 0.018, y, -z], [right - 0.017, y, -z],
      [right, y, -z + 0.018], [right, y, z - 0.018], [right - 0.018, y, z],
      [left + 0.018, y, z], [left, y, z - 0.018], [left, y, -z + 0.019]], h === 1 ? 0.017 : 0.011, 0xbf9563, 5);
  }
}

function pannier(b: Builder) {
  for (const side of [-1, 1]) {
    const z = side * 0.074;
    tube(b, [[-0.48, 0.313, side * 0.05], [-0.704, 0.667, z], [-0.349, 0.667, z], [-0.212, 0.711, side * 0.024]], 0.014, alloy);
  }
  b.box(0.37, 0.024, 0.158, 0x5e6766, -0.523, 0.655, 0);
  // The outer bag hangs from the carrier, clear of the rim and pedals.
  b.fin([[-0.693, 0.625], [-0.383, 0.625], [-0.393, 0.475], [-0.446, 0.37], [-0.655, 0.386]], 0.116, 0x9c7547, 0, 0, 0.143);
  b.fin([[-0.709, 0.655], [-0.378, 0.655], [-0.397, 0.573], [-0.438, 0.55], [-0.679, 0.559]], 0.135, 0xb9945d, 0, 0, 0.146);
  for (const x of [-0.62, -0.445]) {
    b.box(0.027, 0.113, 0.013, leather, x, 0.534, 0.217);
    b.box(0.036, 0.023, 0.016, alloy, x, 0.557, 0.225);
  }
}

function bicycle(style: Style) {
  const b = new Builder(), color = paint[style], road = style === 'road', r = 0.312;
  const rear = -0.50, front = 0.53;
  wheel(b, rear, r, road); wheel(b, front, r, road);
  const crank: Point = [-0.044, 0.328, 0], seat: Point = [-0.201, 0.742, 0];
  const neck: Point = [0.357, 0.823, 0], fork: Point = [0.41, 0.665, 0];
  tube(b, [crank, seat], 0.027, color);
  tube(b, [crank, fork], road ? 0.027 : 0.034, color);
  tube(b, [fork, neck], 0.032, color);
  if (style === 'city') {
    tube(b, [[-0.110, 0.487, 0], [0.077, 0.463, 0], [0.153, 0.492, 0], [0.369, 0.789, 0]], 0.025, color);
  } else tube(b, [seat, [0.367, 0.795, 0]], 0.025, color);
  for (const side of [-1, 1]) {
    const axle: Point = [rear, r, side * 0.048];
    tube(b, [crank, axle, seat], 0.017, color);
    tube(b, [fork, [0.447, 0.491, side * 0.046], [front, r, side * 0.046]], 0.021, color);
  }
  tube(b, [seat, [-0.241, 0.873, 0]], 0.018, alloy);
  b.slab([[-0.108, -0.060], [-0.080, -0.075], [0.009, -0.054], [0.128, -0.017],
    [0.13, 0.016], [0.009, 0.054], [-0.080, 0.075], [-0.108, 0.06]], 0.037, road ? 0x424447 : leather, -0.235, 0.859, 0);
  tube(b, [[crank[0], crank[1], -0.078], [crank[0], crank[1], 0.078]], 0.025, 0x67716e);
  b.cyl(0.037, 0.037, 0.018, 0x697370, rear, r - 0.009, 0.055, { rx: Math.PI / 2, seg: 10 });
  for (let i = 0; i < 4; i++) {
    const a = 0.48 + i * Math.PI / 2;
    tube(b, [[crank[0], crank[1], 0.062], [crank[0] + 0.068 * Math.cos(a), crank[1] + 0.068 * Math.sin(a), 0.062]], 0.009, alloy, 4);
  }
  b.torus(0.072, 0.014, alloy, crank[0], crank[1], 0.062, { seg: 12, rings: 4 });
  tube(b, [[rear, r + 0.035, 0.053], [crank[0], crank[1] + 0.074, 0.059]], 0.009, 0x545d5b, 4);
  tube(b, [[rear, r - 0.035, 0.053], [crank[0], crank[1] - 0.074, 0.059]], 0.009, 0x545d5b, 4);
  for (const side of [-1, 1]) {
    tube(b, [[crank[0], crank[1], side * 0.072], [crank[0] + side * 0.055, crank[1] - side * 0.107, side * 0.084]], 0.013, alloy);
    b.box(0.081, 0.024, 0.077, 0x434747, crank[0] + side * 0.055, crank[1] - side * 0.107 - 0.012, side * 0.102);
  }
  handlebars(b, road);
  tube(b, [[road ? 0.49 : 0.33, road ? 0.87 : 0.96, 0.145], [0.53, 0.845, 0.112],
    [0.546, 0.777, 0.078], [0.425, 0.672, 0.033]], 0.007, 0x414c4d, 4);
  if (!road) {
    const enamel = style === 'city' ? 0xc9bca4 : 0x64726c;
    mudguard(b, rear, r, false, enamel);
    mudguard(b, front, r, true, enamel);
  }
  if (style === 'city') basket(b);
  if (style === 'courier') pannier(b);
  return b.geometry();
}

const bicycles = new Map<Style, BufferGeometry>();

/** Park along the kerb. The two tyres carry the bike and its frame leans into the stand. */
export function bikeRack(b: Builder, streetX: number) {
  const style = styles[Math.floor(Math.abs(streetX) / 40) % styles.length];
  let bike = bicycles.get(style);
  if (!bike) { bike = bicycle(style); bicycles.set(style, bike); }
  const z = -0.089;
  for (const x of [-0.367, 0.28]) b.cyl(0.069, 0.076, 0.026, 0x5f6a66, x, 0, z, { seg: 8 });
  tube(b, [[-0.367, 0.014, z], [-0.367, 0.511, z], [-0.351, 0.558, z], [-0.313, 0.590, z],
    [-0.274, 0.599, z], [0.187, 0.599, z], [0.226, 0.590, z], [0.264, 0.558, z],
    [0.28, 0.511, z], [0.28, 0.014, z]], 0.026, 0x495953, 8);
  b.custom(bike.clone(), null, 0, 0, 0.026, { rx: -0.105 });
  // Lock the rear stay to the upright. The barrel closes the U behind the stand.
  tube(b, [[-0.425, 0.523, -0.162], [-0.425, 0.513, 0.052], [-0.409, 0.51, 0.074],
    [-0.323, 0.51, 0.074], [-0.301, 0.513, 0.052], [-0.301, 0.523, -0.162]], 0.012, 0x404a47, 5);
  tube(b, [[-0.442, 0.523, -0.161], [-0.285, 0.523, -0.161]], 0.022, 0xc49a57);
}
