import * as THREE from 'three';
import type { Look } from './characters';

// What goes on inside each person. Whoever draws the crowd only says where people are and what they do;
// this remembers, for every one of them, how they feel, where they look, when they last blinked, and how
// they hold themselves, and moves from one state to the next at the speed a body does. Nothing here
// touches the rules of the game: it only decides how somebody looks while the game happens to them.

export type Feeling = 'calm' | 'happiness' | 'sadness' | 'anger' | 'fear' | 'surprise' | 'confusion' | 'curiosity' | 'excitement' | 'nervousness'
  | 'confidence' | 'disappointment' | 'embarrassment' | 'frustration' | 'pain' | 'exhaustion' | 'boredom' | 'relaxation' | 'suspicion' | 'concentration';

// smile, jaw, brow up, brow inner (- frowns), lid (- wide open), pucker | slump (- stands tall), shrug, breath, head down, head tilt, restless eyes, fists, pace
const SHAPES: Record<Feeling, number[]> = {
  calm: [.14, 0, .04, 0, 0, 0, 0, 0, 1, 0, 0, .5, .34, 1],
  happiness: [.95, .16, .36, .06, .06, -.3, -.35, 0, 1.15, -.04, .05, .5, .3, 1.06],
  sadness: [-.75, 0, .02, 1, .26, .05, .9, .05, .8, .24, .06, .3, .4, .76],
  anger: [-.5, .03, -.6, -1, .12, .12, -.1, .35, 1.5, .07, 0, .2, .95, 1.14],
  fear: [-.8, .36, .8, .95, -.75, .05, .35, .9, 1.9, -.05, 0, .9, .7, 1.1],
  surprise: [.05, .66, 1, .15, -1, .4, -.25, .5, 1.4, -.08, 0, .1, .12, 1],
  confusion: [-.18, .04, .35, -.4, .12, .12, .05, .2, 1, 0, .2, .7, .3, .9],
  curiosity: [.18, .06, .55, .1, -.22, 0, -.1, 0, 1.05, .05, .13, .4, .3, .95],
  excitement: [1, .38, .75, .1, -.35, -.3, -.5, .2, 1.7, -.06, 0, .7, .5, 1.12],
  nervousness: [-.18, .04, .25, .65, -.1, .18, .35, .5, 1.6, .07, 0, 1, .62, 1.05],
  confidence: [.42, 0, .08, -.18, .05, 0, -.75, -.1, .95, -.05, 0, .25, .3, 1.05],
  disappointment: [-.5, 0, -.1, .6, .3, 0, .65, 0, .85, .2, .05, .3, .35, .85],
  embarrassment: [.3, 0, .3, .65, .22, .1, .45, .4, 1.2, .24, .12, .8, .5, .9],
  frustration: [-.45, .02, -.35, -.65, .28, .4, .1, .3, 1.35, .1, 0, .4, .8, 1.05],
  pain: [-.6, .34, -.35, -.25, .72, -.4, .6, .6, 1.6, .14, .06, .1, .85, .7],
  exhaustion: [-.12, .36, .1, .5, .42, 0, .85, -.1, 2.1, .18, 0, .2, .3, .8],
  boredom: [-.2, 0, -.1, .1, .42, .06, .5, -.1, .8, .08, .16, .6, .3, .9],
  relaxation: [.42, 0, .04, .12, .10, 0, .1, -.1, .8, -.02, .05, .35, .26, .94],
  suspicion: [-.2, 0, -.25, -.6, .38, .12, 0, .1, 1, .05, .1, .15, .45, .92],
  concentration: [-.04, 0, -.2, -.38, .15, .16, .15, 0, .95, .13, 0, .15, .36, .97],
};
export const FEELINGS = Object.keys(SHAPES) as Feeling[];
const N = 14;

/** What the world is doing to everybody at once: set once a frame by whoever runs the scene. */
export const senses = {
  /** Towards the sun, and how much of it falls on people (0 in rooms, at night and under cloud). */
  sun: new THREE.Vector3(0, 1, 0), glare: 0, wind: 0, rain: 0, cold: 0, dark: 0,
  /** The player: who they are and where, so that people can meet their eyes. */
  me: null as Look | null, at: new THREE.Vector3(),
  /** A fixed time and step, for pictures. */
  clock: undefined as number | undefined,
};
interface Alarm { x: number; z: number; strength: number; t: number }
const alarms: Alarm[] = [];
/** Something loud or sudden: a horn, a crash, a door. Those near enough start, and look. */
export function alarm(x: number, z: number, strength = 1) { alarms.push({ x, z, strength, t: now }); if (alarms.length > 6) alarms.shift(); }

