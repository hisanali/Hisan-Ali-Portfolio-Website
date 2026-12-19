const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
  const p=await b.newPage({viewport:{width:1440,height:900}});
  p.setDefaultTimeout(6500);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/?art=hajar');
  if(process.env.OFFLINE){await p.evaluate(()=>navigator.serviceWorker.ready);await p.context().setOffline(true);await p.reload()}
  await p.waitForSelector('#paper text');
  const shot=async name=>{if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/'+name+'.png'})};
  const action=async (label,cmd)=>{
   await p.locator('#menus').getByRole('button',{name:label,exact:true}).click();
   await p.locator('#popup').getByRole('button',{name:cmd,exact:true}).click();
  };
  const mode=name=>p.selectOption('#workspace',name);
  await shot('Classic');
  await p.click('#home');await p.locator('.samples img').evaluateAll(nodes=>Promise.all(nodes.map(n=>n.decode())));await shot('Home');
  await p.click('#body button:text("New file")');
  await p.fill('[name=count]','4');await p.fill('[name=columns]','2');
  assert.equal(await p.locator('.boardPreview rect').count(),4);await shot('New-Document');
  await p.click('#boardForm button[type=submit]');
  await p.click('#lastBoard');assert.equal(await p.inputValue('#boardChooser'),'3');
  await p.click('#firstBoard');assert.equal(await p.inputValue('#boardChooser'),'0');
  await p.click('#zoomMenu');await p.locator('#popup').getByRole('button',{name:'100%',exact:true}).click();
  await p.waitForFunction(()=>document.getElementById('fit').textContent==='100%');
  await p.click('#arrangeDocs');await p.click('#popup button:text("Previous Document")');
  await p.waitForSelector('#paper text');
  await mode('Essentials');assert.equal(await p.locator('#tools>span').count(),7);
  assert.ok(await p.isVisible('#paint'));assert.ok(!await p.isVisible('#control'));
  await action('Window','Interface…');await p.click('.interfacePrefs button:text("Graphite")');await p.click('#body button:text-is("Apply")');
  await p.click('#rail [title=Layers]');await action('Window','Save Workspace');
  await mode('Essentials Classic');await action('Window','Restore Saved Workspace');
  assert.ok(await p.isVisible('#layers'));assert.equal(await p.inputValue('#workspace'),'Essentials');
  await mode('Canvas Only');await mode('Essentials');assert.ok(await p.isVisible('#layers'));
  await p.click('#rail [title=Properties]');await p.click('[data-tool=select]');
  await p.waitForTimeout(300);await shot('Essentials');
  await p.evaluate(()=>select(svg.querySelector('text')));
  await action('View','Hide Contextual Task Bar');assert.ok(!await p.isVisible('#context'));
  await action('View','Reset Contextual Task Bar');assert.ok(await p.isVisible('#context'));
  await p.keyboard.press('x');assert.equal(await p.getAttribute('#strokechip','aria-pressed'),'true');
  await p.keyboard.press('d');assert.equal(await p.evaluate(()=>selected.getAttribute('fill')),'#ffffff');
  await p.keyboard.press('Shift+x');assert.equal(await p.evaluate(()=>selected.getAttribute('fill')),'#000000');
  await p.keyboard.press('/');assert.equal(await p.evaluate(()=>selected.getAttribute('fill')),'none');
  await p.keyboard.press('Control+z');
  await p.keyboard.press('f');assert.ok(!await p.isVisible('nav'));await p.keyboard.press('Escape');
  assert.ok(await p.isVisible('nav'));
  for(const width of [1024,768,617,390]){
   await p.setViewportSize({width,height:815});
   await p.waitForTimeout(180);
   const sizes=await p.evaluate(()=>[document.body.scrollWidth,document.querySelector('header').scrollWidth,document.querySelector('footer').scrollWidth]);
   assert.ok(sizes.every(v=>v<=width+1),width+' '+sizes);
   if(width===617)await shot('Compact');
  }
  assert.deepEqual(errors,[]);console.log('Workspace, themes, menus, artboards, controls, paint, keyboard and four widths passed');
 }finally{await b.close()}
})();
