# Al Ma’bela 5 km preview

Open radius.html through the local server. Choose a listing or zoom in and click an individual footprint. The map opens the game from a nearby clear road, or requests a Google Street View panorama from that road. A map link does not guarantee imagery. The normal game keeps its existing movement limits and imagery. Only mabela.html?radius=5 loads the wider survey.

## Coverage

The circular extract uses 23.649679, 58.0934382 and the rotation in tools/real/plan.py. It contains 1,435 existing plots and 27,673 additional footprint models. A model can represent multiple units, an outbuilding, or a fragment. Numbers do not establish how many physical buildings or businesses exist. Open data can miss construction and newer businesses. The radius also includes unmapped land. Outer road widths, elevations, shop bays, rooflines, windows, surface materials, lighting and tree species are approximate. The existing pedestrian and traffic network stays in the original area. The survey assumes flat ground and has no complete system of bridges, signals, boundaries, private entrances or interiors.

The 563 listings combine named map points with a few visual corrections. 77 signs are drawn in 67 buildings. A name on a footprint is a candidate identification. Most signs have estimated layouts. June 2024 Street View evidence at 23.6535766,58.1221344 shows New World and Sadaf below green glazing, with vehicles parked perpendicular to the frontage. At 23.6379016,58.1133779 the photographed supermarket reads Al Marwa despite an Al Safa listing, with Golden Ice opposite. Both sign dates and exact business extents may have changed. These references support visible frontage details only. No photographic verification of all surrounding buildings has taken place.

## Rebuild

Use Node with the project's dependencies, Python with requests, shapely 2, pyarrow, numpy and mapbox-earcut. Run from afterdark/next. Pickles must be locally generated and trusted. The map release is pinned in fetch.py. Overpass features change over time. Keep the input files for exact reruns.

```sh
R=$(mktemp -d)
node tools/real/core.mjs > "$R/core.json"
python3 tools/real/fetch.py buildings building "$R/building.pkl" --radius
python3 tools/real/fetch.py transportation segment "$R/segment.pkl" --radius
python3 tools/real/fetch.py places place "$R/place.pkl" --radius
python3 tools/real/services.py "$R"
python3 tools/real/radius.py "$R"
python3 tools/real/surroundings.py "$R"
node tools/real/safe-starts.mjs
node build.mjs mabela
node --test tests/*.test.mjs
```

The extract is stored in assets/mabela-5km.json and attributed in CREDITS.txt. Routes and building indices are specific to this extract. The collision and spawn tests do not verify the appearance of shops or prove that the road network is fully connected.
