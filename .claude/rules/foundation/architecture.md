# Architecture

## Purpose

> The portfolio is a small static Astro site. Pages pick a locale and render a layout, layouts read their own text from typed dictionaries and arrange components, browser-only hardware interactions live in `src/device/` (ADR 0021), and everything renders to static HTML at build time. Live data comes from `src/services/` clients called at build time, plus one on-demand endpoint, `src/pages/api/lab.ts` (ADR 0016). There are no content collections and no UI framework. This rule decides where each file goes and what each kind of file may import, so the repository stays small enough for one person to read in full and every agent puts new code where a human would. It covers folder placement, the direction of dependencies and when a change needs discussion before it is made. It does not cover naming (`nomenclature.md`), code style (`code-quality.md`) or how to write a specific kind of file.

## Rules

### ✅ Do

| Rule                                          | Directive                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Put each file where its kind lives**        | Place every file in the folder the Reference map assigns to its kind. Because each folder holds one file kind, a misplaced file makes the next reader search instead of knowing.                                                                                                                                                                                                                                                                                                                      |
| **Mirror every route in both locales**        | Create each page under both `src/pages/pt-br/` and `src/pages/en-us/` with the same file path (ADR 0002). The language switch and the `hreflang` links point a page at the same path in the other locale, so a missing twin is a broken link.                                                                                                                                                                                                                                                         |
| **Keep utils, data and types as leaves**      | Let `src/utils/` and `src/types/` import only each other, let `src/data/` import only `src/types/` and `src/data/`, and let `src/i18n/` import only `src/types/` (plus sibling dictionaries in `src/i18n/`). Keep browser-only DOM, canvas and audio code out of `src/utils/` and in `src/device/` instead (ADR 0021). Because `astro.config.ts` loads `sitemap.utils.ts` and `locale.utils.ts` before Astro renders anything, a util that imports a layout or an `astro:*` module breaks the config. |
| **Import across folders through the alias**   | Import from another folder with `@/`, as in `@/utils/locale.utils`, and from the same folder with `./`, never climbing with `../` (ADR 0008). The one exception is `astro.config.ts`, which sits outside `src/` and imports `./src/utils/sitemap.utils` relatively. An alias path reads the same at any depth.                                                                                                                                                                                        |
| **Pass data down as props**                   | Let a page or layout hand data to the component below it as props. A component that fetches its own data or reads its own locale can't be reused in the other language or in another layout.                                                                                                                                                                                                                                                                                                          |
| **Propose new patterns before building them** | Ask Petri before adding a folder, a file kind, a dependency or a new data shape, then record the outcome as the next ADR in `docs/decisions/`. Every folder here encodes a convention, and an unannounced one splits the codebase into two ways of doing the same thing.                                                                                                                                                                                                                              |

### 🚫 Don't

| Rule                                  | Directive                                                                                                                                                                                                                                                                        |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No non-route files in pages**       | Don't put components, helpers or data files in `src/pages/`; put them in `src/components/`, `src/utils/` or `src/types/`. Astro turns every supported file in `src/pages/` into a route.                                                                                         |
| **No imports from pages**             | Don't import anything from `src/pages/`; move shared code to a layout, component, util or type. Pages are entry points, and importing one couples two routes.                                                                                                                    |
| **No new data source without an ADR** | Don't add a content collection, a CMS or a new upstream API on your own. Static typed records live in `src/data/` (ADR 0014) and upstream clients live in `src/services/` (ADRs 0016 and 0023); any new data source or shape needs Petri's agreement and an ADR before the code. |
| **No UI framework without an ADR**    | Don't add Preact, React or any other framework, or a `client:*` directive. The site ships no framework today; PLOG added Preact islands for its search, and that choice needed its own ADR. Propose it to Petri first.                                                           |

## Reference

### Folder map

