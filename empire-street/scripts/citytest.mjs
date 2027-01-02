// Exploring together, as two people see it: in from the start screen, no business anywhere, every shop
// open with something on the counter, chat, people's cards, and a private city with a code. Needs the
// game (npm run dev) and the room server (npm run dev:rooms). `node scripts/citytest.mjs shops`: one part.
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('playwright-core')); }
const BASE = process.env.BASE_URL ?? 'http://localhost:5183/', only = process.argv.slice(2), out = 'artifacts/city'; mkdirSync(out, { recursive: true });
const launch = () => chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
// Two people are two browsers, so that neither waits for the other's picture.
const browser = await launch(), other = only.length && !only.some(o => o === 'people' || o === 'private' || o === 'drive') ? browser : await launch(); let turn = 0;
let failed = 0; const errors = [];
const check = (ok, text, more = '') => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${text}${!ok && more !== '' ? ' — ' + (typeof more === 'string' ? more : JSON.stringify(more)) : ''}`); };
const until = async (page, fn, arg, ms = 12_000) => page.waitForFunction(fn, arg, { timeout: ms, polling: 100 }).then(() => true, () => false);
async function person(name, { size = [844, 390], touch = true, query = '?world=valley&meet&quickdoors', look = 7, saves = {}, before } = {}) {
  const context = await (turn++ % 2 ? other : browser).newContext({ viewport: { width: size[0], height: size[1] }, hasTouch: touch, isMobile: touch });
  await context.addInitScript(saves => { for (const [k, v] of Object.entries(saves)) if (localStorage.getItem(k) === null) localStorage.setItem(k, v); sessionStorage.setItem('es-turned', '1'); if (!localStorage.getItem('empire-street-prefs')) localStorage.setItem('empire-street-prefs', '{"wide":false}'); }, saves);
  const page = await context.newPage(); page.on('pageerror', e => errors.push(`${name}: ${e.message}`)); page.setDefaultTimeout(25_000);
  await page.goto(BASE + query); if (before) await before(page);
  const box = page.locator('input[name=who], input[name=name]').first(); await box.waitFor(); await box.fill(name);
  await page.locator('[name=look]').first().evaluate((e, n) => { if (!document.querySelector(`[name=look][value="${n}"]`)) e.value = n; }, look); await page.locator(`input[name=look][value="${look}"]`).check({ force: true }); await page.locator('.t-go').click();
  await page.waitForFunction(() => window.__valley?.frames?.count > 1, undefined, { timeout: 100_000 });
  await still(page); return page;
}
/** What is checked is what the page does; the city is only painted for a picture. */
const still = page => page.evaluate(() => { const { stage } = window.__valley; stage.drawn = stage.render; stage.render = () => {}; });
const shot = async (page, name) => { await page.evaluate(() => { const { stage } = window.__valley; stage.drawn(16, 0.016); stage.drawn(16, 0.016); }); await page.screenshot({ path: `${out}/${name}.png` }); };
/** Anything of the game's own that covers something else, leaves the screen or is too small to press. */
const crowding = page => page.evaluate(() => {
  const list = ['.vl-place', '.vl-mini', '.vl-menu', '.room-wave', '.chat-open', '.vl-mic', '.online-chip', '.vl-car', '.vl-bike', '.vl-snack', '.vl-pad button', '.vl-helm', '.vl-speed', '.vl-guide', '.goal', '.hud-top .pill', '.vl-stick'].flatMap(q => [...document.querySelectorAll(q)].map(e => ({ q, e, r: e.getBoundingClientRect() }))).filter(o => o.r.width && getComputedStyle(o.e).visibility !== 'hidden');
  const bad = [];
  for (const { q, e, r } of list) {
    if (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) bad.push(`${q} leaves the screen`);
    if (e.tagName === 'BUTTON' && (r.width < 43 || r.height < 43)) bad.push(`${q} is ${Math.round(r.width)}×${Math.round(r.height)}`);
  }
  list.forEach((a, i) => list.slice(i + 1).forEach(b => { if (!a.e.contains(b.e) && !b.e.contains(a.e) && Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 1 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 1) bad.push(`${a.q} over ${b.q}`); }));
  const covered = list.reduce((sum, o) => sum + o.r.width * o.r.height, 0) / innerWidth / innerHeight;
  return { bad, covered };
});
const parts = {
  /** The start screen on a phone held sideways, on a first visit, with nothing of the site's over it. */
  async start() {
    for (const [w, h] of [[844, 390], [667, 375], [390, 844], [360, 640], [1280, 720]]) {
      const context = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 1000 }), page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
      // The site's own notice, as the finished page has it.
      const own = readFileSync('../site-activity.js', 'utf8'), here = '/^\\/empire-street(?:\\/|$)/.test(path)'; if (!own.includes(here)) throw Error('the site no longer leaves the game alone');
      await context.route('**/site-activity.js', r => r.fulfill({ body: own.replace(here, 'true'), contentType: 'text/javascript' })); await context.route('**/journey-privacy.css*', r => r.fulfill({ path: '../journey-privacy.css', contentType: 'text/css' }));
      await context.addInitScript(() => addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.src = '/site-activity.js'; document.head.append(s); }));
      await page.goto(BASE); await page.waitForSelector('.journey-privacy', { state: 'attached' }); await page.locator('.t-way').first().waitFor();
      const free = q => page.evaluate(q => [...document.querySelectorAll(q)].filter(e => { e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return [[.5, .5], [.08, .5], [.9, .5], [.5, .12], [.5, .88]].some(([x, y]) => { const at = document.elementFromPoint(r.left + r.width * x, r.top + r.height * y); return !at || !(e === at || e.contains(at)); }); }).map(e => e.textContent.trim().slice(0, 30)), q);
      const ways = await page.locator('.t-way').allTextContents(); check(ways.length === 3 && !(await free('.t-way, .t-foot button')).length, `${w}×${h}: three ways in, nothing over them`, await free('.t-way, .t-foot button'));
      check(!(await page.locator('.jp-panel').isVisible()), `${w}×${h}: the cookie card stays away on a first visit`); await page.screenshot({ path: `${out}/start-${w}.png` });
      await page.locator('.jp-open').click(); const card = await page.locator('.jp-panel').boundingBox(); check(card && card.x >= 0 && card.y >= 0 && card.x + card.width <= w && card.y + card.height <= h && await page.evaluate(() => !localStorage.getItem('portfolio-journey-choice')), `${w}×${h}: it opens when asked, on the screen, with nothing chosen beforehand`, card);
      await page.screenshot({ path: `${out}/cookies-${w}.png` }); await page.mouse.click(w / 2, 6); check(!(await page.locator('.jp-panel').isVisible()), `${w}×${h}: a tap beside it puts it away`);
      await page.locator('.jp-open').click(); await page.locator('[data-choice=basic]').click(); check(!(await page.locator('.jp-panel').isVisible()) && await page.evaluate(() => JSON.parse(localStorage.getItem('portfolio-journey-choice')).allowed === false), `${w}×${h}: a choice is kept`);
      await page.goto(BASE + '?world=valley&online'); await page.locator('.room-go').waitFor(); await page.waitForSelector('.journey-privacy', { state: 'attached' }); await page.waitForTimeout(200);
      check(!(await free('.room-go, .room-modes button, input[name=name]')).length, `${w}×${h}: “Create and enter” can be pressed`, await free('.room-go, .room-modes button, input[name=name]'));
      const seen = await page.evaluate(() => { document.querySelector('.t-col').scrollTop = 0; const r = document.querySelector('.room-go').getBoundingClientRect(); return r.bottom <= innerHeight; }); check(seen, `${w}×${h}: and is in view without scrolling`);
      await page.screenshot({ path: `${out}/lobby-${w}.png` }); await context.close();
    }
  },
  /** A phone is played on its side: upright it shows only how to turn it. */
  async turn() {
    const gate = p => p.locator('dialog.turn[open]').isVisible();
    for (const [w, h, touch, wanted] of [[390, 844, true, true], [360, 640, true, true], [430, 932, true, true], [844, 390, true, false], [820, 1180, true, false], [700, 900, false, false]]) {
      const context = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch }), page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
      await page.goto(BASE + '?turn'); await page.locator('.t-way').first().waitFor({ state: 'attached' }); check(await gate(page) === wanted, `${w}×${h}${touch ? '' : ' with a mouse'}: ${wanted ? 'asked to turn the phone' : 'straight in'}`);
      if (wanted) {
        await page.screenshot({ path: `${out}/turn-${w}.png` }); await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await page.waitForTimeout(150); check(await gate(page), `${w}×${h}: it cannot be put away`);
        const box = await page.locator('dialog.turn').boundingBox(); check(box.x <= 0 && box.y <= 0 && box.width >= w && box.height >= h, `${w}×${h}: and covers the whole screen`, box);
        await page.setViewportSize({ width: h, height: w }); check(await until(page, () => !document.querySelector('dialog.turn[open]')), `${w}×${h}: turned, it is gone`);
      }
      await context.close();
    }
    const context = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }), page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '?world=valley&fresh&turn&day'); await page.waitForFunction(() => window.__valley?.frames?.count > 1, undefined, { timeout: 100_000 }); await still(page);
    await page.keyboard.down('w'); await page.waitForTimeout(400); await page.setViewportSize({ width: 390, height: 844 }); check(await until(page, () => !!document.querySelector('dialog.turn[open]')), 'turned upright in the game: asked to turn it back');
    await page.waitForTimeout(300); const at = await page.evaluate(() => [__valley.player.x, __valley.player.z]); await page.waitForTimeout(900); const now = await page.evaluate(() => [__valley.player.x, __valley.player.z]); check(Math.hypot(at[0] - now[0], at[1] - now[1]) < 0.02, 'and the game waits', [at, now]); await page.keyboard.up('w');
    await page.setViewportSize({ width: 844, height: 390 }); await until(page, () => !document.querySelector('dialog.turn[open]')); await page.keyboard.down('w'); await page.waitForTimeout(1200); await page.keyboard.up('w'); const on = await page.evaluate(() => [__valley.player.x, __valley.player.z]); check(Math.hypot(on[0] - now[0], on[1] - now[1]) > 0.3, 'turned back, it goes on', [now, on]);
    await page.context().close();
  },
  async shops() {
    const kept = JSON.stringify({ marker: 'the business game' }), page = await person('Mira', { saves: { 'empire-valley-shops': kept, 'empire-street-save': kept } });
    const now = await page.evaluate(() => { const v = window.__valley, s = v.shops, seen = q => [...document.querySelectorAll(q)].filter(e => e.offsetWidth).length; return { shut: s.sites.filter(q => !q.owned).length, all: s.sites.length, pads: s.sites.reduce((n, q) => n + q.pads.length, 0) + (s.home.pads?.length ?? 0), locked: s.sites.flatMap(q => [...q.def.stations, ...q.def.staff].filter(d => d.unlock && !q.isUnlocked(d.id)).map(d => q.def.id + '.' + d.id)), money: seen('.pill.cash') + seen('.goal') + seen('.pill.lvl'), menu: [...document.querySelectorAll('.side .side-btn em')].map(e => e.textContent) }; });
    check(now.shut === 0 && now.all > 20, `all ${now.all} shops are open`, now.shut); check(!now.locked.length, 'and fitted out and staffed', now.locked.slice(0, 6)); check(!now.pads, 'nothing is for sale', now.pads); check(!now.money, 'no money, level or goal on the screen', now.money); check(!now.menu.some(m => /Mission|Upgrade|Staff/.test(m)), 'the menu has no business in it', now.menu);
    check(!(await crowding(page)).bad.length, 'the screen is clear', (await crowding(page)).bad);
    const menus = await page.evaluate(async () => {
      const v = window.__valley, wait = ms => new Promise(r => setTimeout(r, ms)), out = { asked: 0, none: [], wrong: [] }, p = v.player;
      for (const s of v.shops.sites) {
        if (!s.services.some(q => (q.def.kind === 'counter' || q.def.kind === 'window') && s.def.products.length && (q.def.menu.length || q.def.browse?.length))) continue;
        const q = s.services.find(q => q.def.kind === 'counter' || q.def.kind === 'window').def, at = s.toWorld({ x: s.def.lotX + q.queue.start[0], z: q.queue.start[1] });
        v.jumpTo(at.x, at.z); p.x = at.x; p.z = at.z; const from = performance.now(); let c; while (!(c = v.shops.counter()) && performance.now() - from < 1500) { p.x = at.x; p.z = at.z; await wait(30); }
        out.asked++; if (!c) { out.none.push(s.def.id); continue; } if (c.shop !== s.def.name || !c.goods.length) out.wrong.push(s.def.id);
      }
      return out;
    });
    check(menus.asked > 8 && !menus.none.length && !menus.wrong.length, `an order can be placed at ${menus.asked} counters`, menus);
    // Ordering with the thumb: walk up, press, choose, eat.
    await page.evaluate(() => { const v = window.__valley, s = v.shops.sites.find(q => q.def.id === 'coffee') ?? v.shops.sites.find(q => q.services[0]?.def.kind === 'counter'), q = s.services.find(q => q.def.kind === 'counter').def, at = s.toWorld({ x: s.def.lotX + q.queue.start[0], z: q.queue.start[1] }); v.jumpTo(at.x, at.z); v.player.x = at.x; v.player.z = at.z; });
    check(await until(page, () => { const b = document.querySelector('.vl-car'); return !b.hidden && b.classList.contains('ready') && b.textContent.includes('Order'); }), 'the large button says Order');
    await page.locator('.vl-car').tap(); await page.locator('.vl-goods button').first().waitFor(); await page.waitForTimeout(400); await shot(page, `order`);
    await page.locator('.vl-goods button').first().tap(); check(await until(page, () => window.__valley.player.stack.count === 1), 'what is chosen is in hand'); check(await until(page, () => !document.querySelector('.vl-snack').hidden), 'and can be enjoyed'); await page.waitForTimeout(500); await shot(page, `holding`);
    await page.locator('.vl-snack').tap(); check(await until(page, () => window.__valley.player.stack.count === 0), 'and is gone when eaten');
    await page.evaluate(() => window.__valley.shops.persist());
    check(await page.evaluate(k => localStorage.getItem('empire-valley-shops') === k && localStorage.getItem('empire-street-save') === k, kept), 'neither business save was touched');
    await page.context().close();
  },
  /** Two people: what each sees of the other. */
  async people() {
    const [a, b] = await Promise.all([person('Noor', { look: 7 }), person('Tomas', { size: [1280, 720], touch: false, look: 13 })]);
    const mate = page => page.evaluate(() => window.__valley.room.mates.size ?? window.__valley.room.mates.length ?? 0);
    check(await until(a, () => /^\d+\/20$/.test(document.querySelector('.online-chip').textContent.trim())), 'the corner says how many are here', await a.locator('.online-chip').textContent());
    check(await until(a, () => [...document.querySelectorAll('.vl-friend')].some(e => e.textContent.includes('Tomas'))) && await until(b, () => [...document.querySelectorAll('.vl-friend')].some(e => e.textContent.includes('Noor'))), 'each has the other’s name', await mate(a));
    // Public talk is by ready-made phrases.
    await a.locator('.chat-open').tap(); await a.locator('.chat').waitFor(); check(!await a.locator('.chat form').isVisible().catch(() => false), 'nothing can be typed in the public city');
    await a.waitForTimeout(300); await shot(a, `chat-phone`); const phrase = (await a.locator('.chat-phrases button').first().textContent()).trim(); await a.locator('.chat-phrases button').first().tap();
    check(await until(b, t => document.querySelector('.chat-feed').textContent.includes(t), phrase), 'a phrase reaches the other', phrase);
    check(await until(b, () => [...document.querySelectorAll('.player-said')].some(e => !e.hidden && e.textContent.trim())), 'and is said over the head'); if (await a.locator('.chat:not([hidden])').count()) await a.locator('.chat-close').tap();
    // The list of people, and a person's card.
    await b.keyboard.press('Escape'); await b.locator('.online-chip').click(); await b.locator('.room-details').waitFor(); await b.waitForTimeout(300); await shot(b, `people`);
    const row = b.locator('.room-details li', { hasText: 'Noor' }); await row.locator('.roster-find').click(); await b.locator('.person:not([hidden])').waitFor(); await b.waitForTimeout(400); { const at = await b.evaluate(() => ['.vl-menu', '.person-close'].map(q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })); check(Math.hypot(at[0][0] - at[1][0], at[0][1] - at[1][1]) < 3, 'a person\'s card closes where the menu button is', at); } check((await b.locator('.person-name strong').textContent()) === 'Noor', 'Find opens their card'); await b.waitForTimeout(400); await shot(b, `person`);
    await b.locator('.person button', { hasText: 'Go straight there' }).click();
    check(await until(b, () => { const v = window.__valley, f = v.friends.list.find(f => f.name === 'Noor'); return f && Math.hypot(f.actor.x - v.player.x, f.actor.z - v.player.z) < 9; }), 'and goes straight to them'); await b.waitForTimeout(900); await shot(b, `met`); await shot(a, `met-phone`);
    if (await b.locator('.person:not([hidden])').count()) await b.locator('.person-close').click();
    await a.evaluate(() => { window.__valley.player.give('burger', 'burger', window.__valley.player); }).catch(() => {});
    await a.locator('.room-wave').tap(); check(await until(b, () => document.querySelector('.player-reaction, .paired-reaction')), 'a wave is seen');
    // Mute.
    await b.locator('.online-chip').click(); await b.locator('.room-details li', { hasText: 'Noor' }).locator('.roster-mute').click(); await b.keyboard.press('Escape'); await b.waitForTimeout(6500);
    await a.locator('.chat-open').tap(); await a.locator('.chat-phrases button').nth(1).tap(); const second = (await a.locator('.chat-phrases button').nth(1).textContent()).trim(); await b.waitForTimeout(1500);
    check(!await b.evaluate(t => document.querySelector('.chat-feed').textContent.includes(t), second), 'a muted person is not heard');
    // Report.
    await b.locator('.online-chip').click(); await b.locator('.room-details li', { hasText: 'Noor' }).locator('.roster-find').click(); await b.locator('.person button', { hasText: 'Report' }).click(); await shot(b, `report`); await b.locator('.person button', { hasText: 'Send report' }).click();
    check(await until(b, () => [...document.querySelectorAll('.toast, .vl-toast')].some(t => /report has been sent/.test(t.textContent))), 'a report is sent, and the player is told');
    if (await a.locator('.chat').isVisible()) await a.locator('.chat-close').tap();
    // Reloading comes back to the same city.
    const city = await a.evaluate(() => window.__valley.room.code); await a.reload(); if (await until(a, () => document.querySelector('input[name=who]'), undefined, 2500)) await a.locator('.t-go').click();
    await a.waitForFunction(() => window.__valley?.frames?.count > 1, undefined, { timeout: 100_000 }); await still(a); check(await a.evaluate(c => window.__valley.room.code === c, city), 'after a reload it is the same city', city);
    await Promise.all([a.context().close(), b.context().close()]);
  },
  /** Vehicles that stand about can be driven by whoever comes along, while others look on. */
  async drive() {
    const [a, b] = await Promise.all([person('Aisha'), person('Bruno', { size: [1280, 720], touch: false, look: 13 })]);
    const beside = kind => a.evaluate(kind => { const v = window.__valley, p = v.player, all = [...v.traffic.parked, ...v.traffic.cars].filter(c => Math.abs(c.v ?? 0) < 0.3);
      for (const c of kind ? all.filter(c => c.role === kind) : all.filter(c => c.off && !c.role)) { const s = Math.sin(c.rot), k = Math.cos(c.rot); p.x = c.x - k * 1.7 + s * 0.3; p.z = c.z + s * 1.7 + k * 0.3; v.settle(); v.time += 0.001; if (v.ride) return [c.x, c.z]; } return null; }, kind);
    const spot = await beside(); check(!!spot, 'in the public city there is a parked car to take', spot);
    check(await until(a, () => /^Drive/.test(window.__valley.handyLabel ?? '') && document.querySelector('.vl-car')?.getClientRects().length > 0), 'the button beside it says Drive', await a.evaluate(() => window.__valley.handyLabel));
    await a.locator('.vl-car').tap(); check(await until(a, () => window.__valley.atWheel?.driving && !window.__valley.boarding, undefined, 40_000), 'one tap and it is at the wheel');
    if (spot) await b.evaluate(([x, z]) => { const v = window.__valley; v.player.x = x + 5; v.player.z = z + 5; v.settle(); }, spot);
    check(await until(b, () => window.__valley.room.cars.some(c => c.driving), undefined, 20_000), 'the other person sees it being driven');
    // A thumb on the accelerator, then on the brake, which backs up when held.
    const from = await a.evaluate(() => { const w = window.__valley.atWheel; return [w.x, w.z]; }), thumb = await a.context().newCDPSession(a); let far = 0;
    for (const pedal of ['.vl-gas', '.vl-stop']) {
      const box = await a.locator(pedal).boundingBox(), touchPoints = [{ x: box.x + box.width / 2, y: box.y + box.height / 2, id: 1 }]; await thumb.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints });
      far = Math.max(far, await a.evaluate(([x, z]) => { const v = window.__valley, w = v.atWheel; let far = 0; for (let i = 0; i < 150; i++) { v.advance(1 / 60); far = Math.max(far, Math.hypot(w.x - x, w.z - z)); } return far; }, from)); await thumb.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints });
    }
    check(far > 2, `and it drives off (${far.toFixed(1)} m)`); await shot(a, 'driving');
    await a.evaluate(() => { const v = window.__valley; v.input.braking = true; for (let i = 0; i < 90; i++) v.advance(1 / 60); v.input.braking = false; v.useVehicle(); });
    check(await until(a, () => !window.__valley.player.carSeat && !window.__valley.boarding, undefined, 40_000), 'and it can be left again');
    const bike = await a.evaluate(() => { const v = window.__valley, p = v.player, q = v.scenery.bikes.all.find(b => !v.borrow.at({ ...p, x: b.x, z: b.z })); p.x = q.x; p.z = q.z + 1; p.y = q.y; v.settle(); v.advance(0.1); const seen = !!v.rack; v.useVehicle(); v.advance(0.3); return seen && p.bikeSelected; });
    check(bike, 'a bicycle at a rack can be ridden'); await Promise.all([a.context().close(), b.context().close()]);
  },
  /** A city of one's own, with typing. */
  async private() {
    const a = await person('Leila', { query: '?world=valley&online&explore&quickdoors', size: [390, 844] }), code = await a.evaluate(() => window.__valley.room.code); check(/^[A-HJ-NP-Z2-9]{6}$/.test(code), 'a private city has a code', code);
    const b = await person('Sam', { query: '?world=valley&quickdoors&room=' + code, touch: false, size: [1280, 720] }); check(await b.evaluate(() => window.__valley.room.city && document.querySelector('.hud').classList.contains('visiting')), 'the code opens the same kind of city');
    await b.keyboard.press('t'); const input = b.locator('.chat input'); await input.waitFor(); await input.fill('Meet me at the beach <b>now</b>'); await input.press('Enter'); await b.waitForTimeout(300); await shot(b, `typed`);
    check(await until(a, () => document.querySelector('.chat-feed').textContent.includes('Meet me at the beach <b>now</b>')), 'typed words arrive as they were written'); await shot(a, `typed-phone`);
    check(!(await crowding(a)).bad.length, 'the upright screen is clear', (await crowding(a)).bad);
    await Promise.all([a.context().close(), b.context().close()]);
  },
  /** On foot, cycling and driving, at every size. */
  async screen() {
    const page = await person('Ida');
    for (const [w, h] of [[844, 390], [667, 375], [640, 360], [390, 844], [360, 640], [820, 1180], [1280, 720]]) {
      await page.setViewportSize({ width: w, height: h });
      for (const way of ['foot', 'bike', 'car']) {
        await page.evaluate(way => { const v = window.__valley, p = v.player; if (p.carSeat && way !== 'car') v.useVehicle(); if (p.cycling !== (way === 'bike')) v.toggleBike(); if (way === 'car' && !p.carSeat) { v.jumpTo(v.car.x + 1.6, v.car.z); p.x = v.car.x + 1.6; p.z = v.car.z; v.refresh(); v.useVehicle(); } }, way); await page.waitForTimeout(700); if (way === 'car') check(await page.evaluate(() => !!window.__valley.player.carSeat), 'in the car');
        const { bad, covered } = await crowding(page); check(!bad.length, `${w}×${h} ${way}: nothing overlaps (${Math.round(covered * 100)}% covered)`, bad); if (w !== 667 && w !== 820) await shot(page, `${way}-${w}`);
      }
    }
    await page.context().close();
  },
};
const run = Object.keys(parts).filter(k => !only.length || only.includes(k));
for (const k of run) { console.log(`— ${k}`); try { await parts[k](); } catch (e) { check(false, `${k} ran to the end`, String(e.message).split('\n').slice(0, 3).join(' ')); } }
check(!errors.length, 'no errors on any page', errors.slice(0, 4)); await Promise.all([browser.close(), other.close()]); console.log(failed ? `${failed} failed` : 'all passed'); process.exit(failed ? 1 : 0);
