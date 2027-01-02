// Static local server or the public site. Isolated browser storage only.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.BASE_URL || 'http://localhost:8123';
const snap = async (p, name) => {
  if (process.env.PROOFS) await p.screenshot({ path: process.env.PROOFS + '/' + name + '.jpg', quality: 91 });
};
(async () => {
  const browser = await chromium.launch({ args: process.platform === 'darwin' ? ['--use-gl=angle','--use-angle=metal','--ignore-gpu-blocklist'] : [] });
  const errors = [];
  try {
    const p = await browser.newPage();
    p.on('pageerror', e => errors.push(e.message));
    p.on('response', r => {
      if (r.status() >= 400 && r.url().startsWith(base + '/afterdark/')) errors.push(r.status() + ' ' + r.url());
    });
    await p.goto(base + '/afterdark/', { waitUntil: 'domcontentloaded' });
    const launch = p.locator('#play');
    await launch.waitFor({ timeout: 15000 });
    await p.evaluate(() => Promise.all([...document.querySelectorAll('main img')].map(i => i.decode())));
    await p.locator('[data-dialog=help]').click();
    assert.equal(await p.locator('#help').isVisible(), true);
    await p.keyboard.press('Escape');
    await p.locator('[data-dialog=settings]').click();
    await p.locator('[data-quality=low]').click();
    for (const [i, path] of ['mabela.html?q=low','mabela.html?start=halban&q=low','mabela.html?start=junction&q=low','/?q=low'].entries()) {
      await p.locator('.places button').nth(i).click();
      assert.ok((await launch.getAttribute('href')).endsWith(path));
      assert.equal(await p.locator('#scenery img.active').count(), 1);
    }
    await p.keyboard.press('ArrowRight');
    for (const [width,height] of [[320,568],[390,844],[768,1024],[568,320],[844,390],[1440,900]]) {
      await p.setViewportSize({width,height});
      await p.waitForTimeout(180);
      const [logo, play, places, last] = await Promise.all(['h1','#play','.destinations','.classic'].map(s => p.locator(s).boundingBox()));
      assert.ok(logo.y + logo.height <= play.y, 'Logo covers start at ' + width);
      assert.ok(play.x + play.width <= places.x || play.y + play.height <= places.y, 'Start covers places at ' + width);
      assert.ok(last.y + last.height <= height + 1, 'Classic below the viewport at ' + width);
      await snap(p, 'title-' + width);
      console.log('PASS opening', width, height);
    }
    await p.locator('.places button').nth(2).click();
    await launch.click();
    await p.waitForFunction(() => window.__p1?.detail && __p1.life.ready && __p1.frames > 70, null, {timeout:80000});
    await p.evaluate(() => __p1.world.m.junction.map.done);
    const x = await p.evaluate(() => __p1.mover.x);
    assert.ok(Math.abs(x - 97.8) < .1);
    assert.ok(await p.evaluate(() => window.mabelaSurvey?.buildings.length >= 27685 && __p1.stream.survey.active.size > 0),
      'Normal Junction launch must stream the full district');
    await snap(p, 'junction');
    await p.keyboard.down('KeyW');
    await p.waitForFunction(() => __p1.mover.z < -38, null, { timeout:10000 });
    await p.keyboard.up('KeyW');
    await p.locator('#b-place').click();
    await snap(p, 'travel');
    await p.locator('#top a').click();
    await p.locator('.classic').click();
    await p.locator('#menu #play').waitFor({timeout:75000});
    await snap(p, 'classic');
    await p.locator('#menu #play').click();
    await p.locator('#menu').waitFor({state:'hidden'});
    assert.deepEqual(errors, []);
    console.log('PASS junction movement, Places, return and Classic drive');
  } finally { await browser.close(); }
})().catch(e => {console.error(e); process.exitCode = 1;});
