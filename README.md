# Session Switcher

[![npm version](https://img.shields.io/npm/v/dsh-session-switcher?color=4f46e5)](https://www.npmjs.com/package/dsh-session-switcher)

English | [简体中文](./README.zh.md)

A keyboard-first session switcher plugin for the DeepSeek Harness (DSH) GUI. It displays live sessions in the current window with MRU ordering, local metadata filtering, frosted-glass appearance controls, and a dedicated DSH Settings tab.

## Screenshots

### Switcher Dialog

![Session Switcher](./assets/switcher.jpg)

### Settings Tab

![Session Switcher Settings](./assets/settings-en.webp)

## Features

- **Live session list & MRU ordering**: Shows ordinary, unarchived sessions with current-session badge, activity status (`Running`, `Waiting`, `Done`), workspace label, and relative timestamp. Recently visited sessions automatically float to the top.
- **Multi-session pinning & category tabs**: Filter sessions across `All`, `Pinned`, `Workspaces` (grouped by workspace), and `Recent` tabs. Pin one or more sessions to the top via the row pin icon or `⌥P` / `Alt+P`, and reorder them in Settings.
- **Works from any main panel**: Switching a session cleanly returns to the conversation view even when the main area is showing the Plugins page or another plugin's panel.
- **Fast local metadata search**: Filters by session title, workspace name, path, and session ID with inline match highlighting—without reading or indexing chat bodies.
- **Dedicated Settings tab**: Registers **Settings → Session switcher** directly inside DSH Settings.
- **Custom 1-modifier + 1-key shortcut**: Record any 1-modifier + 1-key combination (such as `Option + K` or `Control + Tab`) with built-in conflict and system-reservation checks, plus one-click reset.
- **Opacity, blur & size customization**: Tune dialog background opacity (`40%–100%`), backdrop blur (`0px–40px`) with a live glass preview card, and how many session rows are visible at once (`3–15` rows).
- **Theme & accessibility friendly**: Inherits DSH light/dark theme tokens, restores previous focus on close, guards against IME composition, and cleans up completely when disabled or uninstalled.

## Installation

### Option 1: Install via DSH CLI (Recommended)

From npm:

```bash
dsh plugin add dsh-session-switcher
```

Or directly from GitHub:

```bash
dsh plugin add https://github.com/vaspike/dsh-session-switcher
```

### Option 2: Install via DSH GUI

1. Open DeepSeek Harness and go to **Plugins → Add plugin**.
2. Enter the npm package name `dsh-session-switcher` (or GitHub URL `https://github.com/vaspike/dsh-session-switcher`).
3. Refresh the GUI if prompted (or restart when required by the plugin manager).

### Option 3: Install from local clone (Development)

```bash
git clone https://github.com/vaspike/dsh-session-switcher.git
```

Then open **Plugins → Add plugin** in DeepSeek Harness and select the cloned directory.

## Usage

- **Default shortcuts**:
  - macOS Desktop: `Option + K`
  - Windows / Linux Desktop: `Alt + K`
  - Web (macOS / Windows): `Primary + Shift + K`
- **Customize**: Open **Settings → Session switcher** to change the shortcut, adjust switcher size (`3–15` visible rows), manage/reorder pinned sessions, or adjust background opacity and frosted-glass blur.
- **Navigate**: Type to filter sessions, use `Tab` / `Shift+Tab` (or `←` / `→` when empty) to switch tabs, `↑` / `↓` (or `Home` / `End`) to select, `⌥P` (`Alt+P`) to pin/unpin, `Enter` to switch, and `Escape` or the shortcut again to close. Mouse click is also supported.

Archived sessions and subagent sessions are excluded by default, while the current blank session stays visible. Switching only changes the active main view in the current window and does not stop background work in other sessions.

## Development

No build step is required: the Host entry (`index.js`) is minimal, and the Client bundle (`client.js`) loads via the DSH Module Loader using host-provided React.

- Version: `0.1.7` (see [`package.json`](./package.json) and [`CHANGELOG.md`](./CHANGELOG.md)).
- Target DSH engine: `>=0.2.2-rc.5`.

## License

[Apache-2.0](./LICENSE)

## Links

- [V2EX](https://www.v2ex.com)
- [LINUX DO](https://linux.do)
- [NodeSeek](https://www.nodeseek.com)
- [2Libra](https://2libra.com)
