/* The one list of website templates in the showroom (/templates/).
   The gallery cards, filters, counts and each detail page's content are generated from
   this file through <!--templates:*--> comment pairs. Every business here is fictional.
   To add a template: build its demo at /templates/<slug>/demo/, copy a detail page to
   /templates/<slug>/index.html, add it here, then run `node scripts/generate-static-site.mjs`.
   See docs/templates-plan.md. */

export type Template = {
  slug: string;
  name: string;
  /* what gets built: a marketing website, an online shop, or an app */
  type: 'website' | 'shop' | 'app';
  business: 'food' | 'health' | 'property' | 'retail' | 'agency' | 'leisure' | 'fitness' | 'travel' | 'finance' | 'software' | 'hospitality' | 'automotive' | 'education' | 'events' | 'beauty' | 'design' | 'culture';
  kind: string;
  look: string;
  style: 'bold' | 'calm' | 'dark' | '3d' | 'motion' | 'playful' | 'editorial' | 'neon' | 'luxury' | 'fresh' | 'brutalist' | 'vibrant' | 'glass' | 'retro' | 'minimal' | 'cinematic' | 'organic' | 'gamified' | 'psychedelic' | 'monochrome' | 'clay';
  /* short badges on the card, e.g. 3D, Mini-game, Shop */
  tags: string[];
  line: string;
  text: string;
  features: string[];
  sections: string[];
  palette: [string, string][];
  fonts: [string, string][];
  tone: string;
  ink: string;
};

