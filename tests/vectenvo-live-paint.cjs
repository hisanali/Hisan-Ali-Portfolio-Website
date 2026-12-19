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
    const group = p.locator('#paper g[data-live]'),
      faces = group.locator('[data-face]:not([data-dormant])'),
      edges = group.locator('[data-edge]');
    await key('l');
    await drag(80, 120, 300, 340);
    await p.click('[data-tool=line]');
    await drag(190, 70, 190, 390);
    await key('Control+a');
    await p.click('#liveTools button:text-is("Make Live Paint")');
    assert.equal(await faces.count(), 2);
    await p.fill('#buildBar input[type=color]', '#cc2277');
    await p.mouse.click(x + 146, y + 230);
    assert.equal(await group.locator('[fill="#cc2277"]').count(), 1);
    await key('v');
    await key('Shift+l');
    await p.mouse.click(x + 230, y + 225);
    assert.equal(await p.locator('#buildView .paintSelected').count(), 1);
    await key('k');
    async function fixture(paths) {
      await p.evaluate((paths) => {
        setTool('select');
        select(null);
        svg.replaceChildren();
        for (const d of paths) {
          const n = document.createElementNS(ns, 'path');
          attrs(n, { d, fill: 'none', stroke: '#111111', 'stroke-width': 3 });
          svg.append(n);
        }
        setPicked([...svg.children]);
      }, paths);
      await p.click('#liveTools button:text-is("Make Live Paint")');
    }
    const point = async (a, b) =>
      p.locator('#paper svg').evaluate(
        (n, [a, b]) => {
          const pt = new DOMPoint(a, b).matrixTransform(n.getScreenCTM());
          return [pt.x, pt.y];
        },
        [a, b],
      );
    const tap = async (a, b) => p.mouse.click(...(await point(a, b)));
    const ink = (c) => p.fill('#buildBar input[type=color]', c);
    await fixture([
      'M100 300 C100 30 700 30 700 300 C700 570 100 570 100 300Z',
      'M400 0 C300 180 500 420 400 600',
    ]);
    console.log('regions', await p.innerText('#hint'), await faces.count(), await edges.count());
    assert.equal(await faces.count(), 2);
    assert.equal(await edges.count(), 5);
    assert.match(await faces.first().getAttribute('d'), /[cC]/);
    await ink('#129977');
    await tap(250, 300);
    const green = group.locator('[data-face][fill="#129977"]:not([data-dormant])');
    assert.equal(await green.count(), 1);
    await p.selectOption('#buildBar [aria-label="Live Paint target"]', 'Edges');
    await ink('#ab3498');
    await tap(400, 300);
    assert.equal(await group.locator('[stroke="#ab3498"]').count(), 1);
    await p.selectOption('#liveTools select', '1');
    const old = await green.getAttribute('d');
    await p.evaluate(() => document.activeElement.blur());
    await key('ArrowRight');
    assert.notEqual(await green.getAttribute('d'), old);
    await key('Control+z');
    assert.equal(await green.getAttribute('d'), old);
    await key('Control+Shift+z');
    assert.notEqual(await green.getAttribute('d'), old);
    await key('v');
    await key('Control+a');
    await p.click('#liveTools button:text-is("Expand Paint")');
    assert.equal(await group.count(), 0);
    await key('Control+z');
    await key('Control+a');
    await p.click('#liveTools button:text-is("Release Paint")');
    assert.equal(await p.locator('#paper path').count(), 2);
    await fixture(['M100 100L600 100L600 600L100 600Z', 'M200 200L500 200L500 500L200 500Z']);
    assert.equal(await faces.count(), 2);
    await fixture(['M100 100C200 100 500 600 600 600L100 600C200 600 500 100 600 100Z']);
    assert.equal(await faces.count(), 2);
    // Multi-selection, merge, and recovery of paint across an open gap.
    await p.selectOption('[aria-label="Live Paint target"]', 'Faces');
    await p.click('#buildBar button:text-is("Select parts")');
    await tap(350, 170);
    await p.keyboard.down('Shift');
    await tap(350, 510);
    await p.keyboard.up('Shift');
    assert.equal(await p.locator('#buildView .paintSelected').count(), 2);
    await ink('#aa22cc');
    await p.click('#buildBar button:text-is("Apply color")');
    assert.equal(await group.locator('[fill="#aa22cc"]').count(), 2);
    await key('v');
    await p.evaluate(() => {
      const n = document.createElementNS(ns, 'path');
      attrs(n, { d: 'M350 50L350 650', fill: 'none', stroke: '#555' });
      svg.append(n);
      setPicked([...svg.children]);
    });
    await p.click('#liveTools button:text-is("Merge Live Paint")');
    assert.equal(await faces.count(), 4);
    assert.equal(await group.locator('[data-face][fill="#aa22cc"]:not([data-dormant])').count(), 4);
    await fixture(['M100 100L500 100L500 500L100 500L100 110']);
    const gap = async (x) => {
      await p.fill('#buildBar [aria-label="Gap"]', String(x));
      await p.press('#buildBar [aria-label="Gap"]', 'Tab');
    };
    await gap(9);
    assert.equal(await faces.count(), 0);
    await gap(10);
    assert.equal(await faces.count(), 1);
    await ink('#129977');
    await tap(300, 300);
    assert.equal(await green.count(), 1);
    await gap(0);
    assert.equal(await green.count(), 0);
    await gap(10);
    assert.equal(await green.count(), 1);
    await p.click('#liveTools button:text-is("Close Gaps")');
    assert.equal(await group.locator('[data-source]').count(), 2);
    assert.equal(await green.count(), 1);
    assert.equal(await group.getAttribute('data-live'), '0');
    assert.deepEqual(errors, []);
    console.log(
      'Curves, self-intersections, holes, painted faces and edges, boundary edits, undo, redo, expand and release passed',
    );
  } finally {
    await b.close();
  }
})();
