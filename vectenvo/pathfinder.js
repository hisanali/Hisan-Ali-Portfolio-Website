'use strict';
// Paper.js works in a detached project. Only complete, nonempty results
// replace the SVG operands, as one document history entry.
const advancedOps = ['Trim', 'Merge', 'Crop'];
const operations = ['Unite', 'Minus Front', 'Intersect', 'Exclude', 'Minus Back', 'Divide', ...advancedOps];
let geometryProject;
function booleanInput(n) {
  const d = readShape(n);
  if (
    !d ||
    n.parentNode !== svg ||
    n.hasAttribute('mask') ||
    n.hasAttribute('clip-path') ||
    getComputedStyle(n).fill === 'none'
  )
    throw Error('Select filled shapes or paths. Ungroup grouped artwork first.');
  const item = new VectorCore.CompoundPath({ pathData: d, insert: false });
  if (!item.children.length || item.children.some((p) => !p.closed))
    throw Error('Close the selected paths first.');
  item.fillRule = getComputedStyle(n).fillRule;
  const m = svg.getScreenCTM().inverse().multiply(n.getScreenCTM());
  item.transform(new VectorCore.Matrix(m.a, m.b, m.c, m.d, m.e, m.f));
  item.reorient(item.fillRule === 'nonzero', true);
  return item;
}
function nonempty(shape) {
  return (
    !shape.isEmpty() &&
    (shape.children ? shape.children.some((p) => Math.abs(p.area) > 1e-7) : Math.abs(shape.area) > 1e-7)
  );
}
function pieces(shape) {
  if (!nonempty(shape)) return [];
  if (!shape.children) return [shape];
  // Nest cutouts with the smallest containing contour instead of filling holes.
  const parts = [...shape.children].sort((a, b) => Math.abs(b.area) - Math.abs(a.area));
  const faces = [];
  for (const p of parts) {
    const parent = faces.findLast(
      (f) => f.outline.contains(p.interiorPoint) && !f.holes.some((h) => h.contains(p.interiorPoint)),
    );
    if (parent) parent.holes.push(p);
    else faces.push({ outline: p, holes: [] });
  }
  return faces.map(
    ({ outline, holes }) =>
      new VectorCore.CompoundPath({
        children: [outline, ...holes].map((n) => n.clone({ insert: false })),
        insert: false,
      }),
  );
}
function divideShapes(input) {
  let faces = [];
  for (const { shape, node } of input) {
    let left = shape;
    const next = [];
    function add(result, style) {
      for (const part of pieces(result)) next.push({ shape: part, node: style });
    }
    for (const face of faces) {
      if (!face.shape.bounds.intersects(shape.bounds)) {
        next.push(face);
        continue;
      }
      add(face.shape.subtract(shape, { insert: false }), face.node);
      add(face.shape.intersect(shape, { insert: false }), node);
      if (nonempty(left)) left = left.subtract(face.shape, { insert: false });
    }
    add(left, node);
    if (next.length > 1500) throw Error('Too many regions. Select fewer shapes.');
    faces = next;
  }
  return faces;
}
function visibleShapes(input, op) {
  const layers = input.slice().reverse(),
    clip = op === 'Crop' ? layers.shift().shape : null;
  const output = [],
    colors = new Map();
  let covered;
  for (const { node, shape } of layers) {
    const area = clip ? shape.intersect(clip, { insert: false }) : shape;
    if (!nonempty(area)) continue;
    const visible = covered ? area.subtract(covered, { insert: false }) : area;
    if (!nonempty(visible)) continue;
    covered = covered ? covered.unite(area, { insert: false }) : area;
    const style = getComputedStyle(node),
      key = [style.fill, style.fillOpacity, style.opacity].join('|');
    const merge = op === 'Merge' && !style.fill.includes('url(');
    if (merge && colors.has(key)) {
      const prior = colors.get(key);
      prior.shape = prior.shape.unite(visible, { insert: false });
    } else {
      const item = { node, shape: visible };
      output.push(item);
      if (merge) colors.set(key, item);
    }
  }
  return output.reverse();
}
function combineShapes(op) {
  if (picked.length < 2) throw Error('Select at least two overlapping shapes.');
  if (!geometryProject) {
    VectorCore.setup(new VectorCore.Size(1, 1));
    geometryProject = VectorCore.project;
  }
  const input = ordered().map((node) => ({ node, shape: booleanInput(node) })),
    top = input.at(-1).node;
  let output;
  if (advancedOps.includes(op)) output = visibleShapes(input, op);
  else if (op === 'Divide') output = divideShapes(input);
  else {
    if (op === 'Minus Back') input.reverse();
    const method = {
      Unite: 'unite',
      'Minus Front': 'subtract',
      'Minus Back': 'subtract',
      Intersect: 'intersect',
      Exclude: 'exclude',
    }[op];
    let result = input[0].shape;
    for (const { shape } of input.slice(1)) {
      if (!nonempty(result)) {
        if (method === 'unite' || method === 'exclude') result = shape;
        continue;
      }
      result = result[method](shape, { insert: false });
    }
    output = nonempty(result) ? [{ shape: result, node: method === 'subtract' ? input[0].node : top }] : [];
  }
  if (!output.length) throw Error('Empty result. Original shapes kept.');
  const paths = output.map(({ node, shape }) => {
    const n = document.createElementNS(ns, 'path'),
      d = shape.getPathData(null, 7);
    if (!d || /NaN|Infinity/.test(d)) throw Error('Invalid result. Original shapes kept.');
    attrs(n, { d, 'fill-rule': 'evenodd' });
    for (const attr of [
      'fill',
      'stroke',
      'stroke-width',
      'stroke-linejoin',
      'stroke-dasharray',
      'opacity',
      'fill-opacity',
      'stroke-opacity',
      'class',
      'style',
    ])
      if (node.hasAttribute(attr)) n.setAttribute(attr, node.getAttribute(attr));
    if (advancedOps.includes(op)) {
      n.setAttribute('stroke', 'none');
      n.style.stroke = 'none';
    }
    return n;
  });
  const before = snapshot();
  top.after(...paths);
  for (const { node } of input) node.remove();
  setTool('select');
  setPicked(paths);
  remember(before);
}
function pathButtons() {
  const grid = document.createElement('div');
  grid.className = 'pathButtons';
  const note = document.createElement('output');
  note.setAttribute('role', 'status');
  for (const op of operations)
    grid.append(
      btn(op, () => {
        try {
          combineShapes(op);
          if (modal.open) modal.close();
          note.textContent = '';
        } catch (err) {
          note.textContent = err.message;
        } finally {
          geometryProject?.clear();
        }
      }),
    );
  grid.append(note);
  return grid;
}
function pathDialog() {
  dialog('Pathfinder', pathButtons());
}
