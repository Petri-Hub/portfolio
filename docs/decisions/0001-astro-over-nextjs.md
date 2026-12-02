# 0001. Astro over Next.js

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

petri.zip was a one-screen Next.js placeholder that never grew. Meanwhile PLOG, Petri's blog, was built in Astro with a setup he wants to reuse: static pages, little JavaScript, a CI gate on Lighthouse and agent docs that keep the code consistent. A portfolio is mostly static text and links, the same shape of problem.

## Decision

Rebuild the site in Astro, as a static build, following PLOG's setup (PLOG ADR 0001). The Next.js app, its config and its npm lockfile are removed; `infra/`, which manages the live DNS, stays.

## Consequences

- Pages ship no JavaScript unless something opts in, which keeps Lighthouse at 100 within reach (ADR 0005).
- The two sites share conventions, so a fix or pattern found in one can move to the other.
- Astro 7 is recent and model memory of its APIs is often wrong, so its documentation is checked before using an API.
