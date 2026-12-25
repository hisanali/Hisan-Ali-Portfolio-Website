// Streamed last: real people in place of the code-built figures. Bodies and motion are adapted from the
// Microsoft Rocketbox avatar library (MIT, assets/ASSETS.md) by way of Lantern Quarter. The Noor ramp
// uniform (navy trousers, orange vest with silver bands) is painted in the shader from the rest pose,
// so one set of scanned bodies serves every role. If any file fails to load, the built figures stay.
import { AnimationMixer, TextureLoader, Group, Quaternion, Vector3, MeshLambertMaterial } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { LOW } from './quality.js';

const STRIDE = { walk: 1.5, run: 2.36 }; // metres one whole cycle carries the body, from the motion data
const smooth = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const A = new Vector3(), B = new Vector3(), C = new Vector3(), T = new Vector3(), Q = new Quaternion(), P = new Quaternion(), W = new Quaternion();

function uniform(material, vest) {
  material.onBeforeCompile = s => {
    s.uniforms.gcVest = vest;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gcRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\n  gcRest = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 gcRest; uniform float gcVest;')
      .replace('#include <map_fragment>', `#include <map_fragment>
  { float gcWv = 1. + 0.09 * sin(gcRest.x * 1500.) * sin(gcRest.y * 1500.) + 0.05 * sin((gcRest.y + gcRest.z) * 420.);
    float ax = abs(gcRest.x), fold = clamp(0.55 + dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)) * 2.2, 0.5, 1.25);
    if (gcRest.y > 0.1 && gcRest.y < 1.0 && ax < 0.32) diffuseColor.rgb = vec3(0.022, 0.034, 0.06) * fold * gcWv;            // navy trousers
    float chest = step(1.02, gcRest.y) * step(gcRest.y, 1.44) * step(ax, 0.2) * gcVest;
    if (chest > 0.) { float band = step(1.1, gcRest.y) * step(gcRest.y, 1.15) + step(1.15, gcRest.y) * step(0.085, ax) * step(ax, 0.125);
      diffuseColor.rgb = mix(vec3(0.86, 0.21, 0.03), vec3(0.66, 0.68, 0.7), min(1., band)) * fold * gcWv * (0.9 + 0.1 * sin(gcRest.y * 37.)); } }`);
  };
  material.customProgramCacheKey = () => 'gc-uniform';
}

/** Points bone b's child at a world position, by turning b. */
function aim(b, child, target) {
  b.getWorldPosition(A); child.getWorldPosition(B); B.sub(A).normalize(); C.copy(target).sub(A).normalize(); Q.setFromUnitVectors(B, C);
  b.parent.getWorldQuaternion(P); b.getWorldQuaternion(W); b.quaternion.copy(P.invert().multiply(Q).multiply(W)); b.updateWorldMatrix(false, true);
}
/** Two-bone reach: the hand goes to `target`, the elbow bends toward `pole`. `k` blends from the clip's pose. */
function reach(arm, target, pole, k) {
  const [up, fore, hand] = arm, q0 = up.quaternion.clone(), q1 = fore.quaternion.clone();
  up.getWorldPosition(A); const a = fore.position.length(), b = hand.position.length(), s = up.getWorldScale(B).x; T.copy(target).sub(A);
  const d = Math.min(T.length(), (a + b) * s * 0.999), along = (a * a * s * s - b * b * s * s + d * d) / (2 * d), out = Math.sqrt(Math.max(0, a * a * s * s - along * along));
  T.normalize(); const side = C.copy(pole).addScaledVector(T, -pole.dot(T)).normalize(), elbow = new Vector3().copy(A).addScaledVector(T, along).addScaledVector(side, out);
  aim(up, fore, elbow); aim(fore, hand, target); up.quaternion.slerpQuaternions(q0, up.quaternion.clone(), k); fore.quaternion.slerpQuaternions(q1, fore.quaternion.clone(), k);
}

