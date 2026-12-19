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
    p.setDefaultTimeout(4000);
    await p.click('#liveTools button:text-is("Save pattern…")');
    await p.fill('[placeholder="Pattern name"]','Grid tile');
    await p.click('#modal button:text-is("Save pattern")');
    await p.waitForSelector('#modal',{state:'hidden'});
    await p.reload();
    await fixture('flood');
    await make();
    await p.keyboard.press('k');
    const picker='[aria-label="Live Paint finish"]';
    await p.selectOption(picker,{label:'Grid tile'});
    await p.mouse.click(...await at(150,220));
    assert.equal(await p.locator('#paper pattern path').count(),3);
    await p.selectOption(picker,'Linear');
    await p.click('#buildBar button:text-is("Options…")');
    for (let i=1;i<=2;i++) {
      await p.click('#modal button:text-is("Add stop")');
      await p.fill('[aria-label="Stop color '+i+'"]', i===1?'#ffaa11':'#228877');
      await p.fill('[aria-label="Stop position '+i+'"]',String(i*30));
    }
    await p.click('#modal button:text-is("Apply")');
    await p.mouse.click(...await at(350,220));
    assert.equal(await p.locator('#paper linearGradient stop').count(),4);
    await p.selectOption(picker,'Radial');
    await p.keyboard.down('Shift');
    await p.mouse.click(...await at(500,330));
    await p.keyboard.up('Shift');
    assert.equal(await p.locator('#paper radialGradient stop').count(),4);
    await p.click('#buildBar button:text-is("Done")');
    await p.click('#liveTools button:text-is("Expand Paint")');
    assert.ok(await p.evaluate(()=>serializeScene(board()).includes('Grid tile')));
    const cases = await p.evaluate(() => {
      return [
        ['M100 100H700V500H100Z M200 200H600V400H200Z','M50 300H750'],
        ['M0 0L100 100L100 0L0 100Z'],
        ['M0 0H100V100H0Z','M0 50H100','M100 50H0'],
        ['M0 0H100V100H0Z','M0 50H100','M50 0V100','M0 0L100 100'],
        ['M0 0a50 50 0 1 0 100 0a50 50 0 1 0 -100 0Z','M100 0a50 50 0 1 0 100 0a50 50 0 1 0 -100 0Z'],
        ['M0 0H100V100H0Z','M0 50H70','M30 50H100'],
        ['M0 0C200 200 -100 200 100 0'],
        ['M0 0Q50 150 100 0','M0 50Q50 -100 100 50'],
      ].map(paths => {
        const map = paintNetwork(paths.map(pathData=>({node:{},shape:new VectorCore.CompoundPath({pathData,insert:false})})));
        return [map.faces.length,map.edges.length];
      });
    });
    assert.deepEqual(cases, [[4,9],[2,2],[2,3],[6,12],[2,2],[2,4],[1,3],[1,6]]);
    assert.deepEqual(errors, []);
    console.log('Library reload, tile, four-stop face and edge, expansion and crossings passed');
  } finally {
    await b.close();
  }
})();
