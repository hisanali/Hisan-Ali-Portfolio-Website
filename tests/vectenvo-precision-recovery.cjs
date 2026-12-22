const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
  const p=await b.newPage({viewport:{width:1280,height:850}}),errors=[];
  p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
  await p.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
  await p.waitForSelector('#paper svg');
  if(process.env.OFFLINE){await p.evaluate(()=>navigator.serviceWorker.ready);await p.context().setOffline(true);await p.reload();await p.waitForSelector('#paper svg')}
  const action=async(menu,item)=>{
   await p.locator('#menus').getByRole('button',{name:menu,exact:true}).click();
   await p.locator('#popup').getByRole('button',{name:item,exact:true}).click();
  };
  await p.evaluate(()=>{
   const n=document.createElementNS(ns,'rect');attrs(n,{x:100,y:100,width:288,height:384,fill:'red'});svg.append(n);select(n);
   page.classList.add('outline');saveWorkspace();
  });
  await action('Object','Dimensions…');
  await p.selectOption('[name=axis]','Diagonal');await p.selectOption('[name=unit]','in');
  await p.click('#body button:text("Add dimensions")');
  assert.equal(await p.textContent('#paper [data-dimension] text'),'5.0 in');
  await p.click('#undo');assert.equal(await p.locator('#paper [data-dimension]').count(),0);
  await p.click('#redo');
  await p.waitForTimeout(1100);assert.equal(await p.evaluate(()=>recoveryTransaction("readonly",s=>s.count())),1);
  await p.reload();await p.waitForSelector('#paper svg');await p.waitForSelector('body.outline');
  await action('File','Recovery…');
  await p.locator('#body .linkActions button').first().click();
  await p.waitForSelector('#paper [data-dimension]');
  assert.equal(await p.textContent('#paper [data-dimension] text'),'5.0 in');
  assert.deepEqual(errors,[]);
  console.log('3-4-5 diagonal, undo/redo, workspace reload and recovery passed');
 }finally{await b.close()}
})();
