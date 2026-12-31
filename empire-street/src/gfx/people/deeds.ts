// What people do with their hands. Every deed says where each hand is, how it is turned, how its fingers close and what
// lies in it, moment by moment. Nothing here knows about bones: the rig brings the arm to wherever a deed wants the hand.
import * as THREE from 'three';
import type { PropName } from './props';
import { pinch, pinched, round, type Grip } from './rig';

type V = [number, number, number];
type P = readonly [number, number, number];

/**
 * One hand at one moment, for a person of scale 1 and as if it were the hand on the +x side. `at` is the middle of the closed
 * hand, measured from the hips; `along` is where its fingers point before they bend, `thumb` where its thumb side looks.
 * `tip` is a place on what it holds, seen from the hand: it is what touches the face, and with `aimed` also what goes to `at`.
 */
export interface Act { at: V; along: V; thumb: V; elbow: V; tip: V; face: V; near: number; aimed: boolean; fist: Grip | number }
export const act: Act = { at: [0, 0, 0], along: [0, 0, 1], thumb: [0, 1, 0], elbow: [.6, -1, -.3], tip: [0, 0, 0], face: [0, 0, 0], near: 0, aimed: false, fist: 0 };

/** Something in a hand, in each, between the two, through both like a shaft (ahead is from the other hand to this one), or on the body; for a person who does it with the hand on the -x side, and with the other. */
export interface Held { part: PropName; on: 'main' | 'other' | 'both' | 'mid' | 'shaft' | 'body'; fix: readonly [THREE.Matrix4, THREE.Matrix4]; upright?: boolean; show?(t: number): boolean; move?(m: THREE.Matrix4, t: number, main: number): void }
export interface Deed {
  /** Where a thing it brings along sits in the hand: out of the back, against the fingers, toward the thumb (metres, scale 1). */
  holds?(k: number): readonly [number, number, number];
  /** Both hands are busy. Otherwise the other one hangs, swings or rests as it likes. */
  both?: boolean;
  /** The hand that does the main thing, where that is not a person's own choice. */
  main?: -1 | 1;
  /** `at` is measured from the feet instead of the hips. */
  ground?: boolean;
  hand(h: Act, other: boolean, t: number, k: number): void;
  /** Where its work lies when nobody says otherwise: a counter, a bar, a canvas. A pose that knows better moves everything there. */
  spot?: V;
  lean?(t: number, k: number): number; nod?(t: number, k: number): number; turn?(t: number): number; jaw?(t: number): number;
  /** How far the eyes look down at what the hands do. */
  gaze?: number;
  props?: Held[];
}

// ---------------------------------------------------------------------------------------------------------- small tools
const TAU = Math.PI * 2;
const cycle = (t: number, period: number) => t / period - Math.floor(t / period), which = (t: number, period: number, n: number) => (Math.floor(t / period) % n + n) % n;
const ease = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Rises from 0 to 1 between a and b, and goes back between c and d. */
const up = (u: number, a: number, b: number, c: number, d: number) => ease(a, b, u) - ease(c, d, u);
interface Spot { at: P; along: P; thumb: P; elbow: P }
const S = (at: P, along: P, thumb: P, elbow: P = [.6, -1, -.3]): Spot => ({ at, along, thumb, elbow });
function lay(h: Act, s: Spot, fist: Grip | number) { for (let i = 0; i < 3; i++) { h.at[i] = s.at[i]; h.along[i] = s.along[i]; h.thumb[i] = s.thumb[i]; h.elbow[i] = s.elbow[i]; h.tip[i] = 0; } h.near = 0; h.aimed = false; h.fist = fist; }
function toward(h: Act, s: Spot, k: number) { for (let i = 0; i < 3; i++) { h.at[i] += (s.at[i] - h.at[i]) * k; h.along[i] += (s.along[i] - h.along[i]) * k; h.thumb[i] += (s.thumb[i] - h.thumb[i]) * k; h.elbow[i] += (s.elbow[i] - h.elbow[i]) * k; } }
/** On the way to the face: `s.at` is a place on the head, and `tip` is what arrives there. */
function lips(h: Act, s: Spot, k: number, tip: P) { for (let i = 0; i < 3; i++) { h.along[i] += (s.along[i] - h.along[i]) * k; h.thumb[i] += (s.thumb[i] - h.thumb[i]) * k; h.elbow[i] += (s.elbow[i] - h.elbow[i]) * k; h.face[i] = s.at[i]; h.tip[i] = tip[i]; } h.near = k; }
function aim(h: Act, x: number, y: number, z: number, tip: P) { h.at[0] = x; h.at[1] = y; h.at[2] = z; for (let i = 0; i < 3; i++) h.tip[i] = tip[i]; h.aimed = true; }
function move(h: Act, x: number, y: number, z: number) { h.at[0] += x; h.at[1] += y; h.at[2] += z; }
/** A hanging hand carried forward with the whole arm, by an angle. */
function swung(h: Act, a: number) { const c = Math.cos(a), n = Math.sin(a); for (const v of [h.along, h.thumb]) { const y = v[1], z = v[2]; v[1] = y * c + z * n; v[2] = z * c - y * n; } }
/** Turns the hand about the direction of its fingers, the thumb going up and over. */
function roll(h: Act, a: number) { const [x, y, z] = h.along, l = Math.hypot(x, y, z) || 1, ax = x / l, ay = y / l, az = z / l, [p, q, r] = h.thumb, c = Math.cos(a), s = Math.sin(a), d = (ax * p + ay * q + az * r) * (1 - c); h.thumb[0] = p * c + (ay * r - az * q) * s + ax * d; h.thumb[1] = q * c + (az * p - ax * r) * s + ay * d; h.thumb[2] = r * c + (ax * q - ay * p) * s + az * d; }
/** A closed hand on a bar that runs along `dir`, its fingers coming from the side of `over`. The bar may lie aslant in the hand by `skew`. */
function bar(h: Act, dir: P, over: P, skew = 0) { const l = Math.hypot(...dir), d = dir.map(q => q / l), k = over[0] * d[0] + over[1] * d[1] + over[2] * d[2], o = over.map((q, i) => q - d[i] * k), m = Math.hypot(...o as V) || 1, c = Math.cos(skew), s = Math.sin(skew); for (let i = 0; i < 3; i++) { h.thumb[i] = c * d[i] + s * o[i] / m; h.along[i] = s * d[i] - c * o[i] / m; } }

type Pair = readonly [THREE.Matrix4, THREE.Matrix4];
const PALM = .0171, ax = new THREE.Vector3(), ay = new THREE.Vector3(), az = new THREE.Vector3();
/** Where the x and y directions of a thing point, and where its middle goes; and the same seen in a mirror. */
function fix(X: P, Y: P, at: P): Pair { ax.set(...X).normalize(); az.crossVectors(ax, ay.set(...Y)).normalize(); ay.crossVectors(az, ax); const m = new THREE.Matrix4().makeBasis(ax, ay, az).setPosition(...at), n = m.clone(), e = n.elements; for (const i of [1, 2, 4, 8, 12]) e[i] *= -1; return [n, m]; }
/** Standing in the hand like a cup, `r` thick from its middle. */
const stand = (r: number, z = 0, y = 0) => fix([1, 0, 0], [0, 0, 1], [PALM - r, y, z]);
/** A handle across the palm, its working end on the side of the thumb. */
const tool = (r: number, z = 0, skew = 0) => fix([1, 0, 0], [0, Math.cos(skew), Math.sin(skew)], [PALM - r, 0, z]);
/** Lying flat against the palm and the fingers, its face away from them, its top toward the thumb. */
const flat = (half: number, y = 0, z = 0) => fix([0, -1, 0], [0, 0, 1], [PALM - half, y, z]);
/** In line with the fingers, like a knife under the first finger. */
const point = (r: number, y = 0, z = 0) => fix([0, 0, -1], [1, 0, 0], [PALM - r, y, z]);
/** Between finger and thumb, lying on the hand behind them, like a pen; `z` is the place on it that is held. */
function pen(a: number, b: number, gap: number, z: number): Pair { const p = pinched(a, b, gap), d = az.set(p[0] - .034, p[1] - .002, p[2] - .044).normalize().clone(), x = new THREE.Vector3(1, 0, 0).cross(d).normalize(), y = d.clone().cross(x); return fix([x.x, x.y, x.z], [y.x, y.y, y.z], [p[0] - d.x * z, p[1] - d.y * z, p[2] - d.z * z]); }
/** A place on a thing, seen from the hand that holds it. */
const tipOf = (f: Pair, x: number, y: number, z: number): P => { const o = new THREE.Vector3(x, y, z).applyMatrix4(f[1]); return [o.x, o.y, o.z]; };
const held = (on: Held['on'], part: PropName, fixed: Pair, more: Partial<Held> = {}): Held => ({ on, part, fix: fixed, ...more });
/** The same for right-handed and left-handed people. */
const same = (X: P, Y: P, at: P): Pair => { const m = fix(X, Y, at)[1]; return [m, m]; };

