/* Moves the Arabic pages (/ar/…) from the earlier site frame to the Arabic Open Desk shell.
   Their content and /ar/ar.css stay; the old header, footer, layered stylesheets, English
   fonts and start-up scripts go, and the page is marked right to left as a whole.
   It runs inside scripts/generate-static-site.mjs, so pages written again by
   scripts/build-arabic-pages.py or scripts/gcc/gen.py are moved the next time the site is
   generated. Once moved, a page is left alone. */

const version = '20261205-1';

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
