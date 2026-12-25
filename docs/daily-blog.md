# Daily blog post

One new Insights article a day, in English and Arabic, published to https://hisanali.com/blog/.

## Pick the topic

1. Start from the latest `main`, then read the first 40 entries in `app/insights-catalog.ts`. Never repeat a subject that is already covered. If the news changes an existing article, correct that article too.
2. Search for news from the last few days: Google Search and Ads, Meta, WhatsApp, TikTok, Snapchat, AI tools, and Oman or GCC business, retail, tourism and regulation. Vary the subject from day to day.
3. Choose the item that most changes what a business in Oman should do this week. If there is no real news, write a practical guide tied to the season. Never dress up old news as new.
4. Open the sources. Every fact needs a source you have read, official where possible, and at least two sources in total. Say what is not known yet. Leave out anything you cannot confirm. Do not invent figures, quotes, clients or results.

## Write it

Plain English, short sentences, 450 to 700 words. Lead with what changed, then who it affects, then what to do. Give exact dates. Link to one or two related articles. For laws and regulated sectors, link the official text and do not give legal advice.

Make a draft folder outside the repository with three files:

- `post.json`: `slug`, `date` (Muscat date), `topics` (keys from `insightTopics`), `local`, `category`, `metaTitle`, `title`, `description` (under 165 characters), `deck`, `caption`, `cover` (`background`, `accent`, `kicker`, two short `lines`, three one-word `chips`), `sources` as `[name, url]`, `related` as three `[label, slug]`, and `cta` (`title`, `text`, `service`: a service key such as `seo`, `google-ads`).
- `body.html`: `p`, `h2`, `h3`, `ul`, `ol` and plain `table` tags. The script adds ids, the table wrapper and the source line.
- `ar.json`: `{ "English text": "Arabic text" }`, one entry for each piece of text on the page. Start with `{}`; the check lists what is missing. Write natural Arabic, not word for word.

Use a different cover colour from the last few posts.

## Build and check

```sh
npm ci
node scripts/blog/publish-post.mjs build <draft>            # add --rebuild after changes
node scripts/blog/publish-post.mjs check <slug>
node scripts/audit-seo.mjs
```

Look at the cover and the screenshots. The Arabic page should have only publication names left in English.

## Publish

The generator also refreshes pages that have nothing to do with the article. Commit only these, and discard the rest (production rebuilds them):

```sh
git add blog blog-cards app/insights-catalog.ts desk/find.json desk/locale/ar sitemap.xml
git checkout -- .
```

Open a pull request, wait for its build check, and squash merge it. Watch the **Cloudflare production** action for the merge commit. Its last step opens the newest article, its cover, the blog page and the sitemap on hisanali.com, and logs "Newest article is live". Read that line before saying the post is live. Other ways of opening the site from a cloud session can show an old copy. If a check fails, fix it or leave the pull request open and report it. Never publish a post that failed its checks.