// ---------------------------------------------------------------------------------------------------------------- hands
const FLAT: Grip = [.05, .09, .04, .08, .07, .10, 97, -14, 47], OPEN: Grip = [-.02, .07, -.04, .06, .02, .09, 86, -10, 66], REST: Grip = [.26, .40, .20, .32, .32, .46, 92, -30, 44], POINT: Grip = [1.15, 1.35, .10, .14, 1.30, 1.45, 84, -42, 20], CUPPED: Grip = [.46, .52, .40, .46, .52, .56, 92, -36, 40];
const live = [0, 1].map(() => [0, 0, 0, 0, 0, 0, 0, 0, 0] as [number, number, number, number, number, number, number, number, number]);
/** A grip whose first finger, middle fingers and little finger each move by themselves. */
function busy(slot: number, g: Grip, first: number, middle: number, last: number, thumb = 0): Grip { const o = live[slot]; for (let i = 0; i < 9; i++) o[i] = g[i]; o[0] += middle; o[1] += middle * .6; o[2] += first; o[3] += first * .6; o[4] += last; o[5] += last * .6; o[6] += thumb; return o; }
const mix = (slot: number, a: Grip, b: Grip, k: number): Grip => { const o = live[slot]; for (let i = 0; i < 9; i++) o[i] = a[i] + (b[i] - a[i]) * k; return o; };

const MOUTH: P = [0, -.061, .094];
const cup = stand(.0367), cupLip = tipOf(cup, -.031, .076, 0), CUP = round(30), cupLow = S([.15, .22, .27], [-.55, .12, .83], [.05, 1, -.08]), cupLips = S(MOUTH, [-.80, .16, .42], [-.06, .80, -.58], [.75, -1, .05]);
const slide = (t: number) => up(cycle(t, 6.5), .10, .30, .46, .70), stroke = (t: number) => up(cycle(t, 2.1), .04, .50, .56, .98);
const swallow = (t: number) => up(cycle(t, 8.6), .52, .64, .79, .92), bite = (t: number) => up(cycle(t, 6.4), .42, .56, .68, .84), nibble = (t: number) => up(cycle(t, 4.6), .30, .46, .72, .90);
/** Opens for the bite, then chews. */
const chew = (t: number, period: number, open: number, shut: number) => { const u = cycle(t, period); return .55 * up(u, open - .05, open, open + .05, open + .09) + (u > shut || u < open - .12 ? .16 * Math.max(0, Math.sin(t * 9)) : 0); };

const mug = fix([1, 0, 0], [0, 0, 1], [PALM - .0055 - .064, 0, 0]), mugLip = tipOf(mug, 0, .049, -.038);
const boba = stand(.0362, -.006), straw = tipOf(boba, 0, .168, -.016);
const phone = flat(.0053, .004, .024), callEar = tipOf(phone, 0, .055, .006);
const cone = stand(.0165, .010), coneTop = tipOf(cone, -.020, .098, 0);
const apple = stand(.0385), appleSide = tipOf(apple, -.006, .036, .004);
const slice = fix([0, -1, 0], [-1, 0, 0], [PALM - .007, -.016, -.040]), sliceTip = tipOf(slice, 0, .003, .091);
const croissant = fix([0, 0, 1], [-1, 0, 0], [PALM - .024, 0, .024]), horn = tipOf(croissant, .056, .004, -.012);
const noodleBox = stand(.045, .006), sticks = pen(.55, .72, 6, -.030), sticksTip = tipOf(sticks, 0, 0, .134);
const board = flat(.0035, -.030, .020), biro = pen(.62, .66, 6, .002), nib = tipOf(biro, 0, 0, .044);
const brush = pen(.55, .62, 7, .012), bristles = tipOf(brush, 0, 0, .078), palette = fix([0, 0, -1], [0, -1, 0], [PALM - .010, -.006, -.050]);
const nip: P = [PALM - .030, -.072, .046];
const driver = pen(.55, .62, 7, .012), driverTip = tipOf(driver, 0, 0, .078), donut = fix([0, 0, -1], [0, 1, 0], [PALM - .024, 0, .040]), glaze = tipOf(donut, -.046, 0, 0), popcorn = stand(.041, .008, .010), planer = stand(.0140);
const can = tool(.0085), tongs = point(.009, -.012, .010), jaws = tipOf(tongs, 0, -.004, .245), spatula = point(.010, -.030, .010), blade = tipOf(spatula, 0, .008, .250), pan = tool(.0105, 0, .55);
const spade = tool(.0122, .004, .42), scoop = tipOf(spade, 0, -.004, .240), spanner = tool(.0085, .010, .38), jaw = tipOf(spanner, 0, 0, .118), mallet = tool(.0112, .012, .30), knock = tipOf(mallet, 0, -.054, .215), secateurs = tool(.0125, .008, .20), snip = tipOf(secateurs, 0, -.002, .098), knife = point(.0100, -.020, .010), edge = tipOf(knife, 0, -.022, .150);
const mic = stand(.0148), micTop = tipOf(mic, -.010, .104, 0), weight = tool(.0155), wand = tool(.0150, 0, .62), pitcher = stand(.0060, -.004), stick = tool(.0060, 0, .50), flag = stand(.0090), nozzle = tool(.0150, 0, .30), swab = flat(.022, -.010, 0);
const fingerTip: P = [-.012, -.108, .026], touch = pinched(.62, .62, 8);

// The place where the two hands hold a book, a paper or a camera, seen from between them.
const page = fix([-1, 0, 0], [0, .76, .65], [0, .060, .046]);
const turned = new THREE.Matrix4(), leafAt = (t: number) => ease(.86, .97, cycle(t, 11));

