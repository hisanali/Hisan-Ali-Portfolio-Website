import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CAVE, FALL, SWAMP, WORLD, heightUv, jungle, shared } from './shading.js';
import { ARENA, INNER, MOSS_HEAD, RANGE, arenaDistance, caveDistance, cliffAt, firstStream, poolDistance, swampDistance, barkMaterial, denDistance, hauntDistance, limb, mossColor, mossUniforms, streamHalf, streamX, waterDistance, cliffTop } from './terrain.js';
import { branchShape, choosePerches } from './climb.js';
import { fbm, noise, random, smooth, TAU, wrap } from './util.js';

export async function loadAssets(base, onProgress = () => {}) {
  const tex = {}, colour = ['bark_d', 'fern_d', 'ground_d', 'leaves_d', 'leafbranch', 'litter', 'log_d', 'moss_d', 'rock_d', 'stump_d'], data = ['bark_n', 'fern_n', 'ground_n', 'leaves_n', 'log_n', 'moss_n', 'rock_n', 'stump_n'];
  const loader = new THREE.TextureLoader(); let done = 0; const total = colour.length + data.length + 2;
  const tick = (v) => { onProgress(++done / total); return v; };
  const jobs = [...colour, ...data].map((n) => loader.loadAsync(`${base}${n}.webp`).then((t) => {
    if (/^(fern|rock|log|stump)_/.test(n)) t.flipY = false; // scans keep their glTF orientation
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (colour.includes(n)) t.colorSpace = THREE.SRGBColorSpace; tex[n] = tick(t);
  }));
  const get = (n, as) => fetch(base + n).then((r) => { if (!r.ok) throw new Error(`${n}: ${r.status}`); return r[as](); }).then(tick);
  const [meta, bin] = await Promise.all([get('props.json', 'json'), get('props.bin', 'arrayBuffer'), ...jobs]);
  const props = {};
  for (const [name, m] of Object.entries(meta)) {
    const g = new THREE.BufferGeometry(), p = new Int16Array(bin, m.p, m.n * 3), pos = new Float32Array(m.n * 3);
    for (let i = 0; i < pos.length; i++) pos[i] = p[i] / 32767 * m.size;
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(new Int8Array(bin, m.q, m.n * 3), (v) => v / 127), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(bin, m.u, m.n * 2), 2, true));
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(bin, m.i, m.tris * 3), 1));
    g.userData = m; props[name] = g;
  }
  return { tex, props };
}

// Instances stored once; only those near the camera's focus are uploaded.
class Scatter {
  constructor(geometry, material, reach, shadow = true) { this.geometry = geometry; this.material = material; this.reach = reach; this.shadow = shadow; this.items = []; }
  add(x, y, z, scale, turn, tilt = 0, tiltDir = 0, stretch = 1) {
    if (this.open && (denDistance(x, z) < 0 || hauntDistance(x, z) < (this.wide ||= this.span()) * scale)) return; const m = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(Math.cos(tiltDir), 0, Math.sin(tiltDir)), tilt);
    q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), turn));
    m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(scale, scale * stretch, scale));
    this.items.push({ x, z, m });
  }
  span() { const b = this.geometry.boundingBox || (this.geometry.computeBoundingBox(), this.geometry.boundingBox); return Math.max(b.max.x, -b.min.x, b.max.z, -b.min.z) * .8; } // how far it leans out over the ground
  build(scene) {
    if (!this.items.length) return this;
    const mesh = this.mesh = new THREE.InstancedMesh(this.geometry, this.material, this.items.length);
    mesh.frustumCulled = false; mesh.castShadow = this.shadow; mesh.receiveShadow = true;
    if (this.material.userData.depth) mesh.customDepthMaterial = this.material.userData.depth;
    scene.add(mesh); return this;
  }
  gather(x, z, scale, density, view) {
    if (!this.mesh) return;
    const r2 = (this.reach * scale) ** 2; let n = 0; const array = this.mesh.instanceMatrix.array;
    for (let i = 0; i < this.items.length; i++) {
      const o = this.items[i];
      if ((o.x - x) ** 2 + (o.z - z) ** 2 > r2 || (density < 1 && !this.keep && (i * .618034) % 1 > density)) continue;
      const ex = o.x - view.x, ez = o.z - view.z, slack = 3.5 + .16 * Math.hypot(ex, ez);
      if (ex * view.lx + ez * view.lz < -slack || ex * view.rx + ez * view.rz < -slack || ex * view.fx + ez * view.fz < -slack) continue;
      o.m.toArray(array, n++ * 16);
    }
    this.mesh.count = n; this.mesh.instanceMatrix.clearUpdateRanges(); this.mesh.instanceMatrix.addUpdateRange(0, n * 16); this.mesh.instanceMatrix.needsUpdate = true;
  }
}

