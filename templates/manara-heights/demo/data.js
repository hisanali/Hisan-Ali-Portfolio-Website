// Manara Heights: the homes. One list drives the 3D windows, the floor picker and the calculator.
(() => {
  const TYPES = {
    studio: { key: 'studio', name: 'Studio', ar: 'استوديو', beds: 0, baths: 1, size: 41, balcony: 6, base: 27500, step: 450, floors: [1, 7], bays: 1 },
    b1: { key: 'b1', name: '1 bedroom', ar: 'غرفة نوم واحدة', beds: 1, baths: 1, size: 78, balcony: 11, base: 44000, step: 650, floors: [1, 10], bays: 2 },
    b2: { key: 'b2', name: '2 bedroom', ar: 'غرفتا نوم', beds: 2, baths: 2, size: 116, balcony: 17, base: 64000, step: 900, floors: [4, 7], bays: 3 },
    b3: { key: 'b3', name: '3 bedroom', ar: 'ثلاث غرف نوم', beds: 3, baths: 3, size: 158, balcony: 23, base: 96000, step: 1400, floors: [8, 10], bays: 4 },
    ph: { key: 'ph', name: 'Penthouse', ar: 'بنتهاوس', beds: 4, baths: 4, size: 268, balcony: 64, base: 215000, step: 0, floors: [11, 12], bays: 2 },
  };
  const LAYOUT = (f) => (f <= 3 ? [['studio', 0, 1], ['b1', 1, 2], ['b1', 3, 2], ['studio', 5, 1]]
    : f <= 7 ? [['studio', 0, 1], ['b2', 1, 3], ['b1', 4, 2]]
      : f <= 10 ? [['b3', 0, 4], ['b1', 4, 2]]
        : [['ph', 0, 2], ['ph', 2, 2]]);
  const STATUS = {
    1: 'saxa', 2: 'asar', 3: 'saas', 4: 'asa', 5: 'ras', 6: 'saa', 7: 'asr', 8: 'as', 9: 'sa', 10: 'ar', 11: 'as',
  };
  const S = { a: 'available', r: 'reserved', s: 'sold', x: 'sold' };
  const units = [];
  for (let f = 1; f <= 11; f++) {
    LAYOUT(f).forEach(([t, b0, bn], i) => {
      const T = TYPES[t];
      units.push({
        id: String(f * 100 + i + 1), floor: f, top: t === 'ph' ? 12 : f, type: t, bay: b0, bays: bn, nb: f > 10 ? 4 : 6,
        size: T.size + (f % 3) * (t === 'ph' ? 0 : 1), price: T.base + (f - T.floors[0]) * T.step,
        status: S[STATUS[f][i]], view: b0 === 0 ? 'Corner, sea side' : b0 + bn >= (f > 10 ? 4 : 6) ? 'Corner, city side' : 'Sea and city',
      });
    });
  }
  const HERO = '602';
  const fmt = (n) => 'OMR ' + Math.round(n).toLocaleString('en-US');
  window.MH = {
    TYPES, units, HERO, fmt,
    unit: (id) => units.find((u) => u.id === String(id)),
    state: { lights: { living: true, kitchen: true, bedroom: true, bath: true, balcony: true }, day: false, curtains: true, finish: 'sand', explore: false },
    emit(name, detail) { document.dispatchEvent(new CustomEvent('mh:' + name, { detail })); },
  };
})();
(() => {
  const MH = window.MH;
  // the stops of the film; p is the scroll position (0 to 1) where the camera rests
  MH.chapters = [
    { id: 'arrive', p: 0, name: 'Arrive', ar: 'الوصول' },
    { id: 'facade', p: 0.115, name: 'The building', ar: 'المبنى' },
    { id: 'home', p: 0.27, name: 'Apartment 602', ar: 'شقة ٦٠٢' },
    { id: 'living', p: 0.43, name: 'Living room', ar: 'غرفة المعيشة', size: 32, room: 'living' },
    { id: 'kitchen', p: 0.55, name: 'Kitchen', ar: 'المطبخ', size: 14, room: 'kitchen' },
    { id: 'bedroom', p: 0.67, name: 'Main bedroom', ar: 'غرفة النوم الرئيسية', size: 16, room: 'bedroom' },
    { id: 'bath', p: 0.79, name: 'Bathroom', ar: 'الحمّام', size: 7, room: 'bath' },
    { id: 'balcony', p: 1, name: 'Balcony', ar: 'الشرفة', size: 17, room: 'balcony' },
  ];
  MH.set = (patch) => {
    const s = MH.state;
    Object.keys(patch).forEach((k) => { if (k === 'lights') Object.assign(s.lights, patch.lights); else s[k] = patch[k]; });
    MH.emit('state', patch);
  };
})();
