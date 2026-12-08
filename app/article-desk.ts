/* Moves an Insights article from the earlier site frame to the Open Desk shell.
   The article body, its own stylesheet and its own scripts are kept as they are; only the
   frame changes: the old header, footer, layered stylesheets, fonts and start-up scripts are
   removed, frame icons become desk icons, and the article stylesheet and script are added.
   It runs inside scripts/generate-static-site.mjs, so a new post written in the old format is
   moved the next time the site is generated. Once moved, a page is left alone. */

const version = '20261212-1';
const arrow = '<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-right"/></svg>';
const socialLabels: Record<string, string> = {
  'linkedin-in': 'LinkedIn', linkedin: 'LinkedIn', instagram: 'Instagram', globe: 'Website',
  envelope: 'Email', whatsapp: 'WhatsApp', 'x-twitter': 'X', twitter: 'X', youtube: 'YouTube',
};

/* Any page still on the earlier shell that uses the article frame: Insights articles, and the
   GCC guides, GCC calendars and landing pages that were built from an article. Arabic pages
   have their own conversion. */
export function isLegacyArticle(html: string, pathname: string) {
  const parts = pathname.replace(/^\/+|\/+$/g, '').split('/');
  if (parts[0] === 'ar' || /data-shell="desk"/.test(html) || !/<header class="ua-header/.test(html)) return false;
  return (parts[0] === 'blog' && parts.length === 2) || /<section class="blog-post-hero\b/.test(html);
}

export function toDeskArticle(html: string) {
  let page = html
    .replace(/<html\b([^>]*)>/i, (_match, attributes: string) => `<html${attributes} data-shell="desk" data-legacy-dark>`)
    // earlier stylesheets, fonts and scripts
    .replace(/<link\b[^>]*href=["'](?:(?:\.\.\/)+|\/)(?:style|blog)\.css[^"']*["'][^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*rel=["']preconnect["'][^>]*href=["']https:\/\/fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']https:\/\/fonts\.googleapis\.com\/css2[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']\/(?:interior-redesign|experience-upgrades|quality-repairs|site-shell|site-header|site-i18n|blog-listen)\.css[^>]*>\s*/gi, '')
    .replace(/<script id="(?:theme|lang)-init">[\s\S]*?<\/script>\s*/gi, '')
    .replace(/<script\b[^>]*src=["'](?:(?:\.\.\/)+|\/)script\.js[^>]*><\/script>\s*/gi, '')
    .replace(/<script\b[^>]*src=["']\/(?:interior-redesign|site-shell|site-header|site-i18n|blog-listen)\.js[^>]*><\/script>\s*/gi, '')
    // header and footer become desk markers
    .replace(/<header class="ua-header[\s\S]*?<\/header>\s*/i, '<!--desk:header--><!--/desk:header-->\n')
    .replace(/<footer class="ua-footer[\s\S]*?<\/footer>\s*/i, '<!--desk:footer--><!--/desk:footer-->\n')
    // the dock and the menu bar replace the back-to-top buttons
    .replace(/<button\b[^>]*class="(?:back-to-top|scroll-top)"[^>]*>[\s\S]*?<\/button>\s*/gi, '')
    // frame icons
    .replace(/<i class="fas fa-chevron-right"[^>]*><\/i>/g, '<span aria-hidden="true"> / </span>')
    .replace(/<i class="far fa-(?:calendar|clock|user)"[^>]*><\/i>\s*/g, '')
    .replace(/<i class="fas fa-arrow-right"[^>]*><\/i>/g, arrow)
    .replace(/<div class="author-avatar">[\s\S]*?<\/div>/g, '<div class="author-avatar"><img src="/contact-avatar.webp" width="240" height="240" alt="" loading="lazy" decoding="async"></div>')
    .replace(/<div class="author-card">(?![\s\S]{0,80}author-avatar)/g, '<div class="author-card"><div class="author-avatar"><img src="/contact-avatar.webp" width="240" height="240" alt="" loading="lazy" decoding="async"></div>')
    .replace(/(<div class="author-social">)([\s\S]*?)(<\/div>)/g, (_match, open: string, links: string, close: string) =>
      open + links.replace(/<i class="fab? fa-([a-z-]+)"[^>]*><\/i>/g, (_icon, name: string) => socialLabels[name] || name) + close);

  // the menu bar's skip link goes to #main
  if (!/\bid=["']main["']/.test(page)) {
    page = /<main\b/.test(page)
      ? page.replace(/<main\b(?![^>]*\bid=)/, '<main id="main"')
      : page.replace(/<section class="blog-post-hero\b/, '<section id="main" class="blog-post-hero');
  }

  // Font Awesome stays only where an article still uses its icons.
  const usesIcons = /class="[^"]*\bfa[srb]? fa-/.test(page.replace(/<link\b[^>]*font-awesome[^>]*>/gi, '')) || /blog-language-picker\.js/.test(page);
  if (!usesIcons) page = page.replace(/<link\b[^>]*href=["'][^"']*font-awesome[^"']*["'][^>]*>\s*/gi, '');

  if (/<meta name="theme-color"/.test(page)) page = page.replace(/<meta name="theme-color" content="[^"]*">/, '<meta name="theme-color" content="#e8ecf4">');
  else page = page.replace(/<meta name="viewport"[^>]*>/, (match) => `${match}<meta name="theme-color" content="#e8ecf4">`);

  // The desk base loads before the article's own styles so those keep their place in the cascade.
  const deskHead = '<!--desk:head--><!--/desk:head-->\n';
  const firstSheet = page.search(/<link\b[^>]*rel=["']stylesheet["']/i);
  const headEnd = page.indexOf('</head>');
  if (firstSheet > -1 && firstSheet < headEnd) page = page.slice(0, firstSheet) + deskHead + page.slice(firstSheet);
  else page = page.replace('</head>', `${deskHead}</head>`);

  return ensureMain(page
    .replace('</head>', `<link rel="stylesheet" href="/blog-listen.css?v=20261104-2"><link rel="stylesheet" href="/desk/article.css?v=${version}"></head>`)
    .replace('</body>', `<script src="/blog-listen.js?v=20261112-1" defer></script><script src="/desk/article.js?v=${version}" defer></script></body>`));
}

/* The article and its sidebar sit in one main landmark between the menu bar and the footer,
   which is also where the skip link lands. Pages that already have a main are left alone. */
function ensureMain(html: string) {
  if (/<main\b/i.test(html)) return html;
  const open = html.indexOf('<!--/desk:header-->');
  const close = html.indexOf('<!--desk:footer-->');
  if (open < 0 || close < open) return html;
  const start = open + '<!--/desk:header-->'.length;
  const content = html.slice(start, close).replace('<section id="main" class="blog-post-hero', '<section class="blog-post-hero');
  return `${html.slice(0, start)}\n<main id="main">${content}</main>\n${html.slice(close)}`;
}

/* keeps moved articles on the current article stylesheet and script */
export function refreshArticleAssets(html: string) {
  return ensureMain(html.replace(/(\/desk\/article\.(?:css|js))\?v=[\w-]+/g, `$1?v=${version}`));
}

/* Sidebars and pull notes inside an article were <aside> elements, which screen readers list as
   page regions of their own even though they sit inside the main content. They become a plain
   <div> (a pull note keeps role="note"), matched to their own closing tag. */
const quietClasses: Record<string, string> = { 'blog-sidebar': '', 'pocket-note': ' role="note"', 'cx-pull': ' role="note"' };
export function quietAsides(html: string) {
  if (!html.includes('<aside')) return html;
  const opening = new RegExp(`<aside\\b([^>]*\\bclass="(${Object.keys(quietClasses).join('|')})\\b[^"]*"[^>]*)>`);
  const tags = /<(\/?)aside\b[^>]*>/g;
  let page = html;
  for (let match = opening.exec(page); match; match = opening.exec(page)) {
    tags.lastIndex = match.index + match[0].length;
    let depth = 0;
    let close: RegExpExecArray | null = null;
    for (let tag = tags.exec(page); tag; tag = tags.exec(page)) {
      if (!tag[1]) { depth += 1; continue; }
      if (depth === 0) { close = tag; break; }
      depth -= 1;
    }
    if (!close) break;
    const role = /\brole=/.test(match[1]) ? '' : quietClasses[match[2]];
    page = `${page.slice(0, match.index)}<div${match[1]}${role}>${page.slice(match.index + match[0].length, close.index)}</div>${page.slice(close.index + close[0].length)}`;
  }
  return page;
}