const D = {
  // ------------------------------------------------------------------------------------------------- eating and drinking
  /** A paper cup: closed hand round the sleeve, tipped only at the mouth. */
  // One thing brought along in one hand (`k` = how thick it is there, in metres), on the open palm, or between thumb and finger; and bags by their handles.
  bring: { gaze: .1, hand(h, _, t, k) { lay(h, cupLow, k > .03 ? round(k * 817) : round(k * 817, 60)); }, holds: k => [PALM - k, .002, 0] },
  offer: { gaze: .15, hand(h) { lay(h, S([.135, .205, .315], [-.34, .06, .94], [.92, .22, .30], [.8, -1, -.1]), CUPPED); }, holds: () => [PALM + .006, -.030, .004] },
  show: { gaze: .15, hand(h) { lay(h, S([.150, .215, .300], [-.42, .02, .91], [-.30, .95, -.14], [.8, -1, -.1]), pinch(.50, .52, 4)); }, holds: () => { const q = pinched(.50, .52, 4); return [q[0], q[1] - .055, q[2]]; } },
  bags: { both: true, gaze: 0, hand(h, _, t) { lay(h, S([.262, -.125 + .004 * Math.sin(t * 1.3), .015], [.06, -1, .03], [.02, .03, 1], [1, .1, -.5]), round(10)); }, holds: () => [PALM - .010, 0, 0] },
  bag: { gaze: 0, hand(h, _, t) { lay(h, S([.262, -.125 + .004 * Math.sin(t * 1.3), .015], [.06, -1, .03], [.02, .03, 1], [1, .1, -.5]), round(10)); }, holds: () => [PALM - .010, 0, 0] },
  sip: { gaze: 0, nod: t => -.17 * swallow(t), hand(h, _, t) { lay(h, cupLow, CUP); lips(h, cupLips, swallow(t), cupLip); }, props: [held('main', 'cup', cup)] },
  /** A mug at a table: two fingers through the handle, set down between sips. */
  mug: { nod: t => .10 - .24 * swallow(t), hand(h, _, t) { lay(h, S([.17, .235, .37], [-.30, .02, .95], [.02, 1, -.02]), round(8)); lips(h, S(MOUTH, [-.10, .60, .80], [-.05, .80, -.60], [.8, -.9, .1]), swallow(t), mugLip); }, props: [held('main', 'mug', mug)] },
  /** Milk tea through a wide straw: the cup stays upright and the head comes down to it. */
  boba: { gaze: .3, nod: t => .13 * swallow(t), hand(h, _, t) { lay(h, cupLow, CUP); lips(h, S([0, -.064, .100], [-.80, .10, .50], [-.02, .97, -.24], [.7, -1, 0]), swallow(t), straw); }, props: [held('main', 'boba', boba)] },
  /** Ice cream: thin cone between closed fingers, small licks. */
  cone: { gaze: .3, nod: t => .05 + .05 * nibble(t), jaw: t => .34 * nibble(t), hand(h, _, t) { lay(h, S([.10, .27, .27], [-.62, .16, .76], [.0, 1, -.10]), round(13)); const k = nibble(t); lips(h, S(MOUTH, [-.80, .10, .55], [-.10, .90, -.42], [.75, -1, .05]), k, coneTop); h.face[1] += .010 * Math.sin(t * 5) * k; }, props: [held('main', 'cone', cone)] },
  /** An apple in the whole hand, bitten from the side. */
  apple: { jaw: t => chew(t, 6.4, .55, .72), hand(h, _, t) { lay(h, S([.15, .20, .28], [-.60, .10, .78], [-.10, .98, .05]), round(31)); lips(h, S(MOUTH, [-.72, .56, .40], [.10, .48, -.87], [.8, -1, .1]), bite(t), appleSide); }, props: [held('main', 'apple', apple)] },
  /** Pizza: crust between thumb and fingers, palm up, the point to the mouth. */
  slice: { gaze: .3, jaw: t => chew(t, 6.4, .55, .72), hand(h, _, t) { lay(h, S([.15, .20, .32], [-.86, .08, .46], [.44, .05, .89]), [.42, .42, .36, .40, .50, .50, 97, -40, 22]); lips(h, S([0, -.063, .097], [-.97, .12, -.10], [-.05, -.24, .97], [.8, -1, .35]), bite(t), sliceTip); }, props: [held('main', 'slice', slice)] },
  /** A croissant held by one end. */
  croissant: { jaw: t => chew(t, 6.4, .55, .72), hand(h, _, t) { lay(h, S([.14, .20, .29], [-.62, .12, .77], [-.12, .97, -.10]), round(21)); lips(h, S(MOUTH, [-.78, .18, .55], [-.30, .74, -.60], [.75, -1, .05]), bite(t), horn); }, props: [held('main', 'croissant', croissant)] },
  /** A ring held at one side, thumb on the glaze. */
  donut: { jaw: t => chew(t, 6.4, .55, .72), hand(h, _, t) { lay(h, S([.14, .20, .29], [-.62, .12, .77], [-.12, .97, -.10]), pinch(.52, .50, 26)); lips(h, S(MOUTH, [-.78, .18, .55], [-.30, .74, -.60], [.75, -1, .05]), bite(t), glaze); }, props: [held('main', 'donut', donut)] },
  /** The tub in the crook of one hand, the other going from it to the mouth. */
  popcorn: { both: true, gaze: .1, jaw: t => .30 * up(cycle(t, 4.6), .56, .66, .74, .84), hand(h, other, t) {
    if (other) { lay(h, S([.045, .135, .27], [-.80, -.05, .60], [-.05, 1, .05]), round(34)); return; }
    const k = up(cycle(t, 4.6), .34, .56, .70, .92), dip = up(cycle(t, 4.6), .04, .16, .20, .34); lay(h, S([.015, .275 - .030 * dip, .30], [-.52, -.72, .46], [-.50, .62, .42]), pinch(.72, .80, 9 + 6 * (1 - dip) * (1 - k)));
    lips(h, S(MOUTH, [-.66, .56, .50], [-.20, .30, -.93], [.8, -1, .1]), k, nip);
  }, props: [held('other', 'popcorn', popcorn)] },
  /** A burger needs both hands: palms either side of the bun, fingers over it, thumbs below the rim. */
  burger: { both: true, gaze: .4, nod: t => .16 - .10 * bite(t), jaw: t => chew(t, 6.4, .55, .72), hand(h, _, t) { lay(h, S([.047, .25, .30], [-.12, .40, .91], [-.14, .88, -.44], [.7, -1, -.1]), round(46, 70)); lips(h, S([.029, -.060, .133], [-.16, .44, .88], [-.10, .86, -.48], [.8, -.9, .1]), bite(t), [0, 0, 0]); }, props: [held('mid', 'halfBurger', same([1, 0, 0], [0, 1, 0], [0, -.008, 0]))] },
  /** Noodles: the box in one hand, chopsticks in the other, back and forth. */
  noodles: { both: true, gaze: .7, nod: t => .24 - .10 * nibble(t), jaw: t => .4 * up(cycle(t, 4.6), .40, .46, .60, .70), hand(h, other, t) {
    if (other) { lay(h, S([.035, .25, .27], [-.72, .20, .66], [.02, 1, -.14]), round(36)); return; }
    lay(h, S([0, 0, 0], [-.72, -.35, .60], [.05, .80, .60], [.8, -.8, 0]), pinch(.55, .72, 6)); aim(h, -.010, .315 + .012 * Math.sin(t * 6), .262, sticksTip); lips(h, S([0, -.062, .098], [-.95, .12, .10], [.10, .95, -.25], [.9, -.8, .1]), nibble(t), sticksTip);
  }, props: [held('other', 'noodleBox', noodleBox), held('main', 'chopsticks', sticks)] },

  // ------------------------------------------------------------------------------------------------------ things to read
  /** A traveller's passport: read, a look up at the face, then handed back on the open palm. */
  passport: { gaze: 1, nod: t => .34 - .40 * up(cycle(t, 7), .42, .48, .92, .98), hand(h, _, t) { const u = cycle(t, 7), k = up(u, .60, .70, .84, .95); lay(h, S([.060, .27 + .003 * Math.sin(t * 1.4), .31], [-.86, .28, .44], [.10, .72, .69]), busy(0, [.34, .82, .30, .78, .40, .88, 88, -33, 26], 0, 0, 0, 0)); toward(h, S([.115, .235, .475], [-.34, .10, .93], [.90, .20, .30], [.8, -1, -.2]), k); }, props: [held('main', 'passport', phone)] },
  /** The phone lies on the fingers; only the thumb moves. */
  phone: { gaze: 1, nod: () => .33, hand(h, _, t) { const u = cycle(t, 2.7), k = up(u, .10, .34, .50, .82); lay(h, S([.050, .29, .29], [-.86, .30, .42], [.10, .70, .70]), busy(0, [.34, .82, .30, .78, .40, .88, 84, -33, 26], 0, 0, 0, 0)); live[0][6] = 80 + 17 * k; live[0][8] = 22 + 16 * k; }, props: [held('main', 'phone', phone)] },
  /** On the phone: held at the ear, elbow out, a word now and then. */
  call: { nod: t => .03 + .05 * Math.sin(t * .8), turn: t => .10 * Math.sin(t * .37), jaw: t => Math.max(0, Math.sin(t * .55)) * .38 * Math.abs(Math.sin(t * 6.3)), hand(h) { lay(h, S([.15, .55, .10], [-.10, .72, .62], [0, .66, -.70], [.45, -1, .30]), [.30, .70, .22, .55, .36, .78, 92, -30, 48]); lips(h, S([.090, -.012, -.002], [-.10, .80, .55], [0, .55, -.80], [.45, -1, .30]), 1, callEar); }, props: [held('main', 'phone', phone)] },
  /** A book open in both hands, thumbs on the pages; now and then one hand turns a leaf. */
  book: { both: true, gaze: 1, nod: () => .36, hand(h, other, t) {
    lay(h, S([.118, .235, .285], [-.75, .45, .45], [.30, .78, .20], [.7, -1, -.2]), [.34, .42, .24, .36, .44, .52, 96, -46, 30]); if (other) return;
    const u = cycle(t, 11), k = up(u, .82, .87, .95, 1); if (k > 0) { h.at[0] += (-.17 * ease(.86, .95, u) - .01) * k; h.at[1] += .075 * k; h.at[2] += -.055 * k; h.fist = mix(0, h.fist as Grip, pinch(.55, .5, 2), k); }
  }, props: [held('mid', 'book', page, { show: () => true }), held('mid', 'bookLeaf', page, { show: t => { const k = leafAt(t); return k > .01 && k < .99; }, move: (m, t, main) => { const a = .24 + (Math.PI - .48) * leafAt(t); m.multiply(turned.makeRotationY(main < 0 ? -a : a - Math.PI)); } })] },
  /** A newspaper held open at its edges, thumbs in front. */
  news: { both: true, gaze: 1, nod: () => .24, turn: t => .16 * Math.sin(t * .31), hand(h, _, t) { lay(h, S([.192, .275 + .004 * Math.sin(t * 1.1), .345], [-.50, .52, .69], [.10, .80, -.55], [.8, -.9, -.1]), [.62, .70, .55, .66, .70, .75, 100, -30, 24]); }, props: [held('mid', 'newspaper', same([-1, 0, 0], [0, .90, .43], [0, .050, .030]))] },
  /** Clipboard on the forearm, pen on the paper: a line of writing, a look, the next line. */
  note: { both: true, gaze: .9, nod: t => .30 - .24 * up(cycle(t, 7.5), .70, .76, .90, .97), hand(h, other, t) {
    if (other) { lay(h, S([.050, .20, .28], [-.93, .10, .33], [.18, .55, .80], [.6, -1, -.2]), [.40, .55, .34, .50, .50, .66, 82, -14, 54]); return; }
    const u = cycle(t, 7.5), v = Math.min(1, u / .7), line = Math.floor(v * 3), x = v * 3 - line, off = up(u, .70, .76, .90, .97);
    lay(h, S([0, 0, 0], [-.60, -.34, .72], [-.22, .86, .22], [.9, -.8, -.2]), pinch(.62, .66, 6)); aim(h, .010 - .075 * x + .002 * Math.sin(t * 17), .245 - .010 * line + .002 * Math.sin(t * 23) + .035 * off, .345 - .014 * line, nib);
  }, props: [held('other', 'clipboard', board), held('main', 'pen', biro)] },

  // ------------------------------------------------------------------------------------------------- garden and kitchen
  /** Watering: the can hangs from a closed fist and tips forward, slowly from side to side. */
  water: { gaze: .7, nod: () => .22, lean: () => .07, hand(h, _, t) { const p = .42 + .07 * Math.sin(t * 1.3); lay(h, S([.15 + .10 * Math.sin(t * .8), .14, .35], [0, 0, 0], [0, 0, 0], [.7, -1, -.4]), round(7)); bar(h, [-.10, -Math.sin(p), Math.cos(p)], [0, Math.cos(p), Math.sin(p)]); }, props: [held('main', 'wateringCan', can), held('main', 'waterFall', fix([1, 0, 0], [0, 1, 0], [PALM - .0085, -.075, .291]), { upright: true })] },
  /** Tongs over the grill: press, lift, and over it goes with a turn of the wrist. */
  grill: { spot: [.06, .14, .63], gaze: .8, nod: () => .30, lean: () => .08, hand(h, _, t) { const u = cycle(t, 5.4), i = which(t, 5.4, 3), lift = up(u, .26, .38, .58, .70) + .5 * up(u, .74, .80, .92, 1); lay(h, S([0, 0, 0], [-.16, -.46, .87], [-.70, .58, .41], [.8, -.9, -.2]), [.72, .92, .42, .55, .95, 1.10, 92, -40, 34]); roll(h, -1.5 * up(u, .34, .54, .76, .92)); aim(h, [.03, .15, .09][i], .14 + .075 * lift, [.62, .60, .69][i], jaws); }, props: [held('main', 'tongs', tongs)] },
  /** One hand on the pan, the other stirring with the spatula. */
  cook: { spot: [-.03, .13, .49], both: true, gaze: .8, nod: () => .30, hand(h, other, t) {
    if (other) { const toss = up(cycle(t, 7), .80, .86, .88, .96); lay(h, S([.13, .15 + .05 * toss, .27], [0, 0, 0], [0, 0, 0]), round(9)); bar(h, [-.32, .30 * toss, .95], [0, 1, 0], .55); return; }
    lay(h, S([0, 0, 0], [-.30, -.52, .80], [-.66, .66, .36], [.8, -.9, -.2]), [1.0, 1.1, .30, .32, 1.15, 1.20, 88, -38, 30]); aim(h, -.045 + .045 * Math.sin(t * 2.6), .135 + .10 * up(cycle(t, 7), .76, .82, .90, .97), .49 + .035 * Math.cos(t * 2.6), blade);
  }, props: [held('other', 'pan', pan), held('main', 'spatula', spatula)] },
  /** Round and round in the wok, then a turn of the wrist to toss it. */
  stir: { spot: [.02, .10, .60], gaze: .8, nod: () => .28, lean: () => .08, hand(h, _, t) { const toss = up(cycle(t, 5), .74, .82, .88, .98); lay(h, S([0, 0, 0], [-.18, -.62, .76], [-.72, .52, .40], [.8, -.9, -.2]), [.72, .92, .42, .55, .95, 1.10, 92, -40, 34]); aim(h, .02 + .075 * Math.cos(t * 3.2), .10 + .075 * toss, .60 + .055 * Math.sin(t * 3.2) - .05 * toss, blade); }, props: [held('main', 'spatula', spatula)] },
  /** The long peel: one hand carries it from below, the one behind drives it into the oven and out again. */
  peel: { spot: [.04, .19, .46], both: true, gaze: .5, nod: () => .10, lean: t => .04 + .16 * slide(t), hand(h, other, t) {
    const z = (other ? .42 : .06) + .20 * slide(t), s = other ? -1 : 1; lay(h, S([s * (other ? .055 : .16), other ? .19 : .20, z], [0, 0, 0], [0, 0, 0], [.9, -.8, -.4]), round(12)); bar(h, [s * -.28, -.02, .96], other ? [.55, -.80, 0] : [.60, .80, 0], .12);
  }, props: [held('shaft', 'peel', same([1, 0, 0], [0, 0, 1], [0, 0, -.46]))] },
  /** One hand on the lever, the cone going round under the spout. */
  swirl: { spot: [.10, .42, .50], both: true, gaze: .7, nod: () => .10, hand(h, other, t) {
    const k = up(cycle(t, 7), .10, .20, .66, .76); if (other) { lay(h, S([.035 + .014 * Math.cos(t * 5) * k, .20 - .045 * k * cycle(t, 7), .44 + .014 * Math.sin(t * 5) * k], [-.66, .10, .74], [0, 1, -.06]), round(13)); return; }
    lay(h, S([.10, .42 - .055 * k, .50 - .015 * k], [0, 0, 0], [0, 0, 0], [.8, -.9, -.2]), round(12)); bar(h, [-1, 0, 0], [0, .80, -.60], .1);
  }, props: [held('other', 'cone', cone)] },
  /** Fine work: a slim tool between finger and thumb, the other hand steadying the piece. */
  mend: { spot: [.02, .085, .40], both: true, gaze: .9, nod: () => .34, lean: () => .07, hand(h, other, t) {
    if (other) { lay(h, S([.085, .105, .385], [-.80, -.42, .42], [-.30, .60, .55]), pinch(.70, .74, 14)); return; }
    const u = cycle(t, 3.4), k = up(u, .06, .20, .66, .80); lay(h, S([0, 0, 0], [-.42, -.52, .74], [-.66, .74, .10], [.8, -.9, -.2]), pinch(.55, .62, 7)); roll(h, -.55 * k * Math.sin(t * 6)); aim(h, .02 + .035 * which(t, 3.4, 3) * (1 - k), .085 + .045 * (1 - k), .40, driverTip);
  }, props: [held('main', 'driver', driver)] },
  /** A plane along the board: the back hand pushes, the front hand holds it down. */
  plane: { spot: [.03, .040, .34], both: true, gaze: .7, nod: () => .24, lean: t => .12 + .07 * stroke(t), hand(h, other, t) {
    const z = .20 + .13 * stroke(t), lift = .018 * up(cycle(t, 2.1), .52, .60, .86, .97);
    if (other) { lay(h, S([-.035, .145 + lift, z + .165], [-.42, -.52, .74], [-.88, .10, -.42], [.9, -.6, -.3]), CUPPED); return; }
    lay(h, S([.03, .115 + lift, z], [0, 0, 0], [0, 0, 0], [.8, -.5, -.7]), round(12)); bar(h, [-.06, .96, -.26], [.95, .06, -.10], 0);
  }, props: [held('main', 'plane', planer)] },
  /** Steady hand with the milk, the cup tilted to meet it. */
  froth: { spot: [.05, .06, .36], both: true, gaze: .8, nod: () => .32, hand(h, other, t) {
    const k = up(cycle(t, 6.5), .18, .30, .70, .82); if (other) { lay(h, S([.055, .18, .33], [-.70, .10, .70], [-.10 * k, 1, .10 + .22 * k]), CUP); return; }
    lay(h, S([.105 - .02 * k, .235 + .03 * k + .006 * Math.sin(t * 9) * k, .36], [-.90, -.10 - .4 * k, .28], [-.46 * k, 1, .06], [.9, -.7, -.1]), round(7));
  }, props: [held('other', 'cup', cup), held('main', 'pitcher', pitcher)] },
  /** Knife under the first finger, the other hand's fingers tucked in on the board. */
  chop: { spot: [.02, .085, .42], both: true, gaze: .8, nod: () => .34, hand(h, other, t) {
    if (other) { lay(h, S([.075, .10, .37], [-.72, -.42, .55], [-.45, .55, .30]), [.95, 1.15, .85, 1.05, 1.0, 1.2, 80, -34, 40]); return; }
    lay(h, S([0, 0, 0], [-.55, -.30, .78], [-.50, .72, .10], [.8, -.9, -.2]), [1.0, 1.1, .24, .26, 1.15, 1.20, 88, -38, 30]); aim(h, -.03 + .03 * cycle(t, 3), .085 + .035 * Math.abs(Math.sin(t * 6)), .43, edge);
  }, props: [held('main', 'knife', knife)] },
  /** Both heels of the hands into the dough, folding it over in turn. */
  knead: { spot: [.06, .10, .42], both: true, gaze: .8, lean: t => .10 + .05 * Math.sin(t * 3), nod: () => .30, hand(h, other, t) { const k = Math.sin(t * 3 + (other ? .5 : 0)); lay(h, S([.055, .115 - .012 * k, .39 + .055 * k], [-.18, -.20 - .16 * k, .95], [-.90, .10, -.10]), mix(other ? 1 : 0, FLAT, CUPPED, .5 - .5 * k)); } },
  /** A flat cloth hand: long wipes across the counter. */
  polish: { spot: [.10, .04, .42], gaze: .6, nod: () => .22, lean: () => .06, hand(h, _, t) { lay(h, S([.12 + .13 * Math.cos(t * 3.4), .045, .40 + .05 * Math.sin(t * 3.4)], [-.30, -.10, .95], [-.95, 0, -.30]), FLAT); }, props: [held('main', 'swab', swab)] },
  /** A brush between finger and thumb, a palette on the other hand; every few strokes back for paint. */
  paint: { spot: [.10, .36, .60], both: true, gaze: .2, nod: t => .02 + .30 * up(cycle(t, 9), .70, .75, .86, .92), turn: t => -.10 * up(cycle(t, 9), .70, .75, .86, .92), hand(h, other, t) {
    if (other) { lay(h, S([.155, .185, .285], [-.35, 0, .93], [.93, .10, .30]), [.10, .24, .08, .20, .16, .30, 62, -50, 46]); return; }
    const k = up(cycle(t, 9), .68, .75, .86, .93); lay(h, S([0, 0, 0], [-.25 - .4 * k, .45 - .75 * k, .85 - .2 * k], [-.91 + .5 * k, .02 + .7 * k, -.28 + .3 * k], [.8, -.9, -.1]), pinch(.55, .62, 7));
    aim(h, (.10 + .11 * Math.sin(t * .9)) * (1 - k) - .16 * k, (.36 + .10 * Math.sin(t * .53 + 1) + .025 * Math.sin(t * 5.2)) * (1 - k) + .235 * k, .60 * (1 - k) + .345 * k, bristles);
  }, props: [held('main', 'brush', brush), held('other', 'palette', palette)] },
  /** Digging in sand or soil: push in, lever up, tip out beside. */
  dig: { gaze: .9, nod: () => .26, hand(h, _, t) { const u = cycle(t, 2.5), lift = up(u, .30, .48, .66, .90), side = up(u, .44, .60, .70, .95), p = .95 - 1.05 * ease(.10, .46, u) + 1.05 * ease(.72, .98, u); lay(h, S([0, 0, 0], [0, 0, 0], [0, 0, 0], [.8, -.7, -.3]), round(10)); bar(h, [-.12, -Math.sin(p), Math.cos(p)], [0, Math.cos(p), Math.sin(p)], .42); roll(h, -.9 * side); aim(h, .08 + .13 * side, -.10 + .17 * lift, .42 - .05 * lift, scoop); }, props: [held('main', 'handSpade', spade)] },
  /** Picking and tidying plants with the fingertips of both hands. */
  /** Roses: one hand holds the stem, the other closes the secateurs round it, then on to the next. */
  prune: { spot: [.02, .02, .46], both: true, gaze: .9, nod: () => .26, lean: () => .10, hand(h, other, t) {
    const u = cycle(t, 3.6), x = .02 + .11 * Math.sin(Math.floor(t / 3.6) * 2.4 + ease(0, .22, u)), y = .02 + .035 * Math.sin(Math.floor(t / 3.6) * 1.7);
    if (other) { lay(h, S([0, 0, 0], [-.30, -.60, .74], [-.62, .50, .20], [.8, -.7, -.3]), pinch(.7, .7, 7)); aim(h, x, y + .075 + .05 * up(u, .62, .76, .84, .98), .47, touch); return; }
    lay(h, S([0, 0, 0], [0, 0, 0], [0, 0, 0], [.85, -.6, -.3]), round(17 - 6 * up(u, .34, .46, .50, .62))); bar(h, [-.45, .06, .89], [0, 1, .1], .30); aim(h, x + .004, y, .465, snip);
  }, props: [held('main', 'secateurs', secateurs)] },
  tend: { both: true, gaze: .9, lean: () => .20, nod: () => .28, hand(h, other, t) { const u = cycle(t + (other ? 1.3 : 0), 2.6), k = up(u, .10, .34, .52, .84); lay(h, S([0, 0, 0], [-.30, -.72, .62], [-.62, .30, .50]), mix(other ? 1 : 0, CUPPED, pinch(.62, .62, 8), ease(.22, .40, u))); aim(h, .09 + .05 * Math.sin(t * .5 + (other ? 2 : 0)), .06 - .10 * k, .46 + .04 * Math.sin(t * .37), touch); } },
  /** Hanging washing: both hands at the line, a peg pressed on here and there. */
  hang: { spot: [.17, .925, .31], both: true, nod: () => -.34, hand(h, other, t) { const u = cycle(t + (other ? 1.7 : 0), 3.4), k = up(u, .30, .45, .60, .80); lay(h, S([0, 0, 0], [-.18, .90, .40], [-.78, -.10, -.30], [.9, -.5, .1]), pinch(.50, .62 + .10 * k, 5)); aim(h, .185 - .045 * k, .925 + .016 * k, .31, touch); }, props: [held('mid', 'cloths', same([1, 0, 0], [0, 1, 0], [0, .040, .012]))] },

  // --------------------------------------------------------------------------------------------- long tools and handles
  rake: { both: true, ground: true, gaze: .6, lean: () => .16, nod: () => .20, hand(h, other, t) { longTool(h, other, t, 3.0); }, props: [held('shaft', 'rake', same([1, 0, 0], [0, 0, -1], [0, 0, .80]))] },
  hoe: { both: true, ground: true, gaze: .7, lean: () => .22, nod: () => .22, hand(h, other, t) { longTool(h, other, t, 2.2); }, props: [held('shaft', 'hoe', same([1, 0, 0], [0, 0, -1], [0, 0, .80]))] },
  /** Fists on the rod, one ahead of the other; now and then a slow pull. */
  fish: { both: true, gaze: .1, hand(h, other, t) { const pull = .045 * up(cycle(t, 9), .60, .68, .74, .90), z = other ? .19 : .33; lay(h, S([.004, .055 + .57 * z / .82 + pull, z - pull * .5], [0, 0, 0], [0, 0, 0], [.8, -.9, -.3]), round(12)); bar(h, [-.02, .57, .82], other ? [.55, .60, -.42] : [.62, .55, -.38], .30); }, props: [held('shaft', 'rod', same([1, 0, 0], [0, 1, 0], [0, 0, -.02]))] },
  /** The reel in two fists, overhand; winding, then letting out. */
  kite: { both: true, nod: () => -.36, lean: () => -.05, hand(h, other, t) { const a = t * 2.1 + (other ? Math.PI : 0), wind = up(cycle(t, 10), .1, .2, .6, .72); lay(h, S([.080, .24 + .035 * Math.sin(a) * wind, .33 + .035 * Math.cos(a) * wind], [0, -.45, .89], [-1, 0, 0]), round(11)); }, props: [held('mid', 'reel', same([1, 0, 0], [0, 1, 0], [0, 0, 0]))] },
  /** Hands on the ropes of a swing, the trunk going with them. `k` is the angle the ropes hang at. */
  ropes: { both: true, spot: [.21, .70, .10], lean: (_, k) => .62 * k, nod: (_, k) => -.40 * k, hand(h, _, _t, k) { lay(h, S([.21, .70, .10], [0, 0, 0], [0, 0, 0], [.55, -1, -.35]), round(10)); bar(h, [0, Math.cos(k), Math.sin(k)], [1, 0, -.15]); } },
  /** Pulling a pair of oars: a long reach over the knees, the back opens, the hands come in to the ribs. `k` is how far through the pull. */
  row: { both: true, gaze: .1, spot: [.29, .10, .28], lean: (_, k) => .44 - .60 * k, nod: (_, k) => -.28 + .36 * k, hand(h, _, _t, k) { const a = -.52 + .95 * k; lay(h, S([.29, .10, .28], [0, 0, 0], [0, 0, 0], [.9, -.45, -.55]), round(20)); bar(h, [-Math.cos(a), .16, -Math.sin(a)], [0, 1, -.25]); } },
  /** Both hands on a bar in front: a seesaw, a trolley, a pushchair. */
  handle: { spot: [.125, .30, .37], both: true, hand(h) { lay(h, S([.125, .30, .37], [-.05, -.34, .94], [-1, 0, 0], [.9, -.8, -.2]), round(14)); } },
  /** Leaning on a railing, looking out. */
  rail: { spot: [.18, .14, .37], both: true, lean: () => .11, hand(h, other) { lay(h, S([other ? .16 : .20, .14, .37], [-.10, -.30, .95], [-1, 0, 0], [.9, -.8, -.2]), [.75, .72, .62, .66, .85, .80, 90, -34, 34]); } },
  /** A dumbbell in each fist, one arm and then the other: the palm turns up on the way. */
  curl: { both: true, hand(h, other, t) { const u = cycle(t / 3.1 + (other ? .5 : 0), 1), k = up(u, .04, .42, .52, .96), a = -1.38 + 2.28 * k, q = .30 + 1.2 * ease(0, .55, k), c = Math.cos(a), s = Math.sin(a); lay(h, S([.215 + .085 * c * (1 - k) + .045 * (1 - k), .15 + .335 * s, -.02 + .335 * c], [.12 * (1 - k), s, c], [Math.sin(q), Math.cos(q) * c, -Math.cos(q) * s], [.25, -1, -.25]), round(12.5)); }, props: [held('both', 'weight', weight)] },
  /** A barbell from the chest to over the head, fists closed over it. */
  press: { both: true, nod: t => -.12 * up(cycle(t, 3.6), .1, .4, .55, .9), hand(h, _, t) { const k = up(cycle(t, 3.6), .08, .42, .56, .94); lay(h, S([.27, .42 + .50 * k, .20 - .13 * k], [0, .80, .60], [-1, 0, 0], [.7, -1, .25]), round(11)); }, props: [held('mid', 'barbell', same([1, 0, 0], [0, 1, 0], [0, 0, 0]))] },
  /** Working a bolt with a spanner. */
  /** A wooden mallet: lifted slowly, down quickly, a short rest on the work; the other hand steadies the piece. */
  hammer: { spot: [.02, .10, .50], both: true, gaze: .9, nod: () => .28, lean: () => .07, hand(h, other, t) {
    if (other) { lay(h, S([.19, .105, .44], [-.42, -.10, .90], [-.90, 0, -.42], [.9, -.5, -.3]), CUPPED); return; }
    const u = cycle(t, 1.15), l = up(u, .06, .50, .56, .68), a = -.10 + .95 * l; lay(h, S([0, 0, 0], [0, 0, 0], [0, 0, 0], [.85, -.6, -.3]), round(10)); bar(h, [-.42, Math.sin(a), Math.cos(a)], [0, 1, .2], .30); aim(h, -.02, .10 + .21 * l, .50 - .07 * l, knock);
  }, props: [held('main', 'mallet', mallet)] },
  fix: { spot: [.02, .10, .50], gaze: .8, nod: () => .26, lean: () => .12, hand(h, _, t) { const a = -.35 + .75 * up(cycle(t, 1.5), .05, .50, .60, .95); lay(h, S([0, 0, 0], [0, 0, 0], [0, 0, 0], [.8, -.8, -.2]), round(8)); bar(h, [-.35, -Math.sin(a) + .2, Math.cos(a)], [0, 1, .2], .38); aim(h, .02, .10, .50, jaw); }, props: [held('main', 'spanner', spanner)] },

  // ----------------------------------------------------------------------------------------------- music and applause
  /** The microphone at the mouth in a loose fist, the free hand telling the story. */
  sing: { both: true, nod: t => -.05 + .05 * Math.sin(t * 1.7), turn: t => .16 * Math.sin(t * .6), jaw: t => .20 + .50 * Math.abs(Math.sin(t * 2.3)) * (.6 + .4 * Math.sin(t * .9)), hand(h, other, t) {
    if (!other) { lay(h, S([.10, .45, .20], [-.85, .15, .45], [0, .75, -.55], [.8, -.9, 0]), round(12)); lips(h, S([0, -.066, .112], [-.85, .15, .45], [-.05, .72, -.60], [.8, -.9, 0]), 1, micTop); return; }
    const k = .5 + .5 * Math.sin(t * .9), v = .5 + .5 * Math.sin(t * .47 + 1); lay(h, S([.20 + .13 * k, .12 + .22 * k + .06 * v, .24 + .08 * v], [.30 + .25 * k, .05 + .40 * k, .85], [.80, .30 - .2 * k, -.30], [.8, -1, -.3]), mix(1, REST, OPEN, k));
  }, props: [held('main', 'mic', mic)] },
  /** Strumming hand across the strings, fretting hand round the neck and changing chords. */
  strum: { both: true, main: -1, gaze: .3, nod: t => .16 + .05 * Math.sin(t * 5.4), turn: () => .14, hand(h, other, t) {
    if (!other) { const k = Math.sin(t * 5.4), w = .012 * Math.sin(t * 2.7); lay(h, S([.040 + .016 * k, .135 + .062 * k, .292 + w], [-.74, -.62 + .30 * k, .16], [-.55, .76, .06], [.9, -.1, -.25]), [.62, .74, .40, .62, .70, .80, 104, -34, 26]); return; }
    const i = which(t, 2.2, 4), j = (i + 3) % 4, k = ease(0, .16, cycle(t, 2.2)), at = [.42, .50, .46, .38], x = at[j] + (at[i] - at[j]) * k, press = [0, .16, .06, -.08], q = press[j] + (press[i] - press[j]) * k, lift = -.35 * up(cycle(t, 2.2), 0, .05, .10, .17);
    lay(h, S([-.04 + .952 * x, .125 + .238 * x, .222 + .193 * x], [0, 0, 0], [0, 0, 0], [.7, -1, .1]), busy(1, [1.10, 1.30, .98, 1.16, 1.15, 1.30, 90, -48, 18], lift - q, lift + q, lift - q * .5)); bar(h, [.952, .238, .193], [0, .10, -1]);
  }, props: [held('body', 'guitarBody', same([.952, .238, .193], [-.24, .97, 0], [-.04, .135, .205]))] },
  /** Flat hands that really meet. */
  clap: { both: true, hand(h, other, t) { const u = cycle(t, .40), open = 1 - up(u, 0, .34, .46, .98); lay(h, S([.003 + .125 * open, .315 + .02 * open, .30], [-.10 - .22 * open, other ? .42 : .62, .84], [.02, other ? .86 : .74, other ? -.46 : -.60], [.8, -.9, -.1]), FLAT); h.tip[0] = PALM; h.aimed = true; } },

  // ------------------------------------------------------------------------------------------------- shops and stalls
  /** Behind a stall: straightening the goods, then an open hand over them. */
  sell: { spot: [.12, .10, .46], both: true, gaze: .2, nod: t => .12 * up(cycle(t, 12), .46, .54, .80, .88), lean: t => .05 * up(cycle(t, 12), .46, .54, .80, .88), hand(h, other, t) {
    const u = cycle(t, 12), offer = up(u, .08, .18, .32, .42), tidy = up(u, .46, .56, .82, .90);
    lay(h, S([.10, .10, .22], [-.55, -.35, .72], [-.60, .55, .10], [.8, -1, -.4]), REST);
    if (!other) toward(h, S([.17 + .15 * ease(.16, .30, u), .20, .42], [.10, .05, .98], [.93, .25, -.10], [.7, -1, -.3]), offer);
    toward(h, S([.15 + (other ? .10 : -.04) * Math.sin(t * 1.1), .10 + .03 * Math.abs(Math.sin(t * 2.2 + (other ? 1.5 : 0))), .46], [-.12, -.55, .80], [-.80, .30, .20]), tidy);
    h.fist = mix(other ? 1 : 0, REST, other ? CUPPED : offer > tidy ? OPEN : CUPPED, other ? tidy : Math.max(offer, tidy));
  } },
  /** Choosing: reach for one, turn it in the light, put it back. */
  browse: { spot: [.12, .12, .52], gaze: .6, nod: t => .16 + .10 * up(cycle(t, 9), .30, .42, .64, .74), lean: t => .07 * (up(cycle(t, 9), .08, .20, .28, .40) + up(cycle(t, 9), .64, .76, .82, .94)), hand(h, _, t) {
    const u = cycle(t, 9), out = up(u, .08, .20, .28, .40) + up(u, .64, .76, .82, .94), look = up(u, .30, .42, .64, .74), shut = up(u, .20, .25, .77, .82);
    lay(h, S([.20, -.10, .10], [-.10, -.80, .55], [-.45, .30, .80]), mix(0, REST, round(31), shut)); toward(h, S([.12, .12, .52], [-.10, -.45, .88], [-.85, .40, .15], [.7, -1, -.4]), out); toward(h, S([.08, .27, .31], [-.50, .30, .82], [.78, .45, .30], [.5, -1, -.1]), look); roll(h, .5 * Math.sin(t * 1.5) * look);
  }, props: [held('main', 'apple', apple, { show: t => { const u = cycle(t, 9); return u > .225 && u < .795; } })] },
  /** At the till: one finger on the keys, the other hand flat on the counter. */
  till: { spot: [.07, .245, .50], both: true, gaze: .7, nod: () => .24, hand(h, other, t) {
    if (other) { lay(h, S([.20, .125, .38], [-.20, -.12, .97], [-.95, 0, -.25]), REST); return; }
    const i = which(t, .55, 6), tap = up(cycle(t, .55), .30, .50, .55, .80); lay(h, S([0, 0, 0], [-.18, -.42, .88], [-.80, .45, .15]), POINT); aim(h, .07 + [.02, .06, .00, .04, .07, .01][i], .245 - .026 * tap, .50 + [.00, .03, .04, .01, .04, .02][i], fingerTip);
  } },
  /** Ten fingers on a keyboard. */
  type: { spot: [.085, .20, .36], both: true, gaze: .4, nod: () => .14, hand(h, other, t) { const o = other ? 1 : 0, q = t * 11 + o * 2; lay(h, S([.085 + .012 * Math.sin(t * 1.3 + o), .215, .36], [-.14, -.10, .98], [-.92, .30, -.10], [.7, -1, -.3]), busy(o, [.42, .55, .36, .48, .46, .58, 92, -34, 42], .12 * Math.sin(q), .12 * Math.sin(q * .77 + 1), .12 * Math.sin(q * .61 + 2))); } },
  /** Piano: wide hands that travel along the keys. */
  piano: { spot: [.15, .24, .43], both: true, gaze: .4, lean: t => .06 + .03 * Math.sin(t * .8), nod: t => .14 + .05 * Math.sin(t * 1.6), hand(h, other, t) { const o = other ? 1 : 0, q = t * 7.5 + o * 1.7; lay(h, S([.15 + .11 * Math.sin(t * .7 + o * 1.4), .245 + .014 * Math.max(0, Math.sin(t * 1.9 + o)), .43], [-.05, -.12, .99], [-.95, .25, -.05], [.8, -.9, -.2]), busy(o, [.34, .46, .28, .40, .38, .50, 90, -28, 54], .14 * Math.sin(q), .14 * Math.sin(q * .67 + 1), .14 * Math.sin(q * .5 + 2))); } },
  /** A game of chess: long thinking with the chin on the hand, then one move. */
  chess: { spot: [.12, .28, .48], gaze: .8, lean: () => .10, nod: () => .24, hand(h, _, t) { const u = cycle(t, 10), k = up(u, .60, .68, .84, .93); lay(h, S([.08, .52, .26], [-.55, .55, .20], [-.10, .45, .80], [.5, -1, .5]), mix(0, [.95, 1.10, .60, .80, 1.05, 1.20, 92, -40, 34], pinch(.60, .62, 14), ease(.62, .72, u) - ease(.86, .95, u))); lips(h, S([.030, -.108, .078], [-.50, .62, -.10], [-.15, .35, .90], [.5, -1, .5]), 1 - k, [0, 0, .030]); if (k > 0) { toward(h, S([.07 + .10 * ease(.72, .80, u), .28 + .03 * up(u, .70, .74, .78, .82), .48], [-.10, -.60, .78], [-.80, .30, .25]), k); } } },
  /** Left hand on the stick, two fingers of the right on the buttons. */
  play: { spot: [.12, .275, .44], both: true, main: -1, gaze: .5, lean: t => .07 + .03 * Math.sin(t * 2.4), nod: () => .12, hand(h, other, t) {
    if (other) { lay(h, S([.23 + .028 * Math.sin(t * 3.7), .375, .42 + .026 * Math.sin(t * 2.9 + 1)], [-.10, -.42, .88], [-.85, .35, .10]), round(40, 60)); return; }
    const i = which(t, .34, 5), tap = up(cycle(t, .34), .2, .4, .5, .8), x = [.05, .15, .15, .26, .05][i]; lay(h, S([0, 0, 0], [-.10, -.45, .88], [-.85, .40, .12]), [.40, .62, .30, .42, .75, .95, 90, -30, 46]); aim(h, x - .02, .275 - .022 * tap, .46, fingerTip);
  } },
  /** Pressing a switch, a bell, a screen. */
  tap: { spot: [.06, .42, .50], gaze: .3, hand(h, _, t) { const u = cycle(t, 2.2), k = up(u, .20, .40, .50, .70); lay(h, S([0, 0, 0], [-.12, .25, .96], [-.55, .78, -.05]), POINT); aim(h, .06, .42, .44 + .06 * k, fingerTip); } },

  // ------------------------------------------------------------------------------------------- looking, waiting, waving
  /** Flat hand over the brow. */
  // Lying back: both hands folded on the belly, or one of them under the head.
  bask: { both: true, nod: t => .02 * Math.sin(t * .9), hand(h, other, t) { const b = .004 * Math.sin(t * 1.5); lay(h, S([other ? .034 : .022, (other ? .120 : .150) + b, (other ? .212 : .236) + b], [-.95, -.12, -.20], [-.08, .92, .26], [1, -.45, -.35]), other ? .22 : .30); } },
  pillow: { both: true, nod: t => .02 * Math.sin(t * .9), hand(h, other, t) {
    if (other) { const b = .004 * Math.sin(t * 1.5); lay(h, S([.040, .130 + b, .214 + b], [-.95, -.12, -.20], [-.10, .92, .26], [1, -.45, -.35]), .25); return; }
    lay(h, S([.10, .70, -.10], [-.80, .55, .10], [-.55, -.80, .10], [1, .30, .25]), .2); lips(h, S([.022, .004, -.104], [-.80, .55, .10], [-.55, -.80, .10], [1, .30, .25]), 1, [PALM, -.060, 0]);
  } },
  shade: { turn: t => .32 * Math.sin(t * .4), hand(h) { lay(h, S([.10, .75, .2], [-.93, .10, .20], [-.20, -.05, -.98], [1, -.5, .2]), FLAT); lips(h, S([.028, .044, .086], [-.93, .06, .22], [-.20, -.12, -.97], [1, -.5, .2]), 1, [PALM, -.060, -.020]); } },
  /** Camera at the eye, a finger on the button; then a look at the picture. */
  photo: { both: true, gaze: 0, nod: t => .26 * (1 - up(cycle(t, 8), .12, .22, .66, .76)), hand(h, other, t) { const k = up(cycle(t, 8), .12, .22, .66, .76), press = other ? 0 : up(cycle(t, 8), .42, .45, .47, .50); lay(h, S([.070, .28, .32], [-.30, .42, .84], [-.30, .82, -.42], [.6, -1, .05]), busy(other ? 1 : 0, [.70, .92, .30, .52, .82, 1.0, 92, -30, 34], .18 * press, 0, 0)); lips(h, S([.045, -.002, .125], [-.30, .42, .84], [-.30, .82, -.42], [.6, -1, .1]), k, [0, 0, 0]); }, props: [held('mid', 'camera', same([-1, 0, 0], [0, 1, 0], [0, .002, .004]))] },
  /** Binoculars, elbows in. */
  lookout: { both: true, turn: t => .5 * Math.sin(t * .28), hand(h) { lay(h, S([.05, .7, .2], [-.22, .72, .62], [-.10, .62, -.75], [.6, -1, .2]), round(24, 60)); lips(h, S([.031, .000, .122], [-.22, .72, .62], [-.10, .62, -.75], [.6, -1, .25]), 1, [0, 0, 0]); }, props: [held('mid', 'glasses', same([1, 0, 0], [0, 1, 0], [0, 0, 0]))] },
  /** Hands folded behind the back. */
  behind: { both: true, lean: () => -.02, hand(h, other) { lay(h, S([other ? .045 : .015, other ? .035 : .005, other ? -.155 : -.185], [-.76, -.60, -.12], [-.58, .78, -.05], [.9, -.4, -.7]), other ? .45 : round(26)); } },
  /** Two lit wands, both arms together: come ahead. */
  /** Hand in hand. One palm faces back and the other forward, crossing over each other between the two people. */
  lead: { spot: [.30, -.135, .02], hand(h, _, _t, k) { lay(h, S([.30, -.135, .038], [.42, -.90, .04], [-.90, -.42, .10], [.35, -.1, -1]), HANDHOLD); swung(h, k); } },
  join: { spot: [.30, -.135, .02], hand(h, _, _t, k) { lay(h, S([.30, -.135, .002], [.42, -.90, .04], [.90, .42, .10], [.35, -.1, -1]), HANDHOLD); swung(h, k); } },
  /** A child's hand up in a grown-up's. */
  led: { spot: [.36, -.02, .02], nod: () => -.05, hand(h, _, t) { lay(h, S([.36, -.02, .002 + .012 * Math.sin(t * 1.7)], [.50, .86, .06], [-.86, .50, .10], [.6, -.8, -.4]), round(22)); } },
  /** The two wands on the way, hanging from closed fists and swinging a little with the steps. */
  wands: { both: true, hand(h, other, t) { lay(h, S([.226, -.158 + .004 * Math.sin(t * 1.3), .026 + .012 * Math.sin(t * 1.1 + (other ? 2 : 0))], [.04, -1, .10], [.02, .10, 1], [.8, .1, -.6]), round(12)); }, props: [held('both', 'wand', fix([1, 0, 0], [0, -Math.sin(.62), Math.cos(.62)], [PALM - .015, 0, .02]))] },
  marshal: { both: true, hand(h, _, t) { const k = .5 - .5 * Math.cos(t * 2.6); lay(h, S([.36 - .10 * k, .52 + .34 * k, .20 - .06 * k], [0, 0, 0], [0, 0, 0], [.9, -.8, .1]), round(12)); bar(h, [.25 - .45 * k, 1, .35 - .55 * k], [.2, .5, -1], .62); }, props: [held('both', 'wand', fix([1, 0, 0], [0, -Math.sin(.62), Math.cos(.62)], [PALM - .015, 0, .02]))] },
  /** A signal flag held up, then lowered. */
  signal: { hand(h, _, t) { const k = up(cycle(t, 7), .08, .20, .60, .74); lay(h, S([.24, .02, .22], [-.10, -.40, .90], [.05, .88, .45]), round(9)); toward(h, S([.30, .84, .14], [-.05, .60, .78], [.05, .80, -.55], [.9, -.6, .1]), k); }, props: [held('main', 'flag', flag)] },
  /** A tray on a flat hand at the shoulder. */
  serve: { hand(h, _, t) { lay(h, S([.265, .37 + .004 * Math.sin(t * 2), .19], [.30, .22, .92], [.92, -.10, -.28], [.5, -1, -.1]), [.10, .16, .06, .12, .14, .22, 80, -8, 64]); }, props: [held('main', 'roundTray', fix([0, 0, 1], [-1, 0, 0], [PALM, -.020, .004]))] },
  /** Over the fire on a stick, turning slowly. */
  toast: { gaze: .4, nod: () => .10, hand(h, _, t) { lay(h, S([.12, .12, .34], [0, 0, 0], [0, 0, 0], [.8, -.9, -.3]), round(9)); bar(h, [-.10 + .05 * Math.sin(t * .6), -.10 + .03 * Math.sin(t * .9), 1], [.3, 1, 0], .50); }, props: [held('main', 'toastStick', stick)] },
  /** Filling up: the nozzle in the fist, a finger on its lever. */
  fuel: { gaze: .4, nod: () => .16, hand(h) { lay(h, S([.12, .06, .40], [0, 0, 0], [0, 0, 0], [.7, -1, -.4]), round(12)); bar(h, [-.10, -.30, .95], [0, 1, .3], .30); }, props: [held('main', 'nozzle', nozzle)] },
  /** Round and round with a wet sponge. */
  scrub: { spot: [.06, .20, .47], gaze: .5, lean: () => .10, hand(h, _, t) { lay(h, S([.06 + .13 * Math.cos(t * 4), .20 + .11 * Math.sin(t * 4), .47], [-.30, .50, .82], [-.60, .62, -.45], [.8, -.8, 0]), [.24, .40, .20, .34, .30, .46, 88, -30, 58]); }, props: [held('main', 'sponge', swab)] },
  /** Both hands pressing on a chest, straight arms. */
  aid: { spot: [0, -.075, .46], both: true, gaze: .9, lean: () => .50, nod: () => .10, hand(h, other, t) { const k = Math.max(0, Math.sin(t * 5.5)); lay(h, S([other ? .012 : -.004, (other ? -.075 : -.060) - .035 * k, .46], [-.55, -.45, .60], [-.55, .20, .70], [.9, -.2, 0]), other ? FLAT : CUPPED); } },
  /** Bumping a volleyball: straight arms, one hand in the other. `k` is how far through the hit they are. */
  bump: { both: true, lean: () => .16, hand(h, other, _t, k) { const u = up(k, 0, .45, .6, 1); lay(h, S([other ? .010 : -.002, -.02 + .26 * u, .46 + .06 * u], [-.30, -.55 + .55 * u, .80], [-.35, .75, .35], [.4, -1, 0]), other ? .5 : round(24)); } },
  /** Waiting for the ball: arms out in front, palms to each other. */
  ready: { both: true, lean: () => .13, nod: () => -.10, hand(h, other, t) { lay(h, S([.15, .25 + .012 * Math.sin(t * 5 + (other ? 1 : 0)), .37], [-.10, .25, .97], [-.30, .95, -.20], [.8, -.9, -.3]), REST); } },
  /** Setting it: fingertips over the forehead. */
  set: { both: true, nod: () => -.36, hand(h, _, _t, k) { const u = up(k, 0, .4, .6, 1); lay(h, S([.10, .80 + .16 * u, .20 + .04 * u], [-.25, .92, .20], [-.80, -.10, -.50], [.9, -.6, .3]), [.12, .30, .10, .28, .16, .34, 88, -24, 62]); } },
  /** An open hand, waving from the elbow. */
  wave: { hand(h, _, t) { const k = Math.sin(t * 7.5); lay(h, S([.34 + .075 * k, .66, .16], [.10 + .30 * k, .98, .10], [-.93, .12 + .30 * k, .12], [.8, -.9, -.1]), OPEN); } },
  /** Arms up in delight. */
  cheer: { both: true, hand(h, other, t) { const k = Math.sin(t * 7 + (other ? .8 : 0)); lay(h, S([.27, .88 + .035 * k, .08], [.10, .97, .15], [-.90, .10, .30], [.9, -.6, 0]), OPEN); } },
} satisfies Record<string, Deed>;

