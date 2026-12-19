import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// One cache per build. Version responsive widths independently and keep the original
// paths valid for old documents, bookmarks and offline copies.
export function templateImages(root) {
  const versions = new Map();
  function version(url) {
    const pathname = url.replace(/^https:\/\/hisanali\.com/, '').split('?')[0];
    if (!versions.has(pathname)) {
      const bytes = readFileSync(join(root, pathname));
      versions.set(pathname, createHash('sha256').update(bytes).digest('hex').slice(0, 16));
    }
    return url.replace(/\?v=[\w.-]+$/, '') + '?v=' + versions.get(pathname);
  }
  return (html, route) => {
    if (!['/', '/ar/'].includes(route) && !route.startsWith('/templates/')) return html;
    const details = /^\/templates\/[^/]+\/$/.test(route);
    return html.replace(/<(?:img|source|meta|link)\b[^>]*>/gi, tag => {
      const social = details && /(?:og:image|twitter:image)["']/.test(tag);
      return tag.replace(/(?<=["'\s,])(?:https:\/\/hisanali\.com)?\/[\w/-]+\.(?:webp|jpe?g|png|avif)(?:\?v=[\w.-]+)?(?=["'\s,])/gi, url => {
        if (url.includes('/../')) return url;
        if (social || /\/desk\/(?:img\/device-tpl-|showcase\/|img\/(?:pixenvo|cinenvo)-hero(?:-\d+)?\.)|\/vectenvo\/cover\.jpg/.test(url)) return version(url);
        return url;
      });
    });
  };
}
