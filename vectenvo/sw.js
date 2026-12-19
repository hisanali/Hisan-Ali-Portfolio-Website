// Keep the editor and the bundled examples available without a connection.
const cacheName = 'vectenvo-editor-v36';
const root = self.registration.scope;
const files = [
  '',
  'editor.css?v=36',
  'editor.js?v=36',
  'canvas.js?v=36',
  'svgpath.js',
  'drawing.js?v=36',
  'live-paint.js?v=36',
  'builder.js?v=36',
  'gradients.js?v=36',
  'rich-type.js?v=36',
  'typography.js?v=36',
  'brush-tools.js?v=36',
  'appearance.js?v=36',
  'hierarchy.js?v=36',
  'layers.js?v=36',
  'symbols.js?v=36',
  'repeats.js?v=36',
  'deform.js?v=36',
  'trace.js?v=36',
  'trace-worker.js?v=36',
  'links.js?v=36',
  'workspace.js?v=36',
  'paper-core.js',
  'selection.js?v=36',
  'pathfinder.js?v=36',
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
