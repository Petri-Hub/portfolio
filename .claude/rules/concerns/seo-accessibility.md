---
paths:
  - 'src/pages/**'
  - 'src/layouts/**'
  - 'src/components/**'
---

# SEO and Accessibility

## Purpose

> The portfolio aims at 100 in every Lighthouse category, performance included, because a site that people can't find, can't read or wait on has failed at its one job (ADR 0005). CI enforces it: `lighthouserc.json` requires a score of 1 in performance, accessibility, best practices and SEO across the audited routes in both locales (including sections, apps, the featured `lab` project page and both 404 pages), and a pull request that misses it isn't ready for review. The site is static HTML, so most of the score is decided by the markup that pages, layouts and components produce: the document title, canonical and alternate links, one main heading with an ordered outline beneath it, landmarks, accessible names, and a head that carries nothing it doesn't need. This rule covers that markup and the weight of what loads. It does not cover how `lang` and the alternates are chosen (`i18n.md`) or colors and contrast (`styling.md`).

## Rules

### ✅ Do

| Rule                                     | Directive                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Title every page**                     | Pass `BaseLayout` a `title` from the dictionary, which it renders in `<title>` as the page title, a pipe and the site name. The title is what search results and browser tabs show, and a missing one fails the SEO audit.                                                                                                                                                                                            |
| **Describe every page**                  | Pass `BaseLayout` (through `DocsLayout` or directly) a `description`, such as `strings.readme.description` or `strings.errors[status].description`; it renders `<meta name="description">`. Search results show it under the title, and a missing one fails the SEO audit.                                                                                                                                            |
| **Declare one canonical per page**       | Let `BaseLayout` render `<link rel="canonical">` and `og:url` from `alternates[language]`, built as an absolute URL with `new URL(path, Astro.site).href`. The portfolio adds this link, which PLOG lacks, so a page reached through a redirect or a query string still names one address. Error pages (`404` and `500`) pass no `alternates`, so they get no canonical and no `hreflang`.                            |
| **Link every alternate**                 | Let `BaseLayout` render one `hreflang` link per language, using the tag from `getLanguageDetails`, plus `hreflang="x-default"` pointing at `alternates[defaultLanguage]`. `toSitemapItem` adds the same `x-default` to the sitemap, so the head and the sitemap agree.                                                                                                                                                |
| **Describe the page for link previews**  | Leave the Open Graph and Twitter tags to `BaseLayout`: it renders `og:title`, `og:description`, `og:site_name`, `og:locale` from `toOpenGraphLocale`, localized `og:image` (`/og-{language}.png` at 1200x630 with `og:image:alt`) and `twitter:card="summary_large_image"` from the same `title` and `description` it gets. LinkedIn, Slack and messengers read these, not `<title>`.                                 |
| **Put structured data in the head slot** | Build the JSON-LD object in the layout's frontmatter and render it with `<StructuredData slot="head" data={structuredData} />`, as `HomeLayout` does with the `Person` and `WebSite` graph. `BaseLayout` renders the `head` slot inside `<head>`, and the component writes the `application/ld+json` script, which Astro leaves untouched because it has a `type`. Keep the data to public facts already on the page. |
| **Give each page one h1**                | Render the page's main heading as its only `<h1>`: `strings.site.name` in `HomeLayout` and `strings.errors[status].heading` in `ErrorLayout`. Search engines and screen readers read the `<h1>` as what the page is about, and a second one splits that signal.                                                                                                                                                       |
| **Descend one heading level at a time**  | Give sections an `<h2>` and the items inside them an `<h3>`, as `HomeLayout` and `ExperienceLayout` do. Screen reader users jump between headings by level, and a skipped level hides where a section begins.                                                                                                                                                                                                         |
| **Keep content inside the landmarks**    | Put page content in `DocsLayout`'s slot, which it renders inside `<main id="main-content">` after `<header class="topbar">`, or inside `<main>` on standalone `BaseLayout` error pages. Assistive technology offers landmarks as shortcuts, and content outside `<main>` is skipped by them.                                                                                                                          |
| **Name every control**                   | Give links, buttons and navigation without descriptive visible text an accessible name from the dictionary. Without one, a screen reader announces only the element's role, or a bare URL.                                                                                                                                                                                                                            |
| **Mark text in the other language**      | Put `lang` on a link or phrase whose text is not in the page's language, as `LanguageSwitch.astro` does with `lang` and `hreflang`, and as commit messages and READMEs do with `lang="en"`. A screen reader switches voice by `lang`, and reads English with a Portuguese voice without it.                                                                                                                           |
| **Use the element that matches the job** | Use `<a href>` to navigate, `<button>` to act and `<ul>` for lists, as `HomeLayout` does for its links. Native elements bring keyboard support and semantics that a styled `<div>` has to fake.                                                                                                                                                                                                                       |
| **Describe every image**                 | Give every image alternative text that says what it shows, in the page's language, and an empty `alt` only when the image is decoration. Screen readers read the `alt` in place of the image, and search engines index it.                                                                                                                                                                                            |
| **Make targets big enough to tap**       | Give every standalone link and button a target of at least 24 by 24 pixels. Lighthouse's `target-size` audit fails smaller targets, and they are hard to hit on a touchscreen.                                                                                                                                                                                                                                        |
| **Weigh every addition**                 | Run Lighthouse (`pnpm build`, then `pnpm dlx @lhci/cli@0.16.1 autorun`) before adding a font, an image, a script or a third-party embed. Performance has to stay at 100. The site loads three scripts today, Vercel Web Analytics, Speed Insights and PostHog.                                                                                                                                                        |

