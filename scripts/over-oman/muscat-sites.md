# Muscat landmarks

The supplemental models in `src/muscat-sites.js` use local metre offsets in `src/muscat-plans.js`. Source geometry © OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright). The numbers below identify the source objects. No external photographs are bundled. Heights, materials, sign lettering, storefront modules and openings are artist estimates.

| Site | Evidence and limits |
| --- | --- |
| Bella Gobra | [Showroom photograph and pin](https://bellabathwares.com/showrooms/gobra), [way 442652800](https://www.openstreetmap.org/way/442652800). Nearest footprint, about 8 m from the pin. Provisional. |
| Bella Mabellah | [Showroom photograph and pin](https://bellabathwares.com/showrooms/mabellah), [way 1255193975](https://www.openstreetmap.org/way/1255193975). Pin inside footprint. |
| Oman Avenues Mall | [Mall](https://www.omanavenuesmall.om/), [way 354859522](https://www.openstreetmap.org/way/354859522), [exterior reference](https://www.pinterest.com/pin/pin-di-akhtarnazneen-su-quick-saves-nel-2024--646899934008368514/). Entry locations approximate. |
| LuLu Bausher and Nesto | [LuLu way 59297999](https://www.openstreetmap.org/way/59297999), [Nesto way 506526609](https://www.openstreetmap.org/way/506526609). Mapped names and plans. Exterior references below. |
| Children's Museum | [Two domes](https://en.wikipedia.org/wiki/Oman_Children%27s_Museum), ways 339873627 and 441758410. Second dome inferred from adjacent round footprint. |
| Qurum Natural Park | [Park](https://www.openstreetmap.org/way/257266841), [lake and islands](https://www.openstreetmap.org/relation/228619), [pavilion reference](https://commons.wikimedia.org/wiki/File:Qurum_Natural_Park.jpg). Paths clipped to park boundary. Width and shelter roofs estimated. |
| Mohammed Al Ameen Mosque | [Night photograph](https://en.wikipedia.org/wiki/Mohammed_Al_Ameen_Mosque). Adjusted night illumination of existing model and added paving along the service lane. |

If the base lm2 export changes, recheck the five anchor matches in addMuscatSites before releasing. The original map tiles remain unchanged.

### Ground references

- [Al Ameen approach, Oman 360, April 2020](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=23.5778451,58.4148558&heading=35&pitch=-9). Paving, kerb and pale parking bands along [service way 961493841](https://www.openstreetmap.org/way/961493841). Width and spacing estimated. The adjacent mapped asphalt lot remains unchanged.
- [Gobra](https://maps.app.goo.gl/sFdxvGcTLPrM9fGDA) and [Mabellah](https://maps.app.goo.gl/6ePdBaGCsCV1K4zH8) exterior photographs and showroom archive. No usable panorama at either pin or four nearby approaches. Paver dimensions, pattern, drain placement and forecourt limits are approximations. No reference imagery shipped.
- Qurum paths in muscat-plans.js use [kind, outer, ...holes]. 39 clipped segments from footways tagged surface=paving_stones use kind 18. The other 30 retain kind 15. The park, Nesto, museum and mall panorama searches provided no usable exterior ground views.

### Retail entrances and terrain

- [Bousher entrance](https://www.google.com/maps/search/?api=1&query=LuLu+Hypermarket+Bousher+Muscat), [Ruwi frontage](https://www.google.com/maps/search/?api=1&query=Nesto+Hypermarket+Ruwi+Muscat), [Avenues facade](https://timesofoman.com/article/135141-oman-avenues-mall-issues-statement-following-tuesdays-fire). Photos guide materials, lettering, towers and glazing. Secondary sides and locations along each edge are approximate.
- [Avenues surface parking](https://www.openstreetmap.org/way/1262553802) replaces a solid landmark extrusion with the underlying mapped parking lanes. The deck elevation is unverified. Ruwi bays approximate the straight edges of [parking way 1575170108](https://www.openstreetmap.org/way/1575170108). Occupancy is simulated.
- site-grades.js applies local flattened patches at render and sampling time, without editing source heights. Heights and blend distances are estimates. Recheck the entrance views when changing mesh resolution.
