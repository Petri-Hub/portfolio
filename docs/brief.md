# Rebuild brief

- **Status:** Wave 8 (the device redesign) in progress. Waves 1 through 7 are merged on `production`.
- **Started:** 2026-12-01
- **Owner:** Petri. He reviews and steers every wave, so the work arrives in waves, never in one shot.

This file is the entry point for any agent picking up the rebuild. Read it first, then `docs/waves.md` for the plan, `docs/design.md` for the visual direction and `docs/decisions/` for the architecture choices.

## What we are doing

petri.zip is being rebuilt from scratch in Astro, sharing engineering conventions with PLOG (Petri's blog, `blog.petri.zip`, repository `Petri-Hub/plog`). Waves 1 through 7 replaced the Next.js placeholder and shipped the first full version of the portfolio. Wave 8 redesigned it into a documentation site shown on the screen of a small hardware device sitting on a desk, in clean, typed, Lighthouse-100 Astro code.

## Decisions so far

| Area              | Decision                                                                                                                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Framework         | Astro 7, static by default with one on-demand endpoint (`/api/lab`) for live homelab status (ADR 0001, ADR 0016). Next.js is dropped.                                                                                                                                          |
| Hosting           | Vercel, through `@astrojs/vercel`, as PLOG does (ADR 0003).                                                                                                                                                                                                                    |
| Routing           | Bilingual locale prefixes (`/pt-br/` and `/en-us/`, ADR 0002), mirrored routes inside `DocsLayout` with Astro `<ClientRouter />` and custom page swaps (`src/device/swap.ts`), `/{locale}/` opening on Introduction and `/{locale}/apps/` for extra apps (ADRs 0020 and 0021). |
| Design direction  | Documentation site on the screen of a small hardware device sitting on a desk (Field Manual light and dark modes, burnt orange accent, square corners, Departure Mono and IBM Plex Sans). Full spec in `docs/design.md` (ADRs 0020 and 0022).                                  |
| Live data         | Static pages rebuilt three times a day by a GitHub Actions cron calling a Vercel Deploy Hook (ADR 0016), plus the edge-cached `/api/lab` endpoint (`s-maxage=30`, `stale-while-revalidate=60`) for near-realtime Gatus status in `NowScreen` and Homelab (ADRs 0015 and 0016). |
| Analytics         | Vercel Web Analytics (`webAnalytics`), Vercel Speed Insights (`@vercel/speed-insights`, Vercel builds only) and PostHog behind the `/relay` reverse proxy (ADR 0004).                                                                                                          |
| Package manager   | pnpm, pinned the way PLOG pins it.                                                                                                                                                                                                                                             |
| Tooling from PLOG | Prettier and its Astro plugin, ESLint, `.editorconfig`, Husky pre-commit hook, `astro check` in the build, CI quality gate with Lighthouse CI, CODEOWNERS, author-assignment workflow and `package.json` metadata (ADRs 0005 and 0006).                                        |
| Quality bar       | Lighthouse 100 in every category, strict TypeScript, simple design and a clean, readable codebase.                                                                                                                                                                             |
| Agent context     | `AGENTS.md`, `.claude/rules/` and `docs/` (with ADRs in `docs/decisions/`), following PLOG's conventions.                                                                                                                                                                      |
| Content sources   | The private `atlas` repository and Petri's resume. See `docs/research/content-sources.md` for how to use them without leaking private material.                                                                                                                                |

## Design direction

The visual direction is settled and documented in `docs/design.md`. It is a documentation site shown behind the glass screen of a small hardware device sitting on a desk, with square corners, thin quiet lines, a narrow reading column, burnt orange accent, and Departure Mono paired with IBM Plex Sans. On phones, the desk and exterior disappear in favor of a top bar, a slide-out side menu and a fixed bottom dock.

Exploration tooling from design iterations (including the Bloom desktop shell, Bayer dither, and the temporary Settings panel used to compare palettes, fonts and cable sounds) is intentionally left behind. Core visual tokens remain single-point CSS custom properties in `src/styles/tokens.css` so they stay easy to tune.

## Constraints

- **The repository is public.** Never copy private material from atlas or other private repositories into it, including into these docs. Atlas holds its own privacy rules; read them before writing any copy.
- **Voice.** The site speaks in first person, soberly, in short sentences, with no emoji, superlatives or built-up authority. The voice guide lives in atlas.
- **No em dashes** in prose, as in PLOG's docs.
- **Conventional Commits** in English.
- **Every wave ships as one or more pull requests**, never as direct pushes. A wave too big to review in one pass splits into several, each one reviewable and mergeable on its own. Merging intermediate waves to production is expected.
- **Domain and DNS.** `infra/` holds the Terraform that points petri.zip at Vercel through Cloudflare. It is live and stays untouched unless a DNS change is requested.

## Answered

| Question         | Answer                                                                                                                                                                                                                        |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Infra            | `infra/` (Cloudflare DNS for petri.zip) stays in this repository and survives the clean-out.                                                                                                                                  |
| Linting          | Add ESLint and `.editorconfig` on top of PLOG's Prettier and `astro check`, then back-port them to PLOG later.                                                                                                                |
| Languages        | Bilingual architecture from day one (`/pt-br` and `/en-us`, ADR 0002). During the v4 port, English copy lands first while `pt-br` keeps parity until translated.                                                              |
| Default branch   | Rename `master` to `production`, with PLOG's ruleset, and update Vercel's production branch.                                                                                                                                  |
| License          | MIT for the code; the text about Petri, images and the resume stay all rights reserved (ADR 0010). Decided 2026-12-02.                                                                                                        |
| Structure        | Typed content modules in `src/data/`, feature-grouped components in `src/components/<feature>/`, browser-only device modules in `src/device/`, and a `src/services/` layer for live upstream APIs (ADRs 0014, 0015 and 0021). |
| Design direction | Started as the v4 Bloom desktop (2026-12-09) and redesigned in Wave 8 into the documentation site on a hardware device (`docs/design.md`, ADR 0020).                                                                          |
