import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {DatabaseSync} from 'node:sqlite';
import {VisitAlerts} from '../cloudflare/visit-alerts.mjs';
import {alertRows, quietUntil} from '../cloudflare/enquiry-alerts.mjs';
import {visitWorker} from '../app/insights/visit-worker.ts';

function fixture(t) {
  const db = new DatabaseSync(':memory:');
  t.after(()=>db.close());
  const scheduled = [];
  const sql = {exec(query,...params) {
    if (query.includes(';\n')) { db.exec(query); return; }
    const st = db.prepare(query);
    if (!st.columns().length) return {rowsWritten:st.run(...params).changes};
    const result = st.all(...params);
    return {toArray:()=>result,one:()=>{assert.equal(result.length,1);return result[0];}};
  }};
  const store = new VisitAlerts({storage:{sql,setAlarm:async time=>scheduled.push(time)}});
  const prefs = {visits:false,enquiries:false,followups:false,quiet:false};
  const keys = {auth:'fixture',p256dh:'fixture'};
  const call = async (action,data) => (await store.fetch(new Request('https://local/'+action,{method:'POST',body:JSON.stringify(data)}))).json();
  const configure = (endpoint,options) => call('configure',{endpoint,keys,preferences:{...prefs,...options}});
  let time;
  const set = iso => { time = Date.parse(iso+'+04:00'); };
  t.mock.method(Date,'now',()=>time);
  const rows = [], sent = [];
  t.mock.method(store,'deliver',async (endpoint,_,data)=>{ sent.push({endpoint,...data});return new Response(null,{status:201}); });
  t.mock.method(globalThis,'fetch',async url=>{
    const q = new URL(url).searchParams;
    assert.match(q.get('and'),/not\.imatch/);
    if(q.get('select')==='id') return Response.json(rows.filter(r=>q.get('id')==='eq.'+r.id && q.get('due_on')==='eq.'+r.due_on && ['new','read','contacted','qualified'].includes(r.status)));
    assert.equal(q.get('status'),'neq.spam');
    assert.equal(q.get('select'),'id,created_at,due_on,status,source_type:details->>source_type');
    return Response.json(rows.filter(r=>r.status!=='spam'));
  });
  return {store,db,call,configure,rows,sent,set,scheduled};
}
function useFixtureDb(t) {
  for (const [key,val] of Object.entries({SUPABASE_URL:'https://db.test',SUPABASE_SERVICE_ROLE_KEY:'fixture'})) {
    const old=process.env[key];process.env[key]=val;t.after(()=>{if(old===undefined)delete process.env[key];else process.env[key]=old;});
  }
}

test('independent device settings, existing visit subscriptions, due-day boundary and once per due date',async t=>{
  useFixtureDb(t);
  const {store,db,call,configure,rows,sent,set,scheduled}=fixture(t);
  set('2026-12-10T08:55:00');
  db.prepare('INSERT INTO devices VALUES(?,?)').run('legacy','{}');
  assert.deepEqual((await call('status',{endpoint:'legacy'})).preferences,{visits:true,enquiries:false,followups:false,quiet:false});
  await configure('inbox',{enquiries:true});
  await configure('follow',{followups:true});
  const id = crypto.randomUUID(), old = crypto.randomUUID();
  rows.push({id,created_at:'2026-12-10T08:56:00+04:00',status:'new',due_on:'2026-12-10'},
    {id:old,created_at:'2026-12-08T00:00:00Z',status:'won',due_on:'2026-12-10'});
  set('2026-12-10T08:59:00');await store.alarm();
  assert.deepEqual(sent,[{endpoint:'inbox',kind:'enquiry',id}]);
  await call('visits',[old]);await store.alarm();
  assert.deepEqual(sent[1],{endpoint:'legacy',kind:'visit',id:old});
  set('2026-12-10T09:00:00');await store.alarm();
  assert.deepEqual(sent[2],{endpoint:'follow',kind:'followup',id,due:'2026-12-10'});
  set('2026-12-10T09:03:00');await store.alarm();assert.equal(sent.length,3);
  rows[0].due_on='2026-12-11';
  set('2026-12-11T09:00:00');await store.alarm();assert.equal(sent[3].due,'2026-12-11');
  assert.ok(scheduled.at(-1)>Date.now());
  await configure('follow',{});await configure('inbox',{});
  assert.equal(db.prepare('SELECT count(*) AS n FROM inbox_poll').get().n,0);
  assert.equal(db.prepare('SELECT count(*) AS n FROM notified').get().n,0);
});

