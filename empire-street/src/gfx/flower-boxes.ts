import { BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, Quaternion, Vector3 } from 'three';
import { Builder, shade } from './builder';

type Plant = 'geranium' | 'lavender' | 'daisy' | 'rosette';
const TAU = Math.PI * 2;
const planting: Record<Plant, { pot: number; leaves: number[] }> = {
  geranium: { pot: 0xb77757, leaves: [0x647e4b, 0x608457, 0x799660] },
  lavender: { pot: 0x637a6b, leaves: [0x859d82, 0x6d8971, 0x94a487] },
  daisy: { pot: 0xbda382, leaves: [0x668058, 0x809657, 0x758e65] },
  rosette: { pot: 0x7e7361, leaves: [0x74a093, 0x88b1a1, 0xacc0a4] },
};
const shopPlants: Record<string, Plant | undefined> = {
  burger: 'geranium', pizza: 'geranium', coffee: 'lavender', bakery: 'daisy', fashion: 'rosette',
};
const species: Plant[] = ['geranium', 'lavender', 'daisy', 'rosette'];

function mesh(positions: number[], faces: number[]) {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(positions, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

// A closed, folded leaf. The midrib catches light from either side of the street.
const leaf = mesh([
  0, 0, 0,  0.48, 0.32, -0.5,  0.46, 0.56, 0,
  0.48, 0.32, 0.5,  1, 0.44, 0,  0.47, 0.17, 0,
], [0,2,1, 1,2,4, 2,3,4, 0,3,2, 0,1,5, 1,4,5, 4,3,5, 3,0,5]);

/** A single corolla with rounded lobes and a raised, contrasting centre. */
function daisy(color: number, petals = 8) {
  const positions = [0, 0.20, 0, 0, -0.12, 0], colors: number[] = [], faces: number[] = [];
  const petal = new Color(color), pollen = new Color(0xc78c36);
  colors.push(pollen.r, pollen.g, pollen.b, petal.r * 0.72, petal.g * 0.72, petal.b * 0.72);
  for (let i = 0; i < petals; i++) {
    const a = i * TAU / petals, x = 0.26 * Math.cos(a), z = 0.26 * Math.sin(a);
    // Give the pollen its own edge so its colour does not bleed to the ends of the petals.
    positions.push(x, 0.10, z, x, 0.10, z);
    colors.push(pollen.r, pollen.g, pollen.b, petal.r, petal.g, petal.b);
  }
  const rim = positions.length / 3;
  for (let i = 0; i < petals; i++) {
    for (const [phase, radius, y] of [[0, 0.39, 0], [0.26, 0.96, 0.15], [0.68, 1, 0.18]]) {
      const a = (i + phase) * TAU / petals;
      positions.push(radius * Math.cos(a), y, radius * Math.sin(a));
      colors.push(petal.r, petal.g, petal.b);
    }
    const core = 2 + i * 2, following = 2 + ((i + 1) % petals) * 2;
    const left = core + 1, right = following + 1, start = rim + i * 3, end = rim + ((i + 1) % petals) * 3;
    faces.push(0, following, core, left, start + 1, start, left, start + 2, start + 1,
      left, right, start + 2, right, end, start + 2);
  }
  // A separate rim normal lets the upper petals catch daylight all the way to their tips.
  const underside = positions.length / 3;
  positions.push(...positions.slice(rim * 3));
  colors.push(...colors.slice(rim * 3));
  for (let i = 0; i < petals * 3; i++) faces.push(1, underside + i, underside + (i + 1) % (petals * 3));
  const g = mesh(positions, faces);
  g.setAttribute('color', new Float32BufferAttribute(colors, 3));
  return g;
}

function stem(b: Builder, x: number, z: number, dx: number, h: number, dz: number) {
  const dir = new Vector3(dx, h, dz);
  const g = new CylinderGeometry(0.008, 0.012, dir.length(), 4, 1, true);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize()));
  b.custom(g, 0x657f52, x + dx / 2, h / 2, z + dz / 2);
}

/** Low leaves shelter the blooms on sills viewed from across the street. */
function lowFoliage(b: Builder, kind: Plant, height = 1) {
  const points = [0, 0.014, 0, 0, 0.123, 0], indices: number[] = [];
  for (let j = 0; j < 15; j++) {
    const a = j * TAU / 15, lobe = j % 3, radius = lobe ? 0.151 : 0.086;
    points.push(radius * Math.cos(a), lobe ? 0.072 : 0.042, radius * Math.sin(a));
    const v = j + 2, next = 2 + (j + 1) % 15;
    indices.push(1, next, v, 0, v, next);
  }
  b.custom(mesh(points, indices), planting[kind].leaves[1], 0, 0, 0, { sy: height });
}

