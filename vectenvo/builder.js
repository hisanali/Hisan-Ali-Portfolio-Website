'use strict';
// The preview is a sibling of the artwork. It never enters a snapshot or export.
const buildView = $('buildView'),
  buildBar = document.createElement('div');
buildBar.id = 'buildBar';
buildBar.innerHTML =
  '<select aria-label="Shape Builder mode"><option>Merge</option><option>Paint</option><option>Bucket</option><option>Erase</option></select><input type="color" value="#ff6038" aria-label="Region color"><span id="inks"></span><label>Gap <input type="number" aria-label="Gap" min="0" max="100" step=".5" value="0"></label><label><input type="checkbox" checked> Highlight gaps</label>';
$('control').append(buildBar);
const buildMode = buildBar.querySelector('select'),
  [buildInk, gapLimit, showGaps] = buildBar.querySelectorAll('input');
const buildColors = ['#ff6038', '#ffbf29', '#1ab393', '#304aca', '#c13ba5', '#161925', '#ffffff'];
let buildStroke = null,
  regions = [],
  buildSources = [],
  bridges = [];
function builderIndices() {
  return picked.map((n) => Array.prototype.indexOf.call(svg.children, n));
}
function changeInk(color) {
  buildInk.value = color;
  if (!['Paint', 'Bucket'].includes(buildMode.value)) buildMode.value = 'Paint';
  syncBuilder();
}
function cancelBuild() {
  buildStroke = null;
  buildView.querySelector('rect')?.remove();
  buildView.querySelectorAll('.marked').forEach((n) => n.classList.remove('marked'));
}
function syncBuilder() {
  const active = tool === 'builder';
  page.classList.toggle('building', active);
  buildView.toggleAttribute('hidden', !active);
  cancelBuild();
  buildView.replaceChildren();
  regions = [];
  bridges = [];
  if (!active) return;
  $('context').hidden = true;
  $('selection').textContent = 'Shape Builder';
  const bucket = buildMode.value === 'Bucket';
  buildBar.classList.toggle('bucket', bucket);
  buildView.setAttribute('viewBox', svg.getAttribute('viewBox'));
  buildView.style.setProperty('--ink', buildInk.value);
  buildView.dataset.mode = buildMode.value;
  try {
    if (!geometryProject) {
      VectorCore.setup(new VectorCore.Size(1, 1));
      geometryProject = VectorCore.project;
    }
    buildSources = ordered().filter((n) => !bucket || !n.hasAttribute('data-bucket'));
    if (!buildSources.length) throw Error('Click a shape, then Ctrl / ⌘-click to add more.');
    if (bucket && buildSources.length > 64) throw Error('Select up to 64 paths for Bucket.');
    const input = buildSources.map((node) => ({ node, shape: booleanInput(node, bucket) }));
    regions = bucket ? bucketRegions(input) : divideShapes(input);
    if (!regions.length) throw Error('No enclosed regions. Check the gap limit.');
    for (const { shape } of regions) {
      const path = document.createElementNS(ns, 'path');
      attrs(path, {
        d: shape.getPathData(null, 7),
        'fill-rule': 'evenodd',
        'vector-effect': 'non-scaling-stroke',
      });
      buildView.append(path);
    }
    if (showGaps.checked)
      for (const [a, b] of bridges) {
        const line = document.createElementNS(ns, 'line');
        attrs(line, {
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
          stroke: '#ff3982',
          'stroke-width': 3,
          'vector-effect': 'non-scaling-stroke',
        });
        buildView.append(line);
      }
    $('hint').textContent =
      regions.length +
      (regions.length === 1 ? ' region · ' : ' regions · ') +
      (bucket ? bridges.length + (bridges.length === 1 ? ' bridge · ' : ' bridges · ') : '') +
      'Drag to ' +
      buildMode.value.toLowerCase() +
      ' · Shift box · Option erase · Esc cancel';
  } catch (e) {
    $('hint').textContent = e.message;
  }
}
function initBuilder() {
  for (const color of buildColors) {
    const swatch = btn(color, () => changeInk(color));
    swatch.textContent = '';
    swatch.style.background = color;
    $('inks').append(swatch);
  }
  buildBar.append(btn('Done', () => setTool('select')));
  buildMode.onchange = showGaps.onchange = () => {
    syncBuilder();
    document.activeElement.blur();
  };
  gapLimit.oninput = syncBuilder;
  buildInk.oninput = () => changeInk(buildInk.value);
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        modal.open ||
        e.metaKey ||
        e.ctrlKey ||
        e.target.matches('input,textarea,select,[contenteditable=true]')
      )
        return;
      if (e.shiftKey && e.key.toLowerCase() === 'm') builderEditor();
      else if (e.key.toLowerCase() === 'k') {
        buildMode.value = 'Bucket';
        builderEditor();
      } else if (tool !== 'builder') return;
      else if (e.key === 'Escape' && buildStroke) cancelBuild();
      else if (e.key === 'Escape' || e.key === 'Enter') setTool('select');
      else if (['ArrowLeft', 'ArrowRight'].includes(e.key) && ['Bucket', 'Paint'].includes(buildMode.value)) {
        const i = buildColors.indexOf(buildInk.value);
        changeInk(
          buildColors[(i + (e.key === 'ArrowRight' ? 1 : -1) + buildColors.length) % buildColors.length],
        );
      } else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );
  window.addEventListener('blur', cancelBuild);
}
function buildPoint(e) {
  return new DOMPoint(e.clientX, e.clientY).matrixTransform(buildView.getScreenCTM().inverse());
}
function trackBuild(e) {
  const g = buildStroke;
  if (!g || g.id !== e.pointerId) return;
  const p = buildPoint(e);
  if (g.box) {
    const r = new VectorCore.Rectangle(
      new VectorCore.Point(g.start.x, g.start.y),
      new VectorCore.Point(p.x, p.y),
    );
    attrs(g.box, {
      x: r.x,
      y: r.y,
      width: r.width,
      height: r.height,
      fill: '#168aff33',
      stroke: '#168aff',
      'vector-effect': 'non-scaling-stroke',
    });
    buildView.append(g.box);
    g.hit.clear();
    const boundary = new VectorCore.Path.Rectangle({ rectangle: r, insert: false });
    regions.forEach(({ shape }, i) => {
      if (r.contains(shape.bounds) || shape.intersects(boundary) || shape.contains(r.center)) g.hit.add(i);
    });
  } else {
    const line = new VectorCore.Path.Line({ from: [g.last.x, g.last.y], to: [p.x, p.y], insert: false });
    regions.forEach(({ shape }, i) => {
      if (shape.contains([p.x, p.y]) || shape.intersects(line)) g.hit.add(i);
    });
    g.last = p;
  }
  regions.forEach((_, i) => buildView.children[i].classList.toggle('marked', g.hit.has(i)));
}
buildView.onpointerdown = (e) => {
  if (e.button !== 0 || buildStroke) return;
  if (!regions.length || e.metaKey || e.ctrlKey) {
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find((n) => n.parentNode === svg);
    if (hit) {
      if (e.shiftKey || e.ctrlKey || e.metaKey) togglePick(hit);
      else select(hit);
    }
    return;
  }
  const start = buildPoint(e);
  buildStroke = {
    start,
    last: start,
    id: e.pointerId,
    box: e.shiftKey ? document.createElementNS(ns, 'rect') : null,
    hit: new Set(),
    action: e.altKey ? 'Erase' : buildMode.value,
  };
  buildView.dataset.mode = buildStroke.action;
  buildView.setPointerCapture(e.pointerId);
  trackBuild(e);
};
buildView.onpointermove = (e) => {
  if (!buildStroke) buildView.dataset.mode = e.altKey ? 'Erase' : buildMode.value;
  else trackBuild(e);
};
buildView.onpointercancel = buildView.onlostpointercapture = cancelBuild;
buildView.onpointerup = (e) => {
  if (buildStroke?.id !== e.pointerId) return;
  trackBuild(e);
  const { hit, action } = buildStroke;
  cancelBuild();
  if (!hit.size || tool !== 'builder' || buildSources.some((n) => n.parentNode !== svg)) return;
  try {
    const chosen = [...hit].map((i) => regions[i]),
      before = snapshot(),
      ids = builderIndices();
    const bucket = buildMode.value === 'Bucket';
    let next = regions.filter((_, i) => !hit.has(i));
    if (action === 'Merge') {
      const shape = chosen
        .slice(1)
        .reduce((s, item) => s.unite(item.shape, { insert: false }), chosen[0].shape);
      if (!nonempty(shape)) throw Error('Could not merge regions.');
      next.push({ shape, node: chosen[0].node });
    } else if (action === 'Paint') {
      next = regions.map((item, i) => {
        if (!hit.has(i)) return item;
        const node = item.node.cloneNode(false);
        node.style.removeProperty('fill');
        node.setAttribute('fill', buildInk.value);
        return { shape: item.shape, node };
      });
    }
    if (bucket) {
      const fills = renderShapes(chosen);
      for (const n of fills) {
        n.removeAttribute('class');
        n.removeAttribute('style');
        attrs(n, {
          fill: buildInk.value,
          stroke: 'none',
          opacity: 1,
          'fill-opacity': 1,
          'data-bucket': 'true',
        });
      }
      const keys = new Set(fills.map((n) => n.getAttribute('d')));
      const keep = picked.filter((n) => {
        if (!n.hasAttribute('data-bucket') || !keys.has(n.getAttribute('d'))) return true;
        n.remove();
        return false;
      });
      if (action !== 'Erase') {
        if (buildSources.every((n) => getComputedStyle(n).fill === 'none')) buildSources[0].before(...fills);
        else buildSources.at(-1).after(...fills);
        keep.push(...fills);
      }
      setPicked(keep);
    } else {
      const paths = renderShapes(next);
      buildSources.at(-1).after(...paths);
      for (const n of buildSources) n.remove();
      setPicked(paths);
    }
    remember(before, boardIndex, ids);
  } catch (err) {
    $('hint').textContent = err.message;
  }
};
// Split linework at crossings, then walk the clockwise side of each directed edge.
// Flatten only detached geometry for open line networks, never the art itself.
function bucketRegions(input) {
  const paths = input.flatMap((i) => i.shape.children);
  if (paths.every((p) => p.closed)) {
    for (const i of input) i.shape.reorient(false, true);
    return divideShapes(input);
  }
  const edges = [],
    ends = [],
    limit = clamp(+gapLimit.value, 0, 100);
  function edge(a, b) {
    if (a.getDistance(b) > 1e-6) edges.push({ a, b, cuts: [0, 1] });
  }
  for (const path of paths) {
    path.flatten(0.18);
    const points = path.segments.map((s) => s.point);
    for (let i = 1; i < points.length; i++) edge(points[i - 1], points[i]);
    if (path.closed) edge(points.at(-1), points[0]);
    else ends.push(points[0], points.at(-1));
  }
  if (edges.length > 2500) throw Error('Choose simpler paths for Bucket.');
  for (const a of ends) {
    if (edges.filter((l) => a.equals(l.a) || a.equals(l.b)).length > 1) continue;
    let best = limit + 1e-6,
      target;
    for (const line of edges) {
      if (a.equals(line.a) || a.equals(line.b)) continue;
      const d = line.b.subtract(line.a);
      const p = line.a.add(d.multiply(clamp(a.subtract(line.a).dot(d) / d.dot(d), 0, 1)));
      const distance = a.getDistance(p);
      if (distance < best) {
        best = distance;
        target = p;
      }
    }
    if (target && best > 1e-5) {
      edge(a, target);
      bridges.push([a, target]);
    }
  }
  for (let i = 0; i < edges.length; i++) {
    const first = edges[i],
      u = first.b.subtract(first.a);
    for (let j = i + 1; j < edges.length; j++) {
      const second = edges[j],
        v = second.b.subtract(second.a),
        det = u.cross(v);
      if (Math.abs(det) < 1e-10) continue;
      const w = second.a.subtract(first.a),
        t = w.cross(v) / det,
        s = w.cross(u) / det;
      if (t >= 0 && t <= 1 && s >= 0 && s <= 1) {
        first.cuts.push(t);
        second.cuts.push(s);
      }
    }
  }
  const vertices = new Map();
  function vertex(p) {
    const key = p.x.toFixed(5) + ',' + p.y.toFixed(5);
    if (!vertices.has(key)) vertices.set(key, { p, out: [] });
    return vertices.get(key);
  }
  for (const { a, b, cuts } of edges) {
    const d = b.subtract(a);
    let from = vertex(a);
    for (const t of cuts.sort((a, b) => a - b)) {
      const to = vertex(a.add(d.multiply(t)));
      if (to !== from && !from.out.some((e) => e.to === to)) {
        const f = { to },
          r = { to: from, reverse: f };
        f.reverse = r;
        from.out.push(f);
        to.out.push(r);
      }
      from = to;
    }
  }
  for (const v of vertices.values())
    v.out.sort((a, b) => a.to.p.subtract(v.p).angle - b.to.p.subtract(v.p).angle);
  const loops = [];
  for (const v of vertices.values())
    for (const start of v.out) {
      if (start.used) continue;
      const points = [];
      let current = start;
      while (!current.used) {
        current.used = true;
        points.push(current.to.p);
        const list = current.to.out;
        current = list[(list.indexOf(current.reverse) + list.length - 1) % list.length];
      }
      const shape = new VectorCore.Path({ segments: points, closed: true, insert: false });
      if (shape.area > 1e-6) loops.push({ shape, node: input[0].node });
      if (loops.length > 256) throw Error('Select fewer regions for Bucket.');
    }
  return divideShapes(loops.sort((a, b) => b.shape.area - a.shape.area));
}
