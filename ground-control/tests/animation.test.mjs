// Animation checks that can be measured without a screen: foot slide in the walk and run cycles,
// and stepping in the pose at 30 frames per second.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { rigMesh, poseRig } from '../src/art.js';

// Walk the rig in a straight line and report how far each planted foot drifts over the ground.
function footSlide(speed, run, fps) {
  const rig = rigMesh(), u = rig.userData, dt = 1 / fps, v = new Vector3(); let z = 0, worst = 0, lowest = Infinity; const feet = [u.kneeL, u.kneeR].map((k, n) => ({ k, n, on: false, z0: 0 })); let high = 0;
  for (let i = 0; i < fps * 12; i++) {
    z -= speed * dt; rig.position.set(0, 0, z); poseRig(rig, { moved: speed * dt, run, dt, time: i * dt }); rig.updateMatrixWorld(true);
    if (i < fps * 2) continue; // let the stride settle
    for (const f of feet) { f.k.localToWorld(v.set(0, -0.48, -0.04)); lowest = Math.min(lowest, v.y);
      const planted = ((u.phase + f.n * Math.PI) % (2 * Math.PI)) < Math.PI; // this leg carries the weight for this half of the cycle
      if (planted && !f.on) f.z0 = v.z; if (planted) { worst = Math.max(worst, Math.abs(v.z - f.z0)); high = Math.max(high, Math.abs(v.y - lowest)); } f.on = planted; }
  }
  return Math.max(worst, high); // drift along the ground or lift off it, whichever is worse
}

test('feet stay planted at a walk and at a run', () => {
  const walk = footSlide(1.6, 0, 60), run = footSlide(3.6, 1, 60);
  console.log(`      foot drift while planted: walk ${(walk * 100).toFixed(1)} cm, run ${(run * 100).toFixed(1)} cm`);
  assert.ok(walk < 0.04, `walk ${walk}`); assert.ok(run < 0.06, `run ${run}`);
});

test('the walk reads the same at 30 frames per second', () => {
  const a = footSlide(1.6, 0, 30), b = footSlide(1.6, 0, 60); assert.ok(Math.abs(a - b) < 0.03, `${a} vs ${b}`);
});

test('standing still, the legs come to rest under the body', () => {
  const rig = rigMesh(), u = rig.userData; for (let i = 0; i < 120; i++) poseRig(rig, { moved: 1.6 / 60, dt: 1 / 60 }); for (let i = 0; i < 120; i++) poseRig(rig, { moved: 0, dt: 1 / 60 });
  assert.ok(Math.abs(u.hipL.rotation.x) < 0.02 && Math.abs(u.hipR.rotation.x) < 0.02 && Math.abs(u.pelvis.position.y - 0.92) < 0.005);
});

test('seated, the feet rest on the tractor deck and the hands reach the wheel', () => {
  const rig = rigMesh(), u = rig.userData, v = new Vector3(); rig.position.set(0, -0.02, 0.42); poseRig(rig, { seat: 1, dt: 1 / 60 }); rig.updateMatrixWorld(true);
  u.kneeL.localToWorld(v.set(0, -0.48, -0.04)); assert.ok(Math.abs(v.y - 0.56) < 0.08, `sole at ${v.y.toFixed(2)} m, deck at 0.56`);
  u.elbL.localToWorld(v.set(0, -0.34, 0)); const d = Math.hypot(v.x - -0.17, v.y - 1.28, v.z - -0.17); assert.ok(d < 0.12, `hand ${d.toFixed(2)} m from the rim at ${v.toArray().map(n => n.toFixed(2))}`);
});
