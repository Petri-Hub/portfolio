# 0014. Typed content modules and feature-grouped components

- **Status:** Accepted, amended by [0020](0020-documentation-site-on-a-device.md) and [0021](0021-device-behavior-modules.md)
- **Date:** 2026-12-09

## Context

Wave 1 kept `src/components/` flat with two files (`PostHog.astro` and `StructuredData.astro`) and stored all visible text in `src/i18n/` dictionaries (`Strings`). Porting the v4 desktop adds roughly a dozen windows (README, Resume, Experience, Projects, Stack, Contact, Activity Monitor, Blog, Terminal, Trash, About, Command Palette) plus structured portfolio records (jobs, education, stack groups, featured projects, AI agents, trash entries, brand marks).

Putting all components in one flat folder would make `src/components/` hard to scan, and cramming structured domain data (stacks, dates, repo IDs, SVG icon paths) into `Strings` would mix language-independent structure with translatable prose.

## Decision

- Add `src/data/` for static, typed, language-independent structured data (such as `profile.data.ts`, `experience.data.ts`, `projects.data.ts`, `stack.data.ts`, `agents.data.ts`, `trash.data.ts` and `marks.data.ts`). Data files may import only from `src/types/` and `src/data/`.
- Keep all visitor-facing text (UI labels, prose, job descriptions, project summaries, trash notes) in `src/i18n/en-us.ts` and `src/i18n/pt-br.ts` typed by `Strings` in `src/types/i18n.types.ts` (ADR 0007), keyed by the IDs declared in `src/data/`.
- During the initial v4 port (Waves 2 to 5), `src/i18n/en-us.ts` receives the approved English Version A copy and `src/i18n/pt-br.ts` temporarily mirrors it so both locales compile, pass type checks and keep CI green until Wave 6 translates Portuguese in full.
- Group UI components into feature folders under `src/components/` (`desktop/`, `readme/`, `resume/`, `experience/`, `projects/`, `activity/`, `blog/`, `shared/`), keeping root-level head/infra pieces (`PostHog.astro`, `StructuredData.astro`) or moving shared primitives into `shared/`.
- Continue using plain Astro components with small TypeScript `<script>` blocks and no UI framework.

## Consequences

- Structured facts (dates, URLs, stack keys, SVG paths) live once in `src/data/`, while every translatable word stays enforced across both locales by `Strings`.
- Each window's components stay small and discoverable without turning `src/components/` into a flat list of 30+ files.
- `.claude/rules/foundation/architecture.md` and `nomenclature.md` will document `src/data/` (`<domain>.data.ts`) and feature component folders when they are introduced.
