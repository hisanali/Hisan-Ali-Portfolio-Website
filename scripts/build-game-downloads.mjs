// Run on the final public tree, after the Empire build and the Evermile model optimisations.
// Group tiny files (including thousands of terrain tiles) in small, independently verifiable
// parts. Large models keep their original URL. Only the catalogue is fetched before opting in.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { bigGames, quickGames } from '../app/play-catalog.ts';

const root = '.vercel/site-static';
const dest = '/games/downloads/';
mkdirSync(root + dest, { recursive: true });
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const catalog = { format: 1, parts: {}, games: {} };
const skip = /\/(?:tests|tools|docs|qa)\/|\.entry\.js$|\/(?:package|package-lock|tsconfig)\.json$/;
function tree(dir, exclude) {
  return readdirSync(root + dir, { recursive: true, withFileTypes: true })
    .filter(file => file.isFile())
    .map(file => file.parentPath.slice(root.length) + '/' + file.name)
    .filter(url => !skip.test(url) && !exclude?.test(url)).sort();
}
function bundle(files) {
  const hashes = [];
  let entries = [], blocks = [], size = 0;
  function save(bytes, url) {
    const hash = digest(bytes);
    if (!url) {
      url = dest + hash + '.bin';
      writeFileSync(root + url, bytes);
    }
    catalog.parts[hash] = { url, bytes: bytes.length };
    hashes.push(hash);
  }
  function flush() {
    if (!entries.length) return;
    const index = Buffer.from(JSON.stringify(entries));
    const prefix = Buffer.alloc(4);
    prefix.writeUInt32LE(index.length);
    save(Buffer.concat([prefix, index, ...blocks]));
    entries = []; blocks = []; size = 0;
  }
  for (const name of new Set(files)) {
    let data = readFileSync(root + name);
    // Only these downloaded pages have an online mode or an online-only legacy game.
    if (/^\/(?:chess|ludo|table-tennis|empire-street|evermile|afterdark)\/index\.html$/.test(name)) {
      data = Buffer.from(data.toString().replace(/<\/head>/i, '<script defer src="/games/local-modes.js"></script></head>'));
    }
    if (data.length >= 1_500_000) { save(data, name); continue; }
    if (size + data.length > 3_000_000) flush();
    entries.push([name, data.length]);
    blocks.push(data);
    size += data.length;
  }
  flush();
  return hashes;
}

const hub = readFileSync(root + '/games/index.html', 'utf8');
const artwork = [...hub.matchAll(/\/(?:games\/(?:thumbs|covers)|desk\/img)\/[\w./-]+\.(?:webp|svg)/g)].map(m => m[0]);
const translations = ['games', ...bigGames.map(g => g.href.split('/')[1])]
  .map(id => '/desk/locale/ar/pages/' + id + '.json').filter(url => existsSync(root + url));
catalog.shell = [
  ...bundle(['/games/index.html', '/games/manifest.webmanifest', '/games/play.css', '/games/player.css',
    '/games/games.js', '/games/launcher.js', '/games/console.js', '/games/multiplayer.bundle.js',
    '/games/tic-online.bundle.js', '/games/local-modes.js', '/games/library-store.js', '/games/library.js', '/games/library.css', '/desk/desk.css', '/desk/desk.js',
    '/desk/arabic-reader.css', '/desk/arabic-reader.js', '/desk/locale/ar/routes.json',
    '/desk/locale/ar/shared.json', ...translations, ...tree('/desk/fonts'), ...tree('/desk/icons'), '/favicon.png']),
  ...bundle(artwork),
];
const vendor = bundle(tree('/evermile/vendor', /realtime-client/));
const pilot = bundle(['/templates/lib/person.js', '/templates/lib/three.module.min.js',
  '/templates/lib/three.core.min.js', ...tree('/templates/people')]);
const arcade = bundle(['/games/arcade3d.bundle.js']);
for (const game of quickGames) {
  if (game.key === 'draw') continue;
  const parts = game.key === 'snake' ? bundle(['/games/snake3d.bundle.js', ...tree('/games/snake-wild/assets')])
    : ['gravity', 'pong'].includes(game.key) ? arcade : [];
  catalog.games[game.key] = { name: game.name, parts };
}
for (const { name, href } of bigGames) {
  const id = href.split('/')[1];
  let files = tree('/' + id);
  const parts = [];
  if (['chess','ludo','evermile','over-oman','football'].includes(id)) parts.push(...vendor);
  if (['reefdive','duneglider'].includes(id)) parts.push(...pilot);
  if (id === 'evermile') files = files.filter(f => !f.includes('/vendor/') || f.endsWith('realtime-client.js'));
  if (id === 'afterdark') {
    // The separate legacy Afterdark Classic game is not part of Darb Oman.
    files = files.filter(f => f === '/afterdark/index.html' || /^\/afterdark\/(oman|next)\//.test(f) && !f.includes('/src/'));
  }
  if (id === 'football') files = files.filter(f => f === '/football/index.html' ||
    /^\/football\/(match|training)\//.test(f) || /^\/football\/media\/(HDRLoader.js|clouds.bin|Diffuse.jpg|nor_gl.jpg)$/.test(f));
  if (['deskride','penalty','table-tennis'].includes(id)) files = files.filter(f => !f.includes('/src/'));
  if (id === 'over-oman') {
    parts.push(...bundle(files.filter(f => f.startsWith(href + 'data/'))));
    files = files.filter(f => !f.startsWith(href + 'data/'));
  }
  if (!files.includes(href + 'index.html')) throw Error('Missing page for ' + id);
  parts.push(...bundle(files));
  catalog.games[id] = { name, href, parts };
}
writeFileSync(root + '/games/offline.json', JSON.stringify(catalog));
console.log('Game downloads:', Object.keys(catalog.games).length, 'games,', Object.keys(catalog.parts).length, 'unique parts');
