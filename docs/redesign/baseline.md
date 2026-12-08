# Redesign baseline (Phase 0)

Taken 3 December 2026 from the live site, built from `main` at `c3c3d0f`. To see the "before" state again at any time, check out that commit.

## Speed and quality

Lighthouse 12, mobile emulation with simulated slow 4G. These are lab numbers from one run per page on a cloud machine, so use them to compare before and after, not as real-visitor figures. Raw values are in `baseline-lighthouse.json`.

| Page | Speed | Accessibility | SEO | First paint | Largest paint | Blocking | Layout shift | Weight | Stylesheets |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 71 | 100 | 100 | 2.8 s | 4.6 s | 290 ms | 0 | 515 KB | 9 |
| About | 79 | 100 | 100 | 2.7 s | 4.1 s | 198 ms | 0 | 508 KB | 10 |
| Services | 75 | 93 | 100 | 2.6 s | 3.7 s | 187 ms | 0.171 | 396 KB | 10 |
| Work | 72 | 100 | 100 | 2.8 s | 4.8 s | 214 ms | 0 | 540 KB | 11 |
| Lab | 82 | 100 | 100 | 2.7 s | 3.2 s | 292 ms | 0.007 | 392 KB | 10 |
| Tools | 84 | 100 | 100 | 2.9 s | 3.7 s | 0 ms | 0 | 375 KB | 10 |
| Games | 72 | 95 | 100 | 2.8 s | 5.8 s | 170 ms | 0 | 1,389 KB | 10 |
| Insights hub | 80 | 100 | 100 | 3.3 s | 4.1 s | 25 ms | 0 | 1,105 KB | 14 |
| Contact | 79 | 96 | 100 | 2.8 s | 3.9 s | 130 ms | 0.111 | 392 KB | 10 |
| Typing Trainer | 87 | 98 | 100 | 3.0 s | 3.3 s | 86 ms | 0 | 393 KB | 11 |
| Article (Oman fact file) | 82 | 97 | 100 | 3.1 s | 3.8 s | 81 ms | 0 | 625 KB | 17 |
| Arabic home | 68 | 95 | 100 | 4.4 s | 5.6 s | 0 ms | 0 | 718 KB | 12 |

What holds the speed score down on every page:

- Render-blocking stylesheets. Lighthouse estimates about 1.0 to 1.4 s saved if they were not blocking.
- Unused CSS: 79 KB on most interior pages, 122 KB on articles.
- First paint is between 2.6 and 3.3 s everywhere, 4.4 s on the Arabic home page.

Targets for the redesign: speed 90 or higher on Home, Tools, Play and articles; largest paint under 2.5 s; layout shift under 0.1 on every page (Services and Contact are over today); accessibility and SEO stay at or above today's scores.

## Search metadata

`baseline-urls.json` holds the status, title, description, canonical link, robots rule, first heading, language, `hreflang` values, structured-data types and social image for all 296 live pages (the 294 in the sitemap plus Tideworn and Eight Worlds).

State on the baseline date:

- All 296 pages return 200. No duplicate titles.
- 128 titles are longer than 65 characters and may be cut short in search results.
- Tideworn and Eight Worlds are missing from the sitemap and have no canonical link or first heading. Eight Worlds has no description.
- 15 pages carry no structured data: Games hub, Evermile, Tideworn, Eight Worlds, PDF Editor, Packaging Studio, Painting Studio, Cube Studio, Content Analyzer, the three legal pages, and three landing pages (best digital marketer, freelance digital marketer, SEO expert).

## Checking a later phase against the baseline

Snapshot a local build and report anything that was removed or changed:

```bash
node scripts/redesign-url-snapshot.mjs /tmp/after.json --base http://localhost:3000 --compare docs/redesign/baseline-urls.json
```

Leave out `--base` to check the live site. Added structured data or languages are not reported; removed or changed values are. The command exits with an error when it finds differences, so intended changes (a rewritten title, for example) need a look, not a blind pass.
