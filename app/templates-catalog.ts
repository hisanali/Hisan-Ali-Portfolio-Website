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
    name: 'Website Builder',
    type: 'app',
    business: 'software',
    kind: 'Online tool',
    look: 'Build your own site by drag and drop',
    style: 'minimal',
    tags: ['Tool', 'Drag and drop', 'Saves online'],
    line: 'A website builder that runs in the browser: drag sections and blocks onto the page, type straight on it, add pages, restyle everything, then download the site or share it by link.',
    text: 'The page being built sits in the middle on a real phone, tablet or laptop frame, with sections and blocks to drag in on the left and settings on the right. Click any text to rewrite it where it stands, with bold, italic and links. The library offers 17 sections to add. Thirteen hero layouts include a photo filmstrip, a chapter list, a three-photo mosaic and a draggable before-and-after view. Featured projects, before-and-after comparisons, team profiles and schedules sit alongside galleries, services and prices. A blank section takes headings, text, buttons, pictures and lists in up to three columns. Pictures upload from the device and can be moved and zoomed inside their frame; a logo, the menu and the footer are shared by every page. A site can have up to eight pages that link to each other, and one Style panel changes colours, fonts, corners, spacing and text size everywhere, including a right-to-left Arabic mode. Five ready-made sites give a head start. Everything undoes, and the work is kept in the browser. When it is done, the site downloads as plain HTML files, or is saved online behind a private link that opens the same design on another device.',
    features: ['Drag sections and blocks onto the page, and reorder them by their handles', 'Edit any text in place, with bold, italic and links', '17 sections to add, including featured projects, image comparisons, teams and schedules', 'Thirteen hero layouts with editable photos, swipe navigation, slide or fade transitions and adjustable autoplay', 'Upload pictures and a logo; move and zoom photos inside their frames', 'Up to eight pages with a shared header and eight footer layouts, including booking, gallery and directory styles', 'Four style presets, 30 colour palettes and nine font pairs', 'Arabic, right to left, with Arabic fonts', 'Five ready-made sites to start from', 'Preview on phone, tablet and laptop; undo and redo for everything', 'Download as HTML files, or save online and share by link'],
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
    text: 'Hand-drawn flowers that sway. Visitors build a bouquet by picking and dragging stems, choose paper, ribbon and size, and write the card, then check out with a same-day delivery slot. A full shop, weekly subscriptions and a care guide complete it.',
    features: ['Bouquet studio: pick, drag and arrange swaying flowers', 'Card message with a live handwritten preview', 'Shop with filters, search, wishlist and quick view', 'Same-day delivery slots with a 2pm cut-off', 'Checkout with cash or card on delivery', 'Weekly flower subscriptions'],
    sections: ['Hero', 'Occasions', 'Shop', 'Bouquet studio', 'Subscriptions', 'Care guide', 'Visit'],
    palette: [['#f7f0e6', 'Rice paper'], ['#f3d4c8', 'Blush petal'], ['#46604a', 'Deep sage'], ['#9c4327', 'Terracotta']],
    fonts: [['Young Serif', 'Headings and prices'], ['Caveat', 'Handwritten notes'], ['Karla', 'Text']],
    tone: '#f3d4c8',
    ink: '#9c4327',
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
    text: 'A cheerful grocery store with drawn produce, steppers on every card and items that fly into the basket. Shoppers pick their Muscat area, choose a delivery slot, add whole recipes in one tap and follow the order to the door.',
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
    text: 'Sunbursts, stickers and little retro computer windows. Guests mix their own karak and watch the cup change colour, spin for a daily deal, collect stamps and order ahead for pickup with a code.',
    features: ['Animated pouring-karak hero', 'Build-your-karak mixer with a live price', 'Order ahead for pickup with branch hours in Muscat time', 'Stamp card and a deal wheel', 'Events with seat saving'],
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

const preview = (template: Template, sizes: string, lazy = true) => `<img src="/desk/img/device-tpl-${template.slug}.webp" srcset="/desk/img/device-tpl-${template.slug}-480.webp 480w, /desk/img/device-tpl-${template.slug}.webp 880w" sizes="${sizes}" alt="" width="880" height="550"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">`;

