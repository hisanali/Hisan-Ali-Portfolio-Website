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
 const nodes=Array.from({length:7},(_,i)=>{
 const n=document.createElementNS(ns,'rect');attrs(n,{x:150+i*85,y:240,width:65,height:460,rx:30,fill:['#163259','#095271','#008586','#31b09c','#edb554','#fb8147','#e84543'][i]});return n;
 });svg.replaceChildren(...nodes);setPicked(nodes);
 });
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 const drag=async(i,dx,dy)=>{
 const b=await p.locator('.deformStudio circle[data-index="'+i+'"]').boundingBox();
 await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();await p.mouse.move(b.x+b.width/2+dx,b.y+b.height/2+dy,{steps:6});await p.mouse.up();
 };
 const read=()=>p.locator('.deformStudio svg g:first-child path').nth(3).getAttribute('d');
 await p.click('#deformEdit');const start=await read();await drag(0,35,28);
 const envelope=await read();assert.notEqual(envelope,start);
 await click('Perspective');assert.notEqual(await read(),envelope);
 await click('Mesh');await drag(4,62,-42);await drag(7,-42,18);
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 const mesh=await read();await click('Apply curves');
 assert.equal(await p.locator('#paper path').nth(3).getAttribute('d'),mesh);
 await p.click('#undo');assert.equal(await p.locator('#paper rect').count(),7);
 await p.click('#redo');await p.evaluate(()=>{mount(snapshot());select(svg.children[3])});
 assert.equal(await p.locator('#paper path').nth(3).getAttribute('d'),mesh);
 await p.click('#deformEdit');await click('Warp');
 const results=new Set();
 for(const name of ['Arc','Wave','Bulge','Pinch','Twist']){
 await p.getByLabel('Warp style').selectOption(name);
 const d=await p.locator('.deformStudio svg g:first-child path').first().getAttribute('d');
 assert.ok(!/NaN|Infinity/.test(d));results.add(d);
 }
 assert.equal(results.size,5);await click('Cancel');assert.deepEqual(errors,[]);
 console.log('Envelope, perspective, mesh drag, five warps, undo, redo and SVG reopening passed');
 }finally{await browser.close()}
})();
