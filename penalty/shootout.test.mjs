import assert from 'node:assert/strict'
import { aimShot, trajectory, winner } from './shootout.js'
assert.equal(winner([1, 1, 1], [0, 0, 0]), 1)
assert.equal(winner([0, 0, 0], [1, 1, 1]), -1)
assert.equal(winner([1, 1, 1, 0, 0], [1, 1, 1, 0, 0]), 0)
assert.equal(winner([1, 1, 1, 0, 0, 1], [1, 1, 1, 0, 0]), 0)
assert.equal(winner([1, 1, 1, 0, 0, 1], [1, 1, 1, 0, 0, 0]), 1)
for (const dir of [-1, 0, 1]) {
  const plan = aimShot(true, { x: dir * 2.68, y: 1.42, dir }, 0, () => 0.5)
  for (const power of [0.42, 0.54]) {
    const s = { ...plan, time: power, dive: dir }
    assert.equal(trajectory(s).result, 'Saved')
    assert.equal(trajectory({ ...s, dive: dir ? 0 : 1 }).result, 'Goal')
    assert.equal(trajectory({ ...s, x: 3.72 }).result, 'Woodwork')
    assert.equal(trajectory({ ...s, y: 3 }).result, 'Miss')
    assert.deepEqual(trajectory(s), trajectory(s))
  }
}
console.log('Scoring, sudden death, saves, woodwork, misses and replay passed')
