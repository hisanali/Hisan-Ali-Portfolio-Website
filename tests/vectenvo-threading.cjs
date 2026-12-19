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
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 const text='Morning light\nOver the hills\nA quiet road\nInto the sky';
 await field('Font size').fill('32');await field('Text content').fill(text);
 await field('Height (0 = auto)').fill('75');
 assert.match(await p.locator('.storyFrames output').textContent(),/Overset/);
 await click('Link frame');
 assert.match(await p.locator('.storyFrames output').textContent(),/Text fits/);
 p.once('dialog',d=>d.accept('Headline'));await click('Save style');
 await field('Style category').selectOption('Paragraph');
 p.once('dialog',d=>d.accept('Body'));await click('Save style');
 if(process.env.SHOT){await p.locator('#modal').evaluate(el=>el.scrollTop=0);await p.screenshot({path:process.env.SHOT})}
 await apply();
 const lines=()=>p.locator('#paper tspan').allTextContents();
 assert.deepEqual(await lines(),text.split('\n'));
 assert.equal(await p.locator('#paper [data-frame="1"]').count(),2);
 await p.evaluate(()=>{mount(snapshot());select(svg.querySelector('text'))});
 await p.click('#typeEdit');await field('Font size').fill('20');
 await field('Saved text styles').selectOption({label:'Headline'});
 assert.equal(await field('Font size').inputValue(),'32');
 await field('Style category').selectOption('Paragraph');
 await field('Alignment').selectOption('end');await field('Saved text styles').selectOption({label:'Body'});
 assert.equal(await field('Alignment').inputValue(),'start');
 await click('Remove frame');await apply();
 assert.equal((await lines()).length,2);
 assert.equal(await p.evaluate(()=>JSON.parse(selected.dataset.layout).text),text);
 await p.click('#undo');assert.deepEqual(await lines(),text.split('\n'));
 await p.click('#redo');assert.equal((await lines()).length,2);
 assert.deepEqual(errors,[]);console.log('Threading, overflow recovery, both style types, document round trip, undo and redo passed');
 }finally{await browser.close()}
})();