// Rounded lobes give even the distant flowers a coloured underside in the low street view.
function blossom(petals: number) {
  const positions = [0, 0.025, 0, 0, -0.023, 0], faces: number[] = [];
  for (let j = 0; j < petals * 2; j++) {
    const a = j * Math.PI / petals, r = j % 2 ? 0.068 : 0.045;
    positions.push(r * Math.cos(a), j % 2 ? 0.018 : 0.004, r * Math.sin(a));
    const v = j + 2, next = 2 + (j + 1) % (petals * 2);
    faces.push(0, next, v, 1, v, next);
  }
  return mesh(positions, faces);
}

function smallPlant(b: Builder, kind: Plant) {
  if (kind === 'rosette') {
    for (let i = 0; i < 7; i++) {
      b.custom(leaf.clone(), planting.rosette.leaves[i % 3], 0, 0, 0,
        { ry: i * 2.4, sx: i < 5 ? 0.145 : 0.08, sy: i < 5 ? 0.15 : 0.22, sz: 0.103 });
    }
    return;
  }
  if (kind === 'lavender') {
    for (let i = 0; i < 5; i++) {
      b.custom(leaf.clone(), planting.lavender.leaves[i % 3], 0, 0, 0, { ry: i * 2.4, sx: 0.14, sy: 0.17, sz: 0.044 });
    }
  } else lowFoliage(b, kind, 0.82);
  for (let i = 0; i < 2; i++) {
    const x = i ? 0.060 : -0.065, y = i ? 0.071 : 0.093;
    if (kind === 'lavender') {
      stem(b, x * 0.5, 0, x * 0.5, y + 0.039, i * 0.04);
      b.lathe([[0.012, 0], [0.027, 0.032], [0.02, 0.052], [0.030, 0.077], [0.017, 0.093], [0, 0.12]],
        i ? 0xa389bd : 0x9476a5, x, y + 0.035, i * 0.04, { seg: 4, rz: -x * 2 });
    } else if (kind === 'daisy' && i === 0) {
      stem(b, x * 0.5, 0, x * 0.5, y + 0.05, 0);
      b.custom(daisy(0xfff4dd, 6), null, x, y + 0.05, 0, { sx: 0.073, sy: 0.073, sz: 0.073, rx: 0.24 });
    } else {
      b.custom(blossom(kind === 'daisy' ? 6 : 5), kind === 'daisy' ? 0xf5e2ba : 0xc76862, x, y + 0.043, i * 0.037);
    }
  }
}

const clumps = new Map<string, BufferGeometry>();

function plantClump(kind: Plant, detailed: boolean) {
  const key = kind + (detailed ? '-front' : '-sill');
  const cached = clumps.get(key);
  if (cached) return cached;
  const b = new Builder();
  if (detailed) streetPlant(b, kind);
  else smallPlant(b, kind);
  const g = b.geometry();
  clumps.set(key, g);
  return g;
}

