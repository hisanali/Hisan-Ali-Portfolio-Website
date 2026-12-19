const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const p=await browser.newPage({viewport:{width:1250,height:820}});
 p.setDefaultTimeout(5000);
 const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e)});
 await p.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
 await p.evaluate(()=>{
  const n=document.createElementNS(ns,'rect');attrs(n,{x:60,y:100,width:780,height:900,fill:'#fe6049'});svg.replaceChildren(n);select(n);
 });
 const button=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 const num=async(name,v)=>{const n=p.getByLabel(name,{exact:true});await n.fill(String(v));await n.press('Tab')};
 const read=()=>p.evaluate(()=>JSON.parse(document.getElementById(svg.querySelector('rect').getAttribute('fill').slice(5,-1)).dataset.gradient));
 await p.click('#gradientEdit');
 await button('Add stop');await num('Angle °',45);await num('Point hex','#ffaa11');
 await button('Apply gradient');
 assert.equal((await read()).points[2].color,'#ffaa11');
 assert.equal((await read()).angle,45);
 await p.click('#gradientEdit');await button('Radial');await num('Radius %',80);await button('Apply gradient');
 assert.equal((await read()).radius,.8);
 await p.click('#gradientEdit');await button('Freeform');
 await p.locator('.gradMap svg').click({position:{x:155,y:125}});
 await num('Spread %',180);await button('Apply gradient');
 assert.equal((await read()).points[4].spread,1.8);
 await p.click('#gradientEdit');await button('Mesh');
 const circle=p.locator('.gradMap circle').nth(4),box=await circle.boundingBox();
 await p.mouse.move(box.x+9,box.y+9);await p.mouse.down();await p.mouse.move(box.x+49,box.y+29,{steps:5});await p.mouse.up();
 await num('Point hex','#1c1977');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await button('Apply gradient');
 const mesh=await read();assert(mesh.points[4].x>.55);assert.equal(mesh.points[4].color,'#1c1977');
 assert(await p.evaluate(()=>serializeScene(board()).includes('data:image/png')));
 const visible=await p.evaluate(async()=>{
   const img=new Image(),url=URL.createObjectURL(new Blob([serializeScene(board())],{type:'image/svg+xml'}));
   img.src=url;await img.decode();
   const c=document.createElement('canvas');c.width=90;c.height=120;
   const ctx=c.getContext('2d');ctx.drawImage(img,0,0,90,120);URL.revokeObjectURL(url);
   return [ctx.getImageData(15,20,1,1).data,ctx.getImageData(55,60,1,1).data].map(a=>Array.from(a));
 });
 assert.equal(visible[0][3],255);assert.equal(visible[1][3],255);assert.notDeepEqual(visible[0],visible[1]);
 await p.keyboard.press('Control+z');assert.equal((await read()).kind,'Freeform');
 await p.keyboard.press('Control+Shift+z');assert.deepEqual(await read(),mesh);
 await p.evaluate(()=>select(svg.querySelector('rect')));
 await p.keyboard.press('g');await button('Hue +15°');await button('Cancel');
 assert.deepEqual(await read(),mesh);
 assert.deepEqual(errors,[]);console.log('Linear, radial, freeform, mesh drag, hex, SVG, undo, redo passed');
 }finally{await browser.close()}
})();
