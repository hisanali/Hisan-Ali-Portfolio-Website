/* Sidra Tailors: the made-to-measure designer.
   Five steps (style, cloth, details, fit, order) for a dishdasha or an abaya. Every choice redraws
   the garment on the hanger (garment.js), the picture moves in to the part you are changing, the
   measurements reshape the cut, and the price is added up line by line in OMR. The design lives
   in the page address, so a link brings it back. Nothing is ever sent. */
(() => {
  const D = window.SidraDraw;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const omr = (v) => `OMR ${v.toFixed(3)}`;
  const plus = (v) => (v ? `+${v.toFixed(3)}` : '');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- what the shop offers ---------- */
  const SHOP = {
    dishdasha: {
      one: 'dishdasha', making: 8,
      style: [['omani', 'Omani', 'Round neck, a short tassel, stitched embroidery'], ['emirati', 'Emirati', 'Collarless, with a long thin tassel'], ['saudi', 'Saudi', 'Two-button collar, placket and shirt cuffs'], ['kuwaiti', 'Kuwaiti', 'One-button collar and a clean front']],
      fabric: [['daily', 'Everyday blend', 'Poly-cotton. Easy to wash, easy to iron.', 'blend', 5.5], ['japan', 'Japanese blend', 'Soft, and it holds its shape all day.', 'fine', 9], ['spun', 'Japanese spun', 'Dense and matte. The Friday favourite.', 'spun', 13.5], ['silky', 'Silky finish', 'A light sheen that catches the light.', 'sheen', 11], ['linen', 'Linen blend', 'Textured and airy, for summer evenings.', 'linen', 12], ['swiss', 'Swiss cotton', 'Pure cotton, the coolest on the skin.', 'fine', 18], ['winter', 'Winter weave', 'Heavier and warm, December to February.', 'wool', 15]],
      colour: [['#f6f4ee', 'Pearl white'], ['#ffffff', 'Bright white'], ['#efe6d2', 'Cream'], ['#d9cdb8', 'Sand'], ['#c9c8c4', 'Stone'], ['#d3dde6', 'Sky'], ['#c5cdbb', 'Sage'], ['#d6d0e0', 'Lavender'], ['#6a5444', 'Coffee'], ['#5d5f48', 'Olive'], ['#2b3550', 'Navy'], ['#3f3d3b', 'Charcoal']],
      emb: [['none', 'Plain', 0], ['classic', 'Classic lines', 1.5], ['suri', 'Suri dots', 3], ['hand', 'Hand-stitched', 8]],
      thread: [['tone', 'Tone on tone'], ['#8a6a3a', 'Brass'], ['#a9adb4', 'Silver'], ['#6b4a34', 'Brown'], ['#2f3b57', 'Navy'], ['#5a1f2a', 'Maroon']],
      tassel: [['none', 'None'], ['short', 'Short'], ['classic', 'Classic'], ['long', 'Long']],
      tasselColour: [['match', 'Matching'], ['#f4f1e8', 'White'], ['#8a6a3a', 'Brass'], ['#6b4a34', 'Brown'], ['#2f3b57', 'Navy'], ['#5a1f2a', 'Maroon']],
      cuff: [['open', 'Open', 0], ['button', 'Buttoned', 0.5], ['link', 'For cufflinks', 1]],
      pocket: [['none', 'Side pockets only', 0], ['chest', 'Add a chest pocket', 0.5]],
      buttons: [['plain', 'White', 0], ['pearl', 'Mother of pearl', 1], ['gold', 'Gold studs', 2.5]],
      fit: [['slim', 'Slim'], ['regular', 'Regular'], ['loose', 'Loose']],
      fields: [['length', 'Length', 'Top of the shoulder down to the ankle bone.', 120, 165], ['shoulder', 'Shoulders', 'Across the back, from shoulder tip to shoulder tip.', 38, 58], ['chest', 'Chest', 'Around the fullest part, under the arms.', 84, 144], ['sleeve', 'Sleeve', 'Shoulder tip to the wrist bone, arm relaxed.', 48, 72], ['neck', 'Neck', 'Around the base of the neck, one finger loose.', 33, 50]],
      size: (h, b) => ({ length: Math.round(h * 0.815), shoulder: Math.round(h * 0.262 + [-2, 0, 3][b]), chest: Math.round([94, 104, 116][b] + (h - 172) * 0.35), sleeve: Math.round(h * 0.345), neck: Math.round([37.5, 40, 43][b] + (h - 172) * 0.04) }),
      height: [150, 200, 172],
      presets: [['The Friday white', { style: 'omani', fabric: 'spun', colour: '#f6f4ee', emb: 'classic', thread: 'tone', tassel: 'classic', tasselColour: 'match', cuff: 'open', pocket: 'none' }], ['Eid in brass', { style: 'omani', fabric: 'japan', colour: '#efe6d2', emb: 'hand', thread: '#8a6a3a', tassel: 'classic', tasselColour: '#8a6a3a', cuff: 'open', pocket: 'none' }], ['Office Saudi', { style: 'saudi', fabric: 'silky', colour: '#ffffff', emb: 'none', tassel: 'none', cuff: 'link', pocket: 'chest', buttons: 'pearl' }], ['Winter coffee', { style: 'kuwaiti', fabric: 'winter', colour: '#6a5444', emb: 'none', tassel: 'none', cuff: 'button', pocket: 'chest', buttons: 'plain' }]],
      start: { style: 'omani', fabric: 'japan', colour: '#f6f4ee', emb: 'classic', thread: '#8a6a3a', tassel: 'classic', tasselColour: 'match', cuff: 'open', pocket: 'none', buttons: 'plain', fit: 'regular', kumma: false, m: { length: 140, shoulder: 45, chest: 104, sleeve: 59, neck: 40 } },
    },
    abaya: {
      one: 'abaya', making: 12,
      cut: [['classic', 'Classic', 'Closed front, an easy everyday shape', 0], ['open', 'Open front', 'Worn open or snapped shut over an outfit', 1], ['butterfly', 'Butterfly', 'Wide wings that fall from the wrist', 3]],
      fabric: [['nida', 'Nida', 'Smooth and light. It never clings.', 'nida', 9], ['crepe', 'Korean crepe', 'Matte, with a soft grain. Hides creases.', 'crepe', 12], ['linen', 'Linen', 'Breathable and relaxed, for daytime.', 'linen', 14], ['chiffon', 'Double chiffon', 'Sheer over a lining, for occasions.', 'chiffon', 16]],
      colour: [['#17171a', 'Black'], ['#1c2433', 'Midnight'], ['#5b4a40', 'Mocha'], ['#8b7d70', 'Taupe'], ['#4d5140', 'Olive'], ['#47303e', 'Plum'], ['#b89a98', 'Dusty rose'], ['#b9b2a6', 'Stone']],
      sleeve: [['straight', 'Straight', 0], ['bell', 'Bell', 0], ['cuffed', 'Gathered cuff', 1]],
      trim: [['none', 'None', 0], ['piping', 'Piping', 2], ['lace', 'Lace band', 5], ['crystals', 'Crystals', 7], ['embroidery', 'Hand embroidery', 12]],
      trimColour: [['tone', 'Tone on tone'], ['gold', 'Gold'], ['silver', 'Silver'], ['copper', 'Copper'], ['pearl', 'Pearl']],
      trimAt: [['cuffs', 'Cuffs'], ['front', 'Front'], ['hem', 'Hem']],
      fit: [['slim', 'Close'], ['regular', 'Regular'], ['loose', 'Flowing']],
      fields: [['length', 'Length', 'Top of the shoulder to the floor, in the shoes you will wear.', 125, 168], ['shoulder', 'Shoulders', 'Across the back, from shoulder tip to shoulder tip.', 33, 48], ['bust', 'Bust', 'Around the fullest part.', 76, 134], ['hips', 'Hips', 'Around the widest part.', 82, 144], ['sleeve', 'Sleeve', 'Shoulder tip to the wrist bone, arm relaxed.', 48, 68]],
      size: (h, b) => ({ length: Math.round(h * 0.9), shoulder: Math.round(h * 0.235 + [-1, 0, 2][b]), bust: Math.round([86, 96, 110][b] + (h - 162) * 0.3), hips: Math.round([92, 102, 116][b] + (h - 162) * 0.3), sleeve: Math.round(h * 0.355) }),
      height: [145, 188, 162],
      presets: [['Everyday black', { cut: 'classic', fabric: 'nida', colour: '#17171a', sleeve: 'straight', trim: 'piping', trimColour: 'tone', trimAt: { cuffs: true, front: false, hem: false } }], ['Gold for the wedding', { cut: 'classic', fabric: 'chiffon', colour: '#17171a', sleeve: 'bell', trim: 'embroidery', trimColour: 'gold', trimAt: { cuffs: true, front: true, hem: true } }], ['Open mocha linen', { cut: 'open', fabric: 'linen', colour: '#5b4a40', sleeve: 'straight', trim: 'piping', trimColour: 'pearl', trimAt: { cuffs: true, front: true, hem: false } }], ['Midnight butterfly', { cut: 'butterfly', fabric: 'crepe', colour: '#1c2433', sleeve: 'straight', trim: 'crystals', trimColour: 'silver', trimAt: { cuffs: true, front: false, hem: true } }]],
      start: { cut: 'classic', fabric: 'nida', colour: '#17171a', sleeve: 'bell', trim: 'embroidery', trimColour: 'gold', trimAt: { cuffs: true, front: true, hem: false }, sheila: true, fit: 'regular', m: { length: 146, shoulder: 38, bust: 96, hips: 102, sleeve: 58 } },
    },
  };
  const STEPS = ['Style', 'Cloth', 'Details', 'Fit', 'Order'];
  const STYLE_DEFAULTS = { omani: { emb: 'classic', tassel: 'classic', cuff: 'open', pocket: 'none' }, emirati: { emb: 'none', tassel: 'classic', cuff: 'open', pocket: 'none' }, saudi: { emb: 'none', tassel: 'none', cuff: 'link', pocket: 'chest' }, kuwaiti: { emb: 'none', tassel: 'none', cuff: 'button', pocket: 'none' } };

  /* ---------- state ---------- */
  const copy = (o) => JSON.parse(JSON.stringify(o));
  const S = { g: 'dishdasha', step: 0, unit: 'cm', qty: 1, speed: 'standard', collect: 'khuwair', dishdasha: copy(SHOP.dishdasha.start), abaya: copy(SHOP.abaya.start), view: 'full', dim: null };
  try {
    const raw = location.hash.match(/d=([\w-]+)/);
    if (raw) { const saved = JSON.parse(decodeURIComponent(escape(atob(raw[1].replace(/-/g, '+').replace(/_/g, '/'))))); if (SHOP[saved.g]) { S.g = saved.g; Object.assign(S[saved.g], saved.o); S.qty = clamp(+saved.q || 1, 1, 12); } }
  } catch (_) { /* a broken link just starts fresh */ }
  const cur = () => S[S.g];
  const shop = () => SHOP[S.g];
  const find = (list, id) => list.find((x) => x[0] === id) || list[0];
  const saveLink = () => { const data = btoa(unescape(encodeURIComponent(JSON.stringify({ g: S.g, o: cur(), q: S.qty })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); history.replaceState(null, '', `#d=${data}`); };

  /* ---------- price ---------- */
  const lines = () => {
    const o = cur(), s = shop(), out = [];
    if (S.g === 'dishdasha') {
      const fab = find(s.fabric, o.fabric);
      out.push([`Cutting and stitching, ${find(s.style, o.style)[1]} style`, s.making + (o.style === 'saudi' || o.style === 'kuwaiti' ? 1 : 0)]);
      out.push([`${fab[1]}, ${find(s.colour, o.colour)[1].toLowerCase()}`, fab[4]]);
      if (o.style === 'omani' && o.emb !== 'none') out.push([`${find(s.emb, o.emb)[1]} embroidery`, find(s.emb, o.emb)[2]]);
      if (o.cuff !== 'open') out.push([`${find(s.cuff, o.cuff)[1]} cuffs`.replace('For cufflinks cuffs', 'Cufflink cuffs'), find(s.cuff, o.cuff)[2]]);
      if (o.pocket === 'chest') out.push(['Chest pocket', 0.5]);
      if (usesButtons(o) && o.buttons !== 'plain') out.push([`${find(s.buttons, o.buttons)[1]} buttons`, find(s.buttons, o.buttons)[2]]);
      if (o.kumma) out.push(['Matching kumma', 6]);
    } else {
      const fab = find(s.fabric, o.fabric), n = Object.values(o.trimAt).filter(Boolean).length;
      out.push([`Cutting and stitching, ${find(s.cut, o.cut)[1].toLowerCase()} cut`, s.making + find(s.cut, o.cut)[3]]);
      out.push([`${fab[1]}, ${find(s.colour, o.colour)[1].toLowerCase()}`, fab[4]]);
      if (o.sleeve === 'cuffed' && o.cut !== 'butterfly') out.push(['Gathered cuffs', 1]);
      if (o.trim !== 'none' && n) out.push([`${find(s.trim, o.trim)[1]} on the ${s.trimAt.filter(([k]) => o.trimAt[k]).map(([, name]) => name.toLowerCase()).join(', ')}`, find(s.trim, o.trim)[2] * (1 + 0.5 * (n - 1))]);
      if (o.sheila) out.push(['Matching sheila', 4]);
    }
    return out;
  };
  const usesButtons = (o) => o.style === 'saudi' || o.style === 'kuwaiti' || o.cuff === 'button';
  const totals = () => {
    const each = lines().reduce((s, l) => s + l[1], 0), sub = each * S.qty;
    const off = S.qty >= 3 ? Math.round(sub * 0.1 * 1000) / 1000 : 0, rush = S.speed === 'express' ? 3 * S.qty : 0, ship = S.collect === 'deliver' ? 1.5 : 0;
    return { each, sub, off, rush, ship, total: sub - off + rush + ship };
  };

  /* ---------- the picture ---------- */
  const svg = $('#garment');
  let views = { full: [0, 0, D.W, D.H] }, box = [0, 0, D.W, D.H], goal = box, raf = 0;
  const inch = (cm) => `${(cm / 2.54).toFixed(1)} in`;
  const unit = (cm) => (S.unit === 'cm' ? `${cm} cm` : inch(cm));
  const design = (o = cur(), g = S.g) => ({ ...o, tex: find(SHOP[g].fabric, o.fabric)[3] });
  const G3 = window.Sidra3D && window.Sidra3D.ok ? window.Sidra3D : null;
  let drawnKey = '';
  const draw = () => {
    if (G3) {
      const key = S.g + JSON.stringify(cur());
      if (key !== drawnKey) { G3.set(design(), S.g); drawnKey = key; }
      G3.dim(S.dim, S.dim ? unit(cur().m[S.dim]) : '');
      go(S.view, true);
      return;
    }
    D.dimScale = clamp(620 / (svg.clientHeight || 620), 1, 2.2);
    const r = D[S.g](design(), { id: 'g', dim: S.dim, unit });
    svg.innerHTML = r.svg;
    views = r.views;
    go(S.view, true);
  };
  let shown = '';
  const go = (name, keep) => {
    if (G3) {
      S.view = name;
      $$('.views button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === S.view)));
      $('#stage').classList.toggle('zoomed', S.view !== 'full');
      if (!keep || shown !== S.g + name) { G3.view(name, !shown); shown = S.g + name; }
      return;
    }
    S.view = views[name] ? name : 'full';
    goal = views[S.view];
    $('#stage').classList.toggle('zoomed', S.view !== 'full');
    $$('.views button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === S.view)));
    if (still || (keep && !raf && box.every((v, i) => Math.abs(v - goal[i]) < 0.5))) { box = goal.slice(); svg.setAttribute('viewBox', box.join(' ')); return; }
    if (raf) return;
    const tick = () => {
      box = box.map((v, i) => v + (goal[i] - v) * 0.16);
      const done = box.every((v, i) => Math.abs(v - goal[i]) < 0.4);
      if (done) box = goal.slice();
      svg.setAttribute('viewBox', box.map((v) => v.toFixed(1)).join(' '));
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };
  $$('.views button').forEach((b) => b.addEventListener('click', () => go(b.dataset.view)));
  const stills = new Map();
  const thumb = (o, view, id, g = S.g, w = 220, h = 165) => {
    if (G3) { const key = g + view + w + JSON.stringify(o); if (!stills.has(key)) stills.set(key, G3.snap(design(o, g), g, view, w, h)); return `<img src="${stills.get(key)}" alt="" width="${w}" height="${h}">`; }
    const r = D[g]({ ...design(o, g), kumma: false, sheila: false }, { id, bare: true }); return `<svg viewBox="${r.views[view].join(' ')}" aria-hidden="true" preserveAspectRatio="${view === 'full' ? 'xMidYMin' : 'xMidYMid'} slice">${r.svg}</svg>`; };

  /* ---------- building blocks for the panel ---------- */
  let uid = 0, refreshers = [];
  /* a set of radio choices: kind is thumb (little pictures), swatch (colours), card (name and note) or chip */
  const choice = ({ key, label, hint, kind, options, view, when, variant, get, set }) => {
    const name = `f${++uid}`, fs = el('fieldset', `group k-${kind}`);
    fs.append(el('legend', '', `<span>${label}</span><em></em>`));
    if (hint) fs.append(el('p', 'hint', hint));
    const row = el('div', 'opts');
    const read = get || (() => cur()[key]);
    for (const [id, title, a, b, c] of options) {
      const price = kind === 'card' ? c : typeof a === 'number' ? a : typeof b === 'number' ? b : 0;
      const lab = el('label', 'opt');
      lab.innerHTML = `<input type="radio" name="${name}" value="${id}">` + (kind === 'swatch' ? `<i style="--c:${id.startsWith('#') ? id : 'transparent'}" class="${id.startsWith('#') ? '' : `sw-${id}`}"></i><span class="sr">${title}</span>`
        : kind === 'thumb' ? `<span class="pic" data-id="${id}"></span><b>${title}</b>${typeof a === 'string' ? `<small>${a}</small>` : ''}${price ? `<em>${plus(price)}</em>` : ''}`
        : kind === 'card' ? `<i class="cloth" data-id="${id}"></i><span><b>${title}</b><small>${a}</small></span><em>${c.toFixed(3)}</em>`
        : `<b>${title}</b>${price ? `<em>${plus(price)}</em>` : ''}`);
      row.append(lab);
    }
    fs.append(row);
    fs.addEventListener('change', (e) => { if (e.target.name !== name) return; (set || ((v) => { cur()[key] = v; }))(e.target.value); if (view) S.view = view; update(); });
    if (view) fs.addEventListener('focusin', () => go(view));
    refreshers.push(() => {
      fs.hidden = when ? !when(cur()) : false;
      if (fs.hidden) return;
      const v = read();
      $$('input', fs).forEach((i) => { i.checked = i.value === v; });
      const picked = options.find((x) => x[0] === v);
      $('legend em', fs).textContent = picked ? picked[1] : '';
      if (kind === 'thumb') $$('.pic', fs).forEach((pic) => { pic.innerHTML = thumb(variant(pic.dataset.id), view, `t${name}${pic.dataset.id}`); });
      if (kind === 'card') $$('.cloth', fs).forEach((c) => { c.innerHTML = G3 ? thumb({ ...cur(), fabric: c.dataset.id }, 'swatch', '', S.g, 92, 92) : `<svg viewBox="270 330 60 60" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${D[S.g](design({ ...cur(), fabric: c.dataset.id }), { id: `c${name}${c.dataset.id}`, bare: true }).svg}</svg>`; });
    });
    return fs;
  };
  const toggle = (label, note, price, get, set) => {
    const lab = el('label', 'tog', `<input type="checkbox"><span><b>${label}</b><small>${note}</small></span><em>${plus(price)}</em><i></i>`);
    $('input', lab).addEventListener('change', (e) => { set(e.target.checked); update(); });
    refreshers.push(() => { $('input', lab).checked = get(); });
    return lab;
  };
  const stepper = (get, set, min, max, label, fmt = (v) => v) => {
    const w = el('div', 'stepper', `<button type="button" aria-label="Less ${label}">−</button><output></output><button type="button" aria-label="More ${label}">+</button>`);
    const [less, more] = $$('button', w);
    less.addEventListener('click', () => { set(clamp(get() - 1, min, max)); update(); });
    more.addEventListener('click', () => { set(clamp(get() + 1, min, max)); update(); });
    refreshers.push(() => { $('output', w).textContent = fmt(get()); less.disabled = get() <= min; more.disabled = get() >= max; });
    return w;
  };

  /* ---------- the five steps ---------- */
  const body = $('#body');
  const head = (title, lede) => { body.append(el('h1', '', title), el('p', 'lede', lede)); };
  const builders = {
    0() {
      const s = shop(), o = cur(), dd = S.g === 'dishdasha';
      head(dd ? 'Which dishdasha?' : 'Which cut?', dd ? 'Each country wears it a little differently. Start with the one you know, change anything after.' : 'The shape comes first. Cloth, sleeves and trims come next.');
      body.append(choice(dd
        ? { key: 'style', label: 'Style', kind: 'thumb', options: s.style, view: 'collar', variant: (id) => ({ ...cur(), style: id, ...STYLE_DEFAULTS[id], thread: cur().thread }), set: (v) => { Object.assign(cur(), { style: v }, STYLE_DEFAULTS[v]); } }
        : { key: 'cut', label: 'Cut', kind: 'thumb', options: s.cut, view: 'full', variant: (id) => ({ ...cur(), cut: id }) }));
      const pre = el('div', 'group presets', '<p class="legend"><span>Or start from a favourite</span></p>');
      const row = el('div', 'opts');
      s.presets.forEach(([name, set], i) => {
        const b = el('button', 'preset', `<span class="pic"></span><b>${name}</b>`);
        b.type = 'button';
        b.addEventListener('click', () => { Object.assign(cur(), copy(set)); S.view = 'full'; update(); toast(`${name}: now make it yours.`); });
        refreshers.push(() => { $('.pic', b).innerHTML = thumb({ ...o, ...cur(), ...set }, 'full', `p${i}`); });
        row.append(b);
      });
      pre.append(row);
      body.append(pre);
    },
    1() {
      const s = shop();
      head('Choose the cloth', 'Prices are for the full length, cut from one roll so the shade matches everywhere.');
      body.append(choice({ key: 'colour', label: 'Colour', kind: 'swatch', options: s.colour, view: 'full' }));
      body.append(choice({ key: 'fabric', label: 'Cloth', kind: 'card', options: s.fabric, view: 'chest' }));
    },
    2() {
      const s = shop();
      if (S.g === 'dishdasha') {
        head('The details', 'This is where two white dishdashas stop looking the same.');
        body.append(choice({ key: 'emb', label: 'Embroidery', kind: 'thumb', options: s.emb, view: 'collar', when: (o) => o.style === 'omani', variant: (id) => ({ ...cur(), emb: id }) }));
        body.append(choice({ key: 'thread', label: 'Thread', kind: 'swatch', options: s.thread, view: 'collar', when: (o) => o.style === 'omani' && o.emb !== 'none' }));
        body.append(choice({ key: 'tassel', label: 'Tassel', kind: 'chip', options: s.tassel, view: 'chest', when: (o) => o.style === 'omani' || o.style === 'emirati' }));
        body.append(choice({ key: 'tasselColour', label: 'Tassel colour', kind: 'swatch', options: s.tasselColour, view: 'chest', when: (o) => (o.style === 'omani' || o.style === 'emirati') && o.tassel !== 'none' }));
        body.append(choice({ key: 'cuff', label: 'Cuffs', kind: 'thumb', options: s.cuff, view: 'cuff', variant: (id) => ({ ...cur(), cuff: id }) }));
        body.append(choice({ key: 'buttons', label: 'Buttons', kind: 'chip', options: s.buttons, view: 'collar', when: usesButtons }));
        body.append(choice({ key: 'pocket', label: 'Pockets', kind: 'chip', options: s.pocket, view: 'chest' }));
        const extra = el('div', 'group');
        extra.append(toggle('A matching kumma', 'Stitched with the same thread as your embroidery.', 6, () => cur().kumma, (v) => { cur().kumma = v; S.view = 'full'; }));
        body.append(extra);
      } else {
        head('Sleeves and trim', 'Keep it quiet or make it the piece people ask about.');
        body.append(choice({ key: 'sleeve', label: 'Sleeves', kind: 'thumb', options: s.sleeve, view: 'cuff', when: (o) => o.cut !== 'butterfly', variant: (id) => ({ ...cur(), sleeve: id }) }));
        body.append(choice({ key: 'trim', label: 'Trim', kind: 'thumb', options: s.trim, view: 'cuff', variant: (id) => ({ ...cur(), trim: id, trimAt: { cuffs: true, front: false, hem: false }, sleeve: cur().sleeve === 'cuffed' ? 'straight' : cur().sleeve }) }));
        const where = el('fieldset', 'group k-chip', '<legend><span>Where</span><em></em></legend>');
        const row = el('div', 'opts');
        s.trimAt.forEach(([k, name]) => {
          const lab = el('label', 'opt', `<input type="checkbox" value="${k}"><b>${name}</b>`);
          $('input', lab).addEventListener('change', (e) => { cur().trimAt[k] = e.target.checked; S.view = k === 'cuffs' ? 'cuff' : k === 'hem' ? 'hem' : 'collar'; update(); });
          row.append(lab);
        });
        where.append(row);
        refreshers.push(() => { where.hidden = cur().trim === 'none'; $$('input', where).forEach((i) => { i.checked = !!cur().trimAt[i.value]; }); const n = Object.values(cur().trimAt).filter(Boolean).length; $('legend em', where).textContent = n > 1 ? `${n} places, each extra one is half price` : ''; });
        body.append(where);
        body.append(choice({ key: 'trimColour', label: 'Trim colour', kind: 'swatch', options: s.trimColour, view: 'cuff', when: (o) => o.trim !== 'none' }));
        const extra = el('div', 'group');
        extra.append(toggle('A matching sheila', 'Same cloth, same trim along the edge.', 4, () => cur().sheila, (v) => { cur().sheila = v; S.view = 'full'; }));
        body.append(extra);
      }
    },
    3() {
      const s = shop(), o = cur();
      head('Your measurements', 'Use ours as a start, or copy them from a piece that already fits you well.');
      const quick = el('div', 'group quick', `<p class="legend"><span>Quick start from your height</span><em id="q-h"></em></p><input type="range" id="q-height" min="${s.height[0]}" max="${s.height[1]}" value="${S.height?.[S.g] ?? s.height[2]}" aria-label="Height"><div class="opts k-chip-row" role="radiogroup" aria-label="Build">${['Slim build', 'Medium', 'Broad'].map((b, i) => `<button type="button" class="chipb" role="radio" data-b="${i}">${b}</button>`).join('')}</div>`);
      S.build ??= { dishdasha: 1, abaya: 1 }; S.height ??= {};
      const fill = () => { const h = +$('#q-height', quick).value; S.height[S.g] = h; Object.assign(o.m, s.size(h, S.build[S.g])); S.dim = 'length'; update(); };
      $('#q-height', quick).addEventListener('input', fill);
      $$('.chipb', quick).forEach((b) => b.addEventListener('click', () => { S.build[S.g] = +b.dataset.b; fill(); }));
      refreshers.push(() => { const h = +$('#q-height', quick).value; $('#q-h', quick).textContent = S.unit === 'cm' ? `${h} cm` : `${Math.floor(h / 30.48)} ft ${Math.round((h / 2.54) % 12)} in`; $$('.chipb', quick).forEach((b) => b.setAttribute('aria-checked', String(+b.dataset.b === S.build[S.g]))); });
      body.append(quick);

      const list = el('div', 'group fields', `<p class="legend"><span>Fine-tune</span><span class="unit" role="radiogroup" aria-label="Units"><button type="button" role="radio" data-u="cm">cm</button><button type="button" role="radio" data-u="in">in</button></span></p>`);
      $$('.unit button', list).forEach((b) => b.addEventListener('click', () => { S.unit = b.dataset.u; update(); }));
      refreshers.push(() => $$('.unit button', list).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.u === S.unit))));
      s.fields.forEach(([k, name, how, min, max]) => {
        const row = el('div', 'field', `<div><b>${name}</b><small>${how}</small></div>`);
        const st = stepper(() => o.m[k], (v) => { o.m[k] = v; S.dim = k; }, min, max, name.toLowerCase(), (v) => unit(v));
        row.append(st);
        row.addEventListener('pointerenter', () => { if (S.dim !== k) { S.dim = k; draw(); mark(); } });
        row.addEventListener('focusin', () => { if (S.dim !== k) { S.dim = k; draw(); mark(); } });
        row.dataset.k = k;
        list.append(row);
      });
      const mark = () => $$('.field', list).forEach((r) => r.classList.toggle('on', r.dataset.k === S.dim));
      refreshers.push(mark);
      body.append(list);
      body.append(choice({ key: 'fit', label: 'How you like it to sit', kind: 'chip', options: s.fit, view: 'full' }));
      body.append(el('p', 'note', 'Not sure? Choose a time at the last step and we will measure you in the shop, free.'));
    },
    4() {
      const o = cur();
      head('Your order', 'Check it over. We cut the cloth the same day.');
      const slip = el('div', 'slip');
      refreshers.push(() => {
        const t = totals();
        slip.innerHTML = `<p class="slip-h"><b>${S.g === 'dishdasha' ? `${find(shop().style, o.style)[1]} dishdasha` : `${find(shop().cut, o.cut)[1]} abaya`}</b><span>${shop().fields.map(([k, n]) => `${n} ${unit(o.m[k])}`).join(' · ')} · ${find(shop().fit, o.fit)[1]} fit</span></p><ul>${lines().map(([n, v]) => `<li><span>${n}</span><b>${v.toFixed(3)}</b></li>`).join('')}</ul><ul class="sum">${S.qty > 1 ? `<li><span>${S.qty} pieces</span><b>${t.sub.toFixed(3)}</b></li>` : ''}${t.off ? `<li class="off"><span>Three or more, 10% off</span><b>−${t.off.toFixed(3)}</b></li>` : ''}${t.rush ? `<li><span>Express stitching</span><b>${t.rush.toFixed(3)}</b></li>` : ''}${t.ship ? `<li><span>Delivery in Muscat</span><b>${t.ship.toFixed(3)}</b></li>` : ''}<li class="tot"><span>Total</span><b>${omr(t.total)}</b></li></ul>`;
      });
      body.append(slip);
      const qty = el('div', 'group rowline', '<div><b>How many?</b><small>Same design and size. Three or more take 10% off.</small></div>');
      qty.append(stepper(() => S.qty, (v) => { S.qty = v; }, 1, 12, 'pieces'));
      body.append(qty);
      body.append(choice({ label: 'When', kind: 'chip', options: [['standard', `Ready ${ready(5)}`], ['express', `Express, ready ${ready(2)}`, 3]], get: () => S.speed, set: (v) => { S.speed = v; } }));
      body.append(choice({ label: 'Collect', kind: 'chip', options: [['khuwair', 'Al Khuwair shop'], ['mabela', 'Al Mabela shop'], ['deliver', 'Deliver in Muscat', 1.5]], get: () => S.collect, set: (v) => { S.collect = v; } }));
      const form = el('form', 'group form', `<label>Name<input id="f-name" autocomplete="name"></label><label>Mobile<input id="f-tel" inputmode="tel" autocomplete="tel" placeholder="9123 4567"></label><label class="check"><input type="checkbox" id="f-measure"><span>Measure me in the shop before you cut</span></label><p class="err" id="f-err" role="alert"></p><p class="small">This is a demo. Nothing is sent, and no order is placed.</p><button type="submit" class="sr" tabindex="-1" aria-hidden="true">Place the order</button>`);
      form.id = 'order'; form.noValidate = true;
      form.addEventListener('submit', (e) => { e.preventDefault(); place(); });
      body.append(form);
      const share = el('button', 'link', 'Copy a link to this design');
      share.type = 'button';
      share.addEventListener('click', async () => { saveLink(); try { await navigator.clipboard.writeText(location.href); toast('Link copied. Open it anywhere to get this design back.'); } catch (_) { toast('The link is in the address bar now.'); } });
      body.append(share);
    },
  };
  const ready = (days) => {
    const d = new Date(Date.now() + 4 * 3600e3); // Muscat
    let left = days;
    while (left > 0) { d.setUTCDate(d.getUTCDate() + 1); if (d.getUTCDay() !== 5) left--; } // the workshop rests on Friday
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  };
  const place = () => {
    const name = $('#f-name').value.trim(), tel = $('#f-tel').value.replace(/\D/g, ''), err = $('#f-err');
    if (!name) { err.textContent = 'Please add your name.'; $('#f-name').focus(); return; }
    if (!/^(968)?[79]\d{7}$/.test(tel)) { err.textContent = 'Please add an Omani mobile number: 8 digits, starting with 7 or 9.'; $('#f-tel').focus(); return; }
    const t = totals(), no = `SD-${String(Math.abs([...name + tel].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7)) % 9000 + 1000)}`;
    const where = { khuwair: 'collect from Al Khuwair', mabela: 'collect from Al Mabela', deliver: 'delivered to you in Muscat' }[S.collect];
    body.innerHTML = '';
    refreshers = [];
    const done = el('div', 'done', `<p class="tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></p><h1 tabindex="-1">Thank you, ${name.split(' ')[0].replace(/[<>&]/g, '')}.</h1><p class="lede">Order ${no} would now be on the cutting table: ${S.qty} ${shop().one}${S.qty > 1 ? 's' : ''}, ${omr(t.total)}, ready ${ready(S.speed === 'express' ? 2 : 5)}, ${where}.${$('#f-measure')?.checked ? ' We would call you today to book your fitting.' : ''}</p><p class="small">This is a demo, so nothing was sent and nothing will be stitched.</p>`);
    const again = el('button', 'btn ghost', 'Design another');
    again.type = 'button';
    again.addEventListener('click', () => { S.placed = false; show(0); });
    done.append(again);
    body.append(done);
    S.placed = true;
    $('h1', done).focus();
    update();
  };

  /* ---------- steps, footer, switching garment ---------- */
  const stepsEl = $('#steps');
  STEPS.forEach((name, i) => {
    const li = el('li', '', `<button type="button"><i>${i + 1}</i><span>${name}</span></button>`);
    $('button', li).addEventListener('click', () => show(i));
    stepsEl.append(li);
  });
  const STEP_VIEW = ['full', 'full', null, 'full', 'full'];
  function show(i) {
    S.step = clamp(i, 0, 4); S.placed = false;
    S.dim = S.step === 3 ? 'length' : null;
    if (STEP_VIEW[S.step]) S.view = STEP_VIEW[S.step];
    else S.view = S.g === 'dishdasha' ? 'collar' : 'cuff';
    body.innerHTML = ''; refreshers = []; uid = 0;
    builders[S.step]();
    body.scrollTop = 0;
    update();
    if (matchMedia('(max-width: 899px)').matches && body.getBoundingClientRect().top < 0) $('.panel').scrollIntoView({ block: 'start' });
  }
  $('#back').addEventListener('click', () => show(S.step - 1));
  $('#next').addEventListener('click', () => { if (S.step === 4) { if (S.placed) return; $('#order').requestSubmit(); } else show(S.step + 1); });
  $$('.switch button').forEach((b) => b.addEventListener('click', () => { if (S.g === b.dataset.g) return; S.g = b.dataset.g; show(Math.min(S.step, 3)); }));
  $$('.switch button').forEach((b, i, all) => b.addEventListener('keydown', (e) => { if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; e.preventDefault(); const n = all[(i + 1) % 2]; n.focus(); n.click(); }));

  const toastEl = $('#toast');
  let toastT = 0;
  function toast(text) { toastEl.textContent = text; toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { toastEl.hidden = true; }, 3200); }

  function update() {
    const o = cur(), s = shop(), t = totals();
    refreshers.forEach((fn) => fn());
    draw();
    $$('.switch button').forEach((b) => { const on = b.dataset.g === S.g; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
    $$('#steps li').forEach((li, i) => { li.classList.toggle('on', i === S.step); li.classList.toggle('past', i < S.step); $('button', li).setAttribute('aria-current', i === S.step ? 'step' : 'false'); });
    $('#caption').textContent = S.g === 'dishdasha' ? `${find(s.style, o.style)[1]} dishdasha · ${find(s.fabric, o.fabric)[1]} · ${find(s.colour, o.colour)[1]}` : `${find(s.cut, o.cut)[1]} abaya · ${find(s.fabric, o.fabric)[1]} · ${find(s.colour, o.colour)[1]}`;
    $('#t-label').textContent = S.step === 4 ? 'Total' : `One ${s.one}`;
    $('#t-price').textContent = omr(S.step === 4 ? t.total : t.each);
    $('#back').hidden = S.step === 0 || S.placed;
    $('#next').hidden = !!S.placed;
    $('#next').textContent = S.step === 4 ? 'Place the order' : `Next: ${STEPS[S.step + 1].toLowerCase()}`;
    document.body.dataset.g = S.g;
    saveLinkSoon();
  }
  let linkT = 0;
  const saveLinkSoon = () => { clearTimeout(linkT); linkT = setTimeout(saveLink, 400); };

  show(0);
})();
