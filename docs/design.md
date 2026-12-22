# Design

This is the reference for how petri.zip looks, sounds and behaves. It records the concept, the standards, the visual system, every window on the desktop and what prototype exploration tooling was deliberately left out. It describes intent and settled values, not implementation details. When this document and an earlier prototype disagree, this document wins.

## 1. The concept

**petri.zip is a working desktop that belongs to one software engineer.** Opening the site lands on a desktop with a detached top menu bar, two columns of desktop icons and one centered window open to `README.md`. Every section of the portfolio is an app on this computer: Experience, Projects, Stack, Contact, Resume, Activity Monitor, Homelab, AI agents, Blog, Terminal, Trash and About this computer.

The layout draws inspiration from PostHog's single-window desktop shell, adapted into a sharp, frosted, ruled interface (**Bloom**):

- **One window at a time.** Every route opens one centered window. Navigating to another app replaces the current window with a quick `pop` transition. There is no window stacking, taskbar or minimize state.
- **Ruled inside, atmospheric outside.** Behind the windows, a slow topographic contour map drifts gently. Inside each window, hairline 1px rules divide bands and cells edge to edge with no nested floating cards.
- **Real data over props.** Homelab uptime, coding hours, GitHub contributions, public repositories and bot commits come from live public sources. Nothing is faked.

**Mood:** everyday, technical, honest, lightly playful, calm to read.
**Not:** corporate agency site, neon "hacker" terminal cliché, cluttered multi-window OS emulator.

## 2. Standards

These rules apply to every window and every new piece of interface.

1. **One route per window.** Every app has its own locale-prefixed URL under `/pt-br/` and `/en-us/` (ADR 0002, ADR 0011). Links work as plain anchors, so search engines, browser history and direct links all work cleanly.
2. **Colors live as role tokens.** Every color comes from `src/styles/tokens.css` through `light-dark()` or `color-mix()` (ADR 0009, ADR 0012). Changing `--color-accent` updates selection states, links, timeline bars, folder tints, chart fills and focus indicators across the whole site.
3. **One grid language inside windows.** Content uses full-width `.band` rows and shared-border `.cells` grids separated by 1px hairlines (`--color-hair`). Avoid floating cards inside cards.
4. **Two themes, both tested.** Light mode (**Paper**) and dark mode (**Carbon**) are first-class. Every text and surface pair keeps at least 4.5:1 contrast in both themes.
5. **Motion has restraint.** Only window transitions (`pop`), subtle hover lifts on icons, the slow Topography wallpaper and the hero drift dither move. All motion stops under `prefers-reduced-motion: reduce`.
6. **Zero third-party runtime UI CDNs.** Fonts are self-hosted (ADR 0013), Lucide and brand icons are rendered as local inline SVGs, and GitHub Markdown is parsed and sanitized on the server, never loaded from external script CDNs.
7. **Accessibility and Lighthouse 100.** Every control uses semantic HTML (`<a>` to navigate, `<button>` to act), keeps at least 24x24px hit targets, has a visible `:focus-visible` outline and keeps decorative canvases hidden from screen readers (`aria-hidden="true"`).

## 3. Layout and navigation

### Desktop shell (above `47.5rem` / `760px`)

| Element          | Spec                                                                                                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wallpaper        | Fixed full-viewport `<canvas>` running the Topography contour map in a Web Worker (`OffscreenCanvas`), persisted across route transitions.                       |
| Menu bar         | Detached fixed bar at the top, `44px` tall, `10px` inset from top/left/right edges, frosted surface with 1px edge border.                                        |
| Bar left         | Petri's mark (opens System menu: About, Changelog, Day or night) and dropdown menus: `Work`, `Projects`, `Lab`, `Writing`.                                       |
| Bar right        | Live `Lab` status ticks + count (opens Homelab), `Search` (`Ctrl+K`), language switcher (flag of the other language), Day/Night toggle, São Paulo clock (UTC-3). |
| Left icon rail   | Fixed `104px` column along the left edge: `README`, `Resume`, `Experience`, `Projects`, `Stack`, `Contact`.                                                      |
| Right icon rail  | Fixed `104px` column along the right edge: `Activity`, `Homelab`, `AI agents`, `Blog`, `Terminal`, with `Trash` anchored at bottom-right.                        |
| Window frame     | Centered in the space between bar and rails (`72px` top, `132px` left/right, `16px` bottom), capped to each app's preferred width/height.                        |
| Window title bar | `46px` tall, icon + title on the left, Close (`×`) button on the right. Draggable by pointer on desktop.                                                         |

