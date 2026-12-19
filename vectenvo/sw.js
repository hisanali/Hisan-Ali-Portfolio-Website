// Keep the editor and the bundled examples available without a connection.
const cacheName = 'vectenvo-editor-v31';
const root = self.registration.scope;
const files = [
  '',
  'editor.css?v=31',
  'editor.js?v=31',
  'canvas.js?v=31',
  'svgpath.js',
  'drawing.js?v=31',
  'live-paint.js?v=31',
  'builder.js?v=31',
  'gradients.js?v=31',
  'typography.js?v=31',
  'brush-tools.js?v=31',
  'appearance.js?v=31',
  'hierarchy.js?v=31',
  'layers.js?v=31',
  'symbols.js?v=31',
  'repeats.js?v=31',
  'workspace.js?v=31',
  'paper-core.js',
  'selection.js?v=31',
  'pathfinder.js?v=31',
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
