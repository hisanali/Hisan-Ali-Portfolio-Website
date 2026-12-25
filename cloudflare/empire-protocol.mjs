// Validate the simulation's checkpoint before it becomes another browser's game.
import { freshSave } from '../empire-street/src/core/state.ts';
const template = freshSave();
const num = (value) => typeof value === 'number' && Number.isFinite(value);
const text = (value) => typeof value === 'string' && value.length <= 300 && !/[<>"\u0000-\u0008]/.test(value);
const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const safeKey = (key) => /^[\w@:-]{1,80}$/.test(key) && !(key in Object.prototype) && key !== 'prototype';
const task = { type: '', target: 0, progress: 0, reward: 0, claimed: false, text: '' };
const mission = { id: 0, type: '', site: '', target: 0, progress: 0, reward: 0, xp: 0, text: '' };
const flags = new Set(['built', 'unlocked', 'flags', 'achievements', 'contracts', 'regional']);
function conforms(value, sample, field) {
  if (typeof sample === 'number') return num(value);
  if (typeof sample === 'string') return text(value);
  if (typeof sample === 'boolean') return typeof value === 'boolean';
  if (Array.isArray(sample)) {
    // A list of counts, such as the plush toys won per kind. Other lists hold missions or tasks.
    if (typeof sample[0] === 'number') return Array.isArray(value) && value.length <= 64 && value.every(num);
    const entry = field === 'active' ? mission : task;
    return Array.isArray(value) && value.length <= 16 && value.every((v) => conforms(v, entry, 'task'));
  }
  if (!object(value)) return false;
  const keys = Object.keys(sample);
  if (!keys.length) {
    const entry = field === 'staff' ? { lvl: 0, xp: 0 } : flags.has(field) ? false : 0;
    return Object.entries(value).every(([k, v]) => safeKey(k) && conforms(v, entry, k));
  }
  return (
    keys.every((k) => conforms(value[k], sample[k], k)) &&
    Object.keys(value).every(
      (k) => Object.hasOwn(sample, k) ||
        (field === 'world' && (k === 'railwayPaid' || k === 'glassPaid') && Number.isSafeInteger(value[k]) && value[k] >= 0) ||
        (field === 'world' && k === 'picnic' && ['packed', 'served'].includes(value[k])) ||
        ((k === 'members' || k === 'mult') && num(value[k])) ||
        (k === 'waiting' && Object.hasOwn(template.sites, field) && Number.isSafeInteger(value[k]) && value[k] >= 0),
    )
  );
}
export function validWorld(world) {
  return (
    world?.v === 2 &&
    conforms(world, template, 'world') &&
    /^[a-z0-9]{12}$/.test(world.id) &&
    ['sunny', 'cloudy', 'rain', 'heat', 'snow', 'mist', 'drizzle', 'squall'].includes(world.weather.kind) &&
    ['left', 'right', 'straight', 'chase'].includes(world.settings.view) &&
    ['auto', 'low', 'high'].includes(world.settings.quality)
  );
}
export const poseOK = (p) =>
  object(p) &&
  Object.keys(p).length === (p.cycling === undefined ? 5 : 6) &&
  (p.cycling === undefined || typeof p.cycling === 'boolean') &&
  ['x', 'y', 'z', 'rot', 'stride'].every((k) => num(p[k]) && Math.abs(p[k]) < 2000);
const id = (value) => typeof value === 'string' && /^[\w-]{1,35}$/.test(value) && safeKey(value);
export function validCashUpdate(m) {
  return num(m.balance) && m.balance >= 0 && num(m.lifetime) && m.lifetime >= 0 &&
    Array.isArray(m.pickups) && m.pickups.length > 0 && m.pickups.length <= 128 &&
    m.pickups.every(p => object(p) && Number.isSafeInteger(p.player) && p.player > 0 &&
      id(p.site) && id(p.station) && num(p.amount) && p.amount > 0 && num(p.remaining) && p.remaining >= 0);
}
export function validPlayers(players) {
  return (
    object(players) &&
    Object.keys(players).length <= 6 &&
    Object.entries(players).every(
      ([key, p]) =>
        /^\d{1,12}$/.test(key) &&
        poseOK(p?.pose) &&
        Array.isArray(p.carry) &&
        p.carry.length <= 256 &&
        p.carry.every((it) => Array.isArray(it) && it.length === 2 && it.every(id)),
    )
  );
}
export function validScene(scene) {
  return (
    scene &&
    (!scene.event ||
      (['powercut', 'payday', 'festival', 'critic'].includes(scene.event.kind) &&
        text(scene.event.label) &&
        num(scene.event.t) &&
        num(scene.event.total))) &&
    (scene.kitchens === undefined || (Array.isArray(scene.kitchens) && scene.kitchens.length <= 128 && scene.kitchens.every(k => typeof k === 'string' && /^[a-zA-Z0-9_-]{1,40}:[a-zA-Z0-9_-]{1,40}$/.test(k)))) &&
    (scene.airportCheck === undefined || (num(scene.airportCheck) && scene.airportCheck >= 0 && scene.airportCheck <= 1)) &&
    (scene.screenDay === undefined || (Number.isSafeInteger(scene.screenDay) && scene.screenDay >= 1)) &&
    (scene.screenClock === undefined || (num(scene.screenClock) && scene.screenClock >= 0 && scene.screenClock <= 1)) &&
    validPlayers(scene.players) &&
    Array.isArray(scene.chars) &&
    scene.chars.length <= 1500 &&
    (scene.charIds === undefined ||
      (Array.isArray(scene.charIds) && scene.charIds.length === scene.chars.length &&
        scene.charIds.every((id) => Number.isSafeInteger(id) && id > 0) &&
        new Set(scene.charIds).size === scene.charIds.length)) &&
    scene.chars.every(
      (v) =>
        Array.isArray(v) &&
        v.length === 6 &&
        v.slice(0, 4).every(num) &&
        object(v[4]) &&
        ['skin', 'hair', 'shirt', 'pants', 'hatColor', 'scale'].every((k) => num(v[4][k])) &&
        object(v[5]) &&
        (v[5].reach === undefined || (num(v[5].reach) && v[5].reach >= 0 && v[5].reach <= 1)) &&
        (v[5].mealTray === undefined || typeof v[5].mealTray === 'boolean') &&
        (v[5].groceryBasket === undefined || typeof v[5].groceryBasket === 'boolean') &&
        (v[5].curling === undefined || typeof v[5].curling === 'boolean') &&
        (v[5].wiping === undefined || typeof v[5].wiping === 'boolean') &&
        (v[5].forklift === undefined || (['forklift1','forklift2'].includes(v[5].forklift) &&
          Number.isInteger(v[5].forkCount) && v[5].forkCount >= 0 && v[5].forkCount <= 256 &&
          (v[5].forkItem === undefined || ['freight','parcel'].includes(v[5].forkItem)))) &&
        (v[5].heldItem === undefined || id(v[5].heldItem)) &&
        num(v[5].phase) &&
        num(v[5].stride),
    ) &&
    Array.isArray(scene.bubbles) &&
    scene.bubbles.length <= 1500 &&
    scene.bubbles.every(
      (v) =>
        Array.isArray(v) &&
        v.length === 7 &&
        v.slice(0, 3).every(num) &&
        id(v[3]) &&
        num(v[4]) &&
        typeof v[5] === 'boolean' &&
        num(v[6]),
    ) &&
    Array.isArray(scene.cars) &&
    scene.cars.length <= 256 &&
    scene.cars.every(
      (v) =>
        v &&
        ['car', 'truck', 'van', 'scooter'].includes(v.kind) &&
        (v.pickup === undefined || (v.kind === 'van' && typeof v.pickup === 'boolean')) &&
        (v.cargo === undefined || (v.pickup && Array.isArray(v.cargo) && v.cargo.length <= 2 && v.cargo.every(k => ['chair','sidetable','sofa'].includes(k)))) &&
        (v.loading === undefined || (v.pickup && v.loading && ['chair','sidetable','sofa'].includes(v.loading.kind) && num(v.loading.progress) && v.loading.progress >= 0 && v.loading.progress <= 1)) &&
        (v.pump === undefined || (v.kind === 'car' && v.pump && ['pump1', 'pump2', 'pump3'].includes(v.pump.id) &&
          (v.pump.dispensing === undefined || ['fuel', 'oil'].includes(v.pump.dispensing)) &&
          Number.isInteger(v.pump.units) && v.pump.units >= 0 && v.pump.units <= 9)) &&
        (v.wash === undefined || (v.kind === 'car' && v.wash && ['bay1', 'bay2'].includes(v.wash.bay) &&
          ['hold', 'soap', 'wax', 'rinse'].includes(v.wash.phase))) &&
        (v.indicator === undefined || typeof v.indicator === 'boolean') &&
        (v.brakes === undefined || (num(v.brakes) && v.brakes >= 0 && v.brakes <= 1)) &&
        ['id', 'x', 'z', 'rot', 'color'].every((k) => num(v[k])),
    )
  );
}
/** What somebody may be driving besides their own car. */
const CAR_KINDS = new Set(['taxi', 'pickup', 'van', 'truck', 'flatbed', 'bus', 'scooter', 'engine', 'ambulance', 'patrol', 'saloon', 'bubble', 'estate', 'coupe', 'offroad', 'limousine', 'camper', 'buggy']);
/**
 * What a player is driving, riding or sitting on in the new city, rebuilt field by field
 * so nothing unexpected reaches another browser. Undefined when the message is malformed.
 */
export function valleyState(state) {
  if (!object(state)) return undefined;
  const clean = {};
  if (state.cars !== undefined) {
    if (!Array.isArray(state.cars) || state.cars.length > 4) return undefined;
    clean.cars = [];
    for (const c of state.cars) {
      if (!object(c) || !Number.isSafeInteger(c.paint) || c.paint < 0 || c.paint > 0xffffff || !['x', 'y', 'z', 'rot'].every((k) => num(c[k]) && Math.abs(c[k]) < 2000)) return undefined;
      clean.cars.push({ paint: c.paint, x: c.x, y: c.y, z: c.z, rot: c.rot, driving: c.driving === true,
        ...(CAR_KINDS.has(c.kind) && { kind: c.kind }), ...((c.door === 1 || c.door === -1) && { door: c.door }) });
    }
  }
  for (const key of ['aboard', 'rest', 'place']) {
    if (state[key] === undefined) continue;
    if (!id(state[key])) return undefined;
    clean[key] = state[key];
  }
  if (state.driver !== undefined) {
    if (!Number.isSafeInteger(state.driver) || state.driver < 1) return undefined;
    clean.driver = state.driver;
  }
  return clean;
}
