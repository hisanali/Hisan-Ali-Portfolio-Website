'use strict';
const desk = $('desk'),
  modal = $('modal'),
  popup = $('popup'),
  page = document.body;
const paths = {
  defaults:'M3 3H15V15H3Z M9 15V21H21V9H15',
  swap:'M5 6H14Q18 6 18 10V19M2 6L6 2M2 6L6 10M14 15L18 19L22 15',
  arrangeDocs:'M2 4H22V20H2Z M14 4V20 M14 12H22',
  firstBoard:'M6 6V18 M17 6L10 12L17 18Z',
  lastBoard:'M18 6V18 M7 6L14 12L7 18Z',
  prevBoard:'M15 6L9 12L15 18',
  nextBoard:'M9 6L15 12L9 18',
  zoomMenu:'M6 9L12 15L18 9',
  gradient:'M3 5H21V19H3Z M7 6V18 M10 6V18 M12 6V18 M14 6V18 M16 6V18 M18 6V18 M20 6V18',
  collapseLeft:'M11 6L5 12L11 18M19 6L13 12L19 18',
  collapseRight:'M5 6L11 12L5 18M13 6L19 12L13 18',
  builder: 'M15 10a6 6 0 1 1-12 0a6 6 0 1 1 12 0M11 16a6 6 0 1 1 9-5M13 13l3 9 1-4 5-1Z',
  free: 'M4 4H20V20H4Z M2 2H6V6H2Z M18 2H22V6H18Z M2 18H6V22H2Z M18 18H22V22H18Z',
  addPoint: 'M3 21L6 11L15 7L18 10L14 19Z M3 21L11 14 M2 5H10M6 1V9',
  removePoint: 'M3 21L6 11L15 7L18 10L14 19Z M3 21L11 14 M2 5H10',
  convert: 'M2 20L12 3L22 20',
  curvature: 'M2 20C14 20 8 4 22 4M2 18V22M20 2V6M10 10H14V14H10Z',
  reshape: 'M2 19Q10 -6 22 14M2 17V21M20 14H23M10 5H14V9H10Z',
  smooth: 'M1 14C7 -7 17 31 23 10M3 19L19 3',
  undo: 'M9 4L3 10L9 16M4 10H14Q21 10 21 17V20',
  redo: 'M15 4L21 10L15 16M20 10H10Q3 10 3 17V20',
  direct: 'M5 2L19 15L12 14L9 20Z M14 15L18 22',
  nib: 'M2 22L6 8L15 6L18 9L16 18Z M2 22L10 14M10 14A2 2 0 1 0 13 11A2 2 0 1 0 10 14M14 3L21 10L23 8L16 1Z',
  rotate: 'M4 11A8 8 0 1 1 6 18M1 6L4 12L9 8',
  scale: 'M3 10V3H21V20H14M2 13H11V22H2Z M12 12L18 6M13 6H18V11',
  reflect: 'M12 2V22M2 19L8 6V19ZM22 19L16 6V19Z',
  shear: 'M2 19L8 5H22L16 19Z',
  move: 'M12 2V22M8 6L12 2L16 6M8 18L12 22L16 18M2 12H22M6 8L2 12L6 16M18 8L22 12L18 16',
  width: 'M2 12H22M3 4Q19 12 3 20M21 4Q5 12 21 20',

  select: 'M5 2L20 15H12L8 22Z',
  hand: 'M7 21L2 12L4 11L7 14V5Q8 3 10 5V11V3Q12 1 13 3V11V4Q15 3 16 5V12V7Q19 5 19 8V15L17 21Z',
  pen: 'M3 21L5 15L17 3L21 7L9 19Z M5 15L9 19 M14 6L18 10',
  brush: 'M8 15L18 3Q23 0 21 6L11 17Q10 22 2 21Q5 20 5 17Q6 15 8 15Z',
  text: 'M4 7V4H20V7M12 4V20M8 20H16',
  line: 'M3 21L21 3',
  rect: 'M2 5H22V19H2Z',
  round: 'M6 4H18Q22 4 22 8V16Q22 20 18 20H6Q2 20 2 16V8Q2 4 6 4Z',
  ellipse: 'M2 12A10 8 0 1 0 22 12A10 8 0 1 0 2 12Z',
  polygon: 'M2 12L7 3H17L22 12L17 21H7Z',
  star: 'M12 2L15 9L22 9L17 14L19 22L12 17L5 22L7 14L2 9L9 9Z',
  triangle: 'M12 2L22 20H2Z',
  erase: 'M3 15L15 3L22 10L11 21H8Z M8 10L15 17M10 21H22',
  dropper: 'M3 21L5 15L14 6L18 10L9 19Z M12 4L20 12M15 7L20 2L22 4L17 9',
  zoom: 'M3 10A7 7 0 1 0 17 10A7 7 0 1 0 3 10M15 15L22 22',
  layers: 'M2 8L12 3L22 8L12 13Z M2 12L12 17L22 12M2 16L12 21L22 16',
  properties: 'M3 6H8M12 6H21M3 12H15M19 12H21M3 18H6M10 18H21M9 4V8M17 10V14M8 16V20',
  artboards: 'M6 2V18H22M2 6H18V22M9 9H15V15H9Z',
  links: 'M9 15L15 9M8 10L5 13A5 5 0 0 0 12 20L15 17M16 14L19 11A5 5 0 0 0 12 4L9 7',
  history: 'M3 12A9 9 0 1 1 6 19M3 5V12H9M12 6V12L16 15',
  colors: 'M12 3A9 9 0 1 0 12 21Q15 21 14 18Q12 14 18 14Q23 14 20 8Q18 3 12 3ZM8 9H9M12 7H13M16 9H17M6 13H7',
  grid: 'M3 3H21V21H3ZM9 3V21M15 3V21M3 9H21M3 15H21',
};
function icon(key) {
  const el = document.createElementNS(ns, 'svg'),
    path = document.createElementNS(ns, 'path');
  attrs(el, { viewBox: '0 0 24 24', 'aria-hidden': true });
  attrs(path, { d: paths[key] });
  el.append(path);
  return el;
}
function btn(label, action, key) {
  const b = document.createElement('button');
  b.type = 'button';
  b.title = label;
  b.setAttribute('aria-label', label);
  if (key) b.append(icon(key));
  else b.textContent = label;
  b.onclick = action;
  return b;
}
const click = (id) => () => $(id).click();
const cap = (s) => s[0].toUpperCase() + s.slice(1);
function menu(anchor, items, side = false) {
  const rect = anchor.getBoundingClientRect();
  popup.onkeydown=e=>{
    const list=[...popup.querySelectorAll('button:enabled')],i=list.indexOf(document.activeElement);
    if(e.key==='Escape'){e.stopPropagation();popup.hidden=true;anchor.focus?.();return}
    if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
      e.stopPropagation();e.preventDefault();
      const n=e.key==='Home'?0:e.key==='End'?list.length-1:(i+(e.key==='ArrowUp'?-1:1)+list.length)%list.length;
      list[n]?.focus();
    }
  };
  popup.replaceChildren();
  for (const [name, run, key, shortcut] of items) {
    const b = btn(
      name,
      () => {
        popup.hidden = true;
        run();
      },
      key,
    );
    if (key) b.append(name);
    if (shortcut) {
      const k = document.createElement('kbd');
      k.textContent = shortcut;
      b.append(k);
    }
    b.disabled = !run;
    popup.append(b);
  }
  popup.hidden = false;
  if(anchor.matches?.(':focus-visible'))popup.querySelector('button:enabled')?.focus();
  popup.style.left =
    Math.max(0, Math.min(innerWidth - popup.offsetWidth - 5, side ? rect.right + 3 : rect.left)) + 'px';
  popup.style.top =
    Math.max(0, Math.min(innerHeight - popup.offsetHeight - 4, side ? rect.top : rect.bottom + 2)) + 'px';
}
document.addEventListener(
  'pointerdown',
  (e) => {
    if (!popup.contains(e.target)) popup.hidden = true;
  },
  true,
);
function dialog(title, ...nodes) {
  $('title').textContent = title;
  $('body').replaceChildren(...nodes);
  modal.showModal();
}
$('close').onclick = () => modal.close();
const toolInfo = {
  builder: ['Shape Builder', '⇧M'],
  free: ['Free Transform', 'E'],
  addPoint: ['Add Anchor', '+'],
  removePoint: ['Remove Anchor', '-'],
  convert: ['Convert Anchor', '⇧C'],
  curvature: ['Curvature', '~'],
  reshape: ['Reshape Curve', '⇧B'],
  smooth: ['Smooth', '⇧N'],
  artboards: ['Artboard', '⇧O'],
  direct: ['Direct Selection', 'A'],
  nib: ['Pen', 'P'],
  rotate: ['Rotate', 'R'],
  scale: ['Scale', 'S'],
  reflect: ['Reflect', 'O'],
  shear: ['Shear'],
  move: ['Move'],
  width: ['Stroke Width', 'W'],
  select: ['Selection', 'V'],
  hand: ['Hand', 'H'],
  pen: ['Pencil', 'N'],
  brush: ['Paintbrush', 'B'],
  text: ['Type', 'T'],
  line: ['Line Segment', '\\'],
  rect: ['Rectangle', 'M'],
  round: ['Rounded Rectangle'],
  ellipse: ['Ellipse', 'L'],
  polygon: ['Polygon'],
  star: ['Star'],
  triangle: ['Triangle'],
  erase: ['Eraser', '⇧E'],
  dropper: ['Eyedropper', 'I'],
  zoom: ['Zoom', 'Z'],
};
const groups = [
  ['select'],
  ['direct'],
  ['move'],
  ['pen', 'smooth'],
  ['nib', 'addPoint', 'removePoint', 'convert'],
  ['line'],
  ['text'],
  ['rect', 'round', 'ellipse', 'polygon', 'star', 'triangle'],
  ['brush'],
  ['erase'],
  ['rotate'],
  ['scale', 'shear', 'free'],
  ['width'],
  ['reflect'],
  ['builder'],
  ['dropper'],
  ['artboards'],
  ['hand'],
  ['zoom'],
  ['curvature'],
  ['reshape'],
];
const slots = [];
const basicGroups = {
  Select:[['select'],['direct'],['move','free']],
  Shapes:[['rect','round','star','triangle'],['ellipse'],['polygon'],['line']],
  Draw:[['pen','smooth','reshape'],['erase'],['brush'],['curvature'],['nib','addPoint','removePoint','convert']],
  Modify:[['builder','width'],['rotate','reflect'],['scale','shear']],
  Type:[['text']],Navigate:[['zoom'],['hand'],['artboards']],Color:[['dropper']]
};
function toolMenu(keys) {
  return keys.map((k) => [toolInfo[k][0], () => setTool(k), k, toolInfo[k][1]]);
}
function buildTools(basic){
 $('tools').replaceChildren();slots.length=0;
 page.classList.toggle('basicTools',basic);
 const sections=basic?Object.entries(basicGroups):[['',groups]];
 for(const [name,items] of sections){
  if(name){
    const label=document.createElement('span');label.textContent=name;$('tools').append(label);
    if(name==='Color')$('tools').append(btn('Gradient (G)',click('gradientEdit'),'gradient'));
  }
  for (const keys of items) {
  const button = btn('', () => {});
  let timer,
    held = false;
  const show = () => {
    held = true;
    menu(
      button,
      keys.map((k) => [
        toolInfo[k][0],
        () => {
          button.dataset.tool = k;
          setTool(k);
        },
        k,
        toolInfo[k][1],
      ]),
      true,
    );
  };
  if (keys.length > 1) {
    button.className = 'group';
    button.oncontextmenu = (e) => {
      e.preventDefault();
      show();
    };
    button.onpointerdown = (e) => {
      if (e.button !== 0) return;
      held = false;
      button.setPointerCapture(e.pointerId);
      if (!e.altKey) timer = setTimeout(show, 320);
    };
    button.onpointerup = button.onpointercancel = () => clearTimeout(timer);
    button.onpointermove = (e) => {
      if (!button.contains(document.elementFromPoint(e.clientX, e.clientY))) clearTimeout(timer);
    };
  }
  button.onclick = (e) => {
    if (held && e.detail) {
      held = false;
      return;
    }
    const i = keys.indexOf(button.dataset.tool);
    const key = keys[e.altKey ? (i + 1) % keys.length : i];
    button.dataset.tool = key;
    setTool(key);
  };
  slots.push({ button, keys });
  $('tools').append(button);
  }
 }
}
$('more').onclick = () => menu($('more'), toolMenu(Object.keys(toolInfo)), true);
$('columns').onclick = () => page.classList.toggle('single');
let railPaintTarget='fill';
function targetPaint(key){
  railPaintTarget=key;if($('paintModes').firstElementChild)$('paintModes').firstElementChild.style.background=$(key).value;
  for(const k of ['fill','stroke'])$(k+'chip').setAttribute('aria-pressed',k===key);
}
for(const k of ['fill','stroke']){
  $(k+'chip').onclick=()=>{if(k===railPaintTarget)$(k).click();else targetPaint(k)};
  $(k+'chip').title=cap(k)+' (X) · Click active color to edit';
}
targetPaint('fill');
function paintable(){return !selected||(!selected.dataset.appearance&&!selected.dataset.veMask&&!selected.dataset.live)}
$('defaults').onclick=()=>{
  if(!paintable())return;
  $('fill').value='#ffffff';$('stroke').value='#000000';$('weight').value=1;
  targetPaint('fill');edit(n=>attrs(n,{fill:'#ffffff',stroke:'#000000','stroke-width':1}));syncWorkspace();
};
function noPaint(){
 if(!selected||!paintable())return;
 edit(n=>n.setAttribute(railPaintTarget,'none'));
}
$('paintModes').append(btn('Color',()=>$(railPaintTarget).click()),btn('Gradient (G)',click('gradientEdit')),btn('None (/)',noPaint));
for(const b of $('paintModes').children)b.textContent='';
for(const id of ['defaults','swap','arrangeDocs','firstBoard','prevBoard','nextBoard','lastBoard','zoomMenu'])$(id).replaceChildren(icon(id));
$('firstBoard').onclick=()=>activateBoard(0);
$('lastBoard').onclick=()=>activateBoard(sheetData.boards.length-1);
$('zoomMenu').onclick=()=>menu($('zoomMenu'),[
 ['Fit Artboard',click('fit')],['Fit All Artboards',click('fitAll')],
 ...[12.5,25,50,75,100,150,200,300,400,600,800,1200,1600,3200].map(n=>[n+'%',()=>zoomAt(n/100/camera.k)])]);
