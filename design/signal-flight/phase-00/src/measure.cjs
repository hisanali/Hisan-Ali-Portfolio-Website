// Measures each board's real height in a browser and writes heights.json; also saves previews.
const fs = require('fs'), path = require('path'); const {chromium} = require('playwright');
const root = path.resolve(__dirname, '..'), A = require('./assets.json'), tmp = process.env.SF_TMP || require('os').tmpdir();
(async () => { const b = await chromium.launch(), page = await b.newPage({viewport: {width: 2400, height: 1200}}), heights = {};
  for (const f of fs.readdirSync(path.join(root, 'project')).filter((n) => n.endsWith('.dc.html'))) {
    let h = fs.readFileSync(path.join(root, 'project', f), 'utf8'); for (const [n, u] of Object.entries(A)) h = h.split(u).join('file://' + path.join(root, 'art', n));
    h = h.replace(/<script src="\.\/support\.js"><\/script>/, '').replace(/<\/?x-dc>/g, '').replace(/<helmet>|<\/helmet>/g, '').replace(/min-height: \d+px/, 'min-height: 0px');
    const file = path.join(tmp, 'm-' + f + '.html'); fs.writeFileSync(file, h); await page.goto('file://' + file); await page.waitForTimeout(500);
    heights[f] = Math.ceil((await page.evaluate(() => document.querySelector('body > div').getBoundingClientRect().height)) * 1.03 / 10) * 10;
    await page.screenshot({path: path.join(tmp, 'b-' + f + '.png'), fullPage: true}); }
  fs.writeFileSync(path.join(__dirname, 'heights.json'), JSON.stringify(heights, null, 1)); console.log(heights); await b.close(); })();
