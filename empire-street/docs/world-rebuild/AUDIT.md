# Hardcoded-position audit: Empire Street, build 159 (HEAD e99412fe4)

Paths are relative to `src/` unless marked; the server is in `cloudflare/`. This was read-only: nothing was built, run or changed.

## 10 riskiest couplings
1. **core `world/actors.ts:75` `onShopFloor`** = `x>=0 && y>=3.75 && !inFlat && !carSeat`. Any ground at 3.75 m or higher east of x=0 counts as "upstairs in a shop". That affects saves, map marker, HUD and room rejoin. Fix before adding terrain.
2. **Ground height is one x-only-biased chain, copied in several places**: `world/home.ts:246`, `world/home-cars.ts:109-127`, `world/street.ts:65-75`. It is y=0 in the city and single-valued in (x,z), so a road under a bridge is impossible. Needs one shared `ground(x,z,layer)`.
3. **Shop vehicle routes**: `world/site.ts:2956-3104`, absolute world literals with no local frame.
4. **Traffic visibility and spawning use x only**: `street.trafficEntry` (street.ts:1594), shop activation (game.ts:1754-1779) and lazy district building (street.ts:1643-1651).
5. **`world/mirror.ts` is a self-inverse 180° reflection**, not a general transform. It omits vehicles, y and direct scene additions.
6. **Shop buildings and stairs assume ±z frontage and absolute floor y**: `shop-building.ts`, `shop-floors.ts`.
7. **The server imports client coordinate config** (empire-rooms.mjs:1-16) and rooms carry no map id. Editing constants in place changes validation for old-world rooms too.
8. **Saves and stored poses have no map id.** The server also rejects unknown save fields (empire-protocol.mjs:27-36).
9. **Districts are a west-to-east line**: `GATES`, `eastLimit`, `eastWall`.
10. **HOME is world coordinates throughout** (home.ts, rest.ts, home-car.ts, server reach checks).

**Suggested seam**
- Keep every shop simulated in its own local frame, and generalise Mirror into a rigid placement: origin x/y/z plus quarter turn, with separate `toWorld` and `toLocal`.
- Collision and NavGrid are axis-aligned boxes, so quarter turns are safe and arbitrary angles are not.
- Select a `WorldMap` module by id on both client and server. Do not mutate the existing constants.

## 1. Config
**Plain data**
| Where | Assumption | Needs |
|---|---|---|
| `lotX` in each shop config: burger 0, coffee 30, pizza 46, bakery 62, supermarket 88, icecream 113, carwash 138, petrol 176, fashion 190, electronics 212, cinema 247, gym 269, furniture 304, hotel 326, factory 365, warehouse 391, mall 431, airport 485; south side: noodles 4, arcade 30, boba 49 | x only. `side` (types.ts:250) is the only orientation; no y, z or turn | Placement table keyed by business id |
| Stations | Already site-local | Nothing |
| `carSlots`: pizza.ts:47, furniture.ts:91, factory.ts:64, warehouse.ts:51,59, businesses.ts:71 | Local, but z=4.55 is today's kerb lane heading east | Per-site access points |
| road.ts `ROAD`: near 2.2, parking 3.55, eastbound 6.8, westbound 10.25, cycle 12.56, far 13.7 | World z of one straight road | Lane offsets on graph edges |
| wheel, sunprint, glassworks, kites, boating (POND/DOCK), marina, picnic, motors | World points plus literal predicates: kites.ts:14, boating.ts:41-47, marina.ts:7-23, night-market.ts:7 | Origin plus relative predicates |
| railway.ts `RAIL{120,31}` | Path is relative to origin | Origin only; no rotation support |

**Formulas**
- ridge.ts:7-12, 30-53, 119: height, mountain passes and bridge rise, all from literals.
- southside.ts: `275+i*40`, `-41+i*20`, `69+i*60` grids.
- east.ts: SVG path strings in world metres, shared by road paint, traffic and the map.
- rest.ts:144-160: `restExit` y by kind; `canReachSpot` room literals.
- airfield.ts: mixes local (`gateX`, `standX`) and world (`terrace`, `visitorSecurity`, `terminalSecurity`) values.

