# 0017. Project READMEs rendered at build time, one page per repository

- **Status:** Accepted, amended by [0020](0020-documentation-site-on-a-device.md)
- **Date:** 2026-12-13

## Context

The Projects window shows the README of each public repository next to its list. The READMEs are Petri's own, but they use GitHub-flavored Markdown with a lot of raw HTML (centered headers, badges, `<picture>`), and they should look like this site, with its fonts and colors, not like GitHub. Alerts and Mermaid diagrams must work too, even though no README uses them yet.

GitHub can render a README to HTML itself, but the images uploaded through GitHub come back with signed URLs that expire after five minutes, which breaks in a static page. Rendering all 25 READMEs inside one page would add about 500 KB of HTML and put the Lighthouse 100 (ADR 0005) at risk.

## Decision

- The README Markdown is fetched raw from the GitHub API at build time by `github.service.ts` and rendered by `readme.utils.ts` with `@astrojs/markdown-satteri`, the processor Astro 7 already ships, plus `satteri-callouts` for GitHub alerts. Code is highlighted with Shiki in two themes through CSS variables, so it follows Paper and Carbon. The READMEs are Petri's own, so the HTML is not sanitized.
- Relative links and images in a README are rewritten to GitHub URLs, and external links open in a new tab. The renderer also removes shields.io badges and the links left empty by them, turns task-list checkboxes into text glyphs and keeps heading levels from skipping, because Lighthouse's accessibility audit fails each of those.
- Every repository gets its own static page, in both locales: `/projects/<repo>/` for the six featured ones and `/projects/all/<repo>/` for every public repository, with `/projects/` and `/projects/all/` as the two lists. Selecting a repository is a navigation, so no page carries another repository's README.
- `src/styles/prose.css` styles the rendered Markdown, scoped under a `data-prose` attribute and using only tokens. It is imported by the README component, not by `BaseLayout`, so only the project pages load it.
- Mermaid diagrams are drawn in the browser by the `mermaid` package, loaded with a dynamic import only on a page that has a diagram. No README has one today, so no visitor pays for it yet.
- A page that builds paths with `getStaticPaths` may import a service or a data file, because the path list has to come from somewhere and a page cannot read a layout. The six featured pages come from `project.data.ts`, so they exist even when GitHub cannot be reached; the other pages need the repository list.

## Consequences

- Visitors get the README in the site's own design, in both locales, with stable images.
- The site has three more dependencies to keep updated: `@astrojs/markdown-satteri` (pinned next to the version Astro uses), `satteri-callouts` and `mermaid`.
- Each rebuild makes about 25 more GitHub requests, well inside the token's hourly limit. If the repository list cannot be fetched at build time, the `/projects/all/<repo>/` pages are missing until the next rebuild.
- README images load from GitHub when a visitor opens a project, and a large one can slow that page's Lighthouse performance score, which CI only measures on the featured pages.
- `mermaid` builds markup from a script, an exception to the rule that scripts do not create elements. A diagram keeps the colors it was drawn with when the theme is toggled, until the next navigation.
- `prose.css` is the one stylesheet with descendant selectors on markup the site does not author, which the "no global classes" rule otherwise forbids.
