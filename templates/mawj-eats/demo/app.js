/* Mawj Eats: a fictional Muscat food delivery app (template demo). Everything runs in the page; nothing is sent. */
(() => {
'use strict';
const d = document, root = d.documentElement;
const $ = (s, r = d) => r.querySelector(s);
const $$ = (s, r = d) => [...r.querySelectorAll(s)];
const app = $('#app'), nav = $('#nav'), restEl = $('#s-rest'), trackEl = $('#s-track'), basketEl = $('#s-basket'), fbar = $('#fbar');
const mqWide = matchMedia('(min-width:768px)'), mqXL = matchMedia('(min-width:1280px)'), mqRM = matchMedia('(prefers-reduced-motion: reduce)');
const isWide = () => mqWide.matches, isXL = () => mqXL.matches;
const reduced = () => mqRM.matches || root.classList.contains('rm');
const store = {
  get(k, f) { try { const v = localStorage.getItem('mawj:' + k); return v == null ? f : JSON.parse(v); } catch (e) { return f; } },
  set(k, v) { try { localStorage.setItem('mawj:' + k, JSON.stringify(v)); } catch (e) { /* storage is optional */ } }
};
const bz = n => Math.round(n * 1000);
const omr = b => 'OMR ' + (b / 1000).toFixed(3);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (id, c = '') => `<svg class="ic ${c}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const starIc = () => '<svg class="icf" aria-hidden="true"><use href="#i-star"/></svg>';
const art = (id, c = '') => `<svg class="art ${c}" viewBox="0 0 120 120" aria-hidden="true"><use href="#a-${id}"/></svg>`;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const tfmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Muscat' });
const clock = t => tfmt.format(new Date(t)).replace(' AM', ' am').replace(' PM', ' pm');

/* ---------------- data ---------------- */
const CZ = [
  ['all', 'All', 'all', '#FFE3D6'], ['omani', 'Omani', 'meat', '#FFE1CC'], ['burgers', 'Burgers', 'burger', '#FFE9C2'],
  ['pizza', 'Pizza', 'pizza', '#FFD9D2'], ['healthy', 'Healthy', 'bowl', '#D8F3E3'], ['arabic', 'Arabic', 'wrap', '#FCE6CF'],
  ['sushi', 'Sushi', 'sushi', '#D3F0EE'], ['indian', 'Indian', 'curry', '#FFE4BF'], ['seafood', 'Seafood', 'fish', '#D9E7FF'],
  ['desserts', 'Desserts', 'icecream', '#FFDDE7'], ['coffee', 'Coffee', 'karak', '#EFE3D6'], ['asian', 'Asian', 'noodles', '#FFE0D9'],
  ['mexican', 'Mexican', 'taco', '#FFF0C2']
];
const R = [
  { id: 'shuwa', n: 'Sablah Shuwa House', cs: ['omani'], cl: 'Omani · Shuwa', area: 'Al Khuwair', r: 4.8, rc: '1.2k', t: [30, 40], fee: .5, min: 3, art: 'meat', side: ['rice', 'drink'], bg: '#FF6B4A' },
  { id: 'kettle', n: 'Copper Kettle', cs: ['coffee', 'omani'], cl: 'Karak & paratha', area: 'Al Mouj', r: 4.6, rc: '2.4k', t: [15, 20], fee: .3, min: 1, art: 'karak', side: ['bread', 'dates'], bg: '#FFB627', off: { txt: 'Free delivery', free: 1 } },
  { id: 'bun', n: 'Bun Theory', cs: ['burgers'], cl: 'Smash burgers', area: 'Al Mouj', r: 4.5, rc: '860', t: [20, 30], fee: .4, min: 2.5, art: 'burger', side: ['fries', 'drink'], bg: '#5B1E66', off: { txt: '20% off', pct: 20 } },
  { id: 'nami', n: 'Nami Roll Co.', cs: ['sushi', 'asian'], cl: 'Sushi & rolls', area: 'Shatti Al Qurum', r: 4.7, rc: '640', t: [30, 40], fee: .7, min: 4, art: 'sushi', side: ['drink', 'noodles'], bg: '#14A3A3' },
  { id: 'mandi', n: 'Mandi Majlis', cs: ['arabic', 'omani'], cl: 'Mandi & grills', area: 'Al Khoudh', r: 4.4, rc: '1.9k', t: [35, 45], fee: .5, min: 3, art: 'rice', side: ['kebab', 'drink'], bg: '#FF8A3D' },
  { id: 'grain', n: 'Grain & Glow', cs: ['healthy'], cl: 'Bowls & juices', area: 'Madinat Sultan Qaboos', r: 4.7, rc: '1.1k', t: [15, 25], fee: .4, min: 2.5, art: 'bowl', side: ['drink', 'salad'], bg: '#2BB58A', h: 1, off: { txt: '15% off', pct: 15 } },
  { id: 'dhow', n: 'Dhow Slice', cs: ['pizza'], cl: 'Wood-fired pizza', area: 'Qurum', r: 4.3, rc: '1.5k', t: [25, 35], fee: .5, min: 3, art: 'pizza', side: ['drink', 'salad'], bg: '#E8442E', off: { txt: '30% off', pct: 30 } },
  { id: 'souq', n: 'Souq Spice Kitchen', cs: ['indian'], cl: 'Curries & biryani', area: 'Ruwi', r: 4.6, rc: '2.1k', t: [25, 35], fee: .4, min: 2.5, art: 'curry', side: ['bread', 'rice'], bg: '#F4A32B' },
  { id: 'sidab', n: 'Sidab Catch', cs: ['seafood', 'omani'], cl: 'Seafood grill', area: 'Al Bustan', r: 4.8, rc: '720', t: [30, 45], fee: .8, min: 5, art: 'fish', side: ['rice', 'drink'], bg: '#4C7DFF' },
  { id: 'halwa', n: 'Halwa Lane', cs: ['desserts', 'omani'], cl: 'Omani sweets', area: 'Mutrah', r: 4.9, rc: '3.3k', t: [15, 25], fee: .4, min: 1.5, art: 'halwa', side: ['coffee', 'dates'], bg: '#C2185B', off: { txt: 'Free delivery', free: 1 } },
  { id: 'leaf', n: 'Leaf & Lime', cs: ['healthy'], cl: 'Salads & soups', area: 'Al Khuwair', r: 4.5, rc: '540', t: [20, 25], fee: .4, min: 2, art: 'salad', side: ['drink', 'bowl'], bg: '#8CC63F', h: 1 },
  { id: 'tide', n: 'Shawarma Tide', cs: ['arabic'], cl: 'Shawarma & wraps', area: 'Al Ghubrah', r: 4.4, rc: '4.1k', t: [10, 20], fee: .3, min: 1, art: 'wrap', side: ['fries', 'drink'], bg: '#F25C54', off: { txt: 'Free delivery', free: 1 } },
  { id: 'taco', n: 'Taco Wadi', cs: ['mexican'], cl: 'Tacos & bowls', area: 'Al Mouj', r: 4.2, rc: '380', t: [25, 35], fee: .5, min: 2.5, art: 'taco', side: ['drink', 'mezze'], bg: '#FFC23D' },
  { id: 'wok', n: 'Wok Wave', cs: ['asian'], cl: 'Noodles & dim sum', area: 'Bausher', r: 4.5, rc: '990', t: [20, 30], fee: .5, min: 2.5, art: 'noodles', side: ['dumplings', 'drink'], bg: '#7B2D8E', off: { txt: '10% off', pct: 10 } },
  { id: 'bean', n: 'Bean Breeze', cs: ['coffee'], cl: 'Coffee & brunch', area: 'Shatti Al Qurum', r: 4.6, rc: '1.7k', t: [10, 15], fee: .3, min: 1.5, art: 'coffee', side: ['cake', 'bread'], bg: '#0FA3B1', h: 1 },
  { id: 'scoop', n: 'Scoop Dunes', cs: ['desserts'], cl: 'Ice cream & shakes', area: 'Seeb', r: 4.6, rc: '830', t: [15, 25], fee: .4, min: 1.5, art: 'icecream', side: ['cake', 'drink'], bg: '#FF7AA2' }
];
const OPT = {
  size: { t: 'Size', one: 1, o: [['Regular', 0], ['Large', .6]] },
  burger: { t: 'Add-ons', max: 3, o: [['Extra cheese', .2], ['Caramelised onions', .15], ['Jalapeños', .15], ['Extra patty', .9]] },
  spice: { t: 'Spice level', one: 1, o: [['Mild', 0], ['Medium', 0], ['Hot', 0]] },
  rice: { t: 'Rice', one: 1, o: [['Saffron rice', 0], ['Plain white rice', 0], ['No rice, more salad', 0]] },
  meat: { t: 'Extras', max: 3, o: [['Extra meat', 1.2], ['Daqoos tomato sauce', .15], ['Fried onions', .2], ['Toasted nuts', .3]] },
  base: { t: 'Base', one: 1, o: [['Quinoa', 0], ['Brown rice', 0], ['Mixed greens', 0]] },
  bowl: { t: 'Boost it', max: 3, o: [['Avocado', .4], ['Grilled halloumi', .5], ['Soft-boiled egg', .2], ['Extra chicken', .7]] },
  crust: { t: 'Crust', one: 1, o: [['Classic', 0], ['Thin and crispy', 0], ['Cheese-stuffed', .5]] },
  top: { t: 'Extra toppings', max: 4, o: [['Mushrooms', .2], ['Olives', .2], ['Jalapeños', .2], ['Extra mozzarella', .4]] },
  sugar: { t: 'Sweetness', one: 1, o: [['Regular', 0], ['Less sweet', 0], ['No sugar', 0]] },
  karak: { t: 'Add-ons', max: 2, o: [['Saffron', .2], ['Extra cardamom', .1]] },
  milk: { t: 'Milk', one: 1, o: [['Full cream', 0], ['Oat', .2], ['Almond', .2]] },
  shot: { t: 'Extras', max: 2, o: [['Extra shot', .3], ['Vanilla syrup', .2]] },
  sweet: { t: 'Make it extra', max: 2, o: [['Scoop of vanilla', .4], ['Extra pistachio', .2]] },
  sushi: { t: 'Sauces', max: 3, o: [['Spicy mayo', .15], ['Eel sauce', .15], ['Extra ginger', 0]] },
  sauce: { t: 'Sauces', max: 3, o: [['Garlic toum', 0], ['Chilli', 0], ['Tahini', .1]] },
  scoops: { t: 'Scoops', one: 1, o: [['Single', 0], ['Double', .6], ['Triple', 1.1]] },
  grill: { t: 'Cooking', one: 1, o: [['Grilled', 0], ['Fried', 0], ['Tandoor', .3]] }
};
/* [name, description, price OMR, art, option groups, flags (p popular, v veggie)] */
const M = {
  shuwa: [
    ['Shuwa platters', [
      ['Classic shuwa platter', 'Lamb slow-roasted in the sand oven, saffron rice and daqoos sauce.', 4.9, 'meat', 'rice,meat', 'p'],
      ['Shuwa for two', 'A double portion with two rice beds, salad and two laban.', 8.5, 'rice', 'rice,meat'],
      ['Shuwa wrap', 'Pulled shuwa, pickles and garlic in warm Omani bread.', 2.2, 'wrap', 'sauce']]],
    ['Omani favourites', [
      ['Chicken maqbous', 'Spiced rice with tender chicken and crispy onions.', 3.4, 'rice', 'spice,meat', 'p'],
      ['Mashuai kingfish', 'Whole grilled kingfish with lemon rice.', 4.2, 'fish', 'rice'],
      ['Harees', 'Slow-cooked wheat and chicken, finished with ghee.', 2.1, 'curry', '']]],
    ['Sides', [
      ['Omani bread', 'Thin, crisp and fresh off the griddle.', .4, 'bread', '', 'v'],
      ['Daqoos and salad', 'Tangy tomato sauce with a chopped salad.', .6, 'salad', '', 'v']]],
    ['Sweets and drinks', [
      ['Omani halwa cup', 'Saffron, rosewater and cardamom.', 1.1, 'halwa', 'sweet', 'p'],
      ['Laban with mint', 'Cold, salted and very refreshing.', .6, 'drink', 'size', 'v']]]
  ],
  kettle: [
    ['Karak', [
      ['Classic karak', 'Strong tea, evaporated milk and cardamom.', .3, 'karak', 'sugar,karak', 'p'],
      ['Saffron karak', 'Our classic with a pinch of saffron.', .5, 'karak', 'sugar'],
      ['Iced karak', 'Shaken over ice with a little date syrup.', .9, 'drink', 'sugar']]],
    ['Paratha', [
      ['Crisps and cheese paratha', 'Flaky paratha, crushed crisps, cheese and chilli sauce.', .6, 'bread', 'sauce', 'p'],
      ['Egg paratha', 'Folded with spiced egg.', .7, 'bread', ''],
      ['Zaatar and cheese paratha', 'Herby, cheesy and warm.', .8, 'bread', '', 'v']]],
    ['Snacks', [
      ['Samosa trio', 'Potato, cheese and vegetable.', .6, 'mezze', '', 'v'],
      ['Falafel sandwich', 'Falafel, tahini and pickles.', .7, 'wrap', 'sauce', 'v']]],
    ['Sweet', [
      ['Date cake slice', 'Sticky, soft and still warm.', .9, 'cake', ''],
      ['Luqaimat (8)', 'Crisp dumplings with date syrup.', .8, 'dates', '', 'v']]]
  ],
  bun: [
    ['Smash burgers', [
      ['Double smash', 'Two crispy beef patties, cheese, pickles and house sauce.', 2.9, 'burger', 'burger', 'p'],
      ['Truffle mushroom', 'Beef, sautéed mushrooms and truffle mayo.', 3.4, 'burger', 'burger'],
      ['Hot honey chicken', 'Crispy chicken, hot honey and slaw.', 2.7, 'burger', 'burger,spice', 'p']]],
    ['Sides', [
      ['Wave fries', 'Crinkle-cut and salted.', .9, 'fries', 'size', 'v'],
      ['Loaded cheese fries', 'Cheese sauce, jalapeños and crispy onions.', 1.6, 'fries', '']]],
    ['Shakes and drinks', [
      ['Date and tahini shake', 'Thick, nutty and sweet.', 1.5, 'drink', 'size'],
      ['Fresh lemon mint', 'Blended to order.', 1, 'drink', 'size', 'v']]],
    ['Kids', [['Mini cheeseburger meal', 'Small burger, small fries and a juice.', 2.2, 'burger', '']]]
  ],
  nami: [
    ['Signature rolls', [
      ['Dragon wave roll', 'Prawn tempura, avocado and torched salmon.', 3.9, 'sushi', 'sushi', 'p'],
      ['Spicy salmon crunch', 'Salmon, chilli mayo and tempura crumbs.', 3.6, 'sushi', 'sushi'],
      ['Avocado garden roll', 'Avocado, cucumber and sesame.', 2.8, 'sushi', 'sushi', 'v']]],
    ['Nigiri and sashimi', [
      ['Salmon nigiri (4)', 'Hand-pressed rice and salmon.', 3.2, 'sushi', ''],
      ['Mixed sashimi', 'Twelve slices of the day.', 5.5, 'sushi', '']]],
    ['Hot kitchen', [
      ['Chicken katsu bowl', 'Panko chicken, curry sauce and rice.', 3.4, 'bowl', 'spice', 'p'],
      ['Prawn tempura udon', 'Thick noodles in a light broth.', 3.8, 'noodles', '']]],
    ['Sweets', [['Mochi trio', 'Mango, matcha and strawberry.', 1.8, 'icecream', '', 'v']]]
  ],
  mandi: [
    ['Mandi', [
      ['Lamb mandi', 'Smoked lamb over long-grain mandi rice.', 4.6, 'rice', 'rice,meat', 'p'],
      ['Chicken mandi', 'Half chicken, smoky rice and tomato salsa.', 3.2, 'rice', 'rice,meat', 'p'],
      ['Family mandi tray', 'Feeds four to five, with salads and sauces.', 11.5, 'rice', 'meat']]],
    ['Grills', [
      ['Mixed grill', 'Shish tawook, kofta and lamb tikka.', 4.4, 'kebab', 'sauce'],
      ['Chicken shish', 'Marinated chicken skewers with garlic.', 2.9, 'kebab', 'sauce']]],
    ['Mezze', [
      ['Hummus and bread', 'Smooth hummus with olive oil.', .9, 'mezze', '', 'v'],
      ['Fattoush', 'Crisp bread, sumac and pomegranate.', 1.1, 'salad', '', 'v']]],
    ['Drinks', [['Fresh orange', 'Squeezed to order.', .9, 'drink', 'size', 'v']]]
  ],
  grain: [
    ['Bowls', [
      ['Glow power bowl', 'Grilled chicken, quinoa, greens and lemon tahini.', 3.2, 'bowl', 'base,bowl', 'p'],
      ['Salmon poke', 'Marinated salmon, edamame and pickled ginger.', 3.9, 'bowl', 'base,bowl', 'p'],
      ['Vegan rainbow bowl', 'Roast veg, chickpeas and beetroot hummus.', 2.8, 'bowl', 'base,bowl', 'v']]],
    ['Wraps', [
      ['Chicken and avocado wrap', 'Wholewheat wrap with greens.', 2.4, 'wrap', 'sauce'],
      ['Halloumi grain wrap', 'Halloumi, freekeh and mint.', 2.2, 'wrap', '', 'v']]],
    ['Juices', [
      ['Green glow juice', 'Apple, cucumber, spinach and lime.', 1.4, 'drink', 'size', 'v'],
      ['Mango turmeric smoothie', 'Mango, yoghurt and a little ginger.', 1.6, 'drink', 'size', 'v']]],
    ['Light bites', [['Date energy bites', 'Dates, oats and almond butter.', 1, 'dates', '', 'v']]]
  ],
  dhow: [
    ['Pizzas', [
      ['Margherita', 'Tomato, mozzarella and basil.', 2.6, 'pizza', 'size,crust,top', 'pv'],
      ['Spicy beef pepperoni', 'Beef pepperoni and chilli honey.', 3.4, 'pizza', 'size,crust,top', 'p'],
      ['Zaatar chicken', 'Zaatar, chicken, onion and labneh.', 3.2, 'pizza', 'size,crust,top'],
      ['Four cheese', 'Mozzarella, halloumi, feta and cheddar.', 3.3, 'pizza', 'size,crust,top', 'v']]],
    ['Sides', [
      ['Garlic knots', 'Brushed with garlic butter.', 1.1, 'bread', '', 'v'],
      ['Caesar salad', 'Romaine, parmesan and croutons.', 1.5, 'salad', '']]],
    ['Desserts', [
      ['Chocolate hazelnut bites', 'Dough bites with warm chocolate.', 1.4, 'cake', ''],
      ['Gelato cup', 'Pistachio or vanilla.', 1.2, 'icecream', 'scoops', 'v']]]
  ],
  souq: [
    ['Curries', [
      ['Butter chicken', 'Creamy tomato sauce, smoky chicken.', 2.9, 'curry', 'spice', 'p'],
      ['Paneer tikka masala', 'Grilled paneer in a rich masala.', 2.6, 'curry', 'spice', 'v'],
      ['Lamb rogan josh', 'Slow-cooked and aromatic.', 3.4, 'curry', 'spice']]],
    ['Biryani', [
      ['Chicken biryani', 'Layered rice, fried onions and raita.', 2.8, 'rice', 'spice', 'p'],
      ['Prawn biryani', 'Gulf prawns and saffron rice.', 3.6, 'rice', 'spice']]],
    ['Breads', [
      ['Garlic naan', 'From the tandoor.', .4, 'bread', '', 'v'],
      ['Butter paratha', 'Flaky layers.', .4, 'bread', '', 'v']]],
    ['Drinks', [['Mango lassi', 'Sweet and cold.', .9, 'drink', 'size', 'v']]]
  ],
  sidab: [
    ['From the grill', [
      ['Whole grilled hammour', 'With lemon, garlic and herbs.', 6.8, 'fish', 'grill', 'p'],
      ['Kingfish steak', 'Thick-cut, with rice.', 4.9, 'fish', 'grill,rice'],
      ['Garlic prawns', 'Gulf prawns on skewers.', 5.2, 'kebab', 'grill']]],
    ['Rice and bowls', [
      ['Seafood machboos', 'Spiced rice with prawns and fish.', 4.6, 'rice', 'spice', 'p'],
      ['Calamari bowl', 'Crispy calamari, greens and rice.', 3.9, 'bowl', '']]],
    ['Sides', [
      ['Lemon rice', 'Fragrant and bright.', .8, 'rice', '', 'v'],
      ['Fattoush', 'Crisp bread and sumac.', 1.1, 'salad', '', 'v']]],
    ['Drinks', [['Lemon mint', 'Blended with ice.', 1, 'drink', 'size', 'v']]]
  ],
  halwa: [
    ['Omani halwa', [
      ['Saffron and rosewater halwa', 'Our signature, made in copper pots.', 2.4, 'halwa', 'sweet', 'p'],
      ['Date halwa box', 'A gift box, 500 g.', 3.8, 'halwa', ''],
      ['Halwa sampler', 'Five flavours to share.', 4.5, 'halwa', '']]],
    ['Cakes', [
      ['Date toffee cake', 'Warm, with toffee sauce.', 1.9, 'cake', 'sweet', 'p'],
      ['Pistachio kunafa slice', 'Crisp, cheesy and syrupy.', 2.2, 'cake', 'sweet']]],
    ['Small bites', [
      ['Luqaimat with date syrup', 'Ten golden dumplings.', 1.2, 'dates', '', 'pv'],
      ['Stuffed dates (8)', 'With almonds and tahini.', 1.8, 'dates', '', 'v']]],
    ['Drinks', [['Kahwa flask', 'Omani coffee with cardamom, for four.', 1.6, 'coffee', '']]]
  ],
  leaf: [
    ['Salads', [
      ['Lime chicken salad', 'Grilled chicken, greens and lime dressing.', 2.9, 'salad', 'bowl', 'p'],
      ['Quinoa tabbouleh', 'Parsley, mint and lemon.', 2.3, 'salad', '', 'v'],
      ['Halloumi and watermelon', 'Sweet, salty and fresh.', 2.6, 'salad', '', 'v']]],
    ['Warm bowls', [
      ['Grilled chicken and greens', 'With a warm grain base.', 3.1, 'bowl', 'base'],
      ['Lentil soup', 'Red lentils, cumin and lemon.', 1.3, 'curry', '', 'v']]],
    ['Juices', [['Lime and mint cooler', 'No added sugar.', 1.1, 'drink', 'size', 'v']]],
    ['Sweet', [['Chia pudding', 'Coconut, mango and passion fruit.', 1.4, 'icecream', '', 'v']]]
  ],
  tide: [
    ['Shawarma', [
      ['Chicken shawarma', 'Garlic toum, pickles and fries inside.', .8, 'wrap', 'sauce,spice', 'p'],
      ['Beef shawarma', 'Tahini, onions and parsley.', 1, 'wrap', 'sauce'],
      ['Shawarma plate', 'Sliced shawarma, rice, salad and sauces.', 2.4, 'kebab', 'sauce,rice', 'p'],
      ['Arabic shawarma meal', 'Cut into pieces, with fries and a drink.', 1.9, 'wrap', 'sauce']]],
    ['Sides', [
      ['Garlic fries', 'With toum on top.', .8, 'fries', '', 'v'],
      ['Hummus', 'With warm bread.', .7, 'mezze', '', 'v']]],
    ['Drinks', [
      ['Laban', 'Cold and salted.', .4, 'drink', ''],
      ['Fresh lemon mint', 'Blended with ice.', .8, 'drink', '', 'v']]]
  ],
  taco: [
    ['Tacos', [
      ['Birria tacos (3)', 'Slow-cooked beef, cheese and dipping broth.', 3.2, 'taco', 'spice', 'p'],
      ['Chicken tinga tacos (3)', 'Chipotle chicken and pickled onion.', 2.6, 'taco', 'spice'],
      ['Cauliflower tacos (3)', 'Roasted, with avocado crema.', 2.3, 'taco', '', 'v']]],
    ['Bowls', [
      ['Burrito bowl', 'Rice, beans, salsa and your protein.', 3, 'bowl', 'base,spice'],
      ['Nachos grande', 'Cheese, beans, jalapeños and salsa.', 2.4, 'mezze', '']]],
    ['Sides', [
      ['Corn cup', 'Lime, chilli and cheese.', 1, 'mezze', '', 'v'],
      ['Churros', 'With chocolate sauce.', 1.3, 'cake', '', 'p']]],
    ['Drinks', [['Hibiscus cooler', 'Lightly sweet and tart.', .9, 'drink', '', 'v']]]
  ],
  wok: [
    ['Noodles', [
      ['Dan dan noodles', 'Spicy sesame sauce and minced chicken.', 2.6, 'noodles', 'spice', 'p'],
      ['Chicken pad thai', 'Tamarind, peanuts and lime.', 2.8, 'noodles', 'spice', 'p'],
      ['Veg ramen', 'Miso broth, egg and greens.', 2.7, 'noodles', '', 'v']]],
    ['Rice', [
      ['Kung pao chicken rice', 'Chillies, peanuts and spring onion.', 2.9, 'rice', 'spice'],
      ['Egg fried rice', 'Wok-tossed and smoky.', 1.6, 'rice', '', 'v']]],
    ['Dim sum', [
      ['Prawn dumplings (6)', 'Steamed, with chilli oil.', 2.2, 'dumplings', ''],
      ['Veg gyoza (6)', 'Pan-fried and crisp.', 1.8, 'dumplings', '', 'v']]],
    ['Drinks', [['Iced lemon tea', 'Fresh and not too sweet.', .8, 'drink', '']]]
  ],
  bean: [
    ['Coffee', [
      ['Spanish latte', 'Espresso, milk and condensed milk.', 1.6, 'coffee', 'milk,shot', 'p'],
      ['Flat white', 'Double shot, velvety milk.', 1.4, 'coffee', 'milk,shot'],
      ['Iced date latte', 'Our date syrup over ice.', 1.8, 'drink', 'milk,shot', 'p']]],
    ['Brunch', [
      ['Shakshuka', 'Eggs in spiced tomato, with bread.', 2.4, 'curry', '', 'v'],
      ['Halloumi croissant', 'Grilled halloumi, tomato and zaatar.', 1.6, 'bread', '', 'v'],
      ['Avocado toast', 'Sourdough, chilli and lime.', 2.1, 'bread', '', 'v']]],
    ['Sweet', [['Cardamom bun', 'Soft, sticky and fragrant.', 1.2, 'cake', '', 'v']]]
  ],
  scoop: [
    ['Ice cream', [
      ['Saffron pistachio', 'Our bestseller.', 1.2, 'icecream', 'scoops', 'pv'],
      ['Date caramel swirl', 'Salted date caramel ripple.', 1.2, 'icecream', 'scoops', 'pv'],
      ['Mango sorbet', 'Dairy-free and bright.', 1.1, 'icecream', 'scoops', 'v']]],
    ['Sundaes', [
      ['Dune sundae', 'Three scoops, sauce and crunch.', 2.6, 'icecream', 'sweet'],
      ['Brownie volcano', 'Warm brownie and vanilla.', 2.4, 'cake', 'sweet']]],
    ['Shakes', [['Kunafa shake', 'Pistachio, cheese crumble and syrup.', 1.9, 'drink', 'size']]]
  ]
};
const RID = {}, IID = {};
R.forEach(r => {
  RID[r.id] = r;
  r.menu = M[r.id].map(([t, items], si) => ({
    t, id: `sec-${r.id}-${si}`,
    items: items.map((x, ii) => {
      const it = { id: `${r.id}-${si}-${ii}`, rid: r.id, n: x[0], d: x[1], p: bz(x[2]), a: x[3], o: x[4] ? x[4].split(',') : [], f: x[5] || '' };
      IID[it.id] = it; return it;
    })
  }));
});
const ADDR = [
  { id: 'home', label: 'Home', line: 'Villa 14, Al Mouj', area: 'Al Mouj', dt: 0, icon: 'home' },
  { id: 'work', label: 'Work', line: 'Office 3, Al Khuwair', area: 'Al Khuwair', dt: -4, icon: 'work' },
  { id: 'gym', label: 'Gym', line: 'Beach Road, Shatti Al Qurum', area: 'Qurum', dt: 2, icon: 'dumbbell' },
  { id: 'fam', label: 'Family', line: 'Street 7, Al Khoudh', area: 'Al Khoudh', dt: 5, icon: 'family' }
];
const PROMOS = [
  { cls: 'p-plum', kick: 'Welcome offer', h: '20% off your basket', p: 'Code WAVE20 at checkout, up to OMR 2.000 off.', cta: 'Save code', a: 'burger', a2: 'fries', act: 'code' },
  { cls: 'p-coral', kick: 'Sweet tooth', h: 'Free delivery on Omani halwa', p: 'From Halwa Lane in Mutrah, all day.', cta: 'Order now', a: 'halwa', a2: 'coffee', act: 'rest', id: 'halwa' },
  { cls: 'p-mango', kick: 'Healthy week', h: 'Fresh bowls in 25 minutes', p: 'Light, colourful and fast to your door.', cta: 'See healthy picks', a: 'bowl', a2: 'drink', act: 'healthy' },
  { cls: 'p-teal', kick: 'Late night', h: 'Karak till 2 am', p: 'Copper Kettle delivers free tonight.', cta: 'Get karak', a: 'karak', a2: 'bread', act: 'rest', id: 'kettle' }
];
const STATUS = ['Order confirmed', 'Preparing your food', 'Rider picked it up', 'On the way to you', 'Delivered'];
const STEPS = [['Order confirmed', '{r} has your order'], ['Preparing', 'The kitchen is on it'], ['Picked up', 'Salim collected your food'], ['On the way', 'Riding to {a}'], ['Delivered', 'Enjoy your meal']];
const TH = [0, .08, .3, .38, 1];
const DUR = 80000;

/* ---------------- state ---------------- */
function loadBasket() {
  const b = store.get('basket', null);
  if (!b || !RID[b.rid] || !Array.isArray(b.lines)) return { rid: null, lines: [] };
  return { rid: b.rid, lines: b.lines.filter(l => IID[l.iid] && l.qty > 0).map(l => ({ iid: l.iid, qty: clamp(l.qty | 0, 1, 20), sel: l.sel || {}, note: l.note || '' })) };
}
const S = {
  tab: 'home', sel: 'shuwa', cz: 'all', f: new Set(), sort: 'rec',
  addrs: ADDR.slice(), addr: store.get('addr', 'home'),
  favR: new Set(store.get('favR', ['halwa', 'sidab'])), favD: new Set(store.get('favD', ['shuwa-0-0', 'kettle-0-0'])),
  basket: loadBasket(), tip: 200, pay: 'cash', promo: null,
  orders: [
    { id: 'MW-48217', rid: 'kettle', date: 'Thu 3 Dec, 9:42 pm', lines: [{ iid: 'kettle-0-0', qty: 2, sel: {} }, { iid: 'kettle-1-0', qty: 1, sel: {} }], st: 'Delivered' },
    { id: 'MW-48102', rid: 'grain', date: 'Mon 30 Nov, 1:15 pm', lines: [{ iid: 'grain-0-0', qty: 1, sel: { bowl: [0] } }, { iid: 'grain-2-0', qty: 1, sel: {} }], st: 'Delivered' },
    { id: 'MW-47988', rid: 'dhow', date: 'Fri 27 Nov, 8:05 pm', lines: [{ iid: 'dhow-0-1', qty: 1, sel: { size: [1] } }, { iid: 'dhow-1-0', qty: 1, sel: {} }], st: 'Delivered' },
    { id: 'MW-47811', rid: 'shuwa', date: 'Fri 20 Nov, 2:30 pm', lines: [{ iid: 'shuwa-0-0', qty: 2, sel: {} }, { iid: 'shuwa-3-0', qty: 1, sel: {} }], st: 'Delivered' }
  ],
  active: null, signedIn: true, recent: ['karak', 'shuwa', 'sushi'], favTab: 'r', pending: null, seq: 48301
};
if (!S.addrs.some(a => a.id === S.addr)) S.addr = 'home';
const addr = () => S.addrs.find(a => a.id === S.addr) || S.addrs[0];
const eta = r => { const dt = addr().dt; return [Math.max(10, r.t[0] + dt), Math.max(15, r.t[1] + dt)]; };
const feeOf = r => (r.off && r.off.free) ? 0 : bz(r.fee);
const unit = l => { const it = IID[l.iid]; let p = it.p; it.o.forEach(g => { const G = OPT[g]; const s = l.sel[g] || (G.one ? [0] : []); s.forEach(i => { if (G.o[i]) p += bz(G.o[i][1]); }); }); return p; };
const optsLabel = l => { const it = IID[l.iid]; const out = []; it.o.forEach(g => { const G = OPT[g]; const s = l.sel[g] || (G.one ? [0] : []); s.forEach(i => { const n = G.o[i] && G.o[i][0]; if (n && !(G.one && i === 0 && /^(Regular|Classic|Single|Full cream|Grilled|Saffron rice)$/.test(n))) out.push(n); }); }); if (l.note) out.push('“' + l.note + '”'); return out.join(' · '); };
const orderTotal = o => { const r = RID[o.rid]; const sub = o.lines.reduce((s, l) => s + unit(l) * l.qty, 0); return o.total || (sub + feeOf(r) + 100); };

/* ---------------- helpers ---------------- */
const toasts = $('#toasts');
function toast(msg, icon = 'check') {
  const t = d.createElement('div');
  t.className = 'toast';
  t.innerHTML = ic(icon) + '<span></span>';
  t.lastChild.textContent = msg;
  toasts.append(t);
  while (toasts.children.length > 3) toasts.firstChild.remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 3000);
}
function haptic() { try { if (navigator.vibrate && navigator.userActivation && navigator.userActivation.isActive) navigator.vibrate(8); } catch (e) { /* no haptics */ } }
function bump(el) { if (!el) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
function hl(text, q) {
  const low = text.toLowerCase(), i = low.indexOf(q);
  if (!q || i < 0) return esc(text);
  return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
}
function cover(r, wide = false) {
  const w = 'q20-12 40 0t40 0' + ' 40 0'.repeat(wide ? 17 : 7), x = wide ? -160 : 0, W = wide ? 640 : 320;
  return `<svg class="cover" viewBox="${x} 0 ${W} 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="--c:${r.bg}"><rect class="cv-bg" x="${x}" width="${W}" height="170"/>${wide ? '<circle cx="-100" cy="30" r="70" fill="#fff" opacity=".1"/><circle cx="430" cy="150" r="60" fill="#000" opacity=".06"/>' : ''}<circle cx="264" cy="14" r="100" fill="#fff" opacity=".14"/><circle cx="30" cy="170" r="74" fill="#000" opacity=".07"/><path d="M${x - 20} 128${w}" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/><path d="M${x - 20} 148${w}" fill="none" stroke="#fff" stroke-width="3" opacity=".18"/><use href="#a-${r.side[0]}" x="10" y="74" width="88" height="88"/><use href="#a-${r.side[1]}" x="222" y="72" width="88" height="88"/><use href="#a-${r.art}" x="78" y="2" width="164" height="164"/></svg>`;
}

/* ---------------- layers (pushed screens, sheets, drawer) ---------------- */
const layers = [];
const topLayer = () => layers[layers.length - 1];
const isOpen = el => layers.some(l => l.el === el);
const FOCUSABLE = 'button:not([disabled]),[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
function focusIn(el, sel) {
  const t = (sel && $(sel, el)) || $$(FOCUSABLE, el).find(x => x.getClientRects().length);
  if (t) t.focus({ preventScroll: true });
}
function applyInert() {
  const top = topLayer(), tdb = $('.tdb');
  const els = [tdb, nav, fbar, basketEl, ...$$('#main > .screen'), ...$$('.sheet')].filter(Boolean);
  els.forEach(el => {
    let v = false;
    if (top) {
      if (top.kind === 'modal') v = el !== top.el;
      else if (!isWide()) v = el !== top.el && el !== tdb;
      else v = el.classList.contains('screen') && el !== top.el;
    }
    el.inert = v;
  });
}
function openLayer(el, { kind = 'modal', opener = d.activeElement, focus, onClose } = {}) {
  if (isOpen(el)) return;
  layers.push({ el, kind, opener, onClose });
  if (el.classList.contains('sheet')) { clearTimeout(el._t); el.hidden = false; void el.offsetWidth; }
  el.classList.add('is-open');
  layers.forEach((L, i) => { L.el.style.zIndex = (L.el.classList.contains('sheet') ? 60 : 30) + i * 2; });
  applyInert();
  focusIn(el, focus);
}
function closeLayer(el, { restore = true } = {}) {
  const i = layers.findIndex(l => l.el === el);
  if (i < 0) return;
  const [L] = layers.splice(i, 1);
  el.classList.remove('is-open');
  const panel = $('.sheet-panel', el);
  if (panel) panel.style.transform = '';
  el.style.transform = '';
  if (el.classList.contains('sheet')) { clearTimeout(el._t); el._t = setTimeout(() => { if (!el.classList.contains('is-open')) el.hidden = true; }, 560); }
  applyInert();
  if (L.onClose) L.onClose();
  if (!restore) return;
  const o = L.opener;
  if (o && d.contains(o) && o.getClientRects().length && !o.closest('[inert]')) o.focus({ preventScroll: true });
  else if (topLayer()) focusIn(topLayer().el);
}

/* ---------------- tabs ---------------- */
const blob = $('#navBlob');
function positionBlob() {
  const b = $('.nav-btn[aria-current=page]');
  if (!b) return;
  blob.style.width = b.offsetWidth + 'px';
  blob.style.height = b.offsetHeight + 'px';
  blob.style.transform = `translate(${b.offsetLeft}px,${b.offsetTop}px)`;
}
function setTab(t) {
  layers.filter(l => l.kind === 'push').forEach(l => closeLayer(l.el, { restore: false }));
  if (S.tab === t) { const sc = $('#s-' + t); if (sc) sc.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }); return; }
  S.tab = t; app.dataset.tab = t;
  $$('.tab').forEach(s => s.classList.toggle('is-active', s.id === 's-' + t));
  $$('.nav-btn').forEach(b => { if (b.dataset.tab === t) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  positionBlob();
  if (t === 'favs') renderFavs();
  if (t === 'orders') renderOrders();
  syncFbar();
}

/* ---------------- home ---------------- */
function greet() {
  const h = +new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Muscat' }).format(new Date());
  const part = h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
  $('#greet').textContent = `Good ${part}${S.signedIn ? ', Noor' : ''}`;
  $('#home-h').innerHTML = h >= 5 && h < 11 ? 'What’s for <em>breakfast</em>?' : h >= 11 && h < 16 ? 'What’s for <em>lunch</em>?' : 'What are you <em>craving</em>?';
}
function renderCuisines() {
  $('#cuisines').innerHTML = CZ.map(([id, label, a, bg]) => `<button class="cz tap" data-act="cuisine" data-id="${id}" aria-pressed="${S.cz === id}" style="--cz:${bg}"><span class="cz-ic">${art(a)}</span>${label}</button>`).join('');
}
function filtered() {
  const list = R.filter(r => (S.cz === 'all' || r.cs.includes(S.cz)) && (!S.f.has('fast') || eta(r)[1] <= 25) && (!S.f.has('offers') || r.off) && (!S.f.has('healthy') || r.h) && (!S.f.has('top') || r.r >= 4.5));
  if (S.sort === 'time') list.sort((a, b) => eta(a)[0] - eta(b)[0] || eta(a)[1] - eta(b)[1]);
  else if (S.sort === 'rating') list.sort((a, b) => b.r - a.r);
  else if (S.sort === 'fee') list.sort((a, b) => feeOf(a) - feeOf(b));
  return list;
}
function rcard(r, i = 0, anim = false) {
  const [a, b] = eta(r), f = feeOf(r), sel = isWide() && S.sel === r.id && S.tab === 'home';
  return `<article class="rc${anim ? ' rise' : ''}${sel ? ' is-sel' : ''}" style="--d:${Math.min(i, 10) * 45}ms" data-rc="${r.id}">
<div class="rc-cv">${cover(r)}${r.off ? `<span class="badge rc-off">${ic('tag')}${r.off.txt}</span>` : ''}<span class="rc-time">${ic('clock')}${a}–${b} min</span></div>
<div class="rc-body"><h3 class="rc-name"><button class="rc-open" data-act="rest" data-id="${r.id}"${sel ? ' aria-current="true"' : ''}>${esc(r.n)}</button></h3>
<p class="rc-meta">${esc(r.cl)} · ${esc(r.area)}</p>
<p class="rc-stats"><span class="rate">${starIc()}${r.r} <span class="rc-rc">(${r.rc})</span></span><span class="fee">${ic('bike')}${f ? omr(f) : 'Free delivery'}</span></p>
<p class="rc-line2"><span class="badge">${ic('clock')}${a}–${b} min</span>${r.off ? `<span class="badge">${ic('tag')}${r.off.txt}</span>` : f ? `<span class="badge">${ic('bike')}${omr(f)}</span>` : ''}</p></div>
<button class="heart tap" data-act="fav-r" data-id="${r.id}" aria-pressed="${S.favR.has(r.id)}" aria-label="Favourite ${esc(r.n)}">${ic('heart')}</button>
</article>`;
}
function renderList(anim = false) {
  const list = filtered(), n = list.length;
  $('#count').innerHTML = `<b>${n}</b> ${n === 1 ? 'place delivers' : 'places deliver'} to ${esc(addr().area)}`;
  $('#rList').innerHTML = n ? list.map((r, i) => rcard(r, i, anim && !reduced())).join('')
    : `<div class="empty">${art('all')}<b>Nothing matches yet</b><p>Try fewer filters or another cuisine.</p><button class="btn btn-sm tap" data-act="clear-filters">Clear filters</button></div>`;
}
function markSel() {
  $$('#rList .rc').forEach(c => {
    const on = isWide() && c.dataset.rc === S.sel;
    c.classList.toggle('is-sel', on);
    const b = $('.rc-open', c);
    if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
  });
}

/* promos carousel */
const prTrack = $('#prTrack'), prCtrl = $('#prCtrl');
let prI = 0, prPaused = false, prHover = false, prRaf = 0;
function renderPromos() {
  prTrack.innerHTML = PROMOS.map((p, i) => `<div class="promo ${p.cls}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${PROMOS.length}"><div class="pr-txt"><span class="pr-kick">${p.kick}</span><h3 class="pr-h">${p.h}</h3><p>${p.p}</p><button class="pr-cta tap" data-act="promo" data-i="${i}">${p.cta}${ic('chev')}</button></div><svg class="pr-art" viewBox="0 0 140 140" aria-hidden="true"><use href="#a-${p.a2}" x="70" y="62" width="70" height="70"/><use href="#a-${p.a}" x="0" y="8" width="118" height="118"/></svg></div>`).join('');
  prPaused = reduced();
  prCtrl.innerHTML = PROMOS.map((p, i) => `<button class="pr-dot" data-act="dot" data-i="${i}" aria-label="Show offer ${i + 1}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')
    + `<button class="pr-pause" data-act="pr-pause" aria-label="${prPaused ? 'Play' : 'Pause'} offers">${ic(prPaused ? 'play' : 'pause')}</button>`;
}
function prStep() { const s = prTrack.children; return s.length > 1 ? s[1].offsetLeft - s[0].offsetLeft : 1; }
function prGo(i) { prTrack.scrollTo({ left: i * prStep(), behavior: reduced() ? 'auto' : 'smooth' }); }
prTrack.addEventListener('scroll', () => {
  if (prRaf) return;
  prRaf = requestAnimationFrame(() => {
    prRaf = 0;
    const i = clamp(Math.round(prTrack.scrollLeft / prStep()), 0, PROMOS.length - 1);
    if (i !== prI) { prI = i; $$('.pr-dot', prCtrl).forEach((b, j) => { if (j === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }
  });
}, { passive: true });
['pointerenter', 'focusin'].forEach(e => $('.promos').addEventListener(e, () => { prHover = true; }));
['pointerleave', 'focusout'].forEach(e => $('.promos').addEventListener(e, () => { prHover = false; }));
setInterval(() => {
  if (prPaused || prHover || d.hidden || reduced() || S.tab !== 'home' || layers.length) return;
  if (!prTrack.getClientRects().length) return;
  prGo((prI + 1) % PROMOS.length);
}, 5200);

/* pull to refresh (touch, phone) */
(() => {
  const home = $('#s-home'), ptr = $('#ptr');
  let y0 = null, dy = 0, busy = false;
  home.addEventListener('touchstart', e => { if (busy || isWide() || home.scrollTop > 0) return; y0 = e.touches[0].clientY; dy = 0; }, { passive: true });
  home.addEventListener('touchmove', e => {
    if (y0 == null) return;
    dy = e.touches[0].clientY - y0;
    if (dy <= 0 || home.scrollTop > 0) { ptr.style.transform = ''; return; }
    const p = Math.min(dy * .5, 90);
    ptr.style.transition = 'none';
    ptr.style.transform = `translateY(${p + 10}px) rotate(${p * 4}deg)`;
  }, { passive: true });
  home.addEventListener('touchend', () => {
    if (y0 == null) return;
    y0 = null; ptr.style.transition = 'transform .5s var(--spring)';
    if (dy * .5 > 60) {
      busy = true; ptr.style.transform = 'translateY(76px)'; ptr.classList.add('is-spin');
      setTimeout(() => {
        R.forEach(r => { const j = Math.round(Math.random() * 4) - 2; r.t = [Math.max(10, r.t[0] + j), Math.max(15, r.t[1] + j)]; });
        renderList(true); ptr.classList.remove('is-spin'); ptr.style.transform = ''; busy = false;
        toast('Updated: delivery times refreshed', 'refresh');
      }, 900);
    } else ptr.style.transform = '';
  });
})();

/* ---------------- restaurant ---------------- */
let secs = [], spyRaf = 0, spyLock = 0;
function renderRest(keepScroll = false) {
  const r = RID[S.sel], [a, b] = eta(r), f = feeOf(r), st = restEl.scrollTop;
  $('#rbTitle').textContent = r.n;
  const h = $('#rbHeart');
  h.dataset.id = r.id; h.setAttribute('aria-pressed', S.favR.has(r.id)); h.setAttribute('aria-label', 'Favourite ' + r.n);
  const offer = r.off ? (r.off.free ? 'Free delivery on every order today' : `${r.off.pct}% off your order, taken off automatically at checkout`) : '';
  $('#restBody').innerHTML = `<div class="r-cover">${cover(r, true)}</div>
<div class="ri"><span class="ri-logo">${art(r.art)}</span>
<h2 id="rest-h" tabindex="-1">${esc(r.n)}</h2>
<p class="ri-meta">${esc(r.cl)} · ${esc(r.area)}, Muscat</p>
<div class="ri-stats">
<div class="stat">${ic('star')}<span><b>${r.r} rating</b><small>${r.rc} sample ratings</small></span></div>
<div class="stat">${ic('clock')}<span><b>${a}–${b} min</b><small>to ${esc(addr().area)}</small></span></div>
<div class="stat">${ic('bike')}<span><b>${f ? omr(f) : 'Free'}</b><small>Delivery</small></span></div>
<div class="stat">${ic('bag')}<span><b>${omr(bz(r.min))}</b><small>Minimum order</small></span></div>
</div>${offer ? `<p class="ri-offer">${ic('tag')}<span>${offer}</span></p>` : ''}</div>
<nav class="rt" aria-label="Menu sections"><div class="rt-track" id="rtTrack">${r.menu.map((s, i) => `<button class="chip tap" data-act="sec" data-id="${s.id}"${i === 0 ? ' aria-current="true"' : ''}>${esc(s.t)}</button>`).join('')}</div></nav>
<div class="menu">${r.menu.map(s => `<section class="msec" id="${s.id}" aria-labelledby="${s.id}-h"><h3 id="${s.id}-h">${esc(s.t)}</h3><ul class="menu-grid">${s.items.map(it => `<li><button class="mi-open tap" data-act="item" data-id="${it.id}" aria-haspopup="dialog"><span class="mi-txt"><span class="mi-name">${esc(it.n)}</span><span class="mi-desc">${esc(it.d)}</span><span class="mi-price">${omr(it.p)}${it.f.includes('p') ? '<span class="tag">Popular</span>' : ''}${it.f.includes('v') ? '<span class="tag veg">Veggie</span>' : ''}</span><span class="sr-only" data-count-sr="${it.id}"></span></span><span class="mi-art" style="--c:${r.bg}">${art(it.a)}<span class="mi-count" data-count="${it.id}" aria-hidden="true"></span><span class="mi-plus" aria-hidden="true">${ic('plus')}</span></span></button></li>`).join('')}</ul></section>`).join('')}</div>`;
  secs = r.menu.map(s => d.getElementById(s.id));
  restEl.scrollTop = keepScroll ? st : 0;
  updateCounts();
  onRestScroll();
}
function onRestScroll() {
  if (spyRaf) return;
  spyRaf = requestAnimationFrame(() => {
    spyRaf = 0;
    const st = restEl.scrollTop, cv = $('.r-cover', restEl);
    $('#rb').classList.toggle('is-solid', st > (cv ? cv.offsetHeight - 90 : 120));
    if (Date.now() < spyLock || !secs.length) return;
    const off = 64 + ($('.rt', restEl) ? $('.rt', restEl).offsetHeight : 54) + 24;
    let cur = secs[0];
    secs.forEach(s => { if (s.offsetTop - off <= st) cur = s; });
    if (restEl.scrollHeight - st - restEl.clientHeight < 4) cur = secs[secs.length - 1];
    setSecChip(cur.id);
  });
}
function setSecChip(id) {
  const track = $('#rtTrack');
  if (!track) return;
  $$('.chip', track).forEach(c => {
    if (c.dataset.id === id) {
      if (c.getAttribute('aria-current') !== 'true') {
        c.setAttribute('aria-current', 'true');
        track.scrollTo({ left: c.offsetLeft - track.offsetLeft - 18, behavior: reduced() ? 'auto' : 'smooth' });
      }
    } else c.removeAttribute('aria-current');
  });
}
restEl.addEventListener('scroll', onRestScroll, { passive: true });
function openRest(id, opener) {
  const same = S.sel === id;
  S.sel = id;
  renderRest();
  markSel();
  if (isWide()) {
    if (S.tab !== 'home') setTab('home');
    else layers.filter(l => l.kind === 'push').forEach(l => closeLayer(l.el, { restore: false }));
    markSel();
    const h = $('#rest-h');
    if (h) h.focus({ preventScroll: true });
    if (!same && !reduced()) restEl.animate([{ opacity: .3, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1.2,.36,1)' });
  } else openLayer(restEl, { kind: 'push', opener, focus: '.rb-back' });
}

/* ---------------- item sheet ---------------- */
const itSheet = $('#sh-item');
let cur = null;
function openItem(iid, opener) {
  const it = IID[iid], r = RID[it.rid];
  cur = { it, r, qty: 1 };
  $('#itBody').innerHTML = `<div class="it-hero" style="--c:${r.bg}">${art(it.a)}</div>
<div class="it-head"><h2 id="it-h">${esc(it.n)}</h2><button class="heart tap" data-act="fav-d" data-id="${it.id}" aria-pressed="${S.favD.has(it.id)}" aria-label="Favourite ${esc(it.n)}">${ic('heart')}</button></div>
<p class="it-desc">${esc(it.d)}</p>
<p class="it-base">${omr(it.p)} <span class="tag">${esc(r.n)}</span></p>
<form id="itForm" novalidate>${it.o.map(g => {
    const G = OPT[g];
    return `<fieldset class="og" data-g="${g}"><legend>${G.t}<span class="req">${G.one ? 'Required' : `Up to ${G.max}`}</span></legend>${G.o.map((o, i) => `<label class="opt"><input type="${G.one ? 'radio' : 'checkbox'}" name="g-${g}" value="${i}"${G.one && i === 0 ? ' checked' : ''}><span class="opt-n">${esc(o[0])}</span><span class="opt-p">${o[1] ? '+' + omr(bz(o[1])) : G.one ? 'Included' : 'Free'}</span></label>`).join('')}</fieldset>`;
  }).join('')}<label class="field"><span class="field-l">Special request <small>Optional</small></span><textarea name="note" rows="2" maxlength="120" placeholder="e.g. no onions, sauce on the side"></textarea></label></form>`;
  $('#itBody').scrollTop = 0;
  updateItem();
  openLayer(itSheet, { opener, focus: '.sheet-x' });
}
function readSel() {
  const sel = {};
  $$('#itForm .og').forEach(fs => {
    const g = fs.dataset.g, G = OPT[g];
    const on = $$('input:checked', fs).map(i => +i.value);
    if (!G.one) $$('input', fs).forEach(i => { i.disabled = !i.checked && on.length >= G.max; });
    if (on.length) sel[g] = on;
  });
  return sel;
}
function updateItem() {
  if (!cur) return;
  const sel = readSel(), u = unit({ iid: cur.it.id, sel, note: '' });
  $('#itQty').textContent = cur.qty;
  $('[data-act="it-qty"][data-d="-1"]').disabled = cur.qty <= 1;
  $('#itAddL').textContent = `Add ${cur.qty}`;
  $('#itAddP').textContent = omr(u * cur.qty);
}
$('#itBody').addEventListener('change', updateItem);
function basketTarget() {
  if (isXL()) return $('#bk-h');
  if (!isWide()) return isOpen(restEl) ? $('#restBar .bbtn') : $('#fbar .bbtn');
  return $('#restBar .bbtn');
}
function fly(fromEl) {
  const to = basketTarget();
  if (!fromEl || !to || reduced()) { bump($('#restBar .bbtn-n')); bump($('#fbar .bbtn-n')); return; }
  const a = fromEl.getBoundingClientRect(), b = to.getBoundingClientRect();
  if (!a.width || !b.width) return;
  const n = d.createElement('div');
  n.className = 'flyer';
  n.innerHTML = fromEl.outerHTML;
  n.style.left = (a.left + a.width / 2 - 36) + 'px';
  n.style.top = (a.top + a.height / 2 - 36) + 'px';
  d.body.append(n);
  const dx = (b.left + Math.min(b.width, 60) / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
  n.animate([
    { transform: 'translate(0,0) scale(1.2)', opacity: 1 },
    { transform: `translate(${dx * .5}px,${dy * .5 - 90}px) scale(.9)`, opacity: 1, offset: .45 },
    { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: .4 }
  ], { duration: 700, easing: 'cubic-bezier(.45,.05,.55,.95)' }).onfinish = () => { n.remove(); bump($('#restBar .bbtn-n')); bump($('#fbar .bbtn-n')); bump($('#navBasketBadge')); };
}
function addLines(rid, lines) {
  const B = S.basket;
  if (B.rid !== rid) { B.rid = rid; B.lines = []; S.promo = S.promo; }
  lines.forEach(l => {
    const key = l.iid + JSON.stringify(l.sel) + (l.note || '');
    const ex = B.lines.find(x => x.iid + JSON.stringify(x.sel) + (x.note || '') === key);
    if (ex) ex.qty = clamp(ex.qty + l.qty, 1, 20); else B.lines.push({ iid: l.iid, qty: l.qty, sel: l.sel, note: l.note || '' });
  });
  renderBasket();
}
function withBasketFor(rid, fn, opener) {
  const B = S.basket;
  if (B.lines.length && B.rid !== rid) {
    S.pending = fn;
    $('#sw-p').textContent = `Your basket has items from ${RID[B.rid].n}. Adding from ${RID[rid].n} will clear them.`;
    openLayer($('#sh-swap'), { opener, focus: '.btn-soft' });
  } else fn();
}
function addCurrent(btn) {
  const { it, r, qty } = cur, sel = readSel(), note = ($('#itForm textarea').value || '').trim().slice(0, 120);
  withBasketFor(r.id, () => {
    const from = $('#itBody .it-hero .art');
    addLines(r.id, [{ iid: it.id, qty, sel, note }]);
    haptic();
    fly(from);
    closeLayer(itSheet);
    toast(`Added ${qty} × ${it.n}`, 'bag');
  }, btn);
}

/* ---------------- basket ---------------- */
function totals() {
  const B = S.basket, r = RID[B.rid];
  const sub = B.lines.reduce((s, l) => s + unit(l) * l.qty, 0), count = B.lines.reduce((s, l) => s + l.qty, 0);
  if (!r || !count) return { sub: 0, count: 0, total: 0, off: 0, promo: 0, fee: 0, service: 0, tip: 0, short: 0, min: 0 };
  const off = r.off && r.off.pct ? Math.round(sub * r.off.pct / 100) : 0;
  const promo = S.promo === 'WAVE20' ? Math.min(2000, Math.round((sub - off) * .2)) : 0;
  const fee = (S.promo === 'MAWJFREE') ? 0 : feeOf(r);
  const service = 100, tip = S.tip;
  const min = bz(r.min);
  return { sub, count, off, promo, fee, service, tip, min, short: Math.max(0, min - sub), total: sub - off - promo + fee + service + tip };
}
function updateCounts() {
  const B = S.basket;
  $$('[data-count]').forEach(e => {
    const n = B.lines.filter(l => l.iid === e.dataset.count).reduce((s, l) => s + l.qty, 0);
    e.textContent = n || '';
    const sr = $(`[data-count-sr="${e.dataset.count}"]`);
    if (sr) sr.textContent = n ? `, ${n} in basket` : '';
  });
}
function syncFbar() { app.classList.toggle('has-fbar', totals().count > 0 && !isWide()); }
function renderBasket() {
  const B = S.basket, t = totals(), r = RID[B.rid], has = t.count > 0;
  if (!has) { B.rid = B.lines.length ? B.rid : null; }
  store.set('basket', has ? B : null);
  $$('[data-bk-count]').forEach(e => { e.textContent = t.count; });
  $$('[data-bk-total]').forEach(e => { e.textContent = omr(t.sub); });
  $$('[data-bk-rest]').forEach(e => { e.textContent = has ? `${r.n}` : ''; });
  $('#navBasketBadge').textContent = t.count || '';
  $('.nav-tool-basket').setAttribute('aria-label', `Basket, ${t.count} ${t.count === 1 ? 'item' : 'items'}`);
  $('#restBar').hidden = !has;
  syncFbar();
  updateCounts();
  $('#bkEmpty').hidden = has; $('#bkFull').hidden = !has; $('#bkFoot').hidden = !has; $('#bkClear').hidden = !has;
  if (!has) return;
  const [a, b] = eta(r);
  $('#bkRest').innerHTML = `<span class="tile" style="--c:${r.bg}">${art(r.art)}</span><div><b>${esc(r.n)}</b><small>${a}–${b} min · ${esc(r.area)}</small></div><button type="button" class="link-btn" data-act="more">Add items</button>`;
  $('#bkLines').innerHTML = B.lines.map((l, i) => {
    const it = IID[l.iid], o = optsLabel(l);
    return `<li class="bl"><span class="bl-n">${esc(it.n)}</span>${o ? `<span class="bl-o">${esc(o)}</span>` : ''}<span class="bl-p">${omr(unit(l) * l.qty)}</span><span class="stepper"><button type="button" class="tap" data-act="line" data-i="${i}" data-d="-1" aria-label="${l.qty === 1 ? 'Remove' : 'One less'} ${esc(it.n)}">${ic(l.qty === 1 ? 'trash' : 'minus')}</button><output aria-label="Quantity of ${esc(it.n)}">${l.qty}</output><button type="button" class="tap" data-act="line" data-i="${i}" data-d="1" aria-label="One more ${esc(it.n)}"${l.qty >= 20 ? ' disabled' : ''}>${ic('plus')}</button></span></li>`;
  }).join('');
  const w = $('#bkWarn');
  w.hidden = !t.short;
  if (t.short) w.innerHTML = `${ic('bag')}<span>Add ${omr(t.short)} more to reach the ${omr(t.min)} minimum for ${esc(r.n.replace(/\.$/, ''))}.</span>`;
  $('#asapTxt').textContent = `ASAP · ${a}–${b} min`;
  const row = (k, v, cls = '') => `<div class="${cls}"><dt>${k}</dt><dd>${v}</dd></div>`;
  $('#sum').innerHTML = row('Subtotal', omr(t.sub))
    + (t.off ? row(`${esc(r.n)} offer (${r.off.pct}% off)`, '−' + omr(t.off), 'neg') : '')
    + (t.promo ? row('Promo WAVE20', '−' + omr(t.promo), 'neg') : '')
    + row('Delivery fee', t.fee ? omr(t.fee) : 'Free')
    + row('Service fee', omr(t.service))
    + (t.tip ? row('Rider tip', omr(t.tip)) : '')
    + row('Total', omr(t.total), 'tot');
  $('#placeTotal').textContent = omr(t.total);
}
function renderTips() {
  const opts = [[0, 'No tip'], [200, '0.200'], [500, '0.500'], [1000, '1.000'], ['c', 'Other']];
  $('#tips').innerHTML = opts.map(([v, l]) => `<label class="rchip"><input type="radio" name="tip" value="${v}"${v === S.tip ? ' checked' : ''}><span>${l}</span></label>`).join('');
}
function renderSlots() {
  const now = Date.now(), start = Math.ceil((now + 45 * 60000) / 1800000) * 1800000;
  $('#slot').innerHTML = Array.from({ length: 6 }, (_, i) => { const a = start + i * 1800000; return `<option>Today, ${clock(a)} – ${clock(a + 1800000)}</option>`; }).join('');
}
function openBasket(opener) {
  if (isXL()) { $('#bk-h').focus(); if (!reduced()) basketEl.animate([{ boxShadow: 'inset 0 0 0 3px #FF5A3C' }, { boxShadow: 'inset 0 0 0 0 transparent' }], { duration: 900 }); return; }
  openLayer(basketEl, { kind: isWide() ? 'modal' : 'push', opener, focus: '#bk-h' });
}
function changeLine(i, delta) {
  const B = S.basket, l = B.lines[i];
  if (!l) return;
  l.qty += delta;
  let gone = false;
  if (l.qty <= 0) { const n = IID[l.iid].n; B.lines.splice(i, 1); gone = true; toast(`Removed ${n}`, 'trash'); }
  renderBasket();
  if (!B.lines.length) { $('#bk-h').focus(); return; }
  const btn = gone ? $('#bkLines [data-act="line"][data-d="-1"]') : $(`#bkLines [data-act="line"][data-i="${i}"][data-d="${delta}"]`);
  if (btn) btn.focus({ preventScroll: true });
}
$('#bkFull').addEventListener('change', e => {
  const t = e.target;
  if (t.name === 'tip') {
    $('#customTip').hidden = t.value !== 'c';
    if (t.value === 'c') { $('#tipIn').focus(); S.tip = bz(+$('#tipIn').value || 0); } else S.tip = +t.value;
    renderBasket();
  } else if (t.name === 'pay') S.pay = t.value;
  else if (t.name === 'when') { $('#slotWrap').hidden = t.value !== 'later'; if (t.value === 'later') renderSlots(); }
});
$('#tipIn').addEventListener('input', e => { S.tip = bz(clamp(+e.target.value || 0, 0, 20)); renderBasket(); });
$('#bkFull').addEventListener('submit', e => e.preventDefault());
$('#promoIn').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); applyPromo(); } });
function applyPromo() {
  const v = $('#promoIn').value.trim().toUpperCase(), m = $('#promoMsg');
  if (!v) { m.className = 'msg bad'; m.textContent = 'Type a code first. Try WAVE20.'; return; }
  if (v === 'WAVE20') { S.promo = 'WAVE20'; m.className = 'msg ok'; m.textContent = 'WAVE20 applied: 20% off, up to OMR 2.000.'; }
  else if (v === 'MAWJFREE') { S.promo = 'MAWJFREE'; m.className = 'msg ok'; m.textContent = 'MAWJFREE applied: free delivery.'; }
  else { S.promo = null; m.className = 'msg bad'; m.textContent = 'That code is not valid. Try WAVE20.'; }
  renderBasket();
}
function placeOrder(btn) {
  const t = totals();
  if (!t.count) return;
  if (t.short) { toast(`Add ${omr(t.short)} more to reach the minimum order`, 'bag'); $('#bkWarn').scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }); return; }
  if (S.active && S.active.step < 4) { toast('One live order at a time in this demo. Track it first.', 'bike'); return; }
  btn.classList.add('is-loading'); btn.firstChild.textContent = 'Placing order…';
  setTimeout(() => {
    const B = S.basket, r = RID[B.rid], [a, b] = eta(r);
    const o = { id: 'MW-' + (S.seq++), rid: r.id, date: 'Today, ' + clock(Date.now()), lines: B.lines.map(l => ({ ...l })), total: t.total, st: 'On the way', pay: S.pay, tip: S.tip, note: $('#note').value.trim(), start: Date.now(), placed: Date.now(), eta: Math.round((a + b) / 2), step: 0, addr: addr() };
    S.orders.unshift(o); S.active = o; o.fresh = true;
    S.basket = { rid: null, lines: [] }; S.promo = null; $('#promoIn').value = ''; $('#promoMsg').textContent = ''; $('#note').value = '';
    renderBasket(); renderOrders(); tick();
    btn.classList.remove('is-loading'); btn.firstChild.textContent = 'Place order';
    [basketEl, restEl].forEach(el => closeLayer(el, { restore: false }));
    $('#plLead').textContent = `Order #${o.id} from ${r.n}. Arriving in about ${o.eta} minutes.`;
    $('#plLive').textContent = ` ${r.n} would get your order instantly, Salim would be assigned as your rider, and you would get push and SMS updates. You would pay ${o.pay === 'cash' ? 'cash' : 'by card'} at your door.`;
    confetti();
    openLayer($('#sh-placed'), { opener: $('.nav-btn[aria-current=page]'), focus: '[data-act="placed-track"]' });
    haptic();
  }, 900);
}
function confetti() {
  const c = $('#confetti');
  c.innerHTML = '';
  if (reduced()) return;
  const cols = ['#FF5A3C', '#FFB627', '#3B0F45', '#2BB58A', '#FF7AA2', '#4C7DFF'];
  for (let i = 0; i < 34; i++) {
    const s = d.createElement('i');
    s.style.left = (Math.random() * 100) + '%';
    s.style.background = cols[i % cols.length];
    s.style.setProperty('--x', (Math.random() * 120 - 60) + 'px');
    s.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
    s.style.animationDelay = (Math.random() * .35) + 's';
    c.append(s);
  }
}

