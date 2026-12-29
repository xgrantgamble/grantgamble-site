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
| Earned certifications (shown on About only, newest first; also used in page metadata) | `src/data/credentials.ts` |
| Page-specific copy | `src/pages/*.astro` |
| Old-URL redirects | `public/_redirects` |
| Colors and type | `src/styles/global.css` (variables at the top) |

## Design
Minimal and editorial. Navy #1B263B, emerald #00A86B (text on off-white uses #007A4D), off-white #F7F8F6, hairline #D5D9D2. Fonts: Lora (headings), IBM Plex Sans (body), IBM Plex Mono (labels), self-hosted through @fontsource. No contact form.

## Wording rules
- Certifications appear on the About page only (newest first), not on the homepage. No "Studied" list, no professional associations and no Tech stack chips on the site (decided December 2026); the tech stack goes on the resume for roles with specific requirements, and the projects show it in use. The studied items (CompTIA A+/Network+/Security+, PMBOK 7th Edition, Machine Learning Foundations, Cloud FinOps 2nd Edition) can go in the master resume for tailoring.
- List only earned certifications. PL-300, DP-900 and Google ACE are not in progress. The ASCM Credly badge is not shown.
- Positioning: "Financial & Data Analyst" everywhere (changed from "Financial Analyst & Data Strategy Professional" in December 2026, because "data strategy" is a senior title), including page titles and descriptions. FinOps is a mid-to-long-term transition, not a current role, so don't present Grant as a FinOps professional. "Building toward FinOps and FP&A work" is fine on the About page.
- Degree: "Bachelor's in Data Science" (B.A. track), minor in Business, expected December 2027.
- Job title: Fraud Specialist II at Bayside Support Services, since April 2021.
- PayFlow data is synthetic. Always label its results as simulated. Never show PayFlow figures on the homepage.
- The two analyses (2027 MLB predictions, rent vs. buy in Las Vegas) are independent projects. Do not describe them as school or coursework projects. The U.S. debt/GDP notebook is deliberately not featured.
- Compass covers MLB, NFL, NBA and NHL (all launched December 2026): recaps on Beehiiv and the web archive (compassissues-production.up.railway.app), plus stat trackers. It is for bettors, fantasy players and casual fans. The pipeline lives in the private `compass` repo; `compassIssues` only hosts the editions.
- Homepage Selected work shows three featured projects: Compass, TipRanks, StrataSight. PayFlow stays on the Projects page only.
- Positioning (December 2026): About and the homepage lead with where he is headed (FP&A) and what he can do (three-statement model, fraud detection model, stock analysis), with Bayside as supporting evidence, not the headline. The PayFlow Excel model is built (linked 3-statement model, variance analysis, Q1 2025 forecast) so modeling can be claimed, always labeled simulated.
- Bayside wording (December 2026): he communicates fraud trends to senior management but does not quantify them, and his policy recommendations led to department policy updates. Never say he quantifies financial impact. Keep the $120,000 a year and 98% claims as they are.
- About has two focus areas (Data science & analytics; Financial analysis). The Cloud infrastructure card was removed: no cloud or FinOps work yet, so FinOps is only stated as a direction ("building toward FP&A and FinOps work"). Add it back once he has real cloud work. Financial modeling is not claimed until he has started it. The Financial analysis card covers TipRanks stock analysis and fraud and billing analysis at Bayside.
- StrataSight copy describes the current weekly fintech brief (earnings calls, industry reports, news). It is a placeholder to rewrite once the newsletter's new direction is final.
- Never use the word "signal" or "signals" in copy for or about Grant or StrataSight.
- Call the TipRanks writing "stock analysis" (qualitative: outlook, risks, catalysts, analyst price targets), not "equity research". It is not financial modeling or quantitative work. StrataSight keeps "equity research reports" only as a description of its sources.
- TipRanks and StrataSight articles stay on their home sites; the Writing page links out.

## Search indexing (important)
`INDEXABLE` in `src/data/site.ts` is `true` as of launch (December 2026), so pages are indexable and `robots.txt` allows crawlers. Set it back to `false` only to hide a preview.

## Notebooks
Each analysis lives in `notebooks/<name>/` with its notebook (outputs saved), a README, `requirements.txt` and a `data/` folder. Project cards link to Colab (`colab.research.google.com/github/xgrantgamble/grantgamble-site/blob/main/...`) and GitHub, so the links only work for files on `main`.
- The repo is public. Only commit data with clear redistribution terms. Raw Baseball Savant files and Redfin data are gitignored; the notebooks handle their absence.
- Escape `$` as `\$` in notebook markdown cells, or Colab and GitHub render pairs of dollar signs as math.
- Card images live in `src/assets/projects/` (16:9). No league or brand logos on cards.
- PayFlow card figures come from the held-out test set; the dashboard image shows full-dataset results (explained in the card note).

## Cloudflare and GitHub
- `wrangler.jsonc` needs the empty `previews` block: pull request branches deploy with `npx wrangler preview`, which fails without it. Production deploys from `main`.
- `gh pr create` does not work in the Claude sandbox; open and merge PRs through the REST API.

## Still open
- Headshot (optional): set `SITE.headshot` in `src/data/site.ts`.
- TipRanks: send each new article's link and publish month to add it at the top of `src/data/writing.ts`. Old articles are expected to drop off; dates are not being back-filled.
- Compass: stats tracker link if public, a sample screenshot. StrataSight: two or three issues to feature.
- Housing card photo (optional): replace `src/assets/projects/rent-vs-own.png` with a licensed 16:9 photo.
- Update the project repos before applying for jobs so they match what the site shows.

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
