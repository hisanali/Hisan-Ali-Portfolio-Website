import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {webkit}=createRequire(import.meta.url)('playwright');
const b=await webkit.launch();
try{
  const p=await b.newPage({viewport:{width:900,height:510}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(new URL('?floors',process.env.ES_URL||'http://localhost:5183/').href);
  await p.waitForFunction(()=>window.__es?.running);
  await p.addStyleTag({content:'body *:not(canvas):not(:has(canvas)){visibility:hidden!important}'});
  const tested=await p.evaluate(()=>{
    const g=window.__es, kinds=[];
    g.running=false;
    for(const id of ['mall','airport','bakery','supermarket']){
      const shop=g.sites.find(s=>s.def.id===id);
      shop.unlock('@buy',true);
      for(const sh of shop.shelves){
        if(sh.def.model==='hold')continue;
        if(!sh.mesh)shop.unlock(sh.def.id,true);
        const pile=sh.pile,cap=sh.def.cap;
        const stock=sh.mesh.getObjectByName('shelf-stock-'+pile.kind);
        if(!stock)throw Error('Missing shelf '+sh.def.id);
        pile.setCount(cap);
        for(let i=cap;i>0;i--){
          if(stock.count!==i||!stock.visible||!pile.take())throw Error('Mismatch '+sh.def.id);
        }
        if(stock.visible||stock.count||pile.take())throw Error('Phantom item');
        pile.add(cap);
        if(!stock.visible||stock.count!==cap)throw Error('Restock failed');
        kinds.push(pile.kind);
      }
    }
    return kinds;
  });
  assert.deepEqual(tested.sort(),['bread','chocolate','croissant','donut','handbag','handbag','milk','milk','perfume','perfume','produce','produce','snack','snack','souvenir']);
  if(process.argv[2])for(const kind of new Set(tested)){
    await p.evaluate(kind=>{
      const g=window.__es;
      const site=g.sites.find(s=>s.owned&&s.shelves.some(sh=>sh.pile.kind===kind&&sh.mesh));
      const sh=site.shelves.find(sh=>sh.pile.kind===kind);
      const x=site.x0+sh.def.x,z=sh.def.z,s=g.stage;
      s.setView('chase');s.followBehind(g.player,.016,[],g.homeCars);
      const a=sh.mesh.rotation.y;
      s.camera.position.set(x+.66*Math.cos(a)+2.14*Math.sin(a),2.13,z+2.14*Math.cos(a)-.66*Math.sin(a));
      s.camera.lookAt(x,.86,z);s.camera.updateMatrixWorld();
      s.renderer.render(s.scene,s.camera);
    },kind);
    await p.screenshot({path:process.argv[2]+'/'+kind+'.jpg'});
  }
  assert.deepEqual(errors,[]);
  console.log('Full, depleted and restocked',tested);
}finally{await b.close()}