$('arrangeDocs').onclick=()=>menu($('arrangeDocs'),[
 ['New Document…',()=>boardDialog(true)],...docs.map((d,i)=>[(i===current?'✓  ':'')+d.name,()=>switchDoc(i)]),
 ['Next Document',docs.length>1&&(()=>switchDoc((current+1)%docs.length))],
 ['Previous Document',docs.length>1&&(()=>switchDoc((current+docs.length-1)%docs.length))]]);

$('swap').onclick = () => {
  if(!paintable())return;
  const a = $('fill'),
    b = $('stroke');
  [a.value, b.value] = [b.value, a.value];
  edit(n=>{
    const fill=n.getAttribute('fill')??'#000000',stroke=n.getAttribute('stroke')??'none';
    attrs(n,{fill:stroke,stroke:fill});
    if(fill!=='none'&&Number(n.getAttribute('stroke-width'))===0)n.setAttribute('stroke-width',1);
  });
  syncWorkspace();
};
for (const id of ['fill', 'stroke', 'weight']) {
  $('top' + id).onchange = () => {
    $(id).value = $('top' + id).value;
    $(id).dispatchEvent(new Event('change'));
    syncWorkspace();
  };
  $(id).addEventListener('change', () => syncWorkspace());
}
for (const id of ['opacity', 'alpha'])
  $(id).onchange = () =>
    edit((n) => n.setAttribute('opacity', Math.min(100, Math.max(0, +$(id).value)) / 100));