/* ---------------- orders ---------------- */
function renderOrders() {
  const list = S.orders.filter(o => o !== S.active || o.step >= 4);
  $('#oList').innerHTML = list.map(o => {
    const r = RID[o.rid];
    const items = o.lines.map(l => `${l.qty}× ${IID[l.iid].n}`).join(', ');
    const cls = o.fresh ? ' oc-new' : '';
    o.fresh = false;
    return `<li class="oc${cls}"><span class="tile" style="--c:${r.bg}">${art(r.art)}</span><div><h3>${esc(r.n)}</h3><p class="oc-meta">${esc(o.date)} · #${o.id}</p><p class="oc-items">${esc(items)}</p><p class="oc-foot"><b>${omr(orderTotal(o))}</b><span class="pill">${ic('check')}${o.st}</span><button class="btn btn-sm tap" data-act="reorder" data-id="${o.id}">${ic('refresh')}Reorder</button></p></div></li>`;
  }).join('') || '<li class="empty"><b>No past orders yet</b></li>';
  $('#stOrders').textContent = S.orders.length;
  $('#stPoints').textContent = S.orders.length * 160;
}
function reorder(id, btn) {
  const o = S.orders.find(x => x.id === id);
  if (!o) return;
  withBasketFor(o.rid, () => {
    addLines(o.rid, o.lines.map(l => ({ iid: l.iid, qty: l.qty, sel: l.sel, note: l.note })));
    toast(`Added ${o.lines.reduce((s, l) => s + l.qty, 0)} items from ${RID[o.rid].n}`, 'refresh');
    S.sel = o.rid; renderRest(); markSel();
    closeLayer($('#sh-swap'), { restore: false });
    openBasket(btn);
  }, btn);
}

