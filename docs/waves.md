# Waves

The rebuild arrives in waves. Petri reviews each one and may reorder, split or drop what follows, so treat this as a direction, not a schedule. Update the status column as waves land.

Every wave ships as one or more pull requests. When a wave starts, list its planned pull requests under its section, then link each one as it opens.

| Wave | Goal                   | Status                        |
| ---- | ---------------------- | ----------------------------- |
| 0    | Research and grounding | Done                          |
| 1    | Foundation             | Done                          |
| 2    | Content                | Not started                   |
| 3    | Design direction       | Not started, waiting on Petri |
| 4    | Sections               | Not started                   |
| 5    | Polish and quality     | Not started                   |
| 6    | Launch                 | Not started                   |

## 0. Research and grounding

What PLOG gives us, what atlas and the resume hold, how good portfolios are structured, and what Lighthouse 100 costs. Output: `docs/brief.md`, this file and `docs/research/`, merged in [#2](https://github.com/Petri-Hub/portfolio/pull/2).

## 1. Foundation

A deployable, empty Astro site with PLOG's engineering setup, replacing the Next.js placeholder.

Planned pull requests:

1. **Astro foundation:** the scaffold, tooling, CI, Web Analytics, Speed Insights, bilingual routing and a minimal page. [#3](https://github.com/Petri-Hub/portfolio/pull/3), merged.
2. **PostHog:** the snippet and the `/relay` proxy; custom events wait until there is something to measure. [#4](https://github.com/Petri-Hub/portfolio/pull/4), merged.
3. **Agent docs:** the full `AGENTS.md`, `.claude/rules/`, the first ADRs and the MIT license. [#5](https://github.com/Petri-Hub/portfolio/pull/5), merged.
4. **Head metadata:** Open Graph, JSON-LD, no canonical on 404 pages and the default language read from one place. [#6](https://github.com/Petri-Hub/portfolio/pull/6), merged.

- Rename `master` to `production` and point Vercel's production branch at it.
- Remove the Next.js app and its config. Keep `infra/`.
- Add ESLint and `.editorconfig`, which PLOG lacks.
- Set up i18n routing for `/pt-br` and `/en-us` from the start.
- Scaffold Astro (static, Vercel adapter) with pnpm, TypeScript strict and the `@/` alias.
- Port Prettier, Husky, `.gitignore`, `.vscode`, `pnpm-workspace.yaml`, scripts and `package.json` metadata, filling PLOG's gaps (description, license, repository, homepage, `packageManager`, `.nvmrc`).
- CI: quality workflow with the Prettier check, build and Lighthouse CI (performance as a failing assertion), CODEOWNERS, author assignment, branch ruleset.
- Analytics: Web Analytics, Speed Insights, PostHog with the `/relay` proxy and a new PostHog project. Petri creates the project and sets the env vars in Vercel; agents never handle the token value.
- Head basics: canonical, Open Graph, JSON-LD, sitemap, robots.
- `AGENTS.md`, the first `.claude/rules/` (foundation and concerns) and ADRs that record the decisions in `docs/brief.md`.
- Update the Vercel project's framework preset from Next.js to Astro.
- A minimal page, so petri.zip never goes blank between waves.

## 2. Content

Turn atlas and the resume into public copy, before any layout work.

- Write every piece of copy in Portuguese and English.
- Model content as typed data or content collections: roles, projects, links, Now.
- Draft copy in atlas's voice, respecting its privacy list. Petri approves every line that touches work history.
- Decide the résumé download (a general resume does not exist yet).
- Sanitized case studies for one or two projects, if Petri wants them in the first version.

## 3. Design direction

Led by Petri. Likely a moodboard, type and color exploration, then tokens and a `docs/design.md`, as PLOG has. Prototypes can be shared as artifacts for review before any code.

## 4. Sections

Build the page section by section on the agreed design, using native disclosure for depth: intro, Now, experience, projects, writing (from PLOG's RSS), stack, homelab, education, contact.

## 5. Polish and quality

- Lighthouse 100 on every category with analytics on.
- Accessibility review: keyboard, screen reader, contrast in both themes, reduced motion.
- **Link preview image.** Wave 1 ships text-only link cards ([#6](https://github.com/Petri-Hub/portfolio/pull/6)). Add `og:image` (1200×630 PNG, per language if the text on it differs), `og:image:alt`, `og:image:width` and `og:image:height`, switch `twitter:card` to `summary_large_image`, and add `theme-color`, which Discord uses for the embed's side stripe. Check the deployed cards with [opengraph.xyz](https://www.opengraph.xyz), the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) and a paste in Discord and WhatsApp.
- `llms.txt` or Markdown versions, if wanted.
- Typed PostHog events for the interactions that matter: résumé download, email copy, outbound links.

## 6. Launch

Production deploy, DNS check, PostHog and Vercel dashboards confirmed, README rewritten, profile links (GitHub, LinkedIn) checked.
