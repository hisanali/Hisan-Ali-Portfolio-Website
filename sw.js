/* Offline app for hisanali.com.

   Pages come from the network first, so a new deploy is never hidden behind an old copy; the
   saved copy is used when the network fails, or after four seconds on a very slow connection.
   Stylesheets, scripts, fonts and images are served from the saved copy and refreshed in the
   background. Libraries from cdnjs and jsdelivr have fixed versions, so a saved copy is kept.
   Nothing is saved from forms, the contact backend, analytics or other sites.

   "Save tools for offline" on the Tools hub (desk/offline.js) asks this worker to save every
   file in desk/offline.json (built by app/offline-index.ts). Any page you open is also saved,
   so tools you have used work offline even if you never press the button.

   To switch the offline app off in production, replace this file with one that calls
   self.registration.unregister() and deletes the caches; browsers check it on every visit. */

importScripts('/games/offline-reader.js?v=2');
const GAME = /^\/(?:afterdark|over-oman|evermile|deskride|duneglider|reefdive|signal-flight|lantern-quarter|empire-street|stack-drop|football|table-tennis|penalty|chess|ludo)(?:\/|$)|^\/games\/(?:snake-wild|snake3d\.|arcade3d\.)/;
const SHARED = /^\/(?:games\/|desk\/|templates\/(?:lib|people)\/|favicon\.png)/;
const PAGES = 'desk-pages-v1';
const FILES = 'desk-files-v1';
const LIBS = 'desk-libs-v1';
const META = '/__desk-offline';
const OFFLINE = '/offline/';
const LIBRARY = /^https:\/\/(?:cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
const NEVER = /^\/site-activity\.js$|^\/admin(?:\/|$)|^\/insights\/[^/]+\.(?:css|js|json|png|webmanifest)$|^\/(?:api|_vercel|cdn-cgi)\/|\/datasheets\/ocr\//;
// large media is saved only when it is on the offline list, never just because a page used it
// Pixenvo's AI models are scripts of up to 23 MB; they are fetched only when a tool needs them
const LARGE = /\.(?:glb|gltf|bin|hdr|mp4|webm|mov|mp3|wav|ogg|m4a|zip|wasm|traineddata(?:\.gz)?)$|^\/pixenvo\/ai\//i;
const RUNTIME_PAGES = 60;
const RUNTIME_FILES = 400;

const channel = 'BroadcastChannel' in self ? new BroadcastChannel('desk-offline') : null;
const tell = (message) => channel?.postMessage(message);

/* the offline page with its stylesheets, scripts and fonts; a failure here must not stop the
   worker installing */
async function saveOfflinePage() {
  try {
    const response = await fetch(OFFLINE, { cache: 'reload' });
    if (!response.ok) return;
    const html = await response.clone().text();
    await (await caches.open(PAGES)).put(new Request(OFFLINE), response);
    const files = await caches.open(FILES);
    const refs = [...html.matchAll(/<(?:script|link)\b[^>]*?\s(?:src|href)="(\/(?:desk|offline)\/[^"#]+)"/g)].map((match) => match[1]);
    await Promise.all([...refs, '/desk/fonts/funnel-display.woff2', '/desk/fonts/geist.woff2', '/desk/fonts/geist-mono.woff2']
      .map((url) => files.add(url).catch(() => {})));
  } catch (_) {}
}

self.addEventListener('install', (event) => {
  event.waitUntil(saveOfflinePage().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = [PAGES, FILES, LIBS];
    for (const name of await caches.keys()) if (name.startsWith('desk-') && !keep.includes(name)) await caches.delete(name);
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable().catch(() => {});
    await self.clients.claim();
  })());
});

const pageKey = (url) => new Request(url.origin + url.pathname);
const cacheable = (response) => response && response.ok && response.status === 200 && !/no-store/i.test(response.headers.get('Cache-Control') || '');

/* keeps the pages and files saved while browsing to a sensible number; saved tools stay */
let puts = 0;
async function trim(name, limit) {
  if (++puts % 25) return;
  const saved = new Set((await readMeta())?.urls || []);
  const cache = await caches.open(name);
  const keep = (request) => { const path = request.url.replace(self.location.origin, ''); return saved.has(path) || path === META || path === OFFLINE; };
  const keys = (await cache.keys()).filter((request) => !keep(request));
  for (const request of keys.slice(0, Math.max(0, keys.length - limit))) await cache.delete(request);
}

async function readMeta() {
  const response = await caches.match(META);
  return response ? response.json() : null;
}

async function page(event) {
  const url = new URL(event.request.url);
  const key = pageKey(url);
  const cache = await caches.open(PAGES);
  const network = (async () => {
    const preloaded = event.preloadResponse ? await event.preloadResponse.catch(() => null) : null;
    const response = preloaded || await fetch(event.request);
    if (cacheable(response) && /text\/html/.test(response.headers.get('Content-Type') || '')) {
      event.waitUntil(cache.put(key, response.clone()).then(() => trim(PAGES, RUNTIME_PAGES)));
    }
    return response;
  })();
  // Keep the catalog fresh online, with a pinned fallback even after the tools cache is cleared.
  const saved = (url.pathname === '/games/' && await self.playDownload(event.request)) || await cache.match(key);
  if (!saved) {
    try { return await network; } catch (_) { return (await cache.match(OFFLINE)) || Response.error(); }
  }
  // the saved copy answers only if the network fails or takes longer than four seconds
  const slow = new Promise((resolve) => setTimeout(() => resolve(saved), 4000));
  event.waitUntil(network.catch(() => {}));
  return Promise.race([network.catch(() => saved), slow]);
}

async function file(event) {
  const cache = await caches.open(FILES);
  const saved = await cache.match(event.request);
  const network = fetch(event.request).then((response) => {
    const url = new URL(event.request.url);
    if (cacheable(response) && response.type === 'basic' && !LARGE.test(url.pathname)) {
      event.waitUntil(cache.put(event.request, response.clone()).then(() => trim(FILES, RUNTIME_FILES)));
    }
    return response;
  });
  if (saved) { event.waitUntil(network.catch(() => {})); return saved; }
  return network.catch(async () => await self.playDownload(event.request) || Response.error());
}

async function library(event) {
  const cache = await caches.open(LIBS);
  const url = event.request.url;
  const saved = await cache.match(url);
  if (saved) return saved;
  try {
    // fetched with CORS so the copy is readable and counts its true size against storage
    const response = await fetch(url, { mode: 'cors', credentials: 'omit' });
    if (cacheable(response)) event.waitUntil(cache.put(url, response.clone()));
    return response;
  } catch (_) {
    return fetch(event.request);
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    if (NEVER.test(url.pathname) || url.pathname === '/sw.js') return;
    if (request.headers.has('X-Play-Download') || url.pathname === '/games/offline.json' || url.pathname.startsWith('/games/downloads/')) return;
    if (GAME.test(url.pathname) || url.pathname === '/games' || (SHARED.test(url.pathname) && !self.navigator.onLine)) {
      event.respondWith(self.playDownload(request).then(saved => {
        if (saved) return saved;
        if (request.headers.has('range')) return fetch(request);
        return request.mode === 'navigate' ? page(event) : file(event);
      }));
      return;
    }
    if (request.headers.has('range')) return;
    if (request.mode === 'navigate') return event.respondWith(page(event));
    return event.respondWith(file(event));
  }
  if (LIBRARY.test(request.url)) event.respondWith(library(event));
});

