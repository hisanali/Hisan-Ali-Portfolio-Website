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
// With a common strictly monotone coordinate, both parameters must agree.
// Ordered Bernstein coefficients on the other axis rule out interior hits,
// even when two curves depart the junction with identical curvature.
function separatedBranches(a,b) {
  if (!a || !b || a === b) return false;
  const p=a.values, q=b.values;
  for (const reverse of [false,true]) for (const axis of [0,1]) {
    const sign=Math.sign(p[6+axis]-p[axis]);
    if (!sign) continue;
    let above=false,below=false,matched=true;
    for(let i=0;i<=6;i+=2){
      const j=reverse ? 6-i : i;
      if(p[i+axis]!==q[j+axis] || (i && (p[i+axis]-p[i-2+axis])*sign<0)){
        matched=false;break;
      }
      const d=p[i+1-axis]-q[j+1-axis];
      above ||= d>0;
      below ||= d<0;
    }
    if(matched && above!==below) return true;
  }
  return false;
}
function paintNetwork(input, gap = 0) {
  const V = VectorCore,
    connections = [],
    vertices = new Map(),
    spans = [],
    seen = new Map();

  const paths = input.flatMap(({ shape, node }) => shape.children.map((path) => ({ path, node })));
  // Keep independently drawn endpoints distinct below one hundred-thousandth
  // of a unit. Only merge coordinates within the geometry solver's precision.
  const epsilon = 1e-7;
  const key = (p) => Math.round(p.x / epsilon) + ',' + Math.round(p.y / epsilon);
  function vertex(p) {
    // Independent curve solves can fall on opposite sides of a rounding boundary.
    const id = key(p);
    if (!vertices.has(id)) {
      const x = Math.round(p.x / epsilon), y = Math.round(p.y / epsilon);
      for (let i = x-1; i <= x+1; i++) for (let j = y-1; j <= y+1; j++) {
        const near = vertices.get(i + ',' + j);
        if (near && near.p.getDistance(p) < epsilon) return near;
      }
    }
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
        let best = gap + 1e-10,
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
        if (target && best > epsilon) {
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
      // Explicitly split T-junctions at open endpoints even when the two
      // curves are tangent and the crossing solver omits a touch.
      if (i !== j) for (const [source,target] of [[a,b],[b,a]]) {
        if (source.closed || !source.curves.length || !target.curves.length) continue;
        for (const end of [source.firstSegment,source.lastSegment]) {
          const loc = target.getNearestLocation(end.point);
          if (loc && loc.distance < epsilon && loc.time > 1e-9 && loc.time < 1-1e-9)
            cuts.get(loc.curve)?.push(loc.time);
        }
      }
      // Tangencies are double roots and can be omitted when a path reverses.
      if(i!==j) for(const [lines,curved] of [[a,b],[b,a]]){
        for(const line of lines.curves){
          if(!line.isStraight() || !line.length) continue;
          const delta=line.point2.subtract(line.point1).normalize();
          for(const c of curved.curves){
            if(c.isStraight() || !line.bounds.intersects(c.bounds,1e-6)) continue;
            const v=c.values;
            const [h,k,l,m]=[0,2,4,6].map(n=>
              (v[n+1]-line.point1.y)*delta.x-(v[n]-line.point1.x)*delta.y);
            const A=m-h+3*(k-l), B=2*(h-2*k+l), C=k-h;
            const disc=B*B-4*A*C;
            if(disc<0) continue;
            const times=Math.abs(A)<1e-12 ? [-C/B] :
              [(-B+Math.sqrt(disc))/(2*A),(-B-Math.sqrt(disc))/(2*A)];
            for(const t of times) if(t>0 && t<1){
              const pt=c.getPointAtTime(t), u=line.getTimeOf(pt);
              if(u!=null && pt.getDistance(line.getPointAtTime(u))<1e-7){
                cuts.get(line).push(u);
                cuts.get(c).push(t);
              }
            }
          }
        }
      }
      for (const hit of a.getIntersections(b)) {
        if (hit.time>0 && hit.time<1 && separatedBranches(hit.curve,hit.intersection?.curve)) continue;
        for (const loc of [hit, hit.intersection]) if (loc) cuts.get(loc.curve)?.push(loc.time);
      }
    }
  }
  function half(c, from, to) {
    const h = { from, to, c };
    from.out.push(h);
    return h;
  }
  for (const { path, node } of paths)
    for (const curve of path.curves) {
      const times = cuts.get(curve).sort((a, b) => a - b);
      for (let i = 1; i < times.length; i++) {
        if (times[i] - times[i - 1] < 1e-9) continue;
        const c = curve.getPart(times[i - 1], times[i]);
        if (c.length < epsilon) continue;
        const a = vertex(c.point1), b = vertex(c.point2);
        const tag = [key(a.p), key(b.p)].sort().join(':') + ':' +
          (c.isStraight() ? 'line' : [0.25,0.5,0.75].map(t => key(c.getPointAtTime(t))).sort().join(':'));
        // Coincident artwork contributes one topological edge. Keep both
        // original sources for Release, but let the top visible stroke win.
        const duplicate = seen.get(tag);
        if (duplicate) {
          if (node?.dataset?.ink && node.dataset.ink !== 'none' && parseFloat(node.dataset.weight)>0) {
            duplicate.node = node;
            duplicate.edge.owner = duplicate.edge.rev.owner = node;
          }
          continue;
        }
        const f = half(c, a, b),
          r = half(c.reversed(), b, a);
        f.rev = r;
        r.rev = f;
        if (node) {
          f.owner = r.owner = node;
          const span = { node, edge: f };
          seen.set(tag, span);
          spans.push(span);
        }
      }
    }
  for (const v of vertices.values()) {
    if (v.out.length<3) continue;
    // Probe equal arc lengths for all outgoing branches. A fixed microscopic
    // probe rounds high-order tangent departures to the same angle.
    const step=v.out.reduce((r,h)=>Math.min(r,h.c.length/32),Infinity);
    for (const h of v.out) {
      const point=h.c.getPointAt(step) || h.c.getPointAtTime(0.001);
      h.angle=point.subtract(v.p).angle;
    }
    v.out.sort((a,b)=>a.angle-b.angle);
  }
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
    if (nodes.some((n) => n.hasAttribute('data-live')) && +g.dataset.live === 0) g.dataset.live = '3';
    for (const n of nodes) {
      if (n.parentNode !== svg) throw Error('Select whole groups or ungrouped paths.');
      const group = n.hasAttribute('data-live');
      const offset = g.children.length;
      const owners = new Map(
        Array.from(n.querySelectorAll('[data-source]'), (node, i) => [
          node.dataset.source,
          String(offset + i),
        ]),
      );
      if (group)
        for (const part of n.querySelectorAll('[data-face],[data-edge]')) {
          const clone = part.cloneNode(false);
          if (part.hasAttribute('data-edge')) clone.dataset.owner = owners.get(part.dataset.owner) ?? '';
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
for (const name of ['Faces', 'Edges', 'Both']) paintTarget.add(new Option(name, name));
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
  invertedTarget = false;
  paintTarget.blur();
  syncBuilder();
};
function targetAtPointer(e) {
  let edges = false;
  if (paintTarget.value === 'Both' && paintGroup()) {
    if (selectParts && partSelection.size && e.type === 'pointermove') return;
    const group = paintGroup();
    const pt = new DOMPoint(e.clientX,e.clientY).matrixTransform(group.getScreenCTM().inverse());
    const {a,b} = group.getScreenCTM();
    const radius = 5 / Math.hypot(a,b);
    const map = liveMap(group);
    if (!map.edgeLookup) map.edgeLookup = paintIndex(map.edges,item=>item.shape.bounds);
    const box = new VectorCore.Rectangle(pt.x-radius,pt.y-radius,2*radius,2*radius);
    edges = map.edgeLookup(box).some(({item})=>
      item.shape.getNearestPoint([pt.x,pt.y]).getDistance([pt.x,pt.y])<=radius);
    if (selectParts && partSelection.size && e.shiftKey) edges = edgeMode();
  }
  temporaryTarget(edges !== (e.shiftKey && !e.altKey && !selectParts));
}
function edgeMode() {
  return !!paintGroup() && (paintTarget.value === 'Edges') !== invertedTarget;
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
  if (isolatedPaint && !isolatedPaint.isConnected) {
    isolatedPaint = null;
    paper.classList.remove('paintIsolation');
  }
  const g = paintGroup() || isolatedPaint,
    box = $('liveTools');
  if (g) {
    $('what').textContent = 'Live Paint Group';
    $('selection').textContent = 'Live Paint';
  }
  box.replaceChildren();
  box.hidden = !picked.length && !g;
  if (box.hidden) return;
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
    row.append(btn('Pattern sync…',patternDialog));
    if (!merge) row.append(btn('Save pattern…',saveLiveTile));
    row.append(btn(merge ? 'Merge Live Paint' : 'Make Live Paint', makePaint));
    return;
  }
  row.append(
    btn('Pattern sync…',patternDialog),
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
  row.append(
    source,
    btn(isolatedPaint ? 'Exit Isolation' : 'Isolate', () => isolatePaint(isolatedPaint ? null : g)),
  );
  if (+g.dataset.live > 0 && liveMap(g).connections.length)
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
              'data-source': nextSourceID(g),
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
  invertedTarget = false;
  paintTarget.value = target;
  buildMode.value = 'Bucket';
  setTool('builder');
}

// Live Paint Selection is transient. Keep its highlights out of SVG history.
const partSelection = new Set();
let samePaint, sameWeight, partMode,
  applyParts,
  selectParts = false;
function initParts() {
  partMode = btn('Select parts', () => {
    selectParts = !selectParts;
    partSelection.clear();
    syncBuilder();
  });
  applyParts = btn('Apply color', () => colorParts(false));

  function match(attr) {
    const first=partSelection.values().next().value;
    if (!first) return;
    const key=n=>attr==='stroke-width'?Number(n.getAttribute(attr)):n.getAttribute(attr);
    for (const {node} of regions) if(key(node)===key(first)) partSelection.add(node);
    markParts();
  }
  samePaint=btn('Same color',()=>match(edgeMode()?'stroke':'fill'));
  sameWeight=btn('Same weight',()=>match('stroke-width'));
  buildBar.insertBefore(samePaint, $('inks'));
  buildBar.insertBefore(sameWeight, $('inks'));
  buildBar.insertBefore(partMode, paintTarget);
  buildBar.insertBefore(applyParts, $('inks'));
}
function markParts() {
  regions.forEach(({ node }, i) =>
    buildView.children[i]?.classList.toggle('paintSelected', partSelection.has(node)),
  );
  applyParts.disabled = !partSelection.size;
  samePaint.disabled = sameWeight.disabled = !partSelection.size;
  if (selectParts && tool === 'builder' && paintGroup())
    $('hint').textContent =
      partSelection.size +
      ' selected · Drag to select · Double-click connected · Triple-click same color · Delete to clear';
}
function selectionMode() {
  const live = paintGroup();
  if (!live || tool !== 'builder') {
    invertedTarget = false;
    partSelection.clear();
    selectParts = false;
  }
  partMode.hidden = !live;
  applyParts.hidden = samePaint.hidden = !live || !selectParts;
  sameWeight.hidden = !live || !selectParts || !edgeMode();
  partMode.setAttribute('aria-pressed', String(selectParts));
  if (partSelection.size) {
    const nodes = new Set(regions.map((r) => r.node));
    for (const n of partSelection) if (!nodes.has(n)) partSelection.delete(n);
  }
}
function colorParts(clear) {
  if (!partSelection.size || !paintGroup()) return;
  paintCommand(() => {
    for (const node of partSelection) {
      node.setAttribute(edgeMode() ? 'stroke' : 'fill', clear ? 'none' : liveInk(node));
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
    // The second click may have flooded across a differently filled face.
    // Match the original paints and reverse only that incidental flood.
    stroke.restoreFlood = [];
    regions.forEach(({ node }, i) => {
      const prior = paintClick.flood?.get(node) ?? color(node);
      if (prior === paintClick.color) stroke.hit.add(i);
      else if (paintClick.flood?.has(node)) stroke.restoreFlood.push([node,attr,prior]);
    });
    paintClick = null;
    return;
  }
  floodParts(stroke.hit, group, edge, paintClick.color);
  paintClick.flood = new Map([...stroke.hit].filter(i=>i!==index).map(i=>{
    const n = regions[i].node;
    return [n,color(n)];
  }));
}
function floodParts(hit, group, edge, original) {
  const { adjacent, joined } = liveMap(group);
  const boundaries = group.querySelectorAll('[data-edge]');
  for (const i of hit) {
    if (edge) {
      for (const next of joined[i])
        if ((regions[next].node.getAttribute('stroke') || 'none') === original) hit.add(next);
    } else {
      for (const [next, id] of adjacent[i]) {
        const boundary = boundaries[id];
        if (
          !boundary ||
          boundary.getAttribute('stroke') === 'none' ||
          parseFloat(boundary.getAttribute('stroke-width')) === 0
        )
          hit.add(next);
      }
    }
  }
}
function sampleLive(e) {
  const p = buildPoint(e),
    hit = regions.find(({ shape }) => paintHit(shape, p));
  if (!hit) return;
  const ref = hit.node.getAttribute(edgeMode() ? 'stroke' : 'fill')?.match(/^url\(#(lp-[\w-]+)\)$/);
  const paint = ref && svg.querySelector('#' + ref[1]);
  if (paint?.dataset.finish) {
    if (paint.dataset.tile) {
      registerTile(JSON.parse(paint.dataset.tile));
      tileZoom=Number(paint.dataset.zoom);
    }
    if (paint.dataset.stops) stopsLive=JSON.parse(paint.dataset.stops);
    finishPicker.value = paint.dataset.finish;
    secondInk = paint.dataset.second;
    if (edgeMode()) edgeWidth.value = parseFloat(getComputedStyle(hit.node).strokeWidth);
    changeInk(paint.dataset.first);
    return;
  }
  const color = getComputedStyle(hit.node)[edgeMode() ? 'stroke' : 'fill'];
  if (!color.startsWith('rgb')) return;
  const value = color
    .match(/\d+/g)
    .slice(0, 3)
    .map((n) => Number(n).toString(16).padStart(2, '0'))
    .join('');
  if (edgeMode()) edgeWidth.value = parseFloat(getComputedStyle(hit.node).strokeWidth);
  finishPicker.value = 'Solid';
  changeInk('#' + value);
}

let invertedTarget = false,
  lastPartClick;
function temporaryTarget(on) {
  const next = !!(on && paintGroup() && (!selectParts || paintTarget.value === 'Both') && tool === 'builder');
  if (invertedTarget === next || buildStroke) return;
  invertedTarget = next;
  paintTarget.title = next ? 'Shift · temporary ' + (edgeMode() ? 'edges' : 'faces') : 'Live Paint target';
  syncBuilder();
}
function finishPartSelection(e, stroke) {
  const { start } = stroke;
  const end = buildPoint(e);
  const small = Math.hypot(end.x - start.x, end.y - start.y) * camera.k < 4;
  const hit = stroke.hit;
  if (!stroke.toggle) partSelection.clear();
  if (small) {
    hit.clear();
    const i = regions.findIndex(({ shape }) => paintHit(shape, end));
    if (i >= 0) {
      hit.add(i);
      const n = regions[i].node,
        edge = edgeMode(),
        attr = edge ? 'stroke' : 'fill',
        ink = n.getAttribute(attr);
      const same =
        lastPartClick?.node === n &&
        e.timeStamp - lastPartClick.time < 480 &&
        Math.hypot(e.clientX - lastPartClick.x, e.clientY - lastPartClick.y) < 5;
      const count = same ? lastPartClick.count + 1 : 1;
      lastPartClick = count === 3 ? null : { node: n, time: e.timeStamp, count, x: e.clientX, y: e.clientY };
      if (count === 2) floodParts(hit, paintGroup(), edge, ink);
      if (count === 3)
        regions.forEach(({ node }, j) => {
          if (node.getAttribute(attr) === ink) hit.add(j);
        });
    }
  } else lastPartClick = null;
  for (const i of hit) {
    const node = regions[i].node;
    if (stroke.toggle && partSelection.has(node)) partSelection.delete(node);
    else partSelection.add(node);
  }
  markParts();
}
const cursorChips = document.createElement('div'),
  gapInk = document.createElement('input');
let paintSettings,
  showSwatches = true;
gapInk.type = 'color';
gapInk.value = '#ff3982';
gapInk.setAttribute('aria-label', 'Gap preview color');
function initPaintOptions() {
  cursorChips.id = 'cursorChips';
  cursorChips.hidden = true;
  cursorChips.setAttribute('aria-hidden', 'true');
  document.body.append(cursorChips);
  for (let i = 0; i < 3; i++) cursorChips.append(document.createElement('i'));
  buildView.addEventListener('pointerleave', () => (cursorChips.hidden = true));
  window.addEventListener('blur', () => {
    cursorChips.hidden = true;
    temporaryTarget(false);
  });
  document.addEventListener('keyup', (e) => {
    if (e.key === 'Shift') temporaryTarget(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Shift' && !e.repeat && tool === 'builder' && paintGroup() && !selectParts && !modal.open)
      temporaryTarget(true);
  });
  paintSettings = btn('Options…', () => {
    const section = document.createElement('div');
    section.className = 'paintOptions';
    section.innerHTML =
      '<label>Gap detection<select aria-label="Gap detection"><option value="0">Off</option><option value="3">Small · 3</option><option value="6">Medium · 6</option><option value="12">Large · 12</option><option value="-1">Custom</option></select></label><label>Maximum gap<input type="number" min="0" max="100" step="any" required></label><label>Gap preview color</label><label>Show three swatches at cursor<input type="checkbox"></label><label>Highlight width<input type="range" min="1" max="8"></label>';
    const preset = section.querySelector('select'),
      [gap, swatches, width] = section.querySelectorAll('input');
    const tint = gapInk.cloneNode();
    section.children[2].append(tint);
    tint.value = gapInk.value;
    const second = tint.cloneNode(), label = document.createElement('label');
    label.textContent = 'Second paint color';
    second.value = secondInk;
    label.append(second);
    if (!tiles.has(finishPicker.value)) section.append(label);
    const commitFinish = finishOptions(section,second);
    gap.value = gapLimit.value;
    preset.value = ['0', '3', '6', '12'].includes(gap.value) ? gap.value : '-1';
    swatches.checked = showSwatches;
    width.value = buildView.style.getPropertyValue('--live-width').replace('px', '') || 2;
    gap.oninput = () => (preset.value = '-1');
    preset.onchange = () => {
      if (+preset.value >= 0) gap.value = preset.value;
    };
    section.append(
      btn('Apply', () => {
        if (!gap.reportValidity()) return;
        commitFinish();
        secondInk = second.value;
        gapInk.value = tint.value;
        gapLimit.value = gap.value;
        showSwatches = swatches.checked;
        buildView.style.setProperty('--live-width', width.value + 'px');
        modal.close();
        gapLimit.onchange();
        syncBuilder();
      }),
    );
    dialog('Live Paint Options', section);
  });
  buildBar.append(paintSettings);
}
function showCursorSwatches(e) {
  cursorChips.hidden = !showSwatches || selectParts || !paintGroup() || e.pointerType === 'touch';
  if (cursorChips.hidden) return;
  const i = buildColors.indexOf(buildInk.value),
    n = buildColors.length;
  const colors = [buildColors[i < 0 ? n - 1 : (i + n - 1) % n], buildInk.value, buildColors[(i + 1) % n]];
  colors.forEach((c, j) => (cursorChips.children[j].style.background = c));
  cursorChips.style.left = e.clientX + 'px';
  cursorChips.style.top = e.clientY + 'px';
}

// Isolation is an editor view, so it is excluded from SVG and document history.
let isolatedPaint = null;
function isolatePaint(group) {
  if (isolatedPaint) isolatedPaint.removeAttribute('data-isolated');
  isolatedPaint = group || null;
  paper.classList.toggle('paintIsolation', !!group);
  if (group) group.setAttribute('data-isolated', '');
  setTool(group ? 'direct' : 'select');
  select(group || null);
}
function nextSourceID(g) {
  return (
    Array.from(g.querySelectorAll('[data-source]'), (p) => Number(p.dataset.source)).reduce(
      (max, i) => Math.max(max, i),
      -1,
    ) + 1
  );
}
function attachBoundary(n) {
  const g = isolatedPaint;
  if (!g || !g.isConnected || !n || n.parentNode !== svg || !readShape(n)) return;
  const m = g.getScreenCTM().inverse().multiply(n.getScreenCTM());
  const style = getComputedStyle(n);
  const ink = style.stroke,
    weight = style.strokeWidth;

  attrs(n, {
    'data-source': nextSourceID(g),
    'data-ink': ink,
    'data-weight': weight,
    stroke: 'transparent',
    'stroke-width': 1,
    'pointer-events': 'stroke',
    fill: 'none',
    transform: matrixString(m),
  });
  g.append(n);
}
paper.addEventListener('dblclick', (e) => {
  if (tool !== 'select' && tool !== 'direct') return;
  const g = e.target.closest('g[data-live]');
  if (g || isolatedPaint) isolatePaint(isolatedPaint ? null : g);
});
document.addEventListener(
  'keydown',
  (e) => {
    if (e.key === 'Escape' && isolatedPaint && !modal.open && !buildStroke && !pathState) {
      e.preventDefault();
      e.stopImmediatePropagation();
      isolatePaint(null);
    }
  },
  true,
);

// Store paint servers with the artwork so history, offline documents and SVG share them.
const finishPicker = document.createElement('select');
finishPicker.setAttribute('aria-label', 'Live Paint finish');
for (const name of ['Solid', 'Linear', 'Radial', 'Dots', 'Stripes']) finishPicker.add(new Option(name, name));
buildBar.insertBefore(finishPicker, buildInk);
finishPicker.onchange = () => finishPicker.blur();
let secondInk = '#234db1';
function liveInk(node) {
  const kind = finishPicker.value, first = buildInk.value;
  if (kind === 'Solid') return first;
  const gradient = kind === 'Linear' || kind === 'Radial';
  const box = node?.getBBox();
  // A horizontal or vertical edge has an empty object bounding box.
  const axis = gradient && box && (!box.width || !box.height) ? [box.x, box.y, box.width, box.height] : null;
  const tile=tiles.get(kind);
  const extra=gradient ? stopsLive.map(s=>s.at+'_'+s.color.slice(1)) : [];
  const id = tile ? 'lp-'+kind+'-'+Math.round(tileZoom*100) : ['lp', kind,...extra, first.slice(1), secondInk.slice(1), ...(axis || [])].join('-').replaceAll('.', '_');
  const ref = 'url(#' + id + ')';
  if (svg.querySelector('#' + id)) return ref;
  function add(parent, name, values) {
    const child = document.createElementNS(ns, name);
    attrs(child, values);
    parent.append(child);
    return child;
  }
  const defs = svg.querySelector(':scope > defs[data-paints]') || add(svg, 'defs', {'data-paints': '1'});
  const paint = add(defs, gradient ? kind.toLowerCase() + 'Gradient' : 'pattern',
    {id, 'data-finish':kind, 'data-first': first, 'data-second':secondInk});
  if (tile) {
    attrs(paint,{patternUnits:'userSpaceOnUse',width:tile.w,height:tile.h,patternTransform:'scale('+tileZoom+')','data-tile':JSON.stringify(tile),'data-zoom':tileZoom});
    for(const p of tile.parts) {
      const safe=c=>/^(none|rgba?\([0-9., %]+\)|#[a-f0-9]+)$/i.test(c)?c:'none';
      add(paint,'path',{d:p.d,fill:safe(p.fill),stroke:safe(p.stroke),'stroke-width':+p.width,opacity:+p.opacity,'fill-rule':p.rule==='evenodd'?'evenodd':'nonzero'});
    }
  } else if (gradient) {
    paint.dataset.stops=JSON.stringify(stopsLive);
    if (axis) {
      const [x,y,w,h] = axis;
      attrs(paint,{gradientUnits:'userSpaceOnUse', ...(kind === 'Linear'
        ? {x1:x,y1:y,x2:x+w,y2:y+h} : {cx:x+w/2,cy:y+h/2,r:Math.max(w,h)/2})});
    }
    add(paint,'stop',{offset:0,'stop-color':first});
    for(const s of stopsLive) add(paint,'stop',{offset:s.at/100,'stop-color':s.color});
    add(paint,'stop',{offset:1,'stop-color':secondInk});
  } else {
    attrs(paint,{patternUnits:'userSpaceOnUse',width:16,height:16});
    add(paint,'rect',{width:16,height:16,fill:first});
    if (kind === 'Dots') add(paint,'circle',{cx:8,cy:8,r:4,fill:secondInk});
    else add(paint,'rect',{width:8,height:16,fill:secondInk});
  }
  return ref;
}

const libraryKey = 'vectenvo.patterns.v1';
let stopsLive = [], tileZoom = 1;
const tiles = new Map();
function registerTile(tile) {
  if (!/^t[0-9a-f]+$/.test(tile.id) || !Array.isArray(tile.parts)) return;
  if (!tiles.has(tile.id)) finishPicker.add(new Option(tile.name,tile.id));
  tiles.set(tile.id,tile);
}
try {
  JSON.parse(localStorage.getItem(libraryKey) || '[]').forEach(registerTile);
} catch { /* Private windows can still paint document swatches. */ }

function saveLiveTile() {
  const box = document.createElement('div');
  box.className = 'paintOptions';
  const input = document.createElement('input'), message = document.createElement('span');
  input.placeholder = 'Pattern name';
  input.maxLength = 60;
  box.append(input,message,btn('Save pattern',()=>{
    try {
      if (!input.value.trim()) throw Error('Enter a pattern name.');
      initGeometry();
      const shapes = picked.map(n=>paintGeometry(n,svg));
      const bounds = shapes.map((s,i)=>{
        const style = getComputedStyle(picked[i]);
        return s.bounds.expand(style.stroke === 'none' ? 0 : parseFloat(style.strokeWidth));
      }).reduce((a,b)=>a.unite(b));
      if (!bounds.width || !bounds.height) throw Error('Choose artwork with width and height.');
      const parts = shapes.map((shape,i)=>{
        const css = getComputedStyle(picked[i]);
        if ([css.fill,css.stroke].some(c=>c.startsWith('url'))) throw Error('Choose solid vector artwork.');
        shape.translate([-bounds.x,-bounds.y]);
        return {d:shape.getPathData(null,7),fill:css.fill,stroke:css.stroke,width:parseFloat(css.strokeWidth),opacity:+css.opacity,rule:css.fillRule};
      });
      const tile = {id:'t'+crypto.randomUUID().replaceAll('-',''),name:input.value.trim(),w:bounds.width,h:bounds.height,parts};
      const saved = JSON.parse(localStorage.getItem(libraryKey)||'[]');
      localStorage.setItem(libraryKey,JSON.stringify([...saved,tile]));
      registerTile(tile);
      syncAfterEdit();
      finishPicker.value = tile.id;
      tileZoom = 1;
      modal.close();
    } catch(e) { message.textContent = e.message; }
  }));
  dialog('Save selection as pattern',box);
  input.focus();
}

function finishOptions(section,second) {
  const wrap = document.createElement('div');
  wrap.className = 'paintOptions';
  section.append(wrap);
  const tile = tiles.get(finishPicker.value);
  if (tile) {
    const scale = document.createElement('input'),label = document.createElement('label');
    label.textContent = 'Tile size (%)';
    Object.assign(scale,{type:'number',min:1,max:1000,value:Math.round(tileZoom*100)});
    label.append(scale);
    wrap.append(label,btn('Remove from library',()=>{
      if (!confirm('Remove '+tile.name+(patternFile?' from both linked libraries?':' from this browser?')+' Painted artwork will keep its copy.')) return;
      const saved = JSON.parse(localStorage.getItem(libraryKey)||'[]');
      localStorage.setItem(libraryKey,JSON.stringify(saved.filter(t=>t.id!==tile.id)));
      if(patternFile) localStorage.setItem(pendingDeletes,JSON.stringify([...JSON.parse(localStorage.getItem(pendingDeletes)||'[]'),patternUUID(tile.id)]));
      tiles.delete(tile.id);
      syncAfterEdit();
      finishPicker.selectedOptions[0].remove();
      finishPicker.value='Solid';
      modal.close();
    }));
    return ()=>{tileZoom=clamp(+scale.value,1,1000)/100};
  }
  if (!['Linear','Radial'].includes(finishPicker.value)) return ()=>{};
  const draft = stopsLive.map(s=>({...s}));
  const preview = document.createElement('div'), rows = document.createElement('div');
  preview.style.height='18px';
  rows.style.cssText='display:grid;gap:6px;max-height:25vh;overflow:auto';
  function refresh(){
    const list = [...draft].sort((a,b)=>a.at-b.at).map(s=>s.color+' '+s.at+'%');
    preview.style.background='linear-gradient(90deg,'+[buildInk.value,...list,second.value].join(',')+')';
  }
  function render(){
    rows.replaceChildren();
    draft.forEach((s,i)=>{
      const row = document.createElement('label'),color = document.createElement('input'),pos = document.createElement('input');
      Object.assign(color,{type:'color',value:s.color});
      Object.assign(pos,{type:'number',min:1,max:99,value:s.at});
      color.setAttribute('aria-label','Stop color '+(i+1));
      pos.setAttribute('aria-label','Stop position '+(i+1));
      color.oninput=()=>{s.color=color.value;refresh()};
      pos.oninput=()=>{s.at=clamp(+pos.value,1,99);refresh()};
      row.append(color,pos,'%',btn('−',()=>{draft.splice(i,1);render()}));
      rows.append(row);
    });
    refresh();
  }
  second.oninput=refresh;
  wrap.append(preview,rows,btn('Add stop',()=>{
    const offsets=[0,...draft.map(s=>s.at).sort((a,b)=>a-b),100];
    let best=0,at=50;
    for(let i=1;i<offsets.length;i++){
      const gap=offsets[i]-offsets[i-1];
      if(gap>best){best=gap;at=Math.round(offsets[i]-gap/2)}
    }
    draft.push({at,color:buildInk.value});render();rows.scrollTop=rows.scrollHeight;
  }));
  render();
  return ()=>{stopsLive=draft.sort((a,b)=>a.at-b.at)};
}

// Shared file contains cubic anchors and handles, never executable SVG markup.
const patternFormat='vectenvo-patterns-1';
const patternUUID=id=>id.slice(1).replace(/^(........)(....)(....)(....)(............)$/,'$1-$2-$3-$4-$5').toUpperCase();
function sharedTile(tile){
  initGeometry();
  function rgb(value){
    if(value==='none') return -1;
    if(/^#[0-9a-f]{6}$/i.test(value)) return parseInt(value.slice(1),16);
    const channels=value.match(/\d+/g);
    if(!channels || channels.length<3) throw Error('Unsupported tile color.');
    return (+channels[0]<<16)+(+channels[1]<<8)+Number(channels[2]);
  }
  const parts=tile.parts.map(p=>{
    const path=new VectorCore.CompoundPath({pathData:p.d,insert:false});
    const loops=path.children.map(c=>c.segments.flatMap(s=>[s.point,s.point.add(s.handleOut),s.point.add(s.handleIn)].map(q=>[q.x,q.y])));
    if(!loops.length || loops.some(l=>l.length<6)) throw Error('Empty pattern path.');
    return {loops,open:!path.firstChild.closed,fill:rgb(p.fill),stroke:rgb(p.stroke),width:p.width,opacity:p.opacity*100};
  });
  return {id:patternUUID(tile.id),name:tile.name,w:tile.w,h:tile.h,parts};
}
function browserTile(t){
  const id='t'+t.id.replaceAll('-','').toLowerCase();
  if(!/^t[0-9a-f]{32}$/.test(id)||typeof t.name!=='string'||!(t.w>0&&t.h>0)) throw Error('Invalid pattern.');
  const color=v=>v===-1?'none':'#'+Number(v).toString(16).padStart(6,'0');
  const parts=t.parts.map(p=>{
    const d=p.loops.map(l=>{
      if(l.length<6||l.length%3||l.some(q=>q.length!==2||!q.every(Number.isFinite))) throw Error('Invalid pattern path.');
      let path='M'+l[0];
      for(let i=0;i<l.length-(p.open?3:0);i+=3){
        const j=(i+3)%l.length;
        path+='C'+l[i+1]+' '+l[j+2]+' '+l[j];
      }
      return path+(p.open?'':'Z');
    }).join('');
    return {d,fill:color(p.fill),stroke:color(p.stroke),width:p.width,opacity:p.opacity/100,rule:'evenodd'};
  });
  return {id,name:t.name,w:t.w,h:t.h,parts};
}
let patternFile, syncingPatterns=false;
const pendingDeletes='vectenvo.pendingPatternDeletes';
async function syncLibrary(file){
  if(syncingPatterns) throw Error('Sync in progress.');
  syncingPatterns=true;
  try {
    const before=await (await file.getFile()).text();
    const doc=JSON.parse(before);
    if(doc.format!==patternFormat||!Array.isArray(doc.patterns)||!Array.isArray(doc.removed)) throw Error('Select a Vectenvo pattern file created on Mac.');
    const snapshot=localStorage.getItem(libraryKey);
    const saved=JSON.parse(snapshot||'[]');
    const deleted=new Set([...doc.removed,...JSON.parse(localStorage.getItem(pendingDeletes)||'[]')].map(v=>v.toUpperCase()));
    const local=new Map(saved.map(t=>[patternUUID(t.id),t]));
    const keep=doc.patterns.filter(t=>!deleted.has(t.id.toUpperCase()));
    const known=new Set(keep.map(t=>t.id.toUpperCase()));
    const merged=keep.map(browserTile);
    for(const [id,t] of local) if(!deleted.has(id)&&!known.has(id)){
      keep.push(sharedTile(t));
      merged.push(t);
    }
    if(keep.length!==known.size || deleted.size!==doc.removed.length || keep.length!==doc.patterns.length){
      const writer=await file.createWritable();
      try{
        if(await (await file.getFile()).text()!==before) throw Error('Library changed. Retry Sync.');
        await writer.write(JSON.stringify({format:patternFormat,patterns:keep,removed:[...deleted]}));
        await writer.close();
      }catch(e){await writer.abort().catch(()=>{});throw e}
    }
    if(localStorage.getItem(libraryKey)!==snapshot) throw Error('Library changed locally. Retry Sync.');
    localStorage.setItem(libraryKey,JSON.stringify(merged));
    localStorage.removeItem(pendingDeletes);
    const last=finishPicker.value;
    for(const option of [...finishPicker.options]) if(tiles.has(option.value)) option.remove();
    tiles.clear();
    merged.forEach(registerTile);
    if(tiles.has(last)) finishPicker.value=last;
    patternFile=file;
    return merged.length;
  }finally{syncingPatterns=false}
}
function syncAfterEdit(){
  if(patternFile) syncLibrary(patternFile).catch(e=>{$('hint').textContent='Pattern sync: '+e.message});
}
function patternDialog(){
  const panel=document.createElement('div'),info=document.createElement('span');
  panel.className='paintOptions';
  info.textContent=patternFile ? patternFile.name : 'On Mac, choose Window → Pattern Swatches → Create Sync File. Link that JSON file here. Sync merges both libraries, including removals.';
  async function connect(){
    try {
      if(!window.showOpenFilePicker) throw Error('Open Vectenvo in desktop Chrome or Edge to link a file.');
      const file=patternFile || (await showOpenFilePicker({types:[{description:'Vectenvo Patterns',accept:{'application/json':['.json']}}]}))[0];
      if(await file.requestPermission({mode:'readwrite'})!=='granted') throw Error('Allow read and write access to sync.');
      if(!patternFile && !confirm('Merge all saved patterns in this browser with '+file.name+'? Future changes and removals will sync to this file.')) return;
      const count=await syncLibrary(file);
      await linkedPatternHandle(file);
      info.textContent=count+' patterns synced · '+file.name;
      action.textContent='Sync now';
      unlink.hidden=false;
    }catch(e){if(e.name!=='AbortError') info.textContent=e.message}
  }
  const action=btn(patternFile?'Sync now':'Link file…',connect);
  const unlink=btn('Unlink',async()=>{await linkedPatternHandle(null);patternFile=null;localStorage.removeItem(pendingDeletes);modal.close()});
  unlink.hidden=!patternFile;
  panel.append(info,action,unlink);
  dialog('Pattern sync',panel);
}

// The browser owns the permission. Never request it outside a user gesture.
function linkedPatternHandle(value){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('vectenvo-pattern-link',1);
    open.onupgradeneeded=()=>open.result.createObjectStore('links');
    open.onerror=()=>reject(open.error);
    open.onsuccess=()=>{
      const db=open.result,tx=db.transaction('links',value===undefined?'readonly':'readwrite'),store=tx.objectStore('links');
      const request=value===undefined?store.get('file'):value?store.put(value,'file'):store.delete('file');
      tx.oncomplete=()=>{db.close();resolve(request.result)};
      tx.onabort=()=>{db.close();reject(tx.error)};
    };
  });
}
async function refreshLinkedPatterns(){
  try{
    const handle=patternFile||await linkedPatternHandle();
    if(!handle||syncingPatterns) return;
    patternFile=handle;
    if(await handle.queryPermission({mode:'readwrite'})==='granted') await syncLibrary(handle);
  }catch(e){$('hint').textContent='Pattern sync: '+e.message}
}
window.addEventListener('focus',refreshLinkedPatterns);
window.addEventListener('load',refreshLinkedPatterns);
