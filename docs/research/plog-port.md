# What to take from PLOG

- **Researched:** 2026-12-01, against `Petri-Hub/plog` at commit `9a0f582` (branch `production`).
- **Scope:** tooling, CI, hosting, analytics, agent docs and structure. Check PLOG again before porting, since it keeps moving.

## Copy as-is, or with renames

**Tooling**

- `.prettierrc`: `semi: false`, `singleQuote: true`, `printWidth: 100`, `prettier-plugin-astro` pinned exactly (PLOG ADR 0009).
- `.prettierignore`, `.gitignore` (includes `.vercel`, `.astro`, `.lighthouseci/`, `.env`), `.vscode/extensions.json` and `launch.json`.
- `tsconfig.json`: extends `astro/tsconfigs/strict`, alias `@/*` to `./src/*` (ADR 0011). Preact JSX options only if Preact is kept.
- TypeScript stays on 6.x while `@astrojs/check` 0.9 does not support 7 (ADR 0010).
- Husky v9 through the `prepare` script. The only hook is `pre-commit`, which runs `prettier --write --ignore-unknown` on staged files and re-adds them.
- Scripts: `dev`, `build` (`astro check && astro build`), `preview`, `astro`, `format`, `prepare`.
- `pnpm-workspace.yaml` for pnpm 12 settings (`minimumReleaseAgeExclude`, `overrides`), not for workspaces.

**CI and GitHub**

- `.github/CODEOWNERS` (`* @Petri-Hub`).
- `workflows/assignee.yml`: assigns each pull request to its author (ADR 0019).
- `workflows/quality.yml`: pnpm install, `prettier --check .`, `pnpm build`, a stub for `dist/_vercel/insights/script.js` (only Vercel serves it, and the 404 would cost best practices), then `@lhci/cli@0.16.1 autorun` with reports uploaded as an artifact.
- `lighthouserc.json`: accessibility, best practices and SEO fail below 100; performance only warns. **For the portfolio, make performance fail below 100 too.**
- Branch ruleset on the deploy branch: changes merge only through a pull request with the quality check passing (configured in GitHub, not in the repository).

**Vercel and analytics**

- Adapter: `vercel({ webAnalytics: { enabled: true } })`, static output, no `@vercel/analytics` package needed.
- Speed Insights: `import SpeedInsights from '@vercel/speed-insights/astro'`, rendered in `<head>` only when `process.env.VERCEL === '1'` (ADR 0025). Also enable it in the Vercel dashboard.
- PostHog (ADR 0026):
  - Inline snippet in an Astro component, `is:inline` with `define:vars`, guarded by `window.__posthog_initialized` so the client router does not initialize it twice.
  - Options: `api_host` from env, `ui_host: 'https://us.posthog.com'`, `capture_pageview: 'history_change'`, `logs.serviceName` (rename from `plog-web`), exception capture on.
  - Env var names: `PUBLIC_POSTHOG_PROJECT_TOKEN`, `PUBLIC_POSTHOG_HOST`. Production uses `/relay`; local dev talks to `https://us.i.posthog.com`.
  - `vercel.json` rewrites `/relay/static/*` and `/relay/array/*` to `us-assets.i.posthog.com`, and `/relay/*` to `us.i.posthog.com`, most specific first.
  - Typed events in `src/analytics/analytics.client.ts` with `captureEvent`, plus `src/posthog.d.ts` (ADR 0024).
  - US region, chosen for LGPD reasons in PLOG. No consent banner.

**Astro setup**

- `astro.config.ts` skeleton: `site`, sitemap (with an `x-default` serializer if bilingual), i18n with `prefixDefaultLocale`, the `/` redirect, the fonts API, the Vercel adapter.
- `src/i18n` typed dictionaries and the mirrored locale pages, if the portfolio is bilingual.
- `src/styles/` trio (`tokens.css`, `base.css`, `prose.css`): role-named tokens with `light-dark()`, cascade layers, no Tailwind (ADR 0017).
- `BaseLayout` head patterns: theme script before first paint and on `astro:after-swap`, `ClientRouter`, `hreflang`, selective font preload, reduced-motion and view-transition CSS.
- `404` and `500` pages with an error layout.

**Agent docs**

- `AGENTS.md` shape: intro, core principles, how rules load, a "Read when you are…" table, development commands, Astro docs links.
- `.claude/rules/` template: optional `paths:` frontmatter, a Purpose blockquote, Do and Don't tables with a reason for each rule, then correct and wrong patterns.
- Foundation rules to adapt: `architecture.md`, `nomenclature.md`, `code-quality.md`. Concern rules: `i18n.md`, `styling.md`, `seo-accessibility.md`. Component rules for Astro components, layouts, Preact islands and pages.
- ADRs in `docs/decisions/NNNN-kebab-title.md`: Status, Date, Context, Decision, Consequences. Code and rules cite them by number.

## Do not copy

- The posts collection, `post.service.ts`, post and tag pages, per-post `.md`, `llms.txt` of posts, per-locale RSS.
- PLOG's visual identity: `docs/design.md`, the desk, sheet, papers, rough filter, sounds, its fonts and color tokens, ADRs 0018, 0021, 0022 and 0027.
- Giscus (comments), the Markdown code pipeline in `src/markdown/`, the search island and `react-hotkeys-hook`, unless the portfolio needs them.
- Anything hardcoded to the blog: site URL, `PLOG |` title prefix, robots `Sitemap:` line, Lighthouse URL list, README text, Wakapi badge.

## Gaps in PLOG to fix here first

PLOG lacks these; the portfolio should have them from the start.

- Canonical link, Open Graph and Twitter meta, an OG image, JSON-LD (`Person`, `WebSite`).
- `description`, `license`, `repository`, `homepage` and `packageManager` in `package.json`; a LICENSE file; `.nvmrc`.
- Possibly `.editorconfig`, ESLint, `dependabot.yml` and a Content Security Policy (relevant because the PostHog snippet is inline). See the open questions in `docs/brief.md`.
- A lowercase component file name (`posthog.astro`) breaks PLOG's own PascalCase rule; use `PostHog.astro` here.