/* ---------------- favourites ---------------- */
function renderFavs() {
  const rs = R.filter(r => S.favR.has(r.id)), ds = [...S.favD].map(id => IID[id]).filter(Boolean);
  $('#fvCountR').textContent = rs.length ? `(${rs.length})` : '';
  $('#fvCountD').textContent = ds.length ? `(${ds.length})` : '';
  const empty = (k) => `<div class="empty">${art(k === 'r' ? 'all' : 'bowl')}<b>No ${k === 'r' ? 'restaurants' : 'dishes'} saved yet</b><p>Tap the heart on ${k === 'r' ? 'any restaurant' : 'a dish'} and it shows up here.</p><button class="btn btn-sm tap" data-act="tab" data-tab="home">Explore restaurants</button></div>`;
  $('#fvRList').innerHTML = rs.length ? rs.map((r, i) => rcard(r, i)).join('') : empty('r');
  $('#fvDList').innerHTML = ds.length ? ds.map(it => { const r = RID[it.rid]; return `<div class="fd"><span class="tile" style="--c:${r.bg}">${art(it.a)}</span><div><b>${esc(it.n)}</b><small>${esc(r.n)} · ${omr(it.p)}</small></div><button class="heart tap" data-act="fav-d" data-id="${it.id}" aria-pressed="true" aria-label="Favourite ${esc(it.n)}">${ic('heart')}</button><button class="btn btn-sm tap" data-act="dish" data-id="${it.id}" aria-label="Add ${esc(it.n)}">${ic('plus')}Add</button></div>`; }).join('') : empty('d');
}
function setFavTab(k, focus) {
  S.favTab = k;
  [['r', '#fvTabR', '#fvR'], ['d', '#fvTabD', '#fvD']].forEach(([key, t, p]) => {
    const on = key === k;
    $(t).setAttribute('aria-selected', on); $(t).tabIndex = on ? 0 : -1; $(p).hidden = !on;
    if (on && focus) $(t).focus();
  });
}
$('.fav-seg').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
  e.preventDefault();
  setFavTab(S.favTab === 'r' ? 'd' : 'r', true);
});
function toggleFav(kind, id, btn) {
  const set = kind === 'r' ? S.favR : S.favD;
  const on = !set.has(id);
  if (on) set.add(id); else set.delete(id);
  store.set(kind === 'r' ? 'favR' : 'favD', [...set]);
  $$(`[data-act="fav-${kind}"][data-id="${id}"]`).forEach(b => b.setAttribute('aria-pressed', on));
  const name = kind === 'r' ? RID[id].n : IID[id].n;
  toast(on ? `Saved ${name} to favourites` : `Removed ${name} from favourites`, 'heart');
  haptic();
  const inFavs = btn && btn.closest('#s-favs');
  if (inFavs && !on) {
    const card = btn.closest('.rc,.fd');
    if (card && !reduced()) card.classList.add('leave');
    setTimeout(() => { renderFavs(); const t = $(S.favTab === 'r' ? '#fvRList .heart, #fvRList .btn' : '#fvDList .heart, #fvDList .btn'); (t || $(S.favTab === 'r' ? '#fvTabR' : '#fvTabD')).focus({ preventScroll: true }); }, reduced() ? 0 : 340);
  } else renderFavs();
}

