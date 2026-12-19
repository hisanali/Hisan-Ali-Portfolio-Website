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
    assert(!(await p.isVisible('#modal')));
    const regions = p.locator('#buildView path');
    const count = async (n) => {
      assert.equal(await regions.count(), n, await p.innerText('#hint'));
    };
    await count(3);
    await p.keyboard.down('Shift');
    await p.mouse.move(x + 90, y + 180);
    await p.mouse.down();
    await p.mouse.move(x + 255, y + 220, { steps: 6 });
    await key('Escape');
    await p.mouse.up();
    await p.keyboard.up('Shift');
    await count(3);
    assert.equal(await path.count(), 2);
    await drag(90, 200, 180, 200);
    await count(2);
    await key('Control+z');
    await count(3);
    await key('Control+Shift+z');
    await count(2);
    await key('Control+z');
    await count(3);
    await p.fill('#buildBar input[type=color]', '#119977');
    await p.mouse.click(x + 180, y + 200);
    assert.equal(await p.locator('#paper path[fill="#119977"]').count(), 1);
    await p.keyboard.down('Alt');
    await p.mouse.click(x + 255, y + 200);
    await p.keyboard.up('Alt');
    await count(2);
    await key('Control+z');
    await count(3);
    await key('v');
    await key('Shift+m');
    await count(3);
    await p.selectOption('#buildBar select', 'Merge');
    await p.keyboard.down('Shift');
    await drag(90, 180, 260, 220);
    await p.keyboard.up('Shift');
    await count(1);
    await key('Control+z');
    await count(3);
    await p.selectOption('#buildBar select', 'Bucket');
    await p.mouse.click(x + 180, y + 200);
    assert.equal(await p.locator('#paper [data-bucket]').count(), 1);
    await p.keyboard.down('Alt');
    await p.mouse.click(x + 180, y + 200);
    await p.keyboard.up('Alt');
    assert.equal(await p.locator('#paper [data-bucket]').count(), 0);
    await p.click('#new');
    const board = await p.locator('#paper').boundingBox();
    for (const [a, c, d, f] of [
      [80, 100, 280, 100],
      [280, 100, 280, 300],
      [280, 300, 80, 300],
      [80, 300, 80, 106],
      [180, 100, 180, 300],
    ]) {
      await p.click('[data-tool=line]');
      await drag(a + board.x - x, c + board.y - y, d + board.x - x, f + board.y - y);
    }
    await key('Control+a');
    await p.click('[data-tool=builder]');
    await p.selectOption('#buildBar select', 'Bucket');
    await p.fill('[aria-label="Gap"]', '0');
    await count(1);
    await p.fill('[aria-label="Gap"]', '30');
    await count(2);
    assert.equal(await p.locator('#buildView line').count(), 1);
    await p.mouse.click(board.x + 130, board.y + 180);
    assert.equal(await p.locator('#paper line').count(), 5);
    assert.equal(await p.locator('#paper [data-bucket]').count(), 1);
    await p.click('#plus');
    await p.waitForTimeout(260);
    assert.equal(
      await p.locator('#paper svg').getAttribute('viewBox'),
      await p.locator('#buildView').getAttribute('viewBox'),
    );
    assert.deepEqual(errors, []);
    console.log('Direct builder gestures passed');
  } finally {
    await b.close();
  }
})();