test('manual entries can trigger a due follow-up without sending a new-enquiry alert',async t=>{
  useFixtureDb(t);
  const {store,configure,rows,sent,set}=fixture(t);
  set('2026-12-10T08:55:00');
  await configure('phone',{enquiries:true,followups:true});
  const id=crypto.randomUUID();
  rows.push({id,source_type:'manual',created_at:'2026-12-10T08:56:00+04:00',status:'new',due_on:'2026-12-10'});
  set('2026-12-10T09:00:00');await store.alarm();
  assert.deepEqual(sent,[{endpoint:'phone',kind:'followup',id,due:'2026-12-10'}]);
});

test('quiet hours, cancelled and rescheduled follow-ups, opt-out and retry',async t=>{
  useFixtureDb(t);
  const {store,call,configure,rows,sent,set}=fixture(t);
  set('2026-12-10T21:59:00');await configure('phone',{visits:true,enquiries:true,followups:true,quiet:true});
  const id=crypto.randomUUID(), another=crypto.randomUUID(), removed=crypto.randomUUID();
  const seed = id=>({id,created_at:'2026-12-10T22:00:00+04:00',due_on:'2026-12-10',status:'new'});
  rows.push(seed(id),seed(another),seed(removed));set('2026-12-10T22:01:00');await call('visits',[id]);await store.alarm();
  assert.deepEqual(sent,[]);assert.equal(new Date(quietUntil(Date.now())).toISOString(),'2026-12-11T04:00:00.000Z');
  rows[0].due_on=null; rows[1].due_on='2026-12-12';rows[2].status='won';
  set('2026-12-11T08:00:00');await store.alarm();
  assert.deepEqual(sent.map(x=>x.kind),['enquiry','enquiry','enquiry']);
  await configure('phone',{enquiries:true}); set('2026-12-11T08:01:00');
  const retryId=crypto.randomUUID();rows.push({...seed(retryId),created_at:new Date(Date.now()).toISOString()});
  store.deliver.mock.mockImplementationOnce(async()=>new Response(null,{status:503}));
  await store.alarm();set('2026-12-11T08:01:11');await store.alarm();assert.equal(sent.at(-1).id,retryId);
  set('2026-12-11T22:01:00');await configure('phone',{enquiries:true,quiet:true});
  rows.push({...seed(crypto.randomUUID()),created_at:new Date(Date.now()).toISOString()});await store.alarm();
  await configure('phone',{});set('2026-12-12T08:00:00');await store.alarm();assert.equal(sent.length,4);
});

test('source pages use a stable ID cursor and select due active records and eligible receipts',async t=>{
  useFixtureDb(t);const now=Date.parse('2026-12-10T09:00:00+04:00');let count=0;
  t.mock.method(globalThis,'fetch',async u=>{
    const q=new URL(u).searchParams;
    assert.match(q.get('or'),/created_at\.gte\./);assert.match(q.get('or'),/due_on\.lte\.2026-12-10/);
    assert.match(q.get('or'),/status\.in\.\(new,read,contacted,qualified\)/);
    assert.equal(q.get('order'),'id.asc');assert.match(q.get('and'),/Website QA/);
    if(++count===1)return Response.json(Array.from({length:200},(_,i)=>({id:String(i)})));
    assert.equal(q.get('id'),'gt.199');return Response.json([{id:'200'}]);
  });
  const rows=[];for await(const row of alertRows({now,since:now,followups:true}))rows.push(row);
  assert.equal(rows.length,201);
});

test('tap opens the exact enquiry in an existing or fresh admin window; lock screen omits contact details',async()=>{
  const id=crypto.randomUUID(),handlers={},shown=[],opened=[],focused=[];
  const self={location:{origin:'https://hisanali.com'},addEventListener:(k,fn)=>handlers[k]=fn,
    registration:{showNotification:async(title,options)=>shown.push({title,options})},
    clients:{matchAll:async()=>[],openWindow:async url=>opened.push(url)}};
  vm.runInNewContext(visitWorker,{self,URL});
  async function fire(name,event){let done;handlers[name]({...event,waitUntil:p=>done=p});await done;}
  const url='https://hisanali.com/admin/?view=enquiries&receipt='+id;
  for(const kind of ['enquiry','followup']){
    await fire('push',{data:{json:()=>({kind,id,name:'Private customer',email:'private@example.test'})}});
    const notice=shown.at(-1);
    assert.doesNotMatch(JSON.stringify(notice),/Private customer|private@example/);
    assert.equal(notice.title,kind==='enquiry'?'New website enquiry':'Follow-up due');
    await fire('notificationclick',{notification:{...notice.options,close(){}}});
    self.clients.matchAll=async()=>[{url:'https://hisanali.com/admin/',navigate:async url=>({focus:async()=>focused.push(url)})}];
  }
  assert.deepEqual(opened,[url]);assert.deepEqual(focused,[url]);
});
