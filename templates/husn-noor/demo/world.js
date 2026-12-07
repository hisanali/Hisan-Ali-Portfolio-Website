// Husn Al Noor: the world outside the gallery. The gravel plain, the falaj and the palm groves, the fort's walls,
// towers and great gate, the courtyard, the town and the mountains. z+ is south (the approach), x+ is east.
import { THREE, clamp, lerp, sm, rng, noise2, ctex, pix, glow, glowTex, rbox, lathe, tube, merge, Batch, Geo, shell, angleList, discShape, worldMat } from '/templates/husn-noor/demo/kit.js';
import { plaster, gravel, teak, doorLeaf, tympanum, frond, bark } from '/templates/husn-noor/demo/tex.js';
import { SUN } from '/templates/husn-noor/demo/sky.js';

export const PLAN = {
  BC: [-20, -20], rOut: (y) => 8.2 - 0.065 * y, rIn: 6.0, rTop: 6.95, floor: 4.6, ceil: 9.4, deck: 10.0, top: 10.95,
  door: { a: (70 * Math.PI) / 180, w: 0.076, y0: 4.68, y1: 6.95 },
  wins: [120, 150, 180].map((d) => (d * Math.PI) / 180), winY: [6.5, 7.6], winW: 0.034,
  stair: { x: -15.8, z0: -17.0, z1: -23.0, w: 1.2 },
  hatch: [3.05, -3.2, 4.95, 0.1],
  cases: [190, 220, 250, 280, 310].map((d) => (d * Math.PI) / 180), caseR: 3.35,
  tower: (y) => 4.7 - 0.05 * y, towers: [[20, 20], [-20, 20], [20, -20]],
  gate: { hw: 5, z0: 17.4, z1: 21.6, top: 10.4, ow: 1.8, rect: 4.62, apex: 6.6, door: 20.3 },
  well: [5, -2], palm: [-6.5, 5.5],
};

/* ---------- materials ---------- */
export function materials({ phone }) {
  const pl = plaster(), plIn = plaster([226, 206, 172], 'in');
  const ao = (floor) => `
  float aoY = smoothstep(${floor.toFixed(2)}, ${floor.toFixed(2)} + 1.5, vWP.y);
  diffuseColor.rgb *= mix(vec3(.62,.55,.48), vec3(1.0), aoY);`;
  const M = {
    plaster: worldMat({ map: pl.map, bumpMap: pl.bump, bumpScale: 2.2, roughness: 0.93, color: 0xffffff }, { key: 'plE', color: ao(0) }),
    plasterIn: worldMat({ map: plIn.map, bumpMap: plIn.bump, bumpScale: 1.6, roughness: 0.9, color: 0xffffff }, {
      key: 'plI', color: `
  float fl = vWP.y > 4.0 ? 4.6 : 0.0;
  float aoY = smoothstep(fl, fl + 1.1, vWP.y) * (1.0 - 0.35 * smoothstep(8.4, 9.4, vWP.y));
  diffuseColor.rgb *= mix(vec3(.58,.5,.42), vec3(1.0), aoY);`,
    }),
    teak: new THREE.MeshStandardMaterial({ map: teak(), color: 0xffffff, roughness: 0.72 }),
    darkWood: new THREE.MeshStandardMaterial({ map: teak(), color: 0x8a7a70, roughness: 0.78 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xc99a48, metalness: 1, roughness: 0.3 }),
    iron: new THREE.MeshStandardMaterial({ color: 0x2b2622, metalness: 0.7, roughness: 0.5 }),
    void: new THREE.MeshStandardMaterial({ color: 0x1a120c, roughness: 1 }),
    water: new THREE.MeshStandardMaterial({ color: 0x0e2a2a, roughness: 0.05, metalness: 0.1, envMapIntensity: 1.6 }),
    stone: new THREE.MeshStandardMaterial({ color: 0x9c8466, roughness: 0.95 }),
    rope: new THREE.MeshStandardMaterial({ color: 0x9a7a52, roughness: 1 }),
    clay: new THREE.MeshStandardMaterial({ color: 0xa65a35, roughness: 0.85 }),
    glassLit: new THREE.MeshStandardMaterial({ color: 0x2a1a0a, emissive: 0xffa040, emissiveIntensity: 0, roughness: 0.4 }),
  };
  // the burj merlons: the same plaster at close range, with a darker foot, rain streaks from the point and a few
  // places where the lime skin has gone and the red sarooj shows through
  const fineMap = pl.map.clone(), fineBump = pl.bump.clone();
  [fineMap, fineBump].forEach((t) => { t.repeat.set(1.15, 1.15); t.needsUpdate = true; });
  M.merlon = worldMat({ map: fineMap, bumpMap: fineBump, bumpScale: 3.2, roughness: 0.95, color: 0xffffff }, {
    key: 'merlon',
    color: `
  float foot = smoothstep(10.9, 11.3, vWP.y);
  diffuseColor.rgb *= mix(vec3(.6,.52,.45), vec3(1.0), foot);
  float sk = texture2D(bumpMap, vec2((vWP.x + vWP.z) * 2.3, vWP.y * 0.09)).r;
  float streak = smoothstep(0.5, 0.32, sk);
  diffuseColor.rgb *= 1.0 - 0.22 * streak * smoothstep(11.75, 11.1, vWP.y);
  float pt = texture2D(bumpMap, vWP.xz * 0.37 + vWP.y * 0.21 + vec2(0.3, 0.7)).r;
  float bare = smoothstep(0.66, 0.72, pt);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.82,.6,.46), bare);`,
  });
  M.plaster.name = 'plaster'; M.plasterIn.name = 'plasterIn';
  return M;
}

/* ---------- ground ---------- */
const ROAD = [[7, 220], [5, 150], [2.5, 90], [0.6, 45], [0, 21.6]];
const CAMPATH = [[48, 82], [36, 72], [26, 86], [21, 96], [18, 82], [8, 74], [-1.6, 63]];
const FALAJ = [[-9, 230], [-7.5, 150], [-5.6, 90], [-4.6, 40], [-5, 27], [-14, 26], [-30, 25.5], [-60, 28], [-110, 36]];
function roadX(z) { for (let i = 0; i < ROAD.length - 1; i++) { const [x0, z0] = ROAD[i], [x1, z1] = ROAD[i + 1]; if (z <= z0 && z >= z1) return lerp(x0, x1, (z0 - z) / (z0 - z1)); } return null; }
function distSeg(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(px - ax - dx * t, pz - az - dz * t); }
function distPoly(px, pz, poly) { let d = 1e9; for (let i = 0; i < poly.length - 1; i++) d = Math.min(d, distSeg(px, pz, poly[i][0], poly[i][1], poly[i + 1][0], poly[i + 1][1])); return d; }
const MASK = { x0: -190, z0: -190, size: 420 };

