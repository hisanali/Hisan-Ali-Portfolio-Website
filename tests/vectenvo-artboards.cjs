const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage({ viewport: { width: 1250, height: 820 } });
    p.setDefaultTimeout(2500);
    p.on('pageerror', (e) => console.log(e.stack.slice(0, 260)));
    await p.goto((process.env.BASE_URL || 'http://127.0.0.1:8277') + '/vectenvo/?art=hajar');
    await p.waitForSelector('#paper text');
    await p.click('[data-tool=artboards]');
    const drag = async (x, y, u, v) => {
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(u, v, { steps: 7 });
      await p.mouse.up();
      await p.waitForTimeout(100);
    };
    const r = await p.locator('#paper').boundingBox(),
      title = p.locator('#paper text').nth(1),
      before = await title.boundingBox();
    await drag(r.x + 55, r.y + 40, r.x + 105, r.y + 60);
    const after = await title.boundingBox();
    console.log('motion', after.x - before.x);
    assert(Math.abs(after.x - before.x - 50) < 1);
    const handle = await p.locator('[data-anchor=e]').boundingBox();
    await drag(handle.x + 4, handle.y + 4, handle.x - 44, handle.y + 4);
    assert((await p.locator('#paper').boundingBox()).width < r.width - 40);
    await drag(115, 245, 185, 365);
    console.log('boards', await p.locator('.sheet').count());
    assert.equal(await p.locator('.sheet').count(), 2);
    await p.keyboard.press('Escape');
    await p.click('#home');
    await p.click('#body button:text("New file")');
    await p.fill('[name=count]', '4');
    await p.fill('[name=w]', '620');
    await p.fill('[name=h]', '450');
    await p.click('#boardForm button[type=submit]');
    await p.waitForTimeout(200);
    assert.equal(await p.locator('.sheet').count(), 4);
    console.log('4 boards created');
    await p.click('#export');
    let file = p.waitForEvent('download');
    await p.click('#popup button:text("SVG"):text("All")');
    const xml = require('node:fs').readFileSync(await (await file).path(), 'utf8');
    console.log(xml.slice(0, 130));
    assert(xml.includes('1276 936'));
  } finally {
    await b.close();
  }
})();
