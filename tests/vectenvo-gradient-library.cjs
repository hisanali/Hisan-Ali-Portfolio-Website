const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const p=await browser.newPage({viewport:{width:1230,height:840}});
 p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e)});
 await p.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
 if(process.env.OFFLINE){await p.evaluate(()=>navigator.serviceWorker.ready);await p.context().setOffline(true);await p.reload()}
 await p.evaluate(()=>{
  const n=document.createElementNS(ns,'rect');
  attrs(n,{x:100,y:200,width:700,height:700,fill:'#1738bb'});svg.replaceChildren(n);select(n);
 });
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 const read=()=>p.evaluate(()=>JSON.parse(document.getElementById(svg.querySelector('rect').getAttribute('fill').slice(5,-1)).dataset.gradient));
 const list=p.getByLabel('Gradient library',{exact:true});
 const file=p.locator('.gradLibrary input');
 const open=async()=>{await p.click('#gradientEdit');await click('Mesh')};
 await open();
 p.once('dialog',d=>d.accept('Web mesh'));await click('Save preset');
 const download=p.waitForEvent('download');await click('Export');
 const out=await download;
 const json=require('fs').readFileSync(await out.path());
 assert.equal(JSON.parse(json).entries[0].ramp.stops.length,9);
 if(process.env.OUT)await out.saveAs(process.env.OUT);
 await click('Cancel');await open();
 await list.selectOption({label:'Web mesh'});
 await file.setInputFiles({name:'test.json',mimeType:'application/json',buffer:json});
 if(process.env.MAC){
   await file.setInputFiles(process.env.MAC);
   await list.selectOption({label:'Mac mesh'});
   assert.equal(await p.locator('.gradChips button').count(),16);
 }
 assert.equal(await list.locator('option').count(),process.env.MAC?3:2);
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Apply gradient');
 const state=await read();assert.equal(state.kind,'Mesh');assert.equal(state.points.length,process.env.MAC?16:9);
 await p.click('#undo');await p.click('#redo');assert.deepEqual(await read(),state);
 await p.reload();assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('VectenvoGradients/1')).length),process.env.MAC?2:1);
 assert.deepEqual(errors,[]);console.log('Gradient library save, export, import, deduplication, apply, history and reload passed');
 }finally{await browser.close()}
})();
