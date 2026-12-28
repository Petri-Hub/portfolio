# Design

This is the reference for how petri.zip looks, sounds and behaves. It records the concept, the standards, the layout, the visual tokens, the motion and sound rules, every page on the site, and what was left out on purpose. When this document and an earlier decision disagree, this document and the code win.

## 1. The concept

**petri.zip is a person introducing himself, presented as a documentation site inside the glass screen of a small hardware device sitting on a desk.** The copy speaks in first person with plain words, no slogans and no clever titles, keeping the concrete facts intact.

- **Hardware outside, calm reading inside.** On desktop screens, the device sits on a desk with a live dotted readout, physical keys, a speaker grille, a rotary scroll knob, a side crown, ports, cables and pixel stickers. Behind the glass, the reading column stays quiet, narrow and free of background decoration or dither.
- **Square geometry and thin lines.** Corners stay square everywhere, divided by quiet hairlines with few cards and a single burnt orange accent.
- **Real data over props.** Homelab status and history (Gatus), coding time (Wakapi), GitHub contributions, public repositories, rendered READMEs, open source pull requests and issues, AI agent work and PLOG posts come from live public sources. Nothing is faked.

**Mood:** everyday, technical, honest, calm to read, close to computer hardware.
**Not:** corporate agency site, product marketing page, cluttered multi-window OS emulator.

## 2. Standards

1. **One route per page, both locales.** Every page has mirrored routes under `/pt-br/` and `/en-us/` (ADR 0002, ADR 0020) and navigates through plain `<a>` links so direct URLs, history and search indexing work without JavaScript.
2. **Colors live as role tokens.** Every color comes from `src/styles/tokens.css` through `light-dark()` or `color-mix()` (ADR 0009, ADR 0022). One look ships in light and dark modes, following the system setting until the visitor toggles it.
3. **Square corners and a narrow column.** `--docs-radius*` and `--radius-scale` stay `0`. Inside the glass, content centers at `54rem` maximum (`41rem` on prose-heavy pages: Experience and About).
4. **Small, interruptible motion.** Page turns pass through dots, a crow lands on the loading screen once per session, cables swing and detach, and the desk reveals characters under the pointer. All motion stops under `prefers-reduced-motion: reduce`.
5. **Synthesized sound only.** Clicks, typing and cable plug sounds are synthesized with the Web Audio API (`Sounds.astro`, `src/device/plug-sound.ts`). No audio file is downloaded, and nothing plays before the first interaction.
6. **Zero third-party runtime UI CDNs.** Fonts are self-hosted through Astro 7's Fonts API (ADR 0022), icons and brand marks are inline SVGs, and GitHub READMEs render at build time (ADR 0017).
7. **Accessibility and Lighthouse 100.** Semantic landmarks, one `<h1>` per page, ordered headings, `>= 24x24px` tap targets, visible `:focus-visible` outlines, forced-colors rules and `>= 4.5:1` contrast hold across audited routes in `lighthouserc.json` (ADR 0005).

## 3. Layout and navigation

### Desktop device (`width >= 60rem` / `960px`)

