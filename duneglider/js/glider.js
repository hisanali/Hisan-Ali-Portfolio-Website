// A flex-wing hang glider built from its real parts: battened double-surface sail, tubes, rigging, pilot in a pod harness.
// Local axes: +x forward, +y up, +z right wing.
import * as THREE from '/templates/lib/three.module.min.js';
import { limb, merge, tube, v3, canvasTexture } from './shapes.js?v=1';
import { sunDir } from './sky.js?v=1';
import { clamp, lerp, smooth } from './terrain.js?v=1';

const SPAN = 5, SEG = 72, CHORD = 18;
const lead = s => 1.42 - 2.62 * Math.pow(s, 1.06) - 0.25 * s * s * s, trail = s => lerp(-1.22, -2.0, Math.pow(s, 1.3)) + 0.42 * Math.exp(-s * s * 90) * -1 + 0.2 * Math.sin(Math.PI * s);
// Height of the sail datum across the span: billow between the keel and the tubes, slight droop, tips washed out.
const rise = s => 0.3 * Math.sin(Math.PI * Math.min(1, Math.pow(s, 0.75))) * (1 - s * 0.35) + 0.05 * s;
function sailPoint(z, c, side) {
  const s = Math.abs(z), xl = lead(s), xt = trail(s), batten = Math.abs(Math.sin(s * Math.PI * 9.5)), scallop = 0.045 * batten * (s > 0.03 ? 1 : 0);
  const chord = xl - xt - scallop, thick = lerp(0.115, 0.05, s) * chord, cc = Math.pow(c, 1.35);
  const camber = thick * (side > 0 ? 2.6 * Math.sqrt(cc) * (1 - cc) * 0.92 + 0.12 * cc * (1 - cc) : (cc < 0.7 ? -0.62 * Math.sqrt(cc) * (1 - cc / 0.7) + 0.36 * smooth(0.05, 0.7, cc) * (1 - smooth(0.6, 1, cc)) : 0.36 * (1 - smooth(0.6, 1, cc)) + 0.0));
  const twist = Math.tan((2 + 9 * Math.pow(s, 1.2)) * Math.PI / 180), pillow = side > 0 ? -0.012 * batten * smooth(0.12, 0.5, cc) : 0;
  return [xl - chord * cc, rise(s) + camber + pillow + chord * cc * twist - 0.1 * cc * (1 - s), z * SPAN];
}
function sailSurface(side) {
  const P = [], U = [], I = [];
  for (let i = 0; i <= SEG * 2; i++) { const t = i / SEG - 1, z = Math.sign(t) * Math.pow(Math.abs(t), 0.96); for (let j = 0; j <= CHORD; j++) { const c = j / CHORD; P.push(...sailPoint(z, c, side)); U.push((z + 1) / 2, 1 - Math.pow(c, 1.35)); } }
  const w = CHORD + 1; for (let i = 0; i < SEG * 2; i++) for (let j = 0; j < CHORD; j++) { const a = i * w + j, b = a + 1, c = a + w, d = c + 1; side > 0 ? I.push(a, b, c, b, d, c) : I.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}

const RED = '#b3261a', DEEP = '#7c1712', CREAM = '#efe6d3', INK = '#23272e';
const paintSail = top => canvasTexture(2048, 512, (c, w, h) => {
  c.fillStyle = CREAM; c.fillRect(0, 0, w, h);
  const half = (f) => { for (const m of [1, -1]) { c.save(); c.translate(w / 2, 0); c.scale(m, 1); f(); c.restore(); } }, W = w / 2;
  half(() => {
    if (top) {
      c.fillStyle = RED; c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, h); c.lineTo(W * 0.86, h); c.lineTo(W * 0.62, h * 0.4); c.lineTo(0, h * 0.24); c.fill();
      c.fillStyle = INK; c.beginPath(); c.moveTo(W * 0.62, h * 0.4); c.lineTo(W * 0.86, h); c.lineTo(W * 0.815, h); c.lineTo(W * 0.585, h * 0.39); c.fill();
    } else {
      c.fillStyle = RED; c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, h); c.lineTo(W * 0.8, h); c.lineTo(W * 0.5, h * 0.62); c.lineTo(0, h * 0.62); c.fill();
      c.fillStyle = DEEP; c.fillRect(0, 0, W, h * 0.07);
    }
    // Panel seams with a double row of stitching, battens in their pockets.
    for (let k = 1; k < 10; k++) { const x = k / 9.5 * W; c.strokeStyle = 'rgba(40,20,12,.30)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, h * 0.06); c.lineTo(x, h); c.stroke(); c.strokeStyle = 'rgba(255,250,235,.28)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x + 5, h * 0.06); c.lineTo(x + 5, h); c.stroke(); c.fillStyle = 'rgba(30,30,34,.75)'; c.fillRect(x - 3, h - 12, 9, 12); }
    for (const y of [0.24, 0.62]) { c.strokeStyle = 'rgba(40,20,12,.22)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, h * y); c.lineTo(W, h * (y + (top && y < 0.3 ? 0.18 : 0))); c.stroke(); }
    c.strokeStyle = 'rgba(40,20,12,.35)'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, h - 3); c.lineTo(W, h - 3); c.stroke();
  });
  // Weave, handling creases, a little desert dust.
  for (let i = 0; i < 260; i++) { const x = Math.random() * w, y = Math.random() * h; c.strokeStyle = `rgba(${Math.random() < 0.5 ? '255,245,225' : '60,30,18'},${0.03 + Math.random() * 0.05})`; c.lineWidth = 1 + Math.random() * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (Math.random() - 0.5) * 90, y + (Math.random() - 0.5) * 60); c.stroke(); }
  if (top) { c.save(); c.translate(w * 0.655, h * 0.76); c.fillStyle = INK; c.font = '800 74px "Funnel Display", sans-serif'; c.textAlign = 'center'; c.scale(0.62, 1); c.fillText('OMAN 18', 0, 0); c.restore(); }
});

