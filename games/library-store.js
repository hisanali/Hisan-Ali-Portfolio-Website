// All writes are serialized across tabs. A single metadata write commits an entire game,
// so a failed update cannot replace the last playable copy. The game's own saves stay separate.
window.PlayStore = (() => {
  const META = '/__play/saved';
  const key = hash => '/__play/' + hash;
  const open = () => caches.open('play-downloads-v1');
  const used = state => new Set([...state.shell, ...Object.values(state.games).flatMap(g => g.parts)]);
  const empty = () => ({ shell: [], games: {}, parts: {} });
  const equal = (a, b) => a.length === b.length && a.every((h, i) => b[i] === h);
  const channel = 'BroadcastChannel' in window ? new BroadcastChannel('play-library') : null;
  channel?.addEventListener('message', () => dispatchEvent(new Event('play-changed')));

  async function read(cache) {
    cache ||= await open();
    const meta = await cache.match(META);
    if (!meta) return empty();
    const state = await meta.json();
    const present = new Set((await cache.keys()).map(r => new URL(r.url).pathname));
    const valid = hash => state.parts[hash] && present.has(key(hash));
    if (!state.shell.every(valid)) return empty();
    for (const [id, game] of Object.entries(state.games)) {
      if (!game.parts.every(valid)) delete state.games[id];
    }
    for (const hash of Object.keys(state.parts)) if (!valid(hash)) delete state.parts[hash];
    return state;
  }

  async function getCatalog() {
    const response = await fetch('/games/offline.json', { cache: 'no-store' });
    if (!response.ok) throw Error('Game downloads unavailable');
    const data = await response.json();
    if (data.format !== 1 || !data.shell?.length || !data.games) throw Error('Unknown game catalog');
    return data;
  }

  // Ask the actual worker that will serve these files. A first visit may still have the previous worker.
  async function confirmReader(reg, type) {
    for (let n = 0; n < 24; n++) {
      const pair = new MessageChannel();
      const ok = await new Promise(resolve => {
        pair.port1.onmessage = event => resolve(event.data === 'ready');
        reg.active?.postMessage({ type }, [pair.port2]);
        setTimeout(() => resolve(false), 500);
      });
      pair.port1.close();
      if (ok) return;
    }
    throw Error('Reload to activate downloads');
  }

  async function ready(id) {
    const reg = await navigator.serviceWorker.register('/sw.js');
    await confirmReader(reg, 'play-library');
    if (id === 'empire-street') {
      // A prior visit can leave a more specific registration in control of this game.
      const game = await navigator.serviceWorker.getRegistration('/empire-street/');
      if (game && new URL(game.scope).pathname === '/empire-street/') {
        await game.update();
        await confirmReader(game, 'play-empire');
      }
    }
  }

  async function receive(cache, hash, part, signal) {
    const response = await fetch(part.url, { headers: { 'X-Play-Download': '1' }, cache: 'no-store', signal });
    if (!response.ok) throw Error('Missing game file');
    const bytes = await response.arrayBuffer();
    const check = await crypto.subtle.digest('SHA-256', bytes);
    const actual = Array.from(new Uint8Array(check), n => n.toString(16).padStart(2, '0')).join('');
    if (actual !== hash || bytes.byteLength !== part.bytes) throw Error('Game file changed during download');
    let start = 0, files = [[part.url, part.bytes]];
    if (part.url.startsWith('/games/downloads/')) {
      start = 4 + new DataView(bytes).getUint32(0, true);
      files = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 4, start - 4)));
      if (files.reduce((sum, [, length]) => sum + length, start) !== part.bytes) throw Error('Invalid game files');
    }
    await cache.put(key(hash), new Response(bytes));
    return { bytes: part.bytes, files, start };
  }

  async function clean(cache, state) {
    const keep = new Set([META, ...Array.from(used(state), key)]);
    for (const request of await cache.keys()) {
      if (!keep.has(new URL(request.url).pathname)) await cache.delete(request);
    }
  }

  function change(id, catalog, signal, progress) {
    return navigator.locks.request('play-library-v1', { signal }, async () => {
      const cache = await open();
      const old = await read(cache);
      const next = { ...old, games: { ...old.games }, parts: { ...old.parts } };
      let committed = old;
      try {
        if (catalog) {
          await ready(id);
          next.shell = catalog.shell;
          next.games[id] = catalog.games[id];
          const queue = [...used(next)].filter(hash => !next.parts[hash]);
          const total = queue.reduce((sum, hash) => sum + catalog.parts[hash].bytes, 0);
          const space = await navigator.storage?.estimate?.().catch(() => null);
          if (space && space.quota - space.usage < total) throw new DOMException('Insufficient space', 'QuotaExceededError');
          let done = 0;
          for (const hash of queue) {
            signal.throwIfAborted();
            const part = await receive(cache, hash, catalog.parts[hash], signal);
            next.parts[hash] = part;
            done += part.bytes;
            progress(Math.min(99, Math.floor(done * 100 / total)));
          }
        } else {
          delete next.games[id];
          if (!Object.keys(next.games).length) next.shell = [];
        }
        const keep = used(next);
        for (const hash of Object.keys(next.parts)) if (!keep.has(hash)) delete next.parts[hash];
        signal.throwIfAborted();
        await cache.put(META, new Response(JSON.stringify(next)));
        committed = next;
        const registrations = await navigator.serviceWorker.getRegistrations().catch(() => []);
        for (const reg of registrations) {
          if (['/', '/empire-street/'].includes(new URL(reg.scope).pathname)) reg.active?.postMessage({ type: 'play-library' });
        }
        channel?.postMessage('changed');
        return next;
      } finally {
        await clean(cache, committed).catch(() => {});
      }
    });
  }
  function needed(state, catalog, id) {
    return [...catalog.shell, ...catalog.games[id].parts].reduce((sum, hash) =>
      sum + (state.parts[hash] ? 0 : catalog.parts[hash].bytes), 0);
  }
  function outdated(state, catalog, id) {
    return !!(catalog?.games[id] && state.games[id] &&
      (!equal(state.shell, catalog.shell) || !equal(state.games[id].parts, catalog.games[id].parts)));
  }
  return { read, getCatalog, change, needed, outdated, empty };
})();