/** Little things people do with their hands while they stand about. */
export const HABITS = ['none', 'chin', 'hip', 'neck', 'clasp', 'stretch', 'cuff', 'note'] as const;
export type Habit = typeof HABITS[number];

export interface Mind {
  seed: number; seen: number; x: number; z: number; ry: number; speed: number; push: number; turning: number; /** The same, without the ease of a lean: what the feet go by. */ bend: number; /** How far they go to the side of where they face, for every metre ahead. */ slant: number;
  v: Float32Array; feel: Feeling; force: number; until: number; next: number;
  gaze: number; gazeDown: number; toYaw: number; toDown: number; headYaw: number; headDown: number; look: number; whom: number;
  blink: number; blinks: number; habit: Habit; habitK: number; habitAt: number; habitEnd: number;
  met: number; bored: number; phase: number; shuffle: number; warm: number; tire: number; heard: number; rest: number; talking: number; nod: number;
  /** How far the ground under each foot lies above the ground under the body. */
  left: number; right: number;
  // ---- what the body and the face do this frame ----
  eyeX: number; eyeY: number; lid: number; smile: number; jaw: number; up: number; inner: number; pucker: number;
  slump: number; shrug: number; breath: number; tilt: number; down: number; curl: number; pace: number; yaw: number; stride: number; start: number;
  /** How far they are bent over a table they are wiping. */
  bent: number;
}
const minds = new WeakMap<Look, Mind>();
interface Seen { x: number; y: number; z: number; look: Look; talking: boolean }
let crowd: Seen[] = [], coming: Seen[] = [];
let now = 0, step = 0, frame = 0;

const hash = (n: number) => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); };
const ease = (a: number, b: number, rate: number) => a + (b - a) * (1 - Math.exp(-rate * step));
const clamp = THREE.MathUtils.clamp, turn = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** A new frame. People who were drawn last time are the ones there are to look at. */
export function breathe(dt?: number) {
  // People move by the game's own steps, so what is read from their movement has to be measured by them too:
  // against the wall clock, a picture that comes late looks like a stumble.
  const t = senses.clock ?? (dt === undefined ? performance.now() * .001 : now + dt); step = clamp(t - now, 0, .25); now = t; frame++;
  [crowd, coming] = [coming, crowd]; coming.length = 0;
  while (alarms.length && now - alarms[0].t > 1.5) alarms.shift();
}
export const time = () => now;
export const pace = () => step;
export const picture = () => frame;
/** Whoever is speaking near a spot, for their voice to be heard: how far off, and what sort of voice. */
export function speaker(x: number, z: number, quiet: (look: Look) => boolean) {
  let best: { d: number; pitch: number } | undefined;
  for (const c of crowd) { const d = Math.hypot(c.x - x, c.z - z); if (!c.talking || d > 6.5 || best && d >= best.d || quiet(c.look)) continue; const m = minds.get(c.look); if (m && m.jaw > .12) best = { d, pitch: .5 + m.seed + (c.look.scale < .8 ? 1 : 0) }; }
  return best;
}

