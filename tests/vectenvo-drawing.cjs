const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await browser.newPage({ viewport: { width: 1280, height: 820 } });
    const errors = [];
    p.on('pageerror', (e) => {
      errors.push(e.message);
      console.log(e.stack.slice(0, 300));
    });
    p.setDefaultTimeout(4500);
    await p.goto((process.env.BASE_URL || 'http://127.0.0.1:8277') + '/vectenvo/', {
      waitUntil: 'domcontentloaded',
    });
    const m = p.mouse,
      k = p.keyboard,
      press = (s) => k.press(s),
      path = p.locator('#paper path').first(),
      points = p.locator('#nodes rect'),
      handles = p.locator('#nodes circle');
    const drag = async (x, y, a, b) => {
      await m.move(x, y);
      await m.down();
      await m.move(a, b, { steps: 9 });
      await m.up();
    };
    const data = () => path.getAttribute('d');
    const choose = async (name) => {
      await p.click('#more');
      await p.locator('#popup button[aria-label="' + name + '"]').click();
    };
    await p.waitForSelector('#paper svg');
    await press('p');
    await m.click(335, 445);
    await drag(480, 280, 555, 280);
    await m.click(645, 445);
    assert.equal(await points.count(), 3);
    await press('Enter');
    await press('a');
    assert.equal(await points.count(), 3);
    // Simulate privacy controls taking space after the curve is drawn.
    const resize = (height) => p.locator('#desk').evaluate(async (desk, h) => {
      desk.style.height = h;
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }, height);
    await resize('480px');
    await m.click(480, 280);
    await resize('');
    assert.equal(await handles.count(), 2);
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS });
    const orig = await data();
    await drag(555, 280, 555, 335);
    assert.notEqual(await data(), orig);
    await p.click('#context button:text-is("Corner")');
    assert.equal(await handles.count(), 0);
    await p.click('#context button:text-is("Smooth")');
    assert.equal(await handles.count(), 2);
    await drag(480, 280, 510, 290);
    const changed = await data();
    await press('Control+z');
    assert.notEqual(await data(), changed);
    await press('Control+Shift+z');
    assert.equal(await data(), changed);
    await choose('Add Anchor');
    const location = await path.evaluate((n) => {
      let v = n.getPointAtLength(n.getTotalLength() * 0.25).matrixTransform(n.getScreenCTM());
      return [v.x, v.y, n.getTotalLength()];
    });
    await m.click(location[0], location[1]);
    assert.equal(await points.count(), 4);
    assert(Math.abs((await path.evaluate((n) => n.getTotalLength())) - location[2]) < 0.02);
    await press('Backspace');
    assert.equal(await points.count(), 3);
    await p.click('#new');
    await press('p');
    await m.click(340, 320);
    await m.click(550, 320);
    await m.click(550, 500);
    await m.click(340, 320);
    assert.match(await data(), /Z$/);
    await p.click('#new');
    await press('n');
    await drag(320, 320, 480, 445);
    await drag(405, 500, 510, 404);
    assert.match(await data(), /C/);
    await p.click('#new');
    await choose('Curvature');
    await m.click(380, 300);
    await m.click(510, 480);
    await m.click(640, 300);
    await press('Enter');
    assert.match(await data(), /C/);
    await p.click('#new');
    await press('p');
    await m.click(340, 290);
    await m.click(455, 370);
    await press('Enter');
    await press('p');
    await m.click(550, 450);
    await m.click(620, 320);
    await press('Enter');
    await press('p');
    await m.click(455, 370);
    await m.click(550, 450);
    await press('Enter');
    assert.equal(await p.locator('#paper path').count(), 1);
    await press('Control+z');
    assert.equal(await p.locator('#paper path').count(), 2);
    await p.click('#new');
    await press('m');
    await drag(340, 300, 500, 490);
    await press('a');
    assert.equal(await points.count(), 4);
    await drag(340, 300, 360, 330);
    assert.equal(await p.locator('#paper path').count(), 1);
    await m.click(360, 330);
    await k.down('Shift');
    await m.click(500, 300);
    await k.up('Shift');
    assert.equal(await p.locator('#nodes [data-point=selected]').count(), 2);
    await press('ArrowDown');
    await press('Backspace');
    assert.equal(await points.count(), 2);
    await p.click('#new');
    await press('p');
    await m.click(350, 330);
    await drag(470, 250, 520, 250);
    await m.click(620, 340);
    await press('Enter');
    await press('a');
    await m.click(470, 250);
    const handle = p.locator('#nodes [data-handle=in]');
    const firstY = await handle.getAttribute('cy');
    await k.down('Alt');
    await drag(520, 250, 520, 290);
    await k.up('Alt');
    assert(Math.abs(Number(firstY) - Number(await handle.getAttribute('cy'))) < 0.05);
    await p.click('#new');
    await press('b');
    await p.selectOption('[aria-label="Brush style"]', 'Taper');
    await drag(330, 275, 580, 480);
    assert.match(await data(), /Z$/);
    assert.equal(await path.getAttribute('stroke'), 'none');
    await p.click('#home');
    await p.click('#body button:text("Hajar")');
    await p.waitForURL(/art=hajar/);
    await press('a');
    await m.click(450, 555);
    assert((await points.count()) > 1);
    assert.equal(await p.locator('#nodes [x=NaN],#nodes [y=NaN]').count(), 0);
    assert.deepEqual(errors, []);
    console.log(
      'Pen, handles, conversion, undo, subdivision, closed paths, Pencil, Curvature and poster selection passed',
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
