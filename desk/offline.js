/* Offline app controls.
   On the Tools hub: the "Save tools for offline" panel (save, progress, update, remove), the
   install button and the "Works offline" mark on saved tool cards.
   On /offline/: the lists of tools and pages saved on this device.
   The saving itself is done by /sw.js; progress arrives on the 'desk-offline' channel. */
(() => {
  const arabic = new URLSearchParams(location.search).get('lang') === 'ar' || document.documentElement.lang === 'ar';
  const supported = 'serviceWorker' in navigator && 'caches' in window;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const channel = 'BroadcastChannel' in window ? new BroadcastChannel('desk-offline') : null;
  const send = (type) => navigator.serviceWorker.ready.then((registration) => registration.active?.postMessage({ type }));
  const mb = (bytes) => { const value = bytes / 1e6; return `${value < 10 ? value.toFixed(1) : Math.round(value)} MB`; };
  const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
  const toolsOf = (meta) => (meta?.tools || []).map((tool) => (typeof tool === 'string' ? { url: tool, name: tool } : tool));
  async function readMeta() {
    try { const response = await caches.match('/__desk-offline'); return response ? await response.json() : null; } catch (_) { return null; }
  }
  const latest = supported ? fetch('/desk/offline.json').then((response) => (response.ok ? response.json() : null)).catch(() => null) : Promise.resolve(null);

  /* "Works offline" on each saved tool card */
  function markCards(meta) {
    document.querySelectorAll('.off-mark').forEach((mark) => mark.remove());
    const saved = new Set(toolsOf(meta).map((tool) => tool.url));
    if (!saved.size) return;
    document.querySelectorAll('.tk-hub a.hub-file[href], .tk-hub a.hub-studio[href]').forEach((card) => {
      if (!saved.has(card.getAttribute('href'))) return;
      const mark = document.createElement('small');
      mark.className = 'off-mark';
      mark.textContent = 'Works offline';
      ($('.hub-file-txt, .hub-studio-txt', card) || card).append(mark);
    });
  }

  /* Tools hub panel */
  const panel = $('[data-off-panel]');
  if (panel && supported) {
    panel.hidden = false;
    const state = $('[data-off-state]', panel);
    const message = $('[data-off-msg]', panel);
    const bar = $('[data-off-bar]', panel);
    const save = $('[data-off-save]', panel);
    const remove = $('[data-off-remove]', panel);
    const install = $('[data-off-install]', panel);
    const ios = $('[data-off-ios]', panel);
    let list = null;
    let saving = false;

    const show = (label, tone, html) => {
      state.textContent = label;
      state.dataset.tone = tone;
      message.innerHTML = html;
    };
    const progress = (done, total) => {
      bar.hidden = false;
      const percent = total ? Math.min(100, Math.round((done / total) * 100)) : 0;
      bar.style.setProperty('--p', percent);
      bar.setAttribute('aria-valuenow', percent);
      state.textContent = `${percent}%`;
    };

    async function render(meta) {
      list ||= await latest;
      const count = list ? list.tools.length : 0;
      const size = list ? mb(list.bytes) : '';
      if (list) panel.querySelectorAll('[data-off-count]').forEach((node) => { node.textContent = count; });
      if (list) panel.querySelectorAll('[data-off-size]').forEach((node) => { node.textContent = size; });
      if (saving) return;
      bar.hidden = true;
      save.disabled = false;
      markCards(meta);
      if (!meta) {
        show('Not saved', '', arabic ? `احفظ الأدوات على هذا الجهاز لتستخدمها دون إنترنت. حجم التنزيل التقريبي: ${size}.` : `Save all <b>${count || 'the'} tools</b>${size ? ` (about ${size})` : ''} to this device. They will open and work with no connection.`);
        save.textContent = 'Save tools for offline';
        save.hidden = false;
        remove.hidden = true;
        return;
      }
      const when = new Date(meta.savedAt).toLocaleDateString(arabic ? 'ar-OM' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      remove.hidden = false;
      if (list && list.version !== meta.version) {
        show('Update ready', '', arabic ? `يتوفر تحديث للأدوات المحفوظة بتاريخ ${when}. سيجري تنزيل الملفات التي تغيّرت فقط.` : `The tools have changed since you saved them on ${when}. <b>Update</b> to get the latest versions; only changed files download.`);
        save.textContent = 'Update saved tools';
        save.hidden = false;
      } else if (meta.failed?.length) {
        show('Partly saved', '', arabic ? `تعذّر حفظ ${meta.failed.length} من الملفات. أعد المحاولة عند الاتصال بالإنترنت.` : `${plural(meta.failed.length, 'file')} did not come through. <b>Try again</b> while you are online to finish saving.`);
        save.textContent = 'Try again';
        save.hidden = false;
      } else {
        const used = navigator.storage?.estimate ? await navigator.storage.estimate().catch(() => null) : null;
        show('Saved', 'ok', arabic ? `أصبحت الأدوات متاحة على جهازك دون اتصال. تاريخ الحفظ: ${when}.` : `<b>All ${plural(toolsOf(meta).length, 'tool')}</b> are saved on this device and work offline. Saved ${when}${used?.usage ? `, using ${mb(used.usage)}` : ''}.`);
        save.hidden = true;
      }
    }

    save.addEventListener('click', async () => {
      if (!navigator.onLine) { show('Offline', '', 'You are offline right now. Connect to the internet, then save the tools.'); return; }
      saving = true;
      save.disabled = true;
      save.textContent = 'Saving…';
      message.innerHTML = 'Saving the tools to this device. You can keep browsing; this takes under a minute on most connections.';
      progress(0, 1);
      // asks the browser not to clear the saved tools when space runs low
      navigator.storage?.persist?.().catch(() => {});
      await send('save');
    });

    remove.addEventListener('click', async () => {
      remove.disabled = true;
      await send('remove');
    });

    channel?.addEventListener('message', async ({ data }) => {
      if (data.type === 'progress') {
        saving = true;
        save.disabled = true;
        save.textContent = 'Saving…';
        progress(data.done, data.total);
        message.textContent = arabic ? `جارٍ حفظ الملفات: ${data.done} من ${data.total}` : `Saving ${data.done} of ${data.total} files…`;
      } else if (data.type === 'saved') {
        saving = false;
        render(await readMeta());
      } else if (data.type === 'error') {
        saving = false;
        await render(await readMeta());
        show('Not saved', '', 'Saving stopped before it finished. Check your connection and try again.');
        save.hidden = false;
        save.textContent = 'Try again';
      } else if (data.type === 'removed') {
        remove.disabled = false;
        render(null);
        message.innerHTML = 'Removed. The tools still work online, and you can save them again any time.';
      } else if (data.type === 'status' && data.saving) {
        saving = true;
        save.disabled = true;
        save.textContent = 'Saving…';
      }
    });

    /* install as an app: Chrome, Edge and Android offer a prompt; iPhone and iPad use the Share menu */
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const offerInstall = () => { if (window.deskInstall && !standalone) install.hidden = false; };
    offerInstall();
    addEventListener('desk-install', offerInstall);
    install.addEventListener('click', async () => {
      const prompt = window.deskInstall;
      if (!prompt) return;
      prompt.prompt();
      const choice = await prompt.userChoice.catch(() => null);
      if (choice?.outcome === 'accepted') { window.deskInstall = null; install.hidden = true; }
    });
    addEventListener('appinstalled', () => { install.hidden = true; });
    const apple = /iP(?:hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (apple && !standalone) ios.hidden = false;

    readMeta().then(render);
    send('status');
    if (location.hash === '#offline') requestAnimationFrame(() => panel.scrollIntoView({ block: 'center' }));
  } else if (supported) {
    readMeta().then(markCards);
  }

  /* /offline/ page */
  const page = $('[data-off-page]');
  if (page) {
    const where = $('[data-off-where]', page);
    if (location.pathname !== '/offline/') {
      where.innerHTML = '';
      const code = document.createElement('code');
      code.textContent = `hisanali.com${decodeURI(location.pathname).slice(0, 80)}`;
      where.append(code, ' is not saved on this device yet. It will open as soon as you are back online.');
    }
    $('[data-off-retry]', page)?.addEventListener('click', () => location.reload());
    // the page reloads itself when the connection comes back
    if (location.pathname !== '/offline/') addEventListener('online', () => location.reload());

    const fill = (selector, items) => {
      const grid = $(`${selector} .off-grid`, page);
      const none = $(`${selector} .off-none`, page);
      if (!grid) return;
      grid.replaceChildren(...items.map((item) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        const name = document.createElement('span');
        a.href = item.url;
        name.textContent = item.name;
        if (item.hint) { const hint = document.createElement('small'); hint.textContent = item.hint; name.append(hint); }
        a.append(name);
        li.append(a);
        return li;
      }));
      grid.hidden = !items.length;
      if (none) none.hidden = !!items.length;
    };

    (async () => {
      if (!supported) return fill('[data-off-tools]', []);
      const meta = await readMeta();
      const tools = toolsOf(meta);
      fill('[data-off-tools]', tools);
      const known = new Set([...tools.map((tool) => tool.url), '/offline/', '/__desk-offline']);
      const cache = await caches.open('desk-pages-v1').catch(() => null);
      const keys = cache ? await cache.keys() : [];
      const pages = [];
      for (const request of keys.reverse()) {
        const url = new URL(request.url);
        if (url.origin !== location.origin || known.has(url.pathname)) continue;
        const response = await cache.match(request);
        const title = (await response.text()).match(/<title>([^<]*)<\/title>/)?.[1] || url.pathname;
        const text = document.createElement('textarea');
        text.innerHTML = title.split(/ [—|] /)[0];
        pages.push({ url: url.pathname, name: text.value, hint: url.pathname });
        if (pages.length === 24) break;
      }
      fill('[data-off-pages]', pages);
    })();
  }
})();
