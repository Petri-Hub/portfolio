# 0024. Only production deployments send analytics

- **Status:** Accepted
- **Date:** 2026-12-30

## Context

[0004](0004-posthog-behind-a-vercel-proxy.md) had `PostHog.astro` throw in dev when `PUBLIC_POSTHOG_PROJECT_TOKEN` was missing, which pushed local `.env` files to carry the production token. As a result, local runs (dev server, local builds and browser previews) sent events straight to the production PostHog project and polluted raw event counts. PLOG solved the same issue in its ADR 0031 by setting the token only in Vercel's Production environment.

These were the options:

- **A separate PostHog project for development.** Local events still work, but there is one more project and token to keep.
- **Turning capture off in code** for any host other than `petri.zip`. No environment changes, but the snippet would depend on the domain.
- **No token outside production.** The snippet starts only where the token is set, matching PLOG.

## Decision

- `PUBLIC_POSTHOG_PROJECT_TOKEN` and `PUBLIC_POSTHOG_HOST` are set only in Vercel's Production environment. Preview deployments and local runs have no token.
- Without a token, `PostHog.astro` skips `posthog.init` without an error, in dev too. A token without a host still throws in dev, because that is a broken setup and not a choice.
- `.env.example` leaves the token empty, so a fresh checkout sends nothing.

## Consequences

- Every new event in the portfolio project comes from `petri.zip`. Events that ran locally before this change remain in the history.
- A `.env` created before this change can still hold the production token. Leave `PUBLIC_POSTHOG_PROJECT_TOKEN` empty, or local runs keep sending events to production.
- To test events locally, put the production token in your local `.env` for that session and clear it afterwards, or watch the network requests on a production deployment.
- Adding the PostHog variables to Vercel's Preview environment would bring preview traffic back into production analytics.