export const templates: Template[] = [
  {
    slug: 'lawha-builder',
    name: 'Webenvo',
    type: 'app',
    business: 'software',
    kind: 'Website builder',
    look: 'Build your own site by drag and drop',
    style: 'minimal',
    tags: ['Tool', 'Drag and drop', 'Saves online'],
    line: 'Build a responsive website in your browser. Arrange sections, share a preview and download the source code.',
    text: 'Start with a blank page or a ready-made site. Write directly on the canvas, switch layouts and check the result on a phone.',
    features: ['Drag and drop sections', 'Build up to eight pages', 'Design in English or Arabic', 'Share a preview', 'Download HTML, CSS, JavaScript and images'],
    sections: ['Add', 'Pages', 'Style', 'Templates', 'Preview', 'Finish'],
    palette: [['#f1f1ee', 'Workbench'], ['#14171f', 'Ink'], ['#2457f5', 'Signal blue'], ['#ffffff', 'Panel']],
    fonts: [['Instrument Sans', 'The editor'], ['Fraunces', 'Default headings'], ['Figtree', 'Default text']],
    tone: '#f1f1ee',
    ink: '#2457f5',
  },
  {
    slug: 'sidra-tailors',
    name: 'Sidra Tailors',
    type: 'app',
    business: 'retail',
    kind: 'Tailor shop',
    look: 'Made-to-measure designer in 3D',
    style: '3d',
    tags: ['Tool', 'Live 3D garment', 'Live price'],
    line: 'A dishdasha and abaya designer: pick the style, cloth and details, enter your measurements, and watch a 3D garment and the price change as you go.',
    text: 'The garment stands on a tailor\'s form in a 3D tailor\'s shop (walnut shelves of folded cloth, a brass rail of finished pieces, a wool rug, window light through a carved screen) on one side and the order book sits on the other. Drag to turn it round. Every choice rebuilds it straight away: four dishdasha styles (Omani, Emirati, Saudi, Kuwaiti) and three abaya cuts, seven cloths, the colour, the embroidery and its thread, the tassel, cuffs, buttons and pockets, or sleeves, lace, crystals and a matching sheila. The camera moves in close to the part you are changing, and the cloth is cut to the numbers: real folds, real shadows, a woven surface. Measurements start from your height and build, then you fine-tune each one while a ruler shows where it is taken and the cut follows the numbers. The last step is a tailor\'s order slip with every line priced in OMR, a discount for three or more, express stitching, ready dates that skip Friday, and collection or delivery. The design is saved in the page link, so a customer can send it to the family before ordering.',
    features: ['A 3D garment built live from your choices, on a tailor\'s form you can turn', 'Four dishdasha styles and three abaya cuts', 'Cloth, colour, embroidery, tassel, cuffs, buttons, trims and a matching kumma or sheila', 'Zooms to the neck, sleeve or hem as you change it', 'Measurements from your height, then fine-tuned in cm or inches with a ruler on the garment', 'A priced order slip in OMR with ready dates, express and delivery', 'A link that brings the same design back', 'Works on a phone with the garment pinned at the top'],
    sections: ['Style', 'Cloth', 'Details', 'Fit', 'Order'],
    palette: [['#e9e4da', 'Plaster'], ['#1f1d1a', 'Ink'], ['#1e4a3b', 'Bottle green'], ['#8a6a3a', 'Brass']],
    fonts: [['Newsreader', 'Headings'], ['Hanken Grotesk', 'Everything else'], ['Noto Naskh Arabic', 'Arabic name']],
    tone: '#e9e4da',
    ink: '#1e4a3b',
  },
  {
    slug: 'fanoos-home',
    name: 'Fanoos Home',
    type: 'app',
    business: 'software',
    kind: 'Smart home app',
    look: 'Phone app beside a live 3D villa',
    style: '3d',
    tags: ['App', 'Live 3D villa', 'Day and night'],
    line: 'A real-feeling smart home app on a phone, next to a 3D villa that changes the moment you tap.',
    text: 'On a laptop the app sits in a phone beside a live 3D model of the villa; on a phone it is the whole screen, with the villa at the top of Home. The house is built like an architectural model: plaster walls with windows and linen curtains, oak and marble floors, a majlis with low seating and brass lanterns, beds, a kitchen, a sunken pool, a pergola, palms and a solar carport. Walls between you and the room you are looking at drop to a low section, so you can always see in. The app works like the one on your phone: device tiles you tap to switch and press to open, bottom sheets with a tall brightness slider, warm-to-daylight colour, an AC dial and curtain control, and scenes like Film or Goodnight that ripple through the house. Scrub the time of day and the sun moves, shadows turn, windows glow at dusk and the garden lights itself. Energy charts the day against the solar panels, Security has a drawn gate camera where a courier rings, and Install ends with an OMR quote and a home visit booking.',
    features: ['A live 3D villa: drag to look around, tap a room to go in', 'Device tiles: tap to switch, press for a bottom sheet', 'A tall brightness slider, light colour from candle to daylight, an AC dial with fan modes and curtains you open by the percent', 'Scenes and five automations that run as the day plays', 'A time of day control: the sun moves, shadows turn, rooms glow at night', 'Energy against solar with the biggest users and a bill estimate', 'Gate camera with a courier at the bell, door locks and a three-mode alarm', 'Install planner with an OMR quote and a home visit booking'],
    sections: ['Home', 'Automations', 'Energy', 'Security', 'Install'],
    palette: [['#f3f2ef', 'Warm white'], ['#1c1c1e', 'Ink'], ['#d9761c', 'Lantern orange'], ['#0a84ff', 'Cool blue']],
    fonts: [['Inter', 'Everything in the app']],
    tone: '#f3f2ef',
    ink: '#d9761c',
  },
  {
    slug: 'nagham-keys',
    name: 'Nagham Keys',
    type: 'website',
    business: 'education',
    kind: 'Music school',
    look: 'Toy keyboard you can play',
    style: 'playful',
    tags: ['A piano you can play', 'Records and teaches', 'Six instrument sounds'],
    line: 'A real piano on the page: six sounds, drum beats, recording, and tunes it teaches you key by key.',
    text: 'The page is a chunky plastic school keyboard on a yellow poster, with a small green screen, faders and rubber buttons. Visitors play it with the mouse, the computer keyboard or several fingers on a phone, and every sound is made in the browser with no audio files to load. They can change the instrument, hold the sustain pedal, add room echo, light up a scale, turn one key into a chord, play over a drum beat, record a take and loop it, or let the page teach them a tune one glowing key at a time. Lessons and prices sit right under the keys.',
    features: ['A piano played by mouse, computer keyboard or many fingers at once', 'Six sounds: grand piano, electric piano, organ, soft strings, music box, plucked', 'Sustain pedal, room echo, octave shift and volume', 'Scale lights (including Hijaz), one-key chords and key names', 'Four drum beats, a metronome and a tempo slider', 'Record, play back and loop, plus four tunes it can teach or play'],
    sections: ['The piano', 'Lessons', 'Visit'],
    palette: [['#f5c518', 'Poster yellow'], ['#141414', 'Ink'], ['#e9e6dc', 'Keyboard plastic'], ['#d8361f', 'Felt red']],
    fonts: [['Bricolage Grotesque', 'Headings'], ['Instrument Sans', 'Text'], ['VT323', 'Screen'], ['Caveat', 'Handwritten notes']],
    tone: '#f5c518',
    ink: '#141414',
  },
  {
    slug: 'dawwar-clay',
    name: 'Dawwar',
    type: 'website',
    business: 'leisure',
    kind: 'Pottery studio',
    look: '3D pottery wheel',
    style: '3d',
    tags: ['3D you shape yourself', 'Class booking', 'Arabic switch'],
    line: 'Throw a pot on a spinning 3D wheel, glaze it, fire it, then book a class with it.',
    text: 'The page opens on a potter\'s wheel with wet clay turning on it. Drag the wall in or out, pull the rim up, and the pot changes under your hands while its height, width and volume are measured live. Lean it out too far and it collapses, as real clay does. Pick a glaze, fire it in three seconds and take the finished pot into a class booking.',
    features: ['A 3D wheel where visitors shape the clay by dragging it', 'Live measurements: height, width, how much it holds, clay weight', 'Wet clay that wobbles and collapses if it leans too far', 'Six glazes with a kiln firing, and the pot shrinks as real stoneware does', 'Class booking in OMR that carries the visitor\'s own pot', 'English and Arabic switch, and a drawn version where 3D is not available'],
    sections: ['The wheel', 'How it goes', 'Classes', 'Shapes to try', 'Book', 'Visit'],
    palette: [['#1d1815', 'Studio dark'], ['#dfe9df', 'Celadon page'], ['#2440b8', 'Cobalt'], ['#f2a03d', 'Kiln glow']],
    fonts: [['Familjen Grotesk', 'Headings and text'], ['Courier Prime', 'Kiln tags'], ['IBM Plex Sans Arabic', 'Arabic']],
    tone: '#3a2418',
    ink: '#f2a03d',
  },
  {
    slug: 'lujain-reef',
    name: 'Lujain Reef',
    type: 'website',
    business: 'hospitality',
    kind: 'Dive resort',
    look: 'Cinematic 3D dive',
    style: 'cinematic',
    tags: ['3D scroll film', 'Pick your table', 'Arabic switch'],
    line: 'Dive from an island resort to a glass dome on the seabed, then pick your table.',
    text: 'Scroll from golden hour above a turquoise lagoon, past the jetty and dive boat, down through the surface and along a living reef to a glass-domed restaurant fourteen metres down. Tap any table to sit at it and see its real view through the glass, then book dinner, dives and courses.',
    features: ['A 3D scroll film from above the island to a restaurant on the seabed', 'A living reef with schools of fish, rays and light from the surface', 'Tap a table in 3D and see its real view through the glass', 'Dinner booking with sittings, menus and a live OMR total', 'Dives and courses, villas, a dive site map and conditions by month', 'English and Arabic switch'],
    sections: ['The dive', 'Dine below', 'Dives and courses', 'Villas', 'Dive sites', 'Conditions'],
    palette: [['#04192b', 'Abyss navy'], ['#2ec4c0', 'Lagoon turquoise'], ['#f0a868', 'Golden-hour coral'], ['#f4ede1', 'Pearl sand']],
    fonts: [['Gloock', 'Headings'], ['Mulish', 'Text'], ['El Messiri', 'Arabic headings'], ['Vazirmatn', 'Arabic text']],
    tone: '#0b3a52',
    ink: '#2ec4c0',
  },
  {
    slug: 'saat-atelier',
    name: 'Saat Atelier',
    type: 'shop',
    business: 'retail',
    kind: 'Watchmaker',
    look: '3D watch film and configurator',
    style: '3d',
    tags: ['Online shop', '3D configurator', 'Arabic switch'],
    line: 'Scroll in through the crystal to the ticking movement, then build your own watch.',
    text: 'A watch rests on a leather tray under a spotlight. Scroll and the camera circles the case, pushes in through the sapphire crystal, lifts the dial to show the movement ticking, takes every layer apart and turns to the engraved rotor. Then build your own in 3D and check out.',
    features: ['A 3D scroll film from the case to the beating movement', 'An exploded view of every part, layer by layer', 'Build your watch in 3D: metal, dial, numerals, hands, strap', 'Caseback engraving drawn onto the 3D watch, and a wrist view', 'Shop, bag and checkout with boutique pickup and fitting', 'English and Arabic switch, with Arabic-Indic numerals'],
    sections: ['The film', 'Collection', 'Build yours', 'Calibre', 'Servicing', 'Visit'],
    palette: [['#0e0d0c', 'Obsidian'], ['#efe7d8', 'Parchment'], ['#c9a56a', 'Champagne gold'], ['#16233f', 'Midnight dial']],
    fonts: [['Gilda Display', 'Headings and numerals'], ['Work Sans', 'Text'], ['Amiri', 'Arabic']],
    tone: '#1c1a17',
    ink: '#c9a56a',
  },
  {
    slug: 'husn-noor',
    name: 'Husn Al Noor',
    type: 'website',
    business: 'culture',
    kind: 'Heritage museum',
    look: '3D heritage walk-through',
    style: '3d',
    tags: ['3D walk-through', 'Timed tickets', 'Arabic switch'],
    line: 'Walk into a fort at golden hour and pick a piece of the collection up.',
    text: 'Scroll across the oasis road as the light turns gold, through a carved teak gate that swings open, across the courtyard and up into a lantern-lit tower. Lift any piece out of its case and turn it in your hands, then climb to the roof as night falls and book a timed ticket.',
    features: ['A 3D walk from the desert approach to the rooftop at night', 'Carved gate doors that swing open as you scroll', 'Lift five objects out of their cases and turn them in 3D', 'Timed tickets with guided tour or audio guide', 'Events, school visits and a plan-your-visit guide', 'English and Arabic switch, written for both'],
    sections: ['The walk', 'Tickets', 'Collection', 'What\'s on', 'Story', 'Visit'],
    palette: [['#e8d2ae', 'Sarooj plaster'], ['#9a4a26', 'Fort clay'], ['#f2a93b', 'Lantern amber'], ['#141833', 'Night indigo']],
    fonts: [['Alegreya', 'Headings'], ['Alegreya Sans', 'Text'], ['Amiri', 'Arabic headings'], ['Noto Naskh Arabic', 'Arabic text']],
    tone: '#4a2a18',
    ink: '#f2a93b',
  },
  {
    slug: 'oman-atlas', name: 'Oman — The Living Atlas', type: 'website', business: 'travel',
    kind: 'Travel guide', look: 'From the harbour to the souq', style: 'cinematic',
    tags: ['Scroll motion', 'Walking route', 'Muscat'],
    line: 'Open a leather atlas and follow the water into Mutrah Souq.',
    text: 'Mountains rise from an ink drawing. A dhow slips past the quay. Follow the camera into the covered market, then use the walking guide to plan your own visit.',
    features: ['Scroll through the miniature city', 'Jump between neighbourhoods', 'Explore the walking guide', 'Open each stop in Maps'],
    sections: ['The atlas', 'Muscat harbour', 'The corniche', 'Mutrah Souq'],
    palette: [['#120f0a','Walnut'],['#ebcb91','Brass'],['#fff4df','Parchment'],['#147979','Harbour']],
    fonts: [['Old Standard','Chapter titles'],['Geist','Controls']],
    tone: '#493424', ink: '#ebcb91',
  },
  {
    slug: 'iloa', name: 'Iloa', type: 'website', business: 'hospitality',
    kind: 'Island retreat', look: 'Interactive island map', style: '3d',
    tags: ['3D island', 'Villa rates', 'Island guide'],
    line: 'Six villas sit on the beach. The other six are a short walk out to sea.',
    text: 'Turn the island to see where each villa sits. Follow the jetty out to the lagoon, see the view from the ridge or watch the lights come on at sunset.',
    features: ['Rotate the island and visit four spots', 'Switch between morning and sunset', 'Compare beach and lagoon villas', 'Save a stay estimate with your dates'],
    sections: ['Island map', 'Villas', 'Island guide', 'Room rates'],
    palette: [['#123d39','Palm'],['#057c8b','Lagoon'],['#f6f4e9','Sand']],
    fonts: [['Old Standard','Headings'],['Geist','Text and controls']],
    tone: '#a2c9c4', ink: '#123d39',
  },
  {
    slug: 'volt-city', name: 'Vesper', type: 'website', business: 'leisure',
    kind: 'Virtual city', look: 'Neon streets', style: '3d',
    tags: ['3D city', 'Walking tour', 'City sounds'],
    line: 'It’s 12:14 a.m. and the night market is still open.',
    text: 'Walk down to East Junction in the rain. Hail a cab for a street-level view or follow the skytrain above the market.',
    features: ['Walk with touch controls or a keyboard', 'Take a guided tour of five locations', 'Turn the rain on or off', 'Listen to the city after midnight'],
    sections: ['East Junction', 'Night market', 'Taxi', 'Skytrain', 'Rooftops'],
    palette: [['#070617','Midnight'],['#d7ff53','Lime'],['#ff2277','Neon pink']],
    fonts: [['Geist','Headings'],['Geist Mono','Street labels']],
    tone: '#423367', ink: '#d7ff53',
  },
  {
    slug: 'tannour-table',
    name: 'Tannour',
    type: 'website',
    business: 'food',
    kind: 'Chef\'s table restaurant',
    look: '3D fire-lit kitchen',
    style: 'cinematic',
    tags: ['3D scroll film', '3D tasting menu', 'Seat booking'],
    line: 'Walk from the street into a fire-lit kitchen, then watch each course plate itself.',
    text: 'Scroll from a quiet Muscat street through a glowing door, across the dining room and past the pass to a clay tannour oven, where the first course plates itself. Step through a seven-course menu in 3D that changes for dietary needs, pick a seat at the ten-seat counter and reserve.',
    features: ['A 3D scroll film from the street to the open kitchen', 'A seven-course tasting menu in 3D you can turn', 'Dishes that change for vegetarian, no nuts or no shellfish', 'Pick your seat at the ten-seat counter in 3D', 'Reservation with sittings, pairings and a live OMR total', 'English and Arabic switch'],
    sections: ['The film', 'Tasting menu', 'Reserve', 'The tannour', 'Private room', 'Gift cards'],
    palette: [['#121315', 'Basalt'], ['#f2ebe0', 'Linen'], ['#a9482b', 'Clay'], ['#c9a05a', 'Brass']],
    fonts: [['Gloock', 'Headings'], ['Schibsted Grotesk', 'Text'], ['Markazi Text', 'Arabic']],
    tone: '#2a1610',
    ink: '#e8833a',
  },
  {
    slug: 'afterglow', name: 'Afterglow', type: 'app', business: 'design',
    kind: 'Botanical art studio', look: 'Luminous floral portraits', style: 'motion',
    tags: ['Generative flowers', 'Hybrid studio', 'Print export'],
    line: 'Give someone a flower grown from their name.',
    text: 'Grow a flower from a name, cross it with a second bloom and download a personalised botanical portrait.',
    features: ['Name-driven layered blooms', 'Four parent flowers and five colourways', 'Adjustable petal count, width and twist', 'Local garden and three PNG formats'],
    sections: ['Name portrait', 'Greenhouse', 'Growing table', 'Print room', 'Saved garden'],
    palette: [['#110e17','Night'],['#ffb7d7','Rose'],['#efe9df','Paper']],
    fonts: [['Georgia','Titles'],['Old Standard','Italic accents'],['Geist','Interface']],
    tone: '#211222', ink: '#ffb7d7',
  },
  {
    slug: 'gatehouse', name: 'Gatehouse', type: 'app', business: 'events',
    kind: 'Split-flap studio', look: 'Airport departure board', style: 'retro',
    tags: ['Animated signs', 'Full screen', 'Video export'],
    line: 'Turn a welcome, an event or a trip into a moving sign.',
    text: 'Write three lines per sign, choose a colour and play up to eight messages on a mechanical departure board. Save a still or record a rotation.',
    features: ['Staggered flap animation with optional sound', 'Four starting layouts', 'Editable timing and local saving', 'Full-screen playback, PNG and video export'],
    sections: ['Departures', 'Message desk', 'Layouts', 'Departure lounge'],
    palette: [['#ffca28','Taxi yellow'],['#171816','Ink'],['#bed5e5','Sky']],
    fonts: [['Geist','Headings'],['Geist Mono','Flaps']],
    tone: '#ffca28', ink: '#171816',
  },
  {
    slug: 'bay-studio', name: 'Bay', type: 'app', business: 'design',
    kind: 'Modular furniture planner', look: 'Sunlit furniture workshop', style: '3d',
    tags: ['3D furniture', 'Wall fitting', 'Parts list'],
    line: 'Build a shelving wall, furnish each bay and see the cost.',
    text: 'Enter your wall measurements to see how many shelves fit. Try different frames and cabinet doors in 3D, then download an itemised estimate.',
    features: ['Exploded construction view', 'Automatic wall fitting', 'Five frame colours and three board finishes', 'Individual compartment styling', 'Downloadable OMR estimate'],
    sections: ['Collection', 'Construction', 'Room planner', 'Styling', 'Workshop estimate'],
    palette: [['#ba431c','Vermilion'],['#f7f4ed','Plaster'],['#26241e','Carbon']],
    fonts: [['Geist','Display'],['Geist Mono','Dimensions']],
    tone: '#e9dfce', ink: '#26241e',
  },
  {
    slug: 'falak-air',
    name: 'Falak Airways',
    type: 'website',
    business: 'travel',
    kind: 'Airline',
    look: 'Cinematic 3D flight',
    style: '3d',
    tags: ['3D scroll film', 'Seat selection', 'Booking flow'],
    line: 'Scroll from the sky through a window into the cabin, then pick your seat.',
    text: 'Scroll and the camera flies alongside the aircraft at dusk, glides in through a window and walks the Business and Economy cabins. In the cutaway cabin any seat can be tapped to open it in 3D, from flat bed to tray table, and the chosen seat carries into a four-step booking that ends in a boarding pass.',
    features: ['A 3D scroll film from above the clouds, through a window, into the cabin', '72 seats you can open in 3D or pick on an accessible seat plan', 'Window, aisle, extra legroom and Business filters', 'Booking with fares, passengers, review and a drawn boarding pass', 'Route map, cabin experience, loyalty club and flight status', 'English and Arabic switch'],
    sections: ['The film', 'Book', 'Destinations', 'Experience', 'Falak Club', 'Flight status'],
    palette: [['#0a1030', 'Midnight'], ['#1b2a6b', 'Twilight'], ['#f4efe6', 'Pearl'], ['#d8b97f', 'Champagne']],
    fonts: [['Encode Sans Expanded', 'Headings'], ['Outfit', 'Text'], ['Red Hat Mono', 'Codes and prices'], ['Almarai', 'Arabic']],
    tone: '#1b2a6b',
    ink: '#d8b97f',
  },
  {
    slug: 'manara-heights',
    name: 'Manara Heights',
    type: 'website',
    business: 'property',
    kind: 'Apartment building',
    look: '3D walk-in apartments',
    style: '3d',
    tags: ['3D walk-through', 'Live availability', 'Arabic switch'],
    line: 'A glowing tower you scroll up, then walk into an apartment.',
    text: 'Lit windows are homes still for sale. Scroll up the building at blue hour, glide through a lit window and walk room to room inside a furnished apartment, switching lights, finishes and day or night as you go. Then floor plans, a floor picker, a payment plan and viewing booking.',
    features: ['3D tower where lit windows are apartments for sale', 'Scroll through the glass into a furnished apartment', 'Light switches, day and night, curtains and three finishes', 'Five apartment types with drawn floor plans and a floor picker', 'Payment plan calculator and viewing booking', 'English and Arabic switch'],
    sections: ['The tour', 'Apartments', 'Floors', 'Payment plan', 'Location', 'Book a viewing'],
    palette: [['#0c1730', 'Dusk navy'], ['#ede4d3', 'Sand'], ['#1f6d69', 'Lagoon teal'], ['#ffc47a', 'Window glow']],
    fonts: [['Outfit', 'Headings'], ['Readex Pro', 'Text and Arabic']],
    tone: '#1a2a4a',
    ink: '#ffc47a',
  },
  {
    slug: 'sahra-retreat',
    name: 'Sahra Retreat',
    type: 'website',
    business: 'hospitality',
    kind: 'Desert resort',
    look: 'Cinematic and immersive',
    style: 'cinematic',
    tags: ['3D scroll film', 'Arabic switch', 'Live booking'],
    line: 'A desert camp site that plays like a film, from sunset to stars.',
    text: 'Scroll and the sun sets over real-time 3D dunes, the stars come out and the camera glides into camp. Guests pick a tent or villa, add experiences, explore tonight’s sky and book with a live price, in English or Arabic.',
    features: ['3D dunes that turn from sunset to starry night as you scroll', 'Tent and villa picker with nightly rates and what’s included', 'Experiences and spa treatments you add to your stay', 'Live star map of tonight’s sky with Arabic star names', 'Booking with a date calendar, availability and a live OMR total', 'English and Arabic switch with right-to-left layout'],
    sections: ['The film', 'Tents and villas', 'Experiences', 'Tonight’s sky', 'Dining', 'Spa', 'Booking'],
    palette: [['#f3a86f', 'Apricot dusk'], ['#1d1a4a', 'Indigo night'], ['#0b0a22', 'Midnight'], ['#f7f0e3', 'Starlight']],
    fonts: [['Italiana', 'Headings'], ['Albert Sans', 'Text'], ['Reem Kufi', 'Arabic headings'], ['Tajawal', 'Arabic text']],
    tone: '#3a2440',
    ink: '#f3a86f',
  },
  {
    slug: 'kinetic-press', name: 'Kinetic Press', type: 'app', business: 'design',
    kind: 'Motion studio', look: 'Kinetic poster archive', style: 'motion',
    tags: ['Poster archive', 'Motion editor', 'Video export'],
    line: 'Turn a still print into a moving edition.',
    text: 'Browse nine original poster editions, direct seven motion scores, import your own artwork and export a still or a four-second loop.',
    features: ['Nine original prints and seven motion scores', 'Scroll-driven print archive and interactive optical effects', 'Local image import, titles, paper colours and playback speed', 'Square, portrait and widescreen PNG or motion exports', 'Counting loader, chapter rail, and headings whose letters scatter and assemble', 'Prices that roll like a counter when you switch quantity'],
    sections: ['Archive', 'Motion scores', 'Cutting table', 'Direction desk', 'Output room', 'Prices'],
    palette: [['#f5f5f7', 'Stock'], ['#171719', 'Ink'], ['#ecff59', 'Acid']],
    fonts: [['Geist', 'Display and interface']],
    tone: '#f5f5f7', ink: '#171719',
  },
  {
    slug: 'qamar-motors',
    name: 'Qamar Motors',
    type: 'website',
    business: 'automotive',
    kind: 'Car rental',
    look: '3D showroom',
    style: '3d',
    tags: ['3D configurator', 'Rental builder', 'Lease calculator'],
    line: 'A night showroom where you spec a 3D car, then rent it.',
    text: 'A real-time 3D car you can turn, repaint, change the wheels and switch the lights on. Below it, a fleet with compare, a step-by-step rental builder that totals the price in OMR as you go, and a lease calculator with an animated chart.',
    features: ['3D car you can turn, repaint and light up', 'Wheels, interior and four camera views', 'Fleet filters and a side-by-side compare', 'Rental builder with insurance, extras and a live OMR total', 'Lease calculator with an animated chart', 'Branches with open-now status and a chat button'],
    sections: ['3D showroom', 'Fleet and compare', 'Rent', 'Lease', 'Branches', 'Questions'],
    palette: [['#0b0d10', 'Graphite'], ['#2a3038', 'Gunmetal'], ['#d5dbe3', 'Chrome silver'], ['#ff5b2e', 'Ignition orange']],
    fonts: [['Michroma', 'Headings and prices'], ['Titillium Web', 'Text'], ['Azeret Mono', 'Specs and labels']],
    tone: '#2a3038',
    ink: '#ff5b2e',
  },
  {
    slug: 'mirage-fest',
    name: 'Mirage Fest',
    type: 'shop',
    business: 'events',
    kind: 'Music festival',
    look: 'Psychedelic and generative',
    style: 'psychedelic',
    tags: ['Visuals that react to music', 'Tickets', 'Merch'],
    line: 'A festival shop where the whole site pulses to the music.',
    text: 'A liquid chrome background follows your pointer and pulses to a music loop made live in the browser. Preview any act to change the sound, star sets to build your schedule, then buy tickets, add-ons and merch through a full checkout with an e-ticket.',
    features: ['Moving background that reacts to the pointer and the music', 'A music loop made in the browser, with a preview for every act', 'Timetable that builds My schedule and warns about clashes', 'Tickets with stock bars, add-ons and a merch shop', 'Checkout with promo codes and an e-ticket', 'Festival map with tappable pins'],
    sections: ['Hero and countdown', 'The festival', 'Line-up and timetable', 'Tickets', 'Merch', 'Map and questions'],
    palette: [['#0b0618', 'Midnight ink'], ['#3ef2d0', 'Mirage teal'], ['#c9b8ff', 'Chrome lilac'], ['#ff4fb8', 'Sunset magenta']],
    fonts: [['Unbounded', 'Headings'], ['Space Grotesk', 'Text'], ['Syne Mono', 'Labels and times']],
    tone: '#2a0f3a',
    ink: '#3ef2d0',
  },
  {
    slug: 'forma-studio',
    name: 'Forma',
    type: 'website',
    business: 'design',
    kind: 'Architecture studio',
    look: 'Architectural monochrome',
    style: 'monochrome',
    tags: ['3D build on scroll', 'Before and after', 'Fee estimator'],
    line: 'An architect’s site where a house builds itself as you scroll.',
    text: 'Scrolling assembles a 3D courtyard house, from blueprint lines to a lit building at dusk, with markers that explain how it stays cool. Then a project index with before and after views, a process timeline and a fee estimator that leads into a consultation.',
    features: ['3D house that builds itself as you scroll', 'Markers that explain shade, airflow and the courtyard', 'Project index with drawn plans and a before and after slider', 'Fee estimator in OMR that leads into a consultation', 'Process timeline, team and journal'],
    sections: ['The build', 'Studio', 'Projects', 'Process', 'Plan your project', 'Team', 'Journal'],
    palette: [['#f2f0eb', 'Chalk'], ['#d6d2ca', 'Concrete'], ['#151514', 'Graphite'], ['#b4532a', 'Terracotta']],
    fonts: [['Epilogue', 'Headings and numerals'], ['Albert Sans', 'Text'], ['Azeret Mono', 'Blueprint labels']],
    tone: '#d6d2ca',
    ink: '#151514',
  },
  {
    slug: 'side-a', name: 'Side A', type: 'app', business: 'leisure',
    kind: 'Record studio', look: 'Independent record workshop', style: 'retro',
    tags: ['Beat machine', 'Cover designer', 'WAV export'],
    line: 'Make a beat, design the sleeve and take the record home.',
    text: 'Build a sixteen-step beat, audition it on a moving turntable, design a record sleeve and download your audio and cover artwork.',
    features: ['Four instruments and sixteen editable steps', 'Three original starting grooves and sleeve illustrations', 'Editable tempo, release title and artist', 'Local session saving, WAV and PNG exports'],
    sections: ['Turntable', 'Record crate', 'Beat desk', 'Pressing room'],
    palette: [['#f4f0df', 'Paper'], ['#f05a31', 'Persimmon'], ['#222620', 'Vinyl']],
    fonts: [['Geist', 'Interface'], ['Georgia', 'Display accent']],
    tone: '#e4d4ae', ink: '#b13820',
  },
  {
    slug: 'bloom-bay',
    name: 'Bloom & Bay',
    type: 'shop',
    business: 'retail',
    kind: 'Florist',
    look: 'Organic and hand-made',
    style: 'organic',
    tags: ['Bouquet builder', 'Same-day slots', 'Subscriptions'],
    line: 'A florist shop where you build your own bouquet, stem by stem.',
    text: 'Browse rotating bouquets and a photo catalogue, or arrange your own flowers stem by stem. Choose the wrap, ribbon and size, preview a handwritten card and pick a delivery slot. Drifting petals and swaying stems bring the shop to life.',
    features: ['Bouquet studio: pick, drag and arrange swaying flowers', 'Card message with a live handwritten preview', 'Shop with filters, search, wishlist and quick view', 'Same-day delivery slots with a 2pm cut-off', 'Checkout with cash or card on delivery', 'Weekly flower subscriptions'],
    sections: ['Hero', 'Occasions', 'Shop', 'Bouquet studio', 'Subscriptions', 'Care guide', 'Visit'],
    palette: [['#fcf8f0', 'Rice paper'], ['#f3d4c8', 'Blush petal'], ['#263c32', 'Deep sage'], ['#943c49', 'Rosewood']],
    fonts: [['Cormorant Garamond', 'Headings and prices'], ['Caveat', 'Handwritten notes'], ['Karla', 'Text']],
    tone: '#f3d4c8',
    ink: '#943c49',
  },
  {
    slug: 'harf-learn',
    name: 'Harf',
    type: 'app',
    business: 'education',
    kind: 'Kids learning app',
    look: 'Gamified and joyful',
    style: 'gamified',
    tags: ['App', 'Letter tracing', 'Arabic and English'],
    line: 'A learning app where kids trace letters and collect stickers.',
    text: 'Kids trace Arabic letters and get stars for accuracy, match pictures to words and pick what they hear, along a winding lesson map. XP, streaks, a friendly league and a sticker book keep them coming back, and parents get progress and time limits.',
    features: ['Trace Arabic letters with a finger, scored with stars', 'Matching and listening games in Arabic and English', 'Lesson map, XP, daily streak and quests', 'League, sticker book and a mascot that reacts', 'Parents area with progress, time limits and plans'],
    sections: ['Welcome', 'Learn', 'Practice', 'League', 'Rewards', 'Parents'],
    palette: [['#36a9f4', 'Sky blue'], ['#ffc93c', 'Sunflower'], ['#5bc94b', 'Grass green'], ['#ff6f5b', 'Coral']],
    fonts: [['Lilita One', 'Headings and buttons'], ['Lexend', 'Text'], ['Lalezar', 'Arabic letters']],
    tone: '#cfeafd',
    ink: '#1c2b4b',
  },
  {
    slug: 'lulu-salon',
    name: 'Lulu',
    type: 'app',
    business: 'beauty',
    kind: 'Salon booking app',
    look: 'Soft 3D clay',
    style: 'clay',
    tags: ['App', 'Try a look', 'Booking'],
    line: 'A squishy pastel salon app where you try a look, then book it.',
    text: 'Clients try nail shapes, hair colours and lip shades on a drawn hand and face, then book that look in one tap with the right stylist and time. Glossy 3D clay shapes squish when tapped, and on a laptop it becomes a full web app.',
    features: ['Try a look: nails, hair, lips and brows that change live', 'Book a saved look in one tap with the right stylist', 'Services, stylists, a 14-day strip and real time slots', 'Visits with reschedule, cancel and book again', 'Loyalty pearls and a gift card designer', '3D clay shapes that squish when tapped'],
    sections: ['Welcome', 'Home', 'Book', 'Try a look', 'Visits', 'Profile'],
    palette: [['#c8b4f4', 'Lilac clay'], ['#ffc4a3', 'Peach clay'], ['#b2e8d2', 'Mint clay'], ['#fcf8f5', 'Pearl']],
    fonts: [['Bagel Fat One', 'Headings and numbers'], ['Rubik', 'App text']],
    tone: '#e6dcfb',
    ink: '#6a4bd1',
  },
  {
    slug: 'orbit-audio',
    name: 'Orbit Audio',
    type: 'website',
    business: 'retail',
    kind: 'Product launch',
    look: '3D and futuristic',
    style: '3d',
    tags: ['Real-time 3D', 'Colour configurator', 'Pre-order'],
    line: 'A product launch where the product turns in your hand.',
    text: 'Headphones built in real-time 3D that you can drag around. As you scroll, the camera flies to each feature, the finish changes colour live, and the page ends in a pre-order.',
    features: ['3D product you can drag and turn', 'Scroll story that flies to each feature', 'Finish picker that recolours the 3D model live', 'Pre-order with Muscat delivery areas and a live total', 'Specs, comparison table and questions', 'Drawn fallback when 3D is not available'],
    sections: ['3D hero', 'Feature story', 'Finishes', 'In the box', 'Specs', 'Questions', 'Pre-order'],
    palette: [['#0c0d10', 'Graphite'], ['#191c22', 'Carbon'], ['#6ae4ff', 'Ion'], ['#e9ecf1', 'Mist']],
    fonts: [['Sora', 'Headings'], ['Inter Tight', 'Text'], ['JetBrains Mono', 'Labels and specs']],
    tone: '#1c2a33',
    ink: '#6ae4ff',
  },
  {
    slug: 'mawj-eats',
    name: 'Mawj Eats',
    type: 'app',
    business: 'food',
    kind: 'Food delivery app',
    look: 'Vibrant app',
    style: 'vibrant',
    tags: ['App', 'Live tracking', 'Basket'],
    line: 'A delivery app with a rider you can watch on the map.',
    text: 'A full food delivery app: restaurants, menus with options, a basket and checkout, then a live map with the rider on the way. On a phone it is the app with a tab bar; on a laptop it becomes a three-column web app.',
    features: ['Phone app with a bottom tab bar and swipe-down sheets', 'Restaurants with filters, menus and item options', 'Basket with tips, notes, scheduling and promo codes', 'Live map with the rider moving and an arrival countdown', 'Order history, favourites and a working dark mode'],
    sections: ['Home feed', 'Restaurant and menu', 'Basket and checkout', 'Live tracking', 'Orders', 'Favourites', 'Profile'],
    palette: [['#ff5a3c', 'Tomato'], ['#3b0f45', 'Deep plum'], ['#ffb627', 'Mango'], ['#fff5ef', 'Cream']],
    fonts: [['Gabarito', 'Headings'], ['Onest', 'App text']],
    tone: '#ff5a3c',
    ink: '#3b0f45',
  },
  {
    slug: 'loudhouse-studio',
    name: 'Loudhouse Studio',
    type: 'website',
    business: 'agency',
    kind: 'Creative agency',
    look: 'Kinetic and loud',
    style: 'motion',
    tags: ['Kinetic type', 'Custom cursor', 'Case studies'],
    line: 'A studio site where the letters move towards your cursor.',
    text: 'Giant letters that stretch towards the pointer, marquees that follow your scroll and a cursor that turns into “View” over the work. Visitors filter the projects, open full case studies and send a brief.',
    features: ['Headline letters that stretch towards the pointer', 'Custom cursor that grows over the work', 'Project filter with full-screen case studies', 'Scroll-lit manifesto and a sideways services section', 'Brief form with budget chips'],
    sections: ['Kinetic hero', 'Selected work', 'Manifesto', 'What we make', 'Services and prices', 'Process', 'Brief form'],
    palette: [['#f1eee6', 'Paper'], ['#0d0d0d', 'Ink'], ['#c6ff1a', 'Volt'], ['#57544c', 'Graphite']],
    fonts: [['Anybody', 'Moving headings'], ['Instrument Sans', 'Text'], ['Space Mono', 'Labels']],
    tone: '#c6ff1a',
    ink: '#0d0d0d',
  },
  {
    slug: 'souq-fresh',
    name: 'Souq Fresh',
    type: 'shop',
    business: 'retail',
    kind: 'Grocery store',
    look: 'Fresh and friendly',
    style: 'fresh',
    tags: ['Online shop', 'Delivery slots', 'Recipes'],
    line: 'A grocery shop that delivers in 30 minutes.',
    text: 'Tap floating fruit to shop the bag or browse 38 products with photos. Shoppers choose their Muscat delivery area and time, add recipe ingredients in one tap and track the order to their door.',
    features: ['Delivery area picker that updates time and fee', 'Quantity steppers and fly-to-basket on every product', 'Recipes that add all their ingredients in one tap', 'Weekly basket builder with a saving', 'Four-step checkout and an animated order tracker'],
    sections: ['Hero with delivery area', 'Aisles', 'Deals of the day', 'Shop', 'Weekly basket', 'Recipes', 'How it works'],
    palette: [['#ffffff', 'Crisp white'], ['#1e7f45', 'Leaf green'], ['#ffc23d', 'Mango'], ['#e6452e', 'Tomato']],
    fonts: [['Bricolage Grotesque', 'Headings'], ['Figtree', 'Text'], ['Baloo Bhaijaan 2', 'Arabic labels']],
    tone: '#e3f3e6',
    ink: '#1e7f45',
  },
  {
    slug: 'jelly-jump',
    name: 'Jelly Jump',
    type: 'website',
    business: 'leisure',
    kind: 'Family attraction',
    look: 'Playful and fun',
    style: 'playful',
    tags: ['Mini-game', 'Party builder', 'Tickets'],
    line: 'A family fun site with a game that wins a discount.',
    text: 'Bouncy jelly characters that giggle when tapped, and a 20-second catch game whose prize code works at checkout. Families plan a birthday party with a live price and book tickets for a time slot.',
    features: ['Characters that react when tapped', 'Built-in game with a discount code prize', 'Birthday party builder with a live OMR total', 'Ticket booking by day and time slot', 'Play zones filtered by age'],
    sections: ['Bouncy hero', 'Play zones', 'Bounce Catch game', 'Party builder', 'Tickets', 'For parents', 'Questions and visit'],
    palette: [['#ff5fa2', 'Bubblegum'], ['#6a2cd8', 'Grape'], ['#ffd23f', 'Lemon'], ['#33d6a6', 'Mint']],
    fonts: [['Fredoka', 'Headings and buttons'], ['Nunito', 'Text']],
    tone: '#ffd23f',
    ink: '#2b1650',
  },
  {
    "slug": "offset-press",
    "name": "Offset Press",
    "type": "app",
    "business": "design",
    "kind": "Poster studio",
    "look": "Two-ink print workshop",
    "style": "brutalist",
    "tags": [
      "Generative art",
      "Ink mixing",
      "PNG export"
    ],
    "line": "Pull a two-colour optical print of your own.",
    "text": "Choose a pair of inks, change the spacing of the optical waves and pull a poster-sized PNG from the press.",
    "features": [
      "Three two-colour ink pairs",
      "Continuously adjustable wave spacing",
      "Full-resolution PNG artwork",
      "Illustrated proof archive with loadable ink recipes"
    ],
    "sections": [
      "Print bench",
      "Print archive",
      "Press notes"
    ],
    "palette": [
      [
        "#f5ecd4",
        "Newsprint"
      ],
      [
        "#21221e",
        "Carbon"
      ],
      [
        "#f45336",
        "Vermilion"
      ],
      [
        "#3143a8",
        "Cobalt"
      ]
    ],
    "fonts": [
      [
        "Geist",
        "Studio interface"
      ],
      [
        "Monospace",
        "Print marks"
      ]
    ],
    "tone": "#f5ecd4",
    "ink": "#21221e"
  },
  {
    slug: 'falaj-pay',
    name: 'Falaj Pay',
    type: 'app',
    business: 'finance',
    kind: 'Finance app',
    look: 'Glass and fluid',
    style: 'glass',
    tags: ['App', '3D card', 'Charts'],
    line: 'A money app made of frosted glass.',
    text: 'Frosted glass panels over a slow aurora. People check their balance, tilt their virtual card, slide to send money, fill savings goals and read their spending charts. A phone app on small screens, a dashboard on large ones.',
    features: ['Virtual card that tilts in 3D, freezes and changes colour', 'Slide-to-send payments that update the balance', 'Savings goals with progress rings', 'Spending charts, a category donut and budget alerts', 'Bill splitter'],
    sections: ['Home', 'Cards', 'Send', 'Goals', 'Insights'],
    palette: [['#5b3fd6', 'Violet'], ['#0d9488', 'Lagoon teal'], ['#fb9a6b', 'Aurora peach'], ['#15193a', 'Midnight ink']],
    fonts: [['Urbanist', 'Headings and numbers'], ['Figtree', 'App text']],
    tone: '#dcd6ff',
    ink: '#5b3fd6',
  },
  {
    slug: 'wadi-trails',
    name: 'Wadi Trails',
    type: 'website',
    business: 'travel',
    kind: 'Tour company',
    look: 'Adventurous and immersive',
    style: '3d',
    tags: ['3D landscape', 'Route map', 'Trip builder'],
    line: 'A tour site that flies you through a 3D wadi.',
    text: 'A live 3D canyon with palms and turquoise pools opens the page. Travellers filter the tours, watch each route draw itself on the map, read the day-by-day plan and price their trip in rials.',
    features: ['Live 3D wadi landscape that follows the pointer', 'Tour filters by landscape, effort and length', 'Route map that draws each trip with its stops', 'Day-by-day itineraries', 'Trip builder with a live OMR price and group saving'],
    sections: ['3D hero', 'Tours', 'Route map', 'Itinerary', 'Trip builder', 'Safety and packing', 'Reviews'],
    palette: [['#1c140e', 'Basalt'], ['#f2e5cf', 'Dune sand'], ['#e07a3c', 'Ochre'], ['#3fcfc1', 'Wadi turquoise']],
    fonts: [['Big Shoulders Display', 'Headings'], ['Instrument Serif', 'Accent words'], ['Hanken Grotesk', 'Text']],
    tone: '#3a2216',
    ink: '#e07a3c',
  },
  {
    slug: 'oud-amber',
    name: 'Oud & Amber',
    type: 'shop',
    business: 'retail',
    kind: 'Perfume shop',
    look: 'Luxury and sensual',
    style: 'luxury',
    tags: ['Online shop', 'Real-time 3D', 'Scent finder'],
    line: 'A perfume house with a 3D bottle you can turn.',
    text: 'Candle-lit oxblood and gold, drifting smoke and a glass bottle in real-time 3D. Shoppers find their scent with a short quiz, engrave a gift with a live label preview and check out in four steps.',
    features: ['3D glass bottle you can turn, refilled when you pick a scent', 'Scent finder quiz that adds its matches to the bag', 'Shop with scent families, sizes and a scent pyramid', 'Engraving and gift wrap with a live preview', 'Bag with promo codes and a four-step checkout'],
    sections: ['3D hero', 'Collections', 'Shop', 'Scent finder', 'Gift studio', 'Craft', 'Boutique'],
    palette: [['#260910', 'Oxblood'], ['#6a1a2c', 'Wine'], ['#f0a64a', 'Amber light'], ['#d9b36c', 'Gold leaf']],
    fonts: [['DM Serif Display', 'Headings'], ['Jost', 'Text'], ['Marcellus', 'Engraved labels']],
    tone: '#3a1018',
    ink: '#d9b36c',
  },
  {
    slug: 'circuit-lab',
    name: 'Circuit Lab',
    type: 'shop',
    business: 'retail',
    kind: 'Electronics store',
    look: 'Brutalist and techy',
    style: 'brutalist',
    tags: ['Online shop', 'Compare', 'Setup builder'],
    line: 'A loud electronics shop that reads like a spec sheet.',
    text: 'Thick borders, hard shadows and every device drawn in code. Shoppers filter by real specs, compare three products side by side, build a desk setup for a bundle price and check out.',
    features: ['Product drop with a live countdown and stock bar', 'Filters by brand, price and specs, with search as you type', 'Compare up to three products, differences highlighted', 'Desk setup builder with bundle discounts', 'Product options, delivery dates and warranty add-ons'],
    sections: ['Drop hero', 'Categories', 'Catalog', 'Desk builder', 'The lab', 'Visit'],
    palette: [['#efede6', 'Paper'], ['#0e0e10', 'Ink'], ['#ff5b14', 'Signal orange'], ['#2433ff', 'Electric blue']],
    fonts: [['Archivo', 'Headings'], ['IBM Plex Mono', 'Specs and prices']],
    tone: '#ff5b14',
    ink: '#0e0e10',
  },
  {
    slug: 'karak-club',
    name: 'Karak Club',
    type: 'website',
    business: 'food',
    kind: 'Café',
    look: 'Retro and fun',
    style: 'retro',
    tags: ['Drink builder', 'Order ahead', 'Stamp card'],
    line: 'A retro café where you mix your own karak.',
    text: 'Explore four signature flavours, browse the photo menu and watch your own karak pour as you customise it. Collect stamps, spin for a deal and choose a Muscat branch for pickup.',
    features: ['Interactive karak flavour selector', 'Build-your-karak mixer with a live price', 'Order ahead for pickup with branch hours in Muscat time', 'Stamp card and a deal wheel', 'Events with seat saving'],
    sections: ['Hero', 'Menu', 'Build your karak', 'The club', 'Order ahead', 'Events', 'Branches'],
    palette: [['#351707', 'Brew brown'], ['#f7931e', 'Saffron'], ['#8db64a', 'Cardamom'], ['#fff4de', 'Cream']],
    fonts: [['Shrikhand', 'Headings'], ['DM Sans', 'Text'], ['Silkscreen', 'Retro labels']],
    tone: '#f7931e',
    ink: '#351707',
  },
  {
    "slug": "meridian-house",
    "name": "Meridian House",
    "type": "website",
    "business": "retail",
    "kind": "Clock atelier",
    "look": "Horological editorial",
    "style": "luxury",
    "tags": [
      "World time",
      "Dial collection",
      "Live movement"
    ],
    "line": "Explore three working dials, each keeping time in a different city.",
    "text": "Travel between Muscat, Kyoto and Zürich through a collection of analog clocks. Each dial has its own finish, engraving and local time.",
    "features": [
      "Three custom instrument faces",
      "City-local date and digital time",
      "Keyboard-accessible collection selector",
      "Illustrated dial catalogue with movement notes"
    ],
    "sections": [
      "The atelier",
      "Dial collection",
      "Movement notes"
    ],
    "palette": [
      [
        "#29281f",
        "Olive black"
      ],
      [
        "#e4cfa1",
        "Champagne"
      ],
      [
        "#8c542f",
        "Bronze"
      ],
      [
        "#ede6d6",
        "Ivory"
      ]
    ],
    "fonts": [
      [
        "Georgia",
        "Collection titles"
      ],
      [
        "Geist",
        "Navigation"
      ]
    ],
    "tone": "#29281f",
    "ink": "#e4cfa1"
  },
  {
    slug: 'atelier-noon',
    name: 'Atelier Noon',
    type: 'website',
    business: 'retail',
    kind: 'Fashion boutique',
    look: 'Editorial and minimal',
    style: 'editorial',
    tags: ['Lookbook', 'Shop and bag', 'Appointments'],
    line: 'A boutique that reads like a fashion magazine.',
    text: 'Fine serif type, drawn garments and lots of quiet space. The lookbook moves sideways as you scroll, the shop has quick view and a bag, and clients can book a private styling appointment.',
    features: ['Lookbook that scrolls sideways', 'Shop with filters, sorting and colour swatches', 'Quick view with sizes and sold-out sizes', 'Bag with OMR totals and a free-delivery bar', 'Private styling booking'],
    sections: ['Editorial hero', 'Lookbook', 'Shop', 'The atelier', 'Private styling', 'Newsletter'],
    palette: [['#f4efe6', 'Ivory'], ['#161412', 'Ink'], ['#8b4a3a', 'Clay'], ['#e8dfd0', 'Sand']],
    fonts: [['Bodoni Moda', 'Headings'], ['Hanken Grotesk', 'Text']],
    tone: '#e8dfd0',
    ink: '#8b4a3a',
  },
  {
    slug: 'tally-desk',
    name: 'Tally Desk',
    type: 'website',
    business: 'software',
    kind: 'Software company',
    look: 'Clean Swiss minimal',
    style: 'minimal',
    tags: ['Product demo', 'Pricing', 'Arabic switch'],
    line: 'A software site with the product working in the hero.',
    text: 'A strict grid, lots of white and one red accent. Visitors build a real invoice in the hero, switch the top of the page to Arabic, find their plan with a slider and work out the time they would save.',
    features: ['Invoice builder in the hero with VAT and Draft, Sent and Paid', 'Arabic and English switch with right-to-left layout', 'Pricing finder slider and comparison table', 'Time-saved calculator', 'Free trial and book-a-demo forms'],
    sections: ['Hero with live product', 'Features', 'Time saved', 'Pricing', 'Integrations', 'What’s new', 'Questions', 'Get started'],
    palette: [['#ffffff', 'Paper white'], ['#111113', 'Ink'], ['#d9230f', 'Signal red'], ['#f4f4f1', 'Fog']],
    fonts: [['Geist', 'Headings and text'], ['Geist Mono', 'Labels and figures'], ['IBM Plex Sans Arabic', 'Arabic']],
    tone: '#f4f4f1',
    ink: '#d9230f',
  },
  {
    slug: 'pulse-yard',
    name: 'Pulse Yard',
    type: 'website',
    business: 'fitness',
    kind: 'Gym',
    look: 'Neon and energetic',
    style: 'neon',
    tags: ['Live timetable', 'Goal quiz', 'Free trial'],
    line: 'A gym site with a heartbeat and a class starting soon.',
    text: 'Glowing neon on black, a live heartbeat and countdowns to the next classes in Muscat time. Members filter the week’s timetable, reserve a spot, take a goal quiz and claim a free trial day.',
    features: ['Classes starting soon with live countdowns', 'Weekly timetable with filters and reservations', 'Three-question quiz that suggests a plan', 'Monthly and yearly prices with a compare table', 'Free trial day booking'],
    sections: ['Neon hero', 'Timetable', 'Find your plan', 'Membership', 'Coaches', 'How busy it is', 'Free trial', 'Visit'],
    palette: [['#07080a', 'Night floor'], ['#c6ff1a', 'Acid lime'], ['#ff2e88', 'Hot magenta'], ['#22e3ff', 'Volt cyan']],
    fonts: [['Big Shoulders Display', 'Headings'], ['Barlow', 'Text'], ['JetBrains Mono', 'Times and labels']],
    tone: '#1a1f0a',
    ink: '#c6ff1a',
  },
  {
    slug: 'nightletters', name: 'Night Letters', type: 'app', business: 'leisure',
    kind: 'City postcard studio', look: 'Waterfront at dusk', style: '3d',
    tags: ['City flight', 'Window lettering', 'Postcards'],
    line: 'Spell out a message in the windows along the waterfront.',
    text: 'Fly over the last train into town and light up a building with your own words. Pick a colour, set off fireworks and save the view as a postcard.',
    features: ['Guided flight with drag controls', 'Up to twelve characters in lights', 'Three window colours and fireworks', 'PNG download and a shareable link'],
    sections: ['Harbour', 'Last train', 'Rooftops', 'Letter', 'Postcard'],
    palette: [['#080d29','Midnight'],['#de7581','Sunset'],['#ffdbac','Moonlight']],
    fonts: [['Georgia','Titles'],['Geist','Interface']],
    tone: '#19152c', ink: '#ffdbac',
  },
  {
    slug: 'ember-saffron',
    name: 'Ember & Saffron',
    type: 'website',
    business: 'food',
    kind: 'Restaurant',
    look: 'Bold and warm',
    style: 'bold',
    tags: ['Menu filters', 'WhatsApp booking'],
    line: 'A charcoal grill with a menu that does the selling.',
    text: 'Big, hungry type, drawn dishes and a menu you can filter. Guests pick a date, time and party size, and the booking lands in WhatsApp ready to send.',
    features: ['Menu tabs with vegetarian and spicy filters', 'Open now status in Muscat time', 'Table booking that ends in WhatsApp', 'Opening hours with today highlighted', 'Moving dish ticker'],
    sections: ['Hero with tonight’s hours', 'Signature dishes', 'Full menu', 'Story and the room', 'Booking', 'Hours and map'],
    palette: [['#1b1512', 'Charcoal'], ['#f6ead7', 'Cream'], ['#f2a516', 'Saffron'], ['#d9431e', 'Ember']],
    fonts: [['Fraunces', 'Headings'], ['Manrope', 'Text']],
    tone: '#f2a516',
    ink: '#1b1512',
  },
  {
    "slug": "tideline-radio",
    "name": "Tideline Radio",
    "type": "app",
    "business": "leisure",
    "kind": "Ambient sound mixer",
    "look": "Coastal field instrument",
    "style": "organic",
    "tags": [
      "Web Audio",
      "Three stations",
      "Live mixing"
    ],
    "line": "Build a coastal soundscape from surf, wind and a distant buoy.",
    "text": "Choose a listening station, balance three synthesized layers and watch a contour drawing change with the mix. Audio starts when you press Listen.",
    "features": [
      "Three coastal presets",
      "Independent surf, wind and buoy levels",
      "User-controlled audio playback",
      "Station field notes with one-click tuning"
    ],
    "sections": [
      "Listening station",
      "Mixing desk",
      "Station guide",
      "Inside the mix"
    ],
    "palette": [
      [
        "#0b3439",
        "Deep teal"
      ],
      [
        "#bdf4d5",
        "Sea glass"
      ],
      [
        "#f2ad75",
        "Buoy orange"
      ],
      [
        "#174c55",
        "Open water"
      ]
    ],
    "fonts": [
      [
        "Geist",
        "Station titles"
      ],
      [
        "Monospace",
        "Instrument labels"
      ]
    ],
    "tone": "#0b3439",
    "ink": "#bdf4d5"
  },
  {
    slug: 'calma-dental',
    name: 'Calma Dental',
    type: 'website',
    business: 'health',
    kind: 'Dental clinic',
    look: 'Clean and calm',
    style: 'calm',
    tags: ['Online booking', 'Price list'],
    line: 'A clinic site that puts nervous patients at ease.',
    text: 'Soft colours, plenty of space and prices shown up front. Patients book in three short steps and see the next free slot before they scroll.',
    features: ['Three-step booking with taken slots greyed out', 'Next free slot in the hero', 'Treatments with “from” prices', 'Team cards with languages spoken', 'Questions that open and close'],
    sections: ['Hero with next free slot', 'Treatments and prices', 'Why choose us', 'The team', 'Booking', 'Questions', 'Visit'],
    palette: [['#f4faf8', 'Mist'], ['#e3f3ee', 'Mint'], ['#0f5c5a', 'Deep teal'], ['#ff8a6b', 'Coral']],
    fonts: [['Plus Jakarta Sans', 'Headings and text']],
    tone: '#cdeae1',
    ink: '#0f5c5a',
  },
  {
    slug: 'sablon-residences',
    name: 'Sablon Residences',
    type: 'website',
    business: 'property',
    kind: 'Real estate',
    look: 'Dark and luxurious',
    style: 'dark',
    tags: ['Floor plans', 'Unit filters'],
    line: 'A launch site for homes that sell on the view.',
    text: 'Night colours, gold details and slow, quiet motion. Buyers filter the residences, explore each floor plan room by room, and request a private viewing.',
    features: ['Residences filtered by bedrooms and view', 'Floor plans you explore room by room', 'Payment plan by construction milestone', 'Private viewing form linked to each home', 'Drawn sunset skyline'],
    sections: ['Hero at sunset', 'The idea', 'Residences', 'Floor plans', 'Amenities', 'Payment plan', 'Location', 'Private viewing'],
    palette: [['#0c0b0a', 'Night'], ['#1c1915', 'Stone'], ['#c9a96e', 'Champagne'], ['#ece5d8', 'Ivory']],
    fonts: [['Cormorant', 'Headings'], ['Manrope', 'Text']],
    tone: '#2a2420',
    ink: '#c9a96e',
  },
];

