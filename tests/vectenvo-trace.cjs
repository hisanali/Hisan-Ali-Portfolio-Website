const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const p=await browser.newPage({viewport:{width:1230,height:840}});
 p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e)});
 await p.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
 if(process.env.OFFLINE){await p.evaluate(()=>navigator.serviceWorker.ready);await p.context().setOffline(true);await p.reload()}
 const png=await p.evaluate(()=>{
  const c=document.createElement('canvas');c.width=440;c.height=360;
  const ctx=c.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,440,360);
  for(let i=0;i<8;i++){
   ctx.save();ctx.translate(220,180);ctx.rotate(i*Math.PI/4);ctx.fillStyle=['#15355a','#eb5932','#16a398','#ffaa30'][i%4];
   ctx.beginPath();ctx.ellipse(0,-100,31,64,0,0,2*Math.PI);ctx.fill();ctx.restore();
  }
  ctx.fillStyle='#15355a';ctx.beginPath();ctx.arc(220,180,24,0,Math.PI*2);ctx.fill();ctx.clearRect(210,170,20,20);
  return c.toDataURL().split(',')[1];
 });
 await p.locator('#traceFile').setInputFiles({name:'flower.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
 await p.click('#traceEdit');
 const field=name=>p.locator('#modal').getByLabel(name,{exact:true});
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 const ready=()=>p.locator('.traceStudio .gradFooter button:enabled').nth(1).waitFor();
 await ready();
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Outlines');assert.equal(await p.locator('.traceStudio svg path').count(),4);
 await field('Preset').selectOption('Line art');await ready();assert.equal(await p.locator('.traceStudio svg path').count(),1);
 await field('Preset').selectOption('Silhouette');await ready();
 p.once('dialog',d=>d.accept('Ink test'));await click('Save preset…');
 await click('Cancel');await p.click('#traceEdit');
 await field('Preset').selectOption('Ink test');await ready();
 assert.equal(await field('Threshold').inputValue(),'200');
 p.once('dialog',d=>d.accept());await click('Delete preset');
 assert.equal(await field('Preset').inputValue(),'Logo');
 await field('Preset').selectOption('Grayscale');await ready();
 await field('Preset').selectOption('Logo');await ready();await click('Trace');await click('Expand');
 assert.equal(await p.locator('#paper path').count(),4);
 const pixels=await p.evaluate(async()=>{
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(serializeScene({x:230,y:420,w:440,h:360}));await img.decode();
 const c=document.createElement('canvas');c.width=440;c.height=360;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
 return [[220,180],[220,80],[0,0]].map(([x,y])=>Array.from(ctx.getImageData(x,y,1,1).data));
 });
 assert.deepEqual(pixels,[[0,0,0,0],[21,53,90,255],[0,0,0,0]]);
 await p.click('#undo');assert.equal(await p.locator('#paper image').count(),1);
 await p.click('#redo');await p.evaluate(()=>mount(snapshot()));assert.equal(await p.locator('#paper path').count(),4);
 for(const mime of ['image/jpeg','image/webp']){
  const bytes=await p.evaluate(type=>{
   const c=document.createElement('canvas');c.width=256;c.height=128;
   const ctx=c.getContext('2d'),gradient=ctx.createLinearGradient(0,0,256,0);
   gradient.addColorStop(0,'#ff0066');gradient.addColorStop(1,'#2266cc');ctx.fillStyle=gradient;ctx.fillRect(0,0,256,128);
   return c.toDataURL(type).split(',')[1];
  },mime);
  await p.locator('#traceFile').setInputFiles({name:'gradient',mimeType:mime,buffer:Buffer.from(bytes,'base64')});
  await p.click('#traceEdit');await field('Preset').selectOption('High fidelity');await ready();
  assert.ok(await p.locator('.traceStudio svg path').count()>6);await click('Cancel');
 }
 assert.deepEqual(errors,[]);console.log('PNG, color, grayscale, mono, outline, SVG pixels, holes, undo, redo and reopening passed');
 }finally{await browser.close()}
})();
