/* Moves the Arabic pages (/ar/…) from the earlier site frame to the Arabic Open Desk shell.
   Their content and /ar/ar.css stay; the old header, footer, layered stylesheets, English
   fonts and start-up scripts go, and the page is marked right to left as a whole.
   It runs inside scripts/generate-static-site.mjs, so pages written again by
   scripts/build-arabic-pages.py or scripts/gcc/gen.py are moved the next time the site is
   generated. Once moved, a page is left alone. */

const version = '20261207-1';

export function isLegacyArabic(html: string, pathname: string) {
  return /^\/ar(?:\/|$)/.test(pathname) && !/data-shell="desk"/.test(html);
}

export function toDeskArabic(html: string) {
  let page = html
    .replace(/<html\b[^>]*>/i, '<html lang="ar" dir="rtl" data-shell="desk">')
    .replace(/<link\b[^>]*href=["'](?:(?:\.\.\/)+|\/)style\.css[^"']*["'][^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*rel=["']preconnect["'][^>]*href=["']https:\/\/fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']https:\/\/fonts\.googleapis\.com\/css2\?family=DM\+Serif[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']\/(?:interior-redesign|experience-upgrades|quality-repairs|site-shell|site-header|site-i18n)\.css[^>]*>\s*/gi, '')
    .replace(/<script id="(?:theme|lang)-init">[\s\S]*?<\/script>\s*/gi, '')
    .replace(/<script\b[^>]*src=["'](?:(?:\.\.\/)+|\/)script\.js[^>]*><\/script>\s*/gi, '')
    .replace(/<script\b[^>]*src=["']\/(?:interior-redesign|site-shell|site-header|site-i18n)\.js[^>]*><\/script>\s*/gi, '')
    .replace(/<header class="ua-header[\s\S]*?<\/header>\s*/i, '<!--desk:header--><!--/desk:header-->\n')
    .replace(/<footer class="ua-footer[\s\S]*?<\/footer>\s*/i, '<!--desk:footer--><!--/desk:footer-->\n')
    .replace(/<body\b[^>]*>/i, '<body class="page-ar">')
    .replace(/<main class="ar"[^>]*>/, '<main class="ar" id="main">')
    .replace(/\/ar\/ar\.css\?v=[\w-]+/, `/ar/ar.css?v=${version}`);

  // Noto Kufi Arabic loads without waiting on a separate preconnect
  page = page.replace(/(<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?family=Noto\+Kufi\+Arabic[^"]*">)/, '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>$1');

  if (/<meta name="theme-color"/.test(page)) page = page.replace(/<meta name="theme-color" content="[^"]*">/, '<meta name="theme-color" content="#e8ecf4">');
  else page = page.replace(/<meta name="viewport"[^>]*>/, (match) => `${match}<meta name="theme-color" content="#e8ecf4">`);

  const deskHead = '<!--desk:head--><!--/desk:head-->\n';
  const firstSheet = page.search(/<link\b[^>]*rel=["'](?:preconnect|stylesheet)["']/i);
  const headEnd = page.indexOf('</head>');
  if (firstSheet > -1 && firstSheet < headEnd) page = page.slice(0, firstSheet) + deskHead + page.slice(firstSheet);
  else page = page.replace('</head>', `${deskHead}</head>`);
  return page;
}

/* keeps moved Arabic pages on the current Arabic stylesheet */
export function refreshArabicAssets(html: string) {
  return html.replace(/(\/ar\/ar\.css)\?v=[\w-]+/g, `$1?v=${version}`);
}

/* The hero gets a side panel so it is not half empty on wide screens: quick facts on the
   country pages (taken from the English country guides), and on the other pages a short
   introduction with a list of the page's sections. Section headings get ids for that list.
   Runs every time the site is generated and leaves a page that already has the panel alone. */
const countryFacts: Record<string, { flag: string; name: string; rows: [string, string][] }> = {
  '/ar/uae/': { flag: '🇦🇪', name: 'الإمارات', rows: [['الأسواق الرئيسية', 'دبي وأبوظبي والشارقة والإمارات الشمالية'], ['العملة', 'الدرهم الإماراتي (AED)'], ['عطلة نهاية الأسبوع', 'السبت والأحد (منذ 2022)']] },
  '/ar/ksa/': { flag: '🇸🇦', name: 'السعودية', rows: [['الأسواق الرئيسية', 'الرياض وجدة والمنطقة الشرقية (الدمام والخبر)'], ['العملة', 'الريال السعودي (SAR)'], ['عطلة نهاية الأسبوع', 'الجمعة والسبت']] },
  '/ar/qatar/': { flag: '🇶🇦', name: 'قطر', rows: [['الأسواق الرئيسية', 'الدوحة وما حولها: الريان والوكرة ولوسيل'], ['العملة', 'الريال القطري (QAR)'], ['عطلة نهاية الأسبوع', 'الجمعة والسبت']] },
  '/ar/bahrain/': { flag: '🇧🇭', name: 'البحرين', rows: [['الأسواق الرئيسية', 'المنامة والمحرق والرفاع والسيف'], ['العملة', 'الدينار البحريني (BHD)'], ['عطلة نهاية الأسبوع', 'الجمعة والسبت']] },
  '/ar/kuwait/': { flag: '🇰🇼', name: 'الكويت', rows: [['الأسواق الرئيسية', 'مدينة الكويت وحولي والسالمية والفروانية والأحمدي'], ['العملة', 'الدينار الكويتي (KWD)'], ['عطلة نهاية الأسبوع', 'الجمعة والسبت']] },
};

export function enhanceArabic(html: string, pathname: string) {
  if (!/<main class="ar"/.test(html)) return html;
  const start = html.indexOf('<main class="ar"');
  const end = html.indexOf('</main>', start);
  if (end < 0) return html;
  let main = html.slice(start, end).replace('class="ar-nav" aria-label="صفحات عربية"', 'class="ar-nav" aria-label="التنقل بين الصفحات العربية"');

  // section headings get ids for the panel's list; lists of things to avoid get a cross and
  // lists of dates a calendar mark instead of a tick
  const sections: [string, string][] = [];
  main = main.replace(/<section class="ar-sec([^"]*)"><h2([^>]*)>([^<]+)<\/h2>/g, (_match, classes: string, attributes: string, title: string) => {
    const id = attributes.match(/\bid="([^"]+)"/)?.[1] || `ar-s${sections.length + 1}`;
    sections.push([id, title.trim()]);
    const kind = /تتجنب|أخطاء/.test(title) ? ' ar-sec-no' : /مواسم|مواعيد/.test(title) ? ' ar-sec-dates' : '';
    const list = kind && !classes.includes(kind.trim()) ? classes + kind : classes;
    return `<section class="ar-sec${list}"><h2 id="${id}">${title}</h2>`;
  });

  if (!/class="ar-glance/.test(main)) {
    const facts = countryFacts[pathname.replace(/\/?$/, '/')];
    const panel = facts
      ? `<aside class="ar-glance ar-glance-facts" aria-label="نظرة سريعة على ${facts.name}"><p class="ar-glance-h"><span class="ar-flag" aria-hidden="true">${facts.flag}</span>نظرة سريعة</p><dl>${facts.rows.map(([term, value]) => `<div><dt>${term}</dt><dd>${value}</dd></div>`).join('')}</dl></aside>`
      : `<aside class="ar-glance" aria-label="في هذه الصفحة"><div class="ar-me"><img src="/contact-avatar.webp" width="240" height="240" alt="" loading="eager" decoding="async"><p><b>حسان علي</b><span>خبير تسويق رقمي في مسقط</span></p></div>${sections.length ? `<p class="ar-glance-h">في هذه الصفحة</p><ol>${sections.map(([id, title]) => `<li><a href="#${id}">${title}</a></li>`).join('')}</ol>` : ''}</aside>`;
    main = main.replace(/<section class="ar-hero">([\s\S]*?)<\/section>/, (_match, inner: string) => `<section class="ar-hero"><div class="ar-hero-main">${inner}</div>${panel}</section>`);
  }

  // English words inside Arabic text are marked as English, so they take the Latin font and
  // screen readers switch voice; text already inside an English element is left alone
  let english = 0;
  main = main.replace(/<span lang="en"(?: class="ar-j")?>([^<]*)<\/span>/g, '$1');
  main = main.replace(/(<[^>]+>)|([^<]+)/g, (_match, tag: string, text: string) => {
    if (tag) {
      if (/^<\//.test(tag)) english = Math.max(0, english - (english ? 1 : 0));
      else if (/\blang="en"/.test(tag) && !/\/>$/.test(tag)) english += 1;
      else if (english && !/^<(?:br|img|input|meta|link)\b/.test(tag)) english += 1;
      return tag;
    }
    if (english) return text;
    // a joined letter such as و gets a hair of space before the English word
    return text.replace(/(?<![&\w])[A-Za-z][A-Za-z0-9]*(?:[ .+-][A-Za-z0-9]+)*/g, (word, at: number) => `<span lang="en"${/[\u0600-\u06ff]/.test(text[at - 1] || '') ? ' class="ar-j"' : ''}>${word}</span>`);
  });
  return html.slice(0, start) + main + html.slice(end);
}