const types: [Template['type'], string][] = [['website', 'Websites'], ['shop', 'Online shops'], ['app', 'Apps']];
const businesses: [Template['business'], string][] = [['food', 'Food and cafés'], ['health', 'Clinics'], ['property', 'Real estate'], ['retail', 'Shops and brands'], ['agency', 'Agencies'], ['leisure', 'Family fun'], ['fitness', 'Fitness'], ['travel', 'Travel'], ['finance', 'Finance'], ['software', 'Software'], ['hospitality', 'Hotels and resorts'], ['automotive', 'Cars'], ['education', 'Education'], ['events', 'Events'], ['beauty', 'Beauty and salons'], ['design', 'Architecture and design'], ['culture', 'Museums and heritage']];
const styles: [Template['style'], string][] = [['3d', '3D'], ['cinematic', 'Cinematic'], ['psychedelic', 'Psychedelic'], ['motion', 'Motion'], ['gamified', 'Gamified'], ['clay', 'Soft 3D clay'], ['organic', 'Hand-made'], ['monochrome', 'Monochrome'], ['playful', 'Playful'], ['glass', 'Glass'], ['brutalist', 'Brutalist'], ['retro', 'Retro'], ['luxury', 'Luxury'], ['vibrant', 'Vibrant'], ['fresh', 'Fresh'], ['minimal', 'Minimal'], ['bold', 'Bold'], ['calm', 'Calm'], ['editorial', 'Editorial'], ['dark', 'Dark'], ['neon', 'Neon']];

