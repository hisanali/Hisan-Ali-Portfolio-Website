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
    await ink('#aa2233');
    await p.mouse.dblclick(...(await at(180, 250)));
    assert.equal(await painted('#aa2233'), 2);
    await ink('#0066aa');
    await p.keyboard.down('Alt');
    await p.mouse.click(...(await at(180, 250)));
    await p.keyboard.up('Alt');
    assert.equal(await p.inputValue('#buildBar input[type=color]'), '#aa2233');
    await p.selectOption('[aria-label="Live Paint target"]', 'Edges');
    await ink('#114477');
    await p.mouse.dblclick(...(await at(160, 100)));
    assert.equal(await p.locator('#paper [data-edge][stroke="#114477"]').count(), 5);
    await p.selectOption('[aria-label="Live Paint target"]', 'Faces');
    await fixture('tiles');
    await p.keyboard.press('k');
    assert.equal(await p.locator('#buildView path').count(), 1024);
    await make();
    assert.equal(await count(), 1024);
    await ink('#bb1256');
    await p.mouse.click(...(await at(835, 835)), { clickCount: 3 });
    assert.equal(await painted('#bb1256'), 1024);
    console.log('1024 closed paths, bucket, triple-click, flood and sampling passed');
    await fixture('grid');
    await make();
    assert.equal(await count(), 1600);
    await ink('#2266bb');
    await p.mouse.click(...(await at(60, 60)));
    assert.equal(await painted('#2266bb'), 1);
    await p.selectOption('#liveTools select', '2');
    await p.evaluate(() => document.activeElement.blur());
    await p.keyboard.press('ArrowRight');
    assert.equal(await count(), 1600);
    assert.equal(await painted('#2266bb'), 1);
    await p.keyboard.press('Control+z');
    assert.equal(await count(), 1600);
    assert.deepEqual(errors, []);
    console.log('82 intersecting boundaries, 1600 faces, repaint and undo passed');
  } finally {
    await b.close();
  }
})();
