#!/usr/bin/env node
// Pixenvo MCP helper. Lets Claude, Codex or any MCP client control Pixenvo running in a browser tab.
//
//   node pixenvo-mcp.mjs                 MCP server on stdin/stdout (what agents start)
//   node pixenvo-mcp.mjs --serve         only the local bridge + HTTP API, no MCP
//   --port 7457                         port Pixenvo connects to (Plugins > Connect AI agent)
//
// Pixenvo connects to ws://127.0.0.1:<port>/pixenvo when "Allow an AI agent" is on.
// The HTTP API (POST /rpc) needs the header X-Pixenvo-Token with the token in ~/.pixenvo/token.
// No dependencies; Node.js 18 or newer. Only listens on 127.0.0.1.
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const VERSION = '1.2.0';
const argv = process.argv.slice(2);
const argVal = (name, def) => { const i = argv.indexOf(name); return i >= 0 && argv[i + 1] ? argv[i + 1] : def; };
const PORT = Number(argVal('--port', process.env.PIXENVO_PORT || 7457));
const SERVE_ONLY = argv.includes('--serve');
const log = (...a) => process.stderr.write(`[pixenvo-mcp] ${a.join(' ')}\n`);

// ---------- token for the HTTP API ----------
const TOKEN_DIR = path.join(os.homedir(), '.pixenvo');
const TOKEN_FILE = path.join(TOKEN_DIR, 'token');
function token() {
  try { const t = fs.readFileSync(TOKEN_FILE, 'utf8').trim(); if (t.length >= 32) return t; } catch { /* make one */ }
  const t = crypto.randomBytes(24).toString('hex');
  fs.mkdirSync(TOKEN_DIR, { recursive: true, mode: 0o700 });
  fs.writeFileSync(TOKEN_FILE, t + '\n', { mode: 0o600 });
  return t;
}
const TOKEN = token();

// ---------- minimal WebSocket server (RFC 6455) ----------
let app = null; // the connected Pixenvo tab
let nextId = 1;
const pending = new Map();

function wsSend(sock, text) {
  const data = Buffer.from(text, 'utf8'); const n = data.length;
  let head;
  if (n < 126) head = Buffer.from([0x81, n]);
  else if (n < 65536) { head = Buffer.alloc(4); head[0] = 0x81; head[1] = 126; head.writeUInt16BE(n, 2); }
  else { head = Buffer.alloc(10); head[0] = 0x81; head[1] = 127; head.writeBigUInt64BE(BigInt(n), 2); }
  sock.write(Buffer.concat([head, data]));
}
function wsControl(sock, op, payload = Buffer.alloc(0)) { sock.write(Buffer.concat([Buffer.from([0x80 | op, payload.length]), payload])); }

function attach(sock, origin) {
  let buf = Buffer.alloc(0); let parts = [];
  const me = { sock, origin };
  // the newest window takes over; the old one is told so and waits until it is focused again
  if (app) { try { wsSend(app.sock, JSON.stringify({ type: 'replaced' })); app.sock.end(); } catch { /* */ } }
  app = me;
  log(`Pixenvo connected from ${origin || 'unknown origin'}`);
  sock.on('data', (chunk) => {
    buf = Buffer.concat([buf, chunk]);
    for (;;) {
      if (buf.length < 2) return;
      const fin = buf[0] & 0x80, op = buf[0] & 0x0f, masked = buf[1] & 0x80;
      let len = buf[1] & 0x7f, off = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
      const need = off + (masked ? 4 : 0) + len; if (buf.length < need) return;
      let payload = buf.subarray(off + (masked ? 4 : 0), need);
      if (masked) { const m = buf.subarray(off, off + 4); payload = Buffer.from(payload); for (let i = 0; i < payload.length; i++) payload[i] ^= m[i & 3]; }
      buf = buf.subarray(need);
      if (op === 0x8) { wsControl(sock, 0x8); sock.end(); return; }
      if (op === 0x9) { wsControl(sock, 0xA, payload); continue; }
      if (op === 0xA) continue;
      if (op === 0x1 || op === 0x2 || op === 0x0) { parts.push(Buffer.from(payload)); if (fin) { const text = Buffer.concat(parts).toString('utf8'); parts = []; onAppMessage(me, text); } }
    }
  });
  const gone = () => {
    if (app === me) { app = null; log('Pixenvo disconnected'); for (const [, p] of pending) p.reject(new Error('Pixenvo disconnected')); pending.clear(); }
  };
  sock.on('close', gone); sock.on('error', gone);
}

