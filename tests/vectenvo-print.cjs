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
   window.print=()=>window.printReady=true;
   const r=document.createElementNS(ns,'rect');
   attrs(r,{width:1200,height:500,fill:'red'});svg.replaceChildren(r);
   sheetData.boards=[{x:0,y:0,w:384,h:288},{x:400,y:0,w:576,h:384}];boardIndex=0;
 });
 await p.click('#export');await p.getByText('Print / Save as PDF…',{exact:true}).click();
 await p.fill('#modal [name=bleed]','3');
 await p.check('#modal [name=marks]');
 const dl=p.waitForEvent('download');
 await p.click('#modal button[value=svg]');
 const source=require('fs').readFileSync(await (await dl).path(),'utf8');
 assert.match(source,/stroke-width="0.333/);assert.match(source,/fill="red"/);
 await p.fill('#modal [name=range]','3');await p.click('#modal button[value=pdf]');
 assert.match(await p.innerText('#modal output'),/numbers/);
 await p.fill('#modal [name=range]','1–2,2');await p.fill('#modal [name=bleed]','0');await p.uncheck('#modal [name=marks]');
 await p.click('#modal button[value=pdf]');await p.waitForFunction(()=>window.printReady);
 await p.emulateMedia({media:"print"});
 assert.equal(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor),"rgb(255, 255, 255)");
 const pdf=await p.pdf({preferCSSPageSize:true,printBackground:true});
 if(process.env.PROOF)require("fs").writeFileSync(process.env.PROOF,pdf);
 const boxes=Array.from(pdf.toString('latin1').matchAll(/\/MediaBox\s*\[([^\]]+)\]/g),m=>m[1].split(/\s+/).map(Number));
 assert.deepEqual(boxes,[[0,0,288,216],[0,0,432,288]]);
 assert.equal(await p.locator('#printSheets').count(),0);
 assert.deepEqual(errors,[]);console.log('SVG marks, invalid ranges, mixed PDF page sizes and cleanup passed');
 }finally{await browser.close()}
})();
