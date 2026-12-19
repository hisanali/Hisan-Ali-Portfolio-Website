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
  svg.replaceChildren();select(null);setTool('brush');
 });
 const field=name=>p.locator('#modal').getByLabel(name,{exact:true});
 await p.locator('#actions').getByRole('button',{name:'Brush…'}).click();
 await field('Brush').selectOption('Calligraphy');await field('Angle °').fill('30');
 await field('Size').fill('32');await field('Width profile').selectOption('Swell');
 await p.getByRole('button',{name:'Use brush'}).click();
 const box=await p.locator('#paper').boundingBox();
 for(let i=0;i<=36;i++){
  await p.mouse.move(box.x+box.width*(.1+i/45),box.y+box.height*(.4+.15*Math.sin(i/6)));
  if(!i)await p.mouse.down();
 }
 await p.mouse.up();
 const path=p.locator('#paper path[data-brush]').first();
 const d=()=>path.getAttribute('d');
 const first=await d();
 assert.ok(first.endsWith('Z'));
 await p.evaluate(()=>{setTool('select');select(svg.querySelector('[data-brush]'))});
 const results=new Set([first]);
 for(const kind of ['Scatter','Pattern','Art','Taper','Round']){
  await p.click('#brushEdit');await field('Brush').selectOption(kind);
  if(kind==='Scatter')await field('Scatter %').fill('40');
  if(kind==='Pattern'&&process.env.SHOT)await p.screenshot({path:process.env.SHOT});
  if(kind==='Round')await field('Width profile').selectOption('Uniform');
  await p.getByRole('button',{name:'Apply stroke'}).click();
  const result=await d();assert.ok(!result.includes('NaN'));results.add(result);
 }
 assert.equal(results.size,6);
 const last=await d();
 await p.click('#undo');assert.notEqual(await d(),last);
 await p.click('#redo');assert.equal(await d(),last);
 await p.evaluate(()=>mount(snapshot()));assert.equal(await d(),last);
 assert.deepEqual(errors,[]);console.log('Brush gesture, six styles, profiles, undo, redo and SVG round trip passed');
 }finally{await browser.close()}
})();
