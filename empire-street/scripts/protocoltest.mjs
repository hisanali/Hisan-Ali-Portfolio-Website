// The room Worker rejects any checkpoint its validator does not recognise, and a room whose
// saves are all rejected restarts every 35 seconds, reloading every player. Check that the
// game's own save shape, fresh and after play, passes that validator. No browser or server.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const server = await createServer({ root, logLevel: 'error', appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, fs: { allow: [fileURLToPath(new URL('../..', import.meta.url))] } } });
try {
  const { freshSave } = await server.ssrLoadModule('/src/core/state.ts');
  const { validWorld } = await server.ssrLoadModule(fileURLToPath(new URL('../../cloudflare/empire-protocol.mjs', import.meta.url)));
  const world = () => Object.assign(freshSave(), { id: 'abcdefghijk1' });

  assert.ok(validWorld(world()), 'a fresh save must pass the room validator');
  console.log('PASS a fresh save passes the room validator');
  const { WEATHER } = await server.ssrLoadModule('/src/core/weather.ts');
  for (const kind of Object.keys(WEATHER)) {
    assert.ok(validWorld({...world(),weather:{kind,t:60}}),kind+' failed checkpoint validation');
  }
  console.log('PASS all weather checkpoints');

  assert.ok(validWorld({...world(), railwayPaid:60}), 'a receipt can be saved with an older street');
  assert.equal(validWorld({...world(), railwayPaid:-1}),false,'a fare receipt cannot be negative');
  assert.ok(validWorld({...world(),glassPaid:40}), 'the glass sales receipt passes the room validator');
  assert.equal(validWorld({...world(),glassPaid:-20}),false,'a glass sales receipt cannot be negative');
  const {furnish,installed}=await server.ssrLoadModule('/src/config/interiors.ts');
  const house=world();
  const debit=amount=>{house.cash-=amount;return true};
  assert.equal(furnish(house,'living',1,debit),false);
  house.home.built.living=true;
  house.cash=85000;
  assert.equal(furnish(house,'living',2,()=>false),false);
  assert.equal(furnish(house,'living',99,debit),false);
  assert.ok(furnish(house,'living',1,debit));
  assert.equal(furnish(house,'living',1,debit),false);
  assert.ok(furnish(house,'living',0,debit));
  assert.ok(furnish(house,'living',1,debit));
  assert.equal(house.cash,0);
  assert.equal(installed(JSON.parse(JSON.stringify(house)),'living'),1);
  assert.ok(validWorld(house));
  console.log('PASS purchased furniture persists, validates and only costs once');

  const played = world();
  played.plushies[2] = 3;
  played.missions.active.push({ id: 1, type: 'sell', site: 'burger', target: 10, progress: 4, reward: 100, xp: 5, text: 'Sell 10 burgers' });
  played.daily.tasks.push({ type: 'serve', target: 5, progress: 5, reward: 50, claimed: true, text: 'Serve 5 customers' });
  played.sites.burger.unlocked.grill1 = true;
  played.sites.burger.waiting = 2;
  assert.ok(validWorld(played), 'a played save must pass the room validator');
  console.log('PASS a played save, with plush toys, missions and tasks, passes the room validator');

  for (const picnic of ['packed','served']) assert.ok(validWorld({...world(),picnic}), 'stored picnic '+picnic);
  for (const [name, bad] of [
    ['an invalid picnic state', (w) => { w.picnic = 'other'; }],
    ['a plush count that is not a number', (w) => { w.plushies[0] = 'x'; }],
    ['an oversized plush list', (w) => { w.plushies = Array(65).fill(0); }],
    ['a plush list that is not a list', (w) => { w.plushies = { 0: 1 }; }],
    ['an unknown top-level field', (w) => { w.extra = 1; }],
  ]) {
    const w = world();
    bad(w);
    assert.equal(validWorld(w), false, `${name} must be rejected`);
  }
  console.log('PASS malformed plush lists and unknown fields are still rejected');
  const { valleyState } = await server.ssrLoadModule(fileURLToPath(new URL('../../cloudflare/empire-protocol.mjs', import.meta.url)));
  const car = { paint: 0x3a7ca5, x: 60, y: 5, z: -20, rot: 1.5, driving: true };
  assert.deepEqual(valleyState({ cars: [car], rest: 'bench', place: 'park', driver: 2 }), { cars: [car], rest: 'bench', place: 'park', driver: 2 });
  assert.deepEqual(valleyState({ cars: [{ ...car, script: 'x' }], extra: 1 }), { cars: [car] }, 'fields nobody asked for are left out');
  assert.deepEqual(valleyState({}), {});
  for (const [name, bad] of [['no state', null], ['a list', []], ['five cars', { cars: Array(5).fill(car) }], ['a car nowhere', { cars: [{ ...car, x: NaN }] }], ['a car beyond the map', { cars: [{ ...car, z: 1e6 }] }],
    ['a paint that is no colour', { cars: [{ ...car, paint: 0x1000000 }] }], ['a seat with a tag in it', { rest: '<b>' }], ['a driver who is nobody', { driver: 0 }]])
    assert.equal(valleyState(bad), undefined, `${name} must be refused`);
  console.log('PASS what friends drive, ride and sit on in the new city is checked field by field');
} finally {
  await server.close();
}
