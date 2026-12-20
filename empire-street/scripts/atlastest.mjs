import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { webkit } = createRequire(import.meta.url)('playwright');
const browser = await webkit.launch();
try {
  for (const width of [320,390,1000]) {
    const page = await browser.newPage({viewport:{width,height:width===320?568:740}});
    const errors = [];
    page.on('pageerror', e=>errors.push(e.message));
    page.setDefaultTimeout(8000);
    await page.goto(new URL('?floors=flats',process.env.ES_URL || 'http://localhost:5183/').href);
    await page.waitForFunction(()=>window.__es);
    await page.click('[data-open=map]');
    const check = async selector=>{
      const overlaps = await page.locator(selector).evaluateAll(nodes=>{
        const boxes = nodes.map(n=>n.getBoundingClientRect());
        return nodes.filter((_,i)=>boxes.slice(i+1).some(b=>{
          const a=boxes[i];
          return a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top;
        })).map(n=>n.textContent);
      });
      assert.deepEqual(overlaps,[],width+' '+selector+' '+overlaps);
      assert.ok(await page.locator('.sheet-body').evaluate(n=>n.scrollWidth<=n.clientWidth+1));
    };
    assert.equal(await page.locator('[data-act=transport]').count(),0);
    const view=()=>page.getAttribute('.terrain','viewBox');
    await page.locator(".sheet").evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
    const beforePan=await view();
    await page.mouse.move(125,285);
    await page.mouse.down();
    await page.mouse.move(210,290,{steps:6});
    await page.mouse.up();
    assert.notEqual(await view(),beforePan);
    await page.click('[aria-label="Show whole world"]');
    assert.equal(await page.locator('.borough:visible').count(),7);
    await check('.borough:visible');
    await page.click('[data-center]');
    await page.click('[aria-label="Zoom in"]');
    await check('.marker:visible');
    await page.click('[data-business]');
    await page.waitForSelector('.west-trips');
    await page.click('[data-business]');
    await page.click('.sheet-close');
    await page.click('[data-open=rides]');
    await page.click('[data-act=transport][data-id=bicycle]');
    await page.waitForFunction(()=>window.__es.player.bikeSelected);
    await page.click('[data-open=map]');
    await page.fill('.atlas-search input','Falls Express');
    await page.keyboard.press('Enter');
    await page.click('.place-info .buy');
    await page.waitForFunction(()=>Math.abs(window.__es.player.x+542)<1);
    await page.click('[data-open=settings]');
    await check('[data-act=view]');
    await page.click('[data-act=view][data-id=chase]');
    await page.waitForSelector('[data-id=chase][aria-pressed=true]');
    const music=page.locator('[data-act=toggle][data-id=music]');
    const before=await music.getAttribute('aria-checked');
    await music.click();
    assert.notEqual(await music.getAttribute('aria-checked'),before);
    assert.deepEqual(errors,[]);
    console.log(width,'passed');
    await page.close();
  }
} finally {await browser.close();}
