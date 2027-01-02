// Two real pages play each other through a stand-in for the realtime service, with a realistic delay.
//   node tests/friend.cjs http://localhost:8123/table-tennis/ [folder for pictures]
const { chromium } = require('playwright'), assert = require('node:assert/strict')
const url = process.argv[2] || 'http://localhost:8123/table-tennis/', pics = process.argv[3], DELAY = 60
const LIB = `export function createClient(){ return { removeChannel: async c => c.close(), channel(name, o){ const key = o.config.presence.key, bc = new BroadcastChannel(name), seen = {}; let sync = () => {}, msg = () => {}, me = null
  bc.onmessage = ({ data: d }) => setTimeout(() => { if (d.k === 'track') { const fresh = !seen[d.key]; seen[d.key] = [d.me]; if (fresh && me) bc.postMessage({ k: 'track', key, me }); sync() } else if (d.k === 'bye') { delete seen[d.key]; sync() } else msg({ payload: d.payload }) }, ${DELAY})
  const ch = { on(t, f, cb){ if (t === 'presence') sync = cb; else msg = cb; return ch }, presenceState: () => seen, subscribe(cb){ setTimeout(() => cb('SUBSCRIBED'), 50); return ch }, async track(m){ me = m; seen[key] = [m]; bc.postMessage({ k: 'track', key, me }); sync() }, async send(m){ window.__sent = (window.__sent || 0) + 1; bc.postMessage({ k: 'm', payload: m.payload }) }, close(){ bc.postMessage({ k: 'bye', key }); bc.close() } }
  addEventListener('pagehide', () => bc.postMessage({ k: 'bye', key })); return ch } } }`
// plays by pointing at the predicted ball and stroking in time, inside the page so a slow picture does not matter
const BOT = miss => `(() => { const n = {}; setInterval(() => {}, 1e6); const g0 = () => __tt.game; const t = g0().constructor.prototype; const tick = g0().tick.bind(g0()); g0().tick = function () { const g = this
  if (g.state === 'serve') { g.point(0.2, 1, 0, 0); if (g.t - g.since > 0.9 && !g.tossed) g.stroke('top') }
  else if (g.state === 'incoming' && g.pred) { if (n.s !== g.seq) { n.s = g.seq; n.ok = Math.random() > ${miss} } const left = g.pred.at - g.t, on = n.ok && left < 0.08 && left > -0.05; g.point(g.pred.x + (n.ok ? 0 : 0.9), g.pred.z, 0, on ? 2 : 0) } else g.point(0.2, 1, 0, 0)
  tick() } })()`
;(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] })
  const c = await b.newContext({ viewport: { width: 420, height: 760 }, deviceScaleFactor: 1, hasTouch: true }); const errs = []
  await c.route('**/evermile/vendor/realtime-client.js', r => r.fulfill({ contentType: 'text/javascript', body: LIB })); await c.route('**/gtm.js*', r => r.fulfill({ body: '' })); await c.route('**/api/multiplayer/config', r => r.fulfill({ json: { url: 'x', publishableKey: 'y' } }))
  const open = async u => { const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && !/Failed to load/.test(m.text()) && errs.push(m.text())); await p.goto(u); await p.waitForFunction(() => ['title', 'lobby'].includes(document.body.dataset.mode), null, { timeout: 90000 }); return p }
  const shot = async (p, n) => pics && p.screenshot({ path: `${pics}/f_${n}.png` }), mode = p => p.evaluate(() => document.body.dataset.mode)
  const A = await open(url); await A.click('.friend'); await shot(A, 'start'); await A.click('#create'); await A.waitForFunction(() => document.querySelector('#lobbyState').textContent.startsWith('Waiting')); await shot(A, 'wait')
  const code = await A.textContent('#roomCode'); assert.match(code, /^[A-Z2-9]{6}$/); assert.ok(A.url().includes('room=' + code))
  const B = await open(A.url()); assert.equal(await mode(B), 'lobby'); assert.equal(await B.inputValue('#code'), code); await B.click('#joinForm button')
  for (const p of [A, B]) await p.waitForFunction(() => document.body.dataset.mode === 'play' && __tt.game.seq > 0, null, { timeout: 30000 })
  await A.waitForFunction(() => __tt.game.state === 'serve'); await A.waitForTimeout(600); await shot(A, 'serve'); await shot(B, 'receive')
  await A.evaluate(BOT(0.15)); await B.evaluate(BOT(0.35)); await B.waitForFunction(() => __tt.game.state === 'incoming' && __tt.game.bounced, null, { timeout: 40000 }); await shot(B, 'rally'); await A.waitForTimeout(12000)
  const S = p => p.evaluate(() => ({ score: __tt.game.me ? [...__tt.game.score].reverse() : __tt.game.score, seq: __tt.game.seq, rtt: __tt.game.rtt, sent: __sent, state: __tt.game.state })), s1 = await S(A); console.log('after rallying', JSON.stringify([s1, await S(B)])); assert.ok(s1.seq > 6)
  // the friend reloads: the score must still be there
  const before = await A.evaluate(() => __tt.game.score); await B.reload(); await B.waitForFunction(() => document.body.dataset.mode === 'lobby', null, { timeout: 90000 }); await A.waitForFunction(() => document.querySelector('#sayA').textContent.includes('left')); await shot(A, 'left')
  await B.click('#joinForm button'); await B.waitForFunction(() => document.body.dataset.mode === 'play' && __tt.game.seq > 1, null, { timeout: 30000 }); await B.evaluate(BOT(0.35)); await B.waitForTimeout(6000)
  const [x, y] = [await A.evaluate(() => [__tt.game.score, __tt.game.seq]), await B.evaluate(() => [__tt.game.score, __tt.game.seq])]; console.log('after a reload', JSON.stringify([before, x, y])); assert.ok(y[0][0] + y[0][1] >= before[0] + before[1])
  // jump to the last point
  await A.evaluate(() => { const g = __tt.game; g.score = [10, 2]; g.award(0, 'missed') }); for (const p of [A, B]) await p.waitForFunction(() => document.body.dataset.mode === 'end', null, { timeout: 20000 }); await shot(A, 'won'); await shot(B, 'lost')
  assert.equal(await A.textContent('#endTitle'), 'You won'); assert.equal(await B.textContent('#endTitle'), 'Your friend won')
  await B.click('#rematch'); for (const p of [A, B]) await p.waitForFunction(() => document.body.dataset.mode === 'play' && __tt.game.score.every(v => !v), null, { timeout: 20000 })
  await B.click('#pause'); await shot(B, 'pause'); await B.click('#menu .leave'); assert.equal(await mode(B), 'title'); assert.ok(!B.url().includes('room=')); await B.click('#play'); await B.waitForFunction(() => __tt.game.fed > 0, null, { timeout: 15000 }); await shot(B, 'practice')
  await b.close(); console.log(errs.length ? 'ERRORS ' + errs.join(' | ') : 'ok, no page errors'); process.exit(errs.length ? 1 : 0)
})().catch(e => { console.error(e); process.exit(1) })
