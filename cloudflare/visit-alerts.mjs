import { alertRows, eligibleFollowup, stillDue, quietUntil, MINUTE, DAY } from './enquiry-alerts.mjs';
import { buildPushPayload } from '@block65/webcrypto-web-push';
import { getSession, responseHeaders } from '../app/insights/security.ts';

const json = (body, status = 200) => Response.json(body, {status, headers: responseHeaders()});
const alertStore = env => env.VISIT_ALERTS.get(env.VISIT_ALERTS.idFromName('portfolio-owner'));
const topics = ['visits','enquiries','followups','quiet'];
const off = {visits:false, enquiries:false, followups:false, quiet:false};
function preferences(device) {
  return device ? {visits:Boolean(device.visits ?? 1), enquiries:Boolean(device.enquiries), followups:Boolean(device.followups), quiet:Boolean(device.quiet)} : {...off};
}
function payload(key) {
  if (key.startsWith('enquiry:')) return {kind:'enquiry', id:key.slice(8)};
  if (key.startsWith('followup:')) {
    const [,due,id] = key.split(':');
    return {kind:'followup', id, due};
  }
  return {kind:'visit', id:key};
}
const supportedHost = host => host === 'fcm.googleapis.com' || host.endsWith('.push.apple.com') ||
  host === 'push.services.mozilla.com' || host.endsWith('.push.services.mozilla.com') || host.endsWith('.notify.windows.com');
function validEndpoint(value) {
  if (typeof value !== 'string' || value.length > 2200) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.port && !url.username && !url.password && !url.hash &&
      url.pathname.length > 1 && supportedHost(url.hostname);
  } catch { return false; }
}

export async function ownerAlertRequest(request, env) {
  if (!getSession(request)) return json({error:'Sign in to manage notifications.'}, 401);
  const store = alertStore(env);
  if (request.method === 'GET') return store.fetch('https://alerts/settings');
  if (request.method !== 'POST') return json({error:'Method unavailable.'}, 405);
  if (request.headers.get('origin') !== new URL(request.url).origin) return json({error:'Invalid origin.'}, 403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return json({error:'JSON required.'}, 415);
  const reader = request.body?.getReader();
  if (!reader) return json({error:'Missing request.'}, 400);
  const chunks = [];
  let size = 0;
  for (;;) {
    const {done, value} = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 6000) { await reader.cancel(); return json({error:'Request too large.'}, 413); }
    chunks.push(value);
  }
  let input;
  try { input = JSON.parse(await new Blob(chunks).text()); } catch { return json({error:'Invalid request.'}, 400); }
  if (!input || !['enable','disable','status','test','configure'].includes(input.action) || !validEndpoint(input.endpoint))
    return json({error:'Invalid push subscription.'}, 400);
  if (input.action === 'configure' && !topics.every(k => typeof input.preferences?.[k] === 'boolean'))
    return json({error:'Choose notification settings for this device.'}, 400);
  if ((input.action === 'enable' || input.action === 'configure') && (!/^[A-Za-z0-9_-]{87}$/.test(input.keys?.p256dh || '') || !/^[A-Za-z0-9_-]{22}$/.test(input.keys?.auth || '')))
    return json({error:'Invalid device keys.'}, 400);
  return store.fetch('https://alerts/' + input.action, {method:'POST', body:JSON.stringify(input)});
}

// Called only after the public activity receipt was accepted. Neither page paths nor visitor details are sent to devices.
export async function recordVisits(env, ids) {
  const response = await alertStore(env).fetch('https://alerts/visits', {method:'POST', body:JSON.stringify(ids)});
  if (!response.ok) throw Error('Visit alerts could not be queued.');
}

