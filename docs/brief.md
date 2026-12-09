# Rebuild brief

- **Status:** Wave 2 (design spec, architecture decisions and content). Wave 1 (Astro foundation, analytics, agent docs and head metadata) is live on `production`.
- **Started:** 2026-12-01
- **Owner:** Petri. He reviews and steers every wave, so the work arrives in waves, never in one shot.

This file is the entry point for any agent picking up the rebuild. Read it first, then `docs/waves.md` for the plan, `docs/design.md` for the visual direction and `docs/decisions/` for the architecture choices.

## What we are doing

petri.zip is being rebuilt from scratch in Astro, sharing engineering conventions with PLOG (Petri's blog, `blog.petri.zip`, repository `Petri-Hub/plog`). The first wave replaced the Next.js placeholder with a minimal bilingual Astro foundation. The remaining waves port the settled desktop design (v4) into clean, typed, Lighthouse-100 Astro code.

## Decisions so far

| Area              | Decision                                                                                                                                                                                                                                                              |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework         | Astro 7, static by default with opt-in on-demand routes where live data needs it (ADR 0001, ADR 0015). Next.js is dropped.                                                                                                                                            |
| Hosting           | Vercel, through `@astrojs/vercel`, as PLOG does (ADR 0003).                                                                                                                                                                                                           |
| Routing           | Bilingual locale prefixes (`/pt-br/` and `/en-us/`, ADR 0002), one route per window with Astro `<ClientRouter />`, `/{locale}/` opening on README and `/{locale}/desktop/` for the bare desktop (ADR 0011).                                                           |
| Design direction  | Desktop OS concept (v4 Bloom shell): detached top bar, icon rails on both sides, one glass window at a time, live Topography wallpaper, Paper/Carbon themes, Ipê accent, Geologica / Golos Text / JetBrains Mono. Full spec in `docs/design.md` (ADRs 0012 and 0013). |
| Live data         | Static HTML for static windows, Vercel ISR (`expiration: 300`) for Activity, Projects and Blog, and a cached `/api/lab` endpoint (`s-maxage=30`, `stale-while-revalidate=60`) for near-realtime Gatus status in the top bar and Homelab tab (ADR 0015).               |
| Analytics         | Vercel Web Analytics (`webAnalytics`), Vercel Speed Insights (`@vercel/speed-insights`, Vercel builds only) and PostHog behind the `/relay` reverse proxy (ADR 0004).                                                                                                 |
| Package manager   | pnpm, pinned the way PLOG pins it.                                                                                                                                                                                                                                    |
| Tooling from PLOG | Prettier and its Astro plugin, ESLint, `.editorconfig`, Husky pre-commit hook, `astro check` in the build, CI quality gate with Lighthouse CI, CODEOWNERS, author-assignment workflow and `package.json` metadata (ADRs 0005 and 0006).                               |
| Quality bar       | Lighthouse 100 in every category, strict TypeScript, simple design and a clean, readable codebase.                                                                                                                                                                    |
| Agent context     | `AGENTS.md`, `.claude/rules/` and `docs/` (with ADRs in `docs/decisions/`), following PLOG's conventions.                                                                                                                                                             |
| Content sources   | The private `atlas` repository, Petri's resume and approved v4 copy. See `docs/research/content-sources.md` for how to use them without leaking private material.                                                                                                     |

## Design direction

The visual direction is settled and documented in `docs/design.md`. It is the v4 desktop concept (Bloom shell): a full-viewport live Topography wallpaper, a detached top menu bar, desktop icons down both sides, and one centered window at a time with a `pop` transition. On phones, the icon rails collapse into a home screen grid with live widgets and full-screen windows.

Prototype-only exploration tooling (the Design control panel, Mac and Aero skins, font and palette pickers, copy A/B switcher, simulated visitor cursors, Settings window, wallpaper cycling and desktop rubber-band selection) is intentionally left behind. Core visual tokens (accent color, corner radius, palettes) remain single-point CSS custom properties so they stay easy to tune.

## Constraints

- **The repository is public.** Never copy private material from atlas or other private repositories into it, including into these docs. Atlas holds its own privacy rules; read them before writing any copy.
- **Voice.** The site speaks in first person, soberly, in short sentences, with no emoji, superlatives or built-up authority. The voice guide lives in atlas.
- **No em dashes** in prose, as in PLOG's docs.
- **Conventional Commits** in English.
- **Every wave ships as one or more pull requests**, never as direct pushes. A wave too big to review in one pass splits into several, each one reviewable and mergeable on its own. Merging intermediate waves to production is expected.
- **Domain and DNS.** `infra/` holds the Terraform that points petri.zip at Vercel through Cloudflare. It is live and stays untouched unless a DNS change is requested.

## Answered

| Question         | Answer                                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Infra            | `infra/` (Cloudflare DNS for petri.zip) stays in this repository and survives the clean-out.                                                                              |
| Linting          | Add ESLint and `.editorconfig` on top of PLOG's Prettier and `astro check`, then back-port them to PLOG later.                                                            |
| Languages        | Bilingual architecture from day one (`/pt-br` and `/en-us`, ADR 0002). During the v4 port, English copy lands first while `pt-br` keeps parity until translated.          |
| Default branch   | Rename `master` to `production`, with PLOG's ruleset, and update Vercel's production branch.                                                                              |
| License          | MIT for the code; the text about Petri, images and the resume stay all rights reserved (ADR 0010). Decided 2026-12-02.                                                    |
| Structure        | Typed content modules in `src/data/`, feature-grouped components in `src/components/<feature>/`, and a `src/services/` layer for live upstream APIs (ADRs 0014 and 0015). |
| Design direction | Settled on the v4 Bloom desktop concept, documented in `docs/design.md`. Decided 2026-12-09.                                                                              |