function buildGround(scene, M, palms, phone) {
  const g = gravel();
  const R = phone ? 512 : 1024, n = noise2(141);
  const mask = ctex(R, R, (x) => pix(x, R, R, (u, v) => {
    const wx = MASK.x0 + u * MASK.size, wz = MASK.z0 + v * MASK.size;
    let k = [1, 1, 1];
    const big = n.fbm(u, v, 6, 4);
    const tone = 0.9 + big * 0.2; k = [tone, tone * 0.99, tone * 0.97];
    const inFort = Math.abs(wx) < 19 && Math.abs(wz) < 19;
    const nearFort = Math.max(Math.abs(wx), Math.abs(wz)) < 26;
    if (nearFort) { const f = inFort ? 1.08 : 1.04; k = [k[0] * f, k[1] * f, k[2] * f * 0.99]; }
    const rd = distPoly(wx, wz, ROAD), road = 1 - sm(2.2, 3.6, rd);
    if (road > 0) { const f = 1 + road * (0.14 + 0.05 * Math.sin(wz * 0.7) * (rd < 1.2 ? 1 : 0)); k = [k[0] * f, k[1] * f, k[2] * f * 0.98]; }
    const fd = distPoly(wx, wz, FALAJ), damp = 1 - sm(0.6, 3.2, fd);
    if (damp > 0) k = [k[0] * (1 - damp * 0.28), k[1] * (1 - damp * 0.2), k[2] * (1 - damp * 0.3)];
    for (let i = 0; i < palms.length; i += 7) { const p = palms[i]; const d = Math.hypot(wx - p[0], wz - p[1]); if (d < 14) { const s = (1 - sm(4, 14, d)) * 0.16; k = [k[0] * (1 - s), k[1] * (1 - s * 0.85), k[2] * (1 - s * 1.1)]; } }
    return [Math.round(clamp(k[0], 0, 2) * 127), Math.round(clamp(k[1], 0, 2) * 127), Math.round(clamp(k[2], 0, 2) * 127)];
  }), { srgb: false, repeat: false, aniso: 8 });
  mask.wrapS = mask.wrapT = THREE.ClampToEdgeWrapping;
  const mat = worldMat({ map: g.map, bumpMap: g.bump, bumpScale: 2.4, roughness: 0.96 }, {
    key: 'ground', uniforms: { tMask: { value: mask } }, head: 'uniform sampler2D tMask;',
    map: `#include <map_fragment>
  vec2 mu = (vWP.xz - vec2(${MASK.x0.toFixed(1)}, ${MASK.z0.toFixed(1)})) / ${MASK.size.toFixed(1)};
  vec3 mk = texture2D(tMask, mu).rgb * 2.0;
  float edge = smoothstep(0.42, 0.5, max(abs(mu.x - .5), abs(mu.y - .5)));
  mk = mix(mk, vec3(1.0), edge);
  vec3 farT = texture2D(map, vMapUv * 0.11).rgb;
  diffuseColor.rgb *= mk * (0.8 + 0.4 * dot(farT, vec3(.333)));`,
  });
  mat.name = 'ground';
  // flat around the fort, rolling towards the hills
  const geo = new THREE.PlaneGeometry(5000, 5000, phone ? 90 : 140, phone ? 90 : 140);
  geo.rotateX(-Math.PI / 2);
  const P = geo.attributes.position, hn = noise2(7);
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), z = P.getZ(i), r = Math.hypot(x, z - 20);
    const h = sm(300, 900, r) * (hn.fbm((x + 2500) / 5000, (z + 2500) / 5000, 12, 4) - 0.35) * 70;
    P.setY(i, Math.max(h, sm(300, 900, r) * -4));
    const uv = geo.attributes.uv; uv.setXY(i, x, z);
  }
  geo.computeVertexNormals();
  const ground = new THREE.Mesh(geo, mat); ground.receiveShadow = true; ground.name = 'ground';
  scene.add(ground);
  return ground;
}

/* ---------- the falaj: a plastered channel with water ---------- */
function sweep(path, profile, closed = false) {
  // path: [[x,y,z]...]; profile: [[u (sideways), v (up)]...] in order; mitred corners
  const G = new Geo(), n = path.length, frames = [];
  for (let i = 0; i < n; i++) {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(n - 1, i + 1)];
    const d = new THREE.Vector3(b[0] - a[0], 0, b[2] - a[2]).normalize(), s = new THREE.Vector3(-d.z, 0, d.x);
    let k = 1;
    if (i > 0 && i < n - 1) { const d0 = new THREE.Vector3(path[i][0] - a[0], 0, path[i][2] - a[2]).normalize(); k = 1 / Math.max(0.5, d0.dot(d)); }
    frames.push({ p: path[i], s: s.multiplyScalar(k) });
  }
  let len = 0;
  for (let i = 0; i < n - 1; i++) {
    const A = frames[i], B = frames[i + 1], seg = Math.hypot(B.p[0] - A.p[0], B.p[2] - A.p[2]);
    for (let j = 0; j < profile.length - 1; j++) {
      const q = (F, pr) => [F.p[0] + F.s.x * pr[0], F.p[1] + pr[1], F.p[2] + F.s.z * pr[0]];
      const p0 = profile[j], p1 = profile[j + 1];
      const a0 = q(A, p0), a1 = q(A, p1), b0 = q(B, p0), b1 = q(B, p1);
      const e = new THREE.Vector3(...b0).sub(new THREE.Vector3(...a0)), f = new THREE.Vector3(...a1).sub(new THREE.Vector3(...a0));
      const nn = new THREE.Vector3().crossVectors(f, e).normalize().toArray();
      const pl = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      G.quad(a0, b0, b1, a1, nn, nn, nn, nn, [len, 0], [len + seg, 0], [len + seg, pl], [len, pl]);
    }
    len += seg;
  }
  return G.build();
}
function buildFalaj(scene, M) {
  const path = FALAJ.map(([x, z]) => [x, 0, z]);
  // a raised plastered channel: outer wall, top, inner wall, floor ...
  const prof = [[-0.62, -0.05], [-0.6, 0.34], [-0.38, 0.36], [-0.36, 0.08], [0.36, 0.08], [0.38, 0.36], [0.6, 0.34], [0.62, -0.05]];
  const ch = new THREE.Mesh(sweep(path, prof), M.plaster); ch.castShadow = ch.receiveShadow = true; ch.name = 'falaj';
  const water = new THREE.Mesh(sweep(path, [[-0.39, 0.24], [0.39, 0.24]].reverse()), M.water); water.receiveShadow = true; water.name = 'falajWater';
  scene.add(ch, water);
}

