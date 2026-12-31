// Who wears what. A look is a handful of colours and names; this turns it into whole clothes that belong
// together, the cloth they are made of, and the small differences that make a face somebody's own.
import { HEAD_AT, HEAD_SIZE } from './frame';
import * as THREE from 'three';
import type { Look } from '../characters';
import { faceIndex } from '../market-cast';
import { COLOURS } from './pack';
import { Stuff } from './paint';

export interface Outfit {
  /** What is drawn when up and about, and what is drawn in the water and in bed. */
  parts: string[]; swim: string[]; bed: string[];
  /** Red, green, blue and what it is made of, for each colour a person has. */
  tints: Float32Array;
  man: number; heavy: number; /** Width of the shoulders. */ broad: number; sleeve: number; /** How wide and how deep the neck is cut (m). */ neck: number; deep: number; /** Where the top ends over what is worn below it, the waistband it is tucked into, how high the shoes come, and how much room what is worn over it needs (m, and one more for a scarf). */ tuck: [number, number, number, number]; bulk: number; brim: [number, number, number, number];
  stubble: number; self: number; blush: number; eye: number; face: [number, number, number, number]; pack: string; skirted: boolean; /** How much wider the arms hang because of what is worn. */ flare: number;
}
/** How wide and how deep the neck of each garment is cut, how far its sleeves come down the arm, and where it ends (mm): the numbers it was made with in tools/people/clothes.mjs. */
const CUT: Record<string, [number, number, number, number]> = {
  tee: [61, 64, 172, 857], shirt: [58, 64, 522, 838], knit: [59, 64, 524, 850], hoodie: [64, 64, 522, 850], overshirt: [60, 64, 522, 835], varsity: [60, 64, 522, 852], parka: [66, 64, 526, 705], overcoat: [60, 64, 526, 608], chef: [57, 64, 474, 804], blouse: [70, 92, 164, 0], swim: [56, 64, 204, 0],
};
/** Height and tilt of the rim of each hat, and how tightly it sits. */
const RIM: Record<string, [number, number, number, number]> = Object.fromEntries(([['cap', 26.8, .157, 1], ['beanie', 19.7, .25, 1], ['swimcap', 10.6, .4, .98], ['chefHat', 35.2, .045, 1], ['sunhat', 33.8, 0, 1], ['beret', 38.7, .075, 1]] as [string, number, number, number][]).map(([hat, up, tilt, tight]) => [hat, [(HEAD_AT[1] + up * HEAD_SIZE) * .001, tilt, tight, 1]]));
/** How far a strap has to come out over what is worn beneath it (m). */
const THICK: Record<string, number> = { tee: 0, blouse: 0, swim: 0, shirt: .002, knit: .005, chef: .005, hoodie: .007, overshirt: .008, varsity: .009, parka: .016, overcoat: .015 };
const CLOTH: Record<string, Stuff> = { tee: Stuff.jersey, shirt: Stuff.woven, knit: Stuff.knit, hoodie: Stuff.jersey, overshirt: Stuff.canvas, varsity: Stuff.wool, parka: Stuff.shell, overcoat: Stuff.wool, chef: Stuff.woven, blouse: Stuff.woven, swim: Stuff.shell };
const HATS: Record<string, string> = { cap: 'cap', beret: 'beret', chef: 'chefHat', beanie: 'beanie', sunhat: 'sunhat', swimcap: 'swimcap' };
const HAIR = ['short', 'bob', 'ponytail', 'bun', 'curly', 'quiff'];

