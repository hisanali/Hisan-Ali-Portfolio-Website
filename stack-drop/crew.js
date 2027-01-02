// Three people on the climbing platform. They watch the load, and throw their arms up when a floor lands perfectly.
import * as THREE from 'three';
import {GLTFLoader} from './vendor/loaders/GLTFLoader.js';
import {airOnly} from './light.js';

export const loadCrew = async (parent) => {
  const L = new GLTFLoader(); L.register((p) => { p.textureLoader = new THREE.TextureLoader(p.options.manager); return {name: 'plain-images'}; });
  const get = async (n) => { const {glb} = await (await fetch(`./people/${n}.json`)).json(); return L.parseAsync(Uint8Array.from(atob(glb), (c) => c.charCodeAt(0)).buffer, ''); }; const [clips, ...people] = await Promise.all(['clips-m', 'milo', 'karl', 'emil'].map(get));
  const clip = (n) => clips.animations.find((a) => a.name === n);
  const shell = new THREE.SphereGeometry(0.142, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52).scale(0.93, 0.98, 1.12); const brim = new THREE.CylinderGeometry(0.152, 0.158, 0.012, 24).scale(0.95, 1, 1.22).translate(0, -0.004, 0.022);
  const vests = [0xff5a08, 0xd8f000, 0xff5a08]; const hats = [0xf4f4ee, 0xffc21a, 0x1f6fd0]; const list = [];
  people.forEach((g, i) => {
    const root = g.scene; const body = root.getObjectByName('lod0'); const far = root.getObjectByName('lod1'); if (far) far.visible = false; body.castShadow = true; body.receiveShadow = true; body.frustumCulled = false;
    const m = body.material; m.alphaTest = 0.5; m.transparent = false; const vest = {value: new THREE.Color(vests[i])}; const bones = body.skeleton.bones; const trunk = new Set(['Spine', 'Spine1', 'Spine2', 'LClavicle', 'RClavicle'].map((n) => bones.findIndex((b) => b.name === n)));
    // The vest is painted wherever the trunk bones move the skin, between hip and collar.
    const si = body.geometry.attributes.skinIndex; const sw = body.geometry.attributes.skinWeight; const a = new Float32Array(si.count); for (let v = 0; v < si.count; v += 1) for (let k = 0; k < 4; k += 1) if (trunk.has(si.getComponent(v, k))) a[v] += sw.getComponent(v, k); body.geometry.setAttribute('aVest', new THREE.BufferAttribute(a, 1));
    airOnly(m, `crew${i}`, (sh) => { sh.uniforms.vest = vest; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aVest; varying float vVest; varying vec3 vBind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvVest = aVest; vBind = position;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 vest; varying float vVest; varying vec3 vBind;').replace('#include <map_fragment>', `#include <map_fragment>
float on = step(0.55, vVest) * step(0.98, vBind.y) * step(vBind.y, 1.50); float tape = on * max(step(abs(vBind.y - 1.12), 0.028), step(abs(abs(vBind.x) - 0.11), 0.026) * step(1.12, vBind.y)); float weave = 0.86 + 0.14 * diffuseColor.g; diffuseColor.rgb = mix(diffuseColor.rgb, vest * weave * 0.9, on); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78), tape);`); });
    const head = root.getObjectByName('Head'); root.updateMatrixWorld(true);
    const hat = new THREE.Group(); const hm = airOnly(new THREE.MeshStandardMaterial({color: hats[i], roughness: 0.35}), 'hat'); for (const s of [shell, brim]) { const o = new THREE.Mesh(s, hm); o.castShadow = true; hat.add(o); }
    const hp = head.getWorldPosition(new THREE.Vector3()); hat.position.set(hp.x, hp.y + 0.115, hp.z + 0.015); root.add(hat); hat.updateMatrixWorld(true); head.attach(hat);
    const mixer = new THREE.AnimationMixer(root); const act = mixer.clipAction(clip(['lookabout', 'idle', 'idle2'][i])); act.play(); act.time = i * 1.7;
    parent.add(root); list.push({root, mixer, arms: ['LUpperArm', 'RUpperArm', 'LForearm', 'RForearm'].map((n) => root.getObjectByName(n)), hands: ['LForearm', 'RForearm', 'LHand', 'RHand'].map((n) => root.getObjectByName(n)), phase: i * 0.9, cheer: 0});
  });
  const A = new THREE.Vector3(); const B = new THREE.Vector3(); const W = new THREE.Vector3(); const Q = new THREE.Quaternion(); const P = new THREE.Quaternion(); const R = new THREE.Quaternion(); const F = new THREE.Quaternion(); let cheer = 0; let size = 0;
  const aim = (bone, child, dir, k) => { bone.updateWorldMatrix(true, true); bone.getWorldPosition(A); child.getWorldPosition(B); B.sub(A).normalize(); Q.setFromUnitVectors(B, W.copy(dir).normalize()); bone.getWorldQuaternion(R); bone.parent.getWorldQuaternion(P); F.copy(P).invert().multiply(Q.multiply(R)); bone.quaternion.slerp(F, k); };
  const d = new THREE.Vector3();
  return {
    cheer(power) { cheer = 1.1 + Math.min(1.2, power * 0.22); size = power; },
    place(w, h, look) { // two on the near boards and one behind, all watching the load
      [[-w * 0.26, h / 2 + 1.0, 2.7], [w / 2 + 1.0, -h * 0.2, -1.9], [-w * 0.30, -h / 2 - 1.0, 0.45]].forEach(([x, z, r], i) => { list[i].root.position.set(x, -0.55, z); list[i].root.rotation.y = r; });
    },
    step(dt, t) {
      cheer = Math.max(0, cheer - dt); const k = Math.min(1, cheer * 4) * Math.min(1, 1);
      list.forEach((c, i) => { c.mixer.update(dt); c.cheer += (k - c.cheer) * Math.min(1, dt * (10 - i * 2)); if (c.cheer < 0.02) return; const s = Math.sin(t * 11 + c.phase); const yaw = c.root.rotation.y; for (const e of [0, 1]) { const side = e ? -1 : 1; if (size < 2 && e === 0 && i) continue; d.set(side * (0.42 + 0.12 * s), 0.9, 0.15).applyAxisAngle(THREE.Object3D.DEFAULT_UP, yaw); aim(c.arms[e], c.hands[e], d, c.cheer); d.set(side * (0.1 - 0.22 * s), 1, 0.1).applyAxisAngle(THREE.Object3D.DEFAULT_UP, yaw); aim(c.arms[e + 2], c.hands[e + 2], d, c.cheer); } });
    },
  };
};