/* ---------------- search ---------------- */
const q = $('#q');
function renderSearchIdle() {
  $('#recent').innerHTML = S.recent.length ? S.recent.map(x => `<button class="chip tap" data-act="q" data-q="${esc(x)}">${ic('clock')}${esc(x)}</button>`).join('') : '<p class="hint" style="margin:0">Your searches show up here.</p>';
  $('#popular').innerHTML = ['shuwa', 'karak', 'sushi', 'halwa', 'burger', 'bowl', 'biryani', 'shawarma'].map(x => `<button class="chip tap" data-act="q" data-q="${x}">${ic('bolt')}${x}</button>`).join('');
  $('#tiles').innerHTML = CZ.slice(1).map(([id, label, a, bg]) => `<button class="ctile tap" data-act="cuisine-go" data-id="${id}" style="--cz:${bg}">${art(a)}<span>${label}</span></button>`).join('');
}
function runSearch() {
  const v = q.value.trim().toLowerCase();
  $('#qx').hidden = !q.value;
  $('#sIdle').hidden = !!v; $('#sRes').hidden = !v;
  if (!v) return;
  const rs = R.filter(r => [r.n, r.cl, r.area, ...r.cs].join(' ').toLowerCase().includes(v));
  const ds = Object.values(IID).filter(it => (it.n + ' ' + it.d).toLowerCase().includes(v)).slice(0, 24);
  $('#resCount').textContent = rs.length + ds.length ? `${rs.length} ${rs.length === 1 ? 'restaurant' : 'restaurants'} and ${ds.length} ${ds.length === 1 ? 'dish' : 'dishes'} for “${q.value.trim()}”` : `Nothing found for “${q.value.trim()}”. Try karak or bowl.`;
  $('#resBody').innerHTML = (rs.length ? `<h3 class="res-h">Restaurants</h3><ul class="res-list">${rs.map(r => { const [a, b] = eta(r); return `<li><button class="res tap" data-act="rest" data-id="${r.id}" data-rec="1"><span class="tile" style="--c:${r.bg}">${art(r.art)}</span><span><b>${hl(r.n, v)}</b><small>${esc(r.cl)} · ${r.r} rating · ${a}–${b} min</small></span>${ic('chev', 'chev')}</button></li>`; }).join('')}</ul>` : '')
    + (ds.length ? `<h3 class="res-h">Dishes</h3><ul class="res-list">${ds.map(it => { const r = RID[it.rid]; return `<li><button class="res tap" data-act="dish" data-id="${it.id}" data-rec="1"><span class="tile" style="--c:${r.bg}">${art(it.a)}</span><span><b>${hl(it.n, v)}</b><small>${esc(r.n)} · ${omr(it.p)}</small></span>${ic('plus', 'chev')}</button></li>`; }).join('')}</ul>` : '');
}
function remember() {
  const v = q.value.trim().toLowerCase();
  if (!v) return;
  S.recent = [v, ...S.recent.filter(x => x !== v)].slice(0, 6);
  renderSearchIdle();
}
let qT = 0;
q.addEventListener('input', () => { clearTimeout(qT); qT = setTimeout(runSearch, 60); });
q.addEventListener('keydown', e => { if (e.key === 'Enter') { remember(); q.blur(); } });

