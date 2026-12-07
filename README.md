# Session switcher / 会话切换器

一个面向 DeepSeek Harness GUI 的键盘优先会话切换器。它在当前窗口中显示实时会话列表，并通过 DSH 自带的 Workspace 导航服务切换主视图。

## 使用

- macOS Desktop：`Command + Option + K`
- Windows / Linux Desktop：`Ctrl + Alt + K`
- Web（macOS / Windows）：`Primary + Shift + K`
- 可在 DSH 快捷键设置中修改绑定。
- 输入文字可过滤会话标题、Workspace、路径和 Session ID。
- `↑` / `↓` 选择，`Enter` 打开，`Escape` 关闭；也支持鼠标点击。

默认排除已归档会话和 subagent 会话。当前空白会话会保留在列表中。切换只改变当前窗口的主视图，不会停止其他会话的后台任务。

## P1 范围

- 实时会话列表、当前项高亮和运行状态。
- 本地元数据搜索，不读取或索引聊天正文。
- 快捷键、键盘导航、焦点恢复和空状态。
- 中英文界面与插件信息。

暂不包括聊天内容搜索、环形布局、操作系统全局快捷键和按住快捷键后松开确认。

禁用或卸载 bundle 后，弹窗与快捷键会一并移除。

## 本地开发

独立仓库位于 `~/code/dsh-session-switcher`。当前版本不需要构建：Host 入口为空，Client 使用 DSH Module Loader，React 由宿主提供。

在本机通过 **Plugins → Add plugin** 添加此目录即可安装。已链接安装后，修改 Client 代码需要刷新当前 GUI；修改 Host 入口或替换安装后如管理器要求重启，则按提示操作。

版本号遵循 `package.json`，发布记录保存在 `CHANGELOG.md`。初始 P1 版本对应 Git 标签 `v0.1.0`。
