'use strict';
// The viewport is transient. History stores world-space vectors and board geometry only.
function defaultLayout() {
  return { boards: [{ x: 0, y: 0, w: 900, h: 1200, name: 'Artboard 1' }], columns: 2, gap: 36 };
}
let sheetData = defaultLayout(),
  boardIndex = 0,
  carry = true,
  trim = false;
const board = () => sheetData.boards[boardIndex];
const camera = { x: 0, y: 0, k: 1, fit: 'active' };
const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
function extent() {
  const list = sheetData.boards,
    x = Math.min(...list.map((b) => b.x)),
    y = Math.min(...list.map((b) => b.y));
  return {
    x,
    y,
    w: Math.max(...list.map((b) => b.x + b.w)) - x,
    h: Math.max(...list.map((b) => b.y + b.h)) - y,
  };
}
function serializeScene(r, exporting=false) {
  const copy = svg.cloneNode(true);
  attrs(copy, { width: r.w, height: r.h, viewBox: [r.x, r.y, r.w, r.h].join(' ') });
  if(exporting)for(const n of copy.querySelectorAll('image')){
    for(const key of ['original','crop','linked','fileName','modified','pixels'])delete n.dataset[key];
  }
  copy.querySelectorAll('[data-isolated]').forEach((n) => n.removeAttribute('data-isolated'));
  copy.querySelectorAll('[data-selected]').forEach((n) => n.removeAttribute('data-selected'));
  return new XMLSerializer().serializeToString(copy);
}
function boardAt(p) {
  return sheetData.boards.findIndex((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
}
function boardTitle(b = board()) {
  return b.name + '  ·  ' + b.w + ' × ' + b.h + ' px';
}
function activateBoard(i, focus = true) {
  if (!sheetData.boards[i]) return;
  boardIndex = i;
  select(null);
  rebuildBoards();
  if (focus) fitBoards(false);
}
function rebuildBoards() {
  stopZoom();
  const labels = sheetData.boards.map((b, i) => String(i + 1).padStart(2, '0') + ' – ' + b.name);
  $('boardChooser').replaceChildren(...labels.map((s, i) => new Option(s, i)));
  $('boardChooser').selectedIndex = boardIndex;
  $('firstBoard').disabled = $('prevBoard').disabled = boardIndex === 0;
  $('lastBoard').disabled = $('nextBoard').disabled = boardIndex === labels.length - 1;
  $('sheets').replaceChildren(
    ...labels.map((s, i) => {
      const el = document.createElement('div');
      el.className = 'sheet' + (i === boardIndex ? ' current' : '');
      el.dataset.name = s;
      if (i === boardIndex)
        for (const anchor of ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']) {
          const h = document.createElement('i');
          h.dataset.anchor = anchor;
          h.style.left = anchor.includes('w') ? '0' : anchor.includes('e') ? '100%' : '50%';
          h.style.top = anchor.includes('n') ? '0' : anchor.includes('s') ? '100%' : '50%';
          el.append(h);
        }
      return el;
    }),
  );
  paintView();
}
function paintView() {
  if (!svg) return;
  const { x, y, k } = camera,
    w = desk.clientWidth,
    h = desk.clientHeight;
  if (!w || !h) return;
  const b = board(),
    left = x + b.x * k,
    top = y + b.y * k;
  Object.assign(paper.style, {
    left: left + 'px',
    top: top + 'px',
    width: b.w * k + 'px',
    height: b.h * k + 'px',
  });
  paper.style.setProperty('--vx', -left + 'px');
  paper.style.setProperty('--vy', -top + 'px');
  attrs(svg, { width: w, height: h, viewBox: [-x / k, -y / k, w / k, h / k].join(' ') });
  if (tool === 'builder') $('buildView').setAttribute('viewBox', svg.getAttribute('viewBox'));
  const list = $('sheets').children;
  let mask = '';
  for (let i = 0; i < list.length; i++) {
    const r = sheetData.boards[i],
      el = list[i],
      px = x + r.x * k,
      py = y + r.y * k;
    el.hidden = px > w + 20 || py > h + 30 || px + r.w * k < 0 || py + r.h * k < 0;
    if (el.hidden) continue;
    if (trim) mask += 'M' + [px - left, py - top] + 'h' + r.w * k + 'v' + r.h * k + 'h' + -r.w * k + 'Z';
    Object.assign(el.style, {
      left: px + 'px',
      top: py + 'px',
      width: r.w * k + 'px',
      height: r.h * k + 'px',
      backgroundSize: Math.max(5, 50 * k) + 'px ' + Math.max(5, 50 * k) + 'px',
    });
  }
  paper.style.clipPath = trim && tool !== 'artboards' ? 'path("' + (mask || 'M0 0Z') + '")' : 'none';
  $('fit').textContent = Number((k * 100).toPrecision(4)) + '%';
  const tab = $('tabs').querySelector('.active');
  if (tab?.lastChild?.nodeType === 3)
    tab.lastChild.textContent = tab.lastChild.textContent.replace(
      /@ [\d.]+%/,
      '@ ' + (k * 100).toFixed(1) + '%',
    );
  rulers();
}
let frame = 0,
  zoomFrame = 0,
  zoomGoal = 1;
function stopZoom() {
  cancelAnimationFrame(zoomFrame);
  zoomFrame = 0;
}
function wheelZoom(factor, x, y) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    zoomAt(factor, x, y);
    return;
  }
  zoomGoal = clamp((zoomFrame ? zoomGoal : camera.k) * factor, 1e-8, 640);
  stopZoom();
  const start = performance.now(),
    from = camera.k;
  function tick(now) {
    const t = clamp((now - start) / 110, 0, 1);
    const k = from * Math.pow(zoomGoal / from, 1 - (1 - t) ** 3);
    zoomAt(k / camera.k, x, y, true);
    zoomFrame = t < 1 ? requestAnimationFrame(tick) : 0;
  }
  zoomFrame = requestAnimationFrame(tick);
}
function schedulePaint() {
  if (!frame)
    frame = requestAnimationFrame(() => {
      frame = 0;
      paintView();
    });
}
function fitBoards(all) {
  stopZoom();
  const r = all ? extent() : board();
  camera.fit = all ? 'all' : 'active';
  const k = clamp(
    Math.min(
      Math.max(10, desk.clientWidth - (innerWidth < 741 ? 24 : 86)) / r.w,
      Math.max(10, desk.clientHeight - 72) / r.h,
    ),
    1e-8,
    640,
  );
  camera.k = k;
  camera.x = desk.clientWidth / 2 - (r.x + r.w / 2) * k;
  camera.y = desk.clientHeight / 2 + 8 - (r.y + r.h / 2) * k;
  paintView();
}
function zoomAt(factor, cx, cy, animated = false) {
  if (!animated) stopZoom();
  const r = desk.getBoundingClientRect(),
    x = cx == null ? r.width / 2 : cx - r.left,
    y = cy == null ? r.height / 2 : cy - r.top;
  const k = clamp(camera.k * factor, 1e-8, 640),
    f = k / camera.k;
  camera.fit = null;
  camera.x = x + (camera.x - x) * f;
  camera.y = y + (camera.y - y) * f;
  camera.k = k;
  schedulePaint();
}
function pan(dx, dy) {
  stopZoom();
  camera.fit = null;
  camera.x += dx;
  camera.y += dy;
  schedulePaint();
}
function worldPoint(e) {
  const r = desk.getBoundingClientRect();
  return { x: (e.clientX - r.left - camera.x) / camera.k, y: (e.clientY - r.top - camera.y) / camera.k };
}
function initCanvas() {
  $('undo').replaceChildren(icon('undo'));
  $('redo').replaceChildren(icon('redo'));
  $('fitAll').onclick = () => fitBoards(true);
  $('prevBoard').onclick = () => activateBoard(boardIndex - 1);
  $('nextBoard').onclick = () => activateBoard(boardIndex + 1);
  $('boardChooser').onchange = (e) => activateBoard(+e.target.value);
  let lastW = desk.clientWidth,
    lastH = desk.clientHeight;
  new ResizeObserver(() => {
    if (!svg) return;
    // Late page chrome must not move a point out from under the pointer.
    if (pathState || activeEdit() || strokeGesture || selectionDrag || drag || $('inlineText')) {
      paintView();
      drawNodes();
      drawHandles();
    } else if (camera.fit) fitBoards(camera.fit === 'all');
    else pan((desk.clientWidth - lastW) / 2, (desk.clientHeight - lastH) / 2);
    lastW = desk.clientWidth;
    lastH = desk.clientHeight;
  }).observe(desk);
  desk.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (buildStroke || selectionDrag || drag || strokeGesture || $('inlineText')) return;
      const wheel =
        e.deltaMode !== 0 || (!e.deltaX && Math.abs(e.deltaY) >= 100 && Number.isInteger(e.deltaY / 100));
      if (e.ctrlKey || e.metaKey || e.altKey || wheel)
        (wheel && !e.ctrlKey ? wheelZoom : zoomAt)(
          Math.exp(
            -clamp(e.deltaY * (e.deltaMode ? 0.14 : e.ctrlKey ? 0.01 : wheel ? 0.0014 : 0.006), -1, 1),
          ),
          e.clientX,
          e.clientY,
        );
      else pan(-e.deltaX, -e.deltaY);
    },
    { passive: false },
  );
  let pinch,
    hand,
    gesture,
    oldTap,
    lastScale = 1;
  desk.addEventListener('gesturestart', (e) => {
    e.preventDefault();
    lastScale = 1;
  });
  desk.addEventListener('gesturechange', (e) => {
    e.preventDefault();
    if (e.scale > 0 && !pinch) {
      zoomAt(e.scale / lastScale, e.clientX, e.clientY);
      lastScale = e.scale;
    }
  });
  const touches = new Map();
  function pair() {
    const [a, b] = touches.values();
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
  }
  desk.addEventListener(
    'pointerdown',
    (e) => {
      stopZoom();
      if (e.pointerType === 'touch') {
        touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (touches.size >= 2) {
          cancelBuild();
          if (selectionDrag || drag || strokeGesture) paper.onpointercancel();
          hand = null;
          if (gesture) gesture.cancel();
          gesture = null;
          pinch = pair();
          desk.setPointerCapture(e.pointerId);
          e.stopPropagation();
          return;
        }
      }
      if (e.button === 1 || space || tool === 'hand') {
        hand = { id: e.pointerId, x: e.clientX, y: e.clientY };
        desk.setPointerCapture(e.pointerId);
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (e.button !== 0) return;
      if (tool === 'artboards') {
        gesture = boardGesture(e);
        desk.setPointerCapture(e.pointerId);
        e.stopPropagation();
        return;
      }
      const n = e.target.closest('text');
      if (n && ['select', 'direct', 'move'].includes(tool)) {
        if (
          oldTap?.n === n &&
          e.timeStamp - oldTap.t < 450 &&
          Math.hypot(e.clientX - oldTap.x, e.clientY - oldTap.y) < 7
        ) {
          oldTap = null;
          e.preventDefault();
          e.stopPropagation();
          editText(n);
          return;
        }
        oldTap = { n, t: e.timeStamp, x: e.clientX, y: e.clientY };
      } else oldTap = null;
    },
    true,
  );
  desk.addEventListener(
    'pointermove',
    (e) => {
      if (touches.has(e.pointerId)) touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && touches.size >= 2) {
        const curr = pair();
        zoomAt(curr.d / pinch.d, pinch.x, pinch.y);
        pan(curr.x - pinch.x, curr.y - pinch.y);
        pinch = curr;
        e.stopPropagation();
      } else if (hand?.id === e.pointerId) {
        pan(e.clientX - hand.x, e.clientY - hand.y);
        hand.x = e.clientX;
        hand.y = e.clientY;
      } else if (gesture?.id === e.pointerId) gesture.move(e);
    },
    true,
  );
  function end(e) {
    touches.delete(e.pointerId);
    if (touches.size < 2) pinch = null;
    if (hand?.id === e.pointerId) hand = null;
    if (gesture?.id === e.pointerId) {
      if (e.type === 'pointercancel') gesture.cancel();
      else gesture.commit();
      gesture = null;
    }
  }
  desk.addEventListener('pointerup', end, true);
  desk.addEventListener('pointercancel', end, true);
  desk.addEventListener('dblclick', (e) => {
    if (tool === 'artboards') {
      boardDialog(false);
      return;
    }
    const text = e.target.closest('text');
    if (text && !$('inlineText')) editText(text);
  });
  const more = btn('More menus', () =>
    menu(
      more,
      Object.entries(commands).map(([name, list]) => [name, () => menu(more, list())]),
    ),
  );
  more.textContent = '•••';
  more.id = 'extraMenus';
  $('menus').append(more);
}
function editText(n) {
  if (!n || !n.isConnected || $('inlineText')) return;
  setTool('select');
  select(n);
  if(n.dataset.layout)return openType(n);
  const field = document.createElement('input'),
    r = n.getBoundingClientRect(),
    style = getComputedStyle(n);
  field.id = 'inlineText';
  field.setAttribute('aria-label', 'Edit canvas text');
  field.value = n.textContent;
  const width = Math.min(innerWidth - 20, Math.max(140, r.width + 36)),
    matrix = n.getScreenCTM(),
    size = clamp(parseFloat(style.fontSize) * Math.hypot(matrix.c, matrix.d), 16, 160);
  const center = style.textAnchor === 'middle';
  Object.assign(field.style, {
    width: width + 'px',
    top: clamp(r.top, 4, innerHeight - size * 1.35 - 10) + 'px',
    left: clamp(r.left - (center ? (width - r.width) / 2 : 7), 8, innerWidth - width - 8) + 'px',
    letterSpacing: (parseFloat(style.letterSpacing) || 0) * Math.hypot(matrix.a, matrix.b) + 'px',
    color: style.fill === 'none' ? '#111' : style.fill,
    caretColor: '#1875ff',
    fontFamily: style.fontFamily,
    fontWeight: style.fontWeight,
    fontSize: size + 'px',
    textAlign: style.textAnchor === 'middle' ? 'center' : 'left',
  });
  document.body.append(field);
  document.body.classList.add('typing');
  field.focus();
  field.select();
  field.onkeydown = (e) => {
    e.stopPropagation();
    if (e.isComposing) return;
    if (e.key === 'Escape') {
      field.value = n.textContent;
      field.blur();
    } else if (e.key === 'Enter') field.blur();
  };
  field.onblur = () => {
    field.remove();
    document.body.classList.remove('typing');
    if (!n.isConnected || field.value === n.textContent) return;
    const before = snapshot();
    n.textContent = field.value;
    select(n);
    remember(before);
  };
}
// Resolve ownership before moving any boards, so a mark can only move once.
function ownedMarks() {
  const base = svg.getScreenCTM().inverse();
  return [...svg.children]
    .filter(
      (n) => n instanceof SVGGraphicsElement && !['defs', 'mask', 'clipPath', 'symbol'].includes(n.localName),
    )
    .map((n) => {
      const r = n.getBoundingClientRect();
      const center = new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(base);
      return { n, index: boardAt(center), original: n.getAttribute('transform') || '' };
    });
}
function carryMarks(marks, old, copy = false) {
  if (!carry) return;
  for (const { n, index, original } of marks) {
    const from = old[index],
      to = copy ? board() : sheetData.boards[index];
    if (!from || !to) continue;
    const dx = to.x - from.x,
      dy = to.y - from.y;
    const target = copy ? n.cloneNode(true) : n; if(copy)renewPaintRefs(target);
    if (copy) {
      target.removeAttribute('data-selected');
      target.removeAttribute('id');
      svg.append(target);
    }
    if (dx || dy) target.setAttribute('transform', 'translate(' + [dx, dy] + ') ' + original);
    else if (original) target.setAttribute('transform', original);
    else target.removeAttribute('transform');
  }
}
function finishBoards(before, focus, previous = boardIndex) {
  rebuildBoards();
  select(null);
  remember(before, previous);
  if (focus) fitBoards(focus === 'all');
}
function appendBoard(copy) {
  if (sheetData.boards.length >= 1000) return;
  finishPath();
  const previous = boardIndex,
    before = snapshot(),
    old = sheetData.boards.slice(),
    marks = copy ? ownedMarks().filter((m) => m.index === boardIndex) : [];
  const r = extent(),
    b = {
      ...board(),
      x: r.x + r.w + sheetData.gap,
      name: copy ? board().name + ' copy' : 'Artboard ' + (old.length + 1),
    };
  boardIndex = sheetData.boards.push(b) - 1;
  if (copy) carryMarks(marks, old, true);
  finishBoards(before, 'all', previous);
}
function deleteBoard() {
  if (sheetData.boards.length < 2) return;
  const previous = boardIndex,
    before = snapshot();
  sheetData.boards.splice(boardIndex, 1);
  boardIndex = Math.min(boardIndex, sheetData.boards.length - 1);
  finishBoards(before, 'active', previous);
}
function reorderBoard(delta) {
  const list = sheetData.boards,
    next = boardIndex + delta;
  if (!list[next]) return;
  const before = snapshot();
  [list[boardIndex], list[next]] = [list[next], list[boardIndex]];
  boardIndex = next;
  finishBoards(before, false, next - delta);
}
function arrangeBoards() {
  const old = sheetData.boards,
    before = snapshot(),
    marks = ownedMarks();
  const w = Math.max(...old.map((b) => b.w)) + sheetData.gap,
    h = Math.max(...old.map((b) => b.h)) + sheetData.gap;
  sheetData.boards = old.map((b, i) => ({
    ...b,
    x: (i % sheetData.columns) * w,
    y: Math.floor(i / sheetData.columns) * h,
  }));
  carryMarks(marks, old);
  finishBoards(before, 'all');
}
function artMode() {
  setTool('artboards');
}
function boardGesture(e) {
  const p = worldPoint(e),
    anchor = e.target.dataset.anchor;
  const hit = anchor ? boardIndex : boardAt(p);
  if (hit >= 0) activateBoard(hit, false);
  const before = snapshot(),
    old = sheetData.boards.map((b) => ({ ...b })),
    marks = ownedMarks(),
    initial = boardIndex;
  const adding = hit < 0 || (e.altKey && !anchor);
  let moved = false;
  return {
    id: e.pointerId,
    move(v) {
      const q = worldPoint(v),
        dx = Math.round(q.x - p.x),
        dy = Math.round(q.y - p.y);
      if (!moved) {
        if (Math.hypot(dx, dy) * camera.k < 3) return;
        if (adding) {
          if (old.length >= 1000) return;
          boardIndex =
            sheetData.boards.push({
              ...board(),
              name: hit < 0 ? 'Artboard ' + (old.length + 1) : board().name + ' copy',
            }) - 1;
          rebuildBoards();
        }
        moved = true;
      }
      const b = board(),
        start = old[initial];
      if (hit < 0) {
        b.x = Math.round(Math.min(p.x, q.x));
        b.y = Math.round(Math.min(p.y, q.y));
        b.w = clamp(Math.abs(dx), 1, 1e6);
        b.h = clamp(Math.abs(dy), 1, 1e6);
      } else if (anchor) {
        if (anchor.includes('e')) b.w = clamp(start.w + dx, 1, 1e6);
        if (anchor.includes('s')) b.h = clamp(start.h + dy, 1, 1e6);
        if (anchor.includes('w')) {
          b.w = clamp(start.w - dx, 1, 1e6);
          b.x = start.x + start.w - b.w;
        }
        if (anchor.includes('n')) {
          b.h = clamp(start.h - dy, 1, 1e6);
          b.y = start.y + start.h - b.h;
        }
      } else {
        b.x = start.x + dx;
        b.y = start.y + dy;
        if (!adding) carryMarks(marks, old);
      }
      camera.fit = null;
      schedulePaint();
    },
    cancel() {
      boardIndex = initial;
      mount(before);
    },
    commit() {
      if (!moved) return;
      if (adding && hit >= 0)
        carryMarks(
          marks.filter((m) => m.index === hit),
          old,
          true,
        );
      finishBoards(before, false, initial);
    },
  };
}
function field(label, value, key, min, max) {
  const l = document.createElement('label'),
    input = document.createElement('input');
  l.append(label, input);
  input.name = key;
  input.value = value;
  input.required = true;
  if (typeof value === 'number') {
    input.type = 'number';
    input.min = min;
    input.max = max;
    input.step = 1;
  } else input.maxLength = 90;
  return l;
}
function boardDialog(create) {
  const b = board(),
    form = document.createElement('form');
  form.id = 'boardForm';
  const fields = form.elements;
  const presets = document.createElement('select');
  presets.setAttribute('aria-label', 'Preset');
  for (const [name, val] of [
    ['Custom', ''],
    ['Letter · 300 ppi','2550,3300'],
    ['A3 · 300 ppi','3508,4961'],
    ['A4 · 300 ppi', '2480,3508'],
    ['Web · Desktop','1440,900'],
    ['Mobile · Portrait','390,844'],
    ['Social · Portrait','1080,1350'],
    ['Video · Vertical','1080,1920'],
    ['4K landscape','3840,2160'],
    ['HD landscape', '1920,1080'],
    ['Square', '1080,1080'],
    ['Portrait', '900,1200'],
  ])
    presets.add(new Option(name, val));
  presets.onchange = () => {
    if (presets.value) [fields.w.value, fields.h.value] = presets.value.split(',');
  };
  form.append(
    presets,
    field(create ? 'Document' : 'Name', create ? 'Untitled-' + (serial + 1) : b.name, 'titleText'),
  );
  if (!create) form.append(field('X', b.x, 'x', -1e9, 1e9), field('Y', b.y, 'y', -1e9, 1e9));
  form.append(field('Width (px)', b.w, 'w', 1, 1e6), field('Height (px)', b.h, 'h', 1, 1e6));
  form.append(
    btn('Swap orientation', () => {
      [fields.w.value, fields.h.value] = [fields.h.value, fields.w.value];
    }),
  );
  if (create) form.append(field('Artboards', 1, 'count', 1, 1000));
  form.append(
    field('Columns', sheetData.columns, 'columns', 1, 1000),
    field('Spacing (px)', sheetData.gap, 'gap', 0, 1e6),
  );
  const submit = btn(create ? 'Create' : 'Apply', null);
  submit.type = 'submit';
  form.append(submit);
  form.onsubmit = async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form)),
      name = data.titleText.trim();
    if (!name) {
      fields.titleText.focus();
      return;
    }
    const w = +data.w,
      h = +data.h,
      gap = +data.gap,
      columns = +data.columns;
    modal.close();
    if (create) {
      await openDoc();
      docs[current].name = name;
      sheetData = {
        columns,
        gap,
        boards: Array.from({ length: +data.count }, (_, i) => ({
          x: (i % columns) * (w + gap),
          y: Math.floor(i / columns) * (h + gap),
          w,
          h,
          name: 'Artboard ' + (i + 1),
        })),
      };
      rebuildBoards();
      fitBoards(true);
      docs[current].source = saved = snapshot();
      syncWorkspace();
    } else {
      const before = snapshot(),
        old = sheetData.boards.slice(),
        marks = ownedMarks();
      sheetData.boards[boardIndex] = { x: +data.x, y: +data.y, w, h, name };
      Object.assign(sheetData, { columns, gap });
      carryMarks(marks, old);
      finishBoards(before, 'active');
    }
  };
  const view=document.createElement('div');view.className='boardPreview';
  const diagram=document.createElementNS(ns,'svg'),caption=document.createElement('small');
  diagram.setAttribute('aria-label','Artboard layout preview');
  view.append(diagram,caption);
  function previewBoards(){
    const n=clamp(Math.round(+fields.count?.value||1),1,1000);
    const w=clamp(+fields.w.value,1,1e6),h=clamp(+fields.h.value,1,1e6);
    const gap=clamp(+fields.gap.value,0,1e6),cols=clamp(Math.round(+fields.columns.value||1),1,n);
    const rows=Math.ceil(n/cols);
    diagram.setAttribute('viewBox',[0,0,cols*(w+gap)-gap,rows*(h+gap)-gap].join(' '));
    const frag=document.createDocumentFragment();
    for(let i=0;i<n;i++){
      const tile=document.createElementNS(ns,'rect');
      attrs(tile,{x:(i%cols)*(w+gap),y:Math.floor(i/cols)*(h+gap),width:w,height:h,fill:'white',stroke:'#888','vector-effect':'non-scaling-stroke'});
      frag.append(tile);
    }
    diagram.replaceChildren(frag);
    caption.textContent=n+' × '+w+' × '+h+' px';
  }
  form.addEventListener('input',e=>{
    if([fields.w,fields.h].includes(e.target))presets.value='';
    previewBoards();
  });
  presets.addEventListener('change',previewBoards);
  form.querySelector('button').addEventListener('click',()=>{presets.value='';previewBoards()});
  previewBoards();
  dialog(create ? 'New Document' : 'Artboard Options', view,form);
}
function renderBoardPanel() {
  const list = document.createElement('div');
  list.id = 'boardList';
  sheetData.boards.forEach((b, i) =>
    list.append(
      row(String(i + 1).padStart(2, '0') + '   ' + b.name, () => activateBoard(i), i === boardIndex),
    ),
  );
  const controls = document.createElement('div');
  controls.id = 'boardActions';
  function action(name, run, disabled = false) {
    const b = btn(name, run);
    b.disabled = disabled;
    controls.append(b);
  }
  action('New', () => appendBoard(false), sheetData.boards.length >= 1000);
  action('Duplicate', () => appendBoard(true), sheetData.boards.length >= 1000);
  action('Move up', () => reorderBoard(-1), !boardIndex);
  action('Move down', () => reorderBoard(1), boardIndex === sheetData.boards.length - 1);
  action('Options…', () => boardDialog(false));
  action('Delete', deleteBoard, sheetData.boards.length === 1);
  action('Rearrange All', arrangeBoards);
  action('Fit All', () => fitBoards(true));
  const check = document.createElement('input'),
    label = document.createElement('label');
  check.type = 'checkbox';
  check.checked = carry;
  check.onchange = () => (carry = check.checked);
  label.append(check, 'Move artwork with artboard');
  const title = document.createElement('h2');
  title.textContent = boardTitle();
  $('artboards').replaceChildren(
    list,
    title,
    controls,
    label,
    btn(tool === 'artboards' ? 'Done' : 'Edit Artboards', () =>
      tool === 'artboards' ? setTool('select') : artMode(),
    ),
  );
  list.scrollTop = Math.max(0, boardIndex * 26 - 70);
}