### 🚫 Don't

| Rule                                 | Directive                                                                                                                                                                                                                                                          |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **No labels that hide visible text** | Don't give a link or button an `aria-label` that replaces its visible text; put the longer name in `title` or make the visible text longer. Voice control users say the text they see, and an accessible name that doesn't contain it can't be activated that way. |
| **No render-blocking additions**     | Don't add a script or stylesheet to `<head>` that blocks rendering, or a third-party request, without Petri's agreement. PostHog goes through the first-party `/relay` proxy (ADR 0004), and Speed Insights renders only in Vercel builds.                         |
| **No second landmark of a kind**     | Don't write `<main>` or a second `<header>` at page level inside `DocsLayout`'s slot. `DocsLayout` already provides them, and nested landmarks confuse screen readers.                                                                                             |

## Patterns

### ✅ Correct

```astro
<BaseLayout title={strings.errors[status].title} description={strings.errors[status].description}>
  <h1>{strings.errors[status].heading}</h1>
  <p>{strings.errors[status].description}</p>
  <a href={getRelativeLocaleUrl(language)}>{strings.errors[status].back}</a>
</BaseLayout>
```

```astro
<link rel="canonical" href={new URL(alternates[language], Astro.site).href} />

{languages.map((alternate) => (
  <link
    rel="alternate"
    hreflang={getLanguageDetails(alternate).tag}
    href={new URL(alternates[alternate], Astro.site).href}
  />
))}

<link
  rel="alternate"
  hreflang="x-default"
  href={new URL(alternates[defaultLanguage], Astro.site).href}
/>
```

### 🚫 Wrong

```astro
<BaseLayout title="Portfolio" description="" alternates={alternates}>
  <main>
    <div class="heading">{strings.site.name}</div>
    <h4>{strings.home.contactLabel}</h4>
    <a href={alternates[otherLanguage]} aria-label="English">
      EN
    </a>
  </main>
</BaseLayout>
```

> The title is the same on every page and the description is empty, so search results can't tell the pages apart. The real heading is a `<div>`, so the page has no `<h1>`, and the jump to `<h4>` hides where the section starts. The extra `<main>` nests one landmark inside another, the literal text skips the dictionaries, and the `aria-label` replaces the visible "EN", so saying "click EN" does nothing.
