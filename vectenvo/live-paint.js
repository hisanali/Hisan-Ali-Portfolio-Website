'use strict';
// Balanced bounds tree for intersection, containment, and paint transfer queries.
// Preserve source order for ties and for stacked fills.
function paintIndex(items, bounds) {
  function split(entries) {
    if (!entries.length) return null;
    const box = entries.reduce((r, e) => r.unite(e.box), entries[0].box);
    if (entries.length <= 8) return { box, entries };
    const axis = box.width >= box.height ? 'x' : 'y';
    entries.sort((a, b) => a.box.center[axis] - b.box.center[axis]);
    const mid = entries.length >> 1;
    return { box, left: split(entries.slice(0, mid)), right: split(entries.slice(mid)) };
  }
  const root = split(items.map((item, i) => ({ box: bounds(item), item, i })));
  return (r) => {
    const found = [];
    function visit(n) {
      if (!n || !n.box.intersects(r, 1e-6)) return;
      if (n.entries) {
        for (const e of n.entries) if (e.box.intersects(r, 1e-6)) found.push(e);
      } else {
        visit(n.left);
        visit(n.right);
      }
    }
    visit(root);
    return found.sort((a, b) => a.i - b.i);
  };
}
// Each half-edge retains its original cubic controls. Angle ordering chooses
// the next segment on a face, including where several curves meet.
function paintNetwork(input, gap = 0) {
  const V = VectorCore,
    connections = [],
    vertices = new Map(),
    spans = [],
    seen = new Set();

  const paths = input.flatMap(({ shape, node }) => shape.children.map((path) => ({ path, node })));
  const key = (p) => Math.round(p.x * 1e5) + ',' + Math.round(p.y * 1e5);
  function vertex(p) {
    const id = key(p);
    if (!vertices.has(id)) vertices.set(id, { p, out: [] });
    return vertices.get(id);
  }
  const curves = paths.flatMap(({ path }) => path.curves);
  const near = gap > 0 ? paintIndex(curves, (c) => c.bounds) : null;
  const links = [];
  if (gap > 0)
    for (const { path } of [...paths]) {
      if (path.closed || !path.curves.length) continue;
      for (const end of [path.firstSegment, path.lastSegment]) {
        const a = end.point;
        let best = gap + 1e-6,
          target;
        const range = new V.Rectangle(a.x - gap, a.y - gap, 2 * gap, 2 * gap);
        for (const curve of [...near(range).map((e) => e.item), ...links]) {
          if (curve.segment1 === end || curve.segment2 === end) continue;
          const b = curve.getNearestPoint(a),
            dist = a.getDistance(b);
          if (dist < best) {
            best = dist;
            target = b;
          }
        }
        if (target && best > 1e-5) {
          const link = new V.Path.Line({ from: a, to: target, insert: false });
          connections.push([a, target]);
          paths.push({ path: link, node: null });
          curves.push(link.firstCurve);
          links.push(link.firstCurve);
        }
      }
    }
  const cuts = new Map(curves.map((c) => [c, [0, 1]]));
  const intersections = paintIndex(paths, (e) => e.path.bounds);
  for (let i = 0; i < paths.length; i++) {
    const a = paths[i].path;
    for (const { i: j } of intersections(a.bounds)) {
      if (j < i) continue;
      const b = paths[j].path;
      if (!a.bounds.intersects(b.bounds, 1e-6)) continue;
      for (const hit of a.getIntersections(b)) {
        for (const loc of [hit, hit.intersection]) if (loc) cuts.get(loc.curve)?.push(loc.time);
      }
    }
  }
  function half(c, from, to) {
    const direction = c.getPointAtTime(0.0001).subtract(c.point1);
    const h = { from, to, c, angle: direction.angle };
    from.out.push(h);
    return h;
  }
  for (const { path, node } of paths)
    for (const curve of path.curves) {
      const times = cuts.get(curve).sort((a, b) => a - b);
      for (let i = 1; i < times.length; i++) {
        if (times[i] - times[i - 1] < 1e-9) continue;
        const c = curve.getPart(times[i - 1], times[i]);
        if (c.length < 1e-6) continue;
        const tag = [key(c.point1), key(c.point2)].sort().join(':') + ':' + key(c.getPointAtTime(0.5));
        if (seen.has(tag)) continue;
        seen.add(tag);
        const a = vertex(c.point1),
          b = vertex(c.point2),
          f = half(c, a, b),
          r = half(c.reversed(), b, a);
        f.rev = r;
        r.rev = f;
        if (node) {
          f.owner = r.owner = node;
          spans.push({ node, edge: f });
        }
      }
    }
  for (const v of vertices.values()) v.out.sort((a, b) => a.angle - b.angle);
  function trace(list, closed) {
    const shape = new V.Path({ insert: false });
    shape.moveTo(list[0].from.p);
    for (const { c, to } of list) {
      if (c.isStraight()) shape.lineTo(to.p);
      else shape.cubicCurveTo(c.point1.add(c.handle1), c.point2.add(c.handle2), to.p);
    }
    if (closed) shape.closePath();
    return shape;
  }
  const loops = [];
  for (const v of vertices.values())
    for (const start of v.out) {
      if (start.used) continue;
      let e = start;
      const walk = [];
      while (!e.used) {
        e.used = true;
        if (walk.at(-1) === e.rev) walk.pop();
        else walk.push(e);
        const out = e.to.out;
        e = out[(out.indexOf(e.rev) + out.length - 1) % out.length];
      }
      while (walk.length && walk[0] === walk.at(-1).rev) {
        walk.pop();
        walk.shift();
      }
      if (!walk.length) continue;
      const shape = trace(walk, true);
      if (shape.area > 1e-6) {
        const face = { shape, node: input[0].node };
        loops.push(face);
        for (const h of walk) h.face = face;
      }
    }
  // Disjoint networks may nest. Exclude each immediate child from its parent.
  loops.sort((a, b) => b.shape.area - a.shape.area);
  const enclosing = paintIndex(loops, (e) => e.shape.bounds);
  loops.forEach((face, i) => (face.index = i));
  for (let i = 1; i < loops.length; i++) {
    const inner = loops[i].shape;
    for (const { i: j } of enclosing(inner.bounds).reverse()) {
      if (j >= i) continue;
      const outer = loops[j];
      if (outer.shape.bounds.contains(inner.bounds) && outer.shape.contains(inner.interiorPoint)) {
        (outer.holes ??= []).push(inner);
        loops[i].parent = outer;
        break;
      }
    }
  }
  for (const face of loops)
    for (const hole of face.holes || []) face.shape = face.shape.subtract(hole, { insert: false });
  const edges = [];
  // A painted edge extends through ordinary anchors to the next junction.
  for (const { node, edge } of spans) {
    if (edge.painted) continue;
    const chain = [edge];
    edge.painted = edge.rev.painted = true;
    for (const reverse of [false, true]) {
      let h = reverse ? edge.rev : edge;
      while (h.to.out.length === 2) {
        const n = h.to.out.find((x) => x !== h.rev);
        if (n.painted || n.owner !== node) break;
        n.painted = n.rev.painted = true;
        if (reverse) chain.unshift(n.rev);
        else chain.push(n);
        h = n;
      }
    }
    for (const h of chain) h.edgeId = h.rev.edgeId = edges.length;
    edges.push({ shape: trace(chain, false), node });
  }
  const adjacent = loops.map(() => []),
    joined = edges.map(() => new Set());
  for (const { out } of vertices.values()) {
    for (const h of out) {
      const a = h.face?.index,
        b = (h.rev.face || h.face?.parent)?.index;
      if (a !== undefined && b !== undefined && a !== b) {
        adjacent[a].push([b, h.edgeId]);
        if (!h.rev.face) adjacent[b].push([a, h.edgeId]);
      }
      if (h.edgeId !== undefined)
        for (const t of out)
          if (t.edgeId !== undefined && t.edgeId !== h.edgeId) joined[h.edgeId].add(t.edgeId);
    }
  }
  return { faces: loops, edges, connections, adjacent, joined };
}
function bucketRegions(input) {
  const map = paintNetwork(input, clamp(+gapLimit.value, 0, 100));
  bridges = map.connections;
  return map.faces;
}

