import { BufferGeometry, Color, Float32BufferAttribute } from 'three';
import { Builder, shade } from './builder';

type Ring = [x: number, y: number, z: number, radius: number];
const TAU = Math.PI * 2;

function mesh(positions: number[], indices: number[]) {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

/** Continuous, tapered wood. Each ring follows the bend rather than stepping off the previous segment. */
function limb(b: Builder, rings: Ring[], color: number, sides = 6, ringedBark = false) {
  const points: number[] = [],
    faces: number[] = [];
  for (const [x, y, z, r] of rings) {
    const start = points.length / 3;
    for (let i = 0; i < sides; i++) {
      const a = (i * TAU) / sides;
      points.push(x + r * Math.cos(a), y, z + r * Math.sin(a));
      if (!start) continue;
      const p = start + i,
        n = start + ((i + 1) % sides);
      faces.push(p - sides, p, n - sides, n - sides, p, n);
    }
  }
  const wood = mesh(points, faces);
  if (ringedBark) {
    const bark = new Color(color),
      colors: number[] = [];
    for (let i = 0; i < rings.length; i++) {
      const light = i > 1 && i % 2 === 0 ? 0.72 : 1.06;
      for (let j = 0; j < sides; j++) colors.push(bark.r * light, bark.g * light, bark.b * light);
    }
    wood.setAttribute('color', new Float32BufferAttribute(colors, 3));
  }
  b.custom(wood, ringedBark ? null : color, 0, 0, 0);
}

type Foliage = 'street' | 'park' | 'flowers';

/** Bunches of leaves grow out to the end of a branch, with light tips and darker undersides. */
function canopy(
  b: Builder,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: number,
  turn: number,
  foliage: Foliage,
) {
  const points: number[] = [],
    faces: number[] = [],
    colors: number[] = [];
  const leaf = new Color(color);
  const vertex = (px: number, py: number, pz: number, tone: Color, light: number) => {
    points.push(px, py, pz);
    colors.push(tone.r * light, tone.g * light, tone.b * light);
    return points.length / 3 - 1;
  };

  function flowers(px: number, py: number, pz: number, a: number, seed: number) {
    const rose = new Color(seed % 2 ? 0xe297a3 : 0xe5a8ac);
    const sunlit = new Color(0xf6d2c4),
      shadow = new Color(0xc08292);
    // A tapered spray of overlapping open flowers at the end of the branch.
    for (let f = 0; f < 6; f++) {
      const t = f / 5,
        angle = a + f * 2.4,
        size = 0.135 - 0.05 * t;
      const cx = px + Math.cos(a) * 0.29 * t + Math.cos(angle) * 0.095;
      const cz = pz + Math.sin(a) * 0.29 * t + Math.sin(angle) * 0.095;
      const cy = py + 0.18 * Math.sin(Math.PI * t) - 0.12 * t;
      const base = vertex(cx, cy - 0.06, cz, shadow, 1);
      const centre = vertex(cx, cy + 0.043, cz, sunlit, 1);
      for (let j = 0; j < 8; j++) {
        const u = angle + (j * TAU) / 8,
          r = size * (j % 2 ? 1 : 0.75);
        vertex(cx + Math.cos(u) * r, cy + (j % 2 ? 0.012 : 0.033), cz + Math.sin(u) * r, rose, 1);
        const v = base + 2 + j,
          n = base + 2 + ((j + 1) % 8);
        faces.push(base, v, n, centre, n, v);
      }
    }
  }

  // Lower outer lobes and a higher central lobe leave small pockets of shade between them.
  const count = foliage === 'park' ? 3 : 4;
  for (let k = 0; k < count; k++) {
    const a = turn + k * 2.38,
      centre = k === count - 1;
    const shift = centre ? 0.11 : 0.51;
    const cx = Math.cos(a) * shift,
      cz = Math.sin(a) * shift;
    const cy = centre ? 0.31 : -0.05 + 0.16 * Math.cos(a * 2);
    const radius = (foliage === 'park' ? 0.97 : 0.78) + 0.08 * Math.sin(a);
    const localTone = 0.93 + 0.09 * Math.cos(k + turn);
    const tips = leaf.clone().lerp(new Color(0xc4c962), 0.17 + 0.08 * Math.cos(a));
    if (foliage === 'flowers') {
      // Some terminal branches are in full bloom; older inner leaves remain green below.
      tips.lerp(new Color(centre ? 0xd898a4 : 0xcc8f9c), centre ? 0.8 : k % 2 ? 0.15 : 0.57);
    }
    const bottom = vertex(cx, cy - 0.73, cz, leaf, 0.74);
    const sides = 7;
    for (const [spread, level] of [
      [0.70, -0.51],
      [1, 0],
      [0.71, 0.58],
    ]) {
      for (let i = 0; i < sides; i++) {
        const u = (TAU * i) / sides + a,
          lobe = 1 + 0.12 * Math.sin(u * 3 + turn);
        const lx = cx + radius * spread * Math.cos(u) * lobe;
        const lz = cz + radius * spread * Math.sin(u) * lobe;
        const ly = cy + level + 0.1 * Math.sin(u * 2 + a);
        vertex(lx, ly, lz, level > 0 ? tips : leaf, localTone * ((level > 0 ? 1.1 : level === 0 ? 1 : 0.85) + 0.14 * Math.sin(u)));
      }
    }
    const top = vertex(cx + 0.09, cy + 0.83, cz - 0.04, tips, localTone * 1.27);
    for (let i = 0; i < sides; i++) {
      const p = bottom + 1 + i,
        n = bottom + 1 + ((i + 1) % sides);
      faces.push(bottom, p, n, p, p + sides, n, n, p + sides, n + sides, p+sides, p+2*sides, n+sides, n+sides, p+2*sides, n+2*sides, top, n+2*sides, p+2*sides);
    }
    if (foliage === 'flowers') {
      const rim = (bottom + 1 + 2*sides + ((2 * k + 1) % sides)) * 3;
      flowers(points[rim], points[rim + 1] + 0.03, points[rim + 2], a, k);
      if (centre) flowers(cx + 0.09, cy + 0.86, cz - 0.04, a + 1, k + 1);
    }
  }
  const crown = mesh(points, faces);
  crown.setAttribute('color', new Float32BufferAttribute(colors, 3));
  b.custom(crown, null, x, y, z, { sx: w, sy: h, sz: d, ry: turn });
}

const leafColors = [0x548257, 0x68935c, 0x568366, 0x71935b, 0x709354];

/** Tall fork and flattened, spreading limbs; the clear trunk keeps the pavement legible. */
export function tree(b: Builder, s = 1, seed = 0, foliage: 'street' | 'park' = 'street') {
  const turn = seed * 2.39,
    leaf = leafColors[Math.abs(Math.round(seed)) % leafColors.length];
  const spread = 1 + 0.09 * Math.cos(turn);
  b.push(0, 0, 0, turn, s);
  limb(
    b,
    [
      [0, 0, 0, 0.21],
      [-0.05, 0.21, 0, 0.16],
      [0.06, 1.23, 0.04, 0.12],
      [0.33, 1.85, 0.09, 0.085],
      [0.89, 2.44, 0.19, 0.04],
    ],
    0x795f49,
  );
  limb(
    b,
    [
      [0.07, 1.22, 0.04, 0.105],
      [-0.26, 1.77, -0.06, 0.08],
      [-0.86, 2.0, -0.09, 0.036],
    ],
    0x79614c,
  );
  limb(
    b,
    [
      [0.28, 1.72, 0.08, 0.074],
      [0.18, 2.29, -0.37, 0.058],
      [0.05, 2.56, -0.51, 0.025],
    ],
    0x826b4d,
    5,
  );
  canopy(b, -0.81, 2.07, -0.12, 0.75 * spread, 0.42, 0.67, shade(leaf, -0.14), turn + 0.9, foliage);
  canopy(b, 0.84, 2.49, 0.21, 0.81 * spread, 0.61, 0.65, leaf, turn + 1.9, foliage);
  canopy(b, 0.06, 2.59, -0.4, 0.94, 0.74 + 0.17 * Math.sin(turn), 0.76, shade(leaf, 0.055), turn + 0.2, foliage);
  if (foliage === 'street') canopy(b, -0.24, 3.03 + 0.23 * Math.cos(turn), -0.23, 0.75, 0.58, 0.65, leaf, turn + 2.7, foliage);
  b.pop();
}

/** Short flowering tree with several cinnamon-coloured stems and sprays on the tips. */
export function floweringTree(b: Builder, s = 1, seed = 0) {
  const turn = seed * 2.39;
  b.push(0, 0, 0, turn, s);
  limb(
    b,
    [
      [0, 0, 0, 0.14],
      [0.07, 0.64, 0, 0.1],
      [0.3, 1.25, 0.08, 0.075],
      [0.58, 1.72, 0.12, 0.035],
    ],
    0xa2795e,
  );
  limb(
    b,
    [
      [-0.04, 0.02, 0.04, 0.082],
      [-0.19, 0.8, 0.12, 0.067],
      [-0.51, 1.46, 0.22, 0.042],
    ],
    0x926e57,
  );
  limb(
    b,
    [
      [0.11, 0.77, 0, 0.07],
      [0.02, 1.36, -0.18, 0.052],
      [-0.05, 1.91, -0.33, 0.026],
    ],
    0xb28a69,
    5,
  );
  for (const [x, y, z, w, color] of [
    [-0.53, 1.64, 0.22, 0.6, 0x628a61],
    [0.7, 1.91, 0.09, 0.67, 0x72915e],
    [-0.06, 2.13, -0.39, 0.69, 0x709860],
  ]) {
    canopy(b, x, y, z, w, 0.43, w * 0.82, color, turn + x, 'flowers');
  }
  b.pop();
}

/** A continuous folded frond. Its serrated outline suggests groups of leaflets at phone scale. */
function frond(b: Builder, length: number, rise: number, drop: number, width: number, color: number) {
  const points: number[] = [],
    faces: number[] = [],
    colors: number[] = [];
  const leaf = new Color(color),
    rib = leaf.clone().lerp(new Color(0xc4ac63), 0.32);
  const height = (t: number) => rise * (2 * t - t * t) - drop * t * t;
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const spread = (1 - t) ** 0.52 * Math.sin(Math.PI * (0.14 + 0.79 * t)) ** 0.64;
    const lobe = (i % 2 ? 1 : 0.56) * width * spread + 0.004;
    const swept = Math.min(1.04, t + lobe * (i % 2 ? 0.68 : 0.28));
    const y = height(swept) - lobe * 0.35,
      x = length * swept;
    const p = points.length / 3;
    points.push(length * t, height(t) + 0.05 * (1 - t), 0, x, y, -lobe, x + 0.019 * spread, y - 0.035 * spread, lobe);
    const light = i % 2 ? 1.1 : 0.83;
    colors.push(
      rib.r,
      rib.g,
      rib.b,
      leaf.r * light,
      leaf.g * light,
      leaf.b * light,
      leaf.r * light * 0.79,
      leaf.g * light * 0.86,
      leaf.b * light * 0.83,
    );
    if (i === 0) continue;
    // Both faces of the folded blade stay visible where the tips turn steeply down.
    faces.push(
      p - 3,
      p,
      p - 2,
      p - 2,
      p,
      p + 1,
      p - 3,
      p - 1,
      p,
      p - 1,
      p + 2,
      p,
      p - 2,
      p + 1,
      p - 1,
      p - 1,
      p + 1,
      p + 2,
    );
  }
  const leafMesh = mesh(points, faces);
  leafMesh.setAttribute('color', new Float32BufferAttribute(colors, 3));
  b.custom(leafMesh, null, 0, 0, 0);
}

