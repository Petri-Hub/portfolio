---
paths:
  - 'src/**/*.astro'
  - 'src/styles/**'
---

# Styling

## Purpose

> The visual design is documented in `docs/design.md` (the Field Manual look inside a hardware device, light and dark modes, burnt orange accent, square corners, Departure Mono and IBM Plex Sans). Styles follow ADRs 0009, 0012, 0020 and 0022: colors and sizes are defined once as tokens, a thin global layer styles plain elements, `docs.css` styles the shared device shell, and every component styles itself in its own file. Good CSS here colors only through roles, shows state through attributes the markup already has, and never fights the cascade, because cascade layers settle it. This rule covers where styles live and the conventions every stylesheet follows. It does not cover what the design looks like (`docs/design.md`), file and class names (`nomenclature.md`) or the accessibility of the markup (`seo-accessibility.md`).

## Rules

### ✅ Do

| Rule                                   | Directive                                                                                                                                                                                                                                                                                           |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Style a component in its own file**  | Write an Astro component's styles in its scoped `<style>`. Styles move and disappear with their component, and there is no global class list to keep in sync.                                                                                                                                       |
| **Color through roles**                | Color everything with a `var(--docs-<role>)` token (or base `var(--color-<role>)` token in `base.css` and `prose.css`) from `tokens.css`, such as `--docs-muted` or `--docs-accent`. Name a new role for what it does, not for its hue, so a later palette changes one file.                        |
| **Define a color once for both modes** | Add a color as a new role in `tokens.css` with `light-dark(<light>, <dark>)`. `:root` uses `color-scheme: light dark`, and the manual theme toggle sets `data-theme="light"` or `data-theme="dark"` (ADRs 0012 and 0022), so every token switches automatically without duplicated dark-mode rules. |
| **Show state with attributes**         | Style state through attributes the markup already sets, such as `[aria-current='page']`, `[aria-expanded='true']`, `[aria-pressed='true']`, `[open]` or a `data-*` attribute. What assistive technology reads and what CSS styles stay the same thing, and the markup needs no class logic.         |
| **Let layers settle the cascade**      | Keep component styles outside cascade layers, and keep global element styles inside `@layer base` in `base.css`. Unlayered styles always win over layered ones, so a component never needs a stronger selector to beat a global rule.                                                               |
| **Size with rem**                      | Write font sizes, spacing and widths in `rem`, and keep `px` for hairlines and outlines. `rem` follows the visitor's font size setting, and a hairline should stay one pixel.                                                                                                                       |
| **Write range media queries**          | Write media queries in range syntax, such as `@media (width >= 60rem)`. Custom properties can't be used in media queries, so follow the settled breakpoints in `docs/design.md`.                                                                                                                    |
| **Keep text readable**                 | Check every new text and background pair for a contrast of at least 4.5:1 in both modes. Lighthouse fails the accessibility audit below 4.5:1, and the quality gate requires 100.                                                                                                                   |
| **Keep the focus outline**             | Leave the `:focus-visible` outline in `base.css` visible and drawn with `--color-focus`. Keyboard visitors can't use a page whose focus they can't see.                                                                                                                                             |
| **Respect reduced motion**             | Don't move anything from a script without checking `matchMedia('(prefers-reduced-motion: reduce)')`. CSS transitions and animations are already stopped by `base.css`, and the visitor's setting has to stop everything that moves.                                                                 |

### 🚫 Don't

