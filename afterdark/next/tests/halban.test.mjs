// Keep the shop register, detailed fronts and walkable forecourts in agreement.
import test from 'node:test';
import assert from 'node:assert/strict';
import { overlay } from './overlay.mjs';
overlay('mabela');
const { Build } = await import('../src/build.js');
const { byId } = await import('../src/mabela/plan.js');
const { BOARDS } = await import('../src/mabela/signs.js');
const { design } = await import('../src/mabela/houses.js');
const { row } = await import('../src/mabela/row2.js');
const { FORE, onFront } = await import('../src/mabela/fore.js');
const { collide, solid } = await import('../src/mabela/ground.js');
const { YARDCARS } = await import('../src/mabela/venues.js');

test('six bays in each block line up with the street-facing shops from Bella northwards', () => {
  for (const [id, floors, keys] of [
    [2, 2, ['natural', 'golden', 'mawaleh', 'ceramic', 'decor', 'sawafi']],
    [4, 3, ['sama', 'sama', 'interlock', 'interlock', 'topkapi', 'topkapi']]
  ]) {
    const lot = byId.get(id);
    assert.equal(lot.floors, floors);
    const wall = design(lot).E.find(q => q.e.n[1] < -.9);
    const doors = wall.holes.filter(h => h.real);
    assert.deepEqual(doors.map(h => BOARDS[h.S].key), keys);
    for (const [i, h] of doors.entries()) {
      assert.ok(Math.abs((h.x0 + h.x1) / 2 - (i + .5) * wall.len / 6) < .001);
    }
  }
});

test('stairs, stone racks and doors are solid, with a clear path to the showroom', () => {
  for (const [key, x, z] of [['golden', 3.4, -.6], ['mawaleh', 9.6, -1.62],
    ['sawafi', 17.3, -1.45], ['sawafi', 19.53, -1.45], ['topkapi', 14.22, -1.27]]) {
    const [X, Z] = FORE[key].w(x, z);
    assert.ok(solid(X, .42, Z), key);
    assert.ok(onFront(X, Z), key);
  }
  for (let z = -18.25; z < -11.27; z += .05) {
    const x = 32.64;
    assert.deepEqual(collide(x, z, .31), [x, z]);
    assert.equal(solid(x, 1.5, z), false);
    for (const [cx, cz] of YARDCARS) assert.ok(Math.hypot(cx - x, cz - z) > 2.6);
  }
  // Former Golden and Pearl displays were in front of today's decor and Sama windows.
  for (const [key, x, z] of [['golden', 13.67, -.77], ['sama', 4.65, -1.9]]) {
    const [X, Z] = FORE[key].w(x, z);
    assert.equal(solid(X, .4, Z), false);
  }
});

test('fronts switch between close and distant geometry with complete sign panels', () => {
  // The corner has a return, Glass Solutions has a double-sided blade, and
  // Darabzin uses this sheet alongside its neighbours on the original sheet.
  for (const [id, distant, near] of [[2, 6, 8], [4, 4, 4], [8, 3, 5], [301, 1, 1]]) {
    for (const far of [false, true]) {
      const builder = new Build();
      row(builder, byId.get(id), far);
      const signs = builder.b[far ? 'next' : 'nextup'];
      assert.equal(signs.p.length / 12, far ? distant : near);
      assert.ok(signs.u.every(uv => uv > 0 && uv < 1));
      for (const bin of Object.values(builder.b)) {
        assert.ok(bin.p.every(Number.isFinite) && bin.n.every(Number.isFinite), 'bad vertex on ' + id);
        assert.ok(bin.i.every(i => i >= 0 && i * 3 < bin.p.length));
      }
    }
  }
});
