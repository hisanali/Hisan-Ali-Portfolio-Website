// Tannour: everything around the film. Captions and chapters, the tasting-menu and seat panels,
// the illustrated film used without WebGL, and the menu, story, private room, gifts and booking.
(() => {
  'use strict';
  const TT = window.TT, S = TT.state, html = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const el = (tag, cls, h) => { const e = document.createElement(tag); if (cls) e.className = cls; if (h != null) e.innerHTML = h; return e; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const stage = $('#stage');

  /* ---------- language ---------- */
  const AR = {
    skip: 'انتقل إلى القائمة', nFilm: 'الفيلم', nMenu: 'القائمة', nStory: 'التنّور', nChef: 'الطاهي والمنتجون', nPrivate: 'الغرفة الخاصة', nGifts: 'بطاقات الهدايا', cReserve: 'احجز مقعدًا',
    hEye: 'طاولة الطاهي · شاطئ القرم، مسقط', hTitle: 'عشرة مقاعد. نار واحدة.', hLead: 'سبعة أطباق تُطهى في تنّور من الفخار، ويقدّمها عبر الطاولة الطاهي الذي أعدّها. مرّر للأسفل لتدخل من الشارع.', hIn: 'ادخل',
    mpH: 'قائمة التذوق الخاصة بك', mpDiet: 'احتياجات غذائية', dVeg: 'نباتي', dNuts: 'بلا مكسرات', dShell: 'بلا قشريات', mpPair: 'مشروبات مرافقة، بلا كحول', mpTurn: 'اسحب الطبق لتدويره', mpSeat: 'اختر مقعدك',
    spH: 'مقعدك عند الطاولة', kFree: 'متاح', kTaken: 'محجوز', kYou: 'مقعدك', spGo: 'تابع إلى الحجز', skipF: 'تخطَّ الفيلم',
    filmSr: 'هذا الفيلم قصة مصوّرة. كل ما يعرضه، القائمة كاملة والتعديلات الغذائية والمشروبات والمقاعد، موجود أيضًا في الأقسام التالية.',
    mEye: 'سبعة أطباق · ٤٨ ر.ع. للضيف', mTitle: 'قائمة التذوق', mLead: 'قائمة واحدة للطاولة كلها، تتغير مع المواسم. أخبرنا بما لا تأكله وسيتغير الطبق معك.', mNote: 'كل المشروبات المرافقة بلا كحول: شاي يُحضَّر أمامك، وعصائر طازجة، وكمبوتشا من صنعنا.',
    sEye: 'حكاية التنّور', sTitle: 'فرن أقدم من القائمة', sP1: 'التنّور فرن من الفخار، أعرض من الأسفل منه في الأعلى. بُني تنّورنا باليد في وسط المطبخ، وتُشعل ناره عند الظهر بخشب السمر.', sP2: 'مع الجلسة الأولى تصبح جدرانه حارّة بما يكفي لخبز الرغيف في تسعين ثانية. ومع مرور المساء تنخفض الحرارة فيطهو أطباقًا ألطف، حتى يدخل لحم الضأن عند منتصف الليل لليوم التالي.',
    d1: 'إشعال النار', d2: 'خبز المساء', d3: 'الجلسة الأولى', d4: 'الجلسة الثانية', d5: 'يدخل لحم الضأن', hLabel: 'حرارة الفرن خلال المساء',
    cEye: 'الطاهي', cTitle: 'تُطهى وتُقدَّم بالأيدي نفسها', cQuote: '«أردت مطبخًا بلا جدار بين النار ومن يأكل منها. ترى خبزك يُلصق على الفخار، وأرى وجهك حين تتذوقه.»', cWho: 'رئيس الطهاة والمالك، طاهٍ خيالي لهذا العرض',
    cBio: 'تدرّب في مطابخ الفنادق في الخليج، ثم أمضى ثلاث سنوات يطهو على الحطب في الجبال. تنّور هو مطعمه الأول: عشرة مقاعد، وقائمة واحدة، وجلستان كل ليلة.',
    pTitle: 'الناس وراء الأطباق', p1: 'قوارب قريات', p1x: 'كنعد يُصطاد بالخيط، يصل صباحًا ويُقدَّم على الطاولة مساءً.', p2: 'مزرعة تمر عائلية قرب نزوى', p2x: 'تمر الخلاص للطبق الأخير، والدبس الذي نلمّع به الجزر.',
    p3: 'حليب الماعز من الباطنة', p3x: 'نصنع منه اللبن والزبدة وآيس الهيل كل صباح.', p4: 'مدرجات الورد في الجبل الأخضر', p4x: 'ماء ورد يُقطَّر في الربيع، للحلوى ولكمبوتشا الورد.', pNote: 'الطاهي والمنتجون شخصيات خيالية لهذا العرض.',
    rEye: 'غرفة الطعام الخاصة', rTitle: 'غرفة الجمر', rLead: 'طاولة طويلة لثمانية إلى أربعة عشر ضيفًا، خلف صالة الطعام، تطل على النار عبر جدار زجاجي. يطهو الطاهي قائمة لطاولتكم وحدها.',
    r1: 'قائمة نكتبها معك قبل أسبوع', r2: 'مضيف خاص وخدمة مشروبات مرافقة', r3: 'حد أدنى للإنفاق ٦٥٠ ر.ع. للغرفة', r4: 'غداء أيام الجمعة والسبت أيضًا',
    rFormT: 'استفسر عن الغرفة', rDate: 'التاريخ المفضّل', rGuests: 'عدد الضيوف', fName: 'اسمك', fContact: 'الهاتف أو البريد الإلكتروني', rSend: 'أرسل الاستفسار', demo: 'عرض تجريبي: لا يُرسَل أي شيء.',
    rOkT: 'شكرًا لك، سنتواصل معك', rOkX: 'في الموقع الحقيقي يصل هذا إلى مضيف المناسبات، فيرد خلال يوم بقوائم مقترحة ويحجز تاريخك مبدئيًا.',
    gEye: 'بطاقات الهدايا', gTitle: 'أهدِ أحدًا مقعدًا بجانب النار', gLead: 'اختر عشاءً أو مبلغًا، واكتب رسالة، وشاهد البطاقة كما ستصلهم.', gcK: 'هدية من تنّور', gChoose: 'اختر الهدية',
    gTo: 'إلى', gFrom: 'من', gMsg: 'رسالة على البطاقة', gHow: 'كيف تصل؟', gEmail: 'برسالة، الآن', gPrint: 'بطاقة مطبوعة، تُستلم من المطعم', gNote: 'لا تُطلب أي بيانات بطاقة في هذا العرض.',
    gOkT: 'بطاقة الهدية جاهزة', gOkX: 'في الموقع الحقيقي تدفع عبر صفحة دفع آمنة، ثم تُرسل البطاقة أو تُطبع للاستلام.', demoPay: 'عرض تجريبي: لا يُرسَل أي شيء ولا يُخصم أي مبلغ.',
    bEye: 'جلستان، من الثلاثاء إلى الأحد', bTitle: 'احجز عند الطاولة', bLead: 'عشرة مقاعد في كل جلسة. اختر ليلة ومقاعدك وأي شيء يجب أن نعرفه.', bDay: 'الليلة', bSit: 'الجلسة', bGuests: 'عدد الضيوف',
    bBig: 'لسبعة ضيوف أو أكثر، اطّلع على الغرفة الخاصة.', bSeats: 'المقاعد عند الطاولة', b3d: 'شاهد الطاولة بالأبعاد الثلاثة', bNotes: 'شيء آخر؟ حساسية، مقعد قرب الفرن…', bOcc: 'المناسبة',
    o0: 'بلا مناسبة', o1: 'عيد ميلاد', o2: 'ذكرى زواج', o3: 'عشاء عمل', o4: 'طلب زواج (سنساعدك بهدوء)', sumT: 'أمسيتك', bSend: 'اطلب هذا الحجز',
    bOkT: 'مقاعدك محجوزة مبدئيًا', bOkX: 'في الموقع الحقيقي يصلك رابط آمن لدفع العربون، ثم تأكيد برسالة فيه قائمة ليلتك وكيف تجد الباب.', bAgain: 'عدّل التفاصيل',
    addr: 'طريق ٢٨١٧، شاطئ القرم، مسقط.', fict: 'عنوان خيالي لهذا العرض.', hours1: 'من الثلاثاء إلى الأحد · ٦:٠٠ و٨:٤٥ مساءً', hours2: 'مغلق أيام الاثنين',
  };
  const T = {
    en: {
      course: 'Course', of: 'of', changed: 'Changed for', veg: 'vegetarian', nonuts: 'no nuts', noshell: 'no shellfish', perGuest: 'a guest', none: 'None', seat: 'Seat', seats: 'Seats',
      guests: (n) => `${n} guest${n === 1 ? '' : 's'}`, free: 'free', takenW: 'taken', yours: 'yours', see3d: 'See it in 3D',
      pickN: (n) => `Tap a free seat. We'll keep ${n} seat${n === 1 ? '' : 's'} together.`, chosen: (l) => `Seats ${l} are yours for now.`, chosen1: (l) => `Seat ${l} is yours for now.`,
      isTaken: (i) => `Seat ${i} is already taken on this sitting.`, noRoom: (n, i) => `There aren't ${n} free seats together around seat ${i}. Try another seat or the other sitting.`,
      cleared: 'Your seats were taken on that sitting, so please choose again.', seatLeft: (n) => `${n} seat${n === 1 ? '' : 's'} left`, closed: 'Closed',
      menuTotal: (a, b) => `Per guest: <b>${a}</b>${b ? ` + ${b} pairing` : ''}`, drinkWith: 'With this course:',
      menuLine: 'Tasting menu', pairLine: 'Pairing', total: 'Total', night: 'Night', sitting: 'Sitting', guestsL: 'Guests', seatsL: 'Seats', notChosen: 'Not chosen yet', changes: 'Menu changes',
      dep: (d, b) => `Deposit today: <b>${d}</b>, taken off your bill. Balance on the night: ${b}.`, depNote: 'On a live site the deposit is paid by secure link. No card details are asked for here.',
      eSeats: (n) => `Please choose ${n} seat${n === 1 ? '' : 's'} at the counter.`, eName: 'Please add your name.', eContact: 'Please add a phone number or email so we can confirm.',
      ref: 'Reference', okSum: (d, s, n, seats) => `${d}, ${s}. ${n}, at seat${seats.includes(',') ? 's' : ''} ${seats}.`,
      prEst: (n, t) => `Set menu for ${n}: about ${t}, at OMR 65 a guest.`, prMin: (n) => `For ${n}, the room's minimum spend of OMR 650 applies.`, prDate: 'Please choose a date.', prOk: (n, d) => `A table for ${n} on ${d}. Your enquiry is noted.`,
      gBuy: (v) => `Buy this gift card · ${v}`, gVal: (v) => v, gToL: (n) => (n ? `For ${n}` : 'For someone special'), gFromL: (n) => (n ? `, from ${n}` : ''), gErr: 'Please fill in who it is for and who it is from.', gOk: (v, n) => `${v} for ${n}. Code`,
      caps: {
        door: ['Way 2817 · Shatti Al Qurum', 'A door in a stone wall', 'No sign but the brass letters. Ring once; the door is already open.'],
        room: ['The dining room', 'Kahwa and dates first', 'Every evening starts here under copper lamps while the counter is laid.'],
        pass: ['The pass', 'Every plate crosses here', 'Under the heat lamps, checked by the chef, on its way to you.'],
        tannour: ['The tannour', 'Clay, samr wood and a fire lit at noon', 'Bread cooks on its walls in ninety seconds. The lamb stays in all night.'],
        plate: ['First course', 'It plates itself as you scroll', 'Tannour bread, cultured butter and za’atar oil, set down in front of you.'],
      },
      heat: [['12:00 · about 450 °C', 'The fire is lit. For the first hours only the clay cooks, soaking up heat.'], ['16:00 · about 400 °C', 'Bread: pressed onto the wall, ready in ninety seconds.'], ['18:00 · about 320 °C', 'Prawns and carrots go straight over the embers.'], ['20:45 · about 250 °C', 'Cauliflower and aubergine roast slowly in the falling heat.'], ['00:00 · about 160 °C', 'The lamb goes in, wrapped in palm leaf, until tomorrow evening.']],
      gifts: [['dinner', 'Dinner for two', 'The tasting menu at the counter', 96], ['dinnerp', 'Dinner for two, with tea', 'Menu and the tea flight', 120], ['50', 'OMR 50', 'Any evening, any spend', 50], ['100', 'OMR 100', 'Any evening, any spend', 100]],
    },
    ar: {
      course: 'الطبق', of: 'من', changed: 'معدّل لـ', veg: 'النباتيين', nonuts: 'بلا مكسرات', noshell: 'بلا قشريات', perGuest: 'للضيف', none: 'بلا', seat: 'مقعد', seats: 'المقاعد',
      guests: (n) => (n === 1 ? 'ضيف واحد' : n === 2 ? 'ضيفان' : `${n} ضيوف`), free: 'متاح', takenW: 'محجوز', yours: 'مقعدك', see3d: 'شاهده بالأبعاد الثلاثة',
      pickN: (n) => `اختر مقعدًا متاحًا. سنحجز ${n === 1 ? 'مقعدًا واحدًا' : n === 2 ? 'مقعدين متجاورين' : n + ' مقاعد متجاورة'}.`, chosen: (l) => `المقاعد ${l} لك الآن.`, chosen1: (l) => `المقعد ${l} لك الآن.`,
      isTaken: (i) => `المقعد ${i} محجوز في هذه الجلسة.`, noRoom: (n, i) => `لا توجد ${n} مقاعد متاحة متجاورة حول المقعد ${i}. جرّب مقعدًا آخر أو الجلسة الأخرى.`,
      cleared: 'حُجزت مقاعدك في تلك الجلسة، فاختر من جديد.', seatLeft: (n) => `${n} مقاعد متبقية`, closed: 'مغلق',
      menuTotal: (a, b) => `للضيف: <b>${a}</b>${b ? ` + ${b} للمشروبات` : ''}`, drinkWith: 'مع هذا الطبق:',
      menuLine: 'قائمة التذوق', pairLine: 'المشروبات المرافقة', total: 'المجموع', night: 'الليلة', sitting: 'الجلسة', guestsL: 'الضيوف', seatsL: 'المقاعد', notChosen: 'لم تُختر بعد', changes: 'تعديلات القائمة',
      dep: (d, b) => `العربون اليوم: <b>${d}</b>، يُخصم من فاتورتك. المتبقي في الليلة: ${b}.`, depNote: 'في الموقع الحقيقي يُدفع العربون عبر رابط آمن. لا تُطلب هنا أي بيانات بطاقة.',
      eSeats: (n) => `اختر ${n} ${n === 1 ? 'مقعدًا' : 'مقاعد'} عند الطاولة.`, eName: 'أضف اسمك من فضلك.', eContact: 'أضف رقم هاتف أو بريدًا إلكترونيًا لنؤكد الحجز.',
      ref: 'رقم الحجز', okSum: (d, s, n, seats) => `${d}، ${s}. ${n}، في المقاعد ${seats}.`,
      prEst: (n, t) => `قائمة لـ ${n} ضيوف: حوالي ${t}، بسعر ٦٥ ر.ع. للضيف.`, prMin: (n) => `لـ ${n} ضيوف يُطبَّق الحد الأدنى للغرفة وهو ٦٥٠ ر.ع.`, prDate: 'اختر تاريخًا من فضلك.', prOk: (n, d) => `طاولة لـ ${n} ضيوف في ${d}. سُجّل استفسارك.`,
      gBuy: (v) => `اشترِ بطاقة الهدية · ${v}`, gVal: (v) => v, gToL: (n) => (n ? `إلى ${n}` : 'إلى شخص عزيز'), gFromL: (n) => (n ? `، من ${n}` : ''), gErr: 'اكتب لمن الهدية وممّن.', gOk: (v, n) => `${v} إلى ${n}. الرمز`,
      caps: {
        door: ['طريق ٢٨١٧ · شاطئ القرم', 'باب في جدار من الحجر', 'لا لافتة سوى الحروف النحاسية. اطرق مرة واحدة؛ الباب مفتوح أصلًا.'],
        room: ['صالة الطعام', 'القهوة والتمر أولًا', 'كل أمسية تبدأ هنا تحت مصابيح النحاس بينما تُجهَّز الطاولة.'],
        pass: ['ممرّ الأطباق', 'كل طبق يمر من هنا', 'تحت مصابيح التدفئة، يراجعه الطاهي، في طريقه إليك.'],
        tannour: ['التنّور', 'فخار وخشب السمر ونار أُشعلت ظهرًا', 'يُخبز الرغيف على جدرانه في تسعين ثانية، ويبقى الضأن فيه طوال الليل.'],
        plate: ['الطبق الأول', 'يكتمل الطبق وأنت تمرّر', 'خبز التنّور وزبدة مخمّرة وزيت بالزعتر، أمامك مباشرة.'],
      },
      heat: [['١٢:٠٠ · حوالي ٤٥٠ درجة', 'تُشعل النار. في الساعات الأولى لا يطهو إلا الفخار وهو يختزن الحرارة.'], ['١٦:٠٠ · حوالي ٤٠٠ درجة', 'الخبز: يُلصق على الجدار وينضج في تسعين ثانية.'], ['١٨:٠٠ · حوالي ٣٢٠ درجة', 'الروبيان والجزر مباشرة فوق الجمر.'], ['٢٠:٤٥ · حوالي ٢٥٠ درجة', 'القرنبيط والباذنجان يُشويان ببطء مع انخفاض الحرارة.'], ['٠٠:٠٠ · حوالي ١٦٠ درجة', 'يدخل الضأن ملفوفًا بسعف النخيل حتى مساء الغد.']],
      gifts: [['dinner', 'عشاء لشخصين', 'قائمة التذوق عند الطاولة', 96], ['dinnerp', 'عشاء لشخصين مع الشاي', 'القائمة ومرافقة الشاي', 120], ['50', '٥٠ ر.ع.', 'أي أمسية، أي طلب', 50], ['100', '١٠٠ ر.ع.', 'أي أمسية، أي طلب', 100]],
    },
  };
  let lang = 'en';
  const t = (k) => T[lang][k];
  const money = (n) => (lang === 'ar' ? `${n} ر.ع.` : `OMR ${n}`);
  const hooks = [];
  function applyLang() {
    html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr'; S.lang = lang;
    $$('[data-i]').forEach((e) => { if (e._en == null) e._en = e.textContent; e.textContent = lang === 'ar' && AR[e.dataset.i] ? AR[e.dataset.i] : e._en; });
    const lt = $('#lang-t'); lt.textContent = lang === 'ar' ? 'English' : 'العربية'; lt.lang = lang === 'ar' ? 'en' : 'ar';
    $('#lang').setAttribute('aria-label', lang === 'ar' ? 'Switch language to English' : 'Switch language to Arabic');
    hooks.forEach((f) => f());
    if (TT.film) TT.film.render();
  }
  $('#lang').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; applyLang(); });

  /* ---------- header ---------- */
  const hd = $('#hd'), burger = $('#burger'), film = $('#film');
  const setMenu = (open) => { hd.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close the menu' : 'Open the menu'); };
  burger.addEventListener('click', () => setMenu(!hd.classList.contains('is-open')));
  $('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && hd.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  let cut = -1;
  const onScroll = () => {
    hd.classList.toggle('is-solid', film.getBoundingClientRect().bottom < 70);
    const c = Math.max(0, Math.round(stage.getBoundingClientRect().bottom - innerHeight));
    if (c !== cut) { cut = c; stage.style.setProperty('--cut', c + 'px'); }
  };
  const setBar = () => { const bar = $('.tdb'); html.style.setProperty('--bar', (bar ? bar.offsetHeight : 0) + 'px'); };
  addEventListener('resize', () => { onScroll(); setBar(); });
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  addEventListener('load', () => { setBar(); onScroll(); });
  if ('IntersectionObserver' in window) {
    const links = $$('.nav a[href^="#"]');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-here', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach((s) => io.observe(s));
  }

  /* ---------- chapters ---------- */
  const CH = TT.chapters, rail = $('#rail');
  let ch = 0;
  CH.forEach((c, i) => { const li = el('li'), b = el('button', '', '<span></span><i></i>'); b.type = 'button'; b.addEventListener('click', () => go(i)); li.append(b); rail.append(li); });
  function paintChapter() {
    const c = CH[ch], cp = t('caps')[c.id];
    stage.dataset.ch = c.id;
    if (cp) { $('#cap-k').textContent = cp[0]; $('#cap-t').textContent = cp[1]; $('#cap-x').textContent = cp[2]; }
    $$('button', rail).forEach((b, i) => {
      b.firstChild.textContent = lang === 'ar' ? CH[i].ar : CH[i].n;
      b.setAttribute('aria-label', `${i + 1}. ${lang === 'ar' ? CH[i].ar : CH[i].n}`);
      if (i === ch) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    $('#st-l').textContent = `${ch + 1} / ${CH.length}`;
    $('#st-prev').disabled = ch === 0; $('#st-next').disabled = ch === CH.length - 1;
    if (TT.gl === false) fbShow();
  }
  function setChapter(i) { ch = i; paintChapter(); }
  function go(i) { i = clamp(i, 0, CH.length - 1); if (TT.gl && TT.film) TT.film.go(i); else setChapter(i); }
  TT.go = go;
  document.addEventListener('tt:chapter', (e) => setChapter(e.detail.index));
  $('#st-prev').addEventListener('click', () => go(ch - 1));
  $('#st-next').addEventListener('click', () => go(ch + 1));
  $('#start').addEventListener('click', () => go(2));
  hooks.push(paintChapter);

  /* ---------- the tasting menu panel ---------- */
  const dots = $('#c-dots');
  TT.COURSES.forEach((c, i) => { const li = el('li'), b = el('button'); b.type = 'button'; b.addEventListener('click', () => TT.set({ course: i }, 'ui')); li.append(b); dots.append(li); });
  const pairSeg = $('#pair-seg'); pairSeg.setAttribute('role', 'radiogroup');
  Object.keys(TT.PAIRS).forEach((k) => { const b = el('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.pair = k; b.addEventListener('click', () => TT.set({ pairing: k }, 'ui')); pairSeg.append(b); });
  arrowRadios(pairSeg);
  $('#c-prev').addEventListener('click', () => TT.set({ course: clamp(S.course - 1, 0, 6) }, 'ui'));
  $('#c-next').addEventListener('click', () => TT.set({ course: clamp(S.course + 1, 0, 6) }, 'ui'));
  $('#t-left').addEventListener('click', () => turnPlate(-0.6));
  $('#t-right').addEventListener('click', () => turnPlate(0.6));
  $('#to-seat').addEventListener('click', () => go(7));
  $('#mp').addEventListener('keydown', (e) => { if (e.target.matches('input, select, textarea, [role="radio"]')) return; if (e.key === 'ArrowLeft' && e.altKey === false && e.target === $('#mp')) turnPlate(-0.4); });
  $$('[data-diet]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.diet; TT.set({ diet: { ...S.diet, [k]: !S.diet[k] } }, 'ui'); }));
  let yaw2d = 0;
  function turnPlate(d) { if (TT.gl && TT.film) TT.film.turn(d); else { yaw2d += d * 57.3; const g = $('#plate2d'); if (g) g.setAttribute('transform', `rotate(${yaw2d.toFixed(1)})`); } }
  function paintMenu() {
    const r = TT.resolve(S.course, S.diet), P = TT.PAIRS[S.pairing], d = P.drinks[S.course];
    $('#c-num').textContent = `${S.course + 1} / 7`;
    $('#c-num').setAttribute('aria-label', `${t('course')} ${S.course + 1} ${t('of')} 7`);
    $('#c-prev').disabled = S.course === 0; $('#c-next').disabled = S.course === 6;
    $$('button', dots).forEach((b, i) => {
      const ri = TT.resolve(i, S.diet);
      b.setAttribute('aria-current', i === S.course ? 'true' : 'false'); b.classList.toggle('is-alt', ri.alt);
      b.setAttribute('aria-label', `${t('course')} ${i + 1}: ${lang === 'ar' ? ri.ar : ri.n}`);
    });
    $('#c-name').textContent = lang === 'ar' ? r.ar : r.n;
    $('#c-desc').textContent = lang === 'ar' ? r.dar : r.d;
    const why = TT.COURSES[S.course].alt ? TT.COURSES[S.course].alt.when.filter((k) => S.diet[k]).map((k) => t(k)) : [];
    $('#c-alt').hidden = !r.alt; $('#c-alt').textContent = r.alt ? `${t('changed')} ${why.join(lang === 'ar' ? ' و' : ', ')}` : '';
    $$('[data-diet]').forEach((b) => b.setAttribute('aria-pressed', S.diet[b.dataset.diet] ? 'true' : 'false'));
    $$('button', pairSeg).forEach((b) => {
      const Q = TT.PAIRS[b.dataset.pair];
      b.innerHTML = `${esc(lang === 'ar' ? Q.ar : Q.n)}<small>${Q.price ? '+' + money(Q.price) : esc(t('none'))}</small>`;
      b.setAttribute('aria-checked', b.dataset.pair === S.pairing ? 'true' : 'false'); b.tabIndex = b.dataset.pair === S.pairing ? 0 : -1;
    });
    $('#p-drink').innerHTML = `<i style="background:${d[2]}"></i><span>${esc(t('drinkWith'))} ${esc(lang === 'ar' ? d[1] : d[0])}</span>`;
    paintCourses(); paintSummary();
    if (TT.gl === false) drawPlate2d();
  }
  hooks.push(paintMenu);

  /* ---------- seats ---------- */
  const stags = $('#stags'), spStrip = $('#sp-strip'), bkStrip = $('#bk-strip');
  for (let i = 0; i < 10; i++) {
    const b = el('button', 'stag', String(i + 1)); b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); b.addEventListener('click', () => pickSeat(i)); stags.append(b);
    [spStrip, bkStrip].forEach((s) => { const sb = el('button', '', String(i + 1)); sb.type = 'button'; sb.addEventListener('click', () => pickSeat(i)); sb.addEventListener('mouseenter', () => TT.set({ hoverSeat: i }, 'ui')); sb.addEventListener('mouseleave', () => TT.set({ hoverSeat: -1 }, 'ui')); s.append(sb); });
  }
  const sitSeg = $('#sp-sit');
  ['early', 'late'].forEach((k) => { const b = el('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.sit = k; b.addEventListener('click', () => setSitting(k)); sitSeg.append(b); });
  arrowRadios(sitSeg);
  let seatMsg = '';
  function pickSeat(i) {
    const tk = TT.takenNow();
    if (tk.includes(i)) { seatMsg = t('isTaken')(i + 1); paintSeats(); return; }
    const blk = TT.blockAt(i, S.guests, tk);
    if (!blk) { seatMsg = t('noRoom')(S.guests, i + 1); paintSeats(); return; }
    seatMsg = ''; TT.set({ seats: blk }, 'ui');
  }
  TT.on((s, patch, from) => { void from; if ('seats' in patch || 'date' in patch || 'sitting' in patch || 'guests' in patch) { paintSeats(); paintSummary(); } if ('course' in patch || 'diet' in patch || 'pairing' in patch) paintMenu(); });
  document.addEventListener('tt:pickseat', (e) => pickSeat(e.detail.i));
  function setGuests(n) {
    n = clamp(n, 1, 6); const tk = TT.takenNow();
    let seats = [];
    if (S.seats.length) { const blk = TT.blockAt(S.seats[0], n, tk); if (blk) seats = blk; else seatMsg = t('noRoom')(n, S.seats[0] + 1); }
    TT.set({ guests: n, seats }, 'ui');
  }
  function setSitting(k) { revalidate({ sitting: k }); }
  function setDate(d) { revalidate({ date: d }); }
  function revalidate(patch) {
    const next = { ...S, ...patch }, tk = TT.taken(next.date, next.sitting);
    if (S.seats.some((x) => tk.includes(x))) { patch.seats = []; seatMsg = t('cleared'); }
    TT.set(patch, 'ui');
  }
  ['#g-minus', '#bg-minus'].forEach((id) => $(id).addEventListener('click', () => setGuests(S.guests - 1)));
  ['#g-plus', '#bg-plus'].forEach((id) => $(id).addEventListener('click', () => setGuests(S.guests + 1)));
  const fmtDay = (iso, o) => new Date(iso + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-OM' : 'en-GB', o);
  function paintSeats() {
    const tk = TT.takenNow();
    [spStrip, bkStrip].forEach((s) => $$('button', s).forEach((b, i) => {
      const isT = tk.includes(i), isY = S.seats.includes(i);
      b.disabled = isT; b.setAttribute('aria-pressed', isY ? 'true' : 'false');
      b.setAttribute('aria-label', `${t('seat')} ${i + 1}, ${isT ? t('takenW') : isY ? t('yours') : t('free')}`);
    }));
    $$('.stag').forEach((b, i) => {
      const isT = tk.includes(i), isY = S.seats.includes(i);
      b.classList.toggle('is-taken', isT); b.classList.toggle('is-you', isY);
      b.setAttribute('aria-label', `${t('seat')} ${i + 1}, ${isT ? t('takenW') : isY ? t('yours') : t('free')}`);
      b.setAttribute('aria-disabled', isT ? 'true' : 'false');
    });
    $$('button', sitSeg).forEach((b) => {
      const k = b.dataset.sit, Q = TT.SITTINGS[k];
      b.textContent = `${lang === 'ar' ? Q.tar : Q.t}`; b.setAttribute('aria-label', `${lang === 'ar' ? Q.ar : Q.n}, ${lang === 'ar' ? Q.tar : Q.t}`);
      b.setAttribute('aria-checked', k === S.sitting ? 'true' : 'false'); b.tabIndex = k === S.sitting ? 0 : -1;
    });
    $('#g-n').textContent = t('guests')(S.guests); $('#bg-n').textContent = String(S.guests);
    ['#g-minus', '#bg-minus'].forEach((id) => { $(id).disabled = S.guests <= 1; });
    ['#g-plus', '#bg-plus'].forEach((id) => { $(id).disabled = S.guests >= 6; });
    const Q = TT.SITTINGS[S.sitting];
    $('#sp-when').textContent = `${fmtDay(S.date, { weekday: 'long', day: 'numeric', month: 'long' })} · ${lang === 'ar' ? Q.tar : Q.t}`;
    const list = S.seats.map((x) => x + 1).join(lang === 'ar' ? '، ' : ', ');
    const msg = seatMsg || (S.seats.length ? (S.seats.length > 1 ? t('chosen')(list) : t('chosen1')(list)) : t('pickN')(S.guests));
    $('#sp-msg').textContent = msg; $('#bk-smsg').textContent = msg; seatMsg = '';
    paintDays(); paintSits();
    if (TT.gl === false) drawSeats2d();
  }
  hooks.push(paintSeats);
  $('#bk-3d').addEventListener('click', () => { document.getElementById('film').scrollIntoView(); setTimeout(() => go(7), 60); });

  /* ---------- the menu list ---------- */
  const coursesEl = $('#courses'), pairList = $('#pair-list'); pairList.setAttribute('role', 'radiogroup');
  Object.keys(TT.PAIRS).forEach((k) => { const b = el('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.pair = k; b.addEventListener('click', () => TT.set({ pairing: k }, 'ui')); pairList.append(b); });
  arrowRadios(pairList);
  const tot = el('p', 'ml-tot'); coursesEl.after(tot);
  function paintCourses() {
    const P = TT.PAIRS[S.pairing];
    coursesEl.innerHTML = '';
    TT.COURSES.forEach((c, i) => {
      const r = TT.resolve(i, S.diet), d = P.drinks[i], li = el('li', 'course');
      const why = c.alt ? c.alt.when.filter((k) => S.diet[k]).map((k) => t(k)) : [];
      li.innerHTML = `<span class="n">${i + 1}</span><div><h3>${esc(lang === 'ar' ? r.ar : r.n)}</h3><p>${esc(lang === 'ar' ? r.dar : r.d)}</p>${r.alt ? `<span class="alt">${esc(t('changed'))} ${esc(why.join(lang === 'ar' ? ' و' : ', '))}</span>` : ''}${S.pairing !== 'none' ? `<p class="drink"><i style="background:${d[2]}"></i>${esc(lang === 'ar' ? d[1] : d[0])}</p>` : ''}</div>`;
      const b = el('button', 'see', esc(t('see3d'))); b.type = 'button';
      b.addEventListener('click', () => { TT.set({ course: i }, 'ui'); document.getElementById('film').scrollIntoView(); setTimeout(() => go(6), 60); });
      li.append(b); coursesEl.append(li);
    });
    $$('button', pairList).forEach((b) => {
      const Q = TT.PAIRS[b.dataset.pair];
      b.innerHTML = `<span>${esc(lang === 'ar' ? Q.ar : Q.n)}</span><span>${Q.price ? '+' + money(Q.price) : ''}</span>`;
      b.setAttribute('aria-checked', b.dataset.pair === S.pairing ? 'true' : 'false'); b.tabIndex = b.dataset.pair === S.pairing ? 0 : -1;
    });
    tot.innerHTML = t('menuTotal')(money(TT.MENU_PRICE), P.price ? money(P.price) : '');
  }

  // radio groups made of buttons: arrow keys move the choice
  function arrowRadios(group) {
    group.addEventListener('keydown', (e) => {
      const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!(e.key in keys)) return;
      const bs = $$('[role="radio"]', group), i = bs.indexOf(document.activeElement); if (i < 0) return;
      e.preventDefault(); let d = keys[e.key]; if (html.dir === 'rtl' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) d = -d;
      const n = bs[(i + d + bs.length) % bs.length]; n.click(); n.focus();
    });
  }

  /* ---------- the story: oven heat ---------- */
  const heat = $('#heat');
  const FOOD = ['', '<ellipse cx="96" cy="190" rx="12" ry="20" fill="#e7b468" stroke="#8a4a1c" stroke-width="2"/><ellipse cx="264" cy="190" rx="12" ry="20" fill="#e7b468" stroke="#8a4a1c" stroke-width="2"/>',
    '<path d="M150 236q30-14 60 0" stroke="#ef6a2c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M160 228l40-6" stroke="#e3601a" stroke-width="7" stroke-linecap="round"/>',
    '<circle cx="180" cy="226" r="16" fill="#e8d6b0"/><ellipse cx="146" cy="232" rx="16" ry="9" fill="#4a1a3c"/>',
    '<rect x="146" y="200" width="68" height="40" rx="12" fill="#7a5a2a"/><path d="M150 206h60M150 218h60M150 230h60" stroke="#5a3c18" stroke-width="3"/>'];
  function paintHeat() {
    const v = +heat.value, H = t('heat')[v];
    $('#heat-o').textContent = H[0]; $('#heat-x').textContent = H[1];
    heat.setAttribute('aria-valuetext', H[0]);
    $('#ov-heat').setAttribute('opacity', (1 - v * 0.17).toFixed(2));
    $('#ov-food').innerHTML = FOOD[v];
  }
  heat.addEventListener('input', paintHeat); hooks.push(paintHeat);

  /* ---------- private room ---------- */
  const pf = $('#pform'), prN = $('#pr-n'), prDate = $('#pr-date');
  const tmr = new Date(); tmr.setDate(tmr.getDate() + 3); prDate.min = TT.days[0].iso;
  function paintPriv() {
    const n = +prN.value, sum = n * 65; $('#pr-n-o').textContent = String(n);
    $('#pr-est').textContent = sum >= 650 ? t('prEst')(n, money(sum)) : t('prMin')(n);
  }
  prN.addEventListener('input', paintPriv); hooks.push(paintPriv);
  pf.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = !prDate.value ? t('prDate') : !$('#pr-name').value.trim() ? t('eName') : !$('#pr-contact').value.trim() ? t('eContact') : '';
    $('#pr-err').textContent = err; if (err) return;
    $('#pr-sum').textContent = t('prOk')(prN.value, fmtDay(prDate.value, { weekday: 'long', day: 'numeric', month: 'long' }));
    $('#pr-ok').hidden = false; $('#pr-ok').focus();
  });

  /* ---------- gift cards ---------- */
  const gopts = $('#gopts'); let gift = 'dinner'; gopts.setAttribute('role', 'radiogroup');
  const gWrap = el('div', ''); gWrap.style.display = 'contents'; gopts.append(gWrap);
  const code = 'TN-' + String(Math.floor(1000 + Math.random() * 8999)) + '-' + String(Math.floor(1000 + Math.random() * 8999));
  $('#gc-c').textContent = code;
  function paintGift() {
    const G = t('gifts'); gWrap.innerHTML = '';
    G.forEach(([k, n, d, v]) => {
      const b = el('button', '', `<b>${esc(n)}</b><span>${esc(d)}${k.startsWith('dinner') ? ' · ' + money(v) : ''}</span>`); b.type = 'button'; b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', k === gift ? 'true' : 'false'); b.tabIndex = k === gift ? 0 : -1;
      b.addEventListener('click', () => { gift = k; paintGift(); const nb = $(`[aria-checked="true"]`, gWrap); if (nb && document.activeElement && gWrap.contains(document.activeElement)) nb.focus(); });
      gWrap.append(b);
    });
    const g = G.find((x) => x[0] === gift);
    $('#gc-v').textContent = g[0].startsWith('dinner') ? g[1] : money(g[3]);
    $('#gc-to').textContent = t('gToL')($('#g-to').value.trim()) + t('gFromL')($('#g-from').value.trim());
    $('#gc-m').textContent = $('#g-msg').value.trim() ? `“${$('#g-msg').value.trim()}”` : '';
    $('#g-buy').textContent = t('gBuy')(money(g[3]));
  }
  arrowRadios(gopts);
  ['#g-to', '#g-from', '#g-msg'].forEach((id) => $(id).addEventListener('input', paintGift));
  hooks.push(paintGift);
  $('#gform').addEventListener('submit', (e) => {
    e.preventDefault();
    const to = $('#g-to').value.trim(), from = $('#g-from').value.trim();
    if (!to || !from) { $('#g-err').textContent = t('gErr'); return; }
    $('#g-err').textContent = '';
    const g = t('gifts').find((x) => x[0] === gift);
    $('#g-sum').textContent = `${t('gOk')(g[0].startsWith('dinner') ? g[1] : money(g[3]), to)} ${code}.`;
    $('#g-ok').hidden = false; $('#g-ok').focus();
  });

  /* ---------- reservation ---------- */
  const daysEl = $('#days'), sitsEl = $('#sits'), bkPair = $('#bk-pair');
  TT.days.forEach((d) => {
    const b = el('button'); b.type = 'button'; b.dataset.iso = d.iso; b.disabled = d.closed;
    b.addEventListener('click', () => setDate(d.iso)); daysEl.append(b);
  });
  ['early', 'late'].forEach((k) => { const b = el('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.sit = k; b.addEventListener('click', () => setSitting(k)); sitsEl.append(b); });
  sitsEl.setAttribute('role', 'radiogroup'); sitsEl.setAttribute('aria-label', 'Sitting'); arrowRadios(sitsEl);
  function paintDays() {
    $$('button', daysEl).forEach((b) => {
      const iso = b.dataset.iso, d = TT.days.find((x) => x.iso === iso);
      b.innerHTML = `<small>${esc(fmtDay(iso, { weekday: 'short' }))}</small><b>${esc(fmtDay(iso, { day: 'numeric' }))}</b><small>${esc(d.closed ? t('closed') : fmtDay(iso, { month: 'short' }))}</small>`;
      b.setAttribute('aria-pressed', iso === S.date ? 'true' : 'false');
      b.setAttribute('aria-label', fmtDay(iso, { weekday: 'long', day: 'numeric', month: 'long' }) + (d.closed ? ', ' + t('closed') : ''));
    });
  }
  function paintSits() {
    $$('button', sitsEl).forEach((b) => {
      const k = b.dataset.sit, Q = TT.SITTINGS[k], left = 10 - TT.taken(S.date, k).length;
      b.innerHTML = `<b>${esc(lang === 'ar' ? Q.ar : Q.n)} · ${esc(lang === 'ar' ? Q.tar : Q.t)}</b><span>${esc(t('seatLeft')(left))}</span>`;
      b.setAttribute('aria-checked', k === S.sitting ? 'true' : 'false'); b.tabIndex = k === S.sitting ? 0 : -1;
    });
  }
  Object.keys(TT.PAIRS).forEach((k) => bkPair.append(el('option', '', '')));
  bkPair.addEventListener('change', () => TT.set({ pairing: Object.keys(TT.PAIRS)[bkPair.selectedIndex] }, 'ui'));
  $$('[data-dietc]').forEach((c) => c.addEventListener('change', () => TT.set({ diet: { ...S.diet, [c.dataset.dietc]: c.checked } }, 'ui')));
  function paintSummary() {
    const keys = Object.keys(TT.PAIRS);
    $$('option', bkPair).forEach((o, i) => { const Q = TT.PAIRS[keys[i]]; o.textContent = `${lang === 'ar' ? Q.ar : Q.n}${Q.price ? ' · +' + money(Q.price) + ' ' + t('perGuest') : ''}`; });
    bkPair.selectedIndex = keys.indexOf(S.pairing);
    $$('[data-dietc]').forEach((c) => { c.checked = !!S.diet[c.dataset.dietc]; });
    const n = S.guests, P = TT.PAIRS[S.pairing], Q = TT.SITTINGS[S.sitting];
    const menu = TT.MENU_PRICE * n, pair = P.price * n, total = menu + pair, dep = TT.DEPOSIT * n;
    const changed = TT.COURSES.filter((c, i) => TT.resolve(i, S.diet).alt).length;
    const row = (a, b, c = '') => `<div class="${c}"><dt>${esc(a)}</dt><dd>${b}</dd></div>`;
    $('#sum-l').innerHTML = row(t('night'), esc(fmtDay(S.date, { weekday: 'short', day: 'numeric', month: 'short' })))
      + row(t('sitting'), esc(`${lang === 'ar' ? Q.ar : Q.n}, ${lang === 'ar' ? Q.tar : Q.t}`)) + row(t('guestsL'), esc(t('guests')(n)))
      + row(t('seatsL'), esc(S.seats.length ? S.seats.map((x) => x + 1).join(', ') : t('notChosen')))
      + (changed ? row(t('changes'), esc(String(changed))) : '');
    $('#sum-p').innerHTML = row(`${t('menuLine')} × ${n}`, esc(money(menu))) + (P.price ? row(`${lang === 'ar' ? P.ar : P.n} × ${n}`, esc(money(pair))) : '') + row(t('total'), esc(money(total)), 'tot');
    $('#dep').innerHTML = `${t('dep')(money(dep), money(total - dep))} ${esc(t('depNote'))}`;
  }
  hooks.push(paintSummary);
  const bk = $('#bk');
  bk.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = S.seats.length !== S.guests ? t('eSeats')(S.guests) : !$('#bk-name').value.trim() ? t('eName') : !$('#bk-contact').value.trim() ? t('eContact') : '';
    $('#bk-err').textContent = err;
    if (err) { if (S.seats.length !== S.guests) bkStrip.querySelector('button:not(:disabled)').focus(); else (!$('#bk-name').value.trim() ? $('#bk-name') : $('#bk-contact')).focus(); return; }
    const Q = TT.SITTINGS[S.sitting], ref = 'TN-' + S.date.slice(5).replace('-', '') + '-' + (1000 + (S.seats[0] * 977 + S.guests * 131) % 9000);
    $('#bk-ref').textContent = `${t('ref')}: ${ref}`;
    $('#bk-sum').textContent = t('okSum')(fmtDay(S.date, { weekday: 'long', day: 'numeric', month: 'long' }), `${lang === 'ar' ? Q.ar : Q.n} ${lang === 'ar' ? Q.tar : Q.t}`, t('guests')(S.guests), S.seats.map((x) => x + 1).join(', '));
    $('.sum-in').hidden = true; $('#bk-ok').hidden = false; $('#bk-ok').focus();
  });
  $('#bk-again').addEventListener('click', () => { $('.sum-in').hidden = false; $('#bk-ok').hidden = true; $('#bk-name').focus(); });

  /* ---------- the illustrated film (no WebGL) ---------- */
  const fb = $('#fb');
  let fbBuilt = false;
  const SC = {
    street: `<svg class="sc" data-sc="street" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>
      <linearGradient id="fs-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03050d"/><stop offset=".55" stop-color="#0c1530"/><stop offset="1" stop-color="#2a2030"/></linearGradient>
      <radialGradient id="fs-door" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#ffd49a"/><stop offset=".6" stop-color="#e8833a"/><stop offset="1" stop-color="#7a3416"/></radialGradient>
      <radialGradient id="fs-halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb060" stop-opacity=".6"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient>
      <linearGradient id="fs-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2e28"/><stop offset="1" stop-color="#6e5440"/></linearGradient>
      <radialGradient id="fs-pool" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffb060" stop-opacity=".55"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient></defs>
      <rect width="1600" height="900" fill="url(#fs-sky)"/>
      <g fill="#fff" opacity=".7"><circle cx="210" cy="90" r="1.6"/><circle cx="420" cy="160" r="1.2"/><circle cx="640" cy="70" r="1.4"/><circle cx="980" cy="120" r="1.2"/><circle cx="1240" cy="60" r="1.6"/><circle cx="1420" cy="150" r="1.2"/><circle cx="820" cy="200" r="1"/></g>
      <circle cx="300" cy="150" r="22" fill="#f4ecd8"/><circle cx="310" cy="144" r="20" fill="#0a1022"/>
      <path d="M0 380l120-60 90 40 130-90 110 70 140-80 120 50 150-70 140 90 120-40 160 70 170-60 130 40v200H0z" fill="#0c1222"/>
      <path d="M0 420l160-40 140 30 170-50 160 40 200-60 180 50 170-30 200 40 220-30v180H0z" fill="#070b16"/>
      <path d="M0 360 h1600 v540 H0z" fill="url(#fs-wall)"/>
      <path d="M0 360 ${Array.from({ length: 40 }, (_, i) => `l12 0 l14 -30 l14 30 l0 0`).join(' ')} V360z" fill="#3a2e28"/>
      <g><path d="M700 900V560a100 120 0 0 1 200 0v340z" fill="url(#fs-door)"/><path d="M700 900V560a100 120 0 0 1 200 0v340" fill="none" stroke="#2a1a10" stroke-width="18"/>
      <path d="M760 900V600h80v300" fill="#ffcf8a" opacity=".5"/></g>
      <circle cx="610" cy="600" r="90" fill="url(#fs-halo)" class="fl"/><circle cx="990" cy="600" r="90" fill="url(#fs-halo)" class="fl"/>
      <path d="M598 580h24l6 40h-36z" fill="#c9a05a"/><path d="M978 580h24l6 40h-36z" fill="#c9a05a"/>
      <ellipse cx="800" cy="900" rx="320" ry="90" fill="url(#fs-pool)"/>
      <text x="1110" y="640" fill="#e9c27a" font-family="Gloock, serif" font-size="56" letter-spacing="4">TANNOUR</text>
      <g fill="#1a2214"><path d="M260 900V430h14v470z"/><path d="M267 430c-80-10-150 30-180 70 60-40 120-56 180-60zm0 0c80-10 150 30 180 70-60-40-120-56-180-60zm0 0c-40-60-110-80-160-70 60 10 110 30 160 70zm0 0c40-60 110-80 160-70-60 10-110 30-160 70z"/></g></svg>`,
    room: `<svg class="sc" data-sc="room" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>
      <radialGradient id="fr-arch" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#ffb070"/><stop offset="1" stop-color="#6a2a12"/></radialGradient>
      <radialGradient id="fr-lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd08a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd08a" stop-opacity="0"/></radialGradient></defs>
      <rect width="1600" height="900" fill="#1e1410"/><path d="M0 0h1600v120H0z" fill="#140d0a"/>
      <path d="M0 620h1600v280H0z" fill="#181210"/><path d="M640 620l-120 280h560l-120-280z" fill="#6e1f1a" opacity=".8"/>
      <path d="M650 620V380a150 170 0 0 1 300 0v240z" fill="url(#fr-arch)"/>
      ${[[260, 1], [1340, 1], [470, 0.7], [1130, 0.7]].map(([x, s]) => `<g transform="translate(${x} 0) scale(${s})" transform-origin="0 620"><circle cx="0" cy="${330}" r="150" fill="url(#fr-lamp)" class="fl"/><path d="M-50 330a50 40 0 0 1 100 0z" fill="#c07448"/><path d="M0 120v170" stroke="#000" stroke-width="3"/><ellipse cx="0" cy="560" rx="170" ry="34" fill="#efe8dc"/><path d="M-170 560l-10 180h360l-10-180z" fill="#e4dccf"/><rect x="-250" y="520" width="70" height="120" rx="14" fill="#2e4a40"/><rect x="180" y="520" width="70" height="120" rx="14" fill="#2e4a40"/></g>`).join('')}</svg>`,
    pass: `<svg class="sc" data-sc="pass" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="fp-h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff6a30" stop-opacity=".8"/><stop offset="1" stop-color="#ff6a30" stop-opacity="0"/></radialGradient></defs>
      <rect width="1600" height="900" fill="#2a1d16"/><path d="M380 900V300a420 380 0 0 1 840 0v600z" fill="#cdbb9f"/><path d="M380 900V300a420 380 0 0 1 840 0v600" fill="none" stroke="#c9a05a" stroke-width="10"/>
      <path d="M500 900V360a300 280 0 0 1 600 0v540z" fill="#3c2418"/><rect x="420" y="560" width="760" height="40" fill="#b8b8b4"/>
      ${[600, 800, 1000].map((x) => `<path d="M${x} 300v130" stroke="#111" stroke-width="3"/><path d="M${x - 40} 470a40 30 0 0 1 80 0z" fill="#c9a05a"/><circle cx="${x}" cy="560" r="120" fill="url(#fp-h)" class="fl"/><ellipse cx="${x}" cy="555" rx="70" ry="16" fill="#efe6d6"/><circle cx="${x - 10}" cy="548" r="14" fill="#e3601a"/>`).join('')}</svg>`,
    tannour: `<svg class="sc" data-sc="tannour" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>
      <radialGradient id="ft-m" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#ffe08a"/><stop offset=".4" stop-color="#ff7a2a"/><stop offset="1" stop-color="#5a1a08"/></radialGradient>
      <radialGradient id="ft-g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7a2a" stop-opacity=".7"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/></radialGradient>
      <linearGradient id="ft-c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a4a2a"/><stop offset=".5" stop-color="#d0804a"/><stop offset="1" stop-color="#7a3a1e"/></linearGradient></defs>
      <rect width="1600" height="900" fill="#2a1410"/><g fill="#5a2418">${Array.from({ length: 70 }, (_, i) => `<rect x="${(i % 14) * 116 + 2}" y="${Math.floor(i / 14) * 116 + 2}" width="112" height="112" rx="10"/>`).join('')}</g>
      <path d="M560 140h480l120 200H440z" fill="url(#ft-c)"/><rect x="740" y="0" width="120" height="140" fill="#a8603c"/>
      <rect x="380" y="640" width="840" height="260" rx="16" fill="#6a2418"/>
      <path d="M520 650c0-180 120-300 280-300s280 120 280 300z" fill="#b4683f"/>
      <circle cx="800" cy="610" r="260" fill="url(#ft-g)" class="fl"/>
      <path d="M720 650v-60a80 90 0 0 1 160 0v60z" fill="url(#ft-m)" class="fl"/>
      <g fill="#c07448">${[300, 470, 1130, 1300].map((x, i) => `<path d="M${x} 180v40" stroke="#c9a05a" stroke-width="3"/><circle cx="${x}" cy="${260 + (i % 2) * 20}" r="${50 - (i % 2) * 8}"/>`).join('')}</g>
      <rect x="0" y="780" width="1600" height="120" fill="#4a2a18"/></svg>`,
    plate: `<svg class="sc" data-sc="plate" viewBox="-600 -340 1200 680" preserveAspectRatio="xMidYMid slice"><defs>
      <radialGradient id="fpl-s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <radialGradient id="fpl-l" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
      <rect x="-600" y="-340" width="1200" height="680" fill="#3a2214"/>${Array.from({ length: 14 }, (_, i) => `<path d="M-600 ${-340 + i * 50}h1200" stroke="#2a160c" stroke-width="2" opacity=".6"/>`).join('')}
      <rect x="-600" y="-340" width="1200" height="680" fill="url(#fpl-l)"/>
      <g id="plate-pos"><ellipse cx="14" cy="18" rx="170" ry="170" fill="url(#fpl-s)"/><g id="plate2d"></g><g id="glass2d"></g></g></svg>`,
    seat: `<svg class="sc" data-sc="seat" viewBox="-560 -340 1120 680" preserveAspectRatio="xMidYMid meet"><rect x="-1200" y="-800" width="2400" height="1600" fill="#2a1a12"/>
      <rect x="-470" y="-140" width="940" height="120" rx="14" fill="#4a2a18"/><rect x="-470" y="-140" width="940" height="16" rx="8" fill="#6a3e24"/>
      <path d="M-160 -330a160 130 0 0 1 320 0v40h-320z" fill="#b4683f"/><path d="M-50 -290a50 40 0 0 1 100 0z" fill="#ffb060" class="fl"/>
      <g id="seats2d"></g></svg>`,
  };
  const SCENE_OF = { street: 'street', door: 'street', room: 'room', pass: 'pass', tannour: 'tannour', plate: 'plate', menu: 'plate', seat: 'seat' };
  function fbBuild() { if (fbBuilt) return; fbBuilt = true; fb.innerHTML = Object.values(SC).join(''); drawPlate2d(); drawSeats2d(); }
  function fbShow() {
    fbBuild();
    const id = CH[ch].id, sc = SCENE_OF[id];
    $$('.sc', fb).forEach((s) => s.classList.toggle('is-on', s.dataset.sc === sc));
    const st = $('[data-sc="street"]', fb); if (st) st.style.transform = id === 'door' ? 'scale(1.5) translateY(-6%)' : '';
    st.style.transition = 'transform .8s'; st.style.transformOrigin = '50% 70%';
    const seatSc = $('[data-sc="seat"]', fb), wideS = innerWidth > innerHeight * 1.2;
    if (seatSc) { seatSc.setAttribute('viewBox', wideS ? '-820 -340 1360 680' : innerWidth < innerHeight * 0.85 ? '-560 -640 1120 1060' : '-560 -340 1120 680'); seatSc.setAttribute('preserveAspectRatio', wideS || innerWidth >= innerHeight * 0.85 ? 'xMidYMid meet' : 'xMidYMin meet'); }
    const pp = $('#plate-pos'); if (pp) { const wide = innerWidth > innerHeight * 1.2; pp.setAttribute('transform', id === 'menu' ? (wide ? 'translate(160 0) scale(1.35)' : 'translate(0 -110) scale(1.05)') : (wide ? 'translate(80 0)' : 'translate(0 -40) scale(.9)')); }
  }
  function svgPart(q, R) {
    const X = (v) => (v * 1000).toFixed(1), rot = (-(q.rot || 0) * 57.3).toFixed(1);
    switch (q.t) {
      case 'swirl': { let d = ''; for (let i = 0; i <= 40; i++) { const u = i / 40, a = q.a0 + (q.a1 - q.a0) * u, r = q.r0 + (q.r1 - q.r0) * u; d += (i ? 'L' : 'M') + X(q.cx + Math.cos(a) * r) + ' ' + X(q.cz + Math.sin(a) * r); } return `<path d="${d}" fill="none" stroke="${q.c}" stroke-width="${X(q.w)}" stroke-linecap="round"/>`; }
      case 'dot': return `<circle cx="${X(q.x)}" cy="${X(q.z)}" r="${X(q.r)}" fill="${q.c}"/>`;
      case 'pool': return `<ellipse cx="${X(q.x)}" cy="${X(q.z)}" rx="${X(q.rx)}" ry="${X(q.rz)}" fill="${q.c}"/>`;
      case 'quen': return `<ellipse transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" rx="${X(q.l / 2)}" ry="${X(q.w / 2)}" fill="${q.c}"/>`;
      case 'leaf': case 'petal': { const L = (q.t === 'leaf' ? 17 : 14) * (q.s || 1), w = L * (q.t === 'leaf' ? 0.32 : 0.4); return `<path transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" d="M${-L / 2} 0Q0 ${-w} ${L / 2} 0Q0 ${w} ${-L / 2} 0z" fill="${q.c}"/>`; }
      case 'ring': return `<circle cx="${X(q.x)}" cy="${X(q.z)}" r="${X(q.r)}" fill="none" stroke="${q.c}" stroke-width="${X(q.r * 0.5)}"/>`;
      case 'crumb': case 'seed': { let s = ''; for (let i = 0; i < q.n; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * q.r; s += `<circle cx="${X(q.x + Math.cos(a) * d)}" cy="${X(q.z + Math.sin(a) * d)}" r="${q.t === 'seed' ? 3.4 : X((q.s || 0.002) * (0.7 + R() * 0.6))}" fill="${q.c}"/>`; } return s; }
      case 'bread': return `<circle cx="${X(q.x)}" cy="${X(q.z)}" r="${X(q.r)}" fill="#d99a52"/><circle cx="${X(q.x)}" cy="${X(q.z)}" r="${X(q.r * 0.8)}" fill="#e7b468"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="${X(q.x + Math.cos(i * 1.3) * q.r * 0.5)}" cy="${X(q.z + Math.sin(i * 1.3) * q.r * 0.5)}" r="5" fill="#5a2a10" opacity=".7"/>`).join('')}`;
      case 'slice': return `<ellipse transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" rx="${X(q.l / 2)}" ry="${X(q.w / 2)}" fill="#f2c8b8" stroke="#e39a8a" stroke-width="3"/>`;
      case 'carrot': return `<path transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" d="M${-X(q.l / 2)} ${-X(q.r)}L${X(q.l / 2)} 0L${-X(q.l / 2)} ${X(q.r)}z" fill="#e3601a" stroke="#9a2f08" stroke-width="2"/>`;
      case 'prawn': return `<path transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" d="M17 -4A17 17 0 1 1 -10 -13" fill="none" stroke="#ef6a2c" stroke-width="13" stroke-linecap="round"/>`;
      case 'lamb': return `<rect transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" x="${-X(q.w / 2)}" y="${-X(q.d / 2)}" width="${X(q.w)}" height="${X(q.d)}" rx="12" fill="#5a2410"/>`;
      case 'crisp': return `<circle cx="${X(q.x)}" cy="${X(q.z)}" r="${X(q.r)}" fill="#f0b648" opacity=".9"/>`;
      case 'cauli': return Array.from({ length: 12 }, (_, i) => `<circle cx="${X(q.x) * 1 + Math.cos(i * 2.4) * (i % 3) * 9}" cy="${X(q.z) * 1 + Math.sin(i * 2.4) * (i % 3) * 9}" r="11" fill="${i % 2 ? '#e8d2a8' : '#c88a4a'}"/>`).join('');
      case 'aub': return `<ellipse transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" rx="50" ry="27" fill="#2c0f26"/><ellipse transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" rx="44" ry="21" fill="#c88a4a"/>`;
      case 'tom': return `<path transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" d="M0 0L${X(q.s / 2)} -8A${X(q.s / 2)} ${X(q.s / 2)} 0 0 1 ${X(q.s / 2)} 8z" fill="${q.c}"/>`;
      case 'halwa': return `<circle cx="${X(q.x)}" cy="${X(q.z)}" r="${X(q.r)}" fill="#7a2d0c"/><circle cx="${X(q.x) - 6}" cy="${X(q.z) - 6}" r="${X(q.r * 0.4)}" fill="#a44a1a" opacity=".6"/>`;
      case 'date': return `<ellipse transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" rx="17" ry="9" fill="#4a1a08"/><ellipse transform="translate(${X(q.x)} ${X(q.z)}) rotate(${rot})" rx="11" ry="3" fill="${q.fill}"/>`;
      case 'cup': return `<circle cx="${X(q.x)}" cy="${X(q.z)}" r="28" fill="#f6f1e8" stroke="#d6a95a" stroke-width="2"/><circle cx="${X(q.x)}" cy="${X(q.z)}" r="22" fill="#9a6428"/>`;
      default: return '';
    }
  }
  function drawPlate2d() {
    const g = $('#plate2d'); if (!g) return;
    const key = TT.resolve(S.course, S.diet).dish, D = TT.DISH[key];
    const plateF = D.plate === 'char' ? ['#2b2826', '#b07e58'] : D.plate === 'bowl' ? ['#6f9d8d', '#cfe0d4'] : ['#efe6d6', '#5c341e'];
    let s = 1; const R = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    g.innerHTML = `<circle r="140" fill="${plateF[1]}"/><circle r="126" fill="${plateF[0]}"/><circle r="88" fill="${plateF[0]}" stroke="rgba(0,0,0,.08)" stroke-width="2"/>` + D.parts.map((q) => svgPart(q, R)).join('');
    const P = TT.PAIRS[S.pairing], d = P.drinks[S.course];
    $('#glass2d').innerHTML = `<circle cx="200" cy="-110" r="36" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.5)" stroke-width="3"/><circle cx="200" cy="-110" r="28" fill="${d[2]}" opacity=".85"/>`;
    g.setAttribute('transform', `rotate(${yaw2d.toFixed(1)})`);
  }
  function drawSeats2d() {
    const g = $('#seats2d'); if (!g) return;
    const tk = TT.takenNow();
    g.innerHTML = Array.from({ length: 10 }, (_, i) => {
      const x = (i - 4.5) * 92, isT = tk.includes(i), isY = S.seats.includes(i);
      return `<g class="seat2d" data-i="${i}"><circle cx="${x}" cy="40" r="34" fill="${isT ? '#3a2a22' : isY ? '#c9a05a' : '#8a4a2a'}" stroke="${isY ? '#ffe0a0' : 'rgba(255,255,255,.4)'}" stroke-width="${isY ? 5 : 2}"/><text x="${x}" y="48" text-anchor="middle" font-size="24" font-weight="700" fill="${isY ? '#1a120a' : '#fff'}" opacity="${isT ? 0.5 : 1}">${i + 1}</text>${isY ? `<circle cx="${x}" cy="-90" r="26" fill="#2b2826" stroke="#b07e58" stroke-width="4"/>` : ''}${isT ? `<path d="M${x - 14} -96h28l-4 14h-20z" fill="#c9a05a"/>` : ''}</g>`;
    }).join('');
  }
  fb.addEventListener('click', (e) => { const s = e.target.closest('.seat2d'); if (s) pickSeat(+s.dataset.i); });
  document.addEventListener('tt:gl', (e) => { if (e.detail === false) { fbShow(); paintChapter(); } });
  addEventListener('resize', () => { if (TT.gl === false) fbShow(); });

  /* ---------- start ---------- */
  if (new URLSearchParams(location.search).get('lang') === 'ar') lang = 'ar';
  applyLang();
  if (TT.gl === false) fbShow();
})();