const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const arrow = '<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-right"/></svg>';
const out = '<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-out"/></svg>';

/* the Contact link that names the template, so every enquiry says which style was liked */
export function enquiryLink(template: Template) {
  const what = template.type === 'shop' ? 'an online shop' : template.type === 'app' ? 'an app' : 'a website';
  const brief = `I like the ${template.name} template (${template.look.toLowerCase()}) and would like ${what} in this style for my business.\n\nAbout my business: `;
  return `/contact/?service=${template.type === 'app' ? 'apps' : 'websites'}&from=/templates/${template.slug}/&brief=${encodeURIComponent(brief)}`;
}

const thumbnailSlug = (item: Template) => item.slug === 'lawha-builder' ? 'webenvo-casa' : item.slug;
const preview = (template: Template, sizes: string, lazy = true) => `<img src="/desk/img/device-tpl-${thumbnailSlug(template)}.webp" srcset="/desk/img/device-tpl-${thumbnailSlug(template)}-480.webp 480w, /desk/img/device-tpl-${thumbnailSlug(template)}.webp 880w" sizes="${sizes}" alt="" width="880" height="550"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">`;

function card(template: Template, index: number) {
  if (template.slug === 'lawha-builder') return `<article class="tp-card tp-card-pxv" data-type="app" data-business="software" data-style="minimal" style="--tone:#101533;--tink:#728aff">
    <a class="tp-card-img" href="/templates/lawha-builder/" tabindex="-1" aria-hidden="true">${preview(template, '400px', false)}</a>
    <div class="tp-card-txt"><small class="d-mono">App · Website builder · Free</small>
      <div class="tp-pxv-heading"><h3 class="tp-pxv-name"><img src="/templates/lawha-builder/icons/icon-64.png" alt="" width="32" height="32"><a href="/templates/lawha-builder/" translate="no">Webenvo</a></h3><a class="tp-more" href="/templates/lawha-builder/">Details</a></div>
      <p>${esc(template.line)}</p><span class="tp-tags"><i>Drag &amp; drop</i><i>Arabic</i><i>HTML export</i></span></div>
    <div class="tp-card-foot tp-pxv-foot"><a class="d-btn d-btn-sm" style="background:#404dec;color:white" href="/templates/lawha-builder/demo/">Open Webenvo ${out}</a></div></article>`;
  return `<article class="tp-card" data-type="${template.type}" data-business="${template.business}" data-style="${template.style}" style="--tone:${template.tone};--tink:${template.ink}">`
    + `<a class="tp-card-img" href="/templates/${template.slug}/" tabindex="-1" aria-hidden="true">${preview(template, '(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 400px', index > 1)}</a>`
    + `<div class="tp-card-txt"><small class="d-mono">${template.type === 'website' ? '' : `${types.find(([key]) => key === template.type)?.[1].replace(/s$/, '')} · `}${esc(template.kind)} · ${esc(template.look)}</small><h3><a href="/templates/${template.slug}/">${esc(template.name)}</a></h3><p>${esc(template.line)}</p>`
    + `<span class="tp-swatches" aria-hidden="true">${template.palette.map(([hex]) => `<i style="background:${hex}"></i>`).join('')}</span>`
    + `<span class="tp-tags">${template.tags.map((tag) => `<i>${esc(tag)}</i>`).join('')}</span></div>`
    + `<div class="tp-card-foot"><a class="d-btn d-btn-line d-btn-sm" href="/templates/${template.slug}/demo/">Open demo ${out}</a><a class="tp-more" href="/templates/${template.slug}/">Details ${arrow}</a></div></article>`;
}

