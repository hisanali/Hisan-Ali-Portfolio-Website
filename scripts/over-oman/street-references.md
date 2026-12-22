# Streets, paving and ordinary buildings: what the detail rests on

This records what was looked at before roads, interlock paving and ordinary buildings were
redrawn, what could not be looked at, and which choices are therefore assumptions. Nothing here
changes the map: road alignments and classes, building footprints, imagery, terrain and landmark
exclusions are the published `w2`, `c`, `h`, `bx1` and `lm2` data, untouched.

## Street-level references

### Seen by the site owner in Google Street View (reported to the session, not viewed by it)

Used as local references for the places named, not as national rules.

| Place | Date | Link | What was seen |
| --- | --- | --- | --- |
| Way 4203 by the Shell station, Ruwi | Dec 2024 | https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=23.595193,58.5522884 | Faded white lane dashes, continuous yellow edge lines, a segmented light-concrete divider, a pale paver wedge at a driveway |
| Al Mabelah industrial area | Jul 2024 | https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=23.6572489,58.0937131 | Flush dusty forecourt with no kerb, shaded glass shop fronts, gravel road edges |
| Nizwa, by the souq | Mar 2024 | https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=22.9328966,57.5329055 | Broad dusty parking apron, thin red bollards, ochre shop arcades, patched asphalt |
| Salalah, north side of Sultan Qaboos Mosque | Jul 2016 (Maps photo by Ayush Singh, 17.017394, 54.09374) | - | Pale mixed rectangular pavers curving round grass, kerb painted alternately dark and light, slim black path lamps |

How each was used:

- **Yellow edge lines, white lane dashes, worn paint** (Ruwi): classified roads (motorway to
  tertiary) get continuous yellow edge lines and white dashes, both faded unevenly.
- **Pale paver wedge at a driveway** (Ruwi): where a mapped service road meets a kerbed street,
  its crossing of the footway is laid in pale pavers.
- **Flush dusty forecourt, gravel edges** (Mabela): residential and unclassified streets get no
  kerb, only a ragged dusty margin; unlit (out-of-town) roads get a gravel shoulder.
- **Patched asphalt** (Nizwa): repair patches on every road, more of them on back streets.
- **Ochre shop arcades** (Nizwa): in the interior region the ground floor of a block is drawn as
  round-headed openings and the wall palette runs to sand and ochre.
- **Not used**: the red bollards, the divider, the alternating kerb paint and the path lamps. They
  are site-specific objects the map does not hold, and placing them elsewhere would be invention.

### Published sources read by the session

- Muscat Municipality asks owners to use white and its shades for exterior walls, projections and
  fences (Times of Oman, Aug 2024): https://timesofoman.com/article/149005-muscat-residents-urged-to-use-white-shades-on-buildings
  Used for: the capital's wall palette is mostly white and off-white.
- Building Regulations 2017 (parapet walls, staircases, mechanical equipment and water tanks are
  roof elements left out of the height measure): https://nsg.gov.om/data/Building%20Regulations%202017%20En.pdf
  Used for: roof parapets, stair rooms, roof tanks and condensers as normal roof furniture.
- Regulations for Organizing Building 2020, art. 16 (potable water tanks may stand on top of a
  building): https://faolex.fao.org/en/documents/LEX-FAOC202102/regulations-for-organizing-building-omn-2020
  Used for: water tanks on roofs.

### Looked for and not reached

| Source | Result |
| --- | --- |
| Google Street View Static API | Refused without an API key (`REQUEST_DENIED`). The session did not view any panorama itself. |
| Wikimedia Commons (geosearch and categories for Ruwi, Mabela, Nizwa, Salalah, Al Khuwair, Al Hamra) | Host not reachable from the session. No photographs viewed. |
| Mapillary, KartaView | Hosts not reachable from the session. |
| Oman Highway Design Standards (marking colours and widths) | Found only as an index; the markings section was not readable. Line widths, dash lengths and edge offsets are therefore estimates. |

## Gaps and assumptions

- **No photograph was viewed by the session for any place.** Every street-level detail that is not
  in the table above comes from the map data (class, lit/built-up flag, unpaved flag, how a road
  ends) plus general knowledge of Omani streets that could not be checked here.
- **Footways are a cross-section, not a mapped feature.** Primary to tertiary roads in built-up
  areas are drawn with a kerb and a 1.4 to 1.7 m interlock footway on both sides. The map has no
  footway data; real streets vary, and a dual carriageway's median side gets one too.
- **Rural and Khuwair/Salalah streets** have no local reference at all.
- **Building storeys, openings, balconies, tanks and wall units are plausible, not surveyed.**
  Heights come from the map where it has them and from footprint size otherwise (as before).
  Regional colour is a weighting, not a survey.
- **Plot walls, gates, street trees, bollards, signs, medians and street furniture are not drawn**
  because the map does not hold them.
- **Shop fronts carry a blank fascia board**; no names or logos are invented.

## How the street detail is drawn

