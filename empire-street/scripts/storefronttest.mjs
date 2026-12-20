import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=await webkit.launch();
try {
  const page=await browser.newPage({viewport:{width:740,height:430}});
  await page.goto(new URL('?floors',process.env.ES_URL||'http://localhost:5183/').href);
  await page.waitForFunction(()=>window.__es?.shopFloors.buildings.size);
  const tested=await page.evaluate(()=>{
    const g=window.__es,f=g.shopFloors;
    g.running=false;
    for(const site of g.sites){
      site.save.owned=true;
      site.save.upgrades.upperFloors=0;
      site.rebuildShell();
    }
    f.update(0);
    const structures=new Set();
    for(const site of g.sites){
      const door=f.doors.get(site),name='shop-sign-'+site.def.id;
      Object.assign(g.player,site.doorFront());
      g.stage.behind=true;
      door.update(g,.1);
      const front=door.group.getObjectByName(name),rear=site.group.getObjectByName(name);
      if(!front||!door.facade.visible||rear.visible)throw Error('Street view '+name);
      for(const board of [front,rear]){
        const sculpture=board.getObjectByName('raised-shop-name');
        if(!sculpture || !sculpture.geometry.attributes.position.array.every(Number.isFinite))
          throw Error('Missing or broken relief lettering '+name);
      }
      const profile=front.geometry.attributes.position.array;
      structures.add(Array.from(profile,v=>v.toFixed(3)).join(','));
      front.updateWorldMatrix(true,false);
      const normal=front.getWorldDirection(g.stage.camera.position.clone());
      if(normal.z*(site.south?-1:1)<.99)throw Error('Facing '+name);
      if(!front.geometry.attributes.position.array.every(Number.isFinite))throw Error('Invalid board '+name);
      g.stage.behind=false;
      door.update(g,.1);
      if(door.facade.visible||!rear.visible)throw Error('Overhead '+name);
    }
    if(structures.size!==g.sites.length)throw Error('Repeated storefront geometry');
    return g.sites.length;
  });
  assert.ok(tested>=21);
  console.log('PASS street signs and overhead cutaways',tested);
}finally{await browser.close()}
