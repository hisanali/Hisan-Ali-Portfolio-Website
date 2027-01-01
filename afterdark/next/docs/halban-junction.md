# Halban Street at Al Rokn

[Open this corner in Darb Oman](https://hisanali.com/afterdark/next/mabela?start=junction). The player starts off the carriageway on the Al Rokn side. Bella remains the home car location. The two districts share one save.

## Evidence and interpretation

The game uses local metres, with positive X along Halban Street towards the junction from Bella. The outlines and roads start from the game's existing map data. Street imagery informed the details listed below. The panels, shop windows, merchandise and buildings are drawn in the game. Its starting images are renders from the playable scene.

- [July 2024 view across Halban Street](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=23.6505445,58.0935206&pano=fcrSlYLAPGfvu-511rBYGA&heading=107&pitch=0&fov=52) and [aerial view](https://www.google.com/maps/@23.6503989,58.0935031,129m/data=!3m1!1e3) show open gravel on the east side. The existing road segments 142 and 157 meet side road 143 in a T. Removed two inferred road-edge shops and the two automatically placed trees. Kept the open ground in front of the stepped row.
- The [Jazeera Paints gallery](https://www.google.com/maps/place/دهانات+الجزيرة+Al+Jazeera+paints/@23.6503989,58.093825,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhBJywI1eqH7qlNKBq5l1E_L!2e10!3e12) has a December 2026 image with a white service door beside the glass, a white bilingual board and a narrow colour strip. This matches the end of the setback row. Its exact measured footprint is uncertain. The neighbouring bays have no confirmed current names. Al Fozan photos show work at customer properties. Its pin alone cannot establish which bay carries the shop.
- [Bassit and Al Rokn](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=23.6503567,58.0934353&pano=3hW066GYOF1BH4_MfR6qZg&heading=308&pitch=7&fov=92) and [the Al Rokn side entrance](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=23.6507184,58.093429&pano=J38AE9FtFWZiH4g21BbcFQ&heading=212&pitch=2&fov=90) show the dark stone sign, the orange lettering facing the side street, shutters, landing and railing. The side door, raised steps and low rail are represented separately from the main showroom.
- [Auto parts corner](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=23.6508292,58.0936516&pano=TvMqwc52r3XVyMyTPZ9xeg&heading=289&pitch=10&fov=79) shows the six-storey corner, yellow car window panels, Nooraei, the lower Captain frontage and a utility building. The game separates those heights and keeps the rear shops. The motor vehicle drawings on the glass are simplified.
- [The ceramic and stone shops](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=23.650741,58.0936132&pano=QfKeZPI6pK7TujE0AgbkTw&heading=107&pitch=9&fov=75) put Madina at the end of a seven-storey block beside the other stone merchants. The street views are from July 2024. Previously pinned Jannat, Al Afzal and Pan Gulf could not be placed on those ground-floor elevations.

Street and building dimensions, colours, logo shapes, unreadable smaller text, stock and rear elevations remain estimates. Phone and registration numbers are omitted. The photos span different dates, so shop occupancy may have changed.

## Checks

Run `node build.mjs mabela`, then `node --no-warnings --test tests/*.test.mjs`. Serve the repository root and set `BASE_URL` to its origin for `node tests/mabela-browser.cjs` and `node tests/darb-browser.cjs`. The latter supports an optional existing directory in `PROOFS` for screenshots.