/* ---------- palms ---------- */
function palmParts(seed, H) {
  const r = rng(seed), trunk = [], crown = [], skirt = [], dates = [];
  const lean = [(r() - 0.5) * 0.9, (r() - 0.5) * 0.9];
  const tp = (t) => [lean[0] * t * t * H * 0.06, t * H, lean[1] * t * t * H * 0.06];
  const tg = tube(Array.from({ length: 7 }, (_, i) => tp(i / 6)), 0.24, 24, 10);
  const P = tg.attributes.position, uv = tg.attributes.uv;
  for (let i = 0; i < P.count; i++) {
    const t = uv.getX(i), y = P.getY(i), c = tp(clamp(y / H, 0, 1)), dx = P.getX(i) - c[0], dz = P.getZ(i) - c[2], k = lerp(1.18, 0.82, t) * (1 + 0.25 * Math.exp(-y * 3));
    P.setX(i, c[0] + dx * k); P.setZ(i, c[2] + dz * k); uv.setXY(i, uv.getY(i) * 1.3, y);
  }
  tg.computeVertexNormals(); trunk.push(tg);
  const top = tp(1);
  const frondGeo = (az, el, L, w, droop) => {
    const G = new Geo(), N = 10, d = [Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)], side = [-Math.sin(az), 0, Math.cos(az)];
    const pts = [];
    for (let i = 0; i <= N; i++) { const s = i / N; pts.push([top[0] + d[0] * s * L, top[1] + d[1] * s * L - droop * s * s * L, top[2] + d[2] * s * L]); }
    for (let i = 0; i < N; i++) {
      const s0 = i / N, s1 = (i + 1) / N, w0 = w * Math.pow(Math.sin(Math.PI * Math.min(1, s0 * 0.95 + 0.05)), 0.7), w1 = w * Math.pow(Math.sin(Math.PI * Math.min(1, s1 * 0.95 + 0.05)), 0.7);
      const A = pts[i], B = pts[i + 1], up0 = 0.32 * w0, up1 = 0.32 * w1;
      const L0 = [A[0] - side[0] * w0, A[1] + up0, A[2] - side[2] * w0], R0 = [A[0] + side[0] * w0, A[1] + up0, A[2] + side[2] * w0];
      const L1 = [B[0] - side[0] * w1, B[1] + up1, B[2] - side[2] * w1], R1 = [B[0] + side[0] * w1, B[1] + up1, B[2] + side[2] * w1];
      const nup = [0, 1, 0];
      G.quad(L0, A, B, L1, nup, nup, nup, nup, [0, s0], [0.5, s0], [0.5, s1], [0, s1]);
      G.quad(A, R0, R1, B, nup, nup, nup, nup, [0.5, s0], [1, s0], [1, s1], [0.5, s1]);
    }
    const g = G.build(); g.computeVertexNormals();
    // bend normals upward so the crowns read as soft, lit volumes
    const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) { const y = nn.getY(i); nn.setXYZ(i, nn.getX(i) * 0.5, Math.abs(y) * 0.6 + 0.6, nn.getZ(i) * 0.5); }
    g.normalizeNormals ? g.normalizeNormals() : 0;
    return g;
  };
  const tiers = [[7, 0.95, 2.6, 0.35], [9, 0.45, 3.1, 0.55], [8, 0.0, 3.0, 0.75], [6, -0.45, 2.6, 0.6]];
  let o = r() * 6;
  tiers.forEach(([cnt, el, L, droop], ti) => {
    for (let i = 0; i < cnt; i++) {
      const az = o + (i / cnt) * Math.PI * 2 + ti * 0.4 + (r() - 0.5) * 0.3;
      crown.push(frondGeo(az, el + (r() - 0.5) * 0.2, L * (0.85 + r() * 0.3), 0.55 + r() * 0.12, droop * (0.8 + r() * 0.4)));
    }
  });
  for (let i = 0; i < 7; i++) {
    const az = (i / 7) * Math.PI * 2 + r(), d = [Math.cos(az), 0, Math.sin(az)];
    skirt.push(tube([[top[0], top[1] - 0.2, top[2]], [top[0] + d[0] * 0.5, top[1] - 0.6, top[2] + d[2] * 0.5], [top[0] + d[0] * 0.7, top[1] - 1.5, top[2] + d[2] * 0.7]], 0.05, 6, 4));
  }
  for (let i = 0; i < 4; i++) {
    const az = (i / 4) * Math.PI * 2 + r(), c = [top[0] + Math.cos(az) * 0.42, top[1] - 0.55, top[2] + Math.sin(az) * 0.42];
    const b = new THREE.SphereGeometry(0.22, 10, 8); b.scale(1, 1.6, 1); b.translate(...c); dates.push(b);
    dates.push(tube([[top[0], top[1] - 0.1, top[2]], [c[0], c[1] + 0.3, c[2]]], 0.025, 4, 4));
  }
  return { trunk: merge(trunk), crown: merge(crown), skirt: merge(skirt), dates: merge(dates) };
}
export function palmMats() {
  const b = bark();
  return {
    trunk: new THREE.MeshStandardMaterial({ map: b.map, bumpMap: b.bump, bumpScale: 3, roughness: 0.95 }),
    crown: new THREE.MeshStandardMaterial({ map: frond(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.78, color: 0xe0ecb0 }),
    skirt: new THREE.MeshStandardMaterial({ color: 0x6a4e32, roughness: 1 }),
    dates: new THREE.MeshStandardMaterial({ color: 0xd08a2c, roughness: 0.55 }),
  };
}
function buildPalms(scene, list, phone) {
  // list: [x, z, height, rot, variant]
  const mats = palmMats(), out = [];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(), col = new THREE.Color();
  [0, 1, 2].forEach((vi) => {
    const items = list.filter((p) => p[4] === vi);
    if (!items.length) return;
    // geometry is built at height 1, then scaled; rebuild at a typical height to keep fronds a sensible size
    const parts = palmParts(4 + vi * 5 + 1, 7.5);
    ['trunk', 'crown', 'skirt', 'dates'].forEach((k) => {
      const im = new THREE.InstancedMesh(parts[k], mats[k], items.length);
      items.forEach((p, i) => {
        const k2 = p[2] / 7.5;
        q.setFromAxisAngle(v.set(0, 1, 0), p[3]); m4.compose(v.set(p[0], 0, p[1]), q, s.set(0.85 + k2 * 0.15, k2, 0.85 + k2 * 0.15));
        im.setMatrixAt(i, m4);
        if (k === 'crown') { const r = rng(i * 13 + vi)(); im.setColorAt(i, col.setRGB(0.85 + r * 0.2, 0.9 + r * 0.12, 0.8 + r * 0.1)); }
      });
      im.castShadow = k !== 'dates'; im.receiveShadow = k !== 'crown';
      im.name = 'palm-' + k; scene.add(im); out.push(im);
    });
  });
  return out;
}
function palmList(phone) {
  const r = rng(77), list = [];
  const ok = (x, z) => {
    if (Math.abs(x) < 34 && Math.abs(z) < 34) return false;              // keep the fort clear
    const rx = roadX(z); if (rx !== null && Math.abs(x - rx) < 6) return false;
    if (distPoly(x, z, FALAJ) < 2.2) return false;
    if (distPoly(x, z, CAMPATH) < 7.5) return false;                    // the opening camera, incl. the step back on tall screens
    if (x > 32 && z < 60 && z > -230) return false;                       // the town
    return true;
  };
  const add = (x, z, h) => { if (ok(x, z)) list.push([x, z, h, r() * 6.28, Math.floor(r() * 3)]); };
  // groves either side of the road, thicker to the west along the falaj
  const groves = [[-36, 70, 26, 30], [-26, 130, 22, 46], [26, 120, 16, 40], [-70, 30, 30, 26], [-60, -30, 26, 34], [40, 160, 20, 30], [-14, 175, 12, 26], [16, 60, 7, 12]];
  groves.forEach(([cx, cz, rx, rz]) => {
    const n = Math.round((rx * rz) / (phone ? 34 : 20));
    for (let i = 0; i < n; i++) { const a = r() * 6.28, d = Math.sqrt(r()); add(cx + Math.cos(a) * rx * d, cz + Math.sin(a) * rz * d, 6 + r() * 4.5); }
  });
  // a line of palms along the falaj
  for (let z = 150; z > 40; z -= phone ? 9 : 6) { const fx = -6 - (z - 40) * 0.025; add(fx - 3.2 - r() * 1.5, z + r() * 2, 7 + r() * 3); }
  // around the town
  for (let i = 0; i < (phone ? 50 : 90); i++) add(36 + r() * 220, 70 + r() * 90, 6 + r() * 4);
  for (let i = 0; i < (phone ? 30 : 60); i++) add(80 + r() * 200, -260 + r() * 60, 6 + r() * 4);
  return list;
}

/* ---------- the fort ---------- */
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
function extrudeWall(shape, depth, nrm, origin) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 6 });
  const up = v3(0, 1, 0), n = v3(...nrm), d = new THREE.Vector3().crossVectors(n, up);
  const m = new THREE.Matrix4().makeBasis(n, up, d).setPosition(...origin);
  g.applyMatrix4(m);
  return g;
}
// Omani merlon: a square foot, a small shoulder, then a rounded point. The burj's own set is finer, with a
// triangular loophole, softer edges and a few hand-made variants (a leaning tip, a worn shoulder).
function merlonGeo(fine = false, seed = 0) {
  const r = rng(31 + seed * 7), j = (a) => (fine && seed ? (r() - 0.5) * a : 0);
  const s = new THREE.Shape(), w = 0.31, w2 = 0.25 + j(0.02), sh = 0.36 + j(0.03), tip = 0.86 + j(0.06), tx = j(0.05);
  s.moveTo(-w, -0.04); s.lineTo(w, -0.04); s.lineTo(w, sh); s.lineTo(w2, sh + 0.05); s.lineTo(w2, 0.5 + j(0.03));
  s.bezierCurveTo(w2, 0.66, 0.08 + tx, tip - 0.14, tx, tip);
  s.bezierCurveTo(-0.08 + tx, tip - 0.14, -w2, 0.66, -w2, 0.5 + j(0.03)); s.lineTo(-w2, sh + 0.05 + j(0.02)); s.lineTo(-w, sh + j(0.02)); s.closePath();
  if (fine) { const h = new THREE.Path(); h.moveTo(-0.08, 0.1); h.lineTo(0.08, 0.1); h.lineTo(0, 0.25); h.closePath(); s.holes.push(h); }
  const d = fine ? 0.44 : 0.5;
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: fine ? 0.035 : 0.03, bevelSize: fine ? 0.03 : 0.028, bevelSegments: fine ? 3 : 2, curveSegments: fine ? 8 : 3 });
  g.translate(0, 0, -d / 2);
  if (fine) {
    // knock the surface about a little: the same offset for coincident vertices so no seams open
    const n = noise2(53 + seed), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.014 * (0.4 + y);
      p.setXYZ(i, x + (n(x * 6 + 1.3, y * 6, 256) - 0.5) * k, y + (n(y * 6, z * 6 + 4.1, 256) - 0.5) * k * 0.6, z + (n(z * 6 + 7.7, x * 6, 256) - 0.5) * k);
    }
  }
  return g;
}

