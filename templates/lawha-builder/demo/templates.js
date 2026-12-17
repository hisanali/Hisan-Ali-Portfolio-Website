/* Lawha — ready-made sites to start from. Each one is plain data built from the same sections
   as everything else, so every word, picture, page and colour can be changed afterwards.
   Three follow designs from the showroom (Tannour, Calma Dental, Wadi Trails). All businesses are fictional. */
(function () {
  'use strict';
  var B = window.LawhaBlocks;
  function S(type, o, props) { var s = B.make(type, o || {}); Object.keys(props || {}).forEach(function (k) { s.props[k] = props[k]; }); return s; }
  function pics(list) { return list.map(function (x) { return { pic: { art: x[0] }, title: x[1], meta: x[2] }; }); }
  function pairs(a, b, list) { return list.map(function (x) { var o = {}; o[a] = x[0]; o[b] = x[1]; return o; }); }
  function quotes(list) {
    return list.map(function (x, i) { return { quote: x[0], name: x[1], role: x[2], portrait: B.samplePicture(x[3] || B.portraits[i]) }; });
  }
  function price(name, amount, per, text, points, cta, key) { return { name: name, price: amount, per: per, text: text, points: points.join('<br>'), cta: cta, key: !!key }; }
  function site(id, name, theme, head, foot, pages) {
    var h = S('header', head.o, head.p), f = S('footer', foot.o, foot.p);
    return {
      v: 1, tpl: id, name: name, logo: { img: null, h: 40 }, theme: Object.assign(B.theme0(), theme),
      pages: pages.map(function (p, i) { return { id: i ? 'p' + B.uid().slice(1) : 'home', name: p[0], sections: [h].concat(p[1], [f]) }; })
    };
  }
  var soc = [{ k: 'instagram', u: 'https://instagram.com/' }, { k: 'whatsapp', u: 'https://wa.me/96800000000' }];

  B.templates.push({
    id: 'sahab', name: 'Sahab Interiors', kind: 'Interior design studio', from: '',
    about: 'One long page with services, a gallery, prices and a contact form.',
    build: B.starter
  });

  B.templates.push({
    id: 'casa-sol', name: 'Casa Sol', kind: 'Villa rental', from: '',
    about: 'A coastal stay with an enquiry form. Add Numbers and Gallery for matching villa details and photography.',
    extra: {
      stats: { items: pairs('num', 'label', [['8', 'Guests'], ['4', 'Bedrooms'], ['18 m', 'Infinity pool']]) },
      gallery: { eyebrow: 'The residence', title: 'Inside the villa', items: [
        { pic: B.samplePicture('salon'), title: 'Living room', meta: 'Oak and linen' },
        { pic: B.samplePicture('courtyard'), title: 'The courtyard', meta: 'Morning sun' },
        { pic: B.samplePicture('dining'), title: 'Dining room', meta: 'Seats eight' }
      ] }
    },
    build: function () {
      return site('casa-sol', 'Casa Sol', { palette: 'mono', shape: 'soft' },
        { p: { logo: 'Sol Stays', cta: 'Check dates' } },
        { o: { tone: 'dark' }, p: { logo: 'Sol Stays', line: 'Private stays on the coast of Mallorca.', small: '© Sol Stays', reach: 'stay@sol.example', social: [] } },
        [['Home', [
          S('hero', { variant: 'estate' }, { title: 'Casa Sol', eyebrow: 'Private residence · Mallorca', text: 'A villa by the sea', note: 'Deià, Spain', cta: 'Plan a stay', cta2: '', pic: B.samplePicture('villa') }),
          S('contact', { variant: 'enquiry', tone: 'tint' }, { eyebrow: 'Reservations', title: 'Stay at Casa Sol', text: 'Tell us your dates and how many guests are coming. We’ll send availability and rates.', email: 'stay@sol.example', phone: '', address: 'Deià, Mallorca, Spain', hours: 'Check-in from 3 pm', place: 'Casa Sol', photo: B.samplePicture('courtyard'), send: 'Enquire about dates' })
        ]]]);
    }
  });

  B.templates.push({
    extra: { steps: { eyebrow: 'An evening here', title: 'From the door to the last date', items: pairs('title', 'text', [['Arrive', 'A drink in the courtyard while the oven comes up to heat.'], ['Sit at the counter', 'Ten seats, all facing the fire. The chef talks you through the night.'], ['Seven courses', 'Bread first, fish and lamb in the middle, something cold to finish.'], ['Coffee outside', 'Omani coffee and dates under the tree, for as long as you like.']]) } },
    id: 'tannour', name: 'Tannour', kind: 'Restaurant', from: 'Tannour',
    about: 'A ten-seat fire kitchen: home, menu and a page for booking.',
    build: function () {
      return site('tannour', 'Tannour', { palette: 'ember', fonts: 'gloock', shape: 'sharp' },
        { p: { logo: 'Tannour', cta: 'Book a seat' } },
        { o: { tone: 'dark', variant: 'booking' }, p: { logo: 'Tannour', line: 'Ten seats around one clay oven, Muttrah.', small: '© 2026 Tannour Table LLC · CR 1234567', reach: '+968 2400 0000 · table@tannour.example', social: soc } },
        [['Home', [
          S('hero', { variant: 'cover', tone: 'dark' }, { eyebrow: 'Fire kitchen · Muttrah', title: 'Ten seats. <i>One fire.</i>', text: 'Everything on the menu passes through a clay oven we light at noon. You sit at the counter and watch it happen.', cta: 'Book a seat', cta2: 'See the place', pic: { sample: 'fire-kitchen' }, note: 'Two sittings a night · Tuesday to Sunday' }),
          S('stats', { pad: 's' }, { items: pairs('num', 'label', [['10', 'Seats at the counter'], ['7', 'Courses each evening'], ['480°', 'Heat of the oven floor'], ['2019', 'Fire first lit']]) }),
          S('about', { variant: 'left' }, { eyebrow: 'The kitchen', title: 'A menu that follows the boats and the farms, not a printed card.', text: 'Chef Salim Al Harthy grew up baking bread in his grandmother’s tannour in Nizwa. The restaurant is that oven, made bigger, with a counter built around it.', text2: 'Fish comes from the Muttrah market each morning. Vegetables come from two farms in Barka. When something runs out, the course changes.', name: 'Salim Al Harthy', role: 'Chef and owner', pic: { art: 10 } }),
          S('services', { tone: 'tint', variant: 'rows' }, { eyebrow: 'Tonight', title: 'Three things the oven does best', text: 'The full menu changes weekly. These rarely leave.', items: pairs('title', 'text', [['Bread, straight from the wall', 'Slapped onto the oven wall and served in under a minute, with smoked butter and date vinegar.'], ['Kingfish over coals', 'Line-caught, salted for an hour, cooked on the embers and finished with dried lime.'], ['Lamb shoulder, eight hours', 'Wrapped in banana leaf and buried at the back of the oven from early morning.']]) }),
          S('gallery', { variant: 'strip' }, { eyebrow: 'The room', title: 'Counter, fire and not much else', items: pics([[8, 'The oven', 'Built by hand in 2019'], [9, 'Course four', 'Kingfish, dried lime'], [10, 'Bread and dips', 'Every sitting'], [7, 'The counter', 'Ten seats'], [0, 'The courtyard', 'For coffee after'], [6, 'The pantry', 'Pickles and vinegars']]) }),
          S('quotes', { tone: 'dark', variant: 'big' }, { eyebrow: 'Guests', title: 'What people say on the way out', items: quotes([['The best bread I have eaten in Oman, and I watched it being made half a metre away.', 'Noor Al Zadjali', 'Dinner for two', 'atelier'], ['No menu to read, no decisions to make. We just sat down and were looked after.', 'Daniel Tan', 'Visiting from Singapore', 'reader'], ['We booked the whole counter for my father’s birthday. He still talks about the lamb.', 'Marina Costa', 'Private evening', 'designer']]) }),
          S('cta', {}, { title: 'Seats go quickly at the weekend', text: 'Book up to four weeks ahead. Tell us about allergies and we will cook around them.', cta: 'Book a seat' })
        ]], ['Menu', [
          S('title', { tone: 'tint' }, { eyebrow: 'Menu', title: 'One menu, cooked for everyone at once', text: 'Seven courses, about two and a half hours. Prices are per guest in Omani rial.' }),
          S('prices', { variant: 'list' }, { eyebrow: 'This week', title: 'Choose a sitting', text: 'Service and water are included.', items: [
            price('Early sitting', 'OMR 24', 'per guest, 6:30 pm', 'Five courses, home by nine.', ['Bread and three dips', 'Fish or lamb as the main', 'Dessert from the cooling oven'], 'Book early'),
            price('Full fire', 'OMR 32', 'per guest, 8:45 pm', 'The whole menu at an easy pace.', ['Seven courses', 'Fish and lamb', 'Omani coffee and dates to finish'], 'Book full fire', true),
            price('Whole counter', 'OMR 290', 'up to ten guests', 'The restaurant to yourselves.', ['Menu planned with the chef', 'Any evening except Friday', 'Cake and flowers arranged on request'], 'Ask about a date')] }),
          S('faq', { tone: 'tint' }, { eyebrow: 'Before you come', title: 'Good to know', items: pairs('q', 'a', [['Can you cook for vegetarians?', 'Yes, with two days’ notice. The oven is just as good to aubergine and pumpkin as it is to lamb.'], ['Is there a children’s menu?', 'The early sitting welcomes children over eight, at half price for five smaller courses.'], ['Do you serve alcohol?', 'No. We make our own drinks: smoked laban, hibiscus and a cold-brewed karak.'], ['Where do I park?', 'There is free parking behind the fish market, a three-minute walk from the door.']]) })
        ]], ['Book', [
          S('contact', {}, { eyebrow: 'Book', title: 'Reserve a seat at the counter', text: 'Send a date and the number of guests. We reply the same day to confirm.', phone: '+968 2400 0000', email: 'table@tannour.example', address: 'Lane 12, behind the fish market<br>Muttrah, Muscat', hours: 'Tuesday to Sunday<br>Sittings at 6:30 and 8:45 pm', send: 'Ask for a table', place: 'Tannour' })
        ]]]);
    }
  });

  B.templates.push({
    id: 'calma', name: 'Calma Dental', kind: 'Dental clinic', from: 'Calma Dental',
    about: 'A friendly clinic: home, treatments with prices, the team and booking.',
    build: function () {
      return site('calma', 'Calma Dental', { palette: 'sea', fonts: 'jakarta', shape: 'round' },
        { p: { logo: 'Calma', cta: 'Book a check-up' } },
        { o: { tone: 'dark', variant: 'calling-card' }, p: { logo: 'Calma', line: 'Family dentistry in Al Khuwair, Muscat.', small: '© 2026 Calma Dental Clinic LLC · MOH licence 0000', reach: '+968 2400 0000 · hello@calma.example', social: soc } },
        [['Home', [
          S('hero', { tone: 'tint' }, { eyebrow: 'Family dental clinic · Al Khuwair', title: 'Calm, gentle dentistry <i>for the whole family.</i>', text: 'Unhurried appointments, clear prices and dentists who explain before they start. Most new patients are seen within the week.', cta: 'Book a check-up', cta2: 'See the clinic', pic: { sample: 'clinic' }, note: 'Open six days · Evening appointments' }),
          S('stats', { pad: 's' }, { items: pairs('num', 'label', [['12 yrs', 'Looking after Muscat families'], ['9,400', 'Patients on our books'], ['4.9', 'Average rating from 800 reviews'], ['Same day', 'Appointments for toothache']]) }),
          S('services', {}, { eyebrow: 'Treatments', title: 'Most of what a family needs, under one roof', text: 'For anything unusual we refer you to a specialist we trust.', items: pairs('title', 'text', [['Check-ups and cleaning', 'A full look, X-rays when needed and a proper clean. Forty unhurried minutes.'], ['Fillings and repairs', 'Tooth-coloured fillings, crowns and root canal care, numbed properly first.'], ['Braces and aligners', 'Clear aligners and fixed braces for teenagers and adults, with a price for the whole course.']]) }),
          S('steps', { tone: 'tint' }, { eyebrow: 'First visit', title: 'What happens when you come in', items: pairs('title', 'text', [['Tell us what hurts', 'A few questions at the desk. No forms to fill in on a clipboard.'], ['A careful look', 'Your dentist checks every tooth and shows you the pictures on screen.'], ['A written plan', 'What needs doing, what can wait and what each part costs.'], ['Only then, treatment', 'Nothing starts until you have said yes to the plan.']]) }),
          S('quotes', {}, { eyebrow: 'Patients', title: 'From people who used to dread the dentist', items: quotes([['My daughter asked when she could go back. I never thought I would write that about a dentist.', 'Fatma Al Riyami', 'Mother of two', 'atelier'], ['They told me the price before starting and it did not change. The filling was painless.', 'Ama Mensah', 'Patient since 2021', 'maker'], ['I had avoided dentists for ten years. Dr Huda took an hour just to talk it through first.', 'Sultan Al Habsi', 'Nervous patient', 'terrace']]) }),
          S('cta', { tone: 'dark' }, { title: 'Toothache today?', text: 'Call before noon and we will see you the same day. Check-ups can be booked online at any hour.', cta: 'Book a check-up' })
        ]], ['Treatments', [
          S('title', { tone: 'tint' }, { eyebrow: 'Treatments and prices', title: 'Know the cost before you sit down', text: 'Prices in Omani rial. Most insurers are accepted; bring your card and we handle the claim.' }),
          S('prices', {}, { eyebrow: 'Common visits', title: 'Three places to start', text: 'A full price list is at the front desk and sent with every plan.', items: [
            price('Check-up', 'OMR 15', 'per visit', 'For anyone new, or due a look.', ['Full examination', 'X-rays if needed', 'Written plan and prices'], 'Book a check-up'),
            price('Check-up and clean', 'OMR 32', 'about 40 minutes', 'What most people need twice a year.', ['Everything in a check-up', 'Scale and polish', 'Advice you can actually follow'], 'Book this visit', true),
            price('Whitening', 'OMR 120', 'full course', 'Done at home with trays made for you.', ['Moulds taken in clinic', 'Two weeks of gel', 'Review visit included'], 'Ask about whitening')] }),
          S('faq', { tone: 'tint', variant: 'aside' }, { eyebrow: 'Questions', title: 'Asked at the front desk', items: pairs('q', 'a', [['Do you treat children?', 'From the first tooth. Children under six have a short, playful first visit at no charge.'], ['I am nervous. What can you do?', 'Tell us when you book. We allow extra time, explain each step and stop whenever you raise a hand.'], ['Which insurers do you accept?', 'Most of the large ones in Oman. Call with your card and we will check in two minutes.'], ['Can I pay in parts?', 'For braces, aligners and larger plans, yes: monthly, with no interest.']]) })
        ]], ['Team', [
          S('title', {}, { eyebrow: 'The team', title: 'Four dentists, one way of working', text: 'Explain first, treat second, and never rush.' }),
          S('about', {}, { eyebrow: 'Our lead dentist', title: 'A clinic started by someone who was afraid of dentists.', text: 'Dr Huda Al Maskari opened Calma in 2014 with one chair and a rule: nobody is treated until they understand the plan. The clinic now has four dentists and the same rule.', text2: 'Every room has a screen so you can see what we see, and a ceiling worth looking at.', name: 'Dr Huda Al Maskari', role: 'Founder and lead dentist', pic: { art: 13 } }),
          S('gallery', { tone: 'tint', variant: 'grid' }, { eyebrow: 'The clinic', title: 'A look around before you visit', items: pics([[13, 'Waiting room', 'Quiet, with good tea'], [11, 'Treatment room 2', 'Screens at every chair'], [12, 'Children’s corner', 'Books and a fish tank'], [3, 'Morning light', 'East-facing rooms'], [1, 'Front desk', 'Open from 8'], [4, 'The entrance', 'Ground floor, step-free']]) })
        ]], ['Book', [
          S('contact', {}, { eyebrow: 'Book', title: 'Book a visit', text: 'Send a preferred day and we will call to confirm a time.', phone: '+968 2400 0000', email: 'hello@calma.example', address: 'Building 41, Dohat Al Adab Street<br>Al Khuwair, Muscat', hours: 'Saturday to Thursday, 8 to 8<br>Friday closed', send: 'Request an appointment', place: 'Calma Dental' })
        ]]]);
    }
  });

  B.templates.push({
    extra: { about: { eyebrow: 'Who we are', title: 'Guides who grew up swimming in these wadis.', text: 'Wadi Trails began in 2017 with one 4x4 and a cousin who knew every path on Jebel Akhdar. Today eleven of us lead trips, and all of us still live in the villages we walk through.', text2: 'We keep groups to eight, carry out everything we carry in, and pay the families whose land we cross.', name: 'Hamed Al Riyami', role: 'Founder and lead guide', pic: { art: 16 } } },
    id: 'wadi', name: 'Wadi Trails', kind: 'Adventure tours', from: 'Wadi Trails',
    about: 'Guided hikes and camps: home, trips with prices and a contact page.',
    build: function () {
      return site('wadi', 'Wadi Trails', { palette: 'sunset', fonts: 'shoulders', shape: 'soft', size: 'l' },
        { o: { variant: 'split' }, p: { logo: 'Wadi Trails', cta: 'Plan a trip' } },
        { o: { tone: 'dark', variant: 'gallery' }, p: { logo: 'Wadi Trails', line: 'Small-group hikes, swims and camps across Oman.', small: '© 2026 Wadi Trails LLC · Tourism licence 0000', reach: '+968 9000 0000 · go@waditrails.example', social: soc } },
        [['Home', [
          S('hero', { variant: 'cover', tone: 'dark' }, { eyebrow: 'Guided trips · Oman', title: 'Where the mountains hide the <i>water.</i>', text: 'Day hikes, canyon swims and nights under the stars, led by guides who grew up in these valleys. Eight people at most.', cta: 'Plan a trip', cta2: 'See the trips', pic: { sample: 'mountain' }, note: 'October to April · Pick-up from Muscat' }),
          S('stats', { pad: 's' }, { items: pairs('num', 'label', [['8', 'People at most per group'], ['23', 'Routes we know by heart'], ['11', 'Local guides, all first-aid trained'], ['0', 'Bags of rubbish left behind']]) }),
          S('services', { tone: 'tint' }, { eyebrow: 'Ways to go', title: 'Pick how far you want to walk', text: 'Every trip includes transport, food, water and the right kit.', items: pairs('title', 'text', [['Wadi day', 'An easy walk and a long swim. Good for families and first-timers; back in Muscat for dinner.'], ['Ridge hike', 'A full day on the old donkey paths of Jebel Akhdar, with lunch in a mountain village.'], ['Two-day camp', 'Hike in, cook on a fire, sleep on the plateau and wake up above the clouds.']]) }),
          S('gallery', { variant: 'mosaic' }, { eyebrow: 'Out there', title: 'Places we keep going back to', items: pics([[14, 'Wadi Shab', 'Swim to the hidden cave'], [15, 'Jebel Shams', 'Camp on the rim'], [16, 'Balcony walk', 'Four hours, big views'], [5, 'Misfat Al Abriyeen', 'Village and falaj'], [0, 'Wahiba edge', 'Sunset dune walk'], [4, 'Bimmah', 'Sinkhole stop']]) }),
          S('steps', { tone: 'tint', variant: 'line' }, { eyebrow: 'How it works', title: 'From message to mountain', items: pairs('title', 'text', [['Tell us your dates', 'And how fit the group is. We suggest two or three routes.'], ['We sort the rest', 'Permits, 4x4s, food and kit. You get a short packing list.'], ['Pick-up at dawn', 'From your door in Muscat, with coffee already in the car.'], ['Photos the next day', 'Your guide carries a camera so you can leave yours behind.']]) }),
          S('quotes', { tone: 'dark' }, { eyebrow: 'Trip reports', title: 'Told around the fire', items: quotes([['Our guide Hamed knew every family in the village. It felt like visiting with a friend, not a tour.', 'Marina Costa', 'Ridge hike', 'designer'], ['The kids swam into the cave and have not stopped talking about it. Perfectly paced for them.', 'Yousuf Al Lawati', 'Wadi day, family of five', 'terrace'], ['Waking up on the rim of Jebel Shams was the best morning of our year in Oman.', 'Ama Mensah', 'Two-day camp', 'maker']]) }),
          S('cta', {}, { title: 'The season is short. Dates fill up.', text: 'Tell us when you are free and how far you like to walk. We answer within a day.', cta: 'Plan a trip' })
        ]], ['Trips', [
          S('title', { tone: 'tint' }, { eyebrow: 'Trips and prices', title: 'Three trips, all-inclusive', text: 'Prices per person in Omani rial, for groups of four or more. Smaller groups are welcome; ask for a quote.' }),
          S('prices', {}, { eyebrow: 'This season', title: 'Choose your distance', text: 'Transport, food, water, kit and a guide are always included.', items: [
            price('Wadi day', 'OMR 35', 'per person', 'Easy. Ages six and up.', ['Pick-up at 7 am', 'Two-hour walk, long swim', 'Picnic lunch by the pools'], 'Ask about dates'),
            price('Ridge hike', 'OMR 48', 'per person', 'Moderate. Six hours on foot.', ['Pick-up at 5:30 am', 'Village lunch', 'Back by sunset'], 'Ask about dates', true),
            price('Two-day camp', 'OMR 110', 'per person', 'Moderate. One night out.', ['Tents, mats and sleeping bags', 'Dinner and breakfast on the fire', 'Sunrise on the rim'], 'Ask about dates')] }),
          S('faq', {}, { eyebrow: 'Before you book', title: 'Fair questions', items: pairs('q', 'a', [['How fit do I need to be?', 'For a wadi day, able to walk for two hours. For the ridge and the camp, comfortable with a long day on uneven ground.'], ['What if it rains?', 'Wadis flood quickly, so we never take the risk. We move the date or refund you in full.'], ['Do you run private trips?', 'Yes. Most of our trips are private groups: families, offices and friends visiting.'], ['What should I bring?', 'Shoes that can get wet, a hat and a change of clothes. We bring everything else.']]) })
        ]], ['Contact', [
          S('contact', {}, { eyebrow: 'Contact', title: 'Plan a trip', text: 'Dates, group size and how far you like to walk. That is all we need to start.', phone: '+968 9000 0000', email: 'go@waditrails.example', address: 'Meet-up point: Al Mouj car park<br>Muscat, Oman', hours: 'Messages answered daily, 7 to 9<br>Trips run October to April', send: 'Send trip request', place: 'Wadi Trails meet-up point' })
        ]]]);
    }
  });

  B.templates.push({
    extra: {
      steps: { eyebrow: 'كيف نعمل', title: 'من الزيارة الأولى إلى يوم السكن', items: pairs('title', 'text', [['زيارة منزلية', 'نقيس ونصوّر ونستمع إليك. يصلك ملخّص مكتوب خلال ثلاثة أيام.'], ['التصميم', 'مخططات وخامات وألوان، نراجعها معك حتى ترضى عنها.'], ['التسعير', 'سعر واضح لكل بند قبل أن يبدأ أي عمل.'], ['التنفيذ والتسليم', 'نشرف على الموقع أسبوعيًا ونسلّمك البيت جاهزًا للسكن.']]) },
      cta: { title: 'تفكّر في غرفة واحدة، أم في البيت كله؟', text: 'أخبرنا بما يدور في ذهنك. الزيارة الأولى مجانية ودون أي التزام.', cta: 'احجز زيارة منزلية' },
      title: { eyebrow: 'سحاب للتصميم الداخلي', title: 'عنوان هذه الصفحة', text: 'سطر أو سطران يوضّحان ما سيجده الزائر هنا.' },
      custom: { cols: [[{ type: 'heading', align: 'start', text: 'ابدأ من قسم فارغ', size: 'm' }, { type: 'text', align: 'start', text: 'اسحب العناصر من القائمة الجانبية: عناوين ونصوص وأزرار وصور وقوائم. كل عمود يرتّب ما تضعه فيه.', size: 'm' }, { type: 'button', align: 'start', text: 'تواصل معنا', to: '#contact', look: 'solid' }], [{ type: 'picture', align: 'start', pic: { art: 4 }, ratio: '4x3' }], []] }
    },
    blocks: { heading: { text: 'عنوان جديد' }, text: { text: 'اكتب بضعة أسطر هنا. انقر لتبدأ الكتابة.' }, button: { text: 'تواصل معنا' }, list: { rows: [{ t: 'النقطة الأولى' }, { t: 'النقطة الثانية' }, { t: 'النقطة الثالثة' }] } },
    pages: { blank: ['صفحة جديدة', 'عنوان هذه الصفحة', 'سطر أو سطران يوضّحان ما سيجده الزائر هنا.'], about: ['من نحن', 'الفريق الذي يقف خلف العمل', 'من نحن، وكيف نعمل، وماذا يقول عملاؤنا.'], services: ['خدماتنا', 'ما الذي نستطيع أن نقدّمه لك', 'خذ الرحلة كاملة، أو الجزء الذي تحتاجه فقط.'], work: ['أعمالنا', 'مشاريع نعتزّ بها', 'نماذج من أحدث ما أنجزناه. اطلب منا المزيد مما يشبه مشروعك.'], contact: ['تواصل معنا', '', ''] },
    words: { 'New point': 'نقطة جديدة', 'New link': 'رابط جديد', 'New page': 'صفحة جديدة', 'Team member': 'عضو في الفريق', 'Role': 'الدور', 'Introduce this person and their work.': 'اكتب نبذة عن عضو الفريق وعمله.', 'New session': 'جلسة جديدة', 'Location and details': 'المكان والتفاصيل' },
    id: 'sahab-ar', name: 'سحاب', kind: 'Arabic · right to left', from: '',
    about: 'The interior studio site written in Arabic, laid out right to left.',
    build: function () {
      var contact = S('contact', {}, { eyebrow: 'تواصل معنا', title: 'تفضّل بزيارة الاستوديو', text: 'عيّنات وخامات ومخططات وقهوة طيبة، على بُعد دقائق من شاطئ القرم.', phone: '<bdi dir="ltr">+968 2400 0000</bdi>', email: 'hello@sahab.example', address: 'سكة ٢٢٣٨، مرتفعات القرم<br>مسقط، سلطنة عُمان', hours: 'من الأحد إلى الخميس، ٩ صباحًا – ٦ مساءً<br>السبت بموعد مسبق', send: 'أرسل الرسالة', place: 'استوديو سحاب' });
      return site('sahab-ar', 'سحاب للتصميم الداخلي', { dir: 'rtl' },
        { p: { logo: 'سحاب', cta: 'احجز زيارة' } },
        { o: { tone: 'dark', variant: 'directory' }, p: { logo: 'سحاب', line: 'تصميم داخلي وإشراف على التنفيذ، مسقط.', small: '© 2026 سحاب للتصميم الداخلي ش.م.م · س.ت 1234567', reach: '<bdi dir="ltr">+968 2400 0000</bdi> · hello@sahab.example', social: soc } },
        [['الرئيسية', [
          S('hero', { tone: 'tint' }, { eyebrow: 'استوديو تصميم داخلي · مسقط', title: 'بيوت تشبه <i>أهلها</i>.', text: 'نصمّم في سحاب بيوتًا هادئة وعملية في أنحاء عُمان. نخطّط المساحة ونختار كل خامة ونشرف على التنفيذ، لتسكن بيتك دون عناء.', cta: 'احجز زيارة منزلية', cta2: 'شاهد أعمالنا', pic: { sample: 'studio' }, note: 'الزيارة الأولى مجانية · نردّ خلال يوم واحد' }),
          S('stats', { pad: 's' }, { items: pairs('num', 'label', [['+140', 'بيتًا أنجزناه منذ 2014'], ['11', 'مصمّمًا ومشرفًا في الفريق'], ['4.9', 'متوسط تقييم عملائنا'], ['6 أسابيع', 'من الزيارة إلى المخطط النهائي']]) }),
          S('about', {}, { eyebrow: 'الاستوديو', title: 'فريق صغير يرافق مشروعك من أول رسمة إلى آخر وسادة.', text: 'بدأنا سحاب عام 2014 بعد سنوات قضيناها في إصلاح فلل تُركت نصف منجزة. ولكل مشروع إلى اليوم مصمّم واحد مسؤول، ومشرف موقع واحد، وسعر واحد واضح.', text2: 'نعمل مع نجّارين ومعامل حجر ومنجّدين نعرفهم منذ عشر سنوات، وأغلبهم على بُعد ساعة من مسقط.', name: 'مها اللواتية', role: 'المؤسِّسة وكبيرة المصمّمين', pic: { art: 1 } }),
          S('services', { tone: 'tint' }, { eyebrow: 'ماذا نقدّم', title: 'ثلاث طرق للعمل معنا', text: 'خذ الرحلة كاملة، أو الجزء الذي تحتاجه فقط.', items: pairs('title', 'text', [['تصميم البيت كاملًا', 'المخططات والإضاءة وأعمال النجارة وكل الخامات، لبناء جديد أو تجديد شامل، مرسومة ومسعّرة قبل بدء العمل.'], ['غرفة واحدة بإتقان', 'مطبخ أو مجلس أو غرفة نوم: تصميم كامل مع قائمة مشتريات يمكنك تنفيذها بنفسك.'], ['الإشراف على التنفيذ', 'نتابع المقاول عنك، بزيارات أسبوعية للموقع وتقرير مصوّر بعد كل زيارة.']]) }),
          S('gallery', { variant: 'mosaic' }, { eyebrow: 'أحدث الأعمال', title: 'بيوت سلّمناها هذا العام', items: pics([[2, 'فيلا الفناء', 'الموج · 2026'], [3, 'شقة على البحر', 'القرم · 2026'], [4, 'مجلس العائلة', 'بوشر · 2025'], [5, 'بيت الدرج', 'الخوض · 2025'], [6, 'مكتبة منزلية', 'العذيبة · 2025'], [7, 'غرفة الطعام', 'المعبيلة · 2025']]) }),
          S('quotes', { tone: 'dark' }, { eyebrow: 'عملاؤنا', title: 'بكلمات من يسكنون هذه البيوت', items: quotes([['كنا نحرّك الكراسي كلما اجتمعت العائلة عندنا. اليوم نتناول غداء الأحد جميعًا حول طاولة واحدة.', 'آما منساه', 'غرفة معيشة عائلية · أكرا، غانا'], ['أنهوا العمل قبل الموعد بيومين، وجاءت الفاتورة النهائية مطابقة لعرض السعر حتى آخر بيسة.', 'خالد البلوشي', 'تجديد فيلا · مسقط، عُمان'], ['فردنا المخططات على طاولة المطبخ في سنغافورة، وعرف المقاول بالضبط أين يركّب الرفوف الجديدة.', 'دانيال تان', 'تصميم عن بُعد · سنغافورة'], ['احتفظنا بخزانة جدتي في التصميم الجديد. صارت أول ما يلفت انتباه من يدخل بيتنا.', 'مارينا كوستا', 'تجديد شقة · ساو باولو، البرازيل']]) }),
          S('prices', {}, { eyebrow: 'الأسعار', title: 'أتعاب واضحة نتفق عليها قبل أن نبدأ', text: 'الأسعار بالريال العُماني. الأثاث وأعمال البناء تُسعَّر على حدة.', items: [
            price('استشارة', '45 ر.ع', 'ساعتان في بيتك', 'لرأي ثانٍ أو حلّ سريع.', ['جولة في البيت مع المصمّم', 'ملاحظات مكتوبة وقائمة مشتريات', 'تُخصم الأتعاب إذا تعاقدت على مشروع'], 'احجز زيارة'),
            price('غرفة واحدة', '380 ر.ع', 'للغرفة', 'تصميم كامل تنفّذه بنفسك.', ['مخطط وتوزيع للأثاث', 'لوحة خامات وألوان', 'قائمة مشتريات بالمورّدين'], 'ابدأ بغرفة', true),
            price('البيت كاملًا', 'من 2,400 ر.ع', 'حسب المساحة', 'من المخطط إلى يوم السكن.', ['كل الغرف والإضاءة والنجارة', 'إشراف أسبوعي على الموقع', 'مصمّم واحد مسؤول عن مشروعك'], 'اطلب عرض سعر')] }),
          S('faq', { tone: 'tint', variant: 'aside' }, { eyebrow: 'يهمّك أن تعرف', title: 'أسئلة نسمعها كل أسبوع', items: pairs('q', 'a', [['هل تعملون خارج مسقط؟', 'نعم، ننفّذ مشاريع في أنحاء عُمان. خارج مسقط نضيف وقت التنقّل إلى الأتعاب ونجمع زيارات الموقع لتبقى التكلفة منخفضة.'], ['كم يستغرق تصميم بيت كامل؟', 'من ستة إلى ثمانية أسابيع من الزيارة الأولى إلى المخططات النهائية، حسب مساحة البيت.'], ['هل أستطيع استخدام أثاثي الحالي؟', 'بالتأكيد. نبدأ بما تحبّه مما لديك ونبني التصميم حوله.'], ['هل تتعاملون مع مقاولي؟', 'نعم. نسلّمه مخططات تنفيذية واضحة ونتابع عمله في الموقع إن رغبت.']]) }),
          contact
        ]]]);
    }
  });

  // Sample sections use the people, places and vocabulary of the chosen starter.
  var libraryCopy = {
    tannour: {
      project: ['From the kitchen', 'A clay oven built by hand', 'Clay from Bahla, a slow first firing and a wall thick enough to hold heat until morning. This is where every sitting begins.', 'Muttrah · The kitchen', 8],
      comparison: ['At the counter', 'From the oven to the plate', 'At the fire', 'At the table', 8, 9],
      team: ['The kitchen', 'Behind the counter', [['Salim Al Harthy', 'Chef and owner', 'Lights the oven and chooses the day’s fish.'], ['Noor Said', 'Host', 'Welcomes each sitting and looks after the counter.']]],
      schedule: ['An evening here', 'Two sittings around the fire', [['18:00', 'First sitting', 'Bread from the oven, followed by the first catch.'], ['20:30', 'Second sitting', 'The late menu, followed by coffee in the courtyard.']]]
    },
    calma: {
      project: ['Inside the practice', 'A quieter place for a first visit', 'Daylight, a clear view of the room and time to ask questions help patients settle into the chair.', 'Calma Dental · The practice', 13],
      comparison: ['The practice', 'Two views of the clinic', 'Reception', 'Dental care', 13, 11],
      team: ['Our people', 'Meet your care team', [['Dr Huda Al Maskari', 'Lead dentist', 'Talks through each step and answers questions before treatment.'], ['Noor Said', 'Patient coordinator', 'Arranges visits and helps patients prepare.']]],
      schedule: ['Visit the clinic', 'Your first appointment', [['09:00', 'Welcome and check-in', 'Meet your coordinator at reception.'], ['09:15', 'Meet the dentist', 'Discuss your concerns and the options for your visit.']]]
    },
    wadi: {
      project: ['Field notes', 'A morning at the pools', 'Our guides follow the shade into the canyon, stopping at quiet ledges along the water before the return walk.', 'Wadi Trails · Oman', 14],
      comparison: ['Trail guide', 'From the ridge to the water', 'On the ridge', 'At the pools', 16, 14],
      team: ['Guides', 'The people who know the trail', [['Salim Al Balushi', 'Lead guide', 'Chooses the route and sets a comfortable pace.'], ['Maha Said', 'Trip coordinator', 'Arranges the meeting point and answers kit questions.']]],
      schedule: ['Itinerary', 'A day on the trail', [['06:30', 'Meet at the trailhead', 'Coffee, kit checks and a short briefing.'], ['08:00', 'Reach the pools', 'A guided walk with time for a rest by the water.'], ['11:30', 'Return to base', 'Lunch and the drive back.']]]
    },
    'sahab-ar': {
      project: ['مشروع مميز', 'بيت الفناء', 'يجمع الفناء المظلّل ثلاثة أجيال حول مائدة واحدة. وتفتح الحواجز الخشبية غرفة الجلوس على الحديقة كل مساء.', 'تصميم سكني · الموج', 5],
      comparison: ['قبل وبعد', 'مساحة واحدة بتصميمين', 'قبل', 'بعد', 17, 2],
      team: ['فريقنا', 'تعرّف على فريق المشروع', [['مها اللواتية', 'مديرة الاستوديو', 'ترافقك من اللقاء الأول وتساعدك في تحديد احتياجاتك.'], ['سامي حداد', 'مدير المشروع', 'ينسّق التفاصيل مع فريق التصميم والتنفيذ.']]],
      schedule: ['زيارة الاستوديو', 'صباح في الاستوديو', [['٩:٠٠', 'قهوة في الفناء', 'لقاء مع الفريق والتعرّف على برنامج الزيارة.'], ['١٠:٠٠', 'جولة بين الخامات', 'شاهد العيّنات وقارن الألوان والملمس.'], ['١١:٣٠', 'مراجعة المخططات', 'جلسة قصيرة لمناقشة أفكارك واحتياجات بيتك.']]]
    }
  };
  B.templates.forEach(function (template) {
    var data = libraryCopy[template.id];
    if (!data) return;
    var project = data.project, compare = data.comparison, team = data.team, schedule = data.schedule;
    Object.assign(template.extra || (template.extra = {}), {
      project: { eyebrow: project[0], title: project[1], text: project[2], meta: project[3], pic: { art: project[4] } },
      comparison: { eyebrow: compare[0], title: compare[1], left: compare[2], right: compare[3], beforePic: { art: compare[4] }, afterPic: { art: compare[5] } },
      team: { eyebrow: team[0], title: team[1], items: team[2].map(function (p) { return { name: p[0], role: p[1], text: p[2] }; }) },
      schedule: { eyebrow: schedule[0], title: schedule[1], items: schedule[2].map(function (p) { return { time: p[0], title: p[1], text: p[2] }; }) }
    });
  });
})();
