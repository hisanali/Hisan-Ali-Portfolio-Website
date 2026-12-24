// The picture shown while the game loads is its own first frame. Run after anything in the opening view changes:
//   node tools/first.cjs http://localhost:8123/afterdark/next/   (give the whole address; needs playwright; then convert the PNGs to webp, see README)
const { chromium } = require('playwright'), fs = require('fs'), url = process.argv[2], out = process.argv[3] || '.';
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  await Promise.all([['p', 390, 844], ['l', 1280, 720]].map(async ([n, w, h]) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1.5 }); p.setDefaultTimeout(110000); await p.goto(url + '?step&light&empty&q=high'); await p.waitForFunction(() => window.__p1?.detail);
    const d = await p.evaluate(() => { const a = __p1; a.sim(1, { mag: 0, look: 0 }, { steer: 0, gas: 0, brake: 0, hand: 0 }); a.shine(1); a.draw(); return document.getElementById('view').toDataURL('image/png'); }); fs.writeFileSync(`${out}/first-${n}.png`, Buffer.from(d.split(',')[1], 'base64')); })); await b.close(); })();