/* ---------------- address ---------------- */
let lastPointer = 0;
d.addEventListener('pointerdown', () => { lastPointer = Date.now(); }, { passive: true, capture: true });
function renderAddrs() {
  $('#adList').innerHTML = S.addrs.map(a => `<label class="ad-opt"><input type="radio" name="addr" value="${a.id}"${a.id === S.addr ? ' checked' : ''}><span class="ic-wrap">${ic(a.icon)}</span><span><b>${esc(a.label)}</b><small>${esc(a.line)}, Muscat</small></span>${ic('check', 'ok-ic')}</label>`).join('');
  $('#pfAddrCount').textContent = `${S.addrs.length} places in Muscat`;
}
function updateAddr() {
  const a = addr();
  $$('[data-addr-label]').forEach(e => { e.textContent = `${a.label} · ${a.area}`; });
  $$('[data-addr-line]').forEach(e => { e.textContent = `${a.line}, Muscat`; });
  renderList(); renderRest(true); renderBasket();
}
$('#adList').addEventListener('change', e => {
  S.addr = e.target.value; store.set('addr', S.addr);
  updateAddr();
  const a = addr();
  toast(`Delivering to ${a.label} · ${a.area}`, 'pin');
  if (Date.now() - lastPointer < 900) setTimeout(() => closeLayer($('#sh-addr')), 380);
});
$('#adNew').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#adName').value.trim();
  if (!name) { $('#adName').focus(); toast('Give the place a name first', 'pin'); return; }
  const area = $('#adArea').value;
  const a = { id: 'c' + Date.now(), label: name.slice(0, 16), line: area, area, dt: Math.round(Math.random() * 8) - 2, icon: 'pin' };
  S.addrs.push(a); S.addr = a.id;
  $('#adName').value = '';
  renderAddrs(); updateAddr();
  toast(`Saved ${a.label} in ${area}. Demo: kept on this page only.`, 'pin');
  setTimeout(() => closeLayer($('#sh-addr')), 380);
});