export function buildFort(scene, M, phone) {
  const B = new Batch(), merlons = [], burjM = [], spouts = [], slits = [], beamEnds = [];
  const W = 20, IN = 18.4;
  /* curtain walls */
  const prof = new THREE.Shape([[0, 0], [1.95, 0], [1.6, 8.1], [1.1, 8.1], [1.1, 7.0], [0, 7.0]].map(([a, b]) => new THREE.Vector2(a, b)));
  const walls = [
    { n: [0, 0, 1], o: [20, 0, IN], L: 15.4 }, { n: [0, 0, 1], o: [-4.6, 0, IN], L: 15.4 },
    { n: [-1, 0, 0], o: [-IN, 0, 20], L: 32.88 }, { n: [0, 0, -1], o: [-12.88, 0, -IN], L: 32.88 },
    { n: [1, 0, 0], o: [IN, 0, -20], L: 40 },
  ];
  walls.forEach((w) => {
    B.add(extrudeWall(prof, w.L, w.n, w.o), M.plaster);
    const n = v3(...w.n), d = new THREE.Vector3().crossVectors(n, v3(0, 1, 0));
    for (let s = 0.6; s < w.L; s += 1.12) {
      const p = v3(...w.o).addScaledVector(d, s).addScaledVector(n, 1.35);
      if (PLAN.towers.some(([tx, tz]) => Math.hypot(p.x - tx, p.z - tz) < 5.0) || Math.hypot(p.x - PLAN.BC[0], p.z - PLAN.BC[1]) < 8.4) continue;
      if (Math.abs(p.x) < 5.6 && p.z > 15) continue;
      merlons.push([p.x, 8.1, p.z, Math.atan2(n.x, n.z)]);
    }
    for (let s = 3.5; s < w.L - 2; s += 6.2) {
      const p = v3(...w.o).addScaledVector(d, s).addScaledVector(n, 1.6);
      if (PLAN.towers.some(([tx, tz]) => Math.hypot(p.x - tx, p.z - tz) < 6) || Math.hypot(p.x - PLAN.BC[0], p.z - PLAN.BC[1]) < 9.5 || (Math.abs(p.x) < 6.5 && p.z > 15)) continue;
      spouts.push([p.x, 7.05, p.z, Math.atan2(n.x, n.z)]);
    }
  });

  /* round corner towers */
  const ta = angleList(phone ? 40 : 56);
  PLAN.towers.forEach(([cx, cz]) => {
    const r = PLAN.tower, lo = shell({ cx, cz, angles: ta, ys: [0, 0.6, 1.6, 4, 8.6, 9.0], rOut: r, rIn: null, top: false });
    const hi = shell({ cx, cz, angles: ta, ys: [9.0, 10.1], rOut: r, rIn: () => r(10.1) - 0.5 });
    hi.ring(9.0, true, 0, r(10.1) - 0.5);
    [lo.outer, hi.outer, hi.inner].forEach((g) => B.add(g.build(), M.plaster));
    B.add(lathe([[r(8.55) - 0.06, 8.55], [r(8.55) + 0.1, 8.55], [r(8.55) + 0.1, 8.8], [r(8.8) - 0.06, 8.8]], 48), M.plaster, [cx, 0, cz]);
    const nm = Math.round((2 * Math.PI * (r(10.1) - 0.25)) / 1.12);
    for (let i = 0; i < nm; i++) { const a = (i / nm) * Math.PI * 2 + 0.1, rr = r(10.1) - 0.25; merlons.push([cx + Math.cos(a) * rr, 10.1, cz + Math.sin(a) * rr, Math.atan2(Math.cos(a), Math.sin(a))]); }
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 + 0.5; spouts.push([cx + Math.cos(a) * r(9.1), 9.1, cz + Math.sin(a) * r(9.1), Math.atan2(Math.cos(a), Math.sin(a))]); }
    [[0.8, 5.2], [2.4, 6.4], [4.0, 3.6]].forEach(([a, y]) => slits.push([cx + Math.cos(a) * r(y), y, cz + Math.sin(a) * r(y), Math.atan2(Math.cos(a), Math.sin(a)), 1]));
  });

  /* the great tower (burj): outside, with real openings for the door and windows */
  const [bx, bz] = PLAN.BC, D = PLAN.door;
  const holesA = [D.a - D.w, D.a + D.w, ...PLAN.wins.flatMap((a) => [a - PLAN.winW * 2.2, a + PLAN.winW * 2.2])];
  const ba = angleList(phone ? 72 : 96, holesA);
  const holes = [{ a0: D.a - D.w, a1: D.a + D.w, y0: D.y0, y1: D.y1 }, ...PLAN.wins.map((a) => ({ a0: a - PLAN.winW * 2.2, a1: a + PLAN.winW * 2.2, y0: PLAN.winY[0], y1: PLAN.winY[1] }))];
  const lower = shell({ cx: bx, cz: bz, angles: ba, ys: [0, 0.6, 1.6, PLAN.floor, D.y0, PLAN.winY[0], D.y1, PLAN.winY[1], 8.4, PLAN.ceil, PLAN.deck], rOut: PLAN.rOut, rIn: () => PLAN.rIn, holes, top: false });
  const upper = shell({ cx: bx, cz: bz, angles: ba, ys: [PLAN.deck, PLAN.top], rOut: PLAN.rOut, rIn: () => PLAN.rTop });
  B.add(lower.outer.build(), M.plaster); B.add(upper.outer.build(), M.plaster); B.add(upper.inner.build(), M.plaster); B.add(lower.reveal.build(), M.plaster);
  const bandY = [9.75, 10.05];
  B.add(lathe([[PLAN.rOut(bandY[0]) - 0.06, bandY[0]], [PLAN.rOut(bandY[0]) + 0.13, bandY[0]], [PLAN.rOut(bandY[1]) + 0.13, bandY[1]], [PLAN.rOut(bandY[1]) - 0.06, bandY[1]]], 72), M.plaster, [bx, 0, bz]);
  const nmB = Math.round((2 * Math.PI * (PLAN.rTop + 0.26)) / 1.18);
  for (let i = 0; i < nmB; i++) { const a = (i / nmB) * Math.PI * 2 + 0.05, rr = (PLAN.rTop + PLAN.rOut(PLAN.top)) / 2; burjM.push([bx + Math.cos(a) * rr, PLAN.top - 0.02, bz + Math.sin(a) * rr, Math.atan2(Math.cos(a), Math.sin(a)), 0.98]); }
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + 0.3; if (Math.abs(a - D.a) < 0.4) continue; spouts.push([bx + Math.cos(a) * PLAN.rOut(10.15), 10.15, bz + Math.sin(a) * PLAN.rOut(10.15), Math.atan2(Math.cos(a), Math.sin(a))]); }
  [[3.6, 2.4], [4.5, 2.6], [2.6, 2.2], [5.4, 3.0]].forEach(([a, y]) => slits.push([bx + Math.cos(a) * PLAN.rOut(y), y, bz + Math.sin(a) * PLAN.rOut(y), Math.atan2(Math.cos(a), Math.sin(a)), 1]));
  // wooden lintels over the window openings and the door, outside
  PLAN.wins.forEach((a) => { const y = PLAN.winY[1] + 0.09, r0 = PLAN.rOut(y); B.add(rbox(0.72, 0.16, 0.5, 0.02), M.teak, [bx + Math.cos(a) * (r0 - 0.18), y, bz + Math.sin(a) * (r0 - 0.18)], [0, Math.atan2(Math.cos(a), Math.sin(a)), 0]); });
  { const y = D.y1 + 0.11, r0 = PLAN.rOut(y); B.add(rbox(1.62, 0.2, 0.5, 0.02), M.teak, [bx + Math.cos(D.a) * (r0 - 0.18), y, bz + Math.sin(D.a) * (r0 - 0.18)], [0, Math.atan2(Math.cos(D.a), Math.sin(D.a)), 0]); }

  /* the gatehouse, with the passage cut through it */
  const G = PLAN.gate, gs = new THREE.Shape();
  gs.moveTo(-G.hw, 0); gs.lineTo(-G.ow, 0); gs.lineTo(-G.ow, G.rect);
  const k = ((G.apex - G.rect) ** 2 - G.ow ** 2) / (2 * G.ow), R = G.ow + k; // pointed arch: two arcs
  for (let i = 1; i <= 12; i++) { const t = i / 12, ang = Math.PI - t * Math.acos(k / R); gs.lineTo(k + R * Math.cos(ang), G.rect + R * Math.sin(ang)); }
  for (let i = 11; i >= 0; i--) { const t = i / 12, ang = t * Math.acos(k / R); gs.lineTo(-k + R * Math.cos(ang), G.rect + R * Math.sin(ang)); }
  gs.lineTo(G.ow, 0); gs.lineTo(G.hw, 0); gs.lineTo(G.hw, G.top); gs.lineTo(-G.hw, G.top); gs.closePath();
  const gh = new THREE.ExtrudeGeometry(gs, { depth: G.z1 - G.z0, bevelEnabled: false }); gh.translate(0, 0, G.z0);
  B.add(gh, M.plaster);
  // projecting box over the gate, on stepped corbels
  B.add(rbox(3.2, 1.5, 0.95, 0.04), M.plaster, [0, 8.32, G.z1 + 0.45]);
  [-1.2, 0, 1.2].forEach((x) => B.add(rbox(0.36, 0.5, 0.86, 0.03), M.plaster, [x, 7.36, G.z1 + 0.4]));
  B.add(rbox(3.4, 0.14, 1.06, 0.03), M.plaster, [0, 9.1, G.z1 + 0.45]);
  for (let i = 0; i < 7; i++) beamEnds.push([-2.7 + i * 0.9, 6.95, G.z1, 0]);
  [-4.2, 4.2].forEach((x) => { beamEnds.push([x, 9.0, G.z1, 0]); });
  // merlons and spouts on the gatehouse
  for (let x = -4.6; x <= 4.61; x += 1.15) { merlons.push([x, G.top, G.z1 - 0.25, 0]); merlons.push([x, G.top, G.z0 + 0.25, 0]); }
  for (let z = G.z0 + 1.2; z < G.z1 - 0.8; z += 1.1) { merlons.push([-G.hw + 0.25, G.top, z, Math.PI / 2]); merlons.push([G.hw - 0.25, G.top, z, Math.PI / 2]); }
  [-3.6, 3.6].forEach((x) => spouts.push([x, 9.6, G.z1, 0]));
  // door frame, lintel and carved tympanum
  const fr = rbox(0.2, G.rect + 0.04, 0.4, 0.03);
  B.add(fr, M.teak, [-G.ow + 0.08, G.rect / 2, G.door]); B.add(fr, M.teak, [G.ow - 0.08, G.rect / 2, G.door]);
  B.add(rbox(G.ow * 2 + 0.3, 0.26, 0.5, 0.03), M.teak, [0, G.rect + 0.07, G.door]);
  const ty = new THREE.Shape(); ty.moveTo(-G.ow - 0.04, G.rect);
  for (let i = 1; i <= 12; i++) { const t = i / 12, ang = Math.PI - t * Math.acos(k / R); ty.lineTo(k + (R + 0.04) * Math.cos(ang), G.rect + (R + 0.04) * Math.sin(ang)); }
  for (let i = 11; i >= 0; i--) { const t = i / 12, ang = t * Math.acos(k / R); ty.lineTo(-k + (R + 0.04) * Math.cos(ang), G.rect + (R + 0.04) * Math.sin(ang)); }
  ty.closePath();
  const tyG = new THREE.ExtrudeGeometry(ty, { depth: 0.14, bevelEnabled: false }); tyG.translate(0, 0, G.door - 0.21);
  const tyTex = tympanum();
  const tyMat = new THREE.MeshStandardMaterial({ map: tyTex.map, bumpMap: tyTex.bump, bumpScale: 4, roughness: 0.7 });
  [tyTex.map, tyTex.bump].forEach((t) => { t.repeat.set(1 / 3.7, 1 / 2.1); t.offset.set(0.5, -G.rect / 2.1); });
  B.add(tyG, tyMat);

  /* courtyard: well, arcade, majlis, stair, benches, jars */
  const [wx, wz] = PLAN.well;
  B.add(lathe([[1.18, -0.02], [1.18, 0.82], [1.24, 0.88], [1.24, 0.98], [0.92, 0.98], [0.92, 0.9], [0.88, 0.86], [0.88, -1.2]], 40), M.plaster, [wx, 0, wz]);
  const wat = new THREE.Mesh(new THREE.CircleGeometry(0.9, 32), M.water); wat.rotation.x = -Math.PI / 2; wat.position.set(wx, -0.9, wz); scene.add(wat);
  [-1, 1].forEach((s) => B.add(rbox(0.16, 2.5, 0.16, 0.02), M.teak, [wx + s * 1.05, 1.2, wz]));
  B.add(rbox(2.4, 0.16, 0.16, 0.02), M.teak, [wx, 2.42, wz]);
  B.add(new THREE.TorusGeometry(0.2, 0.035, 8, 24), M.darkWood, [wx, 2.2, wz]);
  B.add(new THREE.CylinderGeometry(0.012, 0.012, 2.6, 5), M.rope, [wx + 0.2, 0.92, wz]);
  B.add(lathe([[0, 0], [0.16, 0.01], [0.19, 0.12], [0.2, 0.26], [0.17, 0.27], [0.165, 0.14], [0.14, 0.03], [0, 0.03]], 18), M.darkWood, [wx + 0.7, 0.98, wz + 0.75]);
  // arcade along the east side
  const AZ = 13, ac = new THREE.Shape(); ac.moveTo(-AZ, 0.28);
  const bays = 6, bw = (AZ * 2) / bays;
  for (let i = 0; i < bays; i++) {
    const c = -AZ + bw * (i + 0.5), hw = 1.45, sp = 2.7, ap = 3.95, kk = ((ap - sp) ** 2 - hw ** 2) / (2 * hw), RR = hw + kk;
    ac.lineTo(c - hw, 0.28); ac.lineTo(c - hw, sp);
    for (let j = 1; j <= 8; j++) { const ang = Math.PI - (j / 8) * Math.acos(kk / RR); ac.lineTo(c + kk + RR * Math.cos(ang), sp + RR * Math.sin(ang)); }
    for (let j = 7; j >= 0; j--) { const ang = (j / 8) * Math.acos(kk / RR); ac.lineTo(c - kk + RR * Math.cos(ang), sp + RR * Math.sin(ang)); }
    ac.lineTo(c + hw, 0.28);
  }
  ac.lineTo(AZ, 0.28); ac.lineTo(AZ, 5.15); ac.lineTo(-AZ, 5.15); ac.closePath();
  const acG = new THREE.ExtrudeGeometry(ac, { depth: 0.62, bevelEnabled: false });
  acG.applyMatrix4(new THREE.Matrix4().makeBasis(v3(0, 0, -1), v3(0, 1, 0), v3(1, 0, 0)).setPosition(13.98, 0, 0));
  B.add(acG, M.plaster);
  B.add(rbox(4.95, 0.32, AZ * 2 + 0.7, 0.04), M.plaster, [16.0, 0.14, 0]);
  B.add(new THREE.BoxGeometry(3.92, 0.3, AZ * 2 + 0.2), M.plaster, [16.5, 4.55, 0]);
  for (let i = 0; i < bays; i++) {
    const c = -AZ + bw * (i + 0.5);
    B.add(rbox(0.1, 2.3, 1.2, 0.02), M.teak, [IN - 0.03, 0.3 + 1.15, c]);
    B.add(rbox(0.14, 0.14, 1.5, 0.02), M.teak, [IN - 0.05, 2.55, c]);
    for (let j = 0; j < 6; j++) B.add(new THREE.CylinderGeometry(0.06, 0.06, 3.9, 8), M.darkWood, [16.48, 4.36, c - 1.6 + j * 0.64], [0, 0, Math.PI / 2]);
  }
  // majlis along the north wall
  B.add(rbox(20, 4.6, 4.6, 0.05), M.plaster, [1, 2.3, -IN + 2.27]);
  for (let i = 0; i < 4; i++) {
    const x = -6 + i * 5.2;
    B.add(rbox(1.2, 2.3, 0.12, 0.02), i === 1 ? M.teak : M.darkWood, [x, 1.15, -IN + 4.6]);
    B.add(rbox(0.72, 0.95, 0.1, 0.02), M.void, [x + 2.3, 2.3, -IN + 4.585]);
    B.add(rbox(1.0, 0.14, 0.2, 0.02), M.teak, [x + 2.3, 2.86, -IN + 4.6]);
  }
  for (let x = -8.2; x <= 10.3; x += 1.12) merlons.push([x, 4.6, -IN + 4.25, 0]);
  // the stair up the west wall to the tower door
  const st = PLAN.stairOut = { x0: -18.45, x1: -16.8, zTop: -10.8, steps: 23, rise: 0.2, tread: 0.42 };
  const ss = new THREE.Shape(); ss.moveTo(0, 0);
  for (let i = 0; i < st.steps; i++) { ss.lineTo(i * st.tread, (i + 1) * st.rise); ss.lineTo((i + 1) * st.tread, (i + 1) * st.rise); }
  ss.lineTo(st.steps * st.tread + 2.1, PLAN.floor); ss.lineTo(st.steps * st.tread + 2.1, 0); ss.closePath();
  const sg = new THREE.ExtrudeGeometry(ss, { depth: st.x1 - st.x0, bevelEnabled: false });
  sg.applyMatrix4(new THREE.Matrix4().makeBasis(v3(0, 0, -1), v3(0, 1, 0), v3(1, 0, 0)).setPosition(st.x0, 0, st.zTop + st.steps * st.tread));
  B.add(sg, M.plaster);
  // benches and jars
  B.add(rbox(6, 0.5, 0.7, 0.06), M.plaster, [-9, 0.24, IN - 0.3]); B.add(rbox(6, 0.5, 0.7, 0.06), M.plaster, [9, 0.24, IN - 0.3]);
  const jar = lathe([[0, 0], [0.16, 0.02], [0.3, 0.25], [0.33, 0.45], [0.26, 0.68], [0.13, 0.8], [0.14, 0.88], [0.17, 0.9], [0.12, 0.92], [0.1, 0.86], [0, 0.86]], 22);
  [[12.8, 9.4, 1], [12.9, 8.6, 0.8], [12.7, -9.5, 1.1], [-15.6, 13, 1], [-16.2, 12.3, 0.75], [7.2, -1.4, 0.7]].forEach(([x, z, s]) => B.add(jar, M.clay, [x, 0, z], [0, x, 0], s));
  B.add(rbox(0.9, 0.45, 0.9, 0.05), M.plaster, [PLAN.palm[0], 0.2, PLAN.palm[1]]);

  /* instanced details */
  const mg = merlonGeo(), mi = new THREE.InstancedMesh(mg, M.plaster, merlons.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = v3(1, 1, 1);
  const jr = rng(77), tint = new THREE.Color();
  merlons.forEach(([x, y, z, ry, s = 1], i) => {
    q.setFromEuler(e.set((jr() - 0.5) * 0.03, ry + (jr() - 0.5) * 0.04, (jr() - 0.5) * 0.03, 'YXZ'));
    m4.compose(v3(x, y, z), q, v3(s * (0.97 + jr() * 0.06), s * (0.95 + jr() * 0.08), s * 1.06)); mi.setMatrixAt(i, m4);
    const k = 0.9 + jr() * 0.12; mi.setColorAt(i, tint.setRGB(k, k * (0.98 + jr() * 0.02), k * (0.95 + jr() * 0.04)));
  });
  mi.castShadow = mi.receiveShadow = true; mi.name = 'merlons'; scene.add(mi);
  // the burj's crown is seen from a few metres away: finer merlons in three hand-made variants
  const fv = [0, 1, 2].map((k) => merlonGeo(true, k)), fl = [[], [], []];
  burjM.forEach((m, i) => fl[(i * 7 + (i % 3)) % 3].push(m));
  fl.forEach((list, k) => {
    const im = new THREE.InstancedMesh(fv[k], M.merlon, list.length);
    list.forEach(([x, y, z, ry, s = 1], i) => {
      q.setFromEuler(e.set((jr() - 0.5) * 0.05, ry + (jr() - 0.5) * 0.06, (jr() - 0.5) * 0.05, 'YXZ'));
      m4.compose(v3(x, y, z), q, v3(s * (0.96 + jr() * 0.08), s * (0.94 + jr() * 0.1), s)); im.setMatrixAt(i, m4);
      const t = 0.86 + jr() * 0.16; im.setColorAt(i, tint.setRGB(t, t * (0.97 + jr() * 0.03), t * (0.93 + jr() * 0.05)));
    });
    im.castShadow = im.receiveShadow = true; im.name = 'burjMerlons'; scene.add(im);
  });
  const sp = rbox(0.17, 0.15, 1.0, 0.02), si = new THREE.InstancedMesh(sp, M.teak, spouts.length);
  spouts.forEach(([x, y, z, ry], i) => { q.setFromEuler(e.set(0.08, ry, 0, 'YXZ')); m4.compose(v3(x, y, z), q, one); si.setMatrixAt(i, m4); });
  si.castShadow = true; si.receiveShadow = true; si.name = 'spouts'; scene.add(si);
  const sl = rbox(0.26, 0.62, 0.24, 0.05), sli = new THREE.InstancedMesh(sl, M.void, slits.length);
  slits.forEach(([x, y, z, ry], i) => { q.setFromEuler(e.set(0, ry, 0, 'YXZ')); m4.compose(v3(x, y, z), q, one); sli.setMatrixAt(i, m4); });
  sli.name = 'slits'; scene.add(sli);
  const be = new THREE.CylinderGeometry(0.1, 0.1, 0.9, 10); be.rotateX(Math.PI / 2);
  const bei = new THREE.InstancedMesh(be, M.teak, beamEnds.length);
  beamEnds.forEach(([x, y, z], i) => { m4.compose(v3(x, y, z), q.identity(), one); bei.setMatrixAt(i, m4); });
  bei.castShadow = true; bei.name = 'beamEnds'; scene.add(bei);

  B.build(scene, { cast: true, receive: true });

  /* the gate leaves */
  const doors = [];
  [-1, 1].forEach((s) => {
    const tx = doorLeaf(s > 0), lw = G.ow - 0.15, lh = G.rect - 0.08;
    tx.map.repeat.set((s > 0 ? -1 : 1) / lw, 1 / lh); tx.map.offset.set(0.5, 0.5); tx.bump.repeat.copy(tx.map.repeat); tx.bump.offset.copy(tx.map.offset);
    [tx.map, tx.bump].forEach((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; });
    const mat = new THREE.MeshStandardMaterial({ map: tx.map, bumpMap: tx.bump, bumpScale: 5, roughness: 0.68 });
    const pivot = new THREE.Group(); pivot.position.set(s * (G.ow - 0.15), 0, G.door);
    const leaf = new THREE.Mesh(rbox(lw, lh, 0.15, 0.02), mat); leaf.position.set(-s * lw / 2, lh / 2 + 0.01, 0); leaf.castShadow = leaf.receiveShadow = true;
    pivot.add(leaf);
    const studs = [], cone = new THREE.ConeGeometry(0.032, 0.07, 8); cone.rotateX(Math.PI / 2);
    for (let r2 = 0; r2 < 9; r2++) for (let c = 0; c < 5; c++) { const g2 = cone.clone(); g2.translate(-s * (0.18 + c * 0.32), 0.42 + r2 * 0.46, 0.105); studs.push(g2); }
    const tor = new THREE.TorusGeometry(0.1, 0.014, 8, 20); tor.translate(-s * (lw - 0.26), 2.3, 0.12); studs.push(tor);
    const plate = new THREE.CylinderGeometry(0.05, 0.05, 0.03, 12); plate.rotateX(Math.PI / 2); plate.translate(-s * (lw - 0.26), 2.42, 0.085); studs.push(plate);
    const sm2 = new THREE.Mesh(merge(studs), M.brass); sm2.castShadow = true; pivot.add(sm2);
    scene.add(pivot); doors.push({ pivot, s });
  });
  return {
    doors, burj: { lower, angles: ba },
    setDoors(t) { doors.forEach(({ pivot, s }) => { pivot.rotation.y = s < 0 ? t * 1.48 : -t * 1.48; }); },
  };
}

