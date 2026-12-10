import { buildPushPayload } from '@block65/webcrypto-web-push';
import { getSession, responseHeaders } from '../app/insights/security.ts';

const json = (body, status = 200) => Response.json(body, {status, headers: responseHeaders()});
const alertStore = env => env.VISIT_ALERTS.get(env.VISIT_ALERTS.idFromName('portfolio-owner'));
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
  if (!getSession(request)) return json({error:'Sign in to manage visit alerts.'}, 401);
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
  if (!input || !['enable','disable','status','test'].includes(input.action) || !validEndpoint(input.endpoint))
    return json({error:'Invalid push subscription.'}, 400);
  if (input.action === 'enable' && (!/^[A-Za-z0-9_-]{87}$/.test(input.keys?.p256dh || '') || !/^[A-Za-z0-9_-]{22}$/.test(input.keys?.auth || '')))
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
      CREATE TABLE IF NOT EXISTS pending (visit TEXT, endpoint TEXT, expires INTEGER, due INTEGER, attempts INTEGER DEFAULT 0, PRIMARY KEY(visit,endpoint));`);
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
      if (!this.db.exec('SELECT 1 FROM devices LIMIT 1').toArray().length) return json({queued:false});
      for (const visit of input) {
        const added = this.db.exec('INSERT OR IGNORE INTO seen VALUES(?,?)', visit, now + 24*60*60000).rowsWritten;
        if (added) this.db.exec('INSERT OR IGNORE INTO pending(visit,endpoint,expires,due) SELECT ?,endpoint,?,? FROM devices', visit, now + 5*60000, now);
      }
      await this.schedule();
      return json({queued:true});
    }
    const endpoint = input.endpoint;
    if (action === '/enable') {
      this.db.exec('INSERT OR REPLACE INTO devices VALUES(?,?)', endpoint, JSON.stringify({auth:input.keys.auth, p256dh:input.keys.p256dh}));
      return json({enabled:true});
    }
    if (action === '/disable') { this.remove(endpoint); return json({enabled:false}); }
    const device = this.db.exec('SELECT keys FROM devices WHERE endpoint=?', endpoint).toArray()[0];
    if (action === '/status') return json({enabled:Boolean(device)});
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
  async schedule() {
    const next = this.db.exec('SELECT MIN(due) AS due FROM pending').one().due;
    if (next !== null) await this.storage.setAlarm(next);
  }
  async alarm() {
    const now = Date.now();
    this.db.exec('DELETE FROM pending WHERE expires<=?', now);
    const jobs = this.db.exec('SELECT p.*, d.keys FROM pending p JOIN devices d USING(endpoint) WHERE due<=? ORDER BY due LIMIT 12', now).toArray();
    await Promise.all(jobs.map(async job => {
      let delay = Math.min(120, 10 * 2 ** job.attempts);
      try {
        const result = await this.deliver(job.endpoint, job.keys, {kind:'visit',id:job.visit}, Math.max(1, Math.ceil((job.expires-Date.now())/1000)));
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
