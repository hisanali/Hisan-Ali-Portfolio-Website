# hisanali.com redesign: audit and phases

Audit date: 3 December 2026. Based on the repository at `c3c3d0f` and full-page captures of the live site at 1440px and 390px (17 pages desktop, 8 mobile).

Not measured in this audit: Search Console rankings and analytics.

## Status

| Phase | State |
| --- | --- |
| 0. Baseline | Done. See `baseline.md`. |
| 1. Visual direction | Done. Concept B, Open Desk, was chosen. The system is `desk/desk.css`; the reference page is `docs/redesign/design-system.html`. |
| 2. Shell and design system | Done for redesigned pages: menu bar with drop-down menus, dock, phone menu, footer, light and night themes, cookie button placement, page transitions (added in Phase 9). |
| 3. Home | Built (`home-desk.html`). Waiting for review. |
| 4. Tools | Built. Waiting for review. New hub (`tools/index.html`) and 21 tool pages on one template. Four full-screen studios are not restyled inside; see the Tools notes below. |
| 5. Play | Built. Waiting for review. New hub (`games/index.html`), Night Drift linked, Tideworn and Eight Worlds fixed for search and added to the sitemap. See the Play notes below. |
| 6. Work, Services, About, Contact | Built. Waiting for review. All four on one shared page stylesheet (`desk/pages.css`). The case study has no results yet; see the notes below. |
| 7. Insights | Built. Waiting for review. New hub (`blog/index.html`) generated from one list, and all 224 article pages on the desk article template. See the Insights notes below. |
| 8 | Built. Waiting for review. Arabic pages right to left on the desk, GCC and landing pages, resources, legal, speed test, Lab, growth diagnostic, error page, and the games and Canvas Studio frames. |
| 9 | Built. Waiting for review. Site search (Ctrl/⌘ K), the "pick up where you left off" row, page transitions, an accessibility pass over every page, a link and redirect check, the old stylesheets and scripts removed, and a speed check against Phase 0. See the launch notes below. Awards submissions need Hisan's accounts. |

### How a page moves to the new design

- A page opts in with `<html data-shell="desk">`. The build (`app/desk-shell.ts`) then adds the menu bar, dock, phone menu, footer, fonts and `desk/desk.css`, and none of the earlier stylesheets.
- The page marks where those go with `<!--desk:head-->`, `<!--desk:header-->` and `<!--desk:footer-->` comment pairs.
- Pages without the attribute are rendered exactly as before, so the site works at every step, but it mixes two designs until Phases 4 to 8 are finished. Publish after those, not before.
- The mascot and the old header are not loaded on redesigned pages.

### Tools (Phase 4)

- **One list.** `app/tools-catalog.ts` holds every tool: name, two lengths of description, job group, icon and search words. The hub cards, the filter counts, the "more tools" row on each tool page and the tool counts on the home page are all generated from it through `<!--tools:count-->`, `<!--tools:chips-->`, `<!--tools:hub-->` and `<!--tools:more-->` comment pairs. To add a tool, add it to the list and run `node scripts/generate-static-site.mjs`.
- **Count.** 27 tools. The earlier hub said 28 because it counted the Game Center card, which now lives under Play only.
- **Groups.** Studios (5): Typing Trainer, PDF Editor, Packaging Studio, Canvas Studio, Cube Studio. Then by job: PDF files (6), Images (4), Links and sharing (4), Plan and measure (4), SEO and content (4). Typing Trainer moved from "Create & play" to the first card on the page.
- **One template.** The 21 tool pages share `tools/shared/tool-kit.css`, rewritten on the desk tokens. Class names stayed `tk-`, so no tool's own script changed its behaviour. A tool page is a title block with its promises on a note, the tool in a window, how it works, privacy, questions and related tools.
- **Not restyled inside.** PDF Editor, Packaging Studio and Cube Studio are full-screen apps with their own interface and no site shell. Canvas Studio is also a full-screen app but still carries the earlier site header; it needs its own pass because its styles reuse the name `--desk`. Page Speed Test and Growth Check-up are listed on the hub and move to the new design in Phase 8.
- **Moving a page.** `scripts/redesign-to-desk.mjs <folder>` removes the earlier shell from a rendered page and leaves the desk markers.
- **Measured locally, same conditions as the home page.** Tools hub: speed 98 (was 84), largest paint 2.1 s (was 3.7 s), 245 KB (was 375 KB). Typing Trainer: speed 97 (was 87), accessibility 100 (was 98), 278 KB (was 393 KB). Titles, descriptions, canonical links and structured data are unchanged on all 22 pages.

### Play (Phase 5)

