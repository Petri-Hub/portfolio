# 0005. A quality gate holds Lighthouse at 100 in every category

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

The brief asks for 100 in Lighthouse and exceptional code. PLOG's gate (PLOG ADR 0012) checks formatting, types and Lighthouse, but only warns on performance because shared runners vary.

## Decision

`.github/workflows/quality.yml` runs on every pull request into `production` and every push to it: the Prettier check, `pnpm lint`, `pnpm build` (which runs `astro check`) and Lighthouse CI on the built `dist/client/`.

- `lighthouserc.json` audits both home pages and both 404 pages, and **fails below 100 in all four categories**, performance included.
- Lighthouse CI runs through `pnpm dlx @lhci/cli@0.16.1`, pinned, and is not a project dependency.
- An empty file stands in for `/_vercel/insights/script.js`, which only Vercel serves.
- Reports are kept as a workflow artifact.

## Consequences

- A change that costs any Lighthouse point can't pass its pull request. If performance turns out to be noisy on CI runners, the fix is to stabilize the page, and only Petri can relax the assertion.
- New pages have to be added to `lighthouserc.json` to be audited.
- There is no test runner; the build and the audits stand in for tests until there is logic they don't exercise.
