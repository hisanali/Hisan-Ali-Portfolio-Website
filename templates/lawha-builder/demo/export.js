/* Lawha — turning the site into files: one HTML page per page, the stylesheet, the uploaded
   pictures and a tiny script for the phone menu, packed into a zip without any library. */
(function () {
  'use strict';
  var B = window.LawhaBlocks;
  var enc = new TextEncoder();
  var escA = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };

  /* zip (stored, no compression) */
  var CRC = (function () { var t = [], n, k, c; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc(u8) { var c = 0xffffffff; for (var i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
  function zip(files) {
    var parts = [], central = [], at = 0, d = new Date();
    var time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach(function (f) {
      var name = enc.encode(f.name), data = f.data, sum = crc(data);
      var h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, time, true); h.setUint16(12, date, true);
      h.setUint32(14, sum, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, time, true); c.setUint16(14, date, true);
      c.setUint32(16, sum, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, at, true);
      parts.push(new Uint8Array(h.buffer), name, data);
      central.push(new Uint8Array(c.buffer), name);
      at += 30 + name.length + data.length;
    });
    var size = central.reduce(function (n, x) { return n + x.length; }, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, at, true);
    return new Blob(parts.concat(central, [new Uint8Array(e.buffer)]), { type: 'application/zip' });
  }

  /* pages */
  function slugs(site) {
    var used = { index: 1 }, out = {};
    site.pages.forEach(function (p, i) {
      if (!i) { out[p.id] = 'index.html'; return; }
      var s = B.strip(p.name).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'page-' + (i + 1), k = s, n = 1;
      while (used[k]) k = s + '-' + (++n);
      used[k] = 1; out[p.id] = k + '.html';
    });
    return out;
  }
  var SCRIPT = "document.addEventListener('click',function(e){var b=e.target.closest('.burger');if(b){var h=b.closest('.s-header'),o=h.classList.toggle('nav-open');b.setAttribute('aria-expanded',o);return}" +
    "if(e.target.closest('.s-header .nav a')){var n=document.querySelector('.s-header.nav-open');if(n)n.classList.remove('nav-open')}});\n";
  function tabTitle(site, i) {
    var page = site.pages[i], brand = String(site.tabBrand || '').trim();
    return (!brand && B.strip(page.seoTitle || '').trim()) ||
      (i ? B.strip(page.name) + ' · ' : '') + (brand || site.name || 'Website');
  }
  function pageHTML(site, i, files, pics, samplesUsed) {
    var pg = site.pages[i], c = B.context(site, i), ar = site.theme.dir === 'rtl';
    var targets = B.linkTargets(site), here = {}; Object.keys(c.ids).forEach(function (k) { here[c.ids[k]] = 1; });
    var body = pg.sections.filter(function (s) { return !s.hidden; }).map(function (s) {
      var h = B.visitorLinks(B.html(s, c), targets);
      if (s.type === 'contact') h = h.replace('<form class="form" novalidate>', '<form class="form" action="mailto:' + escA(B.strip(s.props.email)) + '" method="post" enctype="text/plain">');
      return h;
    }).join('\n');
    body = body.replace(/ data-(?:edit|sid|stack|accept|i|pic)="[^"]*"/g, '').replace(/ data-(?:multi|plain)(?=[ >])/g, '').replace(/ draggable="false"/g, '');
    body = body.replace(/href="#page=([^":]+)(?::([^"]*))?"/g, function (m, id, a) { return 'href="' + (files[id] || '#') + (a ? '#' + a : '') + '"'; });
    body = body.replace(/href="#([a-z0-9_-]+)"/gi, function (m, a) {
      if (a === 'top' || here[a]) return m;
      var to = null;
      site.pages.some(function (q, n) { if (n === i) return false; var ids = B.context(site, n).ids; if (Object.keys(ids).some(function (k) { return ids[k] === a; })) to = files[q.id]; return !!to; });
      return to ? 'href="' + to + '#' + a + '"' : m;
    });
    B.context(site, i);   // leave the right-to-left flag as this site needs it
    body = body.replace(/url\(&quot;(blob:[^&]+)&quot;\)/g, function (m, u) { return pics[u] ? 'url(&quot;images/' + pics[u] + '.webp&quot;)' : m; });
    body = body.replace(/src="(blob:[^"]+)"/g, function (m, u) { return pics[u] ? 'src="images/' + pics[u] + '.webp"' : m; });
    Object.keys(B.samples).forEach(function (key) {
      var src = 'src="' + B.samples[key].src + '"';
      var background = 'url(&quot;' + B.samples[key].src + '&quot;)';
      if (body.includes(src) || body.includes(background)) {
        var path = 'images/sample-' + key + '.webp';
        samplesUsed.set(B.samples[key].src, path);
        body = body.split(src).join('src="' + path + '"').split(background).join('url(&quot;' + path + '&quot;)');
      }
    });
    var first = pg.sections.filter(function (s) { return !s.hidden && (s.props.text || s.props.title); })[0];
    var about = first ? B.strip((first.props.title || '') + '. ' + (first.props.text || '')).replace(/\.\./g, '.').slice(0, 158) : '';
    var name = site.name || 'Website', title = B.strip(pg.seoTitle || '') || (i ? B.strip(pg.name) + ' · ' + name : name);
    about = B.strip(pg.seoDescription || '') || about;
    var imageId = pg.sharePhoto && pics[B.media[pg.sharePhoto.img]], social = '';
    if (imageId) {
      var image = 'images/' + imageId + '.webp';
      if (typeof site.publishBase === 'string' && /^https?:\/\//i.test(site.publishBase)) {
        try {
          var base = new URL(site.publishBase);
          base.search = base.hash = '';
          if (!base.pathname.endsWith('/')) base.pathname += '/';
          image = new URL(image, base).href;
        } catch (e) { /* keep the bundled relative path */ }
      }
      social = '<meta property="og:image" content="' + escA(image) + '">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="' + escA(image) + '">\n';
    }
    return '<!doctype html>\n<html lang="' + (ar ? 'ar' : 'en') + '" dir="' + (ar ? 'rtl' : 'ltr') + '">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      (site.favicon && pics[B.media[site.favicon.img]] ? '<link rel="icon" type="image/webp" href="images/' + escA(site.favicon.img) + '.webp">\n' : '') +
      social + '<title>' + escA(tabTitle(site, i)) + '</title>\n' + (about ? '<meta name="description" content="' + escA(about) + '">\n<meta property="og:description" content="' + escA(about) + '">\n' : '') + '<meta property="og:title" content="' + escA(title) + '">\n' +
      '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="' + escA(B.fontURL(site.theme)) + '">\n' +
      '<link rel="stylesheet" href="css/site.css">\n<link rel="stylesheet" href="css/theme.css">\n</head>\n<body id="top">\n<main>\n' + body + '\n</main>\n<script src="site.js" defer></script>\n</body>\n</html>\n';
  }
  function readme(site, files) {
    return (site.name || 'Website') + '\nMade with Lawha, the website builder demo on hisanali.com\n\n' +
      'WHAT IS IN THIS FOLDER\n' + site.pages.map(function (p) { return '  ' + files[p.id] + '  -  ' + B.strip(p.name); }).join('\n') +
      '\n  css/site.css   -  the layout and styles\n  css/theme.css  -  your colours, fonts, corners and spacing\n  images/        -  your uploaded pictures and the sample photos used on the site\n  site.js        -  runs the menu, slideshows and image comparisons\n\n' +
      'HOW TO PUT IT ONLINE\nUpload everything in this folder, keeping the same structure, to any web host.\nOpen index.html on your own computer first to check it.\n\n' +
      'GITHUB PAGES\n1. Extract the ZIP and check index.html locally.\n' +
      '2. Create a repository at https://github.com/new. A public repository makes the uploaded source and images visible to everyone.\n' +
      '3. Upload the extracted files and folders together. Keep index.html at the repository root. Commit to main.\n' +
      '4. In Settings > Pages choose Deploy from a branch, then main and /(root). Save and wait for Visit site.\n' +
      '5. For updates, replace the exported files and remove obsolete pages and images before committing again.\n' +
      'https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site\n\n' +
      'CUSTOM DOMAIN\nVerify your domain with GitHub. Add it under Settings > Pages > Custom domain, then configure DNS with your provider. For www, point the CNAME to YOUR-USERNAME.github.io without a repository path. For a root domain, use the records in the guide below. Enable Enforce HTTPS when available. Keep the CNAME file when updating.\n' +
      'https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site\n' +
      'For sharing images, enter the final site address including any project folder in Finish, then export again.\n\n' +
      'GOOD TO KNOW\n- The contact form opens the visitor’s email app. To receive messages directly it needs connecting to a form service or a mailbox.\n' +
      '- Fonts load from Google Fonts, so the pages need an internet connection to look right.\n- Drawings that were not replaced with photos are part of the pages and need no files.\n';
  }
  // Everything as a zip. `media` maps picture ids to the addresses the editor shows them from.
  function build(site) {
    var files = slugs(site), used = JSON.stringify(site), pics = {}, out = [], samplesUsed = new Map();
    var grabs = Object.keys(B.media).filter(function (id) { return used.indexOf('"' + id + '"') > -1; }).map(function (id) {
      pics[B.media[id]] = id;
      return fetch(B.media[id]).then(function (r) { return r.arrayBuffer(); }).then(function (b) { return { name: 'images/' + id + '.webp', data: new Uint8Array(b) }; });
    });
    site.pages.forEach(function (p, i) { out.push({ name: files[p.id], data: enc.encode(pageHTML(site, i, files, pics, samplesUsed)) }); });
    samplesUsed.forEach(function (name, src) {
      grabs.push(fetch(src).then(function (r) {
        if (!r.ok) throw new Error('sample photo');
        return r.arrayBuffer();
      }).then(function (b) { return { name: name, data: new Uint8Array(b) }; }));
    });
    return Promise.all([fetch('/templates/lawha-builder/demo/site.css?v=bg3').then(function (r) { if (!r.ok) throw new Error('css'); return r.text(); }), Promise.all(grabs)]).then(function (got) {
      out.push({ name: 'css/site.css', data: enc.encode(got[0]) }, { name: 'css/theme.css', data: enc.encode(':root {\n  ' + B.themeCSS(site.theme).split(';').join(';\n  ') + ';\n}\n') },
        { name: 'site.js', data: enc.encode(SCRIPT + '\n(' + window.LawhaInteractions.toString() + ')(document);\n') }, { name: 'README.txt', data: enc.encode(readme(site, files)) });
      return { blob: zip(out.concat(got[1])), files: out.concat(got[1]).map(function (f) { return f.name; }) };
    });
  }
  window.LawhaExport = { build: build, slugs: slugs, tabTitle: tabTitle };
})();