- **One list.** `app/play-catalog.ts` holds the 3D games, the 3D worlds and the quick games. The Play hub cards, the filter counts, the hero launchers and the game counts on the home page and in the footer are generated from it through `<!--play:*-->` comment pairs (`count`, `worlds`, `quickcount`, `lead`, `drive`, `match`, `places`, `launch`, `filters`, `quick`).
- **Count.** 22 games and 4 worlds. Cube Studio no longer counts as a game (it is a tool); Night Drift, which was in the sitemap but linked from nowhere, takes its place.
- **Order.** 3D games first (Afterdark leads, then Evermile, Night Drift, Dune Glider, Reef Dive), then matches (Football, Penalty, Chess, Ludo), then the 3D worlds (Tideworn, Eight Worlds, Noctiluca, Foundry), then the 13 quick games, then how online play works.
- **No URLs moved.** Every game keeps its address, and Noctiluca and Foundry keep their `/work/` addresses, so no redirects were needed. Links such as `/games/#snake`, `/games/?tic=` and `/games/?play=` still open the right game.
- **The player.** The full-screen player and its 13 game boards are unchanged in markup and behaviour. Their styles moved out of the 100 KB `games/games.css` into `games/player.css`, recoloured from green and lime to navy and sun, and loaded without blocking the page. `games/games.css` is no longer used by any page and can be deleted in Phase 9. Selected game state is now `aria-current` (was `aria-selected`, which is not allowed on buttons).
- **3D worlds.** Tideworn gained a canonical link, sharing tags and a plain heading that shows while the world loads. Eight Worlds gained a title, description, canonical link and sharing tags, and now has one main heading. Both are in the sitemap.
- **Measured locally, same conditions as the home page.** Play hub on a phone: speed 76 (was 60), accessibility 100 (was 95), largest paint 6.6 s (was 13.1 s), 1,125 KB (was 2,420 KB). On desktop: speed 97, largest paint 1.3 s. The phone figure is held back by the two online-play scripts (460 KB uncompressed, about a third of that served compressed); loading them later would risk friend-invite links, so they stay.

### Work, Services, About and Contact (Phase 6)

- **One page system.** The four pages share `desk/pages.css`: hero, section heads, cards, checked lists, numbered steps, questions and the closing call to action (`pg-` classes). Page-only pieces use `w-`, `s-`, `a-` and `c-`. Each page dropped its own stylesheet and the extra web fonts.
- **Unchanged for search.** Titles, descriptions, canonical links, sharing tags and structured data are the same as before, and question answers that appear in structured data keep their exact wording. The metadata check against the Phase 0 list shows no change on these pages.
- **Work.** Client work and research only: the Bella Bathwares case study (screenshot, what to inspect, brief, work delivered, approach), six client websites in browser frames, the two private apps without client names, four research studies and a pointer to the 3D pieces, which now live under Play. The case study has no results section, because no outcome figures have been supplied; it is ready to take them.
- **Services.** The ten services, four starting mixes, the team, the four-step process and eight questions. The brief builder still works the same way: pick an outcome and a timeline in the sentence, add services or a mix, and "Send brief" opens Contact with the service, goal and a written brief filled in. Picks are remembered on the device (`sv-brief-v1`). Its script is now `desk/services.js` (12 KB, was 18 KB); the scroll effects that did not change what a visitor could do were dropped.
- **About.** The short and long story, six disciplines with their tools and reading, the year of Bella campaigns, six beliefs, the Lab, four "what brings you here" paths, quick answers and a closing call to action.
- **Contact.** The chat brief and `contact-studio.js` are unchanged, so enquiries still post to `/api/contact-enquiry/` and the WhatsApp, email and call links are the same. Its styles moved to `desk/contact.css` with the colours mapped to the desk. Opening hours mark today, and the status line shows whether it is open now in Muscat.
- **Checked locally.** One phone Lighthouse run each, same conditions as the home page: Work speed 99, Services 96, About 97, Contact 96; accessibility, best practice (apart from the local analytics script) and SEO all 100; largest paint 2.1 to 2.6 s; no layout shift above 0.03. The chat was taken from first message to "sent" on desktop and phone with the enquiry service stubbed, and a brief built on Services arrived in the chat.

### Insights (Phase 7)

