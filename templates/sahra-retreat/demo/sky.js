/* Sahra Retreat: "tonight's sky" star map. Bright stars, constellation lines, the Moon and
   sunset times are computed for the camp (22.0°N, 58.7°E, Gulf Standard Time) and the time
   on the slider. Drag or use the arrow keys to turn the sky; tap a star for its story. */
(() => {
  'use strict';
  const S = window.Sahra; if (!S) return;
  const { $, $$ } = S;
  const canvas = $('[data-skymap]'); if (!canvas) return;
  const LAT = 22.0, LON = 58.7, TZ = 4;
  const R2D = 180 / Math.PI, D2R = Math.PI / 180;

  // name, RA (h), Dec (deg), magnitude, Arabic name
  const CAT = `Sirius 6.752 -16.72 -1.46 الشعرى|Canopus 6.399 -52.70 -0.74 سهيل|Arcturus 14.261 19.18 -0.05 السماك الرامح|Vega 18.616 38.78 0.03 النسر الواقع|Capella 5.278 46.00 0.08 العيوق|Rigel 5.242 -8.20 0.13 رجل الجبار|Procyon 7.655 5.22 0.34 الشعرى الشامية|Betelgeuse 5.919 7.41 0.50 يد الجوزاء|Achernar 1.629 -57.24 0.46 آخر النهر|Hadar 14.064 -60.37 0.61 -|Altair 19.846 8.87 0.77 النسر الطائر|Acrux 12.443 -63.10 0.77 -|Aldebaran 4.599 16.51 0.85 الدبران|Antares 16.490 -26.43 0.96 قلب العقرب|Spica 13.420 -11.16 0.97 السماك الأعزل|Pollux 7.755 28.03 1.14 -|Fomalhaut 22.961 -29.62 1.16 فم الحوت|Deneb 20.690 45.28 1.25 ذنب الدجاجة|Mimosa 12.795 -59.69 1.25 -|Regulus 10.140 11.97 1.35 قلب الأسد|Adhara 6.977 -28.97 1.50 العذارى|Castor 7.577 31.89 1.58 -|Shaula 17.560 -37.10 1.62 الشولة|Gacrux 12.519 -57.11 1.63 -|Bellatrix 5.419 6.35 1.64 -|Elnath 5.438 28.61 1.65 النطح|Alnilam 5.604 -1.20 1.69 النظام|Alnitak 5.679 -1.94 1.77 النطاق|Mintaka 5.533 -0.30 2.23 المنطقة|Saiph 5.796 -9.67 2.06 السيف|Alioth 12.900 55.96 1.77 -|Dubhe 11.062 61.75 1.79 الدب|Merak 11.031 56.38 2.37 المراق|Phecda 11.897 53.69 2.44 الفخذ|Megrez 12.257 57.03 3.31 المغرز|Mizar 13.399 54.93 2.23 المئزر|Alkaid 13.792 49.31 1.86 القائد|Polaris 2.530 89.26 1.98 الجدي|Kochab 14.845 74.16 2.08 -|Mirfak 3.405 49.86 1.79 المرفق|Algol 3.136 40.96 2.12 رأس الغول|Alpheratz 0.140 29.09 2.06 سرة الفرس|Mirach 1.162 35.62 2.05 المئزر|Almach 2.065 42.33 2.10 العناق|Hamal 2.120 23.46 2.00 الحمل|Diphda 0.727 -17.99 2.04 الضفدع|Schedar 0.675 56.54 2.24 الصدر|Caph 0.153 59.15 2.28 الكف|Navi 0.945 60.72 2.47 -|Ruchbah 1.430 60.24 2.68 الركبة|Segin 1.907 63.67 3.35 -|Denebola 11.818 14.57 2.14 ذنب الأسد|Algieba 10.333 19.84 2.01 الجبهة|Zosma 11.235 20.52 2.56 الظهر|Chertan 11.237 15.43 3.33 الخرتان|EtaLeo 10.122 16.76 3.48 -|Adhafera 10.278 23.42 3.43 الضفيرة|Rasalas 9.879 26.01 3.88 -|EpsLeo 9.764 23.77 2.98 -|Alphard 9.460 -8.66 1.98 الفرد|Dschubba 16.006 -22.62 2.29 الجبهة|Acrab 16.091 -19.81 2.62 العقرب|PiSco 15.981 -26.11 2.89 -|TauSco 16.598 -28.22 2.82 -|Larawag 16.836 -34.29 2.29 -|MuSco 16.864 -38.05 3.0 -|ZetaSco 16.910 -42.36 3.6 -|EtaSco 17.203 -43.24 3.33 -|Sargas 17.622 -43.00 1.86 -|IotaSco 17.793 -40.13 3.0 -|KappaSco 17.708 -39.03 2.39 -|Lesath 17.513 -37.30 2.7 اللسعة|Sadr 20.370 40.26 2.23 الصدر|Aljanah 20.770 33.97 2.48 الجناح|DeltaCyg 19.750 45.13 2.87 -|Albireo 19.512 27.96 3.08 -|Tarazed 19.771 10.61 2.72 -|Alshain 19.922 6.41 3.71 الشاهين|Markab 23.079 15.21 2.49 مركب|Scheat 23.063 28.08 2.42 الساق|Algenib 0.221 15.18 2.83 الجنب|Enif 21.736 9.88 2.38 الأنف|Alcyone 3.791 24.11 2.87 الثريا|Atlas 3.819 24.05 3.62 -|Electra 3.748 24.11 3.70 -|Maia 3.763 24.37 3.87 -|Merope 3.772 23.95 4.18 -|Taygeta 3.754 24.47 4.29 -|ZetaTau 5.627 21.14 3.0 -|GammaTau 4.330 15.63 3.65 -|DeltaTau 4.382 17.54 3.77 -|EpsTau 4.477 19.18 3.53 -|Theta2Tau 4.478 15.87 3.4 -|Alhena 6.629 16.40 1.92 الهنعة|Wezen 7.140 -26.39 1.83 الوزن|Mirzam 6.378 -17.96 1.98 المرزم|Aludra 7.402 -29.30 2.45 العذراء|DeltaCru 12.252 -58.75 2.79 -|Menkalinan 5.992 44.95 1.90 منكب ذي العنان|ThetaAur 5.995 37.21 2.62 -|IotaAur 4.950 33.17 2.69 -|Alnair 22.137 -46.96 1.74 النير|Menkar 3.038 4.09 2.54 المنخر|Rasalhague 17.582 12.56 2.07 رأس الحواء|KausAustralis 18.403 -34.38 1.85 القوس|Nunki 18.921 -26.30 2.05 -`
    .split('|').map((r) => { const [n, ra, dec, mag, ar] = r.split(' ').length > 5 ? [r.split(' ')[0], r.split(' ')[1], r.split(' ')[2], r.split(' ')[3], r.split(' ').slice(4).join(' ')] : r.split(' '); return { n, ra: +ra * 15, dec: +dec, mag: +mag, ar: ar === '-' ? '' : ar }; });
  const BY = Object.fromEntries(CAT.map((s) => [s.n, s]));
  const DISPLAY = { EtaLeo: 'Eta Leonis', EpsLeo: 'Epsilon Leonis', PiSco: 'Pi Scorpii', TauSco: 'Tau Scorpii', MuSco: 'Mu Scorpii', ZetaSco: 'Zeta Scorpii', EtaSco: 'Eta Scorpii', IotaSco: 'Iota Scorpii', KappaSco: 'Kappa Scorpii', DeltaCyg: 'Delta Cygni', ZetaTau: 'Zeta Tauri', GammaTau: 'Gamma Tauri', DeltaTau: 'Delta Tauri', EpsTau: 'Epsilon Tauri', Theta2Tau: 'Theta Tauri', DeltaCru: 'Delta Crucis', ThetaAur: 'Theta Aurigae', IotaAur: 'Iota Aurigae', KausAustralis: 'Kaus Australis' };
  const WARM = new Set(['Betelgeuse', 'Antares', 'Aldebaran', 'Arcturus', 'Pollux', 'Mirach', 'Kochab', 'Dubhe', 'Schedar', 'Alphard', 'Menkar']);
  const COOL = new Set(['Rigel', 'Spica', 'Vega', 'Sirius', 'Regulus', 'Achernar', 'Alcyone', 'Bellatrix', 'Hadar', 'Acrux', 'Altair']);

  const CON = [
    { en: 'Orion', ar: 'الجبار', l: 'Betelgeuse-Bellatrix Bellatrix-Mintaka Mintaka-Alnilam Alnilam-Alnitak Alnitak-Betelgeuse Alnitak-Saiph Mintaka-Rigel' },
    { en: 'Great Bear', ar: 'الدب الأكبر', l: 'Dubhe-Merak Merak-Phecda Phecda-Megrez Megrez-Dubhe Megrez-Alioth Alioth-Mizar Mizar-Alkaid' },
    { en: 'Cassiopeia', ar: 'ذات الكرسي', l: 'Caph-Schedar Schedar-Navi Navi-Ruchbah Ruchbah-Segin' },
    { en: 'Scorpion', ar: 'العقرب', l: 'Acrab-Dschubba Dschubba-PiSco Dschubba-Antares Antares-TauSco TauSco-Larawag Larawag-MuSco MuSco-ZetaSco ZetaSco-EtaSco EtaSco-Sargas Sargas-IotaSco IotaSco-KappaSco KappaSco-Shaula Shaula-Lesath' },
    { en: 'Swan', ar: 'الدجاجة', l: 'Deneb-Sadr Sadr-Albireo DeltaCyg-Sadr Sadr-Aljanah' },
    { en: 'Eagle', ar: 'العقاب', l: 'Tarazed-Altair Altair-Alshain' },
    { en: 'Pegasus', ar: 'الفرس الأعظم', l: 'Markab-Scheat Scheat-Alpheratz Alpheratz-Algenib Algenib-Markab Markab-Enif' },
    { en: 'Andromeda', ar: 'المرأة المسلسلة', l: 'Alpheratz-Mirach Mirach-Almach' },
    { en: 'Lion', ar: 'الأسد', l: 'Regulus-EtaLeo EtaLeo-Algieba Algieba-Adhafera Adhafera-Rasalas Rasalas-EpsLeo Algieba-Zosma Zosma-Denebola Denebola-Chertan Chertan-Regulus Zosma-Chertan' },
    { en: 'Bull', ar: 'الثور', l: 'GammaTau-DeltaTau DeltaTau-EpsTau EpsTau-Elnath GammaTau-Theta2Tau Theta2Tau-Aldebaran Aldebaran-ZetaTau' },
    { en: 'Pleiades', ar: 'الثريا', l: 'Alcyone-Atlas Alcyone-Electra Alcyone-Maia Alcyone-Merope Maia-Taygeta' },
    { en: 'Twins', ar: 'التوأمان', l: 'Castor-Pollux Pollux-Alhena' },
    { en: 'Great Dog', ar: 'الكلب الأكبر', l: 'Mirzam-Sirius Sirius-Adhara Adhara-Wezen Wezen-Aludra Sirius-Wezen' },
    { en: 'Southern Cross', ar: 'الصليب الجنوبي', l: 'Acrux-Gacrux Mimosa-DeltaCru' },
    { en: 'Charioteer', ar: 'ممسك الأعنة', l: 'Capella-Menkalinan Menkalinan-ThetaAur ThetaAur-Elnath Elnath-IotaAur IotaAur-Capella' },
  ].map((c) => { c.pairs = c.l.split(' ').map((p) => p.split('-').map((n) => BY[n])); c.stars = [...new Set(c.pairs.flat())]; return c; });

  const NOTE = {
    Canopus: { en: 'Suhail. Across Arabia, its first appearance before dawn in late summer is the traditional sign that the worst of the heat is over. From here it stays low over the southern dunes.', ar: 'سهيل. في أنحاء الجزيرة العربية يُعد ظهوره قبل الفجر في أواخر الصيف علامة تقليدية على انكسار الحر. ومن هنا يبقى منخفضًا فوق الكثبان الجنوبية.' },
    Sirius: { en: 'Al-Shiʿrā, the brightest star of the night sky. It flickers through every colour when it sits low over the sand.', ar: 'الشعرى، ألمع نجم في سماء الليل. يتلألأ بكل الألوان حين يكون منخفضًا فوق الرمال.' },
    Aldebaran: { en: 'From al-Dabarān, “the follower”: it follows the Pleiades across the sky every night.', ar: 'الدبران، أي التابع: يتبع الثريا عبر السماء كل ليلة.' },
    Betelgeuse: { en: 'From yad al-Jawzāʾ, “the hand of al-Jawzāʾ”, the old Arabic figure we now call Orion. A red supergiant.', ar: 'يد الجوزاء، وهي الصورة العربية القديمة لما نسميه الجبار. عملاق أحمر.' },
    Rigel: { en: 'From rijl al-jabbār, “the foot of the giant”. A blue-white supergiant.', ar: 'رجل الجبار. عملاق أزرق أبيض.' },
    Deneb: { en: 'From dhanab al-dajājah, “the tail of the hen”.', ar: 'ذنب الدجاجة.' },
    Altair: { en: 'From al-nasr al-ṭāʾir, “the flying eagle”.', ar: 'النسر الطائر.' },
    Vega: { en: 'From al-nasr al-wāqiʿ, “the swooping eagle”.', ar: 'النسر الواقع.' },
    Fomalhaut: { en: 'From fam al-ḥūt, “the mouth of the fish”. The lonely bright star of the autumn south.', ar: 'فم الحوت. النجم اللامع الوحيد في جنوب سماء الخريف.' },
    Algol: { en: 'From raʾs al-ghūl, “the demon’s head”. It dims noticeably every 2.9 days.', ar: 'رأس الغول. يخفت بوضوح كل 2.9 يوم.' },
    Achernar: { en: 'From ākhir al-nahr, “the end of the river”.', ar: 'آخر النهر.' },
    Polaris: { en: 'Al-Jady to desert navigators. It barely moves all night: face it and you face north.', ar: 'الجدي عند أدلّاء الصحراء. لا يكاد يتحرك طوال الليل: واجهه تواجه الشمال.' },
    Alcyone: { en: 'The brightest of al-Thurayyā, the Pleiades: a tight cluster you can count by eye on a dark night.', ar: 'ألمع نجوم الثريا: عنقود متقارب يمكن عدّ نجومه بالعين في ليلة مظلمة.' },
    Mizar: { en: 'From al-miʾzar, “the apron”. Sharp eyes can split it from its faint companion, Alcor.', ar: 'المئزر. يستطيع ذو البصر الحاد أن يميز رفيقه الخافت السها.' },
    Alnilam: { en: 'From al-niẓām, “the string of pearls”, the middle star of Orion’s belt.', ar: 'النظام، أي عقد اللؤلؤ، النجم الأوسط في حزام الجبار.' },
    Alnitak: { en: 'From al-niṭāq, “the girdle”.', ar: 'النطاق.' }, Mintaka: { en: 'From al-minṭaqa, “the belt”.', ar: 'المنطقة.' },
    Denebola: { en: 'From dhanab al-asad, “the lion’s tail”.', ar: 'ذنب الأسد.' }, Mirfak: { en: 'From al-mirfaq, “the elbow”.', ar: 'المرفق.' },
    Shaula: { en: 'From al-shawla, “the raised tail” of the scorpion.', ar: 'الشولة، ذنب العقرب المرفوع.' }, Alphard: { en: 'From al-fard, “the solitary one”.', ar: 'الفرد، أي الوحيد.' },
    Elnath: { en: 'From al-naṭḥ, “the butting”: the tip of the bull’s horn.', ar: 'النطح: طرف قرن الثور.' }, Hamal: { en: 'From al-ḥamal, “the lamb”.', ar: 'الحمل.' },
    Algenib: { en: 'From al-janb, “the side”.', ar: 'الجنب.' }, Enif: { en: 'From al-anf, “the nose” of the horse.', ar: 'أنف الفرس.' }, Schedar: { en: 'From al-ṣadr, “the breast”.', ar: 'الصدر.' },
    Dubhe: { en: 'From al-dubb, “the bear”.', ar: 'الدب.' }, Alkaid: { en: 'From al-qāʾid, “the leader”.', ar: 'القائد.' }, Menkar: { en: 'From al-minkhar, “the nostril”.', ar: 'المنخر.' },
  };
  const TX = {
    en: { tonight: 'Tonight', live: 'Live now', mag: 'Magnitude', up: (a, d) => `${a}° up in the ${d}`, low: 'below the horizon at this time', of: (c) => `One of the bright stars of the ${c}.`,
      bright: 'A bright star of the season.', sunset: 'Sunset', dark: 'Full dark', moon: 'Moon', lit: (n) => `${n}% lit`, waxing: 'waxing', waning: 'waning', moonDown: 'not up yet',
      upNow: (l) => `Up at this hour: ${l}.`, none: 'Turn the time on to see the sky.', in: (c, d) => `${c} in the ${d}`, hint: 'Drag, or use the left and right arrows, to turn the sky. Up and down arrows step through bright stars.',
      map: (t) => `Star map for the camp at ${t}.`, dirs: ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'], NESW: ['N', 'E', 'S', 'W'], visibleN: (n) => `${n} bright stars up`, moonLbl: 'Moon' },
    ar: { tonight: 'الليلة', live: 'مباشر الآن', mag: 'القدر', up: (a, d) => `على ارتفاع ${a}° جهة ${d}`, low: 'تحت الأفق في هذا الوقت', of: (c) => `من النجوم اللامعة في كوكبة ${c}.`,
      bright: 'نجم لامع في هذا الموسم.', sunset: 'الغروب', dark: 'الظلام التام', moon: 'القمر', lit: (n) => `مضاء ${n}%`, waxing: 'متزايد', waning: 'متناقص', moonDown: 'لم يشرق بعد',
      upNow: (l) => `في السماء الآن: ${l}.`, none: '', in: (c, d) => `${c} جهة ${d}`, hint: 'اسحب أو استخدم السهمين الأيمن والأيسر لتدوير السماء، والسهمين الأعلى والأسفل للتنقل بين النجوم اللامعة.',
      map: (t) => `خريطة النجوم للمخيم عند ${t}.`, dirs: ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'], NESW: ['ش', 'ق', 'ج', 'غ'], visibleN: (n) => `${n} نجمًا لامعًا ظاهرًا`, moonLbl: 'القمر' },
  };
  const X = (k, ...a) => { const v = TX[S.state.lang][k]; return typeof v === 'function' ? v(...a) : v; };

  // ---------- astronomy ----------
  const jd = (ms) => ms / 86400000 + 2440587.5;
  const lst = (ms) => { const d = jd(ms) - 2451545; return (((280.46061837 + 360.98564736629 * d + LON) % 360) + 360) % 360; };
  function altaz(ra, dec, L) {
    const H = (L - ra) * D2R, d = dec * D2R, la = LAT * D2R;
    const sa = Math.sin(d) * Math.sin(la) + Math.cos(d) * Math.cos(la) * Math.cos(H);
    const alt = Math.asin(sa);
    let az = Math.acos(Math.max(-1, Math.min(1, (Math.sin(d) - sa * Math.sin(la)) / (Math.cos(alt) * Math.cos(la)))));
    if (Math.sin(H) > 0) az = 2 * Math.PI - az;
    return [alt * R2D, az * R2D];
  }
  const eq = (lam, bet) => { const e = 23.439 * D2R, l = lam * D2R, b = bet * D2R; return [((Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)) * R2D) + 360) % 360, Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l)) * R2D]; };
  function sunPos(ms) { const n = jd(ms) - 2451545, L = 280.46 + 0.9856474 * n, g = (357.528 + 0.9856003 * n) * D2R; const lam = L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g); return { lam, rd: eq(lam, 0) }; }
  function moonPos(ms) {
    const d = jd(ms) - 2451545;
    const L = 218.316 + 13.176396 * d, M = (134.963 + 13.064993 * d) * D2R, F = (93.272 + 13.22935 * d) * D2R;
    const lam = L + 6.289 * Math.sin(M), bet = 5.128 * Math.sin(F);
    const el = (((lam - sunPos(ms).lam) % 360) + 360) % 360;
    return { rd: eq(lam, bet), illum: (1 - Math.cos(el * D2R)) / 2, waxing: el < 180 };
  }
  const sunAlt = (ms) => { const [ra, dec] = sunPos(ms).rd; return altaz(ra, dec, lst(ms))[0]; };
  function crossing(fromMs, toMs, target) {
    let prev = sunAlt(fromMs);
    for (let t = fromMs + 120000; t <= toMs; t += 120000) { const a = sunAlt(t); if (prev >= target && a < target) return t; prev = a; }
    return null;
  }

  // ---------- time ----------
  const omanParts = (ms) => { const d = new Date(ms + TZ * 3600000); return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), h: d.getUTCHours(), mi: d.getUTCMinutes() }; };
  const nowMs = Date.now(), np = omanParts(nowMs);
  const baseDay = Date.UTC(np.y, np.m, np.d) - (np.h < 6 ? 86400000 : 0);
  const baseMs = baseDay + (18 - TZ) * 3600000;              // 18:00 in Oman, tonight
  const range = $('[data-sky-range]'), out = $('[data-sky-out]'), dateEl = $('[data-sky-date]'), liveDot = $('[data-live]');
  const isNightNow = np.h >= 18 || np.h < 6;
  const nowStep = Math.round((nowMs - baseMs) / 900000);
  range.value = isNightNow ? Math.max(0, Math.min(48, nowStep)) : 12;
  const tAt = () => baseMs + (+range.value) * 900000;
  const hhmm = (ms) => { const p = omanParts(ms); return `${String(p.h).padStart(2, '0')}:${String(p.mi).padStart(2, '0')}`; };

  // decorative faint stars fixed on the sky
  let sd = 3; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const FAINT = Array.from({ length: 520 }, () => ({ ra: r() * 360, dec: Math.asin(r() * 2 - 1) * R2D, mag: 3.9 + r() * 1.8 }));

  // ---------- drawing ----------
  const ctx = canvas.getContext('2d');
  let W = 0, rot = 0, vel = 0, sel = null, view = [], raf = 0;
  const dirName = (az) => X('dirs')[Math.round(az / 45) % 8];
  const pName = (s) => (S.state.lang === 'ar' && s.ar ? s.ar : (DISPLAY[s.n] || s.n));
  function proj(alt, az) {
    const R = W / 2 - W * 0.06, rr = R * (90 - alt) / 90, a = (az + rot) * D2R;
    return [W / 2 - rr * Math.sin(a), W / 2 - rr * Math.cos(a)];
  }
  function size() {
    const css = canvas.clientWidth; if (!css) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = css; canvas.width = Math.round(css * dpr); canvas.height = Math.round(css * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
  }
  function draw() {
    if (!W) return;
    const t = tAt(), L = lst(t), c = W / 2, R = c - W * 0.06;
    ctx.clearRect(0, 0, W, W);
    // sky disc, slightly lighter towards a twilight horizon
    const sa = sunAlt(t), tw = Math.max(0, Math.min(1, (sa + 18) / 18));
    const g = ctx.createRadialGradient(c, c, 0, c, c, R);
    g.addColorStop(0, '#11103a'); g.addColorStop(0.75, '#1a1850'); g.addColorStop(1, tw > 0 ? `rgba(${110 + 120 * tw | 0},${70 + 50 * tw | 0},${110 | 0},1)` : '#26245e');
    ctx.fillStyle = '#07061a'; ctx.fillRect(0, 0, W, W);
    ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2); ctx.clip();
    // altitude rings
    ctx.strokeStyle = 'rgba(247,240,227,.09)'; ctx.lineWidth = 1; ctx.setLineDash([2, 5]);
    [30, 60].forEach((a) => { ctx.beginPath(); ctx.arc(c, c, R * (90 - a) / 90, 0, Math.PI * 2); ctx.stroke(); });
    ctx.setLineDash([]);
    const vis = 1 - tw * 0.85;
    // faint stars
    ctx.fillStyle = '#e8e4ff';
    for (const s of FAINT) { const [al, az] = altaz(s.ra, s.dec, L); if (al < 0) continue; const [x, y] = proj(al, az); ctx.globalAlpha = (0.15 + (5.7 - s.mag) * 0.18) * vis; ctx.fillRect(x, y, 1.1, 1.1); }
    ctx.globalAlpha = 1;
    // positions
    view = [];
    const pos = new Map();
    for (const s of CAT) { const [al, az] = altaz(s.ra, s.dec, L); const [x, y] = proj(al, az); pos.set(s, { al, az, x, y }); }
    // constellation lines + names
    ctx.lineWidth = 1;
    for (const k of CON) {
      ctx.strokeStyle = 'rgba(243,168,111,.38)'; ctx.beginPath();
      for (const [a, b] of k.pairs) { const pa = pos.get(a), pb = pos.get(b); if (pa.al < -1 || pb.al < -1) continue; ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); }
      ctx.stroke();
      const up = k.stars.map((s) => pos.get(s)).filter((p) => p.al > 4);
      if (up.length >= Math.ceil(k.stars.length * 0.6) && k.en !== 'Pleiades' && (W >= 440 || k.stars.length > 4)) {
        const mx = up.reduce((s, p) => s + p.x, 0) / up.length, my = up.reduce((s, p) => s + p.y, 0) / up.length;
        ctx.fillStyle = 'rgba(248,197,151,.72)'; ctx.font = `600 ${Math.max(9, W * 0.018)}px ${S.state.lang === 'ar' ? 'Tajawal' : '"Albert Sans"'},sans-serif`;
        ctx.textAlign = 'center'; ctx.fillText(S.state.lang === 'ar' ? k.ar : k.en.toUpperCase(), mx, my + W * 0.045);
      }
    }
    // stars
    for (const s of CAT) {
      const p = pos.get(s); if (p.al < 0) continue;
      const rr = Math.max(0.8, (3.4 - s.mag * 0.75)) * (W / 560);
      const col = WARM.has(s.n) ? '#ffd2a8' : COOL.has(s.n) ? '#d8e2ff' : '#fff7ea';
      if (s.mag < 1.6) { const gg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr * 4.5); gg.addColorStop(0, 'rgba(255,240,220,.38)'); gg.addColorStop(1, 'rgba(255,240,220,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(p.x, p.y, rr * 4.5, 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = Math.min(1, 0.5 + vis * 0.6) * (p.al < 4 ? 0.6 : 1);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      view.push({ s, ...p });
      if (s.mag < (W < 440 ? 0.2 : 0.9) || s === sel) {
        ctx.fillStyle = s === sel ? '#f8c597' : 'rgba(247,240,227,.85)'; ctx.font = `${s === sel ? 700 : 500} ${Math.max(10, W * 0.02)}px ${S.state.lang === 'ar' ? 'Tajawal' : '"Albert Sans"'},sans-serif`;
        ctx.textAlign = 'left'; if (S.state.lang === 'ar') ctx.direction = 'rtl';
        ctx.fillText(pName(s), p.x + rr + 5, p.y - rr - 3); ctx.direction = 'inherit';
      }
    }
    // moon
    const mp = moonPos(t), [mal, maz] = altaz(mp.rd[0], mp.rd[1], L);
    if (mal > 0) {
      const [x, y] = proj(mal, maz), mr = W * 0.022;
      const gg = ctx.createRadialGradient(x, y, 0, x, y, mr * 5); gg.addColorStop(0, 'rgba(255,250,235,.35)'); gg.addColorStop(1, 'rgba(255,250,235,0)');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, mr * 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2a2756'; ctx.beginPath(); ctx.arc(x, y, mr, 0, Math.PI * 2); ctx.fill();
      // lit part: terminator as an ellipse
      const k = 1 - 2 * mp.illum, side = mp.waxing ? 1 : -1;
      ctx.fillStyle = '#f7efdc'; ctx.beginPath();
      ctx.arc(x, y, mr, -Math.PI / 2, Math.PI / 2, side < 0);
      ctx.ellipse(x, y, Math.abs(k) * mr, mr, 0, Math.PI / 2, -Math.PI / 2, (k > 0) === (side > 0));
      ctx.fill();
      ctx.fillStyle = 'rgba(247,240,227,.8)'; ctx.font = `500 ${Math.max(10, W * 0.019)}px ${S.state.lang === 'ar' ? 'Tajawal' : '"Albert Sans"'},sans-serif`; ctx.textAlign = 'center';
      ctx.fillText(X('moonLbl'), x, y + mr + W * 0.03);
    }
    // selection ring
    if (sel) { const p = pos.get(sel); if (p.al >= 0) { ctx.strokeStyle = '#f3a86f'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, 11, 0, Math.PI * 2); ctx.stroke(); } }
    ctx.restore();
    // horizon ring + compass
    ctx.strokeStyle = 'rgba(243,168,111,.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(c, c, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(247,240,227,.25)'; ctx.lineWidth = 1;
    for (let a = 0; a < 360; a += 15) { const [x1, y1] = proj(0, a), rr = (a % 90 ? 4 : 9), ang = (a + rot) * D2R; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - rr * Math.sin(ang), y1 - rr * Math.cos(ang)); ctx.stroke(); }
    const nesw = X('NESW');
    [0, 90, 180, 270].forEach((a, i) => {
      const ang = (a + rot) * D2R, rr = R + W * 0.032;
      ctx.fillStyle = i === 0 ? '#f3a86f' : '#d9d3ee'; ctx.font = `700 ${Math.max(11, W * 0.024)}px "Albert Sans",Tajawal,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(nesw[i], c - rr * Math.sin(ang), c - rr * Math.cos(ang));
    });
    ctx.textBaseline = 'alphabetic';
    if (!sel) pickDefault();
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };

  // ---------- text panels ----------
  const info = $('[data-sky-info]'), facts = $('[data-sky-facts]'), upEl = $('[data-sky-up]');
  function pickDefault() {
    const up = view.filter((v) => v.al > 3);
    const pref = ['Canopus', 'Sirius', 'Aldebaran', 'Vega', 'Altair', 'Arcturus', 'Capella'];
    const f = pref.map((n) => up.find((v) => v.s.n === n)).find(Boolean) || up.sort((a, b) => a.s.mag - b.s.mag)[0];
    if (f) select(f.s, false);
  }
  function conOf(s) { return CON.find((k) => k.stars.includes(s) && k.en !== 'Pleiades') || (s.n === 'Alcyone' ? CON.find((k) => k.en === 'Pleiades') : null); }
  function select(s, redraw = true) {
    sel = s;
    const v = view.find((x) => x.s === s);
    const k = conOf(s);
    const where = v && v.al >= 0 ? X('up', Math.round(v.al), dirName(v.az)) : X('low');
    const note = NOTE[s.n] ? S.L(NOTE[s.n]) : (k ? X('of', S.L(k)) : X('bright'));
    const arName = s.ar && S.state.lang === 'en' ? `<span lang="ar">${s.ar}</span>` : '';
    info.innerHTML = `<b>${pName(s)}${arName}</b><p>${note}</p><p>${X('mag')} ${s.mag.toFixed(1)} · ${where}</p>`;
    if (redraw) req();
  }
  function texts() {
    const t = tAt();
    out.textContent = hhmm(t);
    const live = isNightNow && Math.abs(+range.value - nowStep) < 1;
    liveDot.hidden = !live;
    const dt = new Date(baseMs + TZ * 3600000);
    const dfmt = new Intl.DateTimeFormat(S.state.lang === 'ar' ? 'ar-OM-u-nu-latn' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(dt);
    dateEl.textContent = `${live ? X('live') : X('tonight')} · ${dfmt}`;
    range.setAttribute('aria-valuetext', `${hhmm(t)}, ${dfmt}`);
    const L = lst(t);
    // facts
    const ss = crossing(baseMs - 3 * 3600000, baseMs + 4 * 3600000, -0.833), dk = crossing(baseMs - 2 * 3600000, baseMs + 5 * 3600000, -18);
    const mp = moonPos(t), [mal] = altaz(mp.rd[0], mp.rd[1], L);
    const bright = CAT.filter((s) => s.mag < 2.5 && altaz(s.ra, s.dec, L)[0] > 0).length;
    facts.innerHTML = `<span>${X('sunset')} <b>${ss ? hhmm(ss) : '—'}</b></span><span>${X('dark')} <b>${dk ? hhmm(dk) : '—'}</b></span><span>${X('moon')} <b>${X('lit', Math.round(mp.illum * 100))}</b>, ${mp.waxing ? X('waxing') : X('waning')}${mal < 0 ? ' · ' + X('moonDown') : ''}</span><span><b>${X('visibleN', bright)}</b></span>`;
    const ups = CON.filter((k) => k.en !== 'Pleiades').map((k) => { const p = k.stars.map((s) => altaz(s.ra, s.dec, L)); const up = p.filter((q) => q[0] > 8); if (up.length < Math.ceil(p.length * 0.6)) return null; const az = Math.atan2(up.reduce((a, q) => a + Math.sin(q[1] * D2R), 0), up.reduce((a, q) => a + Math.cos(q[1] * D2R), 0)) * R2D; const alt = up.reduce((a, q) => a + q[0], 0) / up.length; return { k, az: (az + 360) % 360, alt }; }).filter(Boolean).sort((a, b) => b.alt - a.alt).slice(0, 5);
    const list = ups.map((u) => X('in', S.L(u.k), dirName(u.az))).join(S.state.lang === 'ar' ? '، ' : ', ');
    upEl.textContent = ups.length ? X('upNow', list) : '';
    canvas.setAttribute('aria-label', `${X('map', hhmm(t))} ${upEl.textContent} ${X('hint')}`);
    if (sel) select(sel, false);
  }

  // ---------- interaction ----------
  let drag = null;
  const angleAt = (e) => { const b = canvas.getBoundingClientRect(); return Math.atan2(e.clientX - b.left - b.width / 2, e.clientY - b.top - b.height / 2) * R2D; };
  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); drag = { a: angleAt(e), x: e.clientX, y: e.clientY, moved: 0, t: performance.now() }; vel = 0; });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const a = angleAt(e); let d = a - drag.a; if (d > 180) d -= 360; if (d < -180) d += 360;
    // dragging clockwise on screen turns the sky clockwise
    rot -= d; drag.a = a; drag.moved += Math.hypot(e.movementX || 0, e.movementY || 0);
    const now = performance.now(); vel = -d / Math.max(8, now - drag.t) * 16; drag.t = now;
    req();
  });
  const end = (e) => {
    if (!drag) return;
    const moved = drag.moved + Math.hypot(e.clientX - drag.x, e.clientY - drag.y) * (drag.moved ? 0 : 1);
    drag = null;
    if (moved < 6) {
      const b = canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
      let best = null, bd = 22;
      for (const v of view) { const d = Math.hypot(v.x - x, v.y - y) - (3 - v.s.mag); if (d < bd) { bd = d; best = v; } }
      if (best) select(best.s);
    } else if (!S.reduce() && Math.abs(vel) > 0.2) {
      const spin = () => { vel *= 0.94; rot += vel; req(); if (Math.abs(vel) > 0.05 && !drag) requestAnimationFrame(spin); };
      requestAnimationFrame(spin);
    }
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', () => { drag = null; });
  canvas.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === 'ArrowLeft' || k === 'ArrowRight') { rot += (k === 'ArrowLeft' ? -10 : 10); e.preventDefault(); req(); }
    else if (k === 'ArrowUp' || k === 'ArrowDown') {
      e.preventDefault();
      const list = view.filter((v) => v.al > 2 && v.s.mag < 2.1).sort((a, b) => a.s.mag - b.s.mag);
      if (!list.length) return;
      let i = list.findIndex((v) => v.s === sel); i = (i + (k === 'ArrowDown' ? 1 : -1) + list.length) % list.length;
      select(list[i].s);
    }
  });
  $$('[data-rot]').forEach((b) => b.addEventListener('click', () => { const v = b.dataset.rot; if (v === 'reset') rot = 0; else rot += +v; req(); }));
  range.addEventListener('input', () => { texts(); req(); });
  S.on('lang', () => { texts(); req(); });
  new ResizeObserver(size).observe(canvas);
  texts(); size();
})();
