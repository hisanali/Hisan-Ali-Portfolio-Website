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
    const shared = JSON.parse(require('node:fs').readFileSync(process.env.VE_PATTERN_TEST,'utf8'));
    const result = await p.evaluate(async doc=>{
      const directory=await navigator.storage.getDirectory();
      const file=await directory.getFileHandle('test.json',{create:true});
      const writer=await file.createWritable();
      await writer.write(JSON.stringify(doc));
      await writer.close();
      await linkedPatternHandle(file);
      const count=await syncLibrary(file);
      if(count!==await syncLibrary(file)) throw Error('Duplicate tile');
      return JSON.parse(await (await file.getFile()).text());
    },shared);
    assert.equal(result.patterns.length,shared.patterns.length+1);
    require('node:fs').writeFileSync(process.env.VE_PATTERN_TEST+'.web',JSON.stringify(result));
    await p.reload();
    await fixture('flood');
    await make();
    await p.keyboard.press('k');
    const picker='[aria-label="Live Paint finish"]';
    await p.selectOption(picker,{label:shared.patterns[0].name});
    await p.mouse.click(...await at(150,220));
    assert.ok(await p.locator('#paper pattern path').count());
    console.log('Mac pattern applied, repeated sync stable, web tile exported');
  } finally {
    await b.close();
  }
})();
