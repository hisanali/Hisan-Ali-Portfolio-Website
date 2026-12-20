import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {webkit,devices}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage({...devices['iPhone 13 landscape'],deviceScaleFactor:1});
  await page.goto((process.env.ES_URL??'http://localhost:5183/')+'?fleet');
  await page.waitForFunction(()=>window.__es?.running);
  const result=await page.evaluate(()=>{
    const g=window.__es;
    g.running=false;
    g.persist=()=>{};
    const sites=g.sites.filter(s=>!s.owned&&!s.south&&s.def.buy);
    const bought=[];
    for(const site of sites){
      const old=site.shell.group;
      if(old.name!=='lease-preview')throw Error('Missing preview '+site.def.id);
      site.unlock('@buy',true);
      if(old.parent || site.shell.group.name==='lease-preview')throw Error('Old frontage retained '+site.def.id);
      const [a,b]=site.def.shell.door;
      const x=site.x0+(a+b)/2;
      if(site.obstacles.some(o=>o.x0<x&&x<o.x1&&o.z0<=0&&o.z1>=0))throw Error('Door blocked '+site.def.id);
      bought.push(site.def.id);
    }
    return bought;
  });
  assert.ok(result.length>0);
  console.log('Purchased and checked',result);
}finally{await browser.close()}
