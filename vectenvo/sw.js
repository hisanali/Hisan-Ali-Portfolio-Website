// Keep the editor and the bundled examples available without a connection.
const cacheName = 'vectenvo-editor-v62';
const root = self.registration.scope;
const files = [
  '',
  'fflate.js','exchange.js?v=58',
  'editor.css?v=54',
  'editor.js?v=61',
  'canvas.js?v=60',
  'svgpath.js',
  'drawing.js?v=61',
  'live-paint.js?v=37',
  'builder.js?v=37',
  'canvas-gradient.js?v=51',
  'gradients.js?v=51',
  'rich-type.js?v=62',
  'typography.js?v=45',
  'brush-tools.js?v=37',
  'appearance.js?v=52',
  'hierarchy.js?v=37',
  'layers.js?v=61',
  'symbols.js?v=37',
  'repeats.js?v=37',
  'deform.js?v=61',
  'trace.js?v=57',
  'trace-worker.js?v=57',
  'links.js?v=57',
  'print.js?v=39',
  'mesh-edit.js?v=46',
  'pdf-import.js?v=57','pdfjs-6.5.438/pdf.js','pdfjs-6.5.438/pdf.worker.js',
  'studio.js?v=62','workspace.js?v=62',
  'paper-core.js',
  'selection.js?v=60',
  'pathfinder.js?v=37',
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
