# Ground Control · Phase 00 master plan

Planning package for a browser game set at the fictional Al Noor International Airport.
Status: **approved on 24 December 2026**. The Phase 01 grey-box built from it is in `ground-control/`. Nothing here is published:
the site build excludes `docs/`, so these files are never served on hisanali.com.

Open `index.html` in a browser for the full review page (zoomable map, Gate A01 drawings,
design sheets, standards, loading plan, roadmap and open decisions).

## Files

| File | Contents |
| --- | --- |
| `index.html` | Self-contained review page with every drawing inlined |
| `master-map.svg` | Aerial master map, zones A to N, named gates, separate layers |
| `gate-a01-plan.svg` | Enlarged Gate A01 plan, Level 0 and the Level 1 lounge |
| `gate-a01-view-east.svg`, `gate-a01-view-south.svg` | Human-scale views |
| `sheet-aster-360.svg`, `sheet-vehicles.svg`, `sheet-uniforms.svg` | Design sheets |
| `airport-data.json` | Zones, gates, Stand A01 positions, Mission 01 route, cameras |
| `src/` | Editable source: `data.mjs` (all coordinates), drawing generators, `page.mjs` |
| `build.mjs` | Regenerates everything above from `src/` |
| `tests/check.cjs` | Desktop and mobile readability, interaction and alignment check |
| `measurements/` | Recorded results: Lantern Quarter startup, page checks |

## Editing

Game coordinates: 1 unit = 1 m, +X east, +Z south, +Y up, origin at the forecourt datum.
Every drawing reads the same `src/data.mjs`, so the map and the A01 drawings cannot drift apart.

```bash
node docs/ground-control/phase-00/build.mjs
```

```bash
node docs/ground-control/phase-00/tests/check.cjs
```

Run the build again after the check so the page quotes the latest results. The check needs
Playwright with Chromium; the build needs only Node 18 or later.

## Ground rules

- Everything is fictional: airport, airline, aircraft, companies and working rules.
- Drawings are written as code. No Magnific tool, asset, plugin or service, and no image generator.
- Budget and frame-rate figures are targets until a build exists to measure. Figures labelled
  measured are in `measurements/`.
- Gate A01 is finished to the Phase 04 exit check before any other area is started.