| Element           | Spec                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desk              | Fixed full-viewport `<canvas>` (`Desk.astro`, `transition:persist="desk"`) showing a quiet dot grid that reveals topography characters near the pointer (`src/device/reveal.ts`).                                                                                                                                                                                                                                                   |
| Exterior          | Hardware frame (`Exterior.astro`, `transition:persist="exterior"`): top handle, 4 corner guards, front bezel with vents and ports (including a network LED that blinks on `lab-status`), 13 pullable cables (`Cable.astro`), and 3 pixel stickers (crow, Pepper, Lemon) shown above `@container (width >= 74rem)`.                                                                                                                  |
| Device body       | Centered in the viewport, capped at `94rem` wide by `62rem` tall, with a right-edge crown button that toggles light and dark mode.                                                                                                                                                                                                                                                                                                  |
| Top bar           | `3.25rem` tall: `petri.zip` home link on the left, breadcrumb trail in the middle, Search button (`Ctrl+K` / `/`), two-half `PT`/`EN` language switch (`LanguageSwitch.astro`) and day/night toggle on the right.                                                                                                                                                                                                                   |
| Left control rail | `17.25rem` wide: sticky `NowScreen` (São Paulo dot-matrix clock, 60-second bar, 30-day Wakapi coding bars, 26 two-week GitHub commit bars, 14 live homelab lamps polled every 30 s from `/api/lab`), 2-column `PageKeys` (8 main sections), `ContactKeys` (Contact, Resume), `AppKeys` (GitHub, LinkedIn, Blog, Apps), and bottom `Knob` (17x5 interactive speaker grille + 270-degree scroll knob, hidden below `47.5rem` height). |
| Screen and glass  | Scrollable `<main id="main-content" data-scroller>` behind a `.glass` overlay (`Glass.astro`), with a `← Back` link at the top of subpages, previous/next pager on section pages, and gutter `ReturnKeys` (`Back` after `96px` scroll, `Top` after `60vh`). `Back` links to the parent page (`trail.at(-1)` or home) and steps back to the previous page of this visit when one exists (`ReturnKeys.astro`).                        |

### Mobile (`width < 60rem` / `960px`)

- No desk, exterior, cables, stickers or crown.
- A sticky `3rem` top bar holds the menu button, `petri.zip` link, Search, `PT`/`EN` switch and theme toggle.
- A slide-out side drawer (`min(18rem, 88vw)`) holds `NowScreen`, `PageKeys`, `ContactKeys`, `AppKeys` and `Knob`, setting `inert` on the background while open.
- A fixed 5-key bottom dock (`Introduction`, `Experience`, `Projects`, `Resume`, `Contact`) stays under the thumb, with sticky `Back` and `Top` keys floating above it while scrolling.
- Below `16rem` viewport height on mobile, the top bar unsticks and the dock and glass border hide to preserve reading space.

### Breakpoints

| Breakpoint                           | What changes                                                                                                                                               |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `width >= 72rem` (`1152px`)          | Paired rows on Projects and Activity split into two columns (`1.25fr` and `0.95fr`).                                                                       |
| `width < 64rem` (`1024px`)           | Multi-level breadcrumbs show only the current page title so the top bar stays on one line.                                                                 |
| `width >= 60rem` (`960px`)           | Desktop device on desk activates; below `60rem`, mobile top bar, drawer and bottom dock take over.                                                         |
| `width <= 55rem` (`880px`)           | Contact form and timezone clocks stack into a single column.                                                                                               |
| `width <= 47.99rem` (`768px`)        | Home tiles, Activity weekly/weekday charts, Project charts and All projects rows collapse to one column; Open Source hides project and date below `48rem`. |
| `width >= 40rem` (`640px`)           | Breadcrumb and shortcut `<kbd>` badges appear in the top bar; wider main padding applies.                                                                  |
| `height < 50rem`, `47.5rem`, `42rem` | On desktop (`width >= 60rem`), sidebar spacing tightens, speaker grille and knob hide below `47.5rem`, and keys shorten below `42rem`.                     |

Container queries split the home hero, home contact band and homelab map horizontally at `44rem`, and show exterior stickers at `74rem`.

### Routes and redirects