function streetPlant(b: Builder, kind: Plant) {
  const tones = planting[kind].leaves;
  const rosette = kind === 'rosette', lavender = kind === 'lavender';
  const n = rosette ? 13 : lavender ? 8 : 6;
  if (kind === 'daisy' || kind === 'geranium') lowFoliage(b, kind, 0.66);
  for (let i = 0; i < n; i++) {
    const a = i * 2.4, inner = rosette && i >= 7;
    const length = inner ? 0.103 : 0.14 + 0.032 * Math.cos(a * 2);
    const rise = inner ? 0.20 : lavender ? 0.19 : 0.158 + 0.077 * Math.sin(a);
    b.custom(leaf.clone(), tones[i % tones.length], 0, inner ? 0.036 : 0.017, 0, {
      ry: a, sx: length, sy: rise, sz: lavender ? 0.045 : rosette ? 0.095 : 0.133,
    });
  }
  if (lavender) {
    for (let i = 0; i < 3; i++) {
      const a = i * 2.40, dx = 0.075 * Math.cos(a), dz = 0.075 * Math.sin(a), h = 0.16 + i % 3 * 0.035;
      stem(b, dx * 0.35, dz * 0.35, dx, h, dz);
      // Successive whorls narrow towards the bud at the tip.
      b.lathe([[0.013, 0], [0.035, 0.026], [0.021, 0.044], [0.038, 0.068],
        [0.023, 0.083], [0.029, 0.098], [0, 0.14]], i % 2 ? 0x9972b2 : 0xa593c6,
        dx * 1.35, h - 0.008, dz * 1.35, { seg: 5, rz: -dx * 2, rx: dz * 2 });
    }
  } else if (!rosette) {
    for (let i = 0; i < (kind === 'daisy' ? 3 : 2); i++) {
      const a = i * 2.41, x = 0.091 * Math.cos(a), z = 0.088 * Math.sin(a), h = 0.154 + (i % 2) * 0.048;
      stem(b, x * 0.3, z * 0.3, x * 0.7, h, z * 0.7);
      if (kind === 'daisy') {
        const size = i === 0 ? 0.092 : 0.074;
        b.custom(daisy(i === 1 ? 0xf7e4c8 : 0xfff7e5), null, x, h, z,
          { sx: size, sy: size, sz: size, rx: 0.20 + i * 0.08, ry: a });
      } else {
        for (let j = 0; j < 3; j++) {
          const turn = j * TAU / 3 + a;
          b.custom(blossom(5), j === 1 ? 0xd9766b : 0xc45254,
            x + Math.cos(turn) * 0.039, h + (j === 1 ? 0.028 : 0.011), z + Math.sin(turn) * 0.039,
            { rx: 0.23, ry: turn });
        }
      }
    }
  }
}

/** A tapered trough, rolled lip and recessed soil are one continuous opaque surface. */
function trough(b: Builder, length: number, depth: number, color: number) {
  const positions: number[] = [], colors: number[] = [], faces: number[] = [];
  const rings = [[0.034, 0.024, 0], [0.010, 0.012, 0.139], [0, 0, 0.149], [0, 0, 0.179], [0.024, 0.022, 0.179], [0.024, 0.022, 0.151]];
  const sides = [[-1, -1], [-1, 1], [1, 1], [1, -1]];
  const bands = [color, shade(color, -0.16), color, shade(color, 0.09), shade(color, -0.22)];
  const vertex = (r: number[], side: number[], tint: Color) => {
    positions.push(side[0] * (length / 2 - r[0]), r[2], side[1] * (depth / 2 - r[1]));
    colors.push(tint.r, tint.g, tint.b);
  };
  for (let r = 0; r < rings.length - 1; r++) {
    const tint = new Color(bands[r]);
    for (let i = 0; i < 4; i++) {
      const k = positions.length / 3, next = (i + 1) % 4;
      vertex(rings[r], sides[i], tint); vertex(rings[r], sides[next], tint);
      vertex(rings[r + 1], sides[i], tint); vertex(rings[r + 1], sides[next], tint);
      faces.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
    }
  }
  const top = positions.length / 3, soil = new Color(0x594b38);
  for (const side of sides) vertex(rings[rings.length - 1], side, soil);
  faces.push(top, top + 1, top + 2, top + 2, top + 3, top);
  const g = mesh(positions, faces);
  g.setAttribute('color', new Float32BufferAttribute(colors, 3));
  b.custom(g, null, 0, 0, 0);
}

export function flowerBox(b: Builder, length: number, random: () => number, shop?: string) {
  const featured = shop === undefined ? undefined : shopPlants[shop];
  const kind = featured ?? species[Math.floor(random() * species.length)];
  const sections = Math.max(1, Math.round(length / 1.6));
  const bay = length / sections, width = bay - (sections > 1 ? 0.075 : 0);
  const depth = shop ? 0.31 : 0.235;
  const count = Math.max(1, Math.round(width / (featured ? 0.41 : 0.53)));
  const foliage = plantClump(kind, false);
  const flowering = featured ? plantClump(kind, true) : foliage;
  for (let section = 0; section < sections; section++) {
    b.push((section + 0.5) * bay - length / 2, 0, 0);
    trough(b, width, depth, planting[kind].pot);
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count - 0.5) * width + (random() - 0.5) * 0.04;
      const size = (shop ? 1.05 : 0.80) * (0.88 + random() * 0.24);
      // One mature specimen among smaller neighbours breaks up the row and limits geometry.
      const clump = i === Math.floor(count / 2) ? flowering : foliage;
      b.custom(clump.clone(), null, x, 0.149, (random() - 0.5) * depth * 0.22,
        { ry: random() * TAU, sx: size, sy: size, sz: size });
    }
    b.pop();
  }
}
