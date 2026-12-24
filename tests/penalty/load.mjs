// Bundles the game's own source for Node, the same way scripts/penalty/build.mjs does for the page.
import { build } from 'esbuild'; import fs from 'node:fs'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url));
const r = await build({ stdin: { contents: ['rules', 'physics', 'keeper', 'kicker', 'game', 'pack'].map(f => `export * from './penalty/src/${f}.js';`).join(''), resolveDir: root }, bundle: true, write: false, platform: 'node', format: 'esm', plugins: [{ name: 'three', setup(b) { b.onResolve({ filter: /evermile\/vendor\/three\.module\.js$/ }, () => b.resolve('three', { resolveDir: root, kind: 'import-statement' })); } }] });
export const P = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
export const motion = P.readMotion(P.readPack(new Uint8Array(zlib.gunzipSync(fs.readFileSync(root + 'penalty/assets/players.bin')))));
