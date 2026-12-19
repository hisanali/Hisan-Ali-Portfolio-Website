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
 const drag=async(q,x,y)=>{
   const b=await p.locator(q).boundingBox();
   await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();
   await p.mouse.move(b.x+b.width/2+x,b.y+b.height/2+y,{steps:5});await p.mouse.up();
 };
 await p.click('#gradientEdit');await click('Mesh');
 for(const label of ['Rows','Columns']){
  const f=p.getByLabel(label,{exact:true});await f.fill('16');await f.press('Tab');
 }
 await click('Edit on canvas');
 assert.equal(await p.locator('.gradientHandles circle').count(),256);
 assert.ok(await p.getByRole('button',{name:'Subdivide'}).isDisabled());
 const point=i=>p.locator('[data-point="'+i+'"]');
 const selected=()=>p.locator('[data-chosen=true]').count();
 await point(119).click();await point(120).click({modifiers:['Shift']});
 assert.equal(await selected(),2);
 const start=await point(120).boundingBox();
 await drag('[data-point="119"]',4,4);
 assert.ok((await point(120).boundingBox()).x>start.x+2);
 await p.getByLabel('Transform selected points').selectOption('10');
 await p.getByLabel('Transform selected points').selectOption('90');
 await click('Sample');
 const sampled=await point(0).getAttribute('fill');
 await point(0).click();
 assert.equal(await point(120).getAttribute('fill'),sampled);
 await p.getByLabel('Canvas point color').fill('#fd4712');
 await p.getByLabel('Influence',{exact:true}).fill('170');
 await p.getByLabel('Select mesh points').selectOption('Row');assert.equal(await selected(),16);
 await p.getByLabel('Select mesh points').selectOption('Column');assert.equal(await selected(),16);
 await p.getByLabel('Select mesh points').selectOption('Point');
 await point(120).click({modifiers:['Shift']});
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Done');
 const state=await read();assert.equal(state.points.length,256);
 for(const i of [119,120]){
  assert.equal(state.points[i].color,'#fd4712');assert.equal(state.points[i].influence,1.7);
 }
 assert.ok(state.points[120].y>state.points[119].y);
 await p.click('#undo');await p.click('#redo');await p.evaluate(()=>mount(snapshot()));
 assert.deepEqual(await read(),state);assert.deepEqual(errors,[]);
 console.log('16x16, multi-drag, sampling, group color, transforms, history and reload passed');
 }finally{await browser.close()}
})();
