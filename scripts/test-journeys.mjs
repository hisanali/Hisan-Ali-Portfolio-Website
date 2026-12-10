import {readFile} from 'node:fs/promises';import {build} from 'esbuild';import{mkdtemp,rm}from'node:fs/promises';import{tmpdir}from'node:os';import{join}from'node:path';import{pathToFileURL}from'node:url';import assert from'node:assert/strict';
const dir=await mkdtemp(join(tmpdir(),'journey-tests-'));
try{
 await build({entryPoints:{manual:'app/insights/manual-enquiry.ts',followups:'app/insights/followups.ts',queue:'app/insights/inbox.ts',activity:'app/insights/activity.ts',enquiries:'app/insights/enquiries.ts',route:'app/admin/[[...path]]/route.ts'},outdir:dir,bundle:true,platform:'node',format:'esm',outExtension:{'.js':'.mjs'}});
 const activity=await import(pathToFileURL(join(dir,'activity.mjs'))),inbox=await import(pathToFileURL(join(dir,'enquiries.mjs')));
 const id='11111111-1111-4111-8111-111111111111';const base={id,event:'site_click',page:'/gcc/?email=test@example.com',label:'hello test@example.com +968 96110846',session_id:id,page_id:id,metadata:{password:'secret',latitude:23,longitude:58,accuracy:4,location_consent:true,active_seconds:999,scroll:200}};
 const basic=activity.sanitizeEvent(base);assert.equal(basic.session_id,null);assert.deepEqual(basic.metadata,{});assert.equal(basic.page,'/gcc/');assert(!basic.label.includes('test@example.com'));
 const consented=activity.sanitizeEvent({...base,consent:true});assert.equal(consented.session_id,id);assert.equal(consented.metadata.active_seconds,30);assert.equal(consented.metadata.scroll,100);assert.equal(consented.metadata.password,undefined);assert.equal(consented.metadata.latitude,undefined);
 const location=activity.sanitizeEvent({...base,consent:true,event:'location_shared'});assert.equal(location,null);
 assert.equal(activity.sanitizeEvent({...base,event:'heartbeat'}),null);assert.equal(activity.sanitizeEvent({...base,page:'/admin/'}),null);assert.equal(activity.sanitizeEvent({...base,consent:true,event:'location_shared',metadata:{latitude:500,longitude:58,accuracy:5,location_consent:true}}),null);
 assert.throws(()=>inbox.enquiryFields({name:'Test',message:'Test'}));assert.equal(inbox.enquiryFields({name:'Test',message:'Test',email:'sample@example.com',password:'secret'}).password,undefined);
 // Real website choices, both contact languages and the short form must submit the same stable IDs.
 const htmlData=(html,id)=>JSON.parse(html.match(new RegExp('id="'+id+'">([\\s\\S]*?)</script>'))[1]);
 const en=await readFile('contact/index.html','utf8'),ar=await readFile('ar/contact/index.html','utf8');
 const offers=htmlData(await readFile('services/index.html','utf8'),'sv-data').services;
 const ids=html=>htmlData(html,'ct-data').services.map(option=>option.value);
 const choices=ids(en),shortIds=[...ar.match(/<select name="service">([\s\S]*?)<\/select>/)[1].matchAll(/value="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(ids(ar),choices);assert.deepEqual(new Set(shortIds),new Set(choices));assert.equal(new Set(choices).size,choices.length);
 for(const [key,offer] of Object.entries(offers)){assert.equal(key,offer.contact);assert.ok(choices.includes(key));}
 const fields=(extra={})=>inbox.enquiryFields({name:'Sample',message:'تفاصيل المشروع',email:'sample@example.com',...extra});
 for(const service of choices)assert.ok(fields({service}).service_name);
 for (const language of ['en', 'ar']) {
   const guide = (language === 'ar' ? '/ar' : '') + '/blog/local-seo-muscat-businesses/';
   for (const id of ['restaurant-maps-audit', 'shop-seo-audit']) {
     const item = guide + '#' + id;
     const receipt = fields({language, service:'seo', market:'OM', source_item:item});
     assert.equal(receipt.source_type, 'insight');
     assert.equal(receipt.source_basis, 'handoff');
     assert.equal(receipt.source_id, id);
     assert.equal(receipt.source_path, item);
     assert.equal(receipt.source_page, '');
     const switched = fields({language:language === 'en' ? 'ar' : 'en', source_page:'/contact/', source_item:item});
     assert.equal(switched.source_path, item);
     assert.equal(switched.source_basis, 'handoff');
     assert.equal(switched.source_page, '');
   }
   for (const source_item of ['', guide + '#untracked-section', guide]) {
     const receipt = fields({language, source_page:guide, source_item});
     assert.equal(receipt.source_id, 'local-seo-muscat-businesses');
     assert.equal(receipt.source_path, guide);
     assert.equal(receipt.source_basis, source_item === guide ? 'handoff' : 'referrer');
   }
 }
 assert.equal(fields({source_page:'/ar/gcc/oman/'}).source_id, 'oman');
 for(const [path,type,source] of [['/templates/kinetic-press/','template','kinetic-press'],['/work/#app-kanakku','work','kanakku'],['/ar/work/bella-oman-national-day/','work','bella-oman-national-day'],['/growth-diagnostic/','diagnostic','growth-diagnostic'],['/services/#creative','service','creative'],['/ar/qatar/','region','qatar']]){
   const row=fields({source_item:path,source_page:'/blog/',market:'AE',language:'ar',message:'تفاصيل المشروع'});
   assert.equal(row.source_type,type);assert.equal(row.source_id,source);assert.equal(row.source_basis,'handoff');assert.equal(row.source_page,'/blog/');assert.equal(row.market,'AE');assert.equal(row.language,'ar');assert.equal(row.message,'تفاصيل المشروع');
 }
 const regional=fields({source_page:'/gcc/ksa'});assert.equal(regional.source_id,'ksa');assert.equal(regional.source_basis,'referrer');assert.equal(regional.market,'');assert.equal(regional.language,'');
 for(const source_item of ['', '/templates/nonexistent/', 'https://foreign.test/templates/kinetic-press/', '/services/#not-offered'])assert.equal(fields({source_item,source_type:'template',source_id:'kinetic-press'}).source_type,'unknown');
 assert.equal(fields({source_item:'/services/',service_mix:'ai,video'}).service_mix,'ai,video');
 assert.equal(fields({source_item:'/templates/kinetic-press/',service_mix:'ai,video'}).service_mix,undefined);
 assert.equal(fields({service:'other'}).service,'other');
 process.env.SUPABASE_URL='https://example.supabase.co';process.env.SUPABASE_SERVICE_ROLE_KEY='test-only';let calls=[];
 globalThis.fetch=async(url,options)=>{calls.push({url,options});if(String(url).includes('portfolio_enquiries'))return Response.json([]);throw new Error('Google must not be called for duplicate submission');};
 const request=new Request('http://localhost:4318/api/contact-enquiry/',{method:'POST',headers:{origin:'http://localhost:4318'},body:JSON.stringify({id,name:'Test',message:'Test',email:'sample@example.com'})});assert.equal((await inbox.collectEnquiry(request)).status,202);assert.equal(calls.length,1);assert.equal(calls[0].options.headers.Prefer,'resolution=ignore-duplicates,return=representation');
 // A fresh receipt mirrors once; a Google failure still leaves an authoritative inbox receipt.
 calls=[];globalThis.fetch=async(url,options)=>{calls.push({url,options});if(String(url).includes('formResponse'))return new Response('ok');if(options.method==='POST')return Response.json([{id}]);return new Response(null,{status:204});};
 const fresh=()=>new Request('http://localhost:4318/api/contact-enquiry/',{method:'POST',headers:{origin:'http://localhost:4318'},body:JSON.stringify({id,name:'Test',message:'Test',email:'sample@example.com',service:'video',source_item:'/services/#video',session_id:id,link_journey:false})});
 assert.equal((await inbox.collectEnquiry(fresh())).status,202);assert.equal(calls.filter(x=>String(x.url).includes('formResponse')).length,1);assert.equal(JSON.parse(calls[0].options.body).session_id,null);
 const mirror=calls.find(call=>String(call.url).includes('formResponse')).options.body;assert.equal(mirror.get('entry.427941684'),'Other');assert.match(mirror.get('entry.1936083772'),/Video & reels \(video\)/);assert.match(mirror.get('entry.1936083772'),/service \/ video/);assert.ok(mirror.get('entry.1936083772').endsWith('Receipt ID: '+id));assert.equal(JSON.parse(calls.at(-1).options.body).sheet_delivery,'accepted');
 globalThis.fetch=async(url,options)=>{if(String(url).includes('formResponse'))throw new Error('offline');if(options.method==='POST')return Response.json([{id}]);return new Response(null,{status:204});};assert.equal((await inbox.collectEnquiry(fresh())).status,202);
 assert.equal((await inbox.collectEnquiry(new Request('http://localhost:4318/api/contact-enquiry/',{method:'POST',headers:{origin:'https://evil.example'},body:'{}'}))).status,403);
 const route=await import(pathToFileURL(join(dir,'route.mjs')));for(const path of ['journeys','enquiries','inbox','sheet','workflow','content','content-metrics','overview','connections','attention','top-pages','recent-views'])assert.equal((await route.GET(new Request('https://hisanali.com/admin/'+path+'/'),{params:{path:[path]}})).status,401);
 assert.equal((await route.POST(new Request('https://hisanali.com/admin/enquiries/',{method:'POST',body:'{}'}),{params:{path:['enquiries']}})).status,401);
 const createRoute={params:{path:['manual-enquiry']}};
 assert.equal((await route.POST(new Request('https://hisanali.com/admin/manual-enquiry/?demo=1',{method:'POST',body:'{}'}),createRoute)).status,401);
 const {manualEnquiry,saveManualEnquiry}=await import(pathToFileURL(join(dir,'manual.mjs')));
 const manualInput={id,name:'Studio',channel:'Instagram',message:'Bilingual catalogue',contact:'@studio',next_action:'Send quote',due_on:'2026-12-12'};
 const record=manualEnquiry(manualInput);
 assert.equal(record.details.manual_contact,'@studio');
 assert.equal(record.details.source_name,'Instagram');
 assert.throws(()=>manualEnquiry({...manualInput,due_on:'2026-02-30'}));
 assert.throws(()=>manualEnquiry({...manualInput,channel:'Other'}));
 let stored;
 globalThis.fetch=async(url,options)=>{
   assert.equal(new URL(url).pathname,'/rest/v1/portfolio_enquiries');
   if(options.method==='GET')return Response.json([{request_key:stored.details.manual_request_key}]);
   assert.equal(options.headers.Prefer,'resolution=ignore-duplicates,return=representation');
   if(stored)return Response.json([]);
   stored=JSON.parse(options.body);
   return Response.json([{id}]);
 };
 assert.deepEqual(await saveManualEnquiry(record),{id});
 assert.deepEqual(await saveManualEnquiry(record),{id});
 await assert.rejects(()=>saveManualEnquiry(manualEnquiry({...manualInput,name:'Another enquiry'})),{status:409});
 const queue = await import(pathToFileURL(join(dir,'queue.mjs')));
 const filters = queue.inboxFilters(new URL('https://example.test/?page=22&filter=open&q=مريم'));
 let requested;
 globalThis.fetch = async (url, options) => {
   requested = new URL(url);
   assert.equal(options.headers.Prefer,'count=exact');
   return Response.json([{id}],{headers:{'Content-Range':'525-525/526'}});
 };
 const result = await queue.loadInboxPage(filters);
 assert.equal(requested.searchParams.get('offset'),'525');
 assert.equal(requested.searchParams.get('order'),'created_at.desc,id.desc');
 assert.match(requested.searchParams.get('and'),/not\.imatch/);
 assert.ok(requested.searchParams.get('or').includes('مريم'));
 assert.ok(!requested.searchParams.get('or').includes('id.eq.'));
 await queue.loadInboxPage({...filters,q:id});
 assert.ok(requested.searchParams.get('or').includes('id.eq.'+id));
 assert.equal(result.total,526);
 assert.equal(result.rows[0].id,id);
 const {muscatDate} = await import(pathToFileURL(join(dir,'followups.mjs')));
 assert.equal(muscatDate(new Date('2026-12-31T19:59:59Z')),'2026-12-31');
 assert.equal(muscatDate(new Date('2026-12-31T20:00:00Z')),'2027-01-01');
 assert.equal((await route.POST(new Request('https://hisanali.com/admin/workflow/',{method:'POST',body:'{}'}),{params:{path:['workflow']}})).status,401);
 for(const [filter,op] of [['overdue','lt'],['today','eq'],['upcoming','gt'],['due','lte']]){
   await queue.loadInboxPage({...filters,filter});
   assert.equal(requested.searchParams.get('due_on'),op+'.'+muscatDate());
   assert.equal(requested.searchParams.get('order'),'due_on.asc,created_at.desc,id.desc');
   assert.match(requested.searchParams.get('or'),/next_action/);
 }
 await queue.loadInboxPage({...filters,filter:'needs-reply'});
 assert.equal(requested.searchParams.get('first_replied_at'),'is.null');
 assert.equal(requested.searchParams.get('status'),'in.(new,read)');
 assert.throws(()=>queue.inboxFilters(new URL('https://example.test/?filter=constructor')));
 globalThis.fetch = async () => Response.json([]);
 await assert.rejects(queue.loadInboxPage(filters),/count unavailable/);
 globalThis.fetch = async (url) => {
   assert.equal(new URL(url).searchParams.get('updated_at'),'eq.2026-12-10T12:00:00.000Z');
   return Response.json([]);
 };
 assert.deepEqual(await inbox.updateEnquiry({id,status:'read',notes:'Updated',expectedUpdatedAt:'2026-12-10T12:00:00.000Z'}),[]);
 const direct = queue.inboxFilters(new URL('https://example.test/?filter=all&receipt='+id));
 assert.equal(direct.receipt,id);
 globalThis.fetch = async url => { requested = new URL(url); return Response.json([],{headers:{'Content-Range':'*/0'}}); };
 await queue.loadInboxPage(direct);
 assert.equal(requested.searchParams.get('id'),'eq.'+id);
 assert.throws(()=>queue.inboxFilters(new URL('https://example.test/?receipt=bad')));
 const makeRow = id => ({id,created_at:'2026-12-01',updated_at:'2026-12-09T12:00:00Z',due_on:id==='due'?'2026-12-10':null,next_action:id==='due'?'Call studio':null,status:id==='due'?'contacted':'new',first_replied_at:id==='due'?'2026-12-02':null,details:{subject:'Sample',email:'private',service:'seo'}});
 globalThis.fetch = async url => {
   const params = new URL(url).searchParams;
   assert.equal(params.get('limit'),'3');
   assert.equal(params.get('select'),'id,created_at,updated_at,due_on,next_action,status,first_replied_at,details');
   assert.match(params.get('and'),/not\.imatch/);
   if (params.has('due_on')) {
     assert.equal(params.get('due_on'),'lte.2026-12-10');
     return Response.json([makeRow('due')]);
   }
   assert.equal(params.get('first_replied_at'),'is.null');
   return Response.json(['due','old','new'].map(makeRow));
 };
 const attention = await queue.attentionRows('2026-12-10');
 assert.deepEqual(attention.map(row=>row.id),['due','old','new']);
 assert.equal(attention[0].details.email,undefined);
 assert.equal(attention[0].status,'contacted');
 assert.equal(attention[0].next_action,'Call studio');
 assert.equal(attention[0].updated_at,'2026-12-09T12:00:00Z');
 assert.equal(attention[0].first_replied_at,'2026-12-02');
 assert.equal(attention[1].first_replied_at,null);
 let latestReads = 0;
 globalThis.fetch = async url => {
   latestReads++;
   const params = new URL(url).searchParams;
   assert.equal(params.get('status'),'neq.spam');
   assert.equal(params.get('order'),'created_at.desc,id.desc');
   assert.equal(params.get('limit'),'3');
   assert.equal(params.get('select'),'id,created_at,updated_at,due_on,next_action,status,first_replied_at,details');
   assert.match(params.get('and'),/not\.imatch/);
   assert.ok(!params.has('due_on') && !params.has('first_replied_at'));
   return Response.json(['newest','previous','older'].map(makeRow));
 };
 const latest = await queue.attentionRows('2026-12-10','latest');
 assert.deepEqual(latest.map(row=>row.id),['newest','previous','older']);
 assert.equal(latestReads,1);
 assert.equal(latest[0].details.email,undefined);
 console.log('PASS: consent gating, GPS rejection, private-field redaction, no duplicate Google Form forwarding, origin checks, owner-only APIs, full-history paging, exact counts and version-checked updates.');
}finally{await rm(dir,{recursive:true,force:true});}
