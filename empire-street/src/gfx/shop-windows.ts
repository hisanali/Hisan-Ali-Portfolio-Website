import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, MeshLambertMaterial } from 'three';
import { Builder, shade } from './builder';
import type { StorefrontPalette } from './storefront-walls';

export const WINDOW_SILL = 0.64;
export const WINDOW_HEAD = 1.65;
const H = WINDOW_HEAD - WINDOW_SILL;
type Finish = StorefrontPalette['finish'] | 'simple';

export const windowGlass = new MeshLambertMaterial({
  vertexColors: true,
  transparent: true,
  opacity: 0.4,
  depthWrite: false,
  side: DoubleSide,
  forceSinglePass: true,
});

// Glass picks up more sky at an oblique angle, especially in the overhead street view.
windowGlass.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <normal_fragment_begin>',
    `
    #include <normal_fragment_begin>
    float grazing = 1.0 - abs(dot(normal, normalize(vViewPosition)));
    diffuseColor.a += 0.16 * grazing * grazing;`,
  );
};

export function windowWidth(finish: Finish) {
  return finish === 'fluted' ? 2.22 : finish === 'simple' ? 1.65 : 1.88;
}

const archHeight = (x: number, width: number) => H - 0.084 - 0.247 * ((2 * x) / width) ** 2;