| Path                         | Renders                                                                                   |
| ---------------------------- | ----------------------------------------------------------------------------------------- |
| `/`                          | `302` redirect to `/pt-br/` (`defaultLanguage`)                                           |
| `/{locale}/`                 | Introduction (`HomeLayout`)                                                               |
| `/{locale}/experience/`      | Experience (`ExperienceLayout`)                                                           |
| `/{locale}/stack/`           | Stack (`StackLayout`, accepts `?tech=` query selection)                                   |
| `/{locale}/projects/`        | Projects (`ProjectListLayout`)                                                            |
| `/{locale}/projects/all/`    | All projects (`RepositoriesLayout`)                                                       |
| `/{locale}/projects/[repo]/` | Individual repository page and build-time README (`ProjectLayout`)                        |
| `/{locale}/about/`           | About (`AboutLayout`)                                                                     |
| `/{locale}/agents/`          | AI agents (`AgentsLayout`)                                                                |
| `/{locale}/homelab/`         | Homelab (`HomelabLayout`)                                                                 |
| `/{locale}/activity/`        | Activity (`ActivityLayout`)                                                               |
| `/{locale}/apps/`            | Apps directory (`AppsLayout`); `/{locale}/desktop` redirects here                         |
| `/{locale}/resume/`          | Printable Resume and PDF download (`ResumeLayout`)                                        |
| `/{locale}/contact/`         | Contact composer and timezone clocks (`ContactLayout`)                                    |
| `/{locale}/blog/`            | Blog reader for PLOG (`BlogLayout`)                                                       |
| `/{locale}/terminal/`        | Interactive Terminal filling the glass (`TerminalLayout`, `isFilled`)                     |
| `/{locale}/trash/`           | Trash inspector (`TrashLayout`)                                                           |
| `/{locale}/404/` and `/404`  | Not found page inside `DocsLayout` (`ErrorLayout`, `status={404}`)                        |
| `/500`                       | Minimal standalone error page inside `BaseLayout` (`ErrorLayout`, `status={500}`)         |
| `/api/lab`                   | Edge-cached JSON endpoint (`prerender = false`, `s-maxage=30, stale-while-revalidate=60`) |

`/{locale}/projects/all/[repo]` redirects to `/{locale}/projects/[repo]` in `astro.config.ts`.

## 4. Color and theming

One palette (**Field Manual**) ships in light and dark modes through `light-dark()` in `src/styles/tokens.css`, following the OS until the visitor presses the theme button or crown (`data-theme="light"` or `data-theme="dark"` in `localStorage`, ADR 0012, ADR 0022).

| Role                 | Light                  | Dark                   | Used for                                                        |
| -------------------- | ---------------------- | ---------------------- | --------------------------------------------------------------- |
| `--docs-bg`          | `#f3f0e8`              | `#141311`              | Screen background behind reading content                        |
| `--docs-paper`       | `#fbf9f4`              | `#1b1916`              | Quiet cards, light device shell, paper resume                   |
| `--docs-sunken`      | `#ebe6da`              | `#23201c`              | Bar tracks, hover washes, dark device shell                     |
| `--docs-ink`         | `#1a1815`              | `#ede8df`              | Headings, primary copy, active keys                             |
| `--docs-muted`       | `#4f4a41`              | `#b3ab9e`              | Descriptions, secondary labels                                  |
| `--docs-faint`       | `#5f594f`              | `#9c9487`              | Dates, axis labels, keyboard hints                              |
| `--docs-rule`        | `#d5cec0`              | `#322e28`              | Quiet hairline dividers                                         |
| `--docs-rule-strong` | `#9e9583`              | `#4a443b`              | Stronger rules, keycap borders                                  |
| `--docs-accent`      | `#b03d0a`              | `#e87a42`              | Burnt orange: links, active page keys, focus ring, primary bars |
| `--docs-accent-soft` | `#f8eae2`              | `#2f2018`              | Key hover wash and command palette selection                    |
| `--docs-on-accent`   | `#fbf9f4`              | `#141311`              | Text placed directly on `--docs-accent`                         |
| `--docs-signal`      | `#ff5a1f`              | `#ff5a1f`              | Hardware highlight: crown, knob, active second tick, down lamp  |
| `--docs-ok` / `bar`  | `#186339` / `#247c4b`  | `#5ec484` / `#4db072`  | Healthy services and open pull requests                         |
| `--docs-heat-0`..`4` | `#e3ddd0` to `#873009` | `#28241f` to `#e57a44` | GitHub contribution heatmap levels                              |