function paintGroup() {
  return picked.length === 1 ? selected?.closest('g[data-live]') : null;
}
function paintGeometry(n, parent) {
  const shape = new VectorCore.CompoundPath({ pathData: readShape(n), insert: false });
  const m = parent.getScreenCTM().inverse().multiply(n.getScreenCTM());
  shape.transform(new VectorCore.Matrix(m.a, m.b, m.c, m.d, m.e, m.f));
  return shape;
}
function networkSignature(g) {
  return JSON.stringify([
    g.dataset.live,
    ...Array.from(g.querySelectorAll('[data-source]'), (p) => [
      p.getAttribute('d'),
      p.getAttribute('transform'),
    ]),
  ]);
}
const paintVersions = new WeakMap();
function initGeometry() {
  if (!geometryProject) {
    VectorCore.setup(new VectorCore.Size(1, 1));
    geometryProject = VectorCore.project;
  }
}
function paintPath(shape, kind, color) {
  const p = document.createElementNS(ns, 'path');
  attrs(p, {
    d: shape.getPathData(null, 7),
    'fill-rule': 'evenodd',
    fill: 'none',
    stroke: 'none',
    ['data-' + kind]: '',
    'stroke-linejoin': 'round',
  });
  if (kind === 'face') p.setAttribute('fill', color);
  if (kind === 'edge') p.setAttribute('stroke', color);
  return p;
}
const maps = new WeakMap();
function liveMap(g) {
  initGeometry();
  const sig = networkSignature(g),
    cached = maps.get(g);
  if (cached?.sig === sig) return cached.map;
  const map = paintNetwork(
    Array.from(g.querySelectorAll('[data-source]'), (node) => ({ node, shape: paintGeometry(node, g) })),
    +g.dataset.live,
  );
  maps.set(g, { sig, map });
  return map;
}
// Match new regions against both blank and colored faces, retaining dormant
// fills in case a temporarily missing enclosure is restored.
function rebuildPaint(g, prior = null) {
  const map = liveMap(g),
    old =
      prior ||
      Array.from(g.querySelectorAll('[data-face],[data-edge]'), (node) => ({
        node,
        shape: paintGeometry(node, g),
      }));
  const faces = old.filter((i) => i.node.hasAttribute('data-face'));
  const edges = old.filter((i) => i.node.hasAttribute('data-edge'));
  const nearbyFaces = paintIndex(faces, (f) => f.shape.bounds);
  const owners = new Map();
  for (const e of edges) {
    const id = e.node.dataset.owner;
    if (!owners.has(id)) owners.set(id, []);
    owners.get(id).push(e);
  }
  const used = new Set(),
    result = [];
  for (const { shape } of map.faces) {
    let best = 1e-6,
      winner;
    for (const { item } of nearbyFaces(shape.bounds)) {
      if (!shape.bounds.intersects(item.shape.bounds)) continue;
      const area = Math.abs(shape.intersect(item.shape, { insert: false }).area);
      if (item.node.hasAttribute('data-dormant')) {
        if (area > 0.98 * Math.max(Math.abs(shape.area), Math.abs(item.shape.area))) {
          winner = item;
          break;
        }
      } else if (area > best) {
        best = area;
        winner = item;
      }
    }
    if (winner) used.add(winner);
    result.push(paintPath(shape, 'face', winner?.node.getAttribute('fill') || 'none'));
  }
  for (const item of faces)
    if (!used.has(item) && item.node.getAttribute('fill') !== 'none') {
      const dormant = paintPath(item.shape, 'face', item.node.getAttribute('fill'));
      attrs(dormant, { display: 'none', 'data-dormant': '' });
      result.push(dormant);
    }
  for (const { shape, node } of map.edges) {
    const mid = shape.getPointAt(shape.length / 2);
    let oldEdge,
      dist = Infinity;
    for (const item of owners.get(node.dataset.source) || []) {
      const d = item.shape.getNearestPoint(mid).getDistance(mid);
      if (d < dist) {
        dist = d;
        oldEdge = item.node;
      }
    }
    const edge = paintPath(shape, 'edge', oldEdge?.getAttribute('stroke') || node.dataset.ink);
    attrs(edge, {
      'stroke-width': oldEdge?.getAttribute('stroke-width') || node.dataset.weight,
      'data-owner': node.dataset.source,
    });
    result.push(edge);
  }
  for (const n of g.querySelectorAll('[data-edge],[data-face]')) n.remove();
  const output = document.createDocumentFragment();
  for (const n of result) output.append(n);
  g.prepend(output);
  paintVersions.set(g, networkSignature(g));
}
function updatePaintGroups() {
  for (const g of svg.querySelectorAll('g[data-live]')) {
    if (paintVersions.get(g) !== networkSignature(g)) rebuildPaint(g);
  }
}
function paintCommand(fn) {
  const before = snapshot();
  try {
    initGeometry();
    fn();
    remember(before);
  } catch (err) {
    if (before !== snapshot()) mount(before);
    const note = document.createElement('output');
    note.textContent = err.message;
    dialog('Live Paint', note);
  }
}
function makePaint() {
  paintCommand(() => {
    const nodes = ordered(),
      g = document.createElementNS(ns, 'g'),
      prior = [];
    g.dataset.live =
      nodes.find((n) => n.hasAttribute('data-live'))?.dataset.live || String(clamp(+gapLimit.value, 0, 100));
    for (const n of nodes) {
      if (n.parentNode !== svg) throw Error('Select whole groups or ungrouped paths.');
      const group = n.hasAttribute('data-live');
      const offset = g.children.length;
      if (group)
        for (const part of n.querySelectorAll('[data-face],[data-edge]')) {
          const clone = part.cloneNode(false);
          if (part.hasAttribute('data-edge'))
            clone.dataset.owner = String(offset + Number(part.dataset.owner));
          prior.push({ node: clone, shape: paintGeometry(part, svg) });
        }
      for (const part of group ? n.querySelectorAll('[data-source]') : [n]) {
        if (!readShape(part) || part.hasAttribute('clip-path') || part.hasAttribute('mask'))
          throw Error('Select only paths, shapes and Live Paint groups.');
        const shape = paintGeometry(part, svg);
        if (!shape.children.length) throw Error('Empty boundary.');
        const style = getComputedStyle(part);
        if (
          part.hasAttribute('data-bucket') ||
          (!group && style.fill !== 'none' && shape.children.every((c) => c.closed))
        ) {
          const fill = paintPath(shape, 'face', part.getAttribute('fill') || style.fill);
          prior.push({ node: fill, shape });
          if (part.hasAttribute('data-bucket')) continue;
        }
        const source = paintPath(shape, 'source');
        attrs(source, {
          'data-source': g.children.length,
          'data-ink': group ? part.dataset.ink : style.stroke,
          'data-weight': group ? part.dataset.weight : style.strokeWidth,
          stroke: 'transparent',
          'stroke-width': 1,
          'pointer-events': 'stroke',
        });
        g.append(source);
      }
    }
    if (!g.children.length) throw Error('Select source paths first.');
    nodes.at(-1).after(g);
    try {
      rebuildPaint(g, prior);
    } catch (err) {
      g.remove();
      throw err;
    }
    for (const n of nodes) n.remove();
    select(g);
    buildMode.value = 'Bucket';
    setTool('builder');
  });
}
function finishPaint(g, release) {
  paintCommand(() => {
    const paths = [];
    for (const n of g.children) {
      const source = n.hasAttribute('data-source');
      if (source !== release || n.hasAttribute('data-dormant')) continue;
      if (!release && n.getAttribute('stroke') === 'none' && n.getAttribute('fill') === 'none') continue;
      const shape = paintGeometry(n, svg);
      const p = document.createElementNS(ns, 'path');
      attrs(p, {
        d: shape.getPathData(null, 7),
        'fill-rule': 'evenodd',
        fill: release ? 'none' : n.getAttribute('fill'),
        stroke: release ? '#000000' : n.getAttribute('stroke'),
        'stroke-width': release ? 0.5 : n.getAttribute('stroke-width') || 1,
      });
      paths.push(p);
    }
    if (!paths.length) throw Error('No painted artwork to expand. Use Release to keep the boundaries.');
    g.after(...paths);
    g.remove();
    setTool('select');
    setPicked(paths);
  });
}
const paintTarget = document.createElement('select');
paintTarget.setAttribute('aria-label', 'Live Paint target');
for (const name of ['Faces', 'Edges']) paintTarget.add(new Option(name, name));
buildBar.insertBefore(paintTarget, buildInk);
const edgeWidth = document.createElement('input');
edgeWidth.type = 'number';
edgeWidth.min = 0.1;
edgeWidth.max = 200;
edgeWidth.step = 0.5;
edgeWidth.value = 2;
edgeWidth.setAttribute('aria-label', 'Edge width');
edgeWidth.title = 'Edge width';
buildBar.insertBefore(edgeWidth, buildInk);
paintTarget.onchange = () => {
  paintTarget.blur();
  syncBuilder();
};
function edgeMode() {
  return !!paintGroup() && paintTarget.value === 'Edges';
}
const regionGeometry = new WeakMap();
function liveRegions(g) {
  gapLimit.value = g.dataset.live;
  const transform = svg.getScreenCTM().inverse().multiply(g.getScreenCTM());
  bridges = liveMap(g).connections.map((pair) =>
    pair.map((p) => new DOMPoint(p.x, p.y).matrixTransform(transform)),
  );
  const matrixKey = [transform.a, transform.b, transform.c, transform.d, transform.e, transform.f].join(',');
  const targets = g.querySelectorAll(edgeMode() ? '[data-edge]' : '[data-face]:not([data-dormant])');
  return Array.from(targets, (node) => {
    const signature = matrixKey + '|' + node.getAttribute('d');
    let cached = regionGeometry.get(node);
    if (!cached || cached.signature !== signature) {
      const shape = new VectorCore.CompoundPath({ pathData: node.getAttribute('d'), insert: false });
      shape.transform(
        new VectorCore.Matrix(transform.a, transform.b, transform.c, transform.d, transform.e, transform.f),
      );
      cached = { signature, shape, d: shape.getPathData(null, 7) };
      regionGeometry.set(node, cached);
    }
    return { node, shape: cached.shape, d: cached.d };
  });
}
function paintHit(shape, p) {
  return edgeMode()
    ? shape.getNearestPoint([p.x, p.y]).getDistance([p.x, p.y]) * camera.k <= 5
    : shape.contains([p.x, p.y]);
}
function liveControls() {
  const g = paintGroup(),
    box = $('liveTools');
  if (g) {
    $('what').textContent = 'Live Paint Group';
    $('selection').textContent = 'Live Paint';
  }
  box.replaceChildren();
  box.hidden = !picked.length;
  if (!picked.length) return;
  const h = document.createElement('h2');
  h.textContent = 'Live Paint';
  const row = document.createElement('div');
  row.className = 'pathButtons';
  box.append(h, row);
  if (!g) {
    if (!picked.every((n) => n.hasAttribute('data-live') || readShape(n))) {
      box.hidden = true;
      return;
    }
    const merge = picked.some((n) => n.hasAttribute('data-live'));
    row.append(btn(merge ? 'Merge Live Paint' : 'Make Live Paint', makePaint));
    return;
  }
  row.append(
    btn('Paint Faces', () => startLive(g, 'Faces')),
    btn('Paint Edges', () => startLive(g, 'Edges')),
    btn('Expand Paint', () => finishPaint(g, false)),
    btn('Release Paint', () => finishPaint(g, true)),
  );
  const parts = g.querySelectorAll('[data-source]');
  const source = document.createElement('select');
  source.setAttribute('aria-label', 'Edit boundary');
  source.add(new Option('Edit boundary…', ''));
  parts.forEach((p, i) => source.add(new Option('Path ' + (i + 1), i)));
  source.onchange = () => {
    if (source.value === '') return;
    select(parts[+source.value]);
    setTool('direct');
    drawNodes();
  };
  row.append(source);
  if (+g.dataset.live > 0)
    row.append(
      btn('Close Gaps', () =>
        paintCommand(() => {
          const links = liveMap(g).connections;
          for (const [a, b] of links) {
            const n = document.createElementNS(ns, 'path');
            attrs(n, {
              d: 'M' + a.x + ' ' + a.y + 'L' + b.x + ' ' + b.y,
              fill: 'none',
              stroke: 'transparent',
              'pointer-events': 'stroke',
              'data-ink': 'none',
              'data-weight': 1,
              'data-source': g.querySelectorAll('[data-source]').length,
            });
            g.append(n);
          }
          g.dataset.live = '0';
        }),
      ),
    );
  if (selected !== g)
    row.append(
      btn('Select Group', () => {
        setTool('select');
        select(g);
      }),
    );
}
function startLive(g, target) {
  select(g);
  paintTarget.value = target;
  buildMode.value = 'Bucket';
  setTool('builder');
}

