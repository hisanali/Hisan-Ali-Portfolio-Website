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
 await p.click('#gradientEdit');await click('Mesh');await click('Edit on canvas');
 await drag('[data-point="4"]',20,-25);
 await drag('[data-edge="3-4"]',-5,47);
 await p.getByLabel('Canvas point color').fill('#ff7132');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Done');
 const result=await read();
 assert.equal(result.points[4].color,'#ff7132');assert.ok(result.points[4].x>.5&&result.bends['3-4'][1]>.05);
 await p.click('#undo');assert.equal(await p.locator('#paper rect').first().getAttribute('fill'),'#1738bb');
 await p.click('#redo');assert.deepEqual(await read(),result);
 await p.evaluate(()=>select(svg.querySelector('rect')));
 const before=await p.evaluate(()=>snapshot());
 await p.click('#canvasEdit');await drag('[data-point="4"]',-20,10);await click('Cancel');

 assert.ok(before===await p.evaluate(()=>snapshot()));
 await p.click('#gradientEdit');await click('Freeform');await click('Edit on canvas');
 await drag('[data-point="2"]',-31,22);await click('Done');
 assert.equal((await read()).kind,'Freeform');
 assert.deepEqual(errors,[]);console.log('Canvas point, curve, color, undo, redo, cancel and freeform passed');
 }finally{await browser.close()}
})();
