# Muscat landmarks

The supplemental models in `src/muscat-sites.js` use local metre offsets in `src/muscat-plans.js`. Source geometry © OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright). The numbers below identify the source objects. No external photographs are bundled. Heights, materials, sign lettering, storefront modules and openings are artist estimates.

| Site | Evidence and limits |
| --- | --- |
| Bella Gobra | [Showroom photograph and pin](https://bellabathwares.com/showrooms/gobra), [way 442652800](https://www.openstreetmap.org/way/442652800). Nearest footprint, about 8 m from the pin. See the Gobra block section. |
| Bella Mabellah | [Showroom photograph and pin](https://bellabathwares.com/showrooms/mabellah), [way 1255193975](https://www.openstreetmap.org/way/1255193975). Pin inside footprint. |
| Oman Avenues Mall | [Mall](https://www.omanavenuesmall.om/), [way 354859522](https://www.openstreetmap.org/way/354859522), [exterior reference](https://www.pinterest.com/pin/pin-di-akhtarnazneen-su-quick-saves-nel-2024--646899934008368514/). Entry locations approximate. |
| LuLu Bausher and Nesto | [LuLu way 59297999](https://www.openstreetmap.org/way/59297999), [Nesto way 506526609](https://www.openstreetmap.org/way/506526609). Mapped names and plans. Exterior references below. |
| Children's Museum | [Two domes](https://en.wikipedia.org/wiki/Oman_Children%27s_Museum), ways 339873627 and 441758410. Second dome inferred from adjacent round footprint. |
| Qurum Natural Park | [Park](https://www.openstreetmap.org/way/257266841), [lake and islands](https://www.openstreetmap.org/relation/228619), [pavilion reference](https://commons.wikimedia.org/wiki/File:Qurum_Natural_Park.jpg). Paths clipped to park boundary. Width and shelter roofs estimated. |
| Mohammed Al Ameen Mosque | [Night photograph](https://en.wikipedia.org/wiki/Mohammed_Al_Ameen_Mosque). Adjusted night illumination of existing model and added paving along the service lane. |

If the base lm2 export changes, recheck the five anchor matches in addMuscatSites before releasing. The original map tiles remain unchanged.

### Gobra block, 18 November Street

Modelled in `over-oman/src/gobra-block.js` with corrections to the showroom in `bella-showrooms.js`. No photograph is used as a texture; every surface is drawn from the references below.

| Item | Reference | Status |
| --- | --- | --- |
| Bella Gobra facade | Google Maps photograph "Bella Bathwares - Gobra", Zak Toubi, Nov 2026 (supplied by the owner). Pin 23.5985234, 58.3873937. [way 442652800](https://www.openstreetmap.org/way/442652800) | Cream facade, two levels of three recessed bays, tap and WATER STUDIO, Arabic name with three tiles and the line حمامات فاخرة, plaques سيراميك / دشاش / صحي / حنفيات / مغسلة over CERAMICS / SHOWERS / SANITARY / FAUCETS / SINKS, steps, ramp and rails. The small company line above the Arabic name is not legible enough to reproduce. The Latin "Bella" side is hidden by the photo caption and is kept from the earlier showroom photograph. |
| Bella forecourt | Earlier showroom photographs (row above in Ground references) | Paver apron kept. The 2026 photograph does not show the ground beyond the steps, so nothing was changed. Two nose-in cars are illustrative. |
| KFC Nov18Th | Google Maps photograph "KFC \| Nov18Th", Ryan 13obadilla, Apr 2024 (supplied by the owner). Pin 23.599169, 58.387006. Mapped outline, tile building 8949 | South ground floor under an overhang: timber cladding, white badge with red bars, KFC and دجاج كنتاكي lettering, long dark shopfront, red fins at the east corner, raised footway with black and yellow kerbstones, CARHOP posts 1 and 2, red exit sign, grey interlock with two curved white arrows, dark bays by the posts. The portrait on the badge is deliberately left out. Banner panels on the upper wall are drawn without their lettering. |
| KFC forecourt layout | Owner's satellite screenshot of Al Ghubrah Ash Shamaliyyah | Arrow circle, west parking column and the four cars east of the side street are placed from the screenshot, within about 3 m. Bay lines are an estimate. |
| Ocean Restaurant & Coffee Shop, Azaiba | Map label and the owner's pin 23.5986111, 58.3866667, at the north end of tile building 8972 | Name only. No facade photograph was available, so the sign is plain lettering on a blank fascia and its position on the facade is an estimate. |
| Other tenants | Map labels only: Ozone clinics, Oman Click and Track Autocare, TEA TIME, Smartech Car Wash, Sky Station, Bushra Beauty Lounge, Seventeen Fitness Club, Creative Closets, Open Sooq, Sint Overseas, Magnetic Nails, Blue Rose Flower Shop | Not signed. A label does not say which door or fascia a tenant uses. No "Kucu" or other unverified name is shown. |
| Neighbour buildings | Tile buildings 8947, 8948 (south), 8961 (north), 8972 | Mapped outlines and heights. Shopfront bays and blank fascias are generic. AC units on the wall beside Bella follow the 2026 photograph. |
| Central reservation | Owner's satellite screenshot: about 5 m wide west of the side street, narrowing to the east | Kerbed island between the two mapped carriageways. Width is limited to the gap the mapped lanes leave, so it is narrower than the real one. Kerb paint and any openings are unverified; it is closed at both ends of the block. |
| Ground level | Elevation model | The model carries roof heights here (up to 12 m under tile building 8972). One pad at 4.3 m, the open ground east and north of the block, now levels both sides of the street. Source heights are not edited. |

Gaps: Street View could not be opened from the build environment and was unavailable at the showroom pin, so neither approach was checked in panorama. Only the two supplied photographs and the satellite screenshot were available; the Bella showroom page photograph host was blocked. Heights above the ground floors, the KFC side and rear walls, and all neighbour facades are estimates.

### Ground references

- [Al Ameen approach, Oman 360, April 2020](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=23.5778451,58.4148558&heading=35&pitch=-9). Paving, kerb and pale parking bands along [service way 961493841](https://www.openstreetmap.org/way/961493841). Width and spacing estimated. The adjacent mapped asphalt lot remains unchanged.
- [Gobra](https://maps.app.goo.gl/sFdxvGcTLPrM9fGDA) and [Mabellah](https://maps.app.goo.gl/6ePdBaGCsCV1K4zH8) exterior photographs and showroom archive. No usable panorama at either pin or four nearby approaches. Paver dimensions, pattern, drain placement and forecourt limits are approximations. No reference imagery shipped.
- Qurum paths in muscat-plans.js use [kind, outer, ...holes]. 39 clipped segments from footways tagged surface=paving_stones use kind 18. The other 30 retain kind 15. The park, Nesto, museum and mall panorama searches provided no usable exterior ground views.

### Retail entrances and terrain

- [Bousher entrance](https://www.google.com/maps/search/?api=1&query=LuLu+Hypermarket+Bousher+Muscat), [Ruwi frontage](https://www.google.com/maps/search/?api=1&query=Nesto+Hypermarket+Ruwi+Muscat), [Avenues facade](https://timesofoman.com/article/135141-oman-avenues-mall-issues-statement-following-tuesdays-fire). Photos guide materials, lettering, towers and glazing. Secondary sides and locations along each edge are approximate.
- [Avenues surface parking](https://www.openstreetmap.org/way/1262553802) replaces a solid landmark extrusion with the underlying mapped parking lanes. The deck elevation is unverified. Ruwi bays approximate the straight edges of [parking way 1575170108](https://www.openstreetmap.org/way/1575170108). Occupancy is simulated.
- site-grades.js applies local flattened patches at render and sampling time, without editing source heights. Heights and blend distances are estimates. Recheck the entrance views when changing mesh resolution.
