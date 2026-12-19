const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const p=await browser.newPage({viewport:{width:1230,height:840}});
 p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e)});
 await p.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
 if(process.env.OFFLINE){await p.evaluate(()=>navigator.serviceWorker.ready);await p.context().setOffline(true);await p.reload()}
 const stream=(s,meta='')=>'<< '+meta+' /Length '+s.length+' >>\nstream\n'+s+'\nendstream';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 /MediaBox [0 0 300 150] >>',
 '<< /Type /Page /Parent 2 0 R /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> /XObject << /I 6 0 R >> /Shading << /G 7 0 R >> /ExtGState << /Fade << /ca 0.6 /CA 0.6 >> >> >> >>',
 stream('q 20 12 80 80 re W n 10 10 m 120 10 l 80 100 l h W n /G sh Q q 1 0 0 1 140 20 cm /Fade gs /I Do Q BT /F1 24 Tf 1 0 0 1 20 110 Tm (Caf\\351) Tj ET'),
 '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-BoldOblique /Encoding /WinAnsiEncoding >>',
 stream('1 0 0 rg 0 0 60 60 re f 0 0 1 rg 30 10 60 50 re f','/Type /XObject /Subtype /Form /BBox [0 0 90 60] /Resources << >> /Group << /S /Transparency /I true >>'),
 '<< /ShadingType 3 /ColorSpace /DeviceRGB /Coords [65 45 0 65 45 48] /Extend [true true] /Function << /FunctionType 2 /Domain [0 1] /C0 [1 0.8 0] /C1 [0.2 0 0.8] /N 2 >> >>'];
 let pdf='%PDF-1.4\n',refs='';
 objects.forEach((obj,i)=>{refs+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'});
 pdf+='xref\n0 8\n0000000000 65535 f \n'+refs+'trailer\n<< /Size 8 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF';
 if(process.env.FIXTURE)require('fs').writeFileSync(process.env.FIXTURE,pdf);
 await p.evaluate(()=>pdfImportDialog());
 await p.setInputFiles('#modal input[type=file]',{name:'mixed.pdf',mimeType:'application/pdf',buffer:Buffer.from(pdf)});
 await p.click('#modal form button');
 await p.waitForFunction(()=>!modal.open,null,{timeout:15000});
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 const inspect=()=>p.evaluate(()=>{
   const t=svg.querySelector('text');
   return [t?.textContent,t?.getAttribute('font-weight'),t?.getAttribute('font-style'),svg.querySelectorAll('radialGradient stop').length>2,
   svg.querySelectorAll('g[opacity="0.6"] > path').length,svg.querySelectorAll('g[clip-path] rect[clip-path]').length];
 });
 const expected=['Café','700','italic',true,2,1];
 assert.deepEqual(await inspect(),expected);
 await p.evaluate(()=>mount(snapshot()));
 assert.deepEqual(await inspect(),expected);
 assert.deepEqual(errors,[]);console.log('WinAnsi bold italic, nested clips, radial stops, isolated opacity and reload passed');
 }finally{await browser.close()}
})();
