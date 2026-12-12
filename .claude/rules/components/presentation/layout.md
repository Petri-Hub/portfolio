---
paths:
  - 'src/layouts/**'
---

# Layout

## Purpose

> Layouts are the shells that pages render into. `BaseLayout` owns the document: its head, the language switch, the main landmark and the analytics scripts. `HomeLayout` and `ErrorLayout` wrap it, read their own locale and text, and arrange the page's content. Pages pass them almost nothing, so a layout is where a page's text and structure live once, for both locales. Good layouts read like an outline of the page and leave the details to components. This rule covers how layouts are composed and typed and what only the base layout loads. It does not cover how they get their language and text (`i18n.md`), their headings and landmarks (`seo-accessibility.md`), what happens inside the components they render (`astro-component.md`) or how styles are written (`styling.md`).

## Rules

### ✅ Do

| Rule                                  | Directive                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Wrap BaseLayout**                   | Render `BaseLayout` from every other layout with a `title`, a `description` and, for a page that exists in both languages, `alternates`, and write `<html>`, `<head>` and `<body>` only in `BaseLayout`. It is the one place that sets `lang`, the canonical and `hreflang` links, the analytics scripts and the header, so a second document shell would miss them. |
| **Read the layout's own locale**      | Let each layout compute `language` and `strings` itself with `toLanguage(Astro.currentLocale)` and `getStrings(language)`, and build its `alternates` with `getRelativeLocaleUrl` (`i18n.md`). An error layout passes none, because a 404 has no translation to point at. Pages pass no text, so the text lives in one place per layout.                             |
| **Type the props**                    | Declare `type Props` for whatever the page passes, as `ErrorLayout` does with `status: 404`, and destructure it from `Astro.props`. Astro types `Astro.props` from `Props`, so a page that passes the wrong data fails `astro check`. A layout that takes nothing, as `HomeLayout` does, declares no `Props`.                                                        |
| **Arrange, then delegate**            | Write the page's structure in the layout, its sections and headings, and move a piece that repeats or grows into a component. The layout stays readable as an outline.                                                                                                                                                                                               |
| **Load global styles in BaseLayout**  | Import `@/styles/tokens.css` and then `@/styles/base.css` in `BaseLayout`'s frontmatter and nowhere else. One import point keeps every page on the same global CSS (ADR 0009).                                                                                                                                                                                       |
| **Load scripts in BaseLayout's head** | Render analytics components and scripts only in `BaseLayout`'s `<head>`: `PostHog` always, and `SpeedInsights` only when `process.env.VERCEL === '1'`, because only Vercel serves its script (ADR 0003).                                                                                                                                                             |
| **Use the slot for page content**     | Render `<slot />` where the page's own content goes, as `BaseLayout` does inside `<main>`. The layout that wraps it passes its content without knowing where it ends up.                                                                                                                                                                                             |
| **Import the sibling with `./`**      | Import `BaseLayout` into another layout as `./BaseLayout.astro`, and everything outside the folder through `@/` (ADR 0008).                                                                                                                                                                                                                                          |

### 🚫 Don't

| Rule                         | Directive                                                                                                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No second document shell** | Don't write `<html>`, `<head>` or `<body>` in any layout but `BaseLayout`. The extra shell skips the language, canonical and alternate links, and the page loses its analytics.                               |
| **No global styles**         | Don't write `<style is:global>` in a layout. A layout's scoped `<style>` covers only the structure it owns, as `BaseLayout` does for the body grid, and anything reusable becomes a component (`styling.md`). |
| **No data fetching**         | Don't call `fetch` in a layout. Call a function from `src/services/`, which validates the response and returns typed data, and pass the result down as props (ADR 0016).                                      |
| **No UI framework**          | Don't render a framework component or add a `client:*` directive; a framework needs its own ADR (`astro-component.md`).                                                                                       |

## Patterns

### ✅ Correct

```astro
---
import { getRelativeLocaleUrl } from 'astro:i18n'
import BaseLayout from './BaseLayout.astro'
import { getStrings } from '@/i18n/strings'
import { toLanguage } from '@/utils/locale.utils'

type Props = {
  status: 404
}

const { status } = Astro.props

const language = toLanguage(Astro.currentLocale)
const strings = getStrings(language)
---

<BaseLayout title={strings.errors[status].title} description={strings.errors[status].description}>
  <h1>{strings.errors[status].heading}</h1>
  <p>{strings.errors[status].description}</p>
  <a href={getRelativeLocaleUrl(language)}>{strings.errors[status].back}</a>
</BaseLayout>
```

### 🚫 Wrong

```astro
---
import '@/styles/tokens.css'

const { title } = Astro.props
---

<html lang="pt-BR">
  <head>
    <title>{title}</title>
    <style is:global>
      body {
        background: #ffffff;
      }
    </style>
  </head>
  <body>
    <h1>Sobre mim</h1>
    <slot />
  </body>
</html>
```

> The layout builds its own document, so it misses the canonical and `hreflang` links and the analytics, and its `lang` stays Portuguese on English pages. `title` is untyped, so `astro check` can't catch a page that forgets it. The global style hard-codes a raw color that stays light in dark mode, the `tokens.css` import is duplicated outside `BaseLayout`, and `Sobre mim` is a literal that skips the dictionaries.