function meet(look: Look): Mind {
  const seed = hash(look.skin * .00013 + look.shirt * .00071 + look.hair * .0019 + look.scale * 91.7 + (look.pants + (look.shoes ?? 0)) * .00037 + (look.hairStyle ?? 0));
  const m: Mind = { seed, seen: -9, x: NaN, z: 0, ry: 0, speed: 0, push: 0, turning: 0, bend: 0, slant: 0, v: Float32Array.from(SHAPES.calm), feel: 'calm', force: 0, until: 0, next: now + 2 + seed * 14,
    gaze: 0, gazeDown: 0, toYaw: 0, toDown: 0, headYaw: 0, headDown: 0, look: 0, whom: 0, blink: now + seed * 4, blinks: 0, habit: 'none', habitK: 0, habitAt: now + 3 + seed * 11, habitEnd: 0,
    met: -99, bored: 0, phase: 0, shuffle: 0, warm: 0, tire: 0, heard: -9, rest: 1, left: 0, right: 0, talking: 0, nod: 0,
    eyeX: 0, eyeY: 0, lid: 0, smile: 0, jaw: 0, up: 0, inner: 0, pucker: 0, slump: 0, shrug: 0, breath: 0, tilt: 0, down: 0, curl: .3, pace: 1, yaw: 0, stride: 0, start: 0, bent: 0 };
  return m;
}
/** Give somebody a feeling, from 0 to 1. It comes quickly, holds, and fades by itself. */
export function move(look: Look, feel: Feeling, force = 1, seconds = 3) {
  let m = minds.get(look); if (!m) minds.set(look, m = meet(look));
  if (m.feel !== feel && now < m.until && m.force > force) return;
  m.feel = feel; m.force = force; m.until = now + seconds;
}
export const mindOf = (look: Look) => minds.get(look);

export interface Cue {
  mood?: Feeling; moodK?: number; talk?: number; listen?: boolean; lookAt?: { x: number; y: number; z: number };
  stride: number; run?: number; hop: number; wave?: number; carrying?: boolean; sitting?: boolean; lying?: boolean; phase: number; umbrella?: boolean;
  /** Busy with the thing in front of them. */
  busy?: boolean; /** Hands with nothing to do. */ idle: boolean; still?: boolean; /** Too far away for anybody to tell. */ far?: boolean;
}

/** Visemes a small mouth can make: jaw, pucker, corners. */
const SOUNDS = [[.62, 0, .05], [.36, -.2, .22], [.16, -.3, .30], [.42, .8, -.1], [.22, 1, -.1], [0, .1, 0], [.12, 0, .1], [.30, .1, 0]];

/** Bring a foot to the height of the ground beneath it, without a jump at a kerb. */
export function settleFoot(m: Mind, side: number, to: number) { const k = side < 0 ? 'left' : 'right'; return m[k] = ease(m[k], clamp(to, -.17, .17), 20); }

