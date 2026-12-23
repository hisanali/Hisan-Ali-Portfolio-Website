// Rebuild templates/people from football/media/bryce.glb. Serve the repository root first, then: node scripts/pilots/build.cjs http://localhost:8123
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const base = process.argv[2] || 'http://localhost:8123', out = path.join(__dirname, '../../templates/people'); fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch(), page = await browser.newPage(); page.on('pageerror', e => console.error(e.stack));
  await page.goto(base + '/scripts/pilots/build.html'); await page.waitForFunction('window.done', null, { timeout: 90000 }); console.log(JSON.stringify(await page.evaluate('window.done'), null, 1));
  for (const [name, data] of Object.entries(await page.evaluate('window.files'))) { fs.writeFileSync(path.join(out, name), Buffer.from(data, 'base64')); console.log(name, fs.statSync(path.join(out, name)).size); }
  await browser.close();
})();