const c = new THREE.Color(), g = new THREE.Color(), hsl = { h: 0, s: 0, l: 0 };
/** Dyed cloth rather than paint: a little quieter and never quite black or white. */
function dye(hex: number, quiet = .80, light = 1) { c.setHex(hex).getHSL(hsl); return c.setHSL(hsl.h, hsl.s * quiet, THREE.MathUtils.clamp(hsl.l * light, .035, .90)); }
/** The tones skin really comes in run along one line from pale to deep; keep how light somebody is and come closer to that line. */
const TONES = [0x3d241a, 0x5c3826, 0x7e4f37, 0xa06a4b, 0xc08a68, 0xd9a585, 0xe9bfa2, 0xf3d3bd].map(h => new THREE.Color(h)), grey = (x: THREE.Color) => .2126 * x.r + .7152 * x.g + .0722 * x.b;
function complexion(hex: number) {
  c.setHex(hex); const l = grey(c); let i = 0; while (i < TONES.length - 2 && grey(TONES[i + 1]) < l) i++; const a = grey(TONES[i]), b = grey(TONES[i + 1]); g.copy(TONES[i]).lerp(TONES[i + 1], THREE.MathUtils.clamp((l - a) / (b - a), 0, 1)); return c.lerp(g, .72);
}
const wardrobe = new WeakMap<Look, { key: number; outfit: Outfit }>();
const mark = (l: Look) => { let k = 7; for (const v of [l.skin, l.hair, l.shirt, l.pants, l.hatColor, l.hairStyle ?? 0, l.skirt ?? 0, l.shoes ?? 1, l.apron ?? 0, l.bag ?? 0, l.portrait ?? 9, (l.kit ? 1 : 0) + (l.woodland ? 2 : 0) + (l.sleeves ? 4 : 0) + (l.shorts ? 8 : 0), l.hat.length * 31 + l.hat.charCodeAt(1), (l.costume?.length ?? 0) * 7 + (l.attire?.charCodeAt(2) ?? 0)]) k = Math.imul(k ^ v, 16777619) + 13 | 0; return k; };

/** Most people are slim, some are sturdy and a few are wonderfully round. */
const build = (r: number, who: number) => (who === 3 ? .012 : who === 2 ? .006 : 0) + (r < .5 ? .004 * r : r < .78 ? .004 + .05 * (r - .5) : .020 + .10 * (r - .78));