function leafPlant(tile, count, rnd, { length, width, rise, droop, stem }) {
  const pos = [], uv = [], index = [], col = tile % 2, row = tile < 2 ? 1 : 0, rows = 5;
  for (let k = 0; k < count; k++) {
    const a = k * 2.39996 + rnd.range(-.3, .3), inner = k / count, up = rise * (1.15 - inner * .55) * rnd.range(.8, 1.15), L = length * rnd.range(.72, 1.1), W = width * L, reach = stem * (.45 + inner * .8);
    const ca = Math.cos(a), sa = Math.sin(a), roll = rnd.range(-.35, .35), start = pos.length / 3;
    let r = .02, y = 0, th = 1.35 - inner * .3;
    for (let s = 0; s < 5; s++) { r += Math.cos(th) * reach / 5; y += Math.sin(th) * up / 4; th -= .1; }
    // Petiole as a thin strip using the leaf's midrib.
    for (const [q, w] of [[0, .035], [1, .022]]) for (const e of [-1, 1]) { const rr = r * q, yy = y * q * (1 + .25 * Math.sin(q * 3)); pos.push(ca * rr - sa * e * w, yy, sa * rr + ca * e * w); uv.push((col + .5 + e * .008) / 2, (row + .12 + q * .05) / 2); }
    index.push(start, start + 1, start + 2, start + 1, start + 3, start + 2);
    const base = pos.length / 3; th = .5 - inner * .5;
    for (let j = 0; j <= rows; j++) {
      const t = j / rows;
      for (let e = -1; e <= 1; e++) {
        const w = e * W / 2, lift = Math.abs(e) * W * .13 + e * roll * W * .3 + (e ? Math.sin(t * 9 + k) * W * .03 : 0);
        pos.push(ca * r - sa * w, y + lift, sa * r + ca * w); uv.push((col + .5 + e * .49) / 2, (row + .008 + t * .984) / 2);
      }
      r += Math.cos(th) * L / rows; y += Math.sin(th) * L / rows; th -= droop / rows * (1 + t);
    }
    for (let j = 0; j < rows; j++) for (let e = 0; e < 2; e++) { const i = base + j * 3 + e; index.push(i, i + 3, i + 1, i + 1, i + 3, i + 4); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals();
  return g;
}

function trunk(seed) {
  const rnd = random(seed), fins = 4 + Math.floor(rnd() * 3), phase = rnd() * TAU, sides = 26, heights = [-.6, 0, .35, .8, 1.4, 2.2, 3.4, 5, 8, 13, 20, 27], pos = [], uv = [], index = [];
  heights.forEach((h, i) => {
    const flare = Math.exp(-Math.max(0, h) / 1.5), lean = noise(h * .12, seed) * 1.1 * smooth(1, 14, h), leanZ = noise(h * .12, seed + 40) * 1.1 * smooth(1, 14, h);
    for (let k = 0; k <= sides; k++) {
      const a = k / sides * TAU, fin = Math.pow(.5 + .5 * Math.cos(a * fins + phase + Math.sin(a) * .7), 3);
      const r = (.62 - Math.max(0, h) * .011) * (1 + noise(Math.cos(a) * 1.6 + seed, Math.sin(a) * 1.6 + h * .35) * .13) + flare * (.12 + fin * .75);
      pos.push(Math.cos(a) * r + lean, h, Math.sin(a) * r + leanZ); uv.push(k / sides * 3, h / 2.4);
      if (i < heights.length - 1 && k < sides) { const q = i * (sides + 1) + k; index.push(q, q + sides + 1, q + 1, q + 1, q + sides + 1, q + sides + 2); }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals();
  return g;
}

function cards(count, size, spread, seed) {
  const rnd = random(seed), parts = [];
  for (let i = 0; i < count; i++) {
    const a = rnd() * TAU, g = new THREE.PlaneGeometry(size, size, 1, 2), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) p.setZ(k, -Math.abs(p.getY(k)) * .25);
    g.translate(0, size * .45, 0); g.rotateX(rnd.range(.9, 1.75)); g.rotateY(a + Math.PI / 2); g.translate(Math.cos(a) * rnd() * spread * .4, rnd.range(-spread * .6, spread * .6), Math.sin(a) * rnd() * spread * .4);
    parts.push(g);
  }
  return mergeGeometries(parts);
}

const TILE = 34;
function grassField(tex) {
  const rnd = random(3), pos = [], uv = [], nor = [], index = [];
  for (let b = 0; b < 7; b++) {
    const a = b / 7 * TAU + rnd() * .8, r = rnd() * .13, h = rnd.range(.6, 1.1), w = rnd.range(.022, .038), lean = rnd.range(.2, .62), ca = Math.cos(a), sa = Math.sin(a), at = pos.length / 3;
    for (let j = 0; j <= 3; j++) for (const e of j < 3 ? [-1, 1] : [0]) {
      const t = j / 3, d = r + lean * t * t * h, ww = w * (1 - t * .55) * e; pos.push(ca * d - sa * ww, h * t * (1 - lean * t * .25), sa * d + ca * ww); uv.push(b / 7, t); nor.push(ca * .5, .85, sa * .5);
    }
    index.push(at, at + 2, at + 1, at + 1, at + 2, at + 3, at + 2, at + 4, at + 3, at + 3, at + 4, at + 5, at + 4, at + 6, at + 5);
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index);
  const max = 7200, seed = new Float32Array(max * 4);
  for (let i = 0; i < max; i++) { seed[i * 4] = (i * .7548776662 % 1) * TILE; seed[i * 4 + 1] = (i * .5698402910 % 1) * TILE; seed[i * 4 + 2] = rnd() * TAU; seed[i * 4 + 3] = rnd.range(.55, 1.15); }
  g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4)); g.instanceCount = max;
  const centre = { value: new THREE.Vector2() };
  const m = jungle(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), {
    tag: 'grass', sway: .1, leaf: .8, cut: true, uniforms: { uGrass: centre },
    vertexHead: 'attribute vec4 aSeed; uniform vec2 uGrass; varying vec3 vBlade;',
    vertexNormal: 'objectNormal = normalize(vec3(cos(aSeed.z) * objectNormal.x - sin(aSeed.z) * objectNormal.z, objectNormal.y, sin(aSeed.z) * objectNormal.x + cos(aSeed.z) * objectNormal.z));',
    vertex: /* glsl */`
      vec2 gp = uGrass + mod(aSeed.xy - uGrass, ${TILE}.) - ${TILE / 2}.;
      vec4 gf = texture2D(uHeight, ${heightUv('gp')});
      float gs = aSeed.w * gf.g * smoothstep(${TILE / 2}., ${TILE / 2 - 4}., length(gp - uGrass));
      gs *= step(.1, gs); float gc = cos(aSeed.z), gn = sin(aSeed.z);
      transformed = vec3(gc * transformed.x - gn * transformed.z, transformed.y, gn * transformed.x + gc * transformed.z) * vec3(.45 + gs * .7, gs, .45 + gs * .7) * step(.001, gs);
      jOrigin = vec3(gp.x, gf.r - .03, gp.y); transformed += jOrigin; vBlade = vec3(uv, fract(aSeed.z * 3.7));`,
    fragmentHead: 'varying vec3 vBlade;',
    color: 'diffuseColor.rgb = mix(vec3(.026, .055, .012), mix(vec3(.09, .22, .025), vec3(.22, .30, .05), vBlade.z * vBlade.z), vBlade.y * vBlade.y * .9 + .1) * (.8 + .4 * fract(vBlade.x * 5.3));'
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.receiveShadow = true;
  mesh.userData = { centre, max };
  return mesh;
}

export class Flora {
  constructor(scene, terrain, { tex, props }, standing = []) {
    this.scene = scene; this.sets = []; this.terrain = terrain; const rnd = random(21), rnd1 = rnd, t = terrain, y = (x, z) => t.groundHeight(x, z);
    const scatter = (...a) => { const s = new Scatter(...a); this.sets.push(s); return s; };
    const among = (l) => (x, z, r) => l.trees.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + r) && l.rocks.every((o) => Math.hypot(o.x - x, o.z - z) > o.r * .8 + r * .4), free = among(t.first), room = among(t);
    // The first forest draws its plants in its first order; whatever the new places need cleared is only left out.
    const wet = (x, z) => Math.min(firstStream(x, z), poolDistance(x, z)), bare = (x, z, r = .35) => waterDistance(x, z) < r || caveDistance(x, z) < 1.2 || (z < -50 && Math.abs(cliffAt(x, z).d) < 1.6), rnd2 = random(733);

    const fernMat = jungle(new THREE.MeshStandardMaterial({ map: tex.fern_d, normalMap: tex.fern_n, side: THREE.DoubleSide, roughness: .62, alphaTest: .4 }), { tag: 'fern', sway: .035, leaf: .9, cut: true, color: 'diffuseColor.rgb *= vec3(1.15, 1.3, .8);' });
    const ferns = [0, 1, 2, 3].map((i) => scatter(props[`fern${i}`], fernMat, 33)); for (const s of ferns) s.open = true; // nothing tall grows where crocodiles lie
    const leafMat = jungle(new THREE.MeshStandardMaterial({ map: tex.leaves_d, normalMap: tex.leaves_n, side: THREE.DoubleSide, roughness: .42, alphaTest: .45 }), { tag: 'leaves', sway: .03, leaf: 1, cut: true });
    const species = [
      leafPlant(0, 9, rnd, { length: 1.15, width: .92, rise: 1.25, droop: 1.5, stem: 1 }), leafPlant(1, 12, rnd, { length: 1.9, width: .3, rise: .5, droop: 1.7, stem: .4 }),
      leafPlant(2, 10, rnd, { length: 1.05, width: .6, rise: .55, droop: 1.1, stem: .5 }), leafPlant(3, 8, rnd, { length: 1.7, width: .95, rise: 1.7, droop: 1.6, stem: 1.3 })];
    const leaves = species.map((g) => scatter(g, leafMat, 34)); for (const s of leaves) s.open = true;

    for (const c of t.cover) { if (c.cave) continue; const rnd = c.far ? rnd2 : rnd1;
      for (let i = 0; i < 17; i++) { const a = i * 2.4, d = Math.sqrt(i / 17) * c.r, x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d; ferns[i % 2].add(x, y(x, z) - .05, z, rnd.range(4, 5.6), rnd() * TAU, rnd() * .12, rnd() * TAU, 1.35); }
      for (let i = 0; i < 4; i++) { const a = rnd() * TAU, x = c.x + Math.cos(a) * c.r * .9, z = c.z + Math.sin(a) * c.r * .9; leaves[3].add(x, y(x, z) - .04, z, rnd.range(.9, 1.25), rnd() * TAU); }
    }
    // The clearing is framed thickly; the forest beyond opens and closes in drifts so there is always a way through.
    for (let i = 0; i < 2600; i++) {
      const a = rnd() * TAU, frame = i < 620, d = Math.sqrt(rnd()) * (INNER + 11), e = 1.7 + Math.pow(rnd(), 1.4) * 9;
      let x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (frame) { const k = rnd() * 4 | 0, s = rnd.range(-1, 1); x = k < 2 ? s * (ARENA.x + 4) : (k === 2 ? 1 : -1) * (ARENA.x + e); z = k < 2 ? (k ? 1 : -1) * (ARENA.z + e) : s * (ARENA.z + 4); }
      const out = arenaDistance(x, z), drift = fbm(x * .1 + 11, z * .1, 2);
      if (out < 1.5 || wet(x, z) < .35 || !free(x, z, .35) || (!frame && drift < .02 && rnd() > .1)) continue;
      const k = rnd(), low = out < 3 ? .62 : 1, no = d > 40 && (bare(x, z) || !room(x, z, .35));
      if (k < .42) { const s = ferns[rnd() * 4 | 0], a = [x, y(x, z) - .04, z, rnd.range(1.9, 4) * low, rnd() * TAU, rnd() * .2, rnd() * TAU]; if (!no) s.add(...a); }
      else { const s = k < .62 ? 0 : k < .74 ? 1 : k < .9 ? 2 : 3, a = [x, y(x, z) - .04, z, rnd.range(.6, 1.2) * low, rnd() * TAU, rnd() * .15, rnd() * TAU]; if (!no) leaves[s].add(...a); }
    }
    // The outer forest; lush in the spray by the fall, big-leaved round the swamp.
    for (let i = 0; i < 2700; i++) {
      const a = rnd2() * TAU, lush = i > 2300, side = i % 2, d = Math.sqrt(rnd2.range((INNER - 2) ** 2, (RANGE + 10) ** 2)); let x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (lush) { const e = rnd2.range(.6, 5); if (side) { const s = a - Math.PI; z = -56 - 15 * Math.abs(s) / Math.PI; x = streamX(z) + (s < 0 ? -1 : 1) * (streamHalf(z) + e); } else { const c = Math.cos(a), s = Math.sin(a); x = SWAMP.x + c * (SWAMP.a + e); z = SWAMP.z + s * (SWAMP.b + e); } }
      if (bare(x, z) || Math.hypot(x, z) > RANGE + 11 || !room(x, z, .35) || (!lush && fbm(x * .1 + 11, z * .1, 2) < .02 && rnd2() > .1)) continue; const k = rnd2();
      if (k < (lush && !side ? .2 : .45)) ferns[rnd2() * 4 | 0].add(x, y(x, z) - .04, z, rnd2.range(1.9, 4), rnd2() * TAU, rnd2() * .2, rnd2() * TAU);
      else leaves[k < .62 ? 0 : k < .74 ? 1 : k < .88 ? 2 : 3].add(x, y(x, z) - .04, z, rnd2.range(.6, 1.25), rnd2() * TAU, rnd2() * .15, rnd2() * TAU);
    }
    // Ferns and creepers rooted in the ledges of the rock face.
    for (let i = 0; i < 90; i++) { const s = rnd2.range(-26, 26), h = rnd2(), at = t.facing(s, -.1 - h * 1.5); if (Math.abs(s) < 2.8) continue; ferns[rnd2() * 4 | 0].add(at.x, h * cliffTop(s) * .95, at.z, rnd2.range(1.2, 2.4), rnd2() * TAU, rnd2.range(.3, .8), Math.atan2(at.x, -at.z)); }
    // Small seedlings inside the clearing: detail without hiding the snake or its prey.
    for (let i = 0; i < 90; i++) { const x = rnd.range(-ARENA.x, ARENA.x), z = rnd.range(-ARENA.z, ARENA.z); if (arenaDistance(x, z) > -.8 || waterDistance(x, z) < .3) continue; if (i % 3) ferns[2 + i % 2].add(x, y(x, z) - .03, z, rnd.range(.7, 1.35), rnd() * TAU, 0, 0, .8); else leaves[2].add(x, y(x, z) - .02, z, rnd.range(.22, .4), rnd() * TAU); }

    const litterMat = jungle(new THREE.MeshLambertMaterial({ map: tex.litter, side: THREE.DoubleSide, alphaTest: .4 }), { tag: 'litter', sway: 0, color: 'diffuseColor.rgb *= 1.15;',
      // Fallen leaves are nudged aside and tipped up as the body slides by; what lies under it is pressed flat.
      vertex: /* glsl */`{ vec3 o = instanceMatrix[3].xyz; vec4 t = texture2D(uTrail, o.xz / ${WORLD.toFixed(4)} + .5); vec2 d = t.rg * 2. - 1.; vec3 r = mat3(instanceMatrix) * transformed; float b = t.b * t.b, e = b * (1. - smoothstep(.3, .7, t.b)); vec3 m = vec3(d.x * b * .22, e * max(0., .5 * length(r.xz) - dot(r.xz, d)) * .55, d.y * b * .22); m.y -= max(0., r.y - .012) * smoothstep(.02, .24, t.b); float s = dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz); transformed += transpose(mat3(instanceMatrix)) * m / s; }` });
    this.litter = { material: litterMat, shapes: [] };
    for (let v = 0; v < 4; v++) {
      const g = new THREE.PlaneGeometry(1, 1, 3, 3), p = g.attributes.position, u = g.attributes.uv; g.rotateX(-Math.PI / 2);
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, (x * x * 1.1 + z * z * .5) * (v % 2 ? .75 : .35) + .02); u.setXY(i, (u.getX(i) + v % 2) / 2, (u.getY(i) + (v >> 1)) / 2); }
      g.computeVertexNormals();
      this.litter.shapes.push(g); const s = scatter(g, litterMat, 24, false);
      for (let i = 0; i < 1000; i++) {
        const near = i < 200, x = near ? rnd.range(-ARENA.x - 2, ARENA.x + 2) : rnd.range(-INNER, INNER), z = near ? rnd.range(-ARENA.z - 2, ARENA.z + 2) : rnd.range(-INNER, INNER);
        if (wet(x, z) < .3) continue;
        const a = [x, t.height(x, z) + .015, z, rnd.range(.24, .6), rnd() * TAU, rnd() * .3, rnd() * TAU]; if (near || waterDistance(x, z) > .3) s.add(...a);
      }
      for (let i = 0; i < 900; i++) { const cave = i < 60, a = rnd2() * TAU, d = cave ? Math.sqrt(rnd2()) * CAVE.r : rnd2.range(INNER - 8, RANGE + 6), x = Math.cos(a) * d + (cave ? CAVE.x : 0), z = Math.sin(a) * d + (cave ? CAVE.z : 0); if (waterDistance(x, z) < .1 || (z < -50 && Math.abs(cliffAt(x, z).d) < 1.4) || (!cave && Math.abs(x) < INNER && Math.abs(z) < INNER)) continue; s.add(x, t.height(x, z) + .015, z, rnd2.range(.24, .6), rnd2() * TAU, rnd2() * .3, rnd2() * TAU); }
    }

    const rockMat = jungle(new THREE.MeshStandardMaterial({ map: tex.rock_d, normalMap: tex.rock_n, roughness: .8 }), { tag: 'rock', cut: true, uniforms: mossUniforms(tex), fragmentHead: MOSS_HEAD.replace('varying vec2 vJ;', ''), color: mossColor('.02', '1.6') + `diffuseColor.rgb *= 1. - .5 * smoothstep(7., 2.2, length(jWorld().xz - vec2(${FALL.x.toFixed(1)}, ${FALL.z.toFixed(1)})));`, rough: `roughnessFactor = mix(roughnessFactor, .42, smoothstep(7., 2.2, length(jWorld().xz - vec2(${FALL.x.toFixed(1)}, ${FALL.z.toFixed(1)}))));` });
    const rocks = [0, 1, 2, 3, 4].map((i) => scatter(props[`rock${i}`], rockMat, 44));
    for (const r of t.rocks) { const m = props[`rock${r.kind}`].userData, s = r.r / ((m.hi[0] - m.lo[0] + m.hi[2] - m.lo[2]) / 4); if (r.lift == null) rocks[r.kind].add(r.x, y(r.x, r.z) - m.lo[1] * s * .55 - (r.r < .6 ? r.r * .45 : 0), r.z, s, r.turn); else rocks[r.kind].add(r.x, r.lift - (m.lo[1] + m.hi[1]) * s * .5 + r.r * .3, r.z, s, r.turn, r.tip, r.turn * 3); rocks[r.kind].items.at(-1).low = r.low; }
    const wood = (name) => jungle(new THREE.MeshStandardMaterial({ map: tex[`${name}_d`], normalMap: tex[`${name}_n`], roughness: .9 }), { tag: name, cut: true, uniforms: mossUniforms(tex), fragmentHead: MOSS_HEAD.replace('varying vec2 vJ;', ''), color: mossColor('.1') });
    const log = scatter(props.log, wood('log'), 46), stump = scatter(props.stump, wood('stump'), 46);
    for (const l of t.logs) { const m = (l.stump ? props.stump : props.log).userData, s = l.stump ? 2.6 / Math.max(m.hi[0] - m.lo[0], .1) : l.scale; (l.stump ? stump : log).add(l.x, l.level ?? y(l.x, l.z) - m.lo[1] * s - (l.sunk ? .34 : .12), l.z, s, l.turn); }

    const bark = barkMaterial(tex), stems = [trunk(4), trunk(9), trunk(15)], trunks = stems.map((g) => scatter(g, bark, 60)); t.perches = choosePerches(t, stems);
    const crownMat = jungle(new THREE.MeshStandardMaterial({ map: tex.leafbranch, side: THREE.DoubleSide, alphaTest: .45, roughness: .55 }), { tag: 'crown', sway: .006, leaf: 1, cut: true, color: 'diffuseColor.rgb *= vec3(.4, .6, .26);' });
    const crown = scatter(cards(34, 5.4, 9, 8), crownMat, 60, false), low = scatter(cards(5, 2.6, 1.6, 31), crownMat, 44);
    for (const o of [...t.first.trees, ...t.trees.filter((o) => !t.first.trees.includes(o))]) { const rnd = t.first.trees.includes(o) ? rnd1 : rnd2, no = !t.trees.includes(o);
      if (no) { rnd(); rnd(); rnd(); if (rnd() < .5) for (let i = 0; i < 5; i++) rnd(); continue; }
      trunks[o.kind].add(o.x, y(o.x, o.z), o.z, o.r, o.turn, 0, 0, o.tall / Math.max(.8, o.r * .8)); trunks[o.kind].keep = true;
      crown.add(o.x, 17 + rnd() * 3, o.z, rnd.range(.9, 1.3), rnd() * TAU);
      if (rnd() < .5) { const spray = [o.x + rnd.range(-.4, .4), rnd.range(2.5, 6), o.z + rnd.range(-.4, .4), rnd.range(.7, 1.1), rnd() * TAU]; if (!t.perches.some((p) => p.o === o)) low.add(...spray); }
    }
    t.solidify([...standing, ...[log, stump, ...rocks, ...trunks].flatMap((s) => s.items.map((o) => ({ geometry: s.geometry, matrix: o.m, low: o.low })))]);
    // The low branches pythons climb to, with a spray of leaves at the tip.
    for (const p of t.perches) { const m = new THREE.Mesh(branchShape(p), barkMaterial(tex, '.2', true, 'vine')); m.castShadow = m.receiveShadow = true; scene.add(m); const e = p.at(8), f = p.at(7.3); low.add(e.x, e.y - .1, e.z, .62, p.a); low.add(f.x, f.y + .1, f.z, .42, p.a + 2); low.keep = true; }
    this.crown = crown; [log, stump, crown, ...rocks].forEach((s) => { s.keep = true; });

    // Lianas slung between neighbouring trunks.
    const vines = [];
    t.first.trees.forEach((a, i) => { const b = t.first.trees[i + 1]; if (!b || i > 46) return; const gap = Math.hypot(a.x - b.x, a.z - b.z); if (gap > 24 || gap < 4) return;
      const pts = [], h1 = rnd.range(8, 13), h2 = rnd.range(8, 13), sag = rnd.range(2, 4.4); if (arenaDistance((a.x + b.x) / 2, (a.z + b.z) / 2) < 0) return;
      for (let k = 0; k <= 22; k++) { const q = k / 22; pts.push({ x: a.x + (b.x - a.x) * q + noise(q * 5, i) * .5, z: a.z + (b.z - a.z) * q + noise(q * 5, i + 9) * .5, y: h1 + (h2 - h1) * q - Math.sin(q * Math.PI) * sag, r: .1 + .05 * noise(q * 6, i) }); } vines.push(limb(pts, 5, .8)); });
    if (vines.length) { const m = new THREE.Mesh(mergeGeometries(vines), barkMaterial(tex, '.2', true, 'vine')); m.castShadow = true; scene.add(m); }

    this.grass = grassField(tex); scene.add(this.grass);
    this.sets.forEach((s) => s.build(scene)); this.x = 1e9; this.z = 0;
  }
  update(x, z, quality, camera, force) {
    this.grass.userData.centre.value.set(x, z); this.grass.geometry.instanceCount = this.grass.userData.max * quality.grass | 0;
    // Only plants the camera can see are uploaded, with slack for turning and for shadows cast into view.
    const e = camera.matrixWorld.elements, flat = Math.hypot(e[8], e[10]), tan = Math.tan(camera.fov * Math.PI / 360), steep = flat < .6, half = Math.atan(tan * camera.aspect * (1 + tan * 1.2)), yaw = Math.atan2(-e[8], -e[10]);
    if (!force && Math.hypot(e[12] - this.cx, e[14] - this.cz) < 1.2 && Math.hypot(x - this.x, z - this.z) < 1.6 && Math.abs(wrap(yaw - this.yaw)) < .1 && steep === this.steep) return;
    this.x = x; this.z = z; this.cx = e[12]; this.cz = e[14]; this.yaw = yaw; this.steep = steep;
    const n = (a) => [Math.sin(a), Math.cos(a)], [lx, lz] = steep ? [0, 0] : n(yaw + Math.PI / 2 - half), [rx, rz] = steep ? [0, 0] : n(yaw - Math.PI / 2 + half), [fx, fz] = steep ? [0, 0] : n(yaw), view = { x: e[12], z: e[14], lx, lz, rx, rz, fx, fz };
    for (const s of this.sets) s.gather(x, z, quality.reach, quality.plants, view);
  }
}