export class VisitAlerts {
  constructor(ctx) {
    this.storage = ctx.storage;
    this.db = ctx.storage.sql;
    this.db.exec(`CREATE TABLE IF NOT EXISTS signing (id INTEGER PRIMARY KEY, public_key TEXT, private_key TEXT);
      CREATE TABLE IF NOT EXISTS devices (endpoint TEXT PRIMARY KEY, keys TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS seen (visit TEXT PRIMARY KEY, expires INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS seen_expiry ON seen(expires);
      CREATE TABLE IF NOT EXISTS pending (visit TEXT, endpoint TEXT, expires INTEGER, due INTEGER, attempts INTEGER DEFAULT 0, PRIMARY KEY(visit,endpoint));
      CREATE TABLE IF NOT EXISTS preferences (endpoint TEXT PRIMARY KEY, visits INTEGER NOT NULL, enquiries INTEGER NOT NULL, followups INTEGER NOT NULL, quiet INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS notified (event TEXT, endpoint TEXT, expires INTEGER NOT NULL, PRIMARY KEY(event,endpoint));
      CREATE INDEX IF NOT EXISTS notified_expiry ON notified(expires);
      CREATE TABLE IF NOT EXISTS inbox_poll (id INTEGER PRIMARY KEY, checked INTEGER NOT NULL, due INTEGER NOT NULL);`);
  }
  async signingKeys() {
    let keys = this.db.exec('SELECT * FROM signing WHERE id=1').toArray()[0];
    if (!keys) {
      const pair = await crypto.subtle.generateKey({name:'ECDSA', namedCurve:'P-256'}, true, ['sign','verify']);
      const raw = await crypto.subtle.exportKey('raw', pair.publicKey);
      const jwk = await crypto.subtle.exportKey('jwk', pair.privateKey);
      this.db.exec('INSERT OR IGNORE INTO signing VALUES(1,?,?)', Buffer.from(raw).toString('base64url'), jwk.d);
      keys = this.db.exec('SELECT * FROM signing WHERE id=1').one();
    }
    return {publicKey:keys.public_key, privateKey:keys.private_key, subject:'https://hisanali.com/contact/'};
  }
  remove(endpoint) {
    this.db.exec('DELETE FROM notified WHERE endpoint=?', endpoint);
    this.db.exec('DELETE FROM preferences WHERE endpoint=?', endpoint);
    this.db.exec('DELETE FROM devices WHERE endpoint=?', endpoint);
    this.db.exec('DELETE FROM pending WHERE endpoint=?', endpoint);
  }
  async deliver(endpoint, keys, data, ttl) {
    const options = await buildPushPayload({data, options:{ttl, urgency:'high'}}, {endpoint, keys:JSON.parse(keys)}, await this.signingKeys());
    const response = await fetch(endpoint, {...options, redirect:'manual', signal:AbortSignal.timeout(8000)});
    if (response.status === 404 || response.status === 410) this.remove(endpoint);
    return response;
  }
  async fetch(request) {
    const action = new URL(request.url).pathname;
    if (action === '/settings') return json({publicKey:(await this.signingKeys()).publicKey});
    const input = await request.json();
    const now = Date.now();
    if (action === '/visits') {
      this.db.exec('DELETE FROM seen WHERE expires<=?', now);
      const devices = this.db.exec('SELECT d.endpoint,p.quiet FROM devices d LEFT JOIN preferences p USING(endpoint) WHERE COALESCE(p.visits,1)=1').toArray();
      if (!devices.length) return json({queued:false});
      for (const visit of input) {
        const added = this.db.exec('INSERT OR IGNORE INTO seen VALUES(?,?)', visit, now + DAY).rowsWritten;
        if (added) for (const d of devices) {
          if (!d.quiet || quietUntil(now) === now)
            this.db.exec('INSERT OR IGNORE INTO pending(visit,endpoint,expires,due) VALUES(?,?,?,?)',visit,d.endpoint,now+5*MINUTE,now);
        }
      }
      await this.schedule();
      return json({queued:true});
    }
    const endpoint = input.endpoint;
    const device = this.db.exec('SELECT d.keys,p.visits,p.enquiries,p.followups,p.quiet FROM devices d LEFT JOIN preferences p USING(endpoint) WHERE d.endpoint=?',endpoint).toArray()[0];
    if (action === '/status') return json({enabled:Boolean(device), preferences:preferences(device)});
    if (['/enable','/disable','/configure'].includes(action)) {
      const prefs = action === '/configure' ? input.preferences : {...preferences(device), visits:action === '/enable'};
      const enabled = prefs.visits || prefs.enquiries || prefs.followups;
      if (!enabled) this.remove(endpoint);
      else {
        const keys = input.keys ? JSON.stringify({auth:input.keys.auth,p256dh:input.keys.p256dh}) : device.keys;
        this.db.exec('INSERT OR REPLACE INTO devices(endpoint,keys) VALUES(?,?)',endpoint,keys);
        this.db.exec('INSERT OR REPLACE INTO preferences VALUES(?,?,?,?,?)',endpoint,Number(prefs.visits),
          prefs.enquiries ? device?.enquiries || now : 0, prefs.followups ? device?.followups || now : 0, Number(prefs.quiet));
        if (!prefs.visits) this.db.exec("DELETE FROM pending WHERE endpoint=? AND visit NOT LIKE '%:%'", endpoint);
        if (!prefs.enquiries) this.db.exec("DELETE FROM pending WHERE endpoint=? AND visit LIKE 'enquiry:%'", endpoint);
        if (!prefs.followups) this.db.exec("DELETE FROM pending WHERE endpoint=? AND visit LIKE 'followup:%'", endpoint);
        if (device?.quiet && !prefs.quiet) this.db.exec('UPDATE pending SET due=MIN(due,?) WHERE endpoint=? AND attempts=0',now,endpoint);
        if (prefs.enquiries || prefs.followups) this.db.exec('INSERT OR IGNORE INTO inbox_poll VALUES(1,?,?)',now,now);
      }
      await this.schedule();
      return json({enabled, preferences:enabled ? prefs : {...off}});
    }
    if (action === '/test' && device) {
      try {
        const sent = await this.deliver(endpoint, device.keys, {kind:'test'}, 120);
        if (sent.ok) return json({accepted:true});
        if ([404,410].includes(sent.status)) return json({error:'Subscription expired. Enable alerts again.'}, 410);
      } catch {}
      return json({error:'The push service could not accept the test. Try again.'}, 503);
    }
    return json({error:'Enable alerts on this device first.'}, 409);
  }
  async scanInbox(now, checked) {
    this.db.exec('DELETE FROM notified WHERE expires<=?',now);
    const audience = this.db.exec('SELECT MIN(NULLIF(enquiries,0)) AS first, MAX(followups) AS followups FROM preferences').one();
    const since = audience.first === null ? null : Math.max(audience.first, checked - 5*MINUTE);
    for await (const row of alertRows({since, followups:Boolean(audience.followups), now})) {
      const created = Date.parse(row.created_at);
      if (row.source_type !== 'manual' && since !== null && created >= since)
        this.queueInbox('enquiry:' + row.id, 'enquiries', created, now);
      if (audience.followups && eligibleFollowup(row,now))
        this.queueInbox('followup:' + row.due_on + ':' + row.id,'followups',Date.parse(row.due_on + 'T23:59:59.999+04:00'),now);
    }
  }
  queueInbox(event, topic, cutoff, now) {
    const eligible = topic === 'enquiries' ? 'enquiries > 0 AND enquiries <= ?' : 'followups > 0 AND followups <= ?';
    const devices = this.db.exec('SELECT endpoint,quiet FROM preferences WHERE ' + eligible,cutoff).toArray();
    for (const d of devices) {
      const added = this.db.exec('INSERT OR IGNORE INTO notified VALUES(?,?,?)',event,d.endpoint,now+10*DAY).rowsWritten;
      if (added) this.db.exec('INSERT OR IGNORE INTO pending(visit,endpoint,expires,due) VALUES(?,?,?,?)',
        event,d.endpoint,now+2*DAY,d.quiet ? quietUntil(now) : now);
    }
  }
  async schedule() {
    this.db.exec('DELETE FROM inbox_poll WHERE NOT EXISTS(SELECT 1 FROM preferences WHERE enquiries>0 OR followups>0)');
    const next = this.db.exec('SELECT MIN(due) AS due FROM (SELECT due FROM pending UNION ALL SELECT due FROM inbox_poll)').one().due;
    if (next !== null) await this.storage.setAlarm(next);
  }
  async alarm() {
    const now = Date.now();
    this.db.exec('DELETE FROM pending WHERE expires<=?', now);
    const poll = this.db.exec('SELECT checked FROM inbox_poll WHERE due<=?',now).toArray()[0];
    if (poll) {
      try {
        await this.scanInbox(now,poll.checked);
        this.db.exec('UPDATE inbox_poll SET checked=?,due=? WHERE id=1',now,Date.now()+MINUTE);
      } catch {
        console.error('Admin notification inbox check failed; retrying.');
        this.db.exec('UPDATE inbox_poll SET due=? WHERE id=1',Date.now()+MINUTE);
      }
    }
    const jobs = this.db.exec('SELECT * FROM pending WHERE due<=? ORDER BY due LIMIT 12', Date.now()).toArray();
    await Promise.all(jobs.map(async job => {
      let delay = Math.min(120, 10 * 2 ** job.attempts);
      try {
        const data = payload(job.visit);
        if (data.kind === 'followup' && !await stillDue(data.id,data.due)) {
          this.db.exec('DELETE FROM pending WHERE visit=? AND endpoint=?',job.visit,job.endpoint);
          return;
        }
        const current = this.db.exec('SELECT d.keys,p.quiet FROM pending j JOIN devices d USING(endpoint) LEFT JOIN preferences p USING(endpoint) WHERE j.visit=? AND j.endpoint=?',job.visit,job.endpoint).toArray()[0];
        if (!current) return;
        const sending = Date.now(), resume = current.quiet ? quietUntil(sending) : sending;
        if (resume > sending) {
          if (data.kind === 'visit') this.db.exec('DELETE FROM pending WHERE visit=? AND endpoint=?',job.visit,job.endpoint);
          else this.db.exec('UPDATE pending SET due=? WHERE visit=? AND endpoint=?',resume,job.visit,job.endpoint);
          return;
        }
        const result = await this.deliver(job.endpoint, current.keys, data, Math.max(1, Math.ceil((job.expires-Date.now())/1000)));
        if (result.ok || (result.status < 500 && ![408,429].includes(result.status))) {
          this.db.exec('DELETE FROM pending WHERE endpoint=? AND visit=?', job.endpoint, job.visit);
          return;
        }
        const retry = Number(result.headers.get('Retry-After'));
        if (Number.isFinite(retry)) delay = Math.max(retry, delay);
      } catch {}
      this.db.exec('UPDATE pending SET due=?, attempts=attempts+1 WHERE endpoint=? AND visit=?', Math.min(job.expires, Date.now()+delay*1000), job.endpoint, job.visit);
    }));
    await this.schedule();
  }
}
