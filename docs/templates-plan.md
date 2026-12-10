# Templates showroom

A gallery of complete website designs for fictional Muscat businesses. Visitors browse
styles, open a live demo on a laptop, tablet or phone size, and press **Start with this
style**. That opens Contact with the template already named in the brief, so every
enquiry tells Hisan which look the customer liked.

It is a showroom for enquiries, not a download store. Nothing is sold or exported.

## Rules

- Every business is fictional. No real brands, logos, people, addresses or phone numbers,
  and no copies of real sites. Each demo says **Demo · fictional business** in its top bar.
- Imagery is drawn in CSS and SVG, or is our own. No stock photos without a licence on file.
- Demo pages are `noindex` and stay out of the sitemap and site search. The gallery and the
  detail pages are indexed.
- Forms in a demo never send anything. They show what would happen on a live site.
- Each demo is one HTML file with its own fonts and styles, so it looks nothing like the
  portfolio. Only the demo bar is shared (`/templates/demo-bar.js`).
- Quality bar: works from 320px to 2560px wide, keyboard reachable, reduced motion
  respected, passes axe with no serious issues, loads fast on a phone.

## Structure

| Address | What it is | Built from |
| --- | --- | --- |
| `/templates/` | Gallery with filters for business type, style and features | `templates/index.html`, cards filled from `app/templates-catalog.ts` |
| `/templates/<slug>/` | Detail page: live preview with device sizes, what is inside, palette and fonts, Start with this style | `templates/<slug>/index.html` (desk page) |
| `/templates/<slug>/demo/` | The full demo site, standalone | `templates/<slug>/demo/index.html`, exempt from the desk shell in `app/page-renderer.ts` |

The gallery is a desk page (`data-shell="desk"`) with `desk/templates.css` and
`desk/templates.js`. Cards sit between `<!--templates:cards-->` markers and are rewritten
by the static build, the same way the Play and Tools hubs work.

**Enquiry link.** `/contact/?service=other&brief=…` already pre-fills the contact chat.
Start with this style sends: “I like the <Template> template (<style>) for my <type>
business. …”. Clicks also send a `template_enquiry` analytics event with the slug.

## Phases

1. **Gallery and first three templates** (done)
   - Catalog, gallery with filters, detail pages, demo bar, menu entry, search and sitemap.
   - Ember &amp; Saffron, a grill restaurant: bold and warm. Menu with category filter,
     opening hours, table booking that ends in WhatsApp.
   - Calma Dental, a clinic: clean and calm. Treatments with price guide, team, a
     three-step booking form, FAQ.
   - Sablon Residences, a developer: dark and luxurious. Residences with filters, floor
     plans, payment plan, private viewing enquiry.
   - Laptop and phone previews through the existing mockup pipeline.
2. **More range** (done) — six demos in new looks, two of them in real-time 3D:
   - Orbit Audio, a headphones launch: 3D. three.js product built in code, scroll story,
     live colour configurator, pre-order.
   - Loudhouse Studio, a creative agency: motion. Variable-font letters that react to the
     pointer, custom cursor, filterable work with case studies, brief form.
   - Jelly Jump, a trampoline park: playful. Tap-to-giggle characters, a mini-game whose
     prize code works at checkout, party builder, tickets.
   - Wadi Trails, a tour company: 3D. Live low-poly wadi, tour filters, route map that
     draws itself, itineraries, trip builder in OMR.
   - Atelier Noon, a fashion boutique: editorial. Sideways lookbook, shop with quick view
     and bag, private styling booking.
   - Pulse Yard, a gym: neon. Live class countdowns in Muscat time, timetable with
     reservations, goal quiz, free trial day.
   - 3D demos import three.js from `/templates/lib/` (r180, MIT, licence alongside) and
     fall back to an SVG scene without WebGL. Capture their previews with SwiftShader
     flags (`--use-gl=angle --use-angle=swiftshader`).
   - The Templates menu adds "3D websites" and "Animated websites" once those styles exist.
3. **Shops and apps** (done) — the catalog gains a `type` (website, shop, app) and a Type filter:
   - Shops: Souq Fresh (grocery), Circuit Lab (electronics), Oud &amp; Amber (perfume, 3D bottle).
     Every shop has 12+ drawn products, quick view, a cart, a stepped checkout and never asks
     for card details.
   - Apps: Mawj Eats (food delivery), Falaj Pay (money). A tab bar on phones, a web-app
     layout on laptops, a one-tap demo account only.
   - Websites: Karak Club (retro café), Tally Desk (Swiss minimal software).
