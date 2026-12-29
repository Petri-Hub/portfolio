---
paths:
  - 'src/components/**/*.astro'
  - 'src/device/**'
---

# Astro Component

## Purpose

> Astro components are the only building block the portfolio has: there is no UI framework. Each is one `.astro` file holding its markup, its scoped styles and, when it needs one, a script with its behavior. It renders to static HTML at build time and ships JavaScript only when it has a `<script>`. `src/components/` groups UI components by feature (`home/`, `projects/`, `resume/`, `terminal/`, `shared/`) and keeps `PostHog.astro` and `StructuredData.astro` in `head/`, while shared or heavier browser-only modules (canvas rendering, cable physics, synthesized plug audio, dot-matrix updates, scroll and swap helpers) live in `src/device/` (ADR 0021). Good components take everything they show as props, so they render the same in both locales and in any layout, and keep their behavior in plain TypeScript. This rule covers how components and `src/device/` scripts are written. It does not cover names (`nomenclature.md`), translated text (`i18n.md`), accessibility (`seo-accessibility.md`) or styles (`styling.md`).

## Rules

### ✅ Do

| Rule                                        | Directive                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Write components in Astro**               | Write every component as `.astro`, with its markup, styles and script in one file. An Astro component ships no framework, which keeps the Lighthouse performance score at 100.                                                                                                                                                                                       |
| **Type the props**                          | Declare `type Props` and destructure it from `Astro.props`. Astro types `Astro.props` from `Props`, so `astro check` fails a caller that passes the wrong data.                                                                                                                                                                                                      |
| **Take everything as props**                | Receive data, `language` and the slice of `strings` the component renders as props, and import only components, data, utils, types and (from `<script>`) `src/device/`. A component that reads a dictionary or `Astro.currentLocale` can't render the same in both locales.                                                                                          |
| **Put behavior in the component script**    | Write short browser behavior in a plain `<script>` inside the component, which Astro bundles as TypeScript and includes once however many times the component renders. Move shared or substantial browser-only logic (canvas drawing, physics, synthesized audio, scroll or swap helpers) into `src/device/` and import it from the component `<script>` (ADR 0021). |
| **Hook scripts with data attributes**       | Find the elements a script uses by a `data-*` attribute named after their role, such as `data-theme-toggle` or `data-page-key`. Classes belong to the styles, and a data attribute tells the reader that a script depends on the element.                                                                                                                            |
| **Read configuration from the environment** | Read analytics settings through `import.meta.env.PUBLIC_*`, as `PostHog.astro` does, and never write a token into the file (ADR 0004). Petri sets the values in Vercel and in a git-ignored `.env`.                                                                                                                                                                  |

### 🚫 Don't

| Rule                                      | Directive                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No inline scripts**                     | Don't write `is:inline` or `define:vars` on a component's `<script>`; pass values to it through `data-*` attributes. Inline scripts skip TypeScript and bundling and repeat for every instance. The only exceptions are `PostHog.astro` (verbatim PostHog stub and the sole ESLint exception, `code-quality.md`) and the pre-paint `<head>` guards in `BaseLayout.astro` (theme) and `DocsLayout.astro` (font persistence and first-visit loader gate). |
| **No browser globals in the frontmatter** | Don't read `window`, `document` or `localStorage` in the frontmatter or the template; read them in `<script>` or `src/device/`. The frontmatter runs at build time, where they don't exist.                                                                                                                                                                                                                                                             |
| **No markup built in scripts**            | Don't create or remove elements from a script; render every element in the template and let the script change attributes or text. The narrow ADR-approved exceptions are Mermaid diagrams in `ProjectReadme.astro` (ADR 0017), `<template>` cloning in `Terminal.astro` and `ToastRegion.astro` (ADR 0018), and SVG dot circles in `src/device/dots.ts` (ADR 0021).                                                                                     |
| **No UI framework without an ADR**        | Don't add Preact, React or another framework, or a `client:*` directive. PLOG uses Preact islands for its search, and that needed its own ADR; here a framework is a new pattern that Petri decides first (`architecture.md`).                                                                                                                                                                                                                          |

## Reference

### Where each part runs

| Part                | Runs                                    | Holds                           |
| ------------------- | --------------------------------------- | ------------------------------- |
| Frontmatter (`---`) | At build time, once per render          | Props, imports and data shaping |
| Template            | At build time                           | The HTML                        |
| `<style>`           | In the browser, scoped to the component | Its styles (`styling.md`)       |
| `<script>`          | In the browser, once per page load      | Its behavior                    |

The site uses `<ClientRouter />` with `swapPage` (`src/device/swap.ts`, ADRs 0020 and 0021), so component scripts bind on `astro:page-load`, clean up document-level listeners on `astro:before-swap` and guard persisted elements (`Desk`, `Exterior`) against duplicate initialization. The language switch is one of these page changes, so a persisted element that holds translated text carries the language in its name, as `ToastRegion` does; otherwise it stays in the old language. Keep `src/device/` modules gated on `prefers-reduced-motion: reduce` for motion and on first user interaction for audio.

## Patterns

### ✅ Correct

```astro
---
import type { Strings } from '@/types/i18n.types'
import type { Language } from '@/types/language.types'
import { getLanguageDetails } from '@/utils/locale.utils'

type Props = {
  href: string
  language: Language
  strings: Strings['site']
}

const { href, language, strings } = Astro.props
const { tag } = getLanguageDetails(language)
---

<a class="language-link" href={href} hreflang={tag} lang={tag}>
  {strings.language}
</a>

<style>
  .language-link {
    color: var(--docs-muted);
    font-size: 0.875rem;
  }
</style>
```

### 🚫 Wrong

```astro
---
import { getStrings } from '@/i18n/strings'
import { toLanguage } from '@/utils/locale.utils'

const strings = getStrings(toLanguage(Astro.currentLocale))
const saved = localStorage.getItem('language')
---

<a class="language-link" href={`/${saved}/`} style="color: #5c5c5c">
  Read in English
</a>

<script is:inline>
  document.querySelector('.language-link').addEventListener('click', () => {
    localStorage.setItem('language', 'en-us')
  })
</script>
```

> The component reads its own locale and text, so the layout can't decide what it renders, and the label is a literal that stays English on the English page. `localStorage` doesn't exist at build time, so the build fails. The inline style is a raw color that skips dark mode, and the inline script skips TypeScript and finds the link by its style class.