- **Painted levels.** Roads, verges, pavers and shadows are painted top-down into a stack of
  pictures laid over the terrain. The closest is 96 m across: 9.4 cm a texel on desktop (1024),
  18.75 cm on touch devices (512). A 12 to 15 cm line cannot stay sharp at that size.
- **The trace.** The two closest levels (96 m and 256 m) therefore also record, per texel, which
  road lies there and where the texel sits on it: signed distance from the centre line, the
  direction of the road, distance along, half width, class and how the road ends. Roads are
  written in the painter's order (lesser first, corners last), so junction gaps and driveway
  crossings come out as painted. From the trace the ground shader works out each screen pixel's
  exact place on the road and draws lane dashes, yellow edge lines, stop lines, kerb units and
  their joints, footway edges, dropped kerbs and car-park bay lines with box-filtered edges:
  sharp close to, and fading to their true share of a pixel further off, so thin lines do not
  flicker. Where a float picture cannot be drawn into, the painted lines are used as before.
- **Asphalt.** Chippings (2 cm), grit (3 to 7 cm) and a mottle of mixes (1 to 4 m) are added in
  the ground shader near the eye. Each fades out before it is smaller than a pixel.
- **Gravel and tracks.** Gravel carries stones of mixed sizes near the eye; a graded track has two
  wheel paths pressed darker and a ridge of loose stone between them.
- **Shadow edges.** A painted shadow is all or nothing in each texel, so a slanted edge is a
  staircase, and at the driver's feet the stairs showed as saw teeth (clearest beside the Mabela
  station canopy, before and after this work). Near the eye the ground shader now reads the picture's next size down, where the stairs are
  already averaged into part-covered texels, with four taps that blend without a crease, and takes
  the middle of that ramp: one straight edge with a penumbra about two texels wide (19 cm on
  desktop, 38 cm on touch devices).
- **Repainting only what is near.** The two closest levels are repainted every few metres of
  travel. Road tiles are nine kilometres across, and each repaint used to be handed every road
  in them. Each tile now keeps a short list of the roads within 400 m of the eye (sorted again
  after 110 m of travel) and the close levels draw only those. Measured in iPad settings at
  Ruwi, one repaint of the closest level: 546,495 triangles in 30 draw calls before this work;
  1,163,103 in 84 with the trace added; 512,355 in 63 with the short lists (every painting pass
  kept). Of what remains, a few thousand triangles are roads and junction corners; the rest are
  building shadows and footprints, as before.
- **Nothing is mapped that the data does not hold.** The trace is built from the same `w2` road
  lines and the `rj1` end records (made by `build_junctions.py` from those lines alone).

## Known limits

- The edge of unkerbed asphalt (back streets, rural roads) is still a painted edge, soft over
  one texel, under a drift of dust or gravel.
- Rounded junction corners and their kerb returns are painted, not traced.
- Two roads that cross without either ending (no junction in the map at the crossing) keep their
  centre lines through the crossing, as before. Edge lines and kerbs now stop wherever another
  road's surface covers the strip beside the asphalt, so they no longer run across such a mouth.
- On a slope everything painted lies on the terrain, so paving is flush by construction; a
  building is set at one level and shows a rendered foundation on its downhill side rather than
  stepping with the ground.
- Buildings drawn from real outlines in the capital (not rectangles) get the new walls and
  openings but no balconies or roof fittings: their shapes are not rectangles to hang them on.
- The shadow-edge filter straightens stairs up to about four texels long. An edge within a few
  degrees of the picture's axes has longer, shallower stairs and keeps a faint ripple; and the
  penumbra is wider than the sun really gives (about 6 cm under a petrol station canopy).
- Rendering here was done in software (no GPU), so frame times could not be measured. Draw
  calls and triangle counts are reported instead; frame rate on a real iPad still needs checking.
  The ground shader does more work per pixel near the eye than before (trace decode, grain,
  shadow taps); the page's existing adaptive resolution (down to 0.6 of full size when frames run
  slower than 26 ms) is the safety net, and is unchanged.
- Touch was tested with synthetic touch events in a desktop browser engine at iPad sizes, not on
  an iPad: Safari's own behaviour (memory limits, float render targets, thermal throttling) is
  not covered. If half-float render targets are missing, the painted lines are used as before.

## Evidence

Matched before/after pictures, draw counts and the touch check are in `evidence/streets/`
(see its README). The capture method pins the car to the nearest mapped road and sets the
aircraft's height explicitly, so each pair shows the same view.

## What would help

Any of the following would let the assumptions above be checked and corrected:

1. Network access for the session to `commons.wikimedia.org` and `upload.wikimedia.org`, or
2. a handful of photographs (or Street View notes like the four above) for: a residential street
   in Al Khuwair or Al Ghubra, a shopping street in Salalah, a village street in the interior, a
   rural junction where a graded track meets a paved road, and one motorway cross-section; or
3. the road-markings chapter of the Oman Highway Design Standards.
