// app/insights/manual-enquiry.ts
import { createHash } from "node:crypto";

// app/insights/enquiry-storage.ts
var qaName = /^Website QA(?:$|\s*[-–—:])/i;
var qaMessage = /^(Setup test for Hisan[’']s private enquiry inbox|Synthetic migration verification only|QA TEST ONLY\b)/i;
function quoted(value) {
  return '"' + value.replace(/["\\]/g, "\\$&") + '"';
}
function visibleEnquiries() {
  const tests = [
    ["name", qaName.source],
    ["message", qaMessage.source.replace("\\b", "\\y")]
  ];
  const clauses = tests.map(
    ([key, pattern]) => `or(details->>${key}.is.null,details->>${key}.not.imatch.${quoted(pattern)})`
  );
  return new URLSearchParams({ and: "(" + clauses.join(",") + ")" });
}
async function portfolioRestResponse(resource, method = "GET", body, prefer) {
  const base = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!base || !key) throw new Error("Enquiry storage is not configured.");
  return fetch(`${base}/rest/v1/${resource}`, { method, headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...prefer ? { Prefer: prefer } : {} }, body: body ? JSON.stringify(body) : void 0, cache: "no-store", signal: AbortSignal.timeout(1e4) });
}
function enquiryResponse(path, method = "GET", body, prefer) {
  return portfolioRestResponse("portfolio_enquiries" + path, method, body, prefer);
}

// app/templates-catalog.ts
var templates = [
  {
    slug: "lawha-builder",
    name: "Website Builder",
    type: "app",
    business: "software",
    kind: "Online tool",
    look: "Build your own site by drag and drop",
    style: "minimal",
    tags: ["Tool", "Drag and drop", "Saves online"],
    line: "A website builder that runs in the browser: drag sections and blocks onto the page, type straight on it, add pages, restyle everything, then download the site or share it by link.",
    text: "The page being built sits in the middle on a real phone, tablet or laptop frame, with sections and blocks to drag in on the left and settings on the right. Click any text to rewrite it where it stands, with bold, italic and links. The library offers 17 sections to add. Thirteen hero layouts include a photo filmstrip, a chapter list, a three-photo mosaic and a draggable before-and-after view. Featured projects, before-and-after comparisons, team profiles and schedules sit alongside galleries, services and prices. A blank section takes headings, text, buttons, pictures and lists in up to three columns. Pictures upload from the device and can be moved and zoomed inside their frame; a logo, the menu and the footer are shared by every page. A site can have up to eight pages that link to each other, and one Style panel changes colours, fonts, corners, spacing and text size everywhere, including a right-to-left Arabic mode. Five ready-made sites give a head start. Everything undoes, and the work is kept in the browser. When it is done, the site downloads as plain HTML files, or is saved online behind a private link that opens the same design on another device.",
    features: ["Drag sections and blocks onto the page, and reorder them by their handles", "Edit any text in place, with bold, italic and links", "17 sections to add, including featured projects, image comparisons, teams and schedules", "Thirteen hero layouts with editable photos, swipe navigation, slide or fade transitions and adjustable autoplay", "Upload pictures and a logo; move and zoom photos inside their frames", "Up to eight pages with a shared header and eight footer layouts, including booking, gallery and directory styles", "Four style presets, 30 colour palettes and nine font pairs", "Arabic, right to left, with Arabic fonts", "Five ready-made sites to start from", "Preview on phone, tablet and laptop; undo and redo for everything", "Download as HTML files, or save online and share by link"],
    sections: ["Add", "Pages", "Style", "Templates", "Preview", "Finish"],
    palette: [["#f1f1ee", "Workbench"], ["#14171f", "Ink"], ["#2457f5", "Signal blue"], ["#ffffff", "Panel"]],
    fonts: [["Instrument Sans", "The editor"], ["Fraunces", "Default headings"], ["Figtree", "Default text"]],
    tone: "#f1f1ee",
    ink: "#2457f5"
  },
  {
    slug: "sidra-tailors",
    name: "Sidra Tailors",
    type: "app",
    business: "retail",
    kind: "Tailor shop",
    look: "Made-to-measure designer in 3D",
    style: "3d",
    tags: ["Tool", "Live 3D garment", "Live price"],
    line: "A dishdasha and abaya designer: pick the style, cloth and details, enter your measurements, and watch a 3D garment and the price change as you go.",
    text: "The garment stands on a tailor's form in a 3D tailor's shop (walnut shelves of folded cloth, a brass rail of finished pieces, a wool rug, window light through a carved screen) on one side and the order book sits on the other. Drag to turn it round. Every choice rebuilds it straight away: four dishdasha styles (Omani, Emirati, Saudi, Kuwaiti) and three abaya cuts, seven cloths, the colour, the embroidery and its thread, the tassel, cuffs, buttons and pockets, or sleeves, lace, crystals and a matching sheila. The camera moves in close to the part you are changing, and the cloth is cut to the numbers: real folds, real shadows, a woven surface. Measurements start from your height and build, then you fine-tune each one while a ruler shows where it is taken and the cut follows the numbers. The last step is a tailor's order slip with every line priced in OMR, a discount for three or more, express stitching, ready dates that skip Friday, and collection or delivery. The design is saved in the page link, so a customer can send it to the family before ordering.",
    features: ["A 3D garment built live from your choices, on a tailor's form you can turn", "Four dishdasha styles and three abaya cuts", "Cloth, colour, embroidery, tassel, cuffs, buttons, trims and a matching kumma or sheila", "Zooms to the neck, sleeve or hem as you change it", "Measurements from your height, then fine-tuned in cm or inches with a ruler on the garment", "A priced order slip in OMR with ready dates, express and delivery", "A link that brings the same design back", "Works on a phone with the garment pinned at the top"],
    sections: ["Style", "Cloth", "Details", "Fit", "Order"],
    palette: [["#e9e4da", "Plaster"], ["#1f1d1a", "Ink"], ["#1e4a3b", "Bottle green"], ["#8a6a3a", "Brass"]],
    fonts: [["Newsreader", "Headings"], ["Hanken Grotesk", "Everything else"], ["Noto Naskh Arabic", "Arabic name"]],
    tone: "#e9e4da",
    ink: "#1e4a3b"
  },
  {
    slug: "fanoos-home",
    name: "Fanoos Home",
    type: "app",
    business: "software",
    kind: "Smart home app",
    look: "Phone app beside a live 3D villa",
    style: "3d",
    tags: ["App", "Live 3D villa", "Day and night"],
    line: "A real-feeling smart home app on a phone, next to a 3D villa that changes the moment you tap.",
    text: "On a laptop the app sits in a phone beside a live 3D model of the villa; on a phone it is the whole screen, with the villa at the top of Home. The house is built like an architectural model: plaster walls with windows and linen curtains, oak and marble floors, a majlis with low seating and brass lanterns, beds, a kitchen, a sunken pool, a pergola, palms and a solar carport. Walls between you and the room you are looking at drop to a low section, so you can always see in. The app works like the one on your phone: device tiles you tap to switch and press to open, bottom sheets with a tall brightness slider, warm-to-daylight colour, an AC dial and curtain control, and scenes like Film or Goodnight that ripple through the house. Scrub the time of day and the sun moves, shadows turn, windows glow at dusk and the garden lights itself. Energy charts the day against the solar panels, Security has a drawn gate camera where a courier rings, and Install ends with an OMR quote and a home visit booking.",
    features: ["A live 3D villa: drag to look around, tap a room to go in", "Device tiles: tap to switch, press for a bottom sheet", "A tall brightness slider, light colour from candle to daylight, an AC dial with fan modes and curtains you open by the percent", "Scenes and five automations that run as the day plays", "A time of day control: the sun moves, shadows turn, rooms glow at night", "Energy against solar with the biggest users and a bill estimate", "Gate camera with a courier at the bell, door locks and a three-mode alarm", "Install planner with an OMR quote and a home visit booking"],
    sections: ["Home", "Automations", "Energy", "Security", "Install"],
    palette: [["#f3f2ef", "Warm white"], ["#1c1c1e", "Ink"], ["#d9761c", "Lantern orange"], ["#0a84ff", "Cool blue"]],
    fonts: [["Inter", "Everything in the app"]],
    tone: "#f3f2ef",
    ink: "#d9761c"
  },
  {
    slug: "nagham-keys",
    name: "Nagham Keys",
    type: "website",
    business: "education",
    kind: "Music school",
    look: "Toy keyboard you can play",
    style: "playful",
    tags: ["A piano you can play", "Records and teaches", "Six instrument sounds"],
    line: "A real piano on the page: six sounds, drum beats, recording, and tunes it teaches you key by key.",
    text: "The page is a chunky plastic school keyboard on a yellow poster, with a small green screen, faders and rubber buttons. Visitors play it with the mouse, the computer keyboard or several fingers on a phone, and every sound is made in the browser with no audio files to load. They can change the instrument, hold the sustain pedal, add room echo, light up a scale, turn one key into a chord, play over a drum beat, record a take and loop it, or let the page teach them a tune one glowing key at a time. Lessons and prices sit right under the keys.",
    features: ["A piano played by mouse, computer keyboard or many fingers at once", "Six sounds: grand piano, electric piano, organ, soft strings, music box, plucked", "Sustain pedal, room echo, octave shift and volume", "Scale lights (including Hijaz), one-key chords and key names", "Four drum beats, a metronome and a tempo slider", "Record, play back and loop, plus four tunes it can teach or play"],
    sections: ["The piano", "Lessons", "Visit"],
    palette: [["#f5c518", "Poster yellow"], ["#141414", "Ink"], ["#e9e6dc", "Keyboard plastic"], ["#d8361f", "Felt red"]],
    fonts: [["Bricolage Grotesque", "Headings"], ["Instrument Sans", "Text"], ["VT323", "Screen"], ["Caveat", "Handwritten notes"]],
    tone: "#f5c518",
    ink: "#141414"
  },
  {
    slug: "dawwar-clay",
    name: "Dawwar",
    type: "website",
    business: "leisure",
    kind: "Pottery studio",
    look: "3D pottery wheel",
    style: "3d",
    tags: ["3D you shape yourself", "Class booking", "Arabic switch"],
    line: "Throw a pot on a spinning 3D wheel, glaze it, fire it, then book a class with it.",
    text: "The page opens on a potter's wheel with wet clay turning on it. Drag the wall in or out, pull the rim up, and the pot changes under your hands while its height, width and volume are measured live. Lean it out too far and it collapses, as real clay does. Pick a glaze, fire it in three seconds and take the finished pot into a class booking.",
    features: ["A 3D wheel where visitors shape the clay by dragging it", "Live measurements: height, width, how much it holds, clay weight", "Wet clay that wobbles and collapses if it leans too far", "Six glazes with a kiln firing, and the pot shrinks as real stoneware does", "Class booking in OMR that carries the visitor's own pot", "English and Arabic switch, and a drawn version where 3D is not available"],
    sections: ["The wheel", "How it goes", "Classes", "Shapes to try", "Book", "Visit"],
    palette: [["#1d1815", "Studio dark"], ["#dfe9df", "Celadon page"], ["#2440b8", "Cobalt"], ["#f2a03d", "Kiln glow"]],
    fonts: [["Familjen Grotesk", "Headings and text"], ["Courier Prime", "Kiln tags"], ["IBM Plex Sans Arabic", "Arabic"]],
    tone: "#3a2418",
    ink: "#f2a03d"
  },
  {
    slug: "lujain-reef",
    name: "Lujain Reef",
    type: "website",
    business: "hospitality",
    kind: "Dive resort",
    look: "Cinematic 3D dive",
    style: "cinematic",
    tags: ["3D scroll film", "Pick your table", "Arabic switch"],
    line: "Dive from an island resort to a glass dome on the seabed, then pick your table.",
    text: "Scroll from golden hour above a turquoise lagoon, past the jetty and dive boat, down through the surface and along a living reef to a glass-domed restaurant fourteen metres down. Tap any table to sit at it and see its real view through the glass, then book dinner, dives and courses.",
    features: ["A 3D scroll film from above the island to a restaurant on the seabed", "A living reef with schools of fish, rays and light from the surface", "Tap a table in 3D and see its real view through the glass", "Dinner booking with sittings, menus and a live OMR total", "Dives and courses, villas, a dive site map and conditions by month", "English and Arabic switch"],
    sections: ["The dive", "Dine below", "Dives and courses", "Villas", "Dive sites", "Conditions"],
    palette: [["#04192b", "Abyss navy"], ["#2ec4c0", "Lagoon turquoise"], ["#f0a868", "Golden-hour coral"], ["#f4ede1", "Pearl sand"]],
    fonts: [["Gloock", "Headings"], ["Mulish", "Text"], ["El Messiri", "Arabic headings"], ["Vazirmatn", "Arabic text"]],
    tone: "#0b3a52",
    ink: "#2ec4c0"
  },
  {
    slug: "saat-atelier",
    name: "Saat Atelier",
    type: "shop",
    business: "retail",
    kind: "Watchmaker",
    look: "3D watch film and configurator",
    style: "3d",
    tags: ["Online shop", "3D configurator", "Arabic switch"],
    line: "Scroll in through the crystal to the ticking movement, then build your own watch.",
    text: "A watch rests on a leather tray under a spotlight. Scroll and the camera circles the case, pushes in through the sapphire crystal, lifts the dial to show the movement ticking, takes every layer apart and turns to the engraved rotor. Then build your own in 3D and check out.",
    features: ["A 3D scroll film from the case to the beating movement", "An exploded view of every part, layer by layer", "Build your watch in 3D: metal, dial, numerals, hands, strap", "Caseback engraving drawn onto the 3D watch, and a wrist view", "Shop, bag and checkout with boutique pickup and fitting", "English and Arabic switch, with Arabic-Indic numerals"],
    sections: ["The film", "Collection", "Build yours", "Calibre", "Servicing", "Visit"],
    palette: [["#0e0d0c", "Obsidian"], ["#efe7d8", "Parchment"], ["#c9a56a", "Champagne gold"], ["#16233f", "Midnight dial"]],
    fonts: [["Gilda Display", "Headings and numerals"], ["Work Sans", "Text"], ["Amiri", "Arabic"]],
    tone: "#1c1a17",
    ink: "#c9a56a"
  },
  {
    slug: "husn-noor",
    name: "Husn Al Noor",
    type: "website",
    business: "culture",
    kind: "Heritage museum",
    look: "3D heritage walk-through",
    style: "3d",
    tags: ["3D walk-through", "Timed tickets", "Arabic switch"],
    line: "Walk into a fort at golden hour and pick a piece of the collection up.",
    text: "Scroll across the oasis road as the light turns gold, through a carved teak gate that swings open, across the courtyard and up into a lantern-lit tower. Lift any piece out of its case and turn it in your hands, then climb to the roof as night falls and book a timed ticket.",
    features: ["A 3D walk from the desert approach to the rooftop at night", "Carved gate doors that swing open as you scroll", "Lift five objects out of their cases and turn them in 3D", "Timed tickets with guided tour or audio guide", "Events, school visits and a plan-your-visit guide", "English and Arabic switch, written for both"],
    sections: ["The walk", "Tickets", "Collection", "What's on", "Story", "Visit"],
    palette: [["#e8d2ae", "Sarooj plaster"], ["#9a4a26", "Fort clay"], ["#f2a93b", "Lantern amber"], ["#141833", "Night indigo"]],
    fonts: [["Alegreya", "Headings"], ["Alegreya Sans", "Text"], ["Amiri", "Arabic headings"], ["Noto Naskh Arabic", "Arabic text"]],
    tone: "#4a2a18",
    ink: "#f2a93b"
  },
  {
    slug: "tannour-table",
    name: "Tannour",
    type: "website",
    business: "food",
    kind: "Chef's table restaurant",
    look: "3D fire-lit kitchen",
    style: "cinematic",
    tags: ["3D scroll film", "3D tasting menu", "Seat booking"],
    line: "Walk from the street into a fire-lit kitchen, then watch each course plate itself.",
    text: "Scroll from a quiet Muscat street through a glowing door, across the dining room and past the pass to a clay tannour oven, where the first course plates itself. Step through a seven-course menu in 3D that changes for dietary needs, pick a seat at the ten-seat counter and reserve.",
    features: ["A 3D scroll film from the street to the open kitchen", "A seven-course tasting menu in 3D you can turn", "Dishes that change for vegetarian, no nuts or no shellfish", "Pick your seat at the ten-seat counter in 3D", "Reservation with sittings, pairings and a live OMR total", "English and Arabic switch"],
    sections: ["The film", "Tasting menu", "Reserve", "The tannour", "Private room", "Gift cards"],
    palette: [["#121315", "Basalt"], ["#f2ebe0", "Linen"], ["#a9482b", "Clay"], ["#c9a05a", "Brass"]],
    fonts: [["Gloock", "Headings"], ["Schibsted Grotesk", "Text"], ["Markazi Text", "Arabic"]],
    tone: "#2a1610",
    ink: "#e8833a"
  },
  {
    slug: "falak-air",
    name: "Falak Airways",
    type: "website",
    business: "travel",
    kind: "Airline",
    look: "Cinematic 3D flight",
    style: "3d",
    tags: ["3D scroll film", "Seat selection", "Booking flow"],
    line: "Scroll from the sky through a window into the cabin, then pick your seat.",
    text: "Scroll and the camera flies alongside the aircraft at dusk, glides in through a window and walks the Business and Economy cabins. In the cutaway cabin any seat can be tapped to open it in 3D, from flat bed to tray table, and the chosen seat carries into a four-step booking that ends in a boarding pass.",
    features: ["A 3D scroll film from above the clouds, through a window, into the cabin", "72 seats you can open in 3D or pick on an accessible seat plan", "Window, aisle, extra legroom and Business filters", "Booking with fares, passengers, review and a drawn boarding pass", "Route map, cabin experience, loyalty club and flight status", "English and Arabic switch"],
    sections: ["The film", "Book", "Destinations", "Experience", "Falak Club", "Flight status"],
    palette: [["#0a1030", "Midnight"], ["#1b2a6b", "Twilight"], ["#f4efe6", "Pearl"], ["#d8b97f", "Champagne"]],
    fonts: [["Encode Sans Expanded", "Headings"], ["Outfit", "Text"], ["Red Hat Mono", "Codes and prices"], ["Almarai", "Arabic"]],
    tone: "#1b2a6b",
    ink: "#d8b97f"
  },
  {
    slug: "manara-heights",
    name: "Manara Heights",
    type: "website",
    business: "property",
    kind: "Apartment building",
    look: "3D walk-in apartments",
    style: "3d",
    tags: ["3D walk-through", "Live availability", "Arabic switch"],
    line: "A glowing tower you scroll up, then walk into an apartment.",
    text: "Lit windows are homes still for sale. Scroll up the building at blue hour, glide through a lit window and walk room to room inside a furnished apartment, switching lights, finishes and day or night as you go. Then floor plans, a floor picker, a payment plan and viewing booking.",
    features: ["3D tower where lit windows are apartments for sale", "Scroll through the glass into a furnished apartment", "Light switches, day and night, curtains and three finishes", "Five apartment types with drawn floor plans and a floor picker", "Payment plan calculator and viewing booking", "English and Arabic switch"],
    sections: ["The tour", "Apartments", "Floors", "Payment plan", "Location", "Book a viewing"],
    palette: [["#0c1730", "Dusk navy"], ["#ede4d3", "Sand"], ["#1f6d69", "Lagoon teal"], ["#ffc47a", "Window glow"]],
    fonts: [["Outfit", "Headings"], ["Readex Pro", "Text and Arabic"]],
    tone: "#1a2a4a",
    ink: "#ffc47a"
  },
  {
    slug: "sahra-retreat",
    name: "Sahra Retreat",
    type: "website",
    business: "hospitality",
    kind: "Desert resort",
    look: "Cinematic and immersive",
    style: "cinematic",
    tags: ["3D scroll film", "Arabic switch", "Live booking"],
    line: "A desert camp site that plays like a film, from sunset to stars.",
    text: "Scroll and the sun sets over real-time 3D dunes, the stars come out and the camera glides into camp. Guests pick a tent or villa, add experiences, explore tonight\u2019s sky and book with a live price, in English or Arabic.",
    features: ["3D dunes that turn from sunset to starry night as you scroll", "Tent and villa picker with nightly rates and what\u2019s included", "Experiences and spa treatments you add to your stay", "Live star map of tonight\u2019s sky with Arabic star names", "Booking with a date calendar, availability and a live OMR total", "English and Arabic switch with right-to-left layout"],
    sections: ["The film", "Tents and villas", "Experiences", "Tonight\u2019s sky", "Dining", "Spa", "Booking"],
    palette: [["#f3a86f", "Apricot dusk"], ["#1d1a4a", "Indigo night"], ["#0b0a22", "Midnight"], ["#f7f0e3", "Starlight"]],
    fonts: [["Italiana", "Headings"], ["Albert Sans", "Text"], ["Reem Kufi", "Arabic headings"], ["Tajawal", "Arabic text"]],
    tone: "#3a2440",
    ink: "#f3a86f"
  },
  {
    slug: "lulu-salon",
    name: "Lulu",
    type: "app",
    business: "beauty",
    kind: "Salon booking app",
    look: "Soft 3D clay",
    style: "clay",
    tags: ["App", "Try a look", "Booking"],
    line: "A squishy pastel salon app where you try a look, then book it.",
    text: "Clients try nail shapes, hair colours and lip shades on a drawn hand and face, then book that look in one tap with the right stylist and time. Glossy 3D clay shapes squish when tapped, and on a laptop it becomes a full web app.",
    features: ["Try a look: nails, hair, lips and brows that change live", "Book a saved look in one tap with the right stylist", "Services, stylists, a 14-day strip and real time slots", "Visits with reschedule, cancel and book again", "Loyalty pearls and a gift card designer", "3D clay shapes that squish when tapped"],
    sections: ["Welcome", "Home", "Book", "Try a look", "Visits", "Profile"],
    palette: [["#c8b4f4", "Lilac clay"], ["#ffc4a3", "Peach clay"], ["#b2e8d2", "Mint clay"], ["#fcf8f5", "Pearl"]],
    fonts: [["Bagel Fat One", "Headings and numbers"], ["Rubik", "App text"]],
    tone: "#e6dcfb",
    ink: "#6a4bd1"
  },
  {
    slug: "kinetic-press",
    name: "Kinetic Press",
    type: "app",
    business: "design",
    kind: "Motion studio",
    look: "Kinetic poster archive",
    style: "motion",
    tags: ["Poster archive", "Motion editor", "Video export"],
    line: "Turn a still print into a moving edition.",
    text: "Browse nine original poster editions, direct seven motion scores, import your own artwork and export a still or a four-second loop.",
    features: ["Nine original prints and seven motion scores", "Scroll-driven print archive and interactive optical effects", "Local image import, titles, paper colours and playback speed", "Square, portrait and widescreen PNG or motion exports", "Counting loader, chapter rail, and headings whose letters scatter and assemble", "Prices that roll like a counter when you switch quantity"],
    sections: ["Archive", "Motion scores", "Cutting table", "Direction desk", "Output room", "Prices"],
    palette: [["#f5f5f7", "Stock"], ["#171719", "Ink"], ["#ecff59", "Acid"]],
    fonts: [["Geist", "Display and interface"]],
    tone: "#f5f5f7",
    ink: "#171719"
  },
  {
    slug: "qamar-motors",
    name: "Qamar Motors",
    type: "website",
    business: "automotive",
    kind: "Car rental",
    look: "3D showroom",
    style: "3d",
    tags: ["3D configurator", "Rental builder", "Lease calculator"],
    line: "A night showroom where you spec a 3D car, then rent it.",
    text: "A real-time 3D car you can turn, repaint, change the wheels and switch the lights on. Below it, a fleet with compare, a step-by-step rental builder that totals the price in OMR as you go, and a lease calculator with an animated chart.",
    features: ["3D car you can turn, repaint and light up", "Wheels, interior and four camera views", "Fleet filters and a side-by-side compare", "Rental builder with insurance, extras and a live OMR total", "Lease calculator with an animated chart", "Branches with open-now status and a chat button"],
    sections: ["3D showroom", "Fleet and compare", "Rent", "Lease", "Branches", "Questions"],
    palette: [["#0b0d10", "Graphite"], ["#2a3038", "Gunmetal"], ["#d5dbe3", "Chrome silver"], ["#ff5b2e", "Ignition orange"]],
    fonts: [["Michroma", "Headings and prices"], ["Titillium Web", "Text"], ["Azeret Mono", "Specs and labels"]],
    tone: "#2a3038",
    ink: "#ff5b2e"
  },
  {
    slug: "mirage-fest",
    name: "Mirage Fest",
    type: "shop",
    business: "events",
    kind: "Music festival",
    look: "Psychedelic and generative",
    style: "psychedelic",
    tags: ["Visuals that react to music", "Tickets", "Merch"],
    line: "A festival shop where the whole site pulses to the music.",
    text: "A liquid chrome background follows your pointer and pulses to a music loop made live in the browser. Preview any act to change the sound, star sets to build your schedule, then buy tickets, add-ons and merch through a full checkout with an e-ticket.",
    features: ["Moving background that reacts to the pointer and the music", "A music loop made in the browser, with a preview for every act", "Timetable that builds My schedule and warns about clashes", "Tickets with stock bars, add-ons and a merch shop", "Checkout with promo codes and an e-ticket", "Festival map with tappable pins"],
    sections: ["Hero and countdown", "The festival", "Line-up and timetable", "Tickets", "Merch", "Map and questions"],
    palette: [["#0b0618", "Midnight ink"], ["#3ef2d0", "Mirage teal"], ["#c9b8ff", "Chrome lilac"], ["#ff4fb8", "Sunset magenta"]],
    fonts: [["Unbounded", "Headings"], ["Space Grotesk", "Text"], ["Syne Mono", "Labels and times"]],
    tone: "#2a0f3a",
    ink: "#3ef2d0"
  },
  {
    slug: "forma-studio",
    name: "Forma",
    type: "website",
    business: "design",
    kind: "Architecture studio",
    look: "Architectural monochrome",
    style: "monochrome",
    tags: ["3D build on scroll", "Before and after", "Fee estimator"],
    line: "An architect\u2019s site where a house builds itself as you scroll.",
    text: "Scrolling assembles a 3D courtyard house, from blueprint lines to a lit building at dusk, with markers that explain how it stays cool. Then a project index with before and after views, a process timeline and a fee estimator that leads into a consultation.",
    features: ["3D house that builds itself as you scroll", "Markers that explain shade, airflow and the courtyard", "Project index with drawn plans and a before and after slider", "Fee estimator in OMR that leads into a consultation", "Process timeline, team and journal"],
    sections: ["The build", "Studio", "Projects", "Process", "Plan your project", "Team", "Journal"],
    palette: [["#f2f0eb", "Chalk"], ["#d6d2ca", "Concrete"], ["#151514", "Graphite"], ["#b4532a", "Terracotta"]],
    fonts: [["Epilogue", "Headings and numerals"], ["Albert Sans", "Text"], ["Azeret Mono", "Blueprint labels"]],
    tone: "#d6d2ca",
    ink: "#151514"
  },
  {
    slug: "side-a",
    name: "Side A",
    type: "app",
    business: "leisure",
    kind: "Record studio",
    look: "Independent record workshop",
    style: "retro",
    tags: ["Beat machine", "Cover designer", "WAV export"],
    line: "Make a beat, design the sleeve and take the record home.",
    text: "Build a sixteen-step beat, audition it on a moving turntable, design a record sleeve and download your audio and cover artwork.",
    features: ["Four instruments and sixteen editable steps", "Three original starting grooves and sleeve illustrations", "Editable tempo, release title and artist", "Local session saving, WAV and PNG exports"],
    sections: ["Turntable", "Record crate", "Beat desk", "Pressing room"],
    palette: [["#f4f0df", "Paper"], ["#f05a31", "Persimmon"], ["#222620", "Vinyl"]],
    fonts: [["Geist", "Interface"], ["Georgia", "Display accent"]],
    tone: "#e4d4ae",
    ink: "#b13820"
  },
  {
    slug: "bloom-bay",
    name: "Bloom & Bay",
    type: "shop",
    business: "retail",
    kind: "Florist",
    look: "Organic and hand-made",
    style: "organic",
    tags: ["Bouquet builder", "Same-day slots", "Subscriptions"],
    line: "A florist shop where you build your own bouquet, stem by stem.",
    text: "Hand-drawn flowers that sway. Visitors build a bouquet by picking and dragging stems, choose paper, ribbon and size, and write the card, then check out with a same-day delivery slot. A full shop, weekly subscriptions and a care guide complete it.",
    features: ["Bouquet studio: pick, drag and arrange swaying flowers", "Card message with a live handwritten preview", "Shop with filters, search, wishlist and quick view", "Same-day delivery slots with a 2pm cut-off", "Checkout with cash or card on delivery", "Weekly flower subscriptions"],
    sections: ["Hero", "Occasions", "Shop", "Bouquet studio", "Subscriptions", "Care guide", "Visit"],
    palette: [["#f7f0e6", "Rice paper"], ["#f3d4c8", "Blush petal"], ["#46604a", "Deep sage"], ["#9c4327", "Terracotta"]],
    fonts: [["Young Serif", "Headings and prices"], ["Caveat", "Handwritten notes"], ["Karla", "Text"]],
    tone: "#f3d4c8",
    ink: "#9c4327"
  },
  {
    slug: "harf-learn",
    name: "Harf",
    type: "app",
    business: "education",
    kind: "Kids learning app",
    look: "Gamified and joyful",
    style: "gamified",
    tags: ["App", "Letter tracing", "Arabic and English"],
    line: "A learning app where kids trace letters and collect stickers.",
    text: "Kids trace Arabic letters and get stars for accuracy, match pictures to words and pick what they hear, along a winding lesson map. XP, streaks, a friendly league and a sticker book keep them coming back, and parents get progress and time limits.",
    features: ["Trace Arabic letters with a finger, scored with stars", "Matching and listening games in Arabic and English", "Lesson map, XP, daily streak and quests", "League, sticker book and a mascot that reacts", "Parents area with progress, time limits and plans"],
    sections: ["Welcome", "Learn", "Practice", "League", "Rewards", "Parents"],
    palette: [["#36a9f4", "Sky blue"], ["#ffc93c", "Sunflower"], ["#5bc94b", "Grass green"], ["#ff6f5b", "Coral"]],
    fonts: [["Lilita One", "Headings and buttons"], ["Lexend", "Text"], ["Lalezar", "Arabic letters"]],
    tone: "#cfeafd",
    ink: "#1c2b4b"
  },
  {
    slug: "orbit-audio",
    name: "Orbit Audio",
    type: "website",
    business: "retail",
    kind: "Product launch",
    look: "3D and futuristic",
    style: "3d",
    tags: ["Real-time 3D", "Colour configurator", "Pre-order"],
    line: "A product launch where the product turns in your hand.",
    text: "Headphones built in real-time 3D that you can drag around. As you scroll, the camera flies to each feature, the finish changes colour live, and the page ends in a pre-order.",
    features: ["3D product you can drag and turn", "Scroll story that flies to each feature", "Finish picker that recolours the 3D model live", "Pre-order with Muscat delivery areas and a live total", "Specs, comparison table and questions", "Drawn fallback when 3D is not available"],
    sections: ["3D hero", "Feature story", "Finishes", "In the box", "Specs", "Questions", "Pre-order"],
    palette: [["#0c0d10", "Graphite"], ["#191c22", "Carbon"], ["#6ae4ff", "Ion"], ["#e9ecf1", "Mist"]],
    fonts: [["Sora", "Headings"], ["Inter Tight", "Text"], ["JetBrains Mono", "Labels and specs"]],
    tone: "#1c2a33",
    ink: "#6ae4ff"
  },
  {
    slug: "mawj-eats",
    name: "Mawj Eats",
    type: "app",
    business: "food",
    kind: "Food delivery app",
    look: "Vibrant app",
    style: "vibrant",
    tags: ["App", "Live tracking", "Basket"],
    line: "A delivery app with a rider you can watch on the map.",
    text: "A full food delivery app: restaurants, menus with options, a basket and checkout, then a live map with the rider on the way. On a phone it is the app with a tab bar; on a laptop it becomes a three-column web app.",
    features: ["Phone app with a bottom tab bar and swipe-down sheets", "Restaurants with filters, menus and item options", "Basket with tips, notes, scheduling and promo codes", "Live map with the rider moving and an arrival countdown", "Order history, favourites and a working dark mode"],
    sections: ["Home feed", "Restaurant and menu", "Basket and checkout", "Live tracking", "Orders", "Favourites", "Profile"],
    palette: [["#ff5a3c", "Tomato"], ["#3b0f45", "Deep plum"], ["#ffb627", "Mango"], ["#fff5ef", "Cream"]],
    fonts: [["Gabarito", "Headings"], ["Onest", "App text"]],
    tone: "#ff5a3c",
    ink: "#3b0f45"
  },
  {
    slug: "loudhouse-studio",
    name: "Loudhouse Studio",
    type: "website",
    business: "agency",
    kind: "Creative agency",
    look: "Kinetic and loud",
    style: "motion",
    tags: ["Kinetic type", "Custom cursor", "Case studies"],
    line: "A studio site where the letters move towards your cursor.",
    text: "Giant letters that stretch towards the pointer, marquees that follow your scroll and a cursor that turns into \u201CView\u201D over the work. Visitors filter the projects, open full case studies and send a brief.",
    features: ["Headline letters that stretch towards the pointer", "Custom cursor that grows over the work", "Project filter with full-screen case studies", "Scroll-lit manifesto and a sideways services section", "Brief form with budget chips"],
    sections: ["Kinetic hero", "Selected work", "Manifesto", "What we make", "Services and prices", "Process", "Brief form"],
    palette: [["#f1eee6", "Paper"], ["#0d0d0d", "Ink"], ["#c6ff1a", "Volt"], ["#57544c", "Graphite"]],
    fonts: [["Anybody", "Moving headings"], ["Instrument Sans", "Text"], ["Space Mono", "Labels"]],
    tone: "#c6ff1a",
    ink: "#0d0d0d"
  },
  {
    slug: "souq-fresh",
    name: "Souq Fresh",
    type: "shop",
    business: "retail",
    kind: "Grocery store",
    look: "Fresh and friendly",
    style: "fresh",
    tags: ["Online shop", "Delivery slots", "Recipes"],
    line: "A grocery shop that delivers in 30 minutes.",
    text: "A cheerful grocery store with drawn produce, steppers on every card and items that fly into the basket. Shoppers pick their Muscat area, choose a delivery slot, add whole recipes in one tap and follow the order to the door.",
    features: ["Delivery area picker that updates time and fee", "Quantity steppers and fly-to-basket on every product", "Recipes that add all their ingredients in one tap", "Weekly basket builder with a saving", "Four-step checkout and an animated order tracker"],
    sections: ["Hero with delivery area", "Aisles", "Deals of the day", "Shop", "Weekly basket", "Recipes", "How it works"],
    palette: [["#ffffff", "Crisp white"], ["#1e7f45", "Leaf green"], ["#ffc23d", "Mango"], ["#e6452e", "Tomato"]],
    fonts: [["Bricolage Grotesque", "Headings"], ["Figtree", "Text"], ["Baloo Bhaijaan 2", "Arabic labels"]],
    tone: "#e3f3e6",
    ink: "#1e7f45"
  },
  {
    slug: "jelly-jump",
    name: "Jelly Jump",
    type: "website",
    business: "leisure",
    kind: "Family attraction",
    look: "Playful and fun",
    style: "playful",
    tags: ["Mini-game", "Party builder", "Tickets"],
    line: "A family fun site with a game that wins a discount.",
    text: "Bouncy jelly characters that giggle when tapped, and a 20-second catch game whose prize code works at checkout. Families plan a birthday party with a live price and book tickets for a time slot.",
    features: ["Characters that react when tapped", "Built-in game with a discount code prize", "Birthday party builder with a live OMR total", "Ticket booking by day and time slot", "Play zones filtered by age"],
    sections: ["Bouncy hero", "Play zones", "Bounce Catch game", "Party builder", "Tickets", "For parents", "Questions and visit"],
    palette: [["#ff5fa2", "Bubblegum"], ["#6a2cd8", "Grape"], ["#ffd23f", "Lemon"], ["#33d6a6", "Mint"]],
    fonts: [["Fredoka", "Headings and buttons"], ["Nunito", "Text"]],
    tone: "#ffd23f",
    ink: "#2b1650"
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
    slug: "falaj-pay",
    name: "Falaj Pay",
    type: "app",
    business: "finance",
    kind: "Finance app",
    look: "Glass and fluid",
    style: "glass",
    tags: ["App", "3D card", "Charts"],
    line: "A money app made of frosted glass.",
    text: "Frosted glass panels over a slow aurora. People check their balance, tilt their virtual card, slide to send money, fill savings goals and read their spending charts. A phone app on small screens, a dashboard on large ones.",
    features: ["Virtual card that tilts in 3D, freezes and changes colour", "Slide-to-send payments that update the balance", "Savings goals with progress rings", "Spending charts, a category donut and budget alerts", "Bill splitter"],
    sections: ["Home", "Cards", "Send", "Goals", "Insights"],
    palette: [["#5b3fd6", "Violet"], ["#0d9488", "Lagoon teal"], ["#fb9a6b", "Aurora peach"], ["#15193a", "Midnight ink"]],
    fonts: [["Urbanist", "Headings and numbers"], ["Figtree", "App text"]],
    tone: "#dcd6ff",
    ink: "#5b3fd6"
  },
  {
    slug: "wadi-trails",
    name: "Wadi Trails",
    type: "website",
    business: "travel",
    kind: "Tour company",
    look: "Adventurous and immersive",
    style: "3d",
    tags: ["3D landscape", "Route map", "Trip builder"],
    line: "A tour site that flies you through a 3D wadi.",
    text: "A live 3D canyon with palms and turquoise pools opens the page. Travellers filter the tours, watch each route draw itself on the map, read the day-by-day plan and price their trip in rials.",
    features: ["Live 3D wadi landscape that follows the pointer", "Tour filters by landscape, effort and length", "Route map that draws each trip with its stops", "Day-by-day itineraries", "Trip builder with a live OMR price and group saving"],
    sections: ["3D hero", "Tours", "Route map", "Itinerary", "Trip builder", "Safety and packing", "Reviews"],
    palette: [["#1c140e", "Basalt"], ["#f2e5cf", "Dune sand"], ["#e07a3c", "Ochre"], ["#3fcfc1", "Wadi turquoise"]],
    fonts: [["Big Shoulders Display", "Headings"], ["Instrument Serif", "Accent words"], ["Hanken Grotesk", "Text"]],
    tone: "#3a2216",
    ink: "#e07a3c"
  },
  {
    slug: "oud-amber",
    name: "Oud & Amber",
    type: "shop",
    business: "retail",
    kind: "Perfume shop",
    look: "Luxury and sensual",
    style: "luxury",
    tags: ["Online shop", "Real-time 3D", "Scent finder"],
    line: "A perfume house with a 3D bottle you can turn.",
    text: "Candle-lit oxblood and gold, drifting smoke and a glass bottle in real-time 3D. Shoppers find their scent with a short quiz, engrave a gift with a live label preview and check out in four steps.",
    features: ["3D glass bottle you can turn, refilled when you pick a scent", "Scent finder quiz that adds its matches to the bag", "Shop with scent families, sizes and a scent pyramid", "Engraving and gift wrap with a live preview", "Bag with promo codes and a four-step checkout"],
    sections: ["3D hero", "Collections", "Shop", "Scent finder", "Gift studio", "Craft", "Boutique"],
    palette: [["#260910", "Oxblood"], ["#6a1a2c", "Wine"], ["#f0a64a", "Amber light"], ["#d9b36c", "Gold leaf"]],
    fonts: [["DM Serif Display", "Headings"], ["Jost", "Text"], ["Marcellus", "Engraved labels"]],
    tone: "#3a1018",
    ink: "#d9b36c"
  },
  {
    slug: "circuit-lab",
    name: "Circuit Lab",
    type: "shop",
    business: "retail",
    kind: "Electronics store",
    look: "Brutalist and techy",
    style: "brutalist",
    tags: ["Online shop", "Compare", "Setup builder"],
    line: "A loud electronics shop that reads like a spec sheet.",
    text: "Thick borders, hard shadows and every device drawn in code. Shoppers filter by real specs, compare three products side by side, build a desk setup for a bundle price and check out.",
    features: ["Product drop with a live countdown and stock bar", "Filters by brand, price and specs, with search as you type", "Compare up to three products, differences highlighted", "Desk setup builder with bundle discounts", "Product options, delivery dates and warranty add-ons"],
    sections: ["Drop hero", "Categories", "Catalog", "Desk builder", "The lab", "Visit"],
    palette: [["#efede6", "Paper"], ["#0e0e10", "Ink"], ["#ff5b14", "Signal orange"], ["#2433ff", "Electric blue"]],
    fonts: [["Archivo", "Headings"], ["IBM Plex Mono", "Specs and prices"]],
    tone: "#ff5b14",
    ink: "#0e0e10"
  },
  {
    slug: "karak-club",
    name: "Karak Club",
    type: "website",
    business: "food",
    kind: "Caf\xE9",
    look: "Retro and fun",
    style: "retro",
    tags: ["Drink builder", "Order ahead", "Stamp card"],
    line: "A retro caf\xE9 where you mix your own karak.",
    text: "Explore four signature flavours, browse the photo menu and watch your own karak pour as you customise it. Collect stamps, spin for a deal and choose a Muscat branch for pickup.",
    features: ["Interactive karak flavour selector", "Build-your-karak mixer with a live price", "Order ahead for pickup with branch hours in Muscat time", "Stamp card and a deal wheel", "Events with seat saving"],
    sections: ["Hero", "Menu", "Build your karak", "The club", "Order ahead", "Events", "Branches"],
    palette: [["#351707", "Brew brown"], ["#f7931e", "Saffron"], ["#8db64a", "Cardamom"], ["#fff4de", "Cream"]],
    fonts: [["Shrikhand", "Headings"], ["DM Sans", "Text"], ["Silkscreen", "Retro labels"]],
    tone: "#f7931e",
    ink: "#351707"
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
    "text": "Travel between Muscat, Kyoto and Z\xFCrich through a collection of analog clocks. Each dial has its own finish, engraving and local time.",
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
    slug: "atelier-noon",
    name: "Atelier Noon",
    type: "website",
    business: "retail",
    kind: "Fashion boutique",
    look: "Editorial and minimal",
    style: "editorial",
    tags: ["Lookbook", "Shop and bag", "Appointments"],
    line: "A boutique that reads like a fashion magazine.",
    text: "Fine serif type, drawn garments and lots of quiet space. The lookbook moves sideways as you scroll, the shop has quick view and a bag, and clients can book a private styling appointment.",
    features: ["Lookbook that scrolls sideways", "Shop with filters, sorting and colour swatches", "Quick view with sizes and sold-out sizes", "Bag with OMR totals and a free-delivery bar", "Private styling booking"],
    sections: ["Editorial hero", "Lookbook", "Shop", "The atelier", "Private styling", "Newsletter"],
    palette: [["#f4efe6", "Ivory"], ["#161412", "Ink"], ["#8b4a3a", "Clay"], ["#e8dfd0", "Sand"]],
    fonts: [["Bodoni Moda", "Headings"], ["Hanken Grotesk", "Text"]],
    tone: "#e8dfd0",
    ink: "#8b4a3a"
  },
  {
    slug: "tally-desk",
    name: "Tally Desk",
    type: "website",
    business: "software",
    kind: "Software company",
    look: "Clean Swiss minimal",
    style: "minimal",
    tags: ["Product demo", "Pricing", "Arabic switch"],
    line: "A software site with the product working in the hero.",
    text: "A strict grid, lots of white and one red accent. Visitors build a real invoice in the hero, switch the top of the page to Arabic, find their plan with a slider and work out the time they would save.",
    features: ["Invoice builder in the hero with VAT and Draft, Sent and Paid", "Arabic and English switch with right-to-left layout", "Pricing finder slider and comparison table", "Time-saved calculator", "Free trial and book-a-demo forms"],
    sections: ["Hero with live product", "Features", "Time saved", "Pricing", "Integrations", "What\u2019s new", "Questions", "Get started"],
    palette: [["#ffffff", "Paper white"], ["#111113", "Ink"], ["#d9230f", "Signal red"], ["#f4f4f1", "Fog"]],
    fonts: [["Geist", "Headings and text"], ["Geist Mono", "Labels and figures"], ["IBM Plex Sans Arabic", "Arabic"]],
    tone: "#f4f4f1",
    ink: "#d9230f"
  },
  {
    slug: "pulse-yard",
    name: "Pulse Yard",
    type: "website",
    business: "fitness",
    kind: "Gym",
    look: "Neon and energetic",
    style: "neon",
    tags: ["Live timetable", "Goal quiz", "Free trial"],
    line: "A gym site with a heartbeat and a class starting soon.",
    text: "Glowing neon on black, a live heartbeat and countdowns to the next classes in Muscat time. Members filter the week\u2019s timetable, reserve a spot, take a goal quiz and claim a free trial day.",
    features: ["Classes starting soon with live countdowns", "Weekly timetable with filters and reservations", "Three-question quiz that suggests a plan", "Monthly and yearly prices with a compare table", "Free trial day booking"],
    sections: ["Neon hero", "Timetable", "Find your plan", "Membership", "Coaches", "How busy it is", "Free trial", "Visit"],
    palette: [["#07080a", "Night floor"], ["#c6ff1a", "Acid lime"], ["#ff2e88", "Hot magenta"], ["#22e3ff", "Volt cyan"]],
    fonts: [["Big Shoulders Display", "Headings"], ["Barlow", "Text"], ["JetBrains Mono", "Times and labels"]],
    tone: "#1a1f0a",
    ink: "#c6ff1a"
  },
  {
    slug: "ember-saffron",
    name: "Ember & Saffron",
    type: "website",
    business: "food",
    kind: "Restaurant",
    look: "Bold and warm",
    style: "bold",
    tags: ["Menu filters", "WhatsApp booking"],
    line: "A charcoal grill with a menu that does the selling.",
    text: "Big, hungry type, drawn dishes and a menu you can filter. Guests pick a date, time and party size, and the booking lands in WhatsApp ready to send.",
    features: ["Menu tabs with vegetarian and spicy filters", "Open now status in Muscat time", "Table booking that ends in WhatsApp", "Opening hours with today highlighted", "Moving dish ticker"],
    sections: ["Hero with tonight\u2019s hours", "Signature dishes", "Full menu", "Story and the room", "Booking", "Hours and map"],
    palette: [["#1b1512", "Charcoal"], ["#f6ead7", "Cream"], ["#f2a516", "Saffron"], ["#d9431e", "Ember"]],
    fonts: [["Fraunces", "Headings"], ["Manrope", "Text"]],
    tone: "#f2a516",
    ink: "#1b1512"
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
    slug: "calma-dental",
    name: "Calma Dental",
    type: "website",
    business: "health",
    kind: "Dental clinic",
    look: "Clean and calm",
    style: "calm",
    tags: ["Online booking", "Price list"],
    line: "A clinic site that puts nervous patients at ease.",
    text: "Soft colours, plenty of space and prices shown up front. Patients book in three short steps and see the next free slot before they scroll.",
    features: ["Three-step booking with taken slots greyed out", "Next free slot in the hero", "Treatments with \u201Cfrom\u201D prices", "Team cards with languages spoken", "Questions that open and close"],
    sections: ["Hero with next free slot", "Treatments and prices", "Why choose us", "The team", "Booking", "Questions", "Visit"],
    palette: [["#f4faf8", "Mist"], ["#e3f3ee", "Mint"], ["#0f5c5a", "Deep teal"], ["#ff8a6b", "Coral"]],
    fonts: [["Plus Jakarta Sans", "Headings and text"]],
    tone: "#cdeae1",
    ink: "#0f5c5a"
  },
  {
    slug: "sablon-residences",
    name: "Sablon Residences",
    type: "website",
    business: "property",
    kind: "Real estate",
    look: "Dark and luxurious",
    style: "dark",
    tags: ["Floor plans", "Unit filters"],
    line: "A launch site for homes that sell on the view.",
    text: "Night colours, gold details and slow, quiet motion. Buyers filter the residences, explore each floor plan room by room, and request a private viewing.",
    features: ["Residences filtered by bedrooms and view", "Floor plans you explore room by room", "Payment plan by construction milestone", "Private viewing form linked to each home", "Drawn sunset skyline"],
    sections: ["Hero at sunset", "The idea", "Residences", "Floor plans", "Amenities", "Payment plan", "Location", "Private viewing"],
    palette: [["#0c0b0a", "Night"], ["#1c1915", "Stone"], ["#c9a96e", "Champagne"], ["#ece5d8", "Ivory"]],
    fonts: [["Cormorant", "Headings"], ["Manrope", "Text"]],
    tone: "#2a2420",
    ink: "#c9a96e"
  }
];
var templateCount = templates.length;

// app/insights/enquiry-sources.ts
var services = {
  seo: ["SEO & local search", "SEO Optimization"],
  "google-ads": ["Google Ads", "Google ADS management"],
  "meta-ads": ["Meta & social ads", "Social Media Marketing"],
  "social-media": ["Social media", "Social Media Marketing"],
  creative: ["Design & content", "Graphic Design"],
  video: ["Video & reels", "Other"],
  websites: ["Website", "Other"],
  analytics: ["Analytics & tracking", "Consultation"],
  ai: ["AI & automation", "Other"],
  strategy: ["Strategy", "Consultation"],
  consultation: ["Consultation", "Consultation"],
  apps: ["Apps & internal tools", "Other"],
  "other-project": ["Other project", "Other"],
  content: ["Design or video \xB7 legacy", "Graphic Design"],
  other: ["Unspecified / legacy", "Other"]
};
var serviceInfo = (id) => Object.hasOwn(services, id) ? services[id] : void 0;
var catalogue = /* @__PURE__ */ new Map();
function register(type, id, name, ...paths) {
  for (const path of paths)
    catalogue.set(path, { source_type: type, source_id: id, source_name: name, source_path: path });
}
for (const template of templates) {
  const path = "/templates/" + template.slug + "/";
  register("template", template.slug, template.name, path);
  catalogue.set(path + "demo/", catalogue.get(path));
}
register("template", "templates", "Template gallery", "/templates/");
register("work", "work", "Work portfolio", "/work/");
var offers = [
  "strategy",
  "websites",
  "creative",
  "google-ads",
  "meta-ads",
  "social-media",
  "video",
  "ai",
  "seo",
  "analytics"
];
for (const id of offers) register("service", id, services[id][0], "/services/#" + id);
register("service", "services", "Services", "/services/");
register("service", "seo", services.seo[0], "/seo-expert-oman/", "/ar/seo-oman/");
for (const id of ["google-ads", "social-media"])
  register("service", id, services[id][0], "/" + id + "-oman/", "/ar/" + id + "-oman/");
register("work", "kanakku", "Kanakku", "/work/#app-kanakku");
register("work", "showroom-staff-app", "Showroom staff app", "/work/showroom-staff-app/", "/work/#app-staff");
register(
  "work",
  "bella-oman-national-day",
  "Bella Oman National Day",
  "/work/bella-oman-national-day/",
  "/ar/work/bella-oman-national-day/"
);
register("work", "foundry", "Foundry", "/work/foundry/");
register("work", "noctiluca", "Noctiluca", "/work/noctiluca/");
var muscatGuideSlug = "local-seo-muscat-businesses";
var muscatGuidePaths = [`/blog/${muscatGuideSlug}/`, `/ar/blog/${muscatGuideSlug}/`];
var muscatAuditExamples = {
  "restaurant-maps-audit": "Muscat restaurant Google Maps audit",
  "shop-seo-audit": "Muscat jewellery shop SEO audit"
};
register("insight", muscatGuideSlug, "Muscat local SEO guide", ...muscatGuidePaths);
for (const [id, name] of Object.entries(muscatAuditExamples))
  register("insight", id, name, ...muscatGuidePaths.map((path) => path + "#" + id));
register("diagnostic", "growth-diagnostic", "Growth check-up", "/growth-diagnostic/");
register(
  "tool",
  "google-ads-calculator",
  "Google Ads calculator",
  "/tools/google-ads-calculator/",
  "/ar/tools/google-ads-calculator/"
);
register("region", "gcc", "GCC guides", "/gcc/", "/ar/gcc/");
for (const [id, name] of Object.entries({
  oman: "Oman",
  uae: "United Arab Emirates",
  ksa: "Saudi Arabia",
  qatar: "Qatar",
  kuwait: "Kuwait",
  bahrain: "Bahrain"
})) {
  register("region", id, name, "/gcc/" + id + "/");
  register("region", id, name, id === "oman" ? "/ar/gcc/oman/" : "/ar/" + id + "/");
}
function sourceFields(input, referrer) {
  const handoff = typeof input.source_item === "string" ? catalogue.get(input.source_item) : void 0;
  const source = handoff ?? catalogue.get(referrer);
  const result = source ? { ...source, source_basis: handoff ? "handoff" : "referrer" } : { source_type: "unknown" };
  if (source?.source_type === "service" && source.source_id === "services" && typeof input.service_mix === "string") {
    const ids = [...new Set(input.service_mix.split(","))];
    if (ids.length > 1 && ids.length <= offers.length && ids.every((id) => offers.includes(id)))
      result.service_mix = ids.join(",");
  }
  return result;
}

// app/insights/enquiries.ts
var SHEET_ID = "1DJQG8YA4keIZ7mB8Esd6zrrapjdUwPTZk9Xfioe7hNA";
var SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit#gid=599293004`;
var uuid = (v) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(v));
var text = (v, max) => String(v || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max);
function isTestEnquiry(details) {
  return qaName.test(details.name || "") || qaMessage.test(details.message || "");
}
async function enquiryStore(path, method = "GET", body, prefer) {
  const result = await enquiryResponse(path, method, body, prefer);
  if (!result.ok) throw new Error("Enquiry storage is temporarily unavailable.");
  return result.status === 204 ? null : result.json();
}
async function loadEnquiries() {
  return { generatedAt: (/* @__PURE__ */ new Date()).toISOString(), source: "Private website inbox", rows: (await enquiryStore("?select=*&order=created_at.desc&limit=500")).filter((row) => !isTestEnquiry(row.details || {})), limit: 500, sheetUrl: SHEET_URL };
}
async function updateEnquiry(input) {
  if (!uuid(input.id) || !["new", "read", "contacted", "qualified", "won", "lost", "spam"].includes(String(input.status))) throw new Error("Invalid enquiry update.");
  const query = new URLSearchParams({ id: "eq." + input.id });
  if (input.expectedUpdatedAt !== void 0) {
    const version = String(input.expectedUpdatedAt);
    if (!/^\d{4}-\d{2}-\d{2}T[0-9:.+-]+Z?$/.test(version) || !Number.isFinite(Date.parse(version))) throw new Error("Invalid enquiry version.");
    query.set("updated_at", "eq." + version);
  }
  return enquiryStore("?" + query, "PATCH", { status: input.status, notes: text(input.notes, 2e3), updated_at: (/* @__PURE__ */ new Date()).toISOString() }, "return=representation");
}
async function readSheetValues(token, cells) {
  const range = encodeURIComponent("'Form responses 1'!" + cells);
  const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!response.ok) throw new Error(response.status === 403 ? "Check the Sheets API and read access to the response sheet, then reconnect Google." : response.status === 401 ? "Sign in again to read the response sheet." : "The response sheet could not be read. Try again later.");
  const data = await response.json();
  if (!data.range && !Array.isArray(data.values)) throw new Error("Google Sheets returned an incomplete response.");
  return data.values || [];
}
function sheetSnapshot(values) {
  const rows = [], rowNumbers = [];
  values.slice(1).forEach((row, i) => {
    if (row.some((value) => String(value ?? "").trim() !== "")) {
      rows.push(row);
      rowNumbers.push(i + 2);
    }
  });
  return { generatedAt: (/* @__PURE__ */ new Date()).toISOString(), source: "Contacts Us 2 (Responses)", sheetUrl: SHEET_URL, headers: values[0] || [], rows, rowNumbers, limit: 4999, range: "A1:H5000" };
}
async function loadSheet(token) {
  return sheetSnapshot(await readSheetValues(token, "A1:H5000"));
}

// app/insights/quotes.ts
var quoteCurrencies = { OMR: 3, AED: 2, SAR: 2, BHD: 3, KWD: 3, QAR: 2, USD: 2, EUR: 2, GBP: 2, INR: 2 };
function validQuoteAmount(amount, currency) {
  if (typeof currency !== "string" || !Object.hasOwn(quoteCurrencies, currency) || typeof amount !== "string") return false;
  const decimalPlaces = quoteCurrencies[currency];
  return /^\d{1,9}(?:\.\d{1,3})?$/.test(amount) && Number(amount) > 0 && (amount.split(".")[1]?.length || 0) <= decimalPlaces;
}

// app/insights/followups.ts
var uuid2 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var scheduleViews = ["due", "overdue", "today", "upcoming", "scheduled"];
function muscatDate(now = /* @__PURE__ */ new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Muscat",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(now);
}
var WorkflowError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
var invalid = (message) => {
  throw new WorkflowError(400, message);
};
function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const stamp = Date.parse(value + "T12:00:00Z");
  return Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === value;
}
function timestamp(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?(?:Z|[+-]\d{2}:\d{2})$/.test(value) && validDate(value.slice(0, 10)) && Number.isFinite(Date.parse(value));
}
async function saveWorkflow(input) {
  if (!input || !uuid2.test(String(input.id)) || !uuid2.test(String(input.requestId)) || !timestamp(input.expectedUpdatedAt))
    invalid("Invalid enquiry or version.");
  const raw = input.action;
  if (!raw || typeof raw !== "object") invalid("Choose an action.");
  let action;
  switch (raw.kind) {
    case "quote": {
      if (!validQuoteAmount(raw.amount, raw.currency)) invalid("Check the amount and decimal places for this currency.");
      if (!validDate(raw.sent_on) || String(raw.sent_on) > muscatDate()) invalid("Choose a sent date up to today.");
      if (raw.followup_on != null && (!validDate(raw.followup_on) || String(raw.followup_on) < String(raw.sent_on)))
        invalid("Choose a follow-up on or after the quote date.");
      action = { kind: "quote", amount: raw.amount, currency: raw.currency, sent_on: raw.sent_on, followup_on: raw.followup_on ?? null };
      break;
    }
    case "schedule": {
      const text2 = typeof raw.action === "string" ? raw.action.trim() : "";
      if (!text2 || text2.length > 200 || !validDate(raw.due_on)) invalid("Enter a next action and a valid date.");
      action = { kind: "schedule", action: text2, due_on: raw.due_on };
      break;
    }
    case "update": {
      if (!["new", "read", "contacted", "qualified", "won", "lost", "spam"].includes(String(raw.status)) || typeof raw.note !== "string" || raw.note.length > 2e3)
        invalid("Choose a status and keep the note within 2,000 characters.");
      action = { kind: "update", status: raw.status, note: String(raw.note).trim() };
      break;
    }
    case "reply":
      if (!["Email", "WhatsApp", "Phone", "Other"].includes(String(raw.channel)) || raw.sent_at != null && !timestamp(raw.sent_at))
        invalid("Choose a reply channel and valid sent time.");
      action = { kind: "reply", channel: raw.channel, sent_at: raw.sent_at ?? null };
      break;
    case "complete":
      action = { kind: "complete" };
      break;
    default:
      return invalid("Unknown action.");
  }
  const rpc = action.kind === "quote" ? "portfolio_record_enquiry_quote" : "portfolio_apply_enquiry_action";
  const response = await portfolioRestResponse("rpc/" + rpc, "POST", {
    p_id: input.id,
    p_request: input.requestId,
    p_expected: input.expectedUpdatedAt,
    p_action: action
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    if (["PT400", "PT409"].includes(error.code)) throw new WorkflowError(response.status, error.message);
    if (error.code === "P0002") throw new WorkflowError(404, "Enquiry no longer available.");
    throw new WorkflowError(503, "The change could not be confirmed. Retry to check it.");
  }
  const data = await response.json();
  return { row: Array.isArray(data) ? data[0] : data };
}
async function enquiryHistory(url) {
  const id = url.searchParams.get("id") || "", before = url.searchParams.get("before");
  if (!uuid2.test(id) || before !== null && !/^[1-9]\d{0,17}$/.test(before))
    invalid("Invalid enquiry history request.");
  const query = new URLSearchParams({
    select: "id,recorded_at,changes",
    enquiry_id: "eq." + id,
    order: "id.desc",
    limit: "26"
  });
  if (before) query.set("id", "lt." + before);
  const response = await portfolioRestResponse("portfolio_enquiry_events?" + query);
  if (!response.ok) throw new WorkflowError(503, "History could not be loaded.");
  const rows = await response.json();
  return { rows: rows.slice(0, 25), next: rows.length > 25 ? String(rows[24].id) : null };
}

// app/insights/manual-enquiry.ts
var manualChannels = ["WhatsApp", "Instagram", "Call", "Referral"];
function field(value, limit, label, required = false) {
  if (value == null) value = "";
  if (typeof value !== "string" || value.length > limit || value.includes("\0") || required && !value.trim())
    throw new WorkflowError(400, "Check the " + label + " field.");
  return value.trim();
}
function manualEnquiry(input) {
  if (!input || typeof input.id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.id))
    throw new WorkflowError(400, "Invalid enquiry ID.");
  const channel = manualChannels.find((option) => option === input.channel);
  if (!channel) throw new WorkflowError(400, "Choose an enquiry channel.");
  const name = field(input.name, 100, "name", true);
  const message = field(input.message, 2e3, "request", true);
  const contact = field(input.contact, 254, "contact");
  const next_action = field(input.next_action, 200, "next action") || null;
  const due_on = field(input.due_on, 10, "due date") || null;
  if (Boolean(next_action) !== Boolean(due_on) || due_on && !validDate(due_on))
    throw new WorkflowError(400, "Enter both a follow-up action and a valid due date.");
  const details = { name, message, source_type: "manual", source_name: channel };
  if (contact) {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) details.email = contact;
    else if (/^[+\d\s().-]+$/.test(contact) && contact.replace(/\D/g, "").length >= 6) details.phone = contact;
    else details.manual_contact = contact;
  }
  details.manual_request_key = createHash("sha256").update(JSON.stringify([details, next_action, due_on])).digest("hex");
  return { id: input.id.toLowerCase(), details, next_action, due_on };
}
async function saveManualEnquiry(row) {
  const inserted = await enquiryResponse("?on_conflict=id&select=id", "POST", row, "resolution=ignore-duplicates,return=representation");
  if (!inserted.ok) throw new WorkflowError(503, "Save could not be confirmed. Retry to check it.");
  if (!(await inserted.json()).length) {
    const check = await enquiryResponse("?id=eq." + row.id + "&select=request_key:details->>manual_request_key");
    if (!check.ok) throw new WorkflowError(503, "Save could not be confirmed. Retry to check it.");
    if ((await check.json())[0]?.request_key !== row.details.manual_request_key)
      throw new WorkflowError(409, "An enquiry already exists with this receipt. Open the inbox to check it.");
  }
  return { id: row.id };
}

// app/insights/visit-worker.ts
var visitWorker = `
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
const enquiryId = value => typeof value === 'string' && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value);
const notices = {
  visit: ['New website visit','Someone opened hisanali.com. Tap to see live activity.'],
  enquiry: ['New website enquiry','Tap to open the enquiry in Admin.'],
  followup: ['Follow-up due','Tap to open the enquiry and its next action.'],
  test: ['Admin alerts are working','This device can receive Admin notifications.']
};
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data?.json() || {}; } catch {}
  const kind = Object.hasOwn(notices,data.kind) ? data.kind : 'visit';
  const [title,body] = notices[kind];
  event.waitUntil(self.registration.showNotification(title, {
    body, icon:'/insights/admin-192.png',
    tag:kind + '-' + (data.id || Date.now()) + (kind === 'followup' ? '-' + (data.due || '') : ''),
    data:{kind, id:enquiryId(data.id) ? data.id : null}
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const {kind,id} = event.notification.data || {};
  let path = '/admin/?view=report&report=live';
  if (kind === 'enquiry' || kind === 'followup') path = '/admin/?view=enquiries' + (enquiryId(id) ? '&receipt=' + id : '');
  if (kind === 'test') path = '/admin/?view=settings#visit-alerts';
  const destination = new URL(path, self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({type:'window', includeUncontrolled:true});
    for (const page of windows) {
      const url = new URL(page.url);
      if (url.origin !== self.location.origin || (url.pathname !== '/admin' && !url.pathname.startsWith('/admin/'))) continue;
      try {
        const target = page.url === destination ? page : await page.navigate(destination);
        if (target) { await target.focus(); return; }
      } catch {}
    }
    await self.clients.openWindow(destination);
  })());
});
`;

// app/insights/report-directory.ts
var reportGroups = [
  {
    title: "Traffic & audience",
    icon: "region",
    items: [
      ["overview", "Traffic overview"],
      ["traffic", "Acquisition"],
      ["audience", "Audience & map"]
    ]
  },
  {
    title: "Content & discovery",
    icon: "insight",
    items: [
      ["pages", "Content engagement"],
      ["seo", "Search performance"],
      ["insights", "Trends & insights"]
    ]
  },
  {
    title: "Contact & visits",
    icon: "diagnostic",
    items: [
      ["leads", "Contact actions"],
      ["live", "Live activity"],
      ["journeys", "Consented journeys"]
    ]
  }
];
var reportItems = new Map(
  reportGroups.flatMap((group) => group.items.map(([id, name]) => [id, name]))
);
function reportHref(id, demo, days) {
  return "/admin/?" + new URLSearchParams({
    view: "report",
    report: id,
    ...demo ? { demo: "1" } : {},
    ...days ? { days: String(days) } : {}
  }).toString().replaceAll("&", "&amp;");
}

// app/insights/security.ts
import { createCipheriv, createDecipheriv, createHash as createHash2, randomBytes, timingSafeEqual } from "node:crypto";
var SESSION_COOKIE = "hisan_admin";
var STATE_COOKIE = "hisan_oauth";
var SESSION_SECONDS = 8 * 60 * 60;
function configuration() {
  const clientId = process.env.GOOGLE_CLIENT_ID || "";
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET || "";
  const secret = process.env.ADMIN_SESSION_SECRET || "";
  const origin = process.env.ADMIN_ORIGIN || "http://localhost:4318";
  const email = (process.env.ADMIN_EMAIL || "hisanali73@gmail.com").trim().toLowerCase();
  const validOrigin = /^https:\/\/[^/?#]+$/.test(origin) || process.env.NODE_ENV !== "production" && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
  return { clientId, clientSecret, secret, origin, email, ready: !!(clientId && clientSecret && secret.length >= 32 && validOrigin), property: process.env.GA4_PROPERTY_ID || "515896463", site: "https://hisanali.com/" };
}
function seal(value, purpose, secret = configuration().secret) {
  if (secret.length < 32) throw new Error("Session secret is not configured.");
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", createHash2("sha256").update(secret).digest(), iv);
  cipher.setAAD(Buffer.from(purpose));
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(value), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString("base64url");
}
function unseal(value, purpose, secret = configuration().secret) {
  try {
    if (!value || value.length > 6e3 || secret.length < 32) return null;
    const data = Buffer.from(value, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", createHash2("sha256").update(secret).digest(), data.subarray(0, 12));
    decipher.setAAD(Buffer.from(purpose));
    decipher.setAuthTag(data.subarray(12, 28));
    const result = JSON.parse(Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]).toString("utf8"));
    return Number.isFinite(result.expires) && result.expires > Date.now() ? result : null;
  } catch {
    return null;
  }
}
function cookieValue(request, name) {
  return request.headers.get("cookie")?.split(";").map((value) => value.trim()).find((value) => value.startsWith(name + "="))?.slice(name.length + 1);
}
function getSession(request) {
  const session = unseal(cookieValue(request, SESSION_COOKIE), SESSION_COOKIE);
  return configuration().ready && session?.email === configuration().email && typeof session.accessToken === "string" ? session : null;
}
function cookie(name, value, maxAge) {
  return `${name}=${value}; Path=/admin; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${configuration().origin.startsWith("https:") ? "; Secure" : ""}`;
}
function equal(a, b) {
  const left = Buffer.from(a), right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
function localPreview(request) {
  return process.env.NODE_ENV === "development" && ["localhost", "127.0.0.1", "[::1]"].includes(new URL(request.url).hostname);
}
function responseHeaders(contentType = "application/json; charset=utf-8") {
  return {
    "Content-Type": contentType,
    "Cache-Control": "private, no-store, max-age=0",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "same-origin",
    "X-Frame-Options": "DENY",
    "Content-Security-Policy": "default-src 'none'; script-src 'self'; manifest-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; font-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"
  };
}

// app/insights/account.ts
var escapeHtml = (value) => value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function accountMenu(demo) {
  const suffix = demo ? "&amp;demo=1" : "";
  return `<details class="account-control"><summary aria-label="Owner account"><img alt="" src="/desk/img/avatar.webp"><i data-ui-arrow="chevron-down" aria-hidden="true"></i></summary><div class="account-panel"><strong>Hisan Ali</strong><small>${demo ? "Fictional preview" : escapeHtml(configuration().email)}</small><a href="/admin/?view=settings${suffix}">Settings</a>${demo ? '<a href="/admin/">Exit preview</a>' : '<form action="/admin/logout/" method="post"><button type="submit">Sign out</button></form>'}</div></details>`;
}

// app/insights/admin-app.ts
var adminAppHead = `<meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><link rel="manifest" href="/insights/admin.webmanifest"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Hisan Admin"><meta name="theme-color" content="#eceef2" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#0f1115" media="(prefers-color-scheme:dark)"><link rel="apple-touch-icon" href="/insights/admin-180.png?v=2"><script defer src="/insights/admin-format.js"></script><script defer src="/insights/admin-nav.js"></script>`;
var pages = [
  ["overview", "Overview"],
  ["enquiries", "Enquiries"],
  ["traffic", "Traffic"],
  ["seo", "SEO"],
  ["content", "Content"],
  ["live", "Live"],
  ["settings", "Settings"]
];
function pageHref(id, demo) {
  if (id === "overview") return "/admin/" + (demo ? "?demo=1" : "");
  if (id === "traffic") return reportHref("overview", demo);
  if (id === "seo" || id === "live") return reportHref(id, demo);
  return "/admin/?view=" + id + (demo ? "&amp;demo=1" : "");
}
function pageOf(view) {
  if (!view) return null;
  if (view === "followups") return "enquiries";
  if (view === "connections" || view === "sheet") return "settings";
  if (["overview", "audience", "traffic"].includes(view)) return view === "overview" ? "overview" : "traffic";
  if (view === "pages") return "content";
  return pages.some(([id]) => id === view) ? view : null;
}
function pillNavigation(demo, current) {
  return `<nav class="pill-nav" aria-label="Admin pages">${pages.map(([id, label]) => `<a href="${pageHref(id, demo)}"${current === id ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>`;
}
function mobileNavigation(demo, current) {
  const main = ["overview", "enquiries", "traffic", "seo"];
  const label = (id) => id === "overview" ? "Home" : pages.find(([key]) => key === id)[1];
  const more = current && !main.includes(current);
  return `<nav class="mobile-destinations" aria-label="Quick navigation">${main.map((id) => `<a href="${pageHref(id, demo)}"${current === id ? ' aria-current="page"' : ""}><span>${label(id)}</span></a>`).join("")}<button type="button" id="more-pages" aria-haspopup="dialog" aria-controls="more-sheet"${more ? ' class="current"' : ""}><span>More</span></button></nav>
<dialog id="more-sheet" class="more-sheet" aria-label="More pages"><nav aria-label="More pages">${pages.filter(([id]) => !main.includes(id)).map(([id, name]) => `<a href="${pageHref(id, demo)}"${current === id ? ' aria-current="page"' : ""}>${name}</a>`).join("")}<a href="/admin/?view=followups${demo ? "&amp;demo=1" : ""}">Follow-ups</a><a href="/admin/?view=sheet${demo ? "&amp;demo=1" : ""}">Response sheet</a></nav><form method="dialog"><button class="secondary">Close</button></form></dialog>`;
}
var themeIcons = '<svg class="t-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg><svg class="t-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6z"/></svg>';
function topBar(demo, current, mode = "", className = "") {
  return `<aside id="sidebar"${className ? ` class="${className}"` : ""} aria-label="Admin navigation"><a class="brand" href="/admin/${demo ? "?demo=1" : ""}"><span class="mark">H</span><b>Hisan\u2019s site</b></a>${pillNavigation(demo, current)}<div class="tools"><span class="mode">${mode}</span><button type="button" id="theme-toggle" class="theme-toggle" aria-label="Switch to dark mode" title="Light or dark">${themeIcons}</button>${accountMenu(demo)}</div></aside>`;
}

// app/insights/workspace-shell.ts
function workspaceStart(mode, view) {
  const demo = mode === "demo";
  const name = {
    content: "Content",
    enquiries: "Desk",
    followups: "Follow-ups",
    overview: "Today",
    connections: "Connections",
    sheet: "Response sheet",
    settings: "Settings"
  }[view];
  const page = pageOf(view);
  const link = (view2) => "/admin/?" + (demo ? "demo=1&amp;" : "") + "view=" + view2;
  const active = (destination) => destination === view ? 'class="active" aria-current="page"' : "";
  const asset = view === "settings" ? "settings" : view === "connections" || view === "sheet" ? "manage" : view === "overview" ? "overview" : view === "content" ? "content" : "inbox";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">${adminAppHead}<meta name="robots" content="noindex,nofollow"><title>${name} \xB7 Hisan Ali admin</title><link rel="icon" href="/desk/icons/icon-192.png"><link rel="stylesheet" href="/insights/inbox.css"><link rel="stylesheet" href="/insights/account.css"><link rel="stylesheet" href="/insights/arrows.css"><script defer src="/insights/account.js"></script><script src="/insights/theme.js"></script><script defer src="/insights/workspace.js"></script>${asset !== "inbox" ? `<link rel="stylesheet" href="/insights/${asset}.css">` : ""}<script defer src="/admin/enquiry-code.js"></script><script defer src="/insights/${asset}.js"></script><link rel="stylesheet" href="/insights/mobile.css"><link rel="stylesheet" href="/insights/widgets.css"><link rel="stylesheet" href="/insights/widgets-pages.css"><link rel="stylesheet" href="/insights/frame.css"></head>
<body data-mode="${mode}" data-view="${view}"><a class="skip" href="#main">Skip to ${name.toLowerCase()}</a><div class="workspace">
${topBar(demo, page, demo ? view === "content" || view === "overview" ? "Fictional metrics" : ["settings", "connections", "sheet"].includes(view) ? "Preview" : "Fictional enquiries" : "")}
${mobileNavigation(demo, page)}
<main id="main" tabindex="-1"><button id="menu" type="button" hidden aria-expanded="false" aria-controls="sidebar"><i data-icon="menu"></i> Menu</button>
`;
}

// app/insights/google.ts
import { createHash as createHash3, randomBytes as randomBytes2 } from "node:crypto";
var scopes = ["openid", "email", "https://www.googleapis.com/auth/analytics.readonly", "https://www.googleapis.com/auth/webmasters.readonly", "https://www.googleapis.com/auth/spreadsheets.readonly", "https://www.googleapis.com/auth/gmail.send"];
function authorization() {
  const config = configuration();
  const state = randomBytes2(32).toString("base64url");
  const verifier = randomBytes2(48).toString("base64url");
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({ client_id: config.clientId, redirect_uri: config.origin + "/admin/callback/", response_type: "code", scope: scopes.join(" "), state, code_challenge: createHash3("sha256").update(verifier).digest("base64url"), code_challenge_method: "S256", access_type: "offline", prompt: "consent", login_hint: config.email }).toString();
  return { url: url.toString(), state, verifier, expires: Date.now() + 10 * 60 * 1e3 };
}
async function tokenRequest(fields) {
  const config = configuration();
  const response = await fetch("https://oauth2.googleapis.com/token", { method: "POST", cache: "no-store", signal: AbortSignal.timeout(15e3), headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: config.clientId, client_secret: config.clientSecret, ...fields }) });
  if (!response.ok) throw new Error("Google sign-in expired or could not be completed. Please reconnect.");
  const value = await response.json();
  if (typeof value.access_token !== "string") throw new Error("Google did not return an access token.");
  return value;
}
async function exchange(code, verifier) {
  const token = await tokenRequest({ code, code_verifier: verifier, grant_type: "authorization_code", redirect_uri: configuration().origin + "/admin/callback/" });
  const response = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: `Bearer ${token.access_token}` }, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!response.ok) throw new Error("Unable to verify the Google account.");
  const user = await response.json();
  if (user.email_verified !== true || user.email?.toLowerCase() !== configuration().email) throw new Error("This Google account is not authorized for the admin dashboard.");
  return { email: configuration().email, accessToken: token.access_token, refreshToken: token.refresh_token, tokenExpires: Date.now() + Number(token.expires_in || 3600) * 1e3, expires: Date.now() + 8 * 60 * 60 * 1e3, scopes: typeof token.scope === "string" ? token.scope.split(" ") : [] };
}
async function freshSession(session) {
  if (session.tokenExpires > Date.now() + 6e4) return session;
  if (!session.refreshToken) throw new Error("Your Google session has expired. Please reconnect.");
  const token = await tokenRequest({ refresh_token: session.refreshToken, grant_type: "refresh_token" });
  return { ...session, accessToken: token.access_token, tokenExpires: Date.now() + Number(token.expires_in || 3600) * 1e3 };
}
async function googlePost(url, body, accessToken, deadline) {
  const signal = deadline ? AbortSignal.any([deadline, AbortSignal.timeout(15e3)]) : AbortSignal.timeout(15e3);
  const response = await fetch(url, { method: "POST", cache: "no-store", signal, headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!response.ok) {
    if (response.status === 403) throw new Error("Access unavailable. Check the enabled API and your property permissions.");
    if (response.status === 401) throw new Error("Google authorization expired. Reconnect your account.");
    if (response.status === 429) throw new Error("Google quota reached. Please try again later.");
    if (response.status === 400) throw new Error("This report is unavailable for the property. Check its dimensions and configuration.");
    throw new Error("Google could not load this report. Please try again later.");
  }
  return response.json();
}

// app/insights/reports.ts
var contacts = ["lead_whatsapp", "lead_email", "lead_phone"];
var trackedEvents = [...contacts, "lead_form", "cta_contact", "file_download", "share"];
var countryCodes = { OM: "omn", AE: "are", SA: "sau", QA: "qat", KW: "kwt", BH: "bhr", IN: "ind" };
var periodOptions = [7, 28, 90, 180, 365];
var muscatToday = (now = /* @__PURE__ */ new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Muscat", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
function validThrough(value) {
  if (value === null) return void 0;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value > muscatToday() || value < "2000-01-01") throw new Error("Invalid end date.");
  if ((/* @__PURE__ */ new Date(value + "T12:00:00Z")).toISOString().slice(0, 10) !== value) throw new Error("Invalid end date.");
  return value;
}
var validDays = (days) => Number.isInteger(days) && days >= 1 && days <= 400;
function filtersFrom(url) {
  const days = Number(url.searchParams.get("days") || 28), country = url.searchParams.get("country") || "", device = url.searchParams.get("device") || "";
  const through = validThrough(url.searchParams.get("through"));
  if (!(periodOptions.includes(days) || through && validDays(days)) || country && !Object.prototype.hasOwnProperty.call(countryCodes, country) || !["", "desktop", "mobile", "tablet"].includes(device)) throw new Error("Invalid report filters.");
  return through ? { days, country, device, through } : { days, country, device };
}
function periods(days, delay, now = /* @__PURE__ */ new Date(), through) {
  const end = /* @__PURE__ */ new Date((through || muscatToday(now)) + "T00:00:00Z");
  if (!through) end.setUTCDate(end.getUTCDate() - delay);
  const shift = (value, amount) => {
    const result = new Date(value);
    result.setUTCDate(result.getUTCDate() + amount);
    return result.toISOString().slice(0, 10);
  };
  return { startDate: shift(end, 1 - days), endDate: shift(end, 0), previousStart: shift(end, 1 - 2 * days), previousEnd: shift(end, -days) };
}
var summaryMetrics = ["activeUsers", "newUsers", "sessions", "engagedSessions", "screenPageViews", "engagementRate", "userEngagementDuration", "averageSessionDuration", "screenPageViewsPerSession", "bounceRate"];
var trafficMetrics = ["sessions", "activeUsers", "engagementRate"];
var definitions = [
  { id: "summary", dimensions: [], metrics: summaryMetrics },
  { id: "previous", dimensions: [], metrics: summaryMetrics, previous: true },
  { id: "daily", dimensions: ["date"], metrics: ["sessions", "activeUsers", "screenPageViews"] },
  { id: "dailyPrevious", dimensions: ["date"], metrics: ["sessions"], previous: true },
  { id: "channels", dimensions: ["sessionDefaultChannelGroup"], metrics: trafficMetrics },
  { id: "channelsPrevious", dimensions: ["sessionDefaultChannelGroup"], metrics: ["sessions"], previous: true },
  { id: "sources", dimensions: ["sessionSourceMedium"], metrics: trafficMetrics },
  { id: "sourcesPrevious", dimensions: ["sessionSourceMedium"], metrics: ["sessions"], previous: true },
  { id: "countries", dimensions: ["country", "countryId"], metrics: trafficMetrics, limit: 250 },
  { id: "countriesPrevious", dimensions: ["country", "countryId"], metrics: ["sessions"], previous: true, limit: 250 },
  { id: "regions", dimensions: ["region", "country"], metrics: trafficMetrics },
  { id: "cities", dimensions: ["city", "country", "countryId"], metrics: trafficMetrics, limit: 250 },
  { id: "devices", dimensions: ["deviceCategory"], metrics: trafficMetrics },
  { id: "browsers", dimensions: ["browser"], metrics: trafficMetrics },
  { id: "os", dimensions: ["operatingSystem"], metrics: trafficMetrics },
  { id: "languages", dimensions: ["language"], metrics: ["activeUsers", "sessions"] },
  { id: "newReturning", dimensions: ["newVsReturning"], metrics: ["activeUsers", "sessions", "engagementRate"] },
  { id: "hourly", dimensions: ["dayOfWeek", "hour"], metrics: ["sessions"], limit: 200 },
  // Demographics need Google signals in GA4; each report fails independently when unavailable or thresholded.
  { id: "ageGroups", dimensions: ["userAgeBracket"], metrics: ["activeUsers"] },
  { id: "genders", dimensions: ["userGender"], metrics: ["activeUsers"] },
  { id: "interests", dimensions: ["brandingInterest"], metrics: ["activeUsers"], limit: 20 },
  { id: "brands", dimensions: ["mobileDeviceBranding"], metrics: ["sessions", "activeUsers"] },
  { id: "screens", dimensions: ["screenResolution"], metrics: ["sessions"], limit: 20 },
  { id: "firstSources", dimensions: ["firstUserSourceMedium"], metrics: ["newUsers", "activeUsers"] },
  { id: "referrers", dimensions: ["pageReferrer"], metrics: ["screenPageViews", "activeUsers"], limit: 150 },
  { id: "journeys", dimensions: ["sessionSourceMedium", "landingPage"], metrics: ["sessions", "engagementRate"], limit: 150 },
  { id: "campaigns", dimensions: ["sessionCampaignName"], metrics: trafficMetrics },
  { id: "pages", dimensions: ["pagePath"], metrics: ["screenPageViews", "activeUsers", "userEngagementDuration"], limit: 250 },
  { id: "pagesPrevious", dimensions: ["pagePath"], metrics: ["screenPageViews"], previous: true, limit: 250 },
  { id: "landing", dimensions: ["landingPage"], metrics: ["sessions", "engagementRate", "bounceRate"], limit: 250 },
  { id: "events", dimensions: ["eventName"], metrics: ["eventCount", "totalUsers"], eventFilter: trackedEvents },
  { id: "eventsPrevious", dimensions: ["eventName"], metrics: ["eventCount"], eventFilter: trackedEvents, previous: true },
  { id: "allEvents", dimensions: ["eventName"], metrics: ["eventCount", "totalUsers"], limit: 60 },
  { id: "eventsToday", dimensions: ["eventName"], metrics: ["eventCount"], eventFilter: trackedEvents, range: "today", unfiltered: true },
  { id: "eventsLastSeen", dimensions: ["eventName", "date"], metrics: ["eventCount"], eventFilter: trackedEvents, range: "year", unfiltered: true, limit: 500 },
  { id: "leadDaily", dimensions: ["date"], metrics: ["eventCount"], eventFilter: contacts },
  { id: "leadPages", dimensions: ["pagePath", "eventName"], metrics: ["eventCount"], eventFilter: contacts, limit: 250 },
  { id: "leadSources", dimensions: ["sessionSourceMedium", "eventName"], metrics: ["eventCount"], eventFilter: contacts }
];
function gaRequest(definition, filters, period) {
  const expressions = [{ filter: { fieldName: "hostName", inListFilter: { values: ["hisanali.com", "www.hisanali.com"] } } }];
  if (filters.country && !definition.unfiltered) expressions.push({ filter: { fieldName: "countryId", stringFilter: { value: filters.country, matchType: "EXACT" } } });
  if (filters.device && !definition.unfiltered) expressions.push({ filter: { fieldName: "deviceCategory", stringFilter: { value: filters.device, matchType: "EXACT" } } });
  if (definition.eventFilter) expressions.push({ filter: { fieldName: "eventName", inListFilter: { values: definition.eventFilter } } });
  return {
    dateRanges: [definition.range === "today" ? { startDate: "today", endDate: "today" } : definition.range === "year" ? { startDate: "365daysAgo", endDate: "today" } : { startDate: definition.previous ? period.previousStart : period.startDate, endDate: definition.previous ? period.previousEnd : period.endDate }],
    dimensions: definition.dimensions.map((name) => ({ name })),
    metrics: definition.metrics.map((name) => ({ name })),
    ...expressions.length ? { dimensionFilter: { andGroup: { expressions } } } : {},
    orderBys: definition.dimensions.includes("date") ? [{ dimension: { dimensionName: "date" }, desc: definition.range === "year" }] : [{ metric: { metricName: definition.metrics[0] }, desc: true }],
    limit: definition.limit || 100,
    returnPropertyQuota: true
  };
}
function gaRows(result) {
  const dimensions = result.dimensionHeaders || [], metrics = result.metricHeaders || [];
  const rows = (result.rows || []).map((row) => Object.fromEntries([
    ...dimensions.map((header, index) => [header.name, row.dimensionValues[index].value]),
    ...metrics.map((header, index) => [header.name, Number(row.metricValues[index].value)])
  ]));
  return { rows, status: "ok", totalRows: result.rowCount || rows.length, limited: result.rowCount > rows.length, thresholded: result.metadata?.subjectToThresholding || !!result.metadata?.samplingMetadatas?.length || result.metadata?.dataLossFromOtherRow };
}
var realtimeDefinitions = [
  { id: "realtime", dimensions: [], metrics: ["activeUsers", "screenPageViews", "eventCount"] },
  { id: "liveMinutes", dimensions: ["minutesAgo"], metrics: ["activeUsers", "eventCount"] },
  { id: "livePages", dimensions: ["unifiedScreenName"], metrics: ["screenPageViews", "activeUsers"] },
  { id: "liveEvents", dimensions: ["eventName"], metrics: ["eventCount"] },
  { id: "liveCountries", dimensions: ["country", "countryId"], metrics: ["activeUsers"] },
  { id: "liveCities", dimensions: ["city", "country", "countryId"], metrics: ["activeUsers"] },
  { id: "liveDevices", dimensions: ["deviceCategory"], metrics: ["activeUsers"] }
];
async function loadRealtime(accessToken, summaryOnly = false) {
  const deadline = AbortSignal.timeout(18e3);
  const selected = summaryOnly ? realtimeDefinitions.filter((item) => item.id === "realtime") : realtimeDefinitions;
  const entries2 = await limited(selected.map((definition) => async () => [definition.id, await safe(async () => gaRows(await googlePost(
    `https://analyticsdata.googleapis.com/v1beta/properties/${configuration().property}:runRealtimeReport`,
    { dimensions: definition.dimensions.map((name) => ({ name })), metrics: definition.metrics.map((name) => ({ name })), minuteRanges: [{ startMinutesAgo: 29, endMinutesAgo: 0 }], limit: 100, returnPropertyQuota: true },
    accessToken,
    deadline
  )))]));
  return { mode: "live", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), datasets: Object.fromEntries(entries2) };
}
function searchRequest(dimensions, filters, period, previous = false) {
  const rules = [];
  if (filters.country) rules.push({ dimension: "country", operator: "equals", expression: countryCodes[filters.country] });
  if (filters.device) rules.push({ dimension: "device", operator: "equals", expression: filters.device.toUpperCase() });
  return { startDate: previous ? period.previousStart : period.startDate, endDate: previous ? period.previousEnd : period.endDate, dimensions, type: "web", dataState: "final", rowLimit: 250, ...rules.length ? { dimensionFilterGroups: [{ filters: rules }] } : {} };
}
async function safe(run) {
  try {
    return await run();
  } catch (error) {
    return { rows: [], status: "error", error: error instanceof Error ? error.message : "Report unavailable." };
  }
}
async function limited(jobs, concurrency = 3) {
  let cursor = 0;
  const results = [];
  await Promise.all(Array.from({ length: Math.min(concurrency, jobs.length) }, async () => {
    while (cursor < jobs.length) {
      const index = cursor++;
      results[index] = await jobs[index]();
    }
  }));
  return results;
}
async function loadReports(accessToken, filters, summaryOnly = false) {
  const config = configuration(), gaPeriod = periods(filters.days, 1, /* @__PURE__ */ new Date(), filters.through), searchPeriod = periods(filters.days, 3, /* @__PURE__ */ new Date(), filters.through);
  const deadline = AbortSignal.timeout(42e3);
  const gaDefinitions = summaryOnly ? definitions.filter((item) => ["summary", "previous", "daily", "channels"].includes(item.id)) : definitions;
  const gaWork = limited(gaDefinitions.map((definition) => async () => [definition.id, await safe(async () => gaRows(await googlePost(`https://analyticsdata.googleapis.com/v1beta/properties/${config.property}:runReport`, gaRequest(definition, filters, gaPeriod), accessToken, deadline)))]), 4);
  const searchDefinitions = [["searchSummary", []], ["searchPrevious", [], true], ["searchDaily", ["date"]], ["queries", ["query"]], ["queriesPrevious", ["query"], true], ["searchPages", ["page"]], ["searchPagesPrevious", ["page"], true], ["searchCountries", ["country"]], ["searchDevices", ["device"]]];
  const selectedSearch = summaryOnly ? searchDefinitions.filter(([id]) => ["searchSummary", "searchPrevious", "searchDaily", "queries"].includes(id)) : searchDefinitions;
  const searchWork = limited(selectedSearch.map(([id, dimensions, previous]) => async () => [id, await safe(async () => {
    const result = await googlePost(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(config.site)}/searchAnalytics/query`, searchRequest(dimensions, filters, searchPeriod, previous), accessToken, deadline);
    return { status: "ok", rows: (result.rows || []).map((row) => ({ ...Object.fromEntries(dimensions.map((key, index) => [key, row.keys[index]])), clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position })), limited: result.rows?.length === 250 };
  })]));
  const [entries2, searchEntries] = await Promise.all([gaWork, searchWork]);
  return { mode: "live", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), filters, periods: { ga: gaPeriod, search: searchPeriod }, datasets: Object.fromEntries([...entries2, ...searchEntries]) };
}

// app/insights/journey-demo.ts
function demoJourneys(visit) {
  const now = Date.now(), id = "10101010-1010-4010-8010-101010101010", other = "20202020-2020-4020-8020-202020202020";
  const events = [["page_view", "/gcc/", "Page opened", 18e4], ["scroll_depth", "/gcc/", "75% of page", 15e4], ["cta_contact", "/gcc/", "Start a conversation", 1e5], ["page_view", "/contact/", "Page opened", 95e3], ["lead_form", "/contact/", "Contact brief sent", 15e3]].map(([event_name, page, label, age], i) => ({ id: String(i), session_id: id, event_name, page, label, target: "", received_at: new Date(now - Number(age)).toISOString() }));
  return { mode: "demo", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), sessions: [{ session_id: id, started_at: new Date(now - 18e4).toISOString(), last_seen: new Date(now - 1e3).toISOString(), current_page: "/contact/", last_action: "lead_form", device: "mobile", context: { state: "active", browser: "Safari", os: "iOS", language: "en-OM", city: "Muscat", country: "OM", source: "google", medium: "organic" }, page_views: 2, clicks: 4, leads: 1, frustration: 0, active_seconds: 125, max_scroll: 75 }, { session_id: other, started_at: new Date(now - 4e5).toISOString(), last_seen: new Date(now - 4e4).toISOString(), current_page: "/seo-expert-oman/", last_action: "site_click", device: "desktop", context: { state: "idle", browser: "Chrome", os: "Windows", language: "en", city: "Seeb", country: "OM", source: "linkedin", medium: "social" }, page_views: 3, clicks: 8, leads: 0, frustration: 1, active_seconds: 230, max_scroll: 100 }], events: visit === id ? events : [], popular: [{ page: "/gcc/", label: "Start a conversation", target: "/contact/", clicks: 4 }] };
}
function demoActivity() {
  const { sessions, generatedAt } = demoJourneys(null);
  const [mobile, desktop] = sessions;
  const mobileEvents = demoJourneys(mobile.session_id).events.map((event) => ({
    ...event,
    device: mobile.device,
    metadata: mobile.context,
    area: "content"
  }));
  const desktopEvent = {
    id: "sample-desktop",
    session_id: desktop.session_id,
    device: desktop.device,
    metadata: desktop.context,
    received_at: desktop.last_seen,
    event_name: "site_click",
    page: desktop.current_page,
    label: "View services",
    target: "/services/",
    area: "content"
  };
  return { mode: "demo", generatedAt, rows: [...mobileEvents, desktopEvent].sort((a, b) => b.received_at.localeCompare(a.received_at)), counts: [] };
}
function demoEnquiries() {
  const examples = [
    ["Alya N.", "Kinetic Press for our studio", "We\u2019re opening a small print and identity studio in Muscat. Could we use Kinetic Press for a bilingual portfolio?", "/templates/kinetic-press/", "websites", "OM", "en", "new"],
    ["Omar S.", "Google Ads for clinic bookings", "We want more appointment bookings. Could you review our search campaigns before we increase spend?", "/google-ads-oman/", "google-ads", "OM", "en", "read"],
    ["\u0645\u0631\u064A\u0645 \u0639.", "\u0645\u062A\u0627\u0628\u0639\u0629 \u062E\u0637\u0629 \u0627\u0644\u062A\u0633\u0648\u064A\u0642", "\u0623\u0643\u0645\u0644\u062A \u0641\u062D\u0635 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0648\u0623\u0631\u063A\u0628 \u0641\u064A \u0645\u0646\u0627\u0642\u0634\u0629 \u0623\u0648\u0644\u0648\u064A\u0627\u062A \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0642\u0627\u062F\u0645. \u0623\u0641\u0636\u0651\u0644 \u0623\u0646 \u0646\u0628\u062F\u0623 \u0628\u062A\u062D\u0633\u064A\u0646 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u0645\u0648\u0642\u0639.", "/growth-diagnostic/", "strategy", "AE", "ar", "contacted"],
    ["Ravi K.", "A reporting app for our shops", "We have three shops and want to see visits and sales together. Could we build something like the showroom staff app?", "/work/showroom-staff-app/", "apps", "OM", "en", "qualified"],
    ["Hana A.", "Saudi launch campaign", "We are launching a new line in Riyadh and would like help with our first four weeks of paid social.", "/gcc/ksa/", "meta-ads", "SA", "en", "new"],
    ["Sam P.", "Local search for a new branch", "We would like our new branch to show up in map searches before opening week.", "", "seo", "", "en", "won"]
  ];
  const now = Date.now();
  const plans = { 1: ["Send campaign estimate", 1], 2: ["\u0645\u0631\u0627\u062C\u0639\u0629 \u0623\u0648\u0644\u0648\u064A\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642", 0], 3: ["Call about the shop reporting brief", -1] };
  const rows = examples.map(([name, subject, message, source_page, service, market, language, status], i) => {
    const timestamp2 = new Date(now - (i * 690 + 15) * 6e4).toISOString();
    const plan = plans[i], due = plan ? muscatDate(new Date(now + plan[1] * 864e5)) : null;
    const replied = [2, 3].includes(i) ? new Date(Date.parse(timestamp2) + 6e5).toISOString() : null;
    const legacy = i === 1 ? "The clinic prefers an email estimate." : "";
    const history = [];
    if (plan) history.push({ recorded_at: new Date(Date.parse(timestamp2) + 9e5).toISOString(), changes: { next_action: plan[0], due_on: due, ...i === 3 ? { status_from: "contacted", status_to: "qualified" } : {} } });
    if (replied) history.push({ recorded_at: replied, changes: { channel: "Email", sent_at: replied, status_from: "read", status_to: "contacted" } });
    if (status === "won") history.push({ recorded_at: new Date(Date.parse(timestamp2) + 18e5).toISOString(), changes: { status_from: "qualified", status_to: "won" } });
    if (legacy) history.push({ recorded_at: null, changes: { legacy_note: legacy } });
    const quote = [2, 3].includes(i) ? { quote_amount: i === 3 ? 685.125 : 3200, quote_currency: i === 3 ? "OMR" : "AED", quote_sent_on: muscatDate(new Date(timestamp2)) } : {};
    if (quote.quote_sent_on) history.unshift({ recorded_at: new Date(Date.parse(timestamp2) + 12e5).toISOString(), changes: quote });
    return {
      ...quote,
      next_action: plan?.[0] || null,
      due_on: due,
      first_replied_at: replied,
      history,
      id: "30303030-3030-4030-8030-" + String(303030303030 + i),
      created_at: timestamp2,
      updated_at: history[0]?.recorded_at || timestamp2,
      details: { ...sourceFields({ source_item: i === 0 || i === 2 ? source_page : "" }, source_page), service_name: serviceInfo(service)?.[0], name, subject, message, source_page, service, market, language, email: ["alya", "omar", "maryam", "ravi", "hana", "sam"][i] + "@example.com", phone: "", reply: "Email", budget: i === 0 ? "OMR 800\u20131,200" : "" },
      status,
      notes: legacy,
      sheet_delivery: i === 4 ? "unconfirmed" : "accepted",
      session_id: i === 0 ? "10101010-1010-4010-8010-101010101010" : null
    };
  });
  return { mode: "demo", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), rows };
}

// app/insights/connections.ts
var connectionIds = ["inbox", "mirror", "sheet", "ga", "search"];
var googleIds = ["sheet", "ga", "search"];
function connectionSelection(value) {
  if (value === "storage") return ["inbox", "mirror"];
  if (value === "google") return googleIds;
  if (connectionIds.includes(value)) return [value];
  throw new Error("Unknown source.");
}
var needsGoogle = (ids) => ids.some((id) => googleIds.includes(id));
var format = (n) => n.toLocaleString("en-GB");
async function exactReceipts(filters) {
  const q = new URLSearchParams({ select: "id", limit: "1", ...filters });
  const res = await enquiryResponse("?" + q, "HEAD", void 0, "count=exact");
  const match = res.headers.get("content-range")?.match(/\/(\d+)$/);
  if (!res.ok || !match) throw new Error("Receipt storage could not return a count. Check the Supabase connection.");
  return Number(match[1]);
}
function demoSheet() {
  const headers = [
    "Timestamp",
    "Your Name",
    "Email Address",
    "Phone Number",
    "Service Interested in",
    "Subject",
    "Estimated Budget",
    "Your Message"
  ];
  const sample = demoEnquiries().rows.filter((row) => row.sheet_delivery === "accepted").map((row) => [
    row.created_at,
    row.details.name,
    row.details.email,
    row.details.phone,
    row.details.service_name || row.details.service,
    row.details.subject,
    row.details.budget,
    row.details.message + "\n\nReceipt ID: " + row.id
  ]);
  return {
    ...sheetSnapshot([
      headers,
      [
        "2025-05-12",
        "Example Studio",
        "studio@example.test",
        "",
        "Design",
        "Catalogue design",
        "",
        "Please review our bilingual catalogue."
      ],
      ...sample
    ]),
    mode: "demo"
  };
}
async function checkConnections(ids, token, demo) {
  const { startDate: mirrorStart } = periods(28, 0);
  async function read(id) {
    if (id === "inbox") {
      const n = demo ? demoEnquiries().rows.length : await exactReceipts({});
      return {
        status: n ? "ready" : "empty",
        detail: format(n) + " stored receipts",
        coverage: "All dates, including spam and marked tests."
      };
    }
    if (id === "mirror") {
      const states = ["accepted", "pending", "unconfirmed"];
      const numbers = await Promise.all(
        states.map(
          (state) => demo ? demoEnquiries().rows.filter((r) => r.sheet_delivery === state).length : exactReceipts({ or: "(details->>source_type.is.null,details->>source_type.neq.manual)", sheet_delivery: "eq." + state, created_at: "gte." + mirrorStart + "T00:00:00+04:00" })
        )
      );
      const [accepted, pending2, unconfirmed] = numbers;
      return {
        status: pending2 || unconfirmed ? "attention" : accepted ? "ready" : "empty",
        detail: format(accepted) + " accepted \xB7 " + format(pending2) + " pending \xB7 " + format(unconfirmed) + " unconfirmed",
        coverage: "Receipts since " + mirrorStart + " \xB7 Muscat. Confirm accepted requests by finding the receipt ID in the response sheet."
      };
    }
    if (!demo && !token) throw new Error("Reconnect the owner Google account to check this source.");
    if (id === "sheet") {
      const header = demo ? demoSheet().headers : (await readSheetValues(token, "A1:H1"))[0] || [];
      return {
        status: header.some(Boolean) ? "ready" : "empty",
        detail: header.some(Boolean) ? "Response header readable" : "Empty response header",
        coverage: "Form responses 1 \xB7 columns A\u2013H. The archive reads up to 4,999 responses."
      };
    }
    const window = periods(7, id === "ga" ? 1 : 3);
    const coverage = window.startDate + " \u2013 " + window.endDate + (id === "ga" ? " \xB7 GA4 property time" : " \xB7 final web search, Pacific time");
    function reportedDay(date, empty, partial = false) {
      const earlier = Boolean(date && date < window.endDate);
      return {
        status: partial ? "partial" : earlier ? "earlier" : date ? "ready" : "empty",
        detail: date ? "Latest reported day " + date : empty,
        coverage: coverage + (earlier ? " \xB7 Later days have no reported rows." : "")
      };
    }
    if (demo) return { status: "ready", detail: "Latest reported day " + window.endDate, coverage };
    if (id === "ga") {
      const result2 = await googlePost(
        "https://analyticsdata.googleapis.com/v1beta/properties/" + configuration().property + ":runReport",
        {
          dateRanges: [{ startDate: window.startDate, endDate: window.endDate }],
          dimensions: [{ name: "date" }],
          metrics: [{ name: "sessions" }],
          dimensionFilter: {
            filter: { fieldName: "hostName", inListFilter: { values: ["hisanali.com", "www.hisanali.com"] } }
          },
          orderBys: [{ dimension: { dimensionName: "date" }, desc: true }],
          limit: 1
        },
        token
      );
      if (!Array.isArray(result2.metricHeaders))
        throw new Error("GA4 returned an incomplete report. Retry the check.");
      const raw = result2.rows?.[0]?.dimensionValues?.[0]?.value;
      const date = typeof raw === "string" && /^\d{8}$/.test(raw) ? raw.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3") : null;
      const partial = result2.metadata?.subjectToThresholding || result2.metadata?.samplingMetadatas?.length || result2.metadata?.dataLossFromOtherRow;
      return reportedDay(date || void 0, "No reported sessions in this window", Boolean(partial));
    }
    const result = await googlePost(
      "https://www.googleapis.com/webmasters/v3/sites/" + encodeURIComponent(configuration().site) + "/searchAnalytics/query",
      searchRequest(["date"], { days: 7, country: "", device: "" }, window),
      token
    );
    const dates = (result.rows || []).map((r) => r.keys?.[0]).filter((d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
    return reportedDay(dates.at(-1), "No reported search rows in this window");
  }
  return Promise.all(
    ids.map(async (id) => {
      let data;
      try {
        data = await read(id);
      } catch (error) {
        const fallback = googleIds.includes(id) ? "Check Google access and retry." : "Check inbox storage and retry.";
        const message = error instanceof Error && !["TypeError", "TimeoutError", "AbortError"].includes(error.name) ? error.message : fallback;
        data = {
          status: "unavailable",
          detail: message,
          coverage: id === "inbox" ? "All stored receipts" : id === "mirror" ? "Last 28 Muscat days" : id === "sheet" ? "Form responses 1 \xB7 A1:H1" : "Seven completed reporting days"
        };
      }
      return { id, ...data, checkedAt: (/* @__PURE__ */ new Date()).toISOString() };
    })
  );
}

// app/insights/manage-shell.ts
var sources = {
  inbox: ["inbox", "Private inbox", "Enquiry storage", "Enquiries", "enquiries"],
  mirror: ["link", "Form mirror", "Delivery receipts", "Review response sheet", "sheet"],
  sheet: ["sheet", "Response sheet", "Historical Google Forms responses", "Browse responses", "sheet"],
  ga: ["chart", "Google Analytics", "Website traffic and engagement", "Open traffic report", "report&report=traffic"],
  search: ["search", "Search Console", "Google Search visibility", "Open search report", "report&report=seo"]
};
function connectionsShell(mode) {
  const demo = mode === "demo", suffix = demo ? "&amp;demo=1" : "";
  const cards = connectionIds.map((id) => {
    const [icon2, title, subtitle, action, view] = sources[id];
    return `<article class="connection" data-source="${id}"><header><span class="source-mark ${id}"><i data-icon="${icon2}"></i></span><div><h2>${title}</h2><small>${subtitle}</small></div><span class="source-state">Checking</span></header><strong class="reading">Checking source\u2026</strong><p class="coverage"></p><small class="checked"></small><div class="source-actions"><a href="/admin/?${view ? "view=" + view.replaceAll("&", "&amp;") : ""}${suffix}">${action} <i data-ui-arrow="out" aria-hidden="true"></i></a><button type="button" data-retry="${id}" aria-label="Check ${title} again">Check again</button></div></article>`;
  }).join("");
  return workspaceStart(mode, "connections") + `<div class="manage-head"><div><h1>Connections</h1><p>Source status and reporting coverage.</p></div><button class="secondary" id="check-all"><i data-icon="refresh"></i>Check all</button></div><div class="connections-grid">${cards}</div><div class="connection-links"><a href="/admin/?view=report&amp;report=sources${suffix}">Tracking diagnostics &amp; metric definitions</a>${demo ? "" : '<a class="manage-reconnect" href="/admin/login/?view=sources">Reconnect owner Google account</a>'}</div><p id="manage-status" role="status" class="sr"></p></main></div></body></html>`;
}
function sheetShell(mode) {
  const demo = mode === "demo";
  return workspaceStart(mode, "sheet") + `<div class="manage-head"><div><a class="back-link" href="/admin/?view=sources${demo ? "&amp;demo=1" : ""}"><i data-ui-arrow="left" aria-hidden="true"></i> Connections</a><h1>Response sheet</h1><p>Historical Google Forms responses \xB7 read only.</p></div><button class="secondary" id="sheet-refresh"><i data-icon="refresh"></i>Refresh</button></div>
<p class="source-warning" id="sheet-warning" role="status" hidden></p>
<div class="archive-tools"><label class="search"><i data-icon="search"></i><input id="sheet-search" maxlength="160" type="search" aria-label="Search all retrieved responses" placeholder="Find a name, brief or receipt ID"></label><button id="sheet-export" type="button" class="secondary" disabled>Export matching rows</button></div>
<p id="sheet-count" role="status">Loading responses\u2026</p><div class="sheet-list" id="sheet-list" aria-busy="true"></div><div class="archive-pager" id="sheet-pager" hidden><button id="sheet-prev" class="secondary">Previous</button><span id="sheet-page"></span><button id="sheet-next" class="secondary">Next</button></div>
<div class="archive-coverage"><span id="sheet-fresh"></span><span>Columns A\u2013H \xB7 first 4,999 response rows. CSV includes all matching rows in this range.</span>${demo ? "" : `<a href="${SHEET_URL}" target="_blank" rel="noopener">Open original spreadsheet <i data-ui-arrow="out" aria-hidden="true"></i></a><a href="/admin/login/?view=sheet" hidden id="sheet-reconnect">Reconnect Google</a>`}</div>
<dialog id="sheet-detail" aria-labelledby="response-title"><button id="close-response" class="secondary" autofocus>Close</button><p id="response-row"></p><h2 dir="auto" id="response-title"></h2><dl id="response-fields"></dl></dialog></main></div></body></html>`;
}

// app/insights/overview-shell.ts
function overviewShell(mode) {
  const demo = mode === "demo", suffix = demo ? "&amp;demo=1" : "";
  const groups = reportGroups.map(
    (group) => `<section class="report-group"><h3><i data-icon="${group.icon}"></i>${group.title}</h3>${group.items.map(([id, name]) => `<a data-investigate href="${reportHref(id, demo)}">${name}<span data-ui-arrow="out" aria-hidden="true"></span></a>`).join("")}</section>`
  ).join("");
  const metric = (key, label, report) => `<a class="signal-metric" data-investigate href="${reportHref(report, demo)}"><span>${label} <i data-ui-arrow="chevron-right" aria-hidden="true"></i></span><strong data-google="${key}">\u2014</strong><small data-change="${key}"></small></a>`;
  return workspaceStart(mode, "overview") + `
<div class="page-head"><h1>Overview</h1><div class="page-actions"><button class="icon-pill" id="refresh-overview" aria-label="Refresh overview"><i data-icon="refresh"></i></button><button type="button" class="primary" id="add-enquiry" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 4v12M4 10h12"/></svg><span>Enquiry</span></button></div></div>
<dialog id="range-dialog" class="range-dialog" aria-labelledby="range-title"><form id="range-form" method="dialog"><h2 id="range-title">Custom dates</h2><div class="range-fields"><label>From<input type="date" id="range-from" required></label><label>To<input type="date" id="range-to" required></label></div><p id="range-error" class="range-error" role="alert" hidden></p><div class="range-actions"><button type="button" class="secondary" id="range-cancel">Cancel</button><button type="submit" class="primary">Show</button></div></form></dialog>
<div class="range-chips" role="group" aria-label="Reporting period"><button type="button" data-range="today" aria-pressed="false">Today</button><button type="button" data-range="7" aria-pressed="false">7 days</button><button type="button" data-range="28" aria-pressed="false">28 days</button><button type="button" data-range="month" aria-pressed="false">This month</button><button type="button" data-range="lastmonth" aria-pressed="false">Last month</button><button type="button" data-range="90" aria-pressed="false">90 days</button><button type="button" data-range="custom" aria-pressed="false">Custom</button></div>
<p id="enquiry-saved" role="status" hidden>Enquiry saved. <a id="open-saved">Open enquiry</a></p>
<dialog id="capture-dialog" aria-labelledby="capture-title"><form id="capture-form">
<header><h2 id="capture-title">New enquiry</h2><button type="button" id="capture-close" aria-label="Close new enquiry"><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" stroke="currentColor" stroke-width="1.7"><path d="m5 5 10 10M15 5 5 15"/></svg></button></header>
<fieldset class="capture-channels"><legend>Channel</legend>${manualChannels.map((channel, index) => `<label><input type="radio" name="channel" value="${channel}" ${index === 0 ? "checked" : ""}><span><i data-icon="${channel}"></i>${channel}</span></label>`).join("")}</fieldset>
<label>Name or handle<input name="name" dir="auto" maxlength="100" required autocomplete="off"></label>
<label>Request<textarea name="message" dir="auto" rows="2" maxlength="2000" required></textarea></label>
<label>Contact (optional)<input name="contact" dir="auto" maxlength="254" placeholder="Phone, email or @handle" autocomplete="off"></label>
<details id="capture-plan"><summary>Add a follow-up</summary><label>Next action<input name="next_action" dir="auto" maxlength="200"></label><label>Due date<input name="due_on" type="date"></label></details>
<p id="capture-error" role="alert"></p><footer><button class="primary" type="submit">Save enquiry</button></footer>
</form></dialog>
<p id="report-error" role="status" hidden></p>
<div class="home-grid">
<section class="w w-blue w-visitors" aria-labelledby="visitors-title"><div class="w-head"><h2 id="visitors-title">Visitors</h2><span id="comparison-label">vs previous 28 days</span></div>
<a class="w-number" data-investigate href="${reportHref("overview", demo)}"><strong data-google="sessions">\u2014</strong><small data-change="sessions"></small></a>
<div class="spark" id="visitors-spark" aria-hidden="true"></div>
<p class="w-mix" id="channel-mix"></p>
<div class="w-foot"><a class="w-mini" data-investigate href="${reportHref("pages", demo)}"><span>Page views</span><b data-google="screenPageViews">\u2014</b><small data-change="screenPageViews"></small></a><p id="ga-period" class="w-period">Loading traffic\u2026</p></div></section>
<section class="w w-orange w-enquiries" aria-labelledby="attention-title"><div class="w-head"><h2 id="attention-title">Enquiries \xB7 <b data-metric="unanswered">\u2014</b> waiting</h2><select id="enquiry-order" aria-label="Enquiry order" aria-controls="attention-list"><option value="priority">Reply first</option><option value="latest">Latest</option></select></div>
<div id="attention-list" class="w-list" aria-busy="true"><p>Loading enquiries\u2026</p></div>
<div class="w-foot"><a class="w-chip" href="/admin/?view=enquiries&amp;filter=due${suffix}">Follow-ups due <b data-metric="due">\u2014</b></a><a class="w-link" href="/admin/?view=enquiries${suffix}">All enquiries <i data-ui-arrow="right" aria-hidden="true"></i></a></div>
<p id="followup-result" class="followup-result" role="status"></p>
<dialog id="overview-followup" aria-labelledby="followup-heading">
<header><h2 id="followup-heading">Follow-up</h2><button id="followup-close" autofocus type="button" class="secondary" aria-label="Close follow-up">Close</button></header>
<p id="followup-person" dir="auto"></p><strong id="followup-task" dir="auto"></strong><p id="followup-due"></p>
<div id="followup-actions"><button type="button" class="primary" id="followup-complete">Mark complete</button><button type="button" class="secondary" id="followup-reschedule">Reschedule</button></div>
<form id="followup-form" hidden><label for="followup-date">New due date \xB7 Oman time</label>
<div class="followup-presets" role="group" aria-label="Suggested dates"><button type="button" data-days="1">Tomorrow</button><button type="button" data-days="3">In 3 days</button><button type="button" data-days="7">In 1 week</button></div>
<input type="date" id="followup-date" required><button class="primary" id="followup-save" type="submit">Save date</button></form>
<p id="followup-error" role="alert"></p><a id="followup-enquiry">Open enquiry <i data-ui-arrow="right" aria-hidden="true"></i></a></dialog>
</section>
<section class="w w-black w-live" aria-labelledby="live-title"><div class="w-head"><h2 id="live-title">On site now</h2><span class="live-dot" aria-hidden="true"></span></div>
<a class="w-number" href="${reportHref("live", demo)}"><strong id="live-users">\u2014</strong><small id="live-note">Last 30 min \xB7 GA4</small></a>
<p class="w-sub" id="recent-title">Recent page views</p><ul id="recent-page-list" class="w-list" aria-busy="true"><li>Loading page views\u2026</li></ul></section>
<section class="w w-green w-google" aria-labelledby="search-title"><div class="w-head"><h2 id="search-title">Google clicks</h2></div>
<a class="w-number" data-investigate href="${reportHref("seo", demo)}"><strong data-google="clicks">\u2014</strong><small data-change="clicks"></small></a>
<div class="spark" id="search-spark" aria-hidden="true"></div>
<div class="w-foot"><a class="w-mini" data-investigate href="${reportHref("seo", demo)}"><span>Impressions</span><b data-google="impressions">\u2014</b><small data-change="impressions"></small></a><p id="search-period" class="w-period">Loading search\u2026</p></div></section>
<section class="w w-purple w-searches" aria-labelledby="searches-title"><div class="w-head"><h2 id="searches-title">Top searches</h2><span>clicks</span></div><ol id="top-searches" class="w-list"><li>Loading searches\u2026</li></ol></section>
<section class="w w-yellow w-quotes" aria-labelledby="quotes-title"><div class="w-head"><h2 id="quotes-title">Quotes open</h2><a id="quotes-all" class="w-link" href="/admin/?view=enquiries&amp;filter=quotes${suffix}">All</a></div><div id="quote-list" class="w-list" aria-busy="true"><p>Loading\u2026</p></div></section>
</div>
<div class="home-more">
<section class="w w-white" aria-labelledby="top-pages-title"><div class="w-head"><h2 id="top-pages-title">Pages bringing enquiries</h2></div><div id="top-pages-list" class="overview-list" aria-busy="true"><p>Loading pages\u2026</p></div><p class="list-footnote" id="top-pages-note"></p></section>
<section class="w w-white w-results" aria-labelledby="results-title"><div class="report-subhead"><h2 id="results-title">Enquiry performance</h2><span id="period-label"></span></div>
<div class="performance-grid"><section class="receipt-plot"><a class="metric-link" data-receipts="receipts">Enquiries received <span data-ui-arrow="out" aria-hidden="true"></span></a><strong data-metric="submitted">\u2014</strong><div id="volume-plot" aria-live="off"></div><div class="plot-axis"><span id="plot-start"></span><span id="plot-end"></span></div></section>
<section class="outcome-box"><h3>Recorded outcomes</h3><a data-receipts="won"><span><i class="outcome-dot won"></i>Won</span><strong data-metric="won">\u2014</strong><span data-ui-arrow="out" aria-hidden="true"></span></a><a data-receipts="lost"><span><i class="outcome-dot lost"></i>Lost</span><strong data-metric="lost">\u2014</strong><span data-ui-arrow="out" aria-hidden="true"></span></a><small>Latest status change per brief in this period.</small></section>
<section class="reply-box"><h3>Median first reply</h3><strong data-metric="median">\u2014</strong><span id="reply-coverage">Loading reply history\u2026</span><small>From receipt to first logged reply.</small></section></div>
<p class="report-footnote">Receipt totals exclude spam and marked tests.</p></section>
<section class="w w-white brief-funnel" aria-labelledby="funnel-title"><div class="report-subhead"><h2 id="funnel-title">Contact form funnel</h2></div><div id="brief-funnel" aria-busy="true"><p>Loading measured visits\u2026</p></div><p class="list-footnote">Each opted-in visit counts once per step. A received brief counts when the visitor links it to that visit. Up to 30 days of activity are available.</p></section>
<section class="w w-white w-reports" aria-labelledby="investigate"><div class="report-subhead"><h2 id="investigate" tabindex="-1">All reports</h2></div><div class="report-directory">${groups}</div></section>
</div><span role="status" class="sr" id="report-status"></span></main></div></body></html>`;
}

// desk/find.json
var find_default = [["Hire Hisan Ali for a project", "/about/#marketing-roles", "Service", "Freelance digital marketing in Muscat and across the GCC", "work with Hisan client brief consultant"], ["Work", "/work/", "Page", "Client websites and research", ""], ["Templates", "/templates/", "Page", "Website styles to start from", ""], ["Services", "/services/", "Page", "Ten ways I help", ""], ["SEO and local search", "/services/#seo", "Service", "What I do, how it works and what it costs", "service hire help"], ["Google Ads", "/services/#google-ads", "Service", "What I do, how it works and what it costs", "service hire help"], ["Meta, TikTok and LinkedIn ads", "/services/#meta-ads", "Service", "What I do, how it works and what it costs", "service hire help"], ["Social media management", "/services/#social-media", "Service", "What I do, how it works and what it costs", "service hire help"], ["Websites and landing pages", "/services/#websites", "Service", "What I do, how it works and what it costs", "service hire help"], ["Creative and design", "/services/#creative", "Service", "What I do, how it works and what it costs", "service hire help"], ["Video and reels", "/services/#video", "Service", "What I do, how it works and what it costs", "service hire help"], ["AI and automation", "/services/#ai", "Service", "What I do, how it works and what it costs", "service hire help"], ["Strategy and growth", "/services/#strategy", "Service", "What I do, how it works and what it costs", "service hire help"], ["Analytics and CRO", "/services/#analytics", "Service", "What I do, how it works and what it costs", "service hire help"], ["Tools", "/tools/", "Page", "Free, private, in your browser", ""], ["Play", "/games/", "Page", "Games and 3D worlds", ""], ["Insights", "/blog/", "Page", "Guides for Oman and the GCC", ""], ["About", "/about/", "Page", "Who I am", ""], ["Typing Trainer", "/tools/typing-trainer/", "Tool", "Learn to type without looking", "touch typing lessons keyboard wpm speed practice learn 21 lessons Finger guide Progress"], ["PDF Editor", "/tools/pdf-editor/", "Tool", "Edit, sign and arrange pages", "pdf edit sign annotate pages document fill Edit text Sign Annotate"], ["Packaging Studio", "/tools/packaging-studio/", "Tool", "Dielines with a live 3D package", "packaging box dieline 3d mockup artwork print Dieline 3D preview"], ["Canvas Studio", "/tools/painting-drawing/", "Tool", "Brushes, layers and export", "painting drawing canvas studio paint draw sketch ipad brush art Brushes Layers"], ["Cube Studio", "/tools/rubiks-cube/", "Tool", "Scan a cube, follow the solve", "rubik rubiks cube solver 3d solve puzzle 3D Solver"], ["PDF Merger", "/tools/pdf-merger/", "Tool", "Combine and reorder PDFs", "merge combine join pdf documents files Merge Reorder Page ranges"], ["PDF Compressor", "/tools/pdf-compressor/", "Tool", "Shrink PDF file size", "compress reduce shrink pdf size smaller email Compress Reduce size"], ["PDF Splitter", "/tools/pdf-splitter/", "Tool", "Split or extract pages", "split pdf extract pages separate cut Split Extract"], ["PDF Organizer", "/tools/pdf-organizer/", "Tool", "Reorder, rotate, delete pages", "organize reorder rearrange rotate delete pages pdf Reorder Rotate Delete"], ["PDF to Image", "/tools/pdf-to-image/", "Tool", "Export pages as PNG, JPG or WebP", "pdf to jpg png webp image export convert pages picture PNG JPG WebP"], ["Image to PDF", "/tools/image-to-pdf/", "Tool", "Turn photos and scans into a PDF", "jpg png photo scan screenshot to pdf convert images document JPG PNG A4"], ["Image Converter", "/tools/image-converter/", "Tool", "Convert, resize and compress", "convert webp jpg jpeg png avif resize compress image format optimize WebP AVIF Resize"], ["Social Image Resizer", "/tools/social-image-resizer/", "Tool", "Every social size in one go", "social media image resize instagram facebook linkedin youtube tiktok size crop Instagram YouTube LinkedIn"], ["Colour Palette Generator", "/tools/color-palette-generator/", "Tool", "Brand colours from any image", "color colour palette extract image hex rgb brand picker HEX CSS Brand"], ["Favicon Generator", "/tools/favicon-generator/", "Tool", "Every icon size, plus .ico", "favicon ico icon apple touch android manifest website ICO Apple Android"], ["UTM Builder", "/tools/utm-builder/", "Tool", "Campaign links for GA4", "utm campaign url builder ga4 google analytics tracking link source medium UTM GA4 Presets"], ["QR Code Generator", "/tools/qr-code-generator/", "Tool", "Styled QR codes that scan", "qr code generator wifi vcard contact logo link print QR Wi-Fi Logo"], ["WhatsApp Link Generator", "/tools/whatsapp-link-generator/", "Tool", "wa.me links, buttons, QR", "whatsapp link wa.me click to chat button message wa.me Button QR"], ["Email Signature Generator", "/tools/email-signature-generator/", "Tool", "Branded HTML signatures", "email signature html gmail outlook apple mail Gmail Outlook"], ["Google Ads Calculator", "/tools/google-ads-calculator/", "Tool", "Budget, leads and ROAS", "google ads budget calculator cpc cpl leads roas ppc omr Budget ROAS OMR"], ["Marketing ROI Calculator", "/tools/marketing-roi-calculator/", "Tool", "Break-even and ROI", "roi return on investment break even campaign profit margin ROI Break-even"], ["Growth Check-up", "/growth-diagnostic/", "Tool", "Ten questions, one fix to make first", "growth diagnostic check up audit marketing quiz questions 3 min Marketing"], ["Page Speed Test", "/speed-test/", "Tool", "Core Web Vitals for any page", "page speed test core web vitals lcp cls inp performance lighthouse Speed Web vitals"], ["SERP Preview", "/tools/serp-preview/", "Tool", "Google title and description check", "serp preview google title meta description snippet length pixel SEO Meta tags"], ["Schema Generator", "/tools/schema-generator/", "Tool", "JSON-LD for rich results", "schema json-ld structured data rich results faq local business product article JSON-LD Rich results"], ["Content Analyzer", "/tools/content-analyzer/", "Tool", "Word count and readability", "content word count readability keyword density reading time character Readability SEO"], ["Keyword & Hashtag Builder", "/tools/keyword-hashtag-builder/", "Tool", "Arabic and English lists", "keyword hashtag arabic english list clean match type ads instagram Arabic Hashtags Ads"], ["Over Oman", "/over-oman/", "Game", "Flight simulator", "Flying Real map 3d play"], ["Afterdark", "/afterdark/", "Game", "Driving \xB7 Open world", "Open world Day and night Garage 3d play"], ["Evermile", "/evermile/", "Game", "Driving \xB7 Endless", "Endless Seasons 3d play"], ["Dune Glider", "/duneglider/", "Game", "Flying \xB7 Golden hour", "Flying Air race 3d play"], ["Reef Dive", "/reefdive/", "Game", "Exploration \xB7 Underwater", "Underwater Mystery 3d play"], ["Empire Street", "/empire-street/", "Game", "Tycoon \xB7 3D city", "Online co-op Saves progress Phone first 3d play"], ["Football", "/football/", "Game", "Football \xB7 5, 7 or 11 a side", "Full match 3d play"], ["Penalty", "/penalty/", "Game", "Football \xB7 Shootout", "Swipe to shoot 3d play"], ["Chess", "/chess/", "Game", "Board \xB7 3D", "Online 4 levels 3d play"], ["Ludo", "/ludo/", "Game", "Board \xB7 2 to 4 players", "Online Up to 4 3d play"], ["Tideworn", "/tideworn/", "World", "3D world \xB7 8 places", "Weather Tour 3d explore"], ["Eight Worlds", "/eight-worlds/", "World", "3D world \xB7 by sea", "Sailing 3d explore"], ["Noctiluca", "/work/noctiluca/", "World", "3D site \xB7 night sea", "Concept site 3d explore"], ["Foundry", "/work/foundry/", "World", "3D site \xB7 molten type", "Concept site 3d explore"], ["Draw & Guess", "/games/#draw", "Game", "Creative \xB7 5 rounds", "creative online friend quick play"], ["Snake Circuit", "/games/#snake", "Game", "Arcade \xB7 Endless", "arcade  quick play"], ["Tic-Tac-Toe", "/games/#tic", "Game", "Strategy \xB7 1 min", "strategy online friend quick play"], ["Four in a Row", "/games/#connect", "Game", "Strategy \xB7 Turn based", "strategy online friend quick play"], ["Dots & Boxes", "/games/#dots", "Game", "Strategy \xB7 Turn based", "strategy online friend quick play"], ["Memory Match", "/games/#memory", "Game", "Focus \xB7 2 to 4 min", "focus online friend quick play"], ["Signal Flight", "/games/#flight", "Game", "Arcade \xB7 Endless", "arcade  quick play"], ["Word Scramble", "/games/#word", "Game", "Words \xB7 10 rounds", "focus online friend quick play"], ["Mini Pong", "/games/#pong", "Game", "Arcade \xB7 Score chase", "arcade  quick play"], ["Reaction Rush", "/games/#reaction", "Game", "Reflex \xB7 30 sec", "focus  quick play"], ["Stack Drop", "/games/#stack", "Game", "Timing \xB7 Endless", "arcade  quick play"], ["Color Focus", "/games/#color", "Game", "Focus \xB7 10 rounds", "focus online friend quick play"], ["Gravity Flip", "/games/#gravity", "Game", "Arcade \xB7 One tap", "arcade  quick play"], ["Webenvo", "/templates/lawha-builder/", "Template", "Website builder \xB7 build your own site by drag and drop", "template website design demo style app mobile app web app Website builder minimal Drag and drop sections Build up to eight pages Design in English or Arabic Share a preview Download HTML, CSS, JavaScript and images"], ["Sidra Tailors", "/templates/sidra-tailors/", "Template", "Tailor shop \xB7 made-to-measure designer in 3d", "template website design demo style app mobile app web app Tailor shop 3d A 3D garment built live from your choices, on a tailor's form you can turn Four dishdasha styles and three abaya cuts Cloth, colour, embroidery, tassel, cuffs, buttons, trims and a matching kumma or sheila Zooms to the neck, sleeve or hem as you change it Measurements from your height, then fine-tuned in cm or inches with a ruler on the garment A priced order slip in OMR with ready dates, express and delivery A link that brings the same design back Works on a phone with the garment pinned at the top"], ["Fanoos Home", "/templates/fanoos-home/", "Template", "Smart home app \xB7 phone app beside a live 3d villa", "template website design demo style app mobile app web app Smart home app 3d A live 3D villa: drag to look around, tap a room to go in Device tiles: tap to switch, press for a bottom sheet A tall brightness slider, light colour from candle to daylight, an AC dial with fan modes and curtains you open by the percent Scenes and five automations that run as the day plays A time of day control: the sun moves, shadows turn, rooms glow at night Energy against solar with the biggest users and a bill estimate Gate camera with a courier at the bell, door locks and a three-mode alarm Install planner with an OMR quote and a home visit booking"], ["Nagham Keys", "/templates/nagham-keys/", "Template", "Music school website \xB7 toy keyboard you can play", "template website design demo style  Music school playful A piano played by mouse, computer keyboard or many fingers at once Six sounds: grand piano, electric piano, organ, soft strings, music box, plucked Sustain pedal, room echo, octave shift and volume Scale lights (including Hijaz), one-key chords and key names Four drum beats, a metronome and a tempo slider Record, play back and loop, plus four tunes it can teach or play"], ["Dawwar", "/templates/dawwar-clay/", "Template", "Pottery studio website \xB7 3d pottery wheel", "template website design demo style  Pottery studio 3d A 3D wheel where visitors shape the clay by dragging it Live measurements: height, width, how much it holds, clay weight Wet clay that wobbles and collapses if it leans too far Six glazes with a kiln firing, and the pot shrinks as real stoneware does Class booking in OMR that carries the visitor's own pot English and Arabic switch, and a drawn version where 3D is not available"], ["Lujain Reef", "/templates/lujain-reef/", "Template", "Dive resort website \xB7 cinematic 3d dive", "template website design demo style  Dive resort cinematic A 3D scroll film from above the island to a restaurant on the seabed A living reef with schools of fish, rays and light from the surface Tap a table in 3D and see its real view through the glass Dinner booking with sittings, menus and a live OMR total Dives and courses, villas, a dive site map and conditions by month English and Arabic switch"], ["Saat Atelier", "/templates/saat-atelier/", "Template", "Watchmaker \xB7 3d watch film and configurator", "template website design demo style online shop ecommerce store cart checkout Watchmaker 3d A 3D scroll film from the case to the beating movement An exploded view of every part, layer by layer Build your watch in 3D: metal, dial, numerals, hands, strap Caseback engraving drawn onto the 3D watch, and a wrist view Shop, bag and checkout with boutique pickup and fitting English and Arabic switch, with Arabic-Indic numerals"], ["Husn Al Noor", "/templates/husn-noor/", "Template", "Heritage museum website \xB7 3d heritage walk-through", "template website design demo style  Heritage museum 3d A 3D walk from the desert approach to the rooftop at night Carved gate doors that swing open as you scroll Lift five objects out of their cases and turn them in 3D Timed tickets with guided tour or audio guide Events, school visits and a plan-your-visit guide English and Arabic switch, written for both"], ["Oman \u2014 The Living Atlas", "/templates/oman-atlas/", "Template", "Travel guide website \xB7 from the harbour to the souq", "template website design demo style  Travel guide cinematic Scroll through the miniature city Jump between neighbourhoods Explore the walking guide Open each stop in Maps"], ["Iloa", "/templates/iloa/", "Template", "Island retreat website \xB7 interactive island map", "template website design demo style  Island retreat 3d Rotate the island and visit four spots Switch between morning and sunset Compare beach and lagoon villas Save a stay estimate with your dates"], ["Vesper", "/templates/volt-city/", "Template", "Virtual city website \xB7 neon streets", "template website design demo style  Virtual city 3d Walk with touch controls or a keyboard Take a guided tour of five locations Turn the rain on or off Listen to the city after midnight"], ["Tannour", "/templates/tannour-table/", "Template", "Chef's table restaurant website \xB7 3d fire-lit kitchen", "template website design demo style  Chef's table restaurant cinematic A 3D scroll film from the street to the open kitchen A seven-course tasting menu in 3D you can turn Dishes that change for vegetarian, no nuts or no shellfish Pick your seat at the ten-seat counter in 3D Reservation with sittings, pairings and a live OMR total English and Arabic switch"], ["Afterglow", "/templates/afterglow/", "Template", "Botanical art studio \xB7 luminous floral portraits", "template website design demo style app mobile app web app Botanical art studio motion Name-driven layered blooms Four parent flowers and five colourways Adjustable petal count, width and twist Local garden and three PNG formats"], ["Gatehouse", "/templates/gatehouse/", "Template", "Split-flap studio \xB7 airport departure board", "template website design demo style app mobile app web app Split-flap studio retro Staggered flap animation with optional sound Four starting layouts Editable timing and local saving Full-screen playback, PNG and video export"], ["Bay", "/templates/bay-studio/", "Template", "Modular furniture planner \xB7 sunlit furniture workshop", "template website design demo style app mobile app web app Modular furniture planner 3d Exploded construction view Automatic wall fitting Five frame colours and three board finishes Individual compartment styling Downloadable OMR estimate"], ["Falak Airways", "/templates/falak-air/", "Template", "Airline website \xB7 cinematic 3d flight", "template website design demo style  Airline 3d A 3D scroll film from above the clouds, through a window, into the cabin 72 seats you can open in 3D or pick on an accessible seat plan Window, aisle, extra legroom and Business filters Booking with fares, passengers, review and a drawn boarding pass Route map, cabin experience, loyalty club and flight status English and Arabic switch"], ["Manara Heights", "/templates/manara-heights/", "Template", "Apartment building website \xB7 3d walk-in apartments", "template website design demo style  Apartment building 3d 3D tower where lit windows are apartments for sale Scroll through the glass into a furnished apartment Light switches, day and night, curtains and three finishes Five apartment types with drawn floor plans and a floor picker Payment plan calculator and viewing booking English and Arabic switch"], ["Sahra Retreat", "/templates/sahra-retreat/", "Template", "Desert resort website \xB7 cinematic and immersive", "template website design demo style  Desert resort cinematic 3D dunes that turn from sunset to starry night as you scroll Tent and villa picker with nightly rates and what\u2019s included Experiences and spa treatments you add to your stay Live star map of tonight\u2019s sky with Arabic star names Booking with a date calendar, availability and a live OMR total English and Arabic switch with right-to-left layout"], ["Kinetic Press", "/templates/kinetic-press/", "Template", "Motion studio \xB7 kinetic poster archive", "template website design demo style app mobile app web app Motion studio motion Nine original prints and seven motion scores Scroll-driven print archive and interactive optical effects Local image import, titles, paper colours and playback speed Square, portrait and widescreen PNG or motion exports Counting loader, chapter rail, and headings whose letters scatter and assemble Prices that roll like a counter when you switch quantity"], ["Qamar Motors", "/templates/qamar-motors/", "Template", "Car rental website \xB7 3d showroom", "template website design demo style  Car rental 3d 3D car you can turn, repaint and light up Wheels, interior and four camera views Fleet filters and a side-by-side compare Rental builder with insurance, extras and a live OMR total Lease calculator with an animated chart Branches with open-now status and a chat button"], ["Mirage Fest", "/templates/mirage-fest/", "Template", "Music festival \xB7 psychedelic and generative", "template website design demo style online shop ecommerce store cart checkout Music festival psychedelic Moving background that reacts to the pointer and the music A music loop made in the browser, with a preview for every act Timetable that builds My schedule and warns about clashes Tickets with stock bars, add-ons and a merch shop Checkout with promo codes and an e-ticket Festival map with tappable pins"], ["Forma", "/templates/forma-studio/", "Template", "Architecture studio website \xB7 architectural monochrome", "template website design demo style  Architecture studio monochrome 3D house that builds itself as you scroll Markers that explain shade, airflow and the courtyard Project index with drawn plans and a before and after slider Fee estimator in OMR that leads into a consultation Process timeline, team and journal"], ["Side A", "/templates/side-a/", "Template", "Record studio \xB7 independent record workshop", "template website design demo style app mobile app web app Record studio retro Four instruments and sixteen editable steps Three original starting grooves and sleeve illustrations Editable tempo, release title and artist Local session saving, WAV and PNG exports"], ["Bloom & Bay", "/templates/bloom-bay/", "Template", "Florist \xB7 organic and hand-made", "template website design demo style online shop ecommerce store cart checkout Florist organic Bouquet studio: pick, drag and arrange swaying flowers Card message with a live handwritten preview Shop with filters, search, wishlist and quick view Same-day delivery slots with a 2pm cut-off Checkout with cash or card on delivery Weekly flower subscriptions"], ["Harf", "/templates/harf-learn/", "Template", "Kids learning app \xB7 gamified and joyful", "template website design demo style app mobile app web app Kids learning app gamified Trace Arabic letters with a finger, scored with stars Matching and listening games in Arabic and English Lesson map, XP, daily streak and quests League, sticker book and a mascot that reacts Parents area with progress, time limits and plans"], ["Lulu", "/templates/lulu-salon/", "Template", "Salon booking app \xB7 soft 3d clay", "template website design demo style app mobile app web app Salon booking app clay Try a look: nails, hair, lips and brows that change live Book a saved look in one tap with the right stylist Services, stylists, a 14-day strip and real time slots Visits with reschedule, cancel and book again Loyalty pearls and a gift card designer 3D clay shapes that squish when tapped"], ["Orbit Audio", "/templates/orbit-audio/", "Template", "Product launch website \xB7 3d and futuristic", "template website design demo style  Product launch 3d 3D product you can drag and turn Scroll story that flies to each feature Finish picker that recolours the 3D model live Pre-order with Muscat delivery areas and a live total Specs, comparison table and questions Drawn fallback when 3D is not available"], ["Mawj Eats", "/templates/mawj-eats/", "Template", "Food delivery app \xB7 vibrant app", "template website design demo style app mobile app web app Food delivery app vibrant Phone app with a bottom tab bar and swipe-down sheets Restaurants with filters, menus and item options Basket with tips, notes, scheduling and promo codes Live map with the rider moving and an arrival countdown Order history, favourites and a working dark mode"], ["Loudhouse Studio", "/templates/loudhouse-studio/", "Template", "Creative agency website \xB7 kinetic and loud", "template website design demo style  Creative agency motion Headline letters that stretch towards the pointer Custom cursor that grows over the work Project filter with full-screen case studies Scroll-lit manifesto and a sideways services section Brief form with budget chips"], ["Souq Fresh", "/templates/souq-fresh/", "Template", "Grocery store \xB7 fresh and friendly", "template website design demo style online shop ecommerce store cart checkout Grocery store fresh Delivery area picker that updates time and fee Quantity steppers and fly-to-basket on every product Recipes that add all their ingredients in one tap Weekly basket builder with a saving Four-step checkout and an animated order tracker"], ["Jelly Jump", "/templates/jelly-jump/", "Template", "Family attraction website \xB7 playful and fun", "template website design demo style  Family attraction playful Characters that react when tapped Built-in game with a discount code prize Birthday party builder with a live OMR total Ticket booking by day and time slot Play zones filtered by age"], ["Offset Press", "/templates/offset-press/", "Template", "Poster studio \xB7 two-ink print workshop", "template website design demo style app mobile app web app Poster studio brutalist Three two-colour ink pairs Continuously adjustable wave spacing Full-resolution PNG artwork Illustrated proof archive with loadable ink recipes"], ["Falaj Pay", "/templates/falaj-pay/", "Template", "Finance app \xB7 glass and fluid", "template website design demo style app mobile app web app Finance app glass Virtual card that tilts in 3D, freezes and changes colour Slide-to-send payments that update the balance Savings goals with progress rings Spending charts, a category donut and budget alerts Bill splitter"], ["Wadi Trails", "/templates/wadi-trails/", "Template", "Tour company website \xB7 adventurous and immersive", "template website design demo style  Tour company 3d Live 3D wadi landscape that follows the pointer Tour filters by landscape, effort and length Route map that draws each trip with its stops Day-by-day itineraries Trip builder with a live OMR price and group saving"], ["Oud & Amber", "/templates/oud-amber/", "Template", "Perfume shop \xB7 luxury and sensual", "template website design demo style online shop ecommerce store cart checkout Perfume shop luxury 3D glass bottle you can turn, refilled when you pick a scent Scent finder quiz that adds its matches to the bag Shop with scent families, sizes and a scent pyramid Engraving and gift wrap with a live preview Bag with promo codes and a four-step checkout"], ["Circuit Lab", "/templates/circuit-lab/", "Template", "Electronics store \xB7 brutalist and techy", "template website design demo style online shop ecommerce store cart checkout Electronics store brutalist Product drop with a live countdown and stock bar Filters by brand, price and specs, with search as you type Compare up to three products, differences highlighted Desk setup builder with bundle discounts Product options, delivery dates and warranty add-ons"], ["Karak Club", "/templates/karak-club/", "Template", "Caf\xE9 website \xB7 retro and fun", "template website design demo style  Caf\xE9 retro Interactive karak flavour selector Build-your-karak mixer with a live price Order ahead for pickup with branch hours in Muscat time Stamp card and a deal wheel Events with seat saving"], ["Meridian House", "/templates/meridian-house/", "Template", "Clock atelier website \xB7 horological editorial", "template website design demo style  Clock atelier luxury Three custom instrument faces City-local date and digital time Keyboard-accessible collection selector Illustrated dial catalogue with movement notes"], ["Atelier Noon", "/templates/atelier-noon/", "Template", "Fashion boutique website \xB7 editorial and minimal", "template website design demo style  Fashion boutique editorial Lookbook that scrolls sideways Shop with filters, sorting and colour swatches Quick view with sizes and sold-out sizes Bag with OMR totals and a free-delivery bar Private styling booking"], ["Tally Desk", "/templates/tally-desk/", "Template", "Software company website \xB7 clean swiss minimal", "template website design demo style  Software company minimal Invoice builder in the hero with VAT and Draft, Sent and Paid Arabic and English switch with right-to-left layout Pricing finder slider and comparison table Time-saved calculator Free trial and book-a-demo forms"], ["Pulse Yard", "/templates/pulse-yard/", "Template", "Gym website \xB7 neon and energetic", "template website design demo style  Gym neon Classes starting soon with live countdowns Weekly timetable with filters and reservations Three-question quiz that suggests a plan Monthly and yearly prices with a compare table Free trial day booking"], ["Night Letters", "/templates/nightletters/", "Template", "City postcard studio \xB7 waterfront at dusk", "template website design demo style app mobile app web app City postcard studio 3d Guided flight with drag controls Up to twelve characters in lights Three window colours and fireworks PNG download and a shareable link"], ["Ember & Saffron", "/templates/ember-saffron/", "Template", "Restaurant website \xB7 bold and warm", "template website design demo style  Restaurant bold Menu tabs with vegetarian and spicy filters Open now status in Muscat time Table booking that ends in WhatsApp Opening hours with today highlighted Moving dish ticker"], ["Tideline Radio", "/templates/tideline-radio/", "Template", "Ambient sound mixer \xB7 coastal field instrument", "template website design demo style app mobile app web app Ambient sound mixer organic Three coastal presets Independent surf, wind and buoy levels User-controlled audio playback Station field notes with one-click tuning"], ["Calma Dental", "/templates/calma-dental/", "Template", "Dental clinic website \xB7 clean and calm", "template website design demo style  Dental clinic calm Three-step booking with taken slots greyed out Next free slot in the hero Treatments with \u201Cfrom\u201D prices Team cards with languages spoken Questions that open and close"], ["Sablon Residences", "/templates/sablon-residences/", "Template", "Real estate website \xB7 dark and luxurious", "template website design demo style  Real estate dark Residences filtered by bedrooms and view Floor plans you explore room by room Payment plan by construction milestone Private viewing form linked to each home Drawn sunset skyline"], ["SEO, mapped", "/blog/seo-strategy-hub/", "Roadmap", "20 guides in four stages, from foundations to staying visible.", "guide path learn"], ["Google Ads, mapped", "/blog/google-ads-topic-map/", "Roadmap", "16 guides in four stages, from first campaign to steady growth.", "guide path learn"], ["Social media, mapped", "/blog/meta-social-topic-map/", "Roadmap", "18 guides in four stages for organic, paid and creator work.", "guide path learn"], ["Home", "/", "Page", "I\u2019m Hisan Ali, a digital marketer based in Muscat. Explore my SEO, Google Ads and web design work, or send a brief for\u2026", "Marketing that brings customers."], ["\u062A\u0633\u0648\u064A\u0642 \u064A\u062C\u0644\u0628 \u0644\u0643 \u0627\u0644\u0639\u0645\u0644\u0627\u0621.", "/ar/", "\u0639\u0631\u0628\u064A", "\u0623\u0646\u0627 \u062D\u0633\u0627\u0646 \u0639\u0644\u064A\u060C \u0645\u0633\u0648\u0651\u0642 \u0631\u0642\u0645\u064A \u0645\u0642\u064A\u0645 \u0641\u064A \u0645\u0633\u0642\u0637. \u0627\u0637\u0651\u0644\u0639 \u0639\u0644\u0649 \u0646\u0645\u0627\u0630\u062C \u0645\u0646 \u0623\u0639\u0645\u0627\u0644\u064A \u0641\u064A \u062A\u062D\u0633\u064A\u0646 \u0645\u062D\u0631\u0643\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0648\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062C\u0648\u062C\u0644 \u0648\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0645\u0648\u0627\u0642\u0639\u060C\u2026", "\u062E\u0628\u064A\u0631 \u062A\u0633\u0648\u064A\u0642 \u0631\u0642\u0645\u064A \u0641\u064A \u0639\u064F\u0645\u0627\u0646"], ["\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0641\u064A \u0627\u0644\u0628\u062D\u0631\u064A\u0646", "/ar/bahrain/", "\u0639\u0631\u0628\u064A", "\u0643\u064A\u0641 \u062A\u0636\u0639 \u062E\u0637\u0629 \u062A\u0633\u0648\u064A\u0642 \u0644\u0646\u0634\u0627\u0637\u0643 \u0641\u064A \u0627\u0644\u0628\u062D\u0631\u064A\u0646\u061F \u064A\u0648\u0636\u0651\u062D \u0645\u062B\u0627\u0644 \u0645\u0642\u0647\u0649 \u0641\u064A \u0627\u0644\u0645\u0646\u0627\u0645\u0629 \u0643\u064A\u0641 \u062A\u062E\u062A\u0627\u0631 \u0627\u0644\u062C\u0645\u0647\u0648\u0631 \u0648\u0627\u0644\u0642\u0646\u0627\u0629 \u062E\u0644\u0627\u0644 \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0623\u0648\u0644 \u0648\u062A\u0642\u064A\u0633\u2026", "\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0641\u064A \u0627\u0644\u0628\u062D\u0631\u064A\u0646"], ["\u0643\u064A\u0641 \u062A\u062E\u062A\u0627\u0631 \u0645\u0633\u0648\u0651\u0642\u064B\u0627 \u0631\u0642\u0645\u064A\u064B\u0627 \u0644\u0639\u0645\u0644\u0643 \u0641\u064A \u0639\u064F\u0645\u0627\u0646\u061F", "/ar/best-digital-marketer-oman/", "\u0639\u0631\u0628\u064A", "\u0643\u064A\u0641 \u062A\u0642\u0627\u0631\u0646 \u0639\u0631\u0648\u0636 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0641\u064A \u0639\u064F\u0645\u0627\u0646\u061F \u062F\u0644\u064A\u0644 \u064A\u0634\u0645\u0644 \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0633\u0627\u0628\u0642\u0629\u060C \u0648\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0623\u062A\u0639\u0627\u0628\u060C \u0648\u0645\u062B\u0627\u0644\u064B\u0627 \u0644\u0641\u0631\u064A\u0642 \u0641\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u2026", "\u0643\u064A\u0641 \u062A\u062E\u062A\u0627\u0631 \u0645\u0633\u0648\u0651\u0642\u064B\u0627 \u0631\u0642\u0645\u064A\u064B\u0627 \u0641\u064A \u0639\u064F\u0645\u0627\u0646\u061F"], ["\u0643\u064A\u0641 \u062A\u062E\u062A\u0627\u0631 \u0648\u0643\u0627\u0644\u0629 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0641\u064A \u0639\u064F\u0645\u0627\u0646", "/ar/blog/digital-marketing-agency-oman/", "\u0639\u0631\u0628\u064A", "\u0642\u0628\u0644 \u0627\u0644\u062A\u0639\u0627\u0642\u062F \u0645\u0639 \u0648\u0643\u0627\u0644\u0629 \u0641\u064A \u0639\u064F\u0645\u0627\u0646\u060C \u0642\u0627\u0631\u0646 \u0628\u064A\u0646 \u0639\u0631\u0648\u0636 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u0645\u0634\u0645\u0648\u0644\u0629. \u0627\u0633\u0623\u0644 \u0639\u0646 \u0645\u0644\u0643\u064A\u0629 \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0648\u0637\u0631\u064A\u0642\u0629 \u0625\u0639\u062F\u0627\u062F \u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631\u2026", "\u0643\u064A\u0641 \u062A\u0642\u0627\u0631\u0646 \u0628\u064A\u0646 \u0648\u0643\u0627\u0644\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0641\u064A \u0639\u064F\u0645\u0627\u0646\u061F"], ["\u0645\u0627 \u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0627\u0644\u062A\u064A \u064A\u0633\u062A\u062D\u0642 \u0645\u0634\u0631\u0648\u0639\u0643 \u0641\u064A \u0639\u064F\u0645\u0627\u0646 \u0623\u0646 \u064A\u062F\u0641\u0639 \u0645\u0642\u0627\u0628\u0644\u0647\u0627\u061F", "/ar/blog/digital-marketing-services-oman/", "\u0639\u0631\u0628\u064A", "\u062D\u062F\u0651\u062F \u0645\u0627 \u0625\u0630\u0627 \u0643\u0627\u0646\u062A \u0627\u0644\u0623\u0648\u0644\u0648\u064A\u0629 \u0644\u0645\u0648\u0642\u0639\u0643 \u0623\u0645 \u0644\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0623\u0645 \u0644\u0644\u0638\u0647\u0648\u0631 \u0641\u064A \u0627\u0644\u0628\u062D\u062B. \u0648\u0642\u0627\u0631\u0646 \u0628\u064A\u0646 \u062F\u0648\u0631 \u0627\u0644\u0645\u0633\u062A\u0642\u0644 \u0648\u0627\u0644\u0645\u0633\u062A\u0634\u0627\u0631 \u0648\u0627\u0644\u0648\u0643\u0627\u0644\u0629 \u0642\u0628\u0644 \u062A\u062E\u0635\u064A\u0635\u2026", "\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0641\u064A \u0639\u064F\u0645\u0627\u0646: \u0645\u0627 \u0627\u0644\u0630\u064A \u064A\u062C\u0628 \u0623\u0646 \u062A\u062F\u0641\u0639 \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0645\u0642\u0627\u0628\u0644\u0647 \u0641\u0639\u0644\u064B\u0627 \u0641\u064A 2026"], ["\u0623\u0641\u0636\u0644 10 \u0623\u062F\u0648\u0627\u062A \u0644\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u064A\u062C\u0628 \u0623\u0646 \u064A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0643\u0644 \u0645\u0633\u0648\u0651\u0642 \u0641\u064A \u0639\u064F\u0645\u0627\u0646", "/ar/blog/digital-marketing-tools-oman/", "\u0639\u0631\u0628\u064A", "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0623\u062F\u0648\u0627\u062A \u0644\u0644\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u064A\u0629 \u0648\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u062D\u0645\u0644\u0627\u062A \u0648\u0625\u0639\u062F\u0627\u062F \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0648\u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631. \u0627\u062E\u062A\u0631 \u0645\u0646\u0647\u0627 \u0645\u0627 \u062A\u062D\u062A\u0627\u062C\u0647 \u0644\u062A\u0646\u0638\u064A\u0645 \u0639\u0645\u0644\u0643\u2026", "\u0639\u0634\u0631 \u0623\u062F\u0648\u0627\u062A \u0644\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u062D\u0645\u0644\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642\u064A\u0629 \u0648\u0642\u064A\u0627\u0633\u0647\u0627 \u0641\u064A \u0639\u064F\u0645\u0627\u0646"], ["\u062F\u0644\u064A\u0644 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0639\u0628\u0631 \u0641\u064A\u0633\u0628\u0648\u0643 \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0639\u064F\u0645\u0627\u0646 2026", "/ar/blog/facebook-marketing-oman-2026/", "\u0639\u0631\u0628\u064A", "\u0623\u0646\u0634\u0626 \u0635\u0641\u062D\u0629 \u0634\u0631\u0643\u062A\u0643 \u0639\u0644\u0649 \u0641\u064A\u0633\u0628\u0648\u0643 \u0648\u062E\u0637\u0651\u0637 \u0644\u0645\u062D\u062A\u0648\u0649 \u064A\u0646\u0627\u0633\u0628 \u062C\u0645\u0647\u0648\u0631\u0643 \u0641\u064A \u0639\u064F\u0645\u0627\u0646. \u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0637\u0631\u0642 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0648\u0627\u0644\u0645\u062A\u0627\u062C\u0631\u2026", "\u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0639\u0628\u0631 \u0641\u064A\u0633\u0628\u0648\u0643 \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0639\u064F\u0645\u0627\u0646 \u0639\u0627\u0645 2026"], ["\u062A\u062D\u0633\u064A\u0646 \u0645\u0644\u0641 \u0627\u0644\u0646\u0634\u0627\u0637 \u0627\u0644\u062A\u062C\u0627\u0631\u064A \u0639\u0644\u0649 \u062C\u0648\u062C\u0644 \u0641\u064A \u0639\u064F\u0645\u0627\u0646: \u0643\u064A\u0641 \u062A\u062A\u0635\u062F\u0651\u0631 \u0627\u0644\u062E\u0631\u0627\u0626\u0637 \u0641\u064A 2026", "/ar/blog/google-business-profile-oman/", "\u0639\u0631\u0628\u064A", "\u0631\u0627\u062C\u0639 \u0641\u0626\u0629 \u0646\u0634\u0627\u0637\u0643 \u0648\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062E\u062F\u0645\u0629 \u0648\u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0641\u064A \u0645\u0644\u0641\u0643 \u0627\u0644\u062A\u062C\u0627\u0631\u064A \u0639\u0644\u0649 \u062C\u0648\u062C\u0644. \u062A\u0623\u0643\u0651\u062F \u0645\u0646 \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 \u0645\u0639 \u0628\u064A\u0627\u0646\u0627\u062A\u2026", "\u062A\u062D\u0633\u064A\u0646 \u0645\u0644\u0641 \u0646\u0634\u0627\u0637\u0643 \u0627\u0644\u062A\u062C\u0627\u0631\u064A \u0639\u0644\u0649 \u062C\u0648\u062C\u0644 \u0648\u0638\u0647\u0648\u0631\u0647 \u0641\u064A \u062E\u0631\u0627\u0626\u0637 \u0639\u064F\u0645\u0627\u0646"], ["\u0643\u064A\u0641 \u062A\u062E\u062A\u0627\u0631 \u062E\u062F\u0645\u0629 \u0644\u062C\u0630\u0628 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u0645\u062D\u062A\u0645\u0644\u064A\u0646 \u0641\u064A \u0639\u064F\u0645\u0627\u0646\u061F", "/ar/blog/lead-generation-services-oman/", "\u0639\u0631\u0628\u064A", "\u0642\u0627\u0631\u0646 \u0628\u064A\u0646 \u062E\u062F\u0645\u0627\u062A \u062C\u0630\u0628 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0641\u064A \u0639\u064F\u0645\u0627\u0646 \u0628\u062D\u0633\u0628 \u0637\u0631\u064A\u0642\u0629 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0648\u062A\u0642\u064A\u064A\u0645 \u062C\u062F\u0651\u064A\u0629 \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631\u0627\u062A \u0648\u0645\u062A\u0627\u0628\u0639\u062A\u0647\u0627. \u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0645\u0642\u0627\u064A\u064A\u0633\u2026", "\u062E\u062F\u0645\u0627\u062A \u062A\u0648\u0644\u064A\u062F \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u0645\u062D\u062A\u0645\u0644\u064A\u0646 \u0641\u064A \u0639\u064F\u0645\u0627\u0646: \u0645\u0627 \u0627\u0644\u0630\u064A \u064A\u062C\u0628 \u0623\u0646 \u062A\u0628\u062D\u062B \u0639\u0646\u0647 \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u0639\u0644\u064B\u0627"], ["\u062F\u0644\u064A\u0644 \u0645\u0637\u0627\u0639\u0645 \u0645\u0633\u0642\u0637 \u0648\u0645\u062A\u0627\u062C\u0631\u0647\u0627 \u0644\u0644\u0638\u0647\u0648\u0631 \u0641\u064A \u0628\u062D\u062B \u062C\u0648\u062C\u0644 \u0648\u062E\u0631\u0627\u0626\u0637\u0647", "/ar/blog/local-seo-muscat-businesses/", "\u0639\u0631\u0628\u064A", "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u062E\u0637\u0648\u0627\u062A \u0645\u0631\u0627\u062C\u0639\u0629 \u0638\u0647\u0648\u0631 \u0645\u0637\u0639\u0645 \u0641\u064A \u0627\u0644\u0642\u0631\u0645 \u0648\u0645\u062D\u0644 \u0645\u062C\u0648\u0647\u0631\u0627\u062A \u0641\u064A \u0627\u0644\u062E\u0648\u064A\u0631 \u0639\u0644\u0649 \u062E\u0631\u0627\u0626\u0637 \u062C\u0648\u062C\u0644. \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0645\u0648\u0642\u0639 \u0627\u0644\u0645\u062F\u062E\u0644 \u0648\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0637\u0639\u0627\u0645\u2026", "\u062F\u0644\u064A\u0644 \u0645\u0637\u0627\u0639\u0645 \u0645\u0633\u0642\u0637 \u0648\u0645\u062A\u0627\u062C\u0631\u0647\u0627 \u0644\u0644\u0638\u0647\u0648\u0631 \u0641\u064A \u0628\u062D\u062B \u062C\u0648\u062C\u0644 \u0648\u062E\u0631\u0627\u0626\u0637\u0647"], ["\u0623\u0647\u0644\u064B\u0627 \u0628\u0643 . \u0644\u0646\u062A\u062D\u062F\u0651\u062B \u0639\u0646 \u0645\u0634\u0631\u0648\u0639\u0643.", "/ar/contact/", "\u0639\u0631\u0628\u064A", "\u0623\u0631\u0633\u0644 \u062A\u0641\u0627\u0635\u064A\u0644 \u0645\u0634\u0631\u0648\u0639\u0643 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0625\u0644\u0649 \u062D\u0633\u0627\u0646 \u0639\u0644\u064A \u0641\u064A \u0645\u0633\u0642\u0637 \u0644\u0637\u0644\u0628 \u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0623\u0648 \u062A\u062D\u0633\u064A\u0646 \u0645\u062D\u0631\u0643\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0623\u0648 \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A.", "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u062D\u0633\u0627\u0646 \u0639\u0644\u064A"], ["\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0641\u064A \u0645\u0633\u0642\u0637\u060C \u0639\u064F\u0645\u0627\u0646", "/ar/gcc/oman/", "\u0639\u0631\u0628\u064A", "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u062E\u062F\u0645\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0627\u0644\u0645\u062D\u0644\u064A \u0648\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062C\u0648\u062C\u0644 \u0648\u0625\u062F\u0627\u0631\u0629 \u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0639\u064F\u0645\u0627\u0646\u060C \u0645\u0639 \u0623\u0645\u062B\u0644\u0629 \u0645\u0646 \u0645\u0633\u0642\u0637 \u0644\u0645\u0643\u0627\u062A\u0628 \u0627\u0644\u062A\u0635\u0645\u064A\u0645\u2026", "\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0641\u064A \u0645\u0633\u0642\u0637 \u0648\u0639\u064F\u0645\u0627\u0646"], ["\u062E\u0628\u064A\u0631 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062C\u0648\u062C\u0644 \u0641\u064A \u0639\u064F\u0645\u0627\u0646 \u0643\u0645 \u064A\u0643\u0644\u0651\u0641\u0643 \u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631\u061F", "/ar/google-ads-oman/", "\u0639\u0631\u0628\u064A", "\u0623\u0633\u0627\u0639\u062F \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0639\u064F\u0645\u0627\u0646 \u0639\u0644\u0649 \u0625\u062F\u0627\u0631\u0629 \u062D\u0645\u0644\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0639\u0644\u0649 \u062C\u0648\u062C\u0644. \u0646\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0628\u0627\u0644\u0631\u064A\u0627\u0644 \u0627\u0644\u0639\u064F\u0645\u0627\u0646\u064A \u0648\u0639\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0648\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0647\u0628\u0648\u0637\u060C\u2026", "\u0625\u062F\u0627\u0631\u0629 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062C\u0648\u062C\u0644 \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0639\u064F\u0645\u0627\u0646"], ["\u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0641\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629: \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062C\u0648\u0627\u0644 \u0641\u064A \u0627\u0644\u0645\u0642\u062F\u0651\u0645\u0629", "/ar/ksa/", "\u0639\u0631\u0628\u064A", "\u0643\u064A\u0641 \u062A\u0635\u0644 \u0625\u0644\u0649 \u062C\u0645\u0647\u0648\u0631\u0643 \u0641\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629\u061F \u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0628\u062D\u062B \u0627\u0644\u0645\u062D\u0644\u064A \u0641\u064A \u0627\u0644\u0631\u064A\u0627\u0636 \u0648\u062C\u062F\u0629\u060C \u0648\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0633\u0646\u0627\u0628 \u0634\u0627\u062A \u0648\u062A\u064A\u0643 \u062A\u0648\u0643\u060C \u0648\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u062D\u0645\u0644\u0627\u062A \u0644\u064A\u0648\u0645\u2026", "\u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629"], ["\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0641\u064A \u0627\u0644\u0643\u0648\u064A\u062A", "/ar/kuwait/", "\u0639\u0631\u0628\u064A", "\u0645\u062A\u0649 \u062A\u062E\u062A\u0627\u0631 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062C\u0648\u062C\u0644 \u0623\u0648 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645 \u0644\u0646\u0634\u0627\u0637\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u064A\u062A\u061F \u0645\u062B\u0627\u0644 \u0645\u0646 \u0627\u0644\u0633\u0627\u0644\u0645\u064A\u0629 \u064A\u0648\u0636\u0651\u062D \u0643\u064A\u0641 \u062A\u0642\u064A\u0633 \u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0648\u0627\u0644\u062D\u062C\u0632 \u0628\u0627\u0644\u062F\u064A\u0646\u0627\u0631\u2026", "\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0641\u064A \u0627\u0644\u0643\u0648\u064A\u062A \u0639\u0644\u0649 \u062C\u0648\u062C\u0644 \u0648\u0645\u064A\u062A\u0627"], ["\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062C\u0648\u062C\u0644 \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0642\u0637\u0631", "/ar/qatar/", "\u0639\u0631\u0628\u064A", "\u0623\u0631\u0627\u062C\u0639 \u062D\u0645\u0644\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0639\u0644\u0649 \u062C\u0648\u062C\u0644 \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0642\u0637\u0631\u060C \u0645\u0646 \u0639\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0648\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0625\u0644\u0649 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0633\u0639\u064A\u0631\u2026", "\u0645\u062A\u062E\u0635\u0635 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062C\u0648\u062C\u0644 \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0642\u0637\u0631"], ["\u062E\u0628\u064A\u0631 \u0633\u064A\u0648 \u0641\u064A \u0639\u064F\u0645\u0627\u0646 \u0638\u0647\u0648\u0631 \u0641\u064A \u062C\u0648\u062C\u0644 \u064A\u062C\u0644\u0628 \u0627\u0633\u062A\u0641\u0633\u0627\u0631\u0627\u062A", "/ar/seo-oman/", "\u0639\u0631\u0628\u064A", "\u0627\u0637\u0644\u0628 \u062A\u062F\u0642\u064A\u0642 \u0645\u0648\u0642\u0639\u0643 \u0645\u0646 \u062D\u0633\u0627\u0646 \u0639\u0644\u064A \u0641\u064A \u0645\u0633\u0642\u0637. \u0623\u0631\u0627\u062C\u0639 \u0638\u0647\u0648\u0631 \u0646\u0634\u0627\u0637\u0643 \u0639\u0644\u0649 \u062E\u0631\u0627\u0626\u0637 \u062C\u0648\u062C\u0644 \u0648\u0635\u0641\u062D\u0627\u062A \u062E\u062F\u0645\u0627\u062A\u0643 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629\u060C \u0648\u0623\u0631\u062A\u0651\u0628\u2026", "\u062E\u0628\u064A\u0631 \u062A\u062D\u0633\u064A\u0646 \u0645\u062D\u0631\u0643\u0627\u062A \u0627\u0644\u0628\u062D\u062B \u0641\u064A \u0639\u064F\u0645\u0627\u0646"], ["\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0648\u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0648\u0627\u0644\u062A\u0635\u0645\u064A\u0645 \xB7 \u0645\u0633\u0642\u0637", "/ar/services/", "\u0639\u0631\u0628\u064A", "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u062E\u062F\u0645\u0627\u062A\u064A \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0639\u064F\u0645\u0627\u0646\u060C \u0645\u0646 \u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u0638\u0647\u0648\u0631 \u0641\u064A \u0627\u0644\u0628\u062D\u062B \u0648\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0625\u0644\u0649 \u0625\u0639\u062F\u0627\u062F \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0648\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0645\u0648\u0627\u0642\u0639. \u0627\u0637\u0651\u0644\u0639\u2026", "\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0648\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0645\u0648\u0627\u0642\u0639 \u0641\u064A \u0639\u064F\u0645\u0627\u0646"], ["\u0625\u062F\u0627\u0631\u0629 \u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A \u0641\u064A \u0639\u064F\u0645\u0627\u0646", "/ar/social-media-oman/", "\u0639\u0631\u0628\u064A", "\u0623\u0639\u062F\u0651 \u062E\u0637\u0637 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0634\u0647\u0631\u064A\u0629 \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0639\u064F\u0645\u0627\u0646 \u0648\u0623\u062F\u064A\u0631 \u062D\u0645\u0644\u0627\u062A\u0647\u0627 \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645 \u0648\u0641\u064A\u0633\u0628\u0648\u0643. \u0627\u0637\u0651\u0644\u0639 \u0639\u0644\u0649 \u0646\u0645\u0648\u0630\u062C \u0644\u0644\u062E\u0637\u0629 \u0648\u0637\u0631\u064A\u0642\u0629 \u0645\u062A\u0627\u0628\u0639\u0629\u2026", "\u0625\u062F\u0627\u0631\u0629 \u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A \u0641\u064A \u0639\u064F\u0645\u0627\u0646 \u0645\u0646 \u062E\u0637\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0625\u0644\u0649 \u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631\u0627\u062A"], ["\u0645\u0627 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629 \u0645\u0646 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062C\u0648\u062C\u0644\u061F", "/ar/tools/google-ads-calculator/", "\u0639\u0631\u0628\u064A", "\u0627\u062D\u0633\u0628 \u0627\u0644\u0646\u0642\u0631\u0627\u062A \u0648\u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629 \u0645\u0646 \u0645\u064A\u0632\u0627\u0646\u064A\u062A\u0643 \u0628\u0627\u0644\u0631\u064A\u0627\u0644 \u0627\u0644\u0639\u064F\u0645\u0627\u0646\u064A\u060C \u0623\u0648 \u0627\u062D\u0633\u0628 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0627\u0644\u0644\u0627\u0632\u0645\u0629 \u0644\u0647\u062F\u0641\u0643 \u0627\u0644\u0634\u0647\u0631\u064A\u060C \u062B\u0645 \u0639\u062F\u0651\u0644 \u0645\u0644\u062E\u0635\u2026", "\u062D\u0627\u0633\u0628\u0629 \u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062C\u0648\u062C\u0644 \u0641\u064A \u0639\u064F\u0645\u0627\u0646"], ["\u0635\u0648\u0631\u0643 \u0641\u064A \u0645\u0644\u0641 PDF \u0648\u0627\u062D\u062F", "/ar/tools/image-to-pdf/", "\u0639\u0631\u0628\u064A", "\u062D\u0648\u0651\u0644 \u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0627\u0644\u0645\u0645\u0633\u0648\u062D\u0629 \u0648\u0644\u0642\u0637\u0627\u062A \u0627\u0644\u0634\u0627\u0634\u0629 \u0625\u0644\u0649 \u0645\u0644\u0641 PDF \u0648\u0627\u062D\u062F. \u0631\u062A\u0651\u0628 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0648\u062F\u0648\u0651\u0631\u0647\u0627 \u0648\u0627\u062E\u062A\u0631 \u0627\u0644\u062D\u062C\u0645 \u062F\u0627\u062E\u0644 \u0645\u062A\u0635\u0641\u062D\u0643 \u0648\u0645\u0646 \u062F\u0648\u0646\u2026", "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0635\u0648\u0631 \u0625\u0644\u0649 PDF \u0645\u062C\u0627\u0646\u064B\u0627"], ["\u0642\u0648\u0627\u0626\u0645 \u0643\u0644\u0645\u0627\u062A \u0645\u0631\u062A\u0651\u0628\u0629 \u0648\u0648\u0633\u0648\u0645 \u0641\u0648\u0631\u064A\u0629", "/ar/tools/keyword-hashtag-builder/", "\u0639\u0631\u0628\u064A", "\u0646\u0638\u0651\u0641 \u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u064A\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629: \u0627\u062D\u0630\u0641 \u0627\u0644\u0645\u0643\u0631\u0631\u060C \u0648\u0623\u0636\u0641 \u0627\u0644\u0645\u062F\u0646\u060C \u0648\u062D\u0648\u0651\u0644\u0647\u0627 \u0625\u0644\u0649 \u0647\u0627\u0634\u062A\u0627\u063A\u0627\u062A \u0623\u0648 \u0623\u0646\u0648\u0627\u0639 \u0645\u0637\u0627\u0628\u0642\u0629\u2026", "\u0645\u0646\u0634\u0626 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u064A\u0629 \u0648\u0627\u0644\u0647\u0627\u0634\u062A\u0627\u063A\u0627\u062A"], ["\u0631\u0645\u0648\u0632 QR \u062A\u064F\u0645\u0633\u062D \u0628\u0633\u0647\u0648\u0644\u0629", "/ar/tools/qr-code-generator/", "\u0639\u0631\u0628\u064A", "\u0623\u0646\u0634\u0626 \u0631\u0645\u0648\u0632 QR \u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0645\u0648\u0627\u0642\u0639 \u0648\u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0627\u0644\u0648\u0627\u064A \u0641\u0627\u064A \u0648\u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0627\u062A\u0635\u0627\u0644\u060C \u0628\u0623\u0644\u0648\u0627\u0646\u0643 \u0648\u0634\u0639\u0627\u0631\u0643\u060C \u0645\u0639 \u0641\u062D\u0635 \u0644\u0633\u0647\u0648\u0644\u0629 \u0627\u0644\u0645\u0633\u062D. \u0645\u062C\u0627\u0646\u064A \u0648\u0645\u0646 \u062F\u0648\u0646\u2026", "\u0645\u0648\u0644\u0651\u062F \u0631\u0645\u0648\u0632 QR \u0645\u062C\u0627\u0646\u064A"], ["\u0627\u0628\u062F\u0623 \u0645\u062D\u0627\u062F\u062B\u0627\u062A \u0648\u0627\u062A\u0633\u0627\u0628 \u0628\u0644\u0645\u0633\u0629 \u0648\u0627\u062D\u062F\u0629", "/ar/tools/whatsapp-link-generator/", "\u0639\u0631\u0628\u064A", "\u0623\u0646\u0634\u0626 \u0631\u0627\u0628\u0637 \u0648\u0627\u062A\u0633\u0627\u0628 \u0644\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0639 \u0631\u0633\u0627\u0644\u0629 \u062C\u0627\u0647\u0632\u0629\u060C \u0648\u0632\u0631\u064B\u0651\u0627 \u062C\u0627\u0647\u0632\u064B\u0627 \u0644\u0644\u0635\u0642 \u0641\u064A \u0645\u0648\u0642\u0639\u0643\u060C \u0648\u0631\u0645\u0632 QR \u0644\u0644\u0637\u0628\u0627\u0639\u0629. \u0645\u062C\u0627\u0646\u064A \u0648\u0645\u0646 \u062F\u0648\u0646 \u062A\u0633\u062C\u064A\u0644.", "\u0645\u0648\u0644\u0651\u062F \u0631\u0648\u0627\u0628\u0637 \u0648\u0627\u062A\u0633\u0627\u0628"], ["\u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0641\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A: \u062F\u0644\u064A\u0644 \u0639\u0645\u0644\u064A \u0644\u0639\u0627\u0645 2027", "/ar/uae/", "\u0639\u0631\u0628\u064A", "\u062E\u0637\u0651\u0637 \u0644\u0644\u062A\u0633\u0648\u064A\u0642 \u0641\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629. \u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0628\u062D\u062B \u0627\u0644\u0645\u062D\u0644\u064A \u0641\u064A \u062F\u0628\u064A \u0648\u0623\u0628\u0648\u0638\u0628\u064A\u060C \u0648\u062F\u0648\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0641\u064A \u0627\u0644\u062D\u062C\u0648\u0632\u0627\u062A\u060C \u0648\u0645\u0648\u0627\u0633\u0645\u2026", "\u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0627\u0644\u0631\u0642\u0645\u064A \u0644\u0644\u0634\u0631\u0643\u0627\u062A \u0641\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A"], ["\u0628\u0637\u0627\u0642\u0627\u062A \u0628\u0631\u064A\u062F\u064A\u0629 \u0645\u0646 \u0645\u0637\u0631\u062D", "/ar/work/oman-national-day/", "\u0639\u0631\u0628\u064A", "\u062A\u0635\u0648\u0651\u0631 \u0645\u0633\u062A\u0642\u0644 \u0644\u062D\u0645\u0644\u0629 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0648\u0637\u0646\u064A \u0627\u0644\u0639\u064F\u0645\u0627\u0646\u064A \u0641\u064A \u0645\u0637\u0631\u062D. \u0634\u0627\u0647\u062F \u062A\u0635\u0627\u0645\u064A\u0645 \u0625\u0646\u0633\u062A\u063A\u0631\u0627\u0645 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0648\u0645\u062E\u0637\u0637 \u0631\u064A\u0644 \u0648\u0637\u0631\u064A\u0642\u0629 \u062D\u062C\u0632 \u0648\u0631\u0634\u0629\u2026", "\u062A\u0635\u0648\u0651\u0631 \u0644\u062D\u0645\u0644\u0629 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0648\u0637\u0646\u064A \u0627\u0644\u0639\u064F\u0645\u0627\u0646\u064A"], ["How to choose a digital marketer for your business in Oman", "/best-digital-marketer-oman/", "Page", "Shortlisting a digital marketer in Oman? Compare proposals, ask for relevant work and use a sample brief for a UAE\u2026", "How to Choose a Digital Marketer for Your Business in Oman"], ["Contact", "/contact/", "Page", "Start a project with Hisan Ali in Muscat. Send a two-minute brief, WhatsApp +968 9611 0846 or email\u2026", "Say hello hello . Let\u2019s talk about what\u2019s next. start a project hire email whatsapp call brief quote"], ["Evermile \xB7 Model Studio", "/evermile/model-studio", "Page", "Explore the vehicles, people and animals from Evermile. Rotate, zoom and play animations to inspect the 3D models used\u2026", "Evermile Model Studio"], ["Riverside Stadium", "/football/sources", "Page", "Meet the sources behind the players, motion, grass and lighting in Riverside Football.", "Riverside \xB7 Production credits"], ["Hire me as your freelance digital marketer in Oman", "/freelance-digital-marketer-oman/", "Page", "Hire Hisan Ali for a marketing review, campaign launch or ongoing management in Oman. See his Meta campaign work and\u2026", "Freelance Digital Marketer in Oman"], ["Digital Marketing Across the GCC", "/gcc/", "GCC", "Digital marketing guides for every GCC country: Oman, UAE, Saudi Arabia, Qatar, Bahrain and Kuwait, with platform\u2026", "Digital Marketing Across the GCC: Country Guides & 2027 Calendars"], ["Digital marketing strategy in Bahrain", "/gcc/bahrain/", "GCC", "Build a digital marketing strategy for your Bahrain business. Follow a Manama caf\xE9\u2019s first-month plan from choosing an\u2026", "Marketing Strategy in Bahrain"], ["Bahrain Marketing Calendar 2027", "/gcc/bahrain/marketing-calendar-2027/", "Calendar", "Plan 2027 campaigns in Bahrain around Ramadan, the Bahrain Grand Prix and National Day. Find preparation windows for\u2026", "Bahrain Marketing Calendar 2027: Key Dates & Campaign Planner"], ["Digital Marketing in Saudi Arabia: Arabic-First, Mobile-First", "/gcc/ksa/", "GCC", "Digital marketing in Saudi Arabia explained: Arabic-first content, Snapchat, TikTok and Google, Riyadh and Jeddah\u2026", "Digital Marketing in Saudi Arabia: SEO, Ads & Social Guide (2027)"], ["Saudi Arabia Marketing Calendar 2027", "/gcc/ksa/marketing-calendar-2027/", "Calendar", "Plan 2027 campaigns in Saudi Arabia around Ramadan, Founding Day and Saudi National Day. See the preparation windows\u2026", "Saudi Arabia Marketing Calendar 2027: Key Dates & Campaign Planner"], ["Digital advertising in Kuwait", "/gcc/kuwait/", "GCC", "Compare Google Search and Instagram ads for a Kuwait business. A Salmiya example shows how to budget in KWD and\u2026", "Digital Advertising in Kuwait"], ["Kuwait Marketing Calendar 2027", "/gcc/kuwait/marketing-calendar-2027/", "Calendar", "Schedule Kuwait campaigns for Hala February, National Day, Liberation Day and Ramadan in 2027. See which retail offers\u2026", "Kuwait Marketing Calendar 2027: Key Dates & Campaign Planner"], ["Digital marketing services in Muscat, Oman", "/gcc/oman/", "GCC", "Explore local SEO, Google Ads and social media services for an Oman business. See how a Muscat design studio or\u2026", "Muscat Digital Marketing Services"], ["Google Ads for businesses in Qatar", "/gcc/qatar/", "GCC", "Hire a Google Ads specialist for your Qatar business. I review search terms, Arabic and English landing pages, and\u2026", "Google Ads Specialist for Qatar Businesses"], ["Qatar Marketing Calendar 2027", "/gcc/qatar/marketing-calendar-2027/", "Calendar", "Map out 2027 campaigns in Qatar around National Sport Day, Ramadan and Qatar National Day. Use the planning windows to\u2026", "Qatar Marketing Calendar 2027: Key Dates & Campaign Planner"], ["Digital Marketing in the UAE: A Practical Guide for 2027", "/gcc/uae/", "GCC", "A practical guide to digital marketing in the UAE: platform mix, Arabic and English content, Dubai and Abu Dhabi\u2026", "Digital Marketing in the UAE: SEO, Google Ads & Social Guide (2027)"], ["UAE Marketing Calendar 2027", "/gcc/uae/marketing-calendar-2027/", "Calendar", "Build a 2027 UAE campaign calendar around Dubai Shopping Festival, Ramadan and Eid Al Etihad. See when to prepare\u2026", "UAE Marketing Calendar 2027: Key Dates & Campaign Planner"], ["Google Ads management in Oman", "/google-ads-oman/", "Page", "Work with Hisan Ali in Muscat to review or launch Google Search campaigns. Plan your budget in OMR, check lead\u2026", "Google Ads Management in Oman"], ["Lab", "/lab/", "Page", "Solve a Rubik\u2019s Cube step by step, paint on a digital canvas or play a quick arcade game. Explore Hisan Ali\u2019s\u2026", "Where curiosity gets to work. experiments research studies"], ["Cookie Policy", "/legal/cookie-policy/", "Legal", "Cookie policy for Hisan Ali. Learn how cookies and similar technologies are used on this website.", "Cookie Policy"], ["Privacy Policy", "/legal/privacy-policy/", "Legal", "Privacy policy for Hisan Ali. Learn how data is collected, used, and protected on this website.", "Privacy Policy"], ["Terms of Service", "/legal/terms/", "Legal", "Terms of service for using the Hisan Ali website, content, and digital marketing resources.", "Terms of Service"], ["Pixenvo, a pro photo editor in your browser", "/pixenvo/", "Page", "Pixenvo is a free, layer-based photo editor that runs in your browser. Layers, brushes, adjustments and AI tools, and\u2026", "Pixenvo, a pro photo editor in your browser"], ["Oman Calendar 2027 Marketing Planner", "/resources/oman-marketing-calendar-2027/", "Calendar", "Download the Oman 2027 calendar as a free PDF. Plan around Ramadan, both Eids, Khareef, back-to-school campaigns and\u2026", "Oman Calendar 2027"], ["SEO expert in Oman for local businesses", "/seo-expert-oman/", "Page", "Get a prioritised SEO audit for your Oman business. I review Google Maps, Arabic and English service pages, and the\u2026", "SEO Expert in Oman"], ["Social media management and Meta ads in Oman", "/social-media-oman/", "Page", "Work with Hisan Ali in Muscat on a monthly social content plan, Instagram and Facebook campaigns, or both. Review the\u2026", "Social Media Management & Meta Ads in Oman"], ["Cinenvo Video Editor", "/studio/", "Page", "Edit video in your browser with a multitrack timeline, beat-synced cuts, color controls, captions and automatic\u2026", "Cinenvo Video Editor"], ["Cinenvo", "/templates/cinenvo/", "Page", "Watch two short films and their editing time-lapses, then open Cinenvo, a free multitrack video editor in your browser.", "Cinenvo"], ["Pixenvo", "/templates/pixenvo/", "Page", "Pixenvo is a free, layer-based photo editor that runs in your browser: layers, brushes, adjustments and AI tools, and\u2026", "Pixenvo"], ["Vectenvo artwork gallery", "/templates/vectenvo/", "Page", "Watch six vector designs take shape in Vectenvo, from the first strokes of a moth illustration to the last letters on\u2026", "Vectenvo"], ["Environmental audio credits", "/tideworn/assets/audio/credits", "Page", "Explore the field recordings behind the waves, wind and other sounds in Tideworn, with credits for the recordists,\u2026", "Tideworn Audio Credits"], ["Vectenvo Vector Editor", "/vectenvo/", "Page", "", "Vectenvo Vector Editor"], ["Postcards from Muttrah", "/work/oman-national-day/", "Work", "Explore an Oman National Day campaign concept for a Muttrah print workshop, with bilingual Instagram ads, an\u2026", "Oman National Day Campaign Concept"], ["Showroom staff app. Sales, leads and marketing in one place.", "/work/showroom-staff-app/", "Work", "A business app for shop-floor and marketing teams: daily reports, leads, a WhatsApp inbox, review QR codes, ads\u2026", "Showroom Staff App: Reports, Leads, Reviews and Marketing in One App"], ["Google Ads Can Now Put a WhatsApp or Call Banner on Your Website. Check These Settings", "/blog/google-ads-featured-actions-whatsapp-banner-2026/", "Guide", "A new beta adds Google\u2019s own contact banner to your landing page, and eligible campaigns get it unless you opt out. Here\u2019s what to check before it reaches your customers.", "Google Ads \xB7 Featured Actions 2026"], ["Google\u2019s December 2026 Core Update Is Coming. What Oman Websites Should Do Now", "/blog/google-december-2026-core-update-oman/", "Guide", "For the first time, Google announced a core update before it started. Use the head start: record where you stand, avoid risky changes and judge the results properly.", "SEO \xB7 Google Updates 2026"], ["New Performance Max Campaigns Now Use Your Website Images by Default. What to Check", "/blog/pmax-website-images-default-2026/", "Guide", "From 4 December, new campaigns can show images Google takes from your site, even if you turned that off for your account. Here\u2019s how to check what it might use.", "Google Ads \xB7 Performance Max 2026"], ["Your Instagram Profile Is Your Shop Window. A 10-Minute Audit for Oman Businesses", "/blog/instagram-profile-audit-oman-shops/", "Guide", "Most people check your profile before they message you. Here\u2019s what they should find in the first five seconds, and how to fix it in ten minutes.", "Instagram \xB7 Profile 2026"], ["Selling Ramadan Gift Boxes to Companies in Oman: A 2027 Playbook", "/blog/ramadan-corporate-gift-boxes-oman-2027/", "Guide", "Companies decide early, order in bulk and come back every year. Here\u2019s a timeline, an offer sheet and a follow-up plan for Ramadan 2027.", "Oman \xB7 Ramadan Sales 2026"], ["The 20-Minute Weekly Google Ads Check for Small Accounts", "/blog/weekly-google-ads-check-small-accounts/", "Guide", "Five checks, in order, that catch most problems before they waste a month of budget. No agency jargon, just what to look at and what to do.", "Google Ads \xB7 Account Care 2026"], ["Delivery App or Your Own Orders? The Margin Maths for Muscat Restaurants", "/blog/delivery-apps-vs-own-orders-muscat-restaurants/", "Guide", "Work out what each order really leaves you, then make direct ordering the easy choice for regulars without giving up the customers the apps bring in.", "Oman \xB7 Restaurants 2026"], ["Lead Form or WhatsApp? Choosing the Enquiry Route for Meta Ads in Oman", "/blog/meta-lead-form-or-whatsapp-oman/", "Guide", "Each route trades volume for quality in a different way. Here\u2019s how to pick one, and how to test it against real sales instead of cost per lead.", "Meta Ads \xB7 Lead Quality 2026"], ["Shoot a Month of Reels in One Morning: A Shoot-Day Plan for Small Teams", "/blog/batch-reels-shoot-day-oman/", "Guide", "A shot list, a three-hour timetable and a posting plan, so the busy season doesn\u2019t swallow your content calendar.", "Social \xB7 Content Production 2026"], ["From WhatsApp Chat to Showroom Sale: A Tracking Guide for Oman Businesses", "/blog/track-whatsapp-leads-showroom-sales-oman/", "Guide", "Follow an enquiry from the first WhatsApp chat to the showroom quote and invoice, with a tracker you can copy.", "Oman \xB7 Lead Tracking 2026"], ["Hala Muscat 2027: A Marketing Playbook for Local Businesses", "/blog/hala-muscat-2027-marketing-playbook/", "Guide", "Three campaigns for caf\xE9s, retailers and tour operators, with a plan for what to test and how to measure it.", "Oman \xB7 Seasonal Marketing 2026"], ["One Branch, One WhatsApp Number? A Guide for Multi-Branch Businesses in Oman", "/blog/whatsapp-routing-multiple-branches-oman/", "Guide", "When to use one central number, when to route customers to a branch, and what to test before putting the link in an ad.", "Oman \xB7 Customer Enquiries 2026"], ["Ironman Oman Comes to Muscat This Saturday. How Local Businesses Can Join In", "/blog/ironman-oman-muscat-businesses-2026/", "Guide", "Who\u2019s in town, what they need and a race-weekend planner.", "Oman \xB7 Sports Events 2026"], ["Test Before You Change: Google Ads Experiments for Small Budgets", "/blog/google-ads-experiments-oman/", "Guide", "What to test first, how to run it and how long to wait.", "Google Ads \xB7 Testing 2026"], ["TikTok Now Picks Your Keywords and Creatives. How Much to Let It", "/blog/tiktok-keyword-packs-creative-selection-2026/", "Guide", "Keyword Packs, Creative Selection and a control-level picker.", "TikTok \xB7 Search and Creative 2026"], ["You Can Now Claim Your Business in ChatGPT", "/blog/chatgpt-business-profile-2026/", "Guide", "What Business Hub offers and how to get ready, with a readiness check.", "AI \xB7 ChatGPT 2026"], ["Oman Is Betting on AI. What It Means for Local Businesses", "/blog/oman-ai-special-zone-2026/", "Guide", "The AI Special Zone, key figures and where to start with AI.", "Oman \xB7 Artificial Intelligence 2026"], ["AI Can Write Your Arabic Ads. Check These Seven Things First", "/blog/ai-arabic-marketing-content-oman/", "Guide", "Tone, names, prices, claims and layout, with a pre-publish check.", "AI \xB7 Arabic Content 2026"], ["Oman Now Has One Events Calendar. How Local Businesses Can Use It", "/blog/oman-events-platform-2026/", "Guide", "What the new platform is, with a dated event marketing planner.", "Oman \xB7 Events 2026"], ["Snapchat Creators Can Now Put Your Shop on the Map", "/blog/snapchat-creator-network-visited-by-2026/", "Guide", "Visited By, Snap Creator Network and a readiness check.", "Snapchat \xB7 Creators 2026"], ["Google Ads Now Shows the Fake Clicks You Didn\u2019t Pay For. How to Read It", "/blog/google-ads-invalid-traffic-card-2026/", "Guide", "The new card explained, with an invalid traffic calculator.", "Google Ads \xB7 Invalid Traffic 2026"], ["Can a Customer Tell Two Brass Finishes Apart on a Phone?", "/blog/showroom-finish-photos/", "Guide", "A three-shot test for showroom teams selling finishes that look almost identical on a phone.", "Oman \xB7 Showroom Photography 2026"], ["Did the Giveaway Reel Bring Anyone to the Showroom?", "/blog/giveaway-reel-showroom-visits/", "Guide", "A practical way to read creator results when views, entries and showroom visits tell different stories.", "Creators \xB7 Campaign Measurement 2026"], ["Will Your Label Still Read on the Smallest Box?", "/blog/packaging-proof-small-label/", "Guide", "Catch lost lettering, awkward folds and hidden product names with a paper proof at actual size.", "Packaging \xB7 Print Proofing 2026"], ["Before You Set Your 2027 Budget, Run This One-Hour Review", "/blog/oman-year-end-marketing-review-2026/", "Guide", "Five numbers per channel, four questions and a channel scorecard.", "Oman \xB7 Year-End Review 2026"], ["Google Will Raise Your YouTube Bids for a Short Sale, If You Tell It First", "/blog/google-demand-gen-seasonality-adjustments-2026/", "Guide", "Seasonality adjustments in Demand Gen and a helper for the number to enter.", "Google Ads \xB7 Demand Gen 2026"], ["Meta Now Rates How Alike Your Ads Look. How to Fix a Low Score", "/blog/meta-creative-diversity-rating-2026/", "Guide", "What counts as a different ad, with a diversity check.", "Meta Ads \xB7 Creative 2026"], ["White Friday Brings You New Customers. A 30-Day Plan to Make Them Buy Again", "/blog/oman-after-white-friday-30-day-plan-2026/", "Guide", "Thank-you messages with consent, a second-order offer and a repeat-sales estimate.", "Oman \xB7 After the Sale 2026"], ["Your Google Tag Is Becoming a Tag Manager Container. What to Check", "/blog/google-tag-manager-container-upgrade-2026/", "Guide", "Access, debugging and new snippets, with a setup check for your site.", "Google Tag \xB7 Tag Manager 2026"], ["One Meta Ad Can Now Carry Five of Your Instagram or Facebook Posts. When to Use It", "/blog/meta-five-posts-one-ad-2026/", "Guide", "How it works, what\u2019s unclear and a group-or-split check.", "Meta Ads \xB7 Existing Posts 2026"], ["Oman\u2019s Cybercrime Law Covers What Brands Post. Seven Checks Before You Publish", "/blog/oman-cybercrime-law-brand-content-2026/", "Guide", "Privacy, children, claims and AI content under Royal Decree 61/2026, with a pre-post check.", "Oman \xB7 Content Law 2026"], ["Oman\u2019s E-Invoicing Dates Have Moved. April or October 2027", "/blog/oman-fawtara-e-invoicing-dates-2027/", "Guide", "Decision 189/2026 replaces the old phases. What changes and a deadline finder.", "Oman \xB7 E-Invoicing 2026"], ["Sale Running Into December? Google\u2019s Sale Badge May Drop After 30 Days", "/blog/google-shopping-sale-badge-30-days-2026/", "Guide", "The sale annotation rules, a December plan and a badge check.", "Google Shopping \xB7 Sale Prices 2026"], ["White Friday Is Friday, in the Middle of a Four-Day Holiday. The Final-Week Checklist for Oman Shops", "/blog/oman-white-friday-final-week-checklist-2026/", "Guide", "Discount licence, price tags, ad platform settings and messaging rules to check before 25 November.", "Oman \xB7 White Friday 2026"], ["Meta Can Put Discounts From Your Website Into Your Ads. Turn It Off Before White Friday", "/blog/meta-detected-offers-white-friday-2026/", "Guide", "Where the Detected offers setting is, what it affects and a five-minute account check.", "Meta Ads \xB7 Settings 2026"], ["Four Days Off, and Dubai Is Already Inviting Omanis. How to Keep Customers Spending at Home This Long Weekend", "/blog/oman-national-day-long-weekend-2026/", "Guide", "Holiday hours, staycations, delivery and ads for 25 to 28 November, with a four-day planner.", "Oman \xB7 National Day 2026"], ["New Search Campaigns Now Start With AI Max Switched On. Check These Three Settings Before You Launch", "/blog/google-ads-editor-ai-max-default-2026/", "Guide", "What each default does, when to switch it off and a launch check.", "Google Ads \xB7 Defaults 2026"], ["Google Is Moving Hotel Ads Into Search Campaigns This Quarter. What Hotels in Oman Should Do Before It Happens", "/blog/google-hotel-campaigns-search-travel-2026/", "Guide", "What changes with Search campaigns for Travel and a migration checklist for hotels.", "Google Ads \xB7 Travel 2026"], ["TikTok Shop Is Reportedly Coming to Saudi Arabia in 2027. What Gulf Sellers Can Do Now", "/blog/tiktok-shop-saudi-gcc-2027/", "Guide", "What is known, what isn\u2019t and a social-shopping readiness check.", "TikTok \xB7 Social Commerce 2026"], ["European Hotel Guests in Oman Fell 31% This Year. Where to Point Your Winter Marketing Instead", "/blog/oman-tourism-source-markets-2026/", "Guide", "NCSI data to September by source market, later bookings and a budget planner by market.", "Oman \xB7 Visitor Markets 2026"], ["Google Will Suspend Advertisers for AI Fake-Celebrity Ads, Even if They\u2019re Labelled. What Counts, and How to Stay Safe", "/blog/google-ads-ai-impersonation-ban-2026/", "Guide", "The 11 November clarification, where AI labels now appear on ads and a check for your next ad.", "Google Ads \xB7 Policy 2026"], ["Oman\u2019s Central Bank Says Mobile Payments Now Lead. Is Your Checkout Keeping Up?", "/blog/oman-cashless-fintech-strategy-2026/", "Guide", "The Financial Stability Report, the National Fintech Strategy and a cash-on-delivery cost calculator.", "Oman \xB7 Payments 2026"], ["TikTok, Google and Meta Will All Make Your Video Ads Now. Which One to Use, and What They Can\u2019t Do", "/blog/ai-video-ad-makers-2026/", "Guide", "Symphony, Gemini Omni and Advantage+ compared, with the limits for Arabic markets and a picker.", "AI Ads \xB7 Video Tools 2026"], ["Oman Is Tightening the Rules on Delivery. What Online Shops and Restaurants Need to Check", "/blog/oman-delivery-rules-online-shops-2026/", "Guide", "Licensed couriers, Naql registration, main-road limits and a delivery check before the busy season.", "Oman \xB7 Delivery Rules 2026"], ["There Are Now Five Ways to Buy ChatGPT Ads. Which Route Fits Your Business", "/blog/chatgpt-ads-buying-routes-2026/", "Guide", "Self-serve, partners, Amazon DSP and AI tools compared, with a route picker for Gulf businesses.", "ChatGPT Ads \xB7 Buying Guide 2026"], ["Selling on Instagram or WhatsApp in Oman? The Ministry Says You Need an E-commerce Licence", "/blog/oman-social-sellers-ecommerce-licence-2026/", "Guide", "The licence, Maroof verification and how to use both in your marketing, with a shop check.", "Oman \xB7 Selling Online 2026"], ["Meta Now Lets You Aim Each Ad at a Different Age and Gender, Inside One Ad Set. When to Use It", "/blog/meta-per-creative-audiences-2026/", "Guide", "The rules, the limits and when it beats separate ad sets, with a planner.", "Meta Ads \xB7 Targeting 2026"], ["Oman\u2019s New Law Requires Cameras and Alarms in Shops and Offices. What Businesses Should Plan For", "/blog/oman-cctv-facilities-law-2026/", "Guide", "Royal Decree 100/2026: systems, recordings, notices and fines up to RO 20,000, with a readiness check.", "Oman \xB7 New Law 2026"], ["Oman Is Using Visa\u2019s Spending Data to Find High-Spending Tourists. How Hotels and Tour Operators Can Ride the Campaign", "/blog/oman-visa-luxury-tourism-campaign-2026/", "Guide", "The Visa campaign, the Experience Oman app and the Oman Tourism Hub, with a premium readiness check.", "Oman Tourism \xB7 Campaign 2026"], ["LinkedIn Now Makes a Digital Business Card From Your Profile. Fix Your Profile Before You Share It", "/blog/linkedin-digital-business-cards-2026/", "Guide", "Digital cards with a QR code, a creator dashboard and paid advice tests, with a profile check.", "LinkedIn \xB7 Networking 2026"], ["Performance Max Can Now Exclude Households by Income. What It Does, and Why It May Not Work in Oman Yet", "/blog/google-pmax-household-income-exclusions-2026/", "Guide", "Exclusions only, limited by country data. Who should use it, with a decision tool.", "Google Ads \xB7 Performance Max 2026"], ["Before White Friday, Oman\u2019s Ministry Reminded Shops: Show the Old Price, the New Price and the Percentage", "/blog/oman-discount-price-tag-rules-2026/", "Guide", "Licences, dates, no inflated \u201Cbefore\u201D prices and OMR 500 fines. With a price-tag checker.", "Oman \xB7 White Friday Rules 2026"], ["WhatsApp Usernames Are Coming. Reserve Your Business Name Before Someone Else Does", "/blog/whatsapp-business-usernames-2026/", "Guide", "Reservations, the country-by-country rollout and what changes for API users, with a readiness check.", "WhatsApp \xB7 Usernames 2026"], ["Oman Now Requires Explicit Consent Before You Send Marketing. Check Your Lists Before the November Rush", "/blog/oman-pdpl-explicit-consent-marketing-2026/", "Guide", "Royal Decree 68/2026, what explicit consent looks like and a check for your email, SMS and WhatsApp lists.", "Oman \xB7 Data Protection 2026"], ["Snapchat\u2019s Ad Revenue Grew Just 4%. Its Users Outside the West Grew 9%. What That Means for Gulf Brands", "/blog/snapchat-q3-2026-ads-subscriptions/", "Guide", "Subscriptions drove growth, Sponsored Snaps jumped and the audience moved east. With a budget planner.", "Snapchat \xB7 Earnings Decoded 2026"], ["Meta Has Paused the New Terms Due on 20 November. What Stays the Same, and What to Keep Doing", "/blog/meta-terms-paused-nov-2026/", "Guide", "Four sets of terms on hold, no new date and a five-minute audit for AI-assisted ads.", "Meta Ads \xB7 Policy Watch 2026"], ["Oman\u2019s New Financial Centre Has Its Laws. Licences Are Expected in Early 2027. What Firms Should Prepare", "/blog/oman-international-financial-centre-2027/", "Guide", "The laws issued on 10 November, what comes next and a readiness check for financial and professional firms.", "Oman \xB7 Financial Centre 2026"], ["Google Ads Has Removed Language Targeting From Search. How to Keep Arabic and English Campaigns Clean in Oman", "/blog/google-ads-language-targeting-removed-oman/", "Guide", "The language setting is gone from Search. Why your ad copy now decides who sees it, with a mixed-language checker.", "Google Ads \xB7 Search 2026"], ["Snapchat Now Puts Your Products Inside Chat. How Shops in Oman Can Get Ready Before White Friday", "/blog/snapchat-chat-product-ads-2026/", "Guide", "Catalogue ads now appear inside Snapchat Chat. What your shop needs before White Friday, with a readiness check.", "Snapchat \xB7 Commerce ads 2026"], ["Google Is Moving Display Campaigns Into Demand Gen. Why Advertisers in Oman Should Move Before Google Does", "/blog/google-display-demand-gen-migration-2026/", "Guide", "Standalone Display campaigns are folding into Demand Gen. What carries over and what breaks, with a planner.", "Google Ads \xB7 Display 2026"], ["Oman Warns Health Advertisers Against Misleading Claims. The Words Clinics Should Stop Using Online", "/blog/oman-health-ads-misleading-claims-2026/", "Guide", "Ten phrases the ministry named, approvals before advertising and a checker for your ad copy.", "Oman \xB7 Advertising rules 2026"], ["Meta Starts Counting Conversions on Customers\u2019 Phones on 12 November. What Advertisers in Oman Should Check This Week", "/blog/meta-on-device-conversions-nov-2026/", "Guide", "A new pixel setting, on by default from 12 November. What it does and how to record a baseline.", "Meta \xB7 Measurement 2026"], ["Google Ads Stops Requiring Hashed Customer Lists on 16 November. How Oman Businesses Should Prepare Their Data", "/blog/google-ads-customer-lists-unhashed-nov-2026/", "Guide", "Encrypted by default from 16 November. Why clean +968 phone numbers matter, with a formatter.", "Google Ads \xB7 Audiences 2026"], ["Meta Stopped Running TikTok\u2019s Ads in Seven Countries. Your Campaigns Might Be Caught Too", "/blog/meta-blocks-tiktok-ads-2026/", "Guide", "The seven countries, ads that link to TikTok and the GCC angle, with a rejection-risk check.", "Meta Ads \xB7 Policy Watch 2026"], ["Oman Capped Buy Now, Pay Later at RO 1,500 and 12 Months. What Shops Need to Know Before White Friday", "/blog/oman-bnpl-rules-2026/", "Guide", "Licensed providers, fees shown up front and what instalments cost your shop, with a calculator.", "Oman \xB7 Payments 2026"], ["Google Says Ads Are Coming to Its AI Agents. How to Be the Sponsored Option When an Agent Shops", "/blog/google-ai-agents-sponsored-options-2026/", "Guide", "Sponsored options beside agent recommendations: what is confirmed, what isn\u2019t and an agent readiness check.", "Google Ads \xB7 AI Agents 2026"], ["Oman\u2019s Hotels Lost 11% of Revenue This Year. Omani Guests Are the One Group Still Growing", "/blog/oman-hotels-omani-guests-2026/", "Guide", "NCSI data to August: GCC guests down 19%, Omanis up 2.7%. A resident-first winter plan with a budget planner.", "Oman \xB7 Hotel Data 2026"], ["TikTok Ads Now Run in 400,000 Other Apps, and Search Ads Pick Their Own Keywords", "/blog/tiktok-ad-network-smart-search-2026/", "Guide", "TikTok Ad Network opens in the US and Smart+ comes to search. What to switch on, with a test planner.", "TikTok Ads \xB7 Beyond the App 2026"], ["Starting a Company in Oman Now Costs Less Up Front. 35,907 New Registrations So Far This Year", "/blog/oman-business-platform-fees-2026/", "Guide", "Oman Business Platform fees now come in two steps. What changed, with a 90-day launch budget.", "Oman \xB7 Starting a Business 2026"], ["Reddit Just Said Google\u2019s AI Mode Is Cutting Its Traffic. If It Can Happen to Reddit, Check Your Own", "/blog/reddit-google-ai-traffic-q3-2026/", "Guide", "Revenue up 53%, search referrals down a million a week. What it means for every site on Google, with an exposure check.", "AI Search \xB7 Traffic Warning 2026"], ["Pinterest Ads Got 4% Cheaper Last Quarter. Here\u2019s Why, and Whether to Buy", "/blog/pinterest-q3-2026-ad-prices/", "Guide", "Impressions up 17%, prices down 4% after cross-border sellers pulled back. Who should buy, with a reach calculator.", "Pinterest \xB7 Earnings Decoded 2026"], ["People Who See Your ChatGPT Ad Can Now Be Shown Your Ad on TV. How It Works and When to Use It", "/blog/chatgpt-ads-retargeting-2026/", "Guide", "StackAdapt now retargets ChatGPT ad viewers on connected TV and display. What is known, what is not, and a sequence planner.", "ChatGPT Ads \xB7 Retargeting 2026"], ["Oman Wants Its Digital Economy to Add RO 1.5bn by 2030. What Phase Two Means for Your Business", "/blog/oman-digital-economy-2026-2030/", "Guide", "RO 300m of investment, 3,000 jobs a year and a focus on e-commerce, payments, SMEs and AI. With a readiness check.", "Oman \xB7 Digital Economy 2026"], ["Oman\u2019s Tourism Licences Moved Online With 14 New E-services. What Tour Operators and Hotels Should Do Now", "/blog/oman-tourism-e-services-itqan-2026/", "Guide", "Itqan\u2019s 14 e-services and Visit Oman\u2019s 390+ trade partners. A booking-ready checklist for the winter peak.", "Oman \xB7 Tourism Online 2026"], ["11.11 Falls on a Wednesday This Year. How Oman Shops Can Use It Without Wrecking White Friday", "/blog/singles-day-11-11-2026-oman/", "Guide", "11.11, National Day and White Friday in one month, with a calculator for whether a discount still makes money.", "Oman \xB7 November Sales 2026"], ["Your Search Ads Can Now Appear Inside AI Answers in 10 More Countries. You Can\u2019t Opt Out", "/blog/google-ai-mode-ads-expansion-2026/", "Guide", "AI Mode ads in 10 more countries, multiturn ads in the US and queries three times longer. What changes and how to prepare.", "Google Ads \xB7 AI Mode 2026"], ["TikTok Just Built a Restaurant Guide From 40 Million Posts. You Can\u2019t Pay to Be in It", "/blog/tiktok-must-eat-restaurant-guide-2026/", "Guide", "Must Eat ranks places from posts, reviews and comments. How it works and a check for your restaurant.", "TikTok \xB7 Local Discovery 2026"], ["Instagram Is Testing 90-Minute Videos. Should Your Brand Post Long-form There or on YouTube?", "/blog/instagram-features-long-video-2026/", "Guide", "Horizontal videos up to 90 minutes, discovered through short clips. Who it suits and where to post long videos.", "Instagram \xB7 Long-form Video 2026"], ["YouTube Is Raising the Bar to Get Paid in 2027, and Burying Reposted Shorts Now", "/blog/youtube-partner-program-2027-shorts/", "Guide", "Higher thresholds from February, a 10 million views test for Shorts revenue and less reach for reposts.", "YouTube \xB7 Creators & Brands 2026"], ["Complaining About a Shop in Oman Is About to Take One Login. Is Your Business Ready?", "/blog/oman-consumer-complaints-digital-2026/", "Guide", "The Consumer Passport, Hema and what usually starts a complaint, with a risk check for your shop.", "Oman \xB7 Consumer Protection 2026"], ["Oman\u2019s Shops Grew 5% While Hotels Shrank. Where the Money Is This Quarter", "/blog/oman-retail-q4-2026-outlook/", "Guide", "Retail up 5%, payments cheaper and four peaks in ten weeks. A Q4 plan with a budget planner.", "Oman \xB7 Q4 Outlook 2026"], ["Promoting Food in Oman Now Needs Approval First. What Brands, Restaurants and Influencers Should Do", "/blog/oman-food-promotion-approval-2026/", "Guide", "Prior approval for food promotions, summons over health claims, and a quick check for your next post.", "Oman \xB7 Food & Influencers 2026"], ["Selling Off-Plan in Oman: The 20% Test, the 3% Marketing Cap and the Permit Before the Billboard", "/blog/oman-off-plan-property-marketing-rules-2026/", "Guide", "When developers may start marketing off-plan, how much escrow can pay for it, and a launch calculator.", "Oman \xB7 Property Marketing 2026"], ["About 19,000 Licensed Online Sellers in Oman. Around 400 Are Verified. Here\u2019s Why the Maroof Badge Matters", "/blog/oman-maroof-verified-e-store-2026/", "Guide", "What Maroof Oman verification proves, how to get it, and a trust check for your online store.", "Oman \xB7 Online Stores 2026"], ["Amazon\u2019s Ad Growth Halved This Quarter. Blame the Calendar, Then Meet Ads Agent", "/blog/amazon-ads-q3-2026-ads-agent/", "Guide", "$19.6 billion, +11%, a Prime Day shift and an AI agent that runs the whole campaign. What it means for Q4.", "Amazon Ads \xB7 Earnings Decoded 2026"], ["Meta Will Now Sell You a Day: Ads Super Burst, First Impression Ads and a New Way to Count Video Views", "/blog/meta-ads-super-burst-2026/", "Guide", "Reserved windows, the first slot in Facebook Feed and weekly attention metrics. What is live and when a burst pays.", "Meta Ads \xB7 Brand Tools 2026"], ["ChatGPT Will Show Ads While It Draws Your Picture. What Brands Should Know About Visual Ads", "/blog/chatgpt-visual-ads-image-generation-2026/", "Guide", "Image-led ads beside AI-generated pictures: who sees them, what is unknown, and which prompts signal intent.", "ChatGPT Ads \xB7 Visual Test 2026"], ["Oman\u2019s New Rules for Marketing SMS and Calls: 8am to 9pm, \u201CAD\u201D Sender Names, Fines up to RO 30,000", "/blog/oman-marketing-sms-calls-rules-2026/", "Guide", "What the TRA\u2019s August rules say about promotional calls and texts, what is still unclear, and a checker for your next message.", "Oman \xB7 Marketing Rules 2026"], ["Free Transfers and Cheaper QR: What Oman\u2019s Payment Changes Mean for Your Checkout", "/blog/oman-free-transfers-qr-payments-2026/", "Guide", "Free local transfers since 1 July, QR fees capped at 0.50% and OMR 2, digital payments up 150%. With a savings calculator.", "Oman \xB7 Payments & Checkout 2026"], ["Oman\u2019s Winter Season Starts Now: Who Is Flying In and How to Market to Them", "/blog/oman-winter-tourism-2026-marketing/", "Guide", "Visitors flat, hotel guests down 13%, rates up. The UAE, India and Europe each book differently. With a season planner.", "Oman \xB7 Winter Season 2026/27 2026"], ["Google Searches Hit a Five-Year High. Search Revenue Barely Moved. AI Mode Is Why", "/blog/google-search-q3-2026-ai-mode/", "Guide", "Queries up, Search revenue flat quarter on quarter, and Google blames lower AI Mode monetisation. The numbers, the gap and a click planner.", "Google \xB7 Earnings Decoded 2026"], ["Reddit Wants Your B2B Budget: Max Campaigns, In-Market Audiences and a HubSpot Hook", "/blog/reddit-ads-max-lead-gen-2026/", "Guide", "Max campaigns for lead gen, in-market audiences in beta, HubSpot in open beta and native forms gone. With a fit test.", "Reddit Ads \xB7 B2B 2026"], ["Pinterest Puts Ads Inside the Picture: Visual Search Ads Explained", "/blog/pinterest-visual-search-ads-2026/", "Guide", "Bid for the top of search results and the Pin close-up, with clicks to your site. The format, the new Performance+ tools and a Pin checker.", "Pinterest Ads \xB7 New Format 2026"], ["Two Switches Meta Flipped This Week, Inside Ads You Already Approved", "/blog/meta-default-switches-oct-2026/", "Guide", "Product browsing is on in your live ads and Threads is a default placement. What each does and where the opt-outs are, with an animated audit.", "Meta Ads \xB7 Defaults Watch 2026"], ["\u201CMade With AI\u201D Is Now a Legal Label: What the EU AI Act Asks of Marketers", "/blog/ai-content-labels-eu-2026/", "Guide", "Deepfakes need visible disclosure and AI public-interest text needs a label. The four duties, valid labels and a decision tool.", "Compliance \xB7 AI Content 2026"], ["Amazon\u2019s AI Shopping Assistant Now Sells Ads: Inside Sponsored Prompts", "/blog/amazon-ai-shopping-ads-2026/", "Guide", "Brand-linked follow-up questions inside Alexa for Shopping, billed per click. How they work, Amazon\u2019s claims and a prompt calculator.", "Amazon Ads \xB7 AI Shopping 2026"], ["Ads Inside WhatsApp Status: The 24-Hour Placement Most Brands Haven\u2019t Tried", "/blog/whatsapp-status-ads-2026/", "Guide", "Full-screen, sound-off, one tap to skip. How the placement behaves, the creative rules and a safe-zone checker for 9:16 creative.", "WhatsApp \xB7 New Placement 2026"], ["YouTube Lets Viewers Type Their Own Feed. Will Your Videos Be in It?", "/blog/youtube-custom-feeds-ask-youtube/", "Guide", "Custom Feeds and Ask YouTube shopping change how videos get found. What is live, what is previewed, and a title tester.", "YouTube \xB7 Discovery Shift 2026"], ["LinkedIn Just Changed Four Things About Its Ads. Here\u2019s the October Rundown", "/blog/linkedin-ads-october-2026/", "Guide", "Pre-roll before creators\u2019 videos, Reserved Ads for smaller audiences, 2\xD7 daily pacing and new metrics, with a format picker.", "LinkedIn Ads \xB7 October Changes 2026"], ["Meta Ads Cost 14% More Than a Year Ago: What Meta\u2019s Q3 2026 Numbers Mean for You", "/blog/meta-ads-q3-2026-prices/", "Guide", "Ad prices up 14%, AI creative tools and creator ads booming. What it means for your budget, with a price calculator.", "Meta Ads \xB7 Earnings Decoded 2026"], ["Which AI Can Buy From Your Store? The AI Checkout Map for Holiday 2026", "/blog/ai-checkout-map-holiday-2026/", "Guide", "AI Mode, Copilot, Meta Muse and Perplexity check out in chat; ChatGPT doesn\u2019t. With a reach checker.", "E-commerce \xB7 AI Shopping 2026"], ["Meta Partnership Ads: The $15 Billion Format Brands Can\u2019t Ignore", "/blog/meta-partnership-ads-2026/", "Guide", "How creator-led ads work, Meta\u2019s reported results, a 6-step setup and a creator fee calculator.", "Meta Ads \xB7 Creator Ads 2026"], ["Holiday 2026 in Numbers: $275 Billion, and AI Traffic Up 130%", "/blog/holiday-2026-in-numbers/", "Guide", "The peak days, the fastest-growing channels and the AI shopper, with a planner for your own Cyber Week targets.", "E-commerce \xB7 Holiday Data 2026"], ["Google Now Answers Your Brand Name Before Your Website Does", "/blog/ai-overviews-brand-searches-2026/", "Guide", "AI Overviews spread to most brand searches in September, citing mostly third-party pages. With a brand answer audit.", "SEO \xB7 Brand Search 2026"], ["Search Console\u2019s AI Report: What It Shows, What It Hides, How to Use It", "/blog/search-console-ai-report-2026/", "Guide", "AI Overviews and AI Mode impressions, no clicks or queries, and \u201Cyes\u201D as a query. With an AI follow-up sorter.", "SEO \xB7 Search Console 2026"], ["Where Is Your AI Traffic Hiding? Track ChatGPT, Gemini and Perplexity in GA4", "/blog/track-ai-traffic-ga4-2026/", "Guide", "Where each AI source lands in GA4, Gemini\u2019s new UTM tags and a regex builder for an AI channel group.", "Analytics \xB7 How-to 2026"], ["You Can Now Run TikTok Ads From Claude: Inside TikTok\u2019s AI Agent Push", "/blog/tiktok-ai-agent-ads-2026/", "Guide", "The ads connector, Buy Direct and Agentic Leads: what is live, what is testing, with a permission planner.", "TikTok Ads \xB7 AI Agents 2026"], ["Google Is Testing AI Mode Ads Shaped by What It Learns From Gmail", "/blog/google-ai-mode-personal-ads/", "Guide", "What Google\u2019s help page says can and can\u2019t be used, and what advertisers should do, with a quick quiz.", "Google Ads \xB7 AI Mode 2026"], ["Meta\u2019s Paused AI Ad Terms and How to Review Creative Edits", "/blog/meta-ai-ad-terms-2026/", "Guide", "What Meta\u2019s paused draft said about AI ad edits, with a 20-minute review of your creative settings.", "Meta Ads \xB7 Policy Update 2026"], ["Google\u2019s Universal Cart: One Cart for Every Store, Weeks Before Black Friday", "/blog/google-universal-cart-2026/", "Guide", "One cart across Search, AI Mode and Gemini, with price-drop alerts and checkout on Google. How it works, with a feed readiness check.", "E-commerce \xB7 Google Shopping 2026"], ["Google\u2019s 4 New Content Tests: Effort, Originality, Skill and Accuracy", "/blog/google-helpful-content-2026-update/", "Guide", "Google rewrote its helpful content guidance and called fake authors deception. What changed for AI content, with a page scorecard.", "SEO \xB7 Google Guidance 2026"], ["National Day 2026 Marketing in Oman: Ideas and the Rules on National Symbols", "/blog/oman-national-day-2026-marketing/", "Guide", "The 56th National Day, a holiday that runs into White Friday, and the new rules on the flag and emblem, with a creative check.", "Seasonal \xB7 Campaign Guide 2026"], ["WhatsApp Replies Are No Longer Free: What October\u2019s Change Costs Oman Businesses", "/blog/whatsapp-pricing-oman-2026/", "Guide", "Oman\u2019s new WhatsApp rates, what is now charged since 1 October and six ways to cut the bill, with a cost calculator.", "WhatsApp \xB7 Pricing Update 2026"], ["Instagram\u2019s Originality Rule: Why Reposting Brands Are Disappearing", "/blog/instagram-originality-rule-2026/", "Guide", "Accounts that mostly repost lose recommendations. What counts as original and the new tools that help, with a feed audit.", "Instagram \xB7 Algorithm Update 2026"], ["DSA to AI Max: What Oman Advertisers Should Check Before 2027", "/blog/dsa-ai-max-migration-oman/", "Guide", "Google moved the DSA transition to February 2027. A practical account audit for Oman advertisers before changing targeting, landing pages or budgets.", "Google Ads \xB7 Platform Update 2026"], ["Meta Business Agent: Is Your Oman Business Ready for AI Replies?", "/blog/meta-business-agent-oman/", "Guide", "What Meta announced in 2026, what still needs checking in your account, and how to prepare useful AI replies without losing the human handover.", "AI \xB7 Customer Experience 2026"], ["White Friday 2026 in Oman: Plan the Profit Before the Discount", "/blog/white-friday-2026-oman-profit-plan/", "Guide", "A practical November sale plan for Oman shops: contribution margin, offer selection, campaign preparation and the numbers to review after the sale.", "E-commerce \xB7 Seasonal Planning 2026"], ["ChatGPT Ads Are Open in Oman: Should Your Business Test Them?", "/blog/chatgpt-ads-oman/", "Guide", "How the ads work, a 7-step setup tutorial with illustrated screens and a full worked example for a Muscat shop.", "AI \xB7 New Ad Channel 2026"], ["Google\u2019s New Channel Controls: Stop Paying for Clicks You Didn\u2019t Choose", "/blog/google-ads-channel-controls-oman/", "Guide", "Rank channels and cap Search partners and Display spend. Set it before February 2027, with a budget simulator.", "Google Ads \xB7 Platform Update 2026"], ["Meta\u2019s AI Is Editing Your Ads: The October 2026 Settings Audit", "/blog/meta-ai-defaults-audit-oman/", "Guide", "Static-to-video, product browsing switched on in running ads and an AI assistant in testing, with a ten-minute audit.", "Meta Ads \xB7 Platform Update 2026"], ["Running a Sale in Oman: The 2026 Promotion Rules", "/blog/oman-promotion-rules-2026/", "Guide", "Notify the CPA, up to 30% off, 3 days in a row, honest prices and creator licences, with a promotion checker.", "Promotions \xB7 Rules & Compliance 2026"], ["How Much Should You Spend on Marketing in Oman?", "/blog/marketing-budget-oman-2026/", "Guide", "Benchmarks, a sensible split and a month-by-month spread for Oman\u2019s uneven year, with a budget calculator.", "Budgeting \xB7 Annual Guide 2026"], ["Snapchat Marketing in Oman: The 2026 Playbook", "/blog/snapchat-marketing-oman/", "Guide", "About half of Oman\u2019s adults are reachable on Snapchat. Formats, creative and a first campaign, with a fit scorer.", "Social \xB7 Platform Playbook 2026"], ["GCC Digital Marketing Compared: Oman, UAE, Saudi, Qatar, Bahrain, Kuwait", "/blog/gcc-digital-marketing-comparison/", "Guide", "Platforms, languages, weekends, data laws and peak seasons across the six GCC countries.", "GCC \xB7 Comparison 2026"], ["How to Hire a Digital Marketer in Oman: 12 Questions That Reveal the Truth", "/blog/hire-digital-marketer-oman/", "Guide", "The interview questions, red flags and trial approach that separate real marketers from good salespeople.", "Hiring \xB7 Digital Marketing 2026"], ["SEO in Oman: What Should Happen in the First 90 Days", "/blog/seo-first-90-days-oman/", "Guide", "A phase-by-phase roadmap with the work, deliverables and signs of progress to expect.", "SEO \xB7 Oman 2026"], ["What a Social Media Manager in Oman Actually Does in a Month", "/blog/social-media-manager-oman/", "Guide", "A day-by-day month calendar, where the time goes and what to agree in writing.", "Social Media \xB7 Management 2026"], ["Freelancer vs Agency in Oman: Which Should You Hire?", "/blog/freelancer-vs-agency-oman/", "Guide", "Compare cost, skills and flexibility, then answer five questions to find your fit.", "Hiring \xB7 Freelance vs Agency 2026"], ["Freelancing in Oman: How to Work as a Freelance Digital Marketer", "/blog/freelance-digital-marketing-career-oman/", "Guide", "Legal routes to check, the skills clients pay for, first clients and pricing.", "Careers \xB7 Freelancing 2026"], ["Digital Marketing Audit for Oman Businesses: What an Expert Checks", "/blog/digital-marketing-audit-oman/", "Guide", "Six areas, what good looks like, and the most common leaks.", "Strategy \xB7 Audit 2026"], ["Why Should Anyone Choose You? Brand Positioning for Oman Businesses", "/blog/brand-positioning-oman/", "Guide", "Escape \u201Cquality and best prices\u201D sameness, with a positioning formula and six angles.", "Brand \xB7 Positioning 2026"], ["Spot the Problems: Why Your Landing Page Isn\u2019t Converting", "/blog/landing-page-mistakes-oman/", "Guide", "Six common mistakes hidden in one mobile page. Find them, then see the fix.", "Websites \xB7 Conversion 2026"], ["An Angry Comment Just Landed: How to Reply on Social Media in Oman", "/blog/social-media-complaint-response-oman/", "Guide", "Choose your replies in a simulator and learn the four-part response.", "Social Media \xB7 Reputation 2026"], ["Retargeting in Oman: The Follow-Up That Wins the Sale", "/blog/retargeting-ads-oman/", "Guide", "Audiences by temperature and a day-by-day ad sequence, with an explorer showing every ad.", "Paid Media \xB7 Retargeting 2026"], ["The One-Page Marketing Brief: Write It Once, Get Better Work", "/blog/marketing-brief-template-oman/", "Guide", "A real brief annotated line by line, a weak vs strong comparison and a blank template to copy.", "Strategy \xB7 Briefing 2026"], ["The Second Sale: Turning First-Time Buyers Into Regulars", "/blog/customer-retention-oman/", "Guide", "A 120-day follow-up rhythm for caf\xE9s, clinics and online shops, shown as real messages.", "Retention \xB7 Customer Experience 2026"], ["Oman in Numbers 2026: The Digital Fact File for Marketers", "/blog/oman-digital-fact-file-2026/", "Guide", "Population, governorates, internet use and what ad platforms really count. Every figure sourced, with an audience sizer.", "Data \xB7 Annual Fact File 2026"], ["The Oman Marketing Year 2027: A 12-Month Demand Calendar", "/blog/oman-marketing-calendar-2027/", "Guide", "Ramadan, both Eids, Khareef, back to school and National Day, month by month, with a sector demand planner.", "Planning \xB7 Annual Calendar 2026"], ["Marketing to Oman\u2019s Expats: 2.36 Million Residents, Many Languages", "/blog/oman-expat-audience-marketing/", "Guide", "The largest communities, which languages to advertise in, the 2027 community calendar and a language planner.", "Audiences \xB7 Annual Guide 2026"], ["Why 9.900 Beats 10: Pricing Psychology for Oman Brands", "/blog/pricing-psychology-oman/", "Guide", "Charm endings, round prices, anchors, decoys and daily framing, adapted for rials and baisa. Try your own price in the framing lab.", "Pricing \xB7 Consumer Psychology 2026"], ["When AI Does the Shopping: Is Your Store Ready?", "/blog/ai-shopping-agents-oman/", "Guide", "AI assistants now research, compare and even buy for customers. See what agents read on your store and score your readiness.", "AI \xB7 E-commerce 2026"], ["Word of Mouth Is a System, Not Luck", "/blog/referral-marketing-oman/", "Guide", "Why referred customers are worth more, what makes people recommend you, which rewards suit Oman and how much you can afford.", "Growth \xB7 Word of Mouth 2026"], ["Codex vs Claude Code: The Honest 2026 Field Report", "/blog/codex-vs-claude-code-2026/", "Guide", "Fable, Opus and GPT-5 models, how limits and credits really work, copy-ready prompts, hidden tips and a two-minute tool picker.", "AI Tools \xB7 Deep Dive 2026"], ["Will AI Take Your Job? What It Actually Replaces in 2026", "/blog/ai-jobs-oman-2026/", "Guide", "How AI works, how fast it is growing and which tasks it takes. Map your own week onto three shelves and see where you still win.", "AI \xB7 Future of Work 2026"], ["Do People Search for Your Name?", "/blog/branded-search-demand-oman/", "Guide", "Branded search is the most honest growth metric in the AI era. Find it, read your brand ratio and learn what makes it grow.", "Brand \xB7 Search Strategy 2026"], ["Oman\u2019s Q4 Is Four Seasons, Not One: The 2026 Calendar", "/blog/q4-marketing-calendar-oman/", "Guide", "National Day and White Friday land a week apart. Give each moment its own job, budget and runway, with a live countdown planner.", "Seasonal Strategy \xB7 Planning 2026"], ["\u201CPrice in DM\u201D Is Costing You Customers", "/blog/price-in-dm-oman/", "Guide", "Hidden prices filter out buyers who won\u2019t ask. Count the staff time, see Oman\u2019s price-display rules and try better ways to show price.", "Social Media \xB7 Conversion 2026"], ["Your Website Is Losing Customers Before It Loads", "/blog/website-speed-core-web-vitals-oman/", "Guide", "Core Web Vitals in plain language, with a checker that rates your scores and tells you which fix to make first.", "Technical SEO \xB7 Conversion 2026"], ["Buy Outcomes, Not Followers: Influencer Marketing in Oman", "/blog/influencer-marketing-oman/", "Guide", "Compare creators by cost per 1,000 Oman views, check the promotion licence and brief for a result, with a side-by-side OMR calculator.", "Social Media \xB7 Creator Marketing 2026"], ["Would They Have Bought Anyway? The Holdout Test for Your Ads", "/blog/ads-incrementality-test-oman/", "Guide", "Your ads report 380 sales. A simple holdout test shows how many the campaign actually caused, with a lift visual and an OMR calculator.", "Analytics \xB7 Paid Media 2026"], ["Who Owns Your Marketing? The 30-Minute Ownership Audit", "/blog/marketing-account-ownership-oman/", "Guide", "Domain, ad accounts, analytics, Maps and Instagram: find out who really holds the master key before an agency change forces the question.", "Business Growth \xB7 Digital Assets 2026"], ["Sold Out, Still Losing Money: The Discount Profit Test", "/blog/discount-profit-test-oman/", "Guide", "See how a 20% discount can remove half the contribution\u2014and test your own promotion with the interactive OMR calculator.", "Retail Growth \xB7 Profitability 2026"], ["Your Ads Bring Leads. Why Is Nobody Buying?", "/blog/ads-leads-not-converting-oman/", "Guide", "A busy inbox, three customers and an OMR 600 ad bill. Find the leak with a visual funnel, a qualification scorecard and an interactive calculator.", "Google Ads \xB7 Lead Quality 2026"], ["Ramadan 2027 Marketing Calendar for Oman: A 120-Day Campaign Runway", "/blog/ramadan-2027-marketing-oman/", "Guide", "Plan the role, offer, production, channel jobs, operational capacity and measurement before seasonal attention becomes expensive.", "Seasonal Strategy 2026"], ["Arabic & English SEO in Oman: Build Two Intent Systems, Not One Translation", "/blog/arabic-english-seo-oman/", "Guide", "Research real bilingual demand, design the right page architecture and measure each audience by the decisions they make.", "SEO Field Guide 2026"], ["Google Reviews in Oman: Build an Ethical Reputation-to-Revenue System", "/blog/google-reviews-oman/", "Guide", "Earn genuine feedback, ask at the right moment, respond responsibly and turn recurring review themes into better service.", "Local Growth System 2026"], ["The Oman Buyer Journey: From Google Maps to Instagram to WhatsApp", "/blog/oman-buyer-journey-maps-instagram-whatsapp/", "Guide", "Follow one customer across discovery, proof, website and conversation\u2014with diagrams, notes, scripts and a 20-minute audit.", "Oman Field Guide 2026"], ["The Lead Response System: Turn Oman Enquiries Into Clear Next Steps", "/blog/lead-response-system-oman/", "Guide", "Use practical scripts, triage rules, handoff notes, follow-up ideas and a lead scoreboard to make every reply more useful.", "Sales Operations 2026"], ["The Founder\u2019s Road: How to Start a Business in Oman in 2026", "/blog/start-business-oman-2026-guide/", "Guide", "Eight chapters from first idea to first 100 customers and year one, with three founders to follow along the way.", "Main Guide \xB7 Oman Business 2026"], ["Future Business Ideas in Oman: Opportunities for 2026\u20132040", "/blog/future-business-ideas-oman-2026/", "Guide", "Explore realistic opportunities in logistics, tourism, energy, food, circular economy, ICT and the supporting services around them.", "Future of Business 2026"], ["Oman Business Launch Checklist: What to Do in Your First 90 Days", "/blog/oman-business-launch-checklist/", "Guide", "Move from registration to a controlled operation with clear compliance, finance, sales, marketing and customer-retention priorities.", "Startup Operations 2026"], ["Oman E-Invoicing 2026: Fawtara Timeline and Business Readiness Guide", "/blog/oman-e-invoicing-2026-guide/", "Guide", "Understand the official rollout phases, five-corner model, system preparation and the checks every Oman business should complete.", "Oman Business 2026"], ["Oman Data Privacy for Marketing: Consent, CRM, Email and WhatsApp Guide", "/blog/oman-data-privacy-marketing-guide/", "Guide", "A practical explanation of written consent, opt-outs, privacy notices, CRM records, forms, pixels, email and WhatsApp marketing.", "Privacy & Marketing 2026"], ["WhatsApp Commerce in Oman 2026: From Chat Enquiries to Measurable Sales", "/blog/whatsapp-commerce-oman-2026/", "Guide", "Design a useful WhatsApp buying journey with catalogues, AI guardrails, human handoff, consent and revenue measurement.", "Conversational Commerce 2026"], ["FIFA World Cup 2026 Fixtures Guide for GCC Brands: How to Turn Live Match Attention into Useful Content", "/blog/fifa-world-cup-2026-fixtures-marketing/", "Guide", "A current fixture guide for GCC brands with live tournament context, fan search behavior, and practical content ideas.", "Sports Marketing 2026"], ["How VAR Really Works in Football: Why the Referee Makes the Final Decision and What Brands Can Learn from Controversy", "/blog/var-referee-rules-explained/", "Guide", "A clear VAR explainer with a trust-first marketing lesson for brands dealing with public controversy.", "Football Rules 2026"], ["FIFA World Cup 2026 Marketing Playbook for GCC Brands: How to Ride the Trend Without Wasting Budget", "/blog/fifa-world-cup-2026-marketing-gcc/", "Guide", "A practical guide to using World Cup attention with fan-first content, local timing, and measurable offers.", "Trend Marketing 2026"], ["How to Make Your Website Visible in ChatGPT, Gemini, Perplexity, and Google AI Overviews", "/blog/ai-search-visibility-2026/", "Guide", "A practical guide to the signals that help AI systems notice, trust, and cite your website.", "AI Search 2026"], ["AI Max for Search Campaigns: What Oman Businesses Should Know Before Turning It On", "/blog/ai-max-search-campaigns-oman/", "Guide", "A practical rollout guide for testing AI Max with tighter tracking, better pages, and cleaner lead quality.", "Google Ads Trends 2026"], ["Server-Side Tracking for GA4: The Privacy-First Measurement Upgrade Oman Businesses Need", "/blog/server-side-tracking-ga4-oman/", "Guide", "A practical explanation of server-side tagging, consent mode, and the cleanest events to track first.", "Analytics 2026"], ["How to Write Helpful, People-First Content That Google Can Trust", "/blog/helpful-content-google-people-first/", "Guide", "A practical content scorecard for building pages that help readers first and still support search.", "Content Strategy 2026"], ["How to Build Topic Hubs That Help Google Understand Your Site", "/blog/topic-hub-seo-structure/", "Guide", "How to structure a pillar page, supporting posts, and links so the whole site reads more clearly.", "SEO Structure 2026"], ["How to Use Analytics Data to Drive Digital Growth in Oman", "/blog/analytics-growth-oman/", "Guide", "A practical guide to turning analytics data into better decisions for marketing, content, and campaigns.", "Analytics 2026"], ["Maximizing ROI with Google Ads Campaigns in Oman", "/blog/google-ads-roi-campaigns-oman/", "Guide", "How to improve return on spend with cleaner structure, tracking, and landing pages.", "Google Ads 2026"], ["Step-by-Step SEO Audit Checklist for Small Businesses", "/blog/seo-audit-checklist-small-businesses/", "Guide", "A simple audit checklist for fixing the biggest SEO issues without overcomplicating the process.", "SEO 2026"], ["Understanding Search Intent: A Key to Better SEO Success", "/blog/search-intent-seo-success/", "Guide", "Why matching the real search intent matters more than forcing keywords into the wrong page type.", "SEO 2026"], ["How to Boost Local Visibility with Google My Business Optimization", "/blog/google-my-business-optimization-local-visibility/", "Guide", "Simple ways to improve local visibility through profile quality, reviews, and consistent signals.", "Local SEO 2026"], ["The Role of AI in Modern SEO and Digital Marketing", "/blog/ai-modern-seo-digital-marketing/", "Guide", "How AI helps with research and speed, and where it still needs human judgment.", "AI Marketing 2026"], ["Content Marketing Tips to Attract Your Ideal Audience in Oman", "/blog/content-marketing-oman-audience/", "Guide", "How to write content that attracts the right audience instead of just adding more noise.", "Content Marketing 2026"], ["Top 10 Digital Marketing Tools Every Oman Marketer Should Use", "/blog/digital-marketing-tools-oman/", "Guide", "A simple tool stack for SEO, analytics, ads, and content without unnecessary complexity.", "Tools 2026"], ["The Complete Guide to SEO Strategies for Oman Businesses in 2026", "/blog/seo-strategies-oman-2026/", "Guide", "A complete SEO strategy guide for Oman businesses covering planning, local SEO, content, technical setup, and measurement.", "SEO 2026"], ["Emerging SEO Trends in 2026: What Oman Brands Need to Know", "/blog/seo-trends-2026-oman-brands/", "Guide", "The SEO trends Oman brands should watch in 2026, including AI search, local visibility, content quality, and measurement.", "SEO Trends 2026"], ["Technical SEO Checklist for Oman Businesses", "/blog/technical-seo-checklist-oman/", "Guide", "A practical technical SEO checklist for Oman businesses covering crawlability, indexing, speed, schema, canonicals, mobile usability, and internal structure.", "Technical SEO 2026"], ["Internal Linking Strategy for Oman Businesses", "/blog/internal-linking-seo-oman/", "Guide", "Learn how to build an internal linking strategy for Oman businesses that connects pillar pages, service pages, and supporting blog posts in a clear path.", "SEO Strategy 2026"], ["SEO Content Brief Framework for Oman Businesses", "/blog/seo-content-brief-framework/", "Guide", "A practical SEO content brief framework for Oman businesses. Plan pages with the right intent, angle, outline, proof, and CTA before writing.", "SEO Content 2026"], ["Performance Max in 2026: Is It Right for Oman Businesses?", "/blog/performance-max-oman-2026/", "Guide", "A practical guide to when Performance Max makes sense, when it does not, and what Oman businesses need in place first.", "Google Ads 2026"], ["How AI Search Is Changing Clicks, Leads, and Website Strategy for Oman Businesses", "/blog/ai-search-clicks-leads-oman/", "Guide", "A practical guide to how AI search is changing click behavior, lead quality, and what websites now need to do better.", "SEO Trends 2026"], ["Conversion Tracking for Oman Businesses: Why Your Google Ads Results Are Probably Wrong", "/blog/conversion-tracking-oman-businesses/", "Guide", "A practical guide to fixing weak conversion setups, call tracking, offline imports, attribution gaps, and inflated reporting.", "Analytics 2026"], ["Google Business Profile Optimization in Oman: How to Rank Higher on Maps in 2026", "/blog/google-business-profile-oman/", "Guide", "A practical guide to categories, reviews, profile completeness, service areas, and website consistency for stronger Maps visibility.", "Local SEO 2026"], ["Using AI for SEO Content in 2026: What Google Actually Allows and What Gets You Buried", "/blog/ai-seo-content-2026/", "Guide", "A practical guide to using AI in SEO workflows without drifting into low-value, spam-risk publishing.", "SEO Content 2026"], ["AI Overviews in Google: What Oman Businesses Need to Change in Their SEO Strategy", "/blog/ai-overviews-seo-oman/", "Guide", "A practical Oman-focused guide to content, local proof, internal linking, and measurement for AI-led search.", "SEO Trends 2026"], ["Lead Generation Services in Oman: What Businesses Should Really Look For", "/blog/lead-generation-services-oman/", "Guide", "A practical guide to qualified leads, better targeting, stronger landing pages, and measurable business growth.", "Lead Generation 2026"], ["Digital Marketing Services in Oman: What Businesses Should Actually Pay For in 2026", "/blog/digital-marketing-services-oman/", "Guide", "A practical guide to the services that actually improve visibility, trust, lead quality, and measurable growth.", "Digital Marketing 2026"], ["Social Media Marketing Expert in Oman: How Businesses Should Choose the Right One", "/blog/social-media-marketing-expert-oman/", "Guide", "A practical hiring guide to evaluate strategy depth, paid-social capability, lead quality, and reporting before you choose.", "Social Media 2026"], ["Digital Marketing Consultant in Oman: Practical Growth Roadmap for Better Leads", "/blog/digital-marketing-consultant-oman/", "Guide", "A practical roadmap to align SEO, ads, and conversion strategy for predictable pipeline growth.", "Consulting 2026"], ["Google Ads Expert in Oman: A Lead Generation Blueprint for Service Businesses", "/blog/google-ads-expert-oman/", "Guide", "A practical PPC structure to improve lead quality and reduce wasted spend in Oman campaigns.", "Google Ads 2026"], ["Social Media Marketing in Oman: A Content and Ads Plan That Converts", "/blog/social-media-marketing-oman/", "Guide", "Build a full-funnel social system that turns reach into qualified conversations and leads.", "Social Media 2026"], ["72-Hour Trendjacking Playbook for Oman Brands (2026 Edition)", "/blog/trendjacking-playbook-2026-oman-brands/", "Guide", "A repeatable workflow to turn viral moments into traffic, leads, and conversion-ready audiences.", "Growth Strategy 2026"], ["Nihilist Penguin Marketing Lessons: Why Mood-Based Content Wins in 2026", "/blog/nihilist-penguin-marketing-lessons-2026/", "Guide", "How to use mood-driven trend formats ethically to boost engagement and move audiences toward your website.", "Social Media Trends 2026"], ["Punch Monkey Viral Marketing Playbook: How to Turn a Meme Wave Into Real Traffic", "/blog/punch-monkey-viral-marketing-playbook/", "Guide", "A practical approach to connect Punch Monkey trend momentum to lead-generating content and pages.", "Trend Marketing 2026"], ["E-E-A-T Practical Guide for 2026: What Actually Builds Search Trust", "/blog/eeat-practical-guide-2026/", "Guide", "A practical guide to strengthen experience, expertise, authority, and trust signals that influence long-term SEO performance.", "SEO Quality 2026"], ["Google Core Update Recovery Playbook: What to Fix First After Ranking Drops", "/blog/google-core-update-recovery-playbook/", "Guide", "A practical recovery framework to diagnose traffic losses and prioritize content, trust, and intent-level improvements.", "SEO Updates 2026"], ["AI Overviews SEO Playbook: How to Stay Visible in AI-Led Search Results", "/blog/ai-overviews-seo-playbook/", "Guide", "Learn how to optimize answer-ready content, improve citation probability, and measure visibility in AI-led SERPs.", "SEO Trends 2026"], ["Zero-Click SEO Strategy for 2026: How to Win Visibility Without a Click", "/blog/zero-click-seo-strategy-2026/", "Guide", "A practical framework to win search visibility through snippets, AI overview readiness, and trust signals beyond classic ranking.", "SEO Strategy 2026"], ["YouTube Shorts Marketing Framework: Turn Short Videos Into Leads", "/blog/youtube-shorts-marketing-framework/", "Guide", "Build a repeatable short-video system using hook design, posting cadence, and clear conversion pathways.", "Video Marketing 2026"], ["First-Party Data Marketing Playbook: Better Targeting in a Privacy-First Era", "/blog/first-party-data-marketing-playbook/", "Guide", "Learn how to collect, segment, and activate first-party data across CRM, email, and paid media for stronger ROI.", "Analytics 2026"], ["Oman Search Intent Study 2026: What People Actually Google Before Buying", "/blog/oman-search-intent-study-2026/", "Guide", "A practical intent study showing what Oman buyers search at each stage and how to structure content that ranks and converts.", "Oman Study 2026"], ["Muscat Real Estate Search Study: Keywords That Drive Property Leads", "/blog/muscat-real-estate-search-study/", "Guide", "Learn which real estate keyword groups in Muscat generate stronger inquiry intent and how to build pages around them.", "Property Study 2026"], ["Oman E-commerce Search Behavior Study: How Buyers Discover and Decide", "/blog/oman-ecommerce-search-behavior-study/", "Guide", "Understand Oman online shopping search behavior and the content structure that improves organic traffic and sales quality.", "E-commerce Study 2026"], ["Best Digital Marketer in Oman: What Actually Matters Before You Hire", "/blog/best-digital-marketer-oman/", "Guide", "A practical framework to choose the right digital marketer in Oman using strategy quality, KPI clarity, and real business outcomes.", "Oman Growth 2026"], ["Freelance Digital Marketer in Oman: When It Is the Right Choice", "/blog/freelance-digital-marketer-oman/", "Guide", "Understand when a freelancer model is better for your Oman business and how to set KPIs for faster, accountable execution.", "Freelance Marketing 2026"], ["SEO Expert in Oman: A Practical Ranking and Lead Framework", "/blog/seo-expert-oman/", "Guide", "Learn the SEO framework that improves local visibility, technical health, and qualified organic leads for Oman businesses.", "SEO 2026"], ["Oman Digital Marketing Trends to Watch in 2026", "/blog/oman-digital-marketing-trends-2026/", "Guide", "Track the most important digital marketing trends shaping Oman in 2026, from Arabic-first content to AI-assisted campaign optimization.", "Oman Marketing 2026"], ["Google Maps and Local SEO for Muscat Restaurants and Shops", "/blog/local-seo-muscat-businesses/", "Guide", "Check map pins, opening hours and enquiry links with examples from a Qurum restaurant and an Al Khuwair jewellery shop.", "Oman SEO 2026"], ["Google Ads Budget Framework for Oman Businesses", "/blog/google-ads-oman-budget-framework/", "Guide", "Learn a practical Google Ads budget framework for Oman businesses to reduce waste and scale profitable campaigns with confidence.", "Oman PPC 2026"], ["LinkedIn B2B Lead Generation for GCC Service Brands", "/blog/linkedin-b2b-lead-generation-gcc/", "Guide", "Build a repeatable LinkedIn lead generation system for GCC B2B service brands using offers, outreach, and retargeting.", "B2B Marketing 2026"], ["TikTok Ads Creative Framework for 2026 Campaigns", "/blog/tiktok-ads-creative-framework-2026/", "Guide", "Use this TikTok ads creative framework to improve hook rate, watch time, and conversion quality in 2026 campaigns.", "Paid Social 2026"], ["GA4 Dashboard Setup for CEOs: Metrics That Drive Decisions", "/blog/ga4-dashboard-for-ceos/", "Guide", "Set up a CEO-friendly GA4 dashboard with the exact metrics needed to make faster and better growth decisions.", "Analytics 2026"], ["Digital Marketing Playbook for GCC Growth in 2026", "/blog/gcc-digital-marketing-playbook/", "Guide", "Localize your GCC growth with a playbook that covers regional research, content ecosystems, paid media bundling, and disciplined analytics.", "GCC Marketing 2026"], ["Scaling GCC E-commerce with Performance Max Campaigns", "/blog/performance-max-gcc-ecommerce/", "Guide", "Cover Search, Shopping, Display, and video with one Performance Max strategy that respects GCC feeds, creative, and measurement.", "Performance Marketing 2026"], ["WhatsApp Business Strategies for GCC Brands", "/blog/whatsapp-business-gcc/", "Guide", "Systemize customer conversations across the Gulf with WhatsApp automation, response templates, and measurable campaign triggers.", "Messaging 2026"], ["Email Marketing Automation Playbook: Welcome, Nurture, and Win-Back", "/blog/email-marketing-automation-playbook/", "Guide", "Build a high-performing email automation system with welcome, nurture, cart, and win-back flows that drive consistent revenue.", "Email Marketing 2026"], ["Conversion Rate Optimization Checklist for High-Performing Landing Pages", "/blog/conversion-rate-optimization-checklist/", "Guide", "A practical CRO checklist to improve clarity, trust, forms, speed, and testing for better landing page conversions.", "Conversion Optimization 2026"], ["Content Repurposing Framework: Turn One Idea into 10+ Assets", "/blog/content-repurposing-framework/", "Guide", "Learn a simple framework to transform one strong idea into a full multi-channel content system.", "Content Strategy 2026"], ["How to Choose the Right Digital Marketing Agency in Oman", "/blog/digital-marketing-agency-oman/", "Guide", "Learn how to choose the best digital marketing agency in Oman. Complete guide covering what to look for, red flags to avoid, and questions to ask before hiring.", "Business 2026"], ["Facebook Marketing Guide for Oman Businesses 2026", "/blog/facebook-marketing-oman-2026/", "Guide", "Complete Facebook marketing guide for Oman businesses. Learn advertising strategies, content tips, and best practices to reach Omani customers on Facebook.", "Social Media 2026"], ["E-commerce Marketing Strategies for the Oman Market", "/blog/ecommerce-marketing-oman/", "Guide", "Complete e-commerce marketing guide for Oman. Learn SEO, Google Ads, social media, and email strategies to grow your online store in the Omani market.", "E-commerce 2026"], ["SEO Best Practices for Businesses in Oman 2026", "/blog/seo-best-practices-oman-2026/", "Guide", "Discover the latest SEO strategies specifically tailored for the Omani market. Learn how to dominate local search results and attract more customers in Muscat and beyond.", "SEO 2026"], ["Maximizing ROI with Google Ads: A Complete Guide", "/blog/maximizing-roi-google-ads/", "Guide", "Learn proven strategies to optimize your Google Ads campaigns, reduce costs, and increase conversions. Expert tips on keyword selection, bid management, and ad copy that converts.", "Google Ads 2026"], ["Instagram Marketing Strategies That Actually Work in 2026", "/blog/instagram-marketing-strategies-2026/", "Guide", "Stay ahead of the curve with the latest Instagram marketing trends. From Reels to Stories, discover what's working right now to grow your brand and engage your audience.", "Social Media 2026"], ["Digital Marketing for Oman SMEs: Where to Start", "/blog/digital-marketing-oman-smes/", "Guide", "A comprehensive guide for small and medium enterprises in Oman looking to establish their digital presence. Learn cost-effective strategies to compete with larger businesses.", "Local Marketing 2026"], ["Content Marketing Secrets: Creating Content That Converts", "/blog/content-marketing-secrets/", "Guide", "Master the art of content marketing with proven techniques to create compelling content that drives traffic, builds trust, and converts visitors into loyal customers.", "Content Marketing 2026"], ["Understanding Google Analytics 4: Key Metrics That Matter", "/blog/google-analytics-4-guide/", "Guide", "Navigate the new Google Analytics 4 with confidence. Learn which metrics to track, how to set up goals, and how to use data to make informed marketing decisions.", "Analytics 2026"]];

// app/insights-catalog.ts
var articles = [
  { "slug": "instagram-profile-audit-oman-shops", "date": "2026-12-13", "read": 3, "topics": ["social"], "local": true, "cat": "Instagram \xB7 Profile", "title": "Your Instagram Profile Is Your Shop Window. A 10-Minute Audit for Oman Businesses", "text": "Most people check your profile before they message you. Here\u2019s what they should find in the first five seconds, and how to fix it in ten minutes.", "img": "/blog-cards/instagram-profile-audit-oman-shops.webp", "alt": "Editorial cover: Your profile is your shop window.", "cta": "Read guide" },
  { "slug": "ramadan-corporate-gift-boxes-oman-2027", "date": "2026-12-13", "read": 3, "topics": ["commerce", "business"], "local": true, "cat": "Oman \xB7 Ramadan Sales", "title": "Selling Ramadan Gift Boxes to Companies in Oman: A 2027 Playbook", "text": "Companies decide early, order in bulk and come back every year. Here\u2019s a timeline, an offer sheet and a follow-up plan for Ramadan 2027.", "img": "/blog-cards/ramadan-corporate-gift-boxes-oman-2027.webp", "alt": "Editorial cover: Ramadan gift boxes for companies.", "cta": "Read guide" },
  { "slug": "weekly-google-ads-check-small-accounts", "date": "2026-12-13", "read": 3, "topics": ["ads", "data"], "local": true, "cat": "Google Ads \xB7 Account Care", "title": "The 20-Minute Weekly Google Ads Check for Small Accounts", "text": "Five checks, in order, that catch most problems before they waste a month of budget. No agency jargon, just what to look at and what to do.", "img": "/blog-cards/weekly-google-ads-check-small-accounts.webp", "alt": "Editorial cover: The 20-minute weekly Google Ads check.", "cta": "Read guide" },
  { "slug": "delivery-apps-vs-own-orders-muscat-restaurants", "date": "2026-12-10", "read": 4, "topics": ["commerce", "business"], "local": true, "cat": "Oman \xB7 Restaurants", "title": "Delivery App or Your Own Orders? The Margin Maths for Muscat Restaurants", "text": "Work out what each order really leaves you, then make direct ordering the easy choice for regulars without giving up the customers the apps bring in.", "img": "/blog-cards/delivery-apps-vs-own-orders-muscat-restaurants.webp", "alt": "Editorial cover: Delivery app or your own orders?", "cta": "Read guide" },
  { "slug": "meta-lead-form-or-whatsapp-oman", "date": "2026-12-10", "read": 3, "topics": ["ads", "social"], "local": true, "cat": "Meta Ads \xB7 Lead Quality", "title": "Lead Form or WhatsApp? Choosing the Enquiry Route for Meta Ads in Oman", "text": "Each route trades volume for quality in a different way. Here\u2019s how to pick one, and how to test it against real sales instead of cost per lead.", "img": "/blog-cards/meta-lead-form-or-whatsapp-oman.webp", "alt": "Editorial cover: Lead form or WhatsApp?", "cta": "Read guide" },
  { "slug": "batch-reels-shoot-day-oman", "date": "2026-12-10", "read": 3, "topics": ["social"], "local": true, "cat": "Social \xB7 Content Production", "title": "Shoot a Month of Reels in One Morning: A Shoot-Day Plan for Small Teams", "text": "A shot list, a three-hour timetable and a posting plan, so the busy season doesn\u2019t swallow your content calendar.", "img": "/blog-cards/batch-reels-shoot-day-oman.webp", "alt": "Editorial cover: A month of reels in one morning.", "cta": "Read guide" },
  { "slug": "track-whatsapp-leads-showroom-sales-oman", "date": "2026-12-08", "read": 4, "topics": ["data", "ads"], "local": true, "cat": "Oman \xB7 Lead Tracking", "title": "From WhatsApp Chat to Showroom Sale: A Tracking Guide for Oman Businesses", "text": "Follow an enquiry from the first WhatsApp chat to the showroom quote and invoice, with a tracker you can copy.", "img": "/blog-cards/track-whatsapp-leads-showroom-sales-oman.webp", "alt": "Editorial cover: From WhatsApp, to showroom sale.", "cta": "Read guide" },
  { "slug": "hala-muscat-2027-marketing-playbook", "date": "2026-12-08", "read": 4, "topics": ["commerce", "business"], "local": true, "cat": "Oman \xB7 Seasonal Marketing", "title": "Hala Muscat 2027: A Marketing Playbook for Local Businesses", "text": "Three campaigns for caf\xE9s, retailers and tour operators, with a plan for what to test and how to measure it.", "img": "/blog-cards/hala-muscat-2027-marketing-playbook.webp", "alt": "Editorial cover: Hala Muscat, 2027 playbook.", "cta": "Read guide" },
  { "slug": "whatsapp-routing-multiple-branches-oman", "date": "2026-12-08", "read": 4, "topics": ["social", "business"], "local": true, "cat": "Oman \xB7 Customer Enquiries", "title": "One Branch, One WhatsApp Number? A Guide for Multi-Branch Businesses in Oman", "text": "When to use one central number, when to route customers to a branch, and what to test before putting the link in an ad.", "img": "/blog-cards/whatsapp-routing-multiple-branches-oman.webp", "alt": "Editorial cover: One inbox or, one per branch?.", "cta": "Read guide" },
  { "slug": "ironman-oman-muscat-businesses-2026", "date": "2026-12-03", "read": 5, "topics": ["business"], "local": true, "cat": "Oman \xB7 Sports Events", "title": "Ironman Oman Comes to Muscat This Saturday. How Local Businesses Can Join In", "text": "Who\u2019s in town, what they need and a race-weekend planner.", "img": "/blog-cards/blog-ironman-oman-muscat-businesses-2026-poster.webp", "alt": "Poster reading Swim, bike, run, then eat", "cta": "Plan My Weekend" },
  { "slug": "google-ads-experiments-oman", "date": "2026-12-03", "read": 5, "topics": ["ads", "data"], "local": true, "cat": "Google Ads \xB7 Testing", "title": "Test Before You Change: Google Ads Experiments for Small Budgets", "text": "What to test first, how to run it and how long to wait.", "img": "/blog-cards/blog-google-ads-experiments-oman-poster.webp", "alt": "Poster reading Half the traffic, all the answers", "cta": "Size My Test" },
  { "slug": "tiktok-keyword-packs-creative-selection-2026", "date": "2026-12-03", "read": 5, "topics": ["search", "social"], "cat": "TikTok \xB7 Search and Creative", "title": "TikTok Now Picks Your Keywords and Creatives. How Much to Let It", "text": "Keyword Packs, Creative Selection and a control-level picker.", "img": "/blog-cards/blog-tiktok-keyword-packs-creative-selection-2026-poster.webp", "alt": "Poster reading You set the limits", "cta": "Pick My Level" },
  { "slug": "chatgpt-business-profile-2026", "date": "2026-11-26", "read": 5, "topics": ["ai"], "cat": "AI \xB7 ChatGPT", "title": "You Can Now Claim Your Business in ChatGPT", "text": "What Business Hub offers and how to get ready, with a readiness check.", "img": "/blog-cards/blog-chatgpt-business-profile-2026-poster.webp", "alt": "Poster reading Claim your business in ChatGPT", "cta": "Am I Ready?" },
  { "slug": "oman-ai-special-zone-2026", "date": "2026-11-26", "read": 5, "topics": ["ai"], "local": true, "cat": "Oman \xB7 Artificial Intelligence", "title": "Oman Is Betting on AI. What It Means for Local Businesses", "text": "The AI Special Zone, key figures and where to start with AI.", "img": "/blog-cards/blog-oman-ai-special-zone-2026-poster.webp", "alt": "Poster reading Built here, used here", "cta": "Find My First Task" },
  { "slug": "ai-arabic-marketing-content-oman", "date": "2026-11-26", "read": 5, "topics": ["ai"], "local": true, "cat": "AI \xB7 Arabic Content", "title": "AI Can Write Your Arabic Ads. Check These Seven Things First", "text": "Tone, names, prices, claims and layout, with a pre-publish check.", "img": "/blog-cards/blog-ai-arabic-marketing-content-oman-poster.webp", "alt": "Poster reading Fast to write, slow to trust", "cta": "Check My Copy" },
  { "slug": "oman-events-platform-2026", "date": "2026-11-26", "read": 5, "topics": ["business"], "local": true, "cat": "Oman \xB7 Events", "title": "Oman Now Has One Events Calendar. How Local Businesses Can Use It", "text": "What the new platform is, with a dated event marketing planner.", "img": "/blog-cards/blog-oman-events-platform-2026-poster.webp", "alt": "Poster reading Every event, one calendar", "cta": "Plan My Event" },
  { "slug": "snapchat-creator-network-visited-by-2026", "date": "2026-11-26", "read": 5, "topics": ["social"], "cat": "Snapchat \xB7 Creators", "title": "Snapchat Creators Can Now Put Your Shop on the Map", "text": "Visited By, Snap Creator Network and a readiness check.", "img": "/blog-cards/blog-snapchat-creator-network-visited-by-2026-poster.webp", "alt": "Poster reading Creators put you on the map", "cta": "Am I Ready?" },
  { "slug": "google-ads-invalid-traffic-card-2026", "date": "2026-11-26", "read": 5, "topics": ["ads"], "cat": "Google Ads \xB7 Invalid Traffic", "title": "Google Ads Now Shows the Fake Clicks You Didn\u2019t Pay For. How to Read It", "text": "The new card explained, with an invalid traffic calculator.", "img": "/blog-cards/blog-google-ads-invalid-traffic-card-2026-poster.webp", "alt": "Poster reading Filtered, then credited", "cta": "Check My Share" },
  { "slug": "showroom-finish-photos", "date": "2026-11-25", "read": 3, "topics": ["business"], "local": true, "cat": "Oman \xB7 Showroom Photography", "title": "Can a Customer Tell Two Brass Finishes Apart on a Phone?", "text": "A three-shot test for showroom teams selling finishes that look almost identical on a phone.", "img": "/blog-cards/blog-showroom-finish-photos-poster.webp", "alt": "Window reflections on polished and brushed brass handles", "cta": "Take the Photo Test" },
  { "slug": "giveaway-reel-showroom-visits", "date": "2026-11-25", "read": 3, "topics": ["social", "data"], "cat": "Creators \xB7 Campaign Measurement", "title": "Did the Giveaway Reel Bring Anyone to the Showroom?", "text": "A practical way to read creator results when views, entries and showroom visits tell different stories.", "img": "/blog-cards/blog-giveaway-reel-showroom-visits-poster.webp", "alt": "A showroom salesperson tallies a visit as customers enter", "cta": "Count the Visits" },
  { "slug": "packaging-proof-small-label", "date": "2026-11-25", "read": 3, "topics": ["commerce"], "cat": "Packaging \xB7 Print Proofing", "title": "Will Your Label Still Read on the Smallest Box?", "text": "Catch lost lettering, awkward folds and hidden product names with a paper proof at actual size.", "img": "/blog-cards/blog-packaging-proof-small-label-poster.webp", "alt": "A chocolate carton beside its flat label proof and a ruler", "cta": "Proof My Label" },
  { "slug": "oman-year-end-marketing-review-2026", "date": "2026-11-25", "read": 5, "topics": ["business"], "local": true, "cat": "Oman \xB7 Year-End Review", "title": "Before You Set Your 2027 Budget, Run This One-Hour Review", "text": "Five numbers per channel, four questions and a channel scorecard.", "img": "/blog-cards/blog-oman-year-end-marketing-review-2026-poster.webp", "alt": "Poster reading Look back, then budget, beside four numbers to review", "cta": "Score My Channels" },
  { "slug": "google-demand-gen-seasonality-adjustments-2026", "date": "2026-11-25", "read": 5, "topics": ["ads"], "cat": "Google Ads \xB7 Demand Gen", "title": "Google Will Raise Your YouTube Bids for a Short Sale, If You Tell It First", "text": "Seasonality adjustments in Demand Gen and a helper for the number to enter.", "img": "/blog-cards/blog-google-demand-gen-seasonality-adjustments-2026-poster.webp", "alt": "Poster reading Tell Google before the sale, beside how seasonality adjustments work", "cta": "Work Out My Number" },
  { "slug": "meta-creative-diversity-rating-2026", "date": "2026-11-25", "read": 5, "topics": ["ads"], "cat": "Meta Ads \xB7 Creative", "title": "Meta Now Rates How Alike Your Ads Look. How to Fix a Low Score", "text": "What counts as a different ad, with a diversity check.", "img": "/blog-cards/blog-meta-creative-diversity-rating-2026-poster.webp", "alt": "Poster reading Five ads, one look, beside the Low to High rating", "cta": "Check My Ads" },
  { "slug": "oman-after-white-friday-30-day-plan-2026", "date": "2026-11-25", "read": 5, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 After the Sale", "title": "White Friday Brings You New Customers. A 30-Day Plan to Make Them Buy Again", "text": "Thank-you messages with consent, a second-order offer and a repeat-sales estimate.", "img": "/blog-cards/blog-oman-after-white-friday-30-day-plan-2026-poster.webp", "alt": "Poster reading First order, then the second, beside a 30-day plan", "cta": "Plan My Repeat Sales" },
  { "slug": "google-tag-manager-container-upgrade-2026", "date": "2026-11-25", "read": 5, "topics": ["data"], "cat": "Google Tag \xB7 Tag Manager", "title": "Your Google Tag Is Becoming a Tag Manager Container. What to Check", "text": "Access, debugging and new snippets, with a setup check for your site.", "img": "/blog-cards/blog-google-tag-manager-container-upgrade-2026-poster.webp", "alt": "Poster reading One tag, now a container, beside what changes", "cta": "Check My Setup" },
  { "slug": "meta-five-posts-one-ad-2026", "date": "2026-11-25", "read": 5, "topics": ["ads"], "cat": "Meta Ads \xB7 Existing Posts", "title": "One Meta Ad Can Now Carry Five of Your Instagram or Facebook Posts. When to Use It", "text": "How it works, what\u2019s unclear and a group-or-split check.", "img": "/blog-cards/blog-meta-five-posts-one-ad-2026-poster.webp", "alt": "Poster reading Five posts, one ad, beside how Meta picks a post", "cta": "Group or Split?" },
  { "slug": "oman-cybercrime-law-brand-content-2026", "date": "2026-11-24", "read": 6, "topics": ["business"], "local": true, "cat": "Oman \xB7 Content Law", "title": "Oman\u2019s Cybercrime Law Covers What Brands Post. Seven Checks Before You Publish", "text": "Privacy, children, claims and AI content under Royal Decree 61/2026, with a pre-post check.", "img": "/blog-cards/blog-oman-cybercrime-law-brand-content-2026-poster.webp", "alt": "Poster reading Check it before you post, beside four content risks", "cta": "Check My Post" },
  { "slug": "oman-fawtara-e-invoicing-dates-2027", "date": "2026-11-24", "read": 5, "topics": ["business"], "local": true, "cat": "Oman \xB7 E-Invoicing", "title": "Oman\u2019s E-Invoicing Dates Have Moved. April or October 2027", "text": "Decision 189/2026 replaces the old phases. What changes and a deadline finder.", "img": "/blog-cards/blog-oman-fawtara-e-invoicing-dates-2027-poster.webp", "alt": "Poster reading Two dates, one plan, beside the April and October 2027 deadlines", "cta": "Find My Date" },
  { "slug": "google-shopping-sale-badge-30-days-2026", "date": "2026-11-24", "read": 5, "topics": ["ads", "commerce"], "cat": "Google Shopping \xB7 Sale Prices", "title": "Sale Running Into December? Google\u2019s Sale Badge May Drop After 30 Days", "text": "The sale annotation rules, a December plan and a badge check.", "img": "/blog-cards/blog-google-shopping-sale-badge-30-days-2026-poster.webp", "alt": "Poster reading Thirty days, then it\u2019s your price, beside Google\u2019s sale badge rules", "cta": "Check My Badge" },
  { "slug": "oman-white-friday-final-week-checklist-2026", "date": "2026-11-23", "read": 6, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 White Friday", "title": "White Friday Is Friday, in the Middle of a Four-Day Holiday. The Final-Week Checklist for Oman Shops", "text": "Discount licence, price tags, ad platform settings and messaging rules to check before 25 November.", "img": "/blog-cards/blog-oman-white-friday-final-week-checklist-2026-poster.webp", "alt": "Poster reading Five days, one checklist, beside the dates from 25 to 30 November", "cta": "Run the Checklist" },
  { "slug": "meta-detected-offers-white-friday-2026", "date": "2026-11-23", "read": 5, "topics": ["ads"], "cat": "Meta Ads \xB7 Settings", "title": "Meta Can Put Discounts From Your Website Into Your Ads. Turn It Off Before White Friday", "text": "Where the Detected offers setting is, what it affects and a five-minute account check.", "img": "/blog-cards/blog-meta-detected-offers-white-friday-2026-poster.webp", "alt": "Poster reading You didn\u2019t add that discount, beside how a website offer reaches an ad", "cta": "Check My Account" },
  { "slug": "oman-national-day-long-weekend-2026", "date": "2026-11-23", "read": 5, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 National Day", "title": "Four Days Off, and Dubai Is Already Inviting Omanis. How to Keep Customers Spending at Home This Long Weekend", "text": "Holiday hours, staycations, delivery and ads for 25 to 28 November, with a four-day planner.", "img": "/blog-cards/blog-oman-national-day-long-weekend-2026-poster.webp", "alt": "Poster reading Four days off, stay local, beside a four-day plan", "cta": "Plan My Weekend" },
  { "slug": "google-ads-editor-ai-max-default-2026", "date": "2026-11-23", "read": 5, "topics": ["ads"], "cat": "Google Ads \xB7 Defaults", "title": "New Search Campaigns Now Start With AI Max Switched On. Check These Three Settings Before You Launch", "text": "What each default does, when to switch it off and a launch check.", "img": "/blog-cards/blog-google-ads-editor-ai-max-default-2026-poster.webp", "alt": "Poster reading Three switches already on, beside AI Max, text automation and URL expansion", "cta": "Check My Defaults" },
  { "slug": "google-hotel-campaigns-search-travel-2026", "date": "2026-11-23", "read": 5, "topics": ["ads"], "local": true, "cat": "Google Ads \xB7 Travel", "title": "Google Is Moving Hotel Ads Into Search Campaigns This Quarter. What Hotels in Oman Should Do Before It Happens", "text": "What changes with Search campaigns for Travel and a migration checklist for hotels.", "img": "/blog-cards/blog-google-hotel-campaigns-search-travel-2026-poster.webp", "alt": "Poster reading Hotel ads are moving, beside the move to Search campaigns for Travel", "cta": "Plan My Migration" },
  { "slug": "tiktok-shop-saudi-gcc-2027", "date": "2026-11-23", "read": 5, "topics": ["social"], "local": true, "cat": "TikTok \xB7 Social Commerce", "title": "TikTok Shop Is Reportedly Coming to Saudi Arabia in 2027. What Gulf Sellers Can Do Now", "text": "What is known, what isn\u2019t and a social-shopping readiness check.", "img": "/blog-cards/blog-tiktok-shop-saudi-gcc-2027-poster.webp", "alt": "Poster reading Shop inside the video, beside the reported Saudi launch details", "cta": "Am I Ready?" },
  { "slug": "oman-tourism-source-markets-2026", "date": "2026-11-15", "read": 5, "topics": ["business"], "local": true, "cat": "Oman \xB7 Visitor Markets", "title": "European Hotel Guests in Oman Fell 31% This Year. Where to Point Your Winter Marketing Instead", "text": "NCSI data to September by source market, later bookings and a budget planner by market.", "img": "/blog-cards/blog-oman-tourism-source-markets-2026-poster.webp", "alt": "Poster reading Europe down, locals up, beside hotel guest changes by market", "cta": "Plan My Markets" },
  { "slug": "google-ads-ai-impersonation-ban-2026", "date": "2026-11-15", "read": 5, "topics": ["ads"], "cat": "Google Ads \xB7 Policy", "title": "Google Will Suspend Advertisers for AI Fake-Celebrity Ads, Even if They\u2019re Labelled. What Counts, and How to Stay Safe", "text": "The 11 November clarification, where AI labels now appear on ads and a check for your next ad.", "img": "/blog-cards/blog-google-ads-ai-impersonation-ban-2026-poster.webp", "alt": "Poster reading A label won\u2019t save it, beside four AI ad situations", "cta": "Check My Ad" },
  { "slug": "oman-cashless-fintech-strategy-2026", "date": "2026-11-15", "read": 5, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 Payments", "title": "Oman\u2019s Central Bank Says Mobile Payments Now Lead. Is Your Checkout Keeping Up?", "text": "The Financial Stability Report, the National Fintech Strategy and a cash-on-delivery cost calculator.", "img": "/blog-cards/blog-oman-cashless-fintech-strategy-2026-poster.webp", "alt": "Poster reading Tap, scan, transfer, beside Oman payment figures", "cta": "Calculate My Losses" },
  { "slug": "ai-video-ad-makers-2026", "date": "2026-11-15", "read": 6, "topics": ["ads", "ai"], "local": true, "cat": "AI Ads \xB7 Video Tools", "title": "TikTok, Google and Meta Will All Make Your Video Ads Now. Which One to Use, and What They Can\u2019t Do", "text": "Symphony, Gemini Omni and Advantage+ compared, with the limits for Arabic markets and a picker.", "img": "/blog-cards/blog-ai-video-ad-makers-2026-poster.webp", "alt": "Poster reading Three studios, one brief, beside TikTok, Google and Meta video tools", "cta": "Pick My Tool" },
  { "slug": "oman-delivery-rules-online-shops-2026", "date": "2026-11-15", "read": 5, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 Delivery Rules", "title": "Oman Is Tightening the Rules on Delivery. What Online Shops and Restaurants Need to Check", "text": "Licensed couriers, Naql registration, main-road limits and a delivery check before the busy season.", "img": "/blog-cards/blog-oman-delivery-rules-online-shops-2026-poster.webp", "alt": "Poster reading Licensed rider, honest promise, beside Oman delivery rules", "cta": "Check My Delivery" },
  { "slug": "chatgpt-ads-buying-routes-2026", "date": "2026-11-15", "read": 6, "topics": ["ads", "ai"], "cat": "ChatGPT Ads \xB7 Buying Guide", "title": "There Are Now Five Ways to Buy ChatGPT Ads. Which Route Fits Your Business", "text": "Self-serve, partners, Amazon DSP and AI tools compared, with a route picker for Gulf businesses.", "img": "/blog-cards/blog-chatgpt-ads-buying-routes-2026-poster.webp", "alt": "Poster reading Five doors into ChatGPT ads, beside five buying routes", "cta": "Pick My Route" },
  { "slug": "oman-social-sellers-ecommerce-licence-2026", "date": "2026-11-12", "read": 5, "topics": ["social", "commerce"], "local": true, "cat": "Oman \xB7 Selling Online", "title": "Selling on Instagram or WhatsApp in Oman? The Ministry Says You Need an E-commerce Licence", "text": "The licence, Maroof verification and how to use both in your marketing, with a shop check.", "img": "/blog-cards/blog-oman-social-sellers-ecommerce-licence-2026-poster.webp", "alt": "Poster reading Licensed, then verified, beside four steps for social sellers", "cta": "Check My Shop" },
  { "slug": "meta-per-creative-audiences-2026", "date": "2026-11-12", "read": 5, "topics": ["ads"], "cat": "Meta Ads \xB7 Targeting", "title": "Meta Now Lets You Aim Each Ad at a Different Age and Gender, Inside One Ad Set. When to Use It", "text": "The rules, the limits and when it beats separate ad sets, with a planner.", "img": "/blog-cards/blog-meta-per-creative-audiences-2026-poster.webp", "alt": "Poster reading One ad set, different people, beside three ads matched to audiences", "cta": "Plan My Ad Set" },
  { "slug": "oman-cctv-facilities-law-2026", "date": "2026-11-12", "read": 5, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 New Law", "title": "Oman\u2019s New Law Requires Cameras and Alarms in Shops and Offices. What Businesses Should Plan For", "text": "Royal Decree 100/2026: systems, recordings, notices and fines up to RO 20,000, with a readiness check.", "img": "/blog-cards/blog-oman-cctv-facilities-law-2026-poster.webp", "alt": "Poster reading Cameras on, sign up, beside the four duties in the new law", "cta": "Check My Premises" },
  { "slug": "oman-visa-luxury-tourism-campaign-2026", "date": "2026-11-12", "read": 5, "topics": ["commerce"], "local": true, "cat": "Oman Tourism \xB7 Campaign", "title": "Oman Is Using Visa\u2019s Spending Data to Find High-Spending Tourists. How Hotels and Tour Operators Can Ride the Campaign", "text": "The Visa campaign, the Experience Oman app and the Oman Tourism Hub, with a premium readiness check.", "img": "/blog-cards/blog-oman-visa-luxury-tourism-campaign-2026-poster.webp", "alt": "Poster reading Find the travellers who spend, beside the parts of the Oman and Visa campaign", "cta": "Am I Premium-Ready?" },
  { "slug": "linkedin-digital-business-cards-2026", "date": "2026-11-12", "read": 4, "topics": ["social"], "cat": "LinkedIn \xB7 Networking", "title": "LinkedIn Now Makes a Digital Business Card From Your Profile. Fix Your Profile Before You Share It", "text": "Digital cards with a QR code, a creator dashboard and paid advice tests, with a profile check.", "img": "/blog-cards/blog-linkedin-digital-business-cards-2026-poster.webp", "alt": "Poster reading Your profile is your card, beside four profile items to fix", "cta": "Check My Profile" },
  { "slug": "google-pmax-household-income-exclusions-2026", "date": "2026-11-12", "read": 4, "topics": ["ads"], "local": true, "cat": "Google Ads \xB7 Performance Max", "title": "Performance Max Can Now Exclude Households by Income. What It Does, and Why It May Not Work in Oman Yet", "text": "Exclusions only, limited by country data. Who should use it, with a decision tool.", "img": "/blog-cards/blog-google-pmax-household-income-exclusions-2026-poster.webp", "alt": "Poster reading Tell it who not to reach, beside income bands", "cta": "Should I Use It?" },
  { "slug": "oman-discount-price-tag-rules-2026", "date": "2026-11-12", "read": 5, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 White Friday Rules", "title": "Before White Friday, Oman\u2019s Ministry Reminded Shops: Show the Old Price, the New Price and the Percentage", "text": "Licences, dates, no inflated \u201Cbefore\u201D prices and OMR 500 fines. With a price-tag checker.", "img": "/blog-cards/blog-oman-discount-price-tag-rules-2026-poster.webp", "alt": "Poster reading Old price, new price, percentage, beside a price tag showing all three", "cta": "Check My Tags" },
  { "slug": "whatsapp-business-usernames-2026", "date": "2026-11-12", "read": 5, "topics": ["social"], "cat": "WhatsApp \xB7 Usernames", "title": "WhatsApp Usernames Are Coming. Reserve Your Business Name Before Someone Else Does", "text": "Reservations, the country-by-country rollout and what changes for API users, with a readiness check.", "img": "/blog-cards/blog-whatsapp-business-usernames-2026-poster.webp", "alt": "Poster reading Your name, not your number, beside a WhatsApp chat header showing a business username", "cta": "Am I Ready?" },
  { "slug": "oman-pdpl-explicit-consent-marketing-2026", "date": "2026-11-12", "read": 6, "topics": ["data"], "local": true, "cat": "Oman \xB7 Data Protection", "title": "Oman Now Requires Explicit Consent Before You Send Marketing. Check Your Lists Before the November Rush", "text": "Royal Decree 68/2026, what explicit consent looks like and a check for your email, SMS and WhatsApp lists.", "img": "/blog-cards/blog-oman-pdpl-explicit-consent-marketing-2026-poster.webp", "alt": "Poster reading Ask first, beside a sign-up form with a marketing consent box being ticked", "cta": "Check My List" },
  { "slug": "snapchat-q3-2026-ads-subscriptions", "date": "2026-11-12", "read": 5, "topics": ["social"], "cat": "Snapchat \xB7 Earnings Decoded", "title": "Snapchat\u2019s Ad Revenue Grew Just 4%. Its Users Outside the West Grew 9%. What That Means for Gulf Brands", "text": "Subscriptions drove growth, Sponsored Snaps jumped and the audience moved east. With a budget planner.", "img": "/blog-cards/blog-snapchat-q3-2026-ads-subscriptions-poster.webp", "alt": "Poster reading Ads slowed, the Gulf didn\u2019t, beside user bars rising outside North America", "cta": "Plan My Snapchat" },
  { "slug": "meta-terms-paused-nov-2026", "date": "2026-11-12", "read": 4, "topics": ["ads"], "cat": "Meta Ads \xB7 Policy Watch", "title": "Meta Has Paused the New Terms Due on 20 November. What Stays the Same, and What to Keep Doing", "text": "Four sets of terms on hold, no new date and a five-minute audit for AI-assisted ads.", "img": "/blog-cards/blog-meta-terms-paused-nov-2026-poster.webp", "alt": "Poster reading Paused, not cancelled, beside a 20 November calendar page with a pause sign", "cta": "Audit My Ads" },
  { "slug": "oman-international-financial-centre-2027", "date": "2026-11-12", "read": 5, "topics": ["business"], "local": true, "cat": "Oman \xB7 Financial Centre", "title": "Oman\u2019s New Financial Centre Has Its Laws. Licences Are Expected in Early 2027. What Firms Should Prepare", "text": "The laws issued on 10 November, what comes next and a readiness check for financial and professional firms.", "img": "/blog-cards/blog-oman-international-financial-centre-2027-poster.webp", "alt": "Poster reading Laws done, licences next, beside a timeline to first licences in early 2027", "cta": "Check My Readiness" },
  { "slug": "google-ads-language-targeting-removed-oman", "date": "2026-11-09", "read": 5, "topics": ["ads", "search"], "local": true, "cat": "Google Ads \xB7 Search", "title": "Google Ads Has Removed Language Targeting From Search. How to Keep Arabic and English Campaigns Clean in Oman", "text": "The language setting is gone from Search. Why your ad copy now decides who sees it, with a mixed-language checker.", "img": "/blog-cards/blog-google-ads-language-targeting-removed-oman-poster.webp", "alt": "Poster reading Your words pick the language", "cta": "Check My Ads" },
  { "slug": "snapchat-chat-product-ads-2026", "date": "2026-11-09", "read": 5, "topics": ["ads", "social"], "local": true, "cat": "Snapchat \xB7 Commerce ads", "title": "Snapchat Now Puts Your Products Inside Chat. How Shops in Oman Can Get Ready Before White Friday", "text": "Catalogue ads now appear inside Snapchat Chat. What your shop needs before White Friday, with a readiness check.", "img": "/blog-cards/blog-snapchat-chat-product-ads-2026-poster.webp", "alt": "Poster reading Your products, in the chat", "cta": "Check My Shop" },
  { "slug": "google-display-demand-gen-migration-2026", "date": "2026-11-09", "read": 5, "topics": ["ads"], "local": true, "cat": "Google Ads \xB7 Display", "title": "Google Is Moving Display Campaigns Into Demand Gen. Why Advertisers in Oman Should Move Before Google Does", "text": "Standalone Display campaigns are folding into Demand Gen. What carries over and what breaks, with a planner.", "img": "/blog-cards/blog-google-display-demand-gen-migration-2026-poster.webp", "alt": "Poster reading Move before you are moved", "cta": "Plan My Migration" },
  { "slug": "oman-health-ads-misleading-claims-2026", "date": "2026-11-08", "read": 5, "topics": ["ads"], "local": true, "cat": "Oman \xB7 Advertising rules", "title": "Oman Warns Health Advertisers Against Misleading Claims. The Words Clinics Should Stop Using Online", "text": "Ten phrases the ministry named, approvals before advertising and a checker for your ad copy.", "img": "/blog-cards/blog-oman-health-ads-misleading-claims-2026-poster.webp", "alt": "Poster reading Promise only what you deliver", "cta": "Check My Ad Copy" },
  { "slug": "meta-on-device-conversions-nov-2026", "date": "2026-11-08", "read": 5, "topics": ["data"], "local": true, "cat": "Meta \xB7 Measurement", "title": "Meta Starts Counting Conversions on Customers\u2019 Phones on 12 November. What Advertisers in Oman Should Check This Week", "text": "A new pixel setting, on by default from 12 November. What it does and how to record a baseline.", "img": "/blog-cards/blog-meta-on-device-conversions-nov-2026-poster.webp", "alt": "Poster reading Count on the device", "cta": "Record My Baseline" },
  { "slug": "google-ads-customer-lists-unhashed-nov-2026", "date": "2026-11-08", "read": 5, "topics": ["ads"], "local": true, "cat": "Google Ads \xB7 Audiences", "title": "Google Ads Stops Requiring Hashed Customer Lists on 16 November. How Oman Businesses Should Prepare Their Data", "text": "Encrypted by default from 16 November. Why clean +968 phone numbers matter, with a formatter.", "img": "/blog-cards/blog-google-ads-customer-lists-unhashed-nov-2026-poster.webp", "alt": "Poster reading Cleaner lists, better matches", "cta": "Format My Numbers" },
  { "slug": "meta-blocks-tiktok-ads-2026", "date": "2026-11-04", "read": 5, "topics": ["ads"], "local": true, "cat": "Meta Ads \xB7 Policy Watch", "title": "Meta Stopped Running TikTok\u2019s Ads in Seven Countries. Your Campaigns Might Be Caught Too", "text": "The seven countries, ads that link to TikTok and the GCC angle, with a rejection-risk check.", "img": "/blog-cards/blog-meta-blocks-tiktok-ads-2026-poster.webp", "alt": "Poster reading Not on our apps, beside a feed where an ad linking to TikTok is blocked", "cta": "Check My Campaign" },
  { "slug": "oman-bnpl-rules-2026", "date": "2026-11-04", "read": 5, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 Payments", "title": "Oman Capped Buy Now, Pay Later at RO 1,500 and 12 Months. What Shops Need to Know Before White Friday", "text": "Licensed providers, fees shown up front and what instalments cost your shop, with a calculator.", "img": "/blog-cards/blog-oman-bnpl-rules-2026-poster.webp", "alt": "Poster reading Pay later, within limits, beside a price split into four instalments under a RO 1,500 cap", "cta": "Calculate My Fee" },
  { "slug": "google-ai-agents-sponsored-options-2026", "date": "2026-11-04", "read": 5, "topics": ["ads", "ai"], "cat": "Google Ads \xB7 AI Agents", "title": "Google Says Ads Are Coming to Its AI Agents. How to Be the Sponsored Option When an Agent Shops", "text": "Sponsored options beside agent recommendations: what is confirmed, what isn\u2019t and an agent readiness check.", "img": "/blog-cards/blog-google-ai-agents-sponsored-options-2026-poster.webp", "alt": "Poster reading The agent compares, you get listed, beside three offers with one sponsored", "cta": "Am I Agent-Ready?" },
  { "slug": "oman-hotels-omani-guests-2026", "date": "2026-11-04", "read": 6, "topics": ["data"], "local": true, "cat": "Oman \xB7 Hotel Data", "title": "Oman\u2019s Hotels Lost 11% of Revenue This Year. Omani Guests Are the One Group Still Growing", "text": "NCSI data to August: GCC guests down 19%, Omanis up 2.7%. A resident-first winter plan with a budget planner.", "img": "/blog-cards/blog-oman-hotels-omani-guests-2026-poster.webp", "alt": "Poster reading Book local, beside guest bars where Omani guests rise while GCC guests fall", "cta": "Plan My Winter" },
  { "slug": "tiktok-ad-network-smart-search-2026", "date": "2026-11-04", "read": 5, "topics": ["ads", "social"], "cat": "TikTok Ads \xB7 Beyond the App", "title": "TikTok Ads Now Run in 400,000 Other Apps, and Search Ads Pick Their Own Keywords", "text": "TikTok Ad Network opens in the US and Smart+ comes to search. What to switch on, with a test planner.", "img": "/blog-cards/blog-tiktok-ad-network-smart-search-2026-poster.webp", "alt": "Poster reading Beyond the For You feed, beside one ad spreading across a grid of apps", "cta": "Plan My Test" },
  { "slug": "oman-business-platform-fees-2026", "date": "2026-11-04", "read": 5, "topics": ["business"], "local": true, "cat": "Oman \xB7 Starting a Business", "title": "Starting a Company in Oman Now Costs Less Up Front. 35,907 New Registrations So Far This Year", "text": "Oman Business Platform fees now come in two steps. What changed, with a 90-day launch budget.", "img": "/blog-cards/blog-oman-business-platform-fees-2026-poster.webp", "alt": "Poster reading Pay a little now, the rest when it\u2019s done, beside a four-step launch timeline", "cta": "Plan My Launch" },
  { "slug": "reddit-google-ai-traffic-q3-2026", "date": "2026-11-03", "read": 6, "topics": ["search", "ai"], "cat": "AI Search \xB7 Traffic Warning", "title": "Reddit Just Said Google\u2019s AI Mode Is Cutting Its Traffic. If It Can Happen to Reddit, Check Your Own", "text": "Revenue up 53%, search referrals down a million a week. What it means for every site on Google, with an exposure check.", "img": "/blog-cards/blog-reddit-google-ai-traffic-q3-2026-poster.webp", "alt": "Poster reading The answer stayed on Google, beside an AI answer box and a shrinking stream of clicks", "cta": "Check My Exposure" },
  { "slug": "pinterest-q3-2026-ad-prices", "date": "2026-11-03", "read": 5, "topics": ["social"], "cat": "Pinterest \xB7 Earnings Decoded", "title": "Pinterest Ads Got 4% Cheaper Last Quarter. Here\u2019s Why, and Whether to Buy", "text": "Impressions up 17%, prices down 4% after cross-border sellers pulled back. Who should buy, with a reach calculator.", "img": "/blog-cards/blog-pinterest-q3-2026-ad-prices-poster.webp", "alt": "Poster reading More ads, lower prices, beside a Pinterest grid and a price tag down 4 percent", "cta": "Calculate My Reach" },
  { "slug": "chatgpt-ads-retargeting-2026", "date": "2026-11-03", "read": 5, "topics": ["ads", "ai"], "cat": "ChatGPT Ads \xB7 Retargeting", "title": "People Who See Your ChatGPT Ad Can Now Be Shown Your Ad on TV. How It Works and When to Use It", "text": "StackAdapt now retargets ChatGPT ad viewers on connected TV and display. What is known, what is not, and a sequence planner.", "img": "/blog-cards/blog-chatgpt-ads-retargeting-2026-poster.webp", "alt": "Poster reading Seen in the chat, shown again on TV, beside three steps from chat ad to TV to display", "cta": "Plan My Sequence" },
  { "slug": "oman-digital-economy-2026-2030", "date": "2026-11-03", "read": 6, "topics": ["business"], "local": true, "cat": "Oman \xB7 Digital Economy", "title": "Oman Wants Its Digital Economy to Add RO 1.5bn by 2030. What Phase Two Means for Your Business", "text": "RO 300m of investment, 3,000 jobs a year and a focus on e-commerce, payments, SMEs and AI. With a readiness check.", "img": "/blog-cards/blog-oman-digital-economy-2026-2030-poster.webp", "alt": "Poster reading RO 1.5bn by 2030, beside rising bars for e-commerce, payments, SMEs and AI", "cta": "Check My Readiness" },
  { "slug": "oman-tourism-e-services-itqan-2026", "date": "2026-11-03", "read": 5, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 Tourism Online", "title": "Oman\u2019s Tourism Licences Moved Online With 14 New E-services. What Tour Operators and Hotels Should Do Now", "text": "Itqan\u2019s 14 e-services and Visit Oman\u2019s 390+ trade partners. A booking-ready checklist for the winter peak.", "img": "/blog-cards/blog-oman-tourism-e-services-itqan-2026-poster.webp", "alt": "Poster reading 14 tourism e-services, beside a phone with four licence cards approved", "cta": "Get Booking-Ready" },
  { "slug": "singles-day-11-11-2026-oman", "date": "2026-11-03", "read": 5, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 November Sales", "title": "11.11 Falls on a Wednesday This Year. How Oman Shops Can Use It Without Wrecking White Friday", "text": "11.11, National Day and White Friday in one month, with a calculator for whether a discount still makes money.", "img": "/blog-cards/blog-singles-day-11-11-2026-oman-poster.webp", "alt": "Poster reading 11.11 is the rehearsal, beside a November calendar with 11, 20 and 27 highlighted", "cta": "Check My Discount" },
  { "slug": "google-ai-mode-ads-expansion-2026", "date": "2026-11-02", "read": 6, "topics": ["ads", "ai"], "cat": "Google Ads \xB7 AI Mode", "title": "Your Search Ads Can Now Appear Inside AI Answers in 10 More Countries. You Can\u2019t Opt Out", "text": "AI Mode ads in 10 more countries, multiturn ads in the US and queries three times longer. What changes and how to prepare.", "img": "/blog-cards/blog-google-ai-mode-ads-expansion-2026-poster.webp", "alt": "Poster reading The answer has a sponsor, beside an AI Mode answer with a sponsored card", "cta": "Check My Account" },
  { "slug": "tiktok-must-eat-restaurant-guide-2026", "date": "2026-11-02", "read": 6, "topics": ["social"], "cat": "TikTok \xB7 Local Discovery", "title": "TikTok Just Built a Restaurant Guide From 40 Million Posts. You Can\u2019t Pay to Be in It", "text": "Must Eat ranks places from posts, reviews and comments. How it works and a check for your restaurant.", "img": "/blog-cards/blog-tiktok-must-eat-restaurant-guide-2026-poster.webp", "alt": "Poster reading Earned, not bought, beside a ranked restaurant list built from food videos", "cta": "Check My Restaurant" },
  { "slug": "instagram-features-long-video-2026", "date": "2026-11-02", "read": 6, "topics": ["social"], "cat": "Instagram \xB7 Long-form Video", "title": "Instagram Is Testing 90-Minute Videos. Should Your Brand Post Long-form There or on YouTube?", "text": "Horizontal videos up to 90 minutes, discovered through short clips. Who it suits and where to post long videos.", "img": "/blog-cards/blog-instagram-features-long-video-2026-poster.webp", "alt": "Poster reading Turn the phone sideways, beside a vertical clip becoming a 90 minute horizontal video", "cta": "Pick My Platform" },
  { "slug": "youtube-partner-program-2027-shorts", "date": "2026-11-02", "read": 6, "topics": ["social"], "cat": "YouTube \xB7 Creators & Brands", "title": "YouTube Is Raising the Bar to Get Paid in 2027, and Burying Reposted Shorts Now", "text": "Higher thresholds from February, a 10 million views test for Shorts revenue and less reach for reposts.", "img": "/blog-cards/blog-youtube-partner-program-2027-shorts-poster.webp", "alt": "Poster reading The finish line moved, beside a monetisation bar whose target doubles", "cta": "Check My Channel" },
  { "slug": "oman-consumer-complaints-digital-2026", "date": "2026-11-02", "read": 6, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 Consumer Protection", "title": "Complaining About a Shop in Oman Is About to Take One Login. Is Your Business Ready?", "text": "The Consumer Passport, Hema and what usually starts a complaint, with a risk check for your shop.", "img": "/blog-cards/blog-oman-consumer-complaints-digital-2026-poster.webp", "alt": "Poster reading One login for every complaint, beside complaint cards merging into one account", "cta": "Check My Risk" },
  { "slug": "oman-retail-q4-2026-outlook", "date": "2026-11-02", "read": 6, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 Q4 Outlook", "title": "Oman\u2019s Shops Grew 5% While Hotels Shrank. Where the Money Is This Quarter", "text": "Retail up 5%, payments cheaper and four peaks in ten weeks. A Q4 plan with a budget planner.", "img": "/blog-cards/blog-oman-retail-q4-2026-outlook-poster.webp", "alt": "Poster reading Shops up 5 percent, four peaks in ten weeks, beside a timeline of shopping dates", "cta": "Plan My Q4" },
  { "slug": "oman-food-promotion-approval-2026", "date": "2026-10-31", "read": 6, "topics": ["social"], "local": true, "cat": "Oman \xB7 Food & Influencers", "title": "Promoting Food in Oman Now Needs Approval First. What Brands, Restaurants and Influencers Should Do", "text": "Prior approval for food promotions, summons over health claims, and a quick check for your next post.", "img": "/blog-cards/blog-oman-food-promotion-approval-2026-poster.webp", "alt": "Poster reading Approve the claim before you post the plate, beside a food post with a struck-out health claim and an approval stamp", "cta": "Check My Post" },
  { "slug": "oman-off-plan-property-marketing-rules-2026", "date": "2026-10-31", "read": 6, "topics": ["business"], "local": true, "cat": "Oman \xB7 Property Marketing", "title": "Selling Off-Plan in Oman: The 20% Test, the 3% Marketing Cap and the Permit Before the Billboard", "text": "When developers may start marketing off-plan, how much escrow can pay for it, and a launch calculator.", "img": "/blog-cards/blog-oman-off-plan-property-marketing-rules-2026-poster.webp", "alt": "Poster reading Build first, then sell, beside a rising tower with a 20 percent marker and a 3 percent cap", "cta": "Plan My Launch" },
  { "slug": "oman-maroof-verified-e-store-2026", "date": "2026-10-31", "read": 6, "topics": ["business"], "local": true, "cat": "Oman \xB7 Online Stores", "title": "About 19,000 Licensed Online Sellers in Oman. Around 400 Are Verified. Here\u2019s Why the Maroof Badge Matters", "text": "What Maroof Oman verification proves, how to get it, and a trust check for your online store.", "img": "/blog-cards/blog-oman-maroof-verified-e-store-2026-poster.webp", "alt": "Poster reading Verified beats followed, beside a shop profile with a verified store badge", "cta": "Check My Store" },
  { "slug": "amazon-ads-q3-2026-ads-agent", "date": "2026-10-31", "read": 6, "topics": ["ads"], "cat": "Amazon Ads \xB7 Earnings Decoded", "title": "Amazon\u2019s Ad Growth Halved This Quarter. Blame the Calendar, Then Meet Ads Agent", "text": "$19.6 billion, +11%, a Prime Day shift and an AI agent that runs the whole campaign. What it means for Q4.", "img": "/blog-cards/blog-amazon-ads-q3-2026-ads-agent-poster.webp", "alt": "Poster reading Prime Day moved, growth followed, beside quarterly ad revenue bars", "cta": "Am I Ready?" },
  { "slug": "meta-ads-super-burst-2026", "date": "2026-10-31", "read": 6, "topics": ["ads"], "cat": "Meta Ads \xB7 Brand Tools", "title": "Meta Will Now Sell You a Day: Ads Super Burst, First Impression Ads and a New Way to Count Video Views", "text": "Reserved windows, the first slot in Facebook Feed and weekly attention metrics. What is live and when a burst pays.", "img": "/blog-cards/blog-meta-ads-super-burst-2026-poster.webp", "alt": "Poster reading Own the day, beside a 24-hour dial with a reserved window and a category lock", "cta": "Burst or Auction?" },
  { "slug": "chatgpt-visual-ads-image-generation-2026", "date": "2026-10-31", "read": 6, "topics": ["ads", "ai"], "cat": "ChatGPT Ads \xB7 Visual Test", "title": "ChatGPT Will Show Ads While It Draws Your Picture. What Brands Should Know About Visual Ads", "text": "Image-led ads beside AI-generated pictures: who sees them, what is unknown, and which prompts signal intent.", "img": "/blog-cards/blog-chatgpt-visual-ads-image-generation-2026-poster.webp", "alt": "Poster reading While it draws, you appear, beside a chat generating an image with a sponsored image next to it", "cta": "Map My Prompts" },
  { "slug": "oman-marketing-sms-calls-rules-2026", "date": "2026-10-29", "read": 6, "topics": ["business"], "local": true, "cat": "Oman \xB7 Marketing Rules", "title": "Oman\u2019s New Rules for Marketing SMS and Calls: 8am to 9pm, \u201CAD\u201D Sender Names, Fines up to RO 30,000", "text": "What the TRA\u2019s August rules say about promotional calls and texts, what is still unclear, and a checker for your next message.", "img": "/blog-cards/blog-oman-marketing-sms-calls-rules-2026-poster.webp", "alt": "Poster reading After 9pm, it waits, beside a phone with a promotional text from an AD sender name", "cta": "Check My Message" },
  { "slug": "oman-free-transfers-qr-payments-2026", "date": "2026-10-29", "read": 6, "topics": ["commerce"], "local": true, "cat": "Oman \xB7 Payments & Checkout", "title": "Free Transfers and Cheaper QR: What Oman\u2019s Payment Changes Mean for Your Checkout", "text": "Free local transfers since 1 July, QR fees capped at 0.50% and OMR 2, digital payments up 150%. With a savings calculator.", "img": "/blog-cards/blog-oman-free-transfers-qr-payments-2026-poster.webp", "alt": "Poster reading Same sale, smaller fee, beside a checkout with a QR code and a fee meter at 0.50 percent", "cta": "Calculate My Savings" },
  { "slug": "oman-winter-tourism-2026-marketing", "date": "2026-10-29", "read": 7, "topics": ["business"], "local": true, "cat": "Oman \xB7 Winter Season 2026/27", "title": "Oman\u2019s Winter Season Starts Now: Who Is Flying In and How to Market to Them", "text": "Visitors flat, hotel guests down 13%, rates up. The UAE, India and Europe each book differently. With a season planner.", "img": "/blog-cards/blog-oman-winter-tourism-2026-marketing-poster.webp", "alt": "Poster reading Winter is here, who is flying in, beside flight paths into Muscat and Salalah", "cta": "Plan My Season" },
  { "slug": "google-search-q3-2026-ai-mode", "date": "2026-10-29", "read": 6, "topics": ["search", "ai"], "cat": "Google \xB7 Earnings Decoded", "title": "Google Searches Hit a Five-Year High. Search Revenue Barely Moved. AI Mode Is Why", "text": "Queries up, Search revenue flat quarter on quarter, and Google blames lower AI Mode monetisation. The numbers, the gap and a click planner.", "img": "/blog-cards/blog-google-search-q3-2026-ai-mode-poster.webp", "alt": "Poster reading More searches, same money, beside a chart where queries rise and revenue stays flat", "cta": "Plan My Clicks" },
  { "slug": "reddit-ads-max-lead-gen-2026", "date": "2026-10-29", "read": 6, "topics": ["ads", "social"], "cat": "Reddit Ads \xB7 B2B", "title": "Reddit Wants Your B2B Budget: Max Campaigns, In-Market Audiences and a HubSpot Hook", "text": "Max campaigns for lead gen, in-market audiences in beta, HubSpot in open beta and native forms gone. With a fit test.", "img": "/blog-cards/blog-reddit-ads-max-lead-gen-2026-poster.webp", "alt": "Poster reading The thread is the funnel, beside a Reddit-style thread with a promoted post between comments", "cta": "Test My Fit" },
  { "slug": "pinterest-visual-search-ads-2026", "date": "2026-10-29", "read": 6, "topics": ["ads", "social"], "cat": "Pinterest Ads \xB7 New Format", "title": "Pinterest Puts Ads Inside the Picture: Visual Search Ads Explained", "text": "Bid for the top of search results and the Pin close-up, with clicks to your site. The format, the new Performance+ tools and a Pin checker.", "img": "/blog-cards/blog-pinterest-visual-search-ads-2026-poster.webp", "alt": "Poster reading Where can I get that, beside a Pin close-up with hotspot dots and sponsored product cards", "cta": "Check My Pin" },
  { "slug": "meta-default-switches-oct-2026", "date": "2026-10-28", "read": 6, "topics": ["ads"], "cat": "Meta Ads \xB7 Defaults Watch", "title": "Two Switches Meta Flipped This Week, Inside Ads You Already Approved", "text": "Product browsing is on in your live ads and Threads is a default placement. What each does and where the opt-outs are, with an animated audit.", "img": "/blog-cards/blog-meta-default-switches-oct-2026-poster.webp", "alt": "Poster reading Nobody flipped it, you pay for it, beside an ad with two switches turning on by themselves", "cta": "Run the Switch Audit" },
  { "slug": "ai-content-labels-eu-2026", "date": "2026-10-28", "read": 6, "topics": ["ai"], "cat": "Compliance \xB7 AI Content", "title": "\u201CMade With AI\u201D Is Now a Legal Label: What the EU AI Act Asks of Marketers", "text": "Deepfakes need visible disclosure and AI public-interest text needs a label. The four duties, valid labels and a decision tool.", "img": "/blog-cards/blog-ai-content-labels-eu-2026-poster.webp", "alt": "Poster reading Say it was AI, beside an image being stamped with a visible AI-generated label", "cta": "Do I Need a Label?" },
  { "slug": "amazon-ai-shopping-ads-2026", "date": "2026-10-28", "read": 6, "topics": ["ads", "ai"], "cat": "Amazon Ads \xB7 AI Shopping", "title": "Amazon\u2019s AI Shopping Assistant Now Sells Ads: Inside Sponsored Prompts", "text": "Brand-linked follow-up questions inside Alexa for Shopping, billed per click. How they work, Amazon\u2019s claims and a prompt calculator.", "img": "/blog-cards/blog-amazon-ai-shopping-ads-2026-poster.webp", "alt": "Poster reading The AI asks the next question, a brand paid, beside a shopping chat with a sponsored prompt", "cta": "Test a Prompt Click" },
  { "slug": "whatsapp-status-ads-2026", "date": "2026-10-28", "read": 6, "topics": ["social"], "cat": "WhatsApp \xB7 New Placement", "title": "Ads Inside WhatsApp Status: The 24-Hour Placement Most Brands Haven\u2019t Tried", "text": "Full-screen, sound-off, one tap to skip. How the placement behaves, the creative rules and a safe-zone checker for 9:16 creative.", "img": "/blog-cards/blog-whatsapp-status-ads-2026-poster.webp", "alt": "Poster reading Between their friends\u2019 updates, your 24 hours, beside a phone showing a sponsored Status", "cta": "Check My Safe Zones" },
  { "slug": "youtube-custom-feeds-ask-youtube", "date": "2026-10-28", "read": 6, "topics": ["social"], "cat": "YouTube \xB7 Discovery Shift", "title": "YouTube Lets Viewers Type Their Own Feed. Will Your Videos Be in It?", "text": "Custom Feeds and Ask YouTube shopping change how videos get found. What is live, what is previewed, and a title tester.", "img": "/blog-cards/blog-youtube-custom-feeds-ask-youtube-poster.webp", "alt": "Poster reading Your homepage, typed by you, beside a YouTube-style prompt box and a grid of videos", "cta": "Test My Titles" },
  { "slug": "linkedin-ads-october-2026", "date": "2026-10-28", "read": 6, "topics": ["ads", "social"], "cat": "LinkedIn Ads \xB7 October Changes", "title": "LinkedIn Just Changed Four Things About Its Ads. Here\u2019s the October Rundown", "text": "Pre-roll before creators\u2019 videos, Reserved Ads for smaller audiences, 2\xD7 daily pacing and new metrics, with a format picker.", "img": "/blog-cards/blog-linkedin-ads-october-2026-poster.webp", "alt": "Poster reading Your ad, before their video, beside a video player with a pre-roll countdown and a daily budget bar", "cta": "Pick My Format" },
  { "slug": "meta-ads-q3-2026-prices", "date": "2026-10-27", "read": 5, "topics": ["ads"], "cat": "Meta Ads \xB7 Earnings Decoded", "title": "Meta Ads Cost 14% More Than a Year Ago: What Meta\u2019s Q3 2026 Numbers Mean for You", "text": "Ad prices up 14%, AI creative tools and creator ads booming. What it means for your budget, with a price calculator.", "img": "/blog-cards/blog-meta-ads-q3-2026-prices-poster.webp", "alt": "Poster reading Same budget, fewer eyeballs, with a price tag showing Meta ad prices up 14 percent", "cta": "Check My Costs" },
  { "slug": "ai-checkout-map-holiday-2026", "date": "2026-10-27", "read": 6, "topics": ["ai", "commerce"], "cat": "E-commerce \xB7 AI Shopping", "title": "Which AI Can Buy From Your Store? The AI Checkout Map for Holiday 2026", "text": "AI Mode, Copilot, Meta Muse and Perplexity check out in chat; ChatGPT doesn\u2019t. With a reach checker.", "img": "/blog-cards/blog-ai-checkout-map-holiday-2026-poster.webp", "alt": "Poster reading Which AI can buy from your store, listing five AI assistants and their checkout status", "cta": "Check My Reach" },
  { "slug": "meta-partnership-ads-2026", "date": "2026-10-27", "read": 6, "topics": ["ads", "social"], "cat": "Meta Ads \xB7 Creator Ads", "title": "Meta Partnership Ads: The $15 Billion Format Brands Can\u2019t Ignore", "text": "How creator-led ads work, Meta\u2019s reported results, a 6-step setup and a creator fee calculator.", "img": "/blog-cards/blog-meta-partnership-ads-2026-poster.webp", "alt": "Poster reading Let the creator say it, beside a partnership ad from a creator and a brand", "cta": "Run the Numbers" },
  { "slug": "holiday-2026-in-numbers", "date": "2026-10-25", "read": 5, "topics": ["data", "commerce"], "cat": "E-commerce \xB7 Holiday Data", "title": "Holiday 2026 in Numbers: $275 Billion, and AI Traffic Up 130%", "text": "The peak days, the fastest-growing channels and the AI shopper, with a planner for your own Cyber Week targets.", "img": "/blog-cards/blog-holiday-2026-in-numbers-poster.webp", "alt": "Poster reading US online holiday sales $275.1B with a bar chart of Cyber Week days and AI traffic up 130 percent", "cta": "Plan My Peak" },
  { "slug": "ai-overviews-brand-searches-2026", "date": "2026-10-25", "read": 5, "topics": ["search"], "cat": "SEO \xB7 Brand Search", "title": "Google Now Answers Your Brand Name Before Your Website Does", "text": "AI Overviews spread to most brand searches in September, citing mostly third-party pages. With a brand answer audit.", "img": "/blog-cards/blog-ai-overviews-brand-searches-2026-poster.webp", "alt": "Poster reading Who answers your brand name, beside a brand search with an AI Overview above the brand website", "cta": "Audit My Brand" },
  { "slug": "search-console-ai-report-2026", "date": "2026-10-25", "read": 5, "topics": ["search"], "cat": "SEO \xB7 Search Console", "title": "Search Console\u2019s AI Report: What It Shows, What It Hides, How to Use It", "text": "AI Overviews and AI Mode impressions, no clicks or queries, and \u201Cyes\u201D as a query. With an AI follow-up sorter.", "img": "/blog-cards/blog-search-console-ai-report-2026-poster.webp", "alt": "Poster reading Seen by AI, clicked by nobody, beside a Search Console AI impressions chart", "cta": "Sort My Queries" },
  { "slug": "track-ai-traffic-ga4-2026", "date": "2026-10-25", "read": 6, "topics": ["data"], "cat": "Analytics \xB7 How-to", "title": "Where Is Your AI Traffic Hiding? Track ChatGPT, Gemini and Perplexity in GA4", "text": "Where each AI source lands in GA4, Gemini\u2019s new UTM tags and a regex builder for an AI channel group.", "img": "/blog-cards/blog-track-ai-traffic-ga4-2026-poster.webp", "alt": "Poster reading Where is your AI traffic hiding, beside a GA4 channel report", "cta": "Build My Regex" },
  { "slug": "tiktok-ai-agent-ads-2026", "date": "2026-10-25", "read": 6, "topics": ["ads", "social"], "cat": "TikTok Ads \xB7 AI Agents", "title": "You Can Now Run TikTok Ads From Claude: Inside TikTok\u2019s AI Agent Push", "text": "The ads connector, Buy Direct and Agentic Leads: what is live, what is testing, with a permission planner.", "img": "/blog-cards/blog-tiktok-ai-agent-ads-2026-poster.webp", "alt": "Poster reading Your next media buyer is a chat window, beside a chat launching a TikTok campaign", "cta": "Plan My Rules" },
  { "slug": "google-ai-mode-personal-ads", "date": "2026-10-25", "read": 5, "topics": ["ads", "ai"], "cat": "Google Ads \xB7 AI Mode", "title": "Google Is Testing AI Mode Ads Shaped by What It Learns From Gmail", "text": "What Google\u2019s help page says can and can\u2019t be used, and what advertisers should do, with a quick quiz.", "img": "/blog-cards/blog-google-ai-mode-personal-ads-poster.webp", "alt": "Poster reading Your inbox now shapes your ads, beside a flow from a Gmail booking to a sponsored AI Mode hotel ad", "cta": "Take the Quiz" },
  { "slug": "meta-ai-ad-terms-2026", "date": "2026-10-24", "read": 7, "topics": ["ads"], "cat": "Meta Ads \xB7 Policy Update", "title": "Meta\u2019s Paused AI Ad Terms and How to Review Creative Edits", "text": "What Meta\u2019s paused draft said about AI ad edits, with a 20-minute review of your creative settings.", "img": "/blog-cards/blog-meta-terms-paused-nov-2026-poster.webp", "alt": "Paused advertising terms illustrated by a 20 November calendar page with a pause sign", "cta": "Check My Risk" },
  { "slug": "google-universal-cart-2026", "date": "2026-10-24", "read": 7, "topics": ["ads", "commerce"], "cat": "E-commerce \xB7 Google Shopping", "title": "Google\u2019s Universal Cart: One Cart for Every Store, Weeks Before Black Friday", "text": "One cart across Search, AI Mode and Gemini, with price-drop alerts and checkout on Google. How it works, with a feed readiness check.", "img": "/blog-cards/blog-google-universal-cart-2026-poster.webp", "alt": "Poster reading One cart, every store, is yours in it, beside a cart with products from three retailers", "cta": "Check My Feed" },
  { "slug": "google-helpful-content-2026-update", "date": "2026-10-24", "read": 7, "topics": ["search"], "cat": "SEO \xB7 Google Guidance", "title": "Google\u2019s 4 New Content Tests: Effort, Originality, Skill and Accuracy", "text": "Google rewrote its helpful content guidance and called fake authors deception. What changed for AI content, with a page scorecard.", "img": "/blog-cards/blog-google-helpful-content-2026-update-poster.webp", "alt": "Poster reading Google\u2019s new content test has 4 questions, with gauges for effort, originality, skill and accuracy", "cta": "Score My Page" },
  { "slug": "oman-national-day-2026-marketing", "date": "2026-10-23", "read": 6, "topics": ["commerce"], "local": true, "cat": "Seasonal \xB7 Campaign Guide", "title": "National Day 2026 Marketing in Oman: Ideas and the Rules on National Symbols", "text": "The 56th National Day, a holiday that runs into White Friday, and the new rules on the flag and emblem, with a creative check.", "img": "/blog-cards/blog-oman-national-day-2026-marketing-poster.webp", "alt": "Poster reading Celebrate People, Not Symbols beside the dates 20 November, 25 to 26 November and 27 November", "cta": "Check My Design" },
  { "slug": "whatsapp-pricing-oman-2026", "date": "2026-10-23", "read": 6, "topics": ["social", "commerce"], "local": true, "cat": "WhatsApp \xB7 Pricing Update", "title": "WhatsApp Replies Are No Longer Free: What October\u2019s Change Costs Oman Businesses", "text": "Oman\u2019s new WhatsApp rates, what is now charged since 1 October and six ways to cut the bill, with a cost calculator.", "img": "/blog-cards/blog-whatsapp-pricing-oman-2026-poster.webp", "alt": "Poster reading Replies Used to Be Free, Now They Cost beside a chat where business replies carry price tags", "cta": "Calculate My Cost" },
  { "slug": "instagram-originality-rule-2026", "date": "2026-10-23", "read": 6, "topics": ["social"], "cat": "Instagram \xB7 Algorithm Update", "title": "Instagram\u2019s Originality Rule: Why Reposting Brands Are Disappearing", "text": "Accounts that mostly repost lose recommendations. What counts as original and the new tools that help, with a feed audit.", "img": "/blog-cards/blog-instagram-originality-rule-2026-poster.webp", "alt": "Poster reading Original or Invisible beside an Instagram-style grid where reposted tiles are crossed out", "cta": "Audit My Feed" },
  { "slug": "dsa-ai-max-migration-oman", "date": "2026-10-17", "read": 7, "topics": ["ads"], "local": true, "cat": "Google Ads \xB7 Platform Update", "title": "DSA to AI Max: What Oman Advertisers Should Check Before 2027", "text": "Google moved the DSA transition to February 2027. A practical account audit for Oman advertisers before changing targeting, landing pages or budgets.", "img": "/blog-cards/blog-dsa-ai-max-migration-oman-cover-v3.webp", "alt": "DSA to AI Max: What Oman Advertisers Should Check Before 2027", "cta": "Read the guide" },
  { "slug": "meta-business-agent-oman", "date": "2026-10-17", "read": 7, "topics": ["ai"], "local": true, "cat": "AI \xB7 Customer Experience", "title": "Meta Business Agent: Is Your Oman Business Ready for AI Replies?", "text": "What Meta announced in 2026, what still needs checking in your account, and how to prepare useful AI replies without losing the human handover.", "img": "/blog-cards/blog-meta-business-agent-oman-cover-v3.webp", "alt": "Meta Business Agent: Is Your Oman Business Ready for AI Replies?", "cta": "Read the guide" },
  { "slug": "white-friday-2026-oman-profit-plan", "date": "2026-10-17", "read": 8, "topics": ["commerce"], "local": true, "cat": "E-commerce \xB7 Seasonal Planning", "title": "White Friday 2026 in Oman: Plan the Profit Before the Discount", "text": "A practical November sale plan for Oman shops: contribution margin, offer selection, campaign preparation and the numbers to review after the sale.", "img": "/blog-cards/blog-white-friday-2026-oman-profit-plan-cover-v3.webp", "alt": "White Friday 2026 in Oman: Plan the Profit Before the Discount", "cta": "Read the guide" },
  { "slug": "chatgpt-ads-oman", "date": "2026-10-17", "read": 12, "topics": ["ai"], "local": true, "cat": "AI \xB7 New Ad Channel", "title": "ChatGPT Ads Are Open in Oman: Should Your Business Test Them?", "text": "How the ads work, a 7-step setup tutorial with illustrated screens and a full worked example for a Muscat shop.", "img": "/blog-cards/blog-chatgpt-ads-oman-poster.webp", "alt": "Poster reading ChatGPT Ads Are Open in Oman beside a chat answer with a sponsored card underneath", "cta": "Follow the Tutorial" },
  { "slug": "google-ads-channel-controls-oman", "date": "2026-10-17", "read": 6, "topics": ["ads"], "local": true, "cat": "Google Ads \xB7 Platform Update", "title": "Google\u2019s New Channel Controls: Stop Paying for Clicks You Didn\u2019t Choose", "text": "Rank channels and cap Search partners and Display spend. Set it before February 2027, with a budget simulator.", "img": "/blog-cards/blog-google-ads-channel-controls-oman-poster.webp", "alt": "Poster reading Your Budget, Your Channels beside a budget bar split into High priority Search and capped Low priority channels", "cta": "Simulate My Budget" },
  { "slug": "meta-ai-defaults-audit-oman", "date": "2026-10-17", "read": 6, "topics": ["ads"], "local": true, "cat": "Meta Ads \xB7 Platform Update", "title": "Meta\u2019s AI Is Editing Your Ads: The October 2026 Settings Audit", "text": "Static-to-video, product browsing switched on in running ads and an AI assistant in testing, with a ten-minute audit.", "img": "/blog-cards/blog-meta-ai-defaults-audit-oman-poster.webp", "alt": "Poster reading Meta\u2019s AI Is Editing Your Ads beside a list of settings toggles, some switched on by default", "cta": "Run the Audit" },
  { "slug": "oman-promotion-rules-2026", "date": "2026-10-15", "read": 8, "topics": ["commerce"], "local": true, "cat": "Promotions \xB7 Rules & Compliance", "title": "Running a Sale in Oman: The 2026 Promotion Rules", "text": "Notify the CPA, up to 30% off, 3 days in a row, honest prices and creator licences, with a promotion checker.", "img": "/blog-cards/blog-oman-promotion-rules-2026-poster.webp", "alt": "Poster reading Running a Sale in Oman beside three rule tiles: up to 30% off, up to 3 days in a row and up to 3 times a month", "cta": "Check My Promotion" },
  { "slug": "marketing-budget-oman-2026", "date": "2026-10-15", "read": 8, "topics": ["business"], "local": true, "cat": "Budgeting \xB7 Annual Guide", "title": "How Much Should You Spend on Marketing in Oman?", "text": "Benchmarks, a sensible split and a month-by-month spread for Oman\u2019s uneven year, with a budget calculator.", "img": "/blog-cards/blog-marketing-budget-oman-2026-poster.webp", "alt": "Poster reading How Much Should You Spend on Marketing beside a bar showing 7.8% of revenue split into ads, content, people and tools", "cta": "Build My Budget" },
  { "slug": "snapchat-marketing-oman", "date": "2026-10-15", "read": 8, "topics": ["social"], "local": true, "cat": "Social \xB7 Platform Playbook", "title": "Snapchat Marketing in Oman: The 2026 Playbook", "text": "About half of Oman\u2019s adults are reachable on Snapchat. Formats, creative and a first campaign, with a fit scorer.", "img": "/blog-cards/blog-snapchat-marketing-oman-poster.webp", "alt": "Poster reading Snapchat Marketing in Oman with 2.35 million ad reach and 51% of adults, beside a phone showing a full-screen ad", "cta": "Score My Fit" },
  { "slug": "gcc-digital-marketing-comparison", "date": "2026-10-07", "read": 8, "topics": ["business"], "local": true, "cat": "GCC \xB7 Comparison", "title": "GCC Digital Marketing Compared: Oman, UAE, Saudi, Qatar, Bahrain, Kuwait", "text": "Platforms, languages, weekends, data laws and peak seasons across the six GCC countries.", "img": "/blog-cards/blog-gcc-digital-marketing-playbook.webp", "alt": "", "cta": "Compare the markets" },
  { "slug": "hire-digital-marketer-oman", "date": "2026-10-06", "read": 10, "topics": ["business"], "local": true, "cat": "Hiring \xB7 Digital Marketing", "title": "How to Hire a Digital Marketer in Oman: 12 Questions That Reveal the Truth", "text": "The interview questions, red flags and trial approach that separate real marketers from good salespeople.", "img": "/blog-cards/blog-hire-digital-marketer-oman-poster.webp", "alt": "How to Hire a Digital Marketer in Oman: 12 Questions That Reveal the Truth", "cta": "Play Green or Red Flag" },
  { "slug": "seo-first-90-days-oman", "date": "2026-10-06", "read": 10, "topics": ["search"], "local": true, "cat": "SEO \xB7 Oman", "title": "SEO in Oman: What Should Happen in the First 90 Days", "text": "A phase-by-phase roadmap with the work, deliverables and signs of progress to expect.", "img": "/blog-cards/blog-seo-first-90-days-oman-poster.webp", "alt": "SEO in Oman: What Should Happen in the First 90 Days", "cta": "Open the Roadmap" },
  { "slug": "social-media-manager-oman", "date": "2026-10-06", "read": 9, "topics": ["social"], "local": true, "cat": "Social Media \xB7 Management", "title": "What a Social Media Manager in Oman Actually Does in a Month", "text": "A day-by-day month calendar, where the time goes and what to agree in writing.", "img": "/blog-cards/blog-social-media-manager-oman-poster.webp", "alt": "What a Social Media Manager in Oman Actually Does in a Month", "cta": "Open the Month" },
  { "slug": "freelancer-vs-agency-oman", "date": "2026-10-06", "read": 9, "topics": ["business"], "local": true, "cat": "Hiring \xB7 Freelance vs Agency", "title": "Freelancer vs Agency in Oman: Which Should You Hire?", "text": "Compare cost, skills and flexibility, then answer five questions to find your fit.", "img": "/blog-cards/blog-freelancer-vs-agency-oman-poster.webp", "alt": "Freelancer vs Agency in Oman: Which Should You Hire?", "cta": "Find My Fit" },
  { "slug": "freelance-digital-marketing-career-oman", "date": "2026-10-06", "read": 10, "topics": ["business"], "local": true, "cat": "Careers \xB7 Freelancing", "title": "Freelancing in Oman: How to Work as a Freelance Digital Marketer", "text": "Legal routes to check, the skills clients pay for, first clients and pricing.", "img": "/blog-cards/blog-freelance-digital-marketing-career-oman-poster.webp", "alt": "Freelancing in Oman: How to Work as a Freelance Digital Marketer", "cta": "Explore the Skills Map" },
  { "slug": "digital-marketing-audit-oman", "date": "2026-10-06", "read": 10, "topics": ["business"], "local": true, "cat": "Strategy \xB7 Audit", "title": "Digital Marketing Audit for Oman Businesses: What an Expert Checks", "text": "Six areas, what good looks like, and the most common leaks.", "img": "/blog-cards/blog-digital-marketing-audit-oman-poster.webp", "alt": "Digital Marketing Audit for Oman Businesses: What an Expert Checks", "cta": "Open the Audit" },
  { "slug": "brand-positioning-oman", "date": "2026-10-06", "read": 9, "topics": ["business"], "local": true, "cat": "Brand \xB7 Positioning", "title": "Why Should Anyone Choose You? Brand Positioning for Oman Businesses", "text": "Escape \u201Cquality and best prices\u201D sameness, with a positioning formula and six angles.", "img": "/blog-cards/blog-brand-positioning-oman-poster.webp", "alt": "Why Should Anyone Choose You? Brand Positioning for Oman Businesses", "cta": "Take the Sameness Test" },
  { "slug": "landing-page-mistakes-oman", "date": "2026-10-06", "read": 9, "topics": ["search", "data"], "local": true, "cat": "Websites \xB7 Conversion", "title": "Spot the Problems: Why Your Landing Page Isn\u2019t Converting", "text": "Six common mistakes hidden in one mobile page. Find them, then see the fix.", "img": "/blog-cards/blog-landing-page-mistakes-oman-poster.webp", "alt": "Spot the Problems: Why Your Landing Page Isn\u2019t Converting", "cta": "Play Spot the Problems" },
  { "slug": "social-media-complaint-response-oman", "date": "2026-10-06", "read": 8, "topics": ["social"], "local": true, "cat": "Social Media \xB7 Reputation", "title": "An Angry Comment Just Landed: How to Reply on Social Media in Oman", "text": "Choose your replies in a simulator and learn the four-part response.", "img": "/blog-cards/blog-social-media-complaint-response-oman-poster.webp", "alt": "An Angry Comment Just Landed: How to Reply on Social Media in Oman", "cta": "Try the Simulator" },
  { "slug": "retargeting-ads-oman", "date": "2026-10-02", "read": 9, "topics": ["ads"], "local": true, "cat": "Paid Media \xB7 Retargeting", "title": "Retargeting in Oman: The Follow-Up That Wins the Sale", "text": "Audiences by temperature and a day-by-day ad sequence, with an explorer showing every ad.", "img": "/blog-cards/blog-retargeting-ads-oman-poster.webp", "alt": "Poster reading They visited. They left. Now what? beside a timeline of follow-up ads", "cta": "Explore the Sequence" },
  { "slug": "marketing-brief-template-oman", "date": "2026-10-02", "read": 8, "topics": ["business"], "local": true, "cat": "Strategy \xB7 Briefing", "title": "The One-Page Marketing Brief: Write It Once, Get Better Work", "text": "A real brief annotated line by line, a weak vs strong comparison and a blank template to copy.", "img": "/blog-cards/blog-marketing-brief-template-oman-poster.webp", "alt": "Poster reading One page. Clear brief. Better work. beside a marked-up brief", "cta": "Read the Brief" },
  { "slug": "customer-retention-oman", "date": "2026-10-02", "read": 8, "topics": ["commerce"], "local": true, "cat": "Retention \xB7 Customer Experience", "title": "The Second Sale: Turning First-Time Buyers Into Regulars", "text": "A 120-day follow-up rhythm for caf\xE9s, clinics and online shops, shown as real messages.", "img": "/blog-cards/blog-customer-retention-oman-poster.webp", "alt": "Poster reading The second sale is the easy one beside a WhatsApp chat", "cta": "Play the Messages" },
  { "slug": "oman-digital-fact-file-2026", "date": "2026-09-27", "read": 8, "topics": ["data"], "local": true, "cat": "Data \xB7 Annual Fact File", "title": "Oman in Numbers 2026: The Digital Fact File for Marketers", "text": "Population, governorates, internet use and what ad platforms really count. Every figure sourced, with an audience sizer.", "img": "/blog-cards/blog-oman-digital-fact-file-2026-poster.webp", "alt": "Poster reading Oman in Numbers 2026 with four statistics: 5.43 million residents, 56.6% Omani, 95.3% online and 6.93 million mobile connections", "cta": "Open the Fact File" },
  { "slug": "oman-marketing-calendar-2027", "date": "2026-09-27", "read": 9, "topics": ["business"], "local": true, "cat": "Planning \xB7 Annual Calendar", "title": "The Oman Marketing Year 2027: A 12-Month Demand Calendar", "text": "Ramadan, both Eids, Khareef, back to school and National Day, month by month, with a sector demand planner.", "img": "/blog-cards/blog-oman-marketing-calendar-2027-poster.webp", "alt": "Poster reading The Oman Marketing Year 2027 beside a twelve-month grid highlighting Ramadan, Eid, Khareef and National Day", "cta": "Plan My 2027" },
  { "slug": "oman-expat-audience-marketing", "date": "2026-09-27", "read": 7, "topics": ["business"], "local": true, "cat": "Audiences \xB7 Annual Guide", "title": "Marketing to Oman\u2019s Expats: 2.36 Million Residents, Many Languages", "text": "The largest communities, which languages to advertise in, the 2027 community calendar and a language planner.", "img": "/blog-cards/blog-oman-expat-audience-marketing-poster.webp", "alt": "Poster reading One Country, Many Audiences beside greetings in Arabic, English, Bengali, Malayalam, Hindi, Urdu and Tagalog", "cta": "Plan My Languages" },
  { "slug": "pricing-psychology-oman", "date": "2026-09-26", "read": 9, "topics": ["commerce"], "local": true, "cat": "Pricing \xB7 Consumer Psychology", "title": "Why 9.900 Beats 10: Pricing Psychology for Oman Brands", "text": "Charm endings, round prices, anchors, decoys and daily framing, adapted for rials and baisa. Try your own price in the framing lab.", "img": "/blog-cards/blog-pricing-psychology-oman-poster.webp", "alt": "Poster reading Why 9.900 Beats 10 beside two price tags, OMR 10.000 crossed out and OMR 9.900", "cta": "Open the Price Lab" },
  { "slug": "ai-shopping-agents-oman", "date": "2026-09-26", "read": 9, "topics": ["ai", "commerce"], "local": true, "cat": "AI \xB7 E-commerce", "title": "When AI Does the Shopping: Is Your Store Ready?", "text": "AI assistants now research, compare and even buy for customers. See what agents read on your store and score your readiness.", "img": "/blog-cards/blog-ai-shopping-agents-oman-poster.webp", "alt": "Poster reading Your Next Customer Is an AI Agent beside a chat where an assistant compares three stores", "cta": "Score My Store" },
  { "slug": "referral-marketing-oman", "date": "2026-09-26", "read": 8, "topics": ["business"], "local": true, "cat": "Growth \xB7 Word of Mouth", "title": "Word of Mouth Is a System, Not Luck", "text": "Why referred customers are worth more, what makes people recommend you, which rewards suit Oman and how much you can afford.", "img": "/blog-cards/blog-referral-marketing-oman-poster.webp", "alt": "Poster reading Word of Mouth Is a System beside a family group chat recommending a business", "cta": "Size My Referral Reward" },
  { "slug": "codex-vs-claude-code-2026", "date": "2026-09-25", "read": 16, "topics": ["ai"], "cat": "AI Tools \xB7 Deep Dive", "title": "Codex vs Claude Code: The Honest 2026 Field Report", "text": "Fable, Opus and GPT-5 models, how limits and credits really work, copy-ready prompts, hidden tips and a two-minute tool picker.", "img": "/blog-cards/blog-codex-vs-claude-code-2026-poster.webp", "alt": "Poster reading Codex vs Claude Code beside two terminal windows", "cta": "Read the Field Report" },
  { "slug": "ai-jobs-oman-2026", "date": "2026-09-25", "read": 12, "topics": ["ai"], "local": true, "cat": "AI \xB7 Future of Work", "title": "Will AI Take Your Job? What It Actually Replaces in 2026", "text": "How AI works, how fast it is growing and which tasks it takes. Map your own week onto three shelves and see where you still win.", "img": "/blog-cards/blog-ai-jobs-oman-2026-poster.webp", "alt": "Poster reading AI Takes Tasks, Not Jobs beside a job card split into coloured task tiles", "cta": "Map Your Week" },
  { "slug": "branded-search-demand-oman", "date": "2026-09-25", "read": 9, "topics": ["search"], "local": true, "cat": "Brand \xB7 Search Strategy", "title": "Do People Search for Your Name?", "text": "Branded search is the most honest growth metric in the AI era. Find it, read your brand ratio and learn what makes it grow.", "img": "/blog-cards/blog-branded-search-demand-oman-poster.webp", "alt": "Poster reading Do People Search Your Name? above a search bar", "cta": "Check Your Brand Ratio" },
  { "slug": "q4-marketing-calendar-oman", "date": "2026-09-24", "read": 6, "topics": ["commerce"], "local": true, "cat": "Seasonal Strategy \xB7 Planning", "title": "Oman\u2019s Q4 Is Four Seasons, Not One: The 2026 Calendar", "text": "National Day and White Friday land a week apart. Give each moment its own job, budget and runway, with a live countdown planner.", "img": "/blog-cards/blog-q4-marketing-calendar-oman-poster.webp", "alt": "Poster reading Q4 Is Four Seasons beside date tiles for 11.11, National Day, White Friday and year-end", "cta": "Open the Q4 Planner" },
  { "slug": "price-in-dm-oman", "date": "2026-09-24", "read": 8, "topics": ["social", "data"], "local": true, "cat": "Social Media \xB7 Conversion", "title": "\u201CPrice in DM\u201D Is Costing You Customers", "text": "Hidden prices filter out buyers who won\u2019t ask. Count the staff time, see Oman\u2019s price-display rules and try better ways to show price.", "img": "/blog-cards/blog-price-in-dm-oman-poster.webp", "alt": "Poster reading Price in DM? beside a chat where the customer leaves after asking the price", "cta": "Count the Hidden Cost" },
  { "slug": "website-speed-core-web-vitals-oman", "date": "2026-09-24", "read": 7, "topics": ["search", "data"], "local": true, "cat": "Technical SEO \xB7 Conversion", "title": "Your Website Is Losing Customers Before It Loads", "text": "Core Web Vitals in plain language, with a checker that rates your scores and tells you which fix to make first.", "img": "/blog-cards/blog-website-speed-core-web-vitals-oman-poster.webp", "alt": "Poster reading Slow Pages Lose Sales beside score cards for LCP, INP and CLS", "cta": "Check Your Vitals" },
  { "slug": "influencer-marketing-oman", "date": "2026-09-23", "read": 9, "topics": ["social"], "local": true, "cat": "Social Media \xB7 Creator Marketing", "title": "Buy Outcomes, Not Followers: Influencer Marketing in Oman", "text": "Compare creators by cost per 1,000 Oman views, check the promotion licence and brief for a result, with a side-by-side OMR calculator.", "img": "/blog-cards/blog-influencer-marketing-oman-poster.webp", "alt": "Poster reading Buy Outcomes, Not Followers beside two phone screens comparing 600K followers with 10,200 views in Oman", "cta": "Compare Two Creators" },
  { "slug": "ads-incrementality-test-oman", "date": "2026-09-23", "read": 11, "topics": ["ads", "data"], "local": true, "cat": "Analytics \xB7 Paid Media", "title": "Would They Have Bought Anyway? The Holdout Test for Your Ads", "text": "Your ads report 380 sales. A simple holdout test shows how many the campaign actually caused, with a lift visual and an OMR calculator.", "img": "/blog-cards/blog-ads-incrementality-test-oman-poster.webp", "alt": "Poster reading Would They Have Bought Anyway? beside dot grids comparing a holdout group with a group that saw the ads", "cta": "Run the Holdout Test" },
  { "slug": "marketing-account-ownership-oman", "date": "2026-09-23", "read": 22, "topics": ["business"], "local": true, "cat": "Business Growth \xB7 Digital Assets", "title": "Who Owns Your Marketing? The 30-Minute Ownership Audit", "text": "Domain, ad accounts, analytics, Maps and Instagram: find out who really holds the master key before an agency change forces the question.", "img": "/blog-cards/blog-marketing-account-ownership-oman-poster.webp", "alt": "Poster reading Who Owns Your Marketing? beside a board of master keys with one key missing", "cta": "Run the Ownership Audit" },
  { "slug": "discount-profit-test-oman", "date": "2026-09-06", "read": 6, "topics": ["commerce"], "local": true, "cat": "Retail Growth \xB7 Profitability", "title": "Sold Out, Still Losing Money: The Discount Profit Test", "text": "See how a 20% discount can remove half the contribution\u2014and test your own promotion with the interactive OMR calculator.", "img": "/blog-cards/blog-discount-profit-test-oman-poster.webp", "alt": "Poster reading Sold Out Still Losing Money beside a torn 50 percent sale sticker", "cta": "Run the Profit Test" },
  { "slug": "ads-leads-not-converting-oman", "date": "2026-09-06", "read": 11, "topics": ["ads"], "local": true, "cat": "Google Ads \xB7 Lead Quality", "title": "Your Ads Bring Leads. Why Is Nobody Buying?", "text": "A busy inbox, three customers and an OMR 600 ad bill. Find the leak with a visual funnel, a qualification scorecard and an interactive calculator.", "img": "/blog-cards/blog-leads-not-converting-oman-poster.webp", "alt": "Poster reading Leads Are Cheap Customers Aren't with a lead funnel graphic", "cta": "Follow the Investigation" },
  { "slug": "ramadan-2027-marketing-oman", "date": "2026-09-03", "read": 10, "topics": ["commerce"], "local": true, "cat": "Seasonal Strategy", "title": "Ramadan 2027 Marketing Calendar for Oman: A 120-Day Campaign Runway", "text": "Plan the role, offer, production, channel jobs, operational capacity and measurement before seasonal attention becomes expensive.", "img": "/blog-cards/blog-ramadan-2027-marketing-oman-poster.webp", "alt": "Poster reading Ramadan 2027: The 120-Day Runway", "cta": "Open the Calendar" },
  { "slug": "arabic-english-seo-oman", "date": "2026-09-03", "read": 10, "topics": ["search"], "local": true, "cat": "SEO Field Guide", "title": "Arabic & English SEO in Oman: Build Two Intent Systems, Not One Translation", "text": "Research real bilingual demand, design the right page architecture and measure each audience by the decisions they make.", "img": "/blog-cards/blog-arabic-english-seo-oman-poster.webp", "alt": "Poster reading Don't Just Translate Search Intent", "cta": "Read the Field Guide" },
  { "slug": "google-reviews-oman", "date": "2026-09-03", "read": 9, "topics": ["search"], "local": true, "cat": "Local Growth System", "title": "Google Reviews in Oman: Build an Ethical Reputation-to-Revenue System", "text": "Earn genuine feedback, ask at the right moment, respond responsibly and turn recurring review themes into better service.", "img": "/blog-cards/blog-google-reviews-oman-poster.webp", "alt": "Poster reading Reviews Are Operations", "cta": "Build the System" },
  { "slug": "oman-buyer-journey-maps-instagram-whatsapp", "date": "2026-08-30", "read": 8, "topics": ["search", "social"], "local": true, "cat": "Oman Field Guide", "title": "The Oman Buyer Journey: From Google Maps to Instagram to WhatsApp", "text": "Follow one customer across discovery, proof, website and conversation\u2014with diagrams, notes, scripts and a 20-minute audit.", "img": "/blog-cards/blog-oman-buyer-journey-poster-v2.webp", "alt": "Poster reading The Clicks Between the Sale for the Oman buyer journey guide", "cta": "Open the Field Guide" },
  { "slug": "lead-response-system-oman", "date": "2026-08-30", "read": 9, "topics": ["commerce"], "local": true, "cat": "Sales Operations", "title": "The Lead Response System: Turn Oman Enquiries Into Clear Next Steps", "text": "Use practical scripts, triage rules, handoff notes, follow-up ideas and a lead scoreboard to make every reply more useful.", "img": "/blog-cards/blog-lead-response-system-poster-v2.webp", "alt": "Poster reading Your Leads Aren't Cold, Your Reply Is for the lead response system", "cta": "Use the Playbook" },
  { "slug": "start-business-oman-2026-guide", "date": "2026-07-25", "read": 22, "topics": ["business"], "local": true, "pinned": true, "cat": "Main Guide \xB7 Oman Business", "title": "The Founder\u2019s Road: How to Start a Business in Oman in 2026", "text": "Eight chapters from first idea to first 100 customers and year one, with three founders to follow along the way.", "img": "/blog-cards/blog-start-business-oman-2026.webp", "alt": "Entrepreneur planning how to start a business in Oman", "cta": "Read the Main Guide" },
  { "slug": "future-business-ideas-oman-2026", "date": "2026-07-25", "read": 22, "topics": ["business"], "local": true, "cat": "Future of Business", "title": "Future Business Ideas in Oman: Opportunities for 2026\u20132040", "text": "Explore realistic opportunities in logistics, tourism, energy, food, circular economy, ICT and the supporting services around them.", "img": "/blog-cards/blog-future-business-ideas-oman-2026-poster.webp", "alt": "Poster reading Oman 2040: Where the next businesses will grow", "cta": "Read More" },
  { "slug": "oman-business-launch-checklist", "date": "2026-07-25", "read": 22, "topics": ["business"], "local": true, "cat": "Startup Operations", "title": "Oman Business Launch Checklist: What to Do in Your First 90 Days", "text": "Move from registration to a controlled operation with clear compliance, finance, sales, marketing and customer-retention priorities.", "img": "/blog-cards/blog-oman-business-launch-checklist-poster.webp", "alt": "Poster reading Your first 90 days: An Oman business launch checklist", "cta": "Read More" },
  { "slug": "oman-e-invoicing-2026-guide", "date": "2026-07-25", "read": 7, "topics": ["business"], "local": true, "cat": "Oman Business", "title": "Oman E-Invoicing 2026: Fawtara Timeline and Business Readiness Guide", "text": "Understand the official rollout phases, five-corner model, system preparation and the checks every Oman business should complete.", "img": "/blog-cards/blog-oman-e-invoicing-2026-poster.webp", "alt": "Poster reading Fawtara is coming: Is your business ready?", "cta": "Read More" },
  { "slug": "oman-data-privacy-marketing-guide", "date": "2026-07-25", "read": 7, "topics": ["data"], "local": true, "cat": "Privacy & Marketing", "title": "Oman Data Privacy for Marketing: Consent, CRM, Email and WhatsApp Guide", "text": "A practical explanation of written consent, opt-outs, privacy notices, CRM records, forms, pixels, email and WhatsApp marketing.", "img": "/blog-cards/blog-oman-data-privacy-marketing-poster.webp", "alt": "Oman data privacy for marketing poster", "cta": "Read More" },
  { "slug": "whatsapp-commerce-oman-2026", "date": "2026-07-25", "read": 7, "topics": ["social"], "local": true, "cat": "Conversational Commerce", "title": "WhatsApp Commerce in Oman 2026: From Chat Enquiries to Measurable Sales", "text": "Design a useful WhatsApp buying journey with catalogues, AI guardrails, human handoff, consent and revenue measurement.", "img": "/blog-cards/blog-whatsapp-commerce-oman-2026-poster.webp", "alt": "WhatsApp Commerce in Oman 2026 poster", "cta": "Read More" },
  { "slug": "fifa-world-cup-2026-fixtures-marketing", "date": "2026-07-09", "read": 9, "topics": ["business"], "local": true, "cat": "Sports Marketing", "title": "FIFA World Cup 2026 Fixtures Guide for GCC Brands: How to Turn Live Match Attention into Useful Content", "text": "A current fixture guide for GCC brands with live tournament context, fan search behavior, and practical content ideas.", "img": "/blog-cards/blog-fifa-world-cup-2026-fixtures-marketing-v3.webp", "alt": "FIFA World Cup 2026 live fixtures guide thumbnail with GCC brand ideas", "cta": "Read More" },
  { "slug": "var-referee-rules-explained", "date": "2026-07-09", "read": 9, "topics": ["business"], "cat": "Football Rules", "title": "How VAR Really Works in Football: Why the Referee Makes the Final Decision and What Brands Can Learn from Controversy", "text": "A clear VAR explainer with a trust-first marketing lesson for brands dealing with public controversy.", "img": "/blog-cards/blog-var-referee-rules-explained-v3.webp", "alt": "VAR referee decision explainer thumbnail", "cta": "Read More" },
  { "slug": "fifa-world-cup-2026-marketing-gcc", "date": "2026-07-09", "read": 22, "topics": ["business"], "local": true, "cat": "Trend Marketing", "title": "FIFA World Cup 2026 Marketing Playbook for GCC Brands: How to Ride the Trend Without Wasting Budget", "text": "A practical guide to using World Cup attention with fan-first content, local timing, and measurable offers.", "img": "/blog-cards/blog-fifa-world-cup-2026-marketing-gcc.webp", "alt": "FIFA World Cup 2026 marketing playbook thumbnail", "cta": "Read More" },
  { "slug": "ai-search-visibility-2026", "date": "2026-07-09", "read": 22, "topics": ["search", "ai"], "cat": "AI Search", "title": "How to Make Your Website Visible in ChatGPT, Gemini, Perplexity, and Google AI Overviews", "text": "A practical guide to the signals that help AI systems notice, trust, and cite your website.", "img": "/blog-cards/blog-ai-search-visibility-2026.webp", "alt": "AI search visibility article thumbnail", "cta": "Read More" },
  { "slug": "ai-max-search-campaigns-oman", "date": "2026-07-08", "read": 8, "topics": ["ads"], "local": true, "cat": "Google Ads Trends", "title": "AI Max for Search Campaigns: What Oman Businesses Should Know Before Turning It On", "text": "A practical rollout guide for testing AI Max with tighter tracking, better pages, and cleaner lead quality.", "img": "/blog-cards/blog-ai-max-search-campaigns-oman.webp", "alt": "AI Max for Search campaigns article thumbnail", "cta": "Read More" },
  { "slug": "server-side-tracking-ga4-oman", "date": "2026-07-08", "read": 8, "topics": ["data"], "local": true, "cat": "Analytics", "title": "Server-Side Tracking for GA4: The Privacy-First Measurement Upgrade Oman Businesses Need", "text": "A practical explanation of server-side tagging, consent mode, and the cleanest events to track first.", "img": "/blog-cards/blog-server-side-tracking-ga4-oman.webp", "alt": "Server-side tracking for GA4 article thumbnail", "cta": "Read More" },
  { "slug": "helpful-content-google-people-first", "date": "2026-07-05", "read": 8, "topics": ["business"], "cat": "Content Strategy", "title": "How to Write Helpful, People-First Content That Google Can Trust", "text": "A practical content scorecard for building pages that help readers first and still support search.", "img": "/blog-cards/blog-helpful-content-google-people-first-main.webp", "alt": "Helpful, people-first content article thumbnail", "cta": "Read More" },
  { "slug": "topic-hub-seo-structure", "date": "2026-07-05", "read": 8, "topics": ["search"], "cat": "SEO Structure", "title": "How to Build Topic Hubs That Help Google Understand Your Site", "text": "How to structure a pillar page, supporting posts, and links so the whole site reads more clearly.", "img": "/blog-cards/blog-topic-hub-seo-structure-main.webp", "alt": "Topic hub SEO structure article thumbnail", "cta": "Read More" },
  { "slug": "analytics-growth-oman", "date": "2026-07-04", "read": 5, "topics": ["data"], "local": true, "cat": "Analytics", "title": "How to Use Analytics Data to Drive Digital Growth in Oman", "text": "A practical guide to turning analytics data into better decisions for marketing, content, and campaigns.", "img": "/blog-cards/blog-analytics-growth-oman-office.webp", "alt": "How to Use Analytics Data to Drive Digital Growth in Oman article thumbnail", "cta": "Read More" },
  { "slug": "google-ads-roi-campaigns-oman", "date": "2026-07-04", "read": 5, "topics": ["ads"], "local": true, "cat": "Google Ads", "title": "Maximizing ROI with Google Ads Campaigns in Oman", "text": "How to improve return on spend with cleaner structure, tracking, and landing pages.", "img": "/blog-cards/blog-google-ads-roi-campaigns-oman-tablet.webp", "alt": "Maximizing ROI with Google Ads Campaigns in Oman article thumbnail", "cta": "Read More" },
  { "slug": "seo-audit-checklist-small-businesses", "date": "2026-07-04", "read": 5, "topics": ["search"], "cat": "SEO", "title": "Step-by-Step SEO Audit Checklist for Small Businesses", "text": "A simple audit checklist for fixing the biggest SEO issues without overcomplicating the process.", "img": "/blog-cards/blog-seo-audit-checklist-small-businesses-laptop.webp", "alt": "Step-by-Step SEO Audit Checklist for Small Businesses article thumbnail", "cta": "Read More" },
  { "slug": "search-intent-seo-success", "date": "2026-07-04", "read": 5, "topics": ["search"], "cat": "SEO", "title": "Understanding Search Intent: A Key to Better SEO Success", "text": "Why matching the real search intent matters more than forcing keywords into the wrong page type.", "img": "/blog-cards/blog-search-intent-seo-success-laptop.webp", "alt": "Understanding Search Intent: A Key to Better SEO Success article thumbnail", "cta": "Read More" },
  { "slug": "google-my-business-optimization-local-visibility", "date": "2026-07-04", "read": 5, "topics": ["search"], "cat": "Local SEO", "title": "How to Boost Local Visibility with Google My Business Optimization", "text": "Simple ways to improve local visibility through profile quality, reviews, and consistent signals.", "img": "/blog-cards/blog-google-my-business-optimization-local-visibility-phone.webp", "alt": "How to Boost Local Visibility with Google My Business Optimization article thumbnail", "cta": "Read More" },
  { "slug": "ai-modern-seo-digital-marketing", "date": "2026-07-04", "read": 5, "topics": ["ai"], "cat": "AI Marketing", "title": "The Role of AI in Modern SEO and Digital Marketing", "text": "How AI helps with research and speed, and where it still needs human judgment.", "img": "/blog-cards/blog-ai-modern-seo-digital-marketing-chip.webp", "alt": "The Role of AI in Modern SEO and Digital Marketing article thumbnail", "cta": "Read More" },
  { "slug": "content-marketing-oman-audience", "date": "2026-07-04", "read": 5, "topics": ["business"], "local": true, "cat": "Content Marketing", "title": "Content Marketing Tips to Attract Your Ideal Audience in Oman", "text": "How to write content that attracts the right audience instead of just adding more noise.", "img": "/blog-cards/blog-content-marketing-oman-audience-main.webp", "alt": "Content Marketing Tips to Attract Your Ideal Audience in Oman article thumbnail", "cta": "Read More" },
  { "slug": "digital-marketing-tools-oman", "date": "2026-07-04", "read": 5, "topics": ["business"], "local": true, "cat": "Tools", "title": "Top 10 Digital Marketing Tools Every Oman Marketer Should Use", "text": "A simple tool stack for SEO, analytics, ads, and content without unnecessary complexity.", "img": "/blog-cards/blog-digital-marketing-tools-oman-laptop.webp", "alt": "Top 10 Digital Marketing Tools Every Oman Marketer Should Use article thumbnail", "cta": "Read More" },
  { "slug": "seo-strategies-oman-2026", "date": "2026-07-04", "read": 8, "topics": ["search"], "local": true, "cat": "SEO", "title": "The Complete Guide to SEO Strategies for Oman Businesses in 2026", "text": "A complete SEO strategy guide for Oman businesses covering planning, local SEO, content, technical setup, and measurement.", "img": "/blog-cards/blog-seo-strategies-oman-2026-office.webp", "alt": "The Complete Guide to SEO Strategies for Oman Businesses in 2026 article thumbnail", "cta": "Read More" },
  { "slug": "seo-trends-2026-oman-brands", "date": "2026-07-04", "read": 8, "topics": ["search"], "local": true, "cat": "SEO Trends", "title": "Emerging SEO Trends in 2026: What Oman Brands Need to Know", "text": "The SEO trends Oman brands should watch in 2026, including AI search, local visibility, content quality, and measurement.", "img": "/blog-cards/blog-seo-trends-2026-oman-brands-laptop.webp", "alt": "Emerging SEO Trends in 2026: What Oman Brands Need to Know article thumbnail", "cta": "Read More" },
  { "slug": "technical-seo-checklist-oman", "date": "2026-07-04", "read": 7, "topics": ["search"], "local": true, "cat": "Technical SEO", "title": "Technical SEO Checklist for Oman Businesses", "text": "A practical technical SEO checklist for Oman businesses covering crawlability, indexing, speed, schema, canonicals, mobile usability, and internal structure.", "img": "/blog-cards/blog-seo-best-practices-oman-2026-laptop.webp", "alt": "Technical SEO Checklist for Oman Businesses article thumbnail", "cta": "Read More" },
  { "slug": "internal-linking-seo-oman", "date": "2026-07-04", "read": 6, "topics": ["search"], "local": true, "cat": "SEO Strategy", "title": "Internal Linking Strategy for Oman Businesses", "text": "Learn how to build an internal linking strategy for Oman businesses that connects pillar pages, service pages, and supporting blog posts in a clear path.", "img": "/blog-cards/blog-topic-hub-seo-structure-main.webp", "alt": "Internal Linking Strategy for Oman Businesses article thumbnail", "cta": "Read More" },
  { "slug": "seo-content-brief-framework", "date": "2026-07-04", "read": 7, "topics": ["search"], "local": true, "cat": "SEO Content", "title": "SEO Content Brief Framework for Oman Businesses", "text": "A practical SEO content brief framework for Oman businesses. Plan pages with the right intent, angle, outline, proof, and CTA before writing.", "img": "/blog-cards/blog-content-repurposing-framework.webp", "alt": "SEO Content Brief Framework for Oman Businesses article thumbnail", "cta": "Read More" },
  { "slug": "performance-max-oman-2026", "date": "2026-04-28", "read": 12, "topics": ["ads"], "local": true, "cat": "Google Ads", "title": "Performance Max in 2026: Is It Right for Oman Businesses?", "text": "A practical guide to when Performance Max makes sense, when it does not, and what Oman businesses need in place first.", "img": "/blog-cards/performance-max-oman-2026.webp", "alt": "Performance Max in 2026 for Oman businesses article thumbnail", "cta": "Read More" },
  { "slug": "ai-search-clicks-leads-oman", "date": "2026-04-28", "read": 12, "topics": ["search"], "local": true, "cat": "SEO Trends", "title": "How AI Search Is Changing Clicks, Leads, and Website Strategy for Oman Businesses", "text": "A practical guide to how AI search is changing click behavior, lead quality, and what websites now need to do better.", "img": "/blog-cards/ai-search-clicks-leads-oman.webp", "alt": "AI search impact on clicks and leads for Oman businesses article thumbnail", "cta": "Read More" },
  { "slug": "conversion-tracking-oman-businesses", "date": "2026-04-28", "read": 12, "topics": ["data"], "local": true, "cat": "Analytics", "title": "Conversion Tracking for Oman Businesses: Why Your Google Ads Results Are Probably Wrong", "text": "A practical guide to fixing weak conversion setups, call tracking, offline imports, attribution gaps, and inflated reporting.", "img": "/blog-cards/blog-conversion-tracking-oman-businesses-main.webp", "alt": "Conversion tracking for Oman businesses article thumbnail", "cta": "Read More" },
  { "slug": "google-business-profile-oman", "date": "2026-04-28", "read": 12, "topics": ["search"], "local": true, "cat": "Local SEO", "title": "Google Business Profile Optimization in Oman: How to Rank Higher on Maps in 2026", "text": "A practical guide to categories, reviews, profile completeness, service areas, and website consistency for stronger Maps visibility.", "img": "/blog-cards/google-business-profile-oman.webp", "alt": "Google Business Profile optimization in Oman article thumbnail", "cta": "Read More" },
  { "slug": "ai-seo-content-2026", "date": "2026-03-24", "read": 9, "topics": ["search"], "cat": "SEO Content", "title": "Using AI for SEO Content in 2026: What Google Actually Allows and What Gets You Buried", "text": "A practical guide to using AI in SEO workflows without drifting into low-value, spam-risk publishing.", "img": "/blog-cards/ai-seo-content-2026.webp", "alt": "Using AI for SEO content in 2026 article thumbnail", "cta": "Read More" },
  { "slug": "ai-overviews-seo-oman", "date": "2026-03-24", "read": 8, "topics": ["search"], "local": true, "cat": "SEO Trends", "title": "AI Overviews in Google: What Oman Businesses Need to Change in Their SEO Strategy", "text": "A practical Oman-focused guide to content, local proof, internal linking, and measurement for AI-led search.", "img": "/blog-cards/ai-overviews-seo-oman.webp", "alt": "AI Overviews in Google for Oman businesses article thumbnail", "cta": "Read More" },
  { "slug": "lead-generation-services-oman", "date": "2026-03-14", "read": 8, "topics": ["business"], "local": true, "cat": "Lead Generation", "title": "Lead Generation Services in Oman: What Businesses Should Really Look For", "text": "A practical guide to qualified leads, better targeting, stronger landing pages, and measurable business growth.", "img": "/blog-cards/lead-generation-services-in-oman-what-businesses-should-really-look-for.webp", "alt": "Lead generation services in Oman article thumbnail", "cta": "Read More" },
  { "slug": "digital-marketing-services-oman", "date": "2026-03-14", "read": 9, "topics": ["business"], "local": true, "cat": "Digital Marketing", "title": "Digital Marketing Services in Oman: What Businesses Should Actually Pay For in 2026", "text": "A practical guide to the services that actually improve visibility, trust, lead quality, and measurable growth.", "img": "/blog-cards/digital-marketing-services-in-oman-what-businesses-should-actually-pay-for-in-2026.webp", "alt": "Digital marketing services in Oman article thumbnail", "cta": "Read More" },
  { "slug": "social-media-marketing-expert-oman", "date": "2026-03-14", "read": 8, "topics": ["social"], "local": true, "cat": "Social Media", "title": "Social Media Marketing Expert in Oman: How Businesses Should Choose the Right One", "text": "A practical hiring guide to evaluate strategy depth, paid-social capability, lead quality, and reporting before you choose.", "img": "/blog-cards/social-media-marketing-expert-in-oman-how-businesses-should-choose-the-right-one.webp", "alt": "Social media marketing expert in Oman article thumbnail", "cta": "Read More" },
  { "slug": "digital-marketing-consultant-oman", "date": "2026-03-01", "read": 7, "topics": ["business"], "local": true, "cat": "Consulting", "title": "Digital Marketing Consultant in Oman: Practical Growth Roadmap for Better Leads", "text": "A practical roadmap to align SEO, ads, and conversion strategy for predictable pipeline growth.", "img": "/blog-cards/blog-digital-marketing-consultant-oman.webp", "alt": "Digital marketing consultant in Oman article thumbnail", "cta": "Read More" },
  { "slug": "google-ads-expert-oman", "date": "2026-03-01", "read": 6, "topics": ["ads"], "local": true, "cat": "Google Ads", "title": "Google Ads Expert in Oman: A Lead Generation Blueprint for Service Businesses", "text": "A practical PPC structure to improve lead quality and reduce wasted spend in Oman campaigns.", "img": "/blog-cards/blog-google-ads-expert-oman.webp", "alt": "Google Ads expert in Oman article thumbnail", "cta": "Read More" },
  { "slug": "social-media-marketing-oman", "date": "2026-03-01", "read": 6, "topics": ["social"], "local": true, "cat": "Social Media", "title": "Social Media Marketing in Oman: A Content and Ads Plan That Converts", "text": "Build a full-funnel social system that turns reach into qualified conversations and leads.", "img": "/blog-cards/blog-social-media-marketing-oman.webp", "alt": "Social media marketing in Oman article thumbnail", "cta": "Read More" },
  { "slug": "trendjacking-playbook-2026-oman-brands", "date": "2026-02-25", "read": 8, "topics": ["business"], "local": true, "cat": "Growth Strategy", "title": "72-Hour Trendjacking Playbook for Oman Brands (2026 Edition)", "text": "A repeatable workflow to turn viral moments into traffic, leads, and conversion-ready audiences.", "img": "/blog-cards/blog-trendjacking-playbook-2026-oman-brands.webp", "alt": "72-hour trendjacking playbook for Oman brands article thumbnail", "cta": "Read More" },
  { "slug": "nihilist-penguin-marketing-lessons-2026", "date": "2026-02-25", "read": 7, "topics": ["social"], "cat": "Social Media Trends", "title": "Nihilist Penguin Marketing Lessons: Why Mood-Based Content Wins in 2026", "text": "How to use mood-driven trend formats ethically to boost engagement and move audiences toward your website.", "img": "/blog-cards/blog-nihilist-penguin-marketing-lessons-2026.webp", "alt": "Nihilist Penguin marketing lessons article thumbnail", "cta": "Read More" },
  { "slug": "punch-monkey-viral-marketing-playbook", "date": "2026-02-25", "read": 7, "topics": ["business"], "cat": "Trend Marketing", "title": "Punch Monkey Viral Marketing Playbook: How to Turn a Meme Wave Into Real Traffic", "text": "A practical approach to connect Punch Monkey trend momentum to lead-generating content and pages.", "img": "/blog-cards/blog-punch-monkey-viral-marketing-playbook.webp", "alt": "Punch Monkey viral marketing playbook article thumbnail", "cta": "Read More" },
  { "slug": "eeat-practical-guide-2026", "date": "2026-02-23", "read": 7, "topics": ["search"], "cat": "SEO Quality", "title": "E-E-A-T Practical Guide for 2026: What Actually Builds Search Trust", "text": "A practical guide to strengthen experience, expertise, authority, and trust signals that influence long-term SEO performance.", "img": "/blog-cards/eeat-practical-guide-2026-thumbnail.webp", "alt": "E-E-A-T practical guide for 2026 article thumbnail", "cta": "Read More" },
  { "slug": "google-core-update-recovery-playbook", "date": "2026-02-23", "read": 7, "topics": ["search"], "cat": "SEO Updates", "title": "Google Core Update Recovery Playbook: What to Fix First After Ranking Drops", "text": "A practical recovery framework to diagnose traffic losses and prioritize content, trust, and intent-level improvements.", "img": "/blog-cards/google-core-update-recovery-playbook-thumbnail.webp", "alt": "Google core update recovery playbook article thumbnail", "cta": "Read More" },
  { "slug": "ai-overviews-seo-playbook", "date": "2026-02-23", "read": 7, "topics": ["search"], "cat": "SEO Trends", "title": "AI Overviews SEO Playbook: How to Stay Visible in AI-Led Search Results", "text": "Learn how to optimize answer-ready content, improve citation probability, and measure visibility in AI-led SERPs.", "img": "/blog-cards/ai-overviews-seo-playbook-thumbnail.webp", "alt": "AI Overviews SEO playbook article thumbnail", "cta": "Read More" },
  { "slug": "zero-click-seo-strategy-2026", "date": "2026-02-23", "read": 7, "topics": ["search"], "cat": "SEO Strategy", "title": "Zero-Click SEO Strategy for 2026: How to Win Visibility Without a Click", "text": "A practical framework to win search visibility through snippets, AI overview readiness, and trust signals beyond classic ranking.", "img": "/blog-cards/blog-zero-click-seo-strategy-2026.webp", "alt": "Zero-click SEO strategy for 2026 article thumbnail", "cta": "Read More" },
  { "slug": "youtube-shorts-marketing-framework", "date": "2026-02-23", "read": 7, "topics": ["social"], "cat": "Video Marketing", "title": "YouTube Shorts Marketing Framework: Turn Short Videos Into Leads", "text": "Build a repeatable short-video system using hook design, posting cadence, and clear conversion pathways.", "img": "/blog-cards/blog-youtube-shorts-marketing-framework.webp", "alt": "YouTube Shorts marketing framework article thumbnail", "cta": "Read More" },
  { "slug": "first-party-data-marketing-playbook", "date": "2026-02-23", "read": 7, "topics": ["data"], "cat": "Analytics", "title": "First-Party Data Marketing Playbook: Better Targeting in a Privacy-First Era", "text": "Learn how to collect, segment, and activate first-party data across CRM, email, and paid media for stronger ROI.", "img": "/blog-cards/blog-first-party-data-marketing-playbook.webp", "alt": "First-party data marketing playbook article thumbnail", "cta": "Read More" },
  { "slug": "oman-search-intent-study-2026", "date": "2026-02-23", "read": 8, "topics": ["search"], "local": true, "cat": "Oman Study", "title": "Oman Search Intent Study 2026: What People Actually Google Before Buying", "text": "A practical intent study showing what Oman buyers search at each stage and how to structure content that ranks and converts.", "img": "/blog-cards/blog-oman-search-intent-study-2026.webp", "alt": "Oman search intent study 2026 article thumbnail", "cta": "Read More" },
  { "slug": "muscat-real-estate-search-study", "date": "2026-02-23", "read": 7, "topics": ["search"], "local": true, "cat": "Property Study", "title": "Muscat Real Estate Search Study: Keywords That Drive Property Leads", "text": "Learn which real estate keyword groups in Muscat generate stronger inquiry intent and how to build pages around them.", "img": "/blog-cards/blog-muscat-real-estate-search-study.webp", "alt": "Muscat real estate search study article thumbnail", "cta": "Read More" },
  { "slug": "oman-ecommerce-search-behavior-study", "date": "2026-02-23", "read": 8, "topics": ["commerce"], "local": true, "cat": "E-commerce Study", "title": "Oman E-commerce Search Behavior Study: How Buyers Discover and Decide", "text": "Understand Oman online shopping search behavior and the content structure that improves organic traffic and sales quality.", "img": "/blog-cards/blog-oman-ecommerce-search-behavior-study.webp", "alt": "Oman e-commerce search behavior study article thumbnail", "cta": "Read More" },
  { "slug": "best-digital-marketer-oman", "date": "2026-02-21", "read": 7, "topics": ["business"], "local": true, "cat": "Oman Growth", "title": "Best Digital Marketer in Oman: What Actually Matters Before You Hire", "text": "A practical framework to choose the right digital marketer in Oman using strategy quality, KPI clarity, and real business outcomes.", "img": "/blog-cards/blog-best-digital-marketer-oman.webp", "alt": "Best Digital Marketer in Oman article thumbnail", "cta": "Read More" },
  { "slug": "freelance-digital-marketer-oman", "date": "2026-02-21", "read": 6, "topics": ["business"], "local": true, "cat": "Freelance Marketing", "title": "Freelance Digital Marketer in Oman: When It Is the Right Choice", "text": "Understand when a freelancer model is better for your Oman business and how to set KPIs for faster, accountable execution.", "img": "/blog-cards/blog-freelance-digital-marketer-oman-main.webp", "alt": "Freelance digital marketer in Oman article thumbnail", "cta": "Read More" },
  { "slug": "seo-expert-oman", "date": "2026-02-21", "read": 6, "topics": ["search"], "local": true, "cat": "SEO", "title": "SEO Expert in Oman: A Practical Ranking and Lead Framework", "text": "Learn the SEO framework that improves local visibility, technical health, and qualified organic leads for Oman businesses.", "img": "/blog-cards/blog-seo-expert-oman.webp", "alt": "SEO expert in Oman article thumbnail", "cta": "Read More" },
  { "slug": "oman-digital-marketing-trends-2026", "date": "2026-02-19", "read": 7, "topics": ["business"], "local": true, "cat": "Oman Marketing", "title": "Oman Digital Marketing Trends to Watch in 2026", "text": "Track the most important digital marketing trends shaping Oman in 2026, from Arabic-first content to AI-assisted campaign optimization.", "img": "/blog-cards/blog-oman-digital-marketing-trends-2026.webp", "alt": "Oman digital marketing trends 2026 article thumbnail", "cta": "Read More" },
  { "slug": "local-seo-muscat-businesses", "date": "2026-02-19", "read": 6, "topics": ["search"], "local": true, "cat": "Oman SEO", "title": "Google Maps and Local SEO for Muscat Restaurants and Shops", "text": "Check map pins, opening hours and enquiry links with examples from a Qurum restaurant and an Al Khuwair jewellery shop.", "img": "/blog-cards/blog-local-seo-muscat-businesses.webp", "alt": "Local SEO checklist for Muscat businesses article thumbnail", "cta": "Read More" },
  { "slug": "google-ads-oman-budget-framework", "date": "2026-02-19", "read": 7, "topics": ["ads"], "local": true, "cat": "Oman PPC", "title": "Google Ads Budget Framework for Oman Businesses", "text": "Learn a practical Google Ads budget framework for Oman businesses to reduce waste and scale profitable campaigns with confidence.", "img": "/blog-cards/blog-google-ads-oman-budget-framework.webp", "alt": "Google Ads budget framework for Oman businesses article thumbnail", "cta": "Read More" },
  { "slug": "linkedin-b2b-lead-generation-gcc", "date": "2026-02-18", "read": 6, "topics": ["social"], "local": true, "cat": "B2B Marketing", "title": "LinkedIn B2B Lead Generation for GCC Service Brands", "text": "Build a repeatable LinkedIn lead generation system for GCC B2B service brands using offers, outreach, and retargeting.", "img": "/blog-cards/blog-linkedin-b2b-lead-generation-gcc.webp", "alt": "LinkedIn B2B lead generation for GCC service brands article thumbnail", "cta": "Read More" },
  { "slug": "tiktok-ads-creative-framework-2026", "date": "2026-02-18", "read": 6, "topics": ["social"], "cat": "Paid Social", "title": "TikTok Ads Creative Framework for 2026 Campaigns", "text": "Use this TikTok ads creative framework to improve hook rate, watch time, and conversion quality in 2026 campaigns.", "img": "/blog-cards/blog-tiktok-ads-creative-framework-2026.webp", "alt": "TikTok ads creative framework for 2026 campaigns article thumbnail", "cta": "Read More" },
  { "slug": "ga4-dashboard-for-ceos", "date": "2026-02-18", "read": 5, "topics": ["data"], "cat": "Analytics", "title": "GA4 Dashboard Setup for CEOs: Metrics That Drive Decisions", "text": "Set up a CEO-friendly GA4 dashboard with the exact metrics needed to make faster and better growth decisions.", "img": "/blog-cards/blog-ga4-dashboard-for-ceos.webp", "alt": "GA4 dashboard setup for CEOs article thumbnail", "cta": "Read More" },
  { "slug": "gcc-digital-marketing-playbook", "date": "2026-01-29", "read": 7, "topics": ["business"], "local": true, "cat": "GCC Marketing", "title": "Digital Marketing Playbook for GCC Growth in 2026", "text": "Localize your GCC growth with a playbook that covers regional research, content ecosystems, paid media bundling, and disciplined analytics.", "img": "/blog-cards/blog-gcc-digital-marketing-playbook.webp", "alt": "Digital marketing playbook for GCC growth in 2026 article thumbnail", "cta": "Read More" },
  { "slug": "performance-max-gcc-ecommerce", "date": "2026-01-29", "read": 7, "topics": ["ads", "commerce"], "local": true, "cat": "Performance Marketing", "title": "Scaling GCC E-commerce with Performance Max Campaigns", "text": "Cover Search, Shopping, Display, and video with one Performance Max strategy that respects GCC feeds, creative, and measurement.", "img": "/blog-cards/blog-performance-max-gcc-ecommerce.webp", "alt": "Scaling GCC e-commerce with Performance Max campaigns article thumbnail", "cta": "Read More" },
  { "slug": "whatsapp-business-gcc", "date": "2026-01-29", "read": 7, "topics": ["social"], "local": true, "cat": "Messaging", "title": "WhatsApp Business Strategies for GCC Brands", "text": "Systemize customer conversations across the Gulf with WhatsApp automation, response templates, and measurable campaign triggers.", "img": "/blog-cards/blog-whatsapp-business-gcc.webp", "alt": "WhatsApp business strategies for GCC brands article thumbnail", "cta": "Read More" },
  { "slug": "email-marketing-automation-playbook", "date": "2026-01-24", "read": 7, "topics": ["business"], "cat": "Email Marketing", "title": "Email Marketing Automation Playbook: Welcome, Nurture, and Win-Back", "text": "Build a high-performing email automation system with welcome, nurture, cart, and win-back flows that drive consistent revenue.", "img": "/blog-cards/blog-email-marketing-automation-playbook.webp", "alt": "Email marketing automation playbook article thumbnail", "cta": "Read More" },
  { "slug": "conversion-rate-optimization-checklist", "date": "2026-01-22", "read": 8, "topics": ["data"], "cat": "Conversion Optimization", "title": "Conversion Rate Optimization Checklist for High-Performing Landing Pages", "text": "A practical CRO checklist to improve clarity, trust, forms, speed, and testing for better landing page conversions.", "img": "/blog-cards/blog-conversion-rate-optimization-checklist.webp", "alt": "Conversion rate optimization checklist article thumbnail", "cta": "Read More" },
  { "slug": "content-repurposing-framework", "date": "2026-01-21", "read": 6, "topics": ["business"], "cat": "Content Strategy", "title": "Content Repurposing Framework: Turn One Idea into 10+ Assets", "text": "Learn a simple framework to transform one strong idea into a full multi-channel content system.", "img": "/blog-cards/blog-content-repurposing-framework.webp", "alt": "Content repurposing framework article thumbnail", "cta": "Read More" },
  { "slug": "digital-marketing-agency-oman", "date": "2026-01-20", "read": 7, "topics": ["business"], "local": true, "cat": "Business", "title": "How to Choose the Right Digital Marketing Agency in Oman", "text": "Learn how to choose the best digital marketing agency in Oman. Complete guide covering what to look for, red flags to avoid, and questions to ask before hiring.", "img": "/blog-cards/blog-digital-marketing-agency-oman.webp", "alt": "How to choose the right digital marketing agency in Oman article thumbnail", "cta": "Read More" },
  { "slug": "facebook-marketing-oman-2026", "date": "2026-01-18", "read": 8, "topics": ["social"], "local": true, "cat": "Social Media", "title": "Facebook Marketing Guide for Oman Businesses 2026", "text": "Complete Facebook marketing guide for Oman businesses. Learn advertising strategies, content tips, and best practices to reach Omani customers on Facebook.", "img": "/blog-cards/blog-facebook-marketing-oman-2026.webp", "alt": "Facebook marketing guide for Oman businesses 2026 article thumbnail", "cta": "Read More" },
  { "slug": "ecommerce-marketing-oman", "date": "2026-01-16", "read": 9, "topics": ["commerce"], "local": true, "cat": "E-commerce", "title": "E-commerce Marketing Strategies for the Oman Market", "text": "Complete e-commerce marketing guide for Oman. Learn SEO, Google Ads, social media, and email strategies to grow your online store in the Omani market.", "img": "/blog-cards/blog-ecommerce-marketing-oman.webp", "alt": "E-commerce marketing strategies for the Oman market article thumbnail", "cta": "Read More" },
  { "slug": "seo-best-practices-oman-2026", "date": "2026-01-15", "read": 5, "topics": ["search"], "local": true, "cat": "SEO", "title": "SEO Best Practices for Businesses in Oman 2026", "text": "Discover the latest SEO strategies specifically tailored for the Omani market. Learn how to dominate local search results and attract more customers in Muscat and beyond.", "img": "/blog-cards/blog-seo-best-practices-oman-2026-laptop-png.webp", "alt": "SEO Best Practices for Businesses in Oman 2026 article thumbnail", "cta": "Read More" },
  { "slug": "maximizing-roi-google-ads", "date": "2026-01-12", "read": 7, "topics": ["ads"], "cat": "Google Ads", "title": "Maximizing ROI with Google Ads: A Complete Guide", "text": "Learn proven strategies to optimize your Google Ads campaigns, reduce costs, and increase conversions. Expert tips on keyword selection, bid management, and ad copy that converts.", "img": "/blog-cards/blog-maximizing-roi-google-ads.webp", "alt": "Maximizing ROI with Google Ads article thumbnail", "cta": "Read More" },
  { "slug": "instagram-marketing-strategies-2026", "date": "2026-01-10", "read": 6, "topics": ["social"], "cat": "Social Media", "title": "Instagram Marketing Strategies That Actually Work in 2026", "text": "Stay ahead of the curve with the latest Instagram marketing trends. From Reels to Stories, discover what's working right now to grow your brand and engage your audience.", "img": "/blog-cards/blog-instagram-marketing-strategies-2026.webp", "alt": "Instagram marketing strategies that actually work in 2026 article thumbnail", "cta": "Read More" },
  { "slug": "digital-marketing-oman-smes", "date": "2026-01-08", "read": 8, "topics": ["business"], "local": true, "cat": "Local Marketing", "title": "Digital Marketing for Oman SMEs: Where to Start", "text": "A comprehensive guide for small and medium enterprises in Oman looking to establish their digital presence. Learn cost-effective strategies to compete with larger businesses.", "img": "/blog-cards/blog-digital-marketing-oman-smes.webp", "alt": "Digital marketing for Oman SMEs article thumbnail", "cta": "Read More" },
  { "slug": "content-marketing-secrets", "date": "2026-01-05", "read": 6, "topics": ["business"], "cat": "Content Marketing", "title": "Content Marketing Secrets: Creating Content That Converts", "text": "Master the art of content marketing with proven techniques to create compelling content that drives traffic, builds trust, and converts visitors into loyal customers.", "img": "/blog-cards/blog-content-marketing-secrets-coast.webp", "alt": "Content Marketing Secrets article thumbnail", "cta": "Read More" },
  { "slug": "google-analytics-4-guide", "date": "2026-01-03", "read": 5, "topics": ["data"], "cat": "Analytics", "title": "Understanding Google Analytics 4: Key Metrics That Matter", "text": "Navigate the new Google Analytics 4 with confidence. Learn which metrics to track, how to set up goals, and how to use data to make informed marketing decisions.", "img": "/blog-cards/blog-google-analytics-4-guide-illustration.webp", "alt": "Understanding Google Analytics 4 Key Metrics That Matter article thumbnail", "cta": "Read More" }
];
var articleCount = articles.length;

// app/play-catalog.ts
var bigGames = [
  { href: "/afterdark/", name: "Afterdark", kind: "Driving \xB7 Open world", text: "An open world to drive: a coastal city, a coast road and a mountain pass, by day or on a rainy neon night. Race time trials, take taxi and delivery jobs, and fill a garage with cars you buy and upgrade.", group: "drive", img: "/games/thumbs/afterdark-wide.webp", w: 1200, h: 675, tags: ["Open world", "Day and night", "Garage"], tone: "#35e8ff" },
  { href: "/over-oman/", name: "Over Oman", kind: "Flying \xB7 The real country", text: "Fly a jet over the real Oman, built from satellite pictures and real elevation: the fjords of Musandam, Jebel Shams, the Sharqiyah Sands and Salalah, with the sun where it is in Muscat right now.", group: "drive", img: "/games/thumbs/sm/over-oman.webp", w: 560, h: 420, tags: ["Flying", "Real map"], tone: "#f2bd72", wide: true },
  { href: "/evermile/", name: "Evermile", kind: "Driving \xB7 Endless", text: "Take the scenic route. An endless drive through open hills, changing seasons and times of day, in a coupe you can restyle.", group: "drive", img: "/games/thumbs/sm/evermile.webp", w: 560, h: 420, tags: ["Endless", "Seasons"], tone: "#e0843a" },
  { href: "/duneglider/", name: "Dune Glider", kind: "Flying \xB7 Golden hour", text: "Soar a hang glider over desert dunes. Dive for speed, climb the ridges, fly eighteen pylon gates and find the oasis.", group: "drive", img: "/games/thumbs/sm/duneglider.webp", w: 560, h: 420, tags: ["Flying", "Air race"], tone: "#ffb347" },
  { href: "/reefdive/", name: "Reef Dive", kind: "Exploration \xB7 Underwater", text: "Take a small yellow research sub over a living reef, follow a distress call to a wreck and film rare wildlife.", group: "drive", img: "/games/thumbs/sm/reefdive.webp?v=sub1", w: 560, h: 420, tags: ["Underwater", "Mystery"], tone: "#3fd8ff" },
  { href: "/empire-street/", name: "Empire Street", kind: "Tycoon \xB7 3D city", text: "Start with one burger grill and build a business empire: coffee shops, cinemas, hotels and an airport across nine districts, and a home of your own. Day and night, a snowy winter and calm music. Play solo or share a room code with up to five friends to build and return to the same street.", group: "build", img: "/games/thumbs/empire-street.webp", w: 1e3, h: 750, tags: ["Online co-op", "Saves progress", "Phone first"], tone: "#ef5b45" },
  { href: "/football/", name: "Football", kind: "Football \xB7 5, 7 or 11 a side", text: "A full 3D match: dribble, pass, shoot and tackle against computer teams in a packed stadium.", group: "match", img: "/games/thumbs/sm/football.webp", w: 560, h: 420, tags: ["Full match"], tone: "#0f7a3e" },
  { href: "/penalty/", name: "Penalty", kind: "Football \xB7 Shootout", text: "Swipe to curl your shot past the keeper, then dive to save theirs. Five kicks each, then sudden death.", group: "match", img: "/games/thumbs/sm/penalty.webp", w: 560, h: 420, tags: ["Swipe to shoot"], tone: "#2bd17e" },
  { href: "/chess/", name: "Chess", kind: "Board \xB7 3D", text: "A 3D board with glossy pieces. Play the computer at four levels, pass and play, or a friend online.", group: "match", img: "/games/thumbs/sm/chess.webp", w: 560, h: 420, tags: ["Online", "4 levels"], tone: "#d4ad62" },
  { href: "/ludo/", name: "Ludo", kind: "Board \xB7 2 to 4 players", text: "Roll the die, race your tokens home and capture rivals. Play the computer or up to three friends online.", group: "match", img: "/games/thumbs/sm/ludo.webp", w: 560, h: 420, tags: ["Online", "Up to 4"], tone: "#d42a2a" }
];
var worlds = [
  { href: "/tideworn/", name: "Tideworn", kind: "3D world \xB7 8 places", text: "Oceans, storms, forests and forgotten places, with weather you control and a guided tour.", group: "world", img: "/desk/img/device-tideworn.webp", w: 880, h: 550, tags: ["Weather", "Tour"], tone: "#5fb3c9" },
  { href: "/eight-worlds/", name: "Eight Worlds", kind: "3D world \xB7 by sea", text: "A ship at sea, and seven places to make landfall.", group: "world", img: "/desk/img/device-eight-worlds.webp", w: 880, h: 550, tags: ["Sailing"], tone: "#e9d8b4" },
  { href: "/work/noctiluca/", name: "Noctiluca", kind: "3D site \xB7 night sea", text: "A real-time sea that turns from golden hour to night as you scroll. Touch the water to make it ripple and glow.", group: "world", img: "/desk/img/device-noctiluca.webp", w: 880, h: 550, tags: ["Concept site"], tone: "#3f7cff" },
  { href: "/work/foundry/", name: "Foundry", kind: "3D site \xB7 molten type", text: "Letters cast in steel that cool as you scroll. Touch them to reheat the metal, tap to strike sparks.", group: "world", img: "/desk/img/device-foundry.webp", w: 880, h: 550, tags: ["Concept site"], tone: "#ff7a2f" }
];
var quickGames = [
  { key: "draw", name: "Draw & Guess", kind: "Creative \xB7 5 rounds", text: "Sketch a secret prompt while a friend races to guess it.", category: "creative", online: true, cover: "/games/covers/draw.svg", tone: "#8b7bff" },
  { key: "snake", name: "Snake Circuit", kind: "Arcade \xB7 Endless", text: "Collect signals and avoid your own trail.", category: "arcade", online: false, cover: "/games/thumbs/sm/snake.webp", tone: "#5fc36b" },
  { key: "tic", name: "Tic-Tac-Toe", kind: "Strategy \xB7 1 min", text: "Beat the computer or a friend at three in a row.", category: "strategy", online: true, cover: "/games/covers/tic.svg", tone: "#ff7a55" },
  { key: "connect", name: "Four in a Row", kind: "Strategy \xB7 Turn based", text: "Drop pieces and connect four before your rival.", category: "strategy", online: true, cover: "/games/covers/connect.svg", tone: "#7b6bff" },
  { key: "dots", name: "Dots & Boxes", kind: "Strategy \xB7 Turn based", text: "Draw lines, close boxes and keep your turn.", category: "strategy", online: true, cover: "/games/covers/dots.svg", tone: "#c0569e" },
  { key: "memory", name: "Memory Match", kind: "Focus \xB7 2 to 4 min", text: "Flip cards and find all eight matching pairs.", category: "focus", online: true, cover: "/games/covers/memory.svg", tone: "#7c6ce0" },
  { key: "flight", name: "Signal Flight", kind: "Arcade \xB7 Endless", text: "Tap to lift the signal through moving gates.", category: "arcade", online: false, cover: "/games/thumbs/sm/flight.webp", tone: "#5b7cff" },
  { key: "word", name: "Word Scramble", kind: "Words \xB7 10 rounds", text: "Unscramble ten words from short clues.", category: "focus", online: true, cover: "/games/covers/word.svg", tone: "#ff9a4d" },
  { key: "pong", name: "Mini Pong", kind: "Arcade \xB7 Score chase", text: "Keep the rally alive with your paddle.", category: "arcade", online: false, cover: "/games/thumbs/sm/pong.webp", tone: "#4b8dff" },
  { key: "reaction", name: "Reaction Rush", kind: "Reflex \xB7 30 sec", text: "Wait for green, then tap as fast as you can.", category: "focus", online: false, cover: "/games/covers/reaction.svg", tone: "#ffb83d" },
  { key: "stack", name: "Stack Drop", kind: "Timing \xB7 Endless", text: "Time each drop to build the tallest tower.", category: "arcade", online: false, cover: "/games/thumbs/sm/stack.webp", tone: "#37c3a5" },
  { key: "color", name: "Color Focus", kind: "Focus \xB7 10 rounds", text: "Pick the ink colour, not the word.", category: "focus", online: true, cover: "/games/covers/color.svg", tone: "#e05aa0" },
  { key: "gravity", name: "Gravity Flip", kind: "Arcade \xB7 One tap", text: "Flip between floor and ceiling to stay alive.", category: "arcade", online: false, cover: "/games/thumbs/sm/gravity.webp", tone: "#9be15d" }
];
var gameCount = bigGames.length + quickGames.length;
var worldCount = worlds.length;
var onlineCount = bigGames.filter((game) => game.tags.includes("Online")).length + quickGames.filter((game) => game.online).length;

// app/insights/content-catalog.ts
var sectionNames = {
  services: "Services & offers",
  work: "Work",
  templates: "Templates",
  insights: "Insights",
  guides: "GCC guides",
  tools: "Tools & diagnostics",
  play: "Play & worlds",
  other: "Other pages"
};
function category(path, kind) {
  if (kind === "Template" || path === "/templates/") return "templates";
  if (["Game", "World"].includes(kind) || path === "/games/") return "play";
  if (/^\/(?:ar\/)?work\//.test(path)) return "work";
  if (kind === "GCC" || /^\/(?:ar\/gcc|ar\/(?:uae|oman|ksa|qatar|kuwait|bahrain))(?:\/|$)/.test(path))
    return "guides";
  if (kind === "Tool" || /^\/(?:ar\/)?tools\//.test(path) || path === "/growth-diagnostic/") return "tools";
  if (kind === "Service" || /^\/services\/|^\/(?:ar\/)?(?:seo(?:-expert)?|google-ads|social-media)-oman\/$/.test(path))
    return "services";
  if (["Guide", "Roadmap", "Calendar"].includes(kind) || /^\/(?:ar\/)?(?:blog|resources)\//.test(path))
    return "insights";
  return "other";
}
var art = new Map([
  ...bigGames.concat(worlds).map((g) => [g.href, g.img]),
  ...quickGames.map((g) => ["/games/#" + g.key, g.cover]),
  ...articles.map((a) => ["/blog/" + a.slug + "/", a.img]),
  ["/work/#app-kanakku", "/desk/img/thumb-kanakku-app.webp"],
  ["/work/showroom-staff-app/", "/desk/img/thumb-staff-app.webp"],
  ["/work/bella-oman-national-day/", "/desk/img/site-bella.webp"],
  ["/growth-diagnostic/", "/hd-thumb-diagnostic.webp"],
  ["/tools/pdf-editor/", "/desk/img/device-pdf-480.webp"],
  ["/tools/packaging-studio/", "/desk/img/device-packaging-480.webp"]
]);
var entries = find_default.map(([title, path, kind]) => ({
  title,
  path,
  section: category(path, kind),
  kind: kindLabel(path, kind),
  image: kind === "Template" ? "/desk/img/device-tpl-" + path.split("/")[2] + "-480.webp" : art.get(path) || ""
}));
function kindLabel(path, kind) {
  if (path === "/growth-diagnostic/") return "Diagnostic";
  if (path.startsWith("/ar/")) return "Arabic";
  return kind;
}
for (const [anchor, title, image] of [
  ["bella-bathwares", "Bella Bathwares", "/desk/img/device-bella-480.webp"],
  ["site-soal", "SOAL Oman", "/desk/img/device-soal-480.webp"],
  ["site-craftory", "Craftory", "/desk/img/device-craftory-480.webp"],
  ["site-scoot", "Scoot Vacations", "/desk/img/device-scoot-480.webp"],
  ["site-wayanad", "Wayanad Metals", ""],
  ["site-zorell", "Zorell Bathware", ""],
  ["app-kanakku", "Kanakku", "/desk/img/thumb-kanakku-app.webp"]
]) {
  entries.push({
    path: "/work/#" + anchor,
    title,
    section: "work",
    kind: anchor === "app-kanakku" ? "App" : "Case study",
    image
  });
}
var contentItems = new Map(entries.map((item) => [item.path, item]));
var contentPaths = Object.fromEntries(entries.map((item) => [item.path, item.path]));
for (const item of entries) if (item.kind === "Template") contentPaths[item.path + "demo/"] = item.path;
for (const path of muscatGuidePaths) {
  for (const id of Object.keys(muscatAuditExamples)) contentPaths[path + "#" + id] = path;
}
Object.assign(contentPaths, {
  "/work/#app-staff": "/work/showroom-staff-app/",
  "/work/#site-bella": "/work/#bella-bathwares",
  "/work/#bella-results": "/work/#bella-bathwares",
  "/work/#app-empire-street": "/empire-street/",
  "/work/#site-eight-worlds": "/eight-worlds/",
  "/work/#site-tideworn": "/tideworn/",
  "/work/#site-noctiluca": "/work/noctiluca/",
  "/work/#site-foundry": "/work/foundry/"
});
function contentPeriod(url) {
  const days = Number(url.searchParams.get("days") ?? 28), through = url.searchParams.get("through") ?? muscatDate();
  if (!([7, 28, 90].includes(days) || url.searchParams.has("through") && Number.isInteger(days) && days >= 1 && days <= 400) || !/^\d{4}-\d{2}-\d{2}$/.test(through) || through > muscatDate() || through < "2000-01-01")
    throw new Error("Invalid content period.");
  const end = /* @__PURE__ */ new Date(through + "T12:00:00Z");
  if (!Number.isFinite(end.getTime()) || end.toISOString().slice(0, 10) !== through)
    throw new Error("Invalid content date.");
  const { startDate } = periods(days, 0, end);
  return { days, start: startDate, end: through };
}
function contentScope(url) {
  if (!url.searchParams.has("source")) return void 0;
  const source = url.searchParams.get("source");
  if (source !== "unassigned" && !contentItems.has(source)) throw new Error("Unknown content item.");
  return { source, ...contentPeriod(url) };
}

// app/insights/report-overview.ts
async function reportOverview(period, demo) {
  const today = muscatDate();
  if (demo) return { period, today, rows: demoEnquiries().rows };
  const response = await portfolioRestResponse("rpc/portfolio_report_overview", "POST", {
    p_start: period.start,
    p_end: period.end
  });
  if (!response.ok) throw new Error("Report storage unavailable");
  return { period, today, summary: await response.json() };
}
async function recentPageViews(demo) {
  const now = Date.now();
  let rows;
  if (demo) {
    rows = [
      { page: "/contact/", device: "mobile", os: "iOS", received_at: new Date(now - 95e3).toISOString() },
      { page: "/gcc/", device: "mobile", os: "Android", received_at: new Date(now - 18e4).toISOString() },
      { page: "/seo-expert-oman/", device: "desktop", os: "Windows", received_at: new Date(now - 4e5).toISOString() }
    ];
  } else {
    const query = new URLSearchParams({
      select: "page,device,received_at,os:metadata->>os",
      event_name: "eq.page_view",
      received_at: "gte." + new Date(now - 30 * 6e4).toISOString(),
      or: "(metadata->>environment.is.null,metadata->>environment.neq.local-preview)",
      order: "received_at.desc,id.desc",
      limit: "3"
    });
    const response = await portfolioRestResponse("portfolio_activity?" + query);
    if (!response.ok) throw new Error("Recent page views unavailable");
    rows = await response.json();
  }
  return { rows: rows.map(({ page, device, os, received_at }) => ({
    page,
    device,
    os: os || null,
    received_at,
    title: contentItems.get(page)?.title || (page === "/" ? "Home" : "")
  })) };
}
async function briefFunnel(period, demo) {
  if (demo) {
    const scale = period.days === 7 ? 1 : 4;
    return [
      { device: "mobile", visits: 36, contact: 12, started: 5, received: 2 },
      { device: "desktop", visits: 22, contact: 9, started: 5, received: 3 },
      { device: "tablet", visits: 4, contact: 2, started: 1, received: 0 }
    ].map((row) => ({ device: row.device, visits: row.visits * scale, contact: row.contact * scale, started: row.started * scale, received: row.received * scale }));
  }
  const response = await portfolioRestResponse("rpc/portfolio_brief_funnel", "POST", { p_start: period.start, p_end: period.end });
  if (!response.ok) throw new Error("Contact funnel unavailable");
  return await response.json();
}

// app/insights/content.ts
var receiptArgs = (period) => ({
  p_start: period.start,
  p_end: period.end,
  p_catalogue: contentPaths
});
async function receiptCounts(period, demo) {
  let counts = null;
  if (demo) {
    const examples = demoEnquiries().rows;
    counts = {};
    for (const row of examples) {
      const day = muscatDate(new Date(row.created_at));
      if (row.status === "spam" || day < period.start || day > period.end) continue;
      const details = row.details;
      const path = details.source_path || details.source_page || "";
      const bucket = contentPaths[path] || "unassigned";
      counts[bucket] = (counts[bucket] || 0) + 1;
    }
  } else {
    try {
      const response = await portfolioRestResponse("rpc/portfolio_content_counts", "POST", receiptArgs(period));
      if (response.ok) counts = await response.json();
    } catch {
    }
  }
  return counts;
}
async function contentLibrary(period, demo) {
  const counts = await receiptCounts(period, demo);
  return {
    period,
    items: [...contentItems.values()],
    sections: sectionNames,
    counts,
    ...demo ? { aliases: contentPaths } : {}
  };
}
var keys = ["views", "entries", "contacts", "search"];
function cutoff(period, lag) {
  const date = /* @__PURE__ */ new Date(muscatDate() + "T12:00:00Z");
  date.setUTCDate(date.getUTCDate() - lag);
  return [period.end, date.toISOString().slice(0, 10)].sort()[0];
}
async function itemMetrics(period, path, token, demo, selected = keys) {
  const gaEnd = cutoff(period, 1), searchEnd = cutoff(period, 3);
  const paths = Object.entries(contentPaths).filter(([alias, key]) => key === path && !alias.includes("#")).map(([key]) => key);
  const variants = [...new Set(paths.flatMap((p) => p === "/" ? [p] : [p, p.slice(0, -1)]))];
  const config = configuration(), deadline = AbortSignal.timeout(12e3);
  async function metric(key) {
    const end = key === "search" ? searchEnd : gaEnd;
    if (!paths.length) return { value: null, status: "shared" };
    if (end < period.start) return { value: null, status: "unreported" };
    if (demo) {
      const seed = Array.from(path).reduce((n, c) => n + c.charCodeAt(0), 0);
      if (key === "search" && path.startsWith("/ar/")) return { value: null, status: "unreported" };
      return {
        value: Math.floor(
          (seed % 139 + 1) * period.days * { views: 0.74, entries: 0.31, contacts: 0.012, search: 0.16 }[key]
        ),
        status: "reported"
      };
    }
    if (!token) return { value: null, status: "unavailable" };
    try {
      if (key === "search") {
        const escaped = variants.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
        const request2 = {
          startDate: period.start,
          endDate: end,
          type: "web",
          dataState: "final",
          dimensions: [],
          dimensionFilterGroups: [
            {
              filters: [
                {
                  dimension: "page",
                  operator: "includingRegex",
                  expression: "^https?://(www\\.)?hisanali\\.com(" + escaped.join("|") + ")(\\?.*)?$"
                }
              ]
            }
          ]
        };
        const result2 = await googlePost(
          `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(config.site)}/searchAnalytics/query`,
          request2,
          token,
          deadline
        );
        const value2 = result2.rows?.[0]?.clicks;
        return Number.isFinite(value2) ? { value: value2, status: "reported" } : { value: null, status: "unreported" };
      }
      const filter = (fieldName, values) => ({ filter: { fieldName, inListFilter: { values } } });
      const expressions = [
        filter("hostName", ["hisanali.com", "www.hisanali.com"]),
        filter(key === "entries" ? "landingPage" : "pagePath", variants)
      ];
      if (key === "contacts") expressions.push(filter("eventName", ["lead_whatsapp", "lead_email", "lead_phone"]));
      const request = {
        dateRanges: [{ startDate: period.start, endDate: end }],
        metrics: [{ name: { views: "screenPageViews", entries: "sessions", contacts: "eventCount" }[key] }],
        dimensionFilter: { andGroup: { expressions } }
      };
      const result = await googlePost(
        `https://analyticsdata.googleapis.com/v1beta/properties/${config.property}:runReport`,
        request,
        token,
        deadline
      );
      const partial = !!(result.metadata?.subjectToThresholding || result.metadata?.samplingMetadatas?.length || result.metadata?.dataLossFromOtherRow);
      const raw = result.rows?.[0]?.metricValues?.[0]?.value;
      if (raw == null) {
        if (partial) return { value: null, status: "partial" };
        const emptyReport = !result.rows?.length && result.metricHeaders?.[0]?.name === request.metrics[0].name;
        return emptyReport ? { value: 0, status: "reported" } : { value: null, status: "unavailable" };
      }
      const value = Number(raw);
      return Number.isFinite(value) ? { value, status: partial ? "partial" : "reported" } : { value: null, status: "unavailable" };
    } catch {
      return { value: null, status: "unavailable" };
    }
  }
  const results = await Promise.all(selected.map(metric));
  return {
    metrics: Object.fromEntries(selected.map((key, i) => [key, results[i]])),
    gaEnd,
    searchEnd,
    start: period.start,
    paths
  };
}
async function topEnquiryPages(period, token, demo) {
  const counts = await receiptCounts(period, demo);
  if (!counts) throw new Error("Page attribution unavailable");
  const ranked = Object.entries(counts).filter(([path, total]) => contentItems.has(path) && total > 0).sort(([a, x], [b, y]) => y - x || a.localeCompare(b));
  const pages2 = await Promise.all((demo ? ranked : ranked.slice(0, 3)).map(async ([path, total]) => {
    const { metrics } = await itemMetrics(period, path, token, demo, ["views"]);
    return { path, title: contentItems.get(path).title, total, views: metrics.views };
  }));
  return {
    period,
    gaEnd: cutoff(period, 1),
    pages: pages2,
    unassigned: counts.unassigned || 0,
    ...demo ? { aliases: contentPaths } : {}
  };
}

// app/insights/content-shell.ts
function contentShell(mode) {
  return workspaceStart(mode, "content") + `
<div class="library-heading"><div><nav id="trail" aria-label="Content breadcrumb"></nav><h1 id="library-title" tabindex="-1">Content</h1><p id="period-label"></p></div><div class="library-controls"><label><span class="sr">Reporting period</span><select id="content-period"><option value="7">Last 7 days</option><option value="28" selected>Last 28 days</option><option value="90">Last 90 days</option></select></label><button id="reload-content" class="secondary" aria-label="Refresh content" title="Refresh content"><i data-icon="refresh"></i></button></div></div>
<p id="coverage" role="status" hidden></p><div id="summary"></div><div id="browse-tools" hidden><label class="search"><i data-icon="search"></i><input id="content-search" type="search" maxlength="100" placeholder="Find a page, tool or template" aria-label="Search content"></label></div><div id="library" aria-busy="true"><p class="empty">Loading content\u2026</p></div><p id="announcement" role="status" class="sr"></p>
</main></div></body></html>`;
}

// app/insights/demo.ts
var countryNames = { OM: "Oman", AE: "United Arab Emirates", SA: "Saudi Arabia", QA: "Qatar", KW: "Kuwait", BH: "Bahrain", IN: "India" };
function demoReports(filters) {
  const ga = periods(filters.days, 1, /* @__PURE__ */ new Date(), filters.through), search = periods(filters.days, 3, /* @__PURE__ */ new Date(), filters.through);
  const scale = (filters.country ? 0.57 : 1) * (filters.device ? 0.64 : 1);
  const daily = Array.from({ length: filters.days }, (_, i) => {
    const date = /* @__PURE__ */ new Date(ga.startDate + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() + i);
    const sessions2 = Math.round((94 + i * 0.9 + 32 * Math.sin(i * 0.8) + (i % 7 === 4 ? 41 : 0)) * scale);
    return { date: date.toISOString().slice(0, 10).replaceAll("-", ""), sessions: sessions2, activeUsers: Math.round(sessions2 * 0.82), screenPageViews: Math.round(sessions2 * 1.83) };
  });
  const sessions = daily.reduce((total, row) => total + row.sessions, 0), views = daily.reduce((total, row) => total + row.screenPageViews, 0);
  const split = (total, shares2) => {
    let used = 0;
    return shares2.map((share, i) => {
      const value = i === shares2.length - 1 ? total - used : Math.round(total * share);
      used += value;
      return value;
    });
  };
  const datasets = {};
  const add = (id, rows) => {
    datasets[id] = { rows, status: "ok" };
  };
  const growth = [1.19, 1.42, 0.86, 1.05, 2.1, 0.74, 1.3, 0.95, 1.6];
  const summary = { activeUsers: Math.round(sessions * 0.76), newUsers: Math.round(sessions * 0.61), sessions, engagedSessions: Math.round(sessions * 0.682), screenPageViews: views, engagementRate: 0.682, userEngagementDuration: sessions * 74, averageSessionDuration: 118.4, screenPageViewsPerSession: views / sessions, bounceRate: 0.318 };
  add("summary", [summary]);
  add("previous", [{ ...summary, activeUsers: Math.round(summary.activeUsers / 1.16), newUsers: Math.round(summary.newUsers / 1.22), sessions: Math.round(sessions / 1.19), screenPageViews: Math.round(views / 1.14), engagementRate: 0.632, averageSessionDuration: 104.2, screenPageViewsPerSession: 1.76, bounceRate: 0.368 }]);
  add("daily", daily);
  add("dailyPrevious", daily.map((row, i) => {
    const date = /* @__PURE__ */ new Date(ga.previousStart + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() + i);
    return { date: date.toISOString().slice(0, 10).replaceAll("-", ""), sessions: Math.round(Number(row.sessions) / 1.19) };
  }));
  const breakdown = (id, field2, labels, shares2, extra = () => ({})) => {
    const counts2 = split(sessions, shares2);
    add(id, counts2.map((count, i) => ({ [field2]: labels[i], ...extra(i), sessions: count, activeUsers: Math.round(count * 0.83), engagementRate: 0.54 + i * 0.035 })));
    return counts2;
  };
  const previousOf = (id, field2, labels, counts2, extra = () => ({})) => add(id, counts2.map((count, i) => ({ [field2]: labels[i], ...extra(i), sessions: Math.round(count / growth[i % growth.length]) })));
  const channelLabels = ["Organic Search", "Direct", "Organic Social", "Referral", "Paid Search"];
  previousOf("channelsPrevious", "sessionDefaultChannelGroup", channelLabels, breakdown("channels", "sessionDefaultChannelGroup", channelLabels, [0.48, 0.24, 0.14, 0.09, 0.05]));
  const sourceLabels = ["google / organic", "(direct) / (none)", "instagram / social", "linkedin.com / referral", "google / cpc", "chatgpt.com / referral"];
  previousOf("sourcesPrevious", "sessionSourceMedium", sourceLabels, breakdown("sources", "sessionSourceMedium", sourceLabels, [0.46, 0.24, 0.14, 0.08, 0.05, 0.03]));
  const countryIds = filters.country ? [filters.country] : ["OM", "AE", "SA", "IN", "QA", "GB", "US", "KW", "BH", "DE"];
  const countryLabels = countryIds.map((id) => countryNames[id] || { GB: "United Kingdom", US: "United States", DE: "Germany" }[id]);
  const countryShares = filters.country ? [1] : [0.5, 0.14, 0.1, 0.09, 0.04, 0.04, 0.03, 0.02, 0.02, 0.02];
  previousOf("countriesPrevious", "country", countryLabels, breakdown("countries", "country", countryLabels, countryShares, (i) => ({ countryId: countryIds[i] })), (i) => ({ countryId: countryIds[i] }));
  breakdown("regions", "region", ["Muscat", "Dubai", "Riyadh Region", "Kerala", "Al Batinah North", "Doha"], [0.36, 0.14, 0.1, 0.09, 0.18, 0.13], (i) => ({ country: ["Oman", "United Arab Emirates", "Saudi Arabia", "India", "Oman", "Qatar"][i] }));
  const cities = [["Muscat", "Oman", "OM"], ["Seeb", "Oman", "OM"], ["Dubai", "United Arab Emirates", "AE"], ["Riyadh", "Saudi Arabia", "SA"], ["Sohar", "Oman", "OM"], ["Kozhikode", "India", "IN"], ["Doha", "Qatar", "QA"], ["London", "United Kingdom", "GB"], ["Abu Dhabi", "United Arab Emirates", "AE"], ["Bengaluru", "India", "IN"]];
  breakdown("cities", "city", cities.map((c) => c[0]), [0.3, 0.12, 0.11, 0.09, 0.08, 0.07, 0.06, 0.06, 0.06, 0.05], (i) => ({ country: cities[i][1], countryId: cities[i][2] }));
  breakdown("devices", "deviceCategory", filters.device ? [filters.device] : ["mobile", "desktop", "tablet"], filters.device ? [1] : [0.64, 0.32, 0.04]);
  breakdown("browsers", "browser", ["Chrome", "Safari", "Edge", "Firefox", "Samsung Internet"], [0.55, 0.29, 0.08, 0.04, 0.04]);
  breakdown("os", "operatingSystem", ["Android", "iOS", "Windows", "Macintosh", "Linux"], [0.41, 0.3, 0.19, 0.08, 0.02]);
  breakdown("campaigns", "sessionCampaignName", ["(organic)", "(direct)", "portfolio-launch", "oman-seo-guide"], [0.48, 0.24, 0.18, 0.1]);
  add("languages", split(sessions, [0.74, 0.15, 0.04, 0.04, 0.03]).map((count, i) => ({ language: ["English", "Arabic", "Hindi", "Malayalam", "French"][i], sessions: count, activeUsers: Math.round(count * 0.82) })));
  add("newReturning", split(sessions, [0.63, 0.37]).map((count, i) => ({ newVsReturning: ["new", "returning"][i], sessions: count, activeUsers: Math.round(count * (i ? 0.55 : 0.9)), engagementRate: i ? 0.78 : 0.62 })));
  add("hourly", Array.from({ length: 7 * 24 }, (_, i) => {
    const day = Math.floor(i / 24), hour = i % 24;
    const curve = Math.max(0.05, Math.exp(-((hour - 10) ** 2) / 8) + 0.8 * Math.exp(-((hour - 21) ** 2) / 6) + 0.12);
    return { dayOfWeek: String(day), hour: String(hour).padStart(2, "0"), sessions: Math.round(sessions / 168 * curve * (day === 5 ? 0.55 : day === 6 ? 0.75 : 1.12) * 1.6) };
  }));
  add("ageGroups", split(summary.activeUsers, [0.09, 0.38, 0.29, 0.14, 0.07, 0.03]).map((activeUsers, i) => ({ userAgeBracket: ["18-24", "25-34", "35-44", "45-54", "55-64", "65+"][i], activeUsers })));
  add("genders", split(summary.activeUsers, [0.66, 0.34]).map((activeUsers, i) => ({ userGender: ["male", "female"][i], activeUsers })));
  add("interests", ["Technology/Technophiles", "Business Professionals", "Shoppers/Value Shoppers", "Media & Entertainment/Movie Lovers", "Travel/Business Travelers", "Food & Dining/Coffee Shop Regulars", "Sports & Fitness/Health & Fitness Buffs", "Lifestyles & Hobbies/Business Professionals"].map((brandingInterest, i) => ({ brandingInterest, activeUsers: Math.round(summary.activeUsers * (0.34 - i * 0.035)) })));
  breakdown("brands", "mobileDeviceBranding", ["Apple", "Samsung", "Xiaomi", "Huawei", "Google", "OnePlus"], [0.42, 0.27, 0.12, 0.08, 0.06, 0.05]);
  breakdown("screens", "screenResolution", ["390x844", "1920x1080", "393x873", "1536x864", "412x915", "1440x900"], [0.24, 0.2, 0.17, 0.15, 0.13, 0.11]);
  add("firstSources", split(summary.activeUsers, [0.47, 0.26, 0.13, 0.09, 0.05]).map((activeUsers, i) => ({ firstUserSourceMedium: ["google / organic", "(direct) / (none)", "instagram / social", "linkedin.com / referral", "chatgpt.com / referral"][i], newUsers: Math.round(activeUsers * 0.8), activeUsers })));
  add("referrers", ["https://www.google.com/", "https://www.linkedin.com/", "https://l.instagram.com/", "https://chatgpt.com/", "https://www.bing.com/", "https://hisanali.com/", "https://www.facebook.com/", "https://duckduckgo.com/"].map((pageReferrer, i) => ({ pageReferrer, screenPageViews: Math.round(views * [0.3, 0.07, 0.06, 0.04, 0.03, 0.25, 0.02, 0.01][i]), activeUsers: Math.round(summary.activeUsers * [0.32, 0.06, 0.06, 0.04, 0.02, 0.2, 0.02, 0.01][i]) })));
  add("journeys", ["google / organic", "(direct) / (none)", "instagram / social", "linkedin.com / referral"].flatMap((source, i) => ["/", "/seo-expert-oman/", "/gcc/", "/blog/hire-digital-marketer-oman/"].map((landingPage, j) => ({ sessionSourceMedium: source, landingPage, sessions: Math.round(sessions * [0.46, 0.24, 0.14, 0.08][i] * [0.3, 0.35, 0.2, 0.15][(i + j) % 4]), engagementRate: 0.55 + (i * 3 + j) % 7 * 0.04 }))).sort((a, b) => b.sessions - a.sessions));
  const paths = ["/", "/seo-expert-oman/", "/gcc/", "/blog/hire-digital-marketer-oman/", "/contact/", "/resources/oman-marketing-calendar-2027/"];
  const shares = [0.29, 0.23, 0.18, 0.14, 0.1, 0.06];
  const pageViews = split(views, shares);
  add("pages", pageViews.map((count, i) => ({ pagePath: paths[i], screenPageViews: count, activeUsers: Math.round(count / 1.4), userEngagementDuration: count * (39 + i * 7) })));
  add("pagesPrevious", pageViews.map((count, i) => ({ pagePath: paths[i], screenPageViews: Math.round(count / growth[(i + 2) % growth.length]) })));
  add("landing", split(sessions, shares).map((count, i) => ({ landingPage: paths[i], sessions: count, engagementRate: 0.61 + i * 0.025, bounceRate: 0.39 - i * 0.025 })));
  const counts = [Math.round(sessions * 0.021), Math.round(sessions * 7e-3), Math.round(sessions * 4e-3), Math.round(sessions * 3e-3), Math.round(sessions * 0.024), Math.round(sessions * 0.016), Math.round(sessions * 9e-3)];
  add("events", trackedEvents.map((eventName, i) => ({ eventName, eventCount: counts[i], totalUsers: Math.round(counts[i] * 0.84) })));
  add("eventsPrevious", trackedEvents.map((eventName, i) => ({ eventName, eventCount: Math.round(counts[i] * 0.78) })));
  add("allEvents", [["page_view", views], ["user_engagement", Math.round(sessions * 1.4)], ["session_start", sessions], ["scroll", Math.round(views * 0.46)], ["first_visit", summary.newUsers], ["click", Math.round(sessions * 0.21)], ...trackedEvents.map((name, i) => [name, counts[i]])].map(([eventName, eventCount]) => ({ eventName, eventCount, totalUsers: Math.round(Number(eventCount) * 0.7) })).sort((a, b) => Number(b.eventCount) - Number(a.eventCount)));
  add("eventsToday", [{ eventName: "lead_whatsapp", eventCount: 2 }, { eventName: "cta_contact", eventCount: 3 }, { eventName: "file_download", eventCount: 1 }]);
  add("eventsLastSeen", trackedEvents.filter((name) => name !== "lead_phone").map((eventName, i) => ({ eventName, date: ga.endDate.replaceAll("-", ""), eventCount: 1 + i })));
  const leadCount = counts.slice(0, contacts.length).reduce((a, b) => a + b, 0);
  add("leadDaily", split(leadCount, daily.map((row) => row.sessions / sessions)).map((eventCount, i) => ({ date: daily[i].date, eventCount })));
  add("leadPages", contacts.flatMap((eventName, i) => split(counts[i], shares).map((eventCount, j) => ({ pagePath: paths[j], eventName, eventCount }))));
  add("leadSources", contacts.flatMap((eventName, i) => split(counts[i], [0.52, 0.28, 0.2]).map((eventCount, j) => ({ sessionSourceMedium: ["google / organic", "(direct) / (none)", "instagram / social"][j], eventName, eventCount }))));
  const clicks = Math.round(sessions * 0.52), impressions = Math.round(clicks / 0.047);
  add("searchSummary", [{ clicks, impressions, ctr: clicks / impressions, position: 12.4 }]);
  add("searchPrevious", [{ clicks: Math.round(clicks / 1.24), impressions: Math.round(impressions / 1.17), ctr: 0.044, position: 15.1 }]);
  add("searchDaily", split(clicks, daily.map((row) => row.sessions / sessions)).map((count, i) => {
    const date = /* @__PURE__ */ new Date(search.startDate + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() + i);
    return { date: date.toISOString().slice(0, 10), clicks: count, impressions: Math.round(count / 0.047) };
  }));
  const searchRows = (field2, labels, previous = false) => labels.map((label, i) => {
    const position = [3.1, 6.8, 1.2, 9.4, 14.2, 7.6, 18.5, 11.3, 4.4, 22.8][i % 10], ctr = [0.12, 0.028, 0.41, 0.018, 9e-3, 0.022, 6e-3, 0.011, 0.07, 4e-3][i % 10];
    const shown = Math.round(impressions * [0.08, 0.14, 0.02, 0.12, 0.09, 0.07, 0.1, 0.06, 0.04, 0.05][i % 10]), count = Math.round(shown * ctr);
    const factor = previous ? growth[(i + 4) % growth.length] : 1;
    return { [field2]: label, clicks: Math.round(count / factor), impressions: Math.round(shown / factor), ctr, position: previous ? position + 2.4 - i % 3 : position };
  });
  const queries = ["digital marketing consultant oman", "seo expert oman", "hisan ali", "digital marketer muscat", "gcc digital marketing", "google ads agency oman", "social media marketing oman", "freelance marketer muscat", "oman marketing calendar 2027", "website design oman"];
  add("queries", searchRows("query", queries));
  add("queriesPrevious", searchRows("query", queries, true));
  add("searchPages", searchRows("page", paths.map((path) => "https://hisanali.com" + path)));
  add("searchPagesPrevious", searchRows("page", paths.map((path) => "https://hisanali.com" + path), true));
  add("searchCountries", searchRows("country", filters.country ? [filters.country] : ["omn", "are", "sau", "ind"]));
  add("searchDevices", searchRows("device", filters.device ? [filters.device] : ["MOBILE", "DESKTOP", "TABLET"]));
  return { mode: "demo", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), filters, periods: { ga, search }, datasets };
}
function demoRealtime() {
  const datasets = {};
  const add = (id, rows) => {
    datasets[id] = { status: "ok", rows };
  };
  add("realtime", [{ activeUsers: 9, screenPageViews: 27, eventCount: 74 }]);
  add("liveMinutes", [{ minutesAgo: "01", activeUsers: 3, eventCount: 12 }, { minutesAgo: "02", activeUsers: 2, eventCount: 10 }, { minutesAgo: "06", activeUsers: 3, eventCount: 17 }, { minutesAgo: "09", activeUsers: 1, eventCount: 4 }, { minutesAgo: "12", activeUsers: 2, eventCount: 15 }, { minutesAgo: "18", activeUsers: 2, eventCount: 12 }, { minutesAgo: "23", activeUsers: 1, eventCount: 6 }, { minutesAgo: "26", activeUsers: 1, eventCount: 10 }]);
  add("livePages", [{ unifiedScreenName: "Hisan Ali \u2014 Digital Marketing Consultant", screenPageViews: 12, activeUsers: 5 }, { unifiedScreenName: "SEO Expert Oman", screenPageViews: 8, activeUsers: 3 }, { unifiedScreenName: "GCC Digital Marketing", screenPageViews: 4, activeUsers: 2 }, { unifiedScreenName: "Contact", screenPageViews: 3, activeUsers: 1 }]);
  add("liveEvents", [{ eventName: "page_view", eventCount: 27 }, { eventName: "user_engagement", eventCount: 22 }, { eventName: "scroll", eventCount: 15 }, { eventName: "lead_whatsapp", eventCount: 5 }, { eventName: "lead_email", eventCount: 2 }]);
  add("liveCountries", [{ country: "Oman", countryId: "OM", activeUsers: 5 }, { country: "United Arab Emirates", countryId: "AE", activeUsers: 2 }, { country: "India", countryId: "IN", activeUsers: 1 }, { country: "United Kingdom", countryId: "GB", activeUsers: 1 }]);
  add("liveCities", [{ city: "Muscat", country: "Oman", countryId: "OM", activeUsers: 3 }, { city: "Seeb", country: "Oman", countryId: "OM", activeUsers: 1 }, { city: "Sohar", country: "Oman", countryId: "OM", activeUsers: 1 }, { city: "Dubai", country: "United Arab Emirates", countryId: "AE", activeUsers: 2 }, { city: "Kozhikode", country: "India", countryId: "IN", activeUsers: 1 }, { city: "London", country: "United Kingdom", countryId: "GB", activeUsers: 1 }]);
  add("liveDevices", [{ deviceCategory: "mobile", activeUsers: 6 }, { deviceCategory: "desktop", activeUsers: 3 }]);
  return { mode: "demo", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), datasets };
}

// app/insights/activity.ts
async function database(rpc, body) {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Activity storage is not configured.");
  const response = await fetch(`${url}/rest/v1/rpc/${rpc}`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(8e3), cache: "no-store" });
  if (!response.ok) throw new Error("Activity storage is temporarily unavailable.");
  return response.json();
}
async function loadActivity() {
  return database("portfolio_read_activity", {});
}
async function loadJourneys(visit) {
  if (visit && !/^[0-9a-f-]{36}$/i.test(visit)) throw new Error("Invalid visit.");
  return database("portfolio_read_journeys", { visit });
}

// app/insights/inbox-shell.ts
function inboxShell(mode, followups = false, scope, mail = false) {
  const demo = mode === "demo";
  const name = followups ? "Follow-ups" : "Enquiries";
  const filters = followups ? [
    ["due", "Due now"],
    ["overdue", "Overdue"],
    ["today", "Today"],
    ["upcoming", "Upcoming"],
    ["scheduled", "All"]
  ] : [
    ["open", "Open"],
    ["needs-reply", "Reply first"],
    ["quotes", "Quoted"],
    ["due", "Due"],
    ["closed", "Closed"],
    ["all", "All"]
  ];
  const scopeName = scope?.report ? { receipts: "Submitted briefs", won: "Recorded wins", lost: "Recorded losses" }[scope.report] : scope?.source === "unassigned" ? "Unassigned" : contentItems.get(scope?.source || "")?.title;
  const escaped = (text2) => text2.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const sourceLink = scope ? "/admin/?" + new URLSearchParams({
    ...scope.source ? { view: "content", item: scope.source } : { view: "overview" },
    days: String(scope.days),
    through: scope.end,
    ...demo ? { demo: "1" } : {}
  }) : "";
  return workspaceStart(mode, followups ? "followups" : "enquiries") + `
${scope ? '<p class="source-scope"><a href="' + escaped(sourceLink) + '"><i data-ui-arrow="left" aria-hidden="true"></i> ' + escaped(scope?.report ? "Overview" : scopeName || "Content") + "</a> \xB7 " + (scope.report ? escaped(scopeName || "") + " \xB7 " : "") + scope.start + " \u2013 " + scope.end + " \xB7 Muscat</p>" : ""}
<div class="heading"><div><h1>${followups ? "Follow-ups" : "Enquiries"}</h1><p id="count" role="status">Loading enquiries\u2026</p></div><button type="button" id="refresh" class="icon-pill" aria-label="Refresh"><i data-icon="refresh"></i></button></div>
${followups ? "" : `<div class="counters" aria-label="Enquiry counters"><button type="button" class="counter c-orange" data-filter="needs-reply"><span>To reply</span><b data-count="needs-reply">\u2013</b></button><button type="button" class="counter c-yellow" data-filter="due"><span>Follow-ups due</span><b data-count="due">\u2013</b></button><button type="button" class="counter c-black" data-filter="quotes"><span>Quoted</span><b data-count="quotes">\u2013</b></button></div>`}
<p id="warning" role="status" hidden></p>
<div class="columns" id="columns"><section class="queue panel" aria-label="Enquiry list"><div class="queue-tools"><label class="search"><i data-icon="search"></i><input id="search" type="search" maxlength="100" placeholder="Search ${name.toLowerCase()}" aria-label="Search ${name.toLowerCase()}" autocomplete="off"></label>
<div class="filters" aria-label="Filter enquiries">${filters.map(([key, label], i) => `<button type="button" data-filter="${key}" aria-pressed="${i === 0}">${label}</button>`).join("")}<label class="specific" ${followups ? "hidden" : ""}><span class="sr">Status filter</span><select id="status-filter"><option value="">Status</option>${["New", "Read", "Contacted", "Qualified", "Won", "Lost", "Spam"].map((s) => `<option value="${s.toLowerCase()}">${s}</option>`).join("")}</select></label></div></div>
<div id="rows" aria-busy="true"><p class="empty">Loading enquiries\u2026</p></div><div id="paging" class="paging" hidden><button id="prev" type="button">Previous</button><span id="page-label"></span><button id="next" type="button">Next</button></div></section>
<span class="sr" id="reader-status" role="status"></span><section id="detail" class="detail panel" aria-label="Selected enquiry"><p class="empty">Select an enquiry to read its brief.</p></section></div>
<footer><div><span id="fresh"></span><small class="export-coverage">CSV includes contact details and private notes across all matching pages.</small><small class="shortcuts">Keys: J / K next \xB7 previous, R reply, F follow-up, / search</small></div><button id="export" type="button" disabled>Export matching enquiries</button></footer></main></div>
<dialog id="quick-reply" aria-labelledby="quick-title" data-mail="${mail ? "ready" : "off"}">
<div class="quick-head"><h2 id="quick-title">Reply</h2><button type="button" id="quick-close" aria-label="Close reply"><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" stroke="currentColor" stroke-width="1.8"><path d="m5 5 10 10M15 5 5 15"/></svg></button></div>
<p id="quick-person" dir="auto"></p>
<label>Reply via<select id="quick-channel"><option>Email</option><option>WhatsApp</option><option value="copy">Copy for another app</option></select></label>
<p id="quick-recipient"></p>
<label id="quick-subject-field">Subject<input id="quick-subject" type="text" maxlength="200" autocomplete="off" dir="auto"></label>
<div class="quick-options"><label>Template<select id="quick-template"><option value="brief">Request a brief</option><option value="call">Arrange a call</option><option value="quote">Follow up on a quote</option></select></label>
<label>Language<select id="quick-language"><option value="en" lang="en">English</option><option value="ar" lang="ar">\u0627\u0644\u0639\u0631\u0628\u064A\u0629</option></select></label></div>
<label>Message<textarea id="quick-message" maxlength="5000" rows="8"></textarea></label>
<p id="quick-mail-note" class="quick-mail-note" hidden></p>
<div class="quick-send"><button type="button" class="primary" id="quick-gmail" hidden>Send from my Gmail</button><a class="primary" id="quick-open" rel="noopener noreferrer" referrerpolicy="no-referrer"></a><button type="button" id="quick-copy" class="secondary">Copy text</button></div>
<p role="status" id="quick-feedback"></p><button type="button" class="secondary" id="quick-record" hidden>Record sent reply</button>
</dialog>
<dialog id="editor" aria-labelledby="editor-title"><form id="edit-form"><h2 id="editor-title">Update enquiry</h2><p id="edit-person"></p><label id="status-field">Status<select id="edit-status">${["New", "Read", "Contacted", "Qualified", "Won", "Lost", "Spam"].map((s) => `<option value="${s.toLowerCase()}">${s}</option>`).join("")}</select></label><label id="note-field">Add a private note<textarea id="notes" maxlength="2000" rows="5"></textarea></label>
<fieldset id="quote-field" class="quote-fields" hidden><legend class="sr">Quote details</legend><div class="quote-money"><label>Amount<input id="quote-amount" inputmode="decimal" type="text" required maxlength="22" dir="ltr" autocomplete="off"></label><label>Currency<select id="quote-currency">${Object.entries(quoteCurrencies).map(([code, digits]) => `<option data-decimals="${digits}">${code}</option>`).join("")}</select></label></div>
<label>Date sent \xB7 Muscat<input id="quote-sent" type="date" required></label><label>Next follow-up (optional)<input id="quote-followup" type="date"></label><small id="quote-existing"></small></fieldset>
<label id="action-field" hidden>Next action<input id="next-action" maxlength="200" autocomplete="off"></label><label id="date-field" hidden>Due date \xB7 Muscat<input id="due-on" type="date"></label>
<label id="channel-field" hidden>Reply channel<select id="reply-channel">${["Email", "WhatsApp", "Phone", "Other"].map((v) => `<option>${v}</option>`).join("")}</select></label>
<fieldset id="sent-field" hidden><legend>Sent at \xB7 Muscat</legend><label>Reply date<input id="sent-date" type="date"></label><div class="reply-clock" id="reply-clock" hidden><label>Hour<select id="sent-hour">${Array.from({ length: 12 }, (_, i) => `<option>${i + 1}</option>`).join("")}</select></label><label>Minute<input id="sent-minute" type="number" min="0" max="59" step="1" inputmode="numeric" required></label><label>AM/PM<select id="sent-period"><option>AM</option><option>PM</option></select></label></div><small>Leave the date blank to record the current time.</small></fieldset><p id="dialog-hint"></p><p id="edit-error" role="alert"></p><div class="actions"><button class="secondary" type="button" id="cancel-edit">Cancel</button><button class="primary" type="submit" id="save-edit">Save changes</button></div></form></dialog>
<div class="toast" id="toast" role="status"></div></body></html>`;
}

// app/insights/settings-shell.ts
var chevron = '<svg class="s-chev" viewBox="0 0 20 20" aria-hidden="true"><path d="m8 5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var icon = (path, tone) => `<span class="s-ico ${tone}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
var icons = {
  bell: "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0",
  plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
  sheet: "M5 3h14v18H5zM5 9h14M5 15h14M11 3v18",
  pulse: "M3 12h4l2-6 4 12 2-6h6",
  phone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  inbox: "M3 13h5l1 3h6l1-3h5M5 5h14l2 8v6H3v-6z",
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"
};
var toggle = (pref, title, hint, tone, glyph) => `<label class="s-row s-switch-row">${icon(glyph, tone)}<span class="s-text"><b>${title}</b><small>${hint}</small></span><input type="checkbox" role="switch" class="s-switch" data-pref="${pref}"></label>`;
function settingsShell(mode, mailReady = false) {
  const demo = mode === "demo";
  const suffix = demo ? "&amp;demo=1" : "";
  const email = demo ? "Fictional preview" : escapeHtml(configuration().email);
  const account = `<section class="s-card s-account"><img class="s-avatar" src="/desk/img/avatar.webp" alt=""><div class="s-who"><b>Hisan Ali</b><small>${email}</small></div>${demo ? '<a class="s-pill" href="/admin/">Exit preview</a>' : '<form action="/admin/logout/" method="post"><button class="s-pill" type="submit">Sign out</button></form>'}</section>`;
  const mail = mailReady ? `<section class="s-card s-mail is-ready" aria-labelledby="mail-title"><div class="s-mail-head">${icon(icons.mail, "t-white")}<div><h2 id="mail-title">Email replies</h2><p>Ready. Replies you write in the admin are sent from your Gmail.</p></div><span class="s-badge">On</span></div></section>` : `<section class="s-card s-mail" aria-labelledby="mail-title"><div class="s-mail-head">${icon(icons.mail, "t-white")}<div><h2 id="mail-title">Email replies</h2><p>Not set up yet. Until then, Reply opens your email app.</p></div><span class="s-badge">Off</span></div>
<ol class="s-steps"><li><span>Turn on the Gmail API in your Google Cloud project.</span></li><li><span>Add the <b>gmail.send</b> permission on the consent screen.</span></li><li><span>Sign in again and allow \u201CSend email on your behalf\u201D.</span></li></ol>${demo ? "" : '<a class="s-pill s-pill-dark" href="/admin/login/?view=settings">Sign in again</a>'}</section>`;
  return workspaceStart(mode, "settings") + `
<div class="page-head s-head"><h1>Settings</h1></div>
<div class="s-grid">
<div class="s-col">
${account}
${mail}
<section class="s-card" aria-labelledby="theme-title"><h2 id="theme-title" class="s-title">Appearance</h2>
<div class="s-segment" role="radiogroup" aria-label="Theme on this device">
<label><input type="radio" name="admin-theme" value="system"><span>Auto</span></label><label><input type="radio" name="admin-theme" value="light"><span>Light</span></label><label><input type="radio" name="admin-theme" value="dark"><span>Dark</span></label></div>
<p class="s-note">Auto follows your phone\u2019s setting.</p></section>
</div>
<div class="s-col">
<section class="s-card" id="visit-alerts" aria-labelledby="notification-title"><h2 id="notification-title" class="s-title">Notifications</h2>
<p id="alerts-status" class="s-note" role="status">Checking this device\u2026</p>
<fieldset id="alerts-options" class="s-list" hidden><legend class="sr">Notifications on this device</legend>
${toggle("enquiries", "New enquiries", "Opens the brief they sent.", "t-orange", icons.inbox)}
${toggle("followups", "Follow-ups due", "From 9:00 AM on the due day.", "t-yellow", icons.clock)}
${toggle("visits", "Website visits", "Opens Live activity.", "t-blue", icons.eye)}
${toggle("quiet", "Quiet hours", "10 PM \u2013 8 AM. Alerts wait until morning.", "t-black", icons.moon)}</fieldset>
<div class="s-actions"><button class="s-pill" id="alerts-test" type="button" hidden>Send test alert</button><button type="button" class="s-pill" id="alerts-retry" hidden>Check again</button></div></section>
<section class="s-card" aria-labelledby="data-title"><h2 id="data-title" class="s-title">Data</h2><nav class="s-list">
<a class="s-row" href="/admin/?view=sources${suffix}">${icon(icons.plug, "t-green")}<span class="s-text"><b>Connections</b><small>Google Analytics, Search Console, enquiry storage</small></span>${chevron}</a>
<a class="s-row" href="/admin/?view=sheet${suffix}">${icon(icons.sheet, "t-purple")}<span class="s-text"><b>Response sheet</b><small>Older Google Forms replies</small></span>${chevron}</a>
<a class="s-row" href="/admin/?view=report&amp;report=sources${suffix}">${icon(icons.pulse, "t-blue")}<span class="s-text"><b>Tracking check</b><small>What is measured and how</small></span>${chevron}</a></nav></section>
<section class="s-card s-app" aria-labelledby="app-title">${icon(icons.phone, "t-black")}<div><h2 id="app-title">Use it like an app</h2><p>In Safari, tap Share, then Add to Home Screen. Notifications work only from the Home Screen app.</p></div></section>
</div>
</div></main></div><script defer src="/insights/visit-alerts.js?v=4"></script></body></html>`;
}

// app/insights/inbox.ts
var inboxPageSize = 25;
var statuses = {
  open: "in.(new,read,contacted,qualified)",
  new: "eq.new",
  closed: "in.(won,lost,spam)",
  read: "eq.read",
  contacted: "eq.contacted",
  qualified: "eq.qualified",
  won: "eq.won",
  lost: "eq.lost",
  spam: "eq.spam"
};
var searchFields = [
  "name",
  "email",
  "phone",
  "subject",
  "company",
  "service",
  "message",
  "goal",
  "source_page",
  "source_path",
  "source_name",
  "manual_contact",
  "source_id",
  "service_name",
  "service_mix",
  "market",
  "language",
  "website",
  "budget",
  "reply"
];
function exactCount(response) {
  const count = response.headers.get("content-range")?.match(/\/(\d+)$/);
  if (!count) throw new Error("Inbox count unavailable");
  return Number(count[1]);
}
function inboxScope(url) {
  const content = contentScope(url);
  if (content) return { ...content, report: void 0 };
  if (!url.searchParams.has("report")) return void 0;
  const report = url.searchParams.get("report");
  if (report !== "receipts" && report !== "won" && report !== "lost") throw new Error("Invalid report selection");
  return { ...contentPeriod(url), report, source: void 0 };
}
function inboxFilters(url) {
  const page = Number(url.searchParams.get("page") || "1");
  const scope = inboxScope(url);
  const filter = url.searchParams.get("filter") || (scope ? "all" : "open");
  const receipt = url.searchParams.get("receipt");
  const q = (url.searchParams.get("q") || "").trim();
  if (receipt !== null && !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(receipt) || !Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(page * inboxPageSize) || filter !== "all" && filter !== "needs-reply" && filter !== "quotes" && !scheduleViews.includes(filter) && !Object.hasOwn(statuses, filter) || q.length > 100)
    throw new Error("Invalid inbox filters");
  return { page, filter, q, ...receipt ? { receipt } : {}, ...scope ? { scope } : {} };
}
function filterPendingQuotes(query) {
  query.set("status", statuses.open);
  query.set("quote_sent_on", "not.is.null");
  query.set("order", "quote_sent_on.asc,created_at.asc,id.asc");
}
async function pendingQuotes() {
  const query = visibleEnquiries();
  filterPendingQuotes(query);
  query.set("select", "id,quote_amount,quote_currency,quote_sent_on,due_on,name:details->>name,subject:details->>subject");
  query.set("limit", "3");
  const response = await enquiryResponse("?" + query, "GET", void 0, "count=exact");
  if (!response.ok) throw new Error("Quotes unavailable");
  return { rows: await response.json(), total: exactCount(response) };
}
async function loadInboxPage({ page, filter, q, scope, receipt }) {
  const query = visibleEnquiries();
  if (receipt) query.set("id", "eq." + receipt);
  const scheduled = scheduleViews.includes(filter);
  const today = muscatDate();
  if (scheduled) {
    query.set("status", statuses.open);
    const dates = {
      due: "lte." + today,
      overdue: "lt." + today,
      today: "eq." + today,
      upcoming: "gt." + today,
      scheduled: "not.is.null"
    };
    query.set("due_on", dates[filter]);
  } else if (filter === "quotes") {
    filterPendingQuotes(query);
  } else if (filter === "needs-reply") {
    query.set("status", "in.(new,read)");
    query.set("first_replied_at", "is.null");
  } else if (filter !== "all") query.set("status", statuses[filter]);
  if (q) {
    const literal = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const fields = searchFields.map((key) => {
      const pattern = ["source_page", "source_path", "source_id", "service"].includes(key) ? literal.replace(/\s+/g, "[- /]+") : literal;
      return `details->>${key}.imatch.${quoted(pattern)}`;
    });
    if (/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(q)) fields.push("id.eq." + q);
    if (scheduled) fields.push("next_action.imatch." + quoted(literal));
    query.set("or", "(" + fields.join(",") + ")");
  }
  if (filter !== "quotes") query.set("order", scheduled ? "due_on.asc,created_at.desc,id.desc" : "created_at.desc,id.desc");
  query.set("limit", String(inboxPageSize));
  query.set("offset", String((page - 1) * inboxPageSize));
  let response;
  if (scope) {
    const args = { p_start: scope.start, p_end: scope.end };
    if (scope.source) {
      response = await portfolioRestResponse(
        "rpc/portfolio_content_inbox?" + query,
        "POST",
        { ...args, p_catalogue: contentPaths, p_source: scope.source },
        "count=exact"
      );
    } else if (scope.report === "receipts") {
      response = await portfolioRestResponse("rpc/portfolio_content_eligible?" + query, "POST", args, "count=exact");
    } else {
      response = await portfolioRestResponse(
        "rpc/portfolio_outcome_inbox?" + query,
        "POST",
        { ...args, p_outcome: scope.report },
        "count=exact"
      );
    }
  } else {
    response = await enquiryResponse("?" + query, "GET", void 0, "count=exact");
  }
  if (!response.ok && response.status !== 416) throw new Error("Inbox unavailable");
  const total = exactCount(response);
  return {
    rows: response.ok ? await response.json() : [],
    total,
    page,
    pageSize: inboxPageSize,
    generatedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
async function attentionRows(today, order = "priority") {
  async function read(group) {
    const query = visibleEnquiries();
    query.set("select", "id,created_at,updated_at,due_on,next_action,status,first_replied_at,details");
    if (group === "latest") {
      query.set("status", "neq.spam");
      query.set("order", "created_at.desc,id.desc");
    } else if (group === "due") {
      query.set("status", statuses.open);
      query.set("due_on", "lte." + today);
      query.set("order", "due_on.asc,created_at.asc,id.asc");
    } else {
      query.set("status", "in.(new,read)");
      query.set("first_replied_at", "is.null");
      query.set("order", "created_at.asc,id.asc");
    }
    query.set("limit", "3");
    const response = await enquiryResponse("?" + query);
    if (!response.ok) throw new Error("Priority enquiries unavailable");
    return await response.json();
  }
  const rows = order === "latest" ? await read("latest") : (await Promise.all([read("due"), read("reply")])).flat();
  const seen = /* @__PURE__ */ new Set();
  return rows.filter((row) => {
    if (seen.has(row.id)) return false;
    seen.add(row.id);
    return true;
  }).slice(0, 3).map(({ id, created_at, updated_at, due_on, next_action, status, first_replied_at, details }) => ({
    id,
    created_at,
    updated_at,
    due_on,
    next_action,
    status,
    first_replied_at,
    details: {
      ...details?.source_type === "manual" ? { source_type: "manual", source_name: details.source_name } : {},
      name: details?.name,
      service: details?.service,
      service_name: details?.service_name,
      subject: (details?.subject || details?.message || details?.goal || "").split("\n")[0].slice(0, 100)
    }
  }));
}

// app/insights/shell.ts
var svg = (path, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
var icons2 = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  out: '<path d="M7 17 17 7M8 7h9v9"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  device: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'
};
var google = '<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function login(options) {
  const next = options.returnQuery ? "?" + escapeHtml(options.returnQuery) : "";
  return `<main id="main" class="signin w-signin"><section class="signin-card"><a class="brand" href="/"><span class="mark">H</span><b>Hisan's site</b></a><h1>Admin</h1><p>Sign in with the owner account to see enquiries, traffic and Google search in one place.</p>
 ${options.error ? `<p class="signin-alert" role="alert">${escapeHtml(options.error)}</p>` : ""}
 ${options.ready ? `<a class="google-signin" href="/admin/login/${next}">${google}Continue with Google</a>` : '<p class="signin-alert">Google sign-in needs configuration on this deployment.</p>'}
 ${options.preview ? '<a class="preview-signin" href="/admin/?demo=1">Preview the overview <i data-ui-arrow="right" aria-hidden="true"></i></a>' : ""}
 <a class="signin-back" href="/">Back to hisanali.com</a></section>
 <div class="signin-tiles" aria-hidden="true"><span class="t-blue">Visitors</span><span class="t-orange">Enquiries</span><span class="t-green">Google</span><span class="t-black">Live</span></div></main>`;
}
function app(options) {
  const demo = options.mode === "demo";
  const back = "/admin/?view=" + (options.report === "sources" ? "sources" : "overview") + (demo ? "&amp;demo=1" : "");
  const reportNav = options.report ? reportGroups.map((group2) => `<p>${group2.title}</p>${group2.items.map(([id, name]) => `<a class="nav-item" data-report-target="${id}" href="${reportHref(id, demo)}" ${id === options.report ? 'aria-current="page"' : ""}>${name}</a>`).join("")}`).join("") : "";
  const group = reportGroups.find((g) => g.items.some(([id]) => id === options.report));
  const page = group ? ["traffic", "seo", "live"][reportGroups.indexOf(group)] : pageOf(options.report);
  const subPills = group ? group.items.map(([id, name]) => `<a class="nav-item" data-report-target="${id}" href="${reportHref(id, demo)}" ${id === options.report ? 'aria-current="page"' : ""}>${id === "overview" ? "Overview" : name}</a>`).join("") : "";
  return `<div class="app">
${topBar(demo, page, demo ? "Sample data" : "", "sidebar")}
<div class="compat" hidden><b id="side-live-count"></b><b id="live-chip-count"></b><b id="breadcrumb"></b><select id="report-switch">${reportGroups.map((g) => g.items.map(([id, name]) => '<option value="' + id + '"' + (options.report === id ? " selected" : "") + ">" + name + "</option>").join("")).join("")}</select></div>
<div class="main-wrap">
  <main id="main">
    <div class="page-head">
      <div><p class="eyebrow" id="view-eyebrow" hidden>Portfolio intelligence</p><h1 id="view-title">Overview</h1><p id="view-description" class="lead">Understand what brings people in, and what turns visits into enquiries.</p></div>
      <div class="page-actions"><button id="refresh" class="btn btn-soft" title="Refresh report" aria-label="Refresh report">${svg(icons2.refresh)}<span>Refresh</span></button><button id="export" class="btn btn-primary" title="Export report CSV" aria-label="Export report CSV" aria-describedby="export-scope">${svg(icons2.download)}<span>Export report CSV</span></button></div>
    </div>
    <nav id="nav" class="sub-pills" aria-label="${group ? group.title : "Reports"}">${subPills}</nav>
    <section class="toolbar" id="toolbar" aria-label="Report filters">
      <div class="segmented" role="radiogroup" aria-label="Reporting period" id="period-group">
        <button role="radio" data-days="7" aria-checked="false" title="Last 7 days">7D</button><button role="radio" data-days="28" aria-checked="true" title="Last 28 days">28D</button><button role="radio" data-days="90" aria-checked="false" title="Last 90 days">90D</button><button role="radio" data-days="180" aria-checked="false" title="Last 6 months">6M</button><button role="radio" data-days="365" aria-checked="false" title="Last 12 months">12M</button>
      </div>
      <input type="hidden" id="period" value="28">
      <label class="select">${svg(icons2.globe)}<span class="sr">Country</span><select id="country"><option value="">All countries</option><option value="OM">Oman</option><option value="AE">United Arab Emirates</option><option value="SA">Saudi Arabia</option><option value="QA">Qatar</option><option value="KW">Kuwait</option><option value="BH">Bahrain</option><option value="IN">India</option></select></label>
      <label class="select">${svg(icons2.device)}<span class="sr">Device</span><select id="device"><option value="">All devices</option><option value="mobile">Mobile</option><option value="desktop">Desktop</option><option value="tablet">Tablet</option></select></label>
      <button class="text-btn" id="reset" hidden>Clear filters</button>
      <label class="switch"><input type="checkbox" id="compare" checked><span class="track"><span class="thumb"></span></span>Compare with previous period</label>
    </section>
    <p id="export-scope" class="report-export-scope">${options.report === "journeys" ? "CSV includes listed visits and the selected timeline." : "CSV includes this report\u2019s retrieved data and matching table rows."}</p>
    <div id="content" aria-live="polite" aria-busy="true"></div>
    <footer class="footer"><span id="freshness">Google Analytics 4 + Search Console</span><button class="text-btn" data-view="sources">Sources &amp; metric definitions ${svg(icons2.arrow)}</button></footer>
  </main>
</div>
${mobileNavigation(demo, page)}<nav class="tabbar" id="tabbar" hidden></nav>
<div class="tooltip" id="tooltip" role="presentation" hidden></div>
<div class="toast" id="toast" role="status" aria-live="polite" hidden></div>
</div>`;
}
function shell(options) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">${adminAppHead}<meta name="robots" content="noindex,nofollow"><meta name="color-scheme" content="light dark"><title>${options.mode === "login" ? "Sign in" : "Analytics"} \xB7 Hisan Ali admin</title><link rel="icon" href="/favicon.png"><link rel="stylesheet" href="/insights/arrows.css">${options.mode === "login" ? "" : '<link rel="stylesheet" href="/insights/dashboard.css"><link rel="stylesheet" href="/insights/account.css"><script defer src="/insights/account.js"></script>'}${options.report ? '<link rel="stylesheet" href="/insights/report-detail.css">' : ""}<script src="/insights/theme.js"></script><link rel="stylesheet" href="/insights/mobile.css"><link rel="stylesheet" href="/insights/widgets.css">${options.mode === "login" ? "" : '<link rel="stylesheet" href="/insights/frame.css">'}</head>
<body data-mode="${options.mode}" ${options.report ? `data-report="${escapeHtml(options.report)}"` : ""}><a class="skip" href="#main">Skip to content</a>${options.mode === "login" ? login(options) : `${app({ mode: options.mode, report: options.report })}<script src="/insights/dashboard.js" defer></script>`}</body></html>`;
}

// app/insights/enquiry-code.ts
var sourceKinds = {
  template: "Template",
  service: "Service",
  work: "Work",
  diagnostic: "Check-up",
  region: "GCC guide",
  insight: "Article",
  tool: "Tool",
  manual: "Manual",
  other: "Unknown"
};
var serviceGlyphs = {
  websites: ["Website", "M2 4h20v16H2zM4 9h16v9H4z"],
  seo: ["SEO", "M10 2a8 8 0 1 0 4.9 14.3l5.4 5.4 2.1-2.1-5.4-5.4A8 8 0 0 0 10 2zm0 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"],
  "google-ads": ["Google Ads", "M2 9h5l11-6v18L7 15H2zM7 15l2 6h4l-2-6zM20 10h3v4h-3z"],
  "meta-ads": ["Social ads", "M2 3h20v14H10l-6 5v-5H2z"],
  "social-media": ["Social", "M2 3h20v14H10l-6 5v-5H2z"],
  video: ["Video", "M2 4h20v16H2zM9.5 8v8l7-4z"],
  creative: ["Design", "M12 1l9 9-9 13-9-13zM12 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"],
  analytics: ["Analytics", "M10 3a9 9 0 1 0 9 10h-9zM12 1v10h10A10 10 0 0 0 12 1z"],
  ai: ["AI", "M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"],
  strategy: ["Strategy", "M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm0 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 3.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"],
  consultation: ["Consultation", "M2 3h13v10H7l-5 4zM17 8h5v13l-4-3h-8v-3h7z"],
  apps: ["Apps", "M5 1h14v22H5zM8 4h8v13H8zM11 19h2v2h-2z"],
  other: ["Project", "M4 1h11l5 5v17H4zM7 10h10v2H7zm0 4h10v2H7zm0 4h6v2H7z"]
};
var stages = {
  new: { stage: "New", step: 1 },
  read: { stage: "New", step: 1 },
  contacted: { stage: "Replied", step: 2 },
  qualified: { stage: "Replied", step: 2 },
  won: { stage: "Won", step: 4 },
  lost: { stage: "Lost", step: 4 },
  spam: { stage: "Spam", step: 0 }
};
var clockBands = { fresh: 60, cooling: 24 * 60 };
var enquiryCodeScript = `window.enquiryCode=${JSON.stringify({ sourceKinds, serviceGlyphs, stages, clockBands })};
`;

// app/insights/gmail.ts
var GMAIL_SEND = "https://www.googleapis.com/auth/gmail.send";
var uuid3 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var address = /^[\w.+\-']+@[\w.-]+\.[\w-]+$/u;
function canSendMail(session) {
  return Boolean(session?.scopes?.includes(GMAIL_SEND));
}
function encodedHeader(value) {
  return /^[\x20-\x7e]*$/.test(value) ? value : "=?UTF-8?B?" + Buffer.from(value, "utf8").toString("base64") + "?=";
}
function wrapped(base64) {
  return base64.replace(/.{1,76}/g, (line) => line + "\r\n");
}
function mimeMessage(to, subject, body) {
  return [
    "To: " + to,
    "Subject: " + encodedHeader(subject),
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    wrapped(Buffer.from(body.replace(/\r?\n/g, "\r\n"), "utf8").toString("base64"))
  ].join("\r\n");
}
var invalid2 = (message) => {
  throw new WorkflowError(400, message);
};
var sent = /* @__PURE__ */ new Map();
function replyInput(input) {
  if (!input || typeof input !== "object" || !uuid3.test(String(input.id)) || !uuid3.test(String(input.requestId)))
    invalid2("Invalid enquiry.");
  const subject = typeof input.subject === "string" ? input.subject.trim() : "";
  const body = typeof input.body === "string" ? input.body.trim() : "";
  if (!subject || subject.length > 200 || /[\r\n]/.test(subject)) invalid2("Write a subject of up to 200 characters.");
  if (!body || body.length > 5e3) invalid2("Write a message of up to 5,000 characters.");
  return { id: String(input.id), requestId: String(input.requestId), subject, body };
}
async function gmailSend(raw, accessToken) {
  const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(2e4),
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: Buffer.from(raw, "utf8").toString("base64url") })
  });
  if (response.ok) return await response.json();
  const error = await response.json().catch(() => ({}));
  const reason = String(error?.error?.errors?.[0]?.reason || error?.error?.status || "");
  const message = String(error?.error?.message || "");
  if (response.status === 401) throw new WorkflowError(401, "Your Google sign-in expired. Sign in again, then send.");
  if (response.status === 403 && (reason === "accessNotConfigured" || /has not been used|is disabled/i.test(message)))
    throw new WorkflowError(503, "The Gmail API is switched off in Google Cloud. Turn it on, then send again.");
  if (response.status === 403)
    throw new WorkflowError(403, "Gmail did not allow sending. Sign out, sign in again and tick \u201CSend email on your behalf\u201D.");
  if (response.status === 429) throw new WorkflowError(429, "Gmail\u2019s sending limit was reached. Try again later.");
  if (response.status === 400) throw new WorkflowError(400, "Gmail rejected this email. Check the address and message.");
  throw new WorkflowError(503, "Gmail could not send the email. Nothing was sent; try again.");
}
async function sendReply(input, session) {
  const reply = replyInput(input);
  const now = Date.now();
  for (const [key, value] of sent) if (now - value.at > 10 * 60 * 1e3) sent.delete(key);
  const earlier = sent.get(reply.requestId);
  if (earlier) return earlier.result;
  if (!canSendMail(session))
    throw new WorkflowError(403, "Gmail is not connected. Sign out, sign in again and tick \u201CSend email on your behalf\u201D.");
  const response = await enquiryResponse("?" + new URLSearchParams({ id: "eq." + reply.id, select: "id,details,updated_at" }));
  if (!response.ok) throw new WorkflowError(503, "The enquiry could not be loaded. Nothing was sent.");
  const [row] = await response.json();
  if (!row) throw new WorkflowError(404, "Enquiry no longer available.");
  const to = String(row.details?.email || "").trim();
  if (!address.test(to) || to.length > 254) throw new WorkflowError(400, "This enquiry has no valid email address.");
  const message = await gmailSend(mimeMessage(to, reply.subject, reply.body), session.accessToken);
  const sentAt = (/* @__PURE__ */ new Date()).toISOString();
  let result;
  try {
    const saved = await saveWorkflow({
      id: reply.id,
      requestId: reply.requestId,
      expectedUpdatedAt: row.updated_at,
      action: { kind: "reply", channel: "Email", sent_at: sentAt }
    });
    result = { sent: true, recorded: true, to, sentAt, gmailId: message.id || null, row: saved.row };
  } catch {
    result = { sent: true, recorded: false, to, sentAt, gmailId: message.id || null };
  }
  sent.set(reply.requestId, { at: now, result });
  return result;
}

// app/admin/[[...path]]/route.ts
var cache = /* @__PURE__ */ new Map();
var pending = /* @__PURE__ */ new Map();
var liveCache;
var livePending = /* @__PURE__ */ new Map();
function json(data, status = 200) {
  return Response.json(data, { status, headers: responseHeaders() });
}
function redirect(path, cookies = []) {
  const headers = new Headers({ ...responseHeaders(), Location: path });
  cookies.forEach((value) => headers.append("Set-Cookie", value));
  return new Response(null, { status: 303, headers });
}
function returnQuery(url) {
  const selection = new URLSearchParams();
  for (const key of ["view", "report", "item", "source", "section", "days", "through", "range", "from", "to", "filter", "visit", "receipt", "queue"]) {
    const value = url.searchParams.get(key);
    if (value && value.length <= 240) selection.set(key, value);
  }
  return selection.toString();
}
async function GET(request, { params }) {
  const route = (params.path || []).join("/"), url = new URL(request.url), config = configuration();
  const session = getSession(request), preview = localPreview(request), demo = preview && url.searchParams.get("demo") === "1";
  if (route === "enquiry-code.js") return new Response(enquiryCodeScript, { headers: responseHeaders("application/javascript; charset=utf-8") });
  if (route === "visit-worker.js") return new Response(visitWorker, { headers: responseHeaders("application/javascript; charset=utf-8") });
  if (route === "visit-alerts") return json({ error: session ? "Mobile notifications are available on the production website." : "Sign in to manage notifications." }, session ? 503 : 401);
  if (!route) {
    const mode = demo ? "demo" : session ? "live" : "login";
    const view = url.searchParams.get("view");
    if (mode !== "login" && view === "settings") return new Response(settingsShell(mode, mode === "live" && canSendMail(session)), { headers: responseHeaders("text/html; charset=utf-8") });
    if (mode !== "login" && ["sources", "connections", "sheet"].includes(view || "")) {
      const html2 = view === "sheet" ? sheetShell(mode) : connectionsShell(mode);
      return new Response(html2, { headers: responseHeaders("text/html; charset=utf-8") });
    }
    if (mode !== "login" && (view === "content" || view === "pages")) {
      return new Response(contentShell(mode), { headers: responseHeaders("text/html; charset=utf-8") });
    }
    const inboxLink = ["filter", "source", "report", "receipt"].some((key) => url.searchParams.has(key));
    if (mode !== "login" && (view === "overview" || view === "reports" || !view && !inboxLink)) {
      return new Response(overviewShell(mode), { headers: responseHeaders("text/html; charset=utf-8") });
    }
    const requestedReport = view === "report" ? url.searchParams.get("report") : view;
    const knownReport = reportItems.has(requestedReport || "") || view === "report" && requestedReport === "sources";
    const report = mode !== "login" && knownReport ? requestedReport : null;
    if (mode !== "login" && view === "report" && !report) return json({ error: "Unknown report." }, 400);
    let scope;
    try {
      if (mode !== "login" && (!view || view === "enquiries")) scope = inboxScope(url);
    } catch {
      return json({ error: "Invalid content link." }, 400);
    }
    const reports = Boolean(report);
    const html = mode !== "login" && !reports ? inboxShell(mode, view === "followups", scope, mode === "demo" || canSendMail(session)) : shell({ mode, report, returnQuery: returnQuery(url), ready: config.ready, preview, error: url.searchParams.get("error")?.slice(0, 200) });
    return new Response(html, { headers: responseHeaders("text/html; charset=utf-8") });
  }
  if (route === "login") {
    if (!config.ready) return redirect("/admin/?error=Google+sign-in+is+not+configured+yet.");
    const auth = authorization();
    return redirect(auth.url, [cookie(STATE_COOKIE, seal({ state: auth.state, verifier: auth.verifier, next: returnQuery(url), expires: auth.expires }, STATE_COOKIE), 600)]);
  }
  if (route === "callback") {
    const state = unseal(cookieValue(request, STATE_COOKIE), STATE_COOKIE);
    const clear = cookie(STATE_COOKIE, "", 0);
    const validState = state && equal(state.state, url.searchParams.get("state") || "");
    const selection = new URLSearchParams(validState ? state.next : "");
    const failed = (message) => {
      selection.set("error", message);
      return redirect("/admin/?" + selection, [clear]);
    };
    if (!validState || !url.searchParams.get("code")) return failed("Sign-in was cancelled or expired. Please try again.");
    try {
      const authenticated = await exchange(url.searchParams.get("code"), state.verifier);
      return redirect("/admin/" + (state.next ? "?" + state.next : ""), [
        clear,
        cookie(SESSION_COOKIE, seal(authenticated, SESSION_COOKIE), SESSION_SECONDS)
      ]);
    } catch (error) {
      return failed(error instanceof Error ? error.message : "Unable to sign in.");
    }
  }
  if (route === "connections") {
    if (!demo && !session) return json({ error: "Sign in again to check sources." }, 401);
    let ids;
    try {
      ids = connectionSelection(url.searchParams.get("source"));
    } catch {
      return json({ error: "Unknown source check." }, 400);
    }
    let refreshed = session;
    if (!demo && session && needsGoogle(ids)) {
      try {
        refreshed = await freshSession(session);
      } catch {
        refreshed = null;
      }
    }
    const response = json({ sources: await checkConnections(ids, refreshed?.accessToken || null, demo) });
    if (refreshed && refreshed !== session) {
      const remaining = Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1e3));
      response.headers.append("Set-Cookie", cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), remaining));
    }
    return response;
  }
  if (route === "brief-funnel") {
    if (!demo && !session) return json({ error: "Sign in to see the contact funnel." }, 401);
    let period;
    try {
      period = contentPeriod(url);
    } catch {
      return json({ error: "Invalid reporting period." }, 400);
    }
    try {
      return json({ period, rows: await briefFunnel(period, demo) });
    } catch {
      return json({ error: "Contact funnel unavailable." }, 503);
    }
  }
  if (route === "quotes") {
    if (!demo && !session) return json({ error: "Sign in to see pending quotes." }, 401);
    try {
      return json(demo ? { today: muscatDate(), rows: demoEnquiries().rows } : await pendingQuotes());
    } catch {
      return json({ error: "Pending quotes are unavailable." }, 503);
    }
  }
  if (route === "attention") {
    if (!demo && !session) return json({ error: "Sign in to see priority enquiries." }, 401);
    const order = url.searchParams.get("order") ?? "priority";
    if (order !== "priority" && order !== "latest") return json({ error: "Unknown enquiry order." }, 400);
    const today = muscatDate();
    try {
      return json({ today, rows: demo ? demoEnquiries().rows : await attentionRows(today, order) });
    } catch {
      return json({ error: "Enquiries are unavailable." }, 503);
    }
  }
  if (route === "recent-views") {
    if (!demo && !session) return json({ error: "Sign in to see recent page views." }, 401);
    try {
      return json(await recentPageViews(demo));
    } catch {
      return json({ error: "Recent page views are unavailable." }, 503);
    }
  }
  if (route === "overview") {
    if (!demo && !session) return json({ error: "Sign in to view reports." }, 401);
    let period;
    try {
      period = contentPeriod(url);
    } catch {
      return json({ error: "Invalid reporting period." }, 400);
    }
    try {
      return json(await reportOverview(period, demo));
    } catch {
      return json({ error: "Enquiry totals are unavailable." }, 503);
    }
  }
  if (route === "content" || route === "content-metrics" || route === "top-pages") {
    if (!demo && !session) return json({ error: "Sign in to view content." }, 401);
    let period;
    try {
      period = contentPeriod(url);
    } catch {
      return json({ error: "Invalid content period." }, 400);
    }
    if (route === "content") return json(await contentLibrary(period, demo));
    const item = url.searchParams.get("item") || "";
    if (route === "content-metrics" && !contentItems.has(item)) return json({ error: "Unknown content item." }, 400);
    let refreshed = session;
    if (!demo && session) {
      try {
        refreshed = await freshSession(session);
      } catch {
        refreshed = null;
      }
    }
    const token = refreshed?.accessToken || null;
    let response;
    try {
      response = json(route === "top-pages" ? await topEnquiryPages(period, token, demo) : await itemMetrics(period, item, token, demo));
    } catch {
      return json({ error: "Page figures are unavailable." }, 503);
    }
    if (refreshed && refreshed !== session) {
      const remaining = Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1e3));
      response.headers.append("Set-Cookie", cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), remaining));
    }
    return response;
  }
  if (route !== "data" && route !== "realtime" && route !== "activity" && route !== "journeys" && route !== "enquiries" && route !== "sheet" && route !== "inbox" && route !== "workflow") return json({ error: "Not found." }, 404);
  if (!session && !demo) return json({ error: "Sign in to view analytics." }, 401);
  if (route === "workflow") {
    if (!session) return json({ error: "Sign in to read enquiry history." }, 401);
    try {
      return json(await enquiryHistory(url));
    } catch (error) {
      return workflowFailure(error);
    }
  }
  if (route === "inbox") {
    let filters2;
    try {
      filters2 = inboxFilters(url);
    } catch {
      return json({ error: "Invalid enquiry filters." }, 400);
    }
    if (!session) return json({ error: "Sign in to read the private inbox." }, 401);
    try {
      return json(await loadInboxPage(filters2));
    } catch {
      return json({ error: "The private inbox could not be read. Try refreshing." }, 503);
    }
  }
  if (route === "journeys" || route === "enquiries") {
    if (demo) return json(route === "journeys" ? demoJourneys(url.searchParams.get("id")) : demoEnquiries());
    try {
      return json(route === "journeys" ? await loadJourneys(url.searchParams.get("id")) : await loadEnquiries());
    } catch {
      return json({ error: "Private website data is temporarily unavailable." }, 503);
    }
  }
  if (route === "sheet") {
    if (demo) return json(demoSheet());
    try {
      const refreshed = await freshSession(session);
      const response = json(await loadSheet(refreshed.accessToken));
      if (refreshed !== session) response.headers.append("Set-Cookie", cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1e3))));
      return response;
    } catch (error) {
      return json({ error: error instanceof Error ? error.message : "Could not read the sheet." }, 503);
    }
  }
  if (route === "activity") {
    if (demo) return json(demoActivity());
    try {
      return json(await loadActivity());
    } catch {
      return json({ error: "Website activity is unavailable. Check storage connectivity; Google reports are separate." }, 503);
    }
  }
  const summaryOnly = url.searchParams.get("scope") === "overview";
  if (route === "realtime") {
    if (demo) return json(demoRealtime());
    try {
      const refreshed = await freshSession(session);
      const key = JSON.stringify([refreshed.email, config.property, summaryOnly]);
      if (!liveCache || liveCache.key !== key || liveCache.expires < Date.now()) {
        let work = livePending.get(key);
        if (!work) {
          work = loadRealtime(refreshed.accessToken, summaryOnly);
          livePending.set(key, work);
        }
        try {
          liveCache = { key, value: await work, expires: Date.now() + 25e3 };
        } finally {
          livePending.delete(key);
        }
      }
      const response = json(liveCache.value);
      if (refreshed !== session) response.headers.append("Set-Cookie", cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1e3))));
      return response;
    } catch {
      return json({ error: "Your Google session could not be refreshed. Please sign in again." }, 401);
    }
  }
  let filters;
  try {
    filters = filtersFrom(url);
  } catch {
    return json({ error: "Invalid report filters." }, 400);
  }
  if (demo) return json(demoReports(filters));
  try {
    const refreshed = await freshSession(session);
    const key = JSON.stringify([refreshed.email, config.property, filters, summaryOnly]);
    let report = cache.get(key);
    if (!report || report.expires < Date.now()) {
      let work = pending.get(key);
      if (!work) {
        work = loadReports(refreshed.accessToken, filters, summaryOnly);
        pending.set(key, work);
      }
      let value;
      try {
        value = await work;
      } finally {
        pending.delete(key);
      }
      report = { value, expires: Date.now() + 5 * 60 * 1e3 };
      if (cache.size >= 12) cache.delete(cache.keys().next().value);
      cache.set(key, report);
    }
    const response = json(report.value);
    if (refreshed !== session) response.headers.append("Set-Cookie", cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1e3))));
    return response;
  } catch {
    return json({ error: "Your Google session could not be refreshed. Please sign in again." }, 401);
  }
}
function workflowFailure(error) {
  return error instanceof WorkflowError ? json({ error: error.message }, error.status) : json({ error: "The enquiry service is unavailable." }, 503);
}
async function POST(request, { params }) {
  if ((params.path || []).join("/") === "manual-enquiry") {
    const demo = localPreview(request) && new URL(request.url).searchParams.get("demo") === "1";
    if (!demo && !getSession(request)) return json({ error: "Sign in to add an enquiry." }, 401);
    const url = new URL(request.url);
    const localHost = request.headers.get("host") || url.host;
    const origin = demo && /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(localHost) ? url.protocol + "//" + localHost : configuration().origin;
    if (request.headers.get("origin") !== origin) return json({ error: "Invalid request origin." }, 403);
    if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return json({ error: "Send a JSON enquiry." }, 415);
    try {
      const body = await request.text();
      if (body.length > 8e3) return json({ error: "Enquiry too large." }, 413);
      const row = manualEnquiry(JSON.parse(body));
      return json(demo ? { id: row.id, row } : await saveManualEnquiry(row));
    } catch (error) {
      return error instanceof SyntaxError ? json({ error: "Invalid enquiry." }, 400) : workflowFailure(error);
    }
  }
  if ((params.path || []).join("/") === "workflow") {
    if (!getSession(request)) return json({ error: "Sign in to manage enquiries." }, 401);
    if (request.headers.get("origin") !== configuration().origin) return json({ error: "Invalid request origin." }, 403);
    try {
      const body = await request.text();
      if (body.length > 6e3) return json({ error: "Update too large." }, 413);
      return json(await saveWorkflow(JSON.parse(body)));
    } catch (error) {
      return error instanceof SyntaxError ? json({ error: "Invalid enquiry update." }, 400) : workflowFailure(error);
    }
  }
  if ((params.path || []).join("/") === "send-reply") {
    const session = getSession(request);
    if (!session) return json({ error: "Sign in to send replies." }, 401);
    if (request.headers.get("origin") !== configuration().origin) return json({ error: "Invalid request origin." }, 403);
    if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return json({ error: "Send a JSON reply." }, 415);
    let refreshed;
    try {
      refreshed = await freshSession(session);
    } catch {
      return json({ error: "Your Google sign-in expired. Sign in again, then send." }, 401);
    }
    try {
      const body = await request.text();
      if (body.length > 16e3) return json({ error: "Reply too large." }, 413);
      const response = json(await sendReply(JSON.parse(body), refreshed));
      if (refreshed !== session) response.headers.append("Set-Cookie", cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1e3))));
      return response;
    } catch (error) {
      return error instanceof SyntaxError ? json({ error: "Invalid reply." }, 400) : workflowFailure(error);
    }
  }
  if ((params.path || []).join("/") === "enquiries") {
    if (!getSession(request)) return json({ error: "Sign in to manage enquiries." }, 401);
    if (request.headers.get("origin") !== configuration().origin) return json({ error: "Invalid request origin." }, 403);
    try {
      const body = await request.text();
      if (body.length > 6e3) return json({ error: "Update too large." }, 413);
      const rows = await updateEnquiry(JSON.parse(body));
      return rows.length ? json({ rows }) : json({ error: "This enquiry changed. Refresh it before editing again." }, 409);
    } catch {
      return json({ error: "Could not update the enquiry." }, 400);
    }
  }
  if ((params.path || []).join("/") !== "logout") return json({ error: "Not found." }, 404);
  if (request.headers.get("origin") !== configuration().origin) return json({ error: "Invalid request origin." }, 403);
  cache.clear();
  liveCache = void 0;
  return redirect("/admin/", [cookie(SESSION_COOKIE, "", 0), cookie(STATE_COOKIE, "", 0)]);
}

// scripts/portfolio-admin-entry.ts
function context(request) {
  const url = new URL(request.url);
  const route = url.searchParams.get("_admin_path") ?? url.pathname.replace(/^\/admin\/?/, "");
  return { params: { path: route.split("/").filter(Boolean) } };
}
function GET2(request) {
  return GET(request, context(request));
}
function POST2(request) {
  return POST(request, context(request));
}
export {
  GET2 as GET,
  POST2 as POST
};
