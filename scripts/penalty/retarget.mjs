// Moves this site's Mixamo captures (football/media/steps.json, world-space joint turns from a T-pose) onto Penalty's skeleton.
import { Quaternion as Q, Vector3 as V } from 'three';
const MAP = { pelvis: 'Hips', spine_01: 'Spine', spine_02: 'Spine1', spine_03: 'Spine2', neck_01: 'Neck', head: 'Head' };
for (const [s, S] of [['l', 'Left'], ['r', 'Right']]) for (const [a, b] of [['clavicle', 'Shoulder'], ['upperarm', 'Arm'], ['lowerarm', 'ForeArm'], ['hand', 'Hand'], ['thigh', 'UpLeg'], ['calf', 'Leg'], ['foot', 'Foot'], ['ball', 'ToeBase']]) MAP[`${a}_${s}`] = S + b;
export function retarget(clip, mo) {
  const SK = mo.skeleton, id = n => SK.names.indexOf(n), off = n => new V(...SK.offsets[id(n)]), names = mo.bones, par = names.map(n => names.indexOf(SK.names[SK.parents[id(n)]])), A = {};
  // How our relaxed rest pose turns into the T-pose the capture starts from, bone by bone down each limb.
  const chain = (list, dir) => { let up = new Q(); for (const [bone, along] of list) { const now = along.clone().applyQuaternion(up).normalize(); up = new Q().setFromUnitVectors(now, dir).multiply(up); A[bone] = up; } return up; };
  for (const n of names) A[n] = new Q();
  for (const s of 'lr') { const x = new V(s === 'l' ? 1 : -1, 0, 0), h = chain([[`upperarm_${s}`, off(`lowerarm_${s}`)], [`lowerarm_${s}`, off(`hand_${s}`)], [`hand_${s}`, off(`middle_01_${s}`)]], x), across = off(`index_01_${s}`).sub(off(`pinky_01_${s}`)).applyQuaternion(h); A[`hand_${s}`] = new Q().setFromAxisAngle(new V(1, 0, 0), -Math.atan2(-across.y, across.z)).multiply(h); chain([[`thigh_${s}`, off(`calf_${s}`)], [`calf_${s}`, off(`foot_${s}`)]], new V(0, -1, 0)); }
  const n = clip.root.length, q = new Float32Array(n * names.length * 4), r = new Float32Array(n * 3), G = names.map(() => new Q()), l = new Q(); let prev = [];
  for (let f = 0; f < n; f++) { names.forEach((b, i) => { G[i].fromArray(clip.q[MAP[b]], f * 4).multiply(A[b]).normalize(); l.copy(G[i]); if (par[i] >= 0) l.copy(G[par[i]]).invert().multiply(G[i]); const p = prev[i]; if (p && p.dot(l) < 0) l.set(-l.x, -l.y, -l.z, -l.w); prev[i] = l.clone(); l.toArray(q, (f * names.length + i) * 4); }); r.set(clip.root[f], f * 3); }
  return { n, fps: clip.fps, q, r };
}
