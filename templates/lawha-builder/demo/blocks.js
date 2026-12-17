/* Lawha — the section library. Every section is plain data plus a render function,
   so the editor, the saved file and (later) the exported site all draw from one place. */
(function () {
  'use strict';

  /* ── small helpers ─────────────────────────────────────────── */
  // t(): an editable piece of text. `key` is the path into the section's props.
  function t(tag, key, val, cls, o) {
    o = o || {};
    return '<' + tag + (cls ? ' class="' + cls + '"' : '') + ' data-edit="' + key + '"' +
      (o.multi ? ' data-multi' : '') + (o.plain ? ' data-plain' : '') +
      (o.attrs ? ' ' + o.attrs : '') + '>' + (val == null ? '' : val) + '</' + tag + '>';
  }
  var AR = { 'About': 'من نحن', 'Services': 'خدماتنا', 'Work': 'أعمالنا', 'Prices': 'الأسعار', 'Contact': 'تواصل معنا', 'Call': 'اتصل', 'Write': 'راسلنا', 'Visit': 'زرنا', 'Hours': 'ساعات العمل',
    'Footer': 'تذييل الصفحة', 'Explore': 'تصفّح الموقع', 'Follow': 'تابعنا', 'Your name': 'الاسم', 'Mobile': 'رقم الجوال', 'What are you planning?': 'ما الذي تخطط له؟', 'Menu': 'القائمة', 'Testimonials': 'شهادات العملاء', 'Previous testimonial': 'الشهادة السابقة', 'Next testimonial': 'الشهادة التالية', 'Slideshow': 'عرض الشرائح', 'Slide': 'شريحة', 'Previous slide': 'الشريحة السابقة', 'Next slide': 'الشريحة التالية', 'Play slideshow': 'تشغيل عرض الشرائح', 'Pause slideshow': 'إيقاف عرض الشرائح مؤقتًا', 'Before': 'قبل', 'After': 'بعد', 'Choose a slide': 'اختر شريحة', 'Reveal the first picture': 'إظهار الصورة الأولى' };
  var rtl = false;   // set while a right-to-left site is being drawn
  var W = function (w) { return rtl && AR[w] ? AR[w] : w; };
  var MEDIA = {};   // picture id -> address of the uploaded file, filled in by the editor
  var escA = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var strip = function (h) { return String(h == null ? '' : h).replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); };
  var SAMPLES = {
    swatches: { name: 'Material study', src: '/templates/lawha-builder/demo/photos/swatches.webp', alt: 'Linen, timber and clay samples on a designer’s worktable', ar: 'عينات من الكتان والخشب والطين على طاولة تصميم' },
    volt: { name: 'Volt runner', src: '/templates/lawha-builder/demo/photos/volt.webp', alt: 'Silver running shoe with sculpted foam sole', ar: 'حذاء جري فضي' },
    villa: { y: 60, name: 'Casa Sol', src: '/templates/lawha-builder/demo/photos/casa-sol.webp', alt: 'Sunlit stone villa overlooking a pool and the Mediterranean', ar: 'فيلا حجرية تطل على مسبح والبحر المتوسط' },
    orris: { name: 'Amber fragrance', src: '/templates/lawha-builder/demo/photos/orris.webp', alt: 'Amber perfume bottle on volcanic rock', ar: 'زجاجة عطر على صخرة بركانية' },
    'coast-trail': { name: 'Coastal trail', src: '/templates/lawha-builder/demo/photos/coast-trail.webp', alt: 'Walkers above a turquoise cove on a rocky coastal trail', ar: 'متنزهون على مسار ساحلي صخري فوق خليج فيروزي' },
    'waiting-room': { name: 'Clinic reception', src: '/templates/lawha-builder/demo/photos/waiting-room.webp', alt: 'A sunlit clinic waiting room with a sage bench and an indoor tree', ar: 'غرفة انتظار مضيئة فيها مقعد أخضر وشجرة داخلية' },
    'salon': { name: 'Garden living room', src: '/templates/lawha-builder/demo/photos/salon.webp', alt: 'A sunlit living room with a leather chair and a garden beyond the glass', ar: 'غرفة معيشة مضيئة بكرسي جلدي وحديقة خلف الزجاج' },
    'dining': { name: 'Shophouse dining room', src: '/templates/lawha-builder/demo/photos/dining.webp', alt: 'A long timber table set beneath tall shophouse windows', ar: 'طاولة خشبية طويلة تحت نوافذ منزل تقليدي عالية' },
    'unfinished': { name: 'Empty studio', src: '/templates/lawha-builder/demo/photos/unfinished.webp', alt: 'Warm plaster walls and terracotta tiles beside a studio window', ar: 'جدران جصية دافئة وبلاط طيني بجوار نافذة الاستوديو' },
    'fire-kitchen': { name: 'Fire kitchen', src: '/templates/lawha-builder/demo/photos/fire-kitchen.webp', alt: 'A wood-fired oven glowing beside a kitchen counter', ar: 'فرن حطب متوهج بجانب منضدة المطبخ' },
    'mountain': { name: 'Mountain trail', src: '/templates/lawha-builder/demo/photos/mountain.webp', alt: 'Hikers following a trail through a rocky canyon', ar: 'متنزهون يتبعون مسارًا عبر وادٍ صخري' },
    'clinic': { name: 'Dental studio', src: '/templates/lawha-builder/demo/photos/clinic.webp', alt: 'A bright dental treatment room with a reclining chair', ar: 'غرفة علاج أسنان مضيئة فيها كرسي قابل للإمالة' },
    maker: { y: 21, name: 'Accra portrait', src: '/templates/lawha-builder/demo/photos/maker.webp', alt: 'A woman in a rust linen shirt in a sunlit living room', ar: 'امرأة بقميص كتاني بلون الطين في غرفة جلوس مضيئة' },
    reader: { y: 16, name: 'Singapore portrait', src: '/templates/lawha-builder/demo/photos/reader.webp', alt: 'A man wearing glasses in a plant-filled apartment', ar: 'رجل بنظارات في شقة تملؤها النباتات' },
    designer: { y: 25, name: 'São Paulo portrait', src: '/templates/lawha-builder/demo/photos/designer.webp', alt: 'A woman with wavy hair seated beside an indoor garden', ar: 'امرأة بشعر مموج تجلس بجوار حديقة داخلية' },
    terrace: { y: 43, name: 'Terrace portrait', src: '/templates/lawha-builder/demo/photos/terrace.webp', alt: 'A smiling man seated on a shaded terrace', ar: 'رجل مبتسم يجلس في شرفة مظللة' },
    atelier: { y: 39, name: 'Window portrait', src: '/templates/lawha-builder/demo/photos/atelier.webp', alt: 'A woman in a sage hijab seated by a window', ar: 'امرأة تجلس قرب نافذة وترتدي حجابًا أخضر' },
    library: { y: 47, name: 'Library portrait', src: '/templates/lawha-builder/demo/photos/library.webp', alt: 'A man in a teal shirt seated near bookshelves', ar: 'رجل بقميص أخضر مزرق يجلس قرب رفوف الكتب' },
    courtyard: { name: 'Courtyard', src: '/templates/lawha-builder/demo/photos/courtyard.webp', alt: 'A sunlit stone arch opening onto a courtyard garden', ar: 'قوس حجري تضيئه الشمس ويفتح على حديقة الفناء' },
    studio: { name: 'Studio interior', src: '/templates/lawha-builder/demo/photos/studio.webp', alt: 'A timber desk and olive branches beside a sunlit studio window', ar: 'مكتب خشبي وأغصان زيتون بجوار نافذة الاستوديو المضيئة' }
  };
  var printKeys = ['Afterimage','Relay','Soft Signal','Fault Line','Counterweight','Air Study','Interval','Night Transit','Low Tide'].map(function (name, i) {
    var key = 'print' + i;
    SAMPLES[key] = { name: name, src: '/templates/kinetic-press/demo/print-' + i + '.webp', alt: name + ' poster', ar: 'ملصق ' + name };
    return i ? 'poster' + i : 'pic';
  });
  var PORTRAITS = ['maker', 'terrace', 'reader', 'designer', 'atelier', 'library'];
  function sampleOf(v) { return Object.prototype.hasOwnProperty.call(SAMPLES, v.sample) ? SAMPLES[v.sample] : null; }
  function pictureSource(v) {
    var sample = sampleOf(v);
    return v.img ? MEDIA[v.img] : sample && sample.src;
  }
  function pictureAlt(v, arabic) {
    var sample = !v.img && sampleOf(v);
    return v.alt != null ? v.alt : sample ? (arabic ? sample.ar : sample.alt) : '';
  }
  function pictureContent(v, decorative) {
    v = v || {};
    var src = pictureSource(v);
    if (src) {
      var x = v.x == null ? 50 : v.x, y = v.y == null ? 50 : v.y, z = v.z || 1;
      return '<img src="' + escA(src) + '" alt="' + escA(decorative ? '' : pictureAlt(v, rtl)) + '" draggable="false" style="object-position:' + x + '% ' + y + '%;' + (z > 1 ? 'transform:scale(' + z + ');transform-origin:' + x + '% ' + y + '%' : '') + '">';
    }
    return art(v.art || 0);
  }
  function pic(key, v, cls) {
    var src = pictureSource(v || {});
    return '<figure class="pic ' + (cls || '') + (src ? ' has-img' : '') + '" data-pic="' + key + '">' + pictureContent(v) + '</figure>';
  }
  // where a link goes: a page, a section (on this page or another), the top, or a web address
  function href(to, c) {
    if (typeof to !== 'string' || !to) return '#';
    if (to.indexOf('page:') === 0) return c.pages && c.pages[to.slice(5)] ? '#page=' + to.slice(5) : '#';
    if (to.indexOf('sec:') === 0) {
      var id = to.slice(4), a = c.ids[id];
      if (a) return '#' + a;
      return c.far && c.far[id] ? '#page=' + c.far[id][0] + ':' + c.far[id][1] : '#';
    }
    return /^(https?:|mailto:|tel:|#|\/)/i.test(to) ? escA(to) : '#';
  }
  function logo(p, c, tag, attrs) {
    var L = c.logo;
    if (L && L.img && MEDIA[L.img]) return '<' + tag + ' class="logo logo-img" data-logo ' + attrs + '><img src="' + MEDIA[L.img] + '" alt="' + escA(strip(p.logo)) + '" draggable="false" style="height:' + (L.h || 40) + 'px"></' + tag + '>';
    return t(tag, 'logo', p.logo, 'logo', { plain: 1, attrs: 'data-logo ' + attrs });
  }
  function menu(p, c) {
    if (p.auto !== false || !p.menu) return c.nav.map(function (n) { return { label: n.label, href: n.href || '#' + n.id, on: n.on }; });
    return p.menu.map(function (m, i) { return { label: m.label, href: href(m.to, c), key: 'menu.' + i + '.label', on: m.to === 'page:' + c.page }; });
  }
  function links(m) {
    return each(m, function (n) {
      var at = 'href="' + n.href + '"' + (n.on ? ' aria-current="page"' : '');
      return n.key ? t('a', n.key, n.label, '', { plain: 1, attrs: at }) : '<a ' + at + '>' + n.label + '</a>';
    });
  }
  var SOCIAL = {
    instagram: ['Instagram', '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.6" cy="7.4" r=".6" fill="currentColor"/>'],
    whatsapp: ['WhatsApp', '<path d="M4 20l1.3-4.2A8 8 0 1 1 8.3 18.7z"/><path d="M9.3 9.2c0 2.800 2.700 5.500 5.500 5.500"/>'],
    facebook: ['Facebook', '<path d="M14.5 8.5H17V5h-2.5A3.5 3.5 0 0 0 11 8.5V11H8.5v3.5H11V20h3.5v-5.5H17l.5-3.5h-3V9a.5.5 0 0 1 .5-.5z"/>'],
    x: ['X', '<path d="M5 4.5l14 15M19 4.5l-14 15"/>'],
    linkedin: ['LinkedIn', '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10.5V16M8 7.8v.1M11.5 16v-3a2.200 2.200 0 0 1 4.500 0v3M11.5 10.5V16"/>'],
    youtube: ['YouTube', '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10.5 9.7l4 2.3-4 2.3z"/>'],
    tiktok: ['TikTok', '<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.3 2.600 2 4.300 4.500 4.500"/>']
  };
  function social(p, labelled) {
    var l = (p.social || []).filter(function (x) { return SOCIAL[x.k]; });
    if (!l.length) return '';
    return '<ul class="social">' + each(l, function (x) {
      return '<li><a href="' + href(x.u, { ids: {} }) + '" aria-label="' + SOCIAL[x.k][0] + '" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true">' + SOCIAL[x.k][1] + '</svg>' + (labelled ? '<span>' + SOCIAL[x.k][0] + '</span>' : '') + '</a></li>';
    }) + '</ul>';
  }

  /* ── blocks: small pieces that can be dropped into any section ── */
  var BLOCKS = {
    heading: { name: 'Heading', make: function () { return { text: 'A new heading', size: 'm' }; },
      render: function (b, k) { return t(b.size === 's' ? 'h3' : 'h2', k + '.text', b.text, 'b-h b-h-' + (b.size || 'm')); } },
    text: { name: 'Text', make: function () { return { text: 'Write a few lines here. Click to start typing.', size: 'm' }; },
      render: function (b, k) { return t('p', k + '.text', b.text, 'b-t b-t-' + (b.size || 'm'), { multi: 1 }); } },
    button: { name: 'Button', make: function () { return { text: 'Get in touch', to: '#contact', look: 'solid' }; },
      render: function (b, k, c) { return t('a', k + '.text', b.text, 'btn' + (b.look === 'line' ? ' btn-line' : b.look === 'text' ? ' btn-text' : ''), { plain: 1, attrs: 'href="' + href(b.to, c) + '"' }); } },
    picture: { name: 'Picture', make: function () { return { pic: { art: 4 }, ratio: '4x3' }; },
      render: function (b, k) { return pic(k + '.pic', b.pic, 'b-pic r-' + (b.ratio || '4x3')); } },
    list: { name: 'List', make: function () { return { look: 'check', rows: [{ t: 'First point' }, { t: 'Second point' }, { t: 'Third point' }] }; },
      render: function (b, k) {
        return '<ul class="b-list l-' + (b.look || 'check') + '" data-stack="' + k + '.rows">' + each(b.rows, function (r, i) { return '<li data-i="' + i + '">' + t('span', k + '.rows.' + i + '.t', r.t, '') + '</li>'; }) + '</ul>';
      } },
    divider: { name: 'Line', make: function () { return {}; }, render: function () { return '<hr class="b-hr">'; } },
    space: { name: 'Space', make: function () { return { size: 'm' }; }, render: function (b) { return '<div class="b-sp sp-' + (b.size || 'm') + '" aria-hidden="true"></div>'; } }
  };
  var BLOCK_ORDER = ['heading', 'text', 'button', 'picture', 'list', 'divider', 'space'];
  function block(type, site) {
    var pk = site ? packOf(site) : null;
    return Object.assign({ id: uid(), type: type, align: 'start' }, BLOCKS[type].make(), pk && pk.blocks && pk.blocks[type] ? copy(pk.blocks[type]) : {});
  }
  function stack(path, list, c, cls) {
    return '<div class="stack ' + (cls || '') + '" data-stack="' + path + '" data-accept="block">' + each(list, function (b, i) {
      var d = BLOCKS[b.type]; if (!d) return '';
      return '<div class="blk blk-' + b.type + (b.align === 'center' ? ' al-c' : b.align === 'end' ? ' al-e' : '') + '" data-i="' + i + '">' + d.render(b, path + '.' + i, c) + '</div>';
    }) + '</div>';
  }
  function head(p, o) {
    o = o || {};
    return '<div class="head' + (o.cls ? ' ' + o.cls : '') + '">' +
      t('p', 'eyebrow', p.eyebrow, 'eyebrow', { plain: 1 }) +
      t('h2', 'title', p.title, 'h2') +
      (p.text != null && !o.noText ? t('p', 'text', p.text, 'lede', { multi: 1 }) : '') + '</div>';
  }
  function each(items, fn) { return (items || []).map(fn).join(''); }
  var uid = function () { return 's' + Math.random().toString(36).slice(2, 8); };
  var pad2 = function (n) { return (n < 9 ? '0' : '') + (n + 1); };

  /* ── pictures, drawn in code ───────────────────────────────── */
  // Scenes painted with the site's own colours, so they follow the theme.
  var ARTS = [
    // 0 arch and afternoon sun
    '<rect width="400" height="300" fill="var(--sand)"/><rect y="222" width="400" height="78" fill="var(--clay)"/>' +
    '<path d="M70 222V118a62 62 0 0 1 124 0v104z" fill="var(--sage)"/><circle cx="132" cy="150" r="26" fill="var(--brass)"/>' +
    '<path d="M194 222l92 48H138l-68-48z" fill="var(--paper)" opacity=".34"/>' +
    '<rect x="252" y="176" width="96" height="46" rx="6" fill="var(--dark)"/><rect x="262" y="222" width="6" height="18" fill="var(--dark)"/><rect x="332" y="222" width="6" height="18" fill="var(--dark)"/>' +
    '<rect x="246" y="160" width="108" height="22" rx="11" fill="var(--paper)"/>' +
    '<path d="M322 160c-4-30 6-52 22-66M322 160c2-24-6-40-20-50M322 160c0-18 12-30 26-34" stroke="var(--dark)" stroke-width="3" fill="none" stroke-linecap="round"/>',
    // 1 console, vase and branches
    '<rect width="400" height="300" fill="var(--tint)"/><rect y="236" width="400" height="64" fill="var(--sand)"/>' +
    '<circle cx="286" cy="92" r="46" fill="var(--clay)"/><circle cx="286" cy="92" r="30" fill="var(--tint)"/>' +
    '<rect x="60" y="190" width="280" height="14" rx="3" fill="var(--dark)"/><rect x="76" y="204" width="8" height="52" fill="var(--dark)"/><rect x="316" y="204" width="8" height="52" fill="var(--dark)"/>' +
    '<path d="M128 190c-22-8-26-44-8-58 6-5 8-12 8-20h28c0 8 2 15 8 20 18 14 14 50-8 58z" fill="var(--brass)"/>' +
    '<path d="M142 112c-2-34-14-56-34-74M142 112c2-40 14-60 34-80M142 112c-1-28 0-52 4-84" stroke="var(--dark)" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="104" cy="40" rx="9" ry="5" fill="var(--sage)" transform="rotate(-40 104 40)"/><ellipse cx="180" cy="32" rx="9" ry="5" fill="var(--sage)" transform="rotate(40 180 32)"/><ellipse cx="148" cy="26" rx="9" ry="5" fill="var(--sage)" transform="rotate(-80 148 26)"/><ellipse cx="120" cy="66" rx="8" ry="4.5" fill="var(--sage)" transform="rotate(-30 120 66)"/><ellipse cx="166" cy="62" rx="8" ry="4.5" fill="var(--sage)" transform="rotate(30 166 62)"/>' +
    '<rect x="214" y="170" width="72" height="8" rx="2" fill="var(--paper)"/><rect x="222" y="162" width="60" height="8" rx="2" fill="var(--sage)"/><rect x="218" y="178" width="66" height="12" rx="2" fill="var(--clay)"/>',
    // 2 armchair and floor lamp
    '<rect width="400" height="300" fill="var(--sage)"/><rect y="214" width="400" height="86" fill="var(--dark)"/>' +
    '<ellipse cx="206" cy="256" rx="170" ry="26" fill="var(--sand)" opacity=".9"/>' +
    '<rect x="92" y="60" width="118" height="92" rx="4" fill="var(--paper)" opacity=".5"/><rect x="104" y="72" width="94" height="68" fill="var(--clay)" opacity=".8"/>' +
    '<path d="M150 236v-62a26 26 0 0 1 26-26h60a26 26 0 0 1 26 26v62z" fill="var(--paper)"/>' +
    '<rect x="132" y="190" width="30" height="52" rx="14" fill="var(--tint)"/><rect x="250" y="190" width="30" height="52" rx="14" fill="var(--tint)"/><rect x="158" y="206" width="96" height="24" rx="10" fill="var(--tint)"/>' +
    '<rect x="326" y="88" width="4" height="158" fill="var(--paper)"/><path d="M300 88l10-40h36l10 40z" fill="var(--brass)"/><ellipse cx="328" cy="248" rx="22" ry="5" fill="var(--paper)"/>',
    // 3 window light
    '<rect width="400" height="300" fill="var(--dark)"/><rect y="230" width="400" height="70" fill="var(--sage)" opacity=".5"/>' +
    '<rect x="64" y="44" width="124" height="150" fill="var(--brass)"/><path d="M126 44v150M64 119h124" stroke="var(--dark)" stroke-width="6"/>' +
    '<path d="M188 194l150 96H120l-56-96z" fill="var(--brass)" opacity=".3"/>' +
    '<rect x="238" y="170" width="110" height="60" rx="8" fill="var(--clay)"/><rect x="232" y="150" width="122" height="30" rx="14" fill="var(--sand)"/>' +
    '<circle cx="300" cy="80" r="28" fill="none" stroke="var(--sand)" stroke-width="3"/>',
    // 4 arches, colour study
    '<rect width="400" height="300" fill="var(--paper)"/>' +
    '<path d="M40 300V150a80 80 0 0 1 160 0v150z" fill="var(--clay)"/><path d="M120 300V180a70 70 0 0 1 140 0v120z" fill="var(--sage)" opacity=".92"/>' +
    '<path d="M214 300V130a74 74 0 0 1 148 0v170z" fill="var(--dark)"/><circle cx="288" cy="132" r="30" fill="var(--brass)"/><rect y="282" width="400" height="18" fill="var(--sand)"/>',
    // 5 stair and doorway
    '<rect width="400" height="300" fill="var(--clay)"/>' +
    '<path d="M236 300V96a54 54 0 0 1 108 0v204z" fill="var(--dark)"/><path d="M252 300V100a38 38 0 0 1 76 0v200z" fill="var(--brass)" opacity=".85"/>' +
    '<path d="M0 300v-40h56v-34h56v-34h56v-34h56v142z" fill="var(--paper)"/><path d="M0 260h56v-34h56v-34h56v-34h56" stroke="var(--sand)" stroke-width="4" fill="none"/>' +
    '<circle cx="92" cy="78" r="34" fill="var(--sand)" opacity=".7"/>',
    // 6 shelves
    '<rect width="400" height="300" fill="var(--sand)"/>' +
    '<rect x="40" y="96" width="320" height="8" fill="var(--dark)"/><rect x="40" y="196" width="320" height="8" fill="var(--dark)"/>' +
    '<rect x="64" y="40" width="18" height="56" fill="var(--sage)"/><rect x="84" y="50" width="14" height="46" fill="var(--paper)"/><rect x="100" y="34" width="20" height="62" fill="var(--clay)"/><rect x="122" y="56" width="12" height="40" fill="var(--dark)"/>' +
    '<path d="M196 96c-16-6-18-30-6-38h44c12 8 10 32-6 38z" fill="var(--brass)"/><circle cx="302" cy="66" r="30" fill="var(--paper)"/><circle cx="302" cy="66" r="14" fill="var(--sand)"/>' +
    '<path d="M70 196c0-22 16-40 36-40s36 18 36 40z" fill="var(--paper)"/><rect x="176" y="150" width="64" height="46" fill="var(--sage)"/><rect x="186" y="160" width="44" height="26" fill="var(--sand)"/>' +
    '<rect x="282" y="176" width="60" height="8" rx="2" fill="var(--clay)"/><rect x="288" y="168" width="48" height="8" rx="2" fill="var(--dark)"/><rect x="286" y="184" width="54" height="12" rx="2" fill="var(--paper)"/>' +
    '<rect y="262" width="400" height="38" fill="var(--clay)" opacity=".55"/>',
    // 7 dining table and pendants
    '<rect width="400" height="300" fill="var(--tint)"/><rect y="226" width="400" height="74" fill="var(--sage)"/>' +
    '<path d="M110 0v70M200 0v48M290 0v70" stroke="var(--dark)" stroke-width="3"/>' +
    '<path d="M84 104a26 34 0 0 1 52 0z" fill="var(--dark)"/><path d="M168 86a32 38 0 0 1 64 0z" fill="var(--brass)"/><path d="M264 104a26 34 0 0 1 52 0z" fill="var(--dark)"/>' +
    '<rect x="70" y="182" width="260" height="14" rx="4" fill="var(--dark)"/><path d="M104 196l-14 70h10l18-70zM296 196l14 70h-10l-18-70z" fill="var(--dark)"/>' +
    '<path d="M180 182c-6-12-2-26 20-26s26 14 20 26z" fill="var(--clay)"/><rect x="120" y="172" width="34" height="10" rx="5" fill="var(--paper)"/><rect x="248" y="172" width="34" height="10" rx="5" fill="var(--paper)"/>' +
    '<rect x="30" y="170" width="34" height="80" rx="8" fill="var(--clay)"/><rect x="336" y="170" width="34" height="80" rx="8" fill="var(--clay)"/>',
    // 8 clay oven and fire
    '<rect width="400" height="300" fill="var(--dark)"/><rect y="236" width="400" height="64" fill="var(--clay)" opacity=".5"/>' +
    '<path d="M96 236V150a104 104 0 0 1 208 0v86z" fill="var(--clay)"/><path d="M136 236v-74a64 64 0 0 1 128 0v74z" fill="var(--dark)"/>' +
    '<path d="M200 236c-30 0-44-20-36-44 4 10 10 12 14 8-6-22 8-40 22-52 0 22 30 30 30 60 0 18-12 28-30 28z" fill="var(--brass)"/>' +
    '<path d="M200 236c-14 0-20-10-16-22 6 6 10 0 14-14 8 8 16 14 16 24 0 8-6 12-14 12z" fill="var(--paper)" opacity=".85"/>' +
    '<circle cx="48" cy="60" r="3" fill="var(--brass)"/><circle cx="350" cy="92" r="2" fill="var(--brass)"/><circle cx="322" cy="40" r="2.500" fill="var(--sand)" opacity=".6"/>',
    // 9 plate from above
    '<rect width="400" height="300" fill="var(--sand)"/><circle cx="200" cy="150" r="118" fill="var(--paper)"/><circle cx="200" cy="150" r="84" fill="var(--tint)"/>' +
    '<circle cx="178" cy="138" r="30" fill="var(--clay)"/><path d="M206 176c18-6 40 0 44 18-16 10-38 6-44-18z" fill="var(--sage)"/><circle cx="232" cy="128" r="14" fill="var(--brass)"/><circle cx="212" cy="108" r="6" fill="var(--sage)"/>' +
    '<rect x="44" y="70" width="7" height="160" rx="3.500" fill="var(--dark)"/><rect x="349" y="70" width="7" height="160" rx="3.500" fill="var(--dark)"/><path d="M340 70h25v44a12.500 12.500 0 0 1-25 0z" fill="var(--dark)"/>',
    // 10 bread and bowls
    '<rect width="400" height="300" fill="var(--clay)"/><circle cx="150" cy="160" r="96" fill="var(--sand)"/>' +
    '<circle cx="120" cy="130" r="9" fill="var(--brass)" opacity=".7"/><circle cx="176" cy="190" r="12" fill="var(--brass)" opacity=".7"/><circle cx="184" cy="120" r="6" fill="var(--brass)" opacity=".7"/><circle cx="110" cy="196" r="7" fill="var(--brass)" opacity=".7"/>' +
    '<circle cx="306" cy="104" r="52" fill="var(--dark)"/><circle cx="306" cy="104" r="38" fill="var(--brass)"/><circle cx="318" cy="226" r="40" fill="var(--paper)"/><circle cx="318" cy="226" r="28" fill="var(--sage)"/>',
    // 11 tooth and glass
    '<rect width="400" height="300" fill="var(--tint)"/><circle cx="170" cy="150" r="112" fill="var(--sage)" opacity=".55"/>' +
    '<path transform="translate(20 -4)" d="M150 70C120 55 85 75 88 120c2 30 12 50 16 80 3 22 8 40 18 40 14 0 10-50 28-50s14 50 28 50c10 0 15-18 18-40 4-30 14-50 16-80 3-45-32-65-62-50z" fill="var(--paper)"/>' +
    '<path d="M296 150h56l-6 86a8 8 0 0 1-8 7h-28a8 8 0 0 1-8-7z" fill="var(--paper)" opacity=".7"/><path d="M299 190h50l-3 46a8 8 0 0 1-8 7h-28a8 8 0 0 1-8-7z" fill="var(--sage)"/>' +
    '<path d="M318 58l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="var(--brass)"/><rect y="243" width="400" height="57" fill="var(--sand)" opacity=".7"/>',
    // 12 a smile
    '<rect width="400" height="300" fill="var(--sage)"/><circle cx="200" cy="150" r="104" fill="var(--paper)"/>' +
    '<circle cx="166" cy="126" r="9" fill="var(--dark)"/><circle cx="234" cy="126" r="9" fill="var(--dark)"/><path d="M152 166a50 50 0 0 0 96 0" fill="none" stroke="var(--dark)" stroke-width="9" stroke-linecap="round"/>' +
    '<circle cx="58" cy="62" r="18" fill="var(--brass)"/><circle cx="346" cy="244" r="26" fill="var(--clay)"/>',
    // 13 waiting room
    '<rect width="400" height="300" fill="var(--sand)"/><rect y="220" width="400" height="80" fill="var(--tint)"/>' +
    '<circle cx="300" cy="84" r="30" fill="var(--paper)"/><path d="M300 66v18l12 8" fill="none" stroke="var(--dark)" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="40" y="150" width="190" height="70" rx="14" fill="var(--sage)"/><rect x="28" y="176" width="214" height="52" rx="12" fill="var(--dark)"/><rect x="44" y="228" width="8" height="22" fill="var(--dark)"/><rect x="218" y="228" width="8" height="22" fill="var(--dark)"/>' +
    '<rect x="296" y="196" width="50" height="54" rx="8" fill="var(--clay)"/><path d="M321 196c-4-40-30-56-44-60 6 26 20 44 44 60zM321 196c2-44 26-64 40-70-2 30-14 52-40 70zM321 196c-2-30 0-56 4-76 8 22 6 50-4 76z" fill="var(--sage)"/>',
    // 14 mountains and a wadi pool
    '<rect width="400" height="300" fill="var(--sand)"/><circle cx="300" cy="74" r="34" fill="var(--brass)"/>' +
    '<path d="M0 220l90-130 70 90 60-70 180 110z" fill="var(--clay)"/><path d="M0 240l130-110 80 80 70-50 120 80z" fill="var(--dark)"/>' +
    '<rect y="236" width="400" height="64" fill="var(--dark)"/><path d="M60 300c20-40 120-52 200-44s110 30 120 44z" fill="var(--sage)"/><path d="M130 274h90M240 284h60" stroke="var(--paper)" stroke-width="3" stroke-linecap="round" opacity=".6"/>',
    // 15 camp under the stars
    '<rect width="400" height="300" fill="var(--dark)"/><circle cx="312" cy="66" r="26" fill="var(--brass)"/><circle cx="324" cy="58" r="24" fill="var(--dark)"/>' +
    '<g fill="var(--paper)" opacity=".8"><circle cx="50" cy="40" r="2"/><circle cx="120" cy="80" r="1.500"/><circle cx="190" cy="34" r="2"/><circle cx="250" cy="110" r="1.500"/><circle cx="84" cy="130" r="1.500"/><circle cx="368" cy="140" r="2"/></g>' +
    '<path d="M0 240c80-40 160-30 240-6s110 10 160-8v74H0z" fill="var(--clay)"/><path d="M130 250l64-92 64 92z" fill="var(--sand)"/><path d="M194 158l22 92h-44z" fill="var(--dark)" opacity=".75"/>' +
    '<circle cx="300" cy="246" r="9" fill="var(--brass)"/>',
    // 16 a marked trail
    '<rect width="400" height="300" fill="var(--tint)"/><path d="M0 300V190l110-90 80 70 70-100 140 130v100z" fill="var(--sage)"/><path d="M260 70l34 32-26 8-22-12z" fill="var(--paper)"/>' +
    '<path d="M60 290c40-30 110-20 120-50s-60-30-40-60 100-20 118-70" fill="none" stroke="var(--brass)" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 14"/>' +
    '<rect x="256" y="42" width="4" height="34" fill="var(--dark)"/><path d="M260 42l26 9-26 9z" fill="var(--clay)"/><circle cx="60" cy="290" r="8" fill="var(--dark)"/>',
    // 17 the unfurnished room, with the same horizon as the armchair scene (2)
    '<rect width="400" height="300" fill="var(--tint)"/><rect y="214" width="400" height="86" fill="var(--dark)"/>' +
    '<rect y="207" width="400" height="7" fill="var(--sand)"/><path d="M52 0v207M0 146h52" stroke="var(--sand)" stroke-width="2" opacity=".65"/>' +
    '<rect x="88" y="68" width="20" height="29" fill="var(--sage)" opacity=".8"/><rect x="112" y="69" width="20" height="27" fill="var(--clay)" opacity=".65"/>' +
    '<rect x="290" y="180" width="20" height="11" rx="2" fill="var(--paper)"/><path d="M296 184v3m7-3v3" stroke="var(--dark)" stroke-width="1.5"/>'
  ];
  function art(n) {
    n = ((n % ARTS.length) + ARTS.length) % ARTS.length;
    return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + ARTS[n] + '</svg>';
  }

  /* ── library thumbnails ────────────────────────────────────── */
  // Tiny wireframes: l = light bar, d = dark bar, a = accent, b = image block.
  function thumb(parts, illustrated) {
    var fill = { l: '#d7d9df', d: '#8c919e', a: 'var(--ui-accent)', b: '#c3c7d1', w: '#fff' };
    return '<svg viewBox="0 0 120 72" aria-hidden="true">' + parts.map(function (q) {
      if (Object.hasOwn(SAMPLES, q[0])) return '<image href="' + SAMPLES[q[0]].src + '" x="' + q[1] + '" y="' + q[2] + '" width="' + q[3] + '" height="' + q[4] + '" preserveAspectRatio="xMidYMid slice"/>';
      if (illustrated && q[0] === 'b') return '<svg style="width:' + q[3] + 'px;height:' + q[4] + 'px" x="' + q[1] + '" y="' + q[2] + '" width="' + q[3] + '" height="' + q[4] + '" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">' + ARTS[0] + '</svg>';
      return '<rect x="' + q[1] + '" y="' + q[2] + '" width="' + q[3] + '" height="' + q[4] + '" rx="' + (q[5] == null ? 2 : q[5]) + '" fill="' + fill[q[0]] + '"/>';
    }).join('') + '</svg>';
  }

  /* ── the sections ──────────────────────────────────────────── */
  var DEFS = {};
  function def(type, d) { d.type = type; DEFS[type] = d; }

  def('header', {
    name: 'Header', pinned: 'top',
    variants: [{ id: 'bar', name: 'Logo left' }, { id: 'center', name: 'Logo centred' }, { id: 'split', name: 'Logo in the middle' }],
    cls: function (p) { return p.sticky ? ' is-sticky' : ''; },
    defaults: function () { return { logo: 'Sahab', cta: 'Book a visit', ctaTo: '#contact', showCta: true, sticky: false, auto: true, menu: null }; },
    render: function (p, c) {
      return '<div class="wrap hd">' + logo(p, c, 'a', 'href="#top"') +
        '<nav class="nav" aria-label="Sections">' + links(menu(p, c)) + '</nav>' +
        (p.showCta === false ? '<span class="hd-gap"></span>' : t('a', 'cta', p.cta, 'btn btn-s', { plain: 1, attrs: 'href="' + href(p.ctaTo || '#contact', c) + '"' })) +
        '<button class="burger" type="button" aria-label="' + W('Menu') + '" aria-expanded="false"><i></i><i></i></button></div>';
    }
  });

  function heroHeading(p, prefix, tag) {
    return t('p', prefix + 'eyebrow', p.eyebrow, 'eyebrow', { plain: 1 }) +
      t(tag, prefix + 'title', p.title, 'h1') +
      t('p', prefix + 'text', p.text, 'lede', { multi: 1 });
  }
  function heroLinks(p, c, omitNote) {
    return '<div class="row">' + t('a', 'cta', p.cta, 'btn', { plain: 1, attrs: 'href="' + href(p.ctaTo || '#contact', c) + '"' }) +
      t('a', 'cta2', p.cta2, 'btn btn-ghost', { plain: 1, attrs: 'href="' + href(p.secondaryTo || '#work', c) + '"' }) + '</div>' +
      (omitNote ? '' : t('p', 'note', p.note, 'fine', { plain: 1 }));
  }
  function isSlideshow(variant) { return ['slideshow', 'cinema', 'filmstrip', 'chapters'].includes(variant); }
  function reelNav(length, previous, next, autoplay) {
    return '<div class="reel-nav"><span class="reel-count" aria-live="polite" aria-atomic="true"><b>01</b> / ' + pad2(length - 1) + '</span>' +
      '<button type="button" data-reel-step="-1" aria-label="' + W(previous) + '"><span aria-hidden="true">←</span></button>' +
      '<button type="button" data-reel-step="1" aria-label="' + W(next) + '"><span aria-hidden="true">→</span></button>' +
      (autoplay ? '<button type="button" data-reel-play data-play-label="' + W('Play slideshow') + '" data-pause-label="' + W('Pause slideshow') + '" hidden></button>' : '') +
      '</div>';
  }
  function prepareHeroPictures(p, variant) {
    if (variant === 'kinetic') printKeys.forEach(function (key, i) {
      if (!p[key]) p[key] = samplePicture('print' + i);
    });
    if (['mosaic', 'invitation'].includes(variant) && !p.secondPic) p.secondPic = samplePicture('courtyard');
    if (variant === 'mosaic' && !p.thirdPic) p.thirdPic = samplePicture('dining');
    if (variant === 'reveal') {
      if (!p.beforePic) p.beforePic = samplePicture('unfinished');
      if (!p.afterPic) p.afterPic = samplePicture('studio');
    }
  }
  function slideSeconds(value) { return [4, 6, 9].includes(Number(value)) ? Number(value) : 6; }
  function slidePicker(slides, variant) {
    if (variant !== 'filmstrip' && variant !== 'chapters') return '';
    return '<div class="hero-picker" role="group" aria-label="' + W('Choose a slide') + '">' + each(slides, function (slide, i) {
      var title = strip(slide.title).replace(/\s+([.,!?،؛؟])/g, '$1') || W('Slide') + ' ' + (i + 1);
      return '<button type="button" data-reel-jump="' + i + '" aria-current="' + (i === 0) + '" aria-label="' + W('Slide') + ' ' + (i + 1) + ' · ' + escA(title) + '">' +
        (variant === 'filmstrip' ? '<span class="hero-thumb-image" aria-hidden="true">' + pictureContent(slide.pic, true) + '</span>' :
          '<small>' + pad2(i) + '</small><span class="hero-chapter-name">' + escA(title) + '</span>') + '</button>';
    }) + '</div>';
  }
  function heroSlideshow(p, c, variant) {
    var slides = [p].concat(p.slides || []);
    return '<div class="wrap story-reel" role="region" aria-label="' + W('Slideshow') + '" data-transition="' + (p.transition === 'fade' ? 'fade' : 'slide') + '" data-interval="' + slideSeconds(p.interval) + '"' + (p.autoplay ? ' data-autoplay' : '') + '>' +
      '<div class="reel-window"><div class="reel-track">' + each(slides, function (slide, i) {
        var key = i ? 'slides.' + (i - 1) + '.' : '';
        return '<div class="reel-slide" role="group" aria-label="' + W('Slide') + ' ' + (i + 1) + ' / ' + slides.length + '"' + (i ? ' inert' : '') + '>' +
          pic(key + 'pic', slide.pic, 'reel-photo') + '<div class="reel-copy">' + heroHeading(slide, key, i ? 'h2' : 'h1') + '</div></div>';
      }) + '</div></div><div class="reel-footer"><div class="reel-links">' + heroLinks(p, c) + '</div>' +
      slidePicker(slides, variant) + reelNav(slides.length, 'Previous slide', 'Next slide', p.autoplay) + '</div></div>';
  }
  var heroLayouts = [
    ['split', 'Side by side', [['d',10,17,42,6],['d',10,26,34,6],['l',10,39,41,3],['a',10,50,20,6],['b',64,9,46,54,5]]],
    ['product', 'Product', [['d',12,10,96,25],['volt',21,12,78,42],['d',8,57,36,6],['d',86,56,24,8,4]]],
    ['kinetic', 'Kinetic', [['d',5,9,36,8],['d',77,10,38,8],['print0',49,4,19,27],['print1',20,31,20,28],['print2',80,36,19,27]]],
    ['estate', 'Residence', [['villa',0,0,120,63],['d',36,8,48,10],['d',5,66,36,2],['d',96,65,20,4]]],
    ['campaign', 'Campaign', [['orris',0,0,120,72],['w',8,23,38,6],['w',8,32,30,6],['w',8,46,22,6,3]]],
    ['panorama', 'Panorama', [['coast-trail',0,0,120,72],['w',41,18,38,2],['w',21,26,78,10],['w',47,47,26,7,3]]],
    ['filmstrip', 'Photo filmstrip', [['d',8,6,58,5],['l',76,7,34,3],['salon',8,16,104,35],['a',8,57,19,6],['salon',56,55,15,10],['courtyard',74,55,15,10],['dining',92,55,15,10]]],
    ['chapters', 'Chapter list', [['d',8,14,29,4],['l',8,26,32,3],['l',8,35,27,3],['a',8,51,18,5],['courtyard',46,7,67,55],['w',52,41,43,4],['w',52,48,32,4]]],
    ['mosaic', 'Photo mosaic', [['d',7,19,37,5],['d',7,27,31,5],['a',7,46,20,6],['salon',50,8,37,55],['courtyard',90,8,23,26],['dining',90,37,23,26]]],
    ['invitation', 'Gallery invitation', [['courtyard',5,11,24,37],['d',38,21,45,5],['d',42,29,37,5],['a',49,45,22,5],['dining',92,25,23,36]]],
    ['reveal', 'Before & after', [['d',7,19,37,5],['d',7,27,30,5],['a',7,48,20,6],['unfinished',51,8,31,54],['studio',82,8,31,54],['w',81,8,2,54],['w',77,31,10,10,5]]],
    ['slideshow', 'Slideshow', [['b',8,9,54,43],['d',68,18,40,5],['d',68,26,30,5],['l',68,37,36,3],['a',8,57,21,5],['d',91,55,8,8,4],['d',103,55,8,8,4]]],
    ['center', 'Centred', [['d',35,10,50,5],['l',26,20,68,3],['a',50,27,20,5],['b',15,38,90,26]]],
    ['cover', 'Full picture', [['b',6,6,108,60],['d',15,31,62,7],['w',15,43,53,3],['a',15,53,20,6]]],
    ['masthead', 'Masthead', [['d',9,9,98,8],['d',9,20,77,8],['b',9,36,60,27],['l',75,36,37,3],['l',75,42,30,3],['a',75,53,21,6]]],
    ['diptych', 'Two pictures', [['d',9,20,37,6],['d',9,29,31,6],['a',9,46,19,6],['b',54,10,33,48],['l',90,24,22,39]]],
    ['cinema', 'Cover slides', [['b',6,6,108,60],['d',12,27,52,6],['w',12,37,46,3],['a',12,48,18,5],['w',87,53,8,8,4],['w',99,53,8,8,4]]],
    ['poster', 'Inset poster', [['b',6,6,108,60],['w',54,19,53,41],['d',60,26,39,5],['d',60,34,28,5],['a',60,47,20,5]]]
  ].map(function (layout) { return { id: layout[0], name: layout[1], thumb: thumb(layout[2], true) }; });

  def('hero', {
    name: 'Hero', group: 'Story', about: 'The first thing people see',
    variants: heroLayouts,
    thumb: thumb([['d', 10, 16, 44, 7], ['d', 10, 27, 34, 7], ['l', 10, 40, 40, 3], ['l', 10, 46, 30, 3], ['a', 10, 55, 20, 7, 3.5], ['b', 66, 10, 44, 52, 4]]),
    defaults: function () {
      return {
        eyebrow: 'Interior design studio · Muscat',
        title: 'Rooms that feel like <i>you</i> live there.',
        text: 'Sahab designs calm, practical homes across Oman. We plan the space, choose every finish and manage the build, so you move in without the headaches.',
        cta: 'Book a home visit', cta2: 'See our work', pic: samplePicture('salon'),
        note: 'Free first visit · Reply within a day'
      };
    },
    render: function (p, c, s) {
      if (isSlideshow(s.variant)) return heroSlideshow(p, c, s.variant);
      var image = pic('pic', p.pic, p.pic && p.pic.sample === 'orris' ? 'hero-pic is-orris' : 'hero-pic');
      if (s.variant === 'product') {
        return '<div class="product-stage' + (strip(p.title).length > 4 ? ' long-title' : '') + '">' + t('h1','title',p.title,'h1') + image +
          '</div><div class="product-info"><div>' + t('p','eyebrow',p.eyebrow,'eyebrow',{plain:1}) +
          t('p','text',p.text,'product-name',{multi:1}) + t('p','note',p.note,'fine',{plain:1}) +
          '</div>' + heroLinks(p,c,true) + '</div>';
      }
      if (s.variant === 'kinetic') {
        return '<div class="kp-stage">' + printKeys.map(function (key, i) {
          return pic(key, p[key] || samplePicture('print' + i), 'kp-print kp-' + i);
        }).join('') + '<div class="kp-head">' + t('h1','title',p.title,'h1') +
          t('p','text',p.text,'kp-line',{multi:1}) + '</div><div class="kp-base"><div>' +
          t('p','eyebrow',p.eyebrow,'kp-label',{plain:1}) + t('p','note',p.note,'kp-label',{plain:1}) +
          '</div>' + heroLinks(p,c,true) + '</div></div>';
      }
      if (s.variant === 'estate') return '<div class="estate-view">' + image + '<div class="estate-title">' +
        t('p', 'eyebrow', p.eyebrow, 'eyebrow', { plain: 1 }) + t('h1', 'title', p.title, 'h1') +
        '</div></div><div class="estate-caption"><div>' + t('p', 'text', p.text, 'lede', { multi: 1 }) +
        t('p', 'note', p.note, 'fine', { plain: 1 }) + '</div>' + heroLinks(p, c, true) + '</div>';
      if (s.variant === 'reveal') image = '<div class="hero-compare">' + comparePictures(p, true) +
        '<div class="compare-labels">' + t('span', 'left', p.left == null ? W('Before') : p.left, '', { plain: 1 }) +
        t('span', 'right', p.right == null ? W('After') : p.right, '', { plain: 1 }) + '</div></div>';
      if (s.variant === 'mosaic') image = '<div class="hero-mosaic">' + image + pic('secondPic', p.secondPic, 'hero-detail') + pic('thirdPic', p.thirdPic, 'hero-detail') + '</div>';
      if (s.variant === 'invitation') image += pic('secondPic', p.secondPic, 'hero-second');
      if (s.variant === 'diptych') image = '<div class="hero-pair">' + image + pic('secondPic', p.secondPic, 'hero-second') + '</div>';
      if (s.variant === 'masthead') return '<div class="wrap masthead">' +
        t('p', 'eyebrow', p.eyebrow, 'eyebrow', { plain: 1 }) + t('h1', 'title', p.title, 'h1') +
        '<div class="masthead-body">' + image + '<div>' + t('p', 'text', p.text, 'lede', { multi: 1 }) + heroLinks(p, c) + '</div></div></div>';
      return '<div class="wrap hero-in"><div class="hero-copy">' + heroHeading(p, '', 'h1') + heroLinks(p, c) + '</div>' + image + '</div>';
    }
  });

  def('title', {
    name: 'Page title', group: 'Story', about: 'A heading that opens an inner page',
    variants: [{ id: 'left', name: 'Left' }, { id: 'center', name: 'Centred' }],
    thumb: thumb([['l', 10, 20, 22, 3], ['d', 10, 28, 76, 8], ['d', 10, 40, 54, 8], ['l', 10, 54, 62, 3]]),
    defaults: function () { return { eyebrow: 'Sahab Interiors', title: 'Name this page', text: 'One or two lines that say what people will find here.' }; },
    render: function (p) { return '<div class="wrap">' + t('p', 'eyebrow', p.eyebrow, 'eyebrow', { plain: 1 }) + t('h1', 'title', p.title, 'h1') + t('p', 'text', p.text, 'lede', { multi: 1 }) + '</div>'; }
  });

  def('about', {
    name: 'About', group: 'Story', nav: 'About', anchor: 'about', about: 'Your story beside a picture',
    variants: [{ id: 'right', name: 'Picture right' }, { id: 'left', name: 'Picture left' }, { id: 'plain', name: 'Words only' }],
    thumb: thumb([['b', 10, 10, 44, 52, 4], ['l', 64, 14, 18, 3], ['d', 64, 22, 44, 6], ['d', 64, 31, 32, 6], ['l', 64, 43, 46, 3], ['l', 64, 49, 46, 3], ['l', 64, 55, 30, 3]]),
    defaults: function () {
      return {
        eyebrow: 'The studio', title: 'A small team that stays with your project from first sketch to last cushion.',
        text: 'We started Sahab in 2014 after years of fixing other people’s half-finished villas. Every project still gets one lead designer, one site manager and one clear price.',
        text2: 'We work with joiners, stone yards and upholsterers we have known for a decade, most of them within an hour of Muscat.',
        name: 'Maha Al Lawati', role: 'Founder and lead designer', pic: { art: 1 }
      };
    },
    render: function (p) {
      return '<div class="wrap about-in"><div class="about-copy">' +
        t('p', 'eyebrow', p.eyebrow, 'eyebrow', { plain: 1 }) + t('h2', 'title', p.title, 'h2') +
        '<div class="about-text">' + t('p', 'text', p.text, '', { multi: 1 }) + t('p', 'text2', p.text2, '', { multi: 1 }) + '</div>' +
        '<p class="sign">' + t('b', 'name', p.name, '', { plain: 1 }) + t('span', 'role', p.role, '', { plain: 1 }) + '</p></div>' +
        pic('pic', p.pic, 'about-pic') + '</div>';
    }
  });

  def('services', {
    name: 'Services', group: 'Story', nav: 'Services', anchor: 'services', about: 'What you offer, as cards or a list',
    variants: [{ id: 'cards', name: 'Cards' }, { id: 'rows', name: 'Numbered list' }, { id: 'aside', name: 'Title beside' }],
    thumb: thumb([['l', 10, 10, 16, 3], ['d', 10, 17, 50, 6], ['w', 10, 32, 30, 30, 3], ['w', 45, 32, 30, 30, 3], ['w', 80, 32, 30, 30, 3], ['a', 14, 37, 8, 3], ['a', 49, 37, 8, 3], ['a', 84, 37, 8, 3], ['l', 14, 45, 20, 3], ['l', 49, 45, 20, 3], ['l', 84, 45, 20, 3], ['l', 14, 51, 14, 3], ['l', 49, 51, 14, 3], ['l', 84, 51, 14, 3]]),
    min: 2, max: 8,
    item: function (i) { return { title: 'Another service', text: 'Say what is included and who it suits, in a sentence or two.' }; },
    defaults: function () {
      return {
        eyebrow: 'What we do', title: 'Three ways to work with us', text: 'Take the whole journey or only the part you need.',
        items: [
          { title: 'Full home design', text: 'Layouts, lighting, joinery and every finish for a new build or a full renovation, drawn and priced before work starts.' },
          { title: 'One room, done well', text: 'A majlis, kitchen or bedroom redesigned in four to six weeks, including furniture ordering and styling.' },
          { title: 'Build supervision', text: 'Weekly site visits and a written report, so the contractor builds what was drawn and you know where the money goes.' }
        ]
      };
    },
    render: function (p) {
      return '<div class="wrap svc-in">' + head(p) + '<ul class="svc" data-stack="items">' + each(p.items, function (it, i) {
        return '<li data-i="' + i + '"><span class="num">' + pad2(i) + '</span>' + t('h3', 'items.' + i + '.title', it.title, 'h3') + t('p', 'items.' + i + '.text', it.text, '', { multi: 1 }) + '</li>';
      }) + '</ul></div>';
    }
  });

  def('steps', {
    name: 'How it works', group: 'Story', about: 'Your process, step by step',
    variants: [{ id: 'line', name: 'In a row' }, { id: 'stack', name: 'Stacked' }],
    thumb: thumb([['d', 10, 12, 46, 6], ['a', 10, 30, 8, 8, 4], ['a', 46, 30, 8, 8, 4], ['a', 82, 30, 8, 8, 4], ['l', 20, 33, 24, 2], ['l', 56, 33, 24, 2], ['d', 10, 44, 22, 4], ['d', 46, 44, 22, 4], ['d', 82, 44, 22, 4], ['l', 10, 52, 28, 3], ['l', 46, 52, 28, 3], ['l', 82, 52, 28, 3], ['l', 10, 58, 18, 3], ['l', 46, 58, 18, 3], ['l', 82, 58, 18, 3]]),
    min: 2, max: 6,
    item: function () { return { title: 'Next step', text: 'Explain what happens here and how long it takes.' }; },
    defaults: function () {
      return {
        eyebrow: 'How it works', title: 'From first visit to moving in',
        items: [
          { title: 'Home visit', text: 'We measure, photograph and listen. You get a written brief within three days.' },
          { title: 'Design and price', text: 'Plans, 3D views and samples, with a fixed fee and an itemised budget.' },
          { title: 'Build', text: 'Our site manager runs the trades and sends you a short report every Thursday.' },
          { title: 'Handover', text: 'Furniture placed, curtains hung, snag list closed. Then the keys are yours.' }
        ]
      };
    },
    render: function (p) {
      return '<div class="wrap">' + head(p, { noText: 1 }) + '<ol class="steps" data-stack="items">' + each(p.items, function (it, i) {
        return '<li data-i="' + i + '"><span class="dot">' + (i + 1) + '</span>' + t('h3', 'items.' + i + '.title', it.title, 'h3') + t('p', 'items.' + i + '.text', it.text, '', { multi: 1 }) + '</li>';
      }) + '</ol></div>';
    }
  });

  def('stats', {
    name: 'Numbers', group: 'Proof', about: 'A few figures people remember',
    variants: [{ id: 'row', name: 'In a row' }, { id: 'boxes', name: 'Boxes' }],
    thumb: thumb([['d', 12, 24, 20, 10], ['d', 50, 24, 20, 10], ['d', 88, 24, 20, 10], ['l', 12, 40, 24, 3], ['l', 50, 40, 24, 3], ['l', 88, 40, 20, 3]]),
    min: 2, max: 5,
    item: function () { return { num: '24', label: 'Describe this number' }; },
    defaults: function () {
      return { items: [{ num: '140+', label: 'Homes finished since 2014' }, { num: '11', label: 'People in the studio' }, { num: '4.9', label: 'Average client rating' }, { num: '6 wks', label: 'Typical single-room project' }] };
    },
    render: function (p) {
      return '<div class="wrap"><ul class="stats" data-stack="items">' + each(p.items, function (it, i) {
        return '<li data-i="' + i + '">' + t('b', 'items.' + i + '.num', it.num, 'stat-n', { plain: 1 }) + t('span', 'items.' + i + '.label', it.label, '', { plain: 1 }) + '</li>';
      }) + '</ul></div>';
    }
  });

  def('gallery', {
    name: 'Gallery', group: 'Proof', nav: 'Work', anchor: 'work', about: 'Projects, products or photos',
    variants: [{ id: 'grid', name: 'Even grid' }, { id: 'mosaic', name: 'Mosaic' }, { id: 'strip', name: 'Sliding strip' }],
    thumb: thumb([['d', 10, 10, 40, 6], ['b', 10, 24, 31, 38, 3], ['b', 45, 24, 31, 38, 3], ['b', 80, 24, 30, 38, 3]]),
    min: 2, max: 9,
    item: function (i) { return { pic: { art: (i * 3 + 2) % 8 }, title: 'Project name', meta: 'Place · Year' }; },
    defaults: function () {
      return {
        eyebrow: 'Recent work', title: 'Homes we handed over this year', text: null,
        items: [
          { pic: { art: 2 }, title: 'Courtyard villa', meta: 'Al Mouj · 2026' },
          { pic: { art: 7 }, title: 'Family dining room', meta: 'Qurum · 2026' },
          { pic: { art: 3 }, title: 'Sea-view apartment', meta: 'Shatti · 2025' },
          { pic: { art: 6 }, title: 'Library wall', meta: 'Madinat Qaboos · 2025' },
          { pic: { art: 5 }, title: 'Mountain guest house', meta: 'Jabal Akhdar · 2025' },
          { pic: { art: 4 }, title: 'Majlis in three colours', meta: 'Nizwa · 2024' }
        ]
      };
    },
    render: function (p) {
      return '<div class="wrap">' + head(p) + '</div><div class="wrap gal-wrap"><ul class="gal" data-stack="items">' + each(p.items, function (it, i) {
        return '<li data-i="' + i + '">' + pic('items.' + i + '.pic', it.pic) + '<div class="cap">' + t('b', 'items.' + i + '.title', it.title, '', { plain: 1 }) + t('span', 'items.' + i + '.meta', it.meta, '', { plain: 1 }) + '</div></li>';
      }) + '</ul></div>';
    }
  });

  def('prices', {
    name: 'Prices', group: 'Sell', nav: 'Prices', anchor: 'prices', about: 'Packages or a simple price list',
    variants: [{ id: 'cards', name: 'Packages' }, { id: 'list', name: 'Price list' }],
    thumb: thumb([['d', 34, 8, 52, 6], ['w', 10, 22, 30, 42, 3], ['d', 45, 22, 30, 42, 3], ['w', 80, 22, 30, 42, 3], ['l', 14, 28, 14, 3], ['w', 49, 28, 14, 3], ['l', 84, 28, 14, 3], ['d', 14, 35, 18, 6], ['w', 49, 35, 18, 6], ['d', 84, 35, 18, 6], ['l', 14, 46, 20, 2], ['l', 14, 51, 16, 2], ['l', 84, 46, 20, 2], ['l', 84, 51, 16, 2], ['a', 49, 54, 22, 6, 3]]),
    min: 1, max: 6,
    item: function () { return { name: 'New package', price: 'OMR 000', per: 'per project', text: 'Who this is for, in one line.', points: 'First thing included<br>Second thing included<br>Third thing included', cta: 'Ask about this' }; },
    defaults: function () {
      return {
        eyebrow: 'Prices', title: 'Clear fees, agreed before we start', text: 'All prices in Omani rial. Furniture and building work are quoted separately.',
        items: [
          { name: 'Consultation', price: 'OMR 45', per: 'two hours at your home', text: 'For a second opinion or a quick fix.', points: 'Walk-through with a designer<br>Written notes and a shopping list<br>Fee refunded if you book a project', cta: 'Book a visit' },
          { key: true, name: 'Single room', price: 'OMR 480', per: 'per room', text: 'Our most booked package.', points: 'Layout and lighting plan<br>Two 3D views and a sample box<br>Furniture ordering and styling day', cta: 'Start a room' },
          { name: 'Whole home', price: 'OMR 9', per: 'per square metre', text: 'New builds and full renovations.', points: 'Complete drawing set for your contractor<br>Kitchen, bathroom and joinery design<br>Weekly site visits until handover', cta: 'Plan a home' }
        ]
      };
    },
    render: function (p) {
      return '<div class="wrap">' + head(p) + '<ul class="plans" data-stack="items">' + each(p.items, function (it, i) {
        var k = 'items.' + i + '.';
        return '<li data-i="' + i + '"' + (it.key ? ' class="is-key"' : '') + '><div class="plan-top">' + t('h3', k + 'name', it.name, 'h3', { plain: 1 }) + t('p', k + 'text', it.text, 'plan-for') + '</div>' +
          '<p class="price">' + t('b', k + 'price', it.price, '', { plain: 1 }) + t('span', k + 'per', it.per, '', { plain: 1 }) + '</p>' +
          t('p', k + 'points', it.points, 'points', { multi: 1 }) + t('a', k + 'cta', it.cta, 'btn btn-line', { plain: 1, attrs: 'href="#contact"' }) + '</li>';
      }) + '</ul></div>';
    }
  });

  var quoteMark = '<svg class="qm" viewBox="0 0 32 24" aria-hidden="true"><path d="M0 24V13C0 5 4 1 12 0v5c-4 1-6 3-6 7h6v12zm18 0V13c0-8 4-12 12-13v5c-4 1-6 3-6 7h6v12z"/></svg>';
  function samplePicture(key) { return SAMPLES[key].y == null ? { sample: key } : { sample: key, y: SAMPLES[key].y }; }
  function quotePortrait(i) { return samplePicture(PORTRAITS[i % PORTRAITS.length]); }
  function prepareQuotes(p) {
    if (!p.backdrop) p.backdrop = { sample: 'studio' };
    (p.items || []).forEach(function (item, i) { if (!item.portrait) item.portrait = quotePortrait(i); });
    return p;
  }
  function quoteItem(it, i, variant) {
    var key = 'items.' + i + '.';
    var quote = t('blockquote', key + 'quote', it.quote, '', { multi: 1 });
    var byline = '<p class="who">' + t('b', key + 'name', it.name, '', { plain: 1 }) + t('span', key + 'role', it.role, '', { plain: 1 }) + '</p>';
    if (variant === 'cards' || variant === 'big') return quoteMark + quote + byline;
    var portrait = pic(key + 'portrait', it.portrait || quotePortrait(i), 'quote-portrait');
    return portrait + '<div class="quote-body">' + quoteMark + quote + byline + '</div>';
  }
  def('quotes', {
    name: 'Testimonials', group: 'Proof', about: 'Customer quotes, portraits and stories',
    variants: [
      { id: 'cards', name: 'Cards', thumb: thumb([['w',5,10,35,51],['a',9,15,6,5],['l',9,27,26,4],['l',9,35,21,3],['w',44,10,35,51],['a',48,15,6,5],['l',48,27,25,4],['w',83,10,31,51],['l',87,28,21,4]]) },
      { id: 'big', name: 'Large quotes', thumb: thumb([['a',10,11,7,6],['d',24,12,80,5],['l',24,24,65,4],['l',24,34,25,3],['a',10,45,7,6],['d',24,45,71,5],['l',24,56,49,3]]) },
      { id: 'portrait-slider', name: 'Portrait carousel', thumb: thumb([['maker',6,6,42,58],['a',57,13,7,5],['d',58,24,54,5],['d',58,32,45,5],['l',58,45,29,3],['a',96,57,6,6,3],['a',105,57,6,6,3]]) },
      { id: 'portraits', name: 'Portrait cards', thumb: thumb([['maker',5,8,33,30],['terrace',43,8,33,30],['reader',81,8,33,30],['d',5,44,27,4],['l',5,54,32,3],['d',43,44,27,4],['l',43,54,32,3],['d',81,44,27,4],['l',81,54,32,3]]) },
      { id: 'spotlight', name: 'Featured quote', thumb: thumb([['maker',6,6,36,35],['d',49,9,59,5],['d',49,18,51,5],['l',49,31,30,3],['terrace',8,48,14,16],['l',26,49,24,4],['reader',65,48,14,16],['l',83,49,26,4]]) },
      { id: 'journal', name: 'Client journal', thumb: thumb([['d',6,11,32,5],['d',6,20,28,5],['maker',48,5,16,16],['l',70,8,41,4],['terrace',48,27,16,16],['l',70,30,37,4],['reader',48,49,16,16],['l',70,52,39,4]]) },
      { id: 'guestbook', name: 'Guestbook', thumb: thumb([['studio',3,4,114,41],['w',11,23,54,5],['w',9,39,30,28],['w',45,39,30,28],['w',81,39,30,28],['l',12,47,23,3],['l',48,47,23,3],['l',84,47,23,3]]) }
    ],
    thumb: thumb([['a', 10, 12, 8, 8, 2], ['d', 10, 26, 100, 6], ['d', 10, 36, 74, 6], ['b', 10, 52, 10, 10, 5], ['l', 24, 53, 30, 3], ['l', 24, 59, 20, 3]]),
    min: 1, max: 6,
    item: function (i, site) {
      var ar = site && site.theme.dir === 'rtl';
      return { quote: ar ? 'اكتب هنا كلمات العميل.' : 'Write what the client said, in their own words.', name: ar ? 'اسم العميل' : 'Client name', role: ar ? 'المشروع · المكان' : 'Project · Place', portrait: quotePortrait(i) };
    },
    defaults: function () {
      return prepareQuotes({
        eyebrow: 'Clients', title: 'Said by the people who live there',
        items: [
          { quote: 'We used to move the chairs every time everyone came over. Now Sunday lunch fits around one table.', name: 'Ama Mensah', role: 'Family living room · Accra, Ghana' },
          { quote: 'They finished two days early and the final bill matched the quote to the baisa. I did not think that was possible in construction.', name: 'Khalid Al Balushi', role: 'Villa renovation · Muscat, Oman' },
          { quote: 'We spread the drawings across our kitchen table in Singapore. Our contractor knew exactly where the new shelves had to go.', name: 'Daniel Tan', role: 'Remote design · Singapore' },
          { quote: 'The new plan kept my grandmother’s cabinet. It’s the first thing people notice when they walk in.', name: 'Marina Costa', role: 'Apartment refresh · São Paulo, Brazil' }
        ]
      });
    },
    render: function (p, c, s) {
      var variant = s.variant, heading = head(p, { noText: 1 }), items = p.items || [];
      var sliding = variant === 'portrait-slider' && items.length > 1;
      var list = '<ul class="' + (sliding ? 'reel-track ' : '') + (variant === 'cards' || variant === 'big' ? 'quotes' : 'quote-stories') + '" data-stack="items">' +
        each(items, function (it, i) {
          return '<li data-i="' + i + '"' + (sliding ? ' class="reel-slide"' + (i ? ' inert' : '') : '') + '>' + quoteItem(it, i, variant) + '</li>';
        }) + '</ul>';
      if (sliding) list = '<div class="testimonial-reel" role="region" aria-label="' + W('Testimonials') + '"><div class="reel-window">' + list + '</div>' +
        reelNav(items.length, 'Previous testimonial', 'Next testimonial', false) + '</div>';
      if (variant === 'guestbook') heading = '<div class="guestbook-cover">' + pic('backdrop', p.backdrop || { sample: 'studio' }, 'guestbook-photo') + heading + '</div>';
      return '<div class="wrap testimonial-in">' + heading + list + '</div>';
    }
  });

  def('faq', {
    name: 'Questions', group: 'Proof', about: 'Answers to what people ask most',
    variants: [{ id: 'list', name: 'Centred list' }, { id: 'aside', name: 'Title beside' }],
    thumb: thumb([['d', 34, 8, 52, 6], ['w', 14, 22, 92, 11, 3], ['w', 14, 36, 92, 11, 3], ['w', 14, 50, 92, 11, 3], ['d', 19, 26, 44, 3], ['d', 19, 40, 54, 3], ['d', 19, 54, 38, 3], ['a', 96, 25, 5, 5, 2.5], ['a', 96, 39, 5, 5, 2.5], ['a', 96, 53, 5, 5, 2.5]]),
    min: 1, max: 10,
    item: function () { return { q: 'Write a question here', a: 'Answer it plainly, the way you would on the phone.' }; },
    defaults: function () {
      return {
        eyebrow: 'Good to know', title: 'Questions we hear every week', text: null,
        items: [
          { q: 'Do you work outside Muscat?', a: 'Yes. We take projects across Oman. Outside Muscat we add travel time to the fee and group site visits to keep it low.' },
          { q: 'Can I use my own contractor?', a: 'Of course. We hand over a full drawing set and can supervise their work, or step back after design if you prefer.' },
          { q: 'How long does a whole home take?', a: 'Design takes eight to twelve weeks. The build depends on size, but most villas are finished within seven months.' },
          { q: 'What does the first visit cost?', a: 'The first visit is free. If you want written advice on the day, book the two-hour consultation instead.' }
        ]
      };
    },
    render: function (p) {
      return '<div class="wrap faq-in">' + head(p) + '<div class="faq" data-stack="items">' + each(p.items, function (it, i) {
        var k = 'items.' + i + '.';
        return '<details data-i="' + i + '"' + (i === 0 ? ' open' : '') + '><summary>' + t('span', k + 'q', it.q, '', { plain: 1 }) + '<i aria-hidden="true"></i></summary>' + t('p', k + 'a', it.a, '', { multi: 1 }) + '</details>';
      }) + '</div></div>';
    }
  });

  def('cta', {
    name: 'Call to action', group: 'Sell', about: 'One clear next step',
    variants: [{ id: 'center', name: 'Centred' }, { id: 'split', name: 'Button beside' }],
    thumb: thumb([['d', 26, 18, 68, 7], ['l', 36, 31, 48, 3], ['a', 44, 42, 32, 10, 5]]),
    defaults: function () { return { title: 'Thinking about a room, or the whole house?', text: 'Tell us what you have in mind. The first visit is free and you are under no obligation.', cta: 'Book a home visit' }; },
    render: function (p) {
      return '<div class="wrap cta-in"><div>' + t('h2', 'title', p.title, 'h2') + t('p', 'text', p.text, 'lede', { multi: 1 }) + '</div>' +
        t('a', 'cta', p.cta, 'btn', { plain: 1, attrs: 'href="#contact"' }) + '</div>';
    }
  });

  function contactPhoto(s, key) {
    var value = s.props[key];
    if (value && value.sample !== 'layout') return value;
    var interior = key === 'detailPhoto' || s.variant === 'banner' || s.variant === 'postcard';
    return { sample: interior ? 'studio' : 'courtyard' };
  }
  function contactReach(p) {
    function row(label, key, multi, target) {
      var value = t('span', key, p[key], '', multi ? { multi: 1 } : { plain: 1 });
      return '<div><dt>' + W(label) + '</dt><dd>' + (target ? '<a href="' + escA(target) + '">' + value + '</a>' : value) + '</dd></div>';
    }
    var phone = strip(p.phone).replace(/[() .-]/g, ''), email = strip(p.email);
    return '<dl class="reach">' + row('Call', 'phone', false, /^\+?[0-9]+$/.test(phone) && 'tel:' + phone) +
      row('Write', 'email', false, /^[^\s@<>]+@[^\s@<>]+$/.test(email) && 'mailto:' + email) +
      row('Visit', 'address', true) + row('Hours', 'hours', true) + '</dl>';
  }
  function contactForm(p) {
    return '<form class="form" novalidate><label>' + W('Your name') + '<input type="text" name="n" autocomplete="name"></label><label>' + W('Mobile') + '<input type="tel" name="m" autocomplete="tel"></label>' +
        '<label>' + W('What are you planning?') + '<textarea name="t" rows="4"></textarea></label><button class="btn" type="submit">' + t('span', 'send', p.send, '', { plain: 1 }) + '</button><p class="form-note" aria-live="polite"></p></form>';
  }
  function contactMap(p) {
    return '<div class="map"><svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="320" fill="var(--tint)"/>' +
        '<path d="M0 236c70-26 120 10 190-14s120-52 210-30v128H0z" fill="var(--sage)" opacity=".55"/>' +
        '<path d="M-10 96h420M-10 178h250M150-10v340M286-10v200M60 60l300 210M240 178l170 70" stroke="var(--paper)" stroke-width="12" fill="none"/>' +
        '<path d="M-10 96h420M150-10v340" stroke="var(--sand)" stroke-width="2" stroke-dasharray="2 9" fill="none"/>' +
        '<rect x="170" y="112" width="52" height="34" rx="3" fill="var(--sand)"/><rect x="92" y="194" width="42" height="52" rx="3" fill="var(--sand)"/><rect x="304" y="26" width="64" height="48" rx="3" fill="var(--sand)"/><rect x="34" y="114" width="80" height="44" rx="3" fill="var(--sand)"/><rect x="170" y="196" width="48" height="30" rx="3" fill="var(--sand)"/>' +
        '<path d="M240 150s-30-32-30-53a30 30 0 0 1 60 0c0 21-30 53-30 53z" fill="var(--accent)"/><circle cx="240" cy="97" r="10" fill="var(--paper)"/></svg>' +
        t('span', 'place', p.place, 'pin', { plain: 1 }) + '</div>';
  }
  var formThumb = thumb([['d', 10, 12, 36, 6], ['l', 10, 24, 40, 3], ['l', 10, 30, 30, 3], ['d', 10, 42, 26, 3], ['d', 10, 49, 32, 3], ['d', 10, 56, 22, 3], ['w', 62, 10, 48, 52, 3], ['l', 67, 16, 38, 8, 2], ['l', 67, 28, 38, 8, 2], ['l', 67, 40, 38, 8, 2], ['a', 67, 52, 20, 6, 3]]);
  def('contact', {
    name: 'Contact', group: 'Sell', nav: 'Contact', anchor: 'contact', about: 'Enquiry forms, studio visits and contact details',
    variants: [
      { id: 'form', name: 'Classic form', thumb: formThumb },
      { id: 'map', name: 'Classic map', thumb: thumb([['d',9,14,41,6],['l',9,27,33,3],['l',9,36,38,3],['b',62,10,49,51],['w',83,10,4,51],['w',62,38,49,4],['a',86,25,7,7,4]]) },
      { id: 'enquiry', name: 'Studio enquiry', thumb: thumb([['courtyard',5,5,48,62],['d',60,10,48,6],['l',60,24,44,3],['w',60,32,52,12],['w',60,47,52,10],['a',60,60,22,4]]) },
      { id: 'banner', name: 'Photo banner', thumb: thumb([['studio',4,4,112,41],['w',11,29,49,6],['d',8,52,31,3],['l',8,60,38,3],['l',62,51,49,5],['a',62,61,21,4]]) },
      { id: 'postcard', name: 'Postcard', thumb: thumb([['studio',3,3,114,66],['w',10,12,54,48,1],['d',16,19,38,6],['l',16,33,30,3],['l',16,42,34,3],['l',16,50,26,3]]) },
      { id: 'visit', name: 'Visit guide', thumb: thumb([['d',7,8,49,6],['l',72,8,37,3],['l',72,15,34,3],['courtyard',7,26,67,39],['b',77,26,36,39],['w',89,26,4,39],['w',77,45,36,4],['a',93,36,6,6,3]]) },
      { id: 'spread', name: 'Photo spread', thumb: thumb([['d',6,9,43,6],['l',6,23,35,3],['l',6,37,39,3],['l',6,46,31,3],['courtyard',55,5,61,45],['studio',49,38,39,29]]) }
    ],
    thumb: formThumb,
    defaults: function () {
      return {
        eyebrow: 'Contact', title: 'Come and see the studio', text: 'Samples, drawings and good coffee, a few minutes from Qurum beach.',
        phone: '+968 2400 0000', email: 'hello@sahab.example', address: 'Way 2238, Qurum Heights<br>Muscat, Oman', hours: 'Sunday to Thursday, 9 to 6<br>Saturday by appointment',
        send: 'Send message', place: 'Sahab studio',
        photo: { sample: 'layout' }, detailPhoto: { sample: 'studio' }
      };
    },
    render: function (p, c, s) {
      var heading = head(p), details = contactReach(p), photo = pic('photo', contactPhoto(s, 'photo'), 'contact-photo');
      var caption = t('p', 'place', p.place, 'contact-caption', { plain: 1 });
      var content;
      switch (s.variant) {
        case 'enquiry':
          content = '<div class="contact-enquiry"><div class="contact-plate">' + photo + caption + '</div><div class="contact-desk">' + heading + contactForm(p) + '</div></div>' + details;
          break;
        case 'banner':
          content = '<div class="contact-banner">' + photo + heading + '</div><div class="contact-below">' + details + contactForm(p) + '</div>';
          break;
        case 'postcard':
          content = '<div class="contact-postcard">' + photo + '<div class="contact-card">' + heading + details + '</div></div>';
          break;
        case 'visit':
          content = '<div class="contact-visit">' + heading + details + '</div><div class="contact-atlas">' + photo + contactMap(p) + '</div>';
          break;
        case 'spread':
          content = '<div class="contact-spread"><div>' + heading + details + '</div><div class="contact-album">' + photo + pic('detailPhoto', contactPhoto(s, 'detailPhoto'), 'contact-inset') + caption + '</div></div>';
          break;
        default:
          return '<div class="wrap contact-in"><div class="contact-copy">' + heading + details + '</div>' + (s.variant === 'map' ? contactMap(p) : contactForm(p)) + '</div>';
      }
      return '<div class="wrap contact-feature">' + content + '</div>';
    }
  });

  var FOOTER_KITS = {
    sahab: { photos: ['swatches', 'studio', 'dining'], title: 'Let’s talk about your space.', cta: 'Book a studio visit' },
    tannour: { photos: ['fire-kitchen', 'dining', 'courtyard'], title: 'There’s a seat by the fire.', cta: 'Reserve a table' },
    calma: { photos: ['waiting-room', 'clinic', 'atelier'], title: 'Come in for a check-up.', cta: 'Book an appointment' },
    wadi: { photos: ['coast-trail', 'mountain', 'courtyard'], title: 'Where shall we walk next?', cta: 'Plan a trip' },
    'sahab-ar': { photos: ['swatches', 'studio', 'dining'], title: 'لنتحدث عن مساحتك.', cta: 'احجز زيارة للاستوديو' }
  };
  function footerKit(tpl) { return Object.hasOwn(FOOTER_KITS, tpl) ? FOOTER_KITS[tpl] : FOOTER_KITS.sahab; }
  function footerPhoto(p, key, tpl) {
    var index = ['photo', 'secondPhoto', 'thirdPhoto'].indexOf(key);
    return p[key] || samplePicture(footerKit(tpl).photos[index]);
  }
  function footerContacts(reach) {
    var entities = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };
    var text = String(reach || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '')
      .replace(/&(?:amp|lt|gt|quot|#39);/g, function (v) { return entities[v]; });
    var matches = /[\w.+%-]+@[\w.-]+\.[\w-]+|\+?[0-9٠-٩۰-۹](?:[\s().-]*[0-9٠-٩۰-۹]){6,14}/g;
    var at = 0, body = '', phone = '', email = '';
    for (var item of text.matchAll(matches)) {
      var label = item[0], to;
      if (label.includes('@')) {
        to = 'mailto:' + label;
        if (!email) email = to;
      } else {
        // Both Arabic digit ranges start on a multiple of 16.
        var number = label.replace(/[٠-٩۰-۹]/g, function (digit) { return digit.charCodeAt(0) % 16; });
        to = 'tel:' + number.replace(/[^+\d]/g, '');
        if (!phone) phone = to;
      }
      body += escT(text.slice(at, item.index)) + '<a href="' + escA(to) + '"><bdi dir="ltr">' + escT(label) + '</bdi></a>';
      at = item.index + label.length;
    }
    return { html: body + escT(text.slice(at)), destination: email || phone };
  }
  function footerDestination(p, c, contacts) {
    if (p.ctaTo) return p.ctaTo;
    if (Object.values(c.ids).includes('contact') || Object.values(c.far || {}).some(function (target) { return target[1] === 'contact'; })) return '#contact';
    return (contacts || footerContacts(p.reach)).destination;
  }
  var footerLayouts = [
    ['bar', 'Three columns', [['d',9,17,32,6],['l',9,28,31,3],['d',56,19,13,3],['l',56,27,11,3],['l',56,35,14,3],['a',87,17,8,8],['a',98,17,8,8],['l',83,36,25,3]]],
    ['calling-card', 'Contact card', [['swatches',8,12,30,32],['d',46,16,37,5],['l',46,27,51,3],['a',46,35,35,3],['l',8,53,103,2],['l',8,59,36,3]]],
    ['directory', 'Site directory', [['swatches',7,9,27,33],['d',8,47,26,4],['a',42,12,16,3],['l',42,21,17,3],['l',42,29,13,3],['a',68,12,16,3],['l',68,21,15,3],['a',93,12,16,3],['l',93,21,15,3]]],
    ['booking', 'Booking invitation', [['d',8,14,43,6],['d',8,24,35,6],['a',8,39,22,7],['swatches',62,7,50,42],['l',8,55,104,2],['d',8,62,19,3]]],
    ['gallery', 'Gallery strip', [['swatches',8,9,48,30],['studio',59,9,27,30],['dining',89,9,23,30],['d',8,47,31,6],['l',8,58,46,3],['a',75,49,32,3]]],
    ['signature', 'Oversized wordmark', [['l',8,10,39,3],['l',8,16,25,3],['swatches',91,7,18,20],['d',8,34,97,13],['l',8,55,105,2],['a',80,61,23,3]]],
    ['center', 'Centred', [['d',40,12,40,5],['l',27,23,66,3],['a',34,35,11,3],['a',53,35,11,3],['a',72,35,11,3],['l',37,52,46,3]]],
    ['line', 'One line', [['d',8,32,24,7],['l',43,34,11,3],['l',59,34,11,3],['a',84,31,8,8],['l',97,34,16,3]]]
  ].map(function (v) { return { id: v[0], name: v[1], thumb: thumb(v[2]) }; });

  def('footer', {
    name: 'Footer', pinned: 'bottom', variants: footerLayouts,
    defaults: function () {
      return { logo: 'Sahab', line: 'Interior design and build supervision, Muscat.', small: '© 2026 Sahab Interiors LLC · CR 1234567', reach: '+968 2400 0000 · hello@sahab.example',
        showNav: true, auto: true, menu: null, social: [{ k: 'instagram', u: 'https://instagram.com/' }, { k: 'whatsapp', u: 'https://wa.me/96800000000' }] };
    },
    render: function (p, c, s) {
      var variant = s.variant, kit = footerKit(c.tpl);
      var brand = logo(p, c, 'span', ''), line = t('p', 'line', p.line, 'ft-line'), small = t('p', 'small', p.small, 'fine', { plain: 1 });
      var network = social(p, variant === 'directory'), menuLinks = p.showNav === false ? '' : links(menu(p, c));
      var nav = menuLinks ? '<nav class="ft-nav" aria-label="' + W('Footer') + '">' + menuLinks + '</nav>' : '';
      if (!['calling-card', 'directory', 'booking', 'gallery', 'signature'].includes(variant)) {
        return '<div class="wrap ft"><div class="ft-a">' + brand + line + '</div>' + nav +
          '<div class="ft-b">' + network + t('p', 'reach', p.reach, '', { plain: 1 }) + small + '</div></div>';
      }
      var photo = function (key) { return pic(key, footerPhoto(p, key, c.tpl), 'ft-photo'); };
      var main = photo('photo'), contacts = footerContacts(p.reach);
      var reach = t('p', 'reach', contacts.html, 'ft-reach', { plain: 1 });
      var identity = '<div class="ft-identity">' + brand + line + '</div>';
      var end = '<div class="ft-end">' + small + network + '</div>', body;
      if (variant === 'calling-card') {
        body = '<div class="ft-contact-card">' + main + '<div>' + identity + reach + '</div>' + network + '</div><div class="ft-end">' + nav + small + '</div>';
      } else if (variant === 'directory') {
        var group = function (key, fallback, content) {
          return content ? '<div class="ft-group">' + t('h2', key, p[key] == null ? W(fallback) : p[key], 'ft-label', { plain: 1 }) + content + '</div>' : '';
        };
        body = '<div class="ft-directory"><div class="ft-directory-brand">' + main + identity + '</div>' +
          group('menuLabel', 'Explore', nav) + group('contactLabel', 'Contact', reach) + group('socialLabel', 'Follow', network) + '</div><div class="ft-end">' + small + '</div>';
      } else if (variant === 'booking') {
        var invitation = t('h2', 'headline', p.headline == null ? kit.title : p.headline, 'ft-headline');
        var destination = footerDestination(p, c, contacts);
        var book = destination ? t('a', 'cta', p.cta == null ? kit.cta : p.cta, 'btn', { plain: 1, attrs: 'href="' + href(destination, c) + '"' }) : '';
        body = '<div class="ft-invitation"><div>' + invitation + line + book + '</div>' + main + '</div><div class="ft-meta">' + brand + nav + reach + '</div>' + end;
      } else if (variant === 'gallery') {
        body = '<div class="ft-strip">' + main + photo('secondPhoto') + photo('thirdPhoto') + '</div><div class="ft-gallery-info">' + identity + nav + reach + '</div>' + end;
      } else {
        body = '<div class="ft-sign-top"><div>' + line + reach + '</div>' + main + '</div><div class="ft-sign-name">' + brand + '</div>' +
          '<div class="ft-sign-links">' + nav + network + '</div><div class="ft-end">' + small + '</div>';
      }
      return '<div class="wrap ft-layout">' + body + '</div>';
    }
  });

  def('project', {
    name: 'Featured project', group: 'Proof', about: 'Tell the story behind one piece of work',
    variants: [{ id: 'spread', name: 'Editorial spread' }, { id: 'banner', name: 'Wide image' }],
    thumb: thumb([['b',8,9,55,54],['l',71,15,24,3],['d',71,23,37,6],['d',71,32,28,6],['l',71,46,38,3],['a',71,56,21,3]]),
    defaults: function () { return { eyebrow: 'Featured project', title: 'The courtyard house', text: 'A shaded courtyard gives three generations a place to gather. Sliding timber screens let the family open the living room to the garden each evening.', meta: 'Residential · Al Mouj', pic: { art: 5 } }; },
    render: function (p) {
      return '<article class="wrap project-spread">' + pic('pic', p.pic, 'project-photo') + '<div class="project-story">' + head(p) +
        t('p', 'meta', p.meta, 'project-meta', { plain: 1 }) + '</div></article>';
    }
  });

  function comparePictures(p, wipe) {
    return '<div class="compare-pictures">' + pic('beforePic', p.beforePic, 'compare-before') + pic('afterPic', p.afterPic, 'compare-after') +
      (wipe ? '<div class="compare-divider" aria-hidden="true"><i>↔︎</i></div><input class="compare-range" type="range" min="0" max="100" value="50" aria-label="' + W('Reveal the first picture') + '">' : '') + '</div>';
  }
  def('comparison', {
    name: 'Before & after', group: 'Proof', about: 'Compare two pictures with a movable divider',
    variants: [{ id: 'wipe', name: 'Drag to compare' }, { id: 'pair', name: 'Side by side' }],
    thumb: thumb([['d',10,9,56,5],['b',10,21,50,40],['l',60,21,50,40],['w',59,21,2,40],['a',54,36,12,12,6]]),
    defaults: function () { return { eyebrow: 'Before & after', title: 'A different use of the same space', left: 'Before', right: 'After', beforePic: { art: 17 }, afterPic: { art: 2 } }; },
    render: function (p, c, s) {
      var wipe = s.variant === 'wipe';
      return '<div class="wrap">' + head(p) + comparePictures(p, wipe) + '<div class="compare-labels">' + t('span', 'left', p.left, '', { plain: 1 }) + t('span', 'right', p.right, '', { plain: 1 }) + '</div></div>';
    }
  });

  def('team', {
    name: 'Team', group: 'Story', about: 'Introduce the people behind the work',
    variants: [{ id: 'profiles', name: 'Profiles' }, { id: 'directory', name: 'Directory' }],
    thumb: thumb([['d',9,9,48,6],['a',10,24,12,12,6],['b',46,24,12,12,6],['b',82,24,12,12,6],['d',10,42,28,4],['d',46,42,28,4],['d',82,42,26,4],['l',10,51,25,3],['l',46,51,25,3],['l',82,51,22,3]]),
    min: 1, max: 8,
    item: function (i, site) { return { name: word(site, 'Team member'), role: word(site, 'Role'), text: word(site, 'Introduce this person and their work.') }; },
    defaults: function () { return { eyebrow: 'The team', title: 'People you’ll work with', items: [
      { name: 'Maha Al Lawati', role: 'Studio director', text: 'Leads the first conversation and helps shape the brief.' },
      { name: 'Sami Haddad', role: 'Project lead', text: 'Works out the details and keeps everyone on the same page.' },
      { name: 'Noor Said', role: 'Client coordinator', text: 'Looks after bookings, updates and the next steps.' }
    ] }; },
    render: function (p) {
      return '<div class="wrap">' + head(p) + '<ul class="people" data-stack="items">' + each(p.items, function (it, i) {
        var k = 'items.' + i + '.', names = strip(it.name).split(/\s+/);
        var initials = names[0].charAt(0) + (names.length > 1 ? names[names.length - 1].charAt(0) : '');
        return '<li data-i="' + i + '"><span class="monogram" aria-hidden="true">' + escA(initials) + '</span><div>' + t('h3', k + 'name', it.name, 'h3', { plain: 1 }) +
          t('p', k + 'role', it.role, 'person-role', { plain: 1 }) + '</div>' + t('p', k + 'text', it.text, 'person-bio', { multi: 1 }) + '</li>';
      }) + '</ul></div>';
    }
  });

  def('schedule', {
    name: 'Schedule', group: 'Sell', about: 'List events, sessions or appointment times',
    variants: [{ id: 'agenda', name: 'Agenda' }, { id: 'cards', name: 'Session cards' }],
    thumb: thumb([['d',10,8,42,6],['a',10,25,16,4],['d',34,24,61,5],['l',34,32,74,3],['a',10,47,16,4],['d',34,46,53,5],['l',34,54,67,3]]),
    min: 1, max: 12,
    item: function (i, site) { return { time: '12:00', title: word(site, 'New session'), text: word(site, 'Location and details') }; },
    defaults: function () { return { eyebrow: 'Open studio', title: 'A morning in the studio', items: [
      { time: '09:00', title: 'Coffee in the courtyard', text: 'Meet the team and pick up a programme.' },
      { time: '10:00', title: 'At the materials table', text: 'Handle samples and see how the finishes work together.' },
      { time: '11:30', title: 'Bring your plans', text: 'Sit down for an informal conversation about your space.' }
    ] }; },
    render: function (p) {
      return '<div class="wrap">' + head(p) + '<ol class="agenda" data-stack="items">' + each(p.items, function (it, i) {
        var k = 'items.' + i + '.';
        return '<li data-i="' + i + '">' + t('span', k + 'time', it.time, 'agenda-time', { plain: 1 }) + '<div>' +
          t('h3', k + 'title', it.title, 'h3') + t('p', k + 'text', it.text, 'agenda-note', { multi: 1 }) + '</div></li>';
      }) + '</ol></div>';
    }
  });

  def('logos', {
    name: 'Client logos', group: 'Proof', about: 'Show brands and partners you have worked with',
    variants: [{ id: 'strip', name: 'Logo strip' }, { id: 'cards', name: 'Logo cards' }],
    thumb: thumb([['d',10,14,44,5],['b',12,32,23,16,3],['b',42,32,23,16,3],['b',72,32,23,16,3]]),
    min: 2, max: 10,
    item: function () { return { name: 'Client name' }; },
    defaults: function () { return { eyebrow: 'Trusted by', title: 'In good company', items: [
      { name: 'Atelier North' }, { name: 'Mira Studio' }, { name: 'Summit Works' }, { name: 'Casa Collective' }
    ] }; },
    render: function (p) {
      return '<div class="wrap">' + head(p, { noText: 1 }) + '<ul class="client-logos" data-stack="items">' + each(p.items, function (it, i) {
        return '<li data-i="' + i + '">' + (it.logo && pictureSource(it.logo) ? pic('items.' + i + '.logo', it.logo, 'client-logo') : '') + t('span', 'items.' + i + '.name', it.name, 'client-name', { plain: 1 }) + '</li>';
      }) + '</ul></div>';
    }
  });

  def('custom', {
    name: 'Blank section', group: 'Own', about: 'Columns you fill with your own blocks',
    variants: [{ id: 'two', name: 'Two columns' }, { id: 'one', name: 'One column' }, { id: 'three', name: 'Three columns' }],
    thumb: thumb([['w', 10, 10, 47, 52, 3], ['w', 63, 10, 47, 52, 3], ['d', 15, 16, 30, 5], ['l', 15, 26, 36, 3], ['l', 15, 32, 28, 3], ['a', 15, 42, 18, 6, 3], ['b', 68, 15, 37, 42, 3]]),
    defaults: function () {
      var h = block('heading'), x = block('text'), b = block('button'), i = block('picture');
      h.text = 'Start with a blank section'; x.text = 'Drag blocks in from the left: headings, text, buttons, pictures and lists. Each column stacks whatever you drop into it.';
      return { cols: [[h, x, b], [i], []] };
    },
    render: function (p, c, s) {
      var n = s.variant === 'one' ? 1 : s.variant === 'three' ? 3 : 2, out = '';
      for (var k = 0; k < n; k++) out += stack('cols.' + k, p.cols[k] || [], c, 'col');
      return '<div class="wrap cols cols-' + n + '">' + out + '</div>';
    }
  });

  /* ── tones and spacing shared by every section ─────────────── */
  var TONES = [{ id: 'paper', name: 'Paper' }, { id: 'tint', name: 'Soft' }, { id: 'sage', name: 'Colour' }, { id: 'dark', name: 'Dark' }];
  var PADS = [{ id: 's', name: 'Tight' }, { id: 'm', name: 'Regular' }, { id: 'l', name: 'Roomy' }];
  var ORDER = ['custom', 'hero', 'title', 'about', 'services', 'steps', 'team', 'gallery', 'project', 'comparison', 'quotes', 'logos', 'stats', 'faq', 'prices', 'schedule', 'contact', 'cta'];

  function make(type, o) {
    var d = DEFS[type];
    var props = d.defaults(), mine = packNow && packNow.sections[type];
    if (mine) Object.keys(mine).forEach(function (k) { props[k] = copy(mine[k]); });
    if (mine && props.cols) props.cols.forEach(function (c) { c.forEach(function (b) { b.id = uid(); }); });
    if (type === 'hero' && o) prepareHeroPictures(props, o.variant);
    return Object.assign({ id: uid(), type: type, variant: d.variants[0].id, tone: 'paper', pad: 'm', hidden: false, props: props }, o || {});
  }
  /* New sections arrive with words that suit the site: each starting template lends its own text
     (the first section of each kind it contains, plus anything it wrote for the kinds it lacks). */
  var packNow = null, packs = {};
  var copy = function (o) { return o == null ? o : JSON.parse(JSON.stringify(o)); };
  function packOf(site) {
    var t = window.LawhaBlocks.template((site || {}).tpl);
    if (!t) return null;
    if (packs[t.id]) return packs[t.id];
    var keep = packNow, out = { sections: {}, blocks: t.blocks || {}, pages: t.pages || {}, words: t.words || {} };
    packNow = null;
    t.build().pages.forEach(function (p) { p.sections.forEach(function (x) { if (!DEFS[x.type].pinned && !out.sections[x.type]) { out.sections[x.type] = copy(x.props); delete out.sections[x.type].extra; } }); });
    Object.keys(t.extra || {}).forEach(function (k) { out.sections[k] = t.extra[k]; });
    packNow = keep;
    return (packs[t.id] = out);
  }
  function withPack(site, fn) { var keep = packNow; packNow = packOf(site); try { return fn(); } finally { packNow = keep; } }
  // A new section for this site.
  function fresh(type, site, o) { return withPack(site, function () { return make(type, o); }); }
  function word(site, w) { var pk = site ? packOf(site) : null; return pk && pk.words[w] ? pk.words[w] : w; }

  /* ── style: palettes, type pairs and shapes for the whole site ── */
  // paper, tint, ink, muted, dark, accent, accent-on-dark, colour tone, accent-on-colour, then the four paints the drawings use
  var PALETTES = [
    { id: 'olive', name: 'Olive and clay', c: ['#f8f5ef', '#efe9de', '#1b2622', '#5d6762', '#1d332d', '#a4502f', '#e3b866', '#cfd8c8', '#7c3a20', '#dcc9a8', '#c98a6b', '#9fae97', '#c79a3f'] },
    { id: 'navy', name: 'Navy and saffron', c: ['#faf8f3', '#f0ebdf', '#151c2b', '#5a6272', '#16233a', '#b0620c', '#f0b64a', '#d5dde9', '#8a4d08', '#e3d3b0', '#d99a5b', '#9fb3cc', '#e0a730'] },
    { id: 'mono', name: 'Stone and black', c: ['#f6f5f2', '#eceae5', '#141414', '#63615c', '#161616', '#141414', '#ffffff', '#dcdad3', '#141414', '#d6d2c8', '#a8a39a', '#bdbab2', '#77736b'] },
    { id: 'rose', name: 'Rose and plum', c: ['#fbf6f4', '#f4e8e4', '#2b1a22', '#6d5a62', '#3b1f2b', '#9c3f5b', '#f0b3a8', '#ecd5d8', '#7d2c46', '#e8cfc0', '#d98f86', '#c9a9b6', '#d9a441'] },
    { id: 'sea', name: 'Sea and sand', c: ['#f5f8f7', '#e5eeec', '#10262b', '#52666a', '#0f3440', '#0d6f7a', '#7fd6cf', '#cfe3e0', '#0a5660', '#d9d3bd', '#e39b6c', '#8fbdb8', '#e6b84f'] },
    { id: 'ember', name: 'Linen and ember', c: ['#f4eee4', '#e8dfcf', '#231a15', '#5c4f46', '#1a1817', '#a9482b', '#e2c084', '#dccdb4', '#8a3920', '#e1d3bb', '#c4693f', '#a39b78', '#c9a05a'] },
    { id: 'sunset', name: 'Sunset', c: ['#fff8f0', '#fdebd8', '#2a1a12', '#735c4f', '#3a1d10', '#c23f18', '#ffb45c', '#f8d9b8', '#a53310', '#f1cf9f', '#e8855a', '#c7b27c', '#f2a93b'] },
    { id: 'cobalt', name: 'Cobalt and ice', c: ['#f7f9ff', '#e8eef9', '#111e3b', '#4c5973', '#132344', '#2349bb', '#abcaff', '#d0dff6', '#203f96', '#c8d9ef', '#7397ce', '#92b8cf', '#ffa763'] },
    { id: 'orchid', name: 'Orchid and ink', c: ['#fcf7fb', '#f3e7f3', '#2a1b30', '#67586c', '#35203e', '#804085', '#edb5fa', '#ead5e9', '#67306d', '#e5cfe0', '#b481a7', '#aaa6c8', '#dca86b'] },
    { id: 'grove', name: 'Moss and lime', c: ['#f7f8ef', '#eaf0de', '#1a281b', '#56614d', '#203425', '#386333', '#c6e48d', '#d6e4bb', '#32552c', '#d8d4b0', '#b4946d', '#92ac82', '#dbbb59'] },
    { id: 'cherry', name: 'Cherry and blush', c: ['#fff8f8', '#ffeaec', '#30131b', '#71515a', '#420f22', '#a21037', '#ff9db7', '#ffcbd6', '#800c2a', '#f7cfc9', '#dc6475', '#c6a4b0', '#f9b14e'] },
    { id: 'lagoon', name: 'Lagoon', c: ['#f5fffe', '#e0f6f4', '#082c30', '#416567', '#063b43', '#006a70', '#62ebe0', '#ace6df', '#004e53', '#c6e7de', '#f39876', '#64b9ae', '#f1cc67'] },
    { id: 'violet', name: 'Electric violet', c: ['#faf9ff', '#eeeaff', '#231747', '#5f5678', '#261353', '#5720c4', '#cbb2ff', '#d5caff', '#42159a', '#d2ccf4', '#9283da', '#a8b8e9', '#ffa96a'] },
    { id: 'lemon', name: 'Lemon and ink', c: ['#fffef4', '#fff7ce', '#24251a', '#606044', '#232617', '#685600', '#ffe958', '#f9e775', '#483800', '#eadca4', '#e5a945', '#9da279', '#ffde34'] },
    { id: 'pine', name: 'Alpine pine', c: ['#f8fcf8', '#e3f2e9', '#12271d', '#4c6257', '#092f20', '#12613f', '#98edb4', '#b9e0c6', '#09472c', '#d5ddbc', '#c8875c', '#6ca787', '#e5b54d'] },
    { id: 'denim', name: 'Denim', c: ['#f9fbff', '#e7eef8', '#162944', '#50617a', '#172c4b', '#24558b', '#9ccfff', '#bed4ec', '#193f6b', '#c3d6e5', '#748eb3', '#92bbcf', '#f2b56e'] },
    { id: 'cocoa', name: 'Cocoa and oat', c: ['#fffaf3', '#f5e9dc', '#32201b', '#705c51', '#331f19', '#76452b', '#edc392', '#e8ceb5', '#59301c', '#d7bd9b', '#b57953', '#b3ac93', '#e7ac5f'] },
    { id: 'berry', name: 'Raspberry', c: ['#fff8fc', '#fde6f3', '#311529', '#74465e', '#45102f', '#9e095c', '#ff98d6', '#fac4df', '#78043e', '#eec5d4', '#d85a96', '#b591b2', '#ffa367'] },
    { id: 'sky', name: 'Sky blue', c: ['#f6fcff', '#e0f4ff', '#0f2b41', '#455e72', '#082f4b', '#02649c', '#79d8ff', '#bbe4fa', '#004575', '#bbdcf3', '#62a8cf', '#93c1c7', '#f6c152'] },
    { id: 'lavender', name: 'Lavender mist', c: ['#fdfaff', '#f2ebfa', '#29243b', '#615871', '#312545', '#69448a', '#e5bfff', '#e2d3f2', '#50306f', '#e6d8ed', '#b49acc', '#a4aaca', '#efb882'] },
    { id: 'paprika', name: 'Paprika', c: ['#fffaf6', '#fce9df', '#351b14', '#774f44', '#411b13', '#a32e12', '#ff996d', '#fac9ae', '#79210d', '#edcab5', '#d26a42', '#a7ab86', '#f1a341'] },
    { id: 'jade', name: 'Jade and gold', c: ['#f7fcf8', '#e1f1e8', '#122c25', '#466459', '#07382c', '#006347', '#fbd267', '#b9e3d1', '#064a37', '#c7dac2', '#cf9457', '#6caf91', '#e5b343'] },
    { id: 'slate', name: 'Silver slate', c: ['#fafbfc', '#edf0f4', '#182531', '#52606e', '#1a293a', '#40536b', '#c2def6', '#d2dce6', '#243951', '#d2d9df', '#8796a8', '#9bafb5', '#edab65'] },
    { id: 'indigo', name: 'Midnight indigo', c: ['#f8f9ff', '#e9ebff', '#171936', '#535774', '#14183c', '#3738a4', '#adb4ff', '#c8ceff', '#26277a', '#c5cef5', '#8589ca', '#99b7df', '#ffbc88'] },
    { id: 'coral', name: 'Coral and petrol', c: ['#fffaf7', '#ffebe1', '#162e32', '#526164', '#10363b', '#a3362d', '#ff9a87', '#f8cdbd', '#80241d', '#f1d1bc', '#e6806b', '#7caca9', '#eba754'] },
    { id: 'mint', name: 'Fresh mint', c: ['#f8fffc', '#e2faef', '#102d28', '#47655c', '#103832', '#006447', '#77f1bd', '#b2f3d5', '#00472f', '#c5ead6', '#73bd9f', '#99c7b2', '#f3cf72'] },
    { id: 'wine', name: 'Bordeaux', c: ['#fffaf9', '#f6e7e6', '#321a21', '#6f5057', '#370e1f', '#791831', '#e6b992', '#e6c6c8', '#5b1026', '#e5c4af', '#b56569', '#b49d86', '#dba564'] },
    { id: 'peacock', name: 'Peacock', c: ['#f7fbff', '#e4f1f7', '#102734', '#465e69', '#102c42', '#00567c', '#65efd0', '#b1deda', '#003f5b', '#bfd9df', '#4189aa', '#72b7ab', '#ebb86a'] },
    { id: 'honey', name: 'Honey and cream', c: ['#fffdf6', '#fbf0d8', '#302313', '#67593e', '#33260f', '#815000', '#ffc74b', '#f3d694', '#593700', '#edd2a4', '#d39342', '#b2ae77', '#eeb337'] },
    { id: 'graphite', name: 'Graphite and lime', c: ['#fafbf7', '#edf0e8', '#181d16', '#535e50', '#171c16', '#40620c', '#c6ff45', '#d0ef8e', '#2a4802', '#d1dcaf', '#83994b', '#a3bb75', '#c6ef4d'] }
  ];
  var PVARS = ['paper', 'tint', 'ink', 'muted', 'dark', 'accent', 'pop-d', 'tone3', 'pop-s', 'sand', 'clay', 'sage', 'brass'];
  // display face, body face, heading weight, heading tracking, Google Fonts families
  var FONTS = [
    { id: 'fraunces', name: 'Fraunces', sub: 'with Figtree', d: "'Fraunces', Georgia, serif", b: "'Figtree', system-ui, sans-serif", w: 400, ls: '-0.022em', q: 'family=Figtree:wght@400;500;600&family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..500,0..100;1,9..144,400..500,0..100' },
    { id: 'dm', name: 'DM Serif', sub: 'with DM Sans', d: "'DM Serif Display', Georgia, serif", b: "'DM Sans', system-ui, sans-serif", w: 400, ls: '-0.01em', q: 'family=DM+Sans:wght@400;500;600&family=DM+Serif+Display:ital@0;1' },
    { id: 'bricolage', name: 'Bricolage', sub: 'with Figtree', d: "'Bricolage Grotesque', system-ui, sans-serif", b: "'Figtree', system-ui, sans-serif", w: 600, ls: '-0.035em', q: 'family=Bricolage+Grotesque:opsz,wght@12..96,500..700&family=Figtree:wght@400;500;600' },
    { id: 'playfair', name: 'Playfair', sub: 'with Source Sans', d: "'Playfair Display', Georgia, serif", b: "'Source Sans 3', system-ui, sans-serif", w: 500, ls: '-0.015em', q: 'family=Playfair+Display:ital,wght@0,500;1,500&family=Source+Sans+3:wght@400;500;600' },
    { id: 'sora', name: 'Sora', sub: 'with Manrope', d: "'Sora', system-ui, sans-serif", b: "'Manrope', system-ui, sans-serif", w: 600, ls: '-0.04em', q: 'family=Manrope:wght@400;500;600&family=Sora:wght@500;600' },
    { id: 'gloock', name: 'Gloock', sub: 'with Schibsted', d: "'Gloock', Georgia, serif", b: "'Schibsted Grotesk', system-ui, sans-serif", w: 400, ls: '-0.015em', q: 'family=Gloock&family=Schibsted+Grotesk:wght@400;500;600' },
    { id: 'jakarta', name: 'Jakarta', sub: 'one family', d: "'Plus Jakarta Sans', system-ui, sans-serif", b: "'Plus Jakarta Sans', system-ui, sans-serif", w: 700, ls: '-0.035em', q: 'family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,700' },
    { id: 'shoulders', name: 'Big Shoulders', sub: 'with Hanken', d: "'Big Shoulders Display', Impact, sans-serif", b: "'Hanken Grotesk', system-ui, sans-serif", w: 800, ls: '0', q: 'family=Big+Shoulders+Display:wght@700;800&family=Hanken+Grotesk:wght@400;500;600' },
    { id: 'cormorant', name: 'Cormorant', sub: 'with Jost', d: "'Cormorant Garamond', Georgia, serif", b: "'Jost', system-ui, sans-serif", w: 500, ls: '-0.01em', q: 'family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Jost:wght@400;500;600' }
  ];
  var SHAPES = { sharp: ['2px', '2px', '0px'], soft: ['10px', '10px', '120px'], round: ['14px', '999px', '200px'] };
  var SPACE = { s: 0.78, m: 1, l: 1.25 }, SIZE = { s: ['16px', 0.94], m: ['17px', 1], l: ['18.5px', 1.08] };
  var by = function (list, id) { return list.filter(function (x) { return x.id === id; })[0] || list[0]; };
  function lum(hex) {
    var n = parseInt(String(hex).replace('#', ''), 16), f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(n >> 16 & 255) + 0.7152 * f(n >> 8 & 255) + 0.0722 * f(n & 255);
  }
  function theme0() { return { palette: 'olive', accent: null, fonts: 'fraunces', shape: 'round', space: 'm', size: 'm', dir: 'ltr' }; }
  // The whole look of a site as one line of CSS variables.
  function themeCSS(th) {
    th = Object.assign(theme0(), th || {});
    var pal = by(PALETTES, th.palette), f = by(FONTS, th.fonts), sh = SHAPES[th.shape] || SHAPES.round, out = [];
    PVARS.forEach(function (k, i) { out.push('--' + k + ':' + pal.c[i]); });
    var acc = /^#[0-9a-f]{6}$/i.test(th.accent || '') ? th.accent : pal.c[5];
    if (acc !== pal.c[5]) out.push('--accent:' + acc, '--pop-s:color-mix(in srgb, ' + acc + ' 78%, #000)', '--pop-d:color-mix(in srgb, ' + acc + ' 45%, #fff)');
    out.push('--on-accent:' + (lum(acc) > 0.42 ? '#161616' : '#fffaf2'));
    var ar = th.dir === 'rtl', sans = /sans-serif$/.test(f.d);
    out.push('--display:' + (ar ? (sans ? "'Readex Pro', " : "'El Messiri', ") : '') + f.d, '--body:' + (ar ? "'IBM Plex Sans Arabic', " : '') + f.b, '--hw:' + (ar ? (sans ? 600 : 600) : f.w), '--hls:' + (ar ? '0' : f.ls), '--r:' + sh[0], '--rb:' + sh[1], '--arch:' + sh[2], '--sp:' + (SPACE[th.space] || 1), '--fs:' + (SIZE[th.size] || SIZE.m)[0], '--fk:' + (SIZE[th.size] || SIZE.m)[1]);
    return out.join(';');
  }
  function fontURL(th) {
    var f = by(FONTS, (th || {}).fonts), ar = (th || {}).dir === 'rtl' ? '&family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=' + (/sans-serif$/.test(f.d) ? 'Readex+Pro:wght@500;600' : 'El+Messiri:wght@500;600;700') : '';
    return 'https://fonts.googleapis.com/css2?' + f.q + ar + '&display=swap';
  }

  /* ── pages ── */
  var PAGE_KINDS = [
    { id: 'blank', name: 'Blank page', about: 'A title and an empty section', build: function () { return [make('title'), make('custom', { variant: 'one', props: { cols: [[], [], []] } })]; } },
    { id: 'about', name: 'About', about: 'Story, process, numbers and reviews', build: function () { return [titled('About', 'The people behind the work', 'Who we are, how we work and what clients say.'), make('about'), make('steps', { tone: 'tint' }), make('stats', { pad: 's' }), make('quotes', { tone: 'dark' }), make('cta')]; } },
    { id: 'services', name: 'Services', about: 'What you offer, prices and questions', build: function () { return [titled('Services', 'What we can do for you', 'Take the whole journey or only the part you need.'), make('services', { variant: 'rows' }), make('prices', { tone: 'tint' }), make('faq'), make('cta', { tone: 'dark' })]; } },
    { id: 'work', name: 'Work', about: 'A gallery with reviews', build: function () { return [titled('Work', 'Projects we are proud of', 'A few recent ones. Ask us for more like yours.'), make('gallery', { variant: 'grid' }), make('quotes', { tone: 'tint', variant: 'big' }), make('cta')]; } },
    { id: 'contact', name: 'Contact', about: 'Details, a form and questions', build: function () { return [make('contact'), make('faq', { tone: 'tint' })]; } }
  ];
  function titled(eyebrow, title, text) {
    var s = make('title', { tone: 'tint' }), w = packNow && packNow.pages[kindNow];
    s.props.eyebrow = w ? w[0] : eyebrow; s.props.title = w ? w[1] : title; s.props.text = w ? w[2] : text; return s;
  }
  var kindNow = '';
  // A new page shares the site's header and footer (the very same objects).
  function page(kind, site, name) {
    var k = by(PAGE_KINDS, kind), first = site.pages[0].sections;
    return withPack(site, function () {
      kindNow = k.id;
      var w = packNow && packNow.pages[k.id], mid = k.build();
      if (k.id === 'blank') { var g = DEFS.title.defaults(); mid[0].props.eyebrow = w ? w[0] : escT(site.name || g.eyebrow); mid[0].props.title = w ? w[1] : g.title; mid[0].props.text = w ? w[2] : g.text; }
      return { id: 'p' + uid().slice(1), name: name || (w ? w[0] : k.name), sections: [first[0]].concat(mid, [first[first.length - 1]]) };
    });
  }

  function showcaseHero() {
    var s = make('hero', { variant: 'filmstrip', tone: 'tint' });
    s.props.slides = [
      { eyebrow: 'Selected work · Al Mouj', title: 'An open door to the <i>courtyard.</i>', text: 'A family villa arranged around one shaded room outdoors, with a clear view of the garden from the breakfast table.', pic: samplePicture('courtyard') },
      { eyebrow: 'Design notebook · Singapore', title: 'A place for one <i>more chair.</i>', text: 'A long oak table, three pools of light and space for everyone who stays for dinner.', pic: samplePicture('dining') }
    ];
    return s;
  }

  // The site people start from.
  function starter() {
    return {
      v: 1, tpl: 'sahab', name: 'Sahab Interiors', logo: { img: null, h: 40 }, theme: theme0(),
      pages: [{
        id: 'home', name: 'Home', sections: [
          make('header'), showcaseHero(), make('stats', { pad: 's' }), make('about'),
          make('services', { tone: 'tint' }), make('gallery', { variant: 'mosaic' }), make('quotes', { tone: 'dark', variant: 'portraits' }),
          make('prices'), make('faq', { tone: 'tint', variant: 'aside' }), make('contact', { variant: 'enquiry' }), make('footer', { variant: 'booking', tone: 'dark' })
        ]
      }]
    };
  }

  // One section as HTML. `ctx` carries the menu, the anchors and the logo, worked out from the page.
  function html(s, ctx) {
    var d = DEFS[s.type];
    if (!d) return '';
    rtl = !!ctx.rtl;
    var bg = typeof s.background === 'string' && /^#[0-9a-f]{6}$/i.test(s.background) ? s.background : '';
    var tone = bg ? (lum(bg) < 0.179 ? 'dark' : 'paper') + ' custom-bg' : s.tone;
    var heading = Number.isInteger(s.headingSize) && s.headingSize >= 80 && s.headingSize <= 140 ? s.headingSize : 100;
    var body = Number.isInteger(s.bodySize) && s.bodySize >= 85 && s.bodySize <= 125 ? s.bodySize : 100;
    var mobileHeading = Number.isInteger(s.mobileHeadingSize) && s.mobileHeadingSize >= 70 && s.mobileHeadingSize <= 140 ? s.mobileHeadingSize : heading;
    var mobileBody = Number.isInteger(s.mobileBodySize) && s.mobileBodySize >= 80 && s.mobileBodySize <= 130 ? s.mobileBodySize : body;
    var kind = ['gradient','image'].includes(s.backgroundKind) ? s.backgroundKind : 'solid';
    var second = /^#[0-9a-f]{6}$/i.test(s.backgroundSecond || '') ? s.backgroundSecond : '#284c68';
    var photo = kind === 'image' && s.backgroundPic ? pictureSource(s.backgroundPic) : '';
    var overlay = Number.isInteger(s.backgroundOverlay) ? Math.max(0, Math.min(90, s.backgroundOverlay)) : 55;
    var tag = s.type === 'header' ? 'header' : s.type === 'footer' ? 'footer' : 'section';
    return '<' + tag + ' class="s s-' + s.type + ' v-' + s.variant + ' tone-' + tone + ' pad-' + s.pad + (kind === 'gradient' ? ' bg-gradient' : photo ? ' bg-image' : '') + (d.cls ? d.cls(s.props) : '') + '" data-sid="' + s.id + '" id="' + ctx.ids[s.id] + '"' + (bg || heading !== 100 || body !== 100 || mobileHeading !== 100 || mobileBody !== 100 || kind !== 'solid' ? ' style="' + (bg ? '--bg:' + bg + ';' : '') + (kind === 'gradient' ? '--bg-second:' + second + ';' : '') + (photo ? '--section-photo:url(&quot;' + escA(photo) + '&quot;);--overlay:' + overlay / 100 + ';' : '') + '--heading-scale:' + heading / 100 + ';--body-scale:' + body / 100 + ';--mobile-heading-scale:' + mobileHeading / 100 + ';--mobile-body-scale:' + mobileBody / 100 + '"' : '') + (s.hidden ? ' hidden' : '') + '>' +
      d.render(s.props, ctx, s) + (d.pinned || s.type === 'custom' ? '' : '<div class="wrap extra">' + stack('extra', s.props.extra || [], ctx) + '</div>') + '</' + tag + '>';
  }
  function anchors(sections) {
    var ids = {}, nav = [], used = {};
    sections.forEach(function (s) {
      var d = DEFS[s.type];
      if (!d) return;
      var a = d.anchor;
      if (!a || used[a] || s.hidden) { ids[s.id] = s.id; return; }
      used[a] = 1; ids[s.id] = a;
      if (d.nav) nav.push({ id: a, label: W(d.nav) });
    });
    return { ids: ids, nav: nav };
  }
  // With one page the menu lists its sections; with several it lists the pages.
  function context(site, at) {
    rtl = (site.theme || {}).dir === 'rtl';
    var pg = site.pages[at || 0] || site.pages[0], a = anchors(pg.sections), pages = {}, far = {};
    site.pages.forEach(function (q) {
      pages[q.id] = q.name;
      if (q === pg) return;
      var b = anchors(q.sections);
      q.sections.forEach(function (s) { if (!DEFS[s.type].pinned) far[s.id] = [q.id, b.ids[s.id]]; });
    });
    var nav = site.pages.length > 1 ? site.pages.map(function (q) { return { label: escT(q.name), href: '#page=' + q.id, on: q === pg }; }) : a.nav;
    return { ids: a.ids, tpl: site.tpl, nav: nav, logo: site.logo, pages: pages, far: far, page: pg.id, rtl: rtl };
  }
  var escT = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

  // Resolve only visible destinations, including sections on other pages.
  function linkTargets(site) {
    var targets = new Set(['#top']);
    site.pages.forEach(function (page) {
      targets.add('#page=' + page.id);
      var ids = anchors(page.sections).ids;
      page.sections.forEach(function (section) {
        if (section.hidden) return;
        targets.add('#' + ids[section.id]);
        targets.add('#page=' + page.id + ':' + ids[section.id]);
      });
    });
    return targets;
  }
  function visitorLinks(markup, targets, missing) {
    return markup.replace(/<a\b([^>]*?)href="(#[^"]*)"([^>]*)>([\s\S]*?)<\/a>/gi, function (all, before, href, after, label) {
      if (targets.has(href)) return all;
      if (missing) missing(href, strip(label));
      // Preserve linked prose, but omit buttons that would do nothing.
      return /class="[^"]*\bbtn\b/.test(before + after) ? '' : label;
    });
  }
  window.LawhaBlocks = { linkTargets: linkTargets, visitorLinks: visitorLinks, defs: DEFS, isSlideshow: isSlideshow, prepareHeroPictures: prepareHeroPictures, slideSeconds: slideSeconds, order: ORDER, tones: TONES, pads: PADS, make: make, starter: starter, html: html, context: context, art: art, arts: ARTS.length, uid: uid, media: MEDIA, samples: SAMPLES, portraits: PORTRAITS, samplePicture: samplePicture, prepareQuotes: prepareQuotes, footerPhoto: footerPhoto, footerDestination: footerDestination, contactPhoto: contactPhoto, pictureSource: pictureSource, pictureAlt: pictureAlt, blocks: BLOCKS, blockOrder: BLOCK_ORDER, block: block, social: SOCIAL, strip: strip,
    templates: [], template: function (id) { var l = window.LawhaBlocks.templates; return l.filter(function (x) { return x.id === id; })[0] || l[0]; }, palettes: PALETTES, fonts: FONTS, theme0: theme0, themeCSS: themeCSS, fontURL: fontURL, pageKinds: PAGE_KINDS, page: page, fresh: fresh, word: word };
})();
