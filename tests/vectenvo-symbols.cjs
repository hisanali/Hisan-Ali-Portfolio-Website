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
  const n=document.createElementNS(ns,'rect');attrs(n,{x:100,y:100,width:200,height:200,fill:'#ef6440'});svg.replaceChildren(n);select(n);
 });
 const click=name=>p.locator('#symbolShelf').getByRole('button',{name,exact:true}).click();
 p.once('dialog',d=>d.accept('Coral'));
 await click('Create symbol');await click('Place instance');
 await p.evaluate(()=>applyMatrix(new DOMMatrix().translate(300,0),false));
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 const colors=()=>p.evaluate(async()=>{
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(serializeScene({x:0,y:0,w:700,h:400}));await img.decode();
 const c=document.createElement('canvas');c.width=700;c.height=400;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
 return [180,500].map(x=>Array.from(ctx.getImageData(x,180,1,1).data));
 });
 const red=[239,100,64,255],blue=[34,85,221,255];
 assert.deepEqual(await colors(),[red,red]);
 await click('Edit symbol');
 const recolor=()=>p.evaluate(()=>{$('fill').value='#2255dd';$('fill').dispatchEvent(new Event('change'))});
 await recolor();assert.deepEqual(await colors(),[blue,blue]);
 await click('Done editing');await click('Select linked');assert.equal(await p.evaluate(()=>picked.length),2);
 await p.evaluate(()=>select(svg.querySelector('use')));await click('Break link');
 await p.evaluate(()=>{$('fill').value='#ef6440';$('fill').dispatchEvent(new Event('change'))});
 assert.deepEqual(await colors(),[red,blue]);
 await click('Relink symbol');assert.deepEqual(await colors(),[blue,blue]);
 await p.click('#undo');assert.deepEqual(await colors(),[red,blue]);
 await p.click('#redo');await p.evaluate(()=>mount(snapshot()));assert.deepEqual(await colors(),[blue,blue]);
 await p.evaluate(()=>{select(svg.querySelector('use'));edit(n=>n.setAttribute('opacity','0.5'))});
 await click('Edit symbol');await click('Done editing');
 const pair=await colors();assert.equal(pair[1][3],255);assert.ok(Math.abs(pair[0][3]-128)<=1);
 await p.evaluate(()=>duplicate());assert.equal(await p.locator('#paper use').count(),3);
 assert.deepEqual(errors,[]);console.log('Symbol creation, linked pixels, selection, break, relink, undo, redo and reopening passed');
 }finally{await browser.close()}
})();
