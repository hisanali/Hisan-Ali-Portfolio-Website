import test from 'node:test'; import assert from 'node:assert/strict'; import { P, motion } from './load.mjs';
test('every run-up meets the ball with the boot, on a planted foot', () => { const b = new P.Ball(); b.ahead = (t, o) => o.copy(b.p); const k = new P.Kicker(motion, b); let gap = 0, slide = 0, late = 0, n = 0;
  for (let ax = -5; ax <= 5.01; ax += .25) for (const idle of [40, 200, 431]) { k.stage(); for (let i = 0; i < idle; i++) k.tick(1 / 120); let hit = false, t = 0, s = 0; const was = {}; k.go({ x: ax, power: .7, launch() { hit = true; } }); while (!hit && t < 4) { k.tick(1 / 120); t += 1 / 120; for (const f of 'lr') { const F = k.foot[f]; if (F.lock && was[f]) s += Math.hypot(F.last.x - was[f].x, F.last.z - was[f].z); was[f] = F.lock ? F.last.clone() : null; } for (const e of k.events) if (e.type === 'shot') gap = Math.max(gap, e.gap); } n++; slide = Math.max(slide, s); late = Math.max(late, t); }
  console.log(`${n} run-ups: boot-to-ball gap at most ${(gap * 1000).toFixed(1)} mm, planted foot moves at most ${(slide * 100).toFixed(1)} cm, contact within ${late.toFixed(2)} s`); assert.ok(gap < .015); assert.ok(slide < .06); assert.ok(late < 1.6); });
test('the keeper reaches both ways, but not everywhere', () => { for (const s of [-1, 1]) { const g = new P.Game(motion, { seed: 3 }); g.start(1); while (g.phase !== 'live') g.step(); let far = 0, high = 0; g.dive(s * 3.1, 1.3); for (let i = 0; i < 100; i++) { g.step(); for (const p of g.keeper.gp) { far = Math.max(far, p.x * s); high = Math.max(high, p.y); } } assert.ok(far > 2.3 && far < 3.75, `reach ${far}`); assert.ok(high < 3, `height ${high}`); } });
test('a caught ball stays between both gloves, down and back up, and off the grass', () => {
  let caught = 0, apart = 0, inside = 9, low = 9, jump = 0;
  for (const [x, y] of [[1.5, .8], [-1.5, .8], [-.3, 1.3], [.9, .5], [-1.1, 1.4]]) {
    const g = new P.Game(motion, { seed: 5 }), I = n => g.keeper.B[n]; g.start(0); while (g.phase !== 'ready' || g.t < .3) g.step();
    g.wait = 1e9; g.run({ x, y, speed: 15, power: .2, curl: 0, chip: false, meant: 0 }); g.plan = { x, y, at: .3 };
    let n = 0; while (!g.ball.held && n++ < 900) g.step(); if (!g.ball.held) continue; caught++;
    for (let i = 0; i < 20; i++) g.step(); const was = g.ball.p.clone();
    const look = () => { for (const s of 'lr') { const d = g.keeper.gp[I('hand_' + s)].distanceTo(g.ball.p); apart = Math.max(apart, d); inside = Math.min(inside, d); } low = Math.min(low, g.ball.p.y); jump = Math.max(jump, was.distanceTo(g.ball.p)); was.copy(g.ball.p); };
    for (let i = 0; i < 260 && g.phase !== 'ready'; i++) { g.step(); look(); }
    g.keeper.stood(g.ball, 1 / 120); was.copy(g.ball.p); look(); assert.ok(g.keeper.gp[I('head')].y > 1.4, 'back on his feet');
  }
  console.log(`${caught} catches: wrists ${(inside * 100).toFixed(1)} to ${(apart * 100).toFixed(1)} cm from the ball's middle, ball never below ${(low * 100).toFixed(1)} cm, at most ${(jump * 100).toFixed(1)} cm a tick`);
  assert.ok(caught >= 3); assert.ok(inside > .1); assert.ok(apart < .24); assert.ok(low > .105); assert.ok(jump < .06);
});