| Rule                                | Directive                                                                                                                                                                                                                                                                                            |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No unapproved visual flourishes** | Don't introduce new fonts, palettes, skins or visual flourishes outside `docs/design.md` without Petri's agreement.                                                                                                                                                                                  |
| **No raw colors**                   | Don't write hex, `rgb()`, `hsl()` or named colors outside `tokens.css`; add a role instead, and use only `transparent` and `currentColor` directly. A raw color skips dark mode and loses the meaning its role carries.                                                                              |
| **No global classes**               | Don't add arbitrary global classes to `base.css` or write `is:global` in components. `base.css` styles plain elements only; `docs.css` (scoped under `.docs-shell` and `:where(.docs-app)`, ADR 0020) and `prose.css` (scoped under `[data-prose]`, ADR 0017) are the only shared class stylesheets. |
| **No styles in pages**              | Don't write a `<style>` in a page; pages hold no markup to style. A layout's `<style>` covers only the structure that layout owns, as `HomeLayout` does for the hero and contact band. A piece that repeats or could be reused becomes a component.                                                  |
| **No `!important`**                 | Don't use `!important` or repeated selectors to win the cascade; move the rule into the component or the right layer. The reduced-motion block in `base.css` is the one `!important`, because it has to stop every transition.                                                                       |
| **No reaching into children**       | Don't style another component's elements from outside; give the child a prop or a `data-*` attribute and let it style itself. Scoping already blocks most of this, and the rest ties together two files that look independent.                                                                       |
| **No inline styles**                | Don't write `style` attributes, except to pass a custom property computed from data. Inline declarations skip tokens and layers, while a custom property keeps the rule in the stylesheet.                                                                                                           |

## Reference

### Where styles live

| File                           | Holds                                                                             | Layer                                     |
| ------------------------------ | --------------------------------------------------------------------------------- | ----------------------------------------- |
| `src/styles/tokens.css`        | Custom properties only, in `:root` (base `--color-*` and Field Manual `--docs-*`) | None                                      |
| `src/styles/base.css`          | Box-sizing reset, body and heading defaults, focus outline and reduced motion     | `base`                                    |
| `src/styles/docs.css`          | Device shell layout, top bar, sidebar, glass screen and shared docs primitives    | None (`.docs-shell`, `:where(.docs-app)`) |
| `src/styles/prose.css`         | Rendered GitHub README styles scoped under `[data-prose]` (ADR 0017)              | `base`                                    |
| `<Component>.astro`, `<style>` | That component or layout, scoped by Astro                                         | None, so it wins                          |

`BaseLayout` imports `tokens.css` and then `base.css`, `DocsLayout` imports `docs.css` (ADR 0020), and `ProjectReadme.astro` imports `prose.css` (ADR 0017). No other file imports from `src/styles/`.

### Core tokens

| Token           | Role                                                          |
| --------------- | ------------------------------------------------------------- |
| `--docs-bg`     | Screen background behind reading content                      |
| `--docs-paper`  | Quiet cards, light device body and paper surfaces             |
| `--docs-sunken` | Recessed tracks, hover fills and dark device body             |
| `--docs-ink`    | Headings, primary text and active keys                        |
| `--docs-muted`  | Secondary copy and descriptions                               |
| `--docs-faint`  | Dates, captions and hints                                     |
| `--docs-rule`   | Quiet hairline dividers (`--docs-rule-strong` for stronger)   |
| `--docs-accent` | Burnt orange accent (`--docs-on-accent` for text on it)       |
| `--docs-signal` | Hardware highlight (crown, knob, down lamp, active tick)      |
| `--docs-glass`  | Dark readout display (`--docs-glass-ink`, `--docs-glass-dim`) |
| `--font-text`   | IBM Plex Sans, configured in `astro.config.ts` (ADR 0022)     |
| `--font-mono`   | Departure Mono, also aliased to `--font-display` (ADR 0022)   |

See `src/styles/tokens.css` and `docs/design.md` for the full list of color values. Add a token when a second use needs the same value, not before.

## Patterns

### ✅ Correct

```astro
<h2>{strings.home.contactLabel}</h2>

<style>
  h2 {
    margin-block: 2.5rem 0.75rem;
    color: var(--docs-muted);
    font-size: 0.875rem;
    font-weight: 500;
  }
</style>
```

```css
:root {
  color-scheme: light dark;

  --docs-muted: light-dark(#4f4a41, #b3ab9e);
}
```

### 🚫 Wrong

```astro
<a class:list={['link', { 'link--active': isCurrent }]} href={url}>
  {label}
</a>

<style is:global>
  .link {
    color: #5c5c5c;
    font-size: 14px;
  }

  .link--active {
    color: #0059d6 !important;
  }
</style>
```

> The raw colors skip dark mode, so the link stays dark gray on a dark page, and they lose the meaning their roles carry. `is:global` makes `.link` reachable from any file, and the modifier class repeats a state that `aria-current` should announce to screen readers. `!important` wins a fight that the layers would have settled, and `14px` ignores the visitor's font size setting.