### Mobile shell (`<= 47.5rem` / `760px`)

- The left and right icon rails hide; the menu bar keeps the logo, compact status controls (Lab count, search, language, theme) and clock.
- Navigating to `/{locale}/desktop/` shows the **phone home screen**: a 4-column icon grid for primary apps (`README`, `Experience`, `Resume`, `Contact`), two live widgets (`Homelab` uptime and `Latest change to this site`), and a `More` grid for the remaining apps.
- Every window fills the viewport beneath the bar, replacing the desktop Close (`×`) button with a Back (`←`) button in the title bar that returns to `/{locale}/desktop/`.

### Breakpoints

| Breakpoint               | What changes                                                                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<= 73.75rem` (`1180px`) | Blog reader collapses sidebar and post list into a single scrollable navigation column beside the preview pane.                                         |
| `<= 68.75rem` (`1100px`) | Projects Finder switches from 3-column master-detail to 2-column drill-down with a Back button on the detail pane.                                      |
| `<= 62.5rem` (`1000px`)  | README's 4-column Main Technologies grid wraps to 2 columns.                                                                                            |
| `<= 47.5rem` (`760px`)   | Mobile shell activates: phone home grid on `/desktop/`, full-screen windows, single-column cells, stacked Homelab service rows and stacked Blog reader. |

### Routes and error pages

| Path                    | Renders                                                                                                                                 |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                     | `302` redirect to `/{defaultLanguage}/`                                                                                                 |
| `/{locale}/`            | Desktop with `README.md` open                                                                                                           |
| `/{locale}/desktop/`    | Bare desktop (wallpaper, rails and a centered `petri.zip` mark with the search shortcut; phone home grid on mobile)                     |
| `/{locale}/resume/`     | `Resume.pdf` printable view                                                                                                             |
| `/{locale}/experience/` | `Experience` (Work + Study timeline and job details)                                                                                    |
| `/{locale}/projects/`   | `Projects` Finder (Featured + All public repositories)                                                                                  |
| `/{locale}/stack/`      | `Stack` applications grid                                                                                                               |
| `/{locale}/contact/`    | `New message` composer and links                                                                                                        |
| `/{locale}/activity/`   | `Activity Monitor` (`Homelab`, `Coding`, `Commits`, `AI agents` tabs, with direct routes or query/path entry for Homelab and AI agents) |
| `/{locale}/blog/`       | `Blog` (PLOG reader)                                                                                                                    |
| `/{locale}/terminal/`   | `Terminal` toy shell                                                                                                                    |
| `/{locale}/trash/`      | `Trash` dropped items inspector                                                                                                         |
| `/{locale}/about/`      | `About this computer`                                                                                                                   |
| `/{locale}/404/`        | Bare desktop with a small "Not found" system dialog and a link back to `/{locale}/`                                                     |
| `/500`                  | Minimal standalone server error page outside the desktop shell (ADR 0015)                                                               |

Clicking Close (`×`) on any window (or Back on mobile) navigates to `/{locale}/desktop/`. Clicking the README icon navigates to `/{locale}/`.

## 4. Color and theming

The site supports **Paper** (light) and **Carbon** (dark), defaulting to the visitor's system preference (`auto`) with a manual toggle in the top bar persisted in `localStorage` (ADR 0012).

### Surfaces and ink

| Role             | Paper (light)               | Carbon (dark)                | Used for                                             |
| ---------------- | --------------------------- | ---------------------------- | ---------------------------------------------------- |
| Wallpaper ground | `#ebe8e1`                   | `#0b0c0f`                    | Topography canvas background                         |
| Glass base       | `#f9f9f6`                   | `#0c0c0d`                    | Window chrome, top bar (frosted over live wallpaper) |
| Plate base       | `#fafaf7`                   | `#0a0a0b`                    | Window body surface                                  |
| Raised glass     | `rgba(252, 252, 250, 0.86)` | `rgba(17, 17, 18, 0.93)`     | Popovers, tooltips, buttons, palette                 |
| Subtle glass     | `rgba(255, 255, 255, 0.42)` | `rgba(255, 255, 255, 0.035)` | Sidebars, inspector panes                            |
| Primary ink      | `#15171b`                   | `#ededed`                    | Headings, body copy, strong labels                   |
| Secondary ink    | `#4c525c`                   | `#a3a3a3`                    | Descriptions, muted copy                             |
| Tertiary ink     | `#737a85`                   | `#747474`                    | Metadata, dates, labels, axis ticks                  |
| Hairline         | `rgba(20, 22, 27, 0.10)`    | `rgba(255, 255, 255, 0.075)` | Band dividers, cell borders, table lines             |
| Strong hairline  | `rgba(20, 22, 27, 0.18)`    | `rgba(255, 255, 255, 0.14)`  | Button borders, hover dividers                       |
| Edge             | `rgba(255, 255, 255, 0.70)` | `rgba(255, 255, 255, 0.09)`  | Outer window and bar borders                         |
| Well             | `rgba(20, 22, 27, 0.045)`   | `rgba(255, 255, 255, 0.045)` | Hover backgrounds, segmented track, chips            |
| Selection        | `rgba(20, 22, 27, 0.075)`   | `rgba(255, 255, 255, 0.075)` | Active sidebar row, active tab                       |

