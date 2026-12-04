---
paths:
  - 'src/components/**/*.astro'
---

# Astro Component

## Purpose

> Astro components are the only building block the portfolio has: there is no UI framework. Each is one `.astro` file holding its markup, its scoped styles and, when it needs one, a script with its behavior. It renders to static HTML at build time and ships JavaScript only when it has a `<script>`. Today `src/components/` holds `PostHog.astro`, the analytics loader, and `StructuredData.astro`, which renders a page's JSON-LD. Good components take everything they show as props, so they render the same in both locales and in any layout, and keep their behavior in plain TypeScript that changes elements already on the page. This rule covers how a component is written and how its script behaves. It does not cover names (`nomenclature.md`), translated text (`i18n.md`), accessibility (`seo-accessibility.md`) or styles (`styling.md`).

## Rules

### ✅ Do

| Rule                                        | Directive                                                                                                                                                                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Write components in Astro**               | Write every component as `.astro`, with its markup, styles and script in one file. An Astro component ships no framework, which keeps the Lighthouse performance score at 100.                                                       |
| **Type the props**                          | Declare `type Props` and destructure it from `Astro.props`. Astro types `Astro.props` from `Props`, so `astro check` fails a caller that passes the wrong data.                                                                      |
| **Take everything as props**                | Receive data, `language` and the slice of `strings` the component renders as props, and import only components, utils and types. A component that reads a dictionary or `Astro.currentLocale` can't render the same in both locales. |
| **Put behavior in the component script**    | Write browser code in a plain `<script>` inside the component, which Astro bundles as TypeScript and includes once however many times the component renders. The behavior sits next to the markup it changes.                        |
| **Hook scripts with data attributes**       | Find the elements a script uses by a `data-*` attribute named after their role, such as `data-language-link`. Classes belong to the styles, and a data attribute tells the reader that a script depends on the element.              |
| **Read configuration from the environment** | Read analytics settings through `import.meta.env.PUBLIC_*`, as `PostHog.astro` does, and never write a token into the file (ADR 0004). Petri sets the values in Vercel and in a git-ignored `.env`.                                  |

### 🚫 Don't

| Rule                                      | Directive                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No inline scripts**                     | Don't write `is:inline` or `define:vars` on a component's `<script>`; pass values to it through `data-*` attributes. Inline scripts skip TypeScript and bundling and repeat for every instance. `PostHog.astro` is the one exception: its loader stub is kept verbatim from PostHog, and it is the one ESLint exception (`code-quality.md`). |
| **No browser globals in the frontmatter** | Don't read `window`, `document` or `localStorage` in the frontmatter or the template; read them in the `<script>`. The frontmatter runs at build time, where they don't exist.                                                                                                                                                               |
| **No markup built in scripts**            | Don't create or remove elements from a script; render every element in the template and let the script change attributes or text. There is no framework to keep script-built markup in step with the page, and a piece that needs it is a decision for an ADR.                                                                               |
| **No UI framework without an ADR**        | Don't add Preact, React or another framework, or a `client:*` directive. PLOG uses Preact islands for its search, and that needed its own ADR; here a framework is a new pattern that Petri decides first (`architecture.md`).                                                                                                               |

## Reference

### Where each part runs

| Part                | Runs                                    | Holds                           |
| ------------------- | --------------------------------------- | ------------------------------- |
| Frontmatter (`---`) | At build time, once per render          | Props, imports and data shaping |
| Template            | At build time                           | The HTML                        |
| `<style>`           | In the browser, scoped to the component | Its styles (`styling.md`)       |
| `<script>`          | In the browser, once per page load      | Its behavior                    |

The site has no client-side router, so every navigation is a full page load and a script runs once per page. If a router such as `<ClientRouter />` is ever added, it needs an ADR, and scripts then listen on `astro:page-load`.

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
    color: var(--color-muted);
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
