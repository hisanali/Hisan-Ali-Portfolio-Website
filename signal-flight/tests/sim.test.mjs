// node --test signal-flight/tests/sim.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {create, step, autopilot, gates, hit, TUNE, line} from '../src/sim.js';

test('the racing line itself touches nothing', () => { const bad = line.filter((p) => hit(p.x, p.y, p.alt)); assert.equal(bad.length, 0, JSON.stringify(bad.slice(0, 3))); });
test('the autopilot flies three clean laps through every gate', () => {
  const s = create(); let t = 0; const seen = [];
  while (!s.finished && t < 900) { step(s, autopilot(s), 1 / 60); t += 1 / 60; s.events.splice(0).forEach((e) => seen.push(e)); }
  assert.ok(s.finished, `not finished: lap ${s.lap}, next gate ${gates[s.next].n}, at ${Math.round(s.x)},${Math.round(s.y)},${Math.round(s.alt)}; ${JSON.stringify(seen.filter((e) => e.type !== 'gate').slice(0, 6))}`);
  assert.equal(s.missed, 0); assert.equal(s.hits, 0); assert.equal(s.cleared, 16 * TUNE.laps);
  s.laps.forEach((lap) => assert.ok(lap > 130 && lap < 180, `lap ${lap}`));
  console.log('laps', s.laps.map((l) => l.toFixed(1)).join(' '), 'score', s.score);
});
test('flying past a gate outside its opening is a miss with a penalty', () => {
  const s = create(); for (let i = 0; i < 600 && !s.missed; i += 1) step(s, {turn: 0, climb: 0.9}, 1 / 60);
  assert.equal(s.missed, 1); assert.equal(s.penalty, TUNE.missPenalty); assert.equal(s.streak, 0);
});
test('hitting something costs a shield and puts the jet back on the line', () => {
  const s = create(); let e = []; for (let i = 0; i < 600 && !s.hits; i += 1) { step(s, {turn: 0, climb: -1}, 1 / 60); e = e.concat(s.events.splice(0)); }
  assert.equal(s.hits, 1); assert.equal(s.shields, TUNE.shields - 1); assert.ok(e.some((x) => x.type === 'hit')); assert.ok(s.alt > 10);
});
test('the bridge deck is solid and the air under it is open', () => { assert.equal(hit(2200, 2800, 66), 'bridge'); assert.equal(hit(2200, 2800, 31), null); });
test('a crash just short of a gate never puts the jet past that gate', () => {
  for (const turn of [0, 0.4, -0.4]) { const s = create(); for (let i = 0; i < 60 * 3; i += 1) step(s, {turn, climb: 0.2}, 1 / 60); for (let i = 0; i < 600 && !s.hits; i += 1) step(s, {turn: 0, climb: -1}, 1 / 60);
    assert.equal(s.hits, 1); const g = gates[s.next]; assert.ok((s.x - g.x) * g.nx + (s.y - g.y) * g.ny < 0, 'jet is still before gate ' + g.n);
    let t = 0; while (!s.finished && t < 900) { step(s, autopilot(s), 1 / 60); t += 1 / 60; } assert.ok(s.finished, 'race can still be finished'); }
});
test('the race starts rolling about 400 m before gate 06 and a lap is sixteen gates', async () => {
  const {START, FIRST, place} = await import('../src/sim.js'); const s = create(), g = gates[FIRST]; assert.equal(g.n, 6); const d = Math.hypot(s.x - g.x, s.y - g.y, s.alt - g.alt); assert.ok(d > 380 && d < 440, 'distance ' + d);
  assert.equal(hit(s.x, s.y, s.alt), null); let laps = 0, t = 0; while (laps < 1 && t < 300) { step(s, autopilot(s), 1 / 60); t += 1 / 60; s.events.splice(0).forEach((e) => { if (e.type === 'lap') laps += 1; }); } assert.equal(s.passed, 16); assert.equal(s.next, FIRST);
  assert.equal(place(create(), 30).next, 2); assert.equal(place(create(), 60).next, 3); assert.ok(START > 0);
});
test('Classic: the jet waits for the first lift, then falls; taps keep it flying through 64 gates as it speeds up', async () => {
  const {tapper, MODES} = await import('../src/sim.js'); let s = create('classic'); for (let i = 0; i < 240; i += 1) step(s, {lift: false}, 1 / 120); assert.equal(s.finished, false, 'no gravity before the first lift'); assert.equal(s.off, 0);
  step(s, {lift: true}, 1 / 120); let t = 0; while (!s.finished && t < 20) { step(s, {lift: false}, 1 / 120); t += 1 / 120; } assert.ok(s.finished && t < 8, 'one lift and then nothing ends the run'); assert.ok(s.events.some((e) => e.type === 'down'));
  s = create('classic'); t = 0; while (!s.finished && s.cleared < 64 && t < 900) { step(s, tapper(s), 1 / 120); t += 1 / 120; } assert.equal(s.cleared, 64); assert.equal(s.finished, false); assert.equal(Math.round(s.speed), MODES.classic.max); assert.equal(s.score, 64);
  s = create('classic'); step(s, {lift: true}, 1 / 120); for (let i = 0; i < 2000 && !s.finished; i += 1) step(s, {lift: i % 30 === 0}, 1 / 120); assert.ok(s.finished, 'lifting without pause climbs out of the gate or into something');
});
test('Expert: nothing levels the jet, throttle holds, gates are true size, and the course can be flown clean', async () => {
  const {MODES} = await import('../src/sim.js'); let s = create('expert'); for (let i = 0; i < 60; i += 1) step(s, {turn: 1}, 1 / 120); const bank = s.bank; assert.ok(bank > 0.8); for (let i = 0; i < 120; i += 1) step(s, {}, 1 / 120); assert.ok(Math.abs(s.bank - bank) < 1e-9, 'bank stays where it was left');
  s = create('expert'); for (let i = 0; i < 240; i += 1) step(s, {boost: true}, 1 / 120); const thr = s.throttle; assert.ok(thr > 0.9); step(s, {}, 1 / 120); assert.equal(s.throttle, thr); assert.equal(MODES.expert.gateScale, 1); assert.equal(s.shields, 1);
  s = create('expert'); let t = 0; while (!s.finished && t < 900) { step(s, autopilot(s), 1 / 120); t += 1 / 120; } assert.ok(s.finished); assert.equal(s.cleared, 48); assert.equal(s.hits, 0);
});
