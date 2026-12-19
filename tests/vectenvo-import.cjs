const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const p=await browser.newPage({viewport:{width:1230,height:840}});
 p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e)});
 await p.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
 if(process.env.OFFLINE){await p.evaluate(()=>navigator.serviceWorker.ready);await p.context().setOffline(true);await p.reload()}
 const stream=s=>'<< /Length '+s.length+' >>\nstream\n'+s+'\nendstream';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R 5 0 R] /Count 2 /MediaBox [0 0 300 150] >>',
 '<< /Type /Page /Parent 2 0 R /Contents 4 0 R >>',stream('0 0 300 150 re W n 1 0 0 rg 20 10 80 40 re f [6 3] 0 d 10 10 m 40 60 80 20 130 30 c S'),
 '<< /Type /Page /Parent 2 0 R /Contents 6 0 R >>',stream('0 0 100 100 re W n 0 0 1 rg 10 10 120 40 re f')];
 let pdf='%PDF-1.4\n',refs='';
 objects.forEach((obj,i)=>{refs+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'});
 pdf+='xref\n0 7\n0000000000 65535 f \n'+refs+'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF';
 await p.getByText('File',{exact:true}).first().click();
 await p.getByText('Open PDF or AI…',{exact:true}).click();
 const input=p.locator('#modal input[type=file]');
 const submit=()=>p.click('#modal form button');
 await input.setInputFiles({name:'legacy.ai',mimeType:'application/postscript',buffer:Buffer.from('%!PS')});await submit();
 await p.waitForFunction(()=>!document.querySelector("#modal form button").disabled);
 assert.match(await p.innerText('#modal output'),/Compatible/);
 await input.setInputFiles({name:'drawing.ai',mimeType:'application/pdf',buffer:Buffer.from(pdf)});await submit();
 await p.waitForFunction(()=>!modal.open||!document.querySelector('#modal form button').disabled,null,{timeout:15000});
 assert.equal(await p.evaluate(()=>modal.open?document.querySelector('#modal output').textContent:''),'');
 const result=await p.evaluate(()=>[sheetData.boards.map(b=>b.name),svg.querySelector('path')?.outerHTML,svg.querySelectorAll('image').length]);

 assert.deepEqual(result[0],['Page 1 · Editable','Page 2 · Editable']);
 assert.match(result[1],/fill="#ff0000"/);assert.equal(result[2],0);
 assert.equal(await p.locator('#paper path[stroke-dasharray="6 3"]').count(),1);
 await p.evaluate(()=>{select(svg.querySelector('path'));edit(n=>n.setAttribute('fill','#008080'))});
 const fill=()=>p.locator('#paper path').first().getAttribute('fill');
 assert.equal(await fill(),'#008080');
 await p.click('#undo');assert.equal(await fill(),'#ff0000');
 await p.click('#redo');assert.equal(await fill(),'#008080');
 await p.evaluate(()=>{switchDoc(0);switchDoc(1)});
 assert.equal(await fill(),'#008080');
 console.log('PDF-compatible AI, paths, dashes, clipping, recolor, undo, redo and tab persistence passed');
 assert.equal(await p.locator('#paper path').count(),4);assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
