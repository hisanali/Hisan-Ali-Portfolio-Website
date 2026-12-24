import * as THREE from 'three';
/** a cut spray of leaves on a card, turned any way */
export const spray = (b, x, y, z, s, yaw, tip, roll, c, n = 1) => { const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tip, yaw, roll, 'YXZ')), P = (u, v) => { const q = new THREE.Vector3(u * s, v * s, 0).applyMatrix4(m); return [x + q.x, y + q.y, z + q.z]; }; b.quad('spray', P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), c, [[0, 0], [n, 0], [n, n], [0, n]]); };
