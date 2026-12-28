# 0018. Command palette and terminal as scripts over rendered markup

- **Status:** Accepted, amended by [0020](0020-documentation-site-on-a-device.md) and [0021](0021-device-behavior-modules.md)
- **Date:** 2026-12-13

## Context

Wave 5 ends with two keyboard-driven features: a command palette that searches every window, project, job, tool, trash item and action, and a toy terminal with a fixed set of commands. Both need client-side behavior, and the rules for components say that scripts change elements already on the page and never build markup, with no UI framework (ADR 0014).

## Decision

- **The palette is a native `<dialog>` in `DesktopLayout`.** Every item is rendered at build time, translated, with a normalized search string in a `data-*` attribute. The script filters by toggling `hidden`, moves the selection with `aria-selected` and `aria-activedescendant`, and activates an item by navigating with the client router, opening an external link, or running one of three actions (copy the email, toggle the theme, close the window). `showModal()` gives focus trapping and Escape for free.
- **`Ctrl K`, `Cmd K` and `/` open it from any page,** and a menu-bar button opens it for pointer and touch visitors. `/` is ignored while the visitor is typing in a field.
- **The terminal is a template-cloning script.** Each command's output is a `<template>` rendered at build time from the typed data and the dictionaries, the same pattern `ToastRegion` uses. The script clones a template into the log and writes only text into marked slots. Dynamic parts are limited to the command itself, the clock for `date` and navigation for `open`, `hire` and `exit`.
- **The terminal reads build-time data,** the same Wakapi and Gatus snapshots as the other pages, so `wakapi` and `lab` show the values from the last rebuild (ADR 0016).
- **The stack window selects a tool from the URL hash,** so the palette can link to one.
- **Terminal colors are fixed tokens** (`--color-shell*`) that do not change with the theme, because the shell is dark in both modes.

## Consequences

- The palette markup (about 70 items) ships in every desktop page. It adds a few kilobytes of HTML and no request; Lighthouse must keep passing with it.
- A new window, project or tool appears in the palette on its own when it is added to the data files. A new action needs a branch in the palette script.
- Adding a terminal command means three edits: the id in `terminal.types.ts` and `terminal.data.ts`, its description in both dictionaries, and its output template in `TerminalWindow.astro`.
- The palette and terminal do nothing without JavaScript. The windows and links they point to all work without it.
- Search is a substring match on normalized text, with the best label match selected first. There is no fuzzy matching or ranking by use.
