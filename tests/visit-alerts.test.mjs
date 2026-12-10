import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { visitWorker } from '../app/insights/visit-worker.ts';
import { collectActivityAndNotify } from '../app/insights/activity.ts';
import { ownerAlertRequest } from '../cloudflare/visit-alerts.mjs';

test('signed-out devices cannot read or register visit alerts, including with demo selected', async () => {
  for (const method of ['GET', 'POST']) {
    const response = await ownerAlertRequest(new Request('https://hisanali.com/admin/visit-alerts/?demo=1', {method}), {});
    assert.equal(response.status, 401);
    assert.match(response.headers.get('cache-control'), /no-store/);
  }
});

test('only a successfully recorded public arrival can enqueue a notification', async t => {
  t.mock.method(globalThis, 'fetch', async () => Response.json(null));
  const names = ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'];
  const before = names.map(name => process.env[name]);
  process.env.SUPABASE_URL = 'https://fixture.test';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'local-test';
  t.after(() => names.forEach((name,i) => { if (before[i] === undefined) delete process.env[name]; else process.env[name] = before[i]; }));
  const id = crypto.randomUUID(), session = crypto.randomUUID();
  const arrival = {id, event:'page_view', page:'/', visit_start:true};
  const send = events => new Request('https://hisanali.com/api/site-activity/', {
    method:'POST', headers:{origin:'https://hisanali.com'}, body:JSON.stringify({events}),
  });
  const batches = [];
  const result = await collectActivityAndNotify(send([arrival, arrival, {...arrival,id:crypto.randomUUID(),consent:true,session_id:session,page_id:crypto.randomUUID()},
    {...arrival,id:crypto.randomUUID(),event:'site_click'}, {...arrival,id:crypto.randomUUID(),visit_start:false}, {...arrival,id:crypto.randomUUID(),page:'/admin/'}]), ids => batches.push(ids));
  assert.equal(result.status, 202);
  assert.deepEqual(batches, [[id, session]]);
  globalThis.fetch.mock.mockImplementation(async () => new Response(null,{status:503}));
  const failed = await collectActivityAndNotify(send([arrival]), ids => batches.push(ids));
  assert.equal(failed.status, 503);
  assert.equal(batches.length, 1);
});

test('device notification opens the private Live report and can reuse an admin window', async () => {
  const callbacks = {}, shown = [], opened = [], focused = [];
  const live = 'https://hisanali.com/admin/?view=report&report=live';
  const self = {
    location:{origin:'https://hisanali.com'},
    addEventListener:(name,callback) => {callbacks[name] = callback;},
    registration:{showNotification:async (title,options) => shown.push({title,options})},
    clients:{matchAll:async () => [], openWindow:async url => opened.push(url)},
  };
  vm.runInNewContext(visitWorker,{self,URL});
  async function dispatch(name, fields) {
    let done;
    callbacks[name]({...fields,waitUntil:promise => {done=promise;}});
    await done;
  }
  await dispatch('push',{data:{json:()=>({kind:'visit',id:'example'})}});
  assert.equal(shown[0].title,'New website visit');
  assert.equal(shown[0].options.tag,'visit-example');
  const click={notification:{close(){}}};
  await dispatch('notificationclick',click);
  assert.deepEqual(opened,[live]);
  self.clients.matchAll=async()=>[{url:'https://hisanali.com/admin/',navigate:async url=>({focus:async()=>focused.push(url)})}];
  await dispatch('notificationclick',click);
  assert.deepEqual(focused,[live]);
  assert.equal(opened.length,1);
});
