# 0016. Static pages with scheduled rebuilds instead of ISR

- **Status:** Accepted
- **Date:** 2026-12-12
- **Supersedes in part:** [0015](0015-hybrid-live-data-with-isr-and-lab-api.md)
- **Amended by:** [0023](0023-github-graphql-projects-and-open-source.md), which stops the build when GitHub or PLOG fails

## Context

ADR 0015 planned to render the live windows (`activity`, `projects`, `blog`) on demand behind Vercel ISR. Two things made that a poor fit once measured:

- `lighthouserc.json` audits a static `dist/`. An ISR page is not in it, so the pages with the most data and scripts would be the only ones outside the Lighthouse 100 gate (ADR 0005). Auditing them through a dev server measures performance wrongly.
- Coding hours, GitHub activity and blog posts change a few times a day at most. Five-minute freshness buys nothing a visitor can see.

Vercel quotas are not a constraint (about 2.2 MB per deployment, and a handful of rebuilds a day is small next to the preview builds every pull request already starts).

## Decision

- Every page stays prerendered. Wakapi, GitHub and PLOG data is fetched at build time by `src/services/` clients and rendered into static HTML.
- A GitHub Actions cron calls a Vercel Deploy Hook three times a day, at about 07:00, 11:30 and 18:00 in `America/Sao_Paulo`, so the data is refreshed before work starts, before lunch and in the evening. The hook URL is a GitHub secret.
- Gatus is the one near-realtime source, because it is the live indicator in the menu bar. It goes through a single on-demand endpoint, `src/pages/api/lab.ts` (`prerender = false`), cached with `Cache-Control: public, s-maxage=30, stale-while-revalidate=60`. The menu bar polls it every 30 seconds while the tab is visible.
- The poll is only enabled in `astro dev` and in Vercel builds. The Lighthouse job serves a static directory with no function behind it, so a poll there would log a 404 and fail the Best Practices audit.
- A service that fails at build time must fall back to an empty state, never break the deploy, so a bad upstream day does not block a rebuild.
- The Vercel adapter's output is now `dist/client` (static) and `dist/server` (the function), so Lighthouse CI points at `dist/client`.
- The function is pinned to `gru1` in `vercel.json`, close to the homelab and to Petri's visitors.

## Consequences

- Static pages stay inside the Lighthouse gate, including the live windows.
- Data can be up to one rebuild interval old, which is acceptable for these sources.
- The cron, the deploy hook and the `GITHUB_TOKEN` and Wakapi key are things to keep alive and rotate; each lives in 1Password and in the hosting secrets, never in the repository.
- The `/api/lab` function is the only server code. If it is ever removed, the indicator falls back to the static unknown state.
- ADR 0015's ISR decision and its plan to audit ISR pages against a preview server no longer apply. Its service layer, `/api/lab` and server-side README sanitizing decisions stand.
