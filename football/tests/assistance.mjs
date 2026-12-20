import assert from 'node:assert/strict'
import { Vector3 } from '../../evermile/vendor/three.module.js'
import { Match } from '../play.js'

function start(size) {
  const game = new Match(
    size,
    4,
    () => {},
    () => {},
  )
  game.state = 'live'
  return game
}

for (const size of [5, 7, 11]) {
  for (let i = 0; i < 16; i++) {
    const input = new Vector3(Math.sin((i * Math.PI) / 8), 0, Math.cos((i * Math.PI) / 8))
    for (const kind of ['pass', 'through', 'lob']) {
      const game = start(size)
      const passer = game.owner
      game.button(kind, input)
      let receiver
      for (let frame = 0; frame < 470; frame++) {
        game.step(1 / 120, input, false)
        receiver ??= game.target
        if (game.owner && game.owner !== passer) break
      }
      assert.ok(receiver)
      assert.equal(game.owner === receiver && game.selected === receiver, true, [size, i, kind].join(' '))
    }
  }
  const game = start(size)
  const passer = game.owner
  const aim = new Vector3(1, 0, 0)
  game.button('oneTwo', aim)
  for (let i = 0; i < 60 && !game.target; i++) game.step(1 / 120, aim, false)
  const receiver = game.target
  assert.ok(receiver && passer.runUntil > game.time)
  game.button('pass', aim.negate())
  assert.equal(game.pending?.player === receiver, true)
  for (let i = 0; i < 400 && game.last !== receiver; i++) game.step(1 / 120, aim, false)
  assert.equal(game.last === receiver, true, 'queued pass released')
}
console.log('144 held-direction passes and three queued combinations passed')