### Accent and semantic colors

| Role                 | Light                                                            | Dark            | Used for                                                                                       |
| -------------------- | ---------------------------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------- |
| `--color-accent`     | `#f2b705` (Ipê)                                                  | `#f2b705` (Ipê) | Focus ring, active window ring, timeline bars, chart series, terminal prompt, hot contour line |
| `--color-on-accent`  | `#141414`                                                        | `#141414`       | Text placed directly on `--color-accent`                                                       |
| `--color-accent-ink` | `color-mix(in srgb, var(--color-accent) 72%, var(--color-text))` | same            | Trail links, repository links, Markdown links, "now" timeline label                            |
| `--color-ok`         | `#2f9e5b`                                                        | `#4cc47e`       | Up services, positive trend, GitHub commit heatmap                                             |
| `--color-warn`       | `#d9822b`                                                        | `#d9822b`       | Negative trend                                                                                 |
| `--color-danger`     | `#e5484d`                                                        | `#e5484d`       | Down services, Close button hover                                                              |
| `--color-terra`      | `#b7472a`                                                        | `#ec7a5a`       | Sample badges and warm secondary accents                                                       |

Inside the **Blog** window only, PLOG's own link blue (`#24539e` light, `#8fa5be` dark) and hover crimson (`#a3172f` light, `#c98272` dark) style post tags and links so the reader feels connected to `blog.petri.zip`.

## 5. Typography

Three self-hosted roles (ADR 0013), base body size `0.9375rem` (`15px`), line-height `1.55`:

| Role                       | Font           | Weights            | Used for                                                        |
| -------------------------- | -------------- | ------------------ | --------------------------------------------------------------- |
| Display (`--font-display`) | Geologica      | 600, 700, 800      | Window titles, `h1`–`h3`, Activity findings, README big figures |
| Text (`--font-text`)       | Golos Text     | 400, 500, 600, 700 | Body copy, navigation, menus, buttons, lists                    |
| Mono (`--font-mono`)       | JetBrains Mono | 400, 500, 600      | Paths, dates, metrics, kbd hints, repository names, Terminal    |