## 2. Sites
| Where | Assumption | Needs |
|---|---|---|
| site.ts:412-426 | Group at (lotX,0,0), or rotated PI at FAR_FRONT 15.9. **Throws** if a south shop has an expansion, forecourt, driveway or vehicle service | Placement transform, then remove the restriction |
| site.ts:464-488 | `toWorld`, `worldObstacles`, `findPath`, `doorFront` (z 1.7, rot 0/PI) are north or south only | Route through placement; swap box w/d on 90° |
| site.ts:1162-1173 | NavGrid is local, but filters street obstacles by raw `z1<=.2` | Transform obstacles into the local frame first |
| site.ts:1091, 1018, 2322, 2403-2405, 2577, 2622-2629 | Airport uses SKYLINE world values inside the shop frame | Make local |
| site.ts:2075-2090 | Spawns at x0-38 on ROAD.eastbound | Graph route to the site's access node |
| site.ts:2956-2982 | Exits via DRIVE_EXIT_Z, then `continueHighwayExit` literals (-48/219, radius 5.62, z -26.5, -32.12, -20.88) | Replace with a graph route |
| site.ts:3003-3016, 3055-3104 | Lane thresholds 3.2/5.6; merge scan x -49..-34 | Junction yielding |
| site.ts:2081, 1378 | Cars and cook rig go straight into the scene, bypassing Mirror | Transform |
| mirror.ts | Does not wrap `vehicleBlocked`, `trackRoadVehicle`, y or velocities | See the seam above |
| shell.ts:161 `buildFarShell` | Separate cutaway mesh, because the overhead camera looks toward -z | Choose cutaway walls by world-facing side; E/W shops need a new variant |
| shell.ts:523, 703 | Night lights registered with world x/z/yaw | Pass placement |
| shop-building.ts:63-106, 387-398 | `dir=±1`, `scale.z=-dir` (negative scale), footprint in world axes | Local build in a rotated group |
| shop-floors.ts:195-212, 329-389, ~439-445 | Cutaway, climbing and "inside" tests on world x/z and absolute `levels[]` | Convert the player to local; add base y |
| shop-life.ts:23-102, parking-visitors.ts:50-149 | z-front tests; literals 18.9 and 68.4 | Local or graph |
| street.ts:219-265, 1564-1590 | Kerb gaps, loading bays and expansion yard derived from lotX and z=0 | Per-edge kerb openings |

nav.ts and vehicle-contact.ts are generic and reusable.

## 3. core/game.ts
| Line | Assumption | Needs |
|---|---|---|
| 97-101, 1754-1779 | Active shop = x range plus side of ROAD_MID 7.95; live radius 23/30 along x, friends too | 2D distance to footprint |
| 260-261 | Spawn clamps x only, to [WORLD_X0+1, WORLD_END-.38] | Safe spawn by map id |
| 843-954 | Gate count is a west-east prefix; EXCHANGE pad sits at gate 5 | District polygons; keep unlock order as data |
| 871-881 | Snow shelters from lotX/FAR_FRONT | Placement boxes |
| 1088-1165 | Travel literals (`terminal-two` 579,-5; `south-court` 315,36); arrival offset along z or x | Arrival pose per place |
| 1191-1201 | `canCycleHere` z tests; bridges at -493/53, z 30 | Footprint and bridge data |
| 1477-1521 | Collision for dock, studio, kite, glassworks, rail, home | Move with each place's origin |
| 1563-1608 | Shared-seat zones by literal x/z | Proximity to spot data |
| 1652-1656 | Sea contact teleports to the marina; swim area chosen by z | Water polygons |
| 1728-1743 | "Across the road" and "west end of the street" hints | Real bearings |
| 1854-1859 | Saves x/z only | Map id plus old-to-new remap |
| 2062-2070, 2092-2093, 2116, 2151-2152 | Camera, visitor-bay, playground and audio literals | Per-place data |
| 2156-2161 | Goal marker hidden at x<-58, drawn at y=2.3 | Add ground height |

