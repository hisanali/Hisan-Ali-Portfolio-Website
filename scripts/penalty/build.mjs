// Bundles the game into one file, with a single tree-shaken copy of Three.js shared by our code and the Football classes it builds on.
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url)), one = { name: 'one-three', setup(b) { b.onResolve({ filter: /evermile\/vendor\/three\.module(\.min)?\.js$/ }, () => b.resolve('three', { resolveDir: root, kind: 'import-statement' })); } };
await build({ entryPoints: [root + 'penalty/src/main.js'], outfile: root + 'penalty/penalty.bundle.js', bundle: true, minify: true, format: 'esm', target: 'es2020', plugins: [one], legalComments: 'eof', logLevel: 'info' });
