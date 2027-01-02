import {readdir,writeFile,readFile,stat,mkdir} from 'node:fs/promises';
import path from 'node:path';
const root='.vercel/site-static';
async function walk(dir){for(const item of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,item.name);if(item.isDirectory()){await walk(file);continue;}if((await stat(file)).size>25*1024*1024)throw Error(`Oversized asset: ${file}`);}}
await walk(root);
// The offline app's worker and file list are checked on every visit (sw.js, desk/offline.json).
// Font files keep their names, so browsers may reuse them for 30 days instead of re-checking on every admin page.
// Over Oman's terrain tiles live under a versioned folder (data/v1), so they never change in place.
// Keep original production robots, tracking, forms and multiplayer room names.
await writeFile(path.join(root,'_headers'),'/*\n  X-Content-Type-Options: nosniff\n/tools/rubiks-cube/*\n  Cache-Control: no-store, max-age=0\n/sw.js\n  Cache-Control: no-cache\n/games/offline.json\n  Cache-Control: no-cache\n/games/downloads/*\n  Cache-Control: public, max-age=31536000, immutable\n/desk/offline.json\n  Cache-Control: no-cache\n/desk/fonts/*\n  Cache-Control: public, max-age=2592000, stale-while-revalidate=604800\n/over-oman/data/v1/*\n  Cache-Control: public, max-age=31536000, immutable\n');
const config=JSON.parse(await readFile('vercel.json','utf8'));
await writeFile(path.join(root,'_redirects'),config.redirects.filter(r=>!r.has&&!r.source.includes(':')).map(r=>`${r.source} ${r.destination} 301`).join('\n')+'\n/wp-admin/* / 301\n/wp-content/* / 301\n/wp-includes/* / 301\n');
// 40 pages load Vercel Web Analytics and Speed Insights, which only Vercel serves. On Cloudflare they
// answered 404 and logged a console error; an empty script answers instead. The Vercel fallback is unchanged.
for(const dir of ['insights','speed-insights']){await mkdir(path.join(root,'_vercel',dir),{recursive:true});await writeFile(path.join(root,'_vercel',dir,'script.js'),'/* Vercel analytics runs only on the Vercel fallback. */\n');}
console.log('Prepared production assets; no preview data or noindex override');