The dark readout surface (`--docs-glass`, with `--docs-glass-ink`, `--docs-glass-dim`, `--docs-glass-lamp` `#4be37a`, `--docs-glass-coding` `#ff8a5c` and `--docs-glass-github` `#7fb0ff`) styles `NowScreen`, `StackPicker`'s readout, `LabMap`'s inspector and `TerminalWindow`. `.docs-shell` remaps legacy `--color-*` tokens onto `--docs-*` so `CommandPalette` and `ToastRegion` match; `prose.css` uses the base `--color-*` semantic tokens for README callouts and Shiki code themes.

## 5. Typography

Two self-hosted font families configured through Astro 7's `fonts` option in `astro.config.ts` and preloaded in `BaseLayout.astro` (ADR 0022):

| Role                           | Font           | Weights       | Used for                                                             |
| ------------------------------ | -------------- | ------------- | -------------------------------------------------------------------- |
| Display / Mono (`--font-mono`) | Departure Mono | 400           | Titles, headings (`--font-display`), labels, keys, metrics, terminal |
| Body (`--font-text`)           | IBM Plex Sans  | 400, 600, 700 | Prose, paragraphs, descriptions (`0.9rem`, line height `1.6`)        |

Numeric columns in charts and bar tables use `font-variant-numeric: tabular-nums`.

## 6. Geometry, icons, motion and sound

- **Geometry:** Square corners everywhere (`--docs-radius*` and `--radius-scale` all `0`). Circles appear only on naturally round hardware parts (rotary knob, speaker holes, dot-matrix pixels and round jack ports).
- **Icons and dot displays:** Navigation and UI icons are crisp-edged pixel SVGs (`PixelIcon.astro`, `src/data/pixel.data.ts`) with a diagonal hover ripple. Counters and clocks use dotted SVG displays (`DotText.astro`, `src/utils/dots.utils.ts`, `src/device/dots.ts`). Stickers, flags and diagrams use `PixelDrawing.astro` and `Sticker.astro`. Brand marks come from `Mark.astro` (`src/data/marks.data.ts`), and `ToastRegion` uses Lucide `Icon.astro`.
- **Motion:** Page changes use a custom `<ClientRouter />` swap (`src/device/swap.ts`) that keeps `Desk` and `Exterior` mounted while lifting 6 perforated dot covers (`Glass.astro`) over the arriving page. On the first visit of a session (`sessionStorage` key `petri-docs-loaded`), `Loader.astro` plays a dotted crow landing (`src/device/crow.ts`, `landing.ts`, `turn.ts`); a pointer press, scroll or key skips it immediately. Clicking any exterior cable pulls it out with Verlet rope physics (`src/device/cable.ts`); clicking the empty socket plugs it back in. A faint scan sweeps `.glass`, a soft light sweeps `NowScreen` bars, and the network port LED blinks on lab refreshes. Every animation stops under `prefers-reduced-motion: reduce`.
- **Sound:** Synthesized in the browser with the Web Audio API (`Sounds.astro`, `src/device/plug-sound.ts`, `src/device/cable-sounds.ts`). Nothing loads over the network and nothing runs before the first user interaction. Mouse/tap/keyboard activations click softly, `[data-typing-sound]` inputs (Command Palette and Terminal) type softly, and unplugging or plugging cables plays synthesized plastic slide and snap sounds.

## 7. Pages and overlays