/* Pixenvo is a real app of mine, not a showroom demo, so it sits first in the gallery as its own
   card: it opens Pixenvo itself (served from /pixenvo/) and has no detail page. It is not in `templates`, so counts stay
   the same, but it carries type, business and style so the filters treat it like the others. */
const pixenvoUrl = '/pixenvo/';
const pixenvo = {
  line: 'A pro photo editor that opens in your browser: layers, brushes, adjustments and AI tools, with nothing to download.',
  text: 'A layer-based photo editor that feels like the desktop apps designers know, with layers, brushes, adjustments and AI tools. It opens straight in the browser, installs as an app in Chrome and Edge, and your photos never leave your computer.',
  tags: ['Free', 'Layers', 'AI tools', 'Installs as an app'],
  features: ['Layers with blend modes, opacity, masks and groups', 'Brushes, eraser, clone stamp and healing tools', 'Selections: marquee, lasso, magic wand and select subject', 'Editable adjustment layers: brightness, levels, curves, exposure, vibrance, hue and saturation', 'Text, shapes and paths', 'AI on your own computer: remove backgrounds, upscale 2x or 4x, find faces and depth', 'Opens JPEG, PNG, WebP, TIFF, PSD and camera RAW', 'Full history with snapshots, and a command palette (Ctrl+K)', 'Installs as an app in Chrome and Edge; photos never leave your computer'],
  sections: ['Tools', 'Layers', 'Adjustments', 'History', 'AI tools'],
  palette: [['#1e1e1e', 'Canvas'], ['#2b2b2b', 'Panels'], ['#1aa6a6', 'Pixenvo teal'], ['#3b82f6', 'Action blue']] as [string, string][],
  fonts: [['Inter', 'The interface']] as [string, string][],
};
const installIcon = '<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* the gallery card, the same shape as every other card: picture, line, swatches, tags, two links */
function cinenvoDetail() {
 return `<div class="cv">
 <section class="cv-hero"><div class="cv-in">
 <div class="cv-intro"><div class="cv-brand"><img src="/studio/icons/icon-64.png" width="34" height="34" alt=""> Video editor for the web</div>
 <h1 translate="no">Cinenvo</h1>
 <p>Cut clips, animate titles and mix sound on a multitrack timeline in your browser.</p>
 <div class="cv-actions"><a href="/studio/">Open editor</a><a href="/studio/?install=1"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M4 15V20H20V15M12 3V15M7 10L12 15L17 10"/></svg>Install app</a></div>
 <div class="cv-by">Free to use · By <a href="https://hisanali.com/">Hisan Ali</a></div></div>
 <div class="cv-stage">
 <div class="cv-between cv-switch"><select aria-label="Featured project"><option value="after">After Hours</option>
<option value="apex">Apex</option>
<option value="spin">Spin</option>
<option value="orbit">Ignition</option>
<option value="rush">Rush</option>
<option value="night">Last Train</option>
<option value="tidal">Tidal</option>
<option value="gravity">Gravity</option>
<option value="rim">Game On</option></select><div class="cv-tabs"><button data-kind="edit" aria-pressed="true"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3A9 9 0 1 1 3 12M12 7V12L16 14M4 5H8V9"/></svg>Time-lapse</button><button data-kind="film" aria-pressed="false"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 4H21V20H3ZM3 9H21M7 4L10 9M14 4L17 9"/></svg>Film</button></div></div>
 <div class="cv-screen"><video tabindex="0" role="button" aria-pressed="false" muted loop playsinline preload="none" poster="/templates/cinenvo/after-edit.jpg" aria-label="After Hours editing time-lapse"></video></div>
 <div class="cv-control"><button class="cv-audio" aria-label="Unmute" hidden><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15"/></svg></button><button class="cv-expand" aria-label="Enlarge player"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9V4H9M15 4H20V9M4 15V20H9M15 20H20V15"/></svg></button></div>
 </div></div></section>
 <div class="cv-in cv-body">
 <div class="cv-between cv-heading"><h2>Made in Cinenvo</h2></div>
 <div class="cv-pair" role="region" aria-label="Short films">
 <article>
 <button class="cv-cover" data-project="after" data-view="film" aria-label="Play After Hours"><img src="/templates/cinenvo/after.jpg" alt="" width="1920" height="1080" loading="lazy"><span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4L20 12L7 20Z"/></svg></span><time>0:23</time></button>
 <div class="cv-between"><h3>After Hours</h3><small>Nightlife • 30 shots</small></div><template><p>A last train, a rainy street and a dance floor. Follow the sound from the subway to the first downbeat.</p><div class="cv-credit">Music &nbsp; <a href="https://pixabay.com/music/synth-pop-dance-the-night-away-synth-pop-dance-song-male-vocal-511245/" target="_blank" rel="noopener">Dance the Night Away by Kaazoom</a></div></template></article>
<article>
 <button class="cv-cover" data-project="apex" data-view="film" aria-label="Play Apex"><img src="/templates/cinenvo/apex.jpg" alt="" width="1920" height="1080" loading="lazy"><span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4L20 12L7 20Z"/></svg></span><time>0:27</time></button>
 <div class="cv-between"><h3>Apex</h3><small>Drifting • 22 shots</small></div><template><p>A cloud of tire smoke catches the echo of the vocal. The drums kick in and the camera drops behind the car.</p><div class="cv-credit">Music &nbsp; <a href="https://pixabay.com/music/hard-rock-mustang-fever-482805/" target="_blank" rel="noopener">Mustang Fever by LokenWarrior</a></div></template></article>
<article>
 <button class="cv-cover" data-project="spin" data-view="film" aria-label="Play Spin"><img src="/templates/cinenvo/spin.jpg" alt="" width="1920" height="1080" loading="lazy"><span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4L20 12L7 20Z"/></svg></span><time>0:23</time></button>
 <div class="cv-between"><h3>Spin</h3><small>Dance • 22 shots</small></div><template><p>A finger turns the dial. The room goes quiet for one line, then the view opens onto the festival. Listen for the scratch just before the drop.</p><div class="cv-credit">Music &nbsp; <a href="https://pixabay.com/music/dance-trance-euphoria-537480/" target="_blank" rel="noopener">Trance Euphoria by Alex Morgan</a></div></template></article>
<article>
 <button class="cv-cover" data-project="orbit" data-view="film" aria-label="Play Ignition"><img src="/templates/cinenvo/orbit.jpg" alt="" width="1920" height="1080" loading="lazy"><span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4L20 12L7 20Z"/></svg></span><time>0:21</time></button>
 <div class="cv-between"><h3>Ignition</h3><small>Artemis I • 27 shots</small></div><template><p>Three beats to liftoff. Follow Artemis I from the engine bells to the edge of the night sky. Footage courtesy of NASA / Kennedy Space Center.</p><div class="cv-credit">Music &nbsp; <a href="https://pixabay.com/music/rap-mind-on-fire-fast-motivational-rap-lyrical-hip-hop-beat-504011/" target="_blank" rel="noopener">Mind on Fire by Rahul Sapkal</a></div></template></article>
<article>
 <button class="cv-cover" data-project="rush" data-view="film" aria-label="Play Rush"><img src="/templates/cinenvo/rush.jpg" alt="" width="1920" height="1080" loading="lazy"><span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4L20 12L7 20Z"/></svg></span><time>0:17</time></button>
 <div class="cv-between"><h3>Rush</h3><small>Boxing • 26 shots</small></div><template><p>A jump rope sets the tempo. Watch the cuts accelerate from a full beat to half a beat as the punches land.</p><div class="cv-credit">Music &nbsp; <a href="https://pixabay.com/music/electronic-sport-sport-music-650949/" target="_blank" rel="noopener">Sport by IEPMusic</a></div></template></article>
<article>
 <button class="cv-cover" data-project="night" data-view="film" aria-label="Play Last Train"><img src="/templates/cinenvo/night.jpg" alt="" width="1920" height="1080" loading="lazy"><span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4L20 12L7 20Z"/></svg></span><time>0:22</time></button>
 <div class="cv-between"><h3>Last Train</h3><small>Night • 14 shots</small></div><template><p>Neon reflections slide across a train window. The sound of passing rails carries us from a quiet carriage into the rain.</p><div class="cv-credit">Music &nbsp; <a href="https://pixabay.com/music/rock-indie-rock-dreamy-537459/" target="_blank" rel="noopener">Indie Rock Dreamy by Alex Morgan</a></div></template></article>
<article>
 <button class="cv-cover" data-project="tidal" data-view="film" aria-label="Play Tidal"><img src="/templates/cinenvo/tidal.jpg" alt="" width="1920" height="1080" loading="lazy"><span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4L20 12L7 20Z"/></svg></span><time>0:20</time></button>
 <div class="cv-between"><h3>Tidal</h3><small>Surf • 12 shots</small></div><template><p>Drop beneath the reef, rise with the swell and follow the last turn into golden light. Watch how the grade changes above and below the water.</p><div class="cv-credit">Music &nbsp; <a href="https://pixabay.com/music/ambient-minimal-cinematic-650239/" target="_blank" rel="noopener">Minimal Cinematic by sub_clair</a></div></template></article>
<article>
 <button class="cv-cover" data-project="gravity" data-view="film" aria-label="Play Gravity"><img src="/templates/cinenvo/gravity.jpg" alt="" width="1920" height="1080" loading="lazy"><span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4L20 12L7 20Z"/></svg></span><time>0:17</time></button>
 <div class="cv-between"><h3>Gravity</h3><small>Downhill MTB • 18 shots</small></div><template><p>Follow the rear wheel through the trees. The pace drops midair, then picks up on the landing.</p><div class="cv-credit">Music &nbsp; <a href="https://pixabay.com/music/search/318312/" target="_blank" rel="noopener">Feelin’ Alright by Dimmysad</a></div></template></article>
<article>
 <button class="cv-cover" data-project="rim" data-view="film" aria-label="Play Game On"><img src="/templates/cinenvo/rim.jpg" alt="" width="1920" height="1080" loading="lazy"><span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4L20 12L7 20Z"/></svg></span><time>0:23</time></button>
 <div class="cv-between"><h3>Game On</h3><small>Basketball • 19 shots</small></div><template><p>The dribble follows the backbeat. When the band drops out, the camera slips under the hoop for the dunk.</p><div class="cv-credit">Music &nbsp; <a href="https://pixabay.com/music/indie-pop-playing-for-keeps-512413/" target="_blank" rel="noopener">Playing for Keeps by Alana Jordan</a></div></template></article>
 </div>
 <section class="cv-tour"><div><h2>Inside the edit</h2><p>Choose a moment in the Rush time-lapse.</p>
 <div class="cv-chapters"><button data-stage="cut">Sequence<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M3 2 14 8 3 14Z"/></svg></button><button data-stage="grade">Color grading<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M3 2 14 8 3 14Z"/></svg></button><button data-stage="type">Motion titles<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M3 2 14 8 3 14Z"/></svg></button><button data-stage="mix">Sound mix<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M3 2 14 8 3 14Z"/></svg></button></div></div>
 <button class="cv-cover" data-project="rush" data-view="edit" aria-label="Play the full Rush editing session at accelerated speed"><img width="1440" height="900" loading="lazy" alt="Cinenvo showing the program monitor, color wheels, scopes and video timeline" src="/templates/cinenvo/rush-edit.jpg"><span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4L20 12L7 20Z"/></svg></span></button></section>
 <div class="cv-end"><p>Footage from Magnific and NASA / Kennedy Space Center. All nine silent time-lapses show automated editing sessions recorded in the Mac desktop app.</p><a href="/studio/">Open editor</a></div></div>
 <dialog aria-label="Project player"><div class="cv-between"><strong></strong><div class="cv-tabs"><button data-kind="edit" aria-pressed="true"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3A9 9 0 1 1 3 12M12 7V12L16 14M4 5H8V9"/></svg>Time-lapse</button><button data-kind="film" aria-pressed="false"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 4H21V20H3ZM3 9H21M7 4L10 9M14 4L17 9"/></svg>Film</button></div><button class="cv-close" aria-label="Close"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 4 16 16M4 16 16 4"/></svg></button></div><video controls playsinline></video><div class="cv-notes"><div></div><div class="cv-arrows"><button aria-label="Previous film" data-dir="-1"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button><button aria-label="Next film" data-dir="1"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button></div></div></dialog></div>`;
}
const vectorPieces = [
  ['hajar', 'Hajar', 'Travel poster', 'Six mountain ridges and a single winding road through the Hajar range.'],
  ['phase', 'Phase', 'Music festival identity', 'A looping ribbon formed from 164 rotated ellipses.'],
  ['solea', 'Solea', 'Packaging illustration', 'Three blood oranges, hand-shaped leaves and a field of individual pulp marks.'],
  ['orbital', 'Orbital', 'Geometric drawing', 'Forty overlapping ellipses form the petals of a celestial chart.'],
  ['neon', 'Midnight', 'Film poster', 'A stepped skyline frames a cinema entrance under a striped sun.'],
  ['nocturne', 'Nocturne', 'Natural history illustration', 'Fine veins and concentric eyespots take shape on a pair of mirrored wings.'],
];
function vectenvoDetail() {
  const icon = (d:string) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const play = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3L21 12 6 21Z"/></svg>';
  const times = ['0:16','0:14','0:15','0:14','0:16','0:15'];
  return `<div class="ve">
    <section class="ve-hero"><div class="ve-wrap">
     <div class="ve-intro">
      <div class="ve-brand"><img width="40" height="40" src="/vectenvo/icon.png" alt="">Vector design · macOS &amp; web</div>
      <h1 translate="no">Vectenvo</h1>
      <p>Watch posters and illustrations take shape in Vectenvo for Mac, one layer at a time.</p>
      <div class="ve-actions"><a href="/vectenvo/">Open web editor ${icon('M5 19 19 5M6 5h13v13')}</a><a href="/vectenvo/index.html?install=1">${installIcon} Install web app</a></div>
      <div class="ve-credit">Free to use · By <a href="/">Hisan Ali</a></div>
     </div>
     <div class="ve-feature">
      <div class="ve-switch">
       <label><select aria-label="Featured project">${vectorPieces.map(([key,title])=>`<option value="${key}">${title}</option>`).join('')}</select>${icon('m6 9 6 6 6-6')}</label>
       <div class="ve-tabs"><button aria-pressed="true">${icon('M3 12a9 9 0 1 0 2-5M3 3v5h5M12 7v5l3 2')} Time-lapse</button><button aria-pressed="false">${icon('M3 4h18v16H3zM3 16l6-6 6 6 3-3 3 3M16 8h.1')} Artwork</button></div>
      </div>
      <div class="ve-screen">
       <video muted playsinline preload="metadata" poster="/templates/vectenvo/${vectorPieces[0][0]}.jpg" tabindex="0" role="button" aria-label="${vectorPieces[0][1]} creation time-lapse" src="/templates/vectenvo/${vectorPieces[0][0]}.mp4"></video>
       <img hidden src="/templates/vectenvo/${vectorPieces[0][0]}-print.jpg" alt="${vectorPieces[0][1]}">
       <button class="ve-expand" aria-label="Open large player">${icon('M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6')}</button>
      </div>
     </div>
    </div></section>
    <section class="ve-wrap ve-gallery">
     <div class="ve-head"><h2>Made in Vectenvo</h2><small>06 projects &nbsp; / &nbsp; 06 time-lapses</small></div>
     <div class="ve-grid">${vectorPieces.map(([key,title,kind,description],i)=>`<button data-piece="${key}" data-description="${description}" aria-label="Play ${title} time-lapse">
       <span class="ve-cover"><img src="/templates/vectenvo/${key}-print.jpg" width="900" height="1200" alt=""><i>${play}</i><time>${times[i]}</time></span>
       <strong>${title}</strong><span class="ve-kind">${kind}</span>
      </button>`).join('')}</div>
     <p class="ve-note">Recorded in Vectenvo for Mac. Automated edits assemble vector components, refine the layout and set the type.</p>
    </section>
    <section class="ve-band">
     <div class="ve-wrap ve-tour">
      <div class="ve-copy">
       <small>Inside Vectenvo for Mac</small>
       <h2>From stroke to poster</h2>
       <div class="ve-chapters" role="group" aria-label="Feature demonstrations">
        <button data-demo="bloom" aria-pressed="true">
         ${icon('M3 21l4-1L21 6l-3-3L4 17zM6 15l3 3')}
         <span><strong>Draw with a brush</strong><span>Follow a stem into a curve. Taper the leaves and build up petals with overlapping strokes.</span></span>
        </button>
        <button data-demo="layers" aria-pressed="false">
         ${icon('m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5')}
         <span><strong>Arrange layers</strong><span>Group related paths, move them together and keep the fine details separate from the background.</span></span>
        </button>
        <button data-demo="lettering" aria-pressed="false">
         ${icon('M4 8V4h16v4M12 4v16M8 20h8')}
         <span><strong>Set the type</strong><span>Balance a bold headline with small captions. Adjust the font, size and spacing while the text stays editable.</span></span>
        </button>
       </div>
      </div>
      <figure class="ve-demo">
       <video muted playsinline loop controls preload="none" poster="/templates/vectenvo/bloom.jpg" src="/templates/vectenvo/bloom.mp4" aria-label="Draw with a brush in Vectenvo for Mac"></video>
       <figcaption>Bloom · Tapered brush strokes</figcaption>
      </figure>
     </div>
    </section>
    <section class="ve-wrap ve-colors">
     <div class="ve-landscape"><img src="/templates/vectenvo/sunset.svg" width="816" height="660" alt="Detail of the Hajar mountain illustration at sunset" loading="lazy"></div>
     <div class="ve-copy">
      <small>Color study &nbsp; / &nbsp; Hajar</small>
      <h2>One drawing.<br>Three skies.</h2>
      <p>Switch palettes to see how color changes the depth of the mountains. In the web editor, choose an artwork swatch to replace that color across the whole illustration.</p>
      <div class="ve-palettes" role="group" aria-label="Hajar color palette">
       ${[['Sunset','#fe572a','#f29454','#713144','#171f37'],['Lagoon','#ffcf65','#46b4ac','#126578','#102a44'],['Dusk','#ffe4ba','#cf83b4','#613783','#1d194d']].map(([label,...colors],i)=>`<button data-palette="${label.toLowerCase()}" aria-pressed="${i===0}"><span>${colors.map(c=>`<i style="background:${c}"></i>`).join('')}</span>${label}</button>`).join('')}
      </div>
     </div>
    </section>
    <section class="ve-band">
     <div class="ve-wrap ve-start">
      <div class="ve-copy"><small>Vectenvo on the web</small><h2>Start with a blank artboard</h2>
      <p>Sketch freehand, combine shapes and add text. Save an SVG to keep the paths editable or export a PNG to share.</p>
      <a href="/vectenvo/?art=blank">Start drawing ${icon('M5 19 19 5M6 5h13v13')}</a></div>
      <img loading="lazy" src="/templates/vectenvo/web-editor.jpg" width="1350" height="880" alt="Vectenvo web editor with drawing tools and artwork colors">
     </div>
    </section>
    <dialog aria-label="Project screening">
     <div class="ve-top"><strong></strong><button aria-label="Close player">${icon('M5 5l14 14M19 5 5 19')}</button></div>
     <video playsinline controls></video><img hidden alt="">
     <div class="ve-bottom"><p></p><div><button aria-label="Previous project">${icon('M20 12H4m7-7-7 7 7 7')}</button><button aria-label="Next project">${icon('M4 12h16m-7-7 7 7-7 7')}</button></div></div>
    </dialog>
  </div>`;
}
function vectenvoCard() {
  return `<article class="tp-card tp-card-pxv" data-type="app" data-business="design" data-style="minimal" style="--tone:#311331;--tink:#ff7252">
    <a class="tp-card-img" href="/templates/vectenvo/" tabindex="-1" aria-hidden="true"><img src="/vectenvo/cover.jpg?v=hajar1" alt="" width="1200" height="750" decoding="async"></a>
    <div class="tp-card-txt"><small class="d-mono">App · Vector editor · Free</small>
    <div class="tp-pxv-heading"><h3 class="tp-pxv-name"><img src="/vectenvo/icon.png" width="32" height="32" alt=""><a href="/templates/vectenvo/" translate="no">Vectenvo</a></h3><a class="tp-more" href="/templates/vectenvo/">Details</a></div>
    <p>Draw, set type and recolor layered vector artwork. Export an editable SVG or a PNG.</p>
    <span class="tp-tags"><i>Drawing</i><i>Posters</i><i>SVG</i></span></div>
    <div class="tp-card-foot tp-pxv-foot"><a class="d-btn d-btn-line d-btn-sm" href="/vectenvo/">Open Vectenvo ${out}</a><a class="d-btn d-btn-sm tp-pxv-install" href="/vectenvo/index.html?install=1">${installIcon} Install app</a></div>
  </article>`;
}
function studioCard() {
  return `<article class="tp-card tp-card-pxv" data-type="app" data-business="design" data-style="minimal" style="--tone:#141a23;--tink:#419cff">
    <a class="tp-card-img" href="/templates/cinenvo/" tabindex="-1" aria-hidden="true"><img src="/desk/img/cinenvo-hero.png" alt="" width="960" height="600" decoding="async"></a>
    <div class="tp-card-txt"><small class="d-mono">App · Video editor · Free</small>
      <div class="tp-pxv-heading"><h3 class="tp-pxv-name"><img src="/studio/icons/icon-64.png" alt="" width="32" height="32"><a href="/templates/cinenvo/" translate="no">Cinenvo</a></h3><a class="tp-more" href="/templates/cinenvo/">Details</a></div>
      <p>Find the highlights, cut to the beat and fine-tune each shot on a multitrack timeline.</p>
      <span class="tp-tags"><i>Smart Reel</i><i>Color</i><i>Captions</i></span>
    </div>
    <div class="tp-card-foot tp-pxv-foot"><a class="d-btn d-btn-line d-btn-sm" href="/studio/">Open Cinenvo ${out}</a><a class="d-btn d-btn-sm tp-pxv-install" href="/studio/?install=1">${installIcon} Install app</a></div>
  </article>`;
}
function pixenvoCard() {
  return `<article class="tp-card tp-card-pxv" data-type="app" data-business="design" data-style="minimal" style="--tone:#0d1b21;--tink:#1aa6a6">`
    + `<a class="tp-card-img" href="/templates/pixenvo/" tabindex="-1" aria-hidden="true"><img src="/desk/img/pixenvo-hero.webp?v=teal1" srcset="/desk/img/pixenvo-hero-480.webp?v=teal1 480w, /desk/img/pixenvo-hero.webp?v=teal1 880w" sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 400px" alt="" width="880" height="550" decoding="async"></a>`
    + `<div class="tp-card-txt"><small class="d-mono">App · Photo editor · Free</small><div class="tp-pxv-heading"><h3 class="tp-pxv-name"><img src="/pixenvo/icons/icon-64.png?v=teal1" alt="" width="32" height="32" decoding="async"><a href="/templates/pixenvo/" translate="no">Pixenvo</a></h3><a class="tp-more" href="/templates/pixenvo/">Details ${arrow}</a></div><p>${esc(pixenvo.line)}</p>`
    + `<span class="tp-tags">${pixenvo.tags.slice(0, 3).map((tag) => `<i>${esc(tag)}</i>`).join('')}</span></div>`
    + `<div class="tp-card-foot tp-pxv-foot"><a class="d-btn d-btn-line d-btn-sm" href="${pixenvoUrl}">Open Pixenvo ${out}</a><a class="d-btn d-btn-sm tp-pxv-install" href="${pixenvoUrl}?install=1" data-pxv-install>${installIcon} Install app</a></div></article>`;
}
function pixenvoDetail() {
  return `<section class="pv">
<header class="pvHero">
<div class="photo"><img src="/desk/reels/iris.jpg" alt="Macro photograph of a green iris in sunlight" fetchpriority="high"><img src="/desk/reels/iris.jpg" alt=""><i></i><input type="range" min="0" max="100" value="62" aria-label="Compare color with monochrome"></div>
<div class="d-wrap"><div class="intro">
<div class="brand"><img src="/pixenvo/icons/icon-128.png?v=teal1" width="38" height="38" alt=""> FREE PHOTO EDITOR</div>
<h1>Pixenvo</h1>
<p>Professional photo editing in your browser.<br>Full layers, precise masks and color control.</p>
<div class="actions"><a href="/pixenvo/">Open Pixenvo <svg class="pvArrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg></a><button class="watch"><span><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M3 1.5 14.5 8 3 14.5Z"/></svg></span> Watch demo</button></div>
</div></div>
<div class="looks" role="group" aria-label="Editing comparisons">
<button aria-pressed="true" aria-label="Detail" title="Detail"></button>
<button aria-pressed="false" aria-label="Forma poster"></button>
<button aria-pressed="false" aria-label="Wolf double exposure"></button>
<button aria-pressed="false" aria-label="Color grading" title="Color grading"></button>
<button aria-pressed="false" aria-label="Moonlit lake"></button>
</div>
<small>Drag to compare</small>
</header>
<div class="d-wrap">
<div class="heading"><h2>Made in Pixenvo</h2><span>12 projects &nbsp; / &nbsp; 27 clips</span><button aria-label="Previous projects"><svg class="pvArrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button><button aria-label="Next projects"><svg class="pvArrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button></div>
<div class="rail"></div>
<div class="tools"><div><h2>Inside the editor</h2><p>Start in a browser tab or install Pixenvo for offline editing.</p><a href="/pixenvo/?install=1" data-pxv-install>Install app <svg class="pvArrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16m-7-7 7 7 7-7"/></svg></a></div>
<div>
<details open><summary>Layers & masks</summary><p>Combine images with clipping masks and 16 blend modes. Keep originals editable with Smart Objects.</p></details>
<details><summary>Light & color</summary><p>Shape contrast with curves, adjust levels and map shadows and highlights to a custom gradient.</p></details>
<details><summary>AI tools</summary><p>Isolate subjects, remove backgrounds and upscale images on your device.</p></details>
<details><summary>Formats & automation</summary><p>Open layered PSDs, camera RAW and TIFF. Automate repeat edits with JavaScript or connect an agent over MCP.</p></details>
</div></div></div>
<dialog aria-label="Pixenvo project player">
<header class="bar"><div><strong></strong><small></small></div>
<div class="modes" role="group" aria-label="Recording view"></div>
<button aria-label="Close player" autofocus><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg></button></header>
<div class="captureFrame"><video controls muted playsinline></video><svg aria-hidden="true" viewBox="0 0 110 48"><circle cx="26.5" cy="25.5" r="9.7" fill="#ff5f57"/><circle cx="57.3" cy="25.5" r="9.7" fill="#febc2e"/><circle cx="88" cy="25.5" r="9.7" fill="#28c840"/></svg></div>
<div class="player"><button aria-label="Previous project"><svg class="pvArrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button><nav aria-label="Choose project" class="frames"></nav><button aria-label="Next project"><svg class="pvArrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button></div></dialog>
</section>
`;
}

