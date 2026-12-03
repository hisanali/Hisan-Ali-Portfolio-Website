// Records the search-facing details of every page so the redesign can prove nothing was lost.
//
//   node scripts/redesign-url-snapshot.mjs out.json                          snapshot the live site
//   node scripts/redesign-url-snapshot.mjs out.json --base http://localhost:3000   snapshot a local build
//   node scripts/redesign-url-snapshot.mjs out.json --compare docs/redesign/baseline-urls.json
//
// The page list comes from the live sitemap plus the pages the sitemap is known to miss.
import { readFile, writeFile } from 'node:fs/promises';

const args = process.argv.slice(2);
const out = args[0];
const option = (name) => { const i = args.indexOf(name); return i === -1 ? null : args[i + 1]; };
const base = (option('--base') || 'https://hisanali.com').replace(/\/$/, '');
const compareWith = option('--compare');
if (!out) { console.error('Usage: node scripts/redesign-url-snapshot.mjs <out.json> [--base <url>] [--compare <baseline.json>]'); process.exit(1); }

const sitemap = await (await fetch('https://hisanali.com/sitemap.xml')).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const listed = new Set(paths);
for (const extra of ['/tideworn/', '/eight-worlds/']) if (!listed.has(extra)) paths.push(extra);

const pick = (html, re) => { const m = html.match(re); return m ? m[1].replace(/\s+/g, ' ').trim() : null; };
const unique = (values) => [...new Set(values)].sort();
const rows = [];
let next = 0;
async function worker() {
  while (next < paths.length) {
    const pathname = paths[next++];
    try {
      const res = await fetch(base + pathname, { redirect: 'manual' });
      const html = res.status === 200 ? await res.text() : '';
      rows.push({
        path: pathname, status: res.status, inSitemap: listed.has(pathname),
        title: pick(html, /<title[^>]*>([\s\S]*?)<\/title>/i),
        description: pick(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i),
        canonical: pick(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i),
        robots: pick(html, /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i),
        h1: pick(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i)?.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() ?? null,
        lang: pick(html, /<html[^>]+lang=["']([^"']*)["']/i),
        hreflang: unique([...html.matchAll(/hreflang=["']([^"']+)["']/gi)].map((m) => m[1])),
        schema: unique([...html.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map((m) => m[1])),
        ogImage: pick(html, /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']*)["']/i),
        bytes: html.length
      });
    } catch (error) {
      rows.push({ path: pathname, status: 'error', error: String(error).slice(0, 120) });
    }
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
rows.sort((a, b) => a.path.localeCompare(b.path));
await writeFile(out, JSON.stringify(rows, null, 1));
console.log(`Saved ${rows.length} pages to ${out}`);

if (compareWith) {
  const before = new Map(JSON.parse(await readFile(compareWith, 'utf8')).map((row) => [row.path, row]));
  const fields = ['status', 'title', 'description', 'canonical', 'robots', 'lang', 'hreflang', 'schema'];
  let problems = 0;
  for (const row of rows) {
    const old = before.get(row.path);
    if (!old) continue;
    for (const field of fields) {
      const a = JSON.stringify(old[field] ?? null), b = JSON.stringify(row[field] ?? null);
      // new structured data or languages are fine; anything removed or changed is reported
      const added = Array.isArray(old[field]) && Array.isArray(row[field]) && old[field].every((v) => row[field].includes(v));
      if (a !== b && !added) { problems++; console.log(`${row.path}  ${field}\n  was: ${a}\n  now: ${b}`); }
    }
  }
  for (const path of before.keys()) if (!rows.some((row) => row.path === path)) { problems++; console.log(`${path}  missing from the new snapshot`); }
  console.log(problems ? `${problems} differences from the baseline` : 'No differences from the baseline');
  process.exitCode = problems ? 1 : 0;
}
