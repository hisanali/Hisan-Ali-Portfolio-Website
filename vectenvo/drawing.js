'use strict';
// Coordinates live in each SVG object's own coordinate system. Control handles
// are absolute points. Only the overlay is measured in display pixels.
const xy = (x, y) => ({ x, y });
const plus = (a, b) => xy(a.x + b.x, a.y + b.y);
const minus = (a, b) => xy(a.x - b.x, a.y - b.y);
const times = (a, s) => xy(a.x * s, a.y * s);
const lerp = (a, b, t) => plus(a, times(minus(b, a), t));
const lengthOf = (v) => Math.hypot(v.x, v.y);
const distance = (a, b) => lengthOf(minus(a, b));
const mapPoint = (m, p) => xy(m.a * p.x + m.c * p.y + m.e, m.b * p.x + m.d * p.y + m.f);
const anchor = (p) => ({ p, in: p, out: p });
const coord = (p) => [+p.x.toFixed(6), +p.y.toFixed(6)].join(',');
const pathTools = ['direct', 'addPoint', 'removePoint', 'convert', 'reshape', 'smooth'];
let pathState = null,
  editing = null,
  strokeGesture = null,
  previewPoint = null;
const activeEdit = () =>
  editing && editing.node === selected && selected?.isConnected && pathTools.includes(tool);
