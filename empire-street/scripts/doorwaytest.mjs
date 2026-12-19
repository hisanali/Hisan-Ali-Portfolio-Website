// With Vite running, exercise map travel and the actual collision geometry on both sides of the street.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({channel:process.env.ES_BROWSER || undefined});
try {
  const page = await browser.newPage();
  await page.goto((process.env.ES_URL || 'http://localhost:5183/')+'?floors=all');
  await page.waitForFunction(()=>window.__es?.sites.length);
  const count = await page.evaluate(()=>{
    const game = window.__es, player = game.player;
    let tested = 0;
    for (const view of ['right','left','straight']) {
      game.setView(view);
      for (const site of game.sites) {
        const door = site.doorFront(), direction = site.south ? -1 : 1;
        game.travel(site.def.id);
        if (Math.abs(player.x-door.x)>1 || player.z!==door.z)
          throw Error('Travel failed at '+site.def.id+' in '+view);
        for(let i=0;i<38;i++)
          player.move(1/60,{x:0,y:direction},0,game.groundObstacles(),game.stage.yaw);
        if ((door.z-player.z)*direction<=1.7)
          throw Error('Blocked entering '+site.def.id+' in '+view);
        tested++;
      }
    }
    return tested;
  });
  assert.ok(count>0);
  console.log('PASS',count,'shop entrances after map travel');
} finally {
  await browser.close();
}