Numeric values in clocks, counts, latencies and rankings use `font-variant-numeric: tabular-nums`.

## 6. Geometry, surface, texture and motion

- **Geometry:** Sharp square corners by default via a single `--radius-scale: 0` custom property (every radius is computed from it, so softening corners later is a one-line token change).
- **Icons:** Lucide icons inlined as local SVGs with a `1px` stroke (`--icon-stroke: 1`). Brand marks (languages, frameworks, companies) are inlined locally from Simple Icons (CC0) plus custom marks for Petri, Globals and Allinsys.
- **Frosted surfaces over live wallpaper:** Over the animated Topography canvas, windows and chrome use frosted high-opacity surfaces (`--glass-alpha: 0.86`, `--plate-alpha: 0.90`, no continuous `backdrop-filter` re-blur on every canvas frame) so scrolling and dragging stay smooth even without a discrete GPU.
- **Topography wallpaper:** Marching-squares contour lines over drifting 3D Perlin noise, drawn in a Web Worker on an `OffscreenCanvas` at 30 fps. Sixteen elevation levels render in three strokes: faint contours, every fifth level stronger, and one level highlighted in `--color-accent`, with subtle survey crosshairs and longitude labels (`47°18′W` onward, Americana, SP). Under `prefers-reduced-motion: reduce`, one static frame renders and the loop stops.
- **Hero drift dither:** An 8x8 Bayer ordered-dither canvas sits behind the top-right corner of window hero bands (README, Experience, Stack and the Activity tabs except AI agents; Blog is left out because its heading sits in a narrow column and the dots would run under the text), drawn at 2px pixel scale in neutral ink at `0.3` opacity, drifting slowly at 10 fps (static under reduced motion). On AI agents, two breathing dither blobs tinted with each agent's color sit behind the top-right of its card instead, since the cards have no portraits.
- **Sound:** Quiet mechanical clicks and key presses, synthesized with the Web Audio API so no audio file is downloaded (`Sounds.astro`). Clicks sound on mouse press, on tap and on keyboard activation; keys sound only in fields marked `data-typing-sound` (Terminal, Command Palette and the Contact form). Nothing plays before the visitor first interacts with the page.
- **Window transition (`pop`):** Switching routes animates only the window container through Astro `<ClientRouter />`: outgoing window scales to `0.94` and fades out (`0.16s ease-in`); incoming window scales from `0.86` to `1` and fades in (`0.26s cubic-bezier(0.2, 0.9, 0.25, 1.1)`).

## 7. Windows and interactive surfaces

