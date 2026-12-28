window.__ModuleLoader__.load({
  id: '@local/dsh-session-delete',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useEffect, useRef, useState, useSyncExternalStore } = React

    const PACKAGE = '@local/dsh-session-delete'
    const NS = 'sessionDelete'
    const ENDPOINT = 'sessionDelete/deleteSession'

    const STRING_CODEC = {
      mode: 'strict',
      typeSymbol: `${PACKAGE}#string`,
      create: () => ({
        parse(value) {
          if (typeof value !== 'string') throw new TypeError('Expected a string')
          return value
        },
      }),
      jsonSchema: { type: 'string' },
    }
    const DELETE_RESULT_CODEC = {
      mode: 'strict',
      typeSymbol: `${PACKAGE}#DeleteResult`,
      create: () => ({
        parse(value) {
          if (value === null || typeof value !== 'object' || typeof value.ok !== 'boolean') {
            throw new TypeError('Expected a delete result')
          }
          return value
        },
      }),
      jsonSchema: {
        type: 'object',
        properties: {
          ok: { type: 'boolean' },
          deletedSessionIds: { type: 'array', items: { type: 'string' } },
          message: { type: 'string' },
        },
        required: ['ok'],
      },
    }

    // Mirrors a generated Typert Remote contribution. The Host side uses the matching
    // source-mode marker, so no build step or generated package is required.
    const CONTRIBUTION = {
      package: PACKAGE,
      descriptors: [{
        id: `${PACKAGE}#${ENDPOINT}`,
        service: NS,
        namespace: NS,
        method: 'deleteSession',
        description: 'Permanently delete one Session and its subagent/side descendants.',
        invocation: { kind: 'direct' },
        parameters: [{
          name: 'sessionId',
          wire: 'sessionId',
          description: 'Session to delete.',
          source: 'json',
          codec: STRING_CODEC,
          strictCodec: STRING_CODEC,
        }],
        result: DELETE_RESULT_CODEC,
        sourceLocation: { file: 'plugin:session-delete', line: 1, column: 1 },
      }],
    }

    const EN = {
      'row.delete': 'Delete session',
      'menu.delete': 'Delete session',
      'dialog.title': 'Delete session permanently?',
      'dialog.description': '“{title}” and its subagent and side-chat histories will be permanently deleted. The workspace, files, and other sessions are not affected. This cannot be undone.',
      'dialog.untitled': 'Untitled session',
      'dialog.note': 'If the session is still running, deleting it will stop its current work first.',
      'dialog.cancel': 'Cancel',
      'dialog.confirm': 'Delete permanently',
      'dialog.pending': 'Deleting…',
      'dialog.failed': 'Delete failed: {message}',
      'toast.deleted': 'Session permanently deleted',
    }
    const ZH = {
      'row.delete': '删除会话',
      'menu.delete': '删除会话',
      'dialog.title': '永久删除会话？',
      'dialog.description': '“{title}”及其子代理、侧边对话的历史记录将被永久删除。工作区、文件和其他会话不受影响。此操作无法撤销。',
      'dialog.untitled': '未命名会话',
      'dialog.note': '如果该会话仍在运行，删除会先停止它当前的工作。',
      'dialog.cancel': '取消',
      'dialog.confirm': '永久删除',
      'dialog.pending': '正在删除…',
      'dialog.failed': '删除失败：{message}',
      'toast.deleted': '会话已永久删除',
    }

    const CSS = `
.dsd-iconButton {
  flex: none; display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; margin: -4px; padding: 0; border: none;
  border-radius: var(--dsw-radius-xs); background: transparent; cursor: pointer;
  color: var(--dsw-alias-label-tertiary);
}
.dsd-iconButton > svg { width: 14px; height: 14px; }
.dsd-iconButton:focus-visible { outline-offset: -2px; }
@media (hover: hover) { .dsd-iconButton:hover { color: var(--dsw-alias-state-error-primary); } }
.dsd-root {
  pointer-events: auto; position: fixed; inset: 0; z-index: 1000;
  display: flex; align-items: center; justify-content: center; padding: 24px;
}
.dsd-mask {
  position: absolute; inset: 0; background: var(--dsw-alias-bg-mask-1);
  backdrop-filter: var(--dsw-mask-blur);
}
.dsd-dialog {
  box-sizing: border-box; position: relative; z-index: 1; display: flex; flex-direction: column;
  gap: 12px; width: min(400px, 100%); padding: 24px;
  border-radius: var(--dsw-radius-panel); background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary); box-shadow: var(--dsw-elevation-prominent);
}
.dsd-dialog:focus { outline: none; }
.dsd-title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.dsd-description { margin: 0; font-size: 14px; line-height: 22px; color: var(--dsw-alias-label-primary); overflow-wrap: anywhere; }
.dsd-note { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.dsd-status { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.dsd-error { font-size: 12px; line-height: 18px; color: var(--dsw-alias-state-error-primary); overflow-wrap: anywhere; }
.dsd-footer { display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-top: 8px; }
.dsd-btn {
  box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center;
  height: 36px; padding: 0 14px; border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-md); background: transparent; cursor: pointer; font: inherit;
  font-size: 14px; line-height: 22px; color: var(--dsw-alias-label-primary);
  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsh-button-outline-color, var(--dsw-alias-border-l3));
}
@media (hover: hover) { .dsd-btn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); } }
.dsd-btn:disabled { cursor: not-allowed; opacity: 0.4; }
.dsd-danger:not(:disabled) { color: var(--dsw-alias-state-error-primary); }
.dsd-toast {
  position: fixed; top: 20px; left: 50%; transform: translateX(-50%); z-index: 1001;
  padding: 10px 16px; border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2); box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary); font-size: 14px; line-height: 20px; pointer-events: none;
}
.dsd-srOnly {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden;
  clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0;
}
`

    function createDeleteStore() {
      let state = { pending: null, toast: null }
      let toastSeq = 0
      let timer
      const listeners = new Set()
      const emit = () => { for (const listener of [...listeners]) listener() }
      return {
        get: () => state,
        subscribe: (listener) => {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        open: (pending) => {
          state = { ...state, pending }
          emit()
        },
        close: () => {
          if (state.pending === null) return
          state = { ...state, pending: null }
          emit()
        },
        toast: (message) => {
          const seq = ++toastSeq
          clearTimeout(timer)
          state = { ...state, toast: { seq, message } }
          emit()
          timer = setTimeout(() => {
            if (state.toast?.seq !== seq) return
            state = { ...state, toast: null }
            emit()
          }, 2600)
        },
        dispose: () => { clearTimeout(timer) },
      }
    }

    function TrashIcon() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 14, height: 14, 'aria-hidden': true, focusable: 'false',
        fill: 'none', stroke: 'currentColor', strokeWidth: 1.25,
        strokeLinecap: 'round', strokeLinejoin: 'round',
      },
        h('path', { d: 'M2.75 4.25h10.5' }),
        h('path', { d: 'M6.25 4.25V3a.75.75 0 0 1 .75-.75h2a.75.75 0 0 1 .75.75v1.25' }),
        h('path', { d: 'M4.25 4.25l.62 8.17a1 1 0 0 0 1 .83h4.26a1 1 0 0 0 1-.83l.62-8.17' }),
        h('path', { d: 'M6.6 7v3.3M9.4 7v3.3' }),
      )
    }

    function makeRowButton(store) {
      return function DeleteSessionRowButton(props) {
        const { sessionId, displayTitle, t, useSessionAccess } = props
        const allowed = typeof useSessionAccess === 'function'
          ? useSessionAccess(sessionId, ENDPOINT)
          : true
        if (!allowed) return null
        return h('button', {
          type: 'button',
          className: 'dsd-iconButton',
          'aria-label': t('row.delete'),
          title: t('row.delete'),
          onClick: (event) => {
            event.stopPropagation()
            store.open({ sessionId, displayTitle })
          },
        }, h(TrashIcon))
      }
    }

    function makeOverlay(store, removeSession, isReady) {
      return function DeleteSessionOverlay(props) {
        const { t, useDocumentPortal } = props
        const Portal = useDocumentPortal()
        const state = useSyncExternalStore(store.subscribe, store.get)
        const pending = state.pending
        const [deleting, setDeleting] = useState(false)
        const [error, setError] = useState(null)
        const dialogRef = useRef(null)
        const restoreRef = useRef(null)
        const announcerRef = useRef(null)
        const pendingId = pending === null ? null : pending.sessionId
        const titleId = React.useId()
        const descriptionId = `${titleId}-description`

        useEffect(() => {
          if (pendingId === null) return
          restoreRef.current = document.activeElement
          setError(null)
          setDeleting(false)
          // Make every other body layer inert while this dialog is open so
          // keyboard focus and pointer clicks cannot reach the dimmed app.
          const dialog = dialogRef.current
          const layer = dialog?.closest('[data-document-portal]')
          const inerted = []
          if (dialog) {
            for (const child of [...document.body.children]) {
              if (!(child instanceof HTMLElement) || child === layer || child.contains(dialog)
                || (announcerRef.current !== null && child.contains(announcerRef.current))) continue
              if (!child.inert) {
                child.inert = true
                inerted.push(child)
              }
            }
          }
          const frame = requestAnimationFrame(() => { dialogRef.current?.focus() })
          return () => {
            cancelAnimationFrame(frame)
            for (const child of inerted) child.inert = false
            const previous = restoreRef.current
            if (previous && previous.isConnected && typeof previous.focus === 'function') previous.focus()
          }
        }, [pendingId])

        useEffect(() => {
          if (pendingId === null) return
          const onKeyDown = (event) => {
            const dialog = dialogRef.current
            if (dialog === null) return
            if (event.key === 'Tab' && !event.ctrlKey && !event.altKey && !event.metaKey) {
              const focusable = [...dialog.querySelectorAll(
                'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
              )].filter(item => !item.closest('[inert], [hidden]') && item.getClientRects().length > 0)
              if (focusable.length === 0) {
                event.preventDefault()
                dialog.focus()
                return
              }
              const first = focusable[0]
              const last = focusable[focusable.length - 1]
              const active = document.activeElement
              if (event.shiftKey) {
                if (active === first || active === dialog || !dialog.contains(active)) {
                  event.preventDefault()
                  last.focus()
                }
              } else if (active === last || active === dialog || !dialog.contains(active)) {
                event.preventDefault()
                first.focus()
              }
              return
            }
            if (event.key !== 'Escape' || deleting) return
            event.preventDefault()
            event.stopPropagation()
            store.close()
          }
          document.addEventListener('keydown', onKeyDown, true)
          return () => { document.removeEventListener('keydown', onKeyDown, true) }
        }, [pendingId, deleting])

        const confirm = async () => {
          if (deleting || pending === null) return
          setDeleting(true)
          setError(null)
          try {
            await removeSession(pending.sessionId)
            store.close()
            store.toast(t('toast.deleted'))
          } catch (reason) {
            setDeleting(false)
            setError(t('dialog.failed', { message: reason instanceof Error ? reason.message : String(reason) }))
          }
        }

        const modal = pending === null ? null : h(Portal, null,
          h('div', { className: 'dsd-root', role: 'presentation' },
            h('div', {
              className: 'dsd-mask', 'aria-hidden': true,
              onClick: () => { if (!deleting) store.close() },
            }),
            h('div', {
              ref: dialogRef, className: 'dsd-dialog', tabIndex: -1,
              role: 'dialog', 'aria-modal': 'true',
              'aria-labelledby': titleId, 'aria-describedby': descriptionId,
            },
              h('h2', { id: titleId, className: 'dsd-title' }, t('dialog.title')),
              h('p', { id: descriptionId, className: 'dsd-description' },
                t('dialog.description', { title: pending.displayTitle || t('dialog.untitled') })),
              h('p', { className: 'dsd-note' }, t('dialog.note')),
              deleting && h('div', { className: 'dsd-status', role: 'status' }, t('dialog.pending')),
              error !== null && h('div', { className: 'dsd-error', role: 'alert' }, error),
              h('div', { className: 'dsd-footer' },
                h('button', {
                  type: 'button', className: 'dsd-btn', disabled: deleting,
                  onClick: () => { store.close() },
                }, t('dialog.cancel')),
                h('button', {
                  type: 'button', className: 'dsd-btn dsd-danger', disabled: deleting,
                  onClick: confirm,
                }, t('dialog.confirm')),
              ),
            ),
          ),
        )
        const toast = state.toast === null ? null : h(Portal, null,
          h('div', { className: 'dsd-toast', role: 'status' }, state.toast.message),
        )
        // Keep this live region mounted across updates so adding the toast
        // text is announced instead of inserting an already-populated status.
        const announcer = h(Portal, null,
          h('div', {
            ref: announcerRef, className: 'dsd-srOnly',
            role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true',
          },
            state.toast === null ? '' : state.toast.message),
        )
        return h(React.Fragment, null, announcer, modal, toast)
      }
    }

    return {
      inject: ['slots', 'remote', 'locale', 'contextMenus'],
      apply(ctx) {
        const style = document.createElement('style')
        style.setAttribute('data-plugin-style', PACKAGE)
        style.textContent = CSS
        document.head.append(style)
        ctx.effect(() => () => { style.remove() }, 'session-delete.styles')

        ctx.effect(() => ctx.locale.register(NS, 'en', EN), 'session-delete.locale.en')
        ctx.effect(() => ctx.locale.register(NS, 'zh', ZH), 'session-delete.locale.zh')

        const store = createDeleteStore()
        ctx.effect(() => () => { store.dispose() }, 'session-delete.store')

        const mounted = ctx.remote.$mount(CONTRIBUTION).then(
          () => true,
          (error) => {
            console.error('[session-delete] could not mount the Remote endpoint:', error)
            return false
          },
        )
        const isReady = () => mounted
        const removeSession = async (sessionId) => {
          if (!(await isReady())) throw new Error('Delete service is unavailable')
          // The mounted namespace is a Cordis service keyed `remote:<namespace>`.
          // Read it through ctx.get() because it is installed after this plugin's
          // apply() has already declared its static injections.
          const namespace = ctx.get('remote:sessionDelete')
          if (!namespace || typeof namespace.deleteSession !== 'function') {
            throw new Error('Delete service is unavailable')
          }
          const result = await namespace.deleteSession(sessionId)
          if (!result || !result.ok) throw result?.error ?? new Error('Unknown delete failure')
          const value = result.value
          if (!value || value.ok !== true) {
            throw new Error(value?.message || 'Unknown delete failure')
          }
          return value.deletedSessionIds
        }

        const RowButton = makeRowButton(store)
        const Overlay = makeOverlay(store, removeSession, isReady)
        ctx.slots.inject('sidebar.workspaces.session.row.action', () => ctx.slots.register({
          name: 'sidebar.workspaces.session.row.action',
          id: 'session-delete.delete',
          order: 300,
          locale: NS,
        }, RowButton))
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'session-delete.confirm',
          order: 900,
          locale: NS,
        }, Overlay))

        ctx.effect(() => ctx.contextMenus.register({
          id: 'session.delete',
          target: 'session',
          order: 650,
          observe: () => [ctx.locale],
          resolve: (target) => {
            const t = ctx.locale.bind(NS)
            return [{
              id: 'delete',
              label: t('menu.delete'),
              separatorBefore: true,
              run: () => {
                store.open({ sessionId: target.sessionId, displayTitle: target.displayTitle ?? '' })
              },
            }]
          },
        }), 'session-delete.context-menu')
      },
    }
  },
})