/* ---------- lanterns ---------- */
export function lanternGeo() {
  const brass = [], glass = [];
  brass.push(lathe([[0, 0.02], [0.1, 0.02], [0.13, 0.05], [0.12, 0.08], [0.08, 0.09], [0, 0.09]], 16));
  brass.push(lathe([[0, 0.36], [0.12, 0.36], [0.13, 0.38], [0.09, 0.44], [0.05, 0.5], [0.02, 0.56], [0, 0.6]], 16));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2, b = new THREE.CylinderGeometry(0.008, 0.008, 0.3, 5); b.translate(Math.cos(a) * 0.105, 0.225, Math.sin(a) * 0.105); brass.push(b); }
  const ring = new THREE.TorusGeometry(0.04, 0.008, 6, 14); ring.translate(0, 0.64, 0); brass.push(ring);
  glass.push(lathe([[0, 0.08], [0.09, 0.09], [0.1, 0.22], [0.09, 0.36], [0, 0.37]], 16));
  return { brass: merge(brass), glass: merge(glass) };
}

/* ---------- town, hills and mountains ---------- */
export function buildTown(scene, M, phone) {
  const r = rng(303), houses = [], wins = [];
  const okH = (x, z, s) => Math.hypot(x - 0, z - 0) > 52 && !(Math.abs(x - (roadX(z) ?? 999)) < 10) && !(x < 30 && z > 30);
  const n = phone ? 110 : 190;
  for (let i = 0; i < n * 3 && houses.length < n; i++) {
    const cl = r();
    let x, z;
    if (cl < 0.6) { x = 45 + Math.pow(r(), 1.3) * 230; z = -120 + r() * 170; } else if (cl < 0.85) { x = -40 + r() * 160; z = -70 - Math.pow(r(), 1.2) * 180; } else { x = 60 + r() * 200; z = 60 + r() * 120; }
    const w = 6 + r() * 9, d = 6 + r() * 9, h = 3.6 + Math.floor(r() * 2.2) * 3.2 + r() * 0.6;
    if (!okH(x, z, w) || houses.some((o) => Math.abs(o[0] - x) < (o[3] + w) / 2 + 2 && Math.abs(o[1] - z) < (o[4] + d) / 2 + 2)) continue;
    const ry = (r() - 0.5) * 0.25;
    houses.push([x, z, h, w, d, ry]);
    const nw = Math.max(1, Math.round(w / 3.2)), fl = Math.round(h / 3.2);
    for (let f = 0; f < fl; f++) for (let k = 0; k < nw; k++) {
      if (r() < 0.2) continue;
      [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([sx, sz], side) => {
        if (r() < 0.45) return;
        const span = sx ? d : w, off = (k + 0.5) / nw - 0.5;
        const lx = sx ? sx * (w / 2 + 0.06) : off * span * 0.85, lz = sz ? sz * (d / 2 + 0.06) : off * span * 0.85;
        const c = Math.cos(ry), s = Math.sin(ry);
        wins.push([x + lx * c + lz * s, 1.6 + f * 3.2, z - lx * s + lz * c, ry + (sx ? (sx > 0 ? Math.PI / 2 : -Math.PI / 2) : (sz > 0 ? 0 : Math.PI)), r()]);
      });
    }
  }
  const hg = rbox(1, 1, 1, 0.02, 1); hg.translate(0, 0.5, 0);
  const hm = worldMat({ color: 0xffffff, roughness: 0.95, map: plaster().map }, { key: 'town', color: 'diffuseColor.rgb *= mix(vec3(.7,.62,.55), vec3(1.), smoothstep(0., 1.6, vWP.y));' });
  const hi = new THREE.InstancedMesh(hg, hm, houses.length), pr = new THREE.InstancedMesh(hg, hm, houses.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
  houses.forEach(([x, z, h, w, d, ry], i) => {
    q.setFromAxisAngle(v3(0, 1, 0), ry);
    m4.compose(v3(x, 0, z), q, v3(w, h, d)); hi.setMatrixAt(i, m4);
    const t = r(); hi.setColorAt(i, col.setRGB(0.92 + t * 0.12, 0.86 + t * 0.1, 0.76 + t * 0.12));
    m4.compose(v3(x + (r() - 0.5) * w * 0.4, h - 0.05, z + (r() - 0.5) * d * 0.4), q, v3(2.4, 2.4, 2.6)); pr.setMatrixAt(i, m4); pr.setColorAt(i, col);
  });
  hi.castShadow = hi.receiveShadow = true; pr.castShadow = true; pr.receiveShadow = true; hi.name = 'houses'; pr.name = 'roofrooms';
  scene.add(hi, pr);
  // windows: dark by day, some lit by night
  const wg = new THREE.PlaneGeometry(0.9, 1.25);
  const wm = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uNight: { value: 0 } }]), fog: true,
    vertexShader: `attribute float aLit; varying float vLit;
#include <fog_pars_vertex>
void main(){ vLit = aLit; vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `uniform float uNight; varying float vLit;
#include <fog_pars_fragment>
void main(){ vec3 day = vec3(.07,.05,.04); vec3 lit = mix(vec3(1.,.62,.28), vec3(1.,.82,.55), fract(vLit*7.)) * 2.4;
 float on = step(.42, vLit) * smoothstep(.55, .95, uNight);
 gl_FragColor = vec4(mix(day, lit, on), 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
}`,
  });
  const wi = new THREE.InstancedMesh(wg, wm, wins.length), lit = new Float32Array(wins.length);
  wins.forEach(([x, y, z, ry, l], i) => { q.setFromAxisAngle(v3(0, 1, 0), ry); m4.compose(v3(x, y, z), q, v3(1, 1, 1)); wi.setMatrixAt(i, m4); lit[i] = l; });
  wg.setAttribute('aLit', new THREE.InstancedBufferAttribute(lit, 1));
  wi.name = 'windows'; scene.add(wi);
  // street lamps as glowing points
  const lp = [];
  houses.forEach(([x, z, h, w, d], i) => { if (i % 2 === 0) lp.push(x + w / 2 + 2, 4.2, z + (r() - 0.5) * d); });
  for (let z = 160; z > 26; z -= 14) { const rx = roadX(z); lp.push(rx + 3.6, 4.5, z); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  const lmat = new THREE.PointsMaterial({ size: 3.2, map: glowTex(), color: 0xffb35a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, fog: false });
  const lamps = new THREE.Points(lg, lmat); lamps.name = 'lamps'; scene.add(lamps);
  return { windows: wm, lamps: lmat };
}

export function buildHills(scene, phone) {
  const n = noise2(505), g = new Geo(), mk = (R0, H0, H1, seed, rows) => {
    const N = phone ? 180 : 300, pts = [];
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2, u = i / N;
      const ridge = Math.pow(n.fbm(u, seed, 9, 5), 1.6) * 1.9;
      const h = H0 + (H1 - H0) * clamp(ridge, 0, 1.4);
      pts.push({ a, h });
    }
    for (let i = 0; i < N; i++) {
      const A = pts[i], Bp = pts[i + 1];
      for (let j = 0; j < rows; j++) {
        const t0 = j / rows, t1 = (j + 1) / rows, rr0 = R0 * (1 + 0.25 * (1 - t0)), rr1 = R0 * (1 + 0.25 * (1 - t1));
        const y0a = A.h * Math.pow(t0, 0.85), y1a = A.h * Math.pow(t1, 0.85), y0b = Bp.h * Math.pow(t0, 0.85), y1b = Bp.h * Math.pow(t1, 0.85);
        const P0 = [Math.cos(A.a) * rr0, y0a - 6, 20 + Math.sin(A.a) * rr0], P1 = [Math.cos(Bp.a) * rr0, y0b - 6, 20 + Math.sin(Bp.a) * rr0];
        const P2 = [Math.cos(Bp.a) * rr1, y1b - 6, 20 + Math.sin(Bp.a) * rr1], P3 = [Math.cos(A.a) * rr1, y1a - 6, 20 + Math.sin(A.a) * rr1];
        const e1 = new THREE.Vector3(...P1).sub(new THREE.Vector3(...P0)), e2 = new THREE.Vector3(...P3).sub(new THREE.Vector3(...P0));
        const nn = new THREE.Vector3().crossVectors(e1, e2).normalize(); if (nn.y < 0) nn.negate();
        g.quad(P0, P3, P2, P1, nn.toArray());
      }
    }
  };
  mk(1500, 70, 230, 0.3, 5); mk(760, 20, 85, 0.7, 4);
  const geo = g.build();
  // aerial perspective by hand: near ridges keep their colour, far ones fade into a haze that follows the sky
  const mat = new THREE.MeshStandardMaterial({ color: 0x6e4a40, roughness: 1, side: THREE.DoubleSide, fog: false });
  mat.userData.haze = { uHaze: { value: new THREE.Color(0xc9a79a) }, uHazeK: { value: 0.0013 } };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, mat.userData.haze);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vDist;').replace('#include <project_vertex>', '#include <project_vertex>\nvDist = -mvPosition.z;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vDist; uniform vec3 uHaze; uniform float uHazeK;')
      .replace('#include <dithering_fragment>', 'gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze, 1.0 - exp(-vDist * uHazeK));\n#include <dithering_fragment>');
  };
  const m = new THREE.Mesh(geo, mat); m.name = 'hills'; scene.add(m);
  return m;
}

export function buildWorld(scene, M, phone) {
  const pl = palmList(phone);
  const ground = buildGround(scene, M, pl, phone);
  buildFalaj(scene, M);
  const palms = buildPalms(scene, [...pl, [PLAN.palm[0], PLAN.palm[1], 8.2, 0.6, 1]], phone);
  const fort = buildFort(scene, M, phone);
  const town = buildTown(scene, M, phone);
  const hills = buildHills(scene, phone);
  // courtyard and arcade lanterns
  const L = lanternGeo(), lpos = [];
  for (let i = 0; i < 6; i++) lpos.push([14.6, 3.05, -13 + (26 / 6) * (i + 0.5)]);
  lpos.push([PLAN.well[0], 1.62, PLAN.well[1]], [-1.9, 3.6, 16.9], [1.9, 3.6, 16.9]);
  const B = new Batch();
  lpos.forEach(([x, y, z]) => { B.add(L.brass, M.brass, [x, y, z]); B.add(L.glass, M.glassLit, [x, y, z]); });
  B.build(scene, { cast: false });
  const glows = lpos.map(([x, y, z]) => { const g2 = glow(0xffa448, 1.6, 0); g2.position.set(x, y + 0.22, z); scene.add(g2); return g2; });
  return { ground, palms, fort, town, hills, glows, lanternGeo: L };
}
