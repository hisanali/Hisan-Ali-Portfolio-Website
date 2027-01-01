// node afterdark/next/build.mjs  -> app.js (Muttrah) and mabela.js (Al Ma'bela). Needs the repository's own three and esbuild (npm ci).
import { build } from 'esbuild';
import { existsSync } from 'node:fs';
import { resolve, dirname, basename } from 'node:path';
const here = new URL('.', import.meta.url).pathname, src = here + 'src/', only = process.argv[2];
/** a second place is the same game with some files of its own: `./x.js` means src/<place>/x.js when there is one, otherwise src/x.js. `../x.js`, from inside a place, always means the shared file */
const place = name => ({ name, setup(b) { b.onResolve({ filter: /^\.\.?\/[\w.-]+\.js$/ }, a => { if (a.kind === 'entry-point') return; const f = basename(a.path), own = resolve(src, name, f); if (a.path.startsWith('./') && existsSync(own)) return { path: own }; const at = resolve(dirname(a.importer), a.path); return { path: existsSync(at) ? at : src + f }; }); } });
const make = (out, plugins) => build({ entryPoints: [src + 'main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'none', outfile: here + out, banner: { js: '/* three.js: MIT, copyright three.js authors. Built from src/ by build.mjs */' }, nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(':') : [], logLevel: 'warning', logLimit: 0, plugins });
if (!only || only === 'app') await make('app.js', []);
if (!only || only === 'mabela') await make('mabela.js', [place('mabela')]);
