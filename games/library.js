document.addEventListener('DOMContentLoaded', async () => {
  const store = window.PlayStore;
  const $ = (s, root = document) => root.querySelector(s);
  const ar = new URLSearchParams(location.search).get('lang') === 'ar';
  const t = (en, arabic) => ar ? arabic : en;
  const mb = n => n < 1000000 ? Math.ceil(n / 1000) + t(' KB', ' كيلوبايت') :
    (n / 1e6).toFixed(n > 1e8 ? 0 : 1) + t(' MB', ' ميغابايت');
  const icons = {
    save: 'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
    saved: 'm4 13 5 5L20 6', update: 'M20 11a8 8 0 1 0-2 7M20 4v7h-7',
    close: 'm6 6 12 12M6 18 18 6', more: 'M4 12h.1M12 12h.1M20 12h.1',
    library: 'M3 5h18v15H3zM7 2h10M12 8v8m-3-3 3 3 3-3'
  };
  const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="' +
    (name === 'more' ? 3.7 : 2) + '" stroke-linecap="round" stroke-linejoin="round"><path d="' + icons[name] + '"/></svg>';
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const shelf = make('section', 'dl-shelf');
  shelf.id = 'downloads';
  shelf.dir = ar ? 'rtl' : 'ltr';
  shelf.setAttribute('aria-labelledby', 'dl-heading');
  shelf.setAttribute('translate', 'no');
  shelf.innerHTML = '<div class="dl-bar"><span class="dl-icon">' + icon('library') + '</span>' +
    '<div><h2 id="dl-heading"></h2><p class="dl-note"></p></div><button class="dl-browse" hidden type="button" aria-controls="dl-list"></button><button class="dl-install" hidden></button></div>' +
    '<div class="dl-list" id="dl-list"></div><p class="dl-alert" role="status"></p>';
  $('.p-hero-in').after(shelf);
  const say = text => { $('.dl-alert', shelf).textContent = text; };
  const supported = store && navigator.serviceWorker && window.caches && navigator.locks && crypto.subtle;
  if (!supported) {
    $('#dl-heading').textContent = t('Play offline', 'اللعب دون إنترنت');
    $('.dl-note', shelf).textContent = t('Open this page in a browser that supports offline storage to save games.', 'افتح الصفحة في متصفح يدعم التخزين دون اتصال لحفظ الألعاب.');
    return;
  }

  const cards = new Map();
  const dialog = make('dialog', 'dl-dialog');
  dialog.dir = shelf.dir;
  dialog.setAttribute('translate', 'no');
  dialog.setAttribute('aria-labelledby', 'dl-title');
  dialog.setAttribute('aria-describedby', 'dl-detail');
  document.body.append(dialog);
  let state = store.empty(), catalog, selected, pending, failed, confirming = false;
  let auto = false;
  const browse = $('.dl-browse', shelf);
  const list = $('.dl-list', shelf);
  browse.onclick = () => {
    if (!list.children.length) {
      $('#drive').scrollIntoView({ block: 'start' });
      $('[data-download="over-oman"]')?.focus({ preventScroll: true });
      return;
    }
    list.classList.toggle('expanded');
    setBrowse();
  };
  function setBrowse() {
    const count = list.children.length;
    const expanded = list.classList.contains('expanded');
    browse.textContent = !count ? t('Browse games ↓', 'استعرض الألعاب ↓') : expanded ?
      t('Show less', 'عرض أقل') : t('Show all', 'عرض الكل') + ' (' + count + ')';
    if (count) browse.setAttribute('aria-expanded', String(expanded));
    else browse.removeAttribute('aria-expanded');
    browse.hidden = count === 1;
  }
  const online = () => navigator.onLine;
  const saved = id => !!state.games[id];
  const update = id => store.outdated(state, catalog, id);
  const label = id => saved(id) ? t('Manage download', 'إدارة التنزيل') : t('Save offline', 'حفظ دون اتصال');
  const note = id => ({
    chess: t('Play the computer or pass the device to a friend.', 'العب ضد الكمبيوتر أو مع صديق على الجهاز نفسه.'),
    ludo: t('Play the computer or pass the device to friends.', 'العب ضد الكمبيوتر أو مع أصدقائك على الجهاز نفسه.'),
    'table-tennis': t('Practise with the ball machine.', 'تدرّب باستخدام آلة إرسال الكرات.'),
    'empire-street': t('Build your solo city. Shared streets need internet.', 'ابنِ مدينتك بمفردك. اللعب المشترك يحتاج إلى الإنترنت.'),
    afterdark: t('Includes Al Ma’bela, Halban Street, Junction and Muttrah. Afterdark Classic needs internet.', 'يشمل المعبيلة وشارع حلبان والتقاطع ومطرح. النسخة الكلاسيكية تحتاج إلى الإنترنت.'),
    'over-oman': t('Includes the map, terrain and satellite imagery.', 'يشمل الخريطة والتضاريس وصور الأقمار الصناعية.'),
    evermile: t('Drive solo. Shared drives and live leaderboards need internet.', 'قد بمفردك. القيادة المشتركة والنتائج المباشرة تحتاج إلى الإنترنت.')
  })[id] || t('Play solo on this device, even without a connection.', 'العب بمفردك على هذا الجهاز حتى دون اتصال بالإنترنت.');

  function recordText(id) {
    try {
      const wins = Number(localStorage.getItem('play-wins-' + id));
      if (wins) return t('Wins against the computer · ', 'انتصارات ضد الكمبيوتر · ') + wins;
      const best = Number(localStorage.getItem(id === 'reaction' ? 'game-reaction-best' : 'play-record-' + id));
      if (!best) return '';
      const unit = id === 'memory' ? t(' moves', ' حركات') : id === 'reaction' ? t(' ms', ' مللي ثانية') :
        ['color', 'word'].includes(id) ? ' / 10' : '';
      return t('Personal best · ', 'أفضل نتيجة · ') + best + unit;
    } catch (_) { return ''; }
  }
  function show(id) {
    selected = id;
    confirming = false;
    failed = null;
    paintDialog();
    if (!dialog.open) dialog.showModal();
  }
  function dismiss() { dialog.close(); }
  dialog.addEventListener('close', () => { selected = null; });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const b = dialog.getBoundingClientRect();
      if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) dismiss();
    }
  });
  function action(text, fn, cls = '') {
    const el = make('button', 'dl-action ' + cls, text);
    el.type = 'button';
    el.onclick = fn;
    dialog.append(el);
    return el;
  }
  function paintDialog() {
    const id = selected;
    const card = cards.get(id);
    if (!card) return;
    const focus = dialog.contains(document.activeElement);
    dialog.innerHTML = '<button class="dl-close" autofocus>' + icon('close') + '</button><img alt="">' +
      '<div class="dl-copy"><h2 id="dl-title"></h2><p id="dl-detail"></p><p class="dl-size"></p></div>';
    $('.dl-close', dialog).ariaLabel = t('Close', 'إغلاق');
    $('.dl-close', dialog).onclick = dismiss;
    $('img', dialog).src = card.img;
    $('#dl-title').textContent = card.name;
    const detail = $('#dl-detail'), size = $('.dl-size', dialog);
    if (pending?.id === id) {
      detail.textContent = t('Keep this page open until the download finishes.', 'اترك هذه الصفحة مفتوحة حتى اكتمال التنزيل.');
      const progress = make('progress', 'dl-progress');
      progress.max = 100;
      progress.ariaLabel = t('Download progress', 'تقدم التنزيل');
      dialog.append(progress);
      action(t('Cancel download', 'إلغاء التنزيل'), () => pending.controller.abort());
      setPercent(pending.percent);
    } else if (confirming) {
      detail.textContent = t('Remove the download from this device? Your scores and game progress will stay here.', 'إزالة التنزيل من هذا الجهاز؟ ستبقى نتائجك وتقدمك في اللعبة.');
      const others = Object.values(state.games).filter(game => game !== state.games[id]);
      const shared = new Set(others.length ? [...state.shell, ...others.flatMap(game => game.parts)] : []);
      const freed = Object.entries(state.parts).reduce((n, [hash, part]) => n + (shared.has(hash) ? 0 : part.bytes), 0);
      size.textContent = freed ? t('Frees ', 'سيتم توفير ') + mb(freed) : t('Shared files stay for other games.', 'ستبقى الملفات المشتركة للألعاب الأخرى.');
      action(t('Remove download', 'إزالة التنزيل'), () => run(id, true), 'danger');
      action(t('Keep game', 'الاحتفاظ باللعبة'), () => show(id), 'secondary');
    } else {
      detail.textContent = note(id);
      const record = recordText(id);
      if (record) detail.after(make('p', 'dl-record', record));
      const available = catalog?.games[id] && online();
      const bytes = available && store.needed(state, catalog, id);
      if (failed) size.textContent = failed;
      else if (!saved(id) && !available) size.textContent = t('Connect to the internet to download this game.', 'اتصل بالإنترنت لتنزيل هذه اللعبة.');
      else if (!saved(id) || (available && update(id))) size.textContent = bytes
        ? t('Download · ', 'حجم التنزيل · ') + mb(bytes) + (bytes > 5e7 ? t(' · Wi-Fi recommended', ' · يفضّل استخدام واي فاي') : '')
        : t('Files already on this device', 'الملفات موجودة على الجهاز');
      else {
        size.classList.add('is-ready');
        size.textContent = '✓ ' + t('Ready offline', 'جاهزة دون اتصال');
      }
      if (saved(id)) action(t('Play now', 'العب الآن'), () => { dismiss(); play(id); });
      if (available && (!saved(id) || update(id))) {
        action(failed ? t('Try again', 'إعادة المحاولة') : saved(id) ? t('Update download', 'تحديث التنزيل') :
          t('Save offline', 'حفظ دون اتصال'), () => {
          navigator.storage?.persist?.().catch(() => {});
          run(id);
        }, saved(id) ? 'secondary' : '').disabled = !!pending;
      }
      if (saved(id)) action(t('Remove download', 'إزالة التنزيل'), () => { confirming = true; paintDialog(); }, 'secondary').disabled = !!pending;
      if (pending) size.textContent = t('Finishing another download…', 'جارٍ إكمال تنزيل آخر…');
    }
    if (focus) $('.dl-action', dialog)?.focus();
  }

  function play(id) {
    const card = cards.get(id);
    if (card.pick.dataset.game) {
      $('[data-game-filter="all"]')?.click();
      const search = $('[data-game-search]');
      if (search?.value) { search.value = ''; search.dispatchEvent(new Event('input')); }
    }
    card.pick.click();
  }
  function setPercent(value) {
    if (!pending) return;
    pending.percent = value;
    const percent = value + '%';
    const button = cards.get(pending.id).button;
    button.textContent = percent;
    button.ariaLabel = cards.get(pending.id).name + ' ' + percent;
    if (selected === pending.id && $('progress', dialog)) {
      $('progress', dialog).value = value;
      $('.dl-size', dialog).textContent = percent;
    }
  }
  function render() {
    const ids = Object.keys(state.games).filter(id => cards.has(id));
    const total = Object.values(state.parts).reduce((sum, part) => sum + part.bytes, 0);
    $('#dl-heading').textContent = ids.length ? t('My offline games', 'ألعابي دون إنترنت') : t('Play offline', 'العب دون إنترنت');
    $('.dl-note', shelf).textContent = ids.length
      ? ids.length + t(' saved · ', ' محفوظة · ') + mb(total) + t(' on this device', ' على هذا الجهاز')
      : online() ? t('Select the download arrow on a game to save it here. Draw & Guess needs internet.', 'اضغط على سهم التنزيل لحفظ اللعبة هنا. لعبة الرسم والتخمين تحتاج إلى الإنترنت.')
        : t('Connect once to save a game for later.', 'اتصل بالإنترنت لحفظ لعبة لوقت لاحق.');
    list.replaceChildren();
    for (const id of ids.reverse()) {
      const { img, name } = cards.get(id);
      const tile = make('div', 'dl-tile');
      const launch = make('button', 'dl-launch');
      const cover = make('img', '');
      cover.src = img;
      cover.alt = '';
      launch.append(cover, make('span', '', name));
      launch.onclick = () => play(id);
      const manage = make('button', 'dl-more');
      manage.innerHTML = icon(update(id) ? 'update' : 'more');
      manage.ariaLabel = label(id) + ' · ' + name;
      manage.onclick = () => show(id);
      tile.append(launch, manage);
      list.append(tile);
    }
    setBrowse();
    document.documentElement.classList.toggle('dl-offline', !online());
    for (const [id, { button, name, wrap }] of cards) {
      const status = update(id) ? 'update' : saved(id) ? 'saved' : 'save';
      button.dataset.status = status;
      button.title = button.ariaLabel = label(id) + ' · ' + name;
      button.innerHTML = icon(status);
      wrap.classList.toggle('dl-unavailable', !online() && !saved(id));
    }
    if (pending) setPercent(pending.percent);
    if (selected) paintDialog();
  }

  async function run(id, remove = false, background = false) {
    if (pending) return;
    const controller = new AbortController();
    pending = { id, controller, percent: 0 };
    failed = null;
    confirming = false;
    const name = cards.get(id).name;
    if (selected && !remove) paintDialog();
    if (!remove) setPercent(0);
    try {
      state = await store.change(id, remove ? null : catalog, controller.signal, setPercent);
      if (remove && selected === id) {
        dismiss();
        selected = null;
        cards.get(id).button.focus({ preventScroll: true });
      }
      say(name + (remove ? t(' removed. Your progress is safe.', ' أزيلت. تم الاحتفاظ بتقدمك.') :
        background ? t(' updated.', ' تم تحديثها.') : t(' is ready offline.', ' جاهزة دون اتصال.')));
    } catch (error) {
      if (error.name !== 'AbortError') {
        failed = error.name === 'QuotaExceededError' ? t('Free up device storage and try again.', 'وفّر مساحة على الجهاز وحاول مجدداً.') :
          saved(id) ? t('Update interrupted. Your saved copy is still available.', 'توقف التحديث. النسخة المحفوظة لا تزال متاحة.') :
          t('Download interrupted. Check your connection and try again.', 'توقف التنزيل. تحقق من اتصالك وحاول مجدداً.');
        say(name + ' · ' + failed);
      }
    } finally {
      pending = null;
      render();
    }
  }

  async function refresh() {
    if (pending || auto || !online()) return;
    auto = true;
    try {
      catalog = await store.getCatalog();
      render();
      // Respect data saver and metered mobile connections. Manual updates remain available.
      const net = navigator.connection;
      if (net?.saveData || net?.type === 'cellular' || /2g/.test(net?.effectiveType)) return;
      for (const id of Object.keys(state.games)) {
        if (pending || !online() || failed) break;
        if (cards.has(id) && update(id)) await run(id, false, true);
      }
    } catch (_) {
      if (!catalog) say(t('Downloads unavailable. Reconnect and reload to try again.', 'التنزيل غير متاح. أعد الاتصال وحمّل الصفحة مجدداً.'));
    } finally { auto = false; }
  }

  try { state = await store.read(); } catch (_) {
    $('#dl-heading').textContent = t('Offline storage is unavailable in this browser.', 'التخزين غير متاح في هذا المتصفح.');
    return;
  }
  for (const pick of document.querySelectorAll('.p-big:not(.p-worlds .p-big), .game-pick[data-game]')) {
    const id = pick.dataset.game || new URL(pick.href).pathname.split('/')[1];
    if (id === 'draw') {
      $('.p-q-foot i', pick).textContent = t('Online only', 'عبر الإنترنت فقط');
      continue;
    }
    const name = pick.dataset.title || $('b', pick).textContent;
    const img = $('img', pick).getAttribute('src');
    const wrap = make('div', 'dl-card');
    const button = make('button', 'dl-save');
    button.type = 'button';
    button.dataset.download = id;
    button.setAttribute('aria-haspopup', 'dialog');
    button.onclick = () => show(id);
    pick.before(wrap);
    wrap.append(pick, button);
    cards.set(id, { img, name, wrap, pick, button });
  }
  // Keep local play available when the network disappears. Live rooms cannot be joined offline.
  document.addEventListener('click', event => {
    if (online()) return;
    const control = event.target.closest('[data-game="draw"], [data-multi-mode="online"], [data-tic-mode="online"], .p-page a[href]');
    if (!control) return;
    const id = control.pathname?.split('/')[1];
    if (control.pathname && (!cards.has(id) || saved(id))) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (id) show(id);
    else {
      say(t('Connect to the internet to play online.', 'اتصل بالإنترنت للعب عبر الشبكة.'));
      if (control.dataset.game === 'draw') shelf.scrollIntoView({ block: 'center' });
    }
  }, true);
  const install = $('.dl-install', shelf);
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  function offer() {
    install.hidden = !(window.deskInstall || apple) || matchMedia('(display-mode: standalone)').matches || !!navigator.standalone;
    install.textContent = t('Add to Home Screen', 'إضافة إلى الشاشة الرئيسية');
  }
  install.onclick = async () => {
    const prompt = window.deskInstall;
    if (!prompt) return say(t('Open Share, then choose Add to Home Screen. Open Hisan Play from that icon before saving games.', 'اختر مشاركة ثم إضافة إلى الشاشة الرئيسية. افتح التطبيق من الأيقونة قبل حفظ الألعاب.'));
    await prompt.prompt();
    window.deskInstall = null;
    install.hidden = true;
  };
  offer();
  addEventListener('desk-install', offer);
  addEventListener('appinstalled', () => { install.hidden = true; });
  addEventListener('play-changed', async () => { if (!pending) { state = await store.read(); render(); } });
  addEventListener('pageshow', event => { if (event.persisted) dispatchEvent(new Event('play-changed')); });
  addEventListener('online', () => { say(''); render(); refresh(); });
  addEventListener('offline', render);
  render();
  if (location.hash === '#downloads' || !online() && !location.hash) shelf.scrollIntoView({ block: 'start' });
  refresh();
});