4. **Signature interactions** (done) — seven demos, each built around one thing no other has:
   - Sahra Retreat, a desert resort: cinematic. 3D dunes from sunset to stars on scroll,
     star map, booking, Arabic switch.
   - Qamar Motors, car rental: 3D. A car you can turn, repaint and light, rental builder,
     lease calculator.
   - Forma, an architecture studio: monochrome. A 3D house that builds itself on scroll.
   - Bloom &amp; Bay, a florist shop: hand-made. Build-your-bouquet studio.
   - Mirage Fest, a festival ticket shop: psychedelic. Shader and type that pulse to a
     WebAudio loop.
   - Harf, a kids learning app: gamified. Letter tracing scored against the guide path.
   - Lulu, a salon booking app: soft 3D clay. Try a look, then book it.
   - Manara Heights, an apartment building: 3D. Scroll up a lit tower and through a window
     into a furnished apartment.
   - Falak Airways, an airline: cinematic 3D. Scroll from the sky through a window into the
     cabin, open any seat in 3D, then book it.
   - Lujain Reef, a dive resort: cinematic 3D. Dive from an island resort to a glass dome on the
     seabed and pick your table by its view.
   - Saat Atelier, a watchmaker shop: 3D. Scroll in through the crystal to the ticking movement,
     then build your own watch.
   - Husn Al Noor, a heritage museum: 3D. Walk into a fort and lift pieces of the collection out
     of their cases.
   - Tannour, a chef's table: cinematic 3D. Walk into a fire-lit kitchen and watch the tasting menu
     plate itself.
   - Dawwar, a pottery studio: 3D you shape yourself. Drag wet clay on a spinning wheel, watch it
     collapse if it leans too far, glaze and fire it, then book a class with the pot.
   - Nagham Keys, a music school: a piano you can play. Six synthesised sounds, sustain, echo, scale
     lights, one-key chords, drum beats, metronome, recording with loop, and four tunes it teaches.
   - Fanoos Home, a smart home app: 3D you control. A phone app with device tiles and bottom sheets beside a
     live 3D villa (full-height walls, windows, curtains, furniture, pool) where every light, AC, curtain and TV
     answers the app, a day/night clock with moving sun and automations, scenes, energy against solar, a gate
     camera with a door bell, and an install quote with a home visit booking. All textures painted in code.
   - Website Builder (slug `lawha-builder`, called Lawha inside the editor): a tool with a small backend. Drag sections and blocks, edit text in place,
     pages with a shared header and footer, site-wide style (palettes, fonts, Arabic right to left), five
     starting sites, HTML export as a zip, and designs saved online behind a share link
     (`/api/lawha/designs`, one Durable Object per design, see `cloudflare/lawha-designs.mjs`). Designs that
     arrive from the server are cleaned by `templates/lawha-builder/demo/safe.js` on both sides.
   - Sidra Tailors, a tailor shop: a tool the customer uses. Design a dishdasha (Omani, Emirati, Saudi,
     Kuwaiti) or an abaya (classic, open, butterfly): cloth, colour, embroidery, tassel, cuffs, trims,
     measurements that reshape the garment, and an order slip priced in OMR. The garment is built in 3D
     (three.js) on a tailor's form you can turn, with painted stitching and trims; a flat SVG drawing is
     the fallback without WebGL. The design is kept in the page link.
   - Still to come: a law firm, a hospital, a jewellery shop, a real estate app.
5. **Arabic** — right-to-left versions of every demo with a language switch in the demo bar.
6. **Taste report** — a monthly count of Start with this style clicks per template from
   analytics, to decide which styles to add next.

## First three briefs

### Ember &amp; Saffron (restaurant)
- Audience: families and groups in Qurum looking for dinner tonight.
- Look: charcoal and cream with saffron and ember red, a heavy display serif, big
  menu numbers, hand-drawn SVG plates.
- Sections: hero with tonight’s hours, signature dishes, full menu with tabs
  (grill, mezze, rice, sweets), the room, booking (date, time, guests → WhatsApp), find us.

### Calma Dental (clinic)
- Audience: adults booking a check-up or whitening, parents booking for children.
- Look: white and pale mint with deep teal, rounded sans serif, soft shapes, lots of space.
- Sections: hero with next free slot, treatments with “from” prices, why Calma, team
  (initials, no faces), booking in three steps, FAQ, visit us.

### Sablon Residences (real estate)
- Audience: buyers and investors comparing beachfront homes.
- Look: near black with warm champagne, a light high-contrast serif, wide letter spacing,
  slow reveals, SVG towers at dusk.
- Sections: hero, the residences with bedroom and view filters, floor plan viewer,
  amenities, payment plan, location, private viewing form.