/* ---------------- tracking ---------------- */
const MAP = { route: 'M160 470V400H290V300H420V200H486', rest: [160, 470], home: [486, 200] };
function buildMap() {
  const vx = [-320, -190, -60, 70, 160, 290, 420, 540, 670, 800, 930], hy = [200, 300, 400, 500, 600, 700, 800, 900];
  let blocks = '';
  const xs = [-450, ...vx, 1060], ys = [150, ...hy, 1000];
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
    const x0 = xs[i] + 14, x1 = xs[i + 1] - 14, y0 = ys[j] + (j === 0 ? 22 : 14), y1 = ys[j + 1] - 14;
    if (x1 - x0 < 20 || y1 - y0 < 20) continue;
    if (vx[i - 1] === 420 && j === 1) { blocks += `<rect class="m-park" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="16"/>`; for (let k = 0; k < 7; k++) blocks += `<circle class="m-tree" cx="${x0 + 14 + (k * 37) % (x1 - x0 - 24)}" cy="${y0 + 14 + (k * 23) % (y1 - y0 - 24)}" r="${7 + (k % 3) * 2}"/>`; continue; }
    if ((i + j) % 3 === 0 && x1 - x0 > 70) { const m = (x0 + x1) / 2; blocks += `<rect class="m-block" x="${x0}" y="${y0}" width="${m - x0 - 6}" height="${y1 - y0}" rx="10"/><rect class="m-block" x="${m + 6}" y="${y0}" width="${x1 - m - 6}" height="${y1 - y0}" rx="10"/>`; }
    else blocks += `<rect class="m-block" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="10"/>`;
  }
  const grid = vx.map(x => `M${x} 150V1000`).join('') + hy.map(y => `M-450 ${y}H1060`).join('');
  const beach = 'M-450 156C-200 150 -120 166 -60 150C60 166 150 126 280 140S500 118 680 108S900 130 1060 116';
  const waves = [-80, -50, -20, 10, 40, 70, 100].map((y, i) => `<path class="m-wave mw" d="M-450 ${y}${'q15-8 30 0t30 0'.repeat(42)}" style="animation-delay:-${i * 2}s"/>`).join('');
  return `<svg viewBox="40 110 560 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of your order's route from the restaurant to your address, with the rider's position">
<rect class="m-land" x="-450" y="-600" width="1510" height="1600"/>
<path class="m-sea" d="M-450 -600H1060V100C900 120 760 90 700 100C600 118 540 92 460 108S300 132 220 120 60 140 -60 128C-200 140 -300 120 -450 130Z"/>${waves}
<path class="m-sand" d="M-450 130C-300 120 -200 140 -60 128C60 140 140 120 220 120S400 112 460 108 600 116 700 100C760 90 900 120 1060 100V118C900 136 780 110 700 118C600 132 520 118 440 126S260 140 200 138 40 150 -60 146C-200 158 -300 136 -450 148Z"/>
${blocks}
<path class="m-edge" d="${grid}" stroke-width="16"/><path class="m-road" d="${grid}" stroke-width="11"/>
<path class="m-edge" d="M-450 400H1060M290 150V1000" stroke-width="24"/><path class="m-road" d="M-450 400H1060M290 150V1000" stroke-width="18"/>
<path class="m-edge" d="${beach}" stroke-width="24"/><path class="m-road" d="${beach}" stroke-width="18"/>
<path id="mBeach" d="M30 168C130 168 190 138 300 146" fill="none"/>
<text class="m-lbl"><textPath href="#mBeach" startOffset="22%">Beach Road</textPath></text>
<text class="m-lbl" x="360" y="88" style="font-size:14px;opacity:.85">Sea of Oman</text>
<path class="m-path" d="${MAP.route}"/>
<path class="m-done" id="mDone" d="${MAP.route}"/>
<g transform="translate(${MAP.rest.join(' ')})"><circle class="pin-pulse" r="22" fill="#FF5A3C" opacity=".45"/><circle r="19" fill="#FF5A3C" stroke="#fff" stroke-width="4"/><svg x="-11" y="-11" width="22" height="22" viewBox="0 0 24 24" class="mic" style="color:#2A0E31"><use href="#i-store"/></svg><text class="m-lbl" y="44" text-anchor="middle" id="mRestLbl"></text></g>
<g transform="translate(${MAP.home.join(' ')})"><circle class="pin-pulse" r="24" fill="#3B0F45" opacity=".4"/><circle r="20" fill="#3B0F45" stroke="#fff" stroke-width="4"/><svg x="-11" y="-11" width="22" height="22" viewBox="0 0 24 24" class="mic" style="color:#fff"><use href="#i-home"/></svg><text class="m-lbl" y="-32" text-anchor="middle" id="mHomeLbl"></text></g>
<g id="mRider" transform="translate(${MAP.rest.join(' ')})"><g class="rider-bob"><circle r="26" cy="5" fill="#2A0E31" opacity=".18"/><circle r="24" fill="#fff" stroke="#FF5A3C" stroke-width="4.5"/><svg x="-14" y="-14" width="28" height="28" viewBox="0 0 24 24" class="mic" style="color:#C42E14"><use href="#i-bike"/></svg></g></g>
</svg>`;
}
let trRaf = 0, routeLen = 0, routePath = null;
function fitMap() {
  const box = $('#trMap'), svg = $('svg', box);
  if (!svg || !box.clientWidth) return;
  const w = box.clientWidth, h = box.clientHeight, X0 = 60, Y0 = 70, W = 520, H = 470, a = w / h;
  let vw = W, vh = H;
  if (a > W / H) vw = H * a; else vh = W / a;
  vw = Math.min(vw, 1400); vh = Math.min(vh, 1400);
  svg.setAttribute('viewBox', `${(X0 + W / 2 - vw / 2).toFixed(1)} ${(Y0 - (vh - H) * .22).toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);
}
if (window.ResizeObserver) new ResizeObserver(fitMap).observe($('#trMap'));
function frac(o) { return clamp((Date.now() - o.start) / DUR, 0, 1); }
function stepOf(f) { let s = 0; for (let i = 1; i < TH.length; i++) if (f >= TH[i]) s = i; return s; }
const ease = t => -(Math.cos(Math.PI * t) - 1) / 2;
function moveRider() {
  const o = S.active;
  if (!o || !routePath) return;
  const f = frac(o), p = ease(clamp((f - TH[3]) / (1 - TH[3]), 0, 1));
  const pt = routePath.getPointAtLength(p * routeLen);
  $('#mRider').setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
  $('#mDone').style.strokeDashoffset = (routeLen * (1 - p)).toFixed(1);
}
function trLoop() {
  if (!isOpen(trackEl) || d.hidden) { trRaf = 0; return; }
  moveRider();
  trRaf = requestAnimationFrame(trLoop);
}
function openTrack(opener) {
  const o = S.active;
  if (!o) { toast('No live order right now. Place one to see live tracking.', 'bike'); return; }
  const r = RID[o.rid];
  if (!$('#trMap svg')) {
    $('#trMap').innerHTML = buildMap();
    routePath = $('#mDone'); routeLen = routePath.getTotalLength();
    routePath.style.strokeDasharray = routeLen.toFixed(1);
  }
  fitMap();
  $('#mRestLbl').textContent = r.n;
  $('#mHomeLbl').textContent = `${o.addr.label} · ${o.addr.area}`;
  $('#trKick').textContent = `Order #${o.id} · ${r.n}`;
  $('#trFood').innerHTML = `<use href="#a-${IID[o.lines[0].iid].a}"/>`;
  $('#trFood').setAttribute('viewBox', '0 0 120 120');
  $('#trLines').innerHTML = o.lines.map(l => `<li><span>${l.qty}× ${esc(IID[l.iid].n)}</span><span>${omr(unit(l) * l.qty)}</span></li>`).join('') + `<li><b>Total</b><b>${omr(o.total)}</b></li>`;
  $('#trPay').textContent = `${o.pay === 'cash' ? 'Cash on delivery' : 'Card on delivery'}${o.tip ? ` · includes ${omr(o.tip)} tip` : ''}${o.note ? ` · Note: “${o.note}”` : ''}`;
  o.step = -1;
  tick();
  openLayer(trackEl, { kind: 'push', opener, focus: '.tr-back', onClose: () => { cancelAnimationFrame(trRaf); trRaf = 0; } });
  $('.tr-panel').scrollTop = 0; trackEl.scrollTop = 0;
  if (!trRaf) trRaf = requestAnimationFrame(trLoop);
}
function renderSteps(o, s) {
  const r = RID[o.rid];
  $('#trSteps').innerHTML = STEPS.map(([t, sub], i) => `<li class="st${i < s || s === 4 ? ' is-done' : i === s ? ' is-now' : ''}"><span class="st-dot">${i < s || s === 4 ? ic('check') : ''}</span><div><b>${t}</b><small>${i <= s ? clock(o.placed + TH[i] * o.eta * 60000) + ' · ' : ''}${sub.replace('{r}', esc(r.n)).replace('{a}', esc(o.addr.area))}</small></div></li>`).join('');
}
function tick() {
  const o = S.active;
  $('#ordersBadge').textContent = o && o.step < 4 ? '1' : '';
  if (!o) { $('#livePill').hidden = true; $('#oLive').hidden = true; return; }
  const f = frac(o), s = stepOf(f), r = RID[o.rid];
  const rem = Math.max(0, Math.round(o.eta * 60 * (1 - f)));
  const mins = Math.ceil(rem / 60);
  const changed = s !== o.step;
  if (changed) {
    o.step = s;
    if (s === 4) { o.st = 'Delivered'; renderOrders(); if (!isOpen(trackEl)) toast(`Delivered from ${r.n}. Enjoy!`, 'check'); }
  }
  const live = s < 4;
  $('#livePill').hidden = !live; $('#oLive').hidden = !live;
  if (live) {
    $('#lpStatus').textContent = STATUS[s]; $('#lpRest').textContent = r.n; $('#lpEta').textContent = mins + ' min';
    $('#lpBar').style.transform = `scaleX(${f.toFixed(3)})`;
    $('#oLiveStatus').textContent = 'Live · ' + STATUS[s]; $('#oLiveRest').textContent = r.n;
    $('#oLiveEta').textContent = `Arriving in about ${mins} min · #${o.id}`; $('#oLiveBar').style.transform = `scaleX(${f.toFixed(3)})`;
  }
  if (!isOpen(trackEl)) return;
  if (changed) {
    renderSteps(o, s);
    $('#tr-h').textContent = STATUS[s];
    $('#trLive').textContent = STATUS[s] + (s < 4 ? `, about ${mins} minutes to go` : '');
    $('#trDone').hidden = s < 4;
    $('#skipBtn').hidden = s >= 4;
    $('.steam').style.visibility = s === 1 ? 'visible' : 'hidden';
    $('#trEtaL').textContent = s === 4 ? 'Delivered at' : 'Arriving in';
    if (s === 4) $('#stars').innerHTML = [1, 2, 3, 4, 5].map(n => `<button class="tap" data-act="rate" data-n="${n}" aria-label="${n} star${n > 1 ? 's' : ''}" aria-pressed="false">${starIc()}</button>`).join('');
  }
  $('#trEta').textContent = s === 4 ? clock(o.placed + o.eta * 60000).replace(/ (am|pm)/, '') : `${String(Math.floor(rem / 60)).padStart(2, '0')}:${String(rem % 60).padStart(2, '0')}`;
  if (s === 4) $('#trEtaS').textContent = 'Right on time. Thanks for ordering with Mawj.';
  else if (!$('#trAt')) $('#trEtaS').innerHTML = 'min · est. <span id="trAt"></span> · demo clock runs fast';
  if ($('#trAt')) $('#trAt').textContent = clock(o.placed + o.eta * 60000);
  $$('.tr-bar i').forEach((b, i) => { b.style.setProperty('--p', clamp((f - TH[i]) / (TH[i + 1] - TH[i]), 0, 1).toFixed(3)); });
  if (reduced() || !trRaf) moveRider();
}
setInterval(tick, 500);
function skipAhead() {
  const o = S.active;
  if (!o) return;
  const s = stepOf(frac(o));
  if (s >= 4) return;
  o.start = Date.now() - TH[s + 1] * DUR - 30;
  tick();
}

/* ---------------- settings ---------------- */
function setTheme(t) {
  root.dataset.theme = t; store.set('theme', t);
  const m = $('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#160a1b' : '#fff5ef';
  $('[data-k="dark"]').setAttribute('aria-checked', t === 'dark');
  const tool = $('#themeTool');
  tool.innerHTML = ic(t === 'dark' ? 'sun' : 'moon') + `<span>${t === 'dark' ? 'Light mode' : 'Dark mode'}</span>`;
}
function setMotion(on) {
  root.classList.toggle('rm', on); store.set('rm', on);
  $('[data-k="motion"]').setAttribute('aria-checked', on);
}
function setSignedIn(on) {
  S.signedIn = on;
  $('#signedOut').hidden = on; $('#pfIn').hidden = !on;
  $$('[data-initial]').forEach(e => { e.textContent = on ? 'N' : '?'; });
  greet();
}

/* ---------------- QR (decorative) ---------------- */
(() => {
  let seed = 7, out = '';
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#2A0E31"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#2A0E31"/>`;
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
    if (rnd() > .52) out += `<rect x="${x}" y="${y}" width="1" height="1" fill="#2A0E31"/>`;
  }
  $('#qr').innerHTML = out + finder(0, 0) + finder(14, 0) + finder(0, 14) + '<rect x="8" y="8" width="5" height="5" rx="1.2" fill="#FF5A3C"/>';
})();

/* ---------------- sheet drag + edge swipe ---------------- */
$$('.sheet').forEach(sh => {
  const grab = $('.sheet-grab', sh), panel = $('.sheet-panel', sh);
  if (!grab) return;
  let y0 = null, dy = 0, t0 = 0;
  grab.addEventListener('pointerdown', e => { if (isWide()) return; y0 = e.clientY; dy = 0; t0 = Date.now(); grab.setPointerCapture(e.pointerId); panel.classList.add('is-drag'); });
  grab.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); panel.style.transform = `translateY(${dy}px)`; });
  const end = () => {
    if (y0 == null) return;
    y0 = null; panel.classList.remove('is-drag');
    const v = dy / Math.max(1, Date.now() - t0);
    if (dy > 110 || v > .6) closeLayer(sh); else panel.style.transform = '';
  };
  grab.addEventListener('pointerup', end); grab.addEventListener('pointercancel', end);
});
[restEl, basketEl, trackEl].forEach(el => {
  let x0 = null, y0 = 0, dx = 0, locked = false;
  el.addEventListener('touchstart', e => { if (isWide() || !isOpen(el) || topLayer().el !== el) return; const t = e.touches[0]; if (t.clientX > 28) return; x0 = t.clientX; y0 = t.clientY; dx = 0; locked = false; }, { passive: true });
  el.addEventListener('touchmove', e => {
    if (x0 == null) return;
    const t = e.touches[0]; dx = t.clientX - x0;
    if (!locked) { if (Math.abs(t.clientY - y0) > Math.abs(dx)) { x0 = null; return; } locked = true; el.classList.add('is-drag'); }
    el.style.transform = `translateX(${Math.max(0, dx)}px)`;
  }, { passive: true });
  el.addEventListener('touchend', () => {
    if (x0 == null) return;
    x0 = null; el.classList.remove('is-drag');
    if (dx > 90) closeLayer(el); else el.style.transform = '';
  });
});

