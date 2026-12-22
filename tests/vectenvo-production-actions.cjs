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
   svg.innerHTML='<rect width="100" height="80" fill="#f00"/><image data-file-name="A.jpg"/><image data-file-name="a.jpg"/>';
   select(svg.firstChild);
  });
  await action('Object','Grayscale Solid Colors');
  assert.equal(await p.evaluate(()=>selected.getAttribute('fill')),'#363636');
  await p.click('#undo');
  await p.evaluate(()=>select(svg.querySelector('rect')));
  await action('Object','Invert Solid Colors');
  assert.equal(await p.evaluate(()=>selected.getAttribute('fill')),'#00ffff');
  await action('File','Placed Image Report…');
  assert.equal((await p.inputValue('#body textarea')).match(/duplicate name/g).length,2);
  await p.click('#close');
  await p.evaluate(()=>{
   const g=document.createElementNS(ns,'g');svg.append(g);
   paintAppearance(g,selected,{layers:['Base','Fill'].map(kind=>({kind,visible:true,color:'#333333',opacity:100}))});
   select(g);
  });
  await action('Object','Reverse Paint Order');
  assert.equal(await p.evaluate(()=>JSON.parse(selected.dataset.appearance).layers[0].kind),'Fill');
  const d=await p.evaluate(()=>{
   const n=document.createElementNS(ns,'path');svg.append(n);
   attrs(n,{fill:'none',stroke:'#aabbcc'});
   paintBrush(n,{...brushDefaults,style:'Taper',profile:'Rise',size:20,line:'M10 10 L250 50',samples:[]});
   select(n);return n.getAttribute('d');
  });
  await action('Object','Reverse Brush Direction');
  assert.notEqual(await p.evaluate(()=>selected.getAttribute('d')),d);
  await p.click('#undo');
  assert.equal(await p.evaluate(()=>svg.querySelector('[data-brush]').getAttribute('d')),d);
  assert.deepEqual(errors,[]);
  console.log('Solid color, image audit, appearance order, brush geometry and undo passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
