# Al Ma’bela 5 km preview

Open radius.html through the local server. Choose a listing or zoom in and click an individual footprint. The map opens the game from a nearby clear road, or requests a Google Street View panorama from that road. A map link does not guarantee imagery. The wider survey loads by default. Use ?radius=core for the original district or ?radius=5 for the extra map link. Ordinary starts can fall back to the original district if the survey download fails.

## Coverage

The circular extract uses 23.649679, 58.0934382 and the rotation in tools/real/plan.py. It contains 1,435 existing plots and 27,685 additional footprint models. A model can represent multiple units, an outbuilding, or a fragment. Numbers do not establish how many physical buildings or businesses exist. Open data can miss construction and newer businesses. The radius also includes unmapped land. Outer road widths, elevations, shop bays, rooflines, windows, surface materials, lighting and tree species are approximate. The existing pedestrian and traffic network stays in the original area. The survey assumes flat ground and has no complete system of bridges, signals, boundaries, private entrances or interiors.

The 564 listings combine named map points with a few visual corrections. The 135 candidate approaches cover 114 footprints. Of those approaches, 87 have reconstructed frontages with 171 typeset panels. One additional reflective service façade has no lettering. The other 47 lack a reliable sign match. They include missing panoramas, indoor images, side and rear views, and neighbouring shops. Listing names remain searchable even when the visible wording differs. The map also searches panel text. See assets/mabela-fronts.js for dates and observations keyed by listing index. Wording may be translated or abbreviated. Layout, colour, dimensions and mapping to the footprint are estimates.

Of the additional footprints, 17,972 have estimated heights from 2018 GHSL neighbourhood averages adjusted for land use and size. A grid cell spans many buildings. The geometry pass marks 5,979 wall sections close to other footprints and picks an edge other than the first for 8,136 potential entrances. These tests cannot locate a door precisely or detect missing buildings. The original 1,435 plots are outside this pass.

 June 2024 Street View evidence at 23.6535766,58.1221344 shows New World and Sadaf below green glazing, with vehicles parked perpendicular to the frontage. At 23.6379016,58.1133779 the photographed supermarket reads Al Marwa despite an Al Safa listing, with Golden Ice opposite. Both sign dates and exact business extents may have changed. These references support visible frontage details only. No photographic verification of all surrounding buildings has taken place.

The sightline pass checks the car and walking spawn against other building footprints. The latest pass adjusted 3,742 plot starts. For 571 plots the map and game now aim at an outer wall. Another 439 have limited views. Fences, street furniture and vegetation can still block sight. At 23.659327, 58.1083914, June 2024 imagery shows the Toyota dealership and recessed service wing. The forecourt, parked cars and glazing are approximations. At 23.658379, 58.1089816, June 2024 imagery shows Honda Service & Parts with a silver canopy, parking, a white compound wall and a neighbouring Kapsen tyre board. The tyre board is additional to the listing panels. The side wall lengths and positions of vehicles and planters are estimates.

For the July 2024 industrial rows, sign spans are estimated distances along the wall. Separate shops can share a footprint, so both the camera and panorama link target their own span. Unconfirmed neighbouring units use approximate materials. Some lettering is translated or shortened. The observations document the visible frontage, not the current tenant. The photographic check of the wider district is incomplete.

## Rebuild

Use Node with the project's dependencies, Python with requests, shapely 2, rasterio, pyarrow, numpy and mapbox-earcut. Run from afterdark/next. Pickles must be locally generated and trusted. The map release is pinned in fetch.py. Overpass features change over time. Keep the input files for exact reruns.

```sh
R=$(mktemp -d)
node tools/real/core.mjs > "$R/core.json"
python3 tools/real/fetch.py buildings building "$R/building.pkl" --radius
python3 tools/real/fetch.py transportation segment "$R/segment.pkl" --radius
python3 tools/real/fetch.py places place "$R/place.pkl" --radius
python3 tools/real/services.py "$R"
python3 tools/real/radius.py "$R"
python3 tools/real/surroundings.py "$R"
python3 tools/real/neighbours.py "$R"
python3 tools/real/setbacks.py
node tools/real/safe-starts.mjs "$R/samples.json"
python3 tools/real/sightlines.py "$R/samples.json"
python3 tools/real/elevations.py "$R"
python3 tools/real/roadside.py "$R"
node build.mjs mabela
node --test tests/*.test.mjs
```

The extract is stored in assets/mabela-5km.json and attributed in CREDITS.txt. Routes and building indices are specific to this extract. The collision and spawn tests do not verify the appearance of shops or prove that the road network is fully connected.

The outer map shows dirt tracks in tan when zoomed in. OpenStreetMap surface tags matched 264 unpaved and 1,461 paved road segments. Untagged tracks default to dirt. Tower and barrier locations and speed limits come from mapped features. Dimensions, wire sag, stones, wheel tracks, wear and paint are illustrative. These details have not been checked against individual panoramas.

The 7705 Way and Brothers distribution lines use estimated pole locations from the July 2024 views. Workshop signage includes translated category text. Parking depth and occupancy are approximate.


## Liaqat and road clearance

[Building 15](https://maps.app.goo.gl/v6XYuxWLPt7PtzG38?g_st=ic) opens at mabela.html?radius=5&pin=563. The July 2024 panorama shows eight residential window rows above retail. The shop lettering is reconstructed and partly abbreviated. The front edge and parking layout are estimates from the satellite reference. The rear row has its own outline. Re-export core.json after editing plan.js.

The clearance pass adds an estimated verge on unsigned survey buildings previously clipped against the road. The test uses the nearest point on the entire footprint, including corners and service lanes. It cannot determine the real frontage depth. Keep at least 90 percent of each adjusted footprint. Pin 473 has a separate adjustment for the visible parking bays and kerb. Parking surface colours and unit sizes are approximate.
