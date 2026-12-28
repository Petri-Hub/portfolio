# 0011. ClientRouter with one route per window

- **Status:** Superseded by [0020](0020-documentation-site-on-a-device.md) and [0021](0021-device-behavior-modules.md)
- **Date:** 2026-12-09

## Context

The v4 portfolio is a desktop interface where at most one window is open at a time (`docs/design.md`). The prototype ran as a single HTML page with hash navigation (`#experience`, `#projects`), shipping every window's markup, styles and scripts in one bundle.

In Astro 7, shipping every window as its own locale-prefixed page keeps each route's HTML, scoped CSS and JavaScript small, gives every window its own title, description, canonical and `hreflang` metadata, and works without JavaScript. At the same time, switching between windows should feel like switching apps on a persistent desktop rather than reloading the wallpaper and top bar on every click.

## Decision

- Every desktop window is its own mirrored route under `src/pages/pt-br/` and `src/pages/en-us/`:
  - `/{locale}/` renders the desktop with `README.md` open.
  - `/{locale}/desktop/` renders the bare desktop (wallpaper, top bar and desktop icons; on mobile, the phone home grid and widgets). Clicking Close (`×`) on any window or Back on mobile navigates here, avoiding any redirect loop with `/{locale}/`.
  - Each remaining app (`resume`, `experience`, `projects`, `stack`, `contact`, `activity`, `blog`, `terminal`, `trash`, `about`) has its own route.
  - `/{locale}/404/` renders inside the desktop shell with a small "Not found" system dialog and a link back to `/{locale}/`, preserving HTTP 404 semantics and omitting `canonical` and `hreflang`.
- Enable Astro's `<ClientRouter />` (from `astro:transitions`) in `BaseLayout`.
- Persist the Topography wallpaper canvas with `transition:persist` so the background animation continues uninterrupted across navigations. Static chrome (`transition:animate="none"`) stays steady while only the window container runs a custom `pop` animation via `transition:animate`.
- Component scripts re-bind interactive handlers on `astro:page-load`, theme state syncs on `astro:after-swap`, and PostHog captures pageviews on `astro:page-load`.

## Consequences

- Each window ships only the markup, scoped styles and scripts it needs, protecting Lighthouse 100 while preserving smooth app-like transitions.
- Every window has a real, shareable, indexable URL in both locales.
- Component scripts must be idempotent across `astro:page-load` and avoid leaking document-level listeners between navigations.
- `.claude/rules/components/presentation/astro-component.md` will be updated when `<ClientRouter />` lands in Wave 3.
