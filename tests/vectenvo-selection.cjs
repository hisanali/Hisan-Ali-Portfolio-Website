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
    for (const [op, width] of Object.entries({
      Unite: 240,
      'Minus Front': 80,
      'Minus Back': 80,
      Intersect: 80,
      Exclude: 240,
      Divide: 0,
      Trim: 0,
      Merge: 240,
      Crop: 80,
    })) {
      await p.click('#pathPanel button:text-is("' + op + '")');
      assert.equal(
        await path.count(),
        width ? 1 : op === 'Trim' ? 2 : 3,
        op + ' ' + (await p.innerText('#pathPanel output')),
      );
      if (width) assert(Math.abs((await path.first().boundingBox()).width - width) < 2, op);
      if (op.startsWith('Minus'))
        assert(Math.abs((await path.first().boundingBox()).x - x - (op === 'Minus Front' ? 60 : 220)) < 2);
      await key('Control+z');
      assert.equal(await rect.count(), 2);
      await key('Control+a');
    }
    await key('Control+g');
    assert.equal(await p.locator('#paper g rect').count(), 2);
    await key('Control+Shift+g');
    assert.equal(await p.locator('#paper svg > rect').count(), 2);
    await p.mouse.click(x + 30, y + 30);
    await drag(25, 70, 330, 320);
    await p.click('#context button:text("Transform")');
    await p.fill('#precise input[name=dx]', '50');
    await p.click('#precise button:text("Copy")');
    assert.equal(await rect.count(), 4);
    await key('Control+d');
    assert.equal(await rect.count(), 6);
    await key('Control+a');
    await p.click('#context button:text("Transform")');
    await p.fill('#precise input[name=angle]', '30');
    await p.fill('#precise input[name=shear]', '15');
    await p.fill('#precise input[name=sx]', '75');
    await p.check('#precise input[name=mirror]');
    await p.click('#precise button:text("Apply")');
    assert(Math.abs((await rect.first().boundingBox()).width - 191.77) < 2);
    await key('Control+z');
    assert.deepEqual(errors, []);
    console.log('Selection, grouping, transform copies, repeat, nine Pathfinder operations and undo passed');
  } finally {
    await b.close();
  }
})();
