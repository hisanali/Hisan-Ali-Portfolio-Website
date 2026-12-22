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
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 const edit=label=>field('Edit text').selectOption({label});
 const range=(start,end)=>copy.evaluate((el,[a,b])=>{el.focus();el.setSelectionRange(a,b)},[start,end]);
 const selected=()=>copy.evaluate(el=>el.value.slice(el.selectionStart,el.selectionEnd));
 await copy.fill('“A” ‘B’');await range(0,0);await edit('Straighten quotes');
 assert.equal(await copy.inputValue(),String.fromCharCode(34,65,34,32,39,66,39));
 await copy.fill('  fOo + bar...  \n  BAZ  ');await range(0,0);
 await edit('Trim lines');await edit('Title Case');assert.equal(await copy.inputValue(),'Foo + Bar...\nBaz');
 await edit('lowercase');assert.equal(await copy.inputValue(),'foo + bar...\nbaz');
 await click('Find & replace');await field('Find text').fill('...');
 assert.equal(await p.locator('.storyFind small').innerText(),'1 match');
 await click('Find & replace');
 await copy.fill('Straße  one...\nOne only 😃\nمرحبا');
 await range(0,6);await click('Bold');await edit('UPPERCASE');
 assert.equal(await selected(),'STRASSE');
 await click('Find & replace');await field('Find text').fill('one');
 await field('Whole words').check();await field('Match case').check();
 assert.equal(await p.locator('.storyFind small').innerText(),'1 match');
 await field('Match case').uncheck();await click('Find next');assert.equal(await selected(),'one');
 await field('Replace with').fill('two');await click('Replace all');
 await edit('Collapse spaces');await edit('Dashes and ellipses');await edit('Number lines');
 assert.equal(await copy.inputValue(),'1. STRASSE two…\n2. two only 😃\n3. مرحبا');
 await edit('Bullets');await edit('Remove list markers');
 assert.equal(await copy.inputValue(),'STRASSE two…\ntwo only 😃\nمرحبا');
 await click('Paragraph navigation');await field('Paragraph number').fill('3');await click('Go to paragraph');
 assert.equal(await selected(),'مرحبا');
 await field('Find text').fill('two');await click('Find next');await field('Replace with').fill('new');await click('Replace');
 assert.equal(await copy.inputValue(),'STRASSE new…\ntwo only 😃\nمرحبا');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await p.setViewportSize({width:390,height:720});
 assert.ok(await p.evaluate(()=>modal.scrollWidth<=modal.clientWidth+1));
 await p.setViewportSize({width:1230,height:840});
 await apply();
 assert.equal(await p.locator('#paper text tspan[font-weight="700"]').first().textContent(),'STRASSE');
 await p.click('#undo');assert.equal(await p.locator('#paper text').textContent(),'Studio');
 await p.click('#redo');await p.evaluate(()=>{mount(snapshot());select(svg.querySelector('text'))});
 await p.click('#typeEdit');assert.equal(await copy.inputValue(),'STRASSE new…\ntwo only 😃\nمرحبا');
 assert.deepEqual(errors,[]);console.log('Search, replace, case, cleanup, lists, navigation, style runs, history and reload passed');
 }finally{await browser.close()}
})();
