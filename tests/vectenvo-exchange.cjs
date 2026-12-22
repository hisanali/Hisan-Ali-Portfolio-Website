const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const p=await browser.newPage();p.setDefaultTimeout(6000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto((process.env.BASE_URL||'http://127.0.0.1:8277')+'/vectenvo/');
  await p.waitForSelector('#paper svg');
  if(process.env.OFFLINE){await p.evaluate(()=>navigator.serviceWorker.ready);await p.context().setOffline(true);await p.reload();await p.waitForSelector('#paper svg')}
  await p.evaluate(()=>{
   const n=document.createElementNS(ns,'path');attrs(n,{d:'M10 10 C20 20 30 40 60 90 L90 0 Z',fill:'#0055aa'});svg.append(n);
  });
  for(const name of ['Legacy AI','EPS','DCS plates','Package ZIP']){
   await p.click('#export');await p.getByText('Legacy AI, EPS, DCS & Package…').click();
   if(name==='Package ZIP'&&process.env.TEST_FONT)await p.setInputFiles('#modal input[type=file]',process.env.TEST_FONT);
   const wait=p.waitForEvent('download');
   await p.getByRole('button',{name,exact:true}).click();
   const data=fs.readFileSync(await (await wait).path());
   if(name==='Legacy AI'||name==='EPS'){
    const result=await p.evaluate(async text=>JSON.parse((await readLegacy(new File([text],'vector.eps'))).source).source,data.toString());
    assert.match(result,/#0055aa/);assert.match(result,/C20 20 30 40 60 90/);
   }else{
    const keys=await p.evaluate(bytes=>Object.keys(fflate.unzipSync(new Uint8Array(bytes))),[...data]);
    if(name==='Package ZIP'){assert.ok(keys.includes('Artwork.svg'));if(process.env.TEST_FONT)assert.ok(keys.some(x=>x.startsWith('Fonts/')))}
    else assert.equal(keys.length,5);
   }
   console.log(name,'passed');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