// Live Paint Selection is transient. Keep its highlights out of SVG history.
const partSelection = new Set();
let partMode,
  applyParts,
  selectParts = false;
function initParts() {
  partMode = btn('Select parts', () => {
    selectParts = !selectParts;
    partSelection.clear();
    syncBuilder();
  });
  applyParts = btn('Apply color', () => colorParts(false));

  buildBar.insertBefore(partMode, paintTarget);
  buildBar.insertBefore(applyParts, $('inks'));
}
function markParts() {
  regions.forEach(({ node }, i) =>
    buildView.children[i]?.classList.toggle('paintSelected', partSelection.has(node)),
  );
  applyParts.disabled = !partSelection.size;
  if (selectParts && tool === 'builder' && paintGroup())
    $('hint').textContent =
      partSelection.size +
      ' selected · Shift-click to toggle · Double-click for same color · Delete to clear';
}
function selectionMode() {
  const live = paintGroup();
  if (!live || tool !== 'builder') {
    partSelection.clear();
    selectParts = false;
  }
  partMode.hidden = !live;
  applyParts.hidden = !live || !selectParts;
  partMode.setAttribute('aria-pressed', String(selectParts));
  if (partSelection.size) {
    const nodes = new Set(regions.map((r) => r.node));
    for (const n of partSelection) if (!nodes.has(n)) partSelection.delete(n);
  }
}
function pickPart(e) {
  const p = buildPoint(e);
  const match = regions.find(({ shape }) => paintHit(shape, p));
  if (!e.shiftKey) partSelection.clear();
  if (match) {
    const { node } = match;
    if (e.shiftKey && partSelection.has(node)) partSelection.delete(node);
    else partSelection.add(node);
  }
  markParts();
}
buildView.ondblclick = (e) => {
  if (!selectParts || !paintGroup()) return;
  const match = regions.find(({ shape }) => paintHit(shape, buildPoint(e)));
  if (!match) return;
  const attr = edgeMode() ? 'stroke' : 'fill';
  for (const { node } of regions)
    if (node.getAttribute(attr) === match.node.getAttribute(attr)) partSelection.add(node);
  markParts();
};
function colorParts(clear) {
  if (!partSelection.size || !paintGroup()) return;
  paintCommand(() => {
    for (const node of partSelection) {
      node.setAttribute(edgeMode() ? 'stroke' : 'fill', clear ? 'none' : buildInk.value);
      if (edgeMode() && !clear) node.setAttribute('stroke-width', clamp(+edgeWidth.value, 0.1, 200));
    }
  });
}