function filterRow() {
  const chip = (group: string, key: string, label: string, count: number, on = false) => `<button type="button" data-tp-${group}="${key}" aria-pressed="${on}">${label}<i>${count}</i></button>`;
  const row = <K extends 'type' | 'business' | 'style'>(group: K, title: string, any: string, options: [Template[K], string][]) => `<div class="tp-filter" role="group" aria-label="${title}"><span class="d-mono">${title === 'Business type' ? 'Business' : title}</span>${chip(group, 'all', any, templates.length, true)}${options.filter(([key]) => templates.some((t) => t[group] === key)).map(([key, label]) => chip(group, key, label, templates.filter((t) => t[group] === key).length)).join('')}</div>`;
  /* the Type row only appears once there is more than one type */
  return (new Set(templates.map((t) => t.type)).size > 1 ? row('type', 'Type', 'All', types) : '')
    + row('business', 'Business type', 'All', businesses)
    + row('style', 'Style', 'Any', styles);
}

function webenvoDetail() {
  const tour = '/templates/lawha-builder/tour/';
  const examples = [
    ['product', 'Volt', 'Product launch'],
    ['estate', 'Casa Sol', 'Architecture'],
    ['kinetic', 'Kinetic Press', 'Print studio']
  ];
  return `<section class="wv">
    <div class="wv-hero"><div class="wv-shell">
      <header><div class="wv-id"><img src="/templates/lawha-builder/icons/icon-128.png" width="44" height="44" alt=""><span translate="no">Webenvo</span></div>
        <h1>Build your site.<br><em>Keep the code.</em></h1>
        <p>Arrange sections, edit on the page and download your website. Free in your browser, no sign-up required.</p>
        <div class="wv-actions"><a class="wv-open" href="/templates/lawha-builder/demo/">Open Webenvo ${out}</a></div>
      </header>
      <div class="wv-tour" id="wv-demo">
        <video class="wv-screen" aria-label="Building the Casa Sol villa website in Webenvo" aria-describedby="wv-summary" muted loop playsinline disablepictureinpicture disableremoteplayback preload="metadata" poster="${tour}casa.webp" src="${tour}casa.mp4"></video>
        <span class="wv-sr" id="wv-summary">Choose Casa Sol in Templates. Edit the introduction, add Numbers with a dark background, add a mosaic gallery, edit the enquiry heading, check the phone layout and preview the full page.</span>
      </div>
    </div></div>
    <div class="wv-work">
      <div class="wv-line"><h2>Made in Webenvo</h2><div class="wv-devices" role="group" aria-label="Example screen size"><button aria-pressed="true">Desktop</button><button aria-pressed="false" data-phone>Phone</button></div></div>
      <div class="wv-grid">${examples.map(([id, name, category]) => `<button class="wv-card" data-name="${name}" aria-label="Enlarge ${name} preview">
        <span class="wv-frame"><img src="${tour}${id}1240.webp" loading="lazy" width="1240" height="880" alt=""><img src="${tour}${id}390.webp" loading="lazy" width="390" height="844" alt=""></span>
        <span class="wv-line"><strong translate="no">${name}</strong> ${out}</span><span class="wv-kind">${category}</span>
      </button>`).join('')}</div>
      <dialog aria-labelledby="wv-name"><div class="wv-line"><strong id="wv-name" translate="no"></strong><form method="dialog"><button aria-label="Close preview">×</button></form></div><img alt=""></dialog>
    </div>
    <div class="wv-export">
      <div><b>Source code</b><h2>Take your site with you</h2>
      <p>Choose Finish, then Download source code. Unzip the folder and open index.html to see your site. The included guide walks you through publishing with GitHub Pages.</p>
      <a class="wv-open" href="${tour}volt.zip" download>Download Volt sample ↓</a><small>ZIP · One-page example with images</small></div>
      <div class="wv-files"><strong>volt.zip</strong>${[['index.html','Page'],['css/','Layout and theme'],['site.js','Interactions'],['images/','Product photo'],['README.txt','Hosting guide']].map(([file,label])=>`<div class="wv-line"><code>${file}</code><span>${label}</span></div>`).join('')}</div>
    </div>
    <div class="wv-end"><div><h2>Start with a blank page</h2><p>Press + to add your first section, or choose a template.</p></div><a class="wv-open" href="/templates/lawha-builder/demo/">Open Webenvo ${out}</a></div>
  </section>`;
}

