// Keep the editor and the bundled examples available without a connection.
const cacheName = 'vectenvo-editor-v35';
const root = self.registration.scope;
const files = [
  '',
  'editor.css?v=35',
  'editor.js?v=35',
  'canvas.js?v=35',
  'svgpath.js',
  'drawing.js?v=35',
  'live-paint.js?v=35',
  'builder.js?v=35',
  'gradients.js?v=35',
  'typography.js?v=35',
  'brush-tools.js?v=35',
  'appearance.js?v=35',
  'hierarchy.js?v=35',
  'layers.js?v=35',
  'symbols.js?v=35',
  'repeats.js?v=35',
  'deform.js?v=35',
  'trace.js?v=35',
  'trace-worker.js?v=35',
  'links.js?v=35',
  'workspace.js?v=35',
  'paper-core.js',
  'selection.js?v=35',
  'pathfinder.js?v=35',
  'install.js?v=2',
  'manifest.webmanifest',
  'icon.png',
  'icon-192.png',
  'icon-512.png',
  ...['hajar', 'neon', 'nocturne', 'orbital', 'phase', 'solea'].map((name) => 'art/' + name + '.svg'),
].map((file) => new URL(file, root).href);
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(files)));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith('vectenvo-editor-') && name !== cacheName) await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const key =
    request.mode === 'navigate' &&
    ['/vectenvo/', '/vectenvo/index.html'].includes(url.pathname) &&
    url.origin === self.location.origin
      ? root
      : url.href;
  if (!files.includes(key)) return;
  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request);
        if (response.status < 500) return response;
        return (await caches.match(key, { cacheName })) || response;
      } catch (error) {
        return (await caches.match(key, { cacheName })) || Response.error();
      }
    })(),
  );
});
