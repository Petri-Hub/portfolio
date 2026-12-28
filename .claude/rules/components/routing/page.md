---
paths:
  - 'src/pages/**'
---

# Page

## Purpose

> Pages are the entry points of the site, because Astro turns every file in `src/pages/` into a route. A page here does one thing: it renders a layout. The locale comes from the folder the file sits in, the text and structure come from the layout, and dynamic routes like `projects/[repo].astro` only build their `getStaticPaths` list (ADR 0017), so the two locale twins of a page are identical files. This rule covers locale pages and the root fallback pages. It does not cover the layouts a page renders (`layout.md`), how text is translated (`i18n.md`) or adding new data sources (`architecture.md`).

## Rules

### ✅ Do

| Rule                                     | Directive                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Write both twins in one change**       | Create the page under `src/pages/pt-br/` and `src/pages/en-us/` together, with the same file name and the same content (ADR 0002). The language switch links each page to its twin, and a copy that exists in one locale only is a broken link.                                                                  |
| **Render one layout**                    | Import one layout with `@/layouts/` and render it, as the index and 404 pages do. The layout owns the markup and the text, so the page stays a few lines.                                                                                                                                                        |
| **Let the folder pick the locale**       | Put the page in `pt-br/` or `en-us/` and let Astro set `Astro.currentLocale` for the layout. A page never names its locale in code.                                                                                                                                                                              |
| **Keep root pages locale-free**          | Put only `404.astro` and `500.astro` at the root of `src/pages/`, rendering `ErrorLayout`. Astro gives unprefixed routes the default locale, so they render in Portuguese without naming it. Redirects (`/`, `/{locale}/desktop`, `/{locale}/projects/all/[repo]`) live in `astro.config.ts`, not as page files. |
| **Extend `ErrorLayout` for a new error** | Add a new error page by adding the status to `Strings['errors']`, to both dictionaries and to `ErrorLayout`'s `status` type, then render `<ErrorLayout status={...} />` from each page twin and the root page. A page can't carry its own error text.                                                            |

### 🚫 Don't

| Rule                           | Directive                                                                                                                                                                                                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **No markup or text in pages** | Don't write sections, headings or text in a page; add them to its layout. Markup in a page has to be copied into its twin and translated by hand.                                                                                                                              |
| **No data fetching in pages**  | Don't fetch page content or open a content collection in a page; layouts read from `src/services/`. The two approved exceptions are `getStaticPaths` in dynamic routes such as `projects/[repo].astro` (ADR 0017) and on-demand JSON endpoints in `src/pages/api/` (ADR 0016). |
| **No locale literals**         | Don't pass `'pt-br'` or `'en-us'` into a layout from a page. The layout reads its locale from Astro, and a literal in one twin that the other lacks makes the pair differ.                                                                                                     |

## Patterns

### ✅ Correct

```astro
---
import HomeLayout from '@/layouts/HomeLayout.astro'
---

<HomeLayout />
```

```astro
---
import ErrorLayout from '@/layouts/ErrorLayout.astro'
---

<ErrorLayout status={404} />
```

### 🚫 Wrong

```astro
---
import { getRelativeLocaleUrl } from 'astro:i18n'
import BaseLayout from '@/layouts/BaseLayout.astro'

const alternates = {
  'pt-br': getRelativeLocaleUrl('pt-br'),
  'en-us': getRelativeLocaleUrl('en-us'),
}
---

<BaseLayout title="Início" description="Engenheiro de software" alternates={alternates}>
  <h1>Fernando Petri</h1>
</BaseLayout>
```

> The page does a layout's work: it builds the alternates and writes Portuguese text and a heading itself, so `en-us/index.astro` needs its own copy that someone has to translate and keep in step. The title and description skip the dictionaries, and the page bypasses `HomeLayout`, so the home page now has two structures.