export function palm(b: Builder, s = 1, lean = 0) {
  b.push(0, 0, 0, lean * 2.1, s);
  const crownX = 0.21 + lean * 0.54,
    top = 3.03;
  const rings: Ring[] = [
    [0, 0, 0, 0.19],
    [0, 0.18, 0, 0.145],
  ];
  // The old leaf bases leave shallow ridges around a single curved trunk.
  for (let i = 1; i <= 7; i++) {
    const t = i / 8,
      x = crownX * t * t,
      r = 0.14 - 0.046 * t;
    rings.push([x, top * t, 0, r + 0.019], [x, top * t + 0.052, 0, r]);
  }
  rings.push([crownX, top, 0, 0.1]);
  limb(b, rings, 0xb18f69, 7, true);
  b.push(crownX, top - 0.03, 0);
  b.sphere(0.18, 0x88724d, 0, 0.01, 0, { sy: 1.33, seg: 6, rings: 3 });
  for (let i = 0; i < 9; i++) {
    const upright = i >= 6,
      a = (i * TAU) / (upright ? 3 : 6) + (upright ? 0.57 : 0) + 0.12 * Math.sin(i + lean);
    b.push(0, upright ? 0.08 : 0, 0, a);
    frond(
      b,
      (upright ? 0.99 : 1.52) + 0.12 * Math.sin(i * 2.1 + lean),
      upright ? 1.01 : 0.78,
      upright ? 0.51 : 1.24,
      upright ? 0.21 : 0.3,
      upright ? 0x7ca05b : i % 2 ? 0x447e5b : 0x53936a,
    );
    b.pop();
  }
  b.pop();
  b.pop();
}
