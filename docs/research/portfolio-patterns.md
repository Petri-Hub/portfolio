# Portfolio patterns

- **Researched:** 2026-12-01, from public sites and MDN browser-compat-data.
- **Scope:** information architecture, progressive disclosure and Lighthouse. Visual design is out of scope until Petri sets a direction.

## Reference sites

| Site                                             | Worth noting                                                                          |
| ------------------------------------------------ | ------------------------------------------------------------------------------------- |
| [paco.me](https://paco.me)                       | Building, Projects, Writing, Now, Connect. One line per item.                         |
| [emilkowal.ski](https://emilkowal.ski)           | A dated "Today" line, projects and writing as one-liners, no nav.                     |
| [leerob.com](https://leerob.com)                 | Short bio with a purpose, notes indexed by topic.                                     |
| [rauno.me](https://rauno.me)                     | Home is a manifesto and bio; everything else on subpages.                             |
| [antfu.me](https://antfu.me)                     | Roles grouped by kind (working at, creator of, maintaining), each linked.             |
| [mitchellh.com](https://mitchellh.com)           | Projects and experience as prose, every claim linked to a primary source.             |
| [brandur.org](https://brandur.org)               | Writing split by format and cadence, a prominent Now page.                            |
| [simonwillison.net](https://simonwillison.net)   | Typed feeds and an "Elsewhere" activity stream.                                       |
| [taniarascia.com](https://www.taniarascia.com)   | Career timeline whose entries link to posts; project rows of year, name, line, links. |
| [brittanychiang.com](https://brittanychiang.com) | Experience timeline with skill tags per role, résumé PDF.                             |
| [steipete.me](https://steipete.me)               | A plain Markdown version of each page, fitting for agent tooling work.                |

Patterns across them:

- One line per item is nearly universal.
- Evidence links beat claims.
- A dated Now line is common and cheap to keep fresh.
- Almost nobody uses collapsibles for experience. Doing it well, with the key facts visible while collapsed, would set the site apart.
- Recruiters scan for about ten seconds, so the intro has to carry the essentials.

## Candidate sections

In order, for a single centered column:

1. **Intro.** Name, role line, two or three sentences of positioning, location and time zone, links (GitHub, LinkedIn, email with copy, résumé).
2. **Now.** One dated line.
3. **Experience.** Reverse chronological, one `<details>` per role. Collapsed: company, role, dates, one-line outcome. Expanded: a few bullets and the stack. The most recent role open by default.
4. **Selected projects.** Three to five, one line each, a disclosure with a short case study (problem, approach, result, stack) and links.
5. **Writing.** Latest posts from PLOG's RSS at build time, plus the notebook.
6. **Stack.** Grouped tags, collapsed.
7. **Homelab.** A project entry or a short section linking to `lab`.
8. **Education.** One line.
9. **Contact and footer.** Email, links, source repository, last updated.

Optional later: talks, a `/uses` page, Markdown or `llms.txt` versions of pages.

## Information architecture options

- **A. One page.** Fastest and simplest; no URLs for case studies.
- **B. One page plus subpages** (`/projects/[slug]`, `/writing`, `/uses`). Each case study gets a URL and an OG image.
- **C. Writing first.** The blog feed is home. Hides experience; a poor fit while PLOG has no posts.

Suggested path: launch as A, grow into B as case studies get written.

## Progressive disclosure without JavaScript

Support from MDN browser-compat-data, December 2026:

| Feature                                | Chrome | Firefox | Safari       |
| -------------------------------------- | ------ | ------- | ------------ |
| `<details name>` (exclusive accordion) | 120    | 130     | 17.2         |
| `::details-content`                    | 131    | 143     | 18.4         |
| Find-in-page opens `<details>`         | 97     | 148     | 26.2         |
| `@starting-style`                      | 117    | 129     | 17.5         |
| `interpolate-size`                     | 129    | no      | preview only |
| Cross-document `@view-transition`      | 126    | 162     | 18.2         |

- Native `<details>` and `<summary>` give keyboard, screen reader state and find-in-page for free.
- Animate the height with `interpolate-size: allow-keywords` and `::details-content` as an enhancement; other browsers snap open, which is acceptable. No JavaScript polyfill.
- Keep important headings outside `<summary>`, which behaves as a button.
- Force `details` open in print styles.
- For a one-page site, skip `<ClientRouter />`. If subpages arrive, prefer CSS `@view-transition { navigation: auto; }`. This departs from PLOG, which uses the client router.

## Lighthouse 100

Main risks: third-party script main-thread time (PostHog), late web fonts (CLS, LCP), images without dimensions, unused JavaScript, console errors.

- Zero JavaScript by default; no hydrated islands unless needed.
- PostHog is the largest risk. PLOG's inline snippet loads `array.js` asynchronously through the `/relay` proxy. Measure it in Lighthouse CI before considering any deviation, such as deferring init to idle or disabling session recording, surveys and flags (`disable_session_recording`, `disable_surveys`, `advanced_disable_flags`). Any change from PLOG's setup is Petri's call, since the brief asks for the same setup.
- Web Analytics and Speed Insights are small, deferred and first-party (`/_vercel/insights`); rarely a problem.
- Fonts through Astro's fonts API, `latin` and `latin-ext` subsets (Portuguese accents), preload only what is above the fold.
- Images through `astro:assets` with AVIF and WebP; the LCP element will most likely be text.
- Canonical, Open Graph, `lang`, unique titles and descriptions, `hreflang` if bilingual, skip link, visible focus, contrast in both themes.
- Run Lighthouse CI with performance as a failing assertion, and check a real preview deployment, since the lab run with scripts on is what gets scored.

## Geist, for reference only

Vercel's design system: a high-contrast color scale, typography, materials and React components. Typefaces Geist Sans, Serif, Mono and Pixel are SIL OFL 1.1 ([vercel.com/font](https://vercel.com/font)), installable with `npm i geist`, and cover Portuguese. The React components do not fit a zero-JavaScript Astro site; the fonts and color ideas could.
