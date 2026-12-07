// Lujain Reef: shared data and state. One list of tables drives the 3D dome, the plan and the booking.
(() => {
  const VIEWS = {
    reef: { en: 'Reef side', ar: 'جهة الشعاب', noteEn: 'Coral heads, snappers and the slope up to the island.', noteAr: 'رؤوس مرجانية وأسماك النهّاش والمنحدر الصاعد نحو الجزيرة.' },
    shark: { en: 'Shark channel', ar: 'قناة القروش', noteEn: 'The deep channel where reef sharks patrol at dusk.', noteAr: 'القناة العميقة حيث تجوب قروش الشعاب عند الغروب.' },
    blue: { en: 'Open blue', ar: 'الأزرق المفتوح', noteEn: 'Sand falling away into blue, eagle rays and garden eels.', noteAr: 'رمال تنحدر نحو الأزرق، ولاسعات النسر وثعابين الحدائق.' },
  };
  const TABLES = [
    { id: 'T1', seats: 2, view: 'blue', price: 56, en: 'Blue window for two', ar: 'نافذة الأزرق لشخصين' },
    { id: 'T2', seats: 4, view: 'blue', price: 52, en: 'Ray table', ar: 'طاولة اللاسعات' },
    { id: 'T3', seats: 2, view: 'reef', price: 62, en: 'Coral window for two', ar: 'نافذة المرجان لشخصين' },
    { id: 'T4', seats: 6, view: 'reef', price: 58, en: 'Reef long table', ar: 'طاولة الشعاب الطويلة' },
    { id: 'T5', seats: 2, view: 'reef', price: 62, en: 'Anemone window for two', ar: 'نافذة شقائق النعمان لشخصين' },
    { id: 'T6', seats: 4, view: 'reef', price: 58, en: 'Snapper table', ar: 'طاولة النهّاش' },
    { id: 'T7', seats: 2, view: 'shark', price: 68, en: 'Channel window for two', ar: 'نافذة القناة لشخصين' },
    { id: 'T8', seats: 6, view: 'shark', price: 64, en: 'Channel long table', ar: 'طاولة القناة الطويلة' },
    { id: 'T9', seats: 2, view: 'shark', price: 68, en: 'Deep window for two', ar: 'نافذة الأعماق لشخصين' },
    { id: 'T10', seats: 4, view: 'blue', price: 52, en: 'Eel garden table', ar: 'طاولة حديقة الثعابين' },
  ];
  const fmt = (n) => 'OMR ' + (Math.round(n * 1000) / 1000).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 3 });
  window.LR = {
    VIEWS, TABLES, fmt,
    // where each chapter rests on the 0..1 film timeline
    chapters: [
      { id: 'hero', p: 0 }, { id: 'island', p: 0.17 }, { id: 'boat', p: 0.29 }, { id: 'surface', p: 0.372 },
      { id: 'reef', p: 0.52 }, { id: 'dome', p: 0.67 }, { id: 'tables', p: 0.82 }, { id: 'view', p: 1 },
    ],
    state: { table: 4, lang: 'en' },
    emit(name, detail) { document.dispatchEvent(new CustomEvent('lr:' + name, { detail })); },
    set(patch) { Object.assign(window.LR.state, { table: 'table' in patch ? patch.table : window.LR.state.table }); window.LR.emit('state', patch); },
  };
})();
