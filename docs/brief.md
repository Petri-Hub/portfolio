# Rebuild brief

- **Status:** Wave 0 (research and grounding). No code has been written for the new site yet.
- **Started:** 2026-12-01
- **Owner:** Petri. He reviews and steers every wave, so the work arrives in waves, never in one shot.

This file is the entry point for any agent picking up the rebuild. Read it first, then `docs/waves.md` for the plan and `docs/research/` for the findings behind it.

## What we are doing

petri.zip is being rebuilt from scratch. The current repository holds a one-screen Next.js placeholder that was never meant to last. With PLOG (Petri's blog, `blog.petri.zip`, repository `Petri-Hub/plog`) finished, the portfolio becomes the real site and shares PLOG's engineering setup.

Everything in the repository goes, except what a decision below keeps. The removal happens in Wave 1, on a branch, through a pull request.

## Decisions so far

| Area              | Decision                                                                                                                                                                                                                                                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework         | Astro, static output, the same major version as PLOG (Astro 7 at the time of writing). Next.js is dropped.                                                                                                                                                                                                             |
| Hosting           | Vercel, through `@astrojs/vercel`, as PLOG does.                                                                                                                                                                                                                                                                       |
| Analytics         | Vercel Web Analytics (adapter option `webAnalytics`) and Vercel Speed Insights (`@vercel/speed-insights`, rendered only in Vercel builds).                                                                                                                                                                             |
| Product analytics | PostHog, set up exactly as in PLOG: inline snippet, `/relay` reverse proxy through `vercel.json` rewrites, typed events helper. It reports to a **new PostHog project** created for the portfolio, not PLOG's.                                                                                                         |
| Package manager   | pnpm, pinned the way PLOG pins it.                                                                                                                                                                                                                                                                                     |
| Tooling from PLOG | Prettier and its Astro plugin, the Husky pre-commit hook that formats staged files, `astro check` in the build, the CI quality gate with Lighthouse CI, CODEOWNERS, the author-assignment workflow and the `package.json` metadata. Part of PLOG's source structure carries over; which part is still to be discussed. |
| Quality bar       | Lighthouse 100 in every category, exceptional code, and a clean, modern interface.                                                                                                                                                                                                                                     |
| Agent context     | `AGENTS.md`, `.claude/rules/` and a `docs/` folder (with ADRs in `docs/decisions/`), following PLOG's conventions.                                                                                                                                                                                                     |
| Content sources   | The private `atlas` repository and Petri's resume. See `docs/research/content-sources.md` for how to use them without leaking private material.                                                                                                                                                                        |

## Design: parked

Petri first described a direction (Vercel and Geist-like, black and white with red, green and yellow accents, a serif plus a clean sans, few cards, a single centered column, a hero with a dotted, dither-like background), then withdrew it in the same message: **the design will go another way, to be defined with him.** Treat the notes below as background research, not as a direction.

- A single centered column that adapts to mobile and desktop.
- "Show just enough": collapsibles and other progressive disclosure keep the page calm.
- The reference image he shared is a dark, dot-matrix world map dashboard (Vercel's Black Friday traffic screen): monospace uppercase labels, large numerals, a field of spaced round dots, small colored squares as data points. It illustrated the dotted, dither-like texture he likes.
- Atlas also records an older wish for a dither treatment, a reserved, text-first site and visual continuity with his LinkedIn.

Do not start visual work until Petri gives the new direction.

## Constraints

- **The repository is public.** Never copy private material from atlas or other private repositories into it, including into these docs. Atlas holds its own privacy rules; read them before writing any copy.
- **Voice.** The site speaks in first person, soberly, in short sentences, with no emoji, superlatives or built-up authority. The voice guide lives in atlas.
- **No em dashes** in prose, as in PLOG's docs.
- **Conventional Commits** in English.
- **Every wave ships as one or more pull requests**, never as direct pushes. A wave too big to review in one pass splits into several, each one reviewable and mergeable on its own.
- **Domain and DNS.** `infra/` holds the Terraform that points petri.zip at Vercel through Cloudflare. It is live, so it is not deleted blindly (see open questions).

## Answered

| Question       | Answer                                                                                                                 |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Infra          | `infra/` (Cloudflare DNS for petri.zip) stays in this repository and survives the clean-out.                           |
| Linting        | Add ESLint and `.editorconfig` on top of PLOG's Prettier and `astro check`, then back-port them to PLOG later.         |
| Languages      | Bilingual from day one, as PLOG: every page and string under `/pt-br` and `/en-us`.                                    |
| Default branch | Rename `master` to `production`, with PLOG's ruleset, and update Vercel's production branch.                           |
| License        | MIT for the code; the text about Petri, images and the resume stay all rights reserved (ADR 0010). Decided 2026-12-02. |

## Open questions

1. **Structure.** Which parts of PLOG's `src/` layout carry over (services, i18n dictionaries, styles trio, layouts)?
2. **Design direction.** To be given by Petri.
