export const rng = s => { s = (s * 7919 + 13) % 2147483647 || 1; const f = () => (s = s * 16807 % 2147483647) / 2147483647; f(); f(); f.pick = a => a[Math.floor(f() * a.length)]; f.r = (a, b) => a + f() * (b - a); return f; };

// How one building differs from the next. Pure functions of its seed, so the near copy, the far copy and what stands at its foot all agree.
/** the bays of a front, none quite as wide as its neighbour: [centre, width] each, and which one has the door */
export const bays = (L, w, s, min) => { const r = rng((L.seed || 1) + 501); let n = Math.max(1, Math.floor((w - .6) / s)); if (n > 2 && r() < .5) n--; const k = Array.from({ length: n }, () => .15 + r() ** 2), sum = k.reduce((a, b) => a + b, 0), over = Math.max(0, w - n * min); let x = 0; const out = k.map(q => { const W = Math.min(w / n, min) + over * q / sum; x += W; return [x - W / 2, W]; }); out.door = Math.floor(r() * n); return out; };
export const PITCH = { merchant: [2.35, 2.15], house: [2.6, 2.25], flats: [3.3, 2.8], villa: [3.2, 2.7] };
/** storey heights: ground floor, those above it, and the whole */
const RISE = { merchant: [3.8, 3.5, .6], house: [3.4, 3.25, .3], flats: [3.6, 3.2, 0] };
export const rise = L => { const [b, f, t] = RISE[L.kind], r = rng((L.seed || 1) + 777), base = b + (L.room ? 0 : r.r(0, .5)), fh = f * r.r(.93, 1.13), top = L.kind === 'flats' ? 0 : r.r(0, .45); return { base, fh, h: base + (L.floors - 1) * fh + t + top }; };
/** a room built on the roof later on: x0, x1, z0, z1, height */
export const attic = (L, w, d) => { const r = rng((L.seed || 1) + 911), p = { merchant: .34, house: .5, flats: .42, tower: .85, villa: L.seed % 3 === 2 ? 0 : .6 }[L.kind]; if (!p || r() > p || w < 5) return null; const W = w * r.r(.32, .68), x = r() < .4 ? 0 : r() < .6 ? w - W : r() * (w - W), T = L.kind === 'tower', z = r.r(T ? .5 : 1.2, d * .3); return [x, x + W, z, Math.min(d - .4, z + d * r.r(.32, .6)), T ? r.r(3, 11) : r.r(2.5, 3.2)]; };
/** a villa: how wide its tall part is, on which side, how high, and the low wing beside it */
export const villaOf = (L, w) => { const r = rng((L.seed || 1) + 313), hw = w - 4, one = r() < .2, m = one ? hw : hw * r.r(.58, .92), left = r() < .5, h = one ? r.r(4, 4.6) : r.r(6.7, 7.9); return { hw, one, h, low: r.r(3.6, 4.1), x0: left ? 0 : hw - m, x1: left ? m : hw, g: 7 }; };
/** the colours of a pile of containers, bottom to top */
export const pile = L => { const r = rng((L.seed || 1) + 41); return Array.from({ length: L.floors }, () => r.pick([0x8f4030, 0x34597a, 0x3a5f50, 0xb58438, 0x8a8f92, 0x9a5836, 0x414e68, 0x6f2f2a, 0x9fa39c, 0x4a6b78])); };
