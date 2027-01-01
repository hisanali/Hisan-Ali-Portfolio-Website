# Afterdark: real Oman master plan

Status: approved and under way. Built so far: the first block of Ma'bela and two stretches south of it along Halban Street, as far as the shops past Brilliant Homes, and Road 10 from there to the big junction inland, the blocks across it, and on to the second cross road. It replaces the earlier idea of adding invented places around the Muttrah map.

## The idea

Build real Muscat one block at a time, starting in Ma'bela at Bella Bathwares, then always the nearest block next. Roads and building outlines come from the real map. What the map does not know (fronts, signs, colours, heights) comes from photos.

![Ma'bela, first block](mabela-day-one.png)

## What the real map gives us

Checked on 30 December 2026 for a box of about 6.6 x 6.1 km covering Ma'bela and its edges.

| | Whole box | First block (600 x 600 m) |
|---|---|---|
| Road pieces | 6,157 (paths included) | 115, about 8 km |
| Building outlines | 21,728 | 165 |
| Listed places | 616 | 13 |
| Building heights or floors | not counted | none |

- Good: road lines, junctions, roundabouts, building outlines and positions. Most outlines were traced by computer from aerial pictures, so some will be wrong.
- Missing: heights, shop fronts, most shop names, road widths, kerbs, parking, trees and signs. Some listed places will have closed or moved.

## Where each detail comes from

| Detail | Source |
|---|---|
| Roads and building outlines | Overture Maps and OpenStreetMap, with credit shown in the game |
| Hills and wadis | open height data, already used in Over Oman |
| Shop fronts, signs, colours, floors | the owner's own phone photos and video, photos a shop agrees to share, and shops' own websites for facts such as opening hours |
| Bella Bathwares | the showroom models already made for Over Oman, rebuilt for close-up walking |
| Google Maps and Street View | not a source to copy from. Google's published Map Tiles policy does not allow making content based on its maps, and lists tracing and 3D models as examples |

Photos are looked at, never pasted onto walls. Everything is drawn by us.

## Shops and brands

| Group | In the game |
|---|---|
| Bella Bathwares, SOAL Oman, Hisan Ali | real name and sign, once confirmed by the owner |
| Real shops in the block | real place, size, trade and name, in our own plain lettering with no copied logo or phone number. Changed on 30 December 2026, when the owner asked for only real things; the owner confirmed the same day that the names stay on the public preview. `NAMED` in `src/mabela/real.js` blanks every neighbour's board at once. A shop that is not known gets no name |
| Big chains (supermarkets, fuel, telecom, banks, food) | the same rule |
| State emblem, royal logo | never |

## One block, start to finish

1. Fetch the real roads and outlines and mark mistakes.
2. List every building: shop, home, mosque, workshop or empty land.
3. Collect photos, then set floors, fronts, signs, parking, trees and wear.
4. Build roads, kerbs, buildings and lights at true size.
5. Add the people, cars and sounds that suit that street and hour.
6. Make at least one place enterable.
7. Compare with photos, test on desktop and touch, measure loading, update the preview.

Anything without a photo is marked "approximate" in the block's checklist, so guesses are never shown as real.

## Order

| Stage | Area | Main places |
|---|---|---|
| 1 | Ma'bela, first block | Bella showroom you can enter, hotel apartments, mosque, main road, roundabout |
| 2 | Rest of Ma'bela | shop streets, workshops, homes, malls |
| 3 | Al Khoud and Seeb | university side, old Seeb souq and fishing beach |
| 4 | Al Mawaleh and the airport | malls, vegetable market, airport road |
| 5 | Azaiba and Ghubra | Bella Gobra on 18 November Street, beach |
| 6 | Bawshar and Al Khuwair | Grand Mosque, ministries, offices |
| 7 | Qurum | beach, park, shopping |
| 8 | Muttrah and Old Muscat | corniche, souq, forts |
| 9 | Beyond Muscat | Barka, Nizwa, Jebel Akhdar, Sur, Sharqiya sands, Sohar, Salalah |

A block is 600 x 600 m. The Ma'bela box alone is about 110 blocks, so one block at a time means months for this one area. Main roads and important places come first; quiet home streets can be simpler until their turn.

## What happens to today's game

- The Muttrah map stays exactly as it is, with its saves and routes. Ma'bela opens as a second place, reached by a trip.
- The people, cars, clothes, lights, shops and driving already made are reused.
- When the real blocks reach Muttrah, we decide whether to move today's Muttrah pieces onto the true streets.
- Only nearby blocks load, so start-up should stay as light as now. This is measured on the first block before any second block starts.

## Main risks

- Few photos means few true shop fronts. This is the biggest limit on realism.
- Today's map code expects straight, square streets. Real Ma'bela is turned and uneven, so the first block needs new road and pavement work and will take the longest.
- Private homes are shown as ordinary houses, with no names or personal details. Government and security sites stay plain.
