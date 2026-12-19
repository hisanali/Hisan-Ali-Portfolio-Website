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
 await click('Edit on canvas');
 const point=i=>p.locator('[data-point="'+i+'"]');
 const arrange=label=>p.getByLabel('Arrange mesh points').selectOption({label});
 const b=await point(4).boundingBox(),x=b.x+b.width/2,y=b.y+b.height/2;
 await p.getByRole('button',{name:'Lasso',exact:true}).click();
 await p.mouse.move( x-25,y-25);await p.mouse.down();
 for(const [u,v] of [[x+25,y-25],[x+25,y+25],[x-25,y+25],[x-25,y-25]])await p.mouse.move(u,v,{steps:5});
 await p.mouse.up();
 assert.equal(await point(4).getAttribute('data-chosen'),'true');
 await drag('[data-point="4"]',20,15);
 await p.getByLabel('Select mesh points').selectOption('All');
 await arrange('Mirror horizontally');
 assert.ok((await point(4).boundingBox()).x<b.x-15);
 await arrange('Align columns');await arrange('Space across');await arrange('Space down');
 const cx=async i=>Number(await point(i).getAttribute("cx"));assert.ok(Math.abs(2*await cx(4)-await cx(3)-await cx(5))<.01);
 await arrange('Blend across');await arrange('Blend down');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await arrange('Average color');await click('Done');
 const state=await read();assert.equal(new Set(state.points.map(v=>v.color)).size,1);
 await p.click('#undo');await p.click('#redo');await p.evaluate(()=>mount(snapshot()));
 assert.deepEqual(await read(),state);assert.deepEqual(errors,[]);
 console.log('Mesh lasso, mirror, alignment, spacing, blend, history and reload passed');
 }finally{await browser.close()}
})();