- **One list.** `app/insights-catalog.ts` holds every article: date, reading time, one or two subjects, whether it is written for Oman and the GCC, the card category, title, line, image and alt text. The hub's counts, latest three, roadmaps, subject buttons and all 221 cards are generated from it through `<!--ins:*-->` comment pairs (`count`, `minutes`, `local`, `latest`, `maps`, `shelves`, `chips`, `cards`), and so is the article count on About (it said 90+; there are 221). To publish an article, add one line at the top of the list and run `node scripts/generate-static-site.mjs`; the generator names any article folder that is missing from the list. The card wording was carried over from the earlier hub as written.
- **Hub.** Hero with the numbers, the newest three, the three roadmaps (SEO, Google Ads, Social media), seven subjects (paid ads, search and SEO, social and creators, AI, data and tracking, selling and seasons, business and strategy), then every guide with search, subject filter, an Oman and GCC filter, sort by newest, oldest or quickest read, and 24 at a time. The view is kept in the address (`/blog/?topic=ads&q=whatsapp`), so a filtered list can be shared, and `/` jumps to search. Without scripts every card is listed. One article that was published but missing from the earlier hub (GCC digital marketing compared) is now listed. Subjects were assigned from each card's category, then its title; they are in the list and can be corrected there.
- **Articles.** All 224 article pages (221 articles and the 3 roadmaps) moved to the desk shell. The article body, its widgets, its own stylesheet and scripts, the listen player and the language picker are unchanged; the frame is new: mono crumbs, the category as a tag, the headline in Funnel Display, meta as chips, the article on one sheet, a sidebar with the author, related reading, a contents list that marks the current section (built from the headings, skipped where the article has its own), and share buttons, then the closing call to action as a navy panel. A reading progress line runs along the top.
- **How it is done.** `app/article-desk.ts` converts an article in the earlier format while the site is generated: it removes the old header, footer, the four layered stylesheets, the old fonts and start-up scripts, turns the frame icons into desk icons, and adds `desk/article.css` and `desk/article.js`. A new post written in the old format is converted the next time the site is generated. The article stylesheets now use the desk fonts, and their colour names (`--ix-*`, `--ua-*`, `--fe-*` and the field-guide names) are mapped to desk tokens in `desk/article.css`. Articles that set their own palette for a widget (green note cards, sand panels) keep it.
- **Night desk.** Article styles written for the earlier dark mode use `html.theme-dark`. Articles carry `data-legacy-dark`, and the desk theme switch sets that class alongside `data-theme="dark"`, so those rules still apply; the green surfaces they painted are put back on desk colours. New articles should use `html[data-theme="dark"]`.
- **Unchanged for search.** Titles, descriptions, canonical links, sharing tags, structured data and headings are the same on the hub and every article; the metadata check against the Phase 0 list shows no change on these pages. The sitemap is unchanged.
- **Checked locally.** Every article loaded at 1440px and 390px with no script errors, no failed requests, one main heading, no sideways scrolling and the desk menu bar present. Phone Lighthouse, same conditions as the home page: Insights hub speed 87 (was 57), largest paint 3.5 s (was 8.8 s), 419 KB (was 2,019 KB), accessibility 100; a field-guide article speed 93 (was 60), largest paint 2.9 s (was 8.0 s), 326 KB (was 1,422 KB), accessibility 99 (was 97). `blog/hub.css` and `blog/hub.js` are no longer used and can be deleted in Phase 9.

### Remaining pages (Phase 8)

- **Arabic, right to left.** The nine Arabic pages (`/ar/…`) now use the desk with an Arabic menu bar, phone menu, dock and footer, built by `deskHeaderAr` and `deskFooterAr` in `app/desk-shell.ts`. The page is marked `dir="rtl"` as a whole; the desk stylesheet uses start and end instead of left and right, and arrow icons turn round. Arabic text is set in Noto Kufi Arabic with English words in Geist. The English switch goes to each page's own English alternate. `app/arabic-desk.ts` moves a page from the earlier frame while the site is generated, so pages written again by `scripts/build-arabic-pages.py` or `scripts/gcc/gen.py` are moved the next time it runs. `ar/ar.css` was rewritten on the desk colours.
- **GCC and landing pages.** The country pages and landing pages are on the desk. On the Oman page the case-study figures (follower and lead ranges) were taken out because they are not confirmed; the case links to the Bella Bathwares work instead. Two broken characters in its questions ("6?12", "3?6") are fixed in the page and its structured data.
- **Legal.** Privacy, terms and cookies share one layout: a contents list that marks the section being read, links between the three policies, and the email as a link. The wording is unchanged.
- **Resources, speed test, Lab, growth diagnostic.** The 2027 Oman marketing calendar, the Page Speed Test (icons drawn inline, Font Awesome removed, the PageSpeed key and form unchanged), Lab and the growth diagnostic are on the desk. Lab and the diagnostic keep their own markup; their colour names are mapped to desk colours in `desk/lab.css` and `desk/diagnostic.css`.
- **Error page.** `404-desk.html` is built into `404.html`: a search over the guides, the address that was asked for, six places to go, and a way to report the broken link. In production the Worker now returns this page with a 404 status for any address that has no file (it returned plain text before); this takes effect on the next deploy.
- **Full-screen pages.** Dune Glider, Night Drift, Reef Dive and Canvas Studio lose the earlier frame. The games keep their own top bar and use the desk fonts; Canvas Studio has a slim dark bar with the name, its place in Tools and a link back. These pages, and the other full-screen games and editors, do not get the desk menu bar by design.
- **Unchanged for search.** Titles, descriptions, canonical links and structured data are the same. The metadata check shows four pages (three games and Canvas Studio) no longer list an Arabic alternate; that came from the old header's link to `/ar/`, not a real Arabic version. The sitemap is unchanged (296 pages).
- **Checked locally.** 83 pages at 1440px and 390px with no script errors, no sideways scrolling and one main heading; the Arabic menus, phone sheet and night mode checked by hand; the diagnostic taken to its report, the speed test with PageSpeed stubbed, and drawing in Canvas Studio. Phone Lighthouse against production today: Arabic UAE page speed 87 (was 68), accessibility 100 (was 95), 339 KB (was 698 KB); privacy policy 99 (was 85); speed test 98 (was 79); Oman page 99 (was 76), 197 KB (was 8,120 KB).

### Launch checks (Phase 9)