function card(template: Template, index: number) {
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
const installNote = 'Works in Chrome or Edge. Click Install in the address bar to add it to your computer.';
/* the gallery card, the same shape as every other card: picture, line, swatches, tags, two links */
function pixenvoCard() {
  return `<article class="tp-card tp-card-pxv" data-type="app" data-business="design" data-style="minimal" style="--tone:#0d1b21;--tink:#1aa6a6">`
    + `<a class="tp-card-img" href="/templates/pixenvo/" tabindex="-1" aria-hidden="true"><img src="/desk/img/pixenvo-hero.webp" srcset="/desk/img/pixenvo-hero-480.webp 480w, /desk/img/pixenvo-hero.webp 880w" sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 400px" alt="" width="880" height="550" decoding="async"></a>`
    + `<div class="tp-card-txt"><small class="d-mono">App · Photo editor · Free</small><h3 class="tp-pxv-name"><img src="/pixenvo/icons/icon-64.png" alt="" width="32" height="32" decoding="async"><a href="/templates/pixenvo/" translate="no">Pixenvo</a></h3><p>${esc(pixenvo.line)}</p>`
    + `<span class="tp-swatches" aria-hidden="true">${pixenvo.palette.map(([hex]) => `<i style="background:${hex}"></i>`).join('')}</span>`
    + `<span class="tp-tags">${pixenvo.tags.slice(0, 3).map((tag) => `<i>${esc(tag)}</i>`).join('')}</span></div>`
    + `<div class="tp-card-foot tp-pxv-foot"><a class="d-btn d-btn-line d-btn-sm" href="${pixenvoUrl}">Open Pixenvo ${out}</a><a class="tp-more" href="/templates/pixenvo/">Details ${arrow}</a><a class="d-btn d-btn-sm tp-pxv-install" href="${pixenvoUrl}?install=1" data-pxv-install>${installIcon} Install app</a></div></article>`;
}
/* /templates/pixenvo/: a compact dark product page. One screen of hero with the real recordings
   (switchable), one bento grid of what it does, one closing band to open or install it. */
const pxvTiles: [string, string, string, string][] = [
  ['layers', 'Layers, masks and blend modes', 'Groups, clipping masks, smart objects and 16 blend modes, like the desktop apps.', '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>'],
  ['ai', 'AI that stays on your computer', 'Remove backgrounds, select subjects, upscale 2× or 4×. Nothing is uploaded.', '<path d="M12 3v3m0 12v3M3 12h3m12 0h3M6 6l2 2m8 8 2 2M6 18l2-2m8-8 2-2"/><circle cx="12" cy="12" r="3"/>'],
  ['adj', 'Pro adjustments', 'Curves, levels, gradient maps, color balance, plus 35+ filters.', '<path d="M4 20c4 0 4-16 8-16s4 16 8 16"/><path d="M4 4v16h16"/>'],
  ['code', 'Scripts and plugins', 'A JavaScript console with a full API, plus an MCP bridge so AI agents can edit for you.', '<path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 5l-4 14"/>'],
  ['files', 'Opens real files', 'PSD with layers, camera RAW, TIFF, WebP. Exports PNG, JPEG, PSD and print-ready CMYK.', '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>'],
  ['app', 'Installs as an app', 'One click in Chrome or Edge gives it its own window and icon. Free, no account.', '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'],
];
/* the Pixenvo work reel: one player, a filmstrip of projects, and a switch between the views each
   project has (editor = the app at work, process = the steps or a workflow slideshow, native = the
   finished piece). Only the selected clip is loaded (desk/pixenvo.js). */
type PxvView = 'editor' | 'process' | 'native';
const pxvWork: { slug: string; name: string; kind: string; views: Partial<Record<PxvView, string>>; slideshow?: boolean }[] = [
  { slug: 'sola', name: 'SOLA', kind: 'Perfume ad', views: { editor: 'sola-editor', process: 'sola-process', native: 'sola-native' } },
  { slug: 'volt', name: 'VOLT', kind: 'Sneaker campaign', views: { editor: 'volt-editor', process: 'volt-process', native: 'volt-native' } },
  { slug: 'mare', name: 'MARE', kind: 'Watch ad', views: { editor: 'mare-editor', process: 'mare-process', native: 'mare-native' } },
  { slug: 'ombra', name: 'OMBRA', kind: 'Eyewear poster', views: { editor: 'ombra-editor', process: 'ombra-process', native: 'ombra-native' } },
  { slug: 'dusk', name: 'Dusk', kind: 'Fragrance poster', views: { editor: 'dusk-editor', process: 'dusk-process', native: 'dusk-native' } },
  { slug: 'bellastars', name: 'Bella Stars', kind: 'Bath ad', views: { editor: 'bellastars-editor', process: 'bellastars-process', native: 'bellastars-native' } },
  { slug: 'bellaayn', name: 'Bella Ayn', kind: 'Arabic Language Day', views: { editor: 'bellaayn-editor', process: 'bellaayn-process', native: 'bellaayn-native' } },
  { slug: 'phase', name: 'Phase', kind: 'Event poster', views: { process: 'phase-process' }, slideshow: true },
  { slug: 'iris', name: 'Iris', kind: 'Macro retouch', views: { editor: 'iris-editor', process: 'iris-process' } },
  { slug: 'monalisa', name: 'Mona Lisa', kind: 'Painting edit', views: { process: 'monalisa-process' }, slideshow: true },
  { slug: 'summit', name: 'Digital Futures', kind: 'Poster from code', views: { editor: 'summit-editor' } },
  { slug: 'muscat', name: 'Muscat', kind: 'Poster from code', views: { editor: 'muscat-editor' } },
];
/* the gallery opens on SOLA in the middle, with work on both sides */
const pxvShown = [...pxvWork.slice(7), ...pxvWork.slice(0, 7)];
const pxvStart = 5;
const pxvViewNames: Record<PxvView, string> = { editor: 'Editor', process: 'Process', native: 'Native' };
const pxvAccent: Record<string, string> = { sola: '#e8a07a', volt: '#c8f02a', mare: '#e9a779', ombra: '#d0452f', dusk: '#e0884f', bellastars: '#7aa6d6', bellaayn: '#5fd3c6', phase: '#8b5cf6', iris: '#c7692c', monalisa: '#d0922d', summit: '#ef5a2e', muscat: '#1f6f6a' };
const pxvSrc = (file: string) => `/desk/img/pixenvo-work/${file}`;
const pxvStats: [number, string, string][] = [[380, '', 'tools and commands'], [16, '', 'blend modes'], [35, '+', 'filters'], [0, '', 'uploads, AI runs on your device']];
function pixenvoDetail() {
  const icon = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const chev = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const first = pxvShown[pxvStart];
  const firstView = (Object.keys(first.views) as PxvView[])[0];
  const data = pxvShown.map(({ slug, name, kind, views, slideshow }) => ({ name, kind, slideshow: !!slideshow, accent: pxvAccent[slug], final: pxvSrc(`final-${slug}.webp`), views: Object.fromEntries(Object.entries(views).map(([view, file]) => [view, pxvSrc(file as string)])) }));
  const words = (text: string, from: number) => text.split(' ').map((w, i) => `<span class="pxv-w" style="--i:${from + i}">${w}</span>`).join(' ');
  return `<section class="pxv" data-pxv style="--pxv-accent:${pxvAccent[first.slug]}">`
    + `<div class="pxv-aura" aria-hidden="true"><i style="background-image:url(${pxvSrc(`final-${first.slug}.webp`)})" class="is-on"></i><i></i></div>`
    + `<div class="d-wrap">`
    + `<ol class="tp-crumbs d-mono" aria-label="Breadcrumb"><li><a href="/">Home</a></li><li><a href="/templates/">Templates</a></li><li aria-current="page">Pixenvo</li></ol>`
    /* hero: title, the actions, and the counted facts */
    + `<header class="pxv-hero">`
    + `<div class="pxv-title"><p class="pxv-brand"><img src="/pixenvo/icons/icon-256.png" alt="" width="40" height="40" decoding="async"><span><b>Pixenvo</b><small>Free photo editor · runs in your browser</small></span></p>`
    + `<h1><span class="d-sr">Pixenvo: </span>${words('Pro photo editing,', 0)} <em>${words('right in your browser.', 3)}</em></h1></div>`
    + `<div class="pxv-side"><p class="pxv-lede">Every poster below was made in Pixenvo. Layers, masks, blend modes and on-device AI, with nothing to install and nothing uploaded.</p>`
    + `<div class="pxv-cta"><a class="d-btn pxv-open" href="${pixenvoUrl}">Open Pixenvo ${arrow}</a><a class="d-btn tp-pxv-install" href="${pixenvoUrl}?install=1" data-pxv-install>${installIcon} Install app</a></div>`
    + `<p class="pxv-note" data-pxv-note>${installNote}</p></div></header>`
    + `</div>`
    /* the finished work, as a swipeable 3D gallery: picking a poster plays how it was made */
    + `<div class="pxv-work" data-pxv-reel><script type="application/json" data-pxv-data>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
    + `<h2 class="d-sr">Work made in Pixenvo</h2>`
    + `<ol class="pxv-flow" data-pxv-flow data-start="${pxvStart}" aria-label="Finished work, pick one to watch how it was made">${pxvShown.map(({ slug, name, kind }, i) => `<li><button type="button" data-pxv-project="${i}" aria-pressed="${i === pxvStart}" aria-label="${name}, ${kind}"><img src="${pxvSrc(`final-${slug}.webp`)}" alt="" width="600" height="750" loading="${Math.abs(i - pxvStart) < 4 ? 'eager' : 'lazy'}" decoding="async"></button></li>`).join('')}</ol>`
    + `<div class="d-wrap">`
    + `<div class="pxv-now"><button type="button" class="pxv-step" data-pxv-step="-1" aria-label="Previous project">${chev('m15 6-6 6 6 6')}</button>`
    + `<p class="pxv-cap" aria-live="polite"><span class="pxv-count"><b data-pxv-num>${pxvStart + 1}</b> / ${pxvShown.length}</span><b class="pxv-name" data-pxv-name>${first.name}</b><span class="pxv-kind" data-pxv-kind>${first.kind}</span></p>`
    + `<button type="button" class="pxv-step" data-pxv-step="1" aria-label="Next project">${chev('m9 6 6 6-6 6')}</button></div>`
    /* the making-of player */
    + `<div class="pxv-cinema"><div class="pxv-win">`
    + `<div class="pxv-chrome"><span class="pxv-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="pxv-file" data-pxv-file>${first.name} · ${first.kind}</span>`
    + `<div class="pxv-views" role="group" aria-label="View" data-pxv-views><i class="pxv-pill" aria-hidden="true"></i>${(Object.keys(pxvViewNames) as PxvView[]).map((view) => `<button type="button" data-pxv-view="${view}" aria-pressed="${view === firstView}"${first.views[view] ? '' : ' hidden'}>${pxvViewNames[view]}</button>`).join('')}</div>`
    + `<span class="pxv-rec">Real recording</span></div>`
    + `<div class="pxv-stage" data-pxv-stage style="--pxv-img:url(${pxvSrc(`final-${first.slug}.webp`)})"><video src="${pxvSrc(first.views[firstView] as string)}.mp4" poster="${pxvSrc(first.views[firstView] as string)}.webp" muted playsinline autoplay preload="metadata" data-pxv-video aria-label="Pixenvo work: ${first.name}, ${first.kind}"></video></div>`
    + `<div class="pxv-segs" data-pxv-segs aria-hidden="true"></div>`
    + `</div></div>`
    + `</div></div>`
    /* what it does */
    + `<div class="d-wrap">`
    + `<dl class="pxv-stats">${pxvStats.map(([n, suffix, label]) => `<div class="pxv-rise"><dt><span data-pxv-count="${n}">${n}</span>${suffix}</dt><dd>${label}</dd></div>`).join('')}</dl>`
    + `<h2 class="pxv-h2 pxv-rise">A full studio, <em>without the install.</em></h2>`
    + `<ul class="pxv-feat">${pxvTiles.map(([key, title, text, path], i) => `<li class="pxv-rise pxv-${key}" style="--d:${i}">${icon(path)}<b>${title}</b><p>${text}</p></li>`).join('')}</ul>`
    + `<div class="pxv-end pxv-rise"><p><b>Ready to make something?</b> It opens in a second, free.</p><div class="pxv-cta"><a class="d-btn pxv-open" href="${pixenvoUrl}">Open Pixenvo ${arrow}</a><a class="d-btn tp-pxv-install" href="${pixenvoUrl}?install=1" data-pxv-install>${installIcon} Install app</a></div></div>`
    + `<p class="pxv-more"><a href="/templates/">See all ${templates.length} website templates ${arrow}</a></p>`
    + `</div></section>`;
}

function filterRow() {
  const chip = (group: string, key: string, label: string, count: number, on = false) => `<button type="button" data-tp-${group}="${key}" aria-pressed="${on}">${label}<i>${count}</i></button>`;
  const row = <K extends 'type' | 'business' | 'style'>(group: K, title: string, any: string, options: [Template[K], string][]) => `<div class="tp-filter" role="group" aria-label="${title}"><span class="d-mono">${title === 'Business type' ? 'Business' : title}</span>${chip(group, 'all', any, templates.length, true)}${options.filter(([key]) => templates.some((t) => t[group] === key)).map(([key, label]) => chip(group, key, label, templates.filter((t) => t[group] === key).length)).join('')}</div>`;
  /* the Type row only appears once there is more than one type */
  return (new Set(templates.map((t) => t.type)).size > 1 ? row('type', 'Type', 'All', types) : '')
    + row('business', 'Business type', 'All', businesses)
    + row('style', 'Style', 'Any', styles);
}

function detail(pathname: string) {
  const slug = pathname.split('/').filter(Boolean)[1];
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
  return `<a class="tp-switch-img" href="/templates/${first.slug}/" data-tp-switch-link><img src="/desk/img/device-tpl-${first.slug}.webp" alt="${alt(first)}" width="880" height="550" fetchpriority="high" decoding="async" data-tp-switch-img></a>`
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
    + `<div class="d-file-img"><img src="/desk/img/device-tpl-${t.slug}.webp" srcset="/desk/img/device-tpl-${t.slug}-480.webp 480w, /desk/img/device-tpl-${t.slug}.webp 880w" sizes="(max-width: 639px) 46vw, (max-width: 980px) 31vw, 260px" alt="" width="880" height="550" loading="lazy" decoding="async"></div>`
    + `<div class="d-file-txt"><small class="d-mono">${typeName[t.type]}<span> · ${esc(t.kind)}</span></small><b translate="no">${esc(t.name)}</b><p>${esc(t.line)}</p></div></a>`).join('');
}
const ofType = (...kinds: Template['type'][]) => templates.filter((t) => kinds.includes(t.type)).length;
const typeName: Record<Template['type'], string> = { website: 'Website', shop: 'Online shop', app: 'App' };
function rail() {
  const picks = featured.map((slug) => templates.find((t) => t.slug === slug)).filter((t): t is Template => Boolean(t)).slice(0, 12);
  return picks.map((t) => `<a class="h-rail-card" href="/templates/${t.slug}/" style="--tone:${t.tone}">`
    + `<span class="h-rail-img"><img src="/desk/img/device-tpl-${t.slug}-480.webp" alt="" width="480" height="300" loading="lazy" decoding="async"></span>`
    + `<span class="h-rail-txt"><b translate="no">${esc(t.name)}</b><small>${typeName[t.type]}</small></span></a>`).join('')
    + `<a class="h-rail-card h-rail-all" href="/templates/"><b>${templates.length}</b><span>See every template</span></a>`;
}

export function fillTemplates(html: string, pathname: string) {
  const blocks: Record<string, () => string> = {
    count: () => String(templateCount),
    cards: () => pixenvoCard() + templates.map(card).join(''),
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
