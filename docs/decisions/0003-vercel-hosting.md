# 0003. Vercel hosting with Web Analytics and Speed Insights

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

The domain already points at a Vercel project through Cloudflare DNS managed in `infra/`, and PLOG runs on Vercel too (PLOG ADRs 0007 and 0025).

## Decision

- Build with `@astrojs/vercel` as a static site. The production branch is `production`, and Vercel deploys a preview for every pull request.
- Web Analytics comes from the adapter's `webAnalytics` option; no `@vercel/analytics` package is installed.
- Speed Insights comes from `@vercel/speed-insights/astro`, rendered in `BaseLayout` only when `process.env.VERCEL === '1'`, so local and CI builds don't load a script only Vercel serves. Speed Insights also has to be enabled in the Vercel dashboard.

## Consequences

- Real-user performance shows up in Speed Insights, next to the Lighthouse lab scores from CI.
- The Vercel project's framework preset is Astro; it was switched from Next.js when the rebuild started.
- Lighthouse in CI needs a stand-in for `/_vercel/insights/script.js` (ADR 0005).
