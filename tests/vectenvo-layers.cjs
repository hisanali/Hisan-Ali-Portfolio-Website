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
  const n=document.createElementNS(ns,'rect');attrs(n,{id:'Poster',x:160,y:240,width:300,height:400,fill:'#ef6440'});svg.replaceChildren(n);select(null);showPanel('layers');
 });
 const button=name=>p.locator('#layers').getByRole('button',{name,exact:true});
 const row=name=>p.locator('.layerEntry').filter({hasText:name});
 await button('New layer').click();await button('New sublayer').click();
 await p.evaluate(()=>activeLayer.setAttribute('transform','translate(60 40) scale(.8)'));
 const box=await p.locator('#Poster').boundingBox();
 await row('Poster').dragTo(row('Sublayer'));
 assert.equal(await p.locator('[data-layer-name] #Poster').count(),1);
 assert.ok(Math.abs((await p.locator('#Poster').boundingBox()).x-box.x)<.01);
 await p.evaluate(()=>setTool('rect'));
 const area=await p.locator('#paper').boundingBox();
 await p.mouse.move(area.x+80,area.y+90);await p.mouse.down();await p.mouse.move(area.x+140,area.y+170,{steps:5});await p.mouse.up();
 assert.equal(await p.locator('[data-layer-name] rect').count(),2);
 await p.evaluate(()=>showPanel('layers'));
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await row('Sublayer').getByTitle('Lock',{exact:true}).click();
 assert.equal(await p.evaluate(()=>objects().length),0);
 await row('Sublayer').getByTitle('Unlock').click();
 await row('Poster').getByTitle('Hide').click();
 assert.ok(await p.locator('#Poster').isHidden());
 await p.evaluate(()=>mount(snapshot()));assert.ok(await p.locator('#Poster').isHidden());
 await p.click('#undo');assert.ok(await p.locator('#Poster').isVisible());
 await p.click('#redo');assert.ok(await p.locator('#Poster').isHidden());
 assert.deepEqual(errors,[]);console.log('Nested layers, drag, transformed bounds, lock, hide, reload and history passed');
 }finally{await browser.close()}
})();
