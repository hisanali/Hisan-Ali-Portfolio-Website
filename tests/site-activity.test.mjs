import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {randomUUID} from 'node:crypto';
import {sanitizeEvent, collectActivity} from '../app/insights/activity.ts';
import {withSiteActivity} from '../app/site-activity-shell.ts';
const valid = {id:randomUUID(),event:'lead_whatsapp',page:'/gcc/?email=secret@example.com',label:'Call +968 9611 0846 or secret@example.com',target:'wa.me?text=private',area:'footer',device:'mobile'};
test('collector stores only allowlisted, redacted fields',()=>{
 const row=sanitizeEvent({...valid,email:'private@example.com',ip:'1.2.3.4',message:'private'});
 assert.equal(row.page,'/gcc/');assert.equal(row.target,'wa.me');assert.equal(row.label,'Call [number] or [email]');assert.equal(Object.keys(row).length,10);
 assert.equal(sanitizeEvent({...valid,page:'/admin/'}),null);assert.equal(sanitizeEvent({...valid,event:'unknown'}),null);assert.equal(sanitizeEvent({...valid,id:'bad'}),null);
});
test('rejects cross-origin requests and oversized input before storage',async()=>{
 assert.equal((await collectActivity(new Request('https://hisanali.com/api/site-activity/',{method:'POST',headers:{origin:'https://evil.test'},body:'{}'}))).status,403);
 assert.equal((await collectActivity(new Request('https://hisanali.com/api/site-activity/',{method:'POST',headers:{origin:'https://hisanali.com'},body:' '.repeat(12001)}))).status,413);
});
test('public script is injected once and works on pages without shared shell',()=>{
 const result=withSiteActivity(withSiteActivity('<html><head></head><body>Game</body></html>'));
 assert.equal((result.match(/site-activity\.js/g)||[]).length,1);
 assert.ok(withSiteActivity('<!doctype html><html><title>Tool</title></html>').includes('site-activity.js'));
 assert.equal(withSiteActivity('<footer>Fragment</footer>'), '<footer>Fragment</footer>');
});
function browser(path='/gcc/', consent=false, referrer='', navigation='navigate', client={}) {
 const listeners={},events=[];const win={dataLayer:[],performance:{getEntriesByType:()=>[{type:navigation}]},addEventListener:()=>{}};
 const storage=()=>({getItem:()=>null,setItem:()=>{},removeItem:()=>{}});
 const context={window:win,document:{referrer,readyState:'loading',hidden:false,addEventListener:(type,fn)=>listeners[type]=fn},sessionStorage:storage(),localStorage:{...storage(),getItem:()=>consent?JSON.stringify({allowed:true,at:Date.now()}):null},location:{pathname:path,href:'https://hisanali.com'+path,origin:'https://hisanali.com'},innerWidth:client.width ?? 1000,crypto:{randomUUID},URL,URLSearchParams,Blob,navigator:{userAgent:"Chrome/130 Mac",language:"en",...client},setInterval:()=>{},fetch:async(_,init)=>{events.push(...JSON.parse(init.body).events);return {ok:true}}};
 vm.runInNewContext(readFileSync('site-activity.js','utf8'),context);
 return {listeners,win,events};
}
const anchor=(href,privateForm=false)=>({tagName:'A',textContent:privateForm?'A person private@example.com':'Contact',closest:(selector)=>selector.includes('contenteditable')?privateForm?{}:null:selector==='footer'?{}:null,getAttribute:key=>key==='href'?href:null,hasAttribute:()=>false,matches:selector=>selector==='a[href]' || selector.includes('canvas')});
test('contact links with parameters fire one correct GA4 event and no query text',async()=>{
 const b=browser();await new Promise(setImmediate);const a=anchor('/contact/?service=analytics&email=secret@example.com');
 b.listeners.click({target:{closest:()=>a}});await new Promise(setImmediate);
 assert.equal(b.win.dataLayer.length,1);assert.equal(b.win.dataLayer[0].event,'cta_contact');
 assert.equal(b.events.at(-1).target,'/contact/');assert.ok(!JSON.stringify(b.events).includes('secret'));
});
test('WhatsApp hostname matching, form redaction and button clicks',async()=>{
 const b=browser();await new Promise(setImmediate);const a=anchor('https://wa.me/96896110846?text=personal',true);
 b.listeners.click({target:{closest:()=>a}});await new Promise(setImmediate);
 assert.equal(b.events.at(-1).event,'lead_whatsapp');assert.equal(b.events.at(-1).label,'a control');assert.equal(b.events.at(-1).target,'wa.me');
 const fake=anchor('https://wa.me.evil.test/');b.listeners.click({target:{closest:()=>fake}});await new Promise(setImmediate);assert.equal(b.events.at(-1).event,'site_click');
 const button={...anchor(''),tagName:'BUTTON',textContent:'Open menu',matches:selector=>selector.includes('canvas')};b.listeners.click({target:{closest:()=>button}});await new Promise(setImmediate);assert.equal(b.events.at(-1).event,'site_click');assert.equal(b.events.at(-1).label,'Open menu');
});
test('admin sends no telemetry; contact lead only dispatched after successful request attempt',()=>{
 const b=browser('/admin/');assert.equal(b.events.length,0);assert.equal(Object.keys(b.listeners).length,0);
 const form=readFileSync('contact-studio.js','utf8');assert.equal((form.match(/portfolio:lead-submitted/g)||[]).length,1);assert.ok(form.indexOf("new CustomEvent('portfolio:lead-submitted')")>form.indexOf('await fetch('));
});