| Folder                | Holds                                                                                                                                                                    | File kind                   | May import                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- | --------------------------------------------------------------------------- |
| `src/pages/<locale>/` | Routes, one set per locale with identical paths: `index.astro`, `experience.astro`, `projects/[repo].astro`, `apps.astro`, `404.astro` and sibling routes                | `.astro` pages              | layouts (plus services and data for `getStaticPaths`, ADR 0017)             |
| `src/pages/api/`      | On-demand JSON endpoints, `export const prerender = false`: `lab.ts`                                                                                                     | `.ts` endpoints             | services, utils, types                                                      |
| `src/pages/` (root)   | Locale-independent routes only: `404.astro`, `500.astro`. Redirects (`/`, `/desktop`, `/projects/all/[repo]`) live in `astro.config.ts`                                  | `.astro` pages              | layouts                                                                     |
| `src/layouts/`        | Page shells: `BaseLayout` owns the document, `DocsLayout` renders the device shell, and route layouts wrap `DocsLayout` (except `500`, which wraps `BaseLayout`)         | `*Layout.astro`             | components, data, device (`<script>`), i18n, services, styles, utils, types |
| `src/components/`     | Feature-grouped UI pieces (`home/`, `desktop/`, `projects/`, `resume/`, `terminal/`, `shared/`) plus head/analytics components (`PostHog.astro`, `StructuredData.astro`) | `PascalCase.astro`          | components, data, device (`<script>`), styles (`prose.css`), utils, types   |
| `src/device/`         | Browser-only hardware behavior: canvas drawing, cable physics, synthesized plug audio, dot-matrix updates, scroll and page swaps (ADR 0021)                              | `<name>.ts`                 | device, data, utils, types, `astro:transitions/client`                      |
| `src/services/`       | Upstream HTTP clients that validate responses and return typed data (ADRs 0016 and 0023)                                                                                 | `<domain>.service.ts`       | utils, types                                                                |
| `src/data/`           | Static, typed, language-independent portfolio records (ADR 0014)                                                                                                         | `<domain>.data.ts`          | data, types                                                                 |
| `src/i18n/`           | Interface text, one dictionary per locale, and `getStrings` to look one up                                                                                               | `<locale>.ts`, `strings.ts` | types, sibling i18n                                                         |
| `src/types/`          | Types shared by more than one file                                                                                                                                       | `<domain>.types.ts`         | types                                                                       |
| `src/utils/`          | Small pure helpers (plus build-time Markdown rendering in `readme.utils.ts`, ADR 0017)                                                                                   | `<domain>.utils.ts`         | utils, types                                                                |
| `src/styles/`         | Global and shared stylesheets: `tokens.css`, `base.css`, `docs.css` and `prose.css`                                                                                      | `<name>.css`                | none                                                                        |
| `public/`             | Files served as they are: `robots.txt`, `favicon.svg`, localized `og-*.png` images and `resume/` PDFs                                                                    | any                         | none                                                                        |
| `infra/`              | Terraform that points petri.zip at Vercel through Cloudflare DNS; not part of the site                                                                                   | `.tf`                       | none                                                                        |
| `docs/`               | The brief, the waves plan, design spec, research notes and ADRs in `docs/decisions/`                                                                                     | `.md`                       | none                                                                        |

Files at the repository root configure tools and hosting: `astro.config.ts`, `eslint.config.js`, `tsconfig.json`, `.prettierrc`, `.editorconfig`, `lighthouserc.json` and `vercel.json`. They are not source, and a change to one is a change to the quality gate or the deployment (ADR 0005, ADR 0006).

`src/components/` groups components by feature (`home/`, `desktop/`, `projects/`, `resume/`, `terminal/`, `shared/`), per ADRs 0014 and 0020. `desktop/` holds the shared `CommandPalette.astro` and `ToastRegion.astro` overlays. Keep root-level head/infra pieces (`PostHog.astro`, `StructuredData.astro`) at the top of `src/components/`.

### Dependency direction

```text
pages ──► layouts ──► components ──► device (<script> only) ──► data, utils, types
             │            │
             │            └──► styles (prose.css in ProjectReadme only)
             ├──► device (<script> only)
             ├──► services ──► utils, types
             ├──► data ──► types
             ├──► i18n ──► types
             └──► styles (tokens.css and base.css in BaseLayout; docs.css in DocsLayout)

utils, types ◄── imported by every layer above
```

## Patterns

### ✅ Correct

```astro
---
import HomeLayout from '@/layouts/HomeLayout.astro'
---

<HomeLayout />
```

```ts
import type { Language } from '@/types/language.types'
import { enUs } from './en-us'
import { ptBr } from './pt-br'
```

### 🚫 Wrong

```astro
---
import HomeLayout from '../../layouts/HomeLayout.astro'
import { getCollection } from 'astro:content'

const projects = await getCollection('projects')
---

<HomeLayout projects={projects} />
```

> The `../../` climbs out of the folder instead of using the alias, and the page opens a content collection that no ADR has approved, so the first data shape of the site would be decided inside a route file.
