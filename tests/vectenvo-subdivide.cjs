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
  const n=document.createElementNS(ns,'rect');
  attrs(n,{x:100,y:200,width:700,height:700,fill:'#1738bb'});svg.replaceChildren(n);select(n);
 });
 const click=name=>p.locator('#modal').getByRole('button',{name,exact:true}).click();
 const read=()=>p.evaluate(()=>JSON.parse(document.getElementById(svg.querySelector('rect').getAttribute('fill').slice(5,-1)).dataset.gradient));
 const drag=async(q,x,y)=>{
   const b=await p.locator(q).boundingBox();
   await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();
   await p.mouse.move(b.x+b.width/2+x,b.y+b.height/2+y,{steps:5});await p.mouse.up();
 };
 await p.click('#gradientEdit');await click('Mesh');await click('Edit on canvas');
 await drag('[data-point="4"]',20,-25);
 await drag('[data-edge="3-4"]',-5,47);
 await p.getByLabel('Canvas point color').fill('#ff7050');
 const pointCount=()=>p.locator('.gradientHandles circle').count();
 await click('Subdivide');assert.equal(await pointCount(),16);
 await click('Remove crossing');assert.equal(await pointCount(),9);
 await click('Insert row');await click('Insert column');assert.equal(await pointCount(),16);
 await p.getByLabel('Softness',{exact:true}).fill('35');
 await p.getByLabel('Influence',{exact:true}).fill('215');
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await click('Done');
 const saved=await read();
 assert.deepEqual([saved.cols,saved.rows,saved.softness],[4,4,.35]);
 assert.equal(saved.points.filter(n=>n.influence===2.15).length,1);
 assert.ok(Object.keys(saved.bends).length>0);
 await p.click('#undo');await p.click('#redo');
 await p.evaluate(()=>{mount(snapshot());select(svg.querySelector('rect'))});
 assert.deepEqual(await read(),saved);
 await p.click('#canvasEdit');
 assert.ok(await p.getByRole('button',{name:'Remove crossing'}).isDisabled());
 await p.locator('[data-point="5"]').click();
 await click('Remove column');await click('Remove row');assert.equal(await pointCount(),9);
 await click('Cancel');assert.deepEqual(await read(),saved);
 const checks=await p.evaluate(state=>{
   // Compare every vertex of the current 24-step tessellation.
   const vertices=s=>{
     const cols=(s.cols-1)*24+1,points=[];
     walkGrid(s,(i,a,b,c,u,v,h)=>{
       const x=i%s.cols*24+Math.round(24*u),y=Math.floor(i/s.cols)*24+Math.round(24*v);
       points[y*cols+x]=a;points[y*cols+x+Math.sign(h)]=b;points[(y+Math.sign(h))*cols+x]=c;
       return true;
     });
     return {cols,points};
   };
   const base=vertices(state);
   const [next]=resizeMeshLine(state,0,true,true);
   const split=vertices(next);
   const geometry=base.points.every((p,i)=>{
     const y=Math.floor(i/base.cols),row=y<=24?2*y:y+24;
     const q=split.points[row*split.cols+i%base.cols];
     return Math.hypot(q.x-p.x,q.y-p.y)<1e-8;
   });
   const render=s=>{
     const c=document.createElement('canvas');c.width=c.height=128;
     gradientPixels(c,s);return c.toDataURL();
   };
   const original=render(state);
   return [geometry,original!==render({...state,softness:1}),original!==render({...state,points:state.points.map(p=>({...p,influence:1}))})];
 },saved);
 assert.deepEqual(checks,[true,true,true]);
 assert.deepEqual(errors,[]);console.log('Subdivision, crossing removal, softness, influence, undo, reload and cancel passed');
 }finally{await browser.close()}
})();
