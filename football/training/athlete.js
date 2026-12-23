// Loads the skinned footballer and copies the simulated pose onto the skeleton.
import * as T from '../../evermile/vendor/three.module.js';
import { GLTFLoader } from '../../evermile/vendor/loaders/GLTFLoader.js';
export async function loadAthlete(player, renderer) {
  const g = (await new GLTFLoader().loadAsync(new URL('./assets/player.glb', import.meta.url).href)).scene, an = Math.min(8, renderer.capabilities.getMaxAnisotropy()), B = {};
  g.traverse(o => {
    if (o.isBone || o.type === 'Object3D' || o.type === 'Group') B[o.name] = o; if (!o.isMesh) return; const m = o.material; o.castShadow = !/lash|brow|teeth|eyes/.test(o.name); o.receiveShadow = true; o.frustumCulled = false; if (m.map) m.map.anisotropy = an;
    if (m.aoMap) { m.bumpMap = m.aoMap; m.aoMap = null; m.bumpScale = m.name === 'skin' ? 0.9 : 1.2; m.bumpMap.anisotropy = an; } if (m.alphaTest) { m.alphaToCoverage = true; m.shadowSide = T.DoubleSide; } m.envMapIntensity = 0.9; if (m.name === 'hair') { m.color.setRGB(1.55, 1.42, 1.32); m.bumpMap = m.map; m.bumpScale = 0.6; m.roughness = 0.72; }
  });
  // hair is drawn twice: solid strands first, then the fine see-through ends blended over them
  for (const n of ['hair', 'brows', 'lashes']) { const h = g.getObjectByName(n); if (!h) continue; const f = h.clone(); f.name = n + '_soft'; f.material = h.material.clone(); if (n === 'hair') h.material.alphaTest = 0.9; Object.assign(f.material, { transparent: true, alphaTest: 0.03, alphaToCoverage: false, depthWrite: false }); f.castShadow = false; f.renderOrder = 2; f.bind(h.skeleton, h.bindMatrix); h.parent.add(f); }
  const lift = B.Root.position.y, bones = player.names.map(n => B[n]);
  // relaxed hands: curl every finger towards the palm
  for (const s of 'lr') { const at = n => B[n + '_' + s].position, across = new T.Vector3().subVectors(at('pinky_01'), at('index_01')), along = at('middle_01').clone(), palm = new T.Vector3().crossVectors(across, along).normalize(); const th = B['thumb_01_' + s].position.clone().addScaledVector(along, -0.3); if (palm.x * (s === 'l' ? 1 : -1) > 0) palm.negate(); for (const [f, a] of [['index', 0.62], ['middle', 0.74], ['ring', 0.8], ['pinky', 0.84]]) for (const k of [1, 2, 3]) { const d = (k < 3 ? B[`${f}_0${k + 1}_${s}`].position : B[`${f}_03_${s}`].position).clone().normalize(), ax = new T.Vector3().crossVectors(d, palm).normalize(); B[`${f}_0${k}_${s}`].quaternion.setFromAxisAngle(ax, a * (k === 1 ? 0.7 : 1)); } }
  const v = new T.Vector3(), q = new T.Quaternion(); let blink = 2;
  return { g, B, update(t) {
    const p = player; for (let i = 0; i < bones.length; i++) { if (p.parent[i] < 0) { bones[i].quaternion.copy(p.gq[i]); bones[i].position.copy(p.gp[i]); bones[i].position.y -= lift; } else bones[i].quaternion.copy(q.copy(p.gq[p.parent[i]]).invert().multiply(p.gq[i])); }
  } };
}
