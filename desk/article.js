/* Insights articles: contents list with the current section marked, a reading progress line,
   and copy and share buttons. Articles that already carry their own contents list keep it. */
(() => {
  const content = document.querySelector('.blog-post-content');
  const sidebar = document.querySelector('.blog-sidebar');
  if (!content) return;
  const ar = document.documentElement.lang === 'ar' || new URLSearchParams(location.search).get('lang') === 'ar';
  const t = ar
    ? {toc: 'في هذا المقال', share: 'شارك هذا المقال', copy: 'نسخ الرابط', copied: 'تم نسخ الرابط', failed: 'تعذّر النسخ', more: 'المزيد'}
    : {toc: 'In this article', share: 'Share this article', copy: 'Copy link', copied: 'Link copied', failed: 'Copy failed', more: 'More'};

  const progress = document.createElement('div');
  progress.className = 'ar-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);
  let ticking = false;
  const paint = () => {
    ticking = false;
    const box = content.getBoundingClientRect();
    const span = Math.max(1, box.height - window.innerHeight * .6);
    progress.style.setProperty('--p', Math.min(1, Math.max(0, -box.top / span)).toFixed(4));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, {passive: true});
  addEventListener('resize', paint, {passive: true});
  paint();

  if (!sidebar) return;
  const stick = document.createElement('div');
  stick.className = 'ar-stick';

  const ownList = content.querySelector('[class*="toc"], nav[aria-label*="ontents" i]');
  const headings = [...content.querySelectorAll('h2')].filter((h) => h.textContent.trim() && !h.closest('details, .cta-section, [class*="toc"], aside, nav, .blog-sidebar, .pocket-note, .cx-pull'));
  const used = new Set();
  const slug = (text) => {
    let base = text.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 64) || 'section';
    let id = base, n = 2;
    while (used.has(id) || document.getElementById(id)) id = `${base}-${n++}`;
    used.add(id);
    return id;
  };

  if (!ownList && headings.length >= 3) {
    const card = document.createElement('nav');
    card.className = 'ar-toc d-win';
    card.setAttribute('aria-label', t.toc);
    card.innerHTML = `<div class="d-win-bar"><i></i><i></i><i></i><span>${t.toc}</span></div><ol></ol>`;
    const list = card.querySelector('ol');
    const links = new Map();
    headings.forEach((h) => {
      if (!h.id) h.id = slug(h.textContent.trim());
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${h.id}`;
      // the list numbers itself, so a number the heading already carries is dropped
      a.textContent = h.textContent.trim().replace(/\s+/g, ' ').replace(/^\d{1,2}[.):]?\s*(?=\D)/, '');
      li.append(a);
      list.append(li);
      links.set(h, a);
    });
    stick.append(card);

    let current = null;
    const mark = () => {
      const line = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar-h')) || 48) + 90;
      let active = null;
      for (const h of headings) { if (h.getBoundingClientRect().top <= line) active = h; else break; }
      if (active === current) return;
      if (current) links.get(current).removeAttribute('aria-current');
      current = active;
      if (current) {
        const a = links.get(current);
        a.setAttribute('aria-current', 'true');
        const box = list.getBoundingClientRect(), item = a.getBoundingClientRect();
        if (item.top < box.top || item.bottom > box.bottom) list.scrollTop += item.top - box.top - box.height / 3;
      }
    };
    let queued = false;
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; mark(); }); } }, {passive: true});
    mark();
  }

  const tools = document.createElement('div');
  tools.className = 'ar-tools-card';
  tools.innerHTML = `<h3>${t.share}</h3><div class="ar-tools"><button type="button" data-ar-copy>${t.copy}</button><a data-ar-li target="_blank" rel="noopener">LinkedIn</a><a data-ar-wa target="_blank" rel="noopener">WhatsApp</a><a data-ar-x target="_blank" rel="noopener">X</a></div>`;
  const url = (document.querySelector('link[rel="canonical"]') || location).href;
  const title = (document.querySelector('h1') || document).textContent.trim();
  tools.querySelector('[data-ar-li]').href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  tools.querySelector('[data-ar-wa]').href = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
  tools.querySelector('[data-ar-x]').href = `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
  const copy = tools.querySelector('[data-ar-copy]');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(url); copy.textContent = t.copied; }
    catch { copy.textContent = t.failed; }
    setTimeout(() => { copy.textContent = t.copy; }, 1800);
  });
  if (navigator.share) {
    const more = document.createElement('button');
    more.type = 'button';
    more.textContent = t.more;
    more.addEventListener('click', () => navigator.share({title, url}).catch(() => {}));
    tools.querySelector('.ar-tools').append(more);
  }
  stick.append(tools);
  sidebar.append(stick);
})();
