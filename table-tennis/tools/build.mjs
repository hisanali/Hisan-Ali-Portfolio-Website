// node tools/build.mjs : bundles the game and checks the download stays under 4 MB
import { build } from 'esbuild'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import path from 'node:path'
const root = path.resolve(import.meta.dirname, '..'), A = path.join(root, 'assets')
const sizes = Object.fromEntries(readdirSync(A).map(f => [f, statSync(path.join(A, f)).size]))
await build({ entryPoints: [path.join(root, 'src/main.js')], outfile: path.join(root, 'build/main.js'), bundle: true, minify: true, format: 'esm', target: 'es2022', define: { SIZES: JSON.stringify(sizes) }, legalComments: 'none' })
let total = 0; const row = (f, gz) => { const b = readFileSync(path.join(root, f)), n = gz ? gzipSync(b).length : b.length; total += n; console.log(f.padEnd(28), (n / 1000).toFixed(0).padStart(6), 'KB') }
for (const f of ['index.html', 'style.css', 'build/main.js']) row(f, true); for (const f of readdirSync(A)) row('assets/' + f, f.endsWith('.json'))
console.log('before the first ball'.padEnd(28), (total / 1000).toFixed(0).padStart(6), 'KB of 4000'); if (total > 4e6) { console.error('over budget'); process.exit(1) }
