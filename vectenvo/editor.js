'use strict';
const $ = (id) => document.getElementById(id);
const paper = $('paper'),
  project = $('project'),
  ns = 'http://www.w3.org/2000/svg';
const historyBack = [],
  historyNext = [];
let svg,
  selected,
  tool,
  drag,
  active = '',
  saved = '';
function snapshot() {
  return JSON.stringify({ sheetData, source: serializeScene(extent()) });
}
function remember(before, index = boardIndex, build = null) {
  try {
    updatePaintGroups();
    syncSymbolArtwork();
  } catch (error) {
    mount(before);
    $('hint').textContent = error.message;
    return;
  }
  const after=snapshot();
  if (before === after) return;
  queueDraft(after);
  historyBack.push({ source: before, index, build });
  let bytes=0;
  for(let j=historyBack.length-1;j>=0;j--){
    bytes+=historyBack[j].source.length*2;
    if(j<historyBack.length-1&&(bytes>64*1024*1024||historyBack.length-j>35)){
      historyBack.splice(0,j+1);break;
    }
  }
  historyNext.length = 0;
  refresh();
}
function select(node, list = node ? [node] : []) {
  queueMicrotask(() => window.syncWorkspace?.());
  if(node)activeLayer=node.closest('[data-layer-name]');
  if (picked.length !== list.length || picked.some((n) => !list.includes(n))) customPivot = null;
  for (const n of picked) n.removeAttribute('data-selected');
  picked = list;
  selected = node;
  for (const n of picked) n.setAttribute('data-selected', n === node ? 'key' : '');
  $('what').textContent = node ? node.localName.toUpperCase() : 'Artboard · 900 × 1200';
  for (const id of ['remove', 'front', 'back']) $(id).disabled = !node;
  const type = node?.localName === 'text';
  $('copylabel').hidden = $('sizelabel').hidden = !type;
  if (type) {
    $('copylabel').hidden = !!node.dataset.layout || picked.length>1;
    $('sizelabel').hidden = picked.length>1;
    $('copy').value = node.textContent;
    $('size').value = node.getAttribute('font-size');
  }
  if (!node) return;
  for (const prop of ['fill', 'stroke']) {
    const color = node.getAttribute(prop);
    if (color?.startsWith('#')) $(prop).value = color;
  }
  $('weight').value =
    node.getAttribute('stroke') === 'none' || !node.hasAttribute('stroke')
      ? 0
      : node.getAttribute('stroke-width') || 1;
}
function refresh() {
  queueMicrotask(() => window.syncWorkspace?.());
  $('undo').disabled = !historyBack.length;
  $('redo').disabled = !historyNext.length;
  const palette = new Set();
  for (const n of svg.querySelectorAll('[fill],[stroke]')) {
    for (const attr of ['fill', 'stroke']) {
      const color = n.getAttribute(attr);
      if (/^#[0-9a-f]{6}$/i.test(color)) palette.add(color);
    }
  }
  $('swatches').replaceChildren();
  for (const color of palette) {
    const input = document.createElement('input');
    input.type = 'color';
    input.value = color;
    input.title = 'Replace ' + color;
    input.setAttribute('aria-label', input.title);
    input.onchange = () => {
      const before = snapshot();
      for (const attr of ['fill', 'stroke']) {
        svg
          .querySelectorAll('[' + attr + '="' + color + '"]')
          .forEach((n) => n.setAttribute(attr, input.value));
      }
      setPicked(picked, selected);
      remember(before);
    };
    $('swatches').append(input);
  }
}
function mount(source) {
  activeLayer=null;
  clearIsolation();
  pathState = editing = previewPoint = strokeGesture = null;
  if (source.startsWith('{')) {
    const data = JSON.parse(source);
    sheetData = data.sheetData;
    source = data.source;
    boardIndex = Math.min(sheetData.boards.length - 1, boardIndex);
  } else {
    sheetData = defaultLayout();
    boardIndex = 0;
  }
  const parsed = new DOMParser().parseFromString(source, 'image/svg+xml');
  if (parsed.documentElement.localName !== 'svg') throw Error('Invalid artwork');
  select(null);
  svg = document.importNode(parsed.documentElement, true);
  paper.replaceChildren(svg);
  svg.querySelectorAll('g[data-live]').forEach((g) => paintVersions.set(g, networkSignature(g)));
  rebuildBoards();
  refresh();
}
function undo(from, to) {
  if (!from.length || drag || strokeGesture) return;
  to.push({ source: snapshot(), index: boardIndex, build: tool === 'builder' ? builderIndices() : null });
  const state = from.pop(),
    prior = JSON.stringify(sheetData.boards);
  boardIndex = state.index;
  const focus = isolatedPaint ? Array.from(svg.children).indexOf(isolatedPaint) : -1;
  mount(state.source);
  queueDraft(state.source);
  if (focus >= 0 && svg.children[focus]?.hasAttribute('data-live')) {
    isolatedPaint = svg.children[focus];
    isolatedPaint.setAttribute('data-isolated', '');
    select(isolatedPaint);
  }
  if (tool === 'builder' && state.build) setPicked(state.build.map((i) => svg.children[i]).filter(Boolean));
  if (prior !== JSON.stringify(sheetData.boards)) fitBoards(true);
}
$('undo').onclick = () => undo(historyBack, historyNext);
$('redo').onclick = () => undo(historyNext, historyBack);
function setTool(name) {
  if(svg && !transformTools.includes(name) && groupScope()!==svg)clearIsolation();
  queueMicrotask(() => window.syncWorkspace?.());
  if (name !== tool) finishPath();
  const keep = pathTools.includes(name) && selected && readShape(selected);
  if (keep && editing?.node !== selected) {
    const parts = parseShape(selected);
    editing = parts ? { parts, node: selected, chosen: new Set() } : null;
  }
  if (!keep) editing = null;
  const wasBoard = tool === 'artboards';
  tool = name;
  if (name === 'artboards' && !small.matches) showPanel('artboards');
  if (wasBoard || name === 'artboards') schedulePaint();
  if (name !== 'builder' && !transformTools.includes(name) && !keep) select(null);
  else if (keep && picked.length > 1) select(selected);
  document
    .querySelectorAll('[data-tool]')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.tool === name));
  paper.style.cursor = name === 'select' ? 'default' : 'crosshair';
  $('hint').textContent =
    name === 'select'
      ? 'Select an object or drag it to move.'
      : name === 'text'
        ? 'Tap the canvas, then edit the text.'
        : 'Drag on the canvas to draw.';
}
$('fit').onclick = () => fitBoards(false);
$('plus').onclick = () => zoomAt(1.25);
$('minus').onclick = () => zoomAt(0.8);
async function load(key) {
  project.disabled = true;
  try {
    // Only load the six bundled artworks. No external SVG markup is accepted.
    if (![...project.options].some((o) => o.value === key)) key = 'blank';
    let source = '<svg xmlns="' + ns + '" width="900" height="1200" viewBox="0 0 900 1200"></svg>';
    if (key !== 'blank') {
      const res = await fetch('/vectenvo/art/' + key + '.svg');
      if (!res.ok) throw Error();
      source = await res.text();
    }
    historyBack.length = historyNext.length = 0;
    trim = key !== 'blank';
    mount(source);
    project.value = active = key;
    saved = snapshot();
    setTool('select');
    fitBoards(false);
    const url = new URL(location.href);
    if (key === 'blank') url.searchParams.delete('art');
    else url.searchParams.set('art', key);
    history.replaceState(null, '', url);
  } catch {
    project.value = active;
    $('hint').textContent = 'Could not load artwork. Choose another project.';
  } finally {
    project.disabled = false;
  }
}
project.onchange = () => {
  if (svg && snapshot() !== saved && !confirm('Discard unsaved changes and switch artwork?')) {
    project.value = active;
    return;
  }
  load(project.value);
};
window.onbeforeunload = (e) => {
  if (svg && saved !== snapshot()) {
    e.preventDefault();
    e.returnValue = true;
  }
};
function point(e) {
  return new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
}
function attrs(n, values) {
  for (const [k, v] of Object.entries(values)) n.setAttribute(k, v);
}
paper.onpointerdown = (e) => {
  if (tool === 'builder') return;
  if (!svg || selectionDrag || drag || strokeGesture || e.button !== 0) return;
  const p = point(e),
    before = snapshot();
  let node = e.target;
  const hit = boardAt(p);
  if (hit >= 0 && hit !== boardIndex && !e.shiftKey) activateBoard(hit, false);
  if (selectionDown(e, node, before)) return;
  if(activeLayer?.isConnected && layerBlocked(activeLayer) && ['pen','brush','nib','curvature','text','rect','round','ellipse','polygon','line','triangle','star'].includes(tool)){
    $('hint').textContent='Show and unlock the active layer or select another layer.';
    return;
  }
  if (isolatedPaint && tool === 'text') return;
  if (tool === 'text' && node.closest('text')) {
    editText(node.closest('text'));
    return;
  }
  if ((pathTools.includes(tool) || (tool === 'pen' && e.altKey)) && directDown(e, before)) return;
  if (tool === 'nib' || tool === 'curvature') {
    startPath(e, p, before);
    return;
  }
  if (tool === 'zoom') {
    zoomAt(e.altKey ? 0.8 : 1.25, e.clientX, e.clientY);
    return;
  }
  if (tool === 'hand') return;
  if (tool === 'dropper' || tool === 'erase') {
    if (node === svg || node === paper) return;
    if (tool === 'erase') {
      node.remove();
      remember(before);
    } else {
      const color = getComputedStyle(node).fill.match(/\d+/g);
      if (color) {
        $('fill').value =
          '#' +
          color
            .slice(0, 3)
            .map((v) => Number(v).toString(16).padStart(2, '0'))
            .join('');
        setTool('select');
      }
    }
    return;
  }
  const moving = ['select', 'direct', 'move'].includes(tool);
  if (moving || ['rotate', 'scale', 'reflect', 'shear', 'width'].includes(tool)) {
    if (tool === 'select')
      while (node.parentNode !== svg && node !== svg && node !== paper) node = node.parentNode;
    if (node === svg || node === paper) {
      select(null);
      return;
    }
    select(node);
  } else {
    node = document.createElementNS(
      ns,
      { pen: 'path', brush: 'path', round: 'rect', star: 'polygon', triangle: 'polygon' }[tool] || tool,
    );
    const weight = +$('weight').value;
    attrs(node, {
      fill: $('fill').value,
      stroke: weight ? $('stroke').value : 'none',
      'stroke-width': weight,
    });
    if (tool === 'round') attrs(node, { rx: 24 });
    if (tool === 'line')
      attrs(node, {
        stroke: $('stroke').value,
        'stroke-width': weight || 2,
        x1: p.x,
        y1: p.y,
        x2: p.x,
        y2: p.y,
      });
    if (tool === 'pen' || tool === 'brush')
      attrs(node, {
        fill: 'none',
        stroke: $('stroke').value,
        'stroke-width': tool === 'brush' ? brushDefaults.size || weight || 14 : weight || 3,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        d: 'M' + p.x + ' ' + p.y,
      });
    appendToLayer(node);
    if (tool === 'text') {
      attrs(node, { x: p.x, y: p.y, 'font-size': 64, 'font-family': 'Arial', 'font-weight': 700 });
      node.textContent = 'Your text';
      setTool('select');
      select(node);
      remember(before);
      editText(node);
      return;
    }
  }
  const parent = node.parentNode.getScreenCTM().inverse();
  drag = {
    id: e.pointerId,
    raw: [{ x: p.x, y: p.y, pressure: e.pointerType === 'pen' ? e.pressure : null }],
    node,
    p,
    before,
    parent,
    origin: new DOMPoint(e.clientX, e.clientY).matrixTransform(parent),
    base: node.getAttribute('transform') || '',
    mode: moving ? 'select' : tool,
  };
  paper.setPointerCapture(e.pointerId);
};
paper.onpointermove = (e) => {
  if (selectionDrag?.id === e.pointerId) {
    selectionDrag.move(e);
    return;
  }
  if (strokeGesture?.id === e.pointerId) {
    strokeGesture.move(e);
    return;
  }
  if (pathState && !drag && !space) {
    previewPoint = mapPoint(pathState.node.getScreenCTM().inverse(), xy(e.clientX, e.clientY));
    drawNodes();
    return;
  }
  if (!drag || drag.id !== e.pointerId) return;
  const { node, p, origin, parent, base, mode } = drag,
    q = point(e);
  const w = Math.abs(q.x - p.x),
    h = Math.abs(q.y - p.y);
  if (!drag.moved && (w + h) * camera.k < 2) return;
  drag.moved = true;

  if (['rotate', 'scale', 'shear', 'reflect', 'width'].includes(mode)) {
    const box = node.getBBox(),
      x = box.x + box.width / 2,
      y = box.y + box.height / 2;
    const factor = Math.max(0.05, 1 + (q.x - p.x) / 150);
    if (mode === 'width') {
      if (!node.hasAttribute('stroke') || node.getAttribute('stroke') === 'none')
        node.setAttribute('stroke', $('stroke').value);
      node.setAttribute('stroke-width', Math.max(1, Math.round(w / 5)));
    } else {
      const effect = {
        rotate: 'rotate(' + (q.x - p.x) / 2 + ')',
        scale: 'scale(' + factor + ')',
        shear: 'skewX(' + Math.max(-80, Math.min(80, (q.x - p.x) / 3)) + ')',
        reflect: 'scale(' + (w > h ? '-1 1' : '1 -1') + ')',
      };
      node.setAttribute(
        'transform',
        base + ' translate(' + [x, y] + ') ' + effect[mode] + ' translate(' + [-x, -y] + ')',
      );
    }
  } else if (mode === 'select') {
    const end = new DOMPoint(e.clientX, e.clientY).matrixTransform(parent);
    node.setAttribute(
      'transform',
      'translate(' + (end.x - origin.x) + ' ' + (end.y - origin.y) + ') ' + base,
    );
  } else if (mode === 'pen' || mode === 'brush') {
    drag.raw.push({ x: q.x, y: q.y, pressure: e.pointerType === 'pen' ? e.pressure : null });
    node.setAttribute('d', node.getAttribute('d') + 'L' + coord(q));
  } else if (mode === 'line') attrs(node, { x2: q.x, y2: q.y });
  else if (['polygon', 'triangle', 'star'].includes(mode)) {
    const count = mode === 'star' ? 10 : mode === 'triangle' ? 3 : 6;
    const radius = Math.hypot(q.x - p.x, q.y - p.y);
    const points = Array.from({ length: count }, (_, i) => {
      const a = (i * 2 * Math.PI) / count,
        r = mode === 'star' && i % 2 ? radius * 0.44 : radius;
      return [p.x + Math.sin(a) * r, p.y - Math.cos(a) * r].join(',');
    });
    attrs(node, { points: points.join(' ') });
  } else if (mode === 'rect' || mode === 'round')
    attrs(node, { x: Math.min(p.x, q.x), y: Math.min(p.y, q.y), width: w, height: h });
  else attrs(node, { cx: (p.x + q.x) / 2, cy: (p.y + q.y) / 2, rx: w / 2, ry: h / 2 });
};
paper.onpointerup = (e) => {
  if (selectionDrag?.id === e.pointerId) {
    const g = selectionDrag;
    selectionDrag = null;
    g.done();
    return;
  }
  if (strokeGesture?.id === e.pointerId) {
    const g = strokeGesture;
    strokeGesture = null;
    g.done();
    return;
  }
  if (!drag || drag.id !== e.pointerId) return;
  const { node, before, mode, moved, raw } = drag;
  drag = null;
  if (mode === 'pen' || mode === 'brush') finishFreehand(node, raw, mode === 'brush');
  if (!moved && mode !== 'select') {
    if (['rect', 'ellipse', 'round', 'polygon', 'triangle', 'star', 'line', 'pen', 'brush'].includes(mode))
      node.remove();
    return;
  }
  if (mode !== 'pen' && mode !== 'brush') {
    setTool('select');
    select(node);
  }
  if (mode !== 'select') attachBoundary(node);
  remember(before);
};
paper.onpointercancel = () => {
  if (selectionDrag) {
    $('marquee').hidden = true;
    const g = selectionDrag;
    selectionDrag = null;
    mount(g.before);
    return;
  }
  if (strokeGesture) {
    mount(strokeGesture.before);
    return;
  }
  if (drag) {
    mount(drag.before);
    drag = null;
  }
};
function edit(change) {
  if (!selected) return;
  const before = snapshot();
  const list = picked.slice();
  for (const n of list) change(n);
  if (selected) setPicked(list, selected);
  remember(before);
}
for (const id of ['fill', 'stroke', 'weight', 'copy', 'size']) {
  $(id).onchange = () =>
    edit((n) => {
      if (id === 'copy' || id === 'size') releasePDFAdvance(n);
      if (id === 'copy') {
        n.textContent = $(id).value;
        return;
      }
      if (!$(id).checkValidity() || !$(id).value) return;
      n.setAttribute({ size: 'font-size', weight: 'stroke-width' }[id] || id, $(id).value);
      if (id === 'size' && n.dataset.layout) renderType(n,JSON.parse(n.dataset.layout),+$(id).value);
      if (id === 'stroke' && +$('weight').value === 0) n.setAttribute('stroke-width', 3);
      if (id === 'weight' && (!n.hasAttribute('stroke') || n.getAttribute('stroke') === 'none'))
        n.setAttribute('stroke', $('stroke').value);
    });
}
$('front').onclick = () => stackSelection(true);
$('back').onclick = () => stackSelection(false);
$('remove').onclick = () =>
  edit((n) => {
    n.remove();
    select(null);
  });