function constrained(origin, p) {
  const d = minus(p, origin),
    a = (Math.round((Math.atan2(d.y, d.x) * 4) / Math.PI) * Math.PI) / 4;
  return plus(origin, times(xy(Math.cos(a), Math.sin(a)), lengthOf(d)));
}
function readShape(n) {
  const value = (k) => +n.getAttribute(k) || 0;
  if (n.localName === 'path') return n.getAttribute('d');
  if (n.localName === 'line') return 'M' + [value('x1'), value('y1')] + 'L' + [value('x2'), value('y2')];
  if (['polygon', 'polyline'].includes(n.localName))
    return 'M' + n.getAttribute('points') + (n.localName === 'polygon' ? 'Z' : '');
  if (n.localName === 'rect') {
    const x = value('x'),
      y = value('y'),
      w = value('width'),
      h = value('height'),
      rx = Math.min(w / 2, value('rx') || value('ry')),
      ry = Math.min(h / 2, value('ry') || rx);
    const arc = (a, b) => (rx && ry ? 'a' + [rx, ry, 0, 0, 1, a, b] : '');
    return (
      'M' +
      [x + rx, y] +
      'h' +
      (w - 2 * rx) +
      arc(rx, ry) +
      'v' +
      (h - 2 * ry) +
      arc(-rx, ry) +
      'h' +
      (2 * rx - w) +
      arc(-rx, -ry) +
      'v' +
      (2 * ry - h) +
      arc(rx, -ry) +
      'Z'
    );
  }
  if (['ellipse', 'circle'].includes(n.localName)) {
    const x = value('cx'),
      y = value('cy'),
      rx = value('rx') || value('r'),
      ry = value('ry') || value('r');
    return 'M' + [x - rx, y] + 'a' + [rx, ry, 0, 1, 0, 2 * rx, 0] + 'a' + [rx, ry, 0, 1, 0, -2 * rx, 0] + 'Z';
  }
}
function parseShape(n) {
  const d = readShape(n);
  if (!d) return null;
  const path = SvgPath(d).abs().unshort().unarc();
  if (path.err) return null;
  const parts = [];
  let part;
  for (const [cmd, ...v] of path.segments) {
    const p = xy(v.at(-2), v.at(-1));
    if (cmd === 'M') {
      part = { nodes: [anchor(p)], closed: false };
      parts.push(part);
      continue;
    }
    if (!part) return null;
    const nodes = part.nodes,
      last = nodes.at(-1);
    if (cmd.toUpperCase() === 'Z') {
      part.closed = true;
      if (nodes.length > 1 && distance(last.p, nodes[0].p) < 1e-7) nodes[0].in = nodes.pop().in;
      continue;
    }
    if (cmd === 'H') {
      p.x = v[0];
      p.y = last.p.y;
    }
    if (cmd === 'V') p.x = last.p.x;
    const next = anchor(p);
    if (cmd === 'C') {
      last.out = xy(v[0], v[1]);
      next.in = xy(v[2], v[3]);
    }
    if (cmd === 'Q') {
      last.out = lerp(last.p, xy(v[0], v[1]), 2 / 3);
      next.in = lerp(p, xy(v[0], v[1]), 2 / 3);
    }
    nodes.push(next);
  }
  return parts.length ? parts : null;
}
function pathString(parts) {
  return parts
    .map(({ nodes, closed }) => {
      if (!nodes.length) return '';
      let d = 'M' + coord(nodes[0].p);
      for (let j = 1; j < nodes.length + Number(closed); j++) {
        const a = nodes[j - 1],
          b = nodes[j % nodes.length];
        d += ' C' + [a.out, b.in, b.p].map(coord).join(' ');
      }
      return d + (closed ? 'Z' : '');
    })
    .join(' ');
}
function syncShape(model) {
  if (model.node.localName !== 'path') {
    const old = model.node,
      n = document.createElementNS(ns, 'path');
    for (const a of old.attributes)
      if (
        ![
          'x',
          'y',
          'width',
          'height',
          'rx',
          'ry',
          'cx',
          'cy',
          'r',
          'x1',
          'x2',
          'y1',
          'y2',
          'points',
        ].includes(a.name)
      )
        n.setAttribute(a.name, a.value);
    old.replaceWith(n);
    model.node = n;
    if (old === selected) select(n);
  }
  delete model.node.dataset.compound;
  model.node.setAttribute('d', pathString(model.parts));
  drawNodes();
}
function smoothNode(part, i) {
  const list = part.nodes,
    a = list[i],
    count = list.length;
  const prev = part.closed || i ? list[(i + count - 1) % count].p : a.p;
  const next = part.closed || i < count - 1 ? list[(i + 1) % count].p : a.p;
  const tangent = minus(next, prev),
    unit = times(tangent, 1 / (lengthOf(tangent) || 1));
  a.in = minus(a.p, times(unit, distance(prev, a.p) / 3));
  a.out = plus(a.p, times(unit, distance(next, a.p) / 3));
}
function convertNodes(smooth) {
  if (!activeEdit()) return;
  const before = snapshot();
  for (const part of editing.parts)
    part.nodes.forEach((n, i) => {
      if (!editing.chosen.has(n)) return;
      if (smooth) smoothNode(part, i);
      else n.in = n.out = n.p;
    });
  syncShape(editing);
  remember(before);
}
function removeNodes() {
  if (!activeEdit() || !editing.chosen.size) return;
  const before = snapshot();
  for (const part of editing.parts) {
    part.nodes = part.nodes.filter((n) => !editing.chosen.has(n));
    if (part.nodes.length < 3) part.closed = false;
  }
  editing.parts = editing.parts.filter((p) => p.nodes.length >= 2);
  editing.chosen.clear();
  if (!editing.parts.length) {
    editing.node.remove();
    select(null);
    editing = null;
  } else syncShape(editing);
  remember(before);
}
// De Casteljau subdivision preserves the original curve on both sides.
function insertMidpoints(){
 const models=picked.map(node=>({node,parts:parseShape(node)}));
 if(!models.length||models.some(m=>!m.parts||layerBlocked(m.node)))return;
 const before=snapshot();
 setTool('select');
 for(const model of models){
  for(const part of model.parts){
   const nodes=part.nodes;
   part.nodes=nodes.flatMap((a,i)=>{
    if(nodes.length<2||(!part.closed&&i===nodes.length-1))return [a];
    return [a,splitAt(a,nodes[(i+1)%nodes.length],.5)];
   });
  }
  syncShape(model);
 }
 setPicked(models.map(m=>m.node));remember(before);
}
function splitAt(a, b, t) {
  const p = lerp(a.p, a.out, t),
    q = lerp(a.out, b.in, t),
    r = lerp(b.in, b.p, t);
  const left = lerp(p, q, t),
    right = lerp(q, r, t);
  a.out = p;
  b.in = r;
  return { in: left, out: right, p: lerp(left, right, t) };
}
function nearestSegment(model, screen) {
  let best = null;
  const matrix = model.node.getScreenCTM();
  for (const part of model.parts) {
    const nodes = part.nodes;
    for (let i = 0; i < nodes.length - 1 + Number(part.closed); i++) {
      const a = nodes[i],
        b = nodes[(i + 1) % nodes.length];
      const [p, u, v, q] = [a.p, a.out, b.in, b.p].map((x) => mapPoint(matrix, x));
      const evalAt = (t) => {
        const s = 1 - t;
        return distance(
          screen,
          xy(
            s * s * s * p.x + 3 * s * s * t * u.x + 3 * s * t * t * v.x + t * t * t * q.x,
            s * s * s * p.y + 3 * s * s * t * u.y + 3 * s * t * t * v.y + t * t * t * q.y,
          ),
        );
      };
      let t = 0,
        d = Infinity;
      for (let j = 0; j <= 24; j++) {
        const current = evalAt(j / 24);
        if (current < d) {
          d = current;
          t = j / 24;
        }
      }
      if (best && d > best.d + (distance(p, u) + distance(u, v) + distance(v, q)) / 8) continue;
      let lo = Math.max(0, t - 1 / 24),
        hi = Math.min(1, t + 1 / 24);
      for (let j = 0; j < 24; j++) {
        const l = (2 * lo + hi) / 3,
          r = (lo + 2 * hi) / 3;
        if (evalAt(l) < evalAt(r)) hi = r;
        else lo = l;
      }
      t = (lo + hi) / 2;
      d = evalAt(t);
      if (!best || d < best.d) best = { part, i, a, b, t, d };
    }
  }
  return best?.d <= 9 ? best : null;
}
function hitNode(model, p, handles = true) {
  const matrix = model.node.getScreenCTM();
  let hit = null;
  for (const part of model.parts)
    for (const n of part.nodes) {
      for (const key of handles && model.chosen.has(n) ? ['p', 'in', 'out'] : ['p']) {
        const d = distance(p, mapPoint(matrix, n[key]));
        if (d < 8 && (!hit || d < hit.d)) hit = { part, n, key, d };
      }
    }
  return hit;
}
function overlayItem(tag, properties) {
  const item = document.createElementNS(ns, tag);
  attrs(item, properties);
  $('nodes').append(item);
  return item;
}
function drawNodes() {
  const layer = $('nodes');
  layer.replaceChildren();
  const model = pathState || (activeEdit() ? editing : null);
  if (!model?.node.isConnected) return;
  $('handles').hidden = true;
  const r = layer.getBoundingClientRect(),
    m = model.node.getScreenCTM();
  m.e -= r.left;
  m.f -= r.top;
  const pixel = (p) => mapPoint(m, p);
  overlayItem('path', {
    d: pathString(model.parts),
    transform: 'matrix(' + [m.a, m.b, m.c, m.d, m.e, m.f] + ')',
    'vector-effect': 'non-scaling-stroke',
  });
  if (pathState && previewPoint && !strokeGesture) {
    const last = model.part.nodes.at(-1);
    if (last)
      overlayItem('path', {
        d: 'M' + coord(pixel(last.p)) + ' Q' + coord(pixel(last.out)) + ' ' + coord(pixel(previewPoint)),
        'stroke-dasharray': '4 3',
      });
  }
  for (const part of model.parts)
    for (const n of part.nodes) {
      const p = pixel(n.p),
        chosen = model.chosen.has(n);
      if (chosen)
        for (const key of ['in', 'out']) {
          const h = pixel(n[key]);
          if (distance(p, h) < 1) continue;
          overlayItem('line', { x1: p.x, y1: p.y, x2: h.x, y2: h.y });
          overlayItem('circle', { cx: h.x, cy: h.y, r: 3.6, 'data-handle': key });
        }
      overlayItem('rect', {
        x: p.x - 3.5,
        y: p.y - 3.5,
        width: 7,
        height: 7,
        'data-point': chosen ? 'selected' : 'normal',
      });
    }
}
function finishPath() {
  if (pathState?.part.nodes.length === 1) pathState.node.remove();
  previewPoint = null;
  pathState = null;
  if ($('nodes')) drawNodes();
}
function endPen() {
  const n = pathState?.node;
  finishPath();
  setTool('select');
  if (n?.isConnected) select(n);
}
function pathDrag(e, before, move, done) {
  strokeGesture = { id: e.pointerId, before, move, done };
  paper.setPointerCapture(e.pointerId);
}
function endpointAt(screen) {
  for (const node of [...svg.querySelectorAll('path')].reverse()) {
    if (
      node === pathState?.node ||
      node.closest('g[data-live]') ||
      (isolatedPaint && !isolatedPaint.contains(node)) ||
      node.closest('defs,clipPath,mask,symbol') ||
      !node.getClientRects().length
    )
      continue;
    const r = node.getBoundingClientRect();
    if (screen.x < r.left - 9 || screen.x > r.right + 9 || screen.y < r.top - 9 || screen.y > r.bottom + 9)
      continue;
    const parts = parseShape(node);
    if (parts?.length !== 1 || parts[0].closed || parts[0].nodes.length < 2) continue;
    const part = parts[0],
      matrix = node.getScreenCTM();
    for (const n of [part.nodes[0], part.nodes.at(-1)]) {
      if (distance(screen, mapPoint(matrix, n.p)) < 8) return { node, part, parts, n, matrix };
    }
  }
}
function reversePart(part) {
  part.nodes.reverse();
  for (const n of part.nodes) [n.in, n.out] = [n.out, n.in];
}
function startPath(e, p, before) {
  const screen = xy(e.clientX, e.clientY);
  if ((e.metaKey || e.ctrlKey) && pathState) {
    endPen();
    return;
  }
  const endpoint = endpointAt(screen);
  if (!pathState) {
    if (endpoint) {
      const { node, part, parts, n, matrix } = endpoint;
      if (n === part.nodes[0]) reversePart(part);
      pathState = { node, part, parts, before, chosen: new Set([n]), resumed: true };
      drawNodes();
      pathDrag(
        e,
        before,
        (v) => {
          const q = mapPoint(matrix.inverse(), xy(v.clientX, v.clientY));
          n.out = v.shiftKey ? constrained(n.p, q) : q;
          drawNodes();
        },
        () => {},
      );
      return;
    }
    const node = document.createElementNS(ns, 'path');
    attrs(node, {
      fill: 'none',
      stroke: $('stroke').value,
      'stroke-width': +$('weight').value || 3,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    appendToLayer(node);
    const part = { nodes: [], closed: false };
    pathState = { node, part, parts: [part], before, chosen: new Set() };
  }
  const model = pathState,
    part = model.part,
    list = part.nodes,
    matrix = model.node.getScreenCTM(),
    inverse = matrix.inverse();
  const prev = list.at(-1),
    first = list[0],
    close = list.length >= 2 && distance(screen, mapPoint(matrix, first.p)) <= 9;
  if (!close && prev && distance(screen, mapPoint(matrix, prev.p)) <= 6) {
    if (tool === 'curvature') {
      prev.in = prev.out = prev.p;
      prev.corner = true;
      syncShape(model);
      remember(before);
    } else {
      prev.out = prev.p;
      drawNodes();
      pathDrag(
        e,
        before,
        (v) => {
          const q = mapPoint(inverse, xy(v.clientX, v.clientY));
          prev.out = v.shiftKey ? constrained(prev.p, q) : q;
          drawNodes();
        },
        () => {},
      );
    }
    return;
  }
  if (!close && endpoint && prev) {
    if (endpoint.n !== endpoint.part.nodes[0]) reversePart(endpoint.part);
    const toLocal = inverse.multiply(endpoint.matrix);
    for (const n of endpoint.part.nodes) {
      for (const k of ['p', 'in', 'out']) n[k] = mapPoint(toLocal, n[k]);
      list.push(n);
    }
    endpoint.node.remove();
    model.chosen = new Set([list.at(-1)]);
    syncShape(model);
    remember(model.resumed || list.length - endpoint.part.nodes.length > 1 ? before : model.before);
    return;
  }
  const pos = mapPoint(inverse, screen);
  const n = close ? first : anchor(e.shiftKey && prev ? constrained(prev.p, pos) : pos);
  if (close) part.closed = true;
  else list.push(n);
  model.chosen = new Set([n]);
  previewPoint = null;
  if (tool === 'curvature' && !e.altKey) {
    for (let j = Math.max(0, list.length - 2); j < list.length; j++) if (!list[j].corner) smoothNode(part, j);
    if (close && !first.corner) smoothNode(part, 0);
  } else if (tool === 'curvature') n.corner = true;
  syncShape(model);
  let lastDrag = pos;
  pathDrag(
    e,
    before,
    (v) => {
      let q = mapPoint(inverse, xy(v.clientX, v.clientY));
      if (space && !close) {
        translateAnchor(n, n, minus(q, lastDrag));
        lastDrag = q;
        syncShape(model);
        return;
      }
      lastDrag = q;
      if (v.shiftKey) q = constrained(n.p, q);
      if (distance(mapPoint(matrix, n.p), mapPoint(matrix, q)) < 2) return;
      if (!close) n.out = q;
      if (close || !v.altKey) n.in = minus(times(n.p, 2), q);
      else n.in = n.p;
      syncShape(model);
    },
    () => {
      if (list.length > 1) attachBoundary(model.node);
      if (list.length > 1)
        remember(
          list.length === 2 && !close && model.parts.length === 1 && !model.resumed ? model.before : before,
        );
      if (close) endPen();
    },
  );
}
function translateAnchor(n, base, d) {
  for (const k of ['p', 'in', 'out']) n[k] = plus(base[k], d);
}
function directDown(e, before) {
  const screen = xy(e.clientX, e.clientY);
  let model = activeEdit() ? editing : null;
  let hit = model && hitNode(model, screen);
  let seg = !hit && model ? nearestSegment(model, screen) : null;
  if (!hit && !seg) {
    let n = e.target;
    if (n.hasAttribute('data-edge'))
      n = n.parentNode.querySelector('[data-source="' + n.dataset.owner + '"]') || n;
    if (n.hasAttribute('data-face')) {
      select(n.parentNode);
      editing = null;
      drawNodes();
      return true;
    }
    if (!['path', 'rect', 'ellipse', 'circle', 'line', 'polygon', 'polyline'].includes(n.localName)) {
      editing = null;
      drawNodes();
      return tool !== 'direct';
    }
    const parts = parseShape(n);
    if (!parts) return tool !== 'direct';
    select(n);
    model = editing = { node: n, parts, chosen: new Set() };
    hit = hitNode(model, screen);
    if (!hit) seg = nearestSegment(model, screen);
  }
  if (!model) return false;
  const inv = model.node.getScreenCTM().inverse(),
    start = mapPoint(inv, screen);
  if (tool === 'removePoint' && hit) {
    model.chosen = new Set([hit.n]);
    removeNodes();
    return true;
  }
  if ((tool === 'addPoint' || e.metaKey || e.ctrlKey) && seg) {
    const n = splitAt(seg.a, seg.b, seg.t);
    seg.part.nodes.splice(seg.i + 1, 0, n);
    model.chosen = new Set([n]);
    syncShape(model);
    remember(before);
    return true;
  }
  if (tool === 'addPoint' || tool === 'removePoint') {
    drawNodes();
    return true;
  }
  if (hit && tool === 'convert') {
    model.chosen = new Set([hit.n]);
    let moved = false;
    pathDrag(
      e,
      before,
      (v) => {
        const n = hit.n,
          q = mapPoint(inv, xy(v.clientX, v.clientY));
        moved = true;
        n.out = v.shiftKey ? constrained(n.p, q) : q;
        if (!v.altKey) n.in = minus(times(n.p, 2), n.out);
        syncShape(model);
      },
      () => {
        if (!moved) convertNodes(false);
        else remember(before);
      },
    );
    drawNodes();
    return true;
  }
  if (tool === 'smooth' || (tool === 'pen' && e.altKey)) {
    const visited = new Set();
    function soften(point) {
      const matrix = model.node.getScreenCTM();
      for (const part of model.parts)
        part.nodes.forEach((n, i) => {
          if (!visited.has(n) && distance(point, mapPoint(matrix, n.p)) <= smoothRadius) {
            visited.add(n);
            smoothNode(part, i);
          }
        });
      if (visited.size) {
        model.chosen = visited;
        syncShape(model);
      }
    }
    soften(screen);
    pathDrag(
      e,
      before,
      (v) => soften(xy(v.clientX, v.clientY)),
      () => remember(before),
    );
    return true;
  }
  if (!hit && !seg) {
    model.chosen.clear();
    drawNodes();
    syncWorkspace();
    return true;
  }
  if (hit?.key === 'p' && e.shiftKey) {
    if (model.chosen.has(hit.n)) {
      model.chosen.delete(hit.n);
      syncWorkspace();
      return true;
    }
    model.chosen.add(hit.n);
  } else if (hit && !model.chosen.has(hit.n)) model.chosen = new Set([hit.n]);
  else if (seg) model.chosen = new Set([seg.a, seg.b]);
  const originals = [...model.chosen].map((n) => [n, structuredClone(n)]);
  syncWorkspace();
  pathDrag(
    e,
    before,
    (v) => {
      const q = mapPoint(inv, xy(v.clientX, v.clientY)),
        delta = minus(q, start);
      if (distance(screen, xy(v.clientX, v.clientY)) < 1) return;
      if (hit && hit.key !== 'p') {
        const { n, key } = hit,
          opposite = key === 'in' ? 'out' : 'in',
          base = originals.find(([a]) => a === n)[1];
        const a = minus(base[key], n.p),
          b = minus(base[opposite], n.p);
        const linked =
          a.x * b.x + a.y * b.y < 0 && Math.abs(a.x * b.y - a.y * b.x) < 1e-5 * lengthOf(a) * lengthOf(b);
        n[key] = v.shiftKey ? constrained(n.p, q) : q;
        const d = minus(n[key], n.p);
        n[opposite] =
          !v.altKey && (linked || v.metaKey || v.ctrlKey)
            ? minus(n.p, times(d, v.metaKey || v.ctrlKey ? 1 : lengthOf(b) / (lengthOf(d) || 1)))
            : base[opposite];
      } else if (seg && tool === 'reshape') {
        const t = clamp(seg.t, 0.05, 0.95),
          shift = times(delta, 1 / (3 * t * (1 - t)));
        seg.a.out = plus(originals[0][1].out, shift);
        seg.b.in = plus(originals[1][1].in, shift);
      } else
        for (const [n, base] of originals)
          translateAnchor(n, base, v.shiftKey ? minus(constrained(start, q), start) : delta);
      syncShape(model);
    },
    () => {
      remember(before);
      syncWorkspace();
    },
  );
  return true;
}
function drawingKey(e) {
  if (strokeGesture && e.key === ' ') {
    space = true;
    e.preventDefault();
    return;
  }
  if (
    e.defaultPrevented ||
    strokeGesture ||
    drag ||
    $('modal').open ||
    ['INPUT', 'SELECT'].includes(e.target.tagName)
  )
    return;
  const k = e.key.toLowerCase();
  if (e.ctrlKey || e.metaKey) return;
  const shortcut =
    { '+': 'addPoint', '-': 'removePoint', '~': 'curvature' }[k] ||
    (e.shiftKey && { c: 'convert', b: 'reshape', n: 'smooth' }[k]);
  if (shortcut) {
    e.preventDefault();
    setTool(shortcut);
    return;
  }
  if (pathState && ['delete', 'backspace'].includes(k)) {
    e.preventDefault();
    const model = pathState,
      list = model.part.nodes;
    if (list.length === 1) {
      finishPath();
      return;
    }
    const before = snapshot();
    if (list.length === 2) {
      model.node.remove();
      finishPath();
    } else {
      list.pop();
      model.chosen = new Set([list.at(-1)]);
      syncShape(model);
    }
    remember(before);
    return;
  }
  if (!activeEdit() || !editing.chosen.size) return;
  if (['delete', 'backspace'].includes(k)) {
    e.preventDefault();
    removeNodes();
    return;
  }
  if (k.startsWith('arrow')) {
    e.preventDefault();
    const before = snapshot(),
      d = e.shiftKey ? 10 : 1;
    const v = xy(
      k === 'arrowleft' ? -d : k === 'arrowright' ? d : 0,
      k === 'arrowup' ? -d : k === 'arrowdown' ? d : 0,
    );
    for (const n of editing.chosen) translateAnchor(n, n, v);
    syncShape(editing);
    remember(before);
  }
}
document.addEventListener('keydown', drawingKey, true);
function finishFreehand(node, raw, brush) {
  if (raw.length < 2) return;
  const tolerance = (0.4 + fidelity * 0.045) / camera.k;
  const keep = new Set([0, raw.length - 1]),
    pending = [[0, raw.length - 1]];
  while (pending.length) {
    const [lo, hi] = pending.pop(),
      a = raw[lo],
      b = raw[hi],
      v = minus(b, a);
    let far = -1,
      max = tolerance;
    for (let i = lo + 1; i < hi; i++) {
      const q = minus(raw[i], a),
        t = clamp((v.x * q.x + v.y * q.y) / (v.x * v.x + v.y * v.y || 1), 0, 1);
      const d = distance(raw[i], lerp(a, b, t));
      if (d > max) {
        max = d;
        far = i;
      }
    }
    if (far >= 0) {
      keep.add(far);
      pending.push([lo, far], [far, hi]);
    }
  }
  const nodes = raw.filter((_, i) => keep.has(i)).map(anchor);
  const closed =
    !brush && (autoClose && nodes.length > 3 && distance(nodes[0].p, nodes.at(-1).p) * camera.k < 8);
  if (closed && nodes.length > 3 && distance(nodes[0].p, nodes.at(-1).p) * camera.k < 2) nodes.pop();
  const part = { nodes, closed };
  if (fidelity > 0) nodes.forEach((_, i) => smoothNode(part, i));
  node.setAttribute('d', pathString([part]));
  if (brush) {
    const samples = [];
    let arc=0;
    raw.forEach((p,i)=>{
      if(i)arc+=distance(p,raw[i-1]);
      if(p.pressure!=null)samples.push([arc,p.pressure]);
    });
    for(const pt of samples)pt[0]/=arc||1;
    paintBrush(node,{...brushDefaults,style:brushStyle,pressure:pressureEnabled,
      size:brushDefaults.size || +node.getAttribute('stroke-width'),line:node.getAttribute('d'),samples});
  }
}
let fidelity = 45,
  smoothRadius = 26,
  autoClose = true;
function drawingControls() {
  if (tool === 'pen' || tool === 'brush') {
    const label = document.createElement('label'),
      slider = document.createElement('input'),
      out = document.createElement('span');
    slider.type = 'range';
    slider.value = fidelity;
    slider.setAttribute('aria-label', 'Smoothing');
    slider.oninput = () => {
      fidelity = +slider.value;
      out.textContent = fidelity + '%';
    };
    slider.oninput();
    label.append('Smoothing', slider, out);
    $('actions').replaceChildren(label);
    const check = document.createElement('input'),
      text = document.createElement('label');
    check.type = 'checkbox';
    check.checked = autoClose;
    check.style.width = 'auto';
    check.onchange = () => (autoClose = check.checked);
    text.append(check, 'Auto-close');
    if (tool === 'brush') brushControls();
    else $('actions').append(text);
  }
  if (tool === 'nib' || tool === 'curvature') {
    $('actions').replaceChildren(
      btn('Finish Path', endPen),
      btn('Close Path', () => {
        if (!pathState || pathState.part.nodes.length < 2) return;
        const before = snapshot();
        pathState.part.closed = true;
        syncShape(pathState);
        endPen();
        remember(before);
      }),
    );
    $('hint').textContent = toolInfo[tool][0] + ' · Click to add points, Enter to finish';
  }
  if (tool === 'smooth') {
    const label = document.createElement('label'),
      input = document.createElement('input');
    input.type = 'number';
    input.min = 8;
    input.max = 160;
    input.value = smoothRadius;
    input.onchange = () => {
      smoothRadius = clamp(+input.value, 8, 160);
      input.value = smoothRadius;
    };
    label.append('Radius', input, 'px');
    $('actions').replaceChildren(label);
  }
  if (!activeEdit()) return;
  const count = editing.chosen.size;
  $('selection').textContent = count ? count + (count === 1 ? ' anchor' : ' anchors') : 'Path';
  for (const id of ['quick', 'context', 'actions']) {
    if (id === 'actions' && tool === 'smooth') continue;
    const buttons = [
      btn('Corner', () => convertNodes(false)),
      btn('Smooth', () => convertNodes(true)),
      btn('Remove', removeNodes),
    ];
    buttons.forEach((b) => (b.disabled = !count));
    $(id).replaceChildren(
      ...buttons,
      btn('Done', () => setTool('select')),
    );
  }
  $('context').hidden = !count;
  $('hint').textContent = count
    ? 'Shift: constrain or select more · Option: split handles'
    : 'Select an anchor or drag a segment';
}
// Variable-width brushes finish as editable, closed vector outlines.
let brushStyle = 'Round',
  pressureEnabled = true;
function brushControls() {
  const style = document.createElement('select');
  style.setAttribute('aria-label', 'Brush style');
  for (const name of brushKinds) style.add(new Option(name, name));
  style.value = brushStyle;
  style.onchange = () => (brushStyle = style.value);
  const pressure = document.createElement('input'),
    label = document.createElement('label');
  pressure.type = 'checkbox';
  pressure.checked = pressureEnabled;
  pressure.onchange = () => (pressureEnabled = pressure.checked);
  pressure.style.width = 'auto';
  label.append(pressure, 'Pen pressure');
  $('actions').prepend(style, btn('Brush…',()=>brushDialog()), label);
}

const brushKinds=['Round','Taper','Calligraphy','Art','Scatter','Pattern'];
let brushDefaults={angle:-38,roundness:22,spacing:15,scatter:80,profile:'Uniform',motif:'Leaf',reverse:false};
function brushHash(n){
 let h=0;
 for(const c of n.getAttribute('d')||'')h=(Math.imul(h,31)+c.charCodeAt(0))|0;
 return String(h);
}
// Sample in path-length space so stamp placement is independent of pointer speed.
function paintBrush(n,s){
 const old=n.getAttribute('fill')||'';
 const striped=old.startsWith('url(#stripe-');
 if(striped && n.ownerSVGElement){
  const owner=n.ownerSVGElement;
  if(![...owner.querySelectorAll('[fill]')].some(a=>a!==n&&a.getAttribute('fill')===old))document.getElementById(old.slice(5,-1))?.remove();
 }
 const ink=striped?n.dataset.baseInk:n.getAttribute('fill')==='none'?n.getAttribute('stroke'):n.getAttribute('fill');
 attrs(n,{d:s.line,fill:'none',stroke:ink,'stroke-width':s.size,'stroke-linecap':'round'});
 const length=n.getTotalLength();
 if(!length)return;
 // Bound native path measurements even for dense repeating patterns.
 const steps=clamp(Math.ceil(length/2),32,4096);
 const table=Array.from({length:steps+1},(_,i)=>n.getPointAtLength(i*length/steps));
 const at=t=>{
  const u=clamp(t,0,1)*steps,i=Math.min(steps-1,Math.floor(u));
  return lerp(table[i],table[i+1],u-i);
 };
 function frame(t){
  const p=at(t),a=at(t-.001),b=at(t+.001),angle=Math.atan2(b.y-a.y,b.x-a.x);
  const x=Math.cos(angle),y=Math.sin(angle);
  function point(dx,dy){return [+(p.x+x*dx-y*dy).toFixed(3),+(p.y+y*dx+x*dy).toFixed(3)].join(',')}
  return {angle,point};
 }
 function width(t){
  const u=s.reverse?1-t:t;
  let w=s.size*({Uniform:1,Swell:.2+2.8*Math.min(u,1-u),Rise:.2+1.4*u,Fall:1.6-1.4*u}[s.profile]);
  if(s.profile==='Custom' && s.widths){
   const j=Math.min(3,Math.floor(u*4));
   w=s.size*(s.widths[j]+(s.widths[j+1]-s.widths[j])*(u*4-j));
  }
  if(s.pressure && s.samples.length){
   let i=0,j=s.samples.length-1;
   while(i<j){const mid=(i+j)>>1;if(s.samples[mid][0]<t)i=mid+1;else j=mid}
   const a=s.samples[Math.max(0,i-1)],b=s.samples[i];
   w*=.12+1.45*(a[1]+(b[1]-a[1])*clamp((t-a[0])/(b[0]-a[0]||1),0,1));
  }
  return w;
 }
 const shapes=[];
 if(s.style==='Scatter'||s.style==='Pattern'){
  const count=clamp(Math.round(length/(s.size*1.55*(1+s.spacing/100))),1,4096);

  for(let i=0;i<count;i++){
   const t=(i+.5)/count,f=frame(t),w=width(t);
   const noise=Math.sin((i+1)*78.233)*43758.545;
   const shift=s.style==='Scatter'?(2*(noise-Math.floor(noise))-1)*s.size*s.scatter/100:0;
   const prev=frame(i/count).angle,next=frame((i+1)/count).angle;
   const bend=s.style==='Pattern'&&s.corner&&s.corner!=='Repeat'&&Math.cos(next-prev)<.707107;
   const motif=bend?s.corner:s.style==='Pattern' && i===0 && s.start && s.start!=='Repeat'?s.start:
    s.style==='Pattern' && i===count-1 && s.end && s.end!=='Repeat'?s.end:s.motif;
   const tile=motif==='Custom'?s.tile:null;
   const vertices=tile?tile.length:motif==='Diamond'?4:24;
   const points=[];
   for(let k=0;k<vertices;k++){
    const a=2*Math.PI*k/vertices,x=Math.cos(a)*(s.reverse?-1:1);
    const dx=tile?tile[k][0]*s.size*1.55*(s.reverse?-1:1):x*s.size*(motif==='Dot'?.5:.775);
    const dy=shift+w*(tile?tile[k][1]:.5*Math.sin(a)*(motif==='Leaf'?Math.abs(Math.sin(a))*(1-.5*Math.cos(a)):1));
    points.push(s.style==='Scatter'||bend?f.point(dx,dy):frame(t+dx/length).point(0,dy));
   }
   shapes.push(points);
  }
 }else if(s.style!=='Round'||s.profile!=='Uniform'||(s.pressure&&s.samples.length)){
  const count=clamp(Math.ceil(length/2),32,4096);
  function ribbon(lo,hi){
   const left=[],right=[];
   for(let i=0;i<=count;i++){
    const t=i/count,u=s.reverse?1-t:t,f=frame(t);
    let w=width(t);
    if(s.style==='Taper')w*=.025+.975*Math.sin(Math.PI*t)**.7;
    if(s.style==='Art')w*=Math.sin(Math.PI*u)**.55*(1.45-u);
    if(s.style==='Calligraphy'){
     const a=s.angle*Math.PI/180-f.angle;
     w*=Math.hypot(Math.sin(a),Math.cos(a)*s.roundness/100);
    }
    left.push(f.point(0,lo*w));right.push(f.point(0,hi*w));
   }
   shapes.push(left.concat(right.reverse()));
  }
  if(s.style==='Art'){ribbon(-.5,.18);ribbon(.24,.4);ribbon(.46,.5)}
  else ribbon(-.5,.5);
 }
 if(shapes.length)attrs(n,{d:shapes.map(a=>'M'+a.join('L')+'Z').join(''),fill:ink,stroke:'none','stroke-width':0});
 if(s.striped&&shapes.length>1)brushColors(n,s,shapes,ink);
 n.dataset.brush=JSON.stringify(s);n.dataset.brushHash=brushHash(n);
}
$('brushEdit').onclick=()=>brushDialog(selected);
function brushDialog(target,draft){
 const s=draft??(target?JSON.parse(target.dataset.brush):{...brushDefaults,style:brushStyle,pressure:pressureEnabled,size:brushDefaults.size||+$('weight').value||14});
 const root=document.createElement('div');
 root.className='brushStudio';
 root.innerHTML='<svg viewBox="0 0 430 145"><path stroke="#f6f6fa" fill="none"/></svg><div class="typeFields"></div><div class="gradFooter"></div>';
 dialog('Brush settings',root);
 const fields=root.querySelector('.typeFields');
 function field(label,key,options,min,max,styles){
  const l=document.createElement('label'),el=document.createElement(options?'select':'input');
  l.textContent=label;el.setAttribute('aria-label',label);
  if(styles)l.dataset.styles=styles;
  if(options){for(const v of options)el.add(new Option(v,v));el.value=s[key]}
  else if(min!=null)Object.assign(el,{type:'number',min,max,step:'any',value:s[key],required:true});
  else Object.assign(el,{type:'checkbox',checked:s[key]});
  el.oninput=()=>{
   if(!el.checkValidity())return;
   s[key]=options?el.value:min!=null?+el.value:el.checked;update();
  };
  l.append(el);fields.append(l);return el;
 }
 field('Brush','style',brushKinds);
 field('Size','size',null,1,160);
 const profile=field('Width profile','profile',['Uniform','Swell','Rise','Fall','Custom']);
 field('Pen pressure','pressure');
 field('Angle °','angle',null,-90,90,'Calligraphy');
 field('Roundness %','roundness',null,3,100,'Calligraphy');
 const motifs=['Leaf','Diamond','Dot'];
 if(s.tile)motifs.push('Custom');
 field('Motif','motif',motifs,null,null,'Scatter Pattern');
 for(const key of ['start','corner','end']){
  s[key]??='Repeat';
  field(key==='start'?'Start tile':key==='corner'?'Corner tile':'End tile',key,['Repeat',...motifs],null,null,'Pattern');
 }
 field('Spacing %','spacing',null,0,250,'Scatter Pattern');
 field('Scatter %','scatter',null,0,250,'Scatter');
 field('Reverse','reverse');
 field('Two colors','striped',null,null,null,'Pattern Scatter Art');
 s.accent??='#ff704d';
 const accent=field('Accent','accent',null,null,null,'Pattern Scatter Art');
 accent.type='color';accent.value=s.accent;accent.oninput=()=>{s.accent=accent.value;update()};
 const graph=document.createElement('div');
 graph.className='widthGraph';
 root.insertBefore(graph,root.lastChild);
 const handles=[];
 for(let i=0;i<5;i++){
  const h=document.createElement('input');h.type='range';h.min=2;h.max=300;
  h.setAttribute('aria-label','Width at '+i*25+'%');
  h.oninput=()=>{
   s.widths=handles.map(a=>a.value/100);
   s.profile=profile.value='Custom';update();
  };
  const label=document.createElement('label');label.textContent=i*25+'%';
  label.prepend(h);handles.push(h);graph.append(label);
 }
 const shelf=document.createElement('div');shelf.className='brushShelf';
 const picker=document.createElement('select');picker.setAttribute('aria-label','Saved brushes');
 const key='vectenvo.brushes.v1';
 let library=[];
 try{library=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
 function refreshShelf(){
  picker.replaceChildren(new Option('Saved brushes',''));
  library.forEach(({name},i)=>picker.add(new Option(name,i)));
 }
 function persist(next){
  try{localStorage.setItem(key,JSON.stringify(next));library=next;refreshShelf();return true}
  catch{alert('Could not save brushes in this browser.');return false}
 }
 picker.onchange=()=>{
  if(picker.value==='')return;
  const preset=library[+picker.value];
  modal.close();brushDialog(target,{...structuredClone(preset.settings),line:s.line,samples:s.samples});modal.querySelector(".brushShelf select").value=picker.value;
 };
 shelf.append(picker,btn('Save preset',()=>{
  const name=prompt('Brush name')?.trim();
  if(!name)return;
  const {line,samples,...settings}=s;
  if(persist([...library,{name,settings:structuredClone(settings)}]))picker.value=library.length-1;
 }),btn('Delete preset',()=>{
  if(picker.value!=='' && confirm('Delete this saved brush?'))persist(library.filter((_,i)=>i!==+picker.value));
 }));
 refreshShelf();root.prepend(shelf);brushExchange(root,()=>library,persist);
 function update(){
  for(const l of fields.querySelectorAll('[data-styles]'))l.hidden=!l.dataset.styles.includes(s.style);
  const levels={Uniform:[1,1,1,1,1],Rise:[.2,.55,.9,1.25,1.6],Fall:[1.6,1.25,.9,.55,.2],Swell:[.2,.9,1.6,.9,.2]};
  s.widths??=[1,1,1,1,1];
  handles.forEach((h,i)=>{
   h.value=Math.round(100*(levels[s.profile]||s.widths)[i]);h.title=h.value+'%';
  });
  const preview=root.querySelector('path');
  const scale=Math.min(1,48/s.size);
  preview.setAttribute('transform','translate(0 72) scale('+scale+')');
  paintBrush(preview,{...s,line:'M'+30/scale+' 0 C'+140/scale+' -120 '+290/scale+' 120 '+400/scale+' 0',samples:s.samples||[]});
 }
 root.lastChild.append(btn('Cancel',()=>modal.close()),btn(target?'Apply stroke':'Use brush',()=>{
  for(const el of fields.querySelectorAll('label:not([hidden]) input'))if(!el.reportValidity())return;
  modal.close();
  if(target){
   const before=snapshot();paintBrush(target,s);select(target);remember(before);
  }else{
   const {style,pressure,...rest}=s;
   brushDefaults=rest;brushStyle=style;pressureEnabled=pressure;setTool("brush");drawingControls();
  }
 }));
 update();
}

$('captureBrush').onclick=()=>{
 const path=selected,length=path.getTotalLength();
 if(!length)return;
 const matrix=svg.getScreenCTM().inverse().multiply(path.getScreenCTM());
 const points=Array.from({length:96},(_,i)=>path.getPointAtLength(length*i/96).matrixTransform(matrix));
 const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
 const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
 if(!w||!h)return;
 const tile=points.map(p=>[(p.x-x)/w-.5,(p.y-y)/h-.5]);
 brushDialog(null,{...brushDefaults,style:'Pattern',size:brushDefaults.size||24,pressure:pressureEnabled,motif:'Custom',tile});
};

// Compute in screen space so the two segments can have different parent transforms.
function trimLineEnds(){
 const lines=[...picked];
 if(lines.length!==2||lines.some(n=>n.localName!=='line'||layerBlocked(n)))return;
 const [[a,b],[c,d]]=lines.map(n=>[1,2].map(i=>
  new DOMPoint(n['x'+i].baseVal.value,n['y'+i].baseVal.value).matrixTransform(n.getScreenCTM())));
 const dx=b.x-a.x,dy=b.y-a.y,ex=d.x-c.x,ey=d.y-c.y,det=dx*ey-dy*ex;
 if(Math.abs(det)<1e-10)return;
 const t=((c.x-a.x)*ey-(c.y-a.y)*ex)/det,u=((c.x-a.x)*dy-(c.y-a.y)*dx)/det;
 if(!(t>0&&t<1&&u>0&&u<1))return;
 const before=snapshot(),point=new DOMPoint(a.x+t*dx,a.y+t*dy);
 for(const n of lines){
  const q=point.matrixTransform(n.getScreenCTM().inverse());
  attrs(n,{x2:q.x,y2:q.y});
 }
 setPicked(lines);remember(before);
}