function detail(pathname: string) {
  const slug = pathname.split('/').filter(Boolean)[1];
  if (slug === 'lawha-builder') return webenvoDetail();
  if (slug === 'vectenvo') return vectenvoDetail();
  if (slug === 'cinenvo') return cinenvoDetail();
  if (slug === 'pixenvo') return pixenvoDetail();
  const template = templates.find((t) => t.slug === slug);
  if (!template) return '';
  /* three other templates, starting after this one, so each detail page suggests a different mix */
  const at = templates.indexOf(template);
  const others = [1, 2, 3].map((step) => templates[(at + step) % templates.length]).filter((t) => t !== template);
  return `<section class="tp-hero"><div class="d-wrap">`
    + `<ol class="tp-crumbs d-mono" aria-label="Breadcrumb"><li><a href="/">Home</a></li><li><a href="/templates/">Templates</a></li><li aria-current="page">${esc(template.name)}</li></ol>`
    + `<div class="tp-hero-in"><div><span class="d-tag d-mono"><i></i>${esc(template.kind)} · ${esc(template.look)}</span><h1 class="tp-h1">${esc(template.name)}</h1><p class="d-lede">${esc(template.text)}</p>`
    + `<div class="tp-cta"><a class="d-btn d-btn-ink" href="${enquiryLink(template)}" data-tp-enquire="${template.slug}">Start with this style ${arrow}</a><a class="d-btn d-btn-line" href="/templates/${template.slug}/demo/">Open the full demo ${out}</a></div>`
    + `<p class="tp-note">A demo for a fictional business. Your site gets your name, words, photos and colours.</p></div></div></div></section>`
    + `<section class="tp-live" aria-labelledby="tp-live-h"><div class="d-wrap"><h2 class="d-sr" id="tp-live-h">Live preview</h2>`
    + `<div class="d-win tp-stage"><div class="d-win-bar"><i></i><i></i><i></i><span>${template.slug}.demo</span><div class="tp-sizes" role="group" aria-label="Preview size"><button type="button" data-tp-size="laptop" aria-pressed="true">Laptop</button><button type="button" data-tp-size="tablet" aria-pressed="false">Tablet</button><button type="button" data-tp-size="phone" aria-pressed="false">Phone</button></div></div>`
    + `<div class="tp-frame" data-tp-frame data-size="laptop"><div class="tp-screen"><iframe src="/templates/${template.slug}/demo/?embed=1" title="${esc(template.name)} demo, live preview" loading="lazy"></iframe></div><noscript><p class="tp-noscript"><a href="/templates/${template.slug}/demo/">Open the demo</a></p></noscript></div></div>`
    + `</div></section>`
    + `<section class="tp-sec" aria-labelledby="tp-in-h"><div class="d-wrap tp-facts">`
    + `<div><h2 class="d-h2" id="tp-in-h">What’s <em>inside.</em></h2><ul class="tp-list">${template.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>`
    + `<div class="tp-side"><div class="tp-box"><h3 class="d-mono">Sections</h3><ol>${template.sections.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>`
    + `<div class="tp-box"><h3 class="d-mono">Colours</h3><ul class="tp-pal">${template.palette.map(([hex, name]) => `<li><i style="background:${hex}"></i><span>${esc(name)}<small>${hex}</small></span></li>`).join('')}</ul></div>`
    + `<div class="tp-box"><h3 class="d-mono">Fonts</h3><ul class="tp-fonts">${template.fonts.map(([font, role]) => `<li><b>${esc(font)}</b><span>${esc(role)}</span></li>`).join('')}</ul></div></div>`
    + `</div></section>`
    + `<section class="tp-sec tp-how" aria-labelledby="tp-how-h"><div class="d-wrap"><h2 class="d-h2" id="tp-how-h">From this demo <em>to your site.</em></h2><ol class="tp-steps">`
    + `<li><span class="d-mono">01</span><b>Tell me about your business</b><p>Press Start with this style. The template is already named in your message.</p></li>`
    + `<li><span class="d-mono">02</span><b>We make it yours</b><p>Your name, logo, colours, photos and words, in English, Arabic or both.</p></li>`
    + `<li><span class="d-mono">03</span><b>Launch and keep improving</b><p>Built to load fast on phones, with analytics and enquiry tracking set up, and support after launch.</p></li></ol>`
    + `<a class="d-btn d-btn-blue" href="${enquiryLink(template)}" data-tp-enquire="${template.slug}">Start with this style ${arrow}</a></div></section>`
    + `<section class="tp-sec" aria-labelledby="tp-more-h"><div class="d-wrap"><div class="d-head"><div><span class="d-mono tp-kick">More templates</span><h2 class="d-h2" id="tp-more-h">Other <em>styles.</em></h2></div><p><a href="/templates/">See all ${templates.length} templates</a></p></div><div class="tp-grid">${others.map((t) => card(t, 9)).join('')}</div></div></section>`;
}