export function dress(look: Look): Outfit {
  const key = mark(look), had = wardrobe.get(look); if (had && had.key === key) return had.outfit; const outfit = choose(look, key); wardrobe.set(look, { key, outfit }); return outfit;
}
function choose(look: Look, key: number): Outfit {
  let seed = (key ^ Math.round(look.scale * 9973)) >>> 0; const rnd = () => { seed = Math.imul(seed ^ seed >>> 15, 2246822519) + 0x9e3779b9 >>> 0; return ((seed ^ seed >>> 13) >>> 0) / 4294967296; }; rnd();
  const who = faceIndex(look), kit = !!look.kit, man = kit ? .55 : who < 4 ? 1 : 0, cut = look.attire, plain = !!(look.apron || look.skirt || look.shorts || cut), costume = look.costume === 'rambler' && plain ? undefined : look.costume, style = (look.hairStyle ?? 0) % HAIR.length;
  let top: string, scarf = 0, over = '', tie = false, topColour = look.shirt, cloth: Stuff | undefined;
  if (kit) { top = 'parka'; scarf = 0xb3372b; }
  else if (look.woodland) { top = rnd() < .5 ? 'parka' : 'overcoat'; if (rnd() < .5) scarf = [0xb0752f, 0x7d3b34, 0x4f6a58][Math.floor(rnd() * 3)]; }
  else if (costume === 'courier') { top = 'overshirt'; scarf = 0xe0a03a; }
  else if (costume === 'varsity') { top = 'varsity'; scarf = 0x2b4a63; }
  else if (costume === 'bistro') top = 'blouse';
  else if (costume === 'midnight') top = 'overcoat';
  else if (costume === 'rambler') { const r = rnd(); top = r < .52 ? 'overshirt' : r < .70 ? 'varsity' : r < .86 ? 'overcoat' : 'parka'; if (rnd() < .55) scarf = [0xa8382c, 0x35506a, 0xc08a3e, 0x6d7a5a, 0x8a4a5e][Math.floor(rnd() * 5)]; }
  else if (cut === 'hoodie' || cut === 'knit' || cut === 'overshirt') top = cut;
  else if (cut === 'cook') top = 'chef';
  else if (cut === 'security') { top = 'shirt'; tie = true; }
  else if (cut === 'utility') { top = 'tee'; over = 'vest'; }
  else if (cut === 'cashier') top = look.sleeves ? 'shirt' : 'tee';
  else if (look.hat === 'tie') { top = 'shirt'; tie = true; }
  else if (look.sleeves) top = rnd() < .6 ? 'shirt' : 'knit';
  else top = man < .5 && rnd() < .55 ? 'blouse' : 'tee';
  if (top === 'overshirt') { const r = rnd(); cloth = kit ? Stuff.canvas : r < .4 ? Stuff.denim : r < .7 ? Stuff.canvas : Stuff.tweed; }
  if (look.apron && !over) over = cut === 'cashier' || cut === 'cook' ? 'waistApron' : top === 'blouse' ? 'bibTucked' : 'bib';
  const legs = look.skirt ? rnd() < .5 ? 'skirt' : 'longSkirt' : look.shorts ? 'shorts' : 'trousers', booted = kit || !!look.woodland || !!costume, shoe = booted ? 'boot' : 'sneaker', hat = HATS[look.hat] ?? '', hair = look.woodland && style === 1 ? 'plaits' : HAIR[style];
  const r = rnd(), eyes = kit || hat === 'chefHat' ? '' : r < .17 ? 'glasses' : r < .22 && !look.woodland ? 'shades' : '', pack = look.bag || kit ? 'backpack' : '';
  const bare = legs !== 'trousers', parts = ['head', 'arm', top, legs, shoe]; if (bare) parts.push('leg'); if (hat !== 'swimcap') parts.push(hair); if (hat) parts.push(hat); if (over) parts.push(over); if (scarf) parts.push('scarf'); if (tie) parts.push('tie'); if (eyes) parts.push(eyes);
  const t = new Float32Array(COLOURS * 4), set = (i: number, col: THREE.Color, stuff: Stuff) => { t[i * 4] = col.r; t[i * 4 + 1] = col.g; t[i * 4 + 2] = col.b; t[i * 4 + 3] = stuff; };
  set(0, complexion(look.skin), Stuff.skin); set(1, dye(look.hair, .86, .92), Stuff.hair);
  // ---- the top ----
  if (kit) topColour = look.shirt === 0x3d7bf5 ? 0x3767a8 : look.shirt; const main = cloth ?? CLOTH[top], white = topColour === 0xffffff; set(2, dye(topColour, .90, .95), main);
  const inner = rnd() < .6 ? 0xeee6da : 0x3a4048; if (top === 'overshirt' || top === 'varsity') { set(3, dye(inner), Stuff.jersey); set(4, dye(top === 'varsity' ? 0xe6dcc8 : topColour, .7, top === 'varsity' ? 1 : .72), top === 'varsity' ? Stuff.knit : main); }
  else { set(3, dye(top === 'hoodie' ? 0xe9e2d6 : top === 'overcoat' ? topColour : white ? 0xd9d6cf : topColour, .7, top === 'overcoat' ? .6 : .85), top === 'overcoat' ? Stuff.wool : main); set(4, dye(top === 'parka' ? 0xd8b98a : topColour, .72, top === 'parka' ? .9 : .80), top === 'parka' ? Stuff.wool : main); }
  // ---- legs and shoes ----
  const blue = dye(look.pants).getHSL(hsl).h, jeans = blue > .52 && blue < .70 && rnd() < .75, lower = look.skirt || look.pants, stuff = legs === 'trousers' ? jeans ? Stuff.denim : rnd() < .5 ? Stuff.canvas : Stuff.woven : legs === 'shorts' ? Stuff.canvas : rnd() < .4 ? Stuff.denim : Stuff.woven;
  set(5, dye(lower, .86, jeans ? 1.14 : 1.03), stuff); set(6, dye(lower, .8, .8), stuff); set(7, dye(legs === 'trousers' || legs === 'shorts' ? 0x4a3524 : lower, .7, .8), legs === 'trousers' || legs === 'shorts' ? Stuff.leather : stuff);
  const shoes = booted ? kit ? 0x7a4e30 : [0x6d4429, 0x3a2c26, 0x8a5c36, 0x4b4038][Math.floor(rnd() * 4)] : look.shoes ?? 0x2a2a30; set(8, dye(shoes, .8, .95), booted ? Stuff.leather : rnd() < .5 ? Stuff.canvas : Stuff.leather); set(9, dye(shoes, .7, .72), booted ? Stuff.leather : Stuff.canvas); set(10, dye(booted ? 0x2c2520 : 0xe9e5dc), Stuff.rubber);
  // ---- everything put on over that ----
  const hatColour = look.hat === 'beret' ? look.hatColor === 0xffffff ? 0x8a3a3a : look.hatColor : look.hatColor; set(11, dye(hatColour, .82, .95), hat === 'beanie' ? Stuff.knit : hat === 'swimcap' ? Stuff.rubber : hat === 'sunhat' ? Stuff.canvas : hat === 'beret' ? Stuff.wool : hat === 'chefHat' ? Stuff.woven : Stuff.canvas); set(12, dye(hat === 'sunhat' ? 0x4a3a30 : hatColour, .8, .78), hat === 'beanie' ? Stuff.knit : Stuff.canvas);
  const bag = look.bag || 0xff8c42; set(13, dye(bag, .72, .86), Stuff.canvas); set(14, dye(0x5b3b26), Stuff.leather); const apron = look.apron || 0xd9822b; set(15, dye(over === 'vest' ? apron === 0xd9822b ? 0xe0792a : apron : apron, .78, .95), over === 'vest' ? Stuff.shell : Stuff.canvas); set(16, over === 'vest' ? c.setHex(0xe4e6df) : dye(apron, .7, .74), over === 'vest' ? Stuff.shell : Stuff.canvas);
  set(17, dye(scarf || look.hatColor, .8), scarf ? Stuff.knit : Stuff.woven); set(18, eyes ? c.setHex([0x1c1a1a, 0x5a3220, 0x9a7440, 0x7a2626, 0x20405e][Math.floor(rnd() * 5)]) : c.setHex(0xb9b4a8), eyes ? Stuff.rubber : Stuff.metal); set(19, c.setHex(0x0d0e10), eyes === 'shades' ? Stuff.glass : Stuff.rubber);
  const [neck, deep, sleeve, hem] = CUT[top], light = grey(complexion(look.skin)), pale = light > .33, wide = () => (rnd() + rnd() - 1) * .95;
  return {
    parts, swim: ['head', 'arm', 'leg', 'swim', ...(hat === 'swimcap' ? [hat] : [hair])], bed: ['head', hair, 'tee'], tints: t, man, broad: kit ? .98 : man ? 1.02 + .05 * rnd() : .90 + .04 * rnd(), heavy: kit ? 0 : build(rnd(), who), sleeve: sleeve * .001, neck: neck * .001, deep: deep * .001, tuck: [hem * .001, hem ? 0 : legs === 'skirt' || legs === 'longSkirt' ? .986 : .971, booted ? .185 : .088, (scarf ? 1 : 0) + (over === 'vest' ? .018 : over ? .024 : tie || pack ? .006 : 0)], bulk: THICK[top], brim: RIM[hat] ?? [9, 0, 1, 0],
    stubble: man < 1 ? 0 : [0, .28, .5, .8, 1][Math.floor(rnd() * 5)], self: kit ? .3 : rnd(), blush: man > .5 ? .25 : .55 + .3 * rnd(), eye: kit ? 1 : pale ? Math.floor(rnd() * 4) : Math.floor(rnd() * 1.6), face: kit ? [-.25, .2, -.2, -.1] : [wide(), wide(), wide(), wide()], pack, skirted: !!look.skirt || top === 'parka' || top === 'overcoat' || over === 'bib' || over === 'waistApron', flare: look.skirt ? .10 : top === 'parka' || top === 'overcoat' ? .05 : 0,
  };
}
