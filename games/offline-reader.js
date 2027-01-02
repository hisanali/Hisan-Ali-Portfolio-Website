// Imported by the site worker and by Empire Street's more specific worker.
// Only the committed library is visible. The download cache never holds user saves or API data.
(() => {
  const types = {
    js: 'text/javascript', css: 'text/css', html: 'text/html; charset=utf-8', json: 'application/json',
    webmanifest: 'application/manifest+json', wasm: 'application/wasm', glb: 'model/gltf-binary',
    webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml',
    woff2: 'font/woff2', ttf: 'font/ttf', mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav',
    mp4: 'video/mp4', webm: 'video/webm', txt: 'text/plain'
  };
  let index;
  async function read() {
    const cache = await caches.open('play-downloads-v1');
    const meta = await cache.match('/__play/saved');
    const files = new Map();
    if (meta) {
      const { parts } = await meta.json();
      for (const [hash, part] of Object.entries(parts)) {
        let at = part.start;
        for (const [path, size] of part.files) {
          const file = { hash, at, size, type: types[path.split('.').pop()] || 'application/octet-stream' };
          files.set(path, file);
          if (path.endsWith('.html')) files.set(path.replace(/(index)?\.html$/, ''), file);
          at += size;
        }
      }
    }
    return { cache, files, bodies: new Map() };
  }
  self.addEventListener('message', event => {
    if (event.data?.type === 'play-library') {
      index = null;
      event.ports[0]?.postMessage('ready');
    }
  });
  self.playDownload = async request => {
    try {
      const path = new URL(request.url).pathname;
      if (request.mode === 'navigate') index = null;
      const { cache, files, bodies } = await (index ||= read());
      if (request.mode === 'navigate' && files.has(path + '/')) {
        const canonical = new URL(request.url);
        canonical.pathname += '/';
        return Response.redirect(canonical.href, 302);
      }
      const file = files.get(path);
      if (!file) return;
      // Multiple map tiles normally share one part. Share the read as well, with a small bound.
      const { hash, at, size, type } = file;
      const headers = { 'Content-Type': type, 'Content-Length': String(size), 'Accept-Ranges': 'bytes' };
      const range = request.headers.get('Range')?.match(/^bytes=(\d*)-(\d*)$/);
      // Large standalone models are already whole files. Stream them without retaining a copy.
      if (!at && !range) {
        const saved = await cache.match('/__play/' + hash);
        return saved && new Response(saved.body, { headers });
      }
      // A slice of a cache-backed Blob can become unreadable during a WebKit navigation.
      // Read packed files as bytes and give each response its own bounded view instead.
      if (!bodies.has(hash)) {
        if (bodies.size >= 6) bodies.delete(bodies.keys().next().value);
        bodies.set(hash, cache.match('/__play/' + hash).then(response => response?.arrayBuffer()));
      }
      const part = await bodies.get(hash);
      if (!at) bodies.delete(hash);
      if (!part) return;
      const body = new Uint8Array(part, at, size);
      if (!range) return new Response(body, { headers });
      const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
      headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size;
      headers['Content-Length'] = String(end - start + 1);
      return new Response(body.subarray(start, end + 1), { status: 206, headers });
    } catch (_) { index = null; } // Storage may be unavailable. The normal online path still works.
  };
})();