/** Raking and hoeing: the head goes out just above the ground and comes back through it; both hands stay on the shaft. */
function longTool(h: Act, other: boolean, t: number, period: number) {
  const u = cycle(t, period), out = ease(.52, .94, u) + 1 - ease(.02, .50, u), z = .62 + .30 * Math.min(1, out), y = .075 + .09 * up(u, .52, .62, .84, .97), ex = -.13, ey = 1.17 - .02 * out, ez = .13 + .08 * out, tx = .04;
  const dx = ex - tx, dy = ey - y, dz = ez - z, l = Math.hypot(dx, dy, dz), k = other ? 1.20 : .80, s = other ? -1 : 1;
  lay(h, S([s * (tx + dx / l * k), y + dy / l * k, z + dz / l * k], [0, 0, 0], [0, 0, 0], [.8, -.8, -.3]), round(11)); bar(h, [s * dx, dy, dz], other ? [.45, .35, -.9] : [.60, -.10, -.8], .18);
}
export type DeedName = keyof typeof D;
export const DEEDS: Record<DeedName, Deed> = D;
/** Grips for hands the older poses still place themselves. */
export const BAR = round(13), WHEEL = round(13), LEASH = round(12), HANDHOLD = round(20), WAVING = OPEN, LYING = FLAT;

/** What somebody does with their hands when nothing else is asked of them: at a table, on a bench, out for a walk. */
const SEATED: readonly DeedName[] = ['sip', 'phone', 'book', 'croissant', 'mug', 'news', 'boba', 'apple', 'phone', 'call', 'cone', 'sip'], STROLLING: readonly DeedName[] = ['phone', 'sip', 'cone', 'call', 'boba', 'apple'];
/** How somebody lies back on a lounger or by the pool. */
export const lyingBack = (seed: number): DeedName => seed * 7919 % 1 < .55 ? 'bask' : 'pillow';
export const seatedDeed = (seed: number) => SEATED[Math.floor(seed * 7919) % SEATED.length];
/** About one in three has something in the hand while walking. */
export const strollingDeed = (seed: number): DeedName | undefined => { const i = Math.floor(seed * 6151) % (STROLLING.length * 3); return STROLLING[i]; };
