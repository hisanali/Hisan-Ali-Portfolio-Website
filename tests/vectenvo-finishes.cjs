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
    await p.keyboard.press('k');
    for (const [i,kind] of ['Linear','Radial','Dots','Stripes'].entries()) {
      await p.selectOption('[aria-label="Live Paint finish"]',kind);
      await p.mouse.click(...await at(150+200*(i%3),220));
      assert.equal(await p.locator(face+'[fill^="url(#lp-'+kind+'"]').count(),1);
    }
    await p.keyboard.down('Shift');
    await p.mouse.click(...await at(500,330));
    await p.keyboard.up('Shift');
    assert.equal(await p.locator('#paper [data-edge][stroke^="url(#lp-Stripes"]').count(),1);
    await p.keyboard.press('Control+z');
    assert.equal(await p.locator('#paper [data-edge][stroke^="url(#lp-Stripes"]').count(),0);
    await p.keyboard.press('Control+Shift+z');
    assert.equal(await p.locator('#paper [data-edge][stroke^="url(#lp-Stripes"]').count(),1);
    await p.click('#buildBar button:text-is("Done")');
    await p.click('#liveTools button:text-is("Expand Paint")');
    assert.equal(await p.locator('#paper path[fill^="url(#lp-"]').count(),3);
    assert.equal(await p.locator('#paper path[stroke^="url(#lp-"]').count(),1);
    assert.ok(await p.evaluate(()=>serializeScene(board()).includes('<pattern')));
    const cases = await p.evaluate(() => {
      return [
        ['M100 100H700V500H100Z M200 200H600V400H200Z','M50 300H750'],
        ['M0 0L100 100L100 0L0 100Z'],
        ['M0 0H100V100H0Z','M0 50H100','M100 50H0'],
        ['M0 0H100V100H0Z','M0 50H100','M50 0V100','M0 0L100 100'],
      ].map(paths => {
        const map = paintNetwork(paths.map(pathData=>({node:{},shape:new VectorCore.CompoundPath({pathData,insert:false})})));
        return [map.faces.length,map.edges.length];
      });
    });
    assert.deepEqual(cases, [[4,9],[2,2],[2,3],[6,12]]);
    assert.deepEqual(errors, []);
    console.log('Live Paint gradients, patterns, edge paint and SVG passed');
  } finally {
    await b.close();
  }
})();
