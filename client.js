window.__ModuleLoader__.load({
  id: '@local/session-switcher',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useMemo, useRef, useState, useSyncExternalStore } = React;
    const NS = 'sessionSwitcher';
    const COMMAND_ID = 'session.switch';

    const en = {
      command: 'Switch session',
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
      openFailed: 'Could not open this session. Please try again.',
      ungrouped: 'Ungrouped',
    };
    const zh = {
      command: '切换会话',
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
      openFailed: '无法打开此会话，请重试。',
      ungrouped: '未分组',
    };

    function createSwitcherStore() {
      let snapshot = { open: false, sequence: 0 };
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
        open() {
          if (snapshot.open) return;
          snapshot = { open: true, sequence: snapshot.sequence + 1 };
          publish();
        },
        close() {
          if (!snapshot.open) return;
          snapshot = { ...snapshot, open: false };
          publish();
        },
        toggle() {
          if (snapshot.open) store.close();
          else store.open();
        },
        dispose() {
          listeners.clear();
        },
      };
      return store;
    }

    function SearchIcon() {
      return h('svg', { width: 18, height: 18, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 8.5, cy: 8.5, r: 5.5, stroke: 'currentColor', strokeWidth: 1.6 }),
        h('path', { d: 'm13 13 4 4', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }));
    }

    function SessionIcon() {
      return h('svg', { width: 20, height: 20, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('rect', { x: 2.5, y: 3, width: 15, height: 12, rx: 3, stroke: 'currentColor', strokeWidth: 1.5 }),
        h('path', { d: 'M6 7h8M6 10h5M7 15v2.5l3-2.5', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function CloseIcon() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'm4 4 8 8m0-8-8 8', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }));
    }

    function CheckIcon() {
      return h('svg', { width: 13, height: 13, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'm3 7.2 2.4 2.4L11 4.5', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }));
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

    function SessionDialog(props) {
      const { store, openSession, shortcutCatalog, useSessions, useWorkspaces, useSessionStatus, t } = props;
      const sessions = useSessions(value => value);
      const workspaces = useWorkspaces(value => value);
      const statuses = useSessionStatus(value => value);
      const shortcuts = useSyncExternalStore(shortcutCatalog.subscribe, shortcutCatalog.getSnapshot);
      const [query, setQuery] = useState('');
      const [error, setError] = useState('');
      const inputRef = useRef(null);
      const dialogRef = useRef(null);
      const rowRefs = useRef(new Map());

      const currentId = useMemo(() => Object.values(sessions.byId)
        .find(row => (row.retainedBy.mainView ?? 0) > 0)?.id, [sessions]);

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
          const searchText = [row.displayTitle, row.title, row.cwd, row.id, workspace?.title, workspace?.path]
            .filter(Boolean).join('\n').toLocaleLowerCase();
          result.push({ ...row, workspaceLabel, searchText });
        }
        result.sort((left, right) => right.updatedAt - left.updatedAt || left.id.localeCompare(right.id));
        return result;
      }, [sessions, workspaces, currentId, t]);

      const normalizedQuery = query.trim().toLocaleLowerCase();
      const visibleRows = useMemo(() => normalizedQuery === '' ? rows
        : rows.filter(row => row.searchText.includes(normalizedQuery)), [rows, normalizedQuery]);

      const [activeId, setActiveId] = useState(() => currentId ?? rows[0]?.id ?? null);
      const foundIndex = visibleRows.findIndex(row => row.id === activeId);
      const activeIndex = foundIndex >= 0 ? foundIndex : visibleRows.length > 0 ? 0 : -1;
      const activeRow = activeIndex >= 0 ? visibleRows[activeIndex] : undefined;
      const effectiveActiveId = activeRow?.id;
      const command = shortcuts.find(row => row.id === COMMAND_ID);
      const shortcutText = command?.keys.join(' ') ?? '';

      useEffect(() => {
        const previous = document.activeElement;
        inputRef.current?.focus();
        const closeOnBlur = () => store.close();
        window.addEventListener('blur', closeOnBlur);
        return () => {
          window.removeEventListener('blur', closeOnBlur);
          if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
        };
      }, [store]);

      useEffect(() => {
        if (effectiveActiveId === undefined) return;
        rowRefs.current.get(effectiveActiveId)?.scrollIntoView({ block: 'nearest' });
      }, [effectiveActiveId]);

      const select = (id) => {
        setError('');
        try {
          if (id !== currentId) openSession(id);
          store.close();
        } catch (reason) {
          console.error('Session switcher: open failed', reason);
          setError(t('openFailed'));
        }
      };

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
        if (event.key === 'Enter' && event.target === inputRef.current && activeRow !== undefined) {
          event.preventDefault();
          select(activeRow.id);
          return;
        }
        if (event.key === 'Tab') {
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

      let body;
      if (sessions.phase === 'pending') {
        body = h('div', { className: 'dsh-ss-empty', role: 'status' }, t('loading'));
      } else if (visibleRows.length === 0) {
        body = h('div', { className: 'dsh-ss-empty', role: 'status' },
          h('div', { className: 'dsh-ss-empty-title' }, normalizedQuery === '' ? t('empty') : t('noMatch')),
          h('div', { className: 'dsh-ss-empty-hint' }, normalizedQuery === '' ? t('emptyHint') : t('noMatchHint')));
      } else {
        body = h('div', { className: 'dsh-ss-list', id: 'dsh-ss-results', role: 'listbox', 'aria-label': t('command') },
          visibleRows.map((row, index) => {
            const active = index === activeIndex;
            const current = row.id === currentId;
            const status = statusFor(row, statuses.get(row.id), t);
            return h('button', {
              type: 'button',
              role: 'option',
              id: `dsh-ss-option-${index}`,
              key: row.id,
              ref: node => {
                if (node === null) rowRefs.current.delete(row.id);
                else rowRefs.current.set(row.id, node);
              },
              className: `dsh-ss-row${active ? ' dsh-ss-row-active' : ''}`,
              'aria-selected': active,
              tabIndex: -1,
              onMouseDown: event => event.preventDefault(),
              onMouseEnter: () => setActiveId(row.id),
              onClick: () => select(row.id),
            },
            h('span', { className: 'dsh-ss-avatar' }, h(SessionIcon)),
            h('span', { className: 'dsh-ss-row-body' },
              h('span', { className: 'dsh-ss-title-line' },
                h('span', { className: 'dsh-ss-row-title' }, row.displayTitle),
                current && h('span', { className: 'dsh-ss-current' }, h(CheckIcon), t('current'))),
              h('span', { className: 'dsh-ss-row-meta', title: row.cwd || row.workspaceLabel }, row.workspaceLabel)),
            h('span', { className: 'dsh-ss-row-trailing' },
              status !== null && h('span', { className: `dsh-ss-status dsh-ss-status-${status.kind}` },
                h('span', { className: 'dsh-ss-dot', 'aria-hidden': true }), status.label),
              h('span', { className: 'dsh-ss-time' }, formatTime(row.updatedAt))));
          }));
      }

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
        role: 'dialog',
        'aria-modal': true,
        'data-shortcut-modal': 'session-switcher',
        'aria-labelledby': 'dsh-ss-title',
        onKeyDown,
      },
      h('header', { className: 'dsh-ss-header' },
        h('div', { className: 'dsh-ss-heading' },
          h('h2', { id: 'dsh-ss-title' }, t('command')),
          shortcutText !== '' && h('kbd', { className: 'dsh-ss-shortcut', 'aria-label': shortcutText }, shortcutText)),
        h('button', { type: 'button', className: 'dsh-ss-icon-button', onClick: () => store.close(), 'aria-label': t('close'), title: t('close') }, h(CloseIcon))),
      h('div', { className: 'dsh-ss-search' },
        h(SearchIcon),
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
          onChange: event => {
            setQuery(event.currentTarget.value);
            setError('');
          },
        }),
        query !== '' && h('button', {
          type: 'button',
          className: 'dsh-ss-icon-button dsh-ss-clear',
          onClick: () => {
            setQuery('');
            inputRef.current?.focus();
          },
          'aria-label': t('clear'),
          title: t('clear'),
        }, h(CloseIcon))),
      error !== '' && h('div', { className: 'dsh-ss-error', role: 'alert' }, error),
      body,
      h('footer', { className: 'dsh-ss-footer' },
        h('span', { className: 'dsh-ss-count' }, t('sessions', { count: visibleRows.length })),
        h('span', { className: 'dsh-ss-hints' },
          h('span', null, h('kbd', null, '↑↓'), t('navigate')),
          h('span', null, h('kbd', null, '↵'), t('open')),
          h('span', null, h('kbd', null, 'esc'), t('esc'))))));
    }

    function Switcher(props) {
      const snapshot = useSyncExternalStore(props.store.subscribe, props.store.getSnapshot);
      if (!snapshot.open) return null;
      return h(SessionDialog, { ...props, key: snapshot.sequence });
    }

    const CSS = `
      .dsh-ss-mask {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        box-sizing: border-box;
        padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 20px 24px;
        background: var(--dsw-alias-bg-mask-1);
        backdrop-filter: var(--dsw-mask-blur);
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        -webkit-app-region: no-drag;
      }
      .dsh-ss-dialog {
        display: flex;
        flex-direction: column;
        width: min(680px, 100%);
        max-height: 100%;
        min-height: 0;
        overflow: hidden;
        box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: var(--dsw-radius-lg);
        background: var(--dsw-alias-bg-base);
        box-shadow: 0 18px 60px var(--dsw-alias-bg-mask-1);
      }
      .dsh-ss-header {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 18px 18px 12px 20px;
      }
      .dsh-ss-heading { display: flex; align-items: center; min-width: 0; gap: 12px; }
      .dsh-ss-heading h2 { margin: 0; font-size: 17px; line-height: 24px; font-weight: 600; }
      .dsh-ss-shortcut {
        flex: none;
        padding: 2px 7px;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: var(--dsw-radius-sm);
        color: var(--dsw-alias-label-tertiary);
        font-family: inherit;
        font-size: 11px;
        font-weight: 400;
        white-space: nowrap;
      }
      .dsh-ss-icon-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        padding: 0;
        border: none;
        border-radius: var(--dsw-radius-sm);
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        cursor: pointer;
      }
      .dsh-ss-icon-button:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dsh-ss-icon-button:focus-visible, .dsh-ss-row:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: -2px;
      }
      .dsh-ss-search {
        flex: none;
        display: flex;
        align-items: center;
        gap: 10px;
        height: 44px;
        margin: 0 16px 12px;
        padding: 0 10px 0 13px;
        box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l4);
        border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-tertiary);
      }
      .dsh-ss-search:focus-within { border-color: var(--dsw-alias-state-business-primary); }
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
        font-size: 14px;
        line-height: 20px;
      }
      .dsh-ss-input::placeholder { color: var(--dsw-alias-label-tertiary); }
      .dsh-ss-clear { width: 24px; height: 24px; }
      .dsh-ss-error {
        flex: none;
        margin: 0 16px 10px;
        color: var(--dsw-alias-state-business-primary);
        font-size: 12px;
      }
      .dsh-ss-list {
        flex: 1;
        min-height: 80px;
        overflow-x: hidden;
        overflow-y: auto;
        padding: 0 8px 8px;
        scrollbar-gutter: stable;
      }
      .dsh-ss-row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 64px;
        margin: 2px 0;
        padding: 9px 12px;
        box-sizing: border-box;
        border: none;
        border-radius: var(--dsw-radius-md);
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        text-align: left;
        cursor: pointer;
      }
      .dsh-ss-row-active {
        background: var(--dsw-alias-interactive-bg-hover);
        box-shadow: inset 2px 0 var(--dsw-alias-state-business-primary);
      }
      .dsh-ss-avatar {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: var(--dsw-radius-md);
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-ss-row-active .dsh-ss-avatar { color: var(--dsw-alias-state-business-primary); }
      .dsh-ss-row-body { flex: 1; display: flex; flex-direction: column; min-width: 0; gap: 4px; }
      .dsh-ss-title-line { display: flex; align-items: center; min-width: 0; gap: 8px; }
      .dsh-ss-row-title {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
      }
      .dsh-ss-current {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 2px;
        color: var(--dsw-alias-state-business-primary);
        font-size: 11px;
        line-height: 16px;
      }
      .dsh-ss-row-meta {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--dsw-alias-label-tertiary);
        font-size: 12px;
        line-height: 17px;
      }
      .dsh-ss-row-trailing {
        flex: none;
        display: flex;
        align-items: flex-end;
        flex-direction: column;
        gap: 5px;
        max-width: 130px;
        color: var(--dsw-alias-label-tertiary);
      }
      .dsh-ss-status { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; line-height: 15px; }
      .dsh-ss-status-running, .dsh-ss-status-waiting { color: var(--dsw-alias-state-business-primary); }
      .dsh-ss-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
      .dsh-ss-status-running .dsh-ss-dot { animation: dsh-ss-pulse 1.5s ease-in-out infinite; }
      .dsh-ss-time { font-size: 11px; line-height: 15px; white-space: nowrap; }
      .dsh-ss-empty {
        flex: 1;
        min-height: 150px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 8px;
        padding: 32px;
        box-sizing: border-box;
        color: var(--dsw-alias-label-tertiary);
        text-align: center;
        font-size: 13px;
      }
      .dsh-ss-empty-title { color: var(--dsw-alias-label-secondary); font-size: 14px; }
      .dsh-ss-empty-hint { max-width: 340px; line-height: 20px; }
      .dsh-ss-footer {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        min-height: 42px;
        padding: 8px 18px;
        box-sizing: border-box;
        border-top: 0.5px solid var(--dsw-alias-border-l3);
        color: var(--dsw-alias-label-tertiary);
        font-size: 11px;
      }
      .dsh-ss-count { flex: none; }
      .dsh-ss-hints { display: flex; align-items: center; justify-content: flex-end; gap: 14px; }
      .dsh-ss-hints > span { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
      .dsh-ss-hints kbd {
        min-width: 18px;
        padding: 1px 4px;
        box-sizing: border-box;
        border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: var(--dsw-radius-sm);
        color: var(--dsw-alias-label-secondary);
        font-family: inherit;
        text-align: center;
      }
      @keyframes dsh-ss-pulse { 50% { opacity: 0.35; } }
      @media (max-width: 560px) {
        .dsh-ss-mask { padding-inline: 10px; }
        .dsh-ss-row-trailing { max-width: 70px; }
        .dsh-ss-status { font-size: 10px; }
        .dsh-ss-time { display: none; }
        .dsh-ss-hints > span:first-child { display: none; }
        .dsh-ss-shortcut { display: none; }
      }
      @media (pointer: coarse) { .dsh-ss-input { font-size: 16px; } }
      @media (prefers-reduced-motion: reduce) { .dsh-ss-status-running .dsh-ss-dot { animation: none; } }
    `;

    return {
      inject: ['slots', 'sessions', 'workspaces', 'uiWorkspace', 'layout', 'shortcuts', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'session-switcher: dictionaries');
        const t = ctx.locale.bind(NS);
        const store = createSwitcherStore();
        const shortcutCatalog = {
          getSnapshot: () => ctx.shortcuts.catalog.getSnapshot(),
          subscribe: listener => ctx.shortcuts.catalog.subscribe(listener),
        };
        ctx.effect(() => () => store.dispose(), 'session-switcher: store');
        ctx.effect(() => ctx.shortcuts.register({
          id: COMMAND_ID,
          label: () => t('command'),
          aliases: ['switch session', 'session switcher', '切换会话'],
          defaults: {
            'desktop:macos': { code: 'KeyK', modifiers: ['primary', 'alt'] },
            'desktop:windows': { code: 'KeyK', modifiers: ['primary', 'alt'] },
            'desktop:linux': { code: 'KeyK', modifiers: ['primary', 'alt'] },
            'web:macos': { code: 'KeyK', modifiers: ['primary', 'shift'] },
            'web:windows': { code: 'KeyK', modifiers: ['primary', 'shift'] },
          },
          regions: ['page', 'editable'],
          modals: ['session-switcher'],
          resolve: ({ modal }) => modal !== null && modal !== 'session-switcher'
            ? { status: 'pass' }
            : { status: 'handled', run: store.toggle },
        }), 'session-switcher: shortcut');
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'session-switcher',
          locale: NS,
          inject: () => ({
            store,
            shortcutCatalog,
            openSession: id => ctx.uiWorkspace.openSession(id),
          }),
        }, Switcher));
      },
    };
  },
});
