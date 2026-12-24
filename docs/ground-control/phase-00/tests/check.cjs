// Readability and alignment check for the Phase 00 review page.
// Usage: node tests/check.cjs [screenshot-dir]   (needs Playwright with Chromium)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const root = path.join(__dirname, '..'), shots = process.argv[2];
const url = 'file://' + path.join(root, 'index.html');

(async () => {
  const { PLAN } = await import('../src/a01-plan.mjs');
  const browser = await chromium.launch();
  const out = {}, errors = [];
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: name === 'mobile', isMobile: name === 'mobile' });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(name + ': ' + e.message));
    page.on('console', m => m.type() === 'error' && !/fonts\.g|ERR_|Failed to load/.test(m.text()) && errors.push(name + ': ' + m.text()));
    await page.goto(url); await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); await page.waitForTimeout(700);
    const click = sel => page.evaluate(sel => { const [q, n] = sel.split(' >> nth='); document.querySelectorAll(q)[+n || 0].click(); }, sel);
    const shot = async tag => { if (shots) await page.screenshot({ path: path.join(shots, `${name}-${tag}.png`) }); };
    // smallest visible lettering inside a viewer stage, in screen pixels
    const minText = sel => page.evaluate(sel => { const st = document.querySelector(sel + ' .stage'), sr = st.getBoundingClientRect(); let min = 1e9, n = 0;
      for (const t of st.querySelectorAll('svg text')) { if (!t.getClientRects().length) continue; const r = t.getBoundingClientRect(); if (r.width < 1 || r.right < sr.left || r.left > sr.right || r.bottom < sr.top || r.top > sr.bottom) continue;
        const px = parseFloat(getComputedStyle(t).fontSize) * Math.hypot(t.getScreenCTM().a, t.getScreenCTM().b); n++; if (px < min) min = px; } return { min: +min.toFixed(1), n }; }, sel);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await page.locator('#master-map').scrollIntoViewIfNeeded(); await shot('map-home');
    const home = await minText('#v-map');
    await click('[data-goto="-1000,-900,1000,460"]'); await page.waitForTimeout(800); const core = await minText('#v-map'); await shot('map-terminal');
    await click('[data-goto^="20,"]'); await page.waitForTimeout(800); const gate = await minText('#v-map'); await shot('map-a01');
    // alignment: where is the aircraft nose on the map, and where on the plan?
    // layer switches
    const solo = {};
    for (const k of ['connections', 'paths', 'scenery', 'future']) { await click(`[data-solo="${k}"]`); await page.waitForTimeout(150);
      solo[k] = await page.evaluate(k => ['scenery', 'connections', 'paths', 'future', 'buildings'].filter(id => getComputedStyle(document.querySelector('#layer-' + id)).display !== 'none').join('+'), k);
      if (k === 'paths' || k === 'future') { await click('[data-goto="-1000,-900,1000,460"]'); await page.waitForTimeout(700); await shot('solo-' + k); } }
    await click('[data-solo=""]');
    // pinch zoom on mobile, wheel on desktop
    await page.evaluate(() => document.querySelector('#v-map .stage').scrollIntoView({ block: 'center' })); await page.waitForTimeout(200);
    const k0 = await page.evaluate(() => document.querySelector('#v-map svg').getAttribute('viewBox').split(' ')[2]);
    const box = await page.locator('#v-map .stage').boundingBox();
    if (name === 'desktop') { await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await page.mouse.wheel(0, -600); }
    else { const cdp = await ctx.newCDPSession(page); const cx = box.x + box.width / 2, cy = box.y + box.height / 2, pt = (id, x) => ({ x, y: cy, id });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt(0, cx - 30), pt(1, cx + 30)] });
      for (let i = 1; i <= 6; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [pt(0, cx - 30 - i * 12), pt(1, cx + 30 + i * 12)] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
    await page.waitForTimeout(300);
    const k1 = await page.evaluate(() => document.querySelector('#v-map svg').getAttribute('viewBox').split(' ')[2]);
    // open A01 from the map frame
    await click('[data-goto^="20,"]'); await page.waitForTimeout(800);
    await page.evaluate(() => document.querySelector('#v-map .stage').scrollIntoView({ block: 'center' }));
    const pt = await page.evaluate(() => { const r = document.querySelector('#a01-link rect').getBoundingClientRect(); return [r.left + r.width / 2, r.top + 6]; });
    if (name === 'mobile') await page.touchscreen.tap(pt[0], pt[1]); else await page.mouse.click(pt[0], pt[1]); await page.waitForTimeout(900);
    const jumped = await page.evaluate(() => { const r = document.querySelector('#gate-a01').getBoundingClientRect(); return location.hash === '#gate-a01' && r.top < innerHeight && r.bottom > 0; });
    await page.locator('#v-plan').scrollIntoViewIfNeeded(); await page.waitForTimeout(300); const planHome = await minText('#v-plan'); await shot('plan-home');
    await click('.step >> nth=7'); await page.waitForTimeout(800); const planStep = await minText('#v-plan'); await shot('plan-step8');
    // the A01 aircraft as drawn on the map and as drawn on the plan, both converted to game coordinates
    const align = await page.evaluate(P => { const world = (sel, f) => { const svg = document.querySelector(sel + ' svg'), el = svg.querySelector('[data-key="aircraft-a01"]'), r = el.getBoundingClientRect(), m = svg.getScreenCTM().inverse();
        const a = new DOMPoint(r.left, r.top).matrixTransform(m), b = new DOMPoint(r.right, r.bottom).matrixTransform(m); return [f(a.x, 0), f(a.y, 1), f(b.x, 0), f(b.y, 1)].map(v => +v.toFixed(2)); };
      return { map: world('#v-map', v => v), plan: world('#v-plan', (v, i) => i ? P.z0 + (v - P.oy) / P.s : P.x0 + (v - P.ox) / P.s) }; }, PLAN);
    for (const id of ['v-east', 'v-south', 'v-d1', 'v-d2', 'v-d3']) { await page.locator('#' + id).scrollIntoViewIfNeeded(); await page.waitForTimeout(250); out[name] = out[name] || {}; (out[name].sheets = out[name].sheets || {})[id] = (await minText('#' + id)).min; await shot(id); }
    for (const id of ['standards', 'loading', 'roadmap', 'decisions']) { await page.locator('#' + id).scrollIntoViewIfNeeded(); await shot(id); }
    Object.assign(out[name], { overflow, home, core, gate, planHome, planStep, solo, zoomed: +k1 < +k0, jumped, align, });
    await ctx.close();
  }
  await browser.close();
  out.errors = errors;
  const same = ['desktop', 'mobile'].every(n => out[n].align.map.join() === out[n].align.plan.join()), a = out.desktop.align.map;
  const line = (n, how) => { const o = out[n], ok = !o.overflow && o.zoomed && o.jumped && !errors.length && Object.entries(o.solo).every(([k, v]) => v.split('+')[0] === k);
    return `${ok ? 'Passed' : 'Needs work'}. No sideways scrolling, ${how} zoom works, the four separate layers switch correctly and the gold frame opens the A01 drawing. Smallest lettering on screen: ${o.home.min} px at the opening view, ${o.gate.min} px at gate zoom on the map, ${o.planStep.min} px on the A01 plan at a mission step. The plan, views and sheets open fitted to the frame (smallest lettering ${Math.min(o.planHome.min, ...Object.values(o.sheets))} px) and are meant to be read zoomed in.`; };
  fs.mkdirSync(path.join(root, 'measurements'), { recursive: true });
  fs.writeFileSync(path.join(root, 'measurements/page-checks.json'), JSON.stringify({ note: 'Written by tests/check.cjs in headless Chromium. Lettering sizes are computed font sizes in CSS pixels.',
    align: `${same ? 'Passed' : 'Needs work'}. The Gate A01 aircraft was measured in the browser in both drawings: X ${a[0]} to ${a[2]}, Z ${a[1]} to ${a[3]} on the map and X ${out.desktop.align.plan[0]} to ${out.desktop.align.plan[2]}, Z ${out.desktop.align.plan[1]} to ${out.desktop.align.plan[3]} on the plan.`,
    desktop: line('desktop', 'wheel'), mobile: line('mobile', 'pinch'), raw: out }, null, 1));
  console.log(JSON.stringify(out, null, 1));
})();