| App                                          | Summary                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **README** (`/{locale}/`)                    | Centered hero with time-of-day greeting, TL;DR, primary CTAs (Contact, Resume, GitHub, LinkedIn), 3-column "Why you might like me", 4-column Main technologies, "A little about me" with in-desktop links, 3-column "On this computer" jump grid, and last-updated line.                                                                                                                                                                                                                                                  |
| **Resume** (`/{locale}/resume/`)             | Single-page white paper layout with its own text, kept in the dictionaries and matching the resume Petri sends out, with a "Print or save as PDF" toolbar action (`@media print` isolates the sheet).                                                                                                                                                                                                                                                                                                                     |
| **Experience** (`/{locale}/experience/`)     | Interactive Work and Study timeline (2019 to 2028) with a live "now" marker above a master-detail pane for Globals, Allinsys and Education.                                                                                                                                                                                                                                                                                                                                                                               |
| **Projects** (`/{locale}/projects/`)         | Finder-style 3-column browser with path bar (`~/projects/...`), Favorites sidebar (`Featured`, `All repositories`, `Trash`, `Blog`), 2x3 Featured folder grid (tinted by each repository's emoji), live status strip, and server-sanitized GitHub README preview.                                                                                                                                                                                                                                                         |
| **Stack** (`/{locale}/stack/`)               | Grouped icon grid (`Languages`, `Frameworks`, `Cloud and infrastructure`, `Data`, `Observability`). Selecting a tool highlights where it was used across jobs and projects.                                                                                                                                                                                                                                                                                                                                               |
| **Contact** (`/{locale}/contact/`)           | Mail composer (`mailto:` submit + Copy address button with toast feedback) beside the Elsewhere links column (GitHub, LinkedIn, Blog).                                                                                                                                                                                                                                                                                                                                                                                    |
| **Activity Monitor** (`/{locale}/activity/`) | Four tabs: **Homelab** (grouped Gatus services with 50-bar uptime history, uptime percentage and latency), **Coding** (Wakapi Week / 30 days / All time range switch, mirrored flow chart, 7d/30d trends, yearly heatmap, day-by-day dots and top languages/public projects), **Commits** (GitHub yearly contribution heatmap, active days/streak/busiest day stats and recent commits to `Petri-Hub/portfolio`), and **AI agents** (Pepper and Lemon cards with dither blobs, last-active state and recent bot commits). |
| **Blog** (`/{locale}/blog/`)                 | Three-column PLOG reader: blog intro + PT/EN language links + RSS feeds + topic tags, post list, and excerpt preview linking out to `blog.petri.zip`.                                                                                                                                                                                                                                                                                                                                                                     |
| **Terminal** (`/{locale}/terminal/`)         | Dark shell (`petri@zip ~ %`) with command history (`↑`/`↓`) supporting `help`, `whoami`, `ls`, `cat`, `open`, `projects`, `stack`, `wakapi`, `lab`, `agents`, `neofetch`, `contact`, `date`, `sudo`, `rm`, `hire`, `clear` and `exit`. The input shows focus through its accent caret instead of an outline.                                                                                                                                                                                                              |
| **Trash** (`/{locale}/trash/`)               | Grouped dropped items (`Designs`, `Projects`, `Tools`) with file-type icons, a Get Info inspector (`Why it's here`, `What stayed`) and an `Empty Trash` toast easter egg.                                                                                                                                                                                                                                                                                                                                                 |
| **About this computer** (`/{locale}/about/`) | Spec sheet (`petri.zip`, live production uptime since July 2022, homelab summary, links to Experience and Changelog).                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Command Palette** (`Ctrl+K` / `/`)         | Modal search across all windows, projects, experience, stack, trash, actions (copy email, toggle theme, close window) and external links, with full keyboard navigation.                                                                                                                                                                                                                                                                                                                                                  |

## 8. Prototype tooling intentionally dropped

The v4 prototype included exploration tools for comparing design directions. None of the following port to production:

- **Design control panel** (`#design`, `#design-panel`) and all 9 runtime tweak tabs.
- **Mac and Windows Aero skins** (`skins.css`, Dock, Taskbar, Start menu, Sidebar gadgets, Hills and Aurora wallpapers).
- **Runtime font/look picker** (70+ Google Fonts loader).
- **Copy A/B/Old switcher** (`copy.js`). Version A is promoted directly into the typed content dictionaries.
- **Extra palettes, wallpapers, dither toggles, motion modes and sliders** (Stone, Frost, Slate; Bloom photo, Grain, Dusk; wallpaper cycling `\`; non-pop window motions; tab transitions; chart draw-in; opacity/blur/radius/stroke sliders).
- **Settings window** (the top bar already holds the Day/Night toggle).
- **Simulated "Other visitors" cursors** (demo-only).
- **Desktop rubber-band marquee selection** and **window minimize** (unused in a single-window Bloom desktop).
- **Third-party runtime CDNs** (`marked`, `DOMPurify`, `selfhst/icons` via jsDelivr).
