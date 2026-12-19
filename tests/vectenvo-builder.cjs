const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage({ viewport: { width: 1350, height: 870 } });
    p.setDefaultTimeout(5000);
    const errors = [];
    p.on('pageerror', (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    await p.goto((process.env.BASE_URL || 'http://127.0.0.1:8277') + '/vectenvo/');
    const { x, y } = await p.locator('#paper').boundingBox();
    const key = (k) => p.keyboard.press(k);
    async function drag(a, c, d, f) {
      await p.mouse.move(x + a, y + c);
      await p.mouse.down();
      await p.mouse.move(x + d, y + f, { steps: 8 });
      await p.mouse.up();
    }
    for (const offset of [0, 80]) {
      await key('m');
      await drag(60 + offset, 120, 220 + offset, 280);
    }
    const rect = p.locator('#paper rect'),
      path = p.locator('#paper path');
    assert.equal(await rect.count(), 2);
    await key('v');
    await p.keyboard.down('Shift');
    await p.mouse.click(x + 90, y + 180);
    await p.keyboard.up('Shift');
    const click = (label) => p.getByRole('button', { name: label, exact: true }).first().click();
    await click('Live Compound…');
    await p.selectOption('[aria-label=Operation]', 'Intersect');
    await p.fill('[aria-label="Offset X"]', '20');
    await click('Apply');
    assert.equal(await path.count(), 1);
    assert(await path.getAttribute('data-compound'));
    await click('Edit Compound…');
    await p.selectOption('[aria-label=Operation]', 'Unite');
    await click('Apply');
    await click('Release');
    assert.equal(await path.count(), 2);
    await click('Shape Builder…');
    await p.keyboard.down('Shift');
    await p.mouse.move(380, 300);
    await p.mouse.down();
    await p.mouse.move(950, 590, { steps: 8 });
    await p.mouse.up();
    await p.keyboard.up('Shift');
    await click('Cancel');
    assert.equal(await path.count(), 2);
    await click('Shape Builder…');
    const regions = p.locator('.regionPanel svg path');
    assert.equal(await regions.count(), 3);
    const bounds = await p.locator('.regionPanel svg').boundingBox();
    const cx = bounds.x + bounds.width / 2,
      cy = bounds.y + bounds.height / 2;
    await p.mouse.move(cx - 130, cy);
    await p.mouse.down();
    await p.mouse.move(cx, cy, { steps: 8 });
    await p.mouse.up();
    assert.equal(await regions.count(), 2);
    await p.click('.regionPanel button:text-is("Undo")');
    assert.equal(await regions.count(), 3);
    await p.selectOption('[aria-label=Mode]', 'Paint');
    await p.fill('.regionPanel input[type=color]', '#119977');
    await p.mouse.click(cx, cy);
    await p.keyboard.down('Alt');
    await p.mouse.click(cx + 130, cy);
    await p.keyboard.up('Alt');
    assert.equal(await regions.count(), 2);
    await click('Apply');
    assert.equal(await p.locator('#paper path[fill="#119977"]').count(), 1);
    await key('Control+z');
    assert.equal(await path.count(), 2);
    assert.deepEqual(errors, []);
    console.log('Live compound, offsets, edit, release, merge, paint, erase and undo passed');
  } finally {
    await b.close();
  }
})();
