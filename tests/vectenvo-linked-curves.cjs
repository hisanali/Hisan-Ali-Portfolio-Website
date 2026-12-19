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
 const fs=require('fs'),file=process.env.REFERENCE||__dirname+'/fixtures/vectenvo-curves.json';
 const source=JSON.parse(fs.readFileSync(file)),samples=JSON.parse(fs.readFileSync(file+'.samples'));
 const result=await p.evaluate(({source,samples})=>{
   const canvas=document.createElement('canvas');canvas.width=canvas.height=17;
   return source.entries.map(({ramp},j)=>{
     const s=browserRamp(ramp);gradientPixels(canvas,s);
     const pixels=canvas.getContext('2d').getImageData(0,0,17,17).data;
     const delta=Math.max(...pixels.map((v,i)=>Math.abs(v-(i%4===3?255:(samples[j][i>>2]>>(16-8*(i%4)))&255))));
     return {delta,round:portableRamp(s)};
   });
 },{source,samples});
 console.log('Max channel differences',result.map(r=>r.delta));
 assert.ok(result.every(r=>r.delta<=1));
 source.entries.forEach((e,i)=>{
   const round=result[i].round;
   assert.deepEqual(round.links,e.ramp.links);
   e.ramp.stops.forEach((node,k)=>{
     assert.deepEqual(round.stops[k].p,node.p);
     const zero=Array(4).fill([0,0]);
     assert.deepEqual(round.stops[k].bends||zero,node.bends||zero);
   });
   e.ramp=round;
 });
 if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify(source));
 await p.click('#gradientEdit');
 await p.locator('.gradLibrary input').setInputFiles(file);
 const choose=label=>p.getByLabel('Gradient library').selectOption({label});
 await choose('Linked');await click('Edit on canvas');
 await drag('[data-edge="link:0"]',10,14);
 await p.locator('[data-point="1"]').click({modifiers:['Shift']});
 await click('Link / unlink');
 assert.equal(await p.locator('[data-edge^="link:"]').count(),4);
 await click('Link / unlink');
 await click('Done');assert.equal((await read()).links.length,3);
 await p.click('#gradientEdit');await choose('Cubic');await click('Edit on canvas');
 await p.locator('[data-point="5"]').click();
 await drag('[data-edge="5-6:0"]',3,4);
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Done');
 const state=await read();assert.equal(state.bends['5-6'].length,4);
 await p.click('#undo');assert.equal((await read()).links.length,3);
 await p.click('#redo');assert.deepEqual(await read(),state);
 assert.deepEqual(errors,[]);console.log('Linked gradients, cubic handles and history passed');
 }finally{await browser.close()}
})();
