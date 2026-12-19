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
 await click('+ Fill');await click('+ Stroke');await field('Stroke width').fill('22');
 await field('Inner glow').fill('10');await field('Outer glow').fill('18');await field('Feather').fill('4');await field('Blend mode').selectOption('multiply');
 await field('Shadow').check();await field('Blur').fill('1');
 p.once('dialog',d=>d.accept('Sunrise'));await click('Save style');
 assert.ok(await p.locator('.lookStudio filter[id]').count());
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Apply appearance');
 assert.equal(await p.locator('#paper g[data-appearance]>g').count(),3);
 await p.evaluate(()=>select(svg.lastElementChild));
 await p.click('#appearanceEdit');await field('Graphic styles').selectOption({label:'Sunrise'});await click('Apply appearance');
 await p.evaluate(()=>{mount(snapshot());select(svg.firstElementChild)});
 assert.equal(await p.locator('#paper g[data-appearance]').count(),2);
 assert.ok(await p.evaluate(()=>selected.style.filter.includes('drop-shadow')));
 await p.click('#appearanceEdit');await click('Restore base');
 assert.equal(await p.evaluate(()=>selected.getAttribute('fill')),'#ffbc30');
 await p.click('#undo');assert.equal(await p.locator('#paper g[data-appearance]').count(),2);
 await p.click('#redo');assert.equal(await p.locator('#paper g[data-appearance]').count(),1);
 assert.equal(await p.evaluate(()=>svg.querySelector('[data-appearance]').style.mixBlendMode),'multiply');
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
 await mask('Invert luminance');assert.deepEqual(await alpha(),[255,0]);
 await mask('Disable mask');assert.deepEqual(await alpha(),[255,255]);
 await mask('Enable mask');await mask('Use alpha');assert.deepEqual(await alpha(),[255,0]);
 const density=p.getByLabel('Mask density (%)');
 await density.fill('50');await density.press('Tab');
 assert.ok(Math.abs((await alpha())[0]-128)<=1);
 await density.fill('100');await density.press('Tab');
 const feather=p.getByLabel('Feather (px)',{exact:true});
 await feather.fill('10');await feather.press('Tab');
 assert.match(await p.locator('#paper mask > g').evaluate(n=>n.style.filter),/blur/);
 await feather.fill('0');await feather.press('Tab');
 await mask('Release mask');assert.equal(await p.evaluate(()=>picked.length),2);
 await p.click('#undo');assert.deepEqual(await alpha(),[255,0]);
 assert.deepEqual(errors,[]);console.log('Stack, style transfer, blur, shadow, SVG round trip, release, undo and redo passed');
 }finally{await browser.close()}
})();
