# Waves

The rebuild arrives in waves. Petri reviews each one and may reorder, split or drop what follows, so treat this as a direction, not a schedule. Update the status column as waves land.

Every wave ships as one or more pull requests. When a wave starts, list its planned pull requests under its section, then link each one as it opens.

| Wave | Goal                               | Status      |
| ---- | ---------------------------------- | ----------- |
| 0    | Research and grounding             | Done        |
| 1    | Foundation                         | Done        |
| 2    | Design spec, decisions and content | Done        |
| 3    | Desktop shell, tokens and routing  | Done        |
| 4    | Static portfolio windows           | Done        |
| 5    | Live data and interactive apps     | Done        |
| 6    | Portuguese copy, polish and launch | Done        |
| 7    | Final UI polish                    | Done        |
| 8    | The device                         | In progress |

## 0. Research and grounding

What PLOG gives us, what atlas and the resume hold, how good portfolios are structured, and what Lighthouse 100 costs. Output: `docs/brief.md`, this file and `docs/research/`, merged in [#2](https://github.com/Petri-Hub/portfolio/pull/2).

## 1. Foundation

A deployable, minimal Astro site with PLOG's engineering setup, replacing the Next.js placeholder.

Planned pull requests:

1. **Astro foundation:** the scaffold, tooling, CI, Web Analytics, Speed Insights, bilingual routing and a minimal page. [#3](https://github.com/Petri-Hub/portfolio/pull/3), merged.
2. **PostHog:** the snippet and the `/relay` proxy; custom events wait until there is something to measure. [#4](https://github.com/Petri-Hub/portfolio/pull/4), merged.
3. **Agent docs:** the full `AGENTS.md`, `.claude/rules/`, the first ADRs and the MIT license. [#5](https://github.com/Petri-Hub/portfolio/pull/5), merged.
4. **Head metadata:** Open Graph, JSON-LD, no canonical on 404 pages and the default language read from one place. [#6](https://github.com/Petri-Hub/portfolio/pull/6), merged.
5. **Wave 1 closeout:** mark Wave 1 done in `docs/waves.md`. [#7](https://github.com/Petri-Hub/portfolio/pull/7), merged.

## 2. Design spec, decisions and content

Lock the v4 Bloom desktop design, record the architecture decisions it introduces, and model the typed content and copy before building windows.

Planned pull requests:

1. **Design spec and ADRs:** update `docs/brief.md`, `docs/waves.md` and `AGENTS.md`; write `docs/design.md`; record ADRs 0011 through 0015 (`ClientRouter` and window routes, theme toggle and accent tokens, self-hosted fonts, typed content and feature components, hybrid live data with Vercel ISR and `/api/lab`). [#8](https://github.com/Petri-Hub/portfolio/pull/8), merged.
2. **Typed content and English copy:** add typed data modules for profile, experience, education, stack, projects, agents and trash, plus the Version A English strings in `src/i18n/en-us.ts` (temporarily mirrored in `src/i18n/pt-br.ts` so the bilingual build and type checks stay green until Wave 6 translates Portuguese). [#10](https://github.com/Petri-Hub/portfolio/pull/10), merged.

## 3. Desktop shell, tokens and routing

Build the desktop frame and design system on top of `BaseLayout`, ready to host every window route.

Planned pull requests:

1. **Desktop shell, fonts and routing:** self-hosted fonts (`Geologica`, `Golos Text`, `JetBrains Mono`), Paper/Carbon tokens, `DesktopLayout` with `<ClientRouter />`, `pop` window transitions, OffscreenCanvas Topography wallpaper, top menu bar, icon rails, mobile home grid, `/{locale}/desktop/`, `404` dialog and standalone `500`. [#11](https://github.com/Petri-Hub/portfolio/pull/11), merged.

- Self-hosted fonts (`Geologica`, `Golos Text`, `JetBrains Mono`) and final `tokens.css` (Paper and Carbon palettes, single `--color-accent`, square geometry) and `base.css`.
- `DesktopLayout` with `<ClientRouter />`, the `pop` window transition, persisted Topography contour canvas wallpaper, top menu bar (menus, theme toggle, real PT/EN locale switch, São Paulo clock), left and right desktop icon rails, mobile phone home grid, tooltips and toasts.
- Route skeleton for `/{locale}/desktop/` (bare desktop), `/{locale}/404/` (system dialog inside the desktop shell) and standalone `500.astro`.
- Update `.claude/rules/` to reflect `<ClientRouter />`, the new tokens and feature component folders as they land.

## 4. Static portfolio windows

Port the static windows one focused pull request at a time, using plain Astro components and small TypeScript scripts. Every pull request from here on carries screenshots taken in the T3 preview.

Planned pull requests:

1. **README and Resume:** centered hero with time-of-day greeting, TL;DR, traits, main technologies, bio, jump grid, and the printable single-page Resume view with Print / Save as PDF. Adds the brand marks and the shared band and cell layout pieces. [#12](https://github.com/Petri-Hub/portfolio/pull/12), merged.
2. **Experience and Stack:** interactive Work/Study timeline with master-detail view (Globals, Allinsys, Education) and the clickable Stack grid showing where each tool was used. [#14](https://github.com/Petri-Hub/portfolio/pull/14), merged.
3. **Contact, About and Trash:** mail composer (`mailto:` + copy address + toast) with links, About this computer specs window, and the grouped Trash inspector with Empty Trash easter egg. [#15](https://github.com/Petri-Hub/portfolio/pull/15), merged.

## 5. Live data and interactive apps

Connect the live public sources and build the interactive apps cleanly, with graceful fallbacks when an upstream service is down.

- **Live data layer:** `src/services/` clients for Gatus (`lab-health.petri.zip`), Wakapi (`lab-wakapi.petri.zip`), GitHub (contributions, public repos, sanitized server-side READMEs, portfolio and bot commits) and PLOG RSS; `/api/lab` edge-cached endpoint (`s-maxage=30`, `stale-while-revalidate=60`) feeding the top bar Lab indicator. The live pages stay static and are rebuilt three times a day by a Deploy Hook (ADR 0016), not rendered through ISR.
- **Activity Monitor:** Homelab (50-bar uptime checks, latency, service groups), Coding (range switch, flow chart, trends, heatmap, rankings), Commits (contribution heatmap, streaks, portfolio changelog, GitHub achievements) and AI agents (Pepper and Lemon profiles, dither blobs, recent commits).
- **Projects and Blog:** Finder-style 3-column Projects browser (Featured 2x3 folders with emoji tints + All public repos + sanitized Markdown READMEs) and the PLOG Blog reader.
- **Scheduled rebuild:** a GitHub Actions cron calls a Vercel Deploy Hook at about 07:00, 11:30 and 18:00 in São Paulo (ADR 0016).
- **Command Palette and Terminal:** keyboard-driven search (`Ctrl+K` or `/`) across windows, data and actions, plus the interactive toy shell.

Planned pull requests:

1. **Lab status:** `src/services/` with the Gatus client, the `/api/lab` endpoint, the live Lab indicator in the menu bar and ADR 0016. [#16](https://github.com/Petri-Hub/portfolio/pull/16), merged.
2. **Activity Monitor and Homelab tab:** the Activity window with grouped services, 50-check history, uptime and latency, plus the scheduled rebuild workflow. [#17](https://github.com/Petri-Hub/portfolio/pull/17), merged.
3. **Coding tab:** Wakapi client, range switch, flow chart, trends, heatmap, languages and public projects. [#18](https://github.com/Petri-Hub/portfolio/pull/18), merged.
4. **Commits tab:** GitHub contribution calendar, active days, longest streak, busiest day and the latest changes to this site. [#19](https://github.com/Petri-Hub/portfolio/pull/19), merged.
5. **Projects:** the Finder-style browser with featured folders, every public repository and each README rendered in the site's own styling, with GitHub alerts and Mermaid diagrams (ADR 0017). [#21](https://github.com/Petri-Hub/portfolio/pull/21), merged.
6. **Blog:** the PLOG reader with both RSS feeds, language switch, topics and a "no posts yet" screen until PLOG publishes. [#20](https://github.com/Petri-Hub/portfolio/pull/20), merged.
7. **AI agents:** the fourth Activity tab, with Pepper's and Lemon's tracked coding time from their own Wakapi accounts, a 30-day daily chart, last-active state and their latest public commits from GitHub. [#22](https://github.com/Petri-Hub/portfolio/pull/22), merged.
8. **Command Palette and Terminal:** the `Ctrl+K` search and the interactive toy shell, in one pull request (ADR 0018). [#23](https://github.com/Petri-Hub/portfolio/pull/23), merged.

## 6. Portuguese copy, polish and launch

- **Portuguese translation:** translate all interface strings and content into `pt-br`, keeping parity with `en-us`.
- **Hero drift dither:** the Bayer dot art behind the top-right corner of window headers, and the breathing dot blobs behind Pepper and Lemon, as `docs/design.md` describes.
- **Quality and accessibility:** Lighthouse 100 across audited routes in both locales with analytics on, keyboard navigation, screen reader check, contrast in Paper and Carbon, and reduced motion.
- **Link preview image:** Wave 1 shipped text-only link cards ([#6](https://github.com/Petri-Hub/portfolio/pull/6)). Add `og:image` (1200x630 PNG, per language if the text differs), `og:image:alt`, `og:image:width` and `og:image:height`, switch `twitter:card` to `summary_large_image`, and add `theme-color`. Verify cards on [opengraph.xyz](https://www.opengraph.xyz), [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/), Discord and WhatsApp.
- **Product analytics:** typed PostHog events for key interactions (resume print, email copy, command palette, terminal commands, outbound links) and `$pageview` tracking across `<ClientRouter />` navigations.
- **Launch:** production deploy, DNS check, PostHog and Vercel dashboards confirmed, README rewritten, profile links (GitHub, LinkedIn) checked.

Planned pull requests:

1. **Portuguese copy:** the full `pt-br` dictionary, with phrases that used to be glued together in code (relative times, uptime, where a tool is used) moved into whole-phrase templates so both languages read naturally. [#24](https://github.com/Petri-Hub/portfolio/pull/24), merged.
2. **Hero dither:** the Bayer drift texture behind the top-right corner of window heroes, and breathing blobs on each AI agent card (ADR 0019). [#25](https://github.com/Petri-Hub/portfolio/pull/25), merged.
3. **Quality, accessibility and link preview image:** contrast fixes across Paper and Carbon, WAI-ARIA tabs and heading hierarchy in Activity, keyboard navigation and deep-link fixes in Command Palette, MenuBar and DesktopWindow, skip link, Mermaid theme reactivity, and localized 1200x630 Open Graph preview images with `theme-color`. [#26](https://github.com/Petri-Hub/portfolio/pull/26), merged. (Product analytics and launch checklist dropped at Petri's request.)

## 7. Final UI polish

Refine the finished desktop from Petri's feedback, one round at a time.

Planned pull requests:

1. **First round:** the one-page resume, click and typing sounds, a simpler menu bar with a flag as the language switch, the empty desktop mark and theme fixes across page changes. [#28](https://github.com/Petri-Hub/portfolio/pull/28), merged.
2. **Second round:** make the phone home screen respond to taps, keep the homelab status and clock from flickering across page changes, and cache upstream service requests in process during development and builds. [#29](https://github.com/Petri-Hub/portfolio/pull/29), merged.

## 8. The device

Redesign the portfolio from the Bloom desktop shell into a documentation site inside the glass screen of a small hardware device sitting on a desk (`docs/design.md`, ADRs 0020 to 0023).

- **Device shell and Field Manual theme:** replace `DesktopLayout` with `DocsLayout` and `src/styles/docs.css`, warm light and dark Field Manual tokens with a burnt orange accent, square corners everywhere, and Astro-hosted Departure Mono and IBM Plex Sans. Remove Bayer dither, the topography Web Worker wallpaper and the temporary design Settings panel.
- **Hardware and motion in `src/device/`:** persistent desk dot-reveal canvas and device exterior with 13 pullable cables (Verlet rope physics and synthesized plug audio), corner guards, ports, stickers, rotary scroll knob, speaker grille, dotted page-turn covers, custom `swapPage` transitions, and a first-visit crow landing loader.
- **Reorganized pages and live data:** top-level Homelab (with interactive machine map and 30-day/24-hour Gatus history), AI agents (with PR counts and weekly charts), Apps (with `/desktop` redirect), unified `/projects/[repo]/` pages (with `/projects/all/[repo]` redirect), live GitHub open source contributions, localized resume PDF downloads, mobile top bar / slide-out drawer / bottom dock, floating Back and Top keys, and Snake in the terminal.

Planned pull requests:

1. **The device:** the redesigned shell, pages, `src/device/` modules, Field Manual tokens and fonts, and updated project documentation. [#30](https://github.com/Petri-Hub/portfolio/pull/30), merged.
2. **Page changes in Firefox:** keep the styles in the `<head>`, put the styles of each page inside it, fold READMEs from the start and report the sources that fail during a build. [#31](https://github.com/Petri-Hub/portfolio/pull/31), merged.
3. **Language switch:** change language like any other page, so the device around the screen stays in place. [#32](https://github.com/Petri-Hub/portfolio/pull/32), open.