## 4. Traffic and life
| Where | Assumption | Needs |
|---|---|---|
| street.ts:91-128 | GATES 81, 153.6, 236.6, 293.6, 354.6, 420.6, 474.6; WORLD_END 900 | District map |
| street.ts:207, 1617-1700 | Main traffic is a list **sorted by x**, westbound only, on one z; limits, plough and signals compare x | Rewrite on the graph |
| street.ts:397-430 | `blocksVehicle`/`vehiclesNear` use oriented bodies | Reusable |
| street.ts:1530-1559 | World-edge and water walls as literal boxes | New boundary set |
| street.ts:276-298, 501-721, 800-1535 | Bays, props and districts placed along x | New-world builders; keep old ones |
| home-cars.ts:83-92, 603-625, 763-777 | Water/palm banks, beach-lane easing, x-ordered traffic limit | Data from terrain and graph |
| online/home-car.ts:20-59 | Bays at z 3.55/3.82/18.9/49/98. `HOUSE_BAYS` **order is the wire id** | New positions, same keys and order |
| driving.ts:12-18 | Fuel/wash zones from lotX and z -9.6..4.65 | Site-local test |
| north-highway.ts:11-12, 62, 99-100 | Loops at -56..467.9, z -26.5; residential z 53/29 | Graph routes |
| bay-traffic.ts:13, 44, 57 | SVG path; sleeps when x<500 | The path-following logic is a good template |
| pass-traffic.ts:12-19 | `scenicRoad()` plus junction literals -605/-251 | Best existing arc-length route model |
| city-life.ts:67-70 and draw() | Stalls -40.8/-228/-460/-575, resident y=26, cyclists wrap over 1200 m of x | Place data or graph |
| walkers.ts:10-16, 139-154 | Two z lanes, recycled by x, trees every 9 m | Footpath graph |
| winter.ts:24-31, 269, 287, 339 | Ploughs and sweeper on fixed z, moving along x | Graph edges |
| southside.ts:15-60 | Strips and pitches on fixed z | Origin per block |

## 5. Networking
- **Bounds**: `poseOK` requires |x|, |y|, |z|, |rot|, |stride| < 2000 (protocol.mjs:48-52). Scene characters and cars need only be finite numbers. **I found no movement speed check.** The only movement-distance rule releases bicycle seats beyond 6 m (rooms.mjs:555).
- **Cars have no y** in scene messages or `CarLocation`. Every client must compute identical ground height, and a car on a bridge above a road is ambiguous.
- **Literal or imported coordinate checks**:
  - rooms.mjs:565: flight queue `|x-579|<6, -10<z<1`
  - :193: garden courts at x 34/42, z 35, within 4 m
  - :215, :317: marina landing within 3.48 m
  - :79, :115, :141, :335: glass, kite, picnic and rest spots
  - :264-321: car bays
  - boating.mjs: `nearBoat`/`boatExit`
- **Rest seats** snap to spot coordinates and stay seated only within 0.08 m (rooms.mjs:562), so client and server maps must match exactly.
- **Stored positions**: `players.state` pose, `parked_fleet`, `car_handoff`, `terrace_handoff`, `garden_boat`. All lack a map id.
- **Handshake**: `protocol===1` only, plus feature booleans (rooms.mjs:415, 473-476). Add a map id fixed at room creation, treat a missing value as classic, and refuse mismatched clients clearly.
- **Client**: room.ts:482-493 has spawn literals (8,1.6) and an x-range shop lookup; :788 snaps beyond 3 m.
- **Isolation**: `scripts/room-worker.mjs` with `wrangler.local.jsonc` runs the same server code locally on port 8794. `production-worker.ts:61` also imports that code, so server edits must stay backward-compatible.