| Page                                              | Summary                                                                                                                                                                                                         |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Introduction** (`/{locale}/`)                   | Time-of-day greeting, name, role, TL;DR, Contact/Resume keys, quick-facts sheet, 3 illustrated reasons, 7 instrument tiles linking to every section, and a contact band.                                        |
| **Experience** (`/{locale}/experience/`)          | Full career scale above detailed Globals and Allinsys entries with company marks, figures, expandable topic accordions and linked technology chips.                                                             |
| **Stack** (`/{locale}/stack/`)                    | Grouped technology keys (`Languages`, `Frameworks`, `Cloud and infrastructure`, `Data`, `Observability`) beside a sticky dark readout listing jobs and projects for the pick.                                   |
| **Projects** (`/{locale}/projects/`)              | 6 featured projects paired with live evidence cards (homelab lamps, agent commits/hours, latest PLOG post, Demiurge agents, FAM MCP tools), 3 more repos and an Open Source PR/issue table.                     |
| **All projects** (`/{locale}/projects/all/`)      | Every public owned repository with language filters and a shared lifespan bar from creation date to last push.                                                                                                  |
| **Project detail** (`/{locale}/projects/[repo]/`) | Repository summary, links, key facts, commit history bar chart, language share bar and expandable build-time rendered README with GitHub callouts and dynamic Mermaid.                                          |
| **About** (`/{locale}/about/`)                    | First-person background, life outside code and education table.                                                                                                                                                 |
| **AI agents** (`/{locale}/agents/`)               | Pepper and Lemon cards (wiring diagram, Wakapi hours, shared-scale weekly bar chart, public PR counts, recent commits), work process steps and agent-related repositories.                                      |
| **Homelab** (`/{locale}/homelab/`)                | Live facts strip, interactive machine map (Cloudflare tunnel and Tailscale entry doors, 14 services grouped by role, dark inspector with 30-day uptime and 24-hour latency), notes and commit chart.            |
| **Activity** (`/{locale}/activity/`)              | 30-day coding wave, top languages, weekly coding history, weekday averages, GitHub contribution stats, yearly heatmap and latest 5 portfolio commits.                                                           |
| **Apps** (`/{locale}/apps/`)                      | Key grid for secondary pages (Resume, Contact, Blog, All projects, Terminal, Trash) plus a button to replay the Crow landing loader.                                                                            |
| **Resume** (`/{locale}/resume/`)                  | Single-page layout matching Petri's resume with Print (`@media print` strips device chrome for A4) and direct localized PDF download (`/resume/fernando-petri-{locale}.pdf`).                                   |
| **Contact** (`/{locale}/contact/`)                | `mailto:` composer with copy-address toast, live 24-hour São Paulo vs visitor timezone comparison bars and Elsewhere links.                                                                                     |
| **Blog** (`/{locale}/blog/`)                      | PLOG post list with dates, excerpts, tags and RSS feed links for both languages.                                                                                                                                |
| **Terminal** (`/{locale}/terminal/`)              | Full-glass dark shell (`petri@zip ~ %`), also opened from any page with `` ` ``, supporting Tab completion, command history, 20 listed commands plus `cd`, `crow` and playable `snake` (`src/device/snake.ts`). |
| **Trash** (`/{locale}/trash/`)                    | Grouped dropped items (`Designs`, `Projects`, `Tools`) as accordions with "What stayed" notes and an `Empty Trash` toast easter egg.                                                                            |
| **Command Palette** (`Ctrl+K` / `/`)              | Native `<dialog>` centered inside the screen on desktop, searching sections, apps, projects, repositories, jobs, education, stack, trash, actions and external links.                                           |

## 8. Accessibility

- Every page renders one `<h1>`, ordered headings, a skip link to `#main-content`, and semantic landmarks (`<header>`, `<nav>`, `<main>`).
- Decorative hardware (`Desk`, `Exterior`, `Glass`, `Loader`, `Knob`, pixel icons) carries `aria-hidden="true"`.
- Interactive states use `aria-current="page"`, `aria-pressed`, `aria-expanded` and `inert` (for the mobile drawer).
- `@media (forced-colors: active)` rules keep active keys, lamps, bars and timelines legible in high-contrast mode, and `@media print` removes all device chrome.

## 9. Left out on purpose

- **Design Settings panel and alternate variants:** during the redesign, a Settings panel compared palettes, fonts, corner radii, cable sounds and layout tweaks. Once Petri chose one look, the panel and every unselected option were deleted before launch.
- **The earlier Bloom desktop shell:** detached menu bar, icon rails, draggable windows, `pop` transitions, live topography Web Worker wallpaper, Bayer hero dither and agent dither blobs.
- **Multi-window OS features and runtime CDNs:** window stacking, minimize/drag chrome, external font stylesheets and browser-side Markdown or icon CDNs.
