window.__ModuleLoader__.load({
  id: 'dsh-session-switcher',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useMemo, useRef, useState, useSyncExternalStore } = React;
    const NS = 'sessionSwitcher';
    const COMMAND_ID = 'session.switch';

    const PREFS_KEY = 'dsh.session-switcher.preferences.v1';
    const HOLD_TO_SWITCH_FEATURE = false;

    const en = {
      command: 'Switch session',
      settingsNav: 'Session switcher',
      settingsDescription: 'Customize the shortcut and window appearance for switching sessions in the current window.',
      search: 'Search sessions, workspaces, paths, or IDs',
      current: 'Current',
      running: 'Running',
      waiting: 'Waiting',
      done: 'Done',
      sessions: '{count} sessions',
      loading: 'Loading sessions…',
      empty: 'No sessions available',
      emptyHint: 'Only ordinary, unarchived sessions appear here.',
      noMatch: 'No matching sessions',
      noMatchHint: 'Try a different title, workspace, path, or session ID.',
      close: 'Close session switcher',
      clear: 'Clear search',
      navigate: 'Navigate',
      open: 'Open',
      esc: 'Close',
      cycle: 'Next',
      release: 'Release {key} to switch',
      cancel: 'Cancel',
      openFailed: 'Could not open this session. Please try again.',
      ungrouped: 'Ungrouped',
      shortcutTitle: 'Switcher shortcut',
      shortcutHint: 'Press 1 modifier key + 1 trigger key (e.g. Option+K, Ctrl+Tab).',
      shortcutUnbound: 'Not set',
      shortcutRecord: 'Change',
      shortcutRecording: 'Press 1 modifier + 1 key…',
      shortcutCancel: 'Cancel',
      shortcutReset: 'Reset',
      shortcutSaved: 'Shortcut updated.',
      shortcutResetDone: 'Restored default shortcut.',
      shortcutNeedOneModifier: 'Please use 1 modifier key + 1 trigger key.',
      shortcutTooManyModifiers: 'Only 1 modifier key + 1 trigger key is supported here.',
      shortcutConflict: 'Conflicts with "{commands}".',
      shortcutReserved: 'This combination is reserved by the system.',
      shortcutUnsupportedBrowser: 'This browser does not allow binding this combination.',
      shortcutUnsupportedKey: 'This key cannot be used as a shortcut trigger.',
      shortcutNotReady: 'Shortcut settings are still loading. Please try again.',
      shortcutStale: 'Shortcut preferences changed elsewhere. Please try again.',
      shortcutWriteFailed: 'Could not save shortcut preferences.',
      shortcutUnreadable: 'Shortcut preferences file is unreadable.',
      holdTitle: 'Cycle candidates with trigger key',
      holdHint: 'While holding the modifier key, press the trigger key again to cycle sessions; release the modifier key to switch immediately. Turn off to keep the search panel open.',
      holdSingleModNotice: 'Quick cycling only activates for 1-modifier + 1-key shortcuts. Your current binding opens the persistent search panel.',
      previewTitle: 'Current behavior',
      previewHoldLine1: 'Hold {mod} and press {trigger} repeatedly to cycle candidates (add Shift to reverse).',
      previewHoldLine2: 'Release {mod} to close the switcher and jump to the highlighted session, or press Esc to cancel.',
      previewHoldLine3: 'Click the search input at any time to keep the panel open and filter by keyword.',
      previewSearchLine1: 'Press {shortcut} to open the session switcher and search by title, workspace, path, or ID.',
      previewSearchLine2: 'Use ↑ / ↓ to choose a session, Enter to switch, and Esc or {shortcut} to close.',
      appearanceTitle: 'Window glass & opacity',
      appearanceHint: 'Adjust background opacity and frosted-glass blur for the switcher dialog.',
      appearanceReset: 'Reset',
      opacityLabel: 'Background opacity',
      blurLabel: 'Frosted blur',
      blurOff: 'Off',
      glassPreviewSample: 'Session switcher preview',
      glassPreviewSub: 'workspace / project',
      pin: 'Pin',
      unpin: 'Unpin',
      pinAction: 'Pin to top',
      unpinAction: 'Unpin session',
      pinnedTitle: 'Pinned sessions',
      pinnedHint: 'Pinned sessions stay at the top of the switcher in order. Click the pin icon on any session or press {key} in the switcher to pin one or more sessions.',
      pinnedEmpty: 'No pinned sessions yet.',
      pinnedEmptyHint: 'Click the pin icon on any session or press {key} to pin it here.',
      pinnedClear: 'Clear all',
      moveUp: 'Move up',
      moveDown: 'Move down',
      tabAll: 'All',
      tabPinned: 'Pinned',
      tabWorkspaces: 'Workspaces',
      tabRecent: 'Recent',
      sizeTitle: 'Switcher size',
      sizeHint: 'Choose how many session rows are visible at once (capped by window height).',
      sizeRows: '{count} rows',
      sizeReset: 'Reset',
    };
    const zh = {
      command: '切换会话',
      settingsNav: '会话切换器',
      settingsDescription: '自定义当前窗口会话切换器的快捷键与窗口透明度、毛玻璃外观。',
      search: '搜索会话、工作区、路径或 ID',
      current: '当前',
      running: '运行中',
      waiting: '等待处理',
      done: '已完成',
      sessions: '{count} 个会话',
      loading: '正在加载会话…',
      empty: '暂无可切换的会话',
      emptyHint: '此处仅显示普通且未归档的会话。',
      noMatch: '没有匹配的会话',
      noMatchHint: '试试其他标题、工作区、路径或会话 ID。',
      close: '关闭会话切换器',
      clear: '清空搜索',
      navigate: '选择',
      open: '打开',
      esc: '关闭',
      cycle: '切换',
      release: '松开 {key} 确认',
      cancel: '取消',
      openFailed: '无法打开此会话，请重试。',
      ungrouped: '未分组',
      shortcutTitle: '唤起快捷键',
      shortcutHint: '支持自定义 1 个修饰键 + 1 个触发键（例如 ⌥ K、⌃ Tab）。',
      shortcutUnbound: '未设置',
      shortcutRecord: '修改',
      shortcutRecording: '请按下 1 修饰键 + 1 触发键…',
      shortcutCancel: '取消',
      shortcutReset: '恢复默认',
      shortcutSaved: '快捷键已更新。',
      shortcutResetDone: '已恢复默认快捷键。',
      shortcutNeedOneModifier: '请同时按住 1 个修饰键和 1 个触发键。',
      shortcutTooManyModifiers: '此处仅支持 1 个修饰键 + 1 个触发键的组合。',
      shortcutConflict: '与「{commands}」快捷键冲突。',
      shortcutReserved: '该组合键为系统或应用保留快捷键，请更换其他组合。',
      shortcutUnsupportedBrowser: '当前 Web 浏览器不允许绑定该单修饰键组合。',
      shortcutUnsupportedKey: '不支持使用此按键作为触发键。',
      shortcutNotReady: '快捷键配置尚未就绪，请稍后重试。',
      shortcutStale: '快捷键配置已在其他位置更新，请重新操作。',
      shortcutWriteFailed: '无法保存快捷键配置，请重试。',
      shortcutUnreadable: '快捷键配置文件无法读取。',
      holdTitle: '启用触发键切换',
      holdHint: '触发后保持修饰键不松开，继续按触发键依次切换候选，松开修饰键关闭窗口并切换到最后候选；关闭后弹窗常驻，适合输入关键词搜索。',
      holdSingleModNotice: '触发键切换仅在快捷键为「1 修饰键 + 1 触发键」时生效，当前快捷键将打开常驻搜索窗口。',
      previewTitle: '当前操作方式',
      previewHoldLine1: '按住 {mod} 并连按 {trigger} 依次切换候选（加按 Shift 反向切换）。',
      previewHoldLine2: '松开 {mod} 后切换器消失，立即将当前会话切换为最后选中的候选；松开前按 Esc 取消。',
      previewHoldLine3: '也可随时点击搜索框解除松手关闭，输入关键词过滤会话。',
      previewSearchLine1: '按下 {shortcut} 打开切换器并聚焦搜索框，可按标题、工作区、路径或 ID 过滤。',
      previewSearchLine2: '使用 ↑ / ↓ 选择候选，Enter 确认切换，Esc 或再次按下 {shortcut} 关闭。',
      appearanceTitle: '透明度与毛玻璃',
      appearanceHint: '自由调节切换器窗口的背景不透明度与毛玻璃模糊程度，实时生效。',
      appearanceReset: '恢复默认',
      opacityLabel: '背景不透明度',
      blurLabel: '毛玻璃程度',
      blurOff: '关闭',
      glassPreviewSample: '会话切换器预览',
      glassPreviewSub: 'workspace / project',
      pin: '置顶',
      unpin: '取消置顶',
      pinAction: '置顶到顶部',
      unpinAction: '取消置顶',
      pinnedTitle: '置顶会话',
      pinnedHint: '已置顶的会话会按顺序固定显示在切换器顶部。打开切换器后点击会话右侧图钉图标，或按 {key} 即可置顶一个或多个会话。',
      pinnedEmpty: '暂无置顶会话。',
      pinnedEmptyHint: '点击任意会话右侧图钉图标，或按 {key} 即可将其置顶到此处。',
      pinnedClear: '清空全部',
      moveUp: '上移',
      moveDown: '下移',
      tabAll: '全部',
      tabPinned: '已置顶',
      tabWorkspaces: '工作区',
      tabRecent: '最近',
      sizeTitle: '切换器大小',
      sizeHint: '设置切换器一次最多显示的会话条数（超出当前窗口高度时自动适配滚动）。',
      sizeRows: '{count} 条',
      sizeReset: '恢复默认',
    };

    const MODIFIER_META = {
      meta: { prop: 'metaKey', keys: ['Meta'], codes: ['MetaLeft', 'MetaRight'] },
      control: { prop: 'ctrlKey', keys: ['Control'], codes: ['ControlLeft', 'ControlRight'] },
      alt: { prop: 'altKey', keys: ['Alt', 'AltGraph'], codes: ['AltLeft', 'AltRight'] },
      shift: { prop: 'shiftKey', keys: ['Shift'], codes: ['ShiftLeft', 'ShiftRight'] },
    };
    const MODIFIER_NAMES = Object.keys(MODIFIER_META);
    const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');

    function modifierFromEventKey(event) {
      for (const name of MODIFIER_NAMES) {
        const meta = MODIFIER_META[name];
        if (meta.keys.includes(event.key) || meta.codes.includes(event.code)) return name;
      }
      return null;
    }

    function getPressedModifiersFromEvent(event) {
      const list = [];
      for (const name of MODIFIER_NAMES) {
        if (event[MODIFIER_META[name].prop]) list.push(name);
      }
      return list;
    }

    function isModifierPressedInEvent(event, modifier) {
      const meta = MODIFIER_META[modifier];
      if (!meta) return false;
      if (typeof event.getModifierState === 'function') {
        const state = event.getModifierState(meta.keys[0]);
        if (state === false) return false;
      }
      return Boolean(event[meta.prop]);
    }

    function isModifierReleased(event, modifier) {
      const meta = MODIFIER_META[modifier];
      if (!meta) return false;
      return !isModifierPressedInEvent(event, modifier)
        || meta.keys.includes(event.key)
        || meta.codes.includes(event.code);
    }

    function formatModifierLabel(modifier, platform) {
      const mac = platform !== undefined ? platform === 'macos' : IS_MAC;
      if (mac) {
        if (modifier === 'meta') return '⌘';
        if (modifier === 'alt') return '⌥';
        if (modifier === 'control') return '⌃';
        if (modifier === 'shift') return '⇧';
      }
      if (modifier === 'meta') return 'Win';
      if (modifier === 'alt') return 'Alt';
      if (modifier === 'control') return 'Ctrl';
      if (modifier === 'shift') return 'Shift';
      return modifier;
    }

    function formatTriggerLabel(code, fallbackKeys) {
      if (typeof code === 'string' && code !== '') {
        if (code.startsWith('Key') && code.length === 4) return code.slice(3);
        if (code.startsWith('Digit') && code.length === 6) return code.slice(5);
        if (code === 'Backquote') return '`';
        if (code === 'Minus') return '-';
        if (code === 'Equal') return '=';
        if (code === 'BracketLeft') return '[';
        if (code === 'BracketRight') return ']';
        if (code === 'Semicolon') return ';';
        if (code === 'Quote') return '\'';
        if (code === 'Comma') return ',';
        if (code === 'Period') return '.';
        if (code === 'Slash') return '/';
        if (code === 'Backslash') return '\\';
        return code;
      }
      if (Array.isArray(fallbackKeys) && fallbackKeys.length > 0) {
        return fallbackKeys[fallbackKeys.length - 1];
      }
      return '';
    }

    const MIN_VISIBLE_COUNT = 3;
    const MAX_VISIBLE_COUNT = 15;
    const DEFAULT_VISIBLE_COUNT = 7;
    const VISIBLE_COUNT_PRESETS = [5, 7, 10, 12];
    const DIALOG_CHROME_HEIGHT = 147;
    const ROW_PITCH_HEIGHT = 53;

    const DEFAULT_PREFS = {
      holdToSwitch: false,
      panelOpacity: 88,
      blurStrength: 16,
      visibleCount: DEFAULT_VISIBLE_COUNT,
      pinnedSessionIds: [],
    };

    function clampInt(value, min, max, fallback) {
      const num = Number(value);
      if (!Number.isFinite(num)) return fallback;
      return Math.min(max, Math.max(min, Math.round(num)));
    }

    function normalizePinnedIds(value) {
      if (!Array.isArray(value)) return [];
      const seen = new Set();
      const result = [];
      for (const item of value) {
        if (typeof item === 'string' && item !== '' && !seen.has(item)) {
          seen.add(item);
          result.push(item);
        }
      }
      return result;
    }

    function arraysEqual(left, right) {
      if (left.length !== right.length) return false;
      for (let i = 0; i < left.length; i += 1) {
        if (left[i] !== right[i]) return false;
      }
      return true;
    }

    function readStoredPreferences() {
      try {
        if (typeof localStorage === 'undefined') return { ...DEFAULT_PREFS, pinnedSessionIds: [] };
        const raw = localStorage.getItem(PREFS_KEY);
        if (!raw) return { ...DEFAULT_PREFS, pinnedSessionIds: [] };
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            holdToSwitch: typeof parsed.holdToSwitch === 'boolean' ? parsed.holdToSwitch : DEFAULT_PREFS.holdToSwitch,
            panelOpacity: clampInt(parsed.panelOpacity, 40, 100, DEFAULT_PREFS.panelOpacity),
            blurStrength: clampInt(parsed.blurStrength, 0, 40, DEFAULT_PREFS.blurStrength),
            visibleCount: clampInt(parsed.visibleCount, MIN_VISIBLE_COUNT, MAX_VISIBLE_COUNT, DEFAULT_PREFS.visibleCount),
            pinnedSessionIds: normalizePinnedIds(parsed.pinnedSessionIds),
          };
        }
      } catch (_error) {
        // Ignore unavailable or malformed local storage and fall back to defaults.
      }
      return { ...DEFAULT_PREFS, pinnedSessionIds: [] };
    }

    function createPreferencesStore() {
      let snapshot = readStoredPreferences();
      const listeners = new Set();
      const publish = () => {
        for (const listener of [...listeners]) listener();
      };
      const persist = (next) => {
        try {
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem(PREFS_KEY, JSON.stringify(next));
          }
        } catch (_error) {
          // Best-effort persistence.
        }
      };
      const update = (patch) => {
        const next = { ...snapshot, ...patch };
        if (next.holdToSwitch === snapshot.holdToSwitch
          && next.panelOpacity === snapshot.panelOpacity
          && next.blurStrength === snapshot.blurStrength
          && next.visibleCount === snapshot.visibleCount
          && arraysEqual(next.pinnedSessionIds, snapshot.pinnedSessionIds)) return;
        snapshot = next;
        persist(snapshot);
        publish();
      };
      const onStorage = (event) => {
        if (event.key !== PREFS_KEY) return;
        const next = readStoredPreferences();
        if (next.holdToSwitch !== snapshot.holdToSwitch
          || next.panelOpacity !== snapshot.panelOpacity
          || next.blurStrength !== snapshot.blurStrength
          || next.visibleCount !== snapshot.visibleCount
          || !arraysEqual(next.pinnedSessionIds, snapshot.pinnedSessionIds)) {
          snapshot = next;
          publish();
        }
      };
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('storage', onStorage);
      }
      return {
        getSnapshot: () => snapshot,
        subscribe(listener) {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
        setHoldToSwitch(enabled) {
          update({ holdToSwitch: Boolean(enabled) });
        },
        setPanelOpacity(value) {
          update({ panelOpacity: clampInt(value, 40, 100, DEFAULT_PREFS.panelOpacity) });
        },
        setBlurStrength(value) {
          update({ blurStrength: clampInt(value, 0, 40, DEFAULT_PREFS.blurStrength) });
        },
        setVisibleCount(value) {
          update({ visibleCount: clampInt(value, MIN_VISIBLE_COUNT, MAX_VISIBLE_COUNT, DEFAULT_PREFS.visibleCount) });
        },
        togglePin(sessionId) {
          if (typeof sessionId !== 'string' || sessionId === '') return;
          const exists = snapshot.pinnedSessionIds.includes(sessionId);
          const pinnedSessionIds = exists
            ? snapshot.pinnedSessionIds.filter(id => id !== sessionId)
            : [...snapshot.pinnedSessionIds, sessionId];
          update({ pinnedSessionIds });
        },
        unpin(sessionId) {
          if (!snapshot.pinnedSessionIds.includes(sessionId)) return;
          update({ pinnedSessionIds: snapshot.pinnedSessionIds.filter(id => id !== sessionId) });
        },
        swapPin(firstId, secondId) {
          const list = snapshot.pinnedSessionIds;
          const firstIndex = list.indexOf(firstId);
          const secondIndex = list.indexOf(secondId);
          if (firstIndex < 0 || secondIndex < 0 || firstIndex === secondIndex) return;
          const next = [...list];
          next[firstIndex] = list[secondIndex];
          next[secondIndex] = list[firstIndex];
          update({ pinnedSessionIds: next });
        },
        clearPinned() {
          if (snapshot.pinnedSessionIds.length === 0) return;
          update({ pinnedSessionIds: [] });
        },
        resetAppearance() {
          update({
            panelOpacity: DEFAULT_PREFS.panelOpacity,
            blurStrength: DEFAULT_PREFS.blurStrength,
          });
        },
        dispose() {
          if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
            window.removeEventListener('storage', onStorage);
          }
          listeners.clear();
        },
      };
    }

    function createRecentTracker() {
      const order = new Map();
      let seq = 0;
      return {
        touch(id) {
          if (!id) return;
          seq += 1;
          order.set(id, seq);
        },
        snapshot() {
          return new Map(order);
        },
        clear() {
          order.clear();
          seq = 0;
        },
      };
    }

    function createSwitcherStore() {
      let snapshot = {
        open: false,
        sequence: 0,
        hold: null,
        stepOffset: 0,
        commitRequested: false,
      };
      let commitHandler = null;
      const listeners = new Set();
      const publish = () => {
        for (const listener of [...listeners]) listener();
      };
      const store = {
        getSnapshot: () => snapshot,
        subscribe(listener) {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
        open(hold = null) {
          if (snapshot.open) return;
          snapshot = {
            open: true,
            sequence: snapshot.sequence + 1,
            hold,
            stepOffset: 0,
            commitRequested: false,
          };
          publish();
        },
        trigger(hold = null) {
          if (!snapshot.open) {
            store.open(hold);
            return;
          }
          if (snapshot.hold !== null) {
            store.step(1);
            return;
          }
          store.close();
        },
        step(direction = 1) {
          if (!snapshot.open) return;
          snapshot = {
            ...snapshot,
            stepOffset: snapshot.stepOffset + (direction < 0 ? -1 : 1),
          };
          publish();
        },
        setHoldTriggerCode(code) {
          if (!snapshot.open || snapshot.hold === null || snapshot.hold.triggerCode === code) return;
          snapshot = {
            ...snapshot,
            hold: { ...snapshot.hold, triggerCode: code },
          };
          publish();
        },
        disarmHold() {
          if (!snapshot.open || snapshot.hold === null) return;
          snapshot = { ...snapshot, hold: null, commitRequested: false };
          publish();
        },
        setCommitHandler(handler) {
          commitHandler = handler;
          if (handler !== null && snapshot.open && snapshot.commitRequested) {
            snapshot = { ...snapshot, commitRequested: false };
            handler();
          }
          return () => {
            if (commitHandler === handler) commitHandler = null;
          };
        },
        commitHold() {
          if (!snapshot.open || snapshot.hold === null) return;
          if (commitHandler !== null) {
            commitHandler();
            return;
          }
          snapshot = { ...snapshot, commitRequested: true };
          publish();
        },
        close() {
          if (!snapshot.open) return;
          snapshot = {
            ...snapshot,
            open: false,
            hold: null,
            commitRequested: false,
          };
          publish();
        },
        toggle() {
          if (snapshot.open) store.close();
          else store.open(null);
        },
        dispose() {
          commitHandler = null;
          listeners.clear();
        },
      };
      return store;
    }

    function SearchIcon() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 8.75, cy: 8.75, r: 5.5, stroke: 'currentColor', strokeWidth: 1.65 }),
        h('path', { d: 'm13.2 13.2 3.8 3.8', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round' }));
    }

    function SessionIcon() {
      return h('svg', { width: 15, height: 15, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M4.5 4.25h11a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H9.2l-3.2 2.4v-2.4H4.5a2 2 0 0 1-2-2v-6.5a2 2 0 0 1 2-2Z',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinejoin: 'round',
        }),
        h('path', { d: 'M6.5 8.25h7M6.5 11.25h4.25', stroke: 'currentColor', strokeWidth: 1.45, strokeLinecap: 'round' }));
    }

    function FolderIcon() {
      return h('svg', { width: 11, height: 11, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M2.25 4.5A1.5 1.5 0 0 1 3.75 3h2.4c.42 0 .82.18 1.1.5l.65.75c.28.32.68.5 1.1.5h3.25a1.5 1.5 0 0 1 1.5 1.5v5.25a1.5 1.5 0 0 1-1.5 1.5h-8.5a1.5 1.5 0 0 1-1.5-1.5V4.5Z',
          stroke: 'currentColor',
          strokeWidth: 1.35,
          strokeLinejoin: 'round',
        }));
    }

    function ClearCircleIcon() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 8, cy: 8, r: 6.5, fill: 'currentColor', fillOpacity: 0.16 }),
        h('path', { d: 'm5.75 5.75 4.5 4.5m0-4.5-4.5 4.5', stroke: 'currentColor', strokeWidth: 1.45, strokeLinecap: 'round' }));
    }

    function CloseIcon() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'm4.25 4.25 7.5 7.5m0-7.5-7.5 7.5', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }));
    }

    function CheckIcon() {
      return h('svg', { width: 11, height: 11, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'm2.75 7.2 2.6 2.6 5.9-5.6', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function ReturnIcon() {
      return h('svg', { width: 13, height: 13, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M12.5 4.25v3a2.25 2.25 0 0 1-2.25 2.25H4.25m0 0 2.5-2.5m-2.5 2.5 2.5 2.5',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }));
    }

    function PinIcon(props) {
      const filled = Boolean(props?.filled);
      return h('svg', { width: 13, height: 13, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M9.85 2.4 13.6 6.15l-1.15 1.15-.75-.25-2.1 2.1.35 1.75-1 1-2.3-2.3-3.15 3.15-.75-.75 3.15-3.15-2.3-2.3 1-1 1.75.35 2.1-2.1-.25-.75L9.85 2.4Z',
          fill: filled ? 'currentColor' : 'none',
          fillOpacity: filled ? 0.9 : 0,
          stroke: 'currentColor',
          strokeWidth: 1.25,
          strokeLinejoin: 'round',
        }));
    }

    function ArrowUpIcon() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M8 12.25V3.75m0 0L4.5 7.25M8 3.75l3.5 3.5',
          stroke: 'currentColor',
          strokeWidth: 1.55,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }));
    }

    function ArrowDownIcon() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M8 3.75v8.5m0 0-3.5-3.5M8 12.25l3.5-3.5',
          stroke: 'currentColor',
          strokeWidth: 1.55,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }));
    }

    function HighlightText({ text, query }) {
      if (!text) return '';
      if (!query) return text;
      const lower = text.toLocaleLowerCase();
      if (lower.length !== text.length) return text;
      const parts = [];
      let cursor = 0;
      let index = lower.indexOf(query, cursor);
      if (index === -1) return text;
      while (index !== -1) {
        if (index > cursor) parts.push(text.slice(cursor, index));
        parts.push(h('mark', { key: index, className: 'dsh-ss-match' }, text.slice(index, index + query.length)));
        cursor = index + query.length;
        index = lower.indexOf(query, cursor);
      }
      if (cursor < text.length) parts.push(text.slice(cursor));
      return parts;
    }

    function formatTime(timestamp) {
      if (!Number.isFinite(timestamp) || timestamp <= 0) return '';
      const date = new Date(timestamp);
      const now = new Date();
      const sameDay = date.getFullYear() === now.getFullYear()
        && date.getMonth() === now.getMonth() && date.getDate() === now.getDate();
      return new Intl.DateTimeFormat(undefined, sameDay
        ? { hour: '2-digit', minute: '2-digit' }
        : { month: 'short', day: 'numeric' }).format(date);
    }

    function statusFor(row, status, t) {
      if (status?.pendingInteraction !== undefined) return { kind: 'waiting', label: t('waiting') };
      if (status?.running ?? row.running) return { kind: 'running', label: t('running') };
      if (status?.completionUnread) return { kind: 'done', label: t('done') };
      return null;
    }

    const SWITCHER_TABS = ['all', 'pinned', 'workspaces', 'recent'];
    const RECENT_TAB_LIMIT = 20;

    function SessionDialog(props) {
      const { store, snapshot, recentTracker, preferences, openSession, revealConversation, panelInfo, shortcutCatalog, useSessions, useWorkspaces, useSessionStatus, t } = props;
      const sessions = useSessions(value => value);
      const workspaces = useWorkspaces(value => value);
      const statuses = useSessionStatus(value => value);
      const shortcuts = useSyncExternalStore(shortcutCatalog.subscribe, shortcutCatalog.getSnapshot);
      const prefs = useSyncExternalStore(preferences.subscribe, preferences.getSnapshot);
      const panel = useSyncExternalStore(panelInfo.subscribe, panelInfo.getSnapshot);
      const isGlobalPanelActive = (panel?.activePanelId ?? null) !== null;
      const [activeTab, setActiveTab] = useState('all');
      const [query, setQuery] = useState('');
      const [error, setError] = useState('');
      const [recentOrder] = useState(() => recentTracker.snapshot());
      const [initialHold] = useState(() => snapshot.hold);
      const inputRef = useRef(null);
      const dialogRef = useRef(null);
      const rowRefs = useRef(new Map());
      const consumedOffsetRef = useRef(0);
      const navStateRef = useRef(null);

      const currentId = useMemo(() => Object.values(sessions.byId)
        .find(row => (row.retainedBy.mainView ?? 0) > 0)?.id, [sessions]);

      const pinnedIndex = useMemo(() => {
        const map = new Map();
        prefs.pinnedSessionIds.forEach((id, index) => map.set(id, index));
        return map;
      }, [prefs.pinnedSessionIds]);

      const rows = useMemo(() => {
        const archived = new Set(workspaces.archivedSessionIds);
        const workspaceBySession = new Map();
        for (const workspace of workspaces.items) {
          for (const sessionId of workspace.sessionIds) {
            if (!workspaceBySession.has(sessionId)) workspaceBySession.set(sessionId, workspace);
          }
        }
        const result = [];
        for (const id of sessions.ids) {
          const row = sessions.byId[id];
          if (row === undefined || row.origin === 'subagent' || archived.has(id)) continue;
          if (row.blank && id !== currentId) continue;
          const workspace = workspaceBySession.get(id);
          const workspaceLabel = workspace?.title || row.cwd || t('ungrouped');
          const isUngrouped = !workspace && !row.cwd;
          const workspaceKey = workspace?.workspaceId || workspace?.path || row.cwd || '__ungrouped__';
          const searchText = [row.displayTitle, row.title, row.cwd, row.id, workspace?.title, workspace?.path]
            .filter(Boolean).join('\n').toLocaleLowerCase();
          const pinRank = pinnedIndex.get(id);
          result.push({ ...row, workspaceKey, workspaceLabel, isUngrouped, searchText, pinned: pinRank !== undefined, pinRank });
        }
        result.sort((left, right) => {
          if (left.pinned !== right.pinned) return left.pinned ? -1 : 1;
          if (left.pinned && right.pinned) return left.pinRank - right.pinRank;
          const leftOrder = recentOrder.get(left.id) ?? 0;
          const rightOrder = recentOrder.get(right.id) ?? 0;
          if (leftOrder !== rightOrder) return rightOrder - leftOrder;
          return right.updatedAt - left.updatedAt || left.id.localeCompare(right.id);
        });
        return result;
      }, [sessions, workspaces, currentId, recentOrder, pinnedIndex, t]);

      const pinnedCount = useMemo(() => rows.reduce((acc, row) => acc + (row.pinned ? 1 : 0), 0), [rows]);

      const normalizedQuery = query.trim().toLocaleLowerCase();
      const searchedRows = useMemo(() => normalizedQuery === '' ? rows
        : rows.filter(row => row.searchText.includes(normalizedQuery)), [rows, normalizedQuery]);

      const { visibleRows, workspaceGroups } = useMemo(() => {
        if (activeTab === 'pinned') {
          return { visibleRows: searchedRows.filter(row => row.pinned), workspaceGroups: null };
        }
        if (activeTab === 'recent') {
          const sorted = [...searchedRows].sort((left, right) => {
            const leftOrder = recentOrder.get(left.id) ?? 0;
            const rightOrder = recentOrder.get(right.id) ?? 0;
            if (leftOrder !== rightOrder) return rightOrder - leftOrder;
            return right.updatedAt - left.updatedAt || left.id.localeCompare(right.id);
          });
          return {
            visibleRows: normalizedQuery === '' ? sorted.slice(0, RECENT_TAB_LIMIT) : sorted,
            workspaceGroups: null,
          };
        }
        if (activeTab === 'workspaces') {
          const groupsMap = new Map();
          for (const row of searchedRows) {
            let group = groupsMap.get(row.workspaceKey);
            if (group === undefined) {
              group = {
                key: row.workspaceKey,
                label: row.workspaceLabel,
                isUngrouped: row.isUngrouped,
                hasPinned: false,
                topRecent: 0,
                topUpdatedAt: 0,
                rows: [],
              };
              groupsMap.set(row.workspaceKey, group);
            }
            group.rows.push(row);
            if (row.pinned) group.hasPinned = true;
            const order = recentOrder.get(row.id) ?? 0;
            if (order > group.topRecent) group.topRecent = order;
            if (row.updatedAt > group.topUpdatedAt) group.topUpdatedAt = row.updatedAt;
          }
          const groups = [...groupsMap.values()].sort((left, right) => {
            if (left.isUngrouped !== right.isUngrouped) return left.isUngrouped ? 1 : -1;
            if (left.hasPinned !== right.hasPinned) return left.hasPinned ? -1 : 1;
            if (left.topRecent !== right.topRecent) return right.topRecent - left.topRecent;
            return right.topUpdatedAt - left.topUpdatedAt || left.label.localeCompare(right.label);
          });
          const flat = [];
          for (const group of groups) {
            for (const row of group.rows) flat.push(row);
          }
          return { visibleRows: flat, workspaceGroups: groups };
        }
        return { visibleRows: searchedRows, workspaceGroups: null };
      }, [activeTab, searchedRows, recentOrder, normalizedQuery]);

      const [activeId, setActiveId] = useState(() => {
        if (initialHold !== null && rows.length > 1) {
          const currentIndex = rows.findIndex(row => row.id === currentId);
          return rows[currentIndex >= 0 ? (currentIndex + 1) % rows.length : 0].id;
        }
        return currentId ?? rows[0]?.id ?? null;
      });
      const foundIndex = visibleRows.findIndex(row => row.id === activeId);
      const activeIndex = foundIndex >= 0 ? foundIndex : visibleRows.length > 0 ? 0 : -1;
      const activeRow = activeIndex >= 0 ? visibleRows[activeIndex] : undefined;
      const effectiveActiveId = activeRow?.id;
      const command = shortcuts.find(row => row.id === COMMAND_ID);
      const shortcutText = command?.keys.join(' ') ?? '';
      const hold = snapshot.hold;
      const holdModifierLabel = hold !== null ? formatModifierLabel(hold.modifier) : '';
      const holdTriggerLabel = hold !== null ? formatTriggerLabel(hold.triggerCode, command?.keys) : '';

      const select = (id) => {
        setError('');
        try {
          const panelCurrentlyActive = (panelInfo.getSnapshot()?.activePanelId ?? null) !== null;
          if (id !== currentId) {
            recentTracker.touch(id);
            openSession(id);
            if ((panelInfo.getSnapshot()?.activePanelId ?? null) !== null) {
              revealConversation();
            }
          } else if (panelCurrentlyActive) {
            recentTracker.touch(id);
            revealConversation();
          }
          store.close();
        } catch (reason) {
          console.error('Session switcher: open failed', reason);
          store.disarmHold();
          setError(t('openFailed'));
        }
      };

      navStateRef.current = { visibleRows, activeIndex, activeRow, select };

      useEffect(() => {
        const previous = document.activeElement;
        if (initialHold !== null) {
          if (typeof window.focus === 'function') window.focus();
          dialogRef.current?.focus({ preventScroll: true });
        } else {
          inputRef.current?.focus();
        }
        const closeOnBlur = () => store.close();
        window.addEventListener('blur', closeOnBlur);
        return () => {
          window.removeEventListener('blur', closeOnBlur);
          if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
        };
      }, [store, initialHold]);

      useEffect(() => store.setCommitHandler(() => {
        const currentState = navStateRef.current;
        if (currentState?.activeRow !== undefined) currentState.select(currentState.activeRow.id);
        else store.close();
      }), [store]);

      useEffect(() => {
        const delta = snapshot.stepOffset - consumedOffsetRef.current;
        if (delta === 0) return;
        consumedOffsetRef.current = snapshot.stepOffset;
        const currentState = navStateRef.current;
        if (!currentState || currentState.visibleRows.length === 0) return;
        const len = currentState.visibleRows.length;
        const base = currentState.activeIndex < 0 ? 0 : currentState.activeIndex;
        const next = ((base + delta) % len + len) % len;
        setActiveId(currentState.visibleRows[next].id);
      }, [snapshot.stepOffset]);

      useEffect(() => {
        if (effectiveActiveId === undefined) return;
        rowRefs.current.get(effectiveActiveId)?.scrollIntoView({ block: 'nearest' });
      }, [effectiveActiveId]);

      const onKeyDown = (event) => {
        if (event.nativeEvent?.isComposing) return;
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          store.close();
          return;
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          if (visibleRows.length === 0) return;
          const delta = event.key === 'ArrowDown' ? 1 : -1;
          const next = activeIndex < 0 ? 0 : (activeIndex + delta + visibleRows.length) % visibleRows.length;
          setActiveId(visibleRows[next].id);
          return;
        }
        if (event.key === 'Home' && visibleRows.length > 0) {
          event.preventDefault();
          setActiveId(visibleRows[0].id);
          return;
        }
        if (event.key === 'End' && visibleRows.length > 0) {
          event.preventDefault();
          setActiveId(visibleRows[visibleRows.length - 1].id);
          return;
        }
        if (event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey && event.code === 'KeyP' && activeRow !== undefined) {
          event.preventDefault();
          event.stopPropagation();
          preferences.togglePin(activeRow.id);
          setActiveId(activeRow.id);
          return;
        }
        if (event.key === 'Enter' && (event.target === inputRef.current || event.target === dialogRef.current) && activeRow !== undefined) {
          event.preventDefault();
          select(activeRow.id);
          return;
        }
        if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && query === '' && (event.target === inputRef.current || event.target === dialogRef.current)) {
          event.preventDefault();
          const idx = SWITCHER_TABS.indexOf(activeTab);
          const delta = event.key === 'ArrowRight' ? 1 : -1;
          setActiveTab(SWITCHER_TABS[(idx + delta + SWITCHER_TABS.length) % SWITCHER_TABS.length]);
          return;
        }
        if (event.key === 'Tab') {
          if (hold !== null && hold.triggerCode === 'Tab') return;
          if (event.target === inputRef.current || event.target === dialogRef.current) {
            event.preventDefault();
            const idx = SWITCHER_TABS.indexOf(activeTab);
            const delta = event.shiftKey ? -1 : 1;
            setActiveTab(SWITCHER_TABS[(idx + delta + SWITCHER_TABS.length) % SWITCHER_TABS.length]);
            return;
          }
          const focusable = dialogRef.current?.querySelectorAll('input, button:not([disabled]):not([tabindex="-1"])');
          if (focusable === undefined || focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      const renderRow = (row, index) => {
        const active = index === activeIndex;
        const current = !isGlobalPanelActive && row.id === currentId;
        const status = statusFor(row, statuses.get(row.id), t);
        return h('div', {
          role: 'option',
          id: `dsh-ss-option-${index}`,
          key: row.id,
          ref: node => {
            if (node === null) rowRefs.current.delete(row.id);
            else rowRefs.current.set(row.id, node);
          },
          className: `dsh-ss-row${active ? ' dsh-ss-row-active' : ''}${current ? ' dsh-ss-row-current' : ''}${row.pinned ? ' dsh-ss-row-pinned' : ''}`,
          'aria-selected': active,
          tabIndex: -1,
          onMouseDown: event => event.preventDefault(),
          onMouseEnter: () => setActiveId(row.id),
          onClick: () => select(row.id),
        },
        h('span', { className: 'dsh-ss-avatar' }, h(SessionIcon)),
        h('span', { className: 'dsh-ss-row-body' },
          h('span', { className: 'dsh-ss-title-line' },
            h('span', { className: 'dsh-ss-row-title' },
              h(HighlightText, { text: row.displayTitle, query: normalizedQuery })),
            current && h('span', { className: 'dsh-ss-current' }, h(CheckIcon), t('current'))),
          h('span', { className: 'dsh-ss-row-meta', title: row.cwd || row.workspaceLabel },
            h(FolderIcon),
            h('span', { className: 'dsh-ss-row-meta-text' },
              h(HighlightText, { text: row.workspaceLabel, query: normalizedQuery })))),
        h('span', { className: 'dsh-ss-row-trailing' },
          status !== null && h('span', { className: `dsh-ss-status dsh-ss-status-${status.kind}` },
            h('span', { className: 'dsh-ss-dot', 'aria-hidden': true }), status.label),
          h('span', { className: 'dsh-ss-time' }, formatTime(row.updatedAt)),
          h('button', {
            type: 'button',
            tabIndex: -1,
            className: `dsh-ss-pin-btn${row.pinned ? ' dsh-ss-pin-btn-active' : ''}`,
            'aria-label': row.pinned ? t('unpinAction') : t('pinAction'),
            'aria-pressed': row.pinned,
            title: row.pinned ? t('unpinAction') : t('pinAction'),
            onMouseDown: event => {
              event.preventDefault();
              event.stopPropagation();
            },
            onClick: event => {
              event.stopPropagation();
              preferences.togglePin(row.id);
              setActiveId(row.id);
            },
          }, h(PinIcon, { filled: row.pinned })),
          h('span', { className: 'dsh-ss-enter', 'aria-hidden': true }, h(ReturnIcon))));
      };

      let body;
      if (sessions.phase === 'pending') {
        body = h('div', { className: 'dsh-ss-empty', role: 'status' },
          h('span', { className: 'dsh-ss-spinner', 'aria-hidden': true }),
          h('div', { className: 'dsh-ss-empty-title' }, t('loading')));
      } else if (visibleRows.length === 0) {
        const isPinnedEmpty = activeTab === 'pinned' && normalizedQuery === '';
        body = h('div', { className: 'dsh-ss-empty', role: 'status' },
          h('span', { className: 'dsh-ss-empty-icon' }, isPinnedEmpty ? h(PinIcon, { filled: false }) : normalizedQuery === '' ? h(SessionIcon) : h(SearchIcon)),
          h('div', { className: 'dsh-ss-empty-title' }, isPinnedEmpty ? t('pinnedEmpty') : normalizedQuery === '' ? t('empty') : t('noMatch')),
          h('div', { className: 'dsh-ss-empty-hint' }, isPinnedEmpty
            ? t('pinnedEmptyHint', { key: IS_MAC ? '⌥P' : 'Alt+P' })
            : normalizedQuery === '' ? t('emptyHint') : t('noMatchHint')));
      } else if (workspaceGroups !== null) {
        const listItems = [];
        let flatIndex = 0;
        for (const group of workspaceGroups) {
          listItems.push(h('div', { key: `group-${group.key}`, className: 'dsh-ss-group-header', role: 'presentation' },
            h(FolderIcon),
            h('span', { className: 'dsh-ss-group-label' }, group.label),
            h('span', { className: 'dsh-ss-group-count' }, group.rows.length)));
          for (const row of group.rows) {
            listItems.push(renderRow(row, flatIndex));
            flatIndex += 1;
          }
        }
        body = h('div', { className: 'dsh-ss-list', id: 'dsh-ss-results', role: 'listbox', 'aria-label': t('command') }, listItems);
      } else {
        const listItems = [];
        for (let index = 0; index < visibleRows.length; index += 1) {
          const row = visibleRows[index];
          const prev = index > 0 ? visibleRows[index - 1] : null;
          if (activeTab === 'all' && prev !== null && prev.pinned && !row.pinned) {
            listItems.push(h('div', { key: 'dsh-ss-pin-divider', className: 'dsh-ss-pin-divider', role: 'separator' }));
          }
          listItems.push(renderRow(row, index));
        }
        body = h('div', { className: 'dsh-ss-list', id: 'dsh-ss-results', role: 'listbox', 'aria-label': t('command') }, listItems);
      }

      const maxDialogHeight = DIALOG_CHROME_HEIGHT + prefs.visibleCount * ROW_PITCH_HEIGHT;
      const dialogStyle = {
        '--dsh-ss-panel-opacity': `${prefs.panelOpacity}%`,
        '--dsh-ss-dialog-backdrop': prefs.blurStrength > 0
          ? `blur(${prefs.blurStrength}px) saturate(1.25)`
          : 'none',
        '--dsh-ss-dialog-max-height': `${maxDialogHeight}px`,
      };

      return h('div', {
        className: 'dsh-ss-mask',
        'data-window-drag-exclude': true,
        onMouseDown: event => {
          if (event.target === event.currentTarget) store.close();
        },
      },
      h('style', null, CSS),
      h('section', {
        ref: dialogRef,
        className: 'dsh-ss-dialog',
        style: dialogStyle,
        role: 'dialog',
        tabIndex: -1,
        'aria-modal': true,
        'data-shortcut-modal': 'session-switcher',
        'aria-labelledby': 'dsh-ss-title',
        onKeyDown,
      },
      h('h2', { id: 'dsh-ss-title', className: 'dsh-ss-sr-only' }, t('command')),
      h('div', { className: 'dsh-ss-search' },
        h('span', { className: 'dsh-ss-search-icon' }, h(SearchIcon)),
        h('input', {
          ref: inputRef,
          className: 'dsh-ss-input',
          value: query,
          maxLength: 200,
          role: 'combobox',
          'aria-autocomplete': 'list',
          'aria-controls': visibleRows.length > 0 ? 'dsh-ss-results' : undefined,
          'aria-expanded': true,
          'aria-activedescendant': activeIndex >= 0 ? `dsh-ss-option-${activeIndex}` : undefined,
          placeholder: t('search'),
          'aria-label': t('search'),
          onMouseDown: () => store.disarmHold(),
          onChange: event => {
            store.disarmHold();
            setQuery(event.currentTarget.value);
            setError('');
          },
        }),
        h('div', { className: 'dsh-ss-search-actions' },
          query !== ''
            ? h('button', {
              type: 'button',
              className: 'dsh-ss-icon-button dsh-ss-clear',
              onClick: () => {
                store.disarmHold();
                setQuery('');
                inputRef.current?.focus();
              },
              'aria-label': t('clear'),
              title: t('clear'),
            }, h(ClearCircleIcon))
            : shortcutText !== '' && h('kbd', { className: 'dsh-ss-shortcut', 'aria-label': shortcutText }, shortcutText),
          (query !== '' || shortcutText !== '') && h('span', { className: 'dsh-ss-divider', 'aria-hidden': true }),
          h('button', {
            type: 'button',
            className: 'dsh-ss-icon-button dsh-ss-close',
            onClick: () => store.close(),
            'aria-label': t('close'),
            title: t('close'),
          }, h(CloseIcon)))),
      h('div', { className: 'dsh-ss-tabs', role: 'tablist', 'aria-label': t('command') },
        [
          { id: 'all', label: `${t('tabAll')} (${rows.length})` },
          { id: 'pinned', label: `${t('tabPinned')} (${pinnedCount})` },
          { id: 'workspaces', label: t('tabWorkspaces') },
          { id: 'recent', label: t('tabRecent') },
        ].map(tab => h('button', {
          key: tab.id,
          type: 'button',
          role: 'tab',
          tabIndex: -1,
          'aria-selected': activeTab === tab.id,
          className: `dsh-ss-tab${activeTab === tab.id ? ' dsh-ss-tab-active' : ''}`,
          onMouseDown: event => event.preventDefault(),
          onClick: () => setActiveTab(tab.id),
        }, tab.label))),
      error !== '' && h('div', { className: 'dsh-ss-error', role: 'alert' }, error),
      body,
      h('footer', { className: 'dsh-ss-footer' },
        h('span', { className: 'dsh-ss-count' }, t('sessions', { count: visibleRows.length })),
        hold !== null
          ? h('span', { className: 'dsh-ss-hints' },
            holdTriggerLabel !== '' && h('span', null, h('kbd', null, holdTriggerLabel), t('cycle')),
            h('span', null, t('release', { key: holdModifierLabel })),
            h('span', null, h('kbd', null, 'esc'), t('cancel')))
          : h('span', { className: 'dsh-ss-hints' },
            h('span', null, h('kbd', null, '↑↓'), t('navigate')),
            h('span', { className: 'dsh-ss-hint-pin' }, h('kbd', null, IS_MAC ? '⌥P' : 'Alt+P'), t('pin')),
            h('span', null, h('kbd', null, '↵'), t('open')),
            h('span', null, h('kbd', null, 'esc'), t('esc'))))));
    }

    function Switcher(props) {
      const snapshot = useSyncExternalStore(props.store.subscribe, props.store.getSnapshot);
      const currentId = props.useSessions(value => {
        for (const row of Object.values(value.byId)) {
          if ((row.retainedBy.mainView ?? 0) > 0) return row.id;
        }
        return undefined;
      });
      useEffect(() => {
        if (currentId !== undefined) props.recentTracker.touch(currentId);
      }, [currentId, props.recentTracker]);
      if (!snapshot.open) return null;
      return h(SessionDialog, { ...props, snapshot, key: snapshot.sequence });
    }

    const CSS = `
      .dsh-ss-sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
      .dsh-ss-mask {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        box-sizing: border-box;
        padding: max(calc(var(--dsh-frame-overlay-top, 0px) + 16px), clamp(44px, 13vh, 108px)) 16px 24px;
        background: var(--dsw-alias-bg-mask-1);
        background: color-mix(in srgb, var(--dsw-alias-bg-mask-1) 65%, transparent);
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        -webkit-app-region: no-drag;
        animation: dsh-ss-fade-in 120ms ease-out;
      }
      .dsh-ss-dialog {
        display: flex;
        flex-direction: column;
        width: min(560px, 100%);
        max-height: min(var(--dsh-ss-dialog-max-height, 518px), 100%);
        min-height: 0;
        overflow: hidden;
        box-sizing: border-box;
        outline: none;
        border: 1px solid var(--dsw-alias-border-l3);
        border-radius: 14px;
        background: var(--dsw-alias-bg-base);
        background: color-mix(in srgb, var(--dsw-alias-bg-base) var(--dsh-ss-panel-opacity, 88%), transparent);
        backdrop-filter: var(--dsh-ss-dialog-backdrop, blur(16px) saturate(1.25));
        -webkit-backdrop-filter: var(--dsh-ss-dialog-backdrop, blur(16px) saturate(1.25));
        box-shadow:
          0 24px 64px -12px rgba(0, 0, 0, 0.28),
          0 8px 24px -8px rgba(0, 0, 0, 0.14),
          inset 0 0.5px 0 rgba(255, 255, 255, 0.08);
        animation: dsh-ss-dialog-in 150ms cubic-bezier(0.16, 1, 0.3, 1);
      }
      .dsh-ss-search {
        flex: none;
        display: flex;
        align-items: center;
        gap: 11px;
        height: 52px;
        padding: 0 12px 0 18px;
        box-sizing: border-box;
        border-bottom: 0.5px solid var(--dsw-alias-border-l3);
        color: var(--dsw-alias-label-tertiary);
      }
      .dsh-ss-search-icon {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--dsw-alias-label-tertiary);
        transition: color 120ms ease;
      }
      .dsh-ss-search:focus-within .dsh-ss-search-icon {
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-ss-input {
        flex: 1;
        min-width: 0;
        height: 100%;
        padding: 0;
        border: none;
        outline: none;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        font-size: 14.5px;
        line-height: 20px;
        letter-spacing: -0.01em;
      }
      .dsh-ss-input::placeholder {
        color: var(--dsw-alias-label-tertiary);
      }
      .dsh-ss-search-actions {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .dsh-ss-divider {
        width: 1px;
        height: 14px;
        background: var(--dsw-alias-border-l3);
        opacity: 0.7;
      }
      .dsh-ss-shortcut {
        flex: none;
        padding: 2px 6px;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 5px;
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 70%, transparent);
        color: var(--dsw-alias-label-tertiary);
        font-family: inherit;
        font-size: 10.5px;
        line-height: 15px;
        font-weight: 500;
        letter-spacing: 0.01em;
        white-space: nowrap;
      }
      .dsh-ss-icon-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        padding: 0;
        border: none;
        border-radius: 7px;
        background: transparent;
        color: var(--dsw-alias-label-tertiary);
        cursor: pointer;
        transition: background-color 110ms ease, color 110ms ease;
      }
      .dsh-ss-icon-button:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
      }
      .dsh-ss-icon-button:focus-visible, .dsh-ss-row:focus-visible, .dsh-ss-tab:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: -2px;
      }
      .dsh-ss-tabs {
        flex: none;
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 7px 14px;
        box-sizing: border-box;
        border-bottom: 0.5px solid var(--dsw-alias-border-l3);
        overflow-x: auto;
        scrollbar-width: none;
      }
      .dsh-ss-tabs::-webkit-scrollbar { display: none; }
      .dsh-ss-tab {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 28px;
        padding: 0 11px;
        box-sizing: border-box;
        border: 0.5px solid transparent;
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font-family: inherit;
        font-size: 12.5px;
        line-height: 18px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        cursor: pointer;
        transition: background-color 110ms ease, color 110ms ease, border-color 110ms ease, box-shadow 110ms ease;
      }
      .dsh-ss-tab:hover {
        color: var(--dsw-alias-label-primary);
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 60%, transparent);
      }
      .dsh-ss-tab-active {
        border-color: var(--dsw-alias-border-l3);
        background: var(--dsw-alias-bg-base);
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 92%, var(--dsw-alias-label-primary) 5%);
        color: var(--dsw-alias-label-primary);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), inset 0 0.5px 0 rgba(255, 255, 255, 0.08);
      }
      .dsh-ss-tab-active:hover {
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 92%, var(--dsw-alias-label-primary) 5%);
      }
      .dsh-ss-group-header {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 10px 12px 4px;
        color: var(--dsw-alias-label-tertiary);
        font-size: 11px;
        line-height: 16px;
        font-weight: 500;
        user-select: none;
      }
      .dsh-ss-group-header:first-child {
        padding-top: 4px;
      }
      .dsh-ss-group-header svg {
        flex: none;
        opacity: 0.78;
      }
      .dsh-ss-group-label {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dsh-ss-group-count {
        flex: none;
        padding: 0 5px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 70%, transparent);
        color: var(--dsw-alias-label-tertiary);
        font-size: 10px;
        line-height: 15px;
        font-variant-numeric: tabular-nums;
      }
      .dsh-ss-error {
        flex: none;
        margin: 8px 12px 0;
        padding: 7px 10px;
        border-radius: 8px;
        background: var(--dsw-alias-interactive-bg-hover);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
        color: var(--dsw-alias-state-business-primary);
        font-size: 12px;
        line-height: 17px;
      }
      .dsh-ss-list {
        flex: 1;
        min-height: 76px;
        overflow-x: hidden;
        overflow-y: auto;
        padding: 6px 8px;
        scrollbar-width: thin;
        scrollbar-color: var(--dsw-alias-border-l3) transparent;
      }
      .dsh-ss-list::-webkit-scrollbar { width: 6px; }
      .dsh-ss-list::-webkit-scrollbar-track { background: transparent; }
      .dsh-ss-list::-webkit-scrollbar-thumb {
        border-radius: 99px;
        background: var(--dsw-alias-border-l3);
      }
      .dsh-ss-row {
        position: relative;
        display: flex;
        align-items: center;
        gap: 11px;
        width: 100%;
        min-height: 52px;
        margin: 1px 0;
        padding: 7px 10px 7px 13px;
        box-sizing: border-box;
        border: none;
        border-radius: 10px;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        text-align: left;
        cursor: pointer;
        transition: background-color 80ms ease;
      }
      .dsh-ss-row::before {
        content: '';
        position: absolute;
        left: 4px;
        top: 50%;
        width: 2.5px;
        height: 20px;
        border-radius: 99px;
        background: var(--dsw-alias-state-business-primary);
        opacity: 0;
        transform: translateY(-50%) scaleY(0.5);
        transition: opacity 100ms ease, transform 120ms cubic-bezier(0.16, 1, 0.3, 1);
      }
      .dsh-ss-row-active {
        background: var(--dsw-alias-interactive-bg-hover);
      }
      .dsh-ss-row-active::before {
        opacity: 1;
        transform: translateY(-50%) scaleY(1);
      }
      .dsh-ss-avatar {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 8px;
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 70%, transparent);
        color: var(--dsw-alias-label-secondary);
        transition: background-color 100ms ease, color 100ms ease;
      }
      .dsh-ss-row-current .dsh-ss-avatar,
      .dsh-ss-row-active .dsh-ss-avatar {
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 13%, transparent);
        color: var(--dsw-alias-state-business-primary);
      }
      .dsh-ss-row-body {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-width: 0;
        gap: 2px;
      }
      .dsh-ss-title-line {
        display: flex;
        align-items: center;
        min-width: 0;
        gap: 7px;
      }
      .dsh-ss-row-title {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13.5px;
        line-height: 19px;
        font-weight: 500;
        letter-spacing: -0.005em;
      }
      .dsh-ss-match {
        padding: 0 1.5px;
        border-radius: 3px;
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);
        color: var(--dsw-alias-state-business-primary);
        font-weight: 600;
      }
      .dsh-ss-current {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 2.5px;
        padding: 1px 6px 1px 5px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
        color: var(--dsw-alias-state-business-primary);
        font-size: 10.5px;
        line-height: 15px;
        font-weight: 500;
      }
      .dsh-ss-row-meta {
        display: flex;
        align-items: center;
        gap: 4px;
        min-width: 0;
        color: var(--dsw-alias-label-tertiary);
        font-size: 11.5px;
        line-height: 16px;
      }
      .dsh-ss-row-meta svg {
        flex: none;
        opacity: 0.72;
      }
      .dsh-ss-row-meta-text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dsh-ss-row-trailing {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--dsw-alias-label-tertiary);
      }
      .dsh-ss-status {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 2px 7px;
        border-radius: 99px;
        font-size: 10.5px;
        line-height: 15px;
        font-weight: 500;
        white-space: nowrap;
      }
      .dsh-ss-status-running {
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
        color: var(--dsw-alias-state-business-primary);
      }
      .dsh-ss-status-waiting {
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #e59326) 14%, transparent);
        color: var(--dsw-alias-state-warn-label, #d98218);
      }
      .dsh-ss-status-done {
        background: color-mix(in srgb, var(--dsw-alias-label-secondary) 10%, transparent);
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-ss-dot {
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: currentColor;
      }
      .dsh-ss-status-running .dsh-ss-dot {
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 26%, transparent);
        animation: dsh-ss-pulse 1.6s ease-in-out infinite;
      }
      .dsh-ss-time {
        font-size: 11px;
        line-height: 16px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .dsh-ss-pin-divider {
        height: 0.5px;
        margin: 5px 10px 6px;
        background: var(--dsw-alias-border-l3);
        opacity: 0.7;
      }
      .dsh-ss-pin-btn {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        padding: 0;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: var(--dsw-alias-label-tertiary);
        cursor: pointer;
        opacity: 0;
        transition: opacity 100ms ease, background-color 100ms ease, color 100ms ease;
      }
      .dsh-ss-row:hover .dsh-ss-pin-btn,
      .dsh-ss-row-active .dsh-ss-pin-btn,
      .dsh-ss-pin-btn:focus-visible {
        opacity: 0.8;
      }
      .dsh-ss-pin-btn:hover {
        opacity: 1;
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
        color: var(--dsw-alias-label-primary);
      }
      .dsh-ss-pin-btn-active {
        opacity: 1 !important;
        color: var(--dsw-alias-state-business-primary);
      }
      .dsh-ss-pin-btn-active:hover {
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);
        color: var(--dsw-alias-state-business-primary);
      }
      .dsh-ss-enter {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 16px;
        color: var(--dsw-alias-label-secondary);
        opacity: 0;
        transform: translateX(-3px);
        transition: opacity 100ms ease, transform 120ms cubic-bezier(0.16, 1, 0.3, 1);
      }
      .dsh-ss-row-active .dsh-ss-enter {
        opacity: 0.78;
        transform: translateX(0);
      }
      .dsh-ss-empty {
        flex: 1;
        min-height: 168px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 6px;
        padding: 32px 24px;
        box-sizing: border-box;
        color: var(--dsw-alias-label-tertiary);
        text-align: center;
        font-size: 12.5px;
      }
      .dsh-ss-empty-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        margin-bottom: 4px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 80%, transparent);
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-ss-spinner {
        width: 18px;
        height: 18px;
        margin-bottom: 4px;
        border: 2px solid var(--dsw-alias-border-l3);
        border-top-color: var(--dsw-alias-state-business-primary);
        border-radius: 50%;
        animation: dsh-ss-spin 700ms linear infinite;
      }
      .dsh-ss-empty-title {
        color: var(--dsw-alias-label-secondary);
        font-size: 13.5px;
        font-weight: 500;
      }
      .dsh-ss-empty-hint {
        max-width: 320px;
        line-height: 19px;
      }
      .dsh-ss-footer {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        min-height: 36px;
        padding: 6px 16px;
        box-sizing: border-box;
        border-top: 0.5px solid var(--dsw-alias-border-l3);
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 40%, transparent);
        color: var(--dsw-alias-label-tertiary);
        font-size: 11px;
      }
      .dsh-ss-count {
        flex: none;
        font-variant-numeric: tabular-nums;
      }
      .dsh-ss-hints {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 12px;
      }
      .dsh-ss-hints > span {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        white-space: nowrap;
      }
      .dsh-ss-hints kbd {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 19px;
        height: 18px;
        padding: 0 5px;
        box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 5px;
        background: var(--dsw-alias-bg-base);
        box-shadow: 0 1px 0 var(--dsw-alias-border-l3);
        color: var(--dsw-alias-label-secondary);
        font-family: inherit;
        font-size: 10.5px;
        line-height: 1;
      }
      @keyframes dsh-ss-fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes dsh-ss-dialog-in {
        from { opacity: 0; transform: translateY(-6px) scale(0.985); }
        to { opacity: 1; transform: none; }
      }
      @keyframes dsh-ss-pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.45; transform: scale(0.85); }
      }
      @keyframes dsh-ss-spin {
        to { transform: rotate(360deg); }
      }
      @media (max-width: 560px) {
        .dsh-ss-mask {
          padding: max(12px, var(--dsh-frame-overlay-top, 12px)) 10px 12px;
        }
        .dsh-ss-dialog {
          max-height: 100%;
          border-radius: 12px;
        }
        .dsh-ss-search {
          height: 48px;
          padding: 0 10px 0 14px;
        }
        .dsh-ss-time,
        .dsh-ss-enter,
        .dsh-ss-shortcut,
        .dsh-ss-divider,
        .dsh-ss-hint-pin,
        .dsh-ss-hints > span:first-child { display: none; }
      }
      @media (pointer: coarse) {
        .dsh-ss-input { font-size: 16px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .dsh-ss-mask,
        .dsh-ss-dialog,
        .dsh-ss-status-running .dsh-ss-dot,
        .dsh-ss-spinner { animation: none; }
        .dsh-ss-row,
        .dsh-ss-row::before,
        .dsh-ss-avatar,
        .dsh-ss-enter,
        .dsh-ss-icon-button,
        .dsh-ss-search-icon { transition: none; }
      }
    `;

    function SettingsNavIcon(props) {
      const size = props?.size ?? 16;
      return h('svg', { width: size, height: size, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M4 4.5h9.5A2.5 2.5 0 0 1 16 7v4.5A2.5 2.5 0 0 1 13.5 14H8.5L5.5 16.5V14H4a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2Z',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M12.5 16.5H16a2 2 0 0 0 2-2V9.5',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
        }),
        h('path', {
          d: 'M5.75 8h6.5M5.75 10.75h4',
          stroke: 'currentColor',
          strokeWidth: 1.4,
          strokeLinecap: 'round',
        }));
    }

    function issueMessage(issue, t) {
      if (issue === 'reserved') return t('shortcutReserved');
      if (issue === 'unsupported-browser') return t('shortcutUnsupportedBrowser');
      if (issue === 'modifier-required') return t('shortcutNeedOneModifier');
      return t('shortcutUnsupportedKey');
    }

    function saveFailureMessage(result, allCommands, t) {
      if (result.issue) return issueMessage(result.issue, t);
      if (result.status === 'conflict') {
        const names = (result.conflicts ?? [])
          .map(id => allCommands.find(row => row.id === id)?.label ?? id)
          .join(', ');
        return t('shortcutConflict', { commands: names });
      }
      if (result.status === 'stale') return t('shortcutStale');
      if (result.status === 'not-ready') return t('shortcutNotReady');
      if (result.status === 'unreadable') return t('shortcutUnreadable');
      return t('shortcutWriteFailed');
    }

    function SettingsSection(props) {
      const { preferences, shortcutApi, sessionsSource, workspacesSource, t } = props;
      const prefs = useSyncExternalStore(preferences.subscribe, preferences.getSnapshot);
      const catalog = useSyncExternalStore(shortcutApi.catalog.subscribe, shortcutApi.catalog.getSnapshot);
      const fixedCatalog = useSyncExternalStore(shortcutApi.fixedCatalog.subscribe, shortcutApi.fixedCatalog.getSnapshot);
      const config = useSyncExternalStore(shortcutApi.config.subscribe, shortcutApi.config.getSnapshot);
      const sessions = useSyncExternalStore(sessionsSource.subscribe, sessionsSource.getSnapshot);
      const workspaces = useSyncExternalStore(workspacesSource.subscribe, workspacesSource.getSnapshot);

      const [isRecording, setIsRecording] = useState(false);
      const [previewModifier, setPreviewModifier] = useState(null);
      const [busy, setBusy] = useState(false);
      const [feedback, setFeedback] = useState(null);
      const latestRef = useRef(null);
      const mountedRef = useRef(true);

      const entry = catalog.find(row => row.id === COMMAND_ID);
      const binding = entry?.binding ?? null;
      const keys = entry?.keys ?? [];
      const shortcutText = keys.join(' ');
      const isSingleModBinding = binding !== null
        && binding.secondCode === undefined
        && Array.isArray(binding.modifiers)
        && binding.modifiers.length === 1;
      const modLabel = isSingleModBinding
        ? formatModifierLabel(binding.modifiers[0], shortcutApi.platform)
        : '';
      const triggerLabel = isSingleModBinding
        ? formatTriggerLabel(binding.code, keys)
        : '';

      useEffect(() => {
        mountedRef.current = true;
        return () => { mountedRef.current = false; };
      }, []);

      const applyEdit = async (operation, successKey) => {
        if (busy) return;
        const currentConfig = shortcutApi.config.getSnapshot();
        if (currentConfig.status !== 'ready') {
          setFeedback({
            kind: 'error',
            text: currentConfig.status === 'loading' ? t('shortcutNotReady') : t('shortcutUnreadable'),
          });
          return;
        }
        setBusy(true);
        try {
          const result = await shortcutApi.edit(operation, currentConfig.revision);
          if (!mountedRef.current) return;
          if (result.status === 'saved') {
            setIsRecording(false);
            setPreviewModifier(null);
            setFeedback({ kind: 'success', text: t(successKey) });
          } else {
            const allCommands = [
              ...shortcutApi.catalog.getSnapshot(),
              ...shortcutApi.fixedCatalog.getSnapshot(),
            ];
            setFeedback({ kind: 'error', text: saveFailureMessage(result, allCommands, t) });
          }
        } catch (reason) {
          console.error('Session switcher: shortcut edit failed', reason);
          if (mountedRef.current) {
            setFeedback({ kind: 'error', text: t('shortcutWriteFailed') });
          }
        } finally {
          if (mountedRef.current) setBusy(false);
        }
      };

      latestRef.current = { catalog, fixedCatalog, config, busy, applyEdit, t };

      useEffect(() => {
        if (!isRecording) return undefined;
        let disposed = false;
        void Promise.resolve(shortcutApi.recording(true)).catch(() => {});

        const stop = () => {
          if (disposed) return;
          setIsRecording(false);
          setPreviewModifier(null);
        };

        const onKeyDown = (event) => {
          if (event.isComposing || event.key === 'Dead' || event.getModifierState?.('AltGraph')) return;
          if (event.key === 'Escape' && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
            event.preventDefault();
            event.stopPropagation();
            stop();
            return;
          }
          event.preventDefault();
          event.stopPropagation();
          const state = latestRef.current;
          if (!state || state.busy || event.repeat) return;

          const modKey = modifierFromEventKey(event);
          const mods = getPressedModifiersFromEvent(event);
          if (modKey !== null) {
            if (mods.length === 1) {
              setPreviewModifier(mods[0]);
              setFeedback(null);
            } else if (mods.length > 1) {
              setPreviewModifier(null);
              setFeedback({ kind: 'error', text: state.t('shortcutTooManyModifiers') });
            }
            return;
          }

          setPreviewModifier(null);
          if (mods.length === 0) {
            setFeedback({ kind: 'error', text: state.t('shortcutNeedOneModifier') });
            return;
          }
          if (mods.length > 1) {
            setFeedback({ kind: 'error', text: state.t('shortcutTooManyModifiers') });
            return;
          }

          const candidate = { code: event.code, modifiers: [mods[0]] };
          let described;
          try {
            described = shortcutApi.describeBinding(candidate);
          } catch (_error) {
            setFeedback({ kind: 'error', text: state.t('shortcutUnsupportedKey') });
            return;
          }
          if (described.issue !== null) {
            setFeedback({ kind: 'error', text: issueMessage(described.issue, state.t) });
            return;
          }
          const allCommands = [...state.catalog, ...state.fixedCatalog];
          const conflictNames = described.conflicts
            .filter(id => id !== COMMAND_ID)
            .map(id => allCommands.find(row => row.id === id)?.label ?? id);
          if (conflictNames.length > 0) {
            setFeedback({ kind: 'error', text: state.t('shortcutConflict', { commands: conflictNames.join(', ') }) });
            return;
          }
          void state.applyEdit({ type: 'set', id: COMMAND_ID, binding: candidate }, 'shortcutSaved');
        };

        const onKeyUp = (event) => {
          const mods = getPressedModifiersFromEvent(event);
          setPreviewModifier(mods.length === 1 ? mods[0] : null);
        };

        window.addEventListener('keydown', onKeyDown, true);
        window.addEventListener('keyup', onKeyUp, true);
        window.addEventListener('blur', stop);
        return () => {
          disposed = true;
          window.removeEventListener('keydown', onKeyDown, true);
          window.removeEventListener('keyup', onKeyUp, true);
          window.removeEventListener('blur', stop);
          void Promise.resolve(shortcutApi.recording(false)).catch(() => {});
        };
      }, [isRecording, shortcutApi]);

      const pinnedItems = useMemo(() => {
        const archived = new Set(workspaces?.archivedSessionIds ?? []);
        const workspaceBySession = new Map();
        for (const workspace of (workspaces?.items ?? [])) {
          for (const sessionId of workspace.sessionIds) {
            if (!workspaceBySession.has(sessionId)) workspaceBySession.set(sessionId, workspace);
          }
        }
        const byId = sessions?.byId ?? {};
        const items = [];
        for (const id of prefs.pinnedSessionIds) {
          const row = byId[id];
          if (row === undefined || row.origin === 'subagent' || archived.has(id)) continue;
          const workspace = workspaceBySession.get(id);
          items.push({
            id,
            title: row.displayTitle || row.title || id,
            workspaceLabel: workspace?.title || row.cwd || t('ungrouped'),
          });
        }
        return items;
      }, [prefs.pinnedSessionIds, sessions, workspaces, t]);

      const previewLabel = previewModifier !== null
        ? `${formatModifierLabel(previewModifier, shortcutApi.platform)} + …`
        : t('shortcutRecording');
      const pinShortcutLabel = shortcutApi.platform === 'macos' ? '⌥P' : 'Alt+P';

      return h('div', { className: 'dsh-ss-settings' },
        h('style', null, SETTINGS_CSS),
        h('div', { className: 'dsh-ss-settings-head' },
          h('div', { className: 'dsh-ss-settings-title' }, t('settingsNav')),
          h('div', { className: 'dsh-ss-settings-desc' }, t('settingsDescription'))),

        h('div', { className: 'dsh-ss-settings-row' },
          h('div', { className: 'dsh-ss-settings-info' },
            h('div', { className: 'dsh-ss-settings-label' }, t('shortcutTitle')),
            h('div', { className: 'dsh-ss-settings-hint' }, t('shortcutHint')),
            feedback !== null && h('div', {
              className: `dsh-ss-settings-feedback dsh-ss-settings-feedback-${feedback.kind}`,
              role: feedback.kind === 'error' ? 'alert' : 'status',
            }, feedback.text)),
          h('div', { className: 'dsh-ss-settings-control' },
            isRecording
              ? h('div', { className: 'dsh-ss-recorder-group' },
                h('div', { className: 'dsh-ss-recorder-active', role: 'status' },
                  h('span', { className: 'dsh-ss-recorder-dot', 'aria-hidden': true }),
                  h('span', null, previewLabel)),
                h('button', {
                  type: 'button',
                  className: 'dsh-ss-btn dsh-ss-btn-ghost',
                  disabled: busy,
                  onClick: () => {
                    setIsRecording(false);
                    setPreviewModifier(null);
                  },
                }, t('shortcutCancel')))
              : h('div', { className: 'dsh-ss-recorder-group' },
                h('button', {
                  type: 'button',
                  className: 'dsh-ss-shortcut-trigger',
                  disabled: busy || config.status !== 'ready',
                  onClick: () => {
                    setFeedback(null);
                    setPreviewModifier(null);
                    setIsRecording(true);
                  },
                  title: t('shortcutRecord'),
                },
                keys.length > 0
                  ? h('span', { className: 'dsh-ss-keycaps' },
                    keys.map((key, index) => h('kbd', { key: `${key}-${index}`, className: 'dsh-ss-keycap' }, key)))
                  : h('span', { className: 'dsh-ss-unbound' }, t('shortcutUnbound')),
                h('span', { className: 'dsh-ss-edit-tag' }, t('shortcutRecord'))),
                entry?.modified && h('button', {
                  type: 'button',
                  className: 'dsh-ss-btn dsh-ss-btn-ghost',
                  disabled: busy,
                  onClick: () => {
                    setFeedback(null);
                    void applyEdit({ type: 'reset', id: COMMAND_ID }, 'shortcutResetDone');
                  },
                }, t('shortcutReset'))))),

        HOLD_TO_SWITCH_FEATURE && h('div', { className: 'dsh-ss-settings-row' },
          h('div', { className: 'dsh-ss-settings-info' },
            h('div', { className: 'dsh-ss-settings-label' }, t('holdTitle')),
            h('div', { className: 'dsh-ss-settings-hint' }, t('holdHint')),
            prefs.holdToSwitch && !isSingleModBinding && h('div', {
              className: 'dsh-ss-settings-note',
            }, t('holdSingleModNotice'))),
          h('div', { className: 'dsh-ss-settings-control' },
            h('button', {
              type: 'button',
              role: 'switch',
              'aria-checked': prefs.holdToSwitch,
              'aria-label': t('holdTitle'),
              className: `dsh-ss-switch${prefs.holdToSwitch ? ' dsh-ss-switch-on' : ''}`,
              onClick: () => preferences.setHoldToSwitch(!prefs.holdToSwitch),
            }, h('span', { className: 'dsh-ss-switch-thumb', 'aria-hidden': true })))),

        h('div', { className: 'dsh-ss-settings-row dsh-ss-settings-row-stack' },
          h('div', { className: 'dsh-ss-settings-row-top' },
            h('div', { className: 'dsh-ss-settings-info' },
              h('div', { className: 'dsh-ss-settings-label' }, t('sizeTitle')),
              h('div', { className: 'dsh-ss-settings-hint' }, t('sizeHint'))),
            prefs.visibleCount !== DEFAULT_PREFS.visibleCount
              && h('button', {
                type: 'button',
                className: 'dsh-ss-btn dsh-ss-btn-ghost',
                onClick: () => preferences.setVisibleCount(DEFAULT_PREFS.visibleCount),
              }, t('sizeReset'))),
          h('div', { className: 'dsh-ss-size-controls' },
            h('div', { className: 'dsh-ss-size-slider-wrap' },
              h('input', {
                type: 'range',
                className: 'dsh-ss-range',
                min: MIN_VISIBLE_COUNT,
                max: MAX_VISIBLE_COUNT,
                step: 1,
                value: prefs.visibleCount,
                'aria-label': t('sizeTitle'),
                style: { '--dsh-ss-progress': `${((prefs.visibleCount - MIN_VISIBLE_COUNT) / (MAX_VISIBLE_COUNT - MIN_VISIBLE_COUNT)) * 100}%` },
                onChange: event => preferences.setVisibleCount(event.currentTarget.value),
              }),
              h('span', { className: 'dsh-ss-slider-val dsh-ss-size-val' }, t('sizeRows', { count: prefs.visibleCount }))),
            h('div', { className: 'dsh-ss-size-presets', role: 'group', 'aria-label': t('sizeTitle') },
              VISIBLE_COUNT_PRESETS.map(count => h('button', {
                key: count,
                type: 'button',
                className: `dsh-ss-size-preset${prefs.visibleCount === count ? ' dsh-ss-size-preset-active' : ''}`,
                'aria-pressed': prefs.visibleCount === count,
                onClick: () => preferences.setVisibleCount(count),
              }, count))))),

        h('div', { className: 'dsh-ss-settings-row dsh-ss-settings-row-stack' },
          h('div', { className: 'dsh-ss-settings-row-top' },
            h('div', { className: 'dsh-ss-settings-info' },
              h('div', { className: 'dsh-ss-settings-label' }, t('appearanceTitle')),
              h('div', { className: 'dsh-ss-settings-hint' }, t('appearanceHint'))),
            (prefs.panelOpacity !== DEFAULT_PREFS.panelOpacity || prefs.blurStrength !== DEFAULT_PREFS.blurStrength)
              && h('button', {
                type: 'button',
                className: 'dsh-ss-btn dsh-ss-btn-ghost',
                onClick: () => preferences.resetAppearance(),
              }, t('appearanceReset'))),
          h('div', { className: 'dsh-ss-sliders' },
            h('label', { className: 'dsh-ss-slider-item' },
              h('span', { className: 'dsh-ss-slider-head' },
                h('span', { className: 'dsh-ss-slider-name' }, t('opacityLabel')),
                h('span', { className: 'dsh-ss-slider-val' }, `${prefs.panelOpacity}%`)),
              h('input', {
                type: 'range',
                className: 'dsh-ss-range',
                min: 40,
                max: 100,
                step: 1,
                value: prefs.panelOpacity,
                'aria-label': t('opacityLabel'),
                style: { '--dsh-ss-progress': `${((prefs.panelOpacity - 40) / 60) * 100}%` },
                onChange: event => preferences.setPanelOpacity(event.currentTarget.value),
              })),
            h('label', { className: 'dsh-ss-slider-item' },
              h('span', { className: 'dsh-ss-slider-head' },
                h('span', { className: 'dsh-ss-slider-name' }, t('blurLabel')),
                h('span', { className: 'dsh-ss-slider-val' }, prefs.blurStrength === 0 ? t('blurOff') : `${prefs.blurStrength}px`)),
              h('input', {
                type: 'range',
                className: 'dsh-ss-range',
                min: 0,
                max: 40,
                step: 1,
                value: prefs.blurStrength,
                'aria-label': t('blurLabel'),
                style: { '--dsh-ss-progress': `${(prefs.blurStrength / 40) * 100}%` },
                onChange: event => preferences.setBlurStrength(event.currentTarget.value),
              }))),
          h('div', { className: 'dsh-ss-glass-stage', 'aria-hidden': true },
            h('div', { className: 'dsh-ss-glass-orb dsh-ss-glass-orb-1' }),
            h('div', { className: 'dsh-ss-glass-orb dsh-ss-glass-orb-2' }),
            h('div', { className: 'dsh-ss-glass-lines' },
              h('span', { style: { width: '68%' } }),
              h('span', { style: { width: '92%' } }),
              h('span', { style: { width: '54%' } }),
              h('span', { style: { width: '80%' } })),
            h('div', {
              className: 'dsh-ss-glass-card',
              style: {
                '--dsh-ss-panel-opacity': `${prefs.panelOpacity}%`,
                '--dsh-ss-dialog-backdrop': prefs.blurStrength > 0
                  ? `blur(${prefs.blurStrength}px) saturate(1.25)`
                  : 'none',
              },
            },
            h('span', { className: 'dsh-ss-glass-card-icon' }, h(SessionIcon)),
            h('span', { className: 'dsh-ss-glass-card-text' },
              h('span', { className: 'dsh-ss-glass-card-title' }, t('glassPreviewSample')),
              h('span', { className: 'dsh-ss-glass-card-sub' }, t('glassPreviewSub'))),
            h('span', { className: 'dsh-ss-glass-card-pill' }, `${prefs.panelOpacity}% · ${prefs.blurStrength}px`)))),

        h('div', { className: 'dsh-ss-settings-row dsh-ss-settings-row-stack' },
          h('div', { className: 'dsh-ss-settings-row-top' },
            h('div', { className: 'dsh-ss-settings-info' },
              h('div', { className: 'dsh-ss-settings-label' }, t('pinnedTitle')),
              h('div', { className: 'dsh-ss-settings-hint' }, t('pinnedHint', { key: pinShortcutLabel }))),
            prefs.pinnedSessionIds.length > 0 && h('button', {
              type: 'button',
              className: 'dsh-ss-btn dsh-ss-btn-ghost',
              onClick: () => preferences.clearPinned(),
            }, t('pinnedClear'))),
          pinnedItems.length === 0
            ? h('div', { className: 'dsh-ss-pinned-empty' }, t('pinnedEmpty'))
            : h('div', { className: 'dsh-ss-pinned-list' },
              pinnedItems.map((item, index) => h('div', { key: item.id, className: 'dsh-ss-pinned-item' },
                h('span', { className: 'dsh-ss-pinned-order' }, index + 1),
                h('span', { className: 'dsh-ss-pinned-body' },
                  h('span', { className: 'dsh-ss-pinned-title' }, item.title),
                  h('span', { className: 'dsh-ss-pinned-meta' }, item.workspaceLabel)),
                h('span', { className: 'dsh-ss-pinned-actions' },
                  pinnedItems.length > 1 && h('button', {
                    type: 'button',
                    className: 'dsh-ss-pinned-action',
                    disabled: index === 0,
                    'aria-label': t('moveUp'),
                    title: t('moveUp'),
                    onClick: () => preferences.swapPin(item.id, pinnedItems[index - 1].id),
                  }, h(ArrowUpIcon)),
                  pinnedItems.length > 1 && h('button', {
                    type: 'button',
                    className: 'dsh-ss-pinned-action',
                    disabled: index === pinnedItems.length - 1,
                    'aria-label': t('moveDown'),
                    title: t('moveDown'),
                    onClick: () => preferences.swapPin(item.id, pinnedItems[index + 1].id),
                  }, h(ArrowDownIcon)),
                  h('button', {
                    type: 'button',
                    className: 'dsh-ss-pinned-action',
                    'aria-label': t('unpinAction'),
                    title: t('unpinAction'),
                    onClick: () => preferences.unpin(item.id),
                  }, h(CloseIcon))))))),

        h('div', { className: 'dsh-ss-settings-preview' },
          h('div', { className: 'dsh-ss-preview-title' }, t('previewTitle')),
          HOLD_TO_SWITCH_FEATURE && prefs.holdToSwitch && isSingleModBinding
            ? h('ul', { className: 'dsh-ss-preview-list' },
              h('li', null, t('previewHoldLine1', { mod: modLabel, trigger: triggerLabel })),
              h('li', null, t('previewHoldLine2', { mod: modLabel })),
              h('li', null, t('previewHoldLine3')))
            : h('ul', { className: 'dsh-ss-preview-list' },
              h('li', null, t('previewSearchLine1', { shortcut: shortcutText || t('shortcutUnbound') })),
              h('li', null, t('previewSearchLine2', { shortcut: shortcutText || t('shortcutUnbound') })))));
    }

    const SETTINGS_CSS = `
      .dsh-ss-settings {
        display: flex;
        flex-direction: column;
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
      }
      .dsh-ss-settings-head {
        padding-bottom: 16px;
        border-bottom: 0.5px solid var(--dsw-alias-border-l2);
      }
      .dsh-ss-settings-title {
        font-size: 15px;
        line-height: 22px;
        font-weight: 600;
        color: var(--dsw-alias-label-primary);
      }
      .dsh-ss-settings-desc {
        margin-top: 4px;
        font-size: 12px;
        line-height: 18px;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-ss-settings-row {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 24px;
        padding: 16px 0;
        border-bottom: 0.5px solid var(--dsw-alias-border-l2);
      }
      .dsh-ss-settings-info {
        flex: 1;
        min-width: 0;
      }
      .dsh-ss-settings-label {
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
        color: var(--dsw-alias-label-primary);
      }
      .dsh-ss-settings-hint {
        margin-top: 4px;
        font-size: 12px;
        line-height: 18px;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-ss-settings-note {
        margin-top: 8px;
        padding: 6px 10px;
        border-radius: 7px;
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #e59326) 12%, transparent);
        color: var(--dsw-alias-state-warn-label, #d98218);
        font-size: 12px;
        line-height: 17px;
      }
      .dsh-ss-settings-feedback {
        margin-top: 8px;
        font-size: 12px;
        line-height: 17px;
      }
      .dsh-ss-settings-feedback-error {
        color: var(--dsw-alias-state-error-primary, #e5484d);
      }
      .dsh-ss-settings-feedback-success {
        color: var(--dsw-alias-state-business-primary);
      }
      .dsh-ss-settings-control {
        flex: none;
        display: flex;
        align-items: center;
        padding-top: 1px;
      }
      .dsh-ss-recorder-group {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .dsh-ss-shortcut-trigger {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 32px;
        padding: 0 10px;
        box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 8px;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        font-size: 12px;
        cursor: pointer;
        transition: border-color 120ms ease, background-color 120ms ease;
      }
      .dsh-ss-shortcut-trigger:hover:not(:disabled) {
        border-color: var(--dsw-alias-state-business-primary);
        background: var(--dsw-alias-interactive-bg-hover);
      }
      .dsh-ss-shortcut-trigger:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .dsh-ss-shortcut-trigger:focus-visible,
      .dsh-ss-btn:focus-visible,
      .dsh-ss-switch:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 2px;
      }
      .dsh-ss-keycaps {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .dsh-ss-keycap {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 20px;
        height: 20px;
        padding: 0 6px;
        box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 5px;
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 65%, transparent);
        box-shadow: 0 1px 0 var(--dsw-alias-border-l3);
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        font-size: 11px;
        line-height: 1;
        font-weight: 500;
      }
      .dsh-ss-unbound {
        color: var(--dsw-alias-label-tertiary);
        font-size: 12px;
      }
      .dsh-ss-edit-tag {
        color: var(--dsw-alias-label-tertiary);
        font-size: 11.5px;
      }
      .dsh-ss-shortcut-trigger:hover:not(:disabled) .dsh-ss-edit-tag {
        color: var(--dsw-alias-state-business-primary);
      }
      .dsh-ss-recorder-active {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        height: 32px;
        padding: 0 12px;
        box-sizing: border-box;
        border: 1px solid var(--dsw-alias-state-business-primary);
        border-radius: 8px;
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
        color: var(--dsw-alias-state-business-primary);
        font-size: 12px;
        font-weight: 500;
        white-space: nowrap;
      }
      .dsh-ss-recorder-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: currentColor;
        animation: dsh-ss-rec-pulse 1.4s ease-in-out infinite;
      }
      @keyframes dsh-ss-rec-pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.4; transform: scale(0.85); }
      }
      .dsh-ss-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        padding: 0 10px;
        box-sizing: border-box;
        border: none;
        border-radius: 7px;
        font-family: inherit;
        font-size: 12px;
        cursor: pointer;
        transition: background-color 110ms ease, color 110ms ease;
      }
      .dsh-ss-btn-ghost {
        background: transparent;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-ss-btn-ghost:hover:not(:disabled) {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
      }
      .dsh-ss-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .dsh-ss-switch {
        position: relative;
        flex: none;
        width: 38px;
        height: 22px;
        padding: 2px;
        box-sizing: border-box;
        border: none;
        border-radius: 99px;
        background: var(--dsw-alias-border-l3);
        cursor: pointer;
        transition: background-color 140ms ease;
      }
      .dsh-ss-switch-on {
        background: var(--dsw-alias-state-business-primary);
      }
      .dsh-ss-switch-thumb {
        display: block;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
        transform: translateX(0);
        transition: transform 150ms cubic-bezier(0.16, 1, 0.3, 1);
      }
      .dsh-ss-switch-on .dsh-ss-switch-thumb {
        transform: translateX(16px);
      }
      .dsh-ss-settings-row-stack {
        flex-direction: column;
        align-items: stretch;
        gap: 14px;
      }
      .dsh-ss-settings-row-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
      }
      .dsh-ss-sliders {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px 20px;
      }
      .dsh-ss-size-controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
      }
      .dsh-ss-size-slider-wrap {
        flex: 1;
        min-width: 180px;
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .dsh-ss-size-val {
        flex: none;
        min-width: 48px;
        text-align: center;
      }
      .dsh-ss-size-presets {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .dsh-ss-size-preset {
        min-width: 30px;
        height: 26px;
        padding: 0 8px;
        box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 7px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        transition: background-color 110ms ease, border-color 110ms ease, color 110ms ease;
      }
      .dsh-ss-size-preset:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
      }
      .dsh-ss-size-preset-active {
        border-color: var(--dsw-alias-state-business-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 13%, transparent);
        color: var(--dsw-alias-state-business-primary);
      }
      .dsh-ss-size-preset:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 1px;
      }
      .dsh-ss-slider-item {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
      }
      .dsh-ss-slider-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .dsh-ss-slider-name {
        font-size: 12.5px;
        line-height: 18px;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-ss-slider-val {
        padding: 1px 6px;
        border-radius: 5px;
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 80%, transparent);
        color: var(--dsw-alias-label-primary);
        font-size: 11.5px;
        line-height: 16px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
      .dsh-ss-range {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 4px;
        margin: 6px 0;
        border-radius: 99px;
        background: linear-gradient(
          to right,
          var(--dsw-alias-state-business-primary) 0%,
          var(--dsw-alias-state-business-primary) var(--dsh-ss-progress, 50%),
          var(--dsw-alias-border-l3) var(--dsh-ss-progress, 50%),
          var(--dsw-alias-border-l3) 100%
        );
        outline: none;
        cursor: pointer;
      }
      .dsh-ss-range::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 1.5px solid var(--dsw-alias-state-business-primary);
        background: var(--dsw-alias-bg-base);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
        cursor: pointer;
        transition: transform 110ms ease;
      }
      .dsh-ss-range::-webkit-slider-thumb:hover {
        transform: scale(1.12);
      }
      .dsh-ss-range::-moz-range-thumb {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 1.5px solid var(--dsw-alias-state-business-primary);
        background: var(--dsw-alias-bg-base);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
        cursor: pointer;
      }
      .dsh-ss-range:focus-visible::-webkit-slider-thumb {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 2px;
      }
      .dsh-ss-glass-stage {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 92px;
        padding: 12px 16px;
        box-sizing: border-box;
        overflow: hidden;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 10px;
        background: var(--dsw-alias-bg-base);
      }
      .dsh-ss-glass-orb {
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
      }
      .dsh-ss-glass-orb-1 {
        left: 10%;
        top: -18px;
        width: 96px;
        height: 96px;
        background: radial-gradient(circle, rgba(99, 215, 176, 0.7), rgba(99, 215, 176, 0) 70%);
      }
      .dsh-ss-glass-orb-2 {
        right: 12%;
        bottom: -24px;
        width: 112px;
        height: 112px;
        background: radial-gradient(circle, rgba(102, 132, 244, 0.72), rgba(102, 132, 244, 0) 70%);
      }
      .dsh-ss-glass-lines {
        position: absolute;
        inset: 12px 18px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        pointer-events: none;
      }
      .dsh-ss-glass-lines > span {
        display: block;
        height: 7px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent);
      }
      .dsh-ss-glass-card {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 10px;
        width: min(360px, 100%);
        padding: 10px 13px;
        box-sizing: border-box;
        border: 1px solid var(--dsw-alias-border-l3);
        border-radius: 11px;
        background: var(--dsw-alias-bg-base);
        background: color-mix(in srgb, var(--dsw-alias-bg-base) var(--dsh-ss-panel-opacity, 88%), transparent);
        backdrop-filter: var(--dsh-ss-dialog-backdrop, blur(16px) saturate(1.25));
        -webkit-backdrop-filter: var(--dsh-ss-dialog-backdrop, blur(16px) saturate(1.25));
        box-shadow: 0 10px 26px -6px rgba(0, 0, 0, 0.2), inset 0 0.5px 0 rgba(255, 255, 255, 0.12);
      }
      .dsh-ss-glass-card-icon {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 7px;
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);
        color: var(--dsw-alias-state-business-primary);
      }
      .dsh-ss-glass-card-text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 1px;
      }
      .dsh-ss-glass-card-title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12.5px;
        line-height: 17px;
        font-weight: 500;
        color: var(--dsw-alias-label-primary);
      }
      .dsh-ss-glass-card-sub {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 11px;
        line-height: 15px;
        color: var(--dsw-alias-label-tertiary);
      }
      .dsh-ss-glass-card-pill {
        flex: none;
        padding: 2px 7px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 80%, transparent);
        color: var(--dsw-alias-label-secondary);
        font-size: 10.5px;
        line-height: 15px;
        font-variant-numeric: tabular-nums;
      }
      @media (max-width: 520px) {
        .dsh-ss-sliders { grid-template-columns: 1fr; }
      }
      .dsh-ss-pinned-empty {
        padding: 12px 14px;
        border: 0.5px dashed var(--dsw-alias-border-l3);
        border-radius: 9px;
        color: var(--dsw-alias-label-tertiary);
        font-size: 12px;
        line-height: 18px;
      }
      .dsh-ss-pinned-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .dsh-ss-pinned-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px 8px 12px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 9px;
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 35%, transparent);
      }
      .dsh-ss-pinned-order {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
        color: var(--dsw-alias-state-business-primary);
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .dsh-ss-pinned-body {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 1px;
      }
      .dsh-ss-pinned-title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13px;
        line-height: 18px;
        font-weight: 500;
        color: var(--dsw-alias-label-primary);
      }
      .dsh-ss-pinned-meta {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 11.5px;
        line-height: 16px;
        color: var(--dsw-alias-label-tertiary);
      }
      .dsh-ss-pinned-actions {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      .dsh-ss-pinned-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        padding: 0;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: var(--dsw-alias-label-tertiary);
        cursor: pointer;
        transition: background-color 100ms ease, color 100ms ease;
      }
      .dsh-ss-pinned-action:hover:not(:disabled) {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
      }
      .dsh-ss-pinned-action:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
      .dsh-ss-pinned-action:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: -2px;
      }
      .dsh-ss-settings-preview {
        margin-top: 18px;
        padding: 13px 15px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 10px;
        background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 45%, transparent);
      }
      .dsh-ss-preview-title {
        font-size: 12px;
        line-height: 17px;
        font-weight: 600;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-ss-preview-list {
        margin: 8px 0 0;
        padding-left: 16px;
        display: flex;
        flex-direction: column;
        gap: 5px;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      @media (prefers-reduced-motion: reduce) {
        .dsh-ss-recorder-dot { animation: none; }
        .dsh-ss-switch,
        .dsh-ss-switch-thumb,
        .dsh-ss-shortcut-trigger,
        .dsh-ss-btn { transition: none; }
      }
    `;

    return {
      inject: ['slots', 'sessions', 'workspaces', 'uiWorkspace', 'layout', 'shortcuts', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'session-switcher: dictionaries');
        const t = ctx.locale.bind(NS);
        const store = createSwitcherStore();
        const recentTracker = createRecentTracker();
        const preferences = createPreferencesStore();
        const shortcutCatalog = {
          getSnapshot: () => ctx.shortcuts.catalog.getSnapshot(),
          subscribe: listener => ctx.shortcuts.catalog.subscribe(listener),
        };
        const shortcutApi = {
          platform: ctx.shortcuts.platform,
          runtime: ctx.shortcuts.runtime,
          catalog: shortcutCatalog,
          fixedCatalog: {
            getSnapshot: () => ctx.shortcuts.fixedCatalog.getSnapshot(),
            subscribe: listener => ctx.shortcuts.fixedCatalog.subscribe(listener),
          },
          config: {
            getSnapshot: () => ctx.shortcuts.config.getSnapshot(),
            subscribe: listener => ctx.shortcuts.config.subscribe(listener),
          },
          describeBinding: binding => ctx.shortcuts.describeBinding(binding),
          edit: (operation, revision) => ctx.shortcuts.edit(operation, revision),
          recording: active => ctx.shortcuts.recording(active),
        };
        const pressedModifiers = new Set();
        const lastModifierDownAt = new Map();
        const lastModifierReleaseAt = new Map();
        let lastTriggerKeyDown = null;
        let shortcutHandledEvent = null;
        let lastShortcutRunAt = -Infinity;
        let holdOpenedAt = -Infinity;
        const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

        const syncModifiersFromEvent = (event) => {
          for (const name of MODIFIER_NAMES) {
            if (event[MODIFIER_META[name].prop]) pressedModifiers.add(name);
            else pressedModifiers.delete(name);
          }
        };

        const resolveCatalogHoldSpec = () => {
          const entry = ctx.shortcuts.catalog.getSnapshot().find(row => row.id === COMMAND_ID);
          const binding = entry?.binding;
          if (binding && binding.secondCode === undefined && Array.isArray(binding.modifiers) && binding.modifiers.length === 1) {
            const modifier = binding.modifiers[0];
            if (Object.hasOwn(MODIFIER_META, modifier)) {
              return { modifier, triggerCode: binding.code || null };
            }
          }
          return null;
        };

        const resolveHoldSpec = (event) => {
          if (!HOLD_TO_SWITCH_FEATURE || !preferences.getSnapshot().holdToSwitch) return null;
          if (event) {
            const mods = getPressedModifiersFromEvent(event);
            const modKey = modifierFromEventKey(event);
            if (mods.length === 1 && modKey === null) {
              return { modifier: mods[0], triggerCode: event.code || null };
            }
            return null;
          }
          const catalogHold = resolveCatalogHoldSpec();
          if (catalogHold !== null) return catalogHold;
          if (pressedModifiers.size === 1) {
            const [modifier] = pressedModifiers;
            return { modifier, triggerCode: null };
          }
          return null;
        };

        const consumeJustReleased = (modifier, timestamp) => {
          if (pressedModifiers.has(modifier)) return false;
          const downAt = lastModifierDownAt.get(modifier);
          const releaseAt = lastModifierReleaseAt.get(modifier);
          if (downAt !== undefined && releaseAt !== undefined && releaseAt >= downAt && timestamp - releaseAt < 150) {
            lastModifierReleaseAt.delete(modifier);
            return true;
          }
          return false;
        };

        const handleShortcut = (eventFromShortcut) => {
          const timestamp = now();
          const recentEvent = eventFromShortcut
            ?? (lastTriggerKeyDown !== null
              && lastTriggerKeyDown.event !== shortcutHandledEvent
              && timestamp - lastTriggerKeyDown.time < 50
              ? lastTriggerKeyDown.event
              : null);
          lastTriggerKeyDown = null;
          lastShortcutRunAt = timestamp;
          shortcutHandledEvent = recentEvent;
          const wasOpen = store.getSnapshot().open;
          const holdSpec = resolveHoldSpec(recentEvent);
          if (!wasOpen && holdSpec !== null) holdOpenedAt = timestamp;
          store.trigger(holdSpec);
          if (!wasOpen && holdSpec !== null && consumeJustReleased(holdSpec.modifier, timestamp)) {
            store.commitHold();
          }
        };

        if (HOLD_TO_SWITCH_FEATURE) ctx.effect(() => {
          const onCaptureKeyDown = (event) => {
            const timestamp = now();
            syncModifiersFromEvent(event);
            const modKey = modifierFromEventKey(event);
            if (modKey !== null) {
              pressedModifiers.add(modKey);
              if (!event.repeat) lastModifierDownAt.set(modKey, timestamp);
              lastTriggerKeyDown = null;
              return;
            }
            if (shortcutHandledEvent === null && timestamp - lastShortcutRunAt < 16) {
              shortcutHandledEvent = event;
              lastTriggerKeyDown = null;
              const snap = store.getSnapshot();
              if (snap.open && snap.hold !== null && snap.hold.triggerCode === null && event.code) {
                store.setHoldTriggerCode(event.code);
              }
              return;
            }
            const snap = store.getSnapshot();
            if (snap.open && snap.hold !== null && event.key !== 'Escape'
              && timestamp - holdOpenedAt > 40
              && !isModifierPressedInEvent(event, snap.hold.modifier)) {
              store.commitHold();
              return;
            }
            lastTriggerKeyDown = { event, time: timestamp };
          };

          const onBubbleKeyDown = (event) => {
            const snap = store.getSnapshot();
            if (!snap.open || snap.hold === null) return;
            if (event === shortcutHandledEvent || (shortcutHandledEvent === null && now() - lastShortcutRunAt < 16)) return;
            const hold = snap.hold;
            if (!hold.triggerCode || event.code !== hold.triggerCode) return;
            const activeMods = getPressedModifiersFromEvent(event);
            if (!activeMods.includes(hold.modifier)) return;
            if (activeMods.some(mod => mod !== hold.modifier && mod !== 'shift')) return;
            event.preventDefault();
            event.stopPropagation();
            lastTriggerKeyDown = null;
            const reverse = hold.modifier !== 'shift' && event.shiftKey;
            store.step(reverse ? -1 : 1);
          };

          const onCaptureKeyUp = (event) => {
            const timestamp = now();
            syncModifiersFromEvent(event);
            const modKey = modifierFromEventKey(event);
            const snap = store.getSnapshot();
            if (modKey !== null) {
              pressedModifiers.delete(modKey);
              if (!snap.open) lastModifierReleaseAt.set(modKey, timestamp);
              else lastModifierReleaseAt.delete(modKey);
            }
            lastTriggerKeyDown = null;
            if (!snap.open || snap.hold === null) return;
            if (isModifierReleased(event, snap.hold.modifier)) {
              event.preventDefault();
              store.commitHold();
            }
          };

          const onPointerMove = (event) => {
            const snap = store.getSnapshot();
            if (!snap.open || snap.hold === null) return;
            if (now() - holdOpenedAt < 80) return;
            if (!isModifierPressedInEvent(event, snap.hold.modifier)) {
              store.commitHold();
            }
          };

          const onWindowBlur = () => {
            pressedModifiers.clear();
            lastTriggerKeyDown = null;
            shortcutHandledEvent = null;
          };

          window.addEventListener('keydown', onCaptureKeyDown, true);
          window.addEventListener('keydown', onBubbleKeyDown, false);
          window.addEventListener('keyup', onCaptureKeyUp, true);
          window.addEventListener('pointermove', onPointerMove, true);
          window.addEventListener('blur', onWindowBlur);
          return () => {
            window.removeEventListener('keydown', onCaptureKeyDown, true);
            window.removeEventListener('keydown', onBubbleKeyDown, false);
            window.removeEventListener('keyup', onCaptureKeyUp, true);
            window.removeEventListener('pointermove', onPointerMove, true);
            window.removeEventListener('blur', onWindowBlur);
            pressedModifiers.clear();
          };
        }, 'session-switcher: hold-keys');

        ctx.effect(() => () => {
          store.dispose();
          recentTracker.clear();
          preferences.dispose();
        }, 'session-switcher: store');

        ctx.effect(() => ctx.shortcuts.register({
          id: COMMAND_ID,
          label: () => t('command'),
          aliases: ['switch session', 'session switcher', '切换会话'],
          defaults: {
            'desktop:macos': { code: 'KeyK', modifiers: ['alt'] },
            'desktop:windows': { code: 'KeyK', modifiers: ['alt'] },
            'desktop:linux': { code: 'KeyK', modifiers: ['alt'] },
            'web:macos': { code: 'KeyK', modifiers: ['primary', 'shift'] },
            'web:windows': { code: 'KeyK', modifiers: ['primary', 'shift'] },
          },
          regions: ['page', 'editable'],
          modals: ['session-switcher'],
          resolve: (context) => context.modal !== null && context.modal !== 'session-switcher'
            ? { status: 'pass' }
            : { status: 'handled', run: () => handleShortcut(context.event ?? null) },
        }), 'session-switcher: shortcut');

        const panelInfo = {
          getSnapshot: () => ctx.layout.panelInfo?.getSnapshot() ?? { activePanelId: null },
          subscribe: listener => ctx.layout.panelInfo?.subscribe(listener) ?? (() => {}),
        };
        const revealConversation = () => {
          if (typeof ctx.layout.selectPanel === 'function') {
            ctx.layout.selectPanel(null);
          }
        };

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'session-switcher',
          locale: NS,
          inject: () => ({
            store,
            recentTracker,
            preferences,
            panelInfo,
            shortcutCatalog,
            openSession: id => ctx.uiWorkspace.openSession(id),
            revealConversation,
          }),
        }, Switcher));

        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: 'session-switcher',
        }, SettingsNavIcon));

        const emptySessions = { ids: [], byId: {} };
        const emptyWorkspaces = { items: [], archivedSessionIds: [] };
        const sessionsSource = {
          getSnapshot: () => ctx.sessions?.list?.getSnapshot() ?? emptySessions,
          subscribe: listener => ctx.sessions?.list?.subscribe(listener) ?? (() => {}),
        };
        const workspacesSource = {
          getSnapshot: () => ctx.workspaces?.list?.getSnapshot() ?? emptyWorkspaces,
          subscribe: listener => ctx.workspaces?.list?.subscribe(listener) ?? (() => {}),
        };

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'session-switcher',
          order: 25,
          label: () => t('settingsNav'),
          locale: NS,
          inject: () => ({
            preferences,
            shortcutApi,
            sessionsSource,
            workspacesSource,
          }),
        }, SettingsSection));
      },
    };
  },
});
