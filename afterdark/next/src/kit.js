// What people play with: a basketball with its seams, a taped tennis ball, a cricket bat. Drawn from numbers.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const BIG = .12, SMALL = .033;
const tint = (g, f) => { const p = g.attributes.position, c = new Float32Array(p.count * 3), v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) c.set(f(v.fromBufferAttribute(p, i), i), i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; };
const mesh = (g, rough) => { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough })); m.castShadow = true; m.visible = false; return m; };
/** eight panels: three great rings and two curved seams, rubbed pale where it has met the ground */
export const basketball = fine => {
  const W = fine ? 768 : 384, H = W / 2, d = new Uint8Array(W * H * 4), soft = (e, w) => Math.min(1, Math.max(0, (e - w) / .014 + .5));
  for (let j = 0, o = 0; j < H; j++) { const th = (1 - (j + .5) / H) * Math.PI, y = Math.cos(th), r = Math.sin(th); for (let i = 0; i < W; i++, o += 4) { const a = (i + .5) / W * 6.28319, x = -Math.cos(a) * r, z = Math.sin(a) * r, k = soft(Math.min(Math.abs(x), Math.abs(y), Math.abs(Math.hypot(z * .92, y) - .62) * .8 + (Math.abs(x) < .1 ? .1 : 0)), .024), n = .5 + .5 * Math.sin(x * 7 + y * 5) * Math.sin(z * 6 - y * 4), g = 1 - .07 * ((i * 7 + j * 13) % 5 / 4), C = [190 + n * 17, 110 + n * 16, 59 + n * 18]; for (let c = 0; c < 3; c++) d[o + c] = 50 + (C[c] * g - 50) * k; d[o + 3] = 255; } }
  const t = new THREE.DataTexture(d, W, H); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true;
  const m = new THREE.Mesh(new THREE.SphereGeometry(BIG, fine ? 40 : 28, fine ? 26 : 18), new THREE.MeshStandardMaterial({ map: t, roughness: .78 })); m.castShadow = true; m.visible = false; return m;
};
/** a tennis ball bound in white tape, as street players do */
export const taped = () => mesh(tint(new THREE.SphereGeometry(SMALL, 20, 14), v => { v.normalize(); const e = Math.abs(((v.x * 1.7 + v.y * 2.3) % .5 + .5) % .5 - .25) < .02 || Math.abs(v.z * .8 + v.x * .5) < .03; return e ? [.50, .49, .46] : [.80, .79, .74]; }), .6);
/** the handle's middle is the origin, the blade runs along +x and faces +y */
export const cricketBat = () => {
  const N = 26, M = 16, P = [], C = [], I = [], w = x => x < .185 ? .017 + Math.max(0, x - .135) / .05 * .037 : .054 * (x > .665 ? Math.sqrt(Math.max(.02, 1 - ((x - .665) / .062) ** 2)) : 1);
  for (let i = 0; i <= N; i++) { const e = i / N, x = -.150 + .866 * (e < .8 ? e * 1.17 : .936 + (1 - ((1 - e) / .2) ** 2) * .064), h = i === N ? .0005 : w(x), up = Math.min(1, Math.max(0, (x - .15) / .08)); for (let j = 0; j <= M; j++) { const a = j / M * 6.2832, c = Math.cos(a), s = Math.sin(a), grip = x < .13, face = .013, back = -.012 - .024 * up * (1 - Math.abs(c) * .75) * Math.min(1, .45 + (x - .15) * 1.4), z = h * Math.sign(c) * Math.abs(c) ** (up > .5 ? .42 : 1), y = up < .02 ? s * h : (s > 0 ? face * Math.min(1, s * 4) : back * Math.min(1, -s * 4)) * up + s * h * (1 - up) * .7; P.push(x, y, z); P[P.length - 2] *= i === N ? .05 : 1; const g = .5 + .5 * Math.sin(z * 330 + Math.sin(x * 9) * 1.5), wear = Math.max(0, 1 - Math.hypot((x - .53) / .11, z / .05)) * (s > 0 ? .13 : 0); C.push(...(grip ? (Math.floor((x + a * .003) / .0165) % 2 ? [.055, .10, .16] : [.075, .13, .20]) : x > .27 && x < .36 && s > .3 && Math.abs(z) < .036 ? [.48, .06, .05] : [.60 + g * .06 - wear, .43 + g * .05 - wear * 1.2, .24 + g * .04 - wear])); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; I.push(a, b, a + 1, a + 1, b, b + 1); } const g = new THREE.BufferGeometry(); g.setIndex(I); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); const cap = new THREE.SphereGeometry(.0175, 10, 6); cap.translate(-.148, 0, 0); cap.deleteAttribute('uv'); tint(cap, () => [.05, .09, .14]); return mesh(mergeGeometries([g, cap]), .62);
};
const m4 = new THREE.Matrix4(), va = new THREE.Vector3(), vd = new THREE.Vector3(), vc = new THREE.Vector3();
/** sets a bat mesh by a player's bat frame */
export const swing = (m, pl) => { const B = pl.bat(), y = pl.p.yaw, s = Math.sin(y), c = Math.cos(y), t = v => [v[0] * c + v[2] * s, v[1], v[2] * c - v[0] * s], o = pl.out(B.o); va.set(...t(B.a)); vd.set(...t(B.d)); vc.crossVectors(va, vd); m.quaternion.setFromRotationMatrix(m4.makeBasis(va, vd, vc)); m.position.set(...o); };