/** A soft strip of sky in the glazing. The tint and reflection share a single sheet. */
function pane(width: number, arch: boolean) {
  const positions: number[] = [],
    colors: number[] = [],
    faces: number[] = [];
  const bottom = new Color(),
    top = new Color(),
    sky = new Color(0xf4fbfa);
  const divisions = 12;
  for (let i = 0; i <= divisions; i++) {
    const u = i / divisions;
    const x = (u - 0.5) * width;
    const upperX = x + 0.28 * Math.sin(Math.PI * u);
    const reflection = Math.max(0, 1 - Math.abs(u - 0.34) / 0.15);
    bottom.setHex(0x8eafb1).lerp(sky, reflection * 0.85);
    top.setHex(0xacc6cd).lerp(sky, reflection);
    positions.push(x, 0.009, 0, upperX, arch ? archHeight(upperX, width) : H - 0.009, 0);
    colors.push(bottom.r, bottom.g, bottom.b, 0.42 + 0.35 * reflection, top.r, top.g, top.b, 0.69 + 0.3 * reflection);
    if (i) {
      const v = i * 2;
      faces.push(v - 2, v, v - 1, v - 1, v, v + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(positions, 3));
  g.setAttribute('color', new Float32BufferAttribute(colors, 4));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

function archHead(b: Builder, width: number, thickness: number, stone: number, wood: number, brick: number) {
  const joints = 7,
    step = width / joints;
  const edge: [number, number][] = [];
  for (let i = 0; i <= joints; i++) {
    const x = -width / 2 + i * step;
    edge.push([x, archHeight(x, width)]);
  }
  b.fin([...edge, [width / 2, H + 0.015], [-width / 2, H + 0.015]], thickness + 0.034, shade(brick, -0.07), 0, 0, 0);
  for (let i = 0; i < joints; i++) {
    const l = edge[i][0] + 0.008,
      r = edge[i + 1][0] - 0.008;
    const yl = archHeight(l, width),
      yr = archHeight(r, width);
    const keystone = i === 3;
    const rise = keystone ? 0.118 : 0.081;
    b.fin(
      [
        [l, yl],
        [r, yr],
        [r + 0.006, yr + rise],
        [l - 0.006, yl + rise],
      ],
      thickness + (keystone ? 0.099 : 0.074),
      keystone ? shade(stone, 0.1) : stone,
      0,
      0,
      0,
    );
  }
  const spring = archHeight(width / 2, width);
  b.box(width - 0.06, 0.038, 0.084, wood, 0, spring - 0.028, 0.019);
  // A pair of glazing bars divides the shallow fanlight.
  for (const side of [-1, 1]) {
    const x = side * width * 0.245,
      dy = archHeight(x, width) - spring;
    b.box(Math.hypot(x, dy), 0.029, 0.055, wood, x / 2, spring + dy / 2 - 0.014, 0.015, { rz: Math.atan(dy / x) });
  }
}

/** Short pleated linen curtains leave the upper sash clear. */
function cafeCurtains(b: Builder, width: number) {
  const rail = 0.405;
  const lightFold = new Color(0xf1e8cb),
    darkFold = new Color(0xe1d2ad),
    stripe = new Color(0xa9ada0);
  b.box(width - 0.08, 0.026, 0.026, 0xae8a50, 0, rail, -0.073);
  for (const side of [-1, 1]) {
    const positions: number[] = [],
      faces: number[] = [],
      colors: number[] = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8,
        fold = i % 2,
        x = side * (0.08 + u * (width / 2 - 0.146));
      const hem = 0.077 + fold * 0.012 + 0.023 * (1 - u);
      const depth = -0.078 - fold * 0.036;
      const tint = fold ? lightFold : darkFold;
      positions.push(x, hem, depth - 0.018, x, hem + 0.033, depth - 0.013, x, rail - 0.012, depth);
      colors.push(stripe.r, stripe.g, stripe.b, tint.r, tint.g, tint.b, tint.r, tint.g, tint.b);
      if (i)
        for (let j = 0; j < 2; j++) {
          const v = i * 3 + j;
          // Keep one continuous normal on each face of the folded cloth.
          faces.push(v - 3, v, v - 2, v - 2, v, v + 1);
        }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(positions, 3));
    g.setAttribute('color', new Float32BufferAttribute(colors, 3));
    const forward = side === 1 ? faces : faces.slice().reverse();
    g.setIndex(forward);
    g.computeVertexNormals();
    const back = g.clone();
    back.setIndex(forward.slice().reverse());
    back.computeVertexNormals();
    b.custom(g, null, 0, 0, 0);
    b.custom(back, null, 0, 0, -0.007);
  }
}

export function dressForm(b: Builder) {
  const x = -0.33,
    z = -0.115;
  b.box(0.58, 0.025, 0.22, 0xc8b596, x, 0.027, z);
  b.box(0.3, 0.032, 0.16, 0x654f35, x, 0.052, z);
  b.cyl(0.021, 0.024, 0.128, 0xac8d58, x, 0.084, z, { seg: 8 });
  b.lathe(
    [
      [0.119, 0],
      [0.154, 0.075],
      [0.109, 0.164],
      [0.125, 0.237],
      [0.16, 0.3],
      [0.163, 0.346],
      [0.085, 0.382],
      [0.047, 0.41],
    ],
    0xdbc29c,
    x,
    0.203,
    z,
    { seg: 12, sx: 1.35, sz: 0.58 },
  );
  b.lathe(
    [
      [0.047, 0],
      [0.053, 0.035],
      [0.06, 0.041],
      [0.058, 0.056],
      [0, 0.058],
    ],
    0xa0834e,
    x,
    0.607,
    z,
    { seg: 10 },
  );
  // A scarf hangs forward from the neck of the linen form.
  b.lathe(
    [
      [0.084, 0],
      [0.093, 0.021],
      [0.071, 0.044],
    ],
    0x4b7387,
    x,
    0.575,
    z,
    { seg: 10, sx: 1.24, sz: 0.84 },
  );
  b.fin(
    [
      [-0.091, 0.566],
      [-0.035, 0.581],
      [0.03, 0.51],
      [0.091, 0.459],
      [0.09, 0.382],
      [0.041, 0.401],
      [0.018, 0.475],
    ],
    0.02,
    0x537a8b,
    x,
    0,
    z + 0.094,
  );
  b.lathe(
    [
      [0.114, 0],
      [0.114, 0.021],
    ],
    0x896c49,
    x,
    0.366,
    z,
    { seg: 12, sx: 1.36, sz: 0.62 },
  );
}

/** Origin at sill level. The outward face of the shop is local +z. */
export function glazedWindow(
  b: Builder,
  glass: Builder,
  width: number,
  thickness: number,
  frame: number,
  finish?: StorefrontPalette,
  display = false,
) {
  const style = finish?.finish ?? 'simple';
  const sill = finish?.cap ?? shade(frame, 0.2);
  const sash = style === 'brick' ? 0x805a3d : style === 'fluted' ? 0xaf925d : frame;
  const casing = style === 'brick' ? sill : style === 'enamel' ? 0xb7bbb4 : style === 'fluted' ? 0x6b5843 : frame;
  const rail = 0.072;
  for (const side of [-1, 1]) b.box(rail, H + 0.012, thickness + 0.065, casing, side * (width / 2 - 0.006), -0.006, 0);
  b.box(width + 0.19, 0.075, thickness + 0.17, sill, 0, -0.047, 0.012);
  b.box(width + 0.095, 0.032, thickness + 0.061, shade(sill, -0.23), 0, -0.078, 0.009);
  b.box(width - rail, 0.036, 0.094, sash, 0, 0.027, 0.018);
  if (finish?.finish === 'brick') {
    archHead(b, width, thickness, sill, sash, finish.field);
  } else {
    b.box(width + 0.11, 0.072, thickness + 0.086, casing, 0, H - 0.034, 0);
    b.box(width - rail, 0.03, 0.095, sash, 0, H - 0.064, 0.018);
    if (style === 'joinery') {
      b.box(width - rail, 0.049, 0.094, sash, 0, 0.716, 0.024);
      for (const side of [-1, 1]) b.box(0.041, 0.185, 0.078, sash, (side * width) / 6, 0.765, 0.019);
      cafeCurtains(b, width);
    } else if (style === 'enamel') {
      b.box(0.062, H - 0.136, 0.082, casing, 0, 0.063, 0.016);
      for (const side of [-1, 1]) {
        b.box(0.028, 0.121, 0.041, 0x5a6561, side * 0.085, 0.319, 0.053);
        b.box(0.019, 0.102, 0.021, sill, side * 0.085, 0.329, 0.081);
      }
    } else if (style === 'fluted') {
      for (const side of [-1, 1]) b.box(0.029, H - 0.13, 0.095, sash, side * (width / 2 - 0.054), 0.064, 0.018);
      if (display) dressForm(b);
    } else {
      b.box(width - rail, 0.046, 0.075, sash, 0, H * 0.73, 0.011);
      b.box(0.046, H * 0.73 - 0.064, 0.072, sash, -width * 0.13, 0.063, 0.01);
    }
  }
  glass.custom(pane(width - 0.04, style === 'brick'), null, 0, 0, 0);
}
