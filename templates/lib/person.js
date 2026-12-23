import * as THREE from '/templates/lib/three.module.min.js';
// One realistic person shared by Reef Dive and Dune Glider: a skinned body with a small world-axis rig.
// Every joint rests with no rotation (arms out along x, palms down, facing +z), so poses are given as plain directions.
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), BASE = '/templates/people/';
export const PART = { skin: 0, hair: 1, torso: 2, sleeve: 3, trousers: 4, shoe: 5, hand: 6 };

export async function loadPerson() {
  const get = async () => { const r = await fetch(BASE + 'person.bin?v=1'); if (!r.ok) throw new Error('person ' + r.status); return r.arrayBuffer(); };
  const tex = async n => { const t = await new THREE.TextureLoader().loadAsync(BASE + n + '?v=1'); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const [buffer, face, hair] = await Promise.all([get(), tex('face.webp'), tex('hair.webp')]);
  const size = new DataView(buffer).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size))), kinds = { Uint8Array, Int8Array, Uint16Array, Uint32Array }, a = {};
  for (const [k, [at, length, type]] of Object.entries(head.views)) a[k] = new kinds[type](buffer, 4 + size + at, length);
  const position = new Float32Array(head.count * 3); for (let i = 0; i < position.length; i++) position[i] = head.lo[i % 3] + a.position[i] / 65535 * (head.hi[i % 3] - head.lo[i % 3]);
  return { ...head, ...a, position, face, hair };
}

