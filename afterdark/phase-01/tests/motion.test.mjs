// node --experimental-default-type=module --test afterdark/phase-01/tests/motion.test.mjs
// Walks the real rig, clips and ground through each route at 60 steps a second and measures every shoe vertex against the ground.
// The limits sit just above what the current build measures, so they catch a step backwards; they are not an outside standard.
import test from 'node:test';
import assert from 'node:assert/strict';
import { make, run } from './rig.mjs';
import { shoes } from './shoe.mjs';
const E = Math.PI / 2;
const S = {
 walk:[[-20,0,E],[[1,null],[5,E,1.4],[3,null]]], jog:[[-20,0,E],[[1,null],[5,E,2.75],[3,null]]], sprint:[[-28,0,E],[[1,null],[5,E,5.7],[4,null]]],
 pace:[[-28,0,E],[[1,null],[2,E,1.4],[2,E,2.75],[2,E,5.7],[2,E,1.4],[3,null]]],
 t60:[[0,0,0],[[.5,null],[3,1,1.4],[2,null]]], t120:[[0,0,0],[[.5,null],[3,-2,1.4],[2,null]]], t180:[[0,-3,0],[[.5,null],[3,3,1.4],[2,null]]],
 curve:[[-10,0,E],[[.3,null],[2,E,2.75],[2,0,2.75],[2,-E,2.75],[2,E,2.75],[2,null]]], uturn:[[-20,0,E],[[3,E,5.7],[3,-E,5.7],[2,null]]],
 stairsUp:[[7.5,-1,E],[[.5,null],[8,E,1.4],[2,null]]], stairsJog:[[6,-1,E],[[.5,null],[4,E,2.75],[2,null]]], stairsDown:[[16,-1,-E],[[.5,null],[8,-E,1.4],[2,null]]], downJog:[[17,-1,-E],[[.5,null],[4,-E,2.75],[2,null]]],
 ramp:[[38,-1,-E],[[.5,null],[8,-E,1.4],[2,null]]], rampDown:[[22,-1,E],[[.5,null],[8,E,2.75],[2,null]]], curb:[[0,2.5,0],[[.5,null],[9,0,1.4],[2,null]]], curbJog:[[0,1,0],[[.5,null],[5,0,2.75],[2,null]]],
 taps:[[0,0,0],[[.3,null],[.15,1,1.4],[.5,null],[.4,-1,2.75],[.4,null],[.7,2,1.4],[.2,null],[1,0,5.7],[1,null]]]};
const at = (a, q) => a.sort((x, y) => x - y)[Math.floor((a.length - 1) * q)];
for (const [name, [start, script]] of Object.entries(S)) test(name, t => {
  const m = make(...start), deep = [], hover = [];
  const r = run(m, script, { each: m => { const s = shoes(m); s.deep.forEach(d => deep.push(d)); s.low.forEach((l, j) => m.feet[j].lock && hover.push(l)); } });
  const got = { slip: r.slip, pop: r.pop, deep95: at(deep, .95), deep: at(deep, 1), hover95: at(hover, .95), stretch: r.stretch };
  t.diagnostic(name + ' ' + Object.entries(got).map(([k, v]) => k + ' ' + v.toFixed(2)).join(', '));
  assert.ok(got.slip <= 8, `planted foot slid ${got.slip.toFixed(1)} mm in one frame, ${r.slipAt}`);
  assert.ok(got.deep95 <= .5 && got.deep <= (name === 'stairsDown' ? 6 : 2), `sole ${got.deep.toFixed(1)} cm into the ground`);
  assert.ok(got.hover95 <= 1.5, `planted sole ${got.hover95.toFixed(1)} cm off the ground`);
  assert.ok(got.pop <= 12, `joint jumped ${got.pop.toFixed(1)} m/s between frames, ${r.popAt}`);
  assert.ok(got.stretch <= 1.001, `leg stretched to ${got.stretch.toFixed(3)} of its length`);
});
