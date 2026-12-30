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
    for (let i = 0; i < 40 && await p.evaluate(() => SF.view.loaded < 1); i++) await run(p, 0.1); ok(await p.evaluate(() => SF.view.loaded === 1 && SF.view.stats.sectors > 0), 'all scenery sectors finish building: ' + JSON.stringify(await p.evaluate(() => [SF.view.stats.first, SF.view.stats.sectors])) + ' ms to first picture and to all sectors');
    await p.click('#b-start'); ok(await p.isHidden('#start') && await p.isVisible('#cine') && await p.isHidden('#hud') && await p.evaluate(() => SF.state === 'cine'), 'Start race plays the opening');
    await run(p, 9, true); if (shots) await p.screenshot({ path: shots + '/opening.png' }); await run(p, 10.5); ok(await p.evaluate(() => SF.state === 'cine'), 'the opening is still running at 19.5 seconds'); await run(p, 0.7);
    const ho = await p.evaluate(() => { const g = SF.gates[SF.s.next]; return { state: SF.state, n: g.n, d: Math.hypot(g.x - SF.s.x, g.y - SF.s.y, g.alt - SF.s.alt), t: SF.s.time, hits: SF.s.hits }; });
    ok(ho.state === 'fly' && ho.n === 6 && ho.d > 300 && ho.d < 480 && ho.t < 0.5 && await p.isVisible('#hud') && await p.isHidden('#cine'), `it hands over to the player at 20 seconds, ${ho.d.toFixed(0)} m before gate 06`);
    await p.evaluate(() => SF.startRace()); ok(await p.evaluate(() => SF.state === 'fly'), 'the opening plays once; later starts go straight to the race');
    ok(await p.evaluate(() => SF.sound.ready), 'sound starts with the first press of Start');
    ok(await p.evaluate(() => SF.ghost && SF.ghost.kind === 'pace' && SF.rec && SF.view.ghostJet.visible === false), 'with no best run yet, a pace jet is armed'); await run(p, 0.5, true); ok(await p.evaluate(() => SF.view.ghostJet.visible), 'the pace jet is drawn once flying');
    const a0 = await p.evaluate(() => SF.s.alt); await p.keyboard.down('KeyW'); await run(p, 1.2); await p.keyboard.up('KeyW'); const a1 = await p.evaluate(() => SF.s.alt); ok(a1 > a0 + 15, `W climbs (${a0.toFixed(0)} to ${a1.toFixed(0)} m)`);
    await p.keyboard.down('KeyS'); await run(p, 0.7); await p.keyboard.up('KeyS'); const a2 = await p.evaluate(() => SF.s.alt); ok(a2 < a1 + 8 && await p.evaluate(() => SF.s.pitch < 0), 'S dives');
    const h0 = await p.evaluate(() => SF.s.heading); await p.keyboard.down('KeyD'); await run(p, 0.7); await p.keyboard.up('KeyD'); ok(await p.evaluate(h => SF.s.heading > h + 0.15 && SF.s.hits === 0, h0), 'D turns right');
    await p.keyboard.press('KeyP'); ok(await p.isVisible('#pause'), 'P pauses'); await p.click('#b-resume'); ok(await p.isHidden('#pause'), 'Resume returns to the flight');
    await p.keyboard.press('KeyC'); ok(await p.evaluate(() => SF.opt.cam !== 'chase'), 'C changes the camera');
    await p.keyboard.down('KeyS'); for (let i = 0; i < 40 && !(await p.evaluate(() => SF.s.hits)); i++) await run(p, 0.25); await p.keyboard.up('KeyS'); ok(await p.evaluate(() => SF.s.hits === 1 && SF.s.shields === 2 && SF.s.alt > 8), 'hitting the sea costs a shield and puts the jet back on course');
    if (shots) { await run(p, 2, true); await p.screenshot({ path: shots + '/desk.png' }); }
    // hand the rest of the race to the same pilot the demo uses, as the player
    await p.evaluate(async () => { const sim = await import('./src/sim.js'); for (let i = 0; i < 60 * 900 && !SF.s.finished; i++) sim.step(SF.s, sim.autopilot(SF.s), 1 / 60); SF.s.events.length = 0; SF.s.events.push({ type: 'finish' }); SF.tick(1 / 60); });
    ok(await p.evaluate(() => SF.s.finished && SF.s.lap === 3), 'the race reaches its third lap after a crash');
    const md = await p.textContent('#e-medal'), tot = await p.evaluate(() => SF.s.time + SF.s.penalty); ok(await p.isVisible('#e-medal') && md === (tot <= 435 ? 'Gold' : tot <= 465 ? 'Silver' : 'Bronze') && /Next medal|Top medal/.test(await p.textContent('#e-table')), `a ${tot.toFixed(0)} second race earns ${md} and shows the next target`);
    ok(await p.evaluate(() => SF.store.get('best2', null) === SF.s.time + SF.s.penalty && SF.s.splits.length === 48), 'the best time and 48 split times are kept');
    ok(await p.isVisible('#end') && /\d:\d\d\.\d/.test(await p.textContent('#e-time')), 'a finished race shows the results: ' + (await p.textContent('#e-time')) + ', ' + (await p.textContent('#e-table')).replace(/\s+/g, ' ').slice(0, 120));
    if (shots) await p.screenshot({ path: shots + '/end.png' });
    await p.click('#b-again'); ok(await p.evaluate(() => SF.state === 'fly' && SF.s.lap === 0 && SF.s.score === 0), 'Fly again starts a fresh race');
    await p.evaluate(async () => { const sim = await import('./src/sim.js'); window.runPilot = (secs) => { for (let i = 0; i < secs * 120 && !SF.s.finished; i++) { sim.step(SF.s, sim.autopilot(SF.s), 1 / 120); } }; });
    // the first race above was not recorded sample by sample (it was fast-forwarded), so record a real one through the game loop
    await p.evaluate(() => { SF.store.set('best2', null); SF.store.set('ghost.arcade', null); SF.begin(false); const real = SF.input.read; SF.input.read = () => ({ ...real(), ...window.pilot() }); }); await p.evaluate(async () => { const sim = await import('./src/sim.js'); window.pilot = () => sim.autopilot(SF.s); });
    for (let i = 0; i < 60 && await p.evaluate(() => SF.state === 'fly'); i++) await run(p, 10);
    const saved = await p.evaluate(() => { const g = SF.store.get('ghost.arcade', null); return g ? { bytes: g.data.length, splits: g.splits.length, t: SF.s.time } : null; }); ok(saved && saved.splits === 48 && saved.bytes > 20000 && saved.bytes < 90000, 'a race flown through the game loop saves a ghost: ' + JSON.stringify(saved));
    await p.click('#b-again'); ok(await p.evaluate(() => SF.ghost.kind === 'best'), 'the next race runs against that ghost'); await run(p, 8, true);
    const gap = await p.evaluate(() => { const g = SF.view.ghostJet.position, s = SF.s; return SF.view.ghostJet.visible ? Math.hypot(g.x - s.x, g.z - s.y, g.y - s.alt) : -1; }); ok(gap >= 0 && gap < 40, `flown the same way, the ghost stays alongside (${gap.toFixed(1)} m apart after 8 seconds)`);
    ok(/on your best/.test(await p.textContent('#note')), 'gates show the gap to the best run: ' + (await p.textContent('#note'))); if (shots) await p.screenshot({ path: shots + '/ghost.png' });
    await p.keyboard.press('KeyP'); await p.click('#o-ghost'); await p.click('#b-resume'); await run(p, 0.2, true); ok(await p.evaluate(() => !SF.view.ghostJet.visible), 'the ghost can be turned off'); await p.evaluate(() => { SF.input.read = () => ({ turn: 0, climb: 0 }); });
    ok(!errs.length, 'no page errors while playing ' + errs.slice(0, 3).join(' | ')); await p.context().close();
  }
  { // modes and options
    const { p, errs } = await open(); await p.evaluate(() => { SF.opt.intro = false; });
    ok(await p.getAttribute('#modes [data-mode=arcade]', 'aria-pressed') === 'true', 'Arcade is the mode selected at first');
    await p.click('#modes [data-mode=classic]'); ok(/Tap to lift/.test(await p.textContent('#mode-text')) && /lift/.test(await p.textContent('#keys-desk')), 'choosing Classic explains tap to lift');
    await p.click('#b-start'); ok(await p.evaluate(() => SF.state === 'fly' && SF.s.mode === 'classic') && await p.isHidden('#box-lap') && await p.isHidden('#shields'), 'Classic starts with no lap or shield display');
    await run(p, 1.5); ok(await p.evaluate(() => !SF.s.finished && SF.s.off === 0), 'Classic waits for the first lift');
    for (let i = 0; i < 1000 && await p.evaluate(() => SF.s.cleared < 3 && !SF.s.finished); i++) { if (await p.evaluate(() => !SF.s.live || (SF.s.off < -1 && SF.s.vy < 0))) { await p.keyboard.down('Space'); await run(p, 0.05); await p.keyboard.up('Space'); } await run(p, 0.05); }
    ok(await p.evaluate(() => SF.s.cleared >= 3 && !SF.s.finished), 'tapping Space carries the jet through three gates ' + JSON.stringify(await p.evaluate(() => [SF.s.cleared, SF.s.finished, SF.state, SF.s.off | 0]))); if (shots) { await run(p, 0.05, true); await p.screenshot({ path: shots + '/classic.png' }); }
    await run(p, 6); ok(await p.isVisible('#end') && /gates?$/.test(await p.textContent('#e-time')) && await p.isHidden('#b-free') && await p.isHidden('#e-medal') && /Bronze is 16 gates/.test(await p.textContent('#e-table')), 'letting go ends the run and shows the result: ' + (await p.textContent('#e-time')) + ', ' + (await p.textContent('#e-tag')));
    await p.click('#b-modes'); ok(await p.isVisible('#start'), 'Change mode returns to the start card'); await p.click('#modes [data-mode=expert]'); await p.click('#b-start');
    ok(await p.evaluate(() => SF.s.mode === 'expert' && SF.s.shields === 1 && !SF.view.guide.visible), 'Expert starts with one shield and no guide line');
    await p.keyboard.down('KeyD'); await run(p, 0.4); await p.keyboard.up('KeyD'); const bk = await p.evaluate(() => SF.s.bank); await run(p, 0.5); ok(bk > 0.5 && await p.evaluate(b => Math.abs(SF.s.bank - b) < 1e-6, bk), 'in Expert, D rolls right and the bank stays when released');
    await p.keyboard.down('KeyV'); await run(p, 0.1, true); const dot = await p.evaluate(() => { const c = SF.view.camera, d = c.getWorldDirection(c.position.clone()), s = SF.s; return d.x * Math.sin(s.heading) - d.z * Math.cos(s.heading); }); await p.keyboard.up('KeyV'); ok(dot < -0.5, 'holding V looks back');
    await p.keyboard.press('KeyP'); for (const [id, want] of [['o-invert', 'S climbs, W dives'], ['o-lefty', 'Right'], ['o-contrast', 'On'], ['o-large', 'Large'], ['o-speed', '85%']]) { await p.click('#' + id); ok((await p.textContent('#' + id)) === want, `the ${id.slice(2)} option changes to "${want}"`); }
    ok(await p.evaluate(() => document.documentElement.classList.contains('large') && SF.view.look.contrast), 'large text and high-contrast gates take effect'); if (shots) await p.screenshot({ path: shots + '/options.png' });
    await p.click('#b-resume'); const a0 = await p.evaluate(() => SF.s.pitch); await p.keyboard.down('KeyS'); await run(p, 0.4, true); await p.keyboard.up('KeyS'); ok(await p.evaluate(a => SF.s.pitch > a + 0.1, a0), 'with pitch keys swapped, S climbs'); if (shots) await p.screenshot({ path: shots + '/contrast.png' });
    ok(!errs.length, 'no page errors across modes and options ' + errs.slice(0, 3).join(' | ')); await p.context().close();
  }
  for (const [name, dev] of [['phone upright', devices['iPhone 13']], ['phone sideways', devices['iPhone 13 landscape']]]) { // touch
    const { p, errs } = await open({ ...dev }, '?dev&manual&q=low&perf'); const vw = dev.viewport;
    const fits = async (sel) => p.evaluate(([s, w, h]) => [...document.querySelectorAll(s)].filter(e => e.offsetParent).every(e => { const r = e.getBoundingClientRect(); return r.left >= -1 && r.top >= -1 && r.right <= w + 1 && r.bottom <= h + 1; }), [sel, vw.width, vw.height]);
    ok(await fits('#start .card, #start button'), name + ': start card fits the screen'); if (shots) await p.screenshot({ path: `${shots}/${name.replace(' ', '-')}-start.png` });
    await p.tap('#b-start'); await run(p, 1, true); ok(await p.isVisible('#b-skip'), name + ': the opening shows a Skip button'); if (shots) await p.screenshot({ path: `${shots}/${name.replace(' ', '-')}-opening.png` }); await p.tap('#b-skip'); ok(await p.evaluate(() => SF.state === 'fly') && await p.isVisible('#stick') && await p.isVisible('#b-boost'), name + ': Skip goes to the race; stick and buttons show');
    ok(await fits('#top, #left, #right, #stick, .tb, #mini'), name + ': flight display fits the screen');
    const over = await p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom, n = ['#stick', '#b-boost', '#b-brake', '#b-cam', '#left', '#right', '#top', '#mini'], out = []; for (let i = 0; i < n.length; i++) for (let j = i + 1; j < n.length; j++) if (hit(r(n[i]), r(n[j]))) out.push(n[i] + n[j]); return out; });
    ok(!over.length, name + ': nothing on the flight display overlaps ' + over.join(' '));
    await p.evaluate(() => { SF.perf.t = 1; SF.perf.n = 30; }); 
    const box = await p.locator('#stick').boundingBox(), a0 = await p.evaluate(() => SF.s.alt), h0 = await p.evaluate(() => SF.s.heading);
    await p.evaluate(([x, y]) => { const e = document.querySelector('#stick'), ev = (t, cx, cy) => e.dispatchEvent(new PointerEvent(t, { pointerId: 7, clientX: cx, clientY: cy, bubbles: true })); e.setPointerCapture = () => {}; ev('pointerdown', x, y); ev('pointermove', x + 40, y + 40); }, [box.x + box.width / 2, box.y + box.height / 2]);
    await run(p, 0.9, true); ok(await p.evaluate(([a, h]) => SF.s.alt > a + 5 && SF.s.heading > h + 0.12, [a0, h0]), name + ': sliding the stick down and right climbs and turns right');
    if (shots) await p.screenshot({ path: `${shots}/${name.replace(' ', '-')}.png` });
    await p.evaluate(() => { SF.opt.lefty = true; SF.paint(); }); const sb = await p.locator('#stick').boundingBox(); ok(sb.x > vw.width / 2 && !(await p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom, n = ['#stick', '#b-boost', '#b-brake', '#b-cam', '#left', '#right', '#top', '#mini']; for (let i = 0; i < n.length; i++) for (let j = i + 1; j < n.length; j++) if (hit(r(n[i]), r(n[j]))) return true; return false; })), name + ': the stick can move to the right side without overlaps');
    await p.evaluate(() => { SF.opt.lefty = false; SF.mode = 'classic'; SF.begin(false); }); ok(await p.isHidden('#stick') && await p.isHidden('#b-boost'), name + ': Classic hides the stick and buttons'); await p.tap('#view'); await run(p, 0.1); ok(await p.evaluate(() => SF.s.live === true && SF.s.vy > 0), name + ': a tap anywhere lifts the jet');
    ok(!errs.length, name + ': no page errors ' + errs.slice(0, 3).join(' | ')); await p.context().close();
  }
  await browser.close(); console.log(bad ? `\n${bad} failed` : '\nall passed'); process.exit(bad ? 1 : 0);
})();