document.onkeydown = (e) => {
  if (
    selectionDrag ||
    strokeGesture ||
    $('modal').open ||
    e.defaultPrevented ||
    ['INPUT', 'SELECT'].includes(e.target.tagName) ||
    drag
  )
    return;
  const k = e.key.toLowerCase();
  if (k === 'enter' && pathState) {
    const n = pathState.node;
    finishPath();
    setTool('select');
    if (n.isConnected) select(n);
    return;
  }
  if (e.metaKey || e.ctrlKey) {
    if (k === 'z') {
      e.preventDefault();
      $(e.shiftKey ? 'redo' : 'undo').click();
    }
    return;
  }
  if (['delete', 'backspace'].includes(k)) $('remove').click();
  const name = { v: 'select', p: 'nib', m: 'rect', l: 'ellipse', t: 'text', escape: 'select' }[k];
  if (name) setTool(name);
};
function download(url, ext) {
  const a = document.createElement('a');
  a.href = url;
  a.download = 'vectenvo-' + active + '.' + ext;
  a.click();
}
function exportArt(bitmap, all = false) {
  if (!svg) return;
  const region = all ? extent() : board();
  const content = serializeScene(region,true),
    url = URL.createObjectURL(new Blob([content], { type: 'image/svg+xml' }));
  if (!bitmap) {
    download(url, 'svg');
    if (all || sheetData.boards.length === 1) docs[current].source = saved = snapshot();
    renderTabs();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    return;
  }
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement('canvas');
    const factor = Math.min(
      2,
      8192 / Math.max(region.w, region.h),
      Math.sqrt(32000000 / (region.w * region.h)),
    );
    canvas.width = Math.max(1, Math.round(region.w * factor));
    canvas.height = Math.max(1, Math.round(region.h * factor));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    canvas.toBlob((blob) => {
      const png = URL.createObjectURL(blob);
      download(png, 'png');
      setTimeout(() => URL.revokeObjectURL(png), 5000);
    });
  };
  image.src = url;
}
$('save').onclick = () => exportArt(false);
$('png').onclick = () => exportArt(true);