function onAppMessage(me, text) {
  let msg; try { msg = JSON.parse(text); } catch { return; }
  if (msg.type === 'progress') { if (progressToken != null && !SERVE_ONLY) notify('notifications/progress', { progressToken, progress: msg.pct == null ? 0 : Math.round(msg.pct * 100), total: 100, ...(msg.label ? { message: String(msg.label) } : {}) }); return; }
  if (msg.type === 'hello') { wsSend(me.sock, JSON.stringify({ type: 'welcome', client: clientName || 'AI agent', helper: VERSION })); return; }
  const p = pending.get(msg.id); if (!p) return;
  pending.delete(msg.id); clearTimeout(p.timer);
  if (msg.error) p.reject(new Error(msg.error)); else p.resolve(msg.result);
}

// Pages allowed to connect as Pixenvo: the hisanali.com copy, the claude.ai preview and localhost.
// If you host Pixenvo elsewhere, add your site: PIXENVO_ORIGINS="https://example.com" ("*" allows any https site).
const ORIGINS = (process.env.PIXENVO_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
function originOk(o) {
  if (!o) return false;
  if (ORIGINS.includes(o) || (ORIGINS.includes('*') && /^https:\/\//.test(o))) return true;
  return /^https:\/\/(www\.)?hisanali\.com$/.test(o) || /^https:\/\/[a-z0-9-]+\.claudeusercontent\.com$/.test(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
}

// ---------- calling Pixenvo ----------
let owner = false; // true when this process holds the port; otherwise calls go through the one that does
function callLocal(method, params, ms) {
  if (!app) return Promise.reject(new Error(NOT_CONNECTED));
  const id = nextId++;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Pixenvo did not answer within ${Math.round(ms / 1000)} s`)); }, ms);
    pending.set(id, { resolve, reject, timer });
    wsSend(app.sock, JSON.stringify({ id, method, params: params || {} }));
  });
}
function callRemote(method, params, ms) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ method, params: params || {} });
    const req = http.request({ host: '127.0.0.1', port: PORT, path: '/rpc', method: 'POST', timeout: ms, headers: { 'content-type': 'application/json', 'x-pixenvo-token': TOKEN, 'content-length': Buffer.byteLength(body) } }, (res) => {
      const chunks = []; res.on('data', (c) => chunks.push(c));
      res.on('end', () => { let j; try { j = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { reject(new Error(`Bad answer from the helper on port ${PORT}`)); return; } if (j.error) reject(new Error(j.error)); else resolve(j.result); });
    });
    req.on('timeout', () => req.destroy(new Error('Timed out')));
    req.on('error', reject); req.end(body);
  });
}
const NOT_CONNECTED = 'Pixenvo is not connected. Open Pixenvo in a browser, choose Plugins > Connect AI agent, and turn on "Allow an AI agent to control Pixenvo"' + (PORT !== 7457 ? ` with port ${PORT}` : '') + '.';
const call = (method, params, ms = 300000) => (owner ? callLocal(method, params, ms) : callRemote(method, params, ms));

// ---------- HTTP server: WebSocket upgrade + token API ----------
const server = http.createServer((req, res) => {
  const send = (code, obj) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };
  if (req.method === 'OPTIONS') { res.writeHead(403); res.end(); return; } // no CORS: web pages can't call the API
  if (req.headers['x-pixenvo-token'] !== TOKEN) { send(401, { error: 'Missing or wrong X-Pixenvo-Token (see ~/.pixenvo/token)' }); return; }
  if (req.method === 'GET' && req.url === '/status') { send(200, { result: { connected: !!app, origin: app ? app.origin : null, helper: VERSION } }); return; }
  if (req.method !== 'POST' || req.url !== '/rpc') { send(404, { error: 'POST /rpc with {"method", "params"}' }); return; }
  const chunks = []; let size = 0;
  req.on('data', (c) => { size += c.length; if (size > 200e6) req.destroy(); else chunks.push(c); });
  req.on('end', async () => {
    let j; try { j = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { send(400, { error: 'Body must be JSON' }); return; }
    try { send(200, { result: await callLocal(String(j.method), j.params || {}, 300000) }); } catch (e) { send(200, { error: e.message }); }
  });
});
server.on('upgrade', (req, sock) => {
  const key = req.headers['sec-websocket-key'];
  if (req.url !== '/pixenvo' || !key || !originOk(req.headers.origin)) { sock.end('HTTP/1.1 403 Forbidden\r\n\r\n'); return; }
  const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  sock.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
  sock.setNoDelay(true);
  attach(sock, req.headers.origin);
});
function listen() {
  server.once('error', (e) => {
    if (e.code === 'EADDRINUSE') { owner = false; log(`Port ${PORT} is in use by another Pixenvo helper; sending requests through it.`); if (SERVE_ONLY) process.exit(1); setTimeout(listen, 15000).unref(); }
    else log(`Could not listen: ${e.message}`);
  });
  server.listen(PORT, '127.0.0.1', () => { owner = true; log(`Waiting for Pixenvo on ws://127.0.0.1:${PORT}/pixenvo`); });
}
listen();

// ---------- MCP (JSON-RPC 2.0 over stdio, one message per line) ----------
let clientName = null;
let progressToken = null; let activeCall = null;
function notify(method, params) { process.stdout.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n'); }
const TOOLS = [
  { name: 'pixenvo_get_document', description: 'Open documents and the active document: size, resolution, bit depth, and every layer (bottom to top) with id, name, kind, visibility, opacity, blend mode, position, and text content and font for text layers. Call this first.', inputSchema: { type: 'object', properties: {} } },
  { name: 'pixenvo_api_reference', description: 'The Pixenvo scripting API reference (app, app.doc, layers, text, shapes, smart objects, styles, export). Read it before writing scripts.', inputSchema: { type: 'object', properties: {} } },
  { name: 'pixenvo_run_script', description: 'Run JavaScript inside Pixenvo with the scripting API. The code is the body of an async function with `app` in scope; `return` a value to get it back; app.log() lines are returned too. Everything it changes becomes one undo step. Example: const d = app.newDocument(1080, 1350, { background: "#0e2a47" }); d.addText("Eid Mubarak", { x: 80, y: 500, size: 120, color: "#f5d48a", font: "Playfair Display" }); return d.layers.length;', inputSchema: { type: 'object', properties: { code: { type: 'string', description: 'JavaScript (async function body)' }, name: { type: 'string', description: 'Name for the History step' } }, required: ['code'] } },
  { name: 'pixenvo_screenshot', description: 'See the current picture (all visible layers composited) as a PNG image.', inputSchema: { type: 'object', properties: { max_size: { type: 'number', description: 'Longest side in pixels, default 1024' } } } },
  { name: 'pixenvo_list_commands', description: 'Menu commands that pixenvo_run_command can run (filters, adjustments, AI tools, image and layer operations). Use filter to search.', inputSchema: { type: 'object', properties: { filter: { type: 'string' } } } },
  { name: 'pixenvo_run_command', description: 'Run a menu command by id, as if chosen from the menu. Commands ending in … open a window for the person to finish.', inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] } },
  { name: 'pixenvo_open_file', description: 'Open a local file in Pixenvo (PNG, JPEG, WebP, PSD, camera raw and more) as a new document, or place it into the active document as a layer.', inputSchema: { type: 'object', properties: { path: { type: 'string', description: 'Absolute path on this computer' }, as_layer: { type: 'boolean' } }, required: ['path'] } },
  { name: 'pixenvo_export', description: 'Save the active document to a local file. Format from the extension: .png, .jpg, .webp, .psd (layered, editable text and smart objects) or .pixenvo (the native, fully editable project).', inputSchema: { type: 'object', properties: { path: { type: 'string', description: 'Absolute path to write' }, quality: { type: 'number', description: '0 to 1 for JPEG/WebP, default 0.92' } }, required: ['path'] } },
  { name: 'pixenvo_switch_document', description: 'Make another open document active, by id from pixenvo_get_document.', inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] } },
  { name: 'pixenvo_variables', description: 'Design variables in the active document: {{name}} tokens in text, smart objects named @name (pictures: give a URL, data URL or local file path), layers named %name (colors). Without values it lists them; with values it fills them in (one undo step).', inputSchema: { type: 'object', properties: { values: { type: 'object', additionalProperties: { type: 'string' } } } } },
  { name: 'pixenvo_timelapse', description: 'Record a time-lapse of the editing: action start, stop, status, or export (writes an MP4/WebM video to path).', inputSchema: { type: 'object', properties: { action: { type: 'string', enum: ['start', 'stop', 'status', 'export'] }, path: { type: 'string' }, fps: { type: 'number' } }, required: ['action'] } },
  { name: 'pixenvo_history', description: 'The AI action history: the last scripts agents ran in Pixenvo (name, time, ok, error, code). Use it to replay or adjust earlier steps.', inputSchema: { type: 'object', properties: {} } },
  { name: 'pixenvo_cancel', description: 'Ask the script that is running in Pixenvo to stop (scripts check app.cancelled / app.checkCancel()).', inputSchema: { type: 'object', properties: {} } },
];

const text = (v) => ({ content: [{ type: 'text', text: typeof v === 'string' ? v : JSON.stringify(v, null, 2) }] });
async function runTool(name, a) {
  switch (name) {
    case 'pixenvo_get_document': return text(await call('document'));
    case 'pixenvo_api_reference': return text(await call('apiReference'));
    case 'pixenvo_run_script': {
      const r = await call('runScript', { code: a.code, name: a.name || 'Agent script' });
      const out = text(r); if (!r.ok) out.isError = true; return out;
    }
    case 'pixenvo_screenshot': { const r = await call('screenshot', { maxSize: a.max_size || 1024 }); return { content: [{ type: 'image', data: r.data, mimeType: r.mimeType }, { type: 'text', text: `${r.fullWidth}×${r.fullHeight} px document, shown at ${r.width}×${r.height}` }] }; }
    case 'pixenvo_list_commands': return text(await call('commands', { filter: a.filter || '' }));
    case 'pixenvo_run_command': return text(await call('runCommand', { id: a.id }));
    case 'pixenvo_open_file': {
      const p = path.resolve(String(a.path)); const data = fs.readFileSync(p);
      if (data.length > 150e6) throw new Error('File is over 150 MB');
      return text(await call('openFile', { name: path.basename(p), data: data.toString('base64'), asLayer: !!a.as_layer }));
    }
    case 'pixenvo_export': {
      const p = path.resolve(String(a.path)); const ext = path.extname(p).slice(1).toLowerCase() || 'png';
      if (!['png', 'jpg', 'jpeg', 'webp', 'psd', 'pixenvo'].includes(ext)) throw new Error('Use a .png, .jpg, .webp, .psd or .pixenvo path');
      const r = await call('export', { format: ext, quality: a.quality });
      const buf = Buffer.from(r.data, 'base64'); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, buf);
      return text(`Saved ${p} (${(buf.length / 1024).toFixed(0)} KB)`);
    }
    case 'pixenvo_switch_document': return text(await call('switchDocument', { id: a.id }));
    case 'pixenvo_variables': {
      const values = a.values ? { ...a.values } : null;
      if (values) for (const [k, v] of Object.entries(values)) if (typeof v === 'string' && /^(\/|~\/|[A-Za-z]:\\)/.test(v) && fs.existsSync(path.resolve(v.replace(/^~/, os.homedir())))) { const f = path.resolve(v.replace(/^~/, os.homedir())); const ext = path.extname(f).slice(1).toLowerCase(); values[k] = `data:image/${ext === 'jpg' ? 'jpeg' : ext || 'png'};base64,${fs.readFileSync(f).toString('base64')}`; }
      return text(await call('variables', values ? { values } : {}));
    }
    case 'pixenvo_timelapse': {
      if (a.action === 'export') { if (!a.path) throw new Error('Give path for the video'); const r = await call('timelapse', { action: 'export', fps: a.fps }); let p = path.resolve(String(a.path)); const want = r.mimeType.includes('mp4') ? '.mp4' : '.webm'; if (path.extname(p).toLowerCase() !== want) p = p.replace(/\.[^./\\]*$/, '') + want; fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, Buffer.from(r.data, 'base64')); return text(`Saved ${p}`); }
      return text(await call('timelapse', { action: a.action }));
    }
    case 'pixenvo_history': return text(await call('history'));
    case 'pixenvo_cancel': return text(await call('cancel', {}, 10000));
    default: throw new Error(`Unknown tool ${name}`);
  }
}

