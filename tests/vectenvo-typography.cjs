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
  const n=document.createElementNS(ns,'text'),path=document.createElementNS(ns,'path');
  attrs(n,{x:110,y:200,'font-size':48,'font-family':'Georgia',fill:'#142642'});n.textContent='Studio';
  attrs(path,{d:'M80 670 Q450 200 820 670',transform:'translate(30 40) scale(.9)',stroke:'#c47d25',fill:'none'});
  svg.replaceChildren(path,n);select(n);
 });
 const field=name=>p.locator('#modal').getByLabel(name,{exact:true});
 const apply=()=>p.getByRole('button',{name:'Apply text'}).click();
 await p.click('#typeEdit');
 await field('Layout').selectOption('Area');
 await field('Frame width').fill('320');
 await field('Tracking').fill('2');
 await field('Text content').fill('A study of light and texture\nمسقط');
 await apply();
 assert.ok(await p.locator('#paper tspan').count()>=3);
 await p.fill('#size','36');await p.press('#size','Tab');
 assert.ok(await p.locator('#paper tspan').count()>=2);
 await p.locator('#paper tspan').first().dblclick();
 assert.equal(await field('Text content').inputValue(),'A study of light and texture\nمسقط');
 await p.keyboard.press('Escape');
 await p.evaluate(()=>setPicked([svg.querySelector('text'),svg.querySelector('path')]));
 await p.click('#typeEdit');
 await field('Text content').fill('STUDIO   •   MUSCAT');
 await field('Offset %').fill('10');
 await field('Fit to span').check();
 await field('Span %').fill('80');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await apply();
 const check=()=>p.evaluate(()=>{const t=svg.querySelector('textPath');return t&&t.getStartPositionOfChar(0).y>400 && t.getEndPositionOfChar(7).y<600});
 assert.ok(await check());
 await p.click('#undo');assert.ok(await p.locator('#paper tspan').count()>=2);
 await p.click('#redo');assert.ok(await check());
 await p.evaluate(()=>mount(snapshot()));assert.ok(await check());
 await p.setViewportSize({width:390,height:720});
 await p.evaluate(()=>editText(svg.querySelector('text')));
 assert.ok(await p.evaluate(()=>modal.scrollWidth<=modal.clientWidth+1));
 await field('Layout').selectOption('Point');await apply();
 assert.equal(await p.locator('#paper text').textContent(),'STUDIO   •   MUSCAT');
 assert.deepEqual(errors,[]);console.log('Area, RTL copy, reflow, double-click, path range, undo, redo, SVG round trip and narrow layout passed');
 }finally{await browser.close()}
})();