## 6. Saves
- state.ts:141, 196: `pos:{x,z}`, default (8,1.6). `SAVE_VERSION` is 2; no y, no map id. `migrate` (215-240) does not validate `pos`.
- state.ts:24-25, 250: key `empire-street-save` plus `-backup`. The test world needs its own key. Also separate `empire-street-character`, `empire-street-travel`, and the `es-online-*` keys (lobby.ts:14-30), which hold online identity and last room.
- **Do not bump the version casually**: recovery.ts and `readKey` reject newer versions, and the server requires `world.v===2` (protocol.mjs:40).
- **Do not add the field to `freshSave()` alone.** The server uses it as a strict template, so older hosts would get `saveError`. Use an optional field whitelisted like `picnic` (protocol.mjs:31-32), or keep the map id outside the save.
- cloud.ts:128-130 stores by game id. Disable it in the test world, or give test games new ids. There is no HTTP save endpoint; room saves go over the WebSocket.
- Upgrades, stock and staff are keyed by business and station id, so they survive relocation if ids stay.

## 7. UI
- ui/street-map.ts:33-37: districts are x intervals. :78-113 hand-drawn geography. :129 road names as fixed z spans. :152-160 bounds 1660x510, clamped to x -648..940, z -228..200. :186 labels around z=8.5. Pins themselves use real x/z.
- ui/map-detail.ts: `districtDetail`, `roadwayDetail` and `coastDetail` draw axis-aligned shops and straight roads. Generate them from graph and footprints.
- ui/hud.ts:324 hides the goal at x<-58; :593-642 has "West of town" text.
- ui/atlas-art.ts is decorative only.

## 8. Rendering
- gfx/stage.ts:351-361 slope look-ahead applies only at x<-80, z<20; :363-371 and :459-461 summit camera literals (-426, -290).
- Overhead camera, shadows and fog otherwise follow the player and are position-independent. Overhead yaw is a fixed street view, so shops facing away or sideways show their backs. This ties to the shell cutaway above.
- `far` is 120+dist overhead, 125 behind and 185 at the overlook. The summit city view needs distant geometry and a larger range.
- gfx/snow.ts:14-33, 68-107, 187-212: shelter texture is **one interval per 0.25 m of x per road side**, starting at x=-80, with road bands baked into the shader. Needs a 2D mask, and rain uses it too (`roofAt`).
- gfx/night.ts:164-190: one light texel per metre over the whole lamp bounding box. It works anywhere, but a wide 2D map costs more memory.
- gfx/surfaces.ts:410-431: road texture assumes a straight strip and `ROAD` offsets. Curved roads need UVs along the edge.

## 9. Test scripts most tied to coordinates
Approximate regex counts; `[a,b]` pairs can include non-coordinates.

| Script | Count |
|---|---|
| streetaccesstest | 112 |
| hometest | 51 |
| publictest, chasewalktest | 25 each |
| streetdetailtest | 21 |
| homeplaytest | 20 |
| wintertest, sandtracktest, gardenplaytest | 18 each |
| internationaltest | 16 |
| commercialtest | 15 |
| carboundstest, acrosstest | 14 each |
| financialtest | 13 |
| uitest, openworldtest | 12 each |

29 of 85 scripts also read `lotX`, `x0` or `FAR_FRONT`. Keep these as the classic-world regression suite and write map-driven tests for the new world.

## What I only sampled
- site.ts staff sections (~1240-1990, 2260-2850, 3270-3873): grep only.
- street.ts district builders (800-1530), home.ts meshes, flight.ts, shop-upper.ts, winter.ts, southside.ts and hud.ts: grep or partial reads.
- Railway server: only parts read; its seat and platform checks were not traced. online/room.ts was grepped, with 470-545 read.
- Barely opened: international.ts, highlands.ts, cloud-peak.ts, ridge-village.ts, corniche.ts, apartments.ts, east*.ts, garden-life.ts, beach-life.ts, sky-life.ts, music and audio placement. Expect more literals there.
- Test scripts: counted, not read.
