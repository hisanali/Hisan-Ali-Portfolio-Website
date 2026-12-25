// The game arrives in several files. On a phone one of them can go missing on the way, and Safari then takes
// that file for lost: it does not ask again for as long as the page is open, and now and then not even after a
// reload. Fetching the file by itself clears that, so whatever is missing is fetched first and then tried again.

/** How long to wait before each further try, in milliseconds. */
const WAITS = [300, 900, 2000, 4000];
const AGAIN = 'empire-street-again';
const sleep = (ms: number) => new Promise<void>(done => setTimeout(done, ms));
/** With no connection at all there is no point in asking until it is back. */
const connected = () => navigator.onLine === false ? Promise.race([new Promise<void>(done => addEventListener('online', () => done(), { once: true })), sleep(20_000)]) : Promise.resolve();
/** Did a file fail to arrive, rather than go wrong once it was here? Each browser puts it differently. */
const missing = (err: unknown) => /import|module|fetch|preload|load/i.test(String((err as Error)?.message ?? err));

async function bring(url: string) {
  for (let i = 0; ; i++) {
    try { const r = await fetch(url, { cache: 'no-cache' }); await r.arrayBuffer(); return r.ok; }
    catch { if (i >= WAITS.length) return false; await sleep(WAITS[i]); await connected(); }
  }
}
/** Fetch every file the page has asked for so far. True once they are all here. */
export async function mend() {
  await connected();
  const files = [...document.querySelectorAll<HTMLLinkElement>('link[rel=modulepreload], link[rel=stylesheet]')].map(l => l.href).filter(h => h.startsWith(location.origin) && h.includes('/assets/'));
  return (await Promise.all([...new Set(files)].map(bring))).every(Boolean);
}

/** Have part of the game, fetching what is missing if it does not arrive. `slow` hears about it. */
export async function part<T>(get: () => Promise<T>, slow?: () => void): Promise<T> {
  try { return await get(); } catch (err) {
    if (!missing(err)) throw err;
    slow?.();
    const whole = await mend();
    // A style sheet counts as fetched from here on, so only a fresh page would put it on.
    if (!whole || /CSS/.test(String((err as Error).message))) throw err;
    return get();
  }
}

/** The files may be here by now while the browser still takes them for lost: load the page again, twice at most. */
export function afresh(err: unknown) {
  if (!missing(err)) return false;
  try {
    const n = Number(sessionStorage.getItem(AGAIN) ?? 0); if (n >= 2) { sessionStorage.removeItem(AGAIN); return false; }
    sessionStorage.setItem(AGAIN, String(n + 1));
  } catch { return false; }
  location.reload();
  return true;
}
/** It opened: the next trouble gets its own fresh starts. */
export function arrived() { try { sessionStorage.removeItem(AGAIN); } catch { /* nothing kept */ } }
