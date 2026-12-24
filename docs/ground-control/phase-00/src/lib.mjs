// Shared helpers and the drawing palette for every Phase 00 sheet.
export const r = n => Math.round(n * 100) / 100;
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const poly = pts => pts.map((p, i) => (i ? 'L' : 'M') + r(p[0]) + ' ' + r(p[1])).join('') + 'Z';
export const line = pts => pts.map((p, i) => (i ? 'L' : 'M') + r(p[0]) + ' ' + r(p[1])).join('');
export const rect = (x0, z0, x1, z1, attrs = '') => `<rect x="${r(Math.min(x0, x1))}" y="${r(Math.min(z0, z1))}" width="${r(Math.abs(x1 - x0))}" height="${r(Math.abs(z1 - z0))}" ${attrs}/>`;
export const signed = (n, d = 0) => (n < 0 ? '\u2212' : '+') + Math.abs(n).toFixed(d);

// Small repeatable random source, so every build draws the same scenery.
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export const FONT = "'Readex Pro','IBM Plex Sans Arabic','Noto Sans Arabic','Segoe UI',Tahoma,sans-serif";
export const MONO = "'IBM Plex Mono',ui-monospace,Menlo,Consolas,monospace";

export const C = {
  ink: '#12303a', inkSoft: '#48636b', paper: '#f5f3ec', paperLine: '#d8d4c6',
  seaDeep: '#1d6c86', sea: '#2f8ea3', seaShallow: '#74c2c3', foam: '#e9f6f3',
  beach: '#eadbb4', sand: '#dcc69c', sandWarm: '#d3b988', sandDark: '#c5a876', gravel: '#b9a27c',
  rock1: '#b3936b', rock2: '#96764f', rock3: '#7b5e41', rock4: '#634a33',
  palm: '#3f7a45', green: '#6a9a55', mangrove: '#3d6f52', lawn: '#8fb36b',
  concrete: '#d2d2cb', concreteLine: '#b7b7ae', concreteWear: '#aeb0aa', asphalt: '#646a71', runway: '#41464d', road: '#787d84', roadLine: '#f4f2e9',
  roof: '#f4f2ea', roofShade: '#dad6c8', roofRib: '#c9c4b3', glass: '#7fb9cc', glassDark: '#3f7f96', service: '#b8bcc0', steel: '#8e979d',
  gold: '#c8962e', goldSoft: '#e5c476', teal: '#0f7c82', tealDark: '#0a5a60', white: '#ffffff',
  markYellow: '#f2c230', markRed: '#d8402f', markWhite: '#f7f6f0',
  path: '#d6247a', future: '#7a4fd0', hi: '#ff7a1a', lime: '#c9e23a', navy: '#1c2f4f',
  cRoad: '#e8743b', cService: '#2d7fd3', cTaxi: '#f2c230', cWalk: '#2f9d57', cBus: '#9a4fc4', cGate: '#d8402f'
};

// A sheet frame: title block, border and paper, shared by the design sheets.
export function sheet({ w, h, title, sub, code, body, defs = '', note = 'Illustrative planning drawing. Fictional airport, airline, aircraft and procedures. Not for operational use.' }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="${FONT}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<defs>${defs}</defs>
<rect width="${w}" height="${h}" fill="${C.paper}"/>
<rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="none" stroke="${C.ink}" stroke-width="2"/>
${body}
<g id="title-block">
<rect x="14" y="${h - 74}" width="${w - 28}" height="60" fill="${C.ink}"/>
<text x="34" y="${h - 38}" font-size="24" font-weight="600" fill="${C.paper}">${esc(title)}</text>
<text x="34" y="${h - 22}" font-size="12" fill="${C.goldSoft}">${esc(sub)}</text>
<text x="${w - 34}" y="${h - 42}" font-size="13" text-anchor="end" fill="${C.paper}" font-family="${MONO}">${esc(code)} · Ground Control · Phase 00</text>
<text x="${w - 34}" y="${h - 24}" font-size="10.5" text-anchor="end" fill="${C.paperLine}">${esc(note)}</text>
</g>
</svg>`;
}

// Dimension line with end ticks and a centred label. Horizontal when z0 === z1, else vertical.
export function dim(x0, y0, x1, y1, label, { size = 11, off = 0, color = C.inkSoft } = {}) {
  const horiz = Math.abs(y1 - y0) < 0.01, t = 5;
  const ticks = horiz ? `M${x0} ${y0 - t}V${y0 + t}M${x1} ${y1 - t}V${y1 + t}` : `M${x0 - t} ${y0}H${x0 + t}M${x1 - t} ${y1}H${x1 + t}`;
  const tx = (x0 + x1) / 2, ty = (y0 + y1) / 2;
  const text = horiz ? `<text x="${r(tx)}" y="${r(ty - 6 + off)}" font-size="${size}" text-anchor="middle" fill="${color}" font-family="${MONO}">${esc(label)}</text>`
    : `<text x="${r(tx - 8 + off)}" y="${r(ty)}" font-size="${size}" text-anchor="middle" fill="${color}" font-family="${MONO}" transform="rotate(-90 ${r(tx - 8 + off)} ${r(ty)})">${esc(label)}</text>`;
  return `<path d="M${x0} ${y0}L${x1} ${y1}${ticks}" stroke="${color}" stroke-width="1" fill="none"/>${text}`;
}

// A leader: dot on the subject, line to a label.
export function callout(x, y, lx, ly, label, { size = 11, anchor = 'start', color = C.ink, sub = '' } = {}) {
  const dx = anchor === 'end' ? -4 : anchor === 'middle' ? 0 : 4;
  return `<path d="M${r(x)} ${r(y)}L${r(lx)} ${r(ly)}" stroke="${color}" stroke-width=".8" fill="none"/><circle cx="${r(x)}" cy="${r(y)}" r="2.2" fill="${color}"/>
<text x="${r(lx + dx)}" y="${r(ly + size * 0.35)}" font-size="${size}" text-anchor="${anchor}" fill="${color}">${esc(label)}${sub ? `<tspan x="${r(lx + dx)}" dy="${size * 1.15}" font-size="${size * 0.86}" fill="${C.inkSoft}">${esc(sub)}</tspan>` : ''}</text>`;
}
