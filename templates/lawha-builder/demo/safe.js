/* Lawha — making a design safe to open. A design that arrives from the server was written by
   someone else, so every value is checked before it is drawn: text keeps only bold, italic,
   line breaks and safe links; names that end up in class or id attributes must be plain words.
   The same file runs in the browser and in the server that stores designs. */
(function (G) {
  'use strict';
  var WORD = /^[\w-]{0,40}$/, LINK = /^(https?:\/\/|mailto:|tel:|#|\/(?!\/))[^\s"'<>`\\]*$/i, TARGET = /^(page|sec):[\w-]{1,40}$/;
  var WORDS = { id: 1, type: 1, variant: 1, tone: 1, pad: 1, align: 1, size: 1, look: 1, ratio: 1, k: 1, tpl: 1, palette: 1, fonts: 1, shape: 1, space: 1, dir: 1, img: 1, sample: 1 };
  var LINKS = { to: 1, u: 1, ctaTo: 1, secondaryTo: 1 };
  var NUMS = { x: 1, y: 1, z: 1, h: 1, art: 1 };
  var BAD = { __proto__: 1, constructor: 1, prototype: 1 };
  function text(s) {
    s = String(s).slice(0, 6000);
    return s.replace(/<(?![a-zA-Z\/!?])/g, '&lt;').replace(/<[^>]*>?/g, function (tag) {
      if (/^<\/?(b|i)>$/.test(tag) || tag === '<br>' || tag === '</a>' || tag === '</bdi>' || tag === '<bdi dir="ltr">') return tag;
      var a = /^<a href="([^"]*)">$/.exec(tag);
      if (a && LINK.test(a[1].replace(/&amp;/g, '&'))) return tag;
      return tag.charAt(tag.length - 1) === '>' ? '' : '&lt;' + tag.slice(1);
    }).replace(/>/g, function (m, i, all) { return /<[^<>]*$/.test(all.slice(0, i)) ? m : '&gt;'; });
  }
  function value(v, key, depth) {
    if (v == null || typeof v === 'boolean') return v == null ? null : v;
    if (typeof v === 'number') return isFinite(v) ? v : 0;
    if (typeof v === 'string') {
      if (NUMS[key]) return Number(v) || 0;
      if (key === 'accent' || key === 'background' || key === 'backgroundSecond') return /^#[0-9a-f]{6}$/i.test(v) ? v : null;
      if (WORDS[key]) return WORD.test(v) ? v : '';
      if (LINKS[key]) return TARGET.test(v) || LINK.test(v) ? v.slice(0, 600) : '#';
      if (key === 'tabBrand') return v.slice(0, 70);
      if (key === 'seoTitle') return v.slice(0, 70).replace(/[<>"]/g, '');
      if (key === 'seoDescription') return v.slice(0, 160).replace(/[<>"]/g, '');
      if (key === 'alt') return v.slice(0, 200).replace(/[<>"]/g, '');
      return text(v);
    }
    if (depth > 12 || typeof v !== 'object') return null;
    if (Array.isArray(v)) return v.slice(0, 80).map(function (x) { return value(x, key, depth + 1); });
    var out = {};
    Object.keys(v).slice(0, 80).forEach(function (k) { if (!BAD[k] && /^[\w-]{1,40}$/.test(k)) out[k] = value(v[k], k, depth + 1); });
    return out;
  }
  // A cleaned copy of a design, or null when it is not a design at all.
  function design(d) {
    try {
      if (!d || typeof d !== 'object' || d.v !== 1 || !Array.isArray(d.pages) || !d.pages.length || d.pages.length > 8) return null;
      var c = value(d, '', 0);
      c.name = String(d.name == null ? '' : d.name).slice(0, 60).replace(/[<>]/g, '');
      var ok = c.pages.every(function (p) {
        if (!p || !p.id || !Array.isArray(p.sections) || p.sections.length < 2 || p.sections.length > 40) return false;
        p.name = String(p.name || 'Page').replace(/<[^>]*>/g, '').slice(0, 40);
        return p.sections.every(function (s) { return s && s.id && s.type && s.props && typeof s.props === 'object' && !Array.isArray(s.props); });
      });
      if (!ok) return null;
      if (!c.logo || typeof c.logo !== 'object') c.logo = { img: null, h: 40 };
      c.logo.h = Math.max(16, Math.min(120, Number(c.logo.h) || 40));
      if (!c.theme || typeof c.theme !== 'object') c.theme = {};
      return c;
    } catch (e) { return null; }
  }
  // every uploaded picture a design refers to
  function pictures(d) {
    var out = {};
    (function walk(v) {
      if (!v || typeof v !== 'object') return;
      if (typeof v.img === 'string' && v.img) out[v.img] = 1;
      Object.keys(v).forEach(function (k) { walk(v[k]); });
    })(d);
    return Object.keys(out);
  }
  G.LawhaSafe = { design: design, text: text, pictures: pictures };
})(typeof globalThis !== 'undefined' ? globalThis : this);