// A first click paints immediately. Retain the starting color for the
// connected flood and the same-color gesture that may follow.
let paintClick = null;
function liveClick(e, stroke) {
  const group = paintGroup();
  if (
    !group ||
    stroke.action === 'Erase' ||
    stroke.box ||
    stroke.hit.size !== 1 ||
    Math.hypot(stroke.start.x - stroke.last.x, stroke.start.y - stroke.last.y) * camera.k > 5
  ) {
    paintClick = null;
    return;
  }
  const index = stroke.hit.values().next().value;
  const edge = edgeMode(),
    attr = edge ? 'stroke' : 'fill';
  const node = regions[index].node;
  const color = (n) => n.getAttribute(attr) || 'none';
  if (
    !paintClick ||
    paintClick.node !== node ||
    paintClick.ink !== buildInk.value ||
    e.timeStamp - paintClick.time > 480 ||
    Math.hypot(e.clientX - paintClick.x, e.clientY - paintClick.y) > 5
  ) {
    paintClick = {
      node,
      ink: buildInk.value,
      time: e.timeStamp,
      x: e.clientX,
      y: e.clientY,
      color: color(node),
      count: 1,
    };
    return;
  }
  paintClick.time = e.timeStamp;
  if (++paintClick.count === 3) {
    regions.forEach(({ node }, i) => {
      if (color(node) === paintClick.color) stroke.hit.add(i);
    });
    paintClick = null;
    return;
  }
  const { adjacent, joined } = liveMap(group);
  const boundaries = group.querySelectorAll('[data-edge]');
  for (const i of stroke.hit) {
    if (edge) {
      for (const next of joined[i]) if (color(regions[next].node) === paintClick.color) stroke.hit.add(next);
    } else {
      for (const [next, id] of adjacent[i]) {
        const boundary = boundaries[id];
        if (
          !boundary ||
          boundary.getAttribute('stroke') === 'none' ||
          parseFloat(boundary.getAttribute('stroke-width')) === 0
        )
          stroke.hit.add(next);
      }
    }
  }
}
function sampleLive(e) {
  const p = buildPoint(e),
    hit = regions.find(({ shape }) => paintHit(shape, p));
  if (!hit) return;
  const color = getComputedStyle(hit.node)[edgeMode() ? 'stroke' : 'fill'];
  if (!color.startsWith('rgb')) return;
  const value = color
    .match(/\d+/g)
    .slice(0, 3)
    .map((n) => Number(n).toString(16).padStart(2, '0'))
    .join('');
  if (edgeMode()) edgeWidth.value = parseFloat(getComputedStyle(hit.node).strokeWidth);
  changeInk('#' + value);
}
