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
 await p.click('#imageActions button:first-child');
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 await click('1:1');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Apply crop');
 const size=()=>p.evaluate(()=>{const n=svg.querySelector('image');return [n.width.baseVal.value,n.height.baseVal.value]});
 assert.deepEqual(await size(),[360,360]);
 assert.ok(await p.evaluate(()=>{const s=serializeScene(extent(),true);return !s.includes('data-original')&&!s.includes('flower.png')}));
 assert.ok(await p.evaluate(()=>{
   const n=svg.querySelector('image'),name=n.dataset.fileName;
   delete n.dataset.fileName;
   const safe=!serializeScene(extent(),true).includes('data-original')&&snapshot().includes('data-original');
   n.dataset.fileName=name;return safe;
 }));
 await p.click('#undo');assert.deepEqual(await size(),[440,360]);
 await p.click('#redo');assert.deepEqual(await size(),[360,360]);
 await p.evaluate(()=>{showPanel('links');window.showOpenFilePicker=undefined});
 await p.evaluate(()=>{window.showSaveFilePicker=async()=>({
  createWritable:async()=>({write:async bytes=>window.original=bytes,close:async()=>{}}),
  getFile:async()=>new File([window.original],'original.png',{type:'image/png'})
 })});
 await p.locator('#links').getByText('Unembed…').click();
 await p.locator('#links').getByText('original.png').waitFor();
 assert.equal(await p.evaluate(()=>btoa(String.fromCharCode(...window.original))),png);
 assert.deepEqual(await size(),[360,360]);
 await p.click('#undo');await p.locator('#links').getByText('Unembed…').waitFor();
 const chooser=p.waitForEvent('filechooser');
 await p.locator('#links').getByText('Relink…').click();
 await (await chooser).setFiles({name:'second.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
 await p.locator('#links').getByText('second.png').waitFor();
 assert.deepEqual(await size(),[360,360]);
 await p.locator('#links').getByText('Embed',{exact:true}).click();
 await p.evaluate(()=>mount(snapshot()));
 await p.locator('#links').getByText('Crop…').click();await click('Full');await click('Apply crop');
 assert.deepEqual(await size(),[440,360]);
 await p.evaluate(async()=>{
  const root=await navigator.storage.getDirectory(),handle=await root.getFileHandle('preview.png',{create:true});
  const stream=await handle.createWritable();await stream.write(await (await fetch(svg.querySelector('image').href.baseVal)).blob());await stream.close();
  window.showOpenFilePicker=async()=>[handle];
 });
 await p.locator('#links').getByText('Relink…').click();
 await p.locator('#links').getByText('Update',{exact:true}).waitFor();
 await p.evaluate(async()=>{
  const handle=imageHandles.get(svg.querySelector('image').dataset.linked),stream=await handle.createWritable();
  const c=document.createElement('canvas');c.width=200;c.height=120;
  await stream.write(await new Promise(resolve=>c.toBlob(resolve)));await stream.close();renderLinks();
 });
 await p.locator('#links').getByText('Modified · Update available').waitFor();
 await p.locator('#links').getByText('Update',{exact:true}).click();
 await p.waitForFunction(()=>svg.querySelector('image').dataset.pixels==='200 × 120');
 assert.equal(await p.evaluate(()=>svg.querySelector('image').dataset.pixels),'200 × 120');
 assert.deepEqual(await size(),[440,360]);
 assert.deepEqual(errors,[]);console.log('Crop, export privacy, undo, redo, fallback relink, embed, reopen and file handle update passed');
 }finally{await browser.close()}
})();