/* ---------------- events ---------------- */
d.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t || t.disabled) return;
  const act = t.dataset.act, id = t.dataset.id;
  if (t.classList.contains('tap')) haptic();
  switch (act) {
    case 'tab': e.preventDefault(); setTab(t.dataset.tab); if (t.hasAttribute('data-focus-search')) setTimeout(() => q.focus(), 60); break;
    case 'rest': if (t.dataset.rec) remember(); openRest(id, t); break;
    case 'dish': { if (t.dataset.rec) remember(); const it = IID[id]; if (!isWide()) { S.sel = it.rid; renderRest(); markSel(); openLayer(restEl, { kind: 'push', opener: t, focus: '.rb-back' }); } else openRest(it.rid, t); openItem(id, t); break; }
    case 'back': { const L = t.closest('.push,.basket'); if (L) closeLayer(L); break; }
    case 'close': { const L = t.closest('.sheet'); if (L) closeLayer(L); break; }
    case 'fav-r': toggleFav('r', id, t); break;
    case 'fav-d': toggleFav('d', id, t); break;
    case 'item': openItem(id, t); break;
    case 'it-qty': cur.qty = clamp(cur.qty + +t.dataset.d, 1, 20); updateItem(); bump($('#itQty')); break;
    case 'it-add': addCurrent(t); break;
    case 'swap-new': { const fn = S.pending; S.pending = null; S.basket = { rid: null, lines: [] }; closeLayer($('#sh-swap'), { restore: false }); if (fn) fn(); break; }
    case 'cuisine': S.cz = id; $$('#cuisines .cz').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id)); renderList(true); break;
    case 'cuisine-go': S.cz = id; renderCuisines(); renderList(true); setTab('home'); setTimeout(() => { $('#count').scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' }); const c = $(`#cuisines [data-id="${id}"]`); if (c) c.scrollIntoView({ inline: 'center', block: 'nearest' }); }, 80); break;
    case 'filter': { const k = t.dataset.f, on = !S.f.has(k); if (on) S.f.add(k); else S.f.delete(k); t.setAttribute('aria-pressed', on); renderList(true); break; }
    case 'clear-filters': S.f.clear(); S.cz = 'all'; $$('#filters .chip').forEach(b => b.setAttribute('aria-pressed', 'false')); renderCuisines(); renderList(true); $('#count').focus && $('#rList').scrollIntoView({ block: 'nearest' }); break;
    case 'promo': { const p = PROMOS[+t.dataset.i]; if (p.act === 'code') { S.promo = 'WAVE20'; $('#promoIn').value = 'WAVE20'; $('#promoMsg').className = 'msg ok'; $('#promoMsg').textContent = 'WAVE20 applied: 20% off, up to OMR 2.000.'; renderBasket(); toast('Code WAVE20 saved. It applies at checkout.', 'gift'); } else if (p.act === 'rest') openRest(p.id, t); else { S.f.add('healthy'); $('[data-f="healthy"]').setAttribute('aria-pressed', 'true'); renderList(true); $('#filters').scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' }); toast('Showing healthy picks', 'leaf'); } break; }
    case 'dot': prGo(+t.dataset.i); break;
    case 'pr-pause': prPaused = !prPaused; t.setAttribute('aria-label', (prPaused ? 'Play' : 'Pause') + ' offers'); t.innerHTML = ic(prPaused ? 'play' : 'pause'); break;
    case 'sec': { const s = d.getElementById(id); if (!s) break; spyLock = Date.now() + 700; setSecChip(id); const off = 64 + $('.rt', restEl).offsetHeight + 8; restEl.scrollTo({ top: s.offsetTop - off, behavior: reduced() ? 'auto' : 'smooth' }); const h = $('h3', s); h.tabIndex = -1; h.focus({ preventScroll: true }); break; }
    case 'addr': renderAddrs(); openLayer($('#sh-addr'), { opener: t, focus: 'input:checked' }); break;
    case 'basket': openBasket(t); break;
    case 'line': changeLine(+t.dataset.i, +t.dataset.d); break;
    case 'clear-basket': S.basket = { rid: null, lines: [] }; renderBasket(); toast('Basket cleared', 'trash'); $('#bk-h').focus(); break;
    case 'more': { const rid = S.basket.rid; if (isOpen(basketEl)) closeLayer(basketEl, { restore: false }); if (!(isOpen(restEl) && S.sel === rid)) openRest(rid, t); else focusIn(restEl, '.rb-back'); break; }
    case 'note': { const n = $('#note'); n.value = n.value ? (n.value.replace(/[.\s]*$/, '') + '. ' + t.dataset.t).slice(0, 140) : t.dataset.t; break; }
    case 'promo-apply': applyPromo(); break;
    case 'place': placeOrder(t); break;
    case 'placed-track': closeLayer($('#sh-placed'), { restore: false }); if (!isWide()) setTab('home'); openTrack($('#livePill').hidden ? $('.nav-btn[aria-current=page]') : $('#livePill')); break;
    case 'placed-home': closeLayer($('#sh-placed'), { restore: false }); setTab('home'); $('#livePill').focus(); break;
    case 'track': openTrack(t); break;
    case 'skip': skipAhead(); break;
    case 'call': toast('Calling Salim… Demo: no call is made.', 'phone'); break;
    case 'chat': toast('Chat with Salim opened. Demo: no messages are sent.', 'chat'); break;
    case 'rate': { const n = +t.dataset.n; $$('#stars button').forEach((b, i) => { b.classList.toggle('on', i < n); b.setAttribute('aria-pressed', i < n); }); toast(`Thanks for rating ${n} of 5. Demo: nothing is sent.`, 'star'); break; }
    case 'reorder': reorder(id, t); break;
    case 'fav-tab': setFavTab(t.dataset.k); break;
    case 'q': q.value = t.dataset.q; runSearch(); remember(); q.focus(); break;
    case 'clear-recent': S.recent = []; renderSearchIdle(); break;
    case 'theme': setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); break;
    case 'sw': {
      const k = t.dataset.k, on = t.getAttribute('aria-checked') !== 'true';
      if (k === 'dark') setTheme(on ? 'dark' : 'light');
      else if (k === 'motion') setMotion(on);
      else { t.setAttribute('aria-checked', on); toast(k === 'updates' ? (on ? 'Order updates on. A live app would send push alerts.' : 'Order updates off') : (on ? 'Offers on. Demo: no emails are sent.' : 'Offers off'), 'bell'); }
      break;
    }
    case 'signout': setSignedIn(false); toast('Signed out of the demo account', 'logout'); $('[data-act="signin"]').focus(); break;
    case 'signin': setSignedIn(true); toast('Signed in with the demo account', 'sparkle'); $('#profile-h').tabIndex = -1; $('#profile-h').focus(); break;
    case 'share': toast('Link copied. Demo: nothing is shared.', 'share'); break;
    case 'bell': toast('No new notifications. Order updates land here on a live app.', 'bell'); break;
    case 'toast': toast(t.dataset.msg, 'sparkle'); break;
  }
});
$('#sort').addEventListener('change', e => { S.sort = e.target.value; renderList(true); });
$('#qx').addEventListener('click', () => { q.value = ''; runSearch(); q.focus(); });
d.addEventListener('keydown', e => {
  if (e.key === 'Escape') { const t = topLayer(); if (t) { e.preventDefault(); closeLayer(t.el); } }
  if (e.key === 'Tab') {
    const t = topLayer();
    if (!t || (t.kind !== 'modal')) return;
    const f = $$(FOCUSABLE, t.el).filter(x => x.getClientRects().length);
    if (!f.length) return;
    if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});
d.addEventListener('visibilitychange', () => { if (!d.hidden && isOpen(trackEl) && !trRaf) trRaf = requestAnimationFrame(trLoop); });
const onMode = () => {
  layers.filter(l => l.el === restEl || l.el === basketEl).forEach(l => closeLayer(l.el, { restore: false }));
  applyInert(); renderList(); renderBasket(); requestAnimationFrame(positionBlob);
};
mqWide.addEventListener('change', onMode);
mqXL.addEventListener('change', onMode);
if (window.ResizeObserver) new ResizeObserver(() => positionBlob()).observe(nav);
mqRM.addEventListener('change', () => { prPaused = reduced(); });

/* ---------------- boot ---------------- */
greet(); renderCuisines(); renderPromos(); renderList(true); renderRest(); renderTips(); renderBasket(); renderOrders(); renderFavs(); renderSearchIdle(); renderAddrs();
$$('[data-addr-label]').forEach(e => { e.textContent = `${addr().label} · ${addr().area}`; });
$$('[data-addr-line]').forEach(e => { e.textContent = `${addr().line}, Muscat`; });
setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
setMotion(root.classList.contains('rm'));
positionBlob();
if (d.fonts && d.fonts.ready) d.fonts.ready.then(positionBlob);
})();
