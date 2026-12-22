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
  await action('Help','Keyboard Shortcuts…');
  await p.fill('#body input','Pencil');
  assert.match(await p.inputValue('#body textarea'),/Pencil/);
  await p.click('#close');
  await p.evaluate(()=>{
   const n=document.createElementNS(ns,'circle');attrs(n,{cx:200,cy:200,r:100,fill:'red'});
   svg.append(n);select(n);
  });
  await action('Object','Dimensions…');
  await p.selectOption('[name=axis]','Radius');
  await p.click('#body button:text("Add dimensions")');
  assert.match(await p.textContent('#paper [data-dimension] text'),/^R 100/);
  await p.click('#undo');
  await p.evaluate(()=>{
   const g=document.createElementNS(ns,'g');
   g.innerHTML='<g><path d="M10 10C10 100 100 100 100 10" stroke="blue"/></g>';
   svg.append(g);select(g.querySelector('path'));
  });
  await action('Window','Collapse All Layers');
  await action('Window','Locate Selection');
  await p.waitForSelector('#layers [data-located]');
  const length=await p.evaluate(()=>selected.getTotalLength());
  await action('Object','Add Anchor Points');
  assert.equal(await p.evaluate(()=>parseShape(selected)[0].nodes.length),3);
  assert.ok(Math.abs(await p.evaluate(()=>selected.getTotalLength())-length)<.01);
  await action('Object','Envelope & warp…');
  await p.getByRole('button',{name:'Warp',exact:true}).click();
  await p.selectOption('#body select','Pin');
  await p.waitForSelector('#body label:has-text("Radius") input');
  await p.getByRole('button',{name:'Apply curves'}).click();
  assert.ok(Math.abs(await p.evaluate(()=>selected.getTotalLength())-length)>.01);
  await p.evaluate(()=>{
   svg.innerHTML='<line x1="0" y1="0" x2="100" y2="100" stroke="red"/><line transform="translate(10 0)" x1="90" y1="0" x2="-10" y2="100" stroke="blue"/>';
   setPicked([...svg.children]);
  });
  await action('Object','Trim Line Ends to Crossing');
  assert.deepEqual(await p.evaluate(()=>picked.map(n=>Math.round(+n.getAttribute('x2')))),[50,40]);
  await p.click('#undo');
  assert.equal(await p.evaluate(()=>svg.querySelector('line').getAttribute('x2')),'100');
  assert.deepEqual(errors,[]);
  console.log('Shortcuts, dimensions, layer reveal, anchor geometry and pin warp passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