function duplicate() {
  applyMatrix(new DOMMatrix().translate(18, 18), true);
}
function bounds(n) {
  return n.getBBox();
}
function transform(n, cmd) {
  n.setAttribute('transform', (n.getAttribute('transform') || '') + ' ' + cmd);
}
function rotate(deg) {
  if (picked.length > 1) return applyMatrix(aroundPoint(pivot(), new DOMMatrix().rotate(deg)));
  edit((n) => {
    const r = bounds(n);
    transform(n, 'rotate(' + [deg, r.x + r.width / 2, r.y + r.height / 2] + ')');
  });
}
const aligns = ['Left', 'Horizontal center', 'Right', 'Top', 'Vertical center', 'Bottom'];
aligns.forEach((name, i) => {
  const axis = i < 3 ? 'x' : 'y',
    side = i % 3;
  const edge = [3, 12, 21][side];
  paths[name] =
    'M' + edge + ' 2V22 M' + [4, 5, 6][side] + ' 6h14v4h-14Z M' + [4, 8, 12][side] + ' 14h8v4h-8Z';
  $('align').append(btn('Align ' + name, () => alignSelection(axis, side / 2), name));
  paths['dist' + name] =
    [3, 9, 15]
      .map((left, j) => 'M' + left + ' ' + [7, 3, 6][j] + 'h3v' + [10, 18, 12][j] + 'h-3Z')
      .join(' ') +
    ' M' +
    edge +
    ' 1V23';
  $('distribute').append(
    btn('Distribute ' + name, () => alignSelection(axis, side / 2, true), 'dist' + name),
  );
});
$('pathPanel').append(pathButtons());
$('alignTarget').onchange = selectionUI;
$('spacing').append(
  btn('Space X', () => alignSelection('x', 0, 'spacing')),
  btn('Space Y', () => alignSelection('y', 0, 'spacing')),
);
function properties() {
  const box = $('transform');
  box.replaceChildren();
  $('alignSection').hidden = !selected;
  $('what').textContent = selected ? $('selection').textContent : 'No Selection';
  $('properties').classList.toggle('documentMode',!selected);
  if (!selected) {
    const h = document.createElement('h2');
    h.textContent = 'Document';
    const size=document.createElement('div');size.className='docSize';size.textContent=board().w+' × '+board().h+' px';
    const title=document.createElement('h2');title.textContent='Rulers & Grids';
    const picker=$('boardChooser').cloneNode(true);picker.removeAttribute('id');picker.setAttribute('aria-label','Document artboard');
    picker.selectedIndex=boardIndex;picker.onchange=()=>activateBoard(picker.selectedIndex);
    const label=document.createElement('label');label.append('Artboard',picker);
    const grid=btn('Grid',toggleGrid,'grid'),rulers=btn('Rulers',toggleRulers);
    grid.setAttribute('aria-pressed',page.classList.contains('grid'));
    rulers.setAttribute('aria-pressed',!page.classList.contains('no-rulers'));
    box.append(h,size,label,title,rulers,grid);
    return;
  }
  selectionFields(box);
}
const docs = [];
let current = -1,
  serial = 0;
function storeDoc() {
  if (current < 0) return;
  Object.assign(docs[current], {
    source: snapshot(),
    back: [...historyBack],
    next: [...historyNext],
    saved,
    active,
    camera: { ...camera },
    boardIndex,
    trim,
  });
}
function switchDoc(index) {
  if (index === current || drag || project.disabled) return;
  finishPath();
  storeDoc();
  current = index;
  const d = docs[index];
  historyBack.splice(0, Infinity, ...d.back);
  historyNext.splice(0, Infinity, ...d.next);
  saved = d.saved;
  active = project.value = d.active;
  mount(d.source);
  trim = d.trim;
  boardIndex = d.boardIndex;
  Object.assign(camera, d.camera);
  rebuildBoards();
  setTool('select');
  const url = new URL(location.href);
  if (active === 'blank') url.searchParams.delete('art');
  else url.searchParams.set('art', active);
  history.replaceState(null, '', url);
}
async function openDoc(key = 'blank') {
  if (project.disabled || drag || strokeGesture) return;
  finishPath();
  modal.close();
  storeDoc();
  await load(key);
  if (active !== key) {
    syncWorkspace();
    return;
  }
  current = docs.length;
  docs.push({ name: key === 'blank' ? 'Untitled-' + ++serial : project.selectedOptions[0].textContent });
  storeDoc();
  syncWorkspace();
}
function closeDoc(i) {
  storeDoc();
  const d = docs[i];
  if (d.source !== d.saved && !confirm('Close ' + d.name + ' without saving?')) return;
  discardDraft(d);
  docs.splice(i, 1);
  if (i === current) {
    current = -1;
    if (docs.length) switchDoc(Math.min(i, docs.length - 1));
    else openDoc();
  } else if (i < current) current--;
  syncWorkspace();
}
window.onbeforeunload = (e) => {
  flushDrafts();
  storeDoc();
  if (docs.some((d) => d.source !== d.saved)) {
    e.preventDefault();
    e.returnValue = true;
  }
};
function home() {
  const gallery = document.createElement('div');
  gallery.className = 'samples';
  for (const o of [...project.options].slice(1).sort((a,b)=>Number(a.value==='nocturne')-Number(b.value==='nocturne'))) {
    const b = btn(o.textContent, () => openDoc(o.value)),
      img = new Image();
    img.src = 'art/' + o.value + '.svg';
    img.alt = '';
    b.prepend(img);
    gallery.append(b);
  }
  const recent = document.createElement('div');
  for (const [i, d] of docs.entries())
    recent.append(
      btn(d.name, () => {
        modal.close();
        switchDoc(i);
      }),
    );
  recent.className='openDocs';
  const side=document.createElement('div');side.className='homeActions';
  const title=document.createElement('strong');title.textContent='Open documents';
  side.append(btn('New file…',()=>boardDialog(true)),btn('Open PDF or AI…',pdfImportDialog),title,recent);
  const main=document.createElement('div');main.className='homeSamples';
  const heading=document.createElement('strong');heading.textContent='Practice documents';
  main.append(heading,gallery);
  dialog('Vectenvo',side,main);
}
$('home').onclick = home;
$('new').onclick = () => openDoc();
const panelNames = ['properties', 'layers', 'artboards', 'history', 'links'];
const floats = new Map();
let panel = 'properties',
  order = [...panelNames];
