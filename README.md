# Session Switcher

[![npm version](https://img.shields.io/npm/v/dsh-session-switcher?color=4f46e5)](https://www.npmjs.com/package/dsh-session-switcher)
[![npm downloads](https://img.shields.io/npm/dm/dsh-session-switcher?color=10b981)](https://www.npmjs.com/package/dsh-session-switcher)
[![GitHub tag](https://img.shields.io/github/v/tag/vaspike/dsh-session-switcher?label=version)](https://github.com/vaspike/dsh-session-switcher/tags)
![DSH](https://img.shields.io/badge/DSH-0.2.2--rc.5-6684f4)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](./LICENSE)

English | [简体中文](./README.zh.md)

A keyboard-first session switcher plugin for the DeepSeek Harness (DSH) GUI. It displays live sessions in the current window with MRU ordering, local metadata filtering, frosted-glass appearance controls, and a dedicated DSH Settings tab.

## Screenshots

### Switcher Dialog

![Session Switcher](./assets/switcher.jpg)

### Settings Tab

![Session Switcher Settings](./assets/settings-en.webp)

## Features

- **Live session list & MRU ordering**: Shows ordinary, unarchived sessions with current-session badge, activity status (`Running`, `Waiting`, `Done`), workspace label, and relative timestamp. Recently visited sessions automatically float to the top.
- **Fast local metadata search**: Filters by session title, workspace name, path, and session ID with inline match highlighting—without reading or indexing chat bodies.
- **Dedicated Settings tab**: Registers **Settings → Session switcher** directly inside DSH Settings.
- **Custom 1-modifier + 1-key shortcut**: Record any 1-modifier + 1-key combination (such as `Option + K` or `Control + Tab`) with built-in conflict and system-reservation checks, plus one-click reset.
- **Opacity & frosted-glass customization**: Tune dialog background opacity (`40%–100%`) and backdrop blur (`0px–40px`) with a live glass preview card.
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
- **Customize**: Open **Settings → Session switcher** to change the shortcut or adjust background opacity and frosted-glass blur.
- **Navigate**: Type to filter sessions, use `↑` / `↓` (or `Home` / `End`) to select, `Enter` to switch, and `Escape` or the shortcut again to close. Mouse click is also supported.

Archived sessions and subagent sessions are excluded by default, while the current blank session stays visible. Switching only changes the active main view in the current window and does not stop background work in other sessions.

## Development

No build step is required: the Host entry (`index.js`) is minimal, and the Client bundle (`client.js`) loads via the DSH Module Loader using host-provided React.

- Version: `0.1.4` (see [`package.json`](./package.json) and [`CHANGELOG.md`](./CHANGELOG.md)).
- Target DSH engine: `0.2.2-rc.5`.

## License

[Apache-2.0](./LICENSE)