- **Site search.** The search button in the menu bar, or Ctrl K (⌘K on a Mac), opens a search over every page, service, tool, game, 3D world, roadmap, GCC and Arabic page and all the Insights guides (324 entries). The list is built while the site is generated (`app/find-index.ts` writes `desk/find.json`, 72 KB) and `desk/find.js` and `desk/find.css` load only the first time someone opens it. With an empty box it shows recently opened tools and games, eight places to go, and two actions (night desk, copy the page link). Arrow keys move, Enter opens, Ctrl/⌘ Enter opens in a new tab, Escape closes and returns focus. Arabic pages get Arabic wording and Arabic letters are matched loosely (أ إ آ ا, ة ه, ى ي).
- **Pick up where you left off.** Tool, game and 3D world pages remember the visit on the device (`desk-recent`, the last eight, nothing sent anywhere). Home, Tools and Play show a row of them when there are any, and the search shows them first. `app/recent.ts` adds the recorder while the site is generated; Play's quick games record themselves when opened.
- **Page transitions.** Moving between pages cross-fades while the menu bar and dock stay put (cross-document view transitions in Chrome, Edge and Safari 18; other browsers change page as before). Off when the visitor asks for reduced motion.
- **Accessibility.** axe checked all 280 desk pages in light mode, a sample of 20 in night mode and the heavy pages on a phone. Fixed: text colours below contrast on about 40 articles and three studio apps, dark text on accent panels in night mode, icon-only links with no name (38 links in 19 articles), drop zones that were buttons inside buttons on 10 tools, missing labels on Eight Worlds and Canvas Studio, chart and canvas roles, and Insights articles now have one main landmark. Wide tables, code and timelines that scroll sideways are reachable by keyboard (`desk.js` marks them). Left as they are on purpose: the After Dark game and Canvas Studio turn off pinch zoom because the gesture is part of playing or drawing.
- **Links and redirects.** 45,210 internal links across the built site: none broken, no redirect that leads nowhere, every Phase 0 address still answers, and all 296 sitemap pages exist.
- **Removed.** Stylesheets and scripts no longer loaded by any page: `about-redesign.*`, `services-studio.*`, `work-studio.css`, `site-cat.js`, `games/games.css`, `blog/hub.css`, `blog/hub.js`. Files the production check or older pages still use (`site-shell.js`, `tactile.*`, `site-robot.*`, `tools/shared/hub.*`) stay.
- **Every page loaded.** 282 pages at 1440px and 390px: no script errors, no failed requests.
- **Search metadata.** Titles, descriptions, canonical links and alternates on all 296 sitemap pages compared with the Phase 0 list: the only differences are the nine already noted (Eight Worlds and Tideworn gained a title, description or canonical; Play's description names Night Drift and the 3D worlds; four full-screen pages no longer list an Arabic alternate they never had).
- **Speed against Phase 0.** Phone Lighthouse on the twelve Phase 0 pages, built locally (4 December 2026). Every page is faster, and accessibility, best practices and SEO are 100 on all twelve.

| Page | Speed (was → now) | Largest paint | Page weight |
| --- | --- | --- | --- |
| Home | 71 → 94 | 4.6 s → 2.6 s | 515 → 372 KB |
| About | 79 → 97 | 4.1 s → 2.5 s | 508 → 324 KB |
| Services | 75 → 96 | 3.7 s → 2.6 s | 396 → 277 KB |
| Work | 72 → 98 | 4.8 s → 2.3 s | 540 → 343 KB |
| Lab | 82 → 93 | 3.2 s → 2.8 s | 392 → 316 KB |
| Tools | 84 → 96 | 3.7 s → 2.4 s | 375 → 253 KB |
| Play | 72 → 79 | 5.8 s → 5.3 s | 1,389 → 1,133 KB |
| Insights | 80 → 87 | 4.1 s → 3.5 s | 1,105 → 425 KB |
| Contact | 79 → 95 | 3.9 s → 2.8 s | 392 → 277 KB |
| Typing Trainer | 87 → 95 | 3.3 s → 2.4 s | 393 → 285 KB |
| Article (Oman digital fact file) | 82 → 92 | 3.8 s → 3.0 s | 625 → 340 KB |
| Arabic home | 68 → 87 | 5.6 s → 3.2 s | 718 → 367 KB |

  Play was the one page still slow on a phone: both online-play scripts carried their own copy of the realtime library (Supabase) and loaded it with the page. Now the library is built once (`games/supabase.bundle.js`, from `games/supabase.entry.js`) and `games/supabase-lazy.js` loads it only when someone creates or joins a room; the buttons and invite links still set up at load. The two scripts went from 473 KB to 41 KB. Local mobile Lighthouse, three runs each: score 75–79 → 87–91, largest paint 5.4–6.7 s → 3.3–3.8 s, page weight 1,159 → 738 KB. Online Four in a Row and Tic-Tac-Toe were checked up to the connection; the test machine cannot reach the realtime service, and the live site behaves the same there.
- **Arabic polish (after launch).** Each Arabic hero has a side panel: quick facts on the five country pages (main markets, currency, weekend, taken from the English country guides) and, on the home and service pages, a short introduction with a list of the page's sections. Lists of things to avoid carry a red cross and lists of dates a calendar mark instead of a tick, a list with an odd number of items closes its last row, English words in Arabic text are marked as English (Latin face, correct voice), the page tabs fade at the edge on phones, and the cookie panel is in Arabic on Arabic pages (`site-activity.js`). `enhanceArabic` in `app/arabic-desk.ts` adds all of this when the site is generated, so pages written again by the Python generators get it too. axe: 0 issues on all nine pages in light and night, desktop and phone.
- **Offline app (after launch).** The tools work with no connection and can be installed like an app. "Save tools for offline" on the Tools hub (`desk/offline.js`, `desk/offline.css`) saves 25 tools, about 17 MB, with a progress bar; it then marks each saved card "Works offline", offers an update when the tools change and can remove everything. Chrome, Edge and Android get an "Install as an app" button; iPhone and iPad get the Add to Home Screen steps. `sw.js` does the work: pages come from the network first (the saved copy after four seconds or when the network fails), files are served from the saved copy and refreshed in the background, fixed-version libraries from cdnjs and jsdelivr are kept. Forms, the contact backend, analytics and OCR data are never saved. The list of files comes from `app/offline-index.ts`, written to `desk/offline.json` each time the site is generated. Cube Studio and the Page Speed Test are left out because they need the network, and reading text from scanned PDFs still needs it (15 MB of OCR data). A page that is not saved shows `/offline/` (noindex, not in the sitemap) with the saved tools and recently read pages; every page shows a short notice when the connection drops or comes back. Production sends `sw.js` and `desk/offline.json` with `Cache-Control: no-cache`, and the Cloudflare check compares them with the build. To switch the offline app off, replace `sw.js` with one that unregisters itself (see its header). Checked in Chromium: saved, went offline and opened all 25 tools (24 passed here; the QR Code Generator's library comes from jsdelivr, which this test machine cannot reach), the offline page, the update and the remove; axe clean on the hub panel and the offline page in light and night, desktop and phone.
- **Arabic tools (after launch).** Four tools have Arabic versions: the WhatsApp Link Generator, QR Code Generator, Keyword & Hashtag Builder and Image to PDF, at `/ar/tools/<name>/`, right to left, with Arabic titles, descriptions, keywords, breadcrumbs, how-to steps, questions and answers, and `hreflang` links both ways (the English pages now point to them, and the desk's العربية switch goes to the twin page). The tools run the same `app.js` as English: `tool-kit.js` reads the page language and gives each tool `TK.t(english, arabic)`, so messages, templates, labels, errors and notices come out in Arabic. The WhatsApp templates are written in Arabic and the website button carries `dir="rtl"`. `tools/shared/tool-kit-rtl.css` mirrors the parts of the tool kit that point a direction (select arrows, step separators, badges, window dots, arrow icons) and keeps numbers, links, colour codes and code left to right. `scripts/build-arabic-tools.py` writes the Arabic pages from the English ones; run it again after changing an English tool page, then generate the site. All four are in the sitemap (300 pages), site search, the Arabic tools menu and footer, and the offline save; each lists the other three at the end. Counts use Arabic number forms (`TK.arCount`: صفحة واحدة، صفحتان، 3 صفحات، 11 صفحة), and switches, page numbers, image sizes and the file extension are set the right way round. Checked locally: every QR type fills and draws in both languages, PNG downloads, the keyword builder makes Arabic hashtags, match types and warnings, Image to PDF makes a 3-page PDF from the samples with Arabic progress and file names, WhatsApp links carry the Arabic message, no script errors, no sideways scrolling; axe in light and night, desktop and phone shows only the side-panel landmark note that the English tool pages already have.
- **Home page on phones and tablets (after launch).** Below 981px the desk windows (typing test, Afterdark, ad calculator, staff app, cube, note and photo) stacked into about 2,000px of toys before anything said who Hisan is, and the services started about six screens down. Now the hero shows the headline on two lines, then a profile card in a desk window (photo, name, "Digital marketer · Muscat, Oman", a one-line pitch, Start a project and WhatsApp), four colour-coded service tiles (SEO and Google Maps, Google and social ads, websites, strategy and analytics) with links to all ten services and the check-up, and a dark card leading down to the free tools and games. The windows are hidden at that width, and `desk/home.js` moves Services and Websites ahead of the tools-and-games folder (in the page itself, so keyboard and screen-reader order match the screen); wider screens keep the desk as it was. The markup lives in `home-desk.html`, which the generator copies to `index.html`. Checked at 320, 390 and 820px in light and night, and at 1440px for no change: no sideways scrolling, axe shows only the side-panel landmark note that was already there.
- **Other pages on phones (after launch).** Services, Work, About, Contact, Tools, Play and Insights were checked at phone width. Three fixes: the floating icon bar no longer covers the opening buttons, because below 981px it appears only after the first screen, at the end of the page or when it has keyboard focus (`desk/desk.js`, `desk/desk.css`); the platform logos on Services, which took about one screen, are now a three-row strip that scrolls sideways and can be scrolled with the keyboard (`desk/pages.css`); and the two opening buttons on page heroes are the same full width on narrow phones. Desktop is unchanged. Checked at 390px and 1440px: no sideways page scrolling, no script errors, axe shows only the side-panel landmark note that was already there.
- **Arabic home on phones (after launch).** On phones the side panel with Hisan's photo is hidden, so the Arabic home opened on a long headline with no name or face. The hero now starts with the photo, name, "خبير تسويق رقمي · مسقط، عُمان" and the reply time, with a shorter headline and the two buttons side by side; the label above the headline and the note under the buttons are hidden there because the new block says the same. The four service cards have colour-coded icons, and a new section, أدوات مجانية بالعربية, links to the four Arabic tools at every width (it is in the side panel's list too). `arabicHome` in `app/arabic-desk.ts` adds all of this when the site is generated, once, so the Python page generator can write the page again. Checked at 320, 390, 820 and 1440px in light and night: no sideways scrolling, no script errors, axe clean.
- **Live speed check on phones (6 December 2026).** Phone Lighthouse against hisanali.com, two runs per page: Home 98 and 100, Services 100, Work 99 to 100, About 100, Tools 97 to 100, Play 99 to 100, Insights 99, all with layout shift 0 and accessibility and SEO 100. Three things were fixed:
  - Arabic pages (85) waited for the Google Fonts stylesheet before showing any text. Noto Kufi Arabic is now served from `/desk/fonts/` and declared in `desk.css`; `selfHostArabicFont` in `app/arabic-desk.ts` swaps the Google link for a preload when the site is generated. The Arabic file keeps only the basic Arabic block (55 KB, was 121 KB) and pages look the same pixel for pixel. Locally the Arabic home went from 85–90 to 93–96, first text from 3.4 s to 1.7 s.
  - Contact moved by 0.163 as the page font arrived: the intro wraps to four lines in the stand-in font and three in Geist, and the chat below jumped. A "Geist Fallback" face (Arial, Liberation Sans, Helvetica or Roboto scaled to 102%) now stands in, so lines wrap the same; Contact measured 0.023 locally.
  - Every page lost 4 points in best practices for console errors. Forty pages load Vercel's analytics scripts, which only Vercel serves, so on Cloudflare they returned 404. The Cloudflare build now adds empty scripts at those two addresses; the Vercel fallback still runs the real ones.
- **Phone footer and Insights list (after launch).** On phones (600px and narrower) the footer's link groups fold into rows that open on tap, with the brand line, email and the copyright, social and legal links still showing: 636px instead of 1,009px on English pages and about 575px instead of 981px on Arabic ones. `desk/desk.js` adds the buttons (with `aria-expanded`) only at that width, so tablets, desktops and pages without the script keep every link showing. On Insights the "Every guide" list no longer starts with the three guides shown just above it: in the default view (all subjects, newest first, no search) `desk/insights.js` leaves them out and says so in the count; any search, subject, Oman filter or other sort shows every guide. Checked at 390, 600, 601, 820 and 1440px in English and Arabic: keyboard opens and closes the groups, no sideways scrolling, axe clean on the footer.
- **Side panels and the Contact headline (after launch).** axe's one standing note, "complementary landmark inside another landmark", came from side panels written as `<aside>` inside the main content: the settings panel on 24 tool pages (English and Arabic), the Typing Trainer lessons, the services panel on Home, the direct-contact panel on Contact, the legal pages' side column, and on Insights the sidebar of 230 articles and 15 pull notes. Tool settings and lessons are now labelled `<section>` elements, the others plain `<div>`s (pull notes keep `role="note"`); `quietAsides` in `app/article-desk.ts` converts article sidebars when the site is generated, so new articles are covered, and the article contents list still skips them. Pages are pixel for pixel the same. A full axe sweep of the 300 sitemap pages shows the note nowhere; what remains is older and listed below. The live speed test also showed Contact still moving by 0.16: the rotating "Say hello" greeting re-wrapped the headline between about 390 and 600px whenever it reached നമസ്കാരം or bonjour, pushing the page down and back every 18 seconds. On phones the second half of the headline now starts on its own line, so the headline height is the same for every greeting at every width.
  - Cleared afterwards: eight pages where a card heading skipped a level straight after the main title (the heading keeps its tag and look and gets the level screen readers should hear with `aria-level`); nine comparison tables whose empty corner header cell now carries a hidden "What is compared"; Canvas Studio's second banner (its app bar is now a plain container) and the viewport setting that stopped people zooming on Canvas Studio and Afterdark (drawing and play areas still take their own gestures through `touch-action`). The Eight Worlds heading and the Lab contrast notes were the page caught mid-load or mid-fade and pass once it settles. Pages are pixel for pixel the same. A full axe sweep after load (WCAG 2.1 A and AA plus best practice) now leaves only the best-practice note that content on the full-screen 3D games and studios sits outside a page region, which suits those layouts.
- **Not built.** Leaderboards (need a database table and a decision on names and moderation), live previews in cards, sound design, case-study results (need real figures), Arabic beyond the nine pages and four tools (needs translated text), and the awards submissions (need Hisan's accounts).

### Home page, measured locally (3 December 2026)

One Lighthouse mobile run against a local server without compression and with Google Tag Manager blocked, so the live figure will be lower: speed 97 (was 71), accessibility 100, SEO 100, largest paint 2.6 s (was 4.6 s), layout shift 0, 384 KB (was 515 KB), 2 stylesheets (was 9). Page length: 6,900px on desktop (was 10,200px) and 11,200px on a phone (was 17,200px). Title, description, canonical link, languages and structured data are unchanged; the main heading is now "Digital marketer in Muscat, Oman / Marketer who builds."

## 1. Audit

### 1.1 There is no single design system

- Three generations of CSS are live at once. `style.css` (118 KB) is overridden by `interior-redesign.css` (448 KB, about 2,500 `!important` rules), which is then patched by `experience-upgrades.css` and `quality-repairs.css`, plus a separate stylesheet per page (`lab-redesign`, `work-studio`, `services-studio`, `contact-studio`, `about-redesign`, `home-redesign`). Pages load 9 to 17 stylesheets each.
- Every main page invents its own hero, card, section heading and closing call-to-action. Home is a cream editorial page with a portrait; Lab is dark with a grid and a marquee; Tools is centred with pastel cards; Games is left-aligned with a line-art controller; Services opens on an interactive sentence; About uses a giant name; the blog ends on a plain orange band that appears nowhere else.
- Home follows the device's light or dark setting. Every other page defaults to dark. A visitor on a light-mode laptop moves from a cream home page to dark pages on the first click.
- Published counts disagree: games are "13" in the menu, "15" in the games filter and "22" in the games hero; tools are "28" on Tools and "29" on Lab.

### 1.2 The strongest builds are buried or misfiled

- **Typing Trainer** is not on the home page and not in the menu. On Tools it is card 27 of 28, under "Create & play". On Lab it is one small card in the second row.
- **PDF Editor** and **Packaging Studio** are full applications but sit in the same-size card as the WhatsApp link generator.
- **Evermile, Football, Penalty, Chess, Ludo, Dune Glider, Reef Dive** are linked only from `/games/`. Home's Lab section shows Afterdark, the cube, a generic "Game Center" tile and the canvas.
- **Tideworn** and **Eight Worlds** are filed under Work only. They are missing from Lab, from Games and from `sitemap.xml`.
- **Noctiluca** and **Foundry** appear in both Work and Lab.
- **Night Drift** is live and in the sitemap but nothing links to it.
- Lab, Tools and Games are three hubs with overlapping content. Lab repeats both of the other lists.
- Work mixes client websites, research studies and personal 3D pieces on one page, so the client evidence is diluted.

### 1.3 Home page

- The hero is a portrait, a headline and a button. It is tidy, but it is a common layout and shows nothing of what makes this site unusual: a marketer who also builds 3D games and 28 working tools.
- Nine sections: 10,200px tall on desktop, 17,200px on a phone. Client work starts at section five.
- No testimonials, client logos or outcome numbers anywhere on Home, Work, About or Services. "500+ projects, 100+ campaigns" has nothing next to it to support it.
- On first visit the cookie banner covers the hero statistics.
- The ghost mascot sits on top of content: the hero headline on mobile, the filter chips on Tools, the "click here, then type" prompt on Typing Trainer, the chat on Contact.

### 1.4 Insights

- About 220 articles. The hub shows eight per page.
- Article pages are the most consistent part of the site and carry the search traffic. They need the new look applied carefully, not a rebuild.

### 1.5 What must survive the redesign

- Every URL. Any page that moves gets a permanent redirect.
- Titles, descriptions, structured data, `hreflang`, the sitemap and the content of all articles.
- The games and tool applications themselves (Afterdark, Evermile, Cube Studio, PDF Editor and the others run as standalone full-screen apps). The redesign changes how they are presented and entered, not how they work.
- Production secrets, backend data, the admin area, the redirect Worker and the Vercel fallback.

## 2. Proposed structure

| Now | Proposed |
| --- | --- |
| Work: clients, research, personal 3D | **Work**: client projects and research only, each with a result |
| Lab + Tools + Games (overlapping) | **Tools** and **Play** as two clear top-level areas. `/lab/` becomes a short showcase that points to both, or redirects |
| 28 equal tool cards | **Tools**: flagship tier first (Typing Trainer, PDF Editor, Packaging Studio, Canvas Studio, Cube Studio), then utilities by job |
| Signature games + quick games; 3D pieces under Work | **Play**: 3D worlds first (Afterdark, Evermile, Football, Tideworn, Eight Worlds, Noctiluca, Foundry), then board and arcade games |
| Home: 9 sections, work at #5 | **Home**: hero, flagship builds, client proof, services, insights, contact |
| Insights | Unchanged structure, new hub and article design |
| Client websites listed only on Work | **Websites**: a folder in the home page builds window and a section of browser frames on Home (Bella Bathwares, SOAL Oman, Craftory, Scoot Vacations, Wayanad Metals, Zorell Bathware). More are added as they are supplied |
| Private apps not shown anywhere | **Apps**: full applications built for clients and for personal use, shown without client names or private data (a staff operations app for a multi-branch retailer, a household expense tracker) |

## 3. Phases

Each phase ends with captures from a local build for review. Nothing goes to hisanali.com until publishing is requested.

**Phase 0. Baseline and safety net.** Record Core Web Vitals for the main pages, freeze the URL and metadata list, and set up before/after captures so every later phase can be checked against it.

**Phase 1. Visual direction.** Three concepts are in `concepts/` (`night-dunes.html`, `open-desk.html`, `blue-hour.html`); each is a hero plus one section. A new identity with no carry-over from the current one: colour, typography, motion language, layout grid, iconography. Delivered as two or three working home hero concepts to choose from, because this is a decision to make by looking, not by reading. The chosen one becomes the design system: tokens plus a component reference page.

**Phase 2. Shell and design system.** One stylesheet replacing the layered ones. New header, menu, mobile menu, footer, theme handling (one rule for the whole site), page transitions, scroll and hover motion, cookie banner and mascot behaviour that never cover content.

**Phase 3. Home.** The new hero, a flagship section that puts Typing Trainer and the 3D worlds in front, client proof, services, insights and contact.

**Phase 4. Tools.** New hub with the flagship tier, one template for the tool pages, correct categories and counts generated from one list.

**Phase 5. Play.** New games hub, 3D worlds moved in from Work, Night Drift, Tideworn and Eight Worlds linked and added to the sitemap, redirects for anything that moved.

**Phase 6. Work, Services, About, Contact.** Case study template with results, services page, about and contact on the new system.

**Phase 7. Insights.** Hub with better browsing across 220 articles, and the new look on the article template with search metadata untouched.

**Phase 8. Remaining pages.** GCC country pages, Arabic pages with right-to-left parity, landing pages, resources, legal, speed test, growth diagnostic, error page.

**Phase 9. Features, polish and launch checks.** The new features below, accessibility pass, performance pass against the Phase 0 baseline, full link and redirect check, then awards submissions.

## 4. New features proposed

- Site-wide search and command palette (Ctrl/⌘ K) across tools, games, articles and services.
- A hero that is interactive, not a picture.
- Live previews: flagship tools and games play in their card before opening.
- "Continue" row: recently used tools and games, remembered on the device.
- Leaderboards for Typing Trainer and the games (Supabase is already in the project).
- Case studies with before and after results.
- Optional sound design with a mute control.
- Full Arabic parity beyond the current nine pages.

## 5. Needed from Hisan

- The list of other websites to show (address, and whether the client may be named). Six are shown now, taken from the Work page. Three of them (Scoot Vacations, Wayanad Metals, Zorell Bathware) have no screenshot yet.
- Approval of the wording used for the private apps, and anonymised screenshots of them if they should be shown as more than an illustration.
- Real client testimonials and permission to show client logos. These cannot be invented. Bella campaign results (from Meta Insights, checked 6 Dec 2026, credited to Bella's ad accounts, campaigns managed by Hisan) are now on the Work case study (`#bella-results`) and the homepage Bella card.
- Done (Dec 2026): personal stats are now 700+ projects handled and 250+ campaigns managed, confirmed by Hisan. The "Two project slots open" claim was removed everywhere. Bella figures stay separate and credited to Bella.
- A choice between going live phase by phase or in one launch once Phases 4 to 8 are done.

## 6. A note on "ranked"

A redesign improves how long people stay, how many get in touch, and how the site does in design awards (Awwwards, CSS Design Awards), which are judged on design and creativity. Search ranking is driven mainly by content, technical health and links from other sites. The redesign protects what already ranks and improves speed and structure, but a new look alone will not move search positions.

## Dec 2026: confirmed stats, client screenshots, Arabic guides, Bella structured data

- Personal stats are 700+ projects handled and 250+ campaigns managed (confirmed by Hisan). The "Two project slots open" chip and notes are gone from every page and both shells.
- Scoot Vacations now shows a real screenshot (`desk/img/site-scoot.webp`) on Work and in the home file list. Wayanad Metals (wayanadmetals.in shows a Hostinger parked-domain page) and Zorell Bathware (zorellbathware.com did not answer from the build machine) still use letter placeholders.
- Five Arabic guides at `/ar/blog/<slug>/`: digital-marketing-services-oman, lead-generation-services-oman, google-business-profile-oman, digital-marketing-agency-oman, facebook-marketing-oman-2026. Page-view data was not available, so they were chosen as evergreen Oman guides for buyers that already had reviewed Arabic, have no interactive scripts, and are not already paired with an Arabic page (Google Ads expert and social media expert pair with `/ar/google-ads-oman/` and `/ar/social-media-oman/`).
- The Arabic is the reviewed text in `i18n/ar/` applied by `scripts/build-arabic-guides.cjs` (same rules as `site-i18n.js`); `i18n/ar/guides-extra.json` adds the new template's headings and labels. Rebuild after editing an English guide: serve the repo on port 8765, run the script, then `node scripts/generate-static-site.mjs`. The script fails if more than 2% of a guide is still English.
- The Work page carries a `CreativeWork` JSON-LD block for the Bella case study (`#bella-bathwares`, with `#bella-results`), matching the published figures.
