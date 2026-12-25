# The Daily Market Brief | Arthik View

A bilingual, responsive, independent market and economics publication by **Chandan Pathak [Economist]**.

Public website: https://arthikview.github.io/daily-market-brief/

## Site map

- `index.html` — English homepage
- `hi/index.html` — Hindi homepage
- `archive.html` / `hi/archive.html` — searchable, filterable article archives
- `sections/` and `hi/sections/` — topic desks that automatically list articles from the archive index
  - Indian Markets
  - Indian Economy & RBI
  - Global Macro
  - Commodities & Currency
  - Research & Analysis
- `issues/` and `hi/issues/` — dated daily editions
- `research/` and `hi/research/` — long-form research
- `issues/index.json` — canonical English article index
- `hi/issues/index.json` — Hindi archive index, aligned by date and article slug
- `styles.css` — shared design system
- `app.js`, `archive.js`, `directory.js`, `hi-home.js` — English/Hindi homepage, archive and topic-list rendering
- `sw.js`, `pwa.js`, `manifest.json` — PWA/offline and OneSignal web-push setup
- `sitemap.xml` and `robots.txt` — search-engine discovery

## Editorial navigation

The main navigation should remain consistent across English and Hindi pages. Every topic desk links to the other topic desks, the full archive and its language counterpart. New articles are listed through the central JSON indexes rather than manually adding links to every category page.

## Publish a bilingual daily edition

1. Copy `issues/issue-template.html` to `issues/YYYY-MM-DD-short-slug.html`.
2. Copy `hi/issues/issue-template.html` to the matching path under `hi/issues/`.
3. Write the English and Hindi articles with the same date, subject and slug.
4. Add one matching record to `issues/index.json` and one translated record to `hi/issues/index.json`. Keep tags aligned so topic desks classify both editions consistently.
5. Use article URLs relative to each language directory: `issues/filename.html`.
6. Update `sitemap.xml` with the English and Hindi pages and their language alternates.
7. Commit the article and index updates. GitHub Pages deploys the site; the OneSignal workflow may notify subscribers if its repository secrets are configured.
8. Verify the Pages deployment and public URLs before describing the article as live. A queued workflow is not a completed deployment, and a started notification workflow is not proof of delivery.

## Editorial standards

- Verify prices, index levels, dates and data at the original source.
- Prefer RBI, MOSPI, NSO, NSE, BSE, SEBI, government ministries and central banks.
- Separate **Reported facts** from **Analysis**.
- Link material claims to sources and retain publication dates.
- Distinguish closing, intraday and delayed prices, with an explicit as-of time.
- Do not invent forecasts or present scenarios as facts.
- Keep the educational/informational disclaimer visible.
- Use the author designation exactly as **Chandan Pathak [Economist]**.

## Deployment

GitHub Pages should publish branch `main` from the repository root. Expected address: https://arthikview.github.io/daily-market-brief/

## Disclaimer

This publication is educational and informational, not investment advice or a research recommendation. Obtain qualified legal/compliance advice before offering regulated investment research or personalised advice.

GitHub Pages documentation: https://docs.github.com/en/pages
