import '../templates/lawha-builder/demo/safe.js';
// Designs saved from the Lawha builder. One Durable Object per design: its SQLite holds the
// design as JSON and the uploaded pictures. A design is opened by its code alone and changed
// only with the key its author's browser keeps. It deletes itself when nobody opens it for six months.
const Safe = globalThis.LawhaSafe;
const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
const codePattern = /^[a-hjkmnp-z2-9]{10}$/;
const mediaPattern = /^m[a-z0-9]{4,12}$/;
const MAX_DESIGN = 400 * 1024, MAX_PICTURE = 1536 * 1024, MAX_PICTURES = 24, PER_DAY = 30, KEEP_MS = 183 * 24 * 60 * 60 * 1000;
const json = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const random = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) => alphabet[x % alphabet.length]).join('');
async function hash(text) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
}
async function body(request, max) {
  if (Number(request.headers.get('Content-Length') || 0) > max) return null;
  const b = await request.arrayBuffer();
  return b.byteLength > max || !b.byteLength ? null : b;
}

export async function lawhaDesigns(request, env) {
  const url = new URL(request.url), path = url.pathname.replace(/\/$/, ''), store = env.LAWHA_DESIGNS;
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return json({ error: 'Open the builder on the same site.' }, 403);
  if (!store) return json({ error: 'Saving is not available right now.' }, 503);
  if (path === '/api/lawha/designs') {
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);
    const raw = await body(request, MAX_DESIGN);
    let design = null;
    try { design = raw && Safe.design(JSON.parse(new TextDecoder().decode(raw))); } catch {}
    if (!design) return json({ error: 'That design could not be read.' }, 400);
    const ip = request.headers.get('cf-connecting-ip') || 'unknown';
    const gate = await store.get(store.idFromName('gate:' + ip)).fetch('https://design/gate', { method: 'POST' });
    if (!gate.ok) return json({ error: 'Too many designs saved today. Try again tomorrow.' }, 429);
    const key = random(28), keyHash = await hash(key);
    for (let i = 0; i < 4; i++) {
      const code = random(10);
      const made = await store.get(store.idFromName(code)).fetch('https://design/create', { method: 'POST', body: JSON.stringify({ design, keyHash }) });
      if (made.ok) return json({ code, key }, 201);
    }
    return json({ error: 'Try saving again.' }, 503);
  }
  const m = /^\/api\/lawha\/designs\/([a-z0-9]+)(?:\/media\/([a-z0-9]+))?$/.exec(path);
  if (!m || !codePattern.test(m[1]) || (m[2] && !mediaPattern.test(m[2]))) return json({ error: 'Design not found.' }, 404);
  const headers = new Headers(request.headers);
  const key = request.headers.get('X-Lawha-Key') || '';
  headers.delete('X-Lawha-Key'); headers.set('X-Key-Hash', key ? await hash(key) : '');
  return store.get(store.idFromName(m[1])).fetch(new Request('https://design/' + (m[2] ? 'media/' + m[2] : 'design'), { method: request.method, headers, body: request.method === 'GET' ? undefined : request.body }));
}

export class LawhaDesign {
  constructor(ctx) {
    this.ctx = ctx; this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS design (id INTEGER PRIMARY KEY, body TEXT, key_hash TEXT, updated INTEGER)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, body BLOB)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS gate (day TEXT PRIMARY KEY, made INTEGER)');
  }
  touch() { return this.ctx.storage.setAlarm(Date.now() + KEEP_MS); }
  async alarm() { await this.ctx.storage.deleteAll(); }
  async fetch(request) {
    const path = new URL(request.url).pathname, method = request.method;
    if (path === '/gate') {   // this object counts how many designs one address has made today
      const day = new Date().toISOString().slice(0, 10);
      this.sql.exec('DELETE FROM gate WHERE day<>?', day);
      const made = this.sql.exec('SELECT made FROM gate WHERE day=?', day).toArray()[0]?.made || 0;
      if (made >= PER_DAY) return json({}, 429);
      this.sql.exec('INSERT INTO gate (day, made) VALUES (?, 1) ON CONFLICT(day) DO UPDATE SET made=made+1', day);
      await this.ctx.storage.setAlarm(Date.now() + 2 * 24 * 60 * 60 * 1000);
      return json({});
    }
    const row = this.sql.exec('SELECT body, key_hash, updated FROM design WHERE id=1').toArray()[0];
    if (path === '/create') {
      if (row) return json({}, 409);
      const { design, keyHash } = await request.json();
      this.sql.exec('INSERT INTO design (id, body, key_hash, updated) VALUES (1, ?, ?, ?)', JSON.stringify(design), keyHash, Date.now());
      await this.touch();
      return json({});
    }
    if (!row) return json({ error: 'Design not found. The link may be old or mistyped.' }, 404);
    const mine = !!request.headers.get('X-Key-Hash') && request.headers.get('X-Key-Hash') === row.key_hash;
    if (path === '/design') {
      if (method === 'GET') { await this.touch(); return json({ site: JSON.parse(row.body), updated: row.updated, yours: mine }); }
      if (method !== 'PUT') return json({ error: 'Method not allowed.' }, 405);
      if (!mine) return json({ error: 'This link can be opened but not changed from here.' }, 403);
      const raw = await body(request, MAX_DESIGN);
      let design = null;
      try { design = raw && Safe.design(JSON.parse(new TextDecoder().decode(raw))); } catch {}
      if (!design) return json({ error: 'That design could not be read.' }, 400);
      this.sql.exec('UPDATE design SET body=?, updated=? WHERE id=1', JSON.stringify(design), Date.now());
      const used = Safe.pictures(design);   // forget pictures the design no longer shows
      for (const { id } of this.sql.exec('SELECT id FROM media').toArray()) if (!used.includes(id)) this.sql.exec('DELETE FROM media WHERE id=?', id);
      await this.touch();
      return json({ updated: Date.now() });
    }
    const id = path.slice('/media/'.length);
    if (method === 'GET') {
      const pic = this.sql.exec('SELECT body FROM media WHERE id=?', id).toArray()[0];
      if (!pic) return json({ error: 'Picture not found.' }, 404);
      return new Response(pic.body, { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'private, max-age=3600', 'X-Content-Type-Options': 'nosniff', 'Content-Disposition': 'inline', 'Content-Security-Policy': "default-src 'none'" } });
    }
    if (method !== 'PUT') return json({ error: 'Method not allowed.' }, 405);
    if (!mine) return json({ error: 'This link can be opened but not changed from here.' }, 403);
    const raw = await body(request, MAX_PICTURE);
    const b = raw && new Uint8Array(raw);
    // only real WebP files: "RIFF....WEBP"
    if (!b || b.length < 16 || String.fromCharCode(b[0], b[1], b[2], b[3], b[8], b[9], b[10], b[11]) !== 'RIFFWEBP') return json({ error: 'Pictures must be WebP files under 1.5 MB.' }, 400);
    const have = this.sql.exec('SELECT COUNT(*) AS n FROM media WHERE id<>?', id).one().n;
    if (have >= MAX_PICTURES) return json({ error: 'A saved design can hold ' + MAX_PICTURES + ' pictures.' }, 413);
    this.sql.exec('INSERT INTO media (id, body) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET body=excluded.body', id, raw);
    return json({});
  }
}
