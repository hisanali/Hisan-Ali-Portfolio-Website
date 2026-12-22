'use strict';
// Keep selection outside the exported document. 'selected' is the key object.
let picked = [],
  selectionDrag = null,
  reference = 4,
  customPivot = null;
const transformTools = ['select', 'move', 'rotate', 'scale', 'reflect', 'shear', 'free'];
const objects = () =>
  layerContents(groupScope()).filter(
    (n) =>
      !layerBlocked(n) && (!isolatedPaint || n === isolatedPaint) &&
      n instanceof SVGGraphicsElement &&
      !['defs', 'mask', 'clipPath', 'symbol'].includes(n.localName) &&
      getComputedStyle(n).display !== 'none',
  );
function setPicked(nodes, key = nodes.at(-1)) {
  const list = [...new Set(nodes)].filter((n) => svg.contains(n));
  select(list.includes(key) ? key : list.at(-1) || null, list);
}
function togglePick(n) {
  setPicked(picked.includes(n) ? picked.filter((x) => x !== n) : [...picked, n]);
}
function unionBox(nodes = picked) {
  const rs = nodes.map((n) => n.getBoundingClientRect());
  const left = Math.min(...rs.map((r) => r.left)),
    top = Math.min(...rs.map((r) => r.top));
  return new DOMRect(
    left,
    top,
    Math.max(...rs.map((r) => r.right)) - left,
    Math.max(...rs.map((r) => r.bottom)) - top,
  );
}
function worldBox(nodes = picked) {
  const r = unionBox(nodes),
    m = svg.getScreenCTM().inverse(),
    p = new DOMPoint(r.x, r.y).matrixTransform(m);
  return new DOMRect(p.x, p.y, r.width * m.a, r.height * m.d);
}
function pivot(r = worldBox()) {
  return (
    customPivot || {
      x: r.x + ((reference % 3) * r.width) / 2,
      y: r.y + (Math.floor(reference / 3) * r.height) / 2,
    }
  );
}
function aroundPoint(p, m) {
  return new DOMMatrix().translate(p.x, p.y).multiply(m).translate(-p.x, -p.y);
}
function matrixString(m) {
  return 'matrix(' + [m.a, m.b, m.c, m.d, m.e, m.f].map((x) => +x.toFixed(10)).join(' ') + ')';
}
function transformBase(n) {
  const parent = svg.getScreenCTM().inverse().multiply(n.parentNode.getScreenCTM());
  return { n, parent: DOMMatrix.fromMatrix(parent), original: n.getAttribute('transform') || '' };
}
function writeMatrix({ n, parent, original }, matrix) {
  const local = parent.inverse().multiply(matrix).multiply(parent);
  n.setAttribute('transform', matrixString(local) + ' ' + original);
  if(n.transform.baseVal.numberOfItems>12)n.transform.baseVal.consolidate();
}
function ordered() {
  return [...picked].sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1));
}
function clonePicks() {
  const copies = ordered().map((n) => {
    const c = n.cloneNode(true);
    renewPaintRefs(c);
    c.removeAttribute('id');
    c.removeAttribute('data-selected');
    n.parentNode.append(c);
    return c;
  });
  setPicked(copies);
}
function recordTransform(m, copy) {
  if (docs[current]) docs[current].repeat = { m, copy };
}
function applyMatrix(m, copy = false) {
  if (!picked.length || !Number.isFinite(m.a * m.d - m.b * m.c) || Math.abs(m.a * m.d - m.b * m.c) < 1e-10)
    return;
  const before = snapshot();
  if (copy) clonePicks();
  for (const n of picked) writeMatrix(transformBase(n), m);
  recordTransform(m, copy);
  remember(before);
}
function again() {
  const last = docs[current]?.repeat;
  if (last) applyMatrix(last.m, last.copy);
}
function groupItems() {
  const list = ordered(),
    top = list.at(-1);
  if (list.length < 2 || !list.every((n) => n.parentNode === top.parentNode)) return;
  const before = snapshot(),
    g = document.createElementNS(ns, 'g');
  top.after(g);
  g.append(...list);
  select(g);
  remember(before);
}
function ungroupItems() {
  if(picked.some(n=>n.dataset.repeatPlan)){openRepeat();return}
  if(picked.some(n=>n.dataset.veClip))return releaseClip();
  if(picked.some(n=>n.dataset.veMask)){ $('hint').textContent='Release the mask first.';return; }
  if(picked.some(n=>n.dataset.appearance)){
    $('hint').textContent='Use Appearance & effects to restore the base or expand layers.';
    return;
  }
  if (picked.some((n) => n.hasAttribute('data-live'))) {
    $('hint').textContent = 'Use Expand Paint or Release Paint.';
    return;
  }
  const before = snapshot(),
    out = [];
  for (const g of ordered()) {
    if (g.localName !== 'g') {
      out.push(g);
      continue;
    }
    for (const n of [...g.children]) {
      n.setAttribute(
        'transform',
        (g.getAttribute('transform') || '') + ' ' + (n.getAttribute('transform') || ''),
      );
      for (const k of ['fill', 'stroke', 'stroke-width', 'fill-rule'])
        if (g.hasAttribute(k) && !n.hasAttribute(k)) n.setAttribute(k, g.getAttribute(k));
      g.before(n);
      out.push(n);
    }
    g.remove();
  }
  setPicked(out);
  remember(before);
}
function stackSelection(front) {
  const before = snapshot(),
    list = ordered();
  for (const n of front ? list : list.reverse())
    if (front) n.parentNode.append(n);
    else n.parentNode.prepend(n);
  remember(before);
}
function selectionDown(e, node, before) {
  if (!transformTools.includes(tool)) return false;
  const start = point(e);
  if (!svg.contains(node)) node = paper;
  if(node!==paper)node=scopeItem(node)||paper;
  const empty = node === svg || node === paper;
  if (e.altKey && empty && selected && tool !== 'select' && tool !== 'move') {
    customPivot = start;
    drawHandles();
    return true;
  }
  if (!empty && e.shiftKey && tool === 'select') {
    togglePick(node);
    return true;
  }
  const marquee = empty && (!selected || tool === 'select' || tool === 'move');
  if (!empty && !picked.includes(node)) select(node);
  const base = picked.slice(),
    center = selected ? pivot() : null;
  let originals = null,
    matrix = null,
    copy = false;
  const box = $('marquee');
  if (marquee && !e.shiftKey) select(null);
  const r = desk.getBoundingClientRect();
  selectionDrag = {
    id: e.pointerId,
    before,
    move(v) {
      const now = point(v),
        dx = now.x - start.x,
        dy = now.y - start.y;
      if (!originals && Math.hypot(dx, dy) * camera.k < 3) return;
      if (marquee) {
        box.hidden = false;
        Object.assign(box.style, {
          left: Math.min(e.clientX, v.clientX) - r.left + 'px',
          top: Math.min(e.clientY, v.clientY) - r.top + 'px',
          width: Math.abs(v.clientX - e.clientX) + 'px',
          height: Math.abs(v.clientY - e.clientY) + 'px',
        });
        return;
      }
      if (!originals) {
        copy = e.altKey;
        if (copy) clonePicks();
        originals = picked.map(transformBase);
      }
      const a = Math.atan2(start.y - center.y, start.x - center.x),
        b = Math.atan2(now.y - center.y, now.x - center.x);
      let angle = ((b - a) * 180) / Math.PI;
      if (v.shiftKey) angle = Math.round(angle / 45) * 45;
      const m = new DOMMatrix();
      if (tool === 'rotate') matrix = aroundPoint(center, m.rotate(angle));
      else if (tool === 'reflect') {
        const axis = v.shiftKey ? Math.round((b * 4) / Math.PI) * 45 : (b * 180) / Math.PI;
        matrix = aroundPoint(center, m.rotate(axis).scale(1, -1).rotate(-axis));
      } else if (tool === 'shear')
        matrix = aroundPoint(center, m.skewX(clamp((dx / Math.max(1, worldBox(base).height)) * 45, -85, 85)));
      else if (tool === 'scale') {
        const k = clamp(distance(now, center) / Math.max(1, distance(start, center)), 0.001, 1000);
        matrix = aroundPoint(center, m.scale(k));
      } else {
        const q = v.shiftKey ? constrained(start, now) : now;
        matrix = m.translate(q.x - start.x, q.y - start.y);
      }
      for (const original of originals) writeMatrix(original, matrix);
      drawHandles();
    },
    done() {
      if (marquee && !box.hidden) {
        const area = box.getBoundingClientRect();
        box.hidden = true;
        const hit = objects().filter((n) => {
          const b = n.getBoundingClientRect();
          return b.left <= area.right && b.top <= area.bottom && b.right >= area.left && b.bottom >= area.top;
        });
        setPicked(
          e.shiftKey
            ? [...base.filter((n) => !hit.includes(n)), ...hit.filter((n) => !base.includes(n))]
            : hit,
        );
      } else if (matrix) {
        recordTransform(matrix, copy);
        remember(before);
      } else if (!empty && picked.length > 1) setPicked(picked, node);
    },
  };
  paper.setPointerCapture(e.pointerId);
  return true;
}
function startResize(e, handle, x, y) {
  if (!picked.length || drag) return;
  const before = snapshot(),
    r = worldBox(),
    base = picked.map(transformBase);
  const p = e.altKey ? pivot(r) : { x: r.x + (1 - x) * r.width, y: r.y + (1 - y) * r.height };
  const start = point(e);
  let matrix;
  handle.setPointerCapture(e.pointerId);
  handle.onpointermove = (v) => {
    const q = point(v);
    if (tool === 'free' && (v.metaKey || v.ctrlKey) && (x === 0.5 || y === 0.5)) {
      const vertical = y === 0.5;
      const divisor = vertical ? start.x - p.x : start.y - p.y;
      if (Math.abs(divisor) < 1e-6) return;
      let angle = (Math.atan((vertical ? q.y - start.y : q.x - start.x) / divisor) * 180) / Math.PI;
      if (v.shiftKey) angle = Math.round(angle / 15) * 15;
      if (Math.abs(angle) >= 89.95) return;
      matrix = aroundPoint(p, new DOMMatrix()[vertical ? 'skewY' : 'skewX'](angle));
    } else {
      let sx = x === 0.5 || !r.width ? 1 : (q.x - p.x) / (r.x + x * r.width - p.x);
      let sy = y === 0.5 || !r.height ? 1 : (q.y - p.y) / (r.y + y * r.height - p.y);
      if (!Number.isFinite(sx + sy) || Math.abs(sx * sy) < 0.0001) return;
      if (v.shiftKey) sx = sy = Math.abs(sx - 1) > Math.abs(sy - 1) ? sx : sy;
      matrix = aroundPoint(p, new DOMMatrix().scale(sx, sy));
    }
    for (const n of base) writeMatrix(n, matrix);
    drawHandles();
  };
  handle.onpointerup = handle.onpointercancel = (v) => {
    handle.onpointermove = null;
    if (v.type === 'pointercancel') mount(before);
    else if (matrix) {
      recordTransform(matrix, false);
      remember(before);
    }
  };
}
function transformDialog() {
  if (!picked.length) return;
  const form = document.createElement('form');
  form.id = 'precise';
  const selector = document.createElement('select');
  selector.setAttribute('aria-label', 'Reference point');
  for (const [i, label] of [
    'Top left',
    'Top center',
    'Top right',
    'Middle left',
    'Center',
    'Middle right',
    'Bottom left',
    'Bottom center',
    'Bottom right',
  ].entries())
    selector.add(new Option(label, i));
  selector.value = reference;
  const p = pivot();
  form.append(selector);
  for (const [name, label, val] of [
    ['px', 'Pivot X', p.x],
    ['py', 'Pivot Y', p.y],
    ['dx', 'Move X', 0],
    ['dy', 'Move Y', 0],
    ['sx', 'Width %', 100],
    ['sy', 'Height %', 100],
    ['angle', 'Rotate °', 0],
    ['shear', 'Shear °', 0],
    ['axis', 'Mirror axis °', 90],
  ]) {
    const l = document.createElement('label'),
      i = document.createElement('input');
    i.name = name;
    i.type = 'number';
    i.required = true;
    i.step = 'any';
    i.value = +val.toFixed(4);
    i.min = name === 'shear' ? -89.98 : -1e6;
    i.max = name === 'shear' ? 89.98 : 1e6;
    l.append(label, i);
    form.append(l);
  }
  const f = form.elements;
  selector.onchange = () => {
    reference = +selector.value;
    customPivot = null;
    const c = pivot();
    f.px.value = c.x;
    f.py.value = c.y;
  };
  for (const [name, label] of [
    ['uniform', 'Uniform scale'],
    ['vertical', 'Vertical shear'],
    ['mirror', 'Reflect'],
  ]) {
    const l = document.createElement('label'),
      i = document.createElement('input');
    i.type = 'checkbox';
    i.name = name;
    l.append(i, label);
    form.append(l);
  }
  f.uniform.checked = true;
  f.sy.readOnly = true;
  f.sx.oninput = f.uniform.onchange = () => {
    f.sy.readOnly = f.uniform.checked;
    if (f.uniform.checked) f.sy.value = f.sx.value;
  };
  const error = document.createElement('output');
  function run(copy) {
    if (!form.reportValidity()) return;
    const v = Object.fromEntries([...new FormData(form)].map(([k, a]) => [k, +a]));
    if (Math.min(Math.abs(v.sx), Math.abs(v.sy)) < 0.01) {
      error.textContent = 'Minimum scale is 0.01%';
      return;
    }
    const skew = new DOMMatrix()[f.vertical.checked ? 'skewY' : 'skewX'](v.shear);
    let m = new DOMMatrix()
      .rotate(-v.angle)
      .multiply(skew)
      .scale(v.sx / 100, v.sy / 100);
    if (f.mirror.checked) m = new DOMMatrix().rotate(-v.axis).scale(1, -1).rotate(v.axis).multiply(m);
    customPivot = { x: v.px, y: v.py };
    applyMatrix(new DOMMatrix().translate(v.dx, v.dy).multiply(aroundPoint(customPivot, m)), copy);
    modal.close();
  }
  const apply = btn('Apply', null);
  apply.type = 'submit';
  form.onsubmit = (e) => {
    e.preventDefault();
    run(false);
  };
  form.append(
    error,
    btn('Copy', () => run(true)),
    apply,
  );
  dialog('Transform', form);
}
function selectionFields(box) {
  const r = worldBox(),
    h = document.createElement('h2'),
    fields = document.createElement('div');
  h.textContent = 'Transform';
  fields.className = 'fields';
  for (const [key, value] of Object.entries({ X: r.x, Y: r.y, W: r.width, H: r.height })) {
    const l = document.createElement('label'),
      i = document.createElement('input');
    i.type = 'number';
    i.step = 'any';
    i.value = +value.toFixed(2);
    i.disabled = !value && 'WH'.includes(key);
    i.onchange = () => {
      const v = i.valueAsNumber;
      if (!Number.isFinite(v)) return;
      if ('XY'.includes(key))
        applyMatrix(new DOMMatrix().translate(key === 'X' ? v - value : 0, key === 'Y' ? v - value : 0));
      else if (v > 0)
        applyMatrix(
          aroundPoint(
            pivot(r),
            new DOMMatrix().scale(key === 'W' ? v / value : 1, key === 'H' ? v / value : 1),
          ),
        );
    };
    l.append(key, i);
    fields.append(l);
  }
  box.append(h, fields, btn('Transform…', transformDialog), btn('Again', again));
}
function alignSelection(axis, fraction, distribute = false) {
  if (!picked.length) return;
  const before = snapshot(),
    x = axis === 'x',
    start = x ? 'x' : 'y',
    size = x ? 'width' : 'height';
  const target = $('alignTarget').value;
  const b = board(),
    r =
      target === 'Artboard' || picked.length === 1
        ? new DOMRect(b.x, b.y, b.w, b.h)
        : target === 'Key Object'
          ? worldBox([selected])
          : worldBox();
  const edge = (box) => box[start] + box[size] * fraction;
  const list = picked.map((n) => ({ n, box: worldBox([n]) })).sort((a, b) => edge(a.box) - edge(b.box));
  function shift(n, d) {
    writeMatrix(transformBase(n), new DOMMatrix().translate(x ? d : 0, x ? 0 : d));
  }
  if (!distribute) for (const item of list) shift(item.n, edge(r) - edge(item.box));
  else if (distribute === 'spacing') {
    let pos = r[start],
      gap = (r[size] - list.reduce((s, i) => s + i.box[size], 0)) / (list.length - 1);
    if (target === 'Key Object') {
      gap = +$('gap').value;
      pos -= list
        .slice(
          0,
          list.findIndex((i) => i.n === selected),
        )
        .reduce((s, i) => s + i.box[size] + gap, 0);
    }
    for (const item of list) {
      shift(item.n, pos - item.box[start]);
      pos += gap + item.box[size];
    }
  } else {
    const lo = edge(list[0].box),
      step = (edge(list.at(-1).box) - lo) / (list.length - 1);
    list.forEach(({ n, box }, i) => shift(n, lo + i * step - edge(box)));
  }
  remember(before);
}
function selectionUI() {
  const count = picked.length;
  const target = $('alignTarget');
  if (count < 2) {
    target.value = 'Artboard';
    target.disabled = true;
  } else if (target.disabled) {
    target.disabled = false;
    target.value = 'Selection';
  }
  $('distribution').hidden = count < 2;
  $('pathPanel').hidden = count < 2;
  $('compoundTools')?.remove();
  if (count === 1 && selected.dataset.compound) {
    const tools = document.createElement('div');
    tools.id = 'compoundTools';
    tools.className = 'pathButtons';
    tools.append(
      btn('Edit Compound…', () => compoundEditor(selected)),
      btn('Release', () => releaseCompound(selected)),
      btn('Expand', () => {
        const before = snapshot();
        delete selected.dataset.compound;
        remember(before);
      }),
    );
    $('quick').before(tools);
  }
  $('gapLabel').hidden = target.value !== 'Key Object';
  if (count > 1) {
    $('selection').textContent = $('what').textContent = count + ' objects';
    $('copylabel').hidden = $('sizelabel').hidden = true;
    $('context').replaceChildren(
      btn('Group', groupItems),
      btn('Transform…', transformDialog),
      btn('Pathfinder', pathDialog),
      btn('Deselect', () => select(null)),
    );
    $('actions').replaceChildren(
      btn('Align', () => {
        showPanel('properties');
        $('alignSection').scrollIntoView({ block: 'nearest' });
      }),
      btn('Transform…', transformDialog),
      btn('Pathfinder', pathDialog),
    );
  }
  if (selected?.localName === 'g' && !paintGroup()) $('quick').prepend(btn('Ungroup', ungroupItems));
}
function selectAllItems() {
  if (tool !== 'select') setTool('select');
  setPicked(objects());
}
document.addEventListener(
  'keydown',
  (e) => {
    if (
      !svg ||
      modal.open ||
      drag ||
      strokeGesture ||
      selectionDrag ||
      ['INPUT', 'SELECT'].includes(e.target.tagName)
    )
      return;
    const key = e.key.toLowerCase();
    if (e.metaKey || e.ctrlKey) {
      const run = {
        a: e.shiftKey ? () => select(null) : selectAllItems,
        g: e.shiftKey ? ungroupItems : groupItems,
        '7':e.altKey?releaseClip:makeClip,
        '8':e.altKey?splitContours:joinContours,
        d: again,
      }[key];
      if (run) {
        e.preventDefault();
        run();
      }
    }
  },
  true,
);
