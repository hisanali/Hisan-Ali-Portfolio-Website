import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
const url=process.env.ES_URL||'http://localhost:5183/';
try{
  const p=await browser.newPage();
  p.on('pageerror',e=>console.error(e.message));
  await p.goto(url);
  await p.locator('.boot-play').click();
  await p.waitForFunction(()=>window.__es?.running);
  assert.equal(await p.evaluate(()=>window.__es.player.look.kit),true);
  await p.goto(url);
  await p.locator('.boot-online:not(.boot-valley)').click();
  assert.equal(await p.locator('.city-cast input').first().inputValue(),'12');
  assert.equal(await p.locator('[name=outfit]:checked').inputValue(),'12');
  await p.locator('[name=name]').fill('Test');
  await p.locator('.room-go').click();
  await p.waitForFunction(()=>window.__es?.room?.connected);
  assert.equal(await p.evaluate(()=>window.__es.player.look.kit),true);
  await p.evaluate(()=>localStorage.setItem('es-online-profile',JSON.stringify({gender:'female',outfit:'bistro',name:'Test'})));
  await p.evaluate(()=>localStorage.removeItem('es-online-room'));
  await p.goto(url);
  await p.locator('.boot-online:not(.boot-valley)').click();
  assert.equal(await p.locator('[name=outfit]:checked').inputValue(),'bistro');
  console.log('Kit default in solo and online, saved outfit retained');
}finally{await browser.close()}
