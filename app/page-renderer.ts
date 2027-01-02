import { applySharedShell, ensureTracking } from './site-shell.ts';
import { applyDeskShell, isDeskPage } from './desk-shell.ts';
import { isLegacyArticle, quietAsides, refreshArticleAssets, toDeskArticle } from './article-desk.ts';
import { enhanceArabic, isLegacyArabic, refreshArabicAssets, selfHostArabicFont, toDeskArabic } from './arabic-desk.ts';
import { markRecent } from './recent.ts';

const interiorFonts = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">';
const interiorStyles = '<link rel="stylesheet" href="/interior-redesign.css?v=87">';
const experienceStyles = '<link rel="stylesheet" href="/experience-upgrades.css?v=1">';
const qualityRepairStyles = '<link rel="stylesheet" href="/quality-repairs.css?v=2">';
const fieldGuideStyles = '<link rel="stylesheet" href="/blog/field-guide.css?v=2">';
const interiorScript = '<script src="/interior-redesign.js?v=34"></script>';
const listenStyles = '<link rel="stylesheet" href="/blog-listen.css?v=20261104-2">';
const listenScript = '<script src="/blog-listen.js?v=20261112-1" defer></script>';

// tool, game and world pages also record themselves for the "pick up where you left off" list
export function prepareInteriorPage(html: string, pathname: string) {
  return markRecent(renderPage(html, pathname), pathname);
}

function renderPage(html: string, pathname: string) {
  if (/^\/tideworn(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/eight-worlds(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/afterdark(?:\/(?:index\.html|classic(?:\.html)?))?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/(?:duneglider|reefdive|over-oman)(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/evermile(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/chess(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/ludo(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/penalty(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/football(?:\/training)?(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/tools\/rubiks-cube\/?$/.test(pathname)) return ensureTracking(html);
  // template demos are whole websites for fictional businesses, with only the demo bar on top
  if (/^\/templates\/[a-z0-9-]+\/demo(?:\/preview-[a-f0-9]{10})?(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  // Studio owns the editing surface and its local-only script policy.
  if (/^\/vectenvo(?:\/index\.html)?\/?$/.test(pathname)) return html;
  if (pathname === '/studio/' || pathname === '/studio/index.html' || pathname === '/studio') return html;
  // Pixenvo is a whole photo editor app, built elsewhere and copied in as it is
  if (/^\/pixenvo(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/work\/(?:noctiluca|foundry)(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  if (/^\/tools\/(?:pdf-editor|packaging-studio|painting-drawing)(?:\/index\.html)?\/?$/.test(pathname)) return ensureTracking(html);
  // Arabic pages move to the Arabic, right-to-left Open Desk shell.
  if (isLegacyArabic(html, pathname)) return applyDeskShell(enhanceArabic(toDeskArabic(selfHostArabicFont(html)), pathname), pathname);
  // Insights articles still on the earlier frame move to the Open Desk shell here.
  if (isLegacyArticle(html, pathname)) return applyDeskShell(quietAsides(toDeskArticle(html)), pathname);
  // Redesigned pages carry their own stylesheet and the Open Desk shell.
  if (isDeskPage(html)) return applyDeskShell(html.includes('/desk/article.css') ? quietAsides(refreshArticleAssets(html)) : html.includes('/ar/ar.css') ? enhanceArabic(refreshArabicAssets(selfHostArabicFont(html)), pathname) : selfHostArabicFont(html), pathname);
  const isFieldGuide = /\bfield-guide-page\b/i.test(html);
  const pageStyles = `${interiorStyles}${isFieldGuide ? fieldGuideStyles : ''}${experienceStyles}${qualityRepairStyles}`;
  const path = pathname.replace(/^\/+|\/+$/g, '');
  const root = path.split('/')[0] || 'home';
  const known = ['about', 'services', 'tools', 'games', 'blog', 'contact', 'speed-test', 'gcc', 'legal', 'work', 'lab', 'growth-diagnostic'];
  const family = known.includes(root) ? root : 'landing';
  const bodyClasses = ['redesign-interior', `page-${family}`];
  if (root === 'blog' && path.split('/').length > 1) bodyClasses.push('page-blog-article');
  if (root === 'tools' && path.split('/').length > 1) bodyClasses.push('page-tool-detail');
  const isArticle = root === 'blog' && path.split('/').length > 1;

  const prepared = html
    .replace(/script\.js\?v=[^"']+/g, 'script.js?v=20260903-shell3')
    .replace(/services-redesign\.css\?v=[^"']+/g, 'services-redesign.css?v=4')
    .replace(/<link\b[^>]*href=["']\/interior-redesign\.css[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']\/experience-upgrades\.css[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']\/quality-repairs\.css[^>]*>\s*/gi, '')
    .replace(/<script\b[^>]*src=["']\/interior-redesign\.js[^>]*><\/script>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']\/blog\/field-guide\.css[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']\/blog-listen\.css[^>]*>\s*/gi, '')
    .replace(/<script\b[^>]*src=["']\/blog-listen\.js[^>]*><\/script>\s*/gi, '')
    .replace(/<link\b[^>]*rel=["']preconnect["'][^>]*href=["']https:\/\/fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']https:\/\/fonts\.googleapis\.com\/css2\?family=DM\+Serif\+Display[^>]*>\s*/gi, '')
    .replace('</head>', `${interiorFonts}${pageStyles}${isArticle ? listenStyles : ''}</head>`)
    .replace('</body>', `${interiorScript}${isArticle ? listenScript : ''}</body>`)
    .replace(/<body(\s[^>]*)?>/i, (match, attributes = '') => {
      if (/\bclass=/i.test(attributes)) {
        return match.replace(/class=(["'])(.*?)\1/i, (_full, quote, classes) => {
          const merged = [...new Set(`${classes} ${bodyClasses.join(' ')}`.trim().split(/\s+/))];
          return `class=${quote}${merged.join(' ')}${quote}`;
        });
      }
      return `<body class="${bodyClasses.join(' ')}"${attributes}>`;
    });

  return applySharedShell(prepared, pathname);
}
