// Plays the real page with mouse, touch and keyboard. Needs Playwright and a server for the repository root:
//   node tests/browser.cjs http://localhost:8123/table-tennis/
const { chromium } = require('playwright'), assert = require('node:assert/strict')
const url = process.argv[2] || 'http://localhost:8123/table-tennis/'
const args = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']
async function open(b, o = {}, settings) {
  const c = await b.newContext({ viewport: { width: 640, height: 360 }, ...o }), p = await c.newPage(); p.errs = []; await c.route('**/gtm.js*', r => r.fulfill({ body: '' })) // the site's own analytics tag is not part of this test
  p.on('pageerror', e => p.errs.push(e.message)); p.on('requestfailed', r => p.errs.push(r.url())); p.on('response', r => { if (r.status() >= 400) p.errs.push(r.status() + ' ' + r.url()) })
  await p.addInitScript(s => { localStorage.setItem('games.keep', 'x'); if (s) localStorage.setItem('tt.settings', JSON.stringify(s)) }, settings)
  await p.goto(url); await p.waitForFunction(() => document.body.dataset.mode === 'title', null, { timeout: 60000 }); return p
}
// where on the screen the paddle must be, and how long is left
const aim = (p, touch) => p.evaluate(touch => {
  const { game: g, hall: h } = __tt, q = g.pred; if (g.state !== 'incoming' || !q) return { state: g.state, fed: g.fed }
  const w = innerWidth, H = innerHeight, left = q.at - g.t
  const v = h.lookAt.clone().set(q.x, q.z, 1.6).project(h.cam); return { left, x: touch ? w / 2 + v.x / 2 * w / 1.14 : (v.x + 1) / 2 * w, y: (1 - v.y) / 2 * H + (touch ? Math.min(104, H * 0.22) : 0), fed: g.fed }
}, touch)
;(async () => {
  const b = await chromium.launch({ args }), jobs = {
    async mouse() {
      const p = await open(b); await p.click('#play'); const end = Date.now() + 32000
      while (Date.now() < end) { const a = await aim(p); if (a.left < 0.13) { for (let i = 1; i < 5; i++) await p.mouse.move(a.x, a.y + 14 - i * 12) } else if (a.x) await p.mouse.move(a.x, a.y + 14); else await p.waitForTimeout(16) }
      return p
    },
    async touch() {
      const p = await open(b, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }); await p.tap('#play')
      const c = await p.context().newCDPSession(p), t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] }); await t('touchStart', 200, 640); const end = Date.now() + 32000
      while (Date.now() < end) { const a = await aim(p, true); if (a.left < 0.13) { for (let i = 1; i < 5; i++) await t('touchMove', a.x, a.y + 20 - i * 18) } else if (a.x) await t('touchMove', a.x, a.y + 20); else await p.waitForTimeout(16) }
      await t('touchEnd'); return p
    },
    async keys() {
      const p = await open(b, {}, { lang: 'ar', hand: 'left' }); assert.equal(await p.evaluate(() => document.documentElement.dir), 'rtl'); await p.focus('#play'); await p.keyboard.press('Enter'); const end = Date.now() + 32000; let n = 0
      while (Date.now() < end) {
        const s = await p.evaluate(() => { const g = __tt.game; return g.state === 'incoming' && g.pred ? { dx: g.pred.x - g.hand.x, left: g.pred.at - g.t, fed: g.fed } : null })
        if (!s) { await p.waitForTimeout(16); continue }
        const k = s.dx > 0.08 ? 'ArrowRight' : s.dx < -0.08 ? 'ArrowLeft' : null; for (const q of ['ArrowRight', 'ArrowLeft']) if (q !== k) await p.keyboard.up(q); if (k) await p.keyboard.down(k)
        if (s.left < 0.25 && n !== s.fed) { n = s.fed; await p.keyboard.press('KeyA') }
      }
      await p.keyboard.press('Escape'); assert.equal(await p.evaluate(() => document.body.dataset.mode), 'pause'); return p
    },
  }
  const out = await Promise.all(Object.entries(jobs).map(async ([k, f]) => { const p = await f(); const r = await p.evaluate(() => ({ good: __tt.game.good, fed: __tt.game.fed, keep: localStorage.getItem('games.keep'), keys: Object.keys(localStorage) })); return [k, r, p.errs] }))
  await b.close(); let bad = 0
  for (const [k, r, e] of out) { const ok = r.good / (r.fed - 1) >= 0.5 && r.fed > 4 && !e.length && r.keep === 'x' && r.keys.every(x => x === 'games.keep' || x.startsWith('tt.')); if (!ok) bad++; console.log(ok ? 'ok ' : 'BAD', k, JSON.stringify(r), e.join(' | ')) }
  process.exit(bad)
})()
