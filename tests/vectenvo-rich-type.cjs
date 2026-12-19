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
 const copy=field('Text content');
 await copy.fill('Studio 123 مرحبا');
 await copy.evaluate(t=>t.setSelectionRange(0,6));
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 await click('Bold');await click('Italic');
 await p.locator('.richTools summary').click();
 await field('Digit form').selectOption('Arabic');await field('Fractions').check();
 await copy.evaluate(t=>t.setSelectionRange(7,7));
 await field('Unicode code point').fill('U+2605');await click('Insert');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await apply();
 const styled=()=>p.locator('#paper text tspan[font-weight="700"][font-style="italic"]').allTextContents();
 assert.equal(await p.locator('#paper text').textContent(),'Studio ★١٢٣ مرحبا');
 assert.deepEqual(await styled(),['Studio']);
 assert.match(await p.locator('#paper text').evaluate(t=>t.style.fontFeatureSettings),/frac/);
 await p.click('#undo');assert.deepEqual(await styled(),[]);
 await p.click('#redo');assert.deepEqual(await styled(),['Studio']);
 await p.evaluate(()=>{mount(snapshot());select(svg.querySelector('text'))});
 await p.click('#typeEdit');assert.equal(await copy.inputValue(),'Studio ★123 مرحبا');
 await field('Layout').selectOption('Area');await field('Frame width').fill('240');await apply();
 assert.deepEqual(await styled(),['Studio']);
 assert.deepEqual(errors,[]);console.log('Mixed styles, digits, glyph insertion, features, history, reload and wrapping passed');
 }finally{await browser.close()}
})();
