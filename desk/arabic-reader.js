/* Keep Arabic navigation on the visitor's current page and preserve the site's
   original controls. Only public interface strings are looked up, locally. */
(async () => {
  const root = document.documentElement;
  const here = new URL(location.href);
  const native = here.pathname.startsWith('/ar/');
  const requested = here.searchParams.get('lang');
  const switches = '.d-ar, .d-sheet-meta a[hreflang], .d-sheet-foot a[hreflang], footer a[hreflang]';
  const pathKey = path => path.replace(/index\.html$/, '').replace(/\/?$/, '/');
  const route = pathKey(here.pathname);
  const queryLink = (url, lang) => {
    url.searchParams.set('lang', lang);
    return url.pathname + url.search + url.hash;
  };

  // Preserve the selected filter, editable brief and fragment even with JS disabled elsewhere.
  function setSwitches(lang) {
    for (const link of document.querySelectorAll(switches)) {
      const url = new URL(document.querySelector('.d-bar .d-ar')?.href || link.href);
      for (const [key, value] of here.searchParams) if (key !== 'lang') url.searchParams.set(key, value);
      url.hash = here.hash;
      if (lang === 'en' && !native) {
        url.pathname = here.pathname;
        url.searchParams.set('lang', 'en');
      }
      link.href = url.pathname + url.search + url.hash;
      link.lang = lang;
      link.hreflang = lang;
      link.textContent = lang === 'ar' ? 'العربية' : 'English';
    }
  }
  if (!native && requested !== 'ar') {
    if (document.querySelector('.d-bar')) setSwitches('ar');
    return;
  }

  async function json(name) {
    const response = await fetch('/desk/locale/ar/' + name + '.json?v=2');
    if (!response.ok) throw new Error('Arabic language file unavailable');
    return response.json();
  }
  const routes = await json('routes');
  function destination(value) {
    if (!URL.canParse(value, location.href)) return null;
    const url = new URL(value, location.href);
    if (url.origin !== location.origin || url.pathname.startsWith('/ar/')) return null;
    const key = pathKey(url.pathname);
    if (!Object.hasOwn(routes, key)) return null;
    if (routes[key]) {
      url.pathname = routes[key];
      if (url.pathname === '/ar/contact/' && !url.searchParams.has('draft')) {
        const brief = url.searchParams.get('brief') || '';
        const template = brief.match(/^I like the (.+?) template \(/);
        if (template) {
          url.searchParams.set('draft', 'أرغب في تنفيذ مشروع بأسلوب قالب ' + template[1] + '.\n\nنبذة عن مشروعي: ');
          url.searchParams.delete('brief');
        }
      }
      url.searchParams.delete('lang');
    } else url.searchParams.set('lang', 'ar');
    return url.pathname + url.search + url.hash;
  }

  if (!native && routes[route]) {
    location.replace(destination(here.href));
    return;
  }
  if (!native && !Object.hasOwn(routes, route)) return;
  const [shared, page] = await Promise.all([json('shared'), native ? {} : json('pages/' + (route.split('/').filter(Boolean).join('--') || 'home'))]);
  const lookup = key => page[key] || shared[key];
  const attributes = ['title', 'aria-label', 'aria-description', 'placeholder', 'alt'];
  const skip = 'script,style,noscript,svg,code,pre,textarea,[contenteditable],[translate="no"],[hreflang="en"],.language-picker-menu,.d-ar';
  function translate(value) {
    const trimmed = value.trim();
    if (!trimmed || !/[a-z]/i.test(trimmed)) return value;
    const key = trimmed.replace(/\s+/g, ' ');
    const count = key.match(/^(\d+) templates? shown$/);
    const translated = lookup(key) || (count && 'عدد القوالب المعروضة: ' + count[1]);
    return translated ? value.replace(trimmed, () => translated) : value;
  }
  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.parentElement || node.parentElement.closest(skip)) return;
      const next = translate(node.data);
      if (next !== node.data) node.data = next;
      return;
    }
    if (!(node instanceof Element)) return;
    if (node.matches(skip) && !node.matches('a[translate="no"]')) return;
    if (node.matches('a[href],iframe[data-tp-frame],.tp-screen iframe')) {
      const attr = node.tagName === 'A' ? 'href' : 'src';
      const value = node.getAttribute(attr);
      if (value && !value.startsWith('#') && !node.matches(switches)) {
        const next = destination(value);
        if (next && next !== value) node.setAttribute(attr, next);
      }
    }
    for (const attr of attributes) if (node.hasAttribute(attr)) {
      const old = node.getAttribute(attr), next = translate(old);
      if (next !== old) node.setAttribute(attr, next);
    }
    for (const child of node.childNodes) visit(child);
  }
  function localizeHead() {
    const arabic = text => /[ء-ي]/.test(text);
    const name = translate(document.title);
    if (arabic(name)) {
      document.title = name;
      for (const tag of document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]')) tag.content = name;
    }

    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      if (!page['@seoDescription']) return;
      description = document.createElement('meta');
      description.name = 'description';
      document.head.append(description);
    }
    let summary = translate(description.content);
    if (!arabic(summary) && page['@seoDescription']) summary = page['@seoDescription'];
    if (!arabic(summary)) {
      // The article intro is already translated. Use editorial text only, never form or visitor content.
      const content = document.querySelector('.blog-post-content,main article');
      for (const p of content?.querySelectorAll('p') || []) {
        if (p.closest('aside,nav,footer,form,[contenteditable],.blog-post-meta')) continue;
        const text = p.textContent.replace(/\s+/g, ' ').trim();
        if (text.length < 32 || !arabic(text)) continue;
        summary = text.match(/^.{32,200}?[.!؟](?:\s|$)/)?.[0].trim() || text;
        break;
      }
    }
    if (arabic(summary)) {
      description.content = summary;
      for (const tag of document.querySelectorAll('meta[property="og:description"],meta[name="twitter:description"]')) tag.content = summary;
    }
  }

  if (!native) {
    root.lang = 'ar';
    root.dir = 'rtl';
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = '/desk/arabic-reader.css';
    document.head.append(sheet);
  }
  setSwitches('en');
  visit(document.body);
  if (!native) localizeHead();
  document.dispatchEvent(new Event('portfolio:arabic-ready'));
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'childList') record.addedNodes.forEach(visit);
      else visit(record.target);
    }
  });
  observer.observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:[...attributes,'href']});
})().catch(error => console.warn('Arabic reading mode:', error.message));
