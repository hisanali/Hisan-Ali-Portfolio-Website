import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type Visitor = { x: number; z: number };
const notes = [262, 294, 330, 392, 440];
const colors = [0x58ddcf, 0x73c3ff, 0xbb96ff, 0xff99ae, 0xffd78c];

export function fountainShow(scene: THREE.Scene) {
  // Each strand rises from the nozzle, fans outward, then lands inside the basin.
  const strands = [];
  for (let i = 0; i < 9; i++) {
    const angle = i * Math.PI * 2 / 9;
    const reach = i % 3 === 0 ? 1.12 : 0.84;
    const height = i % 3 === 0 ? 3.1 : 2.35;
    const points = Array.from({ length: 17 }, (_, j) => {
      const t = j / 16;
      const radius = 0.07 + reach * t * t;
      return new THREE.Vector3(radius * Math.cos(angle), 4 * height * t * (1 - t) - 0.65 * t, radius * Math.sin(angle));
    });
    strands.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 24, 0.038, 5, false));
  }
  const water = new THREE.ShaderMaterial({
    uniforms: { tint: { value: new THREE.Color() }, flow: { value: 0 } },
    vertexShader: `varying vec2 vUv;
      #include <common>
      #include <morphtarget_pars_vertex>
      void main() {
        #include <morphinstance_vertex>
        #include <begin_vertex>
        #include <morphtarget_vertex>
        vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
      }`,
    fragmentShader: `varying vec2 vUv; uniform vec3 tint; uniform float flow;
      void main() {
        float ripple = 0.5 + 0.5 * cos(42.0 * vUv.x - flow);
        float glint = pow(ripple, 5.0) * (0.5 + 0.5 * cos(vUv.y * 6.283));
        gl_FragColor = vec4(mix(tint, vec3(0.95, 1.0, 1.0), 0.16 + 0.55 * glint), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const geometry = mergeGeometries(strands);
  const raised = geometry.attributes.position.clone();
  for (let i = 0; i < raised.count; i++) {
    const y = raised.getY(i);
    raised.setY(i, y + Math.max(0, y) * 0.8);
  }
  geometry.morphAttributes.position = [raised];
  const plume = new THREE.Mesh(geometry, water);
  for (const strand of strands) strand.dispose();
  plume.name = 'Maple fountain plume';
  plume.position.set(83, 1.08, 22.8);
  scene.add(plume);

  // The flush stepping stones form a playable pentatonic scale along the bench path.
  const palette = colors.map(c => new THREE.Color(c));
  const stone = new THREE.CylinderGeometry(0.52, 0.56, 0.065, 16);
  const pads = notes.map((frequency, i) => {
    const material = new THREE.MeshStandardMaterial({ color: colors[i], emissive: colors[i], emissiveIntensity: 0.14 });
    const mesh = new THREE.Mesh(stone, material);
    mesh.name = 'Garden chime ' + (i + 1);
    mesh.position.set(80 + 1.5 * i, 0.03, 27.35 + 0.22 * Math.cos(i * Math.PI / 2));
    scene.add(mesh);
    return { mesh, frequency, pressed: false };
  });
  const rippleGeometry = new THREE.RingGeometry(0.91, 1, 36);
  const duetRipples = [0, 1].map(() => {
    const material = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
    const ripple = new THREE.Mesh(rippleGeometry, material);
    ripple.name = 'Fountain duet ripple';
    ripple.rotation.x = -Math.PI / 2;
    ripple.position.set(83, 0.45, 22.8);
    ripple.visible = false;
    scene.add(ripple);
    return ripple;
  });
  let lift = 0;
  let lastBeat = -1;
  return (dt: number, listener: Visitor, friends: readonly Visitor[], play: (frequency: number) => void) => {
    if (Math.abs(listener.x - 83) > 32 || Math.abs(listener.z - 24) > 32) {
      for (const pad of pads) pad.pressed = false;
      for (const ripple of duetRipples) ripple.visible = false;
      lift = 0;
      return;
    }
    let active = 0;
    for (const pad of pads) {
      const { x, z } = pad.mesh.position;
      const onStone = (p: Visitor) => (p.x - x) ** 2 + (p.z - z) ** 2 < 0.57 ** 2;
      const down = onStone(listener) || friends.some(onStone);
      if (down && !pad.pressed && Math.hypot(listener.x - x, listener.z - z) < 10) play(pad.frequency);
      pad.pressed = down;
      pad.mesh.material.emissiveIntensity = down ? 1 : 0.14;
      if (down) active++;
    }
    lift = THREE.MathUtils.damp(lift, Math.min(active, 3) * 0.16, 3, dt);
    // Wall time keeps the choreography aligned for late joiners without per-frame room messages.
    const seconds = (Date.now() % 40000) / 1000;
    const phase = seconds / 8;
    const i = Math.floor(phase);
    water.uniforms.tint.value.copy(palette[i]).lerp(palette[(i + 1) % palette.length], THREE.MathUtils.smoothstep(phase - i, 0, 1));
    // Two occupied stones form a duet. Both clients use the same musical beat,
    // including a friend who walks up halfway through a phrase.
    const beatTime = Date.now() / 750;
    const beat = Math.floor(beatTime);
    const duet = active >= 2;
    if (duet && beat !== lastBeat && Math.hypot(listener.x - 83, listener.z - 25) < 10) {
      let selected = beat % active;
      for (const pad of pads) {
        if (pad.pressed && selected-- === 0) {
          play(pad.frequency * 2);
          break;
        }
      }
    }
    lastBeat = beat;
    for (const [index, ripple] of duetRipples.entries()) {
      ripple.visible = duet;
      if (!duet) continue;
      const travel = (beatTime / 2 + index * 0.5) % 1;
      ripple.scale.setScalar(0.5 + 0.72 * travel);
      ripple.material.color.copy(water.uniforms.tint.value);
      ripple.material.opacity = 0.68 * Math.sin(Math.PI * travel);
    }
    water.uniforms.flow.value = seconds * Math.PI;
    // Scale the upper spray while keeping its outlet and touchdown height fixed.
    plume.morphTargetInfluences![0] = 0.25 + 0.18 * Math.sin(seconds * Math.PI / 5) + lift;
  };
}
