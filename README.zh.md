# 会话切换器（Session Switcher）

[![npm version](https://img.shields.io/npm/v/dsh-session-switcher?color=4f46e5)](https://www.npmjs.com/package/dsh-session-switcher)

[English](./README.md) | 简体中文

一个面向 DeepSeek Harness (DSH) GUI 的键盘优先会话切换器插件。它在当前窗口中以精巧的毛玻璃命令面板展示实时会话列表，支持 MRU 最近访问排序、本地元数据搜索高亮，并在 DSH 设置中提供独立配置 Tab。

## 截图预览

### 切换器界面

![会话切换器](./assets/switcher.jpg)

### 设置界面

![会话切换器设置](./assets/settings-zh.webp)

## 主要特性

- **实时会话列表与 MRU 排序**：展示普通且未归档的会话，包含「当前」标记、实时运行状态（运行中 / 等待处理 / 已完成）、所属工作区与更新时间；最近访问过的会话会自动靠前排列。
- **多会话置顶与分类 Tab**：搜索栏下方提供 `全部`、`已置顶`、`工作区`（按工作区分组）与 `最近` 四个视图；可点击行内图钉或按 `⌥P` / `Alt+P` 置顶一个或多个会话，并在设置页调整顺序。
- **任意主页面直接切回会话**：即使当前主区域正在展示插件页或其他插件页面，选择会话也能直接切回对话视图。
- **纯本地元数据搜索**：按会话标题、Workspace 名称、路径和 Session ID 即时过滤，并高亮命中关键词，不读取或索引聊天正文。
- **DSH 独立设置入口**：在 **设置 → 会话切换器** 中提供专属配置页面。
- **自定义快捷键（1 修饰键 + 1 触发键）**：支持直接录制任意「1 修饰键 + 1 触发键」组合（如 `⌥ K`、`⌃ Tab`），自动进行冲突与保留键校验，并支持一键恢复默认。
- **尺寸、透明度与毛玻璃调节**：支持自由调节切换器可显示会话条数（`3–15` 条，含快捷档位）、弹窗背景不透明度（`40%–100%`）与毛玻璃模糊程度（`0px–40px`），提供实时磨砂玻璃预览卡片。
- **主题与无障碍适配**：完整复用 DSH 明暗主题变量，支持焦点恢复、中文输入法防误触与键盘焦点循环；禁用或卸载插件后自动清理全部弹窗与快捷键。

## 安装方式

### 方式一：通过 DSH CLI 一键安装（推荐）

通过 npm 安装：

```bash
dsh plugin add dsh-session-switcher
```

或直接从 GitHub 仓库安装：

```bash
dsh plugin add https://github.com/vaspike/dsh-session-switcher
```

### 方式二：通过 DSH GUI 插件管理器安装

1. 在 DeepSeek Harness 中打开 **插件 → 添加插件（Plugins → Add plugin）**。
2. 输入 npm 包名 `dsh-session-switcher`（或 GitHub 地址 `https://github.com/vaspike/dsh-session-switcher`）。
3. 按提示刷新当前 GUI（如管理器提示需要重启则按提示操作）。

### 方式三：从本地克隆安装（开发调试）

```bash
git clone https://github.com/vaspike/dsh-session-switcher.git
```

在 DeepSeek Harness 中打开 **插件 → 添加插件（Plugins → Add plugin）**，选择本地克隆目录即可。

## 使用说明

- **默认快捷键**：
  - macOS Desktop：`Option + K`
  - Windows / Linux Desktop：`Alt + K`
  - Web（macOS / Windows）：`Primary + Shift + K`
- **自定义配置**：打开 **设置 → 会话切换器**，即可修改快捷键、调整切换器显示条数（`3–15` 条）、管理与排序已置顶会话，或拖动滑块实时调节背景不透明度与毛玻璃程度。
- **交互操作**：输入文字过滤会话，`Tab` / `Shift+Tab`（搜索框为空时也可用 `←` / `→`）切换分类 Tab，`↑` / `↓`（或 `Home` / `End`）选择，`⌥P`（`Alt+P`）置顶/取消置顶，`Enter` 打开，`Escape` 或再次按下快捷键关闭；也支持鼠标点击。

默认排除已归档会话和 subagent 会话，当前空白会话会保留在列表中。切换仅改变当前窗口的主视图，不会停止其他会话的后台任务。

## 本地开发

当前版本无需构建步骤：Host 入口（`index.js`）为空，Client 代码（`client.js`）通过 DSH Module Loader 加载，React 由宿主提供。

- 当前版本：`0.1.7`（详见 [`package.json`](./package.json) 与 [`CHANGELOG.md`](./CHANGELOG.md)）。
- 兼容 DSH 引擎版本：`>=0.2.2-rc.5`。

## 开源协议

[Apache-2.0](./LICENSE)

## 友情链接

- [V2EX](https://www.v2ex.com)
- [LINUX DO](https://linux.do)
- [NodeSeek](https://www.nodeseek.com)
- [2Libra](https://2libra.com)
