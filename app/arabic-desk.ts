/* Moves the Arabic pages (/ar/…) from the earlier site frame to the Arabic Open Desk shell.
   Their content and /ar/ar.css stay; the old header, footer, layered stylesheets, English
   fonts and start-up scripts go, and the page is marked right to left as a whole.
   It runs inside scripts/generate-static-site.mjs, so pages written again by
   scripts/build-arabic-pages.py or scripts/gcc/gen.py are moved the next time the site is
   generated. Once moved, a page is left alone. */

const version = '20261212-1';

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


  if (/<meta name="theme-color"/.test(page)) page = page.replace(/<meta name="theme-color" content="[^"]*">/, '<meta name="theme-color" content="#e8ecf4">');
  else page = page.replace(/<meta name="viewport"[^>]*>/, (match) => `${match}<meta name="theme-color" content="#e8ecf4">`);

  const deskHead = '<!--desk:head--><!--/desk:head-->\n';
  const firstSheet = page.search(/<link\b[^>]*rel=["'](?:preconnect|stylesheet)["']/i);
  const headEnd = page.indexOf('</head>');
  if (firstSheet > -1 && firstSheet < headEnd) page = page.slice(0, firstSheet) + deskHead + page.slice(firstSheet);
  else page = page.replace('</head>', `${deskHead}</head>`);
  return page;
}

/* Noto Kufi Arabic is served from /desk/fonts (declared in desk.css), so the Google Fonts
   stylesheet that the Arabic page generators write is swapped for a preload of the Arabic file */
export function selfHostArabicFont(html: string) {
  if (!/fonts\.googleapis\.com\/css2\?family=Noto\+Kufi\+Arabic/.test(html)) return html;
  let page = html.replace(/<link\b[^>]*href="https:\/\/fonts\.googleapis\.com\/css2\?family=Noto\+Kufi\+Arabic[^"]*"[^>]*>/, '<link rel="preload" href="/desk/fonts/noto-kufi-arabic.woff2" as="font" type="font/woff2" crossorigin>');
  if (!/fonts\.googleapis\.com\/css/.test(page)) page = page.replace(/<link\b[^>]*rel="preconnect"[^>]*href="https:\/\/fonts\.(?:googleapis|gstatic)\.com"[^>]*>\s*/g, '');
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

  if (pathname.replace(/\/?$/, '/') === '/ar/') main = arabicHome(main);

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

/* The Arabic home on phones says who Hisan is before anything else: a photo, name, role and
   reply time at the top of the hero (the side panel that carries them is hidden on phones).
   The service cards get colour-coded icons, and a section links to the four Arabic tools.
   Each part is added once, so generating the site again leaves the page as it is. */
const icon = (paths: string) => `<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
const homeCardIcons: [string, string][] = [
  ['var(--cobalt)', icon('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>')],
  ['var(--tomato)', icon('<path d="M4 20h16M7 16v-4M12 16V7M17 16v-7"/>')],
  ['var(--mint)', icon('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>')],
  ['var(--sun);--on:#0d1122', icon('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>')],
];
const arabicTools: [string, string, string, string][] = [
  ['/ar/tools/google-ads-calculator/', 'حاسبة ميزانية إعلانات جوجل', 'قدّر تكلفة حملتك والاستفسارات المتوقعة بالريال العُماني.', '<path d="M4 20h16M7 16v-4M12 16V7M17 16v-7"/>'],
  ['/ar/tools/whatsapp-link-generator/', 'مولّد روابط واتساب', 'رابط ورسالة جاهزة وزر لموقعك.', '<use href="#d-whatsapp"/>'],
  ['/ar/tools/qr-code-generator/', 'مولّد رموز QR', 'لموقعك أو واتساب أو الواي فاي، بألوانك.', '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h.01M18 14h2"/>'],
  ['/ar/tools/keyword-hashtag-builder/', 'الكلمات المفتاحية والوسوم', 'نظّف القوائم وحوّلها إلى وسوم.', '<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>'],
  ['/ar/tools/image-to-pdf/', 'تحويل الصور إلى PDF', 'رتّب الصور واحفظها ملفًا واحدًا.', '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>'],
];

const arabicGuides: [string, string][] = [
  ['/ar/best-digital-marketer-oman/', 'كيف تختار مسوّقًا رقميًا في عُمان؟'],
  ['/ar/blog/digital-marketing-services-oman/', 'خدمات التسويق الرقمي في عُمان: ما الذي يجب أن تدفع الشركات مقابله فعلًا في 2026'],
  ['/ar/blog/lead-generation-services-oman/', 'خدمات توليد العملاء المحتملين في عُمان: ما الذي يجب أن تبحث عنه الشركات فعلًا'],
  ['/ar/blog/google-business-profile-oman/', 'تحسين ملف النشاط التجاري على جوجل في عُمان: كيف تتصدّر الخرائط في 2026'],
  ['/ar/blog/digital-marketing-agency-oman/', 'كيف تختار وكالة التسويق الرقمي المناسبة في عُمان'],
  ['/ar/blog/digital-marketing-tools-oman/', 'عشر أدوات للتسويق الرقمي في عُمان'],
  ['/ar/blog/facebook-marketing-oman-2026/', 'دليل التسويق عبر فيسبوك للشركات في عُمان 2026']
];

function arabicHome(main: string) {
  if (!/class="ar-who"/.test(main)) {
    main = main.replace('<section class="ar-hero">', '<section class="ar-hero ar-hero-home">').replace(/(<span class="ar-k">)/, `<div class="ar-who"><img src="/desk/img/portrait-face.webp" width="288" height="288" alt="حسان علي" decoding="async"><p><b>حسان علي</b><span>خبير تسويق رقمي · مسقط، عُمان</span><small>يرد خلال يوم إلى يومين عمل</small></p></div>$1`);
  }
  if (!/class="ar-ic"/.test(main)) {
    let n = 0;
    main = main.replace(/(<(?:a href="[^"]*" |div )class="ar-card">)/g, (card) => {
      const tint = homeCardIcons[n++];
      return tint ? `${card}<span class="ar-ic" style="--c:${tint[0]}">${tint[1]}</span>` : card;
    });
  }
  const tools = `<section class="ar-sec ar-sec-tools"><h2 id="ar-free-tools">أدوات مجانية بالعربية</h2><p class="ar-sub">أدوات صغيرة صنعتها بنفسي، تعمل في المتصفح مجانًا ودون تسجيل.</p><div class="ar-tools">${arabicTools.map(([href, name, line, paths]) => `<a href="${href}"><span class="ar-ic">${icon(paths)}</span><b>${name}</b><small>${line}</small></a>`).join('')}</div></section>`;
  if (/ar-sec-tools/.test(main)) {
    main = main.replace(/<section class="ar-sec ar-sec-tools">[\s\S]*?<\/section>/, tools);
  } else {
    main = main.replace(/(<section class="ar-sec"><h2[^>]*>ماذا أقدّم<\/h2>[\s\S]*?<\/section>)/, `$1${tools}`);
    // a page that already has its side panel gets the new section in the panel's list too
    main = main.replace(/(<li><a href="#[^"]+">ماذا أقدّم<\/a><\/li>)/, '$1<li><a href="#ar-free-tools">أدوات مجانية بالعربية</a></li>');
  }
  if (!/ar-sec-guides/.test(main)) {
    const guides = `<section class="ar-sec ar-sec-guides"><h2 id="ar-guides">أدلة بالعربية</h2><p class="ar-sub">أدلة عملية للشركات في عُمان، بالعربية.</p><ol class="ar-guides">${arabicGuides.map(([href, title]) => `<li><a href="${href}"><b>${title}</b></a></li>`).join('')}</ol></section>`;
    main = main.replace(/(<section class="ar-sec ar-sec-tools">[\s\S]*?<\/section>)/, `$1${guides}`);
    main = main.replace(/(<li><a href="#ar-free-tools">أدوات مجانية بالعربية<\/a><\/li>)/, '$1<li><a href="#ar-guides">أدلة بالعربية</a></li>');
  }
  const marketGuides = [
    ['/ar/social-media-oman/#sample-month', 'عُمان: نموذج خطة محتوى شهرية لمعرض في مسقط'],
    ['/ar/uae/#showroom-campaigns', 'الإمارات: متابعة استفسارات المعارض حسب الفرع'],
    ['/ar/ksa/#search-campaign', 'السعودية: تخطيط حملة بحث حسب المدن والخدمات'],
    ['/ar/qatar/#doha-enquiries', 'قطر: قياس الاستفسارات التي تحوّلت إلى حجوزات في الدوحة'],
    ['/ar/kuwait/#instagram-orders', 'الكويت: تتبّع طلبات المتجر من إعلانات إنستغرام'],
    ['/ar/bahrain/#quote-requests', 'البحرين: قياس طلبات التسعير من إعلانات البحث'],
  ];
  const markets = `<section class="ar-sec ar-sec-markets"><h2 id="gcc-markets">دليل التسويق حسب السوق الخليجي</h2><ul class="ar-guides">${marketGuides.map(([url, label]) => `<li><a href="${url}"><b>${label}</b></a></li>`).join('')}</ul></section>`;
  if (main.includes('class="ar-sec ar-sec-markets"')) {
    main = main.replace(/<section class="ar-sec ar-sec-markets">[\s\S]*?<\/section>/, markets);
  } else {
    main = main.replace(/(<section class="ar-sec ar-sec-guides">[\s\S]*?<\/section>)/, `$1${markets}`);
  }
  return main;
}
