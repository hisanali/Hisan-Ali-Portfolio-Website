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
 const nodes=[0,1].map(i=>{const n=document.createElementNS(ns,'rect');attrs(n,{x:i*50,y:i*50,width:200-i*100,height:200-i*100,fill:i?'#008899':'#ff4422'});return n});
 svg.replaceChildren(...nodes);setPicked(nodes);
 });
 const alpha=()=>p.evaluate(async()=>{
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(serializeScene({x:0,y:0,w:200,h:200}));await img.decode();
 const c=document.createElement('canvas');c.width=c.height=200;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
 return [20,100].map(x=>ctx.getImageData(x,100,1,1).data[3]);
 });
 const click=name=>p.locator('#hierarchyTools').getByText(name,{exact:true}).click();
 await click('Make clipping mask');assert.deepEqual(await alpha(),[0,255]);
 await click('Release clipping mask');await click('Make compound path');assert.deepEqual(await alpha(),[255,0]);
 await click('Release compound path');assert.deepEqual(await alpha(),[255,255]);
 await p.evaluate(()=>{groupItems();const n=selected.cloneNode(true);n.setAttribute('transform','translate(250 0)');svg.append(n);setPicked([selected,n]);groupItems()});
 await click('Isolate group');
 await p.locator('#paper path').nth(1).dblclick();
 assert.equal(await p.evaluate(()=>objects().length),2);
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await p.keyboard.press('Escape');assert.ok(await p.evaluate(()=>groupScope()===svg.firstElementChild));
 await p.keyboard.press('Escape');assert.ok(await p.evaluate(()=>groupScope()===svg));
 await p.click('#undo');assert.equal(await p.evaluate(()=>objects().length),2);
 assert.deepEqual(errors,[]);console.log('Clip, compound SVG pixels, release, nested isolation, Escape and undo passed');
 }finally{await browser.close()}
})();
