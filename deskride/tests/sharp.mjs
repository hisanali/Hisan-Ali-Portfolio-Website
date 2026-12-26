// The picture's sharpness: gives way on a slow device, comes back, and is left alone where it is not the cause. Runs the game's own lines.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8'), a = src.indexOf('const pace = []'), code = src.slice(a, src.indexOf('\nfunction advance', a));
const run = (secs, cost, scale0 = 1) => new Function('cost', 'secs', 'scale0', `const {min,max}=Math,clamp=(v,a,b)=>min(b,max(a,v));let scale=scale0;const log=[];const size=()=>log.push(scale);${code};let t=0;while(t<secs*1000){const ms=cost(scale,t/1000);t+=ms;sharp(ms);}return{scale,low:min(scale0,...log),changes:log.length};`)(cost, secs, scale0);
let bad = 0; const ok = (n, p, x) => { console.log(p ? 'PASS' : 'FAIL', n, JSON.stringify(x)); if (!p) bad++; }, vs = ms => Math.ceil(ms / 16.7 - 0.02) * 16.7; let r;
r = run(120, () => 16.7); ok('a fast device stays fully sharp', r.scale === 1 && r.changes === 0, r);
r = run(120, (s, t) => Math.floor(t * 10) % 9 === 0 ? 120 : 16.7); ok('hitches while things load do not blur it', r.scale === 1, r);
r = run(120, () => 33.4); ok('held to 30 a second to save power: sharpness is given back', r.scale === 1 && r.changes <= 4, r);
r = run(120, s => Math.max(16.7, 4 + 24 * s * s)); ok('a slow device gives way', r.scale < 0.95 && r.scale >= 0.7, r);
r = run(300, (s, t) => t < 20 ? 6 + 26 * s * s : 16.7); ok('it comes back once the device keeps up', r.low < 1 && r.scale === 1, r);
r = run(300, s => Math.max(16.7, 2 + 60 * s * s)); ok('never below seven tenths, and not forever changing', r.low >= 0.7 && r.changes < 30, r);
r = run(300, s => vs(4 + 16 * s * s)); ok('on a stepped screen it does not flicker between two sizes', r.changes < 24, r);
for (const id of ['crawler', 'buggy', 'monster', 'rally', 'drift', 'baja']) { const f = id === 'crawler' ? 'truck' : id, t = readFileSync(new URL(`../src/${f}.js`, import.meta.url), 'utf8'); ok(`${id}: its paint goes by the car (vN), not by which way it faces in the room (vG)`, !/\bvG\b/.test(t), ''); }
process.exit(bad ? 1 : 0);
