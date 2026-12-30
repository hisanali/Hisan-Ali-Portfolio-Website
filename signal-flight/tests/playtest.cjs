// Headless playtest. From the repo root: `python3 -m http.server 8917`, then `node signal-flight/tests/playtest.cjs [shots-dir]`.
// Time is stepped by hand and most draws are skipped, so it runs on a software renderer.
const { chromium, devices } = require('playwright');
const URL = process.env.SF_URL || 'http://127.0.0.1:8917/signal-flight/', shots = process.argv[2];
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const open = async (o = {}, q = '?dev&manual&q=low') => { const p = await (await browser.newContext({ viewport: { width: 960, height: 540 }, ...o })).newPage(), errs = [], sent = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || /GL_INVALID|NaN/.test(m.text())) errs.push(m.text()); }); p.on('request', r => sent.push(r.url()));
    await p.goto(URL + q); await p.waitForFunction(() => document.documentElement.dataset.ready, null, { timeout: 60000 }); return { p, errs, sent }; };
  const run = (p, secs, draw = false) => p.evaluate(([n, d]) => { for (let i = 0; i < n; i++) SF.tick(1 / 60, d && i === n - 1); }, [Math.round(secs * 60), draw]);

  { // start screen, then a full watched race to the finish
    const { p, errs, sent } = await open();
    ok(await p.isVisible('#start') && await p.isEnabled('#b-start'), 'start screen is ready');
    ok(sent.every(u => u.startsWith(URL.replace(/signal-flight\/$/, ''))), 'nothing is fetched from another site');
    await p.evaluate(() => SF.begin(true));
    let laps = [];
    for (let i = 0; i < 60; i++) { await run(p, 10); const r = await p.evaluate(() => ({ lap: SF.s.lap, hits: SF.s.hits, missed: SF.s.missed, laps: SF.s.laps.slice(), t: SF.s.time })); if (r.hits || r.missed) { ok(false, 'watched lap stayed clean: ' + JSON.stringify(r)); break; } laps = r.laps; if (r.lap >= 2) break; }
    ok(laps.length >= 2 && laps.every(l => l > 130 && l < 180), 'the demo pilot laps cleanly: ' + laps.map(l => l.toFixed(1)).join(', '));
    ok(!errs.length, 'no page errors in the watched race ' + errs.slice(0, 3).join(' | ')); await p.context().close();
  }
  { // flying by keyboard: W climbs, S dives, D turns right, pause, a crash costs a shield, and a played race ends on the results card
    const { p, errs } = await open();
    await p.click('#b-start'); ok(await p.isHidden('#start') && await p.isVisible('#hud'), 'Start race shows the flight display');
    const a0 = await p.evaluate(() => SF.s.alt); await p.keyboard.down('KeyW'); await run(p, 1.5); await p.keyboard.up('KeyW'); const a1 = await p.evaluate(() => SF.s.alt); ok(a1 > a0 + 15, `W climbs (${a0.toFixed(0)} to ${a1.toFixed(0)} m)`);
    await p.keyboard.down('KeyS'); await run(p, 1); await p.keyboard.up('KeyS'); const a2 = await p.evaluate(() => SF.s.alt); ok(a2 < a1 + 8 && await p.evaluate(() => SF.s.pitch < 0), 'S dives');
    const h0 = await p.evaluate(() => SF.s.heading); await p.keyboard.down('KeyD'); await run(p, 1); await p.keyboard.up('KeyD'); ok(await p.evaluate(h => SF.s.heading > h + 0.3, h0), 'D turns right');
    await p.keyboard.press('KeyP'); ok(await p.isVisible('#pause'), 'P pauses'); await p.click('#b-resume'); ok(await p.isHidden('#pause'), 'Resume returns to the flight');
    await p.keyboard.press('KeyC'); ok(await p.evaluate(() => SF.opt.cam !== 'chase'), 'C changes the camera');
    await p.keyboard.down('KeyS'); for (let i = 0; i < 40 && !(await p.evaluate(() => SF.s.hits)); i++) await run(p, 0.25); await p.keyboard.up('KeyS'); ok(await p.evaluate(() => SF.s.hits === 1 && SF.s.shields === 2 && SF.s.alt > 8), 'hitting the sea costs a shield and puts the jet back on course');
    if (shots) { await run(p, 2, true); await p.screenshot({ path: shots + '/desk.png' }); }
    // hand the rest of the race to the same pilot the demo uses, as the player
    await p.evaluate(async () => { const sim = await import('./src/sim.js'); for (let i = 0; i < 60 * 900 && !SF.s.finished; i++) sim.step(SF.s, sim.autopilot(SF.s), 1 / 60); SF.s.events.length = 0; SF.s.events.push({ type: 'finish' }); SF.tick(1 / 60); });
    ok(await p.evaluate(() => SF.s.finished && SF.s.lap === 3), 'the race reaches its third lap after a crash');
    ok(await p.isVisible('#end') && /\d:\d\d\.\d/.test(await p.textContent('#e-time')), 'a finished race shows the results: ' + (await p.textContent('#e-time')) + ', ' + (await p.textContent('#e-table')).replace(/\s+/g, ' ').slice(0, 120));
    if (shots) await p.screenshot({ path: shots + '/end.png' });
    await p.click('#b-again'); ok(await p.evaluate(() => SF.state === 'fly' && SF.s.lap === 0 && SF.s.score === 0), 'Fly again starts a fresh race');
    ok(!errs.length, 'no page errors while playing ' + errs.slice(0, 3).join(' | ')); await p.context().close();
  }
  for (const [name, dev] of [['phone upright', devices['iPhone 13']], ['phone sideways', devices['iPhone 13 landscape']]]) { // touch
    const { p, errs } = await open({ ...dev }); const vw = dev.viewport;
    const fits = async (sel) => p.evaluate(([s, w, h]) => [...document.querySelectorAll(s)].filter(e => e.offsetParent).every(e => { const r = e.getBoundingClientRect(); return r.left >= -1 && r.top >= -1 && r.right <= w + 1 && r.bottom <= h + 1; }), [sel, vw.width, vw.height]);
    ok(await fits('#start .card, #start button'), name + ': start card fits the screen'); if (shots) await p.screenshot({ path: `${shots}/${name.replace(' ', '-')}-start.png` });
    await p.tap('#b-start'); ok(await p.isVisible('#stick') && await p.isVisible('#b-boost'), name + ': stick and buttons show');
    ok(await fits('#top, #left, #right, #stick, .tb, #mini'), name + ': flight display fits the screen');
    const over = await p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom, n = ['#stick', '#b-boost', '#b-brake', '#b-cam', '#left', '#right', '#top', '#mini'], out = []; for (let i = 0; i < n.length; i++) for (let j = i + 1; j < n.length; j++) if (hit(r(n[i]), r(n[j]))) out.push(n[i] + n[j]); return out; });
    ok(!over.length, name + ': nothing on the flight display overlaps ' + over.join(' '));
    const box = await p.locator('#stick').boundingBox(), a0 = await p.evaluate(() => SF.s.alt), h0 = await p.evaluate(() => SF.s.heading);
    await p.evaluate(([x, y]) => { const e = document.querySelector('#stick'), ev = (t, cx, cy) => e.dispatchEvent(new PointerEvent(t, { pointerId: 7, clientX: cx, clientY: cy, bubbles: true })); e.setPointerCapture = () => {}; ev('pointerdown', x, y); ev('pointermove', x + 40, y - 40); }, [box.x + box.width / 2, box.y + box.height / 2]);
    await run(p, 1.5, true); ok(await p.evaluate(([a, h]) => SF.s.alt > a + 8 && SF.s.heading > h + 0.2, [a0, h0]), name + ': pushing the stick up and right climbs and turns right');
    if (shots) await p.screenshot({ path: `${shots}/${name.replace(' ', '-')}.png` });
    ok(!errs.length, name + ': no page errors ' + errs.slice(0, 3).join(' | ')); await p.context().close();
  }
  await browser.close(); console.log(bad ? `\n${bad} failed` : '\nall passed'); process.exit(bad ? 1 : 0);
})();
