// node tools/real/core.mjs > /path/to/input/core.json
import {overlay} from '../../tests/overlay.mjs';
overlay('mabela');
const {PLOTS}=await import('../../src/mabela/plan.js');
const {WAYS}=await import('../../src/mabela/ground.js');
console.log(JSON.stringify([PLOTS.map(o=>[o.id,o.p,o.sure]),WAYS.map(o=>[o.w,o.p])]));
