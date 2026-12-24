# Changelog

## 0.1.7 — 2026-12-24

- Add a configurable **Switcher size** setting (`3–15` visible session rows, default `7`, with quick presets `5` / `7` / `10` / `12` and reset) under **Settings → Session switcher**, dynamically sizing the dialog height while still capping to the viewport.

## 0.1.6 — 2026-12-18

- Fix session switching when the main column is showing a non-session global panel (such as Plugins, Schedule, or other plugin pages): explicitly return to the conversation panel via `ctx.layout.selectPanel(null)` even when selecting the previously retained session, and hide the `Current` badge while on a global panel.
- Add multi-session pinning: pin/unpin one or more sessions directly from the switcher (row pin icon or `⌥P` / `Alt+P`), keep pinned sessions at the top in pin order with a visual separator, and manage/reorder pinned sessions in **Settings → Session switcher**.
- Add category filter tabs (`All`, `Pinned`, `Workspaces`, `Recent`) below the switcher search bar with grouped workspace headers and keyboard switching (`Tab` / `Shift+Tab`, or `←` / `→` when the search box is empty).

## 0.1.5 — 2026-12-14

- Declare compatibility with DSH 0.3.x: widen engines.dsh from the exact 0.2.2-rc.5 pin to >=0.2.2-rc.5 (the client code runs unchanged on both lines).
- Fix waiting-badge and settings-note colors to the real theme tokens (--dsw-alias-state-warn-primary / --dsw-alias-state-warn-label) and error feedback to --dsw-alias-state-error-primary; the previous token names never existed, so these surfaces always used the hardcoded fallbacks.

## 0.1.4 — 2026-12-07

- Redesign the session switcher UI into a compact, frosted-glass command palette with search keyword highlighting, status pills, and refined keyboard hints.
- Add MRU (most-recently-used) session ordering so recently visited sessions stay at the top.
- Add a dedicated **Settings → Session switcher** tab with an inline 1-modifier + 1-key shortcut recorder, conflict/reservation validation, and reset to default.
- Add configurable background opacity (40%–100%) and frosted-glass blur (0px–40px) with a live glass preview.
- Update default Desktop shortcuts to `Option + K` (macOS) / `Alt + K` (Windows/Linux) while keeping `Primary + Shift + K` on Web.
- Add bilingual English and Chinese README documentation with screenshots.

## 0.1.0 — 2026-12-07

- Add the P1 keyboard-first Session switcher for the DSH Web GUI.
- Add live ordinary, unarchived Session rows with current and activity status.
- Add local filtering by title, Workspace, path, and Session ID.
- Add configurable shortcuts, combobox keyboard navigation, focus restoration, and IME guards.
- Add English and Chinese UI and plugin metadata.
