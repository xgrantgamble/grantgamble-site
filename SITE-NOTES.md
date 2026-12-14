# grantgamble.io — site notes

Read this first in any new session. It records the decisions behind the site so they don't have to be re-explained.

## What this is
A static Astro site for Grant Gamble, deployed on Cloudflare (Workers static assets) from this repo. It replaces the WordPress site on Hostinger. No CMS: content lives in plain files under `src/data/` and `src/pages/`.

## Site map
Home · Projects · Writing · About · Contact. Every page opens with a two-sentence summary for skimmers, then goes deeper below.
The resume is private (shared on request or through application portals). There is no Resume page or PDF; `/resume/` redirects to `/about/`. The footer and contact band say "Resume available on request."

## Where content lives
| To change | Edit |
|---|---|
| Name, tagline, intro, links, headshot | `src/data/site.ts` |
| Projects and analyses | `src/data/projects.ts` |
| TipRanks articles | `src/data/writing.ts` (add new ones at the top; `date` is optional) |
| Certifications, in progress, studied, associations | `src/data/credentials.ts` |
| Page-specific copy | `src/pages/*.astro` |
| Old-URL redirects | `public/_redirects` |
| Colors and type | `src/styles/global.css` (variables at the top) |

## Design
Minimal and editorial. Navy #1B263B, emerald #00A86B (text on off-white uses #007A4D), off-white #F7F8F6, hairline #D5D9D2. Fonts: Lora (headings), IBM Plex Sans (body), IBM Plex Mono (labels), self-hosted through @fontsource. No contact form.

## Wording rules
- No "Studied" list and no professional associations on the site. The focus is projects and writing. The studied items (CompTIA A+/Network+/Security+, PMBOK 7th Edition, Machine Learning Foundations, Cloud FinOps 2nd Edition) can go in the master resume for tailoring.
- Only list certifications that are earned. PL-300, DP-900 and Google ACE are not in progress, so they stay off the site. The ASCM Credly badge is not shown.
- Positioning: "Financial Analyst & Data Strategy Professional" everywhere, including page titles and descriptions. FinOps is a mid-to-long-term transition, not a current role, so don't present Grant as a FinOps professional. "Building toward FinOps and FP&A work" is fine on the About page.
- Degree: "Bachelor's in Data Science" (B.A. track), minor in Business, expected December 2027.
- Job title: Fraud Specialist II at Bayside Support Services, since April 2021.
- PayFlow data is synthetic. Always label its results as simulated. Never show PayFlow figures on the homepage.
- The two analyses (U.S. budget, Las Vegas housing) are independent projects. Do not describe them as school or coursework projects.
- Compass is a sports analytics newsletter and MLB stats tracker for bettors, fantasy players and casual fans. MLB only for now; mention NFL, NHL and NBA only after they launch.
- Never use the word "signal" or "signals" in copy for or about Grant or StrataSight.
- Call the TipRanks writing "stock analysis" (qualitative: outlook, risks, catalysts, analyst price targets), not "equity research". It is not financial modeling or quantitative work. StrataSight keeps "equity research reports" only as a description of its sources.
- TipRanks and StrataSight articles stay on their home sites; the Writing page links out.

## Search indexing (important)
`INDEXABLE` in `src/data/site.ts` is `true` as of launch (December 2026), so pages are indexable and `robots.txt` allows crawlers. Set it back to `false` only to hide a preview.

## Still open
- Headshot (optional): set `SITE.headshot` in `src/data/site.ts`.
- TipRanks publish dates: fill `date` on each article in `src/data/writing.ts`.
- Compass: stats tracker link if public, a sample screenshot, which repo to link.
- StrataSight: two or three issues to feature.
- PayFlow: dashboard image, problem statement, how it was evaluated beyond recall. Gets its own page later.
- Analyses: Colab links once the notebooks run, data sources, findings; each gets a case-study page.

## Launch checklist
1. Set `INDEXABLE = true`.
2. Old WordPress URLs are already in `public/_redirects` (from the live sitemaps: /, /projects/, /resume/, /insights/, /project/mlb-stats/). Re-check the live sitemaps for new pages before launch.
3. Swap only the website DNS records in Cloudflare. Leave the MX records alone, then send a test email to grant@grantgamble.io.
4. Redirect `www` to the main domain with a Cloudflare redirect rule (`_redirects` cannot do domain-level redirects).
5. Verify the site in Google Search Console and submit `/sitemap-index.xml`.
6. Watch Search Console for 404s for two weeks, then cancel Hostinger after taking a final WordPress backup.
7. Update LinkedIn, GitHub, TipRanks, StrataSight and Compass bios to the final URLs.

## Commands
`npm run dev` local server · `npm run build` build to `dist/` · `npm run deploy` build and deploy with Wrangler.
Needs Node 22.23.4 or newer (see `.nvmrc`).
