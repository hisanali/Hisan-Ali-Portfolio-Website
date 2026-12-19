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
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 /MediaBox [0 0 300 150] >>',
 '<< /Type /Page /Parent 2 0 R /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> /XObject << /I 6 0 R >> /Shading << /G 7 0 R >> >> >>',
 stream('q 10 10 m 100 10 l 90 90 l 20 80 l h W n /G sh Q q 40 0 0 30 120 10 cm /I Do Q BT /F1 24 Tf 1 0 0 1 20 110 Tm (Studio) Tj ET'),
 '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
 '<< /Type /XObject /Subtype /Image /Width 2 /Height 1 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Length 6 >>\nstream\nABCxyz\nendstream',
 '<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [10 0 100 0] /Extend [true true] /Function << /FunctionType 2 /Domain [0 1] /C0 [1 0 0] /C1 [0 0 1] /N 1 >> >>'];
 let pdf='%PDF-1.4\n',refs='';
 objects.forEach((obj,i)=>{refs+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'});
 pdf+='xref\n0 8\n0000000000 65535 f \n'+refs+'trailer\n<< /Size 8 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF';
 if(process.env.FIXTURE)require('fs').writeFileSync(process.env.FIXTURE,pdf);
 await p.evaluate(()=>pdfImportDialog());
 await p.setInputFiles('#modal input[type=file]',{name:'mixed.pdf',mimeType:'application/pdf',buffer:Buffer.from(pdf)});
 await p.click('#modal form button');
 await p.waitForFunction(()=>!modal.open,null,{timeout:15000});
 const check=()=>p.evaluate(()=>[svg.querySelector('text')?.textContent,svg.querySelector('image')?.getAttribute('width'),svg.querySelectorAll('linearGradient stop').length,svg.querySelectorAll('clipPath path').length]);
 assert.deepEqual(await check(),['Studio','2',2,1]);
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 await p.evaluate(()=>select(svg.querySelector('text')));
 await p.click('#typeEdit');
 await p.getByLabel('Text content',{exact:true}).fill('Edited');
 await p.getByRole('button',{name:'Apply text'}).click();
 await p.evaluate(()=>mount(snapshot()));
 assert.deepEqual(await check(),['Edited','2',2,1]);
 assert.deepEqual(errors,[]);console.log('Text, image, gradient, clipping and reload passed');
 }finally{await browser.close()}
})();