test('form attempts are not counted as confirmed leads and page-background clicks are ignored',async()=>{
 const b=browser();await new Promise(setImmediate);
 b.listeners.submit({target:{matches:()=>true,closest:()=>null}});await new Promise(setImmediate);
 assert.equal(b.events.at(-1).event,'form_submit');assert.equal(b.win.dataLayer.length,0);
 const before=b.events.length;b.listeners.click({target:{closest:()=>null}});await new Promise(setImmediate);assert.equal(b.events.length,before);
 b.listeners['portfolio:lead-submitted']();await new Promise(setImmediate);assert.equal(b.events.at(-1).event,'lead_form');assert.equal(b.win.dataLayer.length,1);
});
test('analytics choice gates linked visits and never requests browser location',async()=>{
 const basic=browser(),allowed=browser('/gcc/',true);await new Promise(setImmediate);
 assert.equal(basic.events[0].session_id,undefined);assert.ok(allowed.events[0].session_id);assert.equal(allowed.events[0].consent,true);
 const source=readFileSync('site-activity.js','utf8');assert.doesNotMatch(source,/getCurrentPosition|navigator\.geolocation|Share my location/);
});

test('confirmed briefs keep only the market and language of a referring portfolio guide',async()=>{
 for (const [referrer,market,language] of [
   ['https://hisanali.com/ar/kuwait/?email=private@example.com','kuwait','ar'],
   ['https://hisanali.com/gcc/bahrain/#quote-requests','bahrain','en'],
   ['https://hisanali.com/seo-expert-oman/','oman','en'],
   ['https://external.test/gcc/kuwait/',undefined,undefined],
   ['',undefined,undefined]
 ]) {
   const b=browser('/contact/',false,referrer);
   b.listeners['portfolio:lead-submitted']();
   const event=b.win.dataLayer.at(-1);
   assert.equal(event.guide_market,market);
   assert.equal(event.guide_language,language);
   assert.ok(!JSON.stringify(event).includes('private'));
 }
});
test('no cookie banner on template demos',()=>{
 const {listeners}=browser('/templates/fanoos-home/demo/');
 assert.doesNotThrow(()=>listeners.DOMContentLoaded()); // returns before touching the page
});

