# Changelog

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
