# Personal portfolio: kazymyr-mykhailo.de

A one-page portfolio in German (the main version) and English. You write it as one HTML file plus one data file. On every push to `main`, it is rendered to static HTML and published on GitHub Pages.

- **Live site:** https://kazymyr-mykhailo.de/ (German) and https://kazymyr-mykhailo.de/en/ (English)
- **Repository:** https://github.com/mililika/personal-portfolio-website

## Contents

1. [How it fits together](#how-it-fits-together)
2. [Editing content](#editing-content)
3. [Languages](#languages)
4. [Running it locally](#running-it-locally)
5. [The build](#the-build)
6. [Hosting and deployment](#hosting-and-deployment)
7. [Domain and DNS](#domain-and-dns)
8. [Search engines (SEO)](#search-engines-seo)
9. [AI agents](#ai-agents)
10. [Visit statistics (Umami)](#visit-statistics-umami)
11. [Troubleshooting](#troubleshooting)

## How it fits together

```
data.js + index.html + assets/
        │
        │  git push to main
        ▼
GitHub Actions (.github/workflows/deploy.yml)
        │  npm ci → npm run build (scripts/build.mjs)
        ▼
dist/  (static HTML, compressed images, SEO and agent files)
        │
        ▼
GitHub Pages ──served at──▶ https://kazymyr-mykhailo.de/
                                   │
                    visitor's browser sends "page viewed"
                                   ▼
                           Umami Cloud (EU)
```

| File | What it is |
|---|---|
| `index.html` | Page layout, styles and the JavaScript that renders every section from `data.js` |
| `data.js` | All content: site settings, person, jobs, stack, projects, education, events, contact |
| `assets/` | `images/`, `icons/`, `fonts/`, `docs/` (CV and certificates as PDFs) |
| `scripts/build.mjs` | Turns the page into static HTML and writes `dist/` |
| `.github/workflows/deploy.yml` | Builds and deploys to GitHub Pages |
| `CNAME` | The custom domain (`kazymyr-mykhailo.de`) |
| `dist/` | Build output. Ignored by git and rebuilt on every deploy |

## Editing content

Almost every change happens in **`data.js`**. The comment at the top of that file explains the formats:

- Texts that differ by language are written as `{ de: "…", en: "…" }`. See [Languages](#languages).
- Dates are `"YYYY-MM"`. `end: null` means "heute" / "Present".
- Images go in `assets/images/`, referenced as `"assets/images/<file>"`.
- `site` holds the page title, the description shown in search results, the live URL, the job title (used in the structured data) and the accent colour.
- `site.umamiWebsiteId` turns visit statistics on. See [Visit statistics](#visit-statistics-umami).

You only need to edit `index.html` to change the layout or styles. If you add a new section, render it inside the `if (!…data-prerendered)` block in the boot code. Put anything interactive (listeners, toggles) after the `if (window.__PRERENDER__) return;` line, so it also runs on the prebuilt page.

To publish: commit, then push to `main`. The site updates about a minute later.

## Languages

| | German (main) | English |
|---|---|---|
| Live and in `npm run preview` | `/` | `/en/` |
| `npm run dev` | `/` | `/?lang=en` |

- **Content:** in `data.js`, any text, list or file path can be `{ de: …, en: … }`. A plain value is used in both languages. If one of the two is missing, the build stops and names the entry.
- **Fixed labels** (menu, section names, months, "TODAY"): the `UI` table in `index.html`. The labels of the generated Markdown files are in `LABELS` in `scripts/build.mjs`.
- **Switcher:** the DE/EN control in the header. It links to the other version and keeps the section you're reading. Visitors are never redirected by browser language, so everyone lands on German first.
- **CV:** the PDF is in English, and the German page says so. For a German PDF, set `contact.cv` to `{ de: "assets/docs/…", en: "assets/docs/…" }` and update `contact.cvLabel` and `cvPdf` in `LABELS`.

## Running it locally

You need Node.js (the deploy uses version 24) and Python 3.

```bash
npm install
```

```bash
npm run dev
```

`npm run dev` serves the source at http://localhost:5178. The page renders in the browser and reads `data.js` fresh on every load, so edits show up when you refresh.

```bash
npm run build
```

```bash
npm run preview
```

These build `dist/` and serve it at http://localhost:5179. This is exactly what gets deployed. Umami only counts visits on `kazymyr-mykhailo.de`, so local previews are never counted.

## The build

`scripts/build.mjs` runs these steps:

Steps 1 to 5 run once per language, writing `dist/index.html` (German) and `dist/en/index.html` (English).

1. **Inline the data.** It replaces the `<!-- data:start --> … <!-- data:end -->` loader in `index.html` with the contents of `data.js`, reduced to the page's language.
2. **Prerender.** It runs the page in [jsdom](https://github.com/jsdom/jsdom) with `window.__PRERENDER__` set, so every section is written into the HTML. The build fails on any script error or empty section. The result is marked with `<html data-prerendered>`, and in the browser the page then only adds behaviour (menu, stack filter, tooltips) instead of rendering again. The `<noscript>` "needs JavaScript" notice is removed.
3. **Head tags.** It adds the title, description, canonical URL, `hreflang` links between the two languages, Open Graph and Twitter preview tags, `rel="alternate"` for `cv.md`, and JSON-LD structured data (a `ProfilePage` containing a `Person` with current employer, university, languages, skills, LinkedIn and GitHub).
4. **Analytics.** If `site.umamiWebsiteId` is set, it adds the Umami script.
5. **Markdown files:** `cv.md` and `llms.txt`.
6. **Copy assets.** JPG and PNG files are shrunk with [sharp](https://sharp.pixelplumbing.com/) to at most 1400 px (JPEG quality 78 mozjpeg, PNG palette). A file is only replaced if the result is smaller.
7. **Generate files:** `robots.txt`, `sitemap.xml`, `CNAME` and `.nojekyll`.

The portrait is loaded with `fetchpriority="high"`, other images lazily, and the two main fonts are preloaded.

## Hosting and deployment

The site is hosted on **GitHub Pages**, built by **GitHub Actions**. There is no server.

- **GitHub setting:** repository → Settings → Pages → Build and deployment → Source: **GitHub Actions**. Do not switch back to "Deploy from a branch". That serves the raw source without the build.
- **Workflow:** `.github/workflows/deploy.yml`. It runs `npm ci` and `npm run build`, then uploads `dist/` and deploys it. It uses `actions/checkout@v7`, `setup-node@v7`, `upload-pages-artifact@v5` and `deploy-pages@v5`.
- **When it runs:**
  - on every push to `main`
  - monthly, at 04:00 UTC on the 1st, so durations like "3 yrs 9 mos" and the "Present" line stay current
  - manually: Actions → Deploy → Run workflow
- **Checking a deploy:** look at the Actions tab, or run:

```bash
gh run list --workflow deploy.yml --limit 3
```

## Domain and DNS

- The domain **kazymyr-mykhailo.de** is registered at **one.com**, and its DNS is managed there (nameservers `ns01.one.com` and `ns02.one.com`).
- The `CNAME` file in the repo tells GitHub Pages which domain to serve. Keep "Enforce HTTPS" switched on in the Pages settings.

| Record | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| CNAME | `www` | `mililika.github.io` |
| TXT | `@` | `google-site-verification=…` (proves ownership to Google Search Console) |

`http://` and `www.` addresses redirect (301) to `https://kazymyr-mykhailo.de/`.

## Search engines (SEO)

- **Google Search Console:** the domain property is verified with the TXT record above, and the site is indexed. A search for "Mykhailo Kazymyr" shows it with its title, description and portrait.
- **What helps the ranking:** a descriptive `<title>` and description, the canonical URL, the JSON-LD `Person` (with `sameAs` links to LinkedIn and GitHub), the prerendered text, `sitemap.xml` and `robots.txt`.
- **Messages you can ignore:** Search Console may report "Page with redirect" for the `http://` and `www.` versions. That is expected, since they redirect to the real page.
- **To change how the site appears in Google:** edit `site.title` and `site.description` in `data.js` and push. Google picks up the change the next time it crawls the page. You can speed this up with Search Console → URL inspection → Request indexing.
- **Two languages:** each version has its own canonical URL, and `hreflang` tags (in the page and the sitemap) tell Google which one to show to whom. German is also the `x-default`.
- **Sitemap:** `https://kazymyr-mykhailo.de/sitemap.xml`. Submit it once in Search Console → Sitemaps.

## AI agents

The page is plain HTML after the build, so any crawler or AI agent can read it without running JavaScript. On top of that:

| File | Purpose |
|---|---|
| `/llms.txt` | Short summary of the site with links, following the [llms.txt](https://llmstxt.org/) convention |
| `/cv.md` | The full CV as Markdown, generated from `data.js`, so it is always in sync with the page |
| `/en/llms.txt`, `/en/cv.md` | The same two files in English; the ones above are in German |
| `/robots.txt` | Allows all crawlers and points to the sitemap |

The page also links `cv.md` with `<link rel="alternate" type="text/markdown">`.

You can put the site link (or `/cv.md` directly) in the CV PDF. An agent that follows the link gets the full, current text.

## Visit statistics (Umami)

Visits are counted with **[Umami Cloud](https://cloud.umami.is)** (EU region). The dashboard shows unique visitors, visits and page views, by country, region and city, plus referrers and devices.

- **Setup:** `site.umamiWebsiteId` in `data.js` holds the website ID from Umami (Settings → Websites → Edit). When it is set, the build adds:

  ```html
  <script defer src="https://cloud.umami.is/script.js"
          data-website-id="…" data-domains="kazymyr-mykhailo.de"></script>
  ```

  `data-domains` stops visits on localhost from being counted. Set the ID to `""` to turn statistics off. That also removes the footer note.
- **Privacy:** Umami sets no cookies and doesn't store IP addresses. It recognises a returning visitor through a daily-changing hash of their IP address and browser. That is why there is no cookie banner. The footer says so in both languages.
- **Limits:** "unique visitors" is approximate. The same person on another day or device counts again. Your own visits count too: check the site in a private window, or block `cloud.umami.is` in your own browser.
- **Languages:** the English version shows up as its own page, `/en/`.
- **Tracking channels:** share links with a tag, for example `https://kazymyr-mykhailo.de/?ref=cv` or `?ref=linkedin`. Umami shows the query parameter, so you can see which channel brought each visitor.
- **Why not Cloudflare Web Analytics:** it only reports visits, not unique visitors, and no cities. Like Umami, it would have worked on GitHub Pages too, through a script tag.
- **Legal note (not legal advice):** German law can require an Impressum and a privacy policy (Datenschutzerklärung). For a personal portfolio this is a grey area. If needed, add a small privacy page that names Umami.

## Troubleshooting

| Problem | What to check |
|---|---|
| Change not live | Actions tab: did the Deploy run succeed? Pages can take a minute, and your browser may still show a cached copy, so do a hard refresh. |
| Build fails with a script error | `npm run build` locally shows the same error. Usually it's a typo in `data.js`. |
| Build fails with "has no English (en) text" (or German) | An entry in `data.js` has only one of `de` / `en`. The message names it. |
| Build fails with "empty section" | A render function produced nothing. Check the related list in `data.js`. |
| Site shows "needs JavaScript" or raw source | Pages source was switched to "Deploy from a branch". Set it back to "GitHub Actions". |
| Custom domain lost | Check the `CNAME` file and Settings → Pages → Custom domain, and compare DNS at one.com with the table above. |
| Workflow warns about deprecated Node versions | Bump the action versions in `deploy.yml`. |
| No visits in Umami | The page source should include `cloud.umami.is/script.js` with the right ID. Ad-blockers hide some visitors. |