// style(part, x, y, z) returns a colour for cloth, or null to leave that piece out. material(kind) returns the materials: skin, hair, cloth.
export function makePerson(data, style, material) {
  const root = new THREE.Group(), bone = {}, rest = {}, bones = data.joints.map(j => { const b = new THREE.Bone(); b.name = j.n; bone[j.n] = b; rest[j.n] = V(...j.p); return b; });
  data.joints.forEach((j, i) => { const p = j.parent < 0 ? root : bones[j.parent]; p.add(bones[i]); bones[i].position.copy(rest[j.n]); if (j.parent >= 0) bones[i].position.sub(rest[data.joints[j.parent].n]); });
  root.updateMatrixWorld(true); const skeleton = new THREE.Skeleton(bones), color = new Float32Array(data.count * 3), lists = { skin: [], hair: [], cloth: [] }, tint = new THREE.Color();
  const kind = p => p === PART.hair ? 'hair' : p === PART.skin ? 'skin' : 'cloth', shown = new Uint8Array(data.count), bare = [];
  for (let i = 0; i < data.count; i++) { const p = data.part[i], c = style(p, data.position[i * 3], data.position[i * 3 + 1], data.position[i * 3 + 2]); shown[i] = c === null ? 0 : c === 'skin' ? 2 : 1; if (c && c !== 'skin') tint.set(c); else tint.setRGB(1, 1, 1); color.set([tint.r, tint.g, tint.b], i * 3); }
  for (let f = 0; f < data.index.length; f += 3) { const t = [data.index[f], data.index[f + 1], data.index[f + 2]]; if (t.every(i => !shown[i])) continue; lists[shown[t[0]] === 2 ? 'skin' : kind(data.part[t[0]])].push(...t); }
  const shared = { position: new THREE.BufferAttribute(data.position, 3), normal: new THREE.BufferAttribute(data.normal, 3, true), uv: new THREE.BufferAttribute(data.uv, 2, true), color: new THREE.BufferAttribute(color, 3), skinIndex: new THREE.BufferAttribute(data.skinIndex, 4), skinWeight: new THREE.BufferAttribute(data.skinWeight, 4, true) }, meshes = {};
  for (const [k, list] of Object.entries(lists)) { if (!list.length) continue; const g = new THREE.BufferGeometry(); for (const [n, a] of Object.entries(shared)) g.setAttribute(n, a); g.setIndex(list); const m = new THREE.SkinnedMesh(g, material(k)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; root.add(m); m.bind(skeleton, new THREE.Matrix4()); meshes[k] = m; }

  const world = (b, q) => { q.identity(); for (let o = b; o && o !== root; o = o.parent) q.premultiply(o.quaternion); return q; }, place = (b, p) => { p.set(0, 0, 0); for (let o = b; o && o !== root; o = o.parent) p.applyQuaternion(o.quaternion).add(o.position); return p; };
  const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), qs = new THREE.Quaternion(), mA = new THREE.Matrix4(), mB = new THREE.Matrix4(), x = V(), y = V(), z = V();
  // The rotation that carries one pair of directions onto another.
  const frame = (m, a, b) => { x.copy(a).normalize(); z.crossVectors(x, b).normalize(); y.crossVectors(z, x); return m.makeBasis(x, y, z); }, turn = (out, a, b, a2, b2) => { frame(mA, a, b); frame(mB, a2, b2); return out.setFromRotationMatrix(mB.multiply(mA.transpose())); };
  const set = (b, q) => { b.quaternion.copy(q1.copy(world(b.parent, q2)).invert().multiply(q)); };
  const S = V(), d = V(), bend = V(), e1 = V(), e2 = V(), mix = V(), hq = new THREE.Quaternion(), BACK = V(0, 0, -1), DOWN = V(0, -1, 0);
  // side: 'Left' or 'Right'. at: wrist, elbow: the way the elbow points, fingers and palm: which way the hand faces. All in this person's own space.
  function reach(side, at, elbow, fingers, palm) {
    const s = side === 'Left' ? 1 : -1, out = V(s, 0, 0), arm = bone[side + 'Arm'], fore = bone[side + 'ForeArm'], hand = bone[side + 'Hand'], a = rest[side + 'ForeArm'].distanceTo(rest[side + 'Arm']), b = rest[side + 'Hand'].distanceTo(rest[side + 'ForeArm']);
    place(arm, S); d.subVectors(at, S); const l = Math.min(d.length(), (a + b) * 0.998); d.normalize(); const c = (a * a + l * l - b * b) / (2 * a * l), h = Math.sqrt(Math.max(0, 1 - c * c));
    bend.copy(elbow).addScaledVector(d, -elbow.dot(d)).normalize(); e1.copy(d).multiplyScalar(c).addScaledVector(bend, h).normalize(); e2.copy(d).multiplyScalar(l).addScaledVector(e1, -a).normalize();
    turn(hq, out, DOWN, fingers, palm); set(arm, turn(qs, out, BACK, e1, bend));
    mix.copy(BACK).applyQuaternion(hq); mix.addScaledVector(e2, -mix.dot(e2)).normalize().multiplyScalar(0.8).add(bend); set(fore, turn(qs, out, BACK, e2, mix)); set(hand, hq);
  }
  function leg(side, thigh, shin, foot) { const F = V(0, 0, 1); set(bone[side + 'UpLeg'], turn(qs, DOWN, F, thigh, shin.clone().negate())); set(bone[side + 'Leg'], turn(qs, DOWN, F, shin, thigh)); set(bone[side + 'Foot'], turn(qs, F, DOWN, foot, shin)); }
  return { root, bone, rest, meshes, reach, leg, place, set, V };
}

// Goes on helmets and headsets: follows the head joint, authored in the rest pose.
export function wear(person, joint, mesh) { mesh.position.sub(person.rest[joint]); person.bone[joint].add(mesh); return mesh; }

// Cloth sheet: chest centred on (256, y), back on (768, y), plain weave everywhere. draw(g, front, back) adds seams and badges.
export function clothMap(draw) {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1024, 1024);
  const d = g.getImageData(0, 0, 1024, 1024), p = d.data; for (let y = 0; y < 1024; y++) for (let x = 0; x < 1024; x++) { const v = 238 + ((x + y) % 4 < 2 ? 9 : -9) + (Math.random() - 0.5) * 12 + Math.sin(x * 0.031 + Math.sin(y * 0.017) * 3) * 5, i = (y * 1024 + x) * 4; p[i] = p[i + 1] = p[i + 2] = v; } g.putImageData(d, 0, 0);
  const seam = (points, dark = 0.5, wide = 2.5) => { g.lineJoin = 'round'; g.strokeStyle = `rgba(0,0,0,${dark})`; g.lineWidth = wide; g.beginPath(); points.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...q)); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.setLineDash([5, 3]); g.beginPath(); points.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0] + wide + 1, q[1])); g.stroke(); g.setLineDash([]); };
  draw(g, seam); const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
