// node afterdark/phase-01/build.mjs  -> app.js. Needs the repository's own three and esbuild (npm ci).
import { build } from 'esbuild';
const here = new URL('.', import.meta.url).pathname;
await build({ entryPoints: [here + 'src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'none', outfile: here + 'app.js', banner: { js: '/* three.js: MIT, copyright three.js authors. Built from src/ by build.mjs */' }, nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(':') : [], logLevel: 'warning' });
