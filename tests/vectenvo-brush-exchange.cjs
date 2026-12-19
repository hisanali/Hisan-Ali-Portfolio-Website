const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const p=await browser.newPage({viewport:{width:1230,height:840}});
 p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e)});
 await p.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
 if(process.env.OFFLINE){await p.evaluate(()=>navigator.serviceWorker.ready);await p.context().setOffline(true);await p.reload()}
 const field=name=>p.locator('#modal').getByLabel(name,{exact:true});
 await p.evaluate(()=>{
  const n=document.createElementNS(ns,'polygon');attrs(n,{points:'100,100 400,200 100,300'});svg.replaceChildren(n);select(n);
 });
 await p.click('#captureBrush');
 await field('Two colors').check();await field('Corner tile').selectOption('Dot');
 await field('Start tile').selectOption('Diamond');await field('End tile').selectOption('Dot');
 await field('Width at 50%').press('ArrowUp');
 p.once('dialog',d=>d.accept('Triangle'));
 await p.getByText('Save preset',{exact:true}).click();
 const wait=p.waitForEvent('download');await p.getByText('Export JSON').click();
 const file=await (await wait).path();
 if(process.env.JSON_OUT)require('fs').copyFileSync(file,process.env.JSON_OUT);
 await p.evaluate(()=>localStorage.removeItem('vectenvo.brushes.v1'));
 await p.reload();
 await p.evaluate(()=>setTool('brush'));
 await p.locator('#actions').getByRole('button',{name:'Brush…'}).click();
 await p.locator('#modal input[type=file]').setInputFiles(file);await p.getByText('1 imported').waitFor();
 await field('Saved brushes').selectOption({label:'Triangle'});
 assert.equal(await field('Motif').inputValue(),'Custom');
 assert.equal(await field('Width at 50%').inputValue(),'101');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await p.getByText('Use brush',{exact:true}).click();
 const result=await p.evaluate(()=>{
 const n=document.createElementNS(ns,'path');attrs(n,{fill:'none',stroke:'#333','stroke-width':10});svg.append(n);
 finishFreehand(n,[{x:10,y:100},{x:600,y:100}],true);
 setTool('select');select(n);return JSON.parse(n.dataset.brush);
 });
 assert.equal(result.tile.length,96);assert.equal(result.end,'Dot');assert.equal(result.start,'Diamond');
 assert.equal(result.corner,'Dot');assert.ok(await p.locator('#paper pattern path').count()>=2);
 await p.click('#widthEdit');
 const h=await p.locator('.widthDot').nth(2).boundingBox();
 await p.mouse.move(h.x+7,h.y+7);await p.mouse.down();await p.mouse.move(h.x+7,h.y+24,{steps:4});await p.mouse.up();
 await p.locator('#widthLayer').getByText('Done').click();
 assert.ok(await p.evaluate(()=>JSON.parse(selected.dataset.brush).widths[2]>1.1));
 await p.click('#undo');assert.equal(await p.evaluate(()=>JSON.parse(svg.querySelector('[data-brush]').dataset.brush).widths[2]),1.01);
 assert.deepEqual(errors,[]);console.log('Capture, tile settings, width profile, preset reload and stroke passed');
 }finally{await browser.close()}
})();