/* the hero window in the gallery: one featured template per look */
const featured = ['lawha-builder', 'sidra-tailors', 'fanoos-home', 'nagham-keys', 'dawwar-clay', 'lujain-reef', 'saat-atelier', 'husn-noor', 'tannour-table', 'falak-air', 'manara-heights', 'sahra-retreat', 'lulu-salon', 'mirage-fest', 'orbit-audio', 'mawj-eats', 'oud-amber', 'loudhouse-studio', 'jelly-jump', 'falaj-pay', 'atelier-noon'];
function switcher() {
  const picks = featured.map((slug) => templates.find((t) => t.slug === slug)).filter((t): t is Template => Boolean(t)).slice(0, 4);
  const first = picks[0];
  const alt = (t: Template) => `The ${esc(t.name)} ${esc(t.kind.toLowerCase())} template on a laptop and a phone`;
  const label = (t: Template) => styles.find(([key]) => key === t.style)?.[1] || t.look;
  return `<a class="tp-switch-img" href="/templates/${first.slug}/" data-tp-switch-link><img src="/desk/img/device-tpl-${thumbnailSlug(first)}.webp" alt="${alt(first)}" width="880" height="550" fetchpriority="high" decoding="async" data-tp-switch-img></a>`
    + `<div class="tp-switch-row" role="group" aria-label="Preview a style">${picks.map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-tp-pick="${t.slug}" data-alt="${alt(t)}"><i style="background:${t.tone}"></i>${label(t)}</button>`).join('')}</div>`;
}

export const templateCount = templates.length;

/* the home page's "Websites and apps" section: everything I built, so its totals add the
   client sites, 3D sites and apps listed there by hand to the showroom's own count */
const onHome = { sites: 10, apps: 3 };
/* the Builds folder on the home page: hand-picked client sites and apps, before the templates */
const onFolder = { sites: 6, apps: 2 };
const isSite = (t: Template) => t.type !== 'app';
/* every template as a file in the Builds folder; hidden until its Websites or Apps folder is opened */
function files() {
  return templates.map((t) => `<a class="d-file" data-extra hidden data-k="${isSite(t) ? 'site' : 'app'}" href="/templates/${t.slug}/">`
    + `<div class="d-file-img"><img src="/desk/img/device-tpl-${thumbnailSlug(t)}.webp" srcset="/desk/img/device-tpl-${thumbnailSlug(t)}-480.webp 480w, /desk/img/device-tpl-${thumbnailSlug(t)}.webp 880w" sizes="(max-width: 639px) 46vw, (max-width: 980px) 31vw, 260px" alt="" width="880" height="550" loading="lazy" decoding="async"></div>`
    + `<div class="d-file-txt"><small class="d-mono">${typeName[t.type]}<span> · ${esc(t.kind)}</span></small><b translate="no">${esc(t.name)}</b><p>${esc(t.line)}</p></div></a>`).join('');
}
const ofType = (...kinds: Template['type'][]) => templates.filter((t) => kinds.includes(t.type)).length;
const typeName: Record<Template['type'], string> = { website: 'Website', shop: 'Online shop', app: 'App' };
function rail() {
  const picks = featured.map((slug) => templates.find((t) => t.slug === slug)).filter((t): t is Template => Boolean(t)).slice(0, 12);
  return picks.map((t) => `<a class="h-rail-card" href="/templates/${t.slug}/" style="--tone:${t.tone}">`
    + `<span class="h-rail-img"><img src="/desk/img/device-tpl-${thumbnailSlug(t)}-480.webp" alt="" width="480" height="300" loading="lazy" decoding="async"></span>`
    + `<span class="h-rail-txt"><b translate="no">${esc(t.name)}</b><small>${typeName[t.type]}</small></span></a>`).join('')
    + `<a class="h-rail-card h-rail-all" href="/templates/"><b>${templates.length}</b><span>See every template</span></a>`;
}

export function fillTemplates(html: string, pathname: string) {
  const blocks: Record<string, () => string> = {
    count: () => String(templateCount),
    cards: () => pixenvoCard() + studioCard() + vectenvoCard() + templates.map(card).join(''),
    filters: filterRow,
    detail: () => detail(pathname),
    switch: switcher,
    sites: () => String(ofType('website', 'shop')),
    apps: () => String(ofType('app')),
    homesites: () => String(onHome.sites + ofType('website', 'shop')),
    homeapps: () => String(onHome.apps + ofType('app')),
    rail,
    files,
    foldersites: () => String(onFolder.sites + ofType('website', 'shop')),
    folderapps: () => String(onFolder.apps + ofType('app')),
  };
  /* the Arabic home is translated from the filled English home, so its cards are already in Arabic: keep them */
  const translated = pathname.startsWith('/ar/') ? ['rail', 'files'] : [];
  return html.replace(/<!--templates:([a-z]+)-->[\s\S]*?<!--\/templates:\1-->/g, (match, name: string) => (blocks[name] && !translated.includes(name) ? `<!--templates:${name}-->${blocks[name]()}<!--/templates:${name}-->` : match));
}
