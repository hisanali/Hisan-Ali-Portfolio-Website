// Saat Atelier: shared state. The film, the configurator and the shop all read and write this.
(() => {
  const OPT = {
    metal: [
      { id: 'steel', en: 'Steel', ar: 'فولاذ', add: 0, sw: '#cfd3d8' },
      { id: 'bronze', en: 'Bronze', ar: 'برونز', add: 120, sw: '#b9814f' },
      { id: 'gold', en: 'Gold-tone', ar: 'مطلي بالذهب', add: 260, sw: '#e3bd7a' },
    ],
    size: [
      { id: 37, en: '37 mm', ar: '٣٧ مم', add: 0 },
      { id: 39, en: '39 mm', ar: '٣٩ مم', add: 0 },
      { id: 41, en: '41 mm', ar: '٤١ مم', add: 40 },
    ],
    dial: [
      { id: 'midnight', en: 'Midnight', ar: 'كحلي ليلي', add: 0, sw: '#16233f' },
      { id: 'slate', en: 'Slate', ar: 'رمادي أردوازي', add: 0, sw: '#2b2e33' },
      { id: 'teal', en: 'Gulf teal', ar: 'أخضر الخليج', add: 0, sw: '#14423f' },
      { id: 'sand', en: 'Sand', ar: 'رملي', add: 0, sw: '#d7c4a1' },
      { id: 'ivory', en: 'Ivory', ar: 'عاجي', add: 0, sw: '#efe8da' },
      { id: 'salmon', en: 'Copper rose', ar: 'وردي نحاسي', add: 40, sw: '#d99a7f' },
    ],
    texture: [
      { id: 'sunburst', en: 'Sunburst', ar: 'أشعة الشمس', add: 0 },
      { id: 'grained', en: 'Grained', ar: 'محبّب', add: 0 },
      { id: 'guilloche', en: 'Guilloché', ar: 'منقوش يدويًا', add: 180 },
      { id: 'enamel', en: 'Enamel', ar: 'مينا مصقولة', add: 320 },
    ],
    numerals: [
      { id: 'baton', en: 'Batons', ar: 'مؤشرات', add: 0 },
      { id: 'western', en: 'Western 1–12', ar: 'أرقام لاتينية', add: 0 },
      { id: 'arabic', en: 'Arabic-Indic ١–١٢', ar: 'أرقام عربية ١–١٢', add: 0 },
    ],
    hands: [
      { id: 'dauphine', en: 'Dauphine', ar: 'دوفين', add: 0 },
      { id: 'leaf', en: 'Leaf', ar: 'ورقة', add: 0 },
      { id: 'sword', en: 'Sword with lume', ar: 'سيف مضيء', add: 20 },
    ],
    finish: [
      { id: 'polished', en: 'Polished', ar: 'مصقولة', add: 0 },
      { id: 'blued', en: 'Flame-blued', ar: 'زرقاء باللهب', add: 60 },
    ],
    strap: [
      { id: 'espresso', en: 'Espresso leather', ar: 'جلد بني داكن', add: 0, sw: '#4a2c1d' },
      { id: 'cognac', en: 'Cognac leather', ar: 'جلد كونياك', add: 0, sw: '#94532a' },
      { id: 'black', en: 'Black leather', ar: 'جلد أسود', add: 0, sw: '#1a1716' },
      { id: 'oxblood', en: 'Oxblood leather', ar: 'جلد عنابي', add: 0, sw: '#5c1d1c' },
      { id: 'navy', en: 'Navy leather', ar: 'جلد كحلي', add: 0, sw: '#1e2b45' },
      { id: 'sand', en: 'Sand suede', ar: 'شمواه رملي', add: 20, sw: '#a98c66' },
      { id: 'bracelet', en: 'Steel bracelet', ar: 'سوار فولاذي', add: 220, sw: '#b9bec4' },
    ],
  };
  const BASE = 1150, ENGRAVE = 25;
  const priceOf = (c) => {
    let t = BASE;
    Object.keys(OPT).forEach((k) => { const o = OPT[k].find((x) => String(x.id) === String(c[k])); if (o) t += o.add; });
    if ((c.engraving || '').trim()) t += ENGRAVE;
    return t;
  };
  const fmt = (n, lang) => (lang === 'ar' ? Math.round(n).toLocaleString('en-US') + ' ر.ع.' : 'OMR ' + Math.round(n).toLocaleString('en-US'));

  window.SA = {
    OPT, BASE, ENGRAVE, priceOf, fmt,
    HOLD: 0.6, // the stage stays pinned for this many screens after the film ends, so the configurator can be used
    cfg: { metal: 'steel', size: 39, dial: 'midnight', texture: 'sunburst', numerals: 'baton', hands: 'dauphine', finish: 'polished', strap: 'espresso', engraving: '' },
    chapters: [
      { id: 'rest', p: 0, name: 'The watch', ar: 'الساعة' },
      { id: 'case', p: 0.13, name: 'The case', ar: 'العلبة' },
      { id: 'dial', p: 0.27, name: 'The dial', ar: 'المينا' },
      { id: 'macro', p: 0.345, name: 'Under the crystal', ar: 'تحت الكريستال' },
      { id: 'calibre', p: 0.45, name: 'The calibre', ar: 'الحركة' },
      { id: 'balance', p: 0.54, name: 'The heartbeat', ar: 'نبض الساعة' },
      { id: 'parts', p: 0.69, name: 'Every part', ar: 'كل قطعة' },
      { id: 'back', p: 0.86, name: 'The caseback', ar: 'ظهر الساعة' },
      { id: 'build', p: 1, name: 'Build yours', ar: 'صمّم ساعتك' },
    ],
    emit(name, detail) { document.dispatchEvent(new CustomEvent('sa:' + name, { detail })); },
    set(patch) { Object.assign(window.SA.cfg, patch); window.SA.emit('config', patch); },
  };
})();