export function makeGlider(tuneMaterial) {
  const root = new THREE.Group(), frame = new THREE.Group(), pilot = new THREE.Group(); root.add(frame); frame.add(pilot);
  const flutter = { value: 0 }, time = { value: 0 };
  const cloth = map => {
    const m = new THREE.MeshStandardMaterial({ map, roughness: 0.62, metalness: 0, side: THREE.FrontSide, envMapIntensity: 0.85 });
    tuneMaterial(m, s => {
      s.uniforms.uFlutter = flutter; s.uniforms.uTime = time; s.uniforms.uSunV = { value: sunDir };
      s.vertexShader = 'uniform float uFlutter, uTime;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        { float back = pow(1. - uv.y, 3.), sp = abs(position.z); transformed.y += back * uFlutter * (sin(uTime * 41. + position.z * 7.) * .018 + sin(uTime * 63. - position.z * 11.) * .01) * (1. + sp * .25); }`);
      // Sailcloth glows when the sun is behind it.
      s.fragmentShader = 'uniform vec3 uSunV;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { vec3 L = normalize((viewMatrix * vec4(uSunV, 0.)).xyz); totalEmissiveRadiance += pow(diffuseColor.rgb, vec3(1.25)) * vec3(3.4, 2.3, 1.3) * .34 * max(-dot(normalize(vNormal), L), 0.) * uLit; }`);
    });
    return m;
  };
  for (const side of [1, -1]) { const m = new THREE.Mesh(sailSurface(side), cloth(paintSail(side > 0))); m.castShadow = side > 0; m.receiveShadow = true; frame.add(m); }

  // Airframe
  const ALU = '#b9bec4', DARK = '#1c1f24', WIRE = '#5b6066', apex = v3(0.18, 0.02, 0), bar = -1.62, bx = 0.42, bz = 0.74;
  const parts = [], wires = [], L = (s, c, d = 0) => { const p = sailPoint(s, c, -1); return v3(p[0], p[1] + d, p[2]); };
  parts.push([tube([v3(1.5, 0.0, 0), v3(-1.95, 0.05, 0)], 0.024, 10), ALU]);
  for (const m of [1, -1]) {
    parts.push([tube([0.01, 0.25, 0.5, 0.75, 0.985].map(s => L(s * m, 0.03, 0.02)), 0.027, 10, 24), DARK]);
    parts.push([tube([v3(0.02, -0.015, 0), L(0.56 * m, 0.05, -0.015)], 0.026, 10), ALU]);
    parts.push([tube([apex, v3(bx - 0.08, -0.8, m * 0.44), v3(bx, bar, m * bz)], 0.019, 10, 12), DARK]);
    parts.push([limb(v3(bx, bar, m * bz), v3(bx, bar, m * (bz + 0.05)), 0.03, 0.03, 8), DARK]);
    const wheel = new THREE.TorusGeometry(0.095, 0.028, 10, 22); wheel.translate(bx, bar, m * (bz + 0.1)); parts.push([wheel, '#17181b']);
    const hub = new THREE.CylinderGeometry(0.05, 0.05, 0.03, 12); hub.rotateX(Math.PI / 2); hub.translate(bx, bar, m * (bz + 0.1)); parts.push([hub, '#8d9298']);
    for (const p of [v3(1.4, -0.01, 0), v3(-1.85, 0.04, 0), L(0.56 * m, 0.05, -0.02)]) wires.push([tube([v3(bx, bar, m * bz), p], 0.0038, 5), WIRE]);
    wires.push([tube([v3(-0.02, 0.88, 0), sailTop(0.56 * m, 0.04)], 0.0035, 5), WIRE]);
    for (const [s, c] of [[0.24, 1], [0.46, 1], [0.72, 1]]) wires.push([tube([v3(-0.02, 0.88, 0), sailTop(s * m, c)], 0.0026, 4), WIRE]);
  }
  function sailTop(s, c) { const p = sailPoint(s, c, 1); return v3(p[0], p[1], p[2]); }
  wires.push([tube([v3(-0.02, 0.88, 0), v3(1.4, 0.02, 0)], 0.0035, 5), WIRE], [tube([v3(-0.02, 0.88, 0), v3(-1.9, 0.06, 0)], 0.0035, 5), WIRE]);
  parts.push([tube([v3(0, 0, 0), v3(-0.02, 0.88, 0)], 0.014, 8), ALU]);
  parts.push([tube([-1, -0.5, 0, 0.5, 1].map(t => v3(bx + 0.02 * (1 - t * t), bar, t * bz)), 0.018, 10, 14), DARK]);
  { const nose = new THREE.SphereGeometry(0.1, 18, 12); nose.scale(1.5, 0.75, 1.3); nose.translate(1.42, 0.02, 0); parts.push([nose, CREAM]); }
  { const vario = new THREE.BoxGeometry(0.05, 0.085, 0.14); vario.rotateZ(-0.5); vario.translate(bx - 0.04, bar + 0.42, 0.62); parts.push([vario, '#111418']); }
  const metal = tuneMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.55 }));
  const add = (g, m, to = frame) => { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; to.add(x); return x; };
  add(merge(parts), metal); const rig = add(merge(wires), metal); rig.castShadow = false;

  // Pilot, hung from the keel so the body swings against the wing.
  const hang = v3(0.02, -0.04, 0), body = [], Y = -1.17; pilot.position.copy(hang);
  const pod = new THREE.LatheGeometry([[0, -1.72], [0.05, -1.7], [0.085, -1.55], [0.12, -1.25], [0.165, -0.85], [0.205, -0.42], [0.225, -0.05], [0.215, 0.22], [0.185, 0.38], [0.12, 0.47], [0, 0.49]].map(p => new THREE.Vector2(p[0], p[1])), 28);
  pod.rotateZ(-Math.PI / 2); { const p = pod.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, p.getZ(i) * 1.12); p.setY(i, p.getY(i) * 0.98 + Y - (x < -0.6 ? (x + 0.6) * -0.05 : 0)); } } pod.computeVertexNormals();
  { const p = pod.attributes.position, c = new Float32Array(p.count * 3), col = new THREE.Color(); for (let i = 0; i < p.count; i++) { const y = p.getY(i) - Y, x = p.getX(i); col.set(y > 0.1 && x < 0.2 ? '#2b3038' : x > 0.18 ? '#a8261b' : x < -1.45 ? '#111317' : Math.abs(y + 0.015) < 0.02 ? CREAM : '#a8261b'); c.set([col.r, col.g, col.b], i * 3); } pod.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
  body.push([pod]);
  const chest = v3(0.42, Y + 0.03, 0), head = v3(0.735, Y + 0.13, 0); // upper body and head
  body.push([limb(v3(0.22, Y + 0.03, 0), chest, 0.2, 0.165, 18), '#3c4854']);
  body.push([limb(v3(0.5, Y + 0.06, 0), v3(0.62, Y + 0.12, 0), 0.075, 0.07), '#b98363']);
  const face = new THREE.SphereGeometry(0.098, 20, 14); face.scale(1.05, 1.15, 0.92); face.translate(head.x + 0.015, head.y - 0.03, 0); body.push([face, '#b98363']);
  for (const m of [1, -1]) body.push([limb(v3(0.4, Y + 0.05, m * 0.14), v3(0.44, Y + 0.04, m * 0.225), 0.09, 0.082), '#3c4854']);
  // Harness lines up to the keel
  for (const [x, z] of [[0.36, 0.12], [0.36, -0.12], [-0.35, 0.1], [-0.35, -0.1], [-0.9, 0]]) body.push([tube([v3(0, 0, 0), v3(x, Y + (x < -0.8 ? 0.13 : 0.2), z)], 0.006, 5), '#20242a']);
  body.push([limb(v3(-0.25, Y + 0.24, 0), v3(0.12, Y + 0.24, 0), 0.075, 0.09), '#23272e']); // parachute and drag-chute pack
  const suit = tuneMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.74 }));
  const gloss = tuneMaterial(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.16, metalness: 0.05 }));
  add(merge(body), suit, pilot);
  const headGroup = new THREE.Group(); headGroup.position.copy(head); pilot.add(headGroup);
  const shell = new THREE.SphereGeometry(0.142, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.62); shell.rotateZ(0.42); shell.scale(1.16, 1, 0.94);
  const visor = new THREE.SphereGeometry(0.136, 22, 12, Math.PI * 0.72, Math.PI * 0.56, Math.PI * 0.38, Math.PI * 0.27); visor.scale(1.12, 1, 0.95);
  const stripe = new THREE.TorusGeometry(0.143, 0.009, 6, 30, Math.PI * 0.95); stripe.scale(1.16, 1, 1); stripe.rotateZ(0.05);
  add(merge([[shell, '#f2ede2'], [visor, '#101418'], [stripe, RED]]), gloss, headGroup);

  // Arms are re-posed every frame so the hands never leave the bar.
  const armMat = suit, arms = [1, -1].map(m => ({ m, upper: add(limb(v3(0, 0, 0), v3(0, 1, 0), 0.062, 0.05).scale(1, 1, 1), armMat, frame), fore: add(limb(v3(0, 0, 0), v3(0, 1, 0), 0.05, 0.036), armMat, frame), hand: add(limb(v3(0, 0, -0.035), v3(0, 0, 0.035), 0.042, 0.042), armMat, frame) }));
  for (const a of arms) for (const [mesh, c] of [[a.upper, '#3c4854'], [a.fore, '#3c4854'], [a.hand, '#17191d']]) { const n = mesh.geometry.attributes.position.count, col = new THREE.Color(c), d = new Float32Array(n * 3); for (let i = 0; i < n; i++) d.set([col.r, col.g, col.b], i * 3); mesh.geometry.setAttribute('color', new THREE.BufferAttribute(d, 3)); }
  const up = v3(0, 1, 0), t1 = v3(), t2 = v3(), t3 = v3(), t4 = v3();
  const place = (mesh, a, b, k) => { mesh.position.copy(a); t4.subVectors(b, a); const l = t4.length(); mesh.quaternion.setFromUnitVectors(up, t4.divideScalar(l)); mesh.scale.set(1, l / k, 1); };

  let sway = 0, push = 0, stand = 0;
  root.pose = (f, dt, wingLit) => {
    time.value = f.time; flutter.value = clamp((f.v - 21) / 13, 0.12, 1.3) + f.stalled * 1.8;
    root.position.set(f.x, f.y, f.z);
    root.rotation.set(f.phi, -f.psi, f.theta, 'YZX');
    const k = 1 - Math.exp(-dt * 7), landing = f.mode === 'air' ? smooth(5, 1.2, f.agl) * smooth(17, 11, f.v) : f.mode === 'crash' ? 0 : 1;
    sway += (f.stickX * 0.24 - f.phiRate * 0.03 - sway) * k; push += (f.stickY - push) * k; stand += (landing - stand) * (1 - Math.exp(-dt * 3));
    // Weight shift: pull in to dive, push out to climb, swing towards the turn.
    pilot.rotation.set(-sway * 0.9, sway * 0.35, push * (push > 0 ? 0.13 : 0.2) * -1 + stand * 0.62, 'YZX');
    pilot.position.set(hang.x + 0.02, hang.y - (stand > 0 ? stand * -0.12 : 0), 0); pilot.updateMatrix();
    headGroup.rotation.set(0, -f.stickX * 0.5, 0.28 - f.theta * 0.4 - stand * 0.5);
    for (const a of arms) {
      const sh = t1.set(0.44, Y + 0.03, a.m * 0.235).applyMatrix4(pilot.matrix), hand = t2.set(bx + 0.01, bar + 0.012 + stand * 0.5, a.m * (0.3 + stand * 0.24)); if (stand > 0) hand.x -= stand * 0.1;
      const mid = t3.addVectors(sh, hand).multiplyScalar(0.5), gap = sh.distanceTo(hand), bend = Math.sqrt(Math.max(0.0004, 0.31 * 0.31 - gap * gap / 4)); mid.y -= bend * 0.35; mid.z += a.m * bend * 0.85; mid.x -= bend * 0.4;
      place(a.upper, sh, mid, 1); place(a.fore, mid, hand, 1); a.hand.position.copy(hand);
    }
  };
  root.traverse(o => o.layers.enable(1));
  return root;
}
