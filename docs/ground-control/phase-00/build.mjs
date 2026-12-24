// Builds every Phase 00 drawing and the review page from src/data.mjs.
// Run from anywhere:  node docs/ground-control/phase-00/build.mjs
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as data from './src/data.mjs';
import { masterMap } from './src/master-map.mjs';
import { a01Plan } from './src/a01-plan.mjs';
import { viewEast, viewSouth } from './src/views.mjs';
import { sheetAircraft, sheetVehicles, sheetUniforms } from './src/sheets.mjs';
import { page } from './src/page.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = (name, text) => { writeFileSync(path.join(here, name), text); return text; };
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n';

const map = masterMap(), plan = a01Plan(), v1 = viewEast(), v2 = viewSouth(), d1 = sheetAircraft(), d2 = sheetVehicles(), d3 = sheetUniforms();
for (const [n, s] of [['master-map.svg', map], ['gate-a01-plan.svg', plan], ['gate-a01-view-east.svg', v1], ['gate-a01-view-south.svg', v2], ['sheet-aster-360.svg', d1], ['sheet-vehicles.svg', d2], ['sheet-uniforms.svg', d3]]) out(n, xml + s);
out('airport-data.json', JSON.stringify({ note: 'Game coordinates. 1 unit = 1 m, +X east, +Z south, +Y up. Origin: forecourt plaza datum.', world: data.WORLD, zones: data.ZONES, gates: data.GATES, aircraft: data.ASTER, vehicles: { tractor: data.TRACTOR, cart: data.CART, loader: data.LOADER, catering: data.CATERING }, standA01: data.STAND, mission01: { route: data.MISSION, steps: data.STEPS, cameras: data.CAMERAS } }, null, 1));

// Measurements recorded by the checks, kept beside the source so the page can quote them.
const read = f => existsSync(path.join(here, f)) ? JSON.parse(readFileSync(path.join(here, f), 'utf8')) : null;
const lq = read('measurements/lantern-quarter-startup.json'), chk = read('measurements/page-checks.json');
const p1 = read('../../../ground-control/measurements/phase-03.json');
const mk = sizes => page({ map, plan, v1, v2, d1, d2, d3, lq, sizes, p1 });
let html = mk({ raw: 0, gz: 0, map: map.length, mapEls: (map.match(/<[a-z]/g) || []).length });
html = mk({ raw: Buffer.byteLength(html), gz: gzipSync(html).length, map: Buffer.byteLength(map), mapEls: (map.match(/<[a-z]/g) || []).length });
const pending = 'Not yet run for this build.';
html = html.replace('CHECK_ALIGN', chk?.align ?? pending).replace('CHECK_DESKTOP', chk?.desktop ?? pending).replace('CHECK_MOBILE', chk?.mobile ?? pending);
out('index.html', html);
console.log(`Built 7 drawings, airport-data.json and index.html (${(Buffer.byteLength(html) / 1048576).toFixed(2)} MB, ${Math.round(gzipSync(html).length / 1024)} KB gzip).`);
