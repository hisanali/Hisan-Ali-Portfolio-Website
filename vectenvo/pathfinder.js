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
function operands() {
  if (picked.length < 2) throw Error('Select at least two overlapping shapes.');
  if (!geometryProject) {
    VectorCore.setup(new VectorCore.Size(1, 1));
    geometryProject = VectorCore.project;
  }
  return ordered().map((node) => ({ node, shape: booleanInput(node) }));
}
function combineShapes(op) {
  const input = operands();
  replaceOperands(
    input.map((i) => i.node),
    renderShapes(calculate(op, input), op),
  );
}
function calculate(op, input) {
  const top = input.at(-1).node;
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
  return output;
}
function renderShapes(output, op) {
  return output.map(({ node, shape }) => {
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
}
function replaceOperands(nodes, paths) {
  const before = snapshot();
  nodes.at(-1).after(...paths);
  for (const node of nodes) node.remove();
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
  for (const [label, action] of [
    ['Live Compound…', () => compoundEditor()],
    ['Shape Builder…', builderEditor],
  ]) {
    grid.append(
      btn(label, () => {
        try {
          action();
        } catch (e) {
          note.textContent = e.message;
        }
      }),
    );
  }
  grid.append(note);
  return grid;
}
function pathDialog() {
  dialog('Pathfinder', pathButtons());
}

// Draft edits stay outside the document until Apply.
function regionPanel(title, shapes) {
  const panel = document.createElement('section');
  panel.className = 'regionPanel';
  const bar = document.createElement('div'),
    view = document.createElementNS(ns, 'svg'),
    hint = document.createElement('output'),
    foot = document.createElement('div');
  const b = shapes.reduce((r, s) => r.unite(s.bounds), shapes[0].bounds),
    pad = Math.max(b.width, b.height) * 0.08;
  view.setAttribute('viewBox', [b.x - pad, b.y - pad, b.width + 2 * pad, b.height + 2 * pad].join(' '));
  hint.setAttribute('role', 'status');
  panel.append(bar, view, hint, foot);
  dialog(title, panel);
  function menu(name, options) {
    const el = document.createElement('select');
    el.setAttribute('aria-label', name);
    for (const value of options) el.add(new Option(value, value));
    bar.append(el);
    return el;
  }
  return { bar, view, hint, foot, menu };
}
function sourceItem(part) {
  if (!geometryProject) {
    VectorCore.setup(new VectorCore.Size(1, 1));
    geometryProject = VectorCore.project;
  }
  const shape = new VectorCore.CompoundPath({ pathData: part.d, insert: false });
  shape.translate(new VectorCore.Point(part.x, part.y));
  const node = document.createElementNS(ns, 'path');
  attrs(node, { fill: part.fill, stroke: part.stroke, 'stroke-width': part.weight, opacity: part.opacity });
  return { shape, node };
}
function releaseCompound(node) {
  const paths = renderShapes(JSON.parse(node.dataset.compound).parts.map(sourceItem));
  if (node.hasAttribute('transform'))
    for (const p of paths) p.setAttribute('transform', node.getAttribute('transform'));
  replaceOperands([node], paths);
}
function compoundEditor(existing) {
  const input = existing ? null : operands();
  const draft = existing
    ? JSON.parse(existing.dataset.compound)
    : {
        op: 'Unite',
        parts: input.map(({ shape, node }) => {
          const style = getComputedStyle(node);
          return {
            d: shape.getPathData(null, 7),
            x: 0,
            y: 0,
            fill: style.fill,
            stroke: style.stroke,
            weight: style.strokeWidth,
            opacity: style.opacity,
          };
        }),
      };
  const { view, bar, menu, foot, hint } = regionPanel(
    'Live Compound',
    draft.parts.map((p) => sourceItem(p).shape),
  );
  const op = menu('Operation', operations.slice(0, 5)),
    source = menu(
      'Source',
      draft.parts.map((_, i) => 'Shape ' + (i + 1)),
    );
  op.value = draft.op;
  const fields = ['x', 'y'].map((k) => {
    const label = document.createElement('label'),
      field = document.createElement('input');
    field.type = 'number';
    field.step = 'any';
    field.setAttribute('aria-label', 'Offset ' + k.toUpperCase());
    label.append(k.toUpperCase(), field);
    bar.append(label);
    field.oninput = () => {
      draft.parts[source.selectedIndex][k] = field.valueAsNumber;
      preview();
    };
    return field;
  });
  let result;
  const apply = btn('Apply', () => {
    if (!result) return;
    result.dataset.compound = JSON.stringify(draft);
    replaceOperands(existing ? [existing] : input.map((i) => i.node), [result]);
    modal.close();
  });
  foot.append(
    btn('Cancel', () => modal.close()),
    apply,
  );
  function preview() {
    result = null;
    apply.disabled = true;
    view.replaceChildren();
    try {
      if (fields.some((f) => !Number.isFinite(f.valueAsNumber))) throw Error('Enter both offsets.');
      draft.op = op.value;
      const parts = draft.parts.map(sourceItem);
      const outline = renderShapes([parts[source.selectedIndex]])[0];
      attrs(outline, {
        fill: 'none',
        stroke: '#168aff',
        'stroke-width': 1.5,
        'vector-effect': 'non-scaling-stroke',
        'stroke-dasharray': '5 3',
      });
      view.append(outline);
      const output = calculate(draft.op, parts);
      result = renderShapes(output)[0];
      if (existing) {
        const clone = existing.cloneNode(false);
        clone.removeAttribute('data-selected');
        clone.setAttribute('d', result.getAttribute('d'));
        result = clone;
      }
      const sample = result.cloneNode(false);
      sample.removeAttribute('transform');
      sample.removeAttribute('id');
      view.prepend(sample);
      hint.textContent = 'Dashed outline shows the selected source. X and Y offset it in document units.';
      apply.disabled = false;
    } catch (e) {
      hint.textContent = e.message;
    }
  }
  source.onchange = () => {
    const part = draft.parts[source.selectedIndex];
    fields[0].value = part.x;
    fields[1].value = part.y;
    preview();
  };
  op.onchange = preview;
  source.onchange();
}
function openRegions(action) {
  try {
    action();
  } catch (e) {
    const notice = document.createElement('output');
    notice.textContent = e.message;
    dialog('Pathfinder', notice);
  }
}
function builderEditor() {
  const input = operands(),
    nodes = input.map((i) => i.node);
  let faces = divideShapes(input),
    gesture;
  if (!faces.length) throw Error('No closed regions found.');
  const history = [];
  const { view, bar, menu, foot, hint } = regionPanel(
    'Shape Builder',
    faces.map((f) => f.shape),
  );
  const mode = menu('Mode', ['Merge', 'Erase', 'Paint']),
    ink = document.createElement('input');
  ink.type = 'color';
  ink.value = $('fill').value;
  ink.setAttribute('aria-label', 'Paint color');
  bar.append(ink);
  ink.oninput = () => (mode.value = 'Paint');
  const undo = btn('Undo', () => {
    if (history.length) {
      faces = history.pop();
      draw();
    }
  });
  const apply = btn('Apply', () => {
    if (faces.length && history.length) {
      replaceOperands(nodes, renderShapes(faces));
      modal.close();
    }
  });
  foot.append(
    undo,
    btn('Cancel', () => modal.close()),
    apply,
  );
  function draw() {
    view.replaceChildren(...renderShapes(faces));
    undo.disabled = !history.length;
    apply.disabled = !faces.length || !history.length;
    hint.textContent =
      faces.length + ' regions · Drag across regions or Shift-drag a box. Option / Alt erases.';
  }
  function at(e) {
    return new DOMPoint(e.clientX, e.clientY).matrixTransform(view.getScreenCTM().inverse());
  }
  const box = document.createElementNS(ns, 'rect');
  function track(e) {
    if (!gesture || gesture.id !== e.pointerId) return;
    const p = at(e),
      g = gesture;
    if (g.box) {
      const r = new VectorCore.Rectangle(
        new VectorCore.Point(g.start.x, g.start.y),
        new VectorCore.Point(p.x, p.y),
      );
      attrs(box, {
        x: r.x,
        y: r.y,
        width: r.width,
        height: r.height,
        fill: '#168aff33',
        stroke: '#168aff',
        'vector-effect': 'non-scaling-stroke',
      });
      view.append(box);
      g.hit.clear();
      const boundary = new VectorCore.Path.Rectangle({ rectangle: r, insert: false });
      faces.forEach(({ shape }, i) => {
        if (r.contains(shape.bounds) || shape.intersects(boundary) || shape.contains(r.center)) g.hit.add(i);
      });
    } else {
      const line = new VectorCore.Path.Line({ from: [g.last.x, g.last.y], to: [p.x, p.y], insert: false });
      faces.forEach(({ shape }, i) => {
        if (shape.contains([p.x, p.y]) || shape.intersects(line)) g.hit.add(i);
      });
      g.last = p;
    }
    faces.forEach((_, i) => view.children[i].classList.toggle('marked', g.hit.has(i)));
  }
  view.onpointerdown = (e) => {
    if (gesture || e.button !== 0) return;
    const start = at(e);
    gesture = {
      start,
      last: start,
      id: e.pointerId,
      hit: new Set(),
      box: e.shiftKey,
      action: e.altKey ? 'Erase' : mode.value,
    };
    view.setPointerCapture(e.pointerId);
    track(e);
  };
  view.onpointermove = track;
  view.onpointercancel = () => {
    gesture = null;
    draw();
  };
  view.onpointerup = (e) => {
    if (gesture?.id !== e.pointerId) return;
    track(e);
    const { hit, action } = gesture;
    gesture = null;
    if (!hit.size || (action === 'Merge' && hit.size < 2)) {
      draw();
      return;
    }
    try {
      const chosen = [...hit].map((i) => faces[i]);
      const next = faces.filter((_, i) => !hit.has(i));
      if (action === 'Merge') {
        const shape = chosen
          .slice(1)
          .reduce((s, item) => s.unite(item.shape, { insert: false }), chosen[0].shape);
        if (!nonempty(shape)) throw Error('Could not merge these regions.');
        next.push({ shape, node: chosen[0].node });
      } else if (action === 'Paint') {
        for (const item of chosen) {
          const node = item.node.cloneNode(false);
          node.style.removeProperty('fill');
          node.setAttribute('fill', ink.value);
          next.push({ shape: item.shape, node });
        }
      }
      if (!next.length) throw Error('Keep at least one region.');
      history.push(faces);
      faces = next;
      draw();
    } catch (e) {
      draw();
      hint.textContent = e.message;
    }
  };
  draw();
}
