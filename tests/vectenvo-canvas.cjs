const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage({ viewport: { width: 1069, height: 881 } });
    p.setDefaultTimeout(2500);
    const errors = [];
    p.on('pageerror', (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    await p.goto((process.env.BASE_URL || 'http://127.0.0.1:8277') + '/vectenvo/?art=hajar');
    const title = p.locator('#paper text').nth(1);
    await title.dblclick();
    await p.fill('#inlineText', 'MUSCAT');
    await p.keyboard.press('Enter');
    assert.equal(await title.textContent(), 'MUSCAT');
    await p.click('#undo');
    assert.equal(await title.textContent(), 'HAJAR');
    await title.dblclick();
    await p.fill('#inlineText', 'Cancel');
    await p.keyboard.press('Escape');
    assert.equal(await title.textContent(), 'HAJAR');
    await p.click('[data-panel=artboards]');
    await p.click('#boardActions button:text-is("Duplicate")');
    assert.equal(await p.locator('.sheet').count(), 2);
    assert.equal(await p.locator('#paper text').count(), 8);
    await p.click('#boardActions button:text-is("Options…")');
    await p.fill('[name=titleText]', 'Landscape');
    await p.fill('[name=w]', '1280');
    await p.fill('[name=h]', '720');
    await p.click('#boardForm [type=submit]');
    await p.click('#fitAll');
    await p.waitForTimeout(150);
    if (process.env.SHOTS) await p.screenshot({ path: '/tmp/vb2.png' });
    await p.click('#boardActions button:text-is("Move up")');
    assert.match(await p.locator('#boardChooser option').first().innerText(), /Landscape/);
    await p.click('#boardActions button:text-is("Delete")');
    assert.equal(await p.locator('.sheet').count(), 1);
    assert.equal(await p.locator('#paper text').count(), 8);
    await p.click('#undo');
    assert.equal(await p.locator('.sheet').count(), 2);
    await p.click('#new');
    await p.click('#tabs button:first-child');
    assert.equal(await p.locator('.sheet').count(), 2);
    await p.click('#fitAll');
    const paper = p.locator('#paper'),
      r = await paper.boundingBox(),
      cx = r.x + r.width * 0.23,
      cy = r.y + r.height * 0.35;
    await p.mouse.move(cx, cy);
    await p.mouse.wheel(0, -100);
    await p.waitForTimeout(240);
    const q = await paper.boundingBox();
    assert(q.width > r.width);
    assert(Math.abs(q.x + q.width * 0.23 - cx) < 1);
    await p.keyboard.down('Space');
    await p.mouse.down();
    await p.mouse.move(cx + 50, cy + 30, { steps: 5 });
    await p.mouse.up();
    await p.keyboard.up('Space');
    await p.waitForTimeout(150);
    const z = await paper.boundingBox();
    assert(Math.abs(z.x - q.x - 50) < 2);
    await p.setViewportSize({ width: 617, height: 881 });
    await p.click('#fitAll');
    await p.waitForTimeout(150);
    if (process.env.SHOTS) await p.screenshot({ path: '/tmp/vb2mobile.png' });
    assert.deepEqual(errors, []);
    console.log(
      'Text, board geometry, duplicate, reorder, delete, undo, tabs, anchored zoom and Space pan passed',
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
