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
  svg.replaceChildren();
  for(const x of [100,500]){
   const n=document.createElementNS(ns,'rect');attrs(n,{x,y:150,width:240,height:200,rx:40,fill:'#ffbc30'});svg.append(n);
  }
  select(svg.firstElementChild);
 });
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 const field=name=>p.locator('#modal').getByLabel(name,{exact:true});
 await p.click('#appearanceEdit');
 await click('+ Fill');await click('+ Stroke');
 await field('Fill color').fill('#0000ff');await field('Fill opacity').fill('100');
 await field('Fill blend').selectOption('multiply');
 await click('Duplicate Fill');assert.equal(await field('Fill blend').count(),2);
 await p.getByLabel('Remove Fill',{exact:true}).first().click();
 await click('Solo Fill');assert.equal(await field('Show Base').isChecked(),false);
 await click('Show all');assert.equal(await field('Show Base').isChecked(),true);
 await field('Outer glow').fill('8');await click('Disable outer glow');
 const filters=()=>p.locator('.lookStudio filter').count();
 assert.equal(await filters(),0);await click('Enable outer glow');assert.equal(await filters(),1);
 await click('Bypass effects');assert.equal(await filters(),0);
 await click('Enable effects');assert.equal(await filters(),1);
 for(const [button,text] of [['Save style','Indigo'],['Duplicate style','Night'],['Rename style','Midnight']]){
  p.once('dialog',d=>d.accept(text));await click(button);
 }
 assert.deepEqual(await field('Graphic styles').locator('option').allTextContents(),['Graphic styles','Indigo','Midnight']);
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Reset effects');assert.equal(await filters(),0);
 await click('Apply appearance');
 const pixel=await p.evaluate(async()=>{
   const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(serializeScene({x:0,y:0,w:400,h:400}));await img.decode();
   const c=document.createElement('canvas');c.width=c.height=400;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
   return Array.from(ctx.getImageData(210,240,1,1).data);
 });
 assert.deepEqual(pixel,[0,0,48,255]);
 await p.click('#undo');await p.click('#redo');
 assert.equal(await p.evaluate(()=>JSON.parse(svg.querySelector('[data-appearance]').dataset.appearance).layers[1].blend),'multiply');
 await p.evaluate(()=>{
  const nodes=['#ff0000','#000000'].map((fill,i)=>{
   const n=document.createElementNS(ns,'rect');attrs(n,{fill,x:0,y:0,width:i?100:200,height:200});return n;
  });
  svg.replaceChildren(...nodes);setPicked(nodes);
 });
 const mask=name=>p.locator('#maskTools').getByText(name,{exact:true}).click();
 const alpha=()=>p.evaluate(async()=>{
  const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(serializeScene({x:0,y:0,w:200,h:200}));await img.decode();
  const c=document.createElement('canvas');c.width=c.height=200;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
  return [50,150].map(x=>ctx.getImageData(x,50,1,1).data[3]);
 });
 await mask('Make opacity mask');assert.deepEqual(await alpha(),[0,0]);
 await mask('Use alpha');
 const dx=p.getByLabel('Mask X (px)',{exact:true});
 await dx.fill('100');await dx.press('Tab');assert.deepEqual(await alpha(),[0,255]);
 await mask('Reset mask');assert.deepEqual(await alpha(),[0,0]);
 await p.click('#undo');assert.deepEqual(await alpha(),[0,255]);
 await p.evaluate(()=>select(svg.querySelector('[data-ve-mask]')));
 await mask('Release mask');assert.equal(await p.evaluate(()=>picked.length),2);
 assert.deepEqual(errors,[]);console.log('Blend pixels, duplicate, solo, styles, bypass, mask offset, reset, undo and release passed');
 }finally{await browser.close()}
})();
