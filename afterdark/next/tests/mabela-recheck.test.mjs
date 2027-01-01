// Check the real map and geometry with the same module overlay as mabela.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { overlay } from './overlay.mjs';
overlay('mabela');
const { Stream, skyline } = await import('../src/mabela/districts.js');
const { PLOTS } = await import('../src/mabela/plan.js');
const { surface, WAYS, within, toSeg } = await import('../src/mabela/ground.js');

test('every district can hide and restore its distant buildings without corrupting another district', () => {
  const m = new Proxy({}, { get: (obj, key) => obj[key] ||= new THREE.MeshBasicMaterial() });
  const world = { town: new THREE.Group(), m };
  for (const _ of skyline(world)) { /* build the whole district */ }
  const { mesh, spans, full } = world.skyline, stream = new Stream(world, 1);
  for (const [name, obj] of Object.entries(mesh)) {
    const end = Math.max(...[...spans.values()].map(cell => cell[name]?.[1] || 0));
    assert.equal(obj.geometry.index.count, end, name);
  }
  const keys = [...spans.keys()];
  for (const k of keys) stream.far({ k }, false);
  for (const obj of Object.values(mesh)) assert.ok(obj.geometry.index.array.every(n => n === 0));
  for (const k of keys.reverse()) stream.far({ k }, true);
  for (const [name, obj] of Object.entries(mesh)) assert.deepEqual(obj.geometry.index.array, full[name], name);
});

// Short corner intrusions can fall between samples along an edge. For two
// non-crossing segments, the minimum is at an endpoint of one or the other.
const side = ([x,z], [u,v], [a,b]) => (u-x)*(b-z) - (v-z)*(a-x);
const crosses = (a,b,c,d) => side(a,b,c)*side(a,b,d) < -1e-8 && side(c,d,a)*side(c,d,b) < -1e-8;
const distance = (a,b,c,d) => crosses(a,b,c,d) ? 0 : Math.min(
  toSeg(...a,c,d)[0], toSeg(...b,c,d)[0], toSeg(...c,a,b)[0], toSeg(...d,a,b)[0]);

test('no building extends onto the paved carriageway', () => {
  const bad = [];
  for (const road of WAYS) {
    if (road.bare) continue;
    for (let i = 1; i < road.p.length; i++) {
      const c = road.p[i - 1], d = road.p[i];
      for (const lot of PLOTS) {
        if (toSeg(lot.x, lot.z, c, d)[0] > lot.r + road.w) continue;
        if (within(lot.p, ...c) || lot.edges.some(({a,b}) => distance(a,b,c,d) < road.w)) {
          bad.push([lot.id, road.id]);
        }
      }
    }
  }
  assert.deepEqual(bad, []);
  assert.equal(surface(0, -27), 'road');
  assert.equal(surface(-753, 815.5), 'earth');
});

test('adjoining buildings have no crossing walls or embedded corners', () => {
  const bad = [];
  for (const lot of PLOTS) for (const other of lot.near) {
    // Plot 5 is the compound boundary. Its shops (317) are deliberately inside.
    if (lot.id === 317 && other.id === 5) continue;
    const embedded = lot.p.some(p => within(other.p, ...p) &&
      other.edges.every(e => toSeg(...p, e.a, e.b)[0] > 1e-6));
    const crossing = lot.edges.some(e => other.edges.some(f => crosses(e.a,e.b,f.a,f.b)));
    if (embedded || crossing) bad.push([lot.id, other.id]);
  }
  assert.deepEqual(bad, []);
});
