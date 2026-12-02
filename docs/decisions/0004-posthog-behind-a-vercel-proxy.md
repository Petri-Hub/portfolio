# 0004. PostHog behind a Vercel proxy at `/relay`

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

Petri wants the same product analytics as PLOG, reporting to a separate PostHog project for the portfolio. PostHog's wizard generated its own snippet and two custom events; PLOG's setup (PLOG ADRs 0024 and 0026) had already solved ad blockers and repeated initialization.

## Decision

- `src/components/PostHog.astro` holds PostHog's inline snippet, copied from PLOG and rendered in the head of `BaseLayout`. It initializes once behind `window.__posthog_initialized`, captures pageviews with `history_change`, captures unhandled errors and sends logs as `portfolio-web`.
- It also sets `defaults: '2026-08-30'`, which PostHog's configuration docs recommend and PLOG does not set yet; PLOG gets the same line later.
- `vercel.json` rewrites `/relay/static/*` and `/relay/array/*` to `us-assets.i.posthog.com`, and the rest of `/relay/*` to `us.i.posthog.com`, specific rules first. `ui_host` points at `https://us.posthog.com`. The project is in the US region, like PLOG's.
- `PUBLIC_POSTHOG_PROJECT_TOKEN` and `PUBLIC_POSTHOG_HOST` configure it. `PUBLIC_POSTHOG_HOST` is `/relay` on Vercel and `https://us.i.posthog.com` locally.
- No custom events yet. The wizard's language and link-click events were removed; events come back when there is something worth measuring, through a typed helper like PLOG's.
- ESLint turns off three rules for the loader stub in `PostHog.astro` only, because it is PostHog's minified code kept verbatim.

## Consequences

- CI builds have no token, so Lighthouse in CI never measures PostHog's cost. Speed Insights on production is where that shows.
- The proxy only exists on Vercel, so local development talks to PostHog directly.
- Updating the snippet means copying PostHog's new version and keeping the guard, `ui_host` and the options above.