const small = matchMedia('(max-width:740px)');
function renderDock() {
  $('panels').replaceChildren();
  for (const key of order) {
    const b = btn(cap(key), () => showPanel(key));
    b.dataset.panel = key;
    b.classList.toggle('active', key === panel);
    movable(b, (x, y) => place(key, x, y));
    $('panels').append(b);
    $(key).hidden = key !== panel;
  }
}
function showPanel(key) {
  page.classList.remove('canvas', 'compact','sideHidden');
  if ($('workspace').selectedIndex === 2) $('workspace').selectedIndex = preset;
  if (floats.has(key)) {
    $('contents').append($(key));
    floats.get(key).remove();
    floats.delete(key);
    order.push(key);
  }
  panel = key;
  renderDock();
  syncWorkspace();
}
function movable(el, finish, move) {
  el.onpointerdown = (e) => {
    if (e.button || e.target !== el) return;
    const r = el.getBoundingClientRect(),
      dx = e.clientX - r.left,
      dy = e.clientY - r.top;
    let moved = false;
    el.setPointerCapture(e.pointerId);
    el.onpointermove = (v) => {
      if (!moved && Math.hypot(v.clientX - e.clientX, v.clientY - e.clientY) < 6) return;
      moved = true;
      move?.(v.clientX - dx, v.clientY - dy);
      $('dock').classList.toggle('drop', v.clientX > innerWidth - $('dock').offsetWidth - 12);
    };
    el.onpointerup = el.onpointercancel = (v) => {
      el.onpointermove = el.onpointerup = el.onpointercancel = null;
      $('dock').classList.remove('drop');
      if (moved && v.type === 'pointerup') finish(v.clientX, v.clientY);
    };
  };
}
function position(win, x, y) {
  win.style.left = Math.max(0, Math.min(innerWidth - win.offsetWidth, x)) + 'px';
  win.style.top = Math.max(0, Math.min(innerHeight - 50, y)) + 'px';
}
function place(key, x, y) {
  if (x >= innerWidth - $('dock').offsetWidth - 12) {
    const next = [...$('panels').children].find(
      (b) => b.dataset.panel !== key && b.getBoundingClientRect().left + b.offsetWidth / 2 > x,
    )?.dataset.panel;
    showPanel(key);
    order = order.filter((k) => k !== key);
    order.splice(next ? order.indexOf(next) : order.length, 0, key);
    renderDock();
    return;
  }
  if (floats.has(key)) return;
  const win = document.createElement('section'),
    bar = document.createElement('div');
  win.className = 'float';
  bar.append(
    cap(key),
    btn('Dock', () => showPanel(key)),
  );
  win.append(bar, $(key));
  page.append(win);
  $(key).hidden = false;
  floats.set(key, win);
  position(win, x - 70, y - 12);
  order = order.filter((k) => k !== key);
  if (panel === key) panel = order[0];
  if (!order.length) page.classList.add('compact');
  movable(
    bar,
    (a, b) => place(key, a, b),
    (a, b) => position(win, a, b),
  );
  renderDock();
  syncWorkspace();
}
movable($('grip'), (x, y) => {
  if (panel) place(panel, x, y);
});
$('resize').onpointerdown = (e) => {
  const el = $('resize');
  el.setPointerCapture(e.pointerId);
  el.onpointermove = (v) =>
    page.style.setProperty('--width', Math.max(250, Math.min(430, innerWidth - v.clientX)) + 'px');
  el.onlostpointercapture = () => (el.onpointermove = null);
};
function collapse() {
  if (page.classList.contains('canvas')) layout(preset);
  else if (!order.length) showPanel('properties');
  else page.classList.toggle('compact');
}
$('collapse').onclick = collapse;
function layout(i,reset=false) {
  if(i===2){
    page.classList.add('canvas');$('workspace').selectedIndex=2;requestAnimationFrame(rulers);return;
  }
  if(page.classList.contains('canvas')&&i===preset&&!reset){
    page.classList.remove('canvas');$('workspace').selectedIndex=i;requestAnimationFrame(rulers);return;
  }
  buildTools(i===1);
  for (const k of [...floats.keys()]) showPanel(k);
  order = [...panelNames];
  page.style.removeProperty('--width');
  showPanel('properties');
  $('workspace').selectedIndex = i;
  if(reset){
    page.classList.remove('grid','outline','noContext');
  }
  page.classList.toggle('no-rulers', i === 1);
  page.classList.toggle('single', i === 1);
  page.classList.toggle('canvas', i === 2);
  page.classList.toggle('compact', i === 2 || small.matches);
  $('control').hidden = i === 1;
  page.classList.remove('sideHidden');
  $('context').removeAttribute('style');
  if(svg)properties();
  if (i !== 2) {
    preset = i;
    try {
      localStorage.setItem('ve.workspace', String(i));
    } catch {}
  }
  requestAnimationFrame(rulers);
}
$('workspace').onchange = () => layout($('workspace').selectedIndex);
small.onchange = () => page.classList.toggle('compact', small.matches);
function toggleGrid() {
  page.classList.toggle('grid');properties();
}
function toggleRulers() {
  page.classList.toggle('no-rulers');properties();
  requestAnimationFrame(rulers);
}
function colors() {
  showPanel('properties');
  $('swatches').scrollIntoView({ block: 'nearest' });
}
$('rail').append(
  btn('«', collapse),
  ...panelNames.map(k=>{
    const b=btn(cap(k),()=>showPanel(k),k);b.dataset.dock=k;return b;
  }),
  btn('Swatches', colors, 'colors'),
  btn('Gradient',click('gradientEdit'),'gradient'),
  btn('Align',()=>{showPanel('properties');$('alignSection').scrollIntoView({block:'nearest'})},'Horizontal center'),
  btn('Appearance',click('appearanceEdit'),'properties'),
  btn('Grid', toggleGrid, 'grid'),
  btn('Zoom In', click('plus'), 'zoom'),
);
function row(name, action, on = false) {
  const b = btn(name, action);
  b.className = 'row' + (on ? ' active' : '');
  return b;
}
function renderList() {
  if (!$('layers').hidden) renderLayerTree();
  if (!$('artboards').hidden) renderBoardPanel();
  if (!$('history').hidden) {
    const at = historyBack.length;
    $('history').replaceChildren(
      ...Array.from({ length: at + historyNext.length + 1 }, (_, i) =>
        row(
          i ? 'Edit ' + i : 'Original',
          () => {
            for (let j = 0; j < Math.abs(i - at); j++) $(i < at ? 'undo' : 'redo').click();
          },
          i === at,
        ),
      ),
    );
  }
}
function drawHandles() {
  const box = $('handles');
  box.hidden = tool === 'builder' || !selected || !selected.isConnected || !!activeEdit();
  $('pivot').hidden = box.hidden || !['scale', 'rotate', 'shear', 'reflect', 'free'].includes(tool);
  if (box.hidden) return;
  if (!$('pivot').hidden) {
    const p = mapPoint(svg.getScreenCTM(), pivot()),
      d = desk.getBoundingClientRect();
    $('pivot').style.left = p.x - d.left + 'px';
    $('pivot').style.top = p.y - d.top + 'px';
  }
  const r = unionBox(),
    base = desk.getBoundingClientRect();
  base.x -= desk.scrollLeft;
  base.y -= desk.scrollTop;
  Object.assign(box.style, {
    left: r.left - base.left + 'px',
    top: r.top - base.top + 'px',
    width: r.width + 'px',
    height: r.height + 'px',
  });
}
for (const [x, y] of [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
  [0.5, 0],
  [1, 0.5],
  [0.5, 1],
  [0, 0.5],
]) {
  const handle = document.createElement('i');
  Object.assign(handle.style, {
    left: x * 100 + '%',
    top: y * 100 + '%',
    cursor: x === 0.5 ? 'ns-resize' : y === 0.5 ? 'ew-resize' : x === y ? 'nwse-resize' : 'nesw-resize',
  });
  $('handles').append(handle);
  handle.onpointerdown = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!selected || drag) return;
    startResize(e, handle, x, y);
  };
}
function rulers() {
  drawNodes();
  drawHandles();
  if (!svg || page.classList.contains('no-rulers')) return;
  const r = paper.getBoundingClientRect(),
    base = desk.getBoundingClientRect(),
    ratio = devicePixelRatio;
  for (const vertical of [false, true]) {
    const canvas = $(vertical ? 'vertical' : 'horizontal'),
      length = vertical ? desk.clientHeight : desk.clientWidth;
    const w = vertical ? 17 : length,
      h = vertical ? length : 17;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    const c = canvas.getContext('2d');
    c.scale(ratio, ratio);
    const offset = vertical ? r.top - base.top : r.left - base.left,
      unit = camera.k;
    if (!unit) continue;
    const magnitude = 10 ** Math.floor(Math.log10(44 / unit));
    const step = [1, 2, 5, 10].map((v) => v * magnitude).find((v) => v * unit >= 44) || 10 * magnitude;
    c.fillStyle = '#ccc';
    c.font = '9px system-ui';
    const first = Math.floor(-offset / unit / step) * 5;
    for (let tick = 0; tick < length / 8 + 12; tick++) {
      const i = Number((((first + tick) * step) / 5).toPrecision(12));
      const x = Math.round(offset + i * unit),
        major = (first + tick) % 5 === 0;
      c.fillRect(vertical ? 12 : x, vertical ? x : 12, vertical ? 5 : 1, vertical ? 1 : 5);
      if (major) {
        c.save();
        if (vertical) {
          c.translate(10, x + 2);
          c.rotate(Math.PI / 2);
        } else c.translate(x + 2, 10);
        c.fillText(i, 0, 0);
        c.restore();
      }
    }
  }
}
let space = false;
const exportsList = [
  ['Legacy AI, EPS, DCS & Package…',exchangeDialog],
  ['Save AI via Illustrator…',illustratorExport],
  ['Print / Save as PDF…', printStudio],
  ['SVG  ·  Active artboard', click('save')],
  ['PNG  ·  Active artboard', click('png')],
  ['SVG  ·  All artboards', () => exportArt(false, true)],
  ['PNG  ·  All artboards', () => exportArt(true, true)],
];
$('export').onclick = () => menu($('export'), exportsList);
const commands = {
  File: () => [
    ['Placed Image Report…',placedImageReport],
    ['Recovery…',recoveryDialog],
    ['New Document…', () => boardDialog(true), null, '⌘N'],
    ['Document Setup…', () => boardDialog(false)],
    ['Open PDF or AI…', pdfImportDialog],
    ['Open Sample…', home],
    ['Place Linked Image…',()=>chooseLinked()],
    ['Open EPS or DCS…',pdfImportDialog],
    ['Place Image…',()=>$('traceFile').click()],
    ['Close Document', () => closeDoc(current)],
    ...exportsList,
  ],
  Edit: () => [
    ['Undo', historyBack.length && click('undo'), null, '⌘Z'],
    ['Redo', historyNext.length && click('redo'), null, '⇧⌘Z'],
    ['Duplicate', selected && duplicate],
    ['Delete', selected && click('remove')],
  ],
  Object: () => [
    ['Grayscale Solid Colors',()=>productionAction('gray')],
    ['Invert Solid Colors',()=>productionAction('invert')],
    ['Reverse Brush Direction',()=>productionAction('brush')],
    ['Reverse Paint Order',()=>productionAction('stack')],
    ['Add Anchor Points',insertMidpoints],
    ['Trim Line Ends to Crossing',trimLineEnds],
    ['Dimensions…',dimensionDialog],
    ['Transform…', selected && transformDialog],
    ['Transform Again', selected && docs[current]?.repeat && again, null, '⌘D'],
    ['Make Clipping Mask', canClip() && makeClip,null,'⌘7'],
    ['Release Clipping Mask', selected?.dataset.veClip && releaseClip,null,'⌥⌘7'],
    ['Make Compound Path', canJoin() && joinContours,null,'⌘8'],
    ['Release Compound Path', canSplit() && splitContours,null,'⌥⌘8'],
    ['Isolate Group', plainGroup(selected) && (()=>isolateGroup(selected))],
    ['Exit Isolation', groupScope()!==svg && exitGroup],
    ['Image Trace…',!$('traceEdit').hidden && openTrace],
    ['Envelope & warp…',!$('deformEdit').hidden && openDeform],
    ['Repeat / Blend…',!$('repeatEdit').hidden && openRepeat],
    ['Symbols…',()=>{showPanel('properties');$('symbolShelf').scrollIntoView({block:'nearest'})}],
    ['Group', picked.length > 1 && groupItems, null, '⌘G'],
    [
      'Ungroup',
      picked.some((n) => n.localName === 'g') &&
        !picked.some((n) => n.hasAttribute('data-live')) &&
        ungroupItems,
      null,
      '⇧⌘G',
    ],
    ['Pathfinder…', pathDialog],
    ['Make / Merge Live Paint', picked.length && !paintGroup() && makePaint],
    ['Expand Live Paint', paintGroup() && (() => finishPaint(paintGroup(), false))],
    ['Release Live Paint', paintGroup() && (() => finishPaint(paintGroup(), true))],
    ['Shape Builder…', picked.length > 1 && (() => openRegions(builderEditor))],
    [
      'Live Compound…',
      picked.length > 1
        ? () => openRegions(compoundEditor)
        : selected?.dataset.compound && (() => compoundEditor(selected)),
    ],
    ['Bring to Front', selected && click('front')],
    ['Send to Back', selected && click('back')],
    ['Rotate 90°', selected && (() => rotate(90))],
    ['Rotate −90°', selected && (() => rotate(-90))],
  ],
  Type: () => [
    ['Type Tool', () => setTool('text'), null, 'T'],
    [
      'Edit Text',
      selected?.localName === 'text' &&
        (() => {
          showPanel('properties');
          $('copy').select();
        }),
    ],
  ],
  Select: () => [
    ['Select All', selectAllItems, null, '⌘A'],
    ['Inverse', () => setPicked(objects().filter((n) => !picked.includes(n)))],
    [
      'Same Fill',
      selected &&
        (() =>
          setPicked(objects().filter((n) => getComputedStyle(n).fill === getComputedStyle(selected).fill))),
    ],
    [
      'Same Stroke',
      selected &&
        (() =>
          setPicked(
            objects().filter((n) => getComputedStyle(n).stroke === getComputedStyle(selected).stroke),
          )),
    ],
    ['Selection Tool', () => setTool('select'), null, 'V'],
    ['Deselect', () => select(null)],
    [
      'Top Object',
      () => {
        setTool('select');
        select(
          [...svg.children]
            .reverse()
            .find((n) => n instanceof SVGGraphicsElement && n.localName !== 'defs') || null,
        );
      },
    ],
  ],
  Effect: () => [
    ['Appearance & effects…',selected&&!$('appearanceEdit').hidden&&click('appearanceEdit')],
    ['Envelope & warp…',selected&&!$('deformEdit').hidden&&click('deformEdit')],
    ['Repeat / Blend…',selected&&!$('repeatEdit').hidden&&click('repeatEdit')],
    ['Image Trace…',selected&&!$('traceEdit').hidden&&click('traceEdit')],
    ['Brush settings…',selected&&!$('brushEdit').hidden&&click('brushEdit')],
  ],
  View: () => [
    ['Zoom In', click('plus')],
    ['Zoom Out', click('minus')],
    ['Fit Artboard', click('fit'), null, '⌘0'],
    ['Fit All', click('fitAll'), null, '⌥⌘0'],
    ['Actual Size', () => zoomAt(1 / camera.k), null, '⌘1'],
    ['Toggle Rulers', toggleRulers, null, '⌘R'],
    ['Toggle Grid', toggleGrid],
    ['First Artboard',boardIndex>0&&click('firstBoard')],
    ['Last Artboard',boardIndex<sheetData.boards.length-1&&click('lastBoard')],
    [
      trim ? 'Show Pasteboard Artwork' : 'Trim View',
      () => {
        trim = !trim;
        paintView();
      },
    ],
    ['Toggle Outline', () => page.classList.toggle('outline')],
    [page.classList.contains('noContext')?'Show Contextual Task Bar':'Hide Contextual Task Bar',()=>page.classList.toggle('noContext')],
    ['Reset Contextual Task Bar',()=>{page.classList.remove('noContext');$('context').removeAttribute('style');drawHandles()}],
    ['Canvas Only', () => layout(page.classList.contains('canvas') ? preset : 2), null, 'Tab'],
  ],
  Window: () => [
    ['Locate Selection',locateArtwork],
    ['Expand All Layers',()=>foldTree(false)],
    ['Collapse All Layers',()=>foldTree(true)],
    ...panelNames.map((k) => [cap(k), () => showPanel(k)]),
    ['Swatches', colors],
    ['Float Panel', panel && (() => place(panel, innerWidth / 2, 160))],
    [
      'Toggle Control Bar',
      () => {
        $('control').hidden = !$('control').hidden;
      },
    ],
    ['Interface…',interfaceDialog],
    ['Keyboard Increment…',nudgeSettings],
    ['Save Workspace',saveWorkspace],
    ['Restore Saved Workspace',restoreWorkspace],
    [page.classList.contains('sideHidden')?'Show Side Panels':'Hide Side Panels',()=>page.classList.toggle('sideHidden'),null,'⇧Tab'],
    ['Reset Essentials Classic', () => layout(0,true)],
    ['Reset Essentials',()=>layout(1,true)],
  ],
  Help: () => [
    ['Keyboard Shortcuts…',viewShortcuts],
    ['Export Keyboard Shortcuts…',shortcutList],
    ['Find Command…', search, null, '⌘K'],
    ['Vectenvo Gallery', () => (location.href = '/templates/vectenvo/')],
  ],
};
for (const [label, items] of Object.entries(commands)) {
  const b = btn(label, () => menu(b, items()));
  $('menus').append(b);
}
function search() {
  const input = document.createElement('input'),
    results = document.createElement('div');
  results.id = 'results';
  input.placeholder = 'Search tools, panels and commands';
  input.oninput = () => {
    const all = [...toolMenu(Object.keys(toolInfo)), ...Object.values(commands).flatMap((f) => f())];
    results.replaceChildren(
      ...all
        .filter(([name, run]) => run && name.toLowerCase().includes(input.value.toLowerCase()))
        .map(([name, run]) =>
          btn(name, () => {
            modal.close();
            run();
          }),
        ),
    );
  };
  input.onkeydown = (e) => {
    if (e.key === 'Enter') results.firstChild?.click();
  };
  dialog('Find Command', input, results);
  input.oninput();
  input.focus();
}
$('search').append(icon('zoom'));
$('search').onclick = search;
document.addEventListener('keydown', (e) => {
  if(!popup.hidden&&['ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault();const list=popup.querySelectorAll('button:enabled');
    list[e.key==='ArrowDown'?0:list.length-1]?.focus();return;
  }
  if (popup.hidden === false && e.key === 'Escape') {
    e.preventDefault();
    popup.hidden = true;
    return;
  }
  if (e.key === 'Escape') popup.hidden = true;
  if (
    e.defaultPrevented ||
    strokeGesture ||
    modal.open ||
    drag ||
    ['INPUT', 'SELECT'].includes(e.target.tagName)
  )
    return;
  const k = e.key.toLowerCase();
  if (e.metaKey || e.ctrlKey) {
    const run = {
      n: () => boardDialog(true),
      k: search,
      d: again,
      r: toggleRulers,
      y: () => page.classList.toggle('outline'),
      0: click(e.altKey ? 'fitAll' : 'fit'),
      1: () => zoomAt(1 / camera.k),
      s: click('save'),
      '=': click('plus'),
      '-': click('minus'),
    }[k];
    if (run) {
      e.preventDefault();
      run();
    }
    return;
  }
  if (tool === 'artboards' && ['delete', 'backspace'].includes(k)) {
    e.preventDefault();
    deleteBoard();
    return;
  }
  if (k === 'g' && !e.shiftKey && !$('gradientEdit').hidden) {e.preventDefault(); openGradient();return;}
  if (k === 'o' && e.shiftKey) {
    e.preventDefault();
    artMode();
    return;
  }
  if (k === ' ') {
    e.preventDefault();
    space = true;
  }
  if(k==='f'&&!e.altKey&&!e.repeat){e.preventDefault();layout(page.classList.contains('canvas')?preset:2);return}
  if(k==='tab'&&e.shiftKey&&(e.target===page||e.target.closest('#tools'))){
    e.preventDefault();page.classList.toggle('sideHidden');requestAnimationFrame(rulers);return;
  }
  if(k==='escape'&&page.classList.contains('canvas')){layout(preset);return}
  if (k === 'tab' && (e.target === page || e.target.closest('#tools'))) {
    e.preventDefault();
    layout(page.classList.contains('canvas') ? preset : 2);
  }
  if (k.startsWith('arrow') && selected) {
    e.preventDefault();
    const d = nudgeStep*(e.shiftKey ? 10 : 1);
    const dx=k==='arrowright'?d:k==='arrowleft'?-d:0;
    const dy=k==='arrowup'?-d:k==='arrowdown'?d:0;
    edit(n=>writeMatrix(transformBase(n),new DOMMatrix().translate(dx,dy)));
  }
  if (k === 'e' && e.shiftKey) {
    setTool('erase');
    return;
  }
  if(k==='x'){
    if(!e.repeat){if(e.shiftKey)$('swap').click();else targetPaint(railPaintTarget==='fill'?'stroke':'fill')}
    return;
  }
  if(k==='d'&&!e.altKey){$('defaults').click();return}
  if(k==='/'){e.preventDefault();noPaint();return}
  if (k === 'escape') {
    finishPath();
    select(null);
  }
  const key = Object.keys(toolInfo).find((t) => toolInfo[t][1]?.toLowerCase() === k);
  if (key) {
    e.preventDefault();
    setTool(key);
  }
});
window.addEventListener('resize', () => {
  for (const win of floats.values()) position(win, win.offsetLeft, win.offsetTop);
  $('context').removeAttribute('style');
});
window.onkeyup = (e) => {
  if (e.key === ' ') space = false;
};
window.onblur = () => (space = false);
function syncWorkspace() {
  if (!svg) return;
  for(const b of $('rail').querySelectorAll('[data-dock]')){
    b.setAttribute('aria-pressed',panel===b.dataset.dock&&!page.classList.contains('compact'));
  }
  for (const { button, keys } of slots) {
    const key = keys.includes(tool) ? tool : button.dataset.tool || keys[0];
    const [label, shortcut] = toolInfo[key];
    button.dataset.tool = key;
    button.title = label + (shortcut ? ' (' + shortcut + ')' : '');
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-pressed', String(key === tool));
    button.replaceChildren(icon(key));
  }
  for (const id of ['fill', 'stroke', 'weight']) $('top' + id).value = $(id).value;
  $('fillchip').style.background = $('fill').value;
  $('strokechip').style.setProperty('--stroke', $('stroke').value);
  for(const key of ['fill','stroke'])$(key+'chip').classList.toggle('emptyPaint',selected?.getAttribute(key)==='none');
  $('paintModes').firstElementChild.style.background=$(railPaintTarget).value;
  $('paintModes').lastElementChild.disabled=!selected||!paintable();
  $('swap').disabled=$('defaults').disabled=!paintable();
  $('alpha').value = $('opacity').value = 100 * Number(selected?.getAttribute('opacity') ?? 1);
  $('alpha').disabled = $('opacity').disabled = !selected;
  const typeNames={g:'Group',rect:'Rectangle',image:'Image',text:'Type',ellipse:'Ellipse',path:'Path'};
  $('selection').textContent = picked.length>1?picked.length+' Objects':selected?(typeNames[selected.localName]||cap(selected.localName)):'No Selection';
  const actions =
    tool === 'artboards'
      ? [
          ['New', () => appendBoard(false)],
          ['Duplicate', () => appendBoard(true)],
          ['Options…', () => boardDialog(false)],
          ['Done', () => setTool('select')],
        ]
      : selected
        ? [
            ['Duplicate', duplicate],
            ['Rotate 90°', () => rotate(90)],
            ['Deselect', () => select(null)],
          ]
        : [
            ['Document Setup…', () => boardDialog(false)],
            ['Edit Artboards', artMode],
            ['Fit All', click('fitAll')],
          ];
  const text = selected?.localName === 'text';
  const contextActions = selected
    ? [
        ...(text
          ? [['Edit Text', () => editText(selected)]]
          : [['Properties', () => showPanel('properties')]]),
        ['Duplicate', duplicate],
        ['Deselect', () => select(null)],
      ]
    : [];
  const controlActions = selected
    ? [
        ...(text ? [['Edit Text', () => editText(selected)],['Character…',click('typeEdit')]] : []),
        ...(picked.length>1 ? [['Group',groupItems]] : []),
        ['Arrange', () => menu($('actions').lastElementChild, commands.Object())],
      ]
    : actions;
  for (const [id, list] of [
    ['quick', actions],
    ['actions', controlActions],
    ['context', contextActions],
  ])
    $(id).replaceChildren(...list.map(([title, run]) => btn(title, run)));
  $('context').hidden = !selected;
  if (selected) {
    const grip = document.createElement('span');
    grip.textContent = '⠿';
    grip.title = 'Move contextual bar';
    $('context').prepend(grip);
    $('context').append(btn('Delete', click('remove')));
    grip.onpointerdown = (e) => {
      const bar = $('context'),
        r = bar.getBoundingClientRect(),
        stage = $('stage').getBoundingClientRect();
      grip.setPointerCapture(e.pointerId);
      grip.onpointermove = (v) => {
        bar.style.transform = 'none';
        bar.style.left =
          Math.max(0, Math.min(stage.width - r.width, r.left - stage.left + v.clientX - e.clientX)) + 'px';
        bar.style.top =
          Math.max(17, Math.min(stage.height - r.height, r.top - stage.top + v.clientY - e.clientY)) + 'px';
      };
      grip.onlostpointercapture = () => (grip.onpointermove = null);
    };
  }
  drawHandles();
  $('hint').textContent =
    tool === 'nib' ? 'Pen · Click for corners, drag for curves, Enter to finish' : toolInfo[tool][0];
  selectionUI();
  drawingControls();
  paper.style.cursor =
    tool === 'hand'
      ? 'grab'
      : tool === 'zoom'
        ? 'zoom-in'
        : ['move', 'direct', 'select'].includes(tool)
          ? 'default'
          : 'crosshair';
  page.classList.toggle('art-mode', tool === 'artboards');
  properties();
  liveControls();
  gradientControls();
  for(const button of page.querySelectorAll('nav [title="Gradient (G)"]'))button.disabled=!selected||$('gradientEdit').hidden;
  appearanceControls();
  for(const [title,key] of [['Gradient','gradientEdit'],['Align','alignSection'],['Appearance','appearanceEdit']]){
    const shortcut=$('rail').querySelector('[title="'+title+'"]');
    if(shortcut)shortcut.disabled=!selected||$(key).hidden;
  }
  renderSymbols();
  repeatControls();
  deformControls();
  traceControls();
  renderLinks();
  hierarchyControls();
  typeControls();
  $('captureBrush').hidden=!(picked.length===1 && ['path','rect','ellipse','circle','polygon'].includes(selected?.localName) &&
    (selected.localName!=='path'||(/z\s*$/i.test(selected.getAttribute('d'))&&(selected.getAttribute('d').match(/m/ig)||[]).length===1)));
  $('widthEdit').hidden = $('brushEdit').hidden = !(picked.length===1 && selected?.dataset.brush && selected.dataset.brushHash===brushHash(selected));
  syncBuilder();
  renderList();
  renderTabs();
  rulers();
}
function renderTabs() {
  const pct = (camera.k * 100).toFixed(1);
  $('tabs').replaceChildren(
    ...docs.map((d, i) => {
      const changed = i === current ? d.source !== saved : d.source !== d.saved;
      const b = btn(
        d.name + (changed ? '*' : '') + (i === current ? ' @ ' + pct + '% (RGB/Preview)' : ''),
        () => switchDoc(i),
      );
      const close = document.createElement('span');
      close.textContent = '×';
      close.title = 'Close document';
      close.onclick = (e) => {
        e.stopPropagation();
        closeDoc(i);
      };
      b.prepend(close);
      if (i === current) b.className = 'active';
      return b;
    }),
  );
  const tab = $('tabs').querySelector('.active');
  if (tab && tab.offsetLeft + tab.offsetWidth > $('tabs').clientWidth + $('tabs').scrollLeft)
    $('tabs').scrollLeft = tab.offsetLeft + tab.offsetWidth;
  else if (tab && tab.offsetLeft < $('tabs').scrollLeft) $('tabs').scrollLeft = tab.offsetLeft;
}
initCanvas();
let preset = 0;
try {
  if (localStorage.getItem('ve.workspace') === '1') preset = 1;
} catch {}
layout(preset);
const startKey = new URLSearchParams(location.search).get('art');
openDoc([...project.options].some((o) => o.value === startKey) ? startKey : 'blank').then(()=>{
 try{if(localStorage.getItem('ve.savedLayout.1'))restoreWorkspace()}catch{}
 recoveryTransaction('readonly',s=>s.count()).then(count=>{
  if(count)$('hint').textContent='Local backups available in File → Recovery';
 }).catch(recoveryError);
});
initBuilder();

// Layout preferences are local to this installation, separate from artwork.
function saveWorkspace(){
 const view={
  outline:page.classList.contains('outline'),sideHidden:page.classList.contains('sideHidden'),
  preset,order,panel,width:page.style.getPropertyValue('--width'),
  single:page.classList.contains('single'),compact:page.classList.contains('compact'),
  rulers:!page.classList.contains('no-rulers'),grid:page.classList.contains('grid'),
  control:!$('control').hidden,context:!page.classList.contains('noContext'),tone:page.dataset.tone,
  floats:[...floats].map(([key,win])=>[key,win.offsetLeft,win.offsetTop,win.offsetWidth,win.offsetHeight])
 };
 try{localStorage.setItem('ve.savedLayout.1',JSON.stringify(view));$('hint').textContent='Workspace saved'}
 catch{$('hint').textContent='Workspace storage unavailable'}
}
function restoreWorkspace(){
 let view;
 try{view=JSON.parse(localStorage.getItem('ve.savedLayout.1'))}catch{}
 if(!view||!Array.isArray(view.order)||!Array.isArray(view.floats)||![0,1].includes(view.preset)){
  $('hint').textContent='Choose Save Workspace first';return;
 }
 layout(view.preset,true);
 page.classList.toggle('outline',!!view.outline);
 page.classList.toggle('sideHidden',!!view.sideHidden);
 if(/^\d+px$/.test(view.width))page.style.setProperty('--width',clamp(parseInt(view.width),250,430)+'px');
 page.classList.toggle('single',view.single);
 page.classList.toggle('grid',view.grid);
 page.classList.toggle('no-rulers',!view.rulers);
 $('control').hidden=!view.control;page.classList.toggle('noContext',view.context===false);setTone(view.tone);
 if(!small.matches)for(const item of view.floats){
   if(!Array.isArray(item))continue;
   const [key,x,y,w,h]=item;
   if(!panelNames.includes(key)||floats.has(key)||![x,y,w,h].every(Number.isFinite))continue;
   place(key,0,80);
   const win=floats.get(key);
   if(win){win.style.width=clamp(w,200,innerWidth)+'px';win.style.height=clamp(h,100,innerHeight)+'px';position(win,x,y)}
 }
 order=[...new Set([...view.order,...panelNames])].filter(k=>panelNames.includes(k)&&!floats.has(k));
 panel=order.includes(view.panel)?view.panel:order[0];
 page.classList.toggle('compact',small.matches||view.compact||!panel);
 renderDock();syncWorkspace();
}
function setTone(tone){
 page.dataset.tone=['Graphite','Ash','Midnight'].includes(tone)?tone:'Ash';
}
function interfaceDialog(){
 const prefs=document.createElement('div');prefs.className='interfacePrefs';
 const original=page.dataset.tone;
 for(const tone of ['Midnight','Graphite','Ash']){
  const b=btn(tone,()=>{
   setTone(tone);for(const button of prefs.children)button.setAttribute('aria-pressed',button===b);
  });
  b.dataset.tone=tone;b.setAttribute('aria-pressed',tone===original);prefs.append(b);
 }
 let applied=false;
 modal.addEventListener('close',()=>{if(!applied)setTone(original)},{once:true});
 const buttons=document.createElement('div');buttons.className='gradFooter';
 buttons.append(btn('Cancel',()=>modal.close()),btn('Apply',()=>{
   applied=true;try{localStorage.setItem('ve.tone',page.dataset.tone)}catch{}modal.close();
 }));
 dialog('Interface brightness',prefs,buttons);
}
try{setTone(localStorage.getItem('ve.tone'))}catch{setTone('Ash')}
const dockMenu=btn('Panel options',()=>menu(dockMenu,commands.Window()));
dockMenu.textContent='☰';$('grip').prepend(dockMenu);
$('collapse').replaceChildren(icon('collapseRight'));
$('rail').firstChild.replaceChildren(icon('collapseLeft'));
$('rail').firstChild.title='Expand or collapse panels';
function railIcon(){
 $('columns').replaceChildren(icon(page.classList.contains('single')?'collapseRight':'collapseLeft'));
}
new MutationObserver(railIcon).observe(page,{attributes:true,attributeFilter:['class']});
railIcon();

function illustratorExport(){
 const form=document.createElement('div'),info=document.createElement('p');
 info.textContent='Requires desktop Adobe Illustrator. Download the script for the current artboard, then run it in Illustrator using File → Scripts → Other Script. Choose where to save the AI file. SVG conversion may change text or effects. Keep your original.';
 form.append(info,btn('Download Illustrator script',()=>{
  // Only hex digits from artwork enter the executable script.
  const data=new TextEncoder().encode(serializeScene(board(),true)),chunks=[];
  for(let i=0;i<data.length;i+=4096)chunks.push(Array.from(data.subarray(i,i+4096),b=>b.toString(16).padStart(2,'0')).join(''));
  const script=`#target illustrator
(function(){
 var dest=File.saveDialog("Save Illustrator artwork as .ai");
 if(!dest)return;
 if(!/\\.ai$/i.test(dest.name)){
  dest=new File(dest.fsName+".ai");
  if(dest.exists&&!confirm("Replace existing AI file?"))return;
 }
 var f=new File(Folder.temp.fsName+"/Vectenvo-"+new Date().getTime()+".svg");
 if(f.exists||!f.open("w"))throw Error("Cannot create temporary SVG");
 var doc;
 try{
  f.encoding="BINARY";
  var parts=${JSON.stringify(chunks)};
  for(var i=0;i<parts.length;i++){
   var s=parts[i],out="";
   for(var j=0;j<s.length;j+=2)out+=String.fromCharCode(parseInt(s.substr(j,2),16));
   if(!f.write(out))throw Error("Cannot write temporary SVG");
  }
  f.close();doc=app.open(f);
  var opts=new IllustratorSaveOptions();opts.pdfCompatible=true;
  doc.saveAs(dest,opts);
 }finally{if(f.opened)f.close();if(doc)doc.close(SaveOptions.DONOTSAVECHANGES);f.remove()}
})();`;
  const url=URL.createObjectURL(new Blob([script],{type:'text/plain'}));
  download(url,'jsx');setTimeout(()=>URL.revokeObjectURL(url),5000);modal.close();
 }));
 dialog('Save AI via Illustrator',form);
}
