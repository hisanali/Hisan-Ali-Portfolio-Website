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
 const n=document.createElementNS(ns,'path');attrs(n,{d:'M400 200 Q460 120 470 240 Q420 290 400 200Z',fill:'#e14436'});svg.replaceChildren(n);select(n);
 });
 const field=name=>p.locator('#modal').getByLabel(name,{exact:true});
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 const open=()=>p.click('#repeatEdit');
 await open();await click('Apply');
 assert.equal(await p.evaluate(()=>selected.children.length),12);
 await open();await field('Layout').selectOption('Brick');await field('Rows').fill('2');await click('Apply');
 assert.equal(await p.evaluate(()=>selected.children.length),8);
 await open();await field('Layout').selectOption('Radial');await field('Instances').fill('16');await field('Final scale %').fill('65');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Apply');assert.equal(await p.evaluate(()=>selected.children.length),16);
 await p.evaluate(()=>{mount(snapshot());select(svg.firstElementChild)});
 await open();await field('Layout').selectOption('Mirror');await click('Apply');
 assert.ok(await p.evaluate(()=>selected.lastElementChild.getCTM().a<0));
 await open();await click('Release');
 await p.evaluate(()=>{const n=selected.cloneNode(true);n.setAttribute('fill','#126faa');n.setAttribute('transform','translate(250 300)');svg.append(n);setPicked([selected,n])});
 await open();await field('Intermediate steps').fill('3');await click('Apply');
 assert.equal(await p.evaluate(()=>selected.children.length),5);
 assert.equal(await p.evaluate(()=>selected.children[2].getAttribute('fill')),'#7a5a70');
 await open();await click('Expand');assert.ok(await p.evaluate(()=>!selected.dataset.repeatPlan));
 await p.click('#undo');assert.ok(await p.evaluate(()=>svg.firstElementChild.dataset.repeatPlan));
 assert.deepEqual(errors,[]);console.log('Grid, brick, radial, mirror, blend colors, expand, release, reopen and undo passed');
 }finally{await browser.close()}
})();
