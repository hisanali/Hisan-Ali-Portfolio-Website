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
    p.setDefaultTimeout(30000);
    async function fixture(kind) {
      await p.evaluate((kind) => {
        setTool('select');
        select(null);
        svg.replaceChildren();
        const draw = (d, stroke = '#141414') => {
          const n = document.createElementNS(ns, 'path');
          attrs(n, { d, fill: 'none', stroke, 'stroke-width': 1 });
          svg.append(n);
        };
        if (kind === 'tiles') {
          for (let i = 0; i < 1024; i++)
            draw('M' + (50 + (i % 32) * 25) + ' ' + (50 + Math.floor(i / 32) * 25) + 'h20v20h-20Z');
        } else if (kind === 'grid') {
          for (let i = 0; i <= 40; i++) {
            const a = 50 + 20 * i;
            draw('M' + a + ' 45V855');
            draw('M45 ' + a + 'H855');
          }
        } else {
          draw('M100 100H700V500H100Z');
          draw('M300 100V500', 'none');
          draw('M500 100V500');
        }
        setPicked([...svg.children]);
      }, kind);
    }
    const face = '#paper [data-face]:not([data-dormant])';
    const count = () => p.locator(face).count();
    const at = async (x, y) =>
      p.locator('#paper svg').evaluate(
        (n, [x, y]) => {
          const pt = new DOMPoint(x, y).matrixTransform(n.getScreenCTM());
          return [pt.x, pt.y];
        },
        [x, y],
      );
    const make = () => p.click('#liveTools button:text-is("Make Live Paint")');
    const ink = (c) => p.fill('#buildBar input[type=color]', c);
    const painted = (c) => p.locator(face + '[fill="' + c + '"]').count();
    await fixture('flood');
    await make();
    assert.equal(await count(), 3);
    const selected = () => p.locator('#buildView .paintSelected').count();
    const key = (k) => p.keyboard.press(k);
    async function drag(a, b, c, d) {
      await p.mouse.move(...(await at(a, b)));
      await p.mouse.down();
      await p.mouse.move(...(await at(c, d)), { steps: 7 });
      await p.mouse.up();
    }
    await key('Shift+l');
    await p.mouse.dblclick(...(await at(150, 220)));
    assert.equal(await selected(), 2);
    await p.mouse.click(...(await at(560, 220)), { clickCount: 3 });
    assert.equal(await selected(), 3);
    await drag(440, 210, 580, 310);
    assert.equal(await selected(), 2);
    await ink('#00bb99');
    await p.click('#buildBar button:text-is("Apply color")');
    assert.equal(await painted('#00bb99'), 2);
    await key('k');
    await p.keyboard.down('Shift');
    await p.mouse.click(...(await at(500, 320)));
    await p.keyboard.up('Shift');
    assert.equal(await p.locator('#paper [data-edge][stroke="#00bb99"]').count(), 1);
    await p.mouse.move(...(await at(350, 230)));
    assert(await p.isVisible('#cursorChips'));
    await p.click('#buildBar button:text-is("Options…")');
    await p.selectOption('[aria-label="Gap detection"]', '6');
    await p.click('#modal button:text-is("Apply")');
    assert.equal(await p.locator('#paper g[data-live]').getAttribute('data-live'), '6');
    await p.click('#liveTools button:text-is("Isolate")');
    await p.click('[data-tool=line]');
    await drag(70, 275, 745, 275);
    assert.equal(await count(), 6);
    assert.equal(await p.locator('#paper [data-source]').count(), 4);
    await key('Escape');
    assert.equal(await p.locator('#paper [data-isolated]').count(), 0);
    await key('Control+z');
    assert.equal(await count(), 3);
    await fixture('flood');
    await make();
    await key('k');
    await ink('#336699');
    await p.mouse.click(...await at(400,220));
    await ink('#cc7755');
    await p.mouse.click(...await at(150,220),{clickCount:3});
    assert.equal(await painted('#336699'),1);
    assert.equal(await painted('#cc7755'),2);
    await ink('#773399');
    await p.mouse.dblclick(...await at(150,220));
    assert.equal(await painted('#773399'),2);
    await p.selectOption('[aria-label="Live Paint target"]','Both');
    await ink('#ffd011');
    await p.mouse.click(...await at(500,330));
    assert.equal(await p.locator('#paper [data-edge][stroke="#ffd011"]').count(),1);
    await p.mouse.click(...await at(150,220));
    assert.equal(await painted('#ffd011'),1);
    await key('Shift+l');
    await p.mouse.click(...await at(500,330));
    await p.click('#buildBar button:text-is("Same weight")');
    assert.ok(await selected()>=1);
    assert.deepEqual(errors, []);
    console.log(
      'Connected and same-color selection, marquee, Shift edge, options, isolation, boundary creation and undo passed',
    );
  } finally {
    await b.close();
  }
})();
