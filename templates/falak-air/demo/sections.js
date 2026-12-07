// Falak Airways: the sections under the film. Route orbit, cabins, menu, screen, bags, club and flight status.
import { DEST } from '/templates/falak-air/demo/i18n.js';
import { $, $$, esc, ui, t, omr, cityName, onLang, toast } from '/templates/falak-air/demo/ui.js';

const NS = 'http://www.w3.org/2000/svg';
const PLANE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11c0-.7-.9-1.300-2-1.300h-4.500L10 3H8l2.200 6.700H5.500L4 7.800H2.500l.8 3.200-.8 3.200H4l1.500-1.900h4.700L8 19h2l4.500-6.700H19c1.100 0 2-.6 2-1.300z"/></svg>';

export function initSections({ booking, openSeats3D }) {
  /* ============ routes: an orbit map centred on Muscat ============ */
  const orbit = $('#orbit'), list = $('#dest-list'), card = $('#dest-card');
  const R = (mins) => 62 + (mins / 60) * 27, C = 320;
  const pos = (d) => { const a = d.brg * Math.PI / 180, r = R(d.mins); return [C + r * Math.sin(a), C - r * Math.cos(a)]; };
  let cur = 'IST';
  function drawOrbit() {
    let s = '', seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 90; i++) s += `<circle class="star" cx="${(rnd() * 640).toFixed(1)}" cy="${(rnd() * 640).toFixed(1)}" r="${(0.4 + rnd() * 0.9).toFixed(2)}" opacity="${(0.25 + rnd() * 0.6).toFixed(2)}"/>`;
    for (const h of [2, 4, 6, 8]) { const r = 62 + h * 27; s += `<circle class="ring" cx="${C}" cy="${C}" r="${r}"${h % 4 ? ' stroke-dasharray="2 6"' : ''}/><text class="ring-t" x="${C + r * 0.5 + 6}" y="${C + r * 0.866 + 4}">${esc(t('ringH', h))}</text>`; }
    s += `<path d="M${C} 22v-12m-4 5 4-5 4 5" fill="none" stroke="rgba(244,239,230,.6)"/><text class="ring-t" x="${C}" y="42" text-anchor="middle">N</text>`;
    DEST.forEach((d, i) => {
      const [x, y] = pos(d), mx = (C + x) / 2, my = (C + y) / 2, k = (i % 2 ? -1 : 1) * 0.2, cx = mx - (y - C) * k, cy = my + (x - C) * k;
      s += `<path class="arc" data-c="${d.c}" d="M${C} ${C}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}"/><path class="fly" pathLength="100" style="animation-delay:${(-i * 0.9).toFixed(1)}s;animation-duration:${(3.5 + d.mins / 110).toFixed(1)}s" d="M${C} ${C}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}"/>`;
    });
    for (const d of DEST) {
      const [x, y] = pos(d), up = y < C - 40 || d.c === 'DXB', ty = up ? y - 15 : y + 24, anchor = x < 130 ? 'start' : x > 520 ? 'end' : 'middle';
      s += `<g class="node" data-c="${d.c}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="transparent" stroke="none" style="fill:transparent;stroke:none"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5"/><text x="${x.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}">${d.c}<tspan class="nm" dx="7">${esc(cityName(d))}</tspan></text></g>`;
    }
    s += `<g class="hub"><circle class="halo" cx="${C}" cy="${C}" r="9"/><circle cx="${C}" cy="${C}" r="7"/><text class="ring-t" x="${C + 14}" y="${C + 4}" style="fill:#f4efe6;font-size:12px">MCT</text></g>`;
    orbit.innerHTML = s;
    orbit.setAttribute('aria-label', ui.lang === 'ar' ? 'خريطة المسارات: رحلات من مسقط إلى سبع مدن بحسب الاتجاه وزمن الطيران' : 'Route map: flights from Muscat to seven cities, placed by direction and flying time');
  }
  function drawList() {
    list.innerHTML = DEST.map((d) => `<li><button type="button" data-c="${d.c}" aria-pressed="${d.c === cur}"><span class="c">${d.c}</span><span class="n">${esc(cityName(d))}</span><span class="t">${Math.floor(d.mins / 60)}:${String(d.mins % 60).padStart(2, '0')}</span></button></li>`).join('');
  }
  function pick(c, quiet) {
    cur = c; const d = DEST.find((x) => x.c === c);
    for (const b of $$('button', list)) b.setAttribute('aria-pressed', String(b.dataset.c === c));
    for (const n of $$('.node, .arc', orbit)) n.classList.toggle('is-on', n.dataset.c === c);
    card.innerHTML = `<p class="eyebrow">${d.c} · ${esc(ui.lang === 'ar' ? d.car : d.cen)}</p><h3>${esc(cityName(d))}</h3><p>${esc(ui.lang === 'ar' ? d.bar : d.ben)}</p>
      <p class="from">${esc(t('flightTime', Math.floor(d.mins / 60), d.mins % 60))} · ${esc(t('perDay', d.n))}<br>${esc(t('oneWayFrom'))} <b>${esc(omr(d.price))}</b></p><button class="btn btn-gold btn-sm" type="button" data-book="${d.c}">${esc(t('bookRoute'))}</button>`;
    if (!quiet) card.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  }
  list.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pick(b.dataset.c, true); });
  orbit.addEventListener('click', (e) => { const n = e.target.closest('.node'); if (n) pick(n.dataset.c, true); });
  card.addEventListener('click', (e) => { const b = e.target.closest('[data-book]'); if (b) booking.prefill(b.dataset.book); });

  /* ============ cabins ============ */
  const tabs = $$('.tabs [role="tab"]');
  function selectTab(tab, focus) {
    for (const x of tabs) { const on = x === tab; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; }
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => { const dir = ui.lang === 'ar' ? -1 : 1, d = e.key === 'ArrowRight' ? dir : e.key === 'ArrowLeft' ? -dir : e.key === 'Home' ? -i : e.key === 'End' ? tabs.length - 1 - i : 0; if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); } });
  });
  const DEFS = `<defs><linearGradient id="fa-sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27327a"/><stop offset=".5" stop-color="#b9504c"/><stop offset="1" stop-color="#f6ad62"/></linearGradient><linearGradient id="fa-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2459"/><stop offset="1" stop-color="#141a45"/></linearGradient><linearGradient id="fa-lea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e2c3"/><stop offset="1" stop-color="#cfb382"/></linearGradient><linearGradient id="fa-fab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4759b4"/><stop offset="1" stop-color="#2a3684"/></linearGradient><radialGradient id="fa-glow"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".75"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient></defs>`;
  const WIN = (x) => `<rect x="${x}" y="64" width="62" height="92" rx="27" fill="#0b1030"/><rect x="${x + 7}" y="71" width="48" height="78" rx="21" fill="url(#fa-sun)"/><path d="M${x + 7} 132q24-12 48 0v0a21 21 0 0 1-21 17h-6a21 21 0 0 1-21-17z" fill="#f4efe6" opacity=".35"/>`;
  const dim = (x1, x2, y, label) => `<g stroke="#f4efe6" stroke-width="1" fill="none" opacity=".9"><path d="M${x1} ${y}H${x2}M${x1} ${y - 6}v12M${x2} ${y - 6}v12"/></g><text x="${(x1 + x2) / 2}" y="${y + 22}" text-anchor="middle" fill="#f4efe6" font-family="Red Hat Mono, monospace" font-size="15" letter-spacing="1.5">${label}</text>`;
  function drawCabins() {
    const ar = ui.lang === 'ar';
    $('#art-biz').innerHTML = `<svg viewBox="0 0 640 400" role="img" aria-label="${ar ? 'رسم جانبي لجناح الأعمال: حاجز ومقعد مائل ومسند قدمين وشاشة، وخط متقطع يبيّن السرير المسطّح بطول ١٩٦ سم' : 'Side drawing of a Business suite: a privacy shell, a reclined seat, an ottoman and a screen. A dashed outline shows the flat bed, 196 cm long'}">${DEFS}
      <rect width="640" height="296" fill="url(#fa-wall)"/><rect y="296" width="640" height="104" fill="#0b1030"/><path d="M0 296H640" stroke="#d8b97f" stroke-opacity=".5"/><path d="M0 36H640" stroke="#f4efe6" stroke-opacity=".12"/>
      ${WIN(190)}${WIN(372)}
      <circle cx="128" cy="150" r="70" fill="url(#fa-glow)"/>
      <path d="M62 296V150q0-56 50-56h10q34 0 40 40l22 162z" fill="#262f6b" stroke="#d8b97f" stroke-width="1.5"/><path d="M118 136h20l4 14h-28z" fill="#ffe2b0"/><path d="M128 124v12" stroke="#d8b97f" stroke-width="2"/>
      <g transform="rotate(-20 196 268)"><rect x="176" y="150" width="36" height="124" rx="16" fill="url(#fa-lea)"/><rect x="170" y="150" width="46" height="38" rx="13" fill="#f4efe6"/></g>
      <rect x="182" y="250" width="116" height="26" rx="12" fill="url(#fa-lea)"/><rect x="288" y="254" width="66" height="18" rx="9" fill="#dcc596" transform="rotate(16 288 263)"/>
      <rect x="160" y="276" width="170" height="20" rx="4" fill="#1a2152"/>
      <path d="M438 296v-40q0-12 12-12h52v52z" fill="url(#fa-lea)"/><path d="M500 296V118q0-24 24-24h14q24 0 24 24v178z" fill="#262f6b" stroke="#d8b97f" stroke-width="1.5"/>
      <path d="M494 128 392 190v40l102-18z" fill="#8fa6ff" opacity=".12"/><rect x="490" y="124" width="9" height="92" rx="3" fill="#b9c6ff"/>
      <rect x="386" y="214" width="96" height="7" rx="3" fill="#e9e2d2"/><path d="M430 221v30" stroke="#8d94bd" stroke-width="3"/>
      <rect x="176" y="243" width="328" height="32" rx="15" fill="none" stroke="#f4efe6" stroke-width="1.5" stroke-dasharray="5 6" opacity=".85"/>
      ${dim(176, 504, 336, '196 cm')}</svg>`;
    const seat = (x) => `<g transform="translate(${x} 0)"><g transform="rotate(-9 60 262)"><rect x="46" y="128" width="24" height="140" rx="11" fill="url(#fa-fab)"/><rect x="42" y="128" width="32" height="40" rx="11" fill="#f4efe6"/></g><rect x="52" y="246" width="96" height="22" rx="10" fill="url(#fa-fab)"/><path d="M70 268v28M128 268v28" stroke="#8d94bd" stroke-width="5"/><rect x="58" y="288" width="84" height="8" rx="3" fill="#1a2152"/><rect x="134" y="226" width="8" height="22" rx="3" fill="#8d94bd"/><rect x="118" y="220" width="40" height="7" rx="3" fill="#c9cfe6"/></g>`;
    $('#art-eco').innerHTML = `<svg viewBox="0 0 640 400" role="img" aria-label="${ar ? 'رسم جانبي لمقعدين في الدرجة السياحية مع طاولة وشاشة، والمسافة بين الصفين ٨٦ سم' : 'Side drawing of two Economy seats with a tray and a screen. The pitch between rows is 86 cm'}">${DEFS}
      <rect width="640" height="296" fill="url(#fa-wall)"/><rect y="296" width="640" height="104" fill="#0b1030"/><path d="M0 296H640" stroke="#d8b97f" stroke-opacity=".5"/><path d="M0 36H640" stroke="#f4efe6" stroke-opacity=".12"/>
      ${WIN(96)}${WIN(288)}${WIN(480)}
      ${seat(110)}${seat(330)}
      <rect x="378" y="160" width="7" height="46" rx="2" fill="#b9c6ff" transform="rotate(-9 381 183)"/><path d="M372 166 296 196v30l80-16z" fill="#8fa6ff" opacity=".12"/>
      <rect x="312" y="232" width="62" height="6" rx="3" fill="#e9e2d2"/><path d="M372 235l12 6" stroke="#8d94bd" stroke-width="3"/>
      ${dim(166, 386, 340, '86 cm')}</svg>`;
  }
  drawCabins();

  /* ============ dining ============ */
  let menuFor = 'business';
  function drawMenu() { const c = t('menuC'); $('#menu').innerHTML = t('menu.' + menuFor).map((m, i) => `<li><span>${esc(c[i])}</span><b>${esc(m[0])}</b><small>${esc(m[1])}</small></li>`).join(''); }
  for (const b of $$('[data-menu]')) b.addEventListener('click', () => { menuFor = b.dataset.menu; for (const x of $$('[data-menu]')) x.setAttribute('aria-pressed', String(x === b)); drawMenu(); });

  /* ============ entertainment ============ */
  const ART = [
    '<rect width="320" height="200" fill="#10163f"/><circle cx="236" cy="52" r="24" fill="#f6e2b8"/><circle cx="246" cy="46" r="24" fill="#10163f"/><path d="M0 150q70-52 150-8t170-30v88H0z" fill="#3a2a5c"/><path d="M0 172q90-40 190-6t130-22v56H0z" fill="#c9764a"/><path d="M0 190q110-26 320-8v18H0z" fill="#e9a468"/>',
    '<rect width="320" height="200" fill="#e9a468"/><circle cx="70" cy="70" r="30" fill="#f8dba6"/><path d="M0 140l60-50 50 34 60-64 70 60 80-40v120H0z" fill="#8a4a3c"/><path d="M0 170q160-30 320 0v30H0z" fill="#3a2a2c"/><path d="M214 176v-44m0 12-18-18m18 10 20-22m-20 8-6-26" stroke="#2a1c1c" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="212" cy="92" rx="40" ry="16" fill="#49613a"/>',
    '<rect width="320" height="200" fill="#1b2a6b"/><circle cx="160" cy="104" r="52" fill="#f4efe6"/><circle cx="160" cy="104" r="36" fill="none" stroke="#d8b97f" stroke-width="2"/><ellipse cx="160" cy="104" rx="110" ry="34" fill="none" stroke="#d8b97f" stroke-width="2" transform="rotate(-18 160 104)"/><circle cx="262" cy="70" r="7" fill="#e8824a"/><circle cx="150" cy="98" r="12" fill="#e8824a"/><circle cx="174" cy="114" r="8" fill="#49613a"/>',
    '<rect width="320" height="200" fill="#060920"/><g fill="#f4efe6"><circle cx="40" cy="30" r="1.500"/><circle cx="90" cy="64" r="1"/><circle cx="130" cy="24" r="2"/><circle cx="182" cy="52" r="1.200"/><circle cx="226" cy="22" r="1.600"/><circle cx="278" cy="70" r="1.200"/><circle cx="300" cy="30" r="1"/><circle cx="60" cy="100" r="1.200"/><circle cx="206" cy="96" r="1"/></g><path d="M40 30 130 24 182 52 226 22" stroke="#8fa6ff" stroke-width=".8" fill="none" opacity=".7"/><path d="M0 200V170l120-8 44-92h26l-10 92 140 14v24z" fill="#1b2a6b"/><path d="M168 82h18l-2 20h-24z" fill="#d8b97f"/>',
    '<rect width="320" height="200" fill="#0b1233"/><g fill="none" stroke="#f4efe6" stroke-opacity=".18"><circle cx="210" cy="120" r="40"/><circle cx="210" cy="120" r="80"/><circle cx="210" cy="120" r="120"/></g><path d="M210 120Q150 40 60 60" fill="none" stroke="#d8b97f" stroke-width="2" stroke-dasharray="4 5"/><circle cx="210" cy="120" r="5" fill="#d8b97f"/><circle cx="60" cy="60" r="5" fill="none" stroke="#f4efe6" stroke-width="2"/><path d="M136 62l10 2-4 9z" fill="#e8824a"/>'
  ];
  let ifeI = 0;
  function drawIfe() {
    const items = t('ife'), it = items[ifeI];
    $('#screen-art').innerHTML = `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">${ART[ifeI]}</svg>`;
    $('#screen-cat').textContent = it[0]; $('#screen-title').textContent = it[1]; $('#screen-meta').textContent = it[2];
    $('#ife-count').textContent = t('ifeN', ifeI + 1, items.length);
  }
  $('#ife-prev').addEventListener('click', () => { ifeI = (ifeI + ART.length - 1) % ART.length; drawIfe(); });
  $('#ife-next').addEventListener('click', () => { ifeI = (ifeI + 1) % ART.length; drawIfe(); });

  /* ============ baggage ============ */
  let bagFor = 'classic';
  const BAG = { light: [1, 1, 0, 0, '7 kg', '23 kg'], classic: [1, 1, 1, 0, '7 kg', '23 kg'], flex: [1, 1, 1, 1, '7 kg', '23 kg'], business: [1, 1, 1, 1, '10 kg', '32 kg'] };
  $('#bag-art').innerHTML = `<svg viewBox="0 0 420 180"><path d="M10 150H410" stroke="#0b1233" stroke-opacity=".3"/>
    <g class="b" data-b="0"><path d="M32 150v-44q0-8 8-8h40q8 0 8 8v44z" fill="#d8b97f"/><path d="M46 98q0-22 14-22t14 22" fill="none" stroke="#73531a" stroke-width="3"/><path d="M32 118h56" stroke="#73531a" stroke-opacity=".5"/></g>
    <g class="b" data-b="1"><rect x="120" y="66" width="56" height="80" rx="9" fill="#1b2a6b"/><path d="M134 66V40h28v26" fill="none" stroke="#1b2a6b" stroke-width="4"/><path d="M134 82v48M148 82v48M162 82v48" stroke="#f4efe6" stroke-opacity=".35" stroke-width="2"/><circle cx="132" cy="150" r="4" fill="#0b1233"/><circle cx="164" cy="150" r="4" fill="#0b1233"/></g>
    <g class="b" data-b="2"><rect x="212" y="36" width="78" height="110" rx="11" fill="#0b1233"/><path d="M236 36V22h30v14" fill="none" stroke="#0b1233" stroke-width="4"/><path d="M212 76h78M212 108h78" stroke="#d8b97f" stroke-width="2"/><circle cx="228" cy="150" r="4" fill="#0b1233"/><circle cx="274" cy="150" r="4" fill="#0b1233"/></g>
    <g class="b" data-b="3"><rect x="316" y="36" width="78" height="110" rx="11" fill="#e8824a"/><path d="M340 36V22h30v14" fill="none" stroke="#a04f22" stroke-width="4"/><path d="M316 76h78M316 108h78" stroke="#0b1233" stroke-opacity=".5" stroke-width="2"/><circle cx="332" cy="150" r="4" fill="#0b1233"/><circle cx="378" cy="150" r="4" fill="#0b1233"/></g>
    <g font-family="Red Hat Mono, monospace" font-size="12" fill="#0b1233" text-anchor="middle"><text x="148" y="172" id="bag-k1">7 kg</text><text x="251" y="172" id="bag-k2">23 kg</text><text x="355" y="172" id="bag-k3">23 kg</text></g></svg>`;
  function drawBags() {
    const b = BAG[bagFor];
    for (const g of $$('#bag-art .b')) g.classList.toggle('off', !b[+g.dataset.b]);
    $('#bag-k1').textContent = b[4]; $('#bag-k2').textContent = b[5]; $('#bag-k3').textContent = b[5];
    $('#bag-k2').setAttribute('opacity', b[2] ? 1 : 0.25); $('#bag-k3').setAttribute('opacity', b[3] ? 1 : 0.25);
    $('#bag-text').textContent = t('bag.' + bagFor);
  }
  for (const b of $$('[data-bag]')) b.addEventListener('click', () => { bagFor = b.dataset.bag; for (const x of $$('[data-bag]')) x.setAttribute('aria-pressed', String(x === b)); drawBags(); });

  /* ============ club ============ */
  const ICON = ['<path d="M8 50h58M22 50a15 15 0 0 1 30 0"/><path d="M37 22v8M17 30l5 6M57 30l-5 6" stroke-linecap="round"/>', '<circle cx="37" cy="34" r="11"/><path d="M37 10v7M37 51v7M13 34h7M54 34h7M20 17l5 5M54 17l-5 5M20 51l5-5M54 51l-5-5" stroke-linecap="round"/>', '<ellipse cx="37" cy="40" rx="30" ry="12" transform="rotate(-20 37 40)"/><path d="M37 8l3.500 10.500L51 22l-10.500 3.500L37 36l-3.500-10.500L23 22l10.500-3.500z"/>'];
  const TH = [10000, 24000, 40000];
  let earnCabin = 'economy';
  function drawTiers() { $('#tiers').innerHTML = t('tiers').map((x, i) => `<article class="tier"><svg viewBox="0 0 74 68" aria-hidden="true">${ICON[i]}</svg><h3>${esc(x[0])}</h3><p class="th">${esc(x[1])}</p><ul>${x[2].map((y) => `<li>${esc(y)}</li>`).join('')}</ul></article>`).join(''); }
  const earnDest = $('#earn-dest'), earnN = $('#earn-n');
  function drawEarn() {
    const keep = earnDest.value || 'LON';
    earnDest.innerHTML = DEST.map((d) => `<option value="${d.c}"${d.c === keep ? ' selected' : ''}>${esc(cityName(d))}</option>`).join('');
    const d = DEST.find((x) => x.c === keep), n = +earnN.value, stars = Math.round(d.price * 40 * (earnCabin === 'business' ? 2.5 : 1)) * 2 * n, names = t('tiers').map((x) => x[0]);
    $('#earn-out').textContent = n; $('#earn-stars').textContent = stars.toLocaleString('en-US');
    $('#earn-fill').style.width = Math.min(100, stars / 400) + '%';
    let ti = -1; TH.forEach((v, i) => { if (stars >= v) ti = i; });
    $('#earn-text').textContent = ti < 0 ? t('earnNone', (TH[0] - stars).toLocaleString('en-US')) : t('earnTier', names[ti]) + (ti < 2 ? t('earnNext', (TH[ti + 1] - stars).toLocaleString('en-US'), names[ti + 1]) : t('earnTop'));
    $$('.earn-bar span').forEach((sp, i) => { sp.textContent = names[i]; });
  }
  earnDest.addEventListener('change', drawEarn); earnN.addEventListener('input', drawEarn);
  for (const b of $$('[data-earn]')) b.addEventListener('click', () => { earnCabin = b.dataset.earn; for (const x of $$('[data-earn]')) x.setAttribute('aria-pressed', String(x === b)); drawEarn(); });
  let joined = false; $('#club-join').addEventListener('click', () => { joined = true; $('#club-note').textContent = t('joinNote'); }); onLang(() => { if (joined) $('#club-note').textContent = t('joinNote'); });

  /* ============ flight status ============ */
  const FS = [
    { no: 'FLK 204', a: 'MCT', b: 'DXB', dep: '20:25', arr: '21:30', st: 'ontime', gate: 'B4', pc: 0 },
    { no: 'FLK 110', a: 'MCT', b: 'SLL', dep: '07:25', arr: '09:05', st: 'boarding', gate: 'A2', pc: 4 },
    { no: 'FLK 730', a: 'MCT', b: 'LON', dep: '09:30', arr: '13:15', st: 'air', gate: 'B7', pc: 58 },
    { no: 'FLK 421', a: 'IST', b: 'MCT', dep: '14:20', arr: '20:30', st: 'delayed', gate: 'C1', pc: 0 },
    { no: 'FLK 662', a: 'MCT', b: 'KUL', dep: '21:45', arr: '08:40', st: 'landed', gate: 'B5', pc: 100 }
  ];
  const cityOf = (c) => (c === 'MCT' ? t('muscat') : cityName(DEST.find((d) => d.c === c)));
  let fsCur = 'FLK 730';
  function drawStatus(msg) {
    const f = FS.find((x) => x.no === fsCur), l = t('fsL');
    for (const b of $$('#fs-samples button')) b.setAttribute('aria-pressed', String(b.dataset.no === fsCur && !msg));
    if (msg) { $('#fs-card').innerHTML = `<p class="fs-msg">${esc(msg)}</p>`; return; }
    $('#fs-card').innerHTML = `<div class="fs-head"><span dir="ltr">${f.no}</span><span class="fs-badge ${f.st === 'delayed' ? 'warn' : f.st === 'air' ? 'air' : 'ok'}">${esc(t('fs.' + f.st))}</span></div>
      <div class="fs-route"><div><b>${f.a}</b><small>${esc(cityOf(f.a))}</small></div><div class="fs-track" style="--pc:${f.pc}%"><i></i>${PLANE}</div><div><b>${f.b}</b><small>${esc(cityOf(f.b))}</small></div></div>
      <dl class="fs-grid"><div><dt>${esc(l.dep)}</dt><dd>${f.dep}</dd></div><div><dt>${esc(l.arr)}</dt><dd>${f.arr}</dd></div><div><dt>${esc(l.gate)}</dt><dd>${f.gate}</dd></div><div><dt>${esc(l.ac)}</dt><dd>F72</dd></div></dl>
      <p class="fs-msg">${esc(t('fsMsg.' + f.st))}</p>`;
  }
  $('#fs-samples').innerHTML = FS.map((f) => `<li><button type="button" data-no="${f.no}" aria-pressed="false">${f.no}</button></li>`).join('');
  $('#fs-samples').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { fsCur = b.dataset.no; $('#fs-q').value = fsCur; drawStatus(); } });
  $('#fs-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = $('#fs-q').value.trim().toLowerCase();
    if (!q) { drawStatus(t('fsEmpty')); $('#fs-q').focus(); return; }
    const digits = q.replace(/\D/g, '');
    const hit = FS.find((f) => (digits && f.no.replace(/\D/g, '') === digits) || [f.a, f.b].some((c) => c !== 'MCT' && (c.toLowerCase() === q || DEST.find((d) => d.c === c).en.toLowerCase().startsWith(q) || DEST.find((d) => d.c === c).ar.startsWith(q))));
    if (hit) { fsCur = hit.no; drawStatus(); } else drawStatus(t('fsNone', $('#fs-q').value.trim()));
  });

  function drawAll() { drawOrbit(); drawList(); pick(cur, true); drawCabins(); drawMenu(); drawIfe(); drawBags(); drawTiers(); drawEarn(); drawStatus(); }
  onLang(drawAll);
  earnDest.innerHTML = '<option value="LON" selected>London</option>';
  drawAll();
}