class Person {
  constructor(gltf, clips, vestOn = true) {
    this.root = new Group(); this.vest = { value: vestOn ? 1 : 0 }; const keep = LOW ? 'lod1' : 'lod0'; let mesh;
    gltf.scene.traverse(m => { if (m.isSkinnedMesh) { if (m.name === keep) mesh = m; else m.visible = false; } });
    for (const m of [...gltf.scene.children]) if (m.isSkinnedMesh && m !== mesh) gltf.scene.remove(m);
    if (LOW) { const o = mesh.material; mesh.material = new MeshLambertMaterial({ map: o.map, alphaTest: 0.5 }); }
    uniform(mesh.material, this.vest); mesh.castShadow = true; mesh.frustumCulled = false; this.mesh = mesh; this.root.add(gltf.scene);
    this.bone = Object.fromEntries(mesh.skeleton.bones.map(b => [b.name, b])); this.mixer = new AnimationMixer(gltf.scene); this.act = {};
    for (const c of clips) { const clip = c.clone(); clip.tracks = clip.tracks.filter(t => this.bone[t.name.split('.')[0]]); const a = this.mixer.clipAction(clip); a.play(); a.setEffectiveWeight(0); this.act[c.name] = a; }
    this.arms = ['L', 'R'].map(s => [this.bone[s + 'UpperArm'], this.bone[s + 'Forearm'], this.bone[s + 'Hand']]); this.phase = 0; this.speed = 0; this.t = Math.random() * 9; this.off = { walk: 0, run: 0 };
    for (const k of ['walk', 'run']) if (this.act[k]) this.off[k] = this.footPhase(k);
  }
  /** Where in a cycle the left foot is furthest ahead of the right, so walk and run blend in step. */
  footPhase(name) {
    const a = this.act[name], n = 24; let best = 0, at = 0; a.setEffectiveWeight(1);
    for (let i = 0; i < n; i++) { a.time = a.getClip().duration * i / n; this.mixer.update(0); this.root.updateMatrixWorld(true); const d = this.bone.LFoot.getWorldPosition(A).z - this.bone.RFoot.getWorldPosition(B).z; if (d > best) { best = d; at = i / n; } }
    a.setEffectiveWeight(0); return at;
  }
  /** The player: idle, walk and run by speed with feet paced by distance; `seat` 0..1 blends to sitting. */
  move(dt, moved, seat, hands) {
    const v = moved / Math.max(dt, 1e-4); this.speed += (v - this.speed) * Math.min(1, dt * 10); this.t += dt; const sp = this.speed, go = smooth(sp, 0.08, 0.7), run = smooth(sp, 2.0, 3.2), act = this.act;
    this.phase = (this.phase + moved / (STRIDE.walk + (STRIDE.run - STRIDE.walk) * run)) % 1;
    const w = { idle: (1 - go) * (1 - seat), walk: go * (1 - run) * (1 - seat), run: go * run * (1 - seat), sit: seat };
    for (const k in w) if (act[k]) act[k].setEffectiveWeight(w[k]);
    for (const k of ['walk', 'run']) { const d = act[k].getClip().duration; act[k].time = ((this.phase + this.off[k]) % 1) * d; }
    act.idle.time = this.t % act.idle.getClip().duration; act.sit.time = this.t % act.sit.getClip().duration; this.mixer.update(0);
    if (seat > 0.02 && hands) { this.root.updateMatrixWorld(true); this.arms.forEach((arm, i) => reach(arm, hands[i], hands[2], seat)); }
  }
  /** The stand crew: standing, shifting weight, now and then looking about. */
  wait(dt, i) {
    this.t += dt; const a = this.act, cyc = (this.t + i * 7.3) % 26, look = a.lookabout ? smooth(cyc, 14, 15) * (1 - smooth(cyc, 18.6, 19.6)) : 0;
    a.idle.setEffectiveWeight(1 - look); a.idle.time = (this.t + i * 3.1) % a.idle.getClip().duration;
    if (a.lookabout) { a.lookabout.setEffectiveWeight(look); a.lookabout.time = Math.min(a.lookabout.getClip().duration - 0.01, Math.max(0, cyc - 14)); }
    this.mixer.update(0);
  }
}

export async function load(base = 'assets/people/') {
  const L = new GLTFLoader(); L.register(p => { p.textureLoader = new TextureLoader(p.options.manager); return { name: 'plain-images' }; }); // image elements: strict pages refuse fetch() on blob: links
  const names = LOW ? ['clips-m', 'emil', 'finn'] : ['clips-m', 'emil', 'finn', 'bram', 'otto'];
  const G = Object.fromEntries(await Promise.all(names.map(async n => [n, await L.loadAsync(base + n + '.glb')])));
  const clips = G['clips-m'].animations;
  const make = (n, vest) => new Person(G[n], clips, vest);
  // on the low tier two bodies serve four people: each file is loaded again from the browser's cache for its second use
  const again = async n => new Person(await L.loadAsync(base + n + '.glb'), clips, true);
  const hero = make('emil', false), crew = LOW ? [make('finn', true), await again('finn'), await again('emil')] : [make('finn', true), make('bram', true), make('otto', true)];
  const tris = [hero, ...crew].reduce((a, p) => a + p.mesh.geometry.index.count / 3, 0);
  return { hero, crew, triangles: tris };
}