/* saving every tool: progress goes to every open tab on the 'desk-offline' channel */
let saving = null;
async function saveAll() {
  const list = await (await fetch('/desk/offline.json', { cache: 'no-cache' })).json();
  const urls = new Set(list.shell);
  for (const tool of list.tools) tool.files.forEach((url) => urls.add(url));
  const queue = [...urls];
  const total = { count: queue.length, done: 0, failed: [], bytes: 0 };
  tell({ type: 'progress', done: 0, total: total.count });

  const pages = await caches.open(PAGES);
  const files = await caches.open(FILES);
  const libs = await caches.open(LIBS);
  const extra = new Set();

  const one = async (url) => {
    const isPage = url.startsWith('/') && url.endsWith('/');
    const isLibrary = /^https:/.test(url);
    const target = isPage ? pages : isLibrary ? libs : files;
    const key = isPage ? new Request(url) : url;
    // a versioned file or a library already saved does not need to come down again
    if (!isPage && (isLibrary || /\?v=/.test(url)) && await target.match(key)) return;
    const response = await fetch(url, isLibrary ? { mode: 'cors', credentials: 'omit' } : { cache: 'no-cache' });
    if (!response.ok) throw new Error(`${response.status}`);
    if (isPage) {
      // files a page loads that the list did not know about, such as scripts added at deploy
      const html = await response.clone().text();
      for (const match of html.matchAll(/<(?:script|link)\b[^>]*?\s(?:src|href)="(\/[^"#]+)"[^>]*>/g)) {
        if (/\brel="(?:canonical|alternate|preconnect|dns-prefetch)"/.test(match[0])) continue;
        if (!urls.has(match[1]) && !/^\/(?:api|_vercel)\//.test(match[1])) extra.add(match[1]);
      }
    }
    const size = Number(response.headers.get('Content-Length')) || 0;
    // a page reached through a redirect cannot answer a navigation as it is, so a plain copy is kept
    await target.put(key, isPage && response.redirected ? new Response(response.body, { status: 200, headers: response.headers }) : response);
    total.bytes += size;
  };

  const run = async (items) => {
    let index = 0;
    const worker = async () => {
      while (index < items.length) {
        const url = items[index++];
        try { await one(url); } catch (_) { total.failed.push(url); }
        total.done += 1;
        if (total.done % 4 === 0 || total.done === total.count) tell({ type: 'progress', done: total.done, total: total.count });
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
  };
  await run(queue);
  if (extra.size) { total.count += extra.size; await run([...extra]); }

  const saved = { version: list.version, savedAt: Date.now(), bytes: list.bytes, tools: list.tools.map((tool) => ({ url: tool.url, name: tool.name })), urls: [...urls, ...extra], failed: total.failed };
  await pages.put(META, new Response(JSON.stringify(saved), { headers: { 'Content-Type': 'application/json' } }));
  tell({ type: 'saved', ...saved, urls: undefined });
  return saved;
}

async function removeAll() {
  await Promise.all([PAGES, FILES, LIBS].map((name) => caches.delete(name)));
  await saveOfflinePage();
  tell({ type: 'removed' });
}

self.addEventListener('message', (event) => {
  const { type } = event.data || {};
  if (type === 'save') {
    saving ||= saveAll().catch((error) => { tell({ type: 'error', message: String(error && error.message || error) }); }).finally(() => { saving = null; });
    event.waitUntil(saving);
  } else if (type === 'remove') {
    event.waitUntil(removeAll());
  } else if (type === 'status') {
    event.waitUntil(readMeta().then((meta) => tell({ type: 'status', saving: !!saving, ...(meta ? { ...meta, urls: undefined } : {}) })));
  }
});
