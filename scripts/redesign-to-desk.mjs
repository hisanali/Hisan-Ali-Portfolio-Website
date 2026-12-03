/* Moves pages from the earlier site shell to the Open Desk shell.
   It removes the old header, footer, stylesheets and scripts from a rendered page and
   leaves the <!--desk:*--> markers that app/desk-shell.ts fills in.
   Run once per page, then run scripts/generate-static-site.mjs.

   Usage: node scripts/redesign-to-desk.mjs tools/utm-builder tools/qr-code-generator … */

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const version = '20261203-1';

export function stripLegacyShell(html) {
  return html
    .replace(/<html lang="([a-z-]+)"(?![^>]*data-shell)/i, '<html lang="$1" data-shell="desk"')
    // old shell styles, fonts and start-up scripts
    .replace(/<link\b[^>]*rel=["']preconnect["'][^>]*href=["']https:\/\/fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']https:\/\/fonts\.googleapis\.com\/css2\?family=DM\+Serif\+Display[^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*href=["']\/(?:interior-redesign|experience-upgrades|quality-repairs|site-shell|site-header|site-i18n)\.css[^>]*>\s*/gi, '')
    .replace(/<script id="(?:theme|lang)-init">[\s\S]*?<\/script>\s*/gi, '')
    .replace(/<script\b[^>]*src=["']\/(?:interior-redesign|site-shell|site-header|site-i18n)\.js[^>]*><\/script>\s*/gi, '')
    // header and footer become markers
    .replace(/<body(\s[^>]*)?>/i, '<body>')
    .replace(/<header class="ua-header[\s\S]*?<\/header>\s*/i, '<!--desk:header--><!--/desk:header-->\n')
    .replace(/<footer class="ua-footer[\s\S]*?<\/footer>\s*/i, '<!--desk:footer--><!--/desk:footer-->\n')
    .replace('</head>', '<!--desk:head--><!--/desk:head--></head>');
}

/* the tools' own inline styles were written for the earlier look */
function retuneToolStyles(css) {
  return css
    .replace(/html\.theme-dark/g, 'html[data-theme="dark"]')
    .replace(/font:\s*400(\s+[^;{}]*var\(--tk-display\))/g, 'font:800$1')
    .replace(/font:\s*(?:800|700)(\s+[^;{}]*var\(--tk-sans\))/g, 'font:600$1')
    .replace(/font:\s*600(\s+1[0-4](?:\.\d)?px[^;{}]*var\(--tk-sans\))/g, 'font:500$1')
    .replace(/font-weight:\s*(?:800|700)/g, 'font-weight:600')
    .replace(/ui-monospace,\s*(?:SFMono-Regular,\s*)?Menlo(?:,\s*Consolas)?,\s*monospace/g, 'var(--tk-mono)')
    .replace(/#14251f/gi, '#0d1122');
}

function toolPage(html) {
  let page = html
    .replace(/<link rel="stylesheet" href="\/tools\/shared\/tool-kit\.css[^>]*>\s*/i, '')
    .replace('<!--desk:head--><!--/desk:head-->', `<!--desk:head--><!--/desk:head--><link rel="stylesheet" href="/tools/shared/tool-kit.css?v=${version}">`)
    .replace(/(\/tools\/[a-z-]+\/(?:app\.js|trainer\.css)|\/tools\/shared\/tool-kit\.js)\?v=[\w-]+/g, `$1?v=${version}`)
    .replace(/<style>([\s\S]*?)<\/style>/g, (_match, css) => `<style>${retuneToolStyles(css)}</style>`)
    .replace(/<nav class="tk-more"[\s\S]*?<\/nav>/i, '<!--tools:more--><!--/tools:more-->\n      <p class="tk-more-all"><a class="tk-btn" href="/tools/">All <!--tools:count--><!--/tools:count--> tools</a></p>');
  if (!/<meta name="theme-color"/.test(page)) page = page.replace('<meta name="viewport"', '<meta name="theme-color" content="#e8ecf4">\n    <meta name="viewport"');
  return page;
}

const targets = process.argv.slice(2);
for (const target of targets) {
  const file = path.join(root, target, 'index.html');
  const before = await readFile(file, 'utf8');
  if (/data-shell="desk"/.test(before)) { console.log(`skip (already on the desk shell): ${target}`); continue; }
  let after = stripLegacyShell(before);
  if (target.startsWith('tools/')) after = toolPage(after);
  await writeFile(file, after, 'utf8');
  console.log(`moved: ${target}`);
}