export function feel(look: Look, x: number, y: number, z: number, ry: number, cue: Cue): Mind {
  let m = minds.get(look); if (!m) minds.set(look, m = meet(look));
  // Two people cut from the same card in one frame share a mind; only the first one moves it on.
  if (m.seen === frame) return m;
  if (cue.far && m.seen === frame - 1 && (frame + Math.floor(m.seed * 97)) % 3) { m.seen = frame; m.x = x; m.z = z; m.ry = ry; m.stride = cue.stride; coming.push({ x, y: y + 1.35 * look.scale, z, look, talking: !!cue.talk }); return m; }
  const fresh = frame - m.seen > 30 || Number.isNaN(m.x) || Math.hypot(x - m.x, z - m.z) > 3; m.seen = frame;
  coming.push({ x, y: y + 1.35 * look.scale, z, look, talking: !!cue.talk });
  if (cue.still) { m.v.set(SHAPES.calm); m.eyeX = .05; m.eyeY = 0; m.lid = 0; m.smile = .4; m.jaw = m.up = m.inner = m.pucker = m.slump = m.shrug = m.breath = m.tilt = m.down = m.yaw = m.push = m.turning = m.bend = m.slant = m.shuffle = m.habitK = 0; m.pace = m.rest = 1; m.curl = .34; m.stride = cue.stride; return m; }
  const s = m.seed, tick = Math.max(step, .001), going = cue.stride;
  // ---- the body's own momentum ----
  if (fresh) { m.x = x; m.z = z; m.ry = ry; m.speed = m.push = m.turning = m.bend = m.slant = 0; m.stride = going; m.headYaw = m.headDown = m.gaze = 0; }
  if (step > 0) {
    const v = Math.min(9, Math.hypot(x - m.x, z - m.z) / tick), was = m.speed; m.speed = ease(m.speed, v, 9);
    m.push = ease(m.push, clamp((m.speed - was) / tick * .16, -1, 1), 7);
    const bend = clamp(turn(ry - m.ry) / tick, -6, 6); m.turning = ease(m.turning, bend, 8); m.bend += clamp(ease(m.bend, bend, 26) - m.bend, -16 * tick, 16 * tick); // A foot is never thrown across by a sudden turn.
    const dx = x - m.x, dz = z - m.z, s = Math.sin(ry), c = Math.cos(ry), on = (dx * s + dz * c) / tick, off = (dx * c - dz * s) / tick;
    m.slant += clamp(ease(m.slant, v > .3 && v < 8 ? clamp(off / Math.max(.5, on), -.9, .9) : 0, 22) - m.slant, -3 * tick, 3 * tick);
    m.x = x; m.z = z; m.ry = ry;
    // Legs do not start or stop within one picture, whatever the one who moves them says.
    m.stride += clamp(going - m.stride, -7 * step, 7 * step);
    // Turning on the spot is done with the feet.
    const shuffle = going < .1 && !cue.sitting ? clamp((Math.abs(m.turning) - .5) * .22, 0, .42) : 0;
    m.shuffle = ease(m.shuffle, shuffle, shuffle > m.shuffle ? 14 : 6); 
    // The shuffle runs ahead of the walk; afterwards the feet find the walk's rhythm again.
    if (m.shuffle > .02) m.phase += step * (4 + 5 * m.shuffle); else m.phase = ease(turn(m.phase), 0, 6);
    const effort = going * (cue.run ?? 0); m.tire = clamp(m.tire + step * (effort > .5 ? 1 / 16 : -1 / 9), 0, 1);
  }
  const mine = look === senses.me, near = mine ? 99 : Math.hypot(senses.at.x - x, senses.at.z - z);
  // ---- a noise ----
  for (const a of alarms) {
    if (a.t <= m.heard || now - a.t > .5) continue; const d = Math.hypot(a.x - x, a.z - z), k = a.strength * (1 - d / 16); m.heard = a.t; if (k < .15 || mine && d < 2.5) continue;
    move(look, k > .75 && s > .35 ? 'fear' : 'surprise', Math.min(1, .5 + k), 1.1 + s); m.next = now + 1.2 + s;
    m.toYaw = turn(Math.atan2(a.x - x, a.z - z) - ry); m.toDown = 0; m.look = now + 1.2 + s; m.whom = 1;
  }
  // ---- what is felt ----
  const startled = (m.feel === 'surprise' || m.feel === 'fear') && now < m.until;
  if (cue.mood && !startled) { m.feel = cue.mood; m.force = cue.moodK ?? 1; m.until = now + .4; }
  else if (cue.hop > .15) move(look, 'excitement', .9, 1.4);
  else if (cue.wave && now > m.until - .5) move(look, 'happiness', .85, 1.6);
  else if (now > m.next && now > m.until) {
    // Moods come and go through the day, according to the person and the weather.
    const r = hash(now * 7.7 + s * 311), kind: [Feeling, number] = m.tire > .55 ? ['exhaustion', m.tire] : senses.rain > .3 && !cue.umbrella ? ['frustration', .5] : m.heard > now - 6 && m.heard > 0 && r < .7 ? ['suspicion', .55]
      : senses.dark > .7 && r < .3 ? ['boredom', .5] : r < .16 ? ['curiosity', .7] : r < .30 + s * .2 ? ['happiness', .45 + s * .35] : r < .55 ? ['relaxation', .7] : r < .66 ? ['concentration', .55] : r < .74 ? ['confidence', .7] : r < .80 ? ['boredom', .5] : r < .85 ? ['confusion', .4] : ['calm', 1];
    m.feel = kind[0]; m.force = kind[1]; m.until = now + 3 + r * 6; m.next = m.until + 2 + hash(now + s) * 12;
  }
  if (!cue.mood && m.tire > .5 && m.feel !== 'surprise') { m.feel = 'exhaustion'; m.force = (m.tire - .4) * 1.5; m.until = now + .5; }
  const want = SHAPES[m.feel], calm = SHAPES.calm, k = now < m.until ? m.force : 0, sudden = m.feel === 'surprise' || m.feel === 'fear' ? 16 : 5;
  for (let i = 0; i < N; i++) { const to = calm[i] + (want[i] - calm[i]) * k, rate = i < 6 ? (k > 0 ? sudden : 1.7) : k > 0 ? sudden * .5 : 1.1; m.v[i] = fresh || senses.clock !== undefined && step === 0 ? to : ease(m.v[i], to, rate); }
  const v = m.v;
  // ---- where they look: the eyes jump, then the head follows ----
  const talkative = (cue.talk ?? 0) > .05;
  const aim = (px: number, py: number, pz: number) => { const d = Math.max(.4, Math.hypot(px - x, pz - z)); m.toYaw = turn(Math.atan2(px - x, pz - z) - ry); m.toDown = clamp(-(py - y - 1.35 * look.scale) / d, -.6, .8); };
  let held = false;
  if (cue.lookAt) {
    // Even a good listener looks away for a moment.
    held = Math.sin(now * .9 + s * 40) + Math.sin(now * .37 + s * 9) > -1.25; if (held) aim(cue.lookAt.x, cue.lookAt.y, cue.lookAt.z); }
  if (!held && now > m.look) {
    const r = hash(now * 3.1 + s * 57), restless = v[11]; m.whom = 0; m.look = now + (.35 + 2.6 * r * r) * (1.35 - restless * .7);
    const side = hash(now * 5.7 + s * 23) - .5;
    if (near < 5.5 && near > .5 && r < (now - m.met > 25 ? .85 : .34) && Math.abs(turn(Math.atan2(senses.at.x - x, senses.at.z - z) - ry)) < 1.25) { m.whom = 2; if (now - m.met > 25 && k < .3 && near < 4) move(look, s > .3 ? 'happiness' : 'curiosity', .5, 2.4); m.met = now; m.look += .6; }
    else {
      const one = crowd.length > 1 && r < .55 ? crowd[Math.floor(hash(now * 9.1 + s) * crowd.length)] : undefined;
      if (one && one.look !== look && Math.hypot(one.x - x, one.z - z) < 7 && Math.abs(turn(Math.atan2(one.x - x, one.z - z) - ry)) < 1.1) { m.whom = 3; aim(one.x, one.y, one.z); m.nod = one.talking ? 1 : 0; }
      else { m.toYaw = side * (going > .3 ? .5 : 1.5) * (.45 + restless * .75); m.toDown = (hash(now + s * 71) - .42) * (going > .3 ? .16 : .34); }
    }
  }
  if (m.whom === 2) { if (near > 8) m.look = 0; aim(senses.at.x, senses.at.y, senses.at.z); }
  const eyes = m.feel === 'embarrassment' && k > .2 ? .34 : 0, over = Math.abs(m.toYaw) > 1.5 ? 0 : 1;
  m.gaze = ease(m.gaze, m.toYaw * over, 34); m.gazeDown = ease(m.gazeDown, m.toDown * over + eyes, 34);
  const reach = Math.max(0, Math.abs(m.gaze) - .12) * Math.sign(m.gaze) * .82;
  m.headYaw = ease(m.headYaw, clamp(reach + (going > .1 ? clamp(m.turning * .12, -.4, .4) : 0), -1.05, 1.05), 4.6 + 3 * s); m.headDown = ease(m.headDown, clamp(m.gazeDown * .62, -.35, .5), 4.6);
  const jitter = .035 * Math.sin(now * 3.3 + s * 90) * Math.sin(now * 7.9 + s * 31);
  m.eyeX = clamp((m.gaze - m.headYaw) / .42 + jitter, -1, 1); m.eyeY = clamp(-(m.gazeDown - m.headDown) / .36 + jitter * .6, -1, 1);
  m.yaw = m.headYaw;
  // ---- lids ----
  if (now > m.blink + .24) { const r = hash(now * 11.3 + s * 3); m.blink = now + (r < .12 ? .06 : (1.1 + 4.6 * r) * (m.feel === 'nervousness' && k > .3 ? .45 : 1)); }
  const b = now - m.blink, shut = b < 0 ? 0 : b < .065 ? b / .065 : b < .10 ? 1 : Math.max(0, 1 - (b - .10) / .13);
  const facing = senses.glare * Math.max(0, Math.sin(ry + m.headYaw) * senses.sun.x + Math.cos(ry + m.headYaw) * senses.sun.z);
  const squint = Math.max(facing * (senses.sun.y < .75 ? .13 : .05), senses.rain * (cue.umbrella ? 0 : .12), senses.wind * .05);
  const open = clamp(v[4] + squint + Math.max(0, m.eyeY < 0 ? -m.eyeY * .22 : 0), -1, .8);
  m.lid = cue.lying ? 1 : open + (1 - open) * shut;
  // ---- speech: a sound, a pause, a breath, and hands that go with it ----
  let jaw = v[1], pucker = v[5], smile = v[0];
  const volume = cue.talk ?? 0; m.talking = ease(m.talking, volume, 10);
  if (m.talking > .02) {
    const beat = now * 7.4 + s * 60, phrase = Math.sin(now * .85 + s * 50) + .55 * Math.sin(now * 2.3 + s * 17) > -.72 ? 1 : 0, i = Math.floor(beat), f = beat - i, w = f * f * (3 - 2 * f);
    const a = SOUNDS[Math.floor(hash(i + s * 97) * 8)], c = SOUNDS[Math.floor(hash(i + 1 + s * 97) * 8)], mix = (j: number) => (a[j] + (c[j] - a[j]) * w) * phrase * m!.talking;
    jaw += mix(0) * .72; pucker += mix(1) * .8; smile += mix(2);
    m.toDown += .05 * phrase * Math.sin(now * 5.1 + s * 7) * step;
  }
  const lively = .06 * Math.sin(now * .53 + s * 20) + .05 * Math.sin(now * 1.31 + s * 44);
  m.jaw = clamp(jaw, 0, 1); m.pucker = clamp(pucker, -1, 1); m.smile = clamp(smile + lively, -1, 1.1);
  m.up = clamp(v[2] + lively * .8 + (talkative ? .22 * Math.max(0, Math.sin(now * 2.1 + s * 33)) : 0), -1, 1); m.inner = clamp(v[3] - squint * .75, -1, 1);
  // ---- posture ----
  const cold = senses.cold * (1 - .7 * going), listening = cue.listen || m.nod > 0 && m.whom === 3;
  m.slump = clamp(v[6] + cold * .35 + senses.rain * (cue.umbrella ? .1 : .4) + m.tire * .3, -1, 1.2); m.shrug = clamp(v[7] + cold * .45 + senses.rain * (cue.umbrella ? 0 : .3), -.3, 1.2);
  const pulse = (.85 + .15 * s) * (v[8] + m.tire * 1.3); m.warm += step * pulse * 1.75; m.breath = Math.sin(m.warm + s * 6) * (.7 + .5 * (v[8] - 1) + m.tire * 1.1);
  m.down = v[9] + m.headDown + (listening ? .07 * Math.max(0, Math.sin(now * 5.2 + s * 9)) * (Math.sin(now * .8 + s * 21) > .2 ? 1 : 0) : 0) + (talkative ? .035 * Math.sin(now * 3.7 + s * 12) : 0);
  m.tilt = v[10] * (s > .5 ? 1 : -1) + .035 * Math.sin(now * .41 + s * 30) + (listening ? .06 : 0); m.curl = v[12] + .10 * Math.sin(now * .7 + s * 13) + cold * .3; m.rest = Math.tanh(3.2 * Math.sin(now * (.16 + .09 * s) + s * 25)); m.pace = v[13] * (.86 + .28 * hash(s * 7));
  // ---- hands with nothing to do ----
  if (!cue.idle || m.talking > .3 || cue.busy) { if (m.habitEnd > now) m.habitEnd = now; if (!cue.idle) m.habitAt = Math.max(m.habitAt, now + 2.5 + s * 4); }
  else if (now > m.habitAt) {
    const r = hash(now * 1.7 + s * 5), pick: Habit = mine ? (r < .5 ? 'note' : r < .75 ? 'neck' : 'stretch') : m.feel === 'confusion' || m.feel === 'concentration' || m.feel === 'curiosity' ? 'chin' : senses.cold > .3 ? 'clasp' : m.feel === 'confidence' ? 'hip'
      : (['chin', 'hip', 'neck', 'clasp', 'clasp', 'stretch', 'cuff', 'hip'] as Habit[])[Math.floor(r * 8)];
    m.habit = pick; const long = pick === 'stretch' ? 2.4 : pick === 'neck' ? 2.2 : pick === 'cuff' ? 2 : 4 + r * 5; m.habitEnd = now + long; m.habitAt = m.habitEnd + 4 + r * 13;
  }
  m.habitK = ease(m.habitK, now < m.habitEnd ? 1 : 0, now < m.habitEnd ? 3.4 : 4.5);
  return m;
}
