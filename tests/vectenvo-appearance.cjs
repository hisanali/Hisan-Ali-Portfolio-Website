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
  svg.replaceChildren();
  for(const x of [100,500]){
   const n=document.createElementNS(ns,'rect');attrs(n,{x,y:150,width:240,height:200,rx:40,fill:'#ffbc30'});svg.append(n);
  }
  select(svg.firstElementChild);
 });
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 const field=name=>p.locator('#modal').getByLabel(name,{exact:true});
 await p.click('#appearanceEdit');
 await click('+ Fill');await click('+ Stroke');await field('Stroke width').fill('22');
 await field('Shadow').check();await field('Blur').fill('1');
 p.once('dialog',d=>d.accept('Sunrise'));await click('Save style');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Apply appearance');
 assert.equal(await p.locator('#paper g[data-appearance]>g').count(),3);
 await p.evaluate(()=>select(svg.lastElementChild));
 await p.click('#appearanceEdit');await field('Graphic styles').selectOption({label:'Sunrise'});await click('Apply appearance');
 await p.evaluate(()=>{mount(snapshot());select(svg.firstElementChild)});
 assert.equal(await p.locator('#paper g[data-appearance]').count(),2);
 assert.ok(await p.evaluate(()=>selected.style.filter.includes('drop-shadow')));
 await p.click('#appearanceEdit');await click('Restore base');
 assert.equal(await p.evaluate(()=>selected.getAttribute('fill')),'#ffbc30');
 await p.click('#undo');assert.equal(await p.locator('#paper g[data-appearance]').count(),2);
 await p.click('#redo');assert.equal(await p.locator('#paper g[data-appearance]').count(),1);
 assert.deepEqual(errors,[]);console.log('Stack, style transfer, blur, shadow, SVG round trip, release, undo and redo passed');
 }finally{await browser.close()}
})();