test('diagnostic sharing and other recipients never produce owner-contact events',async()=>{
 const b=browser('/growth-diagnostic/');await new Promise(setImmediate);
 async function click(href,attr) {
   const el={...anchor(href),hasAttribute:key=>key===attr};
   b.listeners.click({target:{closest:()=>el}});await new Promise(setImmediate);
   return b.events.at(-1);
 }
 for(const [href,attribute] of [['https://wa.me/?text=private','data-gx-wa'],['mailto:?subject=private','data-gx-mail'],['#','data-gx-link']]){
   assert.equal((await click(href,attribute)).event,'share');
 }
 for(const href of ['https://wa.me/11111111111','mailto:another@example.test','tel:+11111111111','https://wa.me/?text=private'])
   assert.equal((await click(href)).event,'site_click');
 assert.deepEqual(b.win.dataLayer.map(e=>e.event),['share','share','share']);
 for(const [href,event] of [['https://api.whatsapp.com/send?phone=96896110846','lead_whatsapp'],['tel:+96896110846','lead_phone'],['mailto:workhisan@gmail.com','lead_email']]){
   const receipt=await click(href);
   assert.equal(receipt.event,event);
   assert.equal(sanitizeEvent(receipt).metadata.contact_scope,'owner');
 }
 assert.ok(!JSON.stringify(b.win.dataLayer).includes('private'));
});

test('visit alerts flag a fresh public landing without adding an anonymous visitor identifier', async () => {
  for (const [referrer, navigation, expected] of [
    ['', 'navigate', true], ['https://search.example/', 'navigate', true],
    ['https://hisanali.com/about/', 'navigate', false], ['', 'reload', false], ['', 'back_forward', false],
  ]) {
    const b = browser('/contact/', false, referrer, navigation);
    await new Promise(setImmediate);
    assert.equal(b.events[0].visit_start === true, expected);
    assert.equal(b.events[0].session_id, undefined);
    b.listeners.click({target:{closest:()=>anchor('/')}});
    await new Promise(setImmediate);
    assert.equal(b.events.at(-1).visit_start, undefined);
  }
});

test('records coarse device type across screen sizes and includes OS only for opted-in visits',async()=>{
 const clients=[
  [{userAgent:'Mozilla/5.0 (Linux; Android 14) Chrome Mobile Safari',width:900},'mobile','Android'],
  [{userAgent:'Mozilla/5.0 (Linux; Android 14) Chrome Safari',width:600},'tablet','Android'],
  [{userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) Safari',width:844},'mobile','iOS'],
  [{userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X) Safari',platform:'MacIntel',maxTouchPoints:5},'tablet','iPadOS'],
  [{userAgent:'Mozilla/5.0 (Windows NT 10.0) Chrome',width:340},'desktop','Windows'],
  [{userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X) Safari',platform:'MacIntel',maxTouchPoints:0,width:400},'desktop','macOS'],
  [{userAgent:'Mozilla/5.0 (X11; CrOS x86_64) Chrome',width:600},'desktop','ChromeOS'],
 ];
 for(const [client,device,os] of clients){
  for(const consent of [false,true]){
   const b=browser('/gcc/',consent,'','navigate',client);
   await new Promise(setImmediate);
   const row=sanitizeEvent(b.events[0]);
   assert.equal(row.device,device);
   assert.equal(row.metadata.os,consent?os:undefined);
  }
 }
});

test('a brief start requires consent and carries no field values',async()=>{
  for(const consent of [false,true]){
    const b=browser('/ar/contact/',consent);
    await new Promise(setImmediate);
    const edit={target:{closest:()=>({})}};
    b.listeners.input(edit); b.listeners.input(edit);
    await new Promise(setImmediate);
    const starts=b.events.filter(e=>e.event==='brief_start');
    assert.equal(starts.length,consent?1:0);
    assert.equal(sanitizeEvent(b.events[0]).metadata.brief_funnel,consent?1:undefined);
    if(consent){
      const raw={...starts[0],label:'Private message',target:'Private value'};
      const saved=sanitizeEvent(raw);
      assert.equal(saved.label,'Brief started');assert.equal(saved.target,'');
      assert.equal(sanitizeEvent({...raw,consent:false}),null);
      assert.equal(sanitizeEvent({...raw,page:'/services/'}),null);
    }
  }
});