function reply(id, result, error) { process.stdout.write(JSON.stringify(error ? { jsonrpc: '2.0', id, error } : { jsonrpc: '2.0', id, result }) + '\n'); }
async function onRpc(m) {
  const { id, method, params = {} } = m;
  if (method === 'notifications/cancelled') { if (params.requestId === activeCall) { if (owner && app) wsSend(app.sock, JSON.stringify({ type: 'cancel' })); else call('cancel', {}, 10000).catch(() => {}); } return; }
  if (id === undefined || id === null) return; // notification
  try {
    if (method === 'initialize') {
      const ci = params.clientInfo || {}; clientName = ci.name ? String(ci.name).replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : null;
      reply(id, { protocolVersion: params.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'pixenvo', version: VERSION },
        instructions: 'Controls Pixenvo, a photo editor running in the user\'s browser. Start with pixenvo_get_document; read pixenvo_api_reference before scripting (brush painting, masks, adjustment layers, perspective, variables, batch, progress); check your work with pixenvo_screenshot. Each script is one undo step and is kept in the AI action history. For long loops call app.progress(fraction, label) and app.checkCancel().' });
      if (app) wsSend(app.sock, JSON.stringify({ type: 'welcome', client: clientName || 'AI agent', helper: VERSION }));
    } else if (method === 'ping') reply(id, {});
    else if (method === 'tools/list') reply(id, { tools: TOOLS });
    else if (method === 'tools/call') {
      const mine = params.name !== 'pixenvo_cancel';
      if (mine) { activeCall = id; progressToken = params._meta && params._meta.progressToken != null ? params._meta.progressToken : null; }
      try { reply(id, await runTool(params.name, params.arguments || {})); }
      catch (e) { reply(id, { content: [{ type: 'text', text: e.message }], isError: true }); }
      finally { if (mine && activeCall === id) { activeCall = null; progressToken = null; } }
    } else if (method === 'resources/list') reply(id, { resources: [] });
    else if (method === 'prompts/list') reply(id, { prompts: [] });
    else reply(id, null, { code: -32601, message: `Method not found: ${method}` });
  } catch (e) { reply(id, null, { code: -32603, message: e.message }); }
}

if (!SERVE_ONLY) {
  let inBuf = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (d) => { inBuf += d; let i; while ((i = inBuf.indexOf('\n')) >= 0) { const line = inBuf.slice(0, i).trim(); inBuf = inBuf.slice(i + 1); if (!line) continue; let m; try { m = JSON.parse(line); } catch { continue; } if (Array.isArray(m)) m.forEach((x) => void onRpc(x)); else void onRpc(m); } });
  process.stdin.on('end', () => process.exit(0));
}
