// Vite builds flat letter outlines once. The phone receives only the points and
// triangles used to manufacture the shop names, without a font loader or font request.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { ShapeUtils, Vector2 } from 'three';
import { Font } from 'three/addons/loaders/FontLoader.js';

const require = createRequire(import.meta.url);
const directory = dirname(require.resolve('three/examples/fonts/droid/README.txt'));

// Collapse points less than one hundredth of a capital's height from a straight
// segment. This keeps small counters and serifs while cutting vertices on long curves.
function simplify(points, first, last, result) {
  const a = points[first], b = points[last];
  const dx = b.x - a.x, dy = b.y - a.y, lengthSquared = dx * dx + dy * dy;
  let split = first, worst = 0.8 * 0.8;
  for (let i = first + 1; i < last; i++) {
    const p = points[i];
    const t = lengthSquared ? Math.min(1, Math.max(0, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lengthSquared)) : 0;
    const distance = (p.x - a.x - dx * t) ** 2 + (p.y - a.y - dy * t) ** 2;
    if (distance > worst) { worst = distance; split = i; }
  }
  if (split === first) { result.push(a); return; }
  simplify(points, first, split, result);
  simplify(points, split, last, result);
}

function prepareFace(family, characters) {
  const data = JSON.parse(readFileSync(join(directory, family + '.typeface.json'), 'utf8'));
  const font = new Font(data);
  const glyphs = {};
  for (const ch of characters) {
    const points = [], rings = [], triangles = [];
    for (const shape of font.generateShapes(ch, 100)) {
      const { shape: outside, holes } = shape.extractPoints(3);
      const contours = [outside, ...holes].map((raw, i) => {
        const ring = [];
        for (const p of raw) {
          const point = new Vector2(Math.round(p.x), Math.round(p.y));
          if (!ring.length || !point.equals(ring.at(-1))) ring.push(point);
        }
        if (ring.length && ring[0].equals(ring.at(-1))) ring.pop();
        ring.push(ring[0]);
        const simplified = [];
        simplify(ring, 0, ring.length - 1, simplified);
        const contour = simplified.length >= 3 ? simplified : ring.slice(0, -1);
        if (ShapeUtils.isClockWise(contour) !== (i === 0)) contour.reverse();
        return contour;
      });
      const start = points.length / 2;
      for (const face of ShapeUtils.triangulateShape(contours[0], contours.slice(1))) {
        triangles.push(...face.map(index => start + index));
      }
      for (const ring of contours) {
        rings.push(ring.length);
        for (const p of ring) points.push(p.x, p.y);
      }
    }
    glyphs[ch] = { advance: Math.round(data.glyphs[ch].ha * 100 / data.resolution), points, rings, triangles };
  }
  return glyphs;
}

export function shopTypefaces() {
  const id = 'virtual:shop-typefaces';
  return {
    name: 'shop-typefaces',
    resolveId(source) { if (source === id) return '\0' + id; },
    load(source) {
      if (source !== '\0' + id) return;
      const capitals = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 &.\'-?';
      const sans = prepareFace('droid_sans_bold', capitals);
      const serif = prepareFace('droid_serif_bold', capitals + 'abcdefghijklmnopqrstuvwxyz');
      const notice = readFileSync(join(directory, 'NOTICE'), 'utf8');
      return '/*! Droid Sans and Droid Serif, subsetted and triangulated for Empire Street.\n' + notice +
        '\n*/\nexport const sans = ' + JSON.stringify(sans) + ';\nexport const serif = ' + JSON.stringify(serif) + ';';
    },
  };
}
