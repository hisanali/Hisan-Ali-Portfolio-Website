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

## What would help

Any of the following would let the assumptions above be checked and corrected:

1. Network access for the session to `commons.wikimedia.org` and `upload.wikimedia.org`, or
2. a handful of photographs (or Street View notes like the four above) for: a residential street
   in Al Khuwair or Al Ghubra, a shopping street in Salalah, a village street in the interior, a
   rural junction where a graded track meets a paved road, and one motorway cross-section; or
3. the road-markings chapter of the Oman Highway Design Standards.
