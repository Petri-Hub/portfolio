# 0015. Hybrid live data with Vercel ISR and edge-cached lab API

- **Status:** Accepted; the ISR part is superseded by [0016](0016-static-pages-with-scheduled-rebuilds.md)
- **Date:** 2026-12-09

## Context

The portfolio displays live public data from four sources:

1. **Homelab Gatus** (`lab-health.petri.zip`): service up/down status, 50-check history and latency. Shown in the top menu bar on every page and in the Activity Monitor Homelab tab. This needs to stay close to Gatus in near-realtime.
2. **Wakapi** (`lab-wakapi.petri.zip`): coding hours, languages, public projects and daily charts.
3. **GitHub** (`api.github.com` and contribution graph): yearly contributions, public repositories, sanitized READMEs, portfolio commits and bot commits for Pepper and Lemon.
4. **PLOG RSS** (`blog.petri.zip`): published blog posts in Portuguese and English.

Making every route pure SSR would slow down static pages and couple the whole site to upstream availability; making everything build-time static would leave Gatus, Wakapi and GitHub stale between deploys.

## Decision

- Keep Astro's default static output (`output: 'static'`) so static windows (`README`, `Desktop`, `Resume`, `Experience`, `Stack`, `Contact`, `Terminal`, `Trash`, `About`, `404`) build to pure static HTML and continue passing `lighthouserc.json` against `./dist`.
- Add `src/services/` (`<source>.service.ts`) for upstream HTTP clients with strict timeouts, response validation and graceful fallback payloads when an upstream service is unreachable.
- Opt only the live-data windows (`activity`, `projects`, `blog`) into on-demand rendering (`export const prerender = false`) backed by `@astrojs/vercel` ISR (`isr: { expiration: 300, exclude: ['/api/lab'] }`): Vercel serves cached HTML from the edge at static speed and revalidates in the background every 5 minutes, serving stale content if needed.
- Expose a dedicated `/api/lab` endpoint (`export const prerender = false`, excluded from ISR) returning normalized Gatus status with `Cache-Control: public, s-maxage=30, stale-while-revalidate=60`. The persisted top bar and the Homelab tab fetch `/api/lab` so `Lab` uptime stays within ~30 seconds of Gatus without turning static routes into SSR or overloading the homelab.
- Parse and sanitize GitHub repository README Markdown on the server inside the Projects service instead of shipping runtime Markdown/DOMPurify CDNs to the browser.
- Add a minimal standalone `src/pages/500.astro` outside the desktop shell so runtime errors on on-demand routes never depend on live data or shell chrome.

## Consequences

- Static pages stay 100% static and unaffected if the homelab or GitHub is slow or down.
- Live pages update automatically without scheduled rebuilds, and Gatus stays near-realtime across the entire desktop.
- Because `lighthouserc.json` audits static `./dist`, ISR pages are verified against local/preview servers in Wave 5 and Wave 6 rather than `staticDistDir`, or LHCI can be extended later to cover preview routes.
- `.claude/rules/foundation/architecture.md` and `nomenclature.md` will be updated to document `src/services/` (`<domain>.service.ts`) and `src/pages/api/` when Wave 5 adds them.
