// node football/training/tests/sim.mjs : movement, contact and ball checks without a browser.
import fs from 'node:fs'; import test from 'node:test'; import assert from 'node:assert/strict';
import { Training } from '../sim.js'; import { Ball, R, GOAL } from '../ball.js';
const data = JSON.parse(fs.readFileSync(new URL('../assets/motion.json', import.meta.url))), DT = 1 / 60;
// Run [seconds, input] parts and record events, planted-foot travel per frame and ball ownership.
function play(parts, T = new Training(data)) {
  const P = T.player, out = { T, events: [], slide: 0, far: 0, top: 0, lost: 0, nan: false, depth: 0 }; let t = 0; const last = {};
  for (const [sec, o] of parts) for (let i = 0; i < Math.round(sec * 60); i++) {
    T.step(DT, { x: 0, z: 0, ...o }); t += DT; for (const e of T.events) out.events.push({ ...e, at: t });
    for (const s of 'lr') { const f = P.foot[s], p = f.tip.clone(); if (last[s] && last[s].lock && f.lock) out.slide = Math.max(out.slide, Math.hypot(p.x - last[s].p.x, p.z - last[s].p.z)); last[s] = { p, lock: f.lock }; out.depth = Math.min(out.depth, f.tip.y); }
    out.far = Math.max(out.far, Math.hypot(T.ball.p.x - P.p.x, T.ball.p.z - P.p.z)); out.top = Math.max(out.top, P.speed); if (!P.own) out.lost++;
    if (!P.pose.q.every(q => Number.isFinite(q.x + q.y + q.z + q.w)) || !Number.isFinite(T.ball.p.length())) out.nan = true;
  }
  return out;
}
const touches = r => r.events.filter(e => e.type === 'touch');
test('ball: falls, bounces lower each time and settles', () => {
  const b = new Ball(); b.place(0, 0); b.p.y = 2; const peaks = []; let up = false;
  for (let i = 0; i < 600; i++) { b.step(DT); if (b.v.y > 0) up = true; else if (up) { peaks.push(b.p.y); up = false; } }
  assert.ok(peaks[0] > 0.6 && peaks[0] < 1.4, `first bounce ${peaks[0]}`); for (let i = 1; i < Math.min(4, peaks.length); i++) assert.ok(peaks[i] < peaks[i - 1]); assert.ok(Math.abs(b.p.y - R) < 0.01);
});
test('ball: a sliding ball picks up roll, slows by friction and stops', () => {
  const b = new Ball(); b.place(0, -10); b.v.set(0, 0, 6); for (let i = 0; i < 60; i++) b.step(DT);
  assert.ok(Math.abs(b.w.x * R - b.v.z) < 0.05, 'rolling without slipping'); assert.ok(b.v.z < 5 && b.v.z > 2); for (let i = 0; i < 600; i++) b.step(DT); assert.ok(b.v.length() < 0.01);
});
test('ball: side spin bends the flight', () => {
  const x = w => { const b = new Ball(); b.place(0, 0); b.strike({ x: 0, y: 5, z: 22 }, { x: 0, y: w, z: 0 }); for (let i = 0; i < 48; i++) b.step(DT); return b.p.x; }; assert.ok(Math.abs(x(0)) < 0.01); assert.ok(x(40) * x(-40) < 0 && Math.abs(x(40)) > 0.4);
});
test('ball: post rebounds, net holds', () => {
  const b = new Ball(); b.place(GOAL.w / 2 + 0.06, 20); b.p.y = 1; b.v.set(0, 2, 20); for (let i = 0; i < 40; i++) b.step(DT); assert.ok(b.v.z < 0, 'came back off the post');
  const n = new Ball(); n.place(1, 20); n.p.y = 0.6; n.v.set(0, 3, 26); for (let i = 0; i < 240; i++) n.step(DT); assert.ok(n.goal); assert.ok(n.p.z > GOAL.z && n.p.z < GOAL.z + GOAL.depth + 0.4);
});
test('gaits: walk, jog and sprint reach their pace and stop', () => {
  for (const [o, lo, hi] of [[{ walk: true }, 1.1, 2.6], [{}, 3.2, 4.1], [{ sprint: true }, 5.2, 6.5]]) { const r = play([[0.5, {}], [3, { z: 1, ...o }]]); assert.ok(r.top > lo && r.top < hi, `${JSON.stringify(o)} top ${r.top}`); const e = play([[2.2, {}]], r.T); assert.ok(e.T.player.speed < 0.25, `stopped ${e.T.player.speed}`); }
});
test('dribble: feet alternate and each touch is on the ball', () => {
  for (const sprint of [false, true]) {
    const r = play([[0.5, {}], [3.5, { z: 1, sprint }]]), t = touches(r); assert.ok(t.length >= (sprint ? 5 : 7), `${t.length} touches`); assert.equal(r.lost, 0);
    for (let i = 1; i < t.length; i++) assert.notEqual(t[i].foot, t[i - 1].foot, `touch ${i}`); for (const e of t) assert.ok(e.gap < 0.03 && e.gap > -0.09, `gap ${e.gap}`);
  }
});
test('planted feet stay put through jogs, sprints, cuts, passes and shots', () => {
  const run = { jog: [[0.5, {}], [3, { z: 1 }], [1.5, {}]], sprint: [[0.5, {}], [3, { z: 1, sprint: true }], [1.5, {}]], cuts: [[0.5, {}], [1.5, { z: 1 }], [1.5, { x: 1 }], [1.5, { x: -1 }], [1.5, { z: -1 }]], sprintCuts: [[0.5, {}], [2, { z: 1, sprint: true }], [2, { x: 1, sprint: true }], [2, { x: -1, sprint: true }]], pass: [[0.5, {}], [1, { z: 1 }], [0.1, { z: 1, pass: true }], [2, {}]], shot: [[0.5, {}], [1.5, { z: 1 }], [0.6, { z: 1, shoot: true }], [2, {}]] };
  for (const [n, p] of Object.entries(run)) { const r = play(p); console.log(`  ${n}: planted boot moves ${(r.slide * 1000).toFixed(1)} mm/frame at most`); assert.ok(r.slide < 0.012, `${n} ${r.slide}`); assert.equal(r.nan, false); }
});
test('turns from 45 to 180 degrees keep the ball', () => {
  let n = 0; for (const sprint of [false, true]) for (const [x, z] of [[1, 1], [-1, 1], [1, 0], [-1, 0], [1, -1], [-1, -1], [0, -1]]) for (const extra of [0, 0.2, 0.42]) {
    const a = play([[0.5, {}], [2.5 + extra, { z: 1, sprint }]]), r = play([[3, { x, z, sprint }]], a.T), P = r.T.player, l = Math.hypot(x, z), id = `${x},${z} ${sprint} ${extra}`; n++;
    assert.ok(r.far < (sprint ? 2.15 : 1.5), `${id} far ${r.far}`); assert.ok(r.lost < 6, `${id} lost ${r.lost}`); assert.ok((P.v.x * x + P.v.z * z) / l > 2, `${id} heading`); assert.ok(touches(r).length >= 2, `${id} touches`);
  } console.log(`  ${n} turns`);
});
test('pass: struck by the boot and reaches the target', () => {
  const r = play([[0.5, {}], [1, { z: 1 }], [0.1, { z: 1, pass: true }], [4, {}]]), k = r.events.find(e => e.type === 'pass'); assert.ok(k, 'pass'); assert.ok(Math.abs(k.gap) < 0.05, `gap ${k.gap}`); assert.ok(r.events.some(e => e.type === 'target'));
});
test('shot: hold sets the power, contact is on the ball, goal scored', () => {
  const v = [0.1, 0.6].map(h => { const r = play([[0.5, {}], [1.5, { z: 1 }], [h, { z: 1, shoot: true }], [3, {}]]), k = r.events.find(e => e.type === 'shot'); assert.ok(k, `shot ${h}`); assert.ok(Math.abs(k.gap) < 0.05, `gap ${k.gap}`); if (h > 0.5) assert.ok(r.events.some(e => e.type === 'goal')); return k.v; }); assert.ok(v[1] > v[0] + 4, `${v}`);
});
test('reset puts everything back at once', () => {
  const r = play([[0.5, {}], [2, { x: 1, z: 1, sprint: true }]]); r.T.reset(); const P = r.T.player; assert.ok(P.p.length() < 0.01 && P.speed === 0 && r.T.ball.v.length() === 0 && Math.hypot(r.T.ball.p.x, r.T.ball.p.z) < 1); const a = play([[2, { z: 1 }]], r.T); assert.ok(touches(a).length >= 2);
});
test('half a minute of random input stays sane', () => {
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, parts = []; for (let i = 0; i < 70; i++) { const a = rnd() * 6.283, go = rnd() > 0.2; parts.push([0.15 + rnd() * 0.6, { x: go ? Math.sin(a) : 0, z: go ? Math.cos(a) : 0, sprint: rnd() > 0.6, pass: rnd() > 0.85, shoot: rnd() > 0.85 }]); }
  const r = play(parts); assert.equal(r.nan, false); assert.ok(r.top < 8.5, `top ${r.top}`); assert.ok(r.depth > -0.03, `boot depth ${r.depth}`);
});
