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
  if (!active || !paintGroup() || selectParts) cursorChips.hidden = true;
  else if (!cursorChips.hidden)
    showCursorSwatches({
      clientX: parseFloat(cursorChips.style.left),
      clientY: parseFloat(cursorChips.style.top),
    });
  if (!active) {
    selectionMode();
    return;
  }
  $('context').hidden = true;
  $('selection').textContent = 'Shape Builder';
  const live = paintGroup();
  if (!live) selectionMode();
  if (live) {
    buildMode.value = 'Bucket';
    $('selection').textContent = 'Live Paint';
  }
  buildMode.hidden = !!live;
  paintTarget.hidden = !live;
  edgeWidth.hidden = !edgeMode();
  buildView.classList.toggle('edges', edgeMode());
  const bucket = buildMode.value === 'Bucket';
  paintSettings.hidden = !bucket;
  finishPicker.hidden = !bucket;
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

    if (live) {
      buildSources = [live];
      regions = liveRegions(live);
    } else {
      const input = buildSources.map((node) => ({ node, shape: booleanInput(node, bucket) }));
      regions = bucket ? bucketRegions(input) : divideShapes(input);
    }
    selectionMode();
    if (!regions.length) throw Error('No enclosed regions. Check the gap limit.');
    for (const { shape, d } of regions) {
      const path = document.createElementNS(ns, 'path');
      attrs(path, {
        d: d || shape.getPathData(null, 7),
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
          stroke: gapInk.value,
          'stroke-width': 3,
          'vector-effect': 'non-scaling-stroke',
        });
        buildView.append(line);
      }
    $('hint').textContent =
      regions.length +
      (regions.length === 1 ? ' region · ' : ' regions · ') +
      (bucket ? bridges.length + (bridges.length === 1 ? ' bridge · ' : ' bridges · ') : '') +
      (live ? 'Paint ' + (edgeMode() ? 'edges' : 'faces') : 'Drag to ' + buildMode.value.toLowerCase()) +
      (live
        ? ' · Shift switch · Option sample · Shift+Option erase'
        : ' · Shift box · Option erase · Esc cancel');
    markParts();
  } catch (e) {
    $('hint').textContent = e.message;
  }
}
function initBuilder() {
  initParts();
  initPaintOptions();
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
  gapLimit.oninput = () => {
    if (!paintGroup()) syncBuilder();
  };
  gapLimit.onchange = () => {
    const g = paintGroup();
    if (g)
      paintCommand(() => {
        g.dataset.live = String(clamp(+gapLimit.value, 0, 100));
      });
  };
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
      if (e.shiftKey && e.key.toLowerCase() === 'l' && paintGroup()) {
        selectParts = true;
        startLive(paintGroup(), paintTarget.value);
      } else if (tool === 'builder' && selectParts && ['Delete', 'Backspace'].includes(e.key))
        colorParts(true);
      else if (e.shiftKey && e.key.toLowerCase() === 'm') builderEditor();
      else if (e.key.toLowerCase() === 'k') {
        selectParts = false;
        partSelection.clear();
        buildMode.value = 'Bucket';
        builderEditor();
      } else if (tool !== 'builder') return;
      else if (e.key === 'Escape' && buildStroke) cancelBuild();
      else if (e.key === 'Escape' || e.key === 'Enter') setTool('select');
      else if (
        ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) &&
        ['Bucket', 'Paint'].includes(buildMode.value)
      ) {
        const i = buildColors.indexOf(buildInk.value);
        changeInk(
          buildColors[
            (i + { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -3, ArrowDown: 3 }[e.key] + buildColors.length) %
              buildColors.length
          ],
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
      if (!shape.bounds.intersects(r, 1e-6)) return;
      if (r.contains(shape.bounds) || shape.intersects(boundary) || (!edgeMode() && shape.contains(r.center)))
        g.hit.add(i);
    });
  } else {
    const line = new VectorCore.Path.Line({ from: [g.last.x, g.last.y], to: [p.x, p.y], insert: false });
    const reach = edgeMode() ? 5 / camera.k : 1e-6;
    regions.forEach(({ shape }, i) => {
      if (!shape.bounds.intersects(line.bounds, reach)) return;
      if (paintHit(shape, p) || shape.intersects(line)) g.hit.add(i);
    });
    g.last = p;
  }
  regions.forEach((_, i) => buildView.children[i].classList.toggle('marked', g.hit.has(i)));
}
buildView.onpointerdown = (e) => {
  if (e.button !== 0 || buildStroke) return;
  if (paintGroup()) temporaryTarget(e.shiftKey && !e.altKey && !selectParts);
  if (!regions.length || e.metaKey || e.ctrlKey) {
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find((n) => n.parentNode === svg);
    if (hit) {
      if (e.shiftKey || e.ctrlKey || e.metaKey) togglePick(hit);
      else select(hit);
    }
    return;
  }
  if (e.altKey && paintGroup() && !e.shiftKey) {
    sampleLive(e);
    return;
  }
  const start = buildPoint(e);
  buildStroke = {
    start,
    last: start,
    id: e.pointerId,
    selecting: selectParts && !!paintGroup(),
    toggle: e.shiftKey,
    box: (paintGroup() ? selectParts : e.shiftKey) ? document.createElementNS(ns, 'rect') : null,
    hit: new Set(),
    action: e.altKey ? 'Erase' : buildMode.value,
  };
  buildView.dataset.mode = buildStroke.action;
  buildView.setPointerCapture(e.pointerId);
  trackBuild(e);
};
buildView.onpointermove = (e) => {
  if (!buildStroke) {
    temporaryTarget(e.shiftKey && !e.altKey && !selectParts);
    buildView.dataset.mode = e.altKey ? 'Erase' : buildMode.value;
    showCursorSwatches(e);
  } else trackBuild(e);
};
buildView.onpointercancel = buildView.onlostpointercapture = cancelBuild;
buildView.onpointerup = (e) => {
  if (buildStroke?.id !== e.pointerId) return;
  trackBuild(e);
  if (buildStroke.selecting) {
    finishPartSelection(e, buildStroke);
    cancelBuild();
    return;
  }
  liveClick(e, buildStroke);
  const { hit, action, restoreFlood } = buildStroke;
  cancelBuild();
  if (!hit.size || tool !== 'builder' || buildSources.some((n) => n.parentNode !== svg)) return;
  try {
    const chosen = [...hit].map((i) => regions[i]),
      before = snapshot(),
      ids = builderIndices();
    const bucket = buildMode.value === 'Bucket';
    paintSettings.hidden = !bucket;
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
    if (paintGroup()) {
      for (const [n,attr,value] of restoreFlood || []) n.setAttribute(attr,value);
      for (const { node } of chosen) {
        node.setAttribute(edgeMode() ? 'stroke' : 'fill', action === 'Erase' ? 'none' : liveInk(node));
        if (edgeMode() && action !== 'Erase')
          node.setAttribute('stroke-width', clamp(+edgeWidth.value, 0.1, 200));
      }
    } else if (bucket) {
      const fills = renderShapes(chosen);
      for (const n of fills) {
        n.removeAttribute('class');
        n.removeAttribute('style');
        attrs(n, {
          fill: liveInk(),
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
