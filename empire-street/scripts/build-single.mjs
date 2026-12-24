// Inlines the production build into self-contained HTML:
//   dist/empire-street.html           a complete document that runs from a file:// URL or any host
//   dist/empire-street.fragment.html  the same game without <html>/<head>/<body>, for hosts that
//                                     supply their own document wrapper
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), dist = path.join(root, 'node_modules/.cache/single'), made = path.join(root, 'dist');
const source = readFileSync(path.join(dist, 'index.html'), 'utf8');

const styles = [];
const scripts = [];
let html = source.replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>\s*/g, (_, file) => {
  styles.push(`<style>${readFileSync(path.join(dist, file), 'utf8')}</style>`);
  return '';
});
html = html.replace(/<script type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>\s*/g, (_, file) => {
  const js = readFileSync(path.join(dist, file), 'utf8').replace(/<\/script/gi, '<\\/script');
  scripts.push(`<script type="module">${js}</script>`);
  return '';
});
if (!styles.length || !scripts.length) throw new Error('build output has no stylesheet or script to inline');

const icon = `data:image/svg+xml;base64,${readFileSync(path.join(dist, 'icon.svg')).toString('base64')}`;
html = html
  .replace(/<link rel="manifest"[^>]*>\s*/g, '')
  .replace(/<link rel="apple-touch-icon"[^>]*>\s*/g, '')
  .replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
  .replace(/<link rel="icon"[^>]*>/g, `<link rel="icon" href="${icon}" type="image/svg+xml" />`);
// Pictures and lettering the page, the style sheet and the script ask for by name.
const kinds = { svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2' };
const inline = text => text.replace(/(?:\.\.?\/)+((?:title|assets)\/)?([\w-]+\.(svg|webp|woff2))(?=["')])/g, (whole, folder, file, kind) => {
  if (file === 'icon.svg') return whole;
  return `data:${kinds[kind]};base64,${readFileSync(path.join(dist, folder ?? 'assets/', file)).toString('base64')}`;
});
html = inline(html);
for (const list of [styles, scripts]) list.forEach((text, i) => { list[i] = inline(text); });
if (/(src|href)="\.\//.test(html)) throw new Error('single-file build still references external files');

const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i)[1].trim();
const write = (name, text) => {
  const out = path.join(made, name);
  writeFileSync(out, text);
  console.log(`${path.relative(process.cwd(), out)}  ${(text.length / 1024).toFixed(0)} kB`);
};

write('empire-street.html', html
  .replace('</head>', () => `${styles.join('\n')}\n  </head>`)
  .replace('</body>', () => `${scripts.join('\n')}\n  </body>`));

write('empire-street.fragment.html', [
  '<title>Empire Street</title>',
  '<meta name="claude:viewport-fit-sides" content="cover">',
  ...styles,
  body,
  ...scripts,
].join('\n'));
