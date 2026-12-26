// Everything that opens over the city: it all closes at one place, in the same four ways, and nothing
// is said over it. `npm run dev`, then npm run test:panels (side, up or desk for one shape of screen;
// talk for the chat and the list of people, which needs npm run dev:rooms too).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL || 'http://localhost:5183/', only = process.argv.slice(2);
const SHAPES = { side: [844, 390, true], up: [390, 844, true], desk: [1280, 720, false] };
const problems = [], errors = [];
const check = (ok, text, more) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${text}${!ok && more !== undefined ? ' — ' + JSON.stringify(more) : ''}`); if (!ok) problems.push(text); };
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

async function open(shape, query) {
  const [width, height, touch] = SHAPES[shape], page = await (await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch })).newPage();
  page.on('pageerror', e => errors.push(e.message)); page.setDefaultTimeout(20000); await page.goto(url + query);
  if (query.includes('meet')) { const box = page.locator('input[name=who], input[name=name]').first(); await box.fill('Mira'); await page.locator('.t-go').click(); }
  await page.waitForFunction(() => window.__valley?.frames?.count > 1, null, { timeout: 100000 });
  // The city goes on, but is not painted: only the page is looked at here.
  await page.evaluate(() => { __valley.stage.render = () => {}; }); return { page, touch };
}
/** The middle of a button, and whether a finger there would find it. */
const spot = (page, q) => page.evaluate(q => { const e = [...document.querySelectorAll(q)].find(e => e.getClientRects().length), r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return { x, y, w: r.width, free: e.contains(document.elementFromPoint(x, y)) }; }, q);
const up = (page, q) => page.evaluate(q => [...document.querySelectorAll(q)].some(e => e.getClientRects().length && getComputedStyle(e).opacity > 0.5 && !e.hidden && !(e.matches('.sheet') && !e.classList.contains('on')) && !(e.matches('.side') && !e.classList.contains('open'))), q);
const settle = page => page.waitForTimeout(450);

/** Each way of closing, on each panel. */
async function closes(page, touch, name, panel, button, head, show, menu, outside = true) {
  const gone = async how => { await settle(page); check(!(await up(page, panel)), `${name}: ${how} closes it`); };
  await show(); await settle(page); const b = await spot(page, button);
  check(Math.hypot(b.x - menu.x, b.y - menu.y) < 3 && b.free && b.w >= 44, `${name}: its button is where the menu button is`, { b, menu });
  await (touch ? page.touchscreen.tap(menu.x, menu.y) : page.mouse.click(menu.x, menu.y)); await gone('that button');
  check(!(await up(page, '.side, .sheet, .vl-map, .chat')), `${name}: and nothing opens in its place`);
  await show(); await settle(page); await page.keyboard.press('Escape'); await gone('Escape');
  if (touch && head) {
    await show(); await settle(page); const client = await page.context().newCDPSession(page), h = await page.evaluate(q => { const r = [...document.querySelectorAll(q)].find(e => e.getClientRects().length).getBoundingClientRect(); return { x: r.left + r.width * .45, y: r.top + r.height / 2 }; }, head);
    const finger = async far => { await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: h.x, y: h.y }] }); for (let i = 1; i <= 8; i++) { await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: h.x + far * i / 8, y: h.y }] }); await page.waitForTimeout(30); } await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
    await finger(18); await settle(page); check(await up(page, panel), `${name}: a small slip of the finger leaves it open`);
    await finger(140); await gone('a swipe');
  }
  if (outside) { await show(); await settle(page); const { width, height } = page.viewportSize(), at = [width < height ? width / 2 : 12, height - 8]; if (await page.evaluate(([x, y, q]) => !document.elementFromPoint(x, y)?.closest(q), [...at, panel])) { await (touch ? page.touchscreen.tap(...at) : page.mouse.click(...at)); await gone('a press beside it'); } }
}

async function solo(shape) {
  const { page, touch } = await open(shape, '?world=valley&fresh&quiet&day&own=bakery&at=87,47,3.1'); console.log(`-- ${shape}`);
  const press = q => page.locator(q).first()[touch ? 'tap' : 'click'](), menu = await spot(page, '.vl-menu'), openMenu = () => press('.vl-menu');
  await closes(page, touch, 'menu', '.side', '.menu-head button', '.menu-head', openMenu, menu);
  for (const which of ['settings', 'missions']) await closes(page, touch, which, '.sheet', '.sheet-close', '.sheet-head', async () => { await openMenu(); await press(`[data-open=${which}]`); }, menu, shape !== 'up');
  // Settings and missions are kept in pages, with the whole row of them in sight.
  for (const which of ['settings', 'missions']) {
    await openMenu(); await settle(page); await press(`[data-open=${which}]`); await settle(page); const names = await page.locator('.page-tabs [data-page]').evaluateAll(es => es.map(e => e.dataset.page)), bad = [], seen = new Set();
    for (const n of names) { await press(`.page-tabs [data-page="${n}"]`); await page.waitForTimeout(120); const r = await page.evaluate(n => { const b = document.querySelector('.sheet.on .sheet-body'), t = document.querySelector(`.page-tabs [data-page="${n}"]`), q = t.getBoundingClientRect(); return { text: b.innerText, wide: b.scrollWidth - b.clientWidth, tab: q.height, out: q.right > innerWidth + 1 || q.left < -1 }; }, n); if (r.wide > 1 || r.tab < 40 || r.out || r.text.length < 20) bad.push([n, r.wide, r.tab, r.out]); seen.add(r.text); }
    check(names.length === 5 && seen.size === 5 && !bad.length, `${which}: five pages, each its own and none too wide`, { names, bad });
    await press('.sheet-back'); await settle(page); check(await up(page, '.side') && !(await up(page, '.sheet')), `${which}: the arrow goes back to the menu`); await page.keyboard.press('Escape'); await settle(page);
  }
  for (const trip of ['tobus', 'totrain', 'toplane']) {
    await openMenu(); await settle(page); await press('[data-open=rides]'); await settle(page); await press(`[data-act=${trip}]`); await settle(page);
    const way = await page.evaluate(() => { const v = __valley; for (let i = 0; i < 30; i++) v.advance(1 / 30); const g = document.querySelector('.vl-guide'); return g && g.getClientRects().length ? g.innerText.replace(/\s+/g, ' ') : ''; });
    check(!!way && !(await up(page, '.sheet')), `ride: ${trip} shows the way (${way})`, way); if (way) await press('.vl-halt').catch(() => {}); await settle(page);
  }
  await closes(page, touch, 'map', '.vl-map', '.vl-close', '', () => press('.vl-mini'), menu, false);

  // The open panel follows the game, but a button is never swapped for another under the finger.
  await openMenu(); await press('[data-open=upgrades]'); await settle(page);
  const news = () => page.evaluate(() => { const { folks } = window.__valley.shops.home; folks.built(); return true; });
  const held = await page.evaluate(() => { const b = window.__held = document.querySelector('.sheet.on .sheet-body button'); b.scrollIntoView({ block: 'center' }); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' })); return !!b; });
  let told = true; for (let i = 0; i < 6; i++) { told &&= await news(); await page.waitForTimeout(200); }
  check(held && told && await page.evaluate(() => window.__held.isConnected), 'news from the shops never swaps a button under the finger');
  await page.evaluate(() => { const g = window.__valley.shops.save; g.playerUp.playerSpeed = (g.playerUp.playerSpeed ?? 0) + 1; dispatchEvent(new PointerEvent('pointerup', { pointerType: 'touch' })); }); await news(); await page.waitForTimeout(1200);
  check(!(await page.evaluate(() => window.__held.isConnected)), 'and the panel catches up once the finger is lifted'); await press('.sheet-close'); await settle(page);

  await press('.vl-mini'); await settle(page); const small = touch;
  check((await up(page, '.vl-places')) === !small, small ? 'the map opens clear, with its list folded' : 'the map opens with its list beside it');
  if (small) { await press('.vl-tabs button >> nth=1'); await settle(page); check(await up(page, '.vl-places'), 'a tab unfolds the list'); }
  else await press('.vl-tabs button >> nth=1');
  await press('.vl-places button'); await settle(page);
  check(await up(page, '.vl-card') && (await up(page, '.vl-places')) === !small, 'choosing a shop shows its card' + (small ? ' and folds the list' : ''));
  const over = await page.evaluate(() => { const list = ['.vl-close', '.vl-find', '.vl-zoom', '.vl-card'].map(q => [q, document.querySelector(q).getBoundingClientRect()]), bad = []; list.forEach(([q, a], i) => { if (a.left < 0 || a.top < 0 || a.right > innerWidth || a.bottom > innerHeight) bad.push(q + ' leaves the screen'); list.slice(i + 1).forEach(([p, b]) => { if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) bad.push(`${q} and ${p}`); }); }); return bad; });
  check(!over.length, 'nothing on the map lies over anything else', over);
  await press('.vl-go'); await settle(page); check(!(await up(page, '.vl-map')) && await up(page, '.vl-guide'), '“Guide me there” puts the map away and starts the route');

  await press('.vl-mini'); await (touch ? page.touchscreen.tap(menu.x, menu.y) : page.mouse.click(menu.x, menu.y)); await settle(page);
  check(!(await up(page, '.side')), 'a press while the map is opening never opens the menu behind it'); if (await up(page, '.vl-map')) await press('.vl-close');
  await settle(page);

  // What the city says waits for a panel to close.
  await page.evaluate(() => { const n = __valley.notices; n.queue.length = 0; n.until = 0; n.tick(performance.now()); });
  await openMenu(); await settle(page); await page.evaluate(() => __valley.tell('A test of the news', 'gold')); await settle(page);
  check(!(await up(page, '.vl-toast.on')), 'news waits while the menu is open'); await press('.menu-head button');
  check(await page.waitForFunction(() => { const e = document.querySelector('.vl-toast.on'); return e?.textContent === 'A test of the news'; }, null, { timeout: 5000, polling: 60 }).then(() => true, () => false), 'and is told once it closes');
  const under = await page.evaluate(() => { __valley.say('A plot is for sale on Park Road, across from Central Park: build your own home there', 9); const t = document.querySelector('.vl-toast').getBoundingClientRect(); return ['.vl-place', '.vl-mini', '.vl-menu', '.vl-guide', '.hud-top .pill', '.hud-top .level'].filter(q => [...document.querySelectorAll(q)].some(e => { const r = e.getBoundingClientRect(); return r.width && Math.min(r.right, t.right) - Math.max(r.left, t.left) > 1 && Math.min(r.bottom, t.bottom) - Math.max(r.top, t.top) > 1; })); });
  check(!under.length, 'a long message covers nothing in the corners', under); await page.evaluate(() => __valley.tell('More news')); await page.evaluate(() => { __valley.notices.until = 0; }); await settle(page);
  await openMenu(); await settle(page); check(!(await up(page, '.vl-toast.on')), 'news steps aside when a panel comes over it');
  await page.context().close();
}

async function talk() {
  const { page, touch } = await open('side', '?world=valley&meet'); console.log('-- talk'); await page.locator('.chat-open').waitFor(); await settle(page);
  const press = q => page.locator(q).first().tap(), menu = await spot(page, '.vl-menu');
  await closes(page, touch, 'chat', '.chat', '.chat-close', '.chat header', () => press('.chat-open'), menu);
  await closes(page, touch, 'people', '.room-details', '.room-details form button', '.room-details h2', () => press('.online-chip'), menu);
  await page.context().close();
}
for (const [name, run] of Object.entries({ side: () => solo('side'), up: () => solo('up'), desk: () => solo('desk'), talk })) if (!only.length || only.includes(name)) await run().catch(e => check(false, `${name} ran to the end`, e.message.slice(0, 300)));
check(!errors.length, 'no errors on the page', errors.slice(0, 3)); await browser.close();
if (problems.length) { console.error(`\n${problems.length} failed`); process.exit(1); } console.log('\nall good');
