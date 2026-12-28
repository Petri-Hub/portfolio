# 0020. Documentation layout on a hardware device

- **Status:** Accepted
- **Date:** 2026-12-28
- **Supersedes:** [0011](0011-client-router-and-window-routes.md), [0019](0019-dither-decoration-drawn-on-the-main-thread.md)
- **Amends:** [0009](0009-tokens-layers-and-scoped-styles.md), [0014](0014-typed-content-and-feature-components.md), [0017](0017-project-readmes-rendered-at-build-time.md), [0018](0018-command-palette-and-terminal-over-rendered-markup.md)

## Context

Waves 3 through 7 built petri.zip as the Bloom desktop: a detached menu bar, two icon rails, one draggable window per route, a live Topography Web Worker wallpaper and Bayer dither textures. After living with it and going through several rounds of redesign feedback, Petri chose another direction. The portfolio is a person introducing himself in plain first-person prose, and the desktop chrome and dither competed with reading the content.

The new direction keeps the tactile computer character on the outside while making the reading area calm: a documentation site shown inside the glass screen of a small hardware device sitting on a desk (`docs/design.md`).

## Decision

- Replace `DesktopLayout` with `DocsLayout` and a shared shell stylesheet `src/styles/docs.css` imported only by `DocsLayout` (scoped under `.docs-shell` and `:where(.docs-app)`).
- On desktop viewports (`width >= 60rem`), render the site inside a centered device on a fixed desk: persistent `Desk` and `Exterior` hardware around the frame (handle, corner guards, front ports, 13 cables, stickers, side crown), a `17.25rem` left control rail (`NowScreen`, `PageKeys`, `ContactKeys`, `AppKeys`, speaker grille and rotary scroll `Knob`), and a scrollable `<main id="main-content">` behind `.glass` with a `54rem` reading column (`41rem` on Experience and About).
- Below `60rem`, drop the desk and exterior and switch to a sticky top bar, a slide-out side drawer (`inert` background while open) and a fixed 5-key bottom dock.
- Reorganize routes across both locales:
  - Promote Homelab (`/{locale}/homelab/`) and AI agents (`/{locale}/agents/`) into top-level sections alongside Introduction, Experience, Stack, Projects, About and Activity.
  - Replace `/{locale}/desktop/` with `/{locale}/apps/` and keep a redirect in `astro.config.ts`.
  - Unify every repository page under `/{locale}/projects/[repo]/` (`src/pages/{locale}/projects/[repo].astro`) and redirect `/{locale}/projects/all/[repo]` to it, amending ADR 0017.
  - Provide a top back link, previous/next section pagers and floating `ReturnKeys` (`Back` and `Top`) while scrolling.
  - Keep `404` inside `DocsLayout` and `500` standalone inside `BaseLayout`.
- Remove Bayer hero dither, agent dither blobs (`Dither` and `dither.utils.ts`) and the Topography Web Worker wallpaper so nothing sits behind reading text.
- Host `CommandPalette` and `ToastRegion` inside `DocsLayout`, link Stack selections through `?tech=`, open Terminal with `` ` `` from any page, and style `Terminal` with `--docs-glass*` tokens.

## Alternatives considered

- **Simplifying the Bloom desktop:** removing dither and trimming chrome still left floating windows and icon rails that split attention away from long-form text.
- **A plain documentation site with no hardware frame:** clean to read, but it gave up the playful computer personality Petri wanted around his work.

## Consequences

- Reading stays calm and linear on both desktop and mobile while preserving Lighthouse 100 across all 30 audited routes in `lighthouserc.json`.
- `src/styles/docs.css` joins `base.css` and `prose.css` as a scoped shared stylesheet, imported only by `DocsLayout`.
- Existing bookmarks to `/desktop` and `/projects/all/[repo]` keep working through Astro redirects.
- Component folders now center on `src/components/home/` alongside `head/` (`PostHog`, `StructuredData`), `projects/`, `resume/`, `terminal/` and `shared/` (`CommandPalette`, `ToastRegion`). No component stays at the root of `src/components/`, which amends ADR 0014.
