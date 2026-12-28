/**
 * Host half: exposes DSH's existing permanent session deletion through a small
 * Remote endpoint. It intentionally imports nothing from the DSH installation:
 * a linked workspace bundle can always be loaded, and the Remote source-mode
 * marker is a plain string-keyed prototype descriptor.
 */

const SERVICE = 'sessionDelete'
const REMOTE_METHODS = '@deepseek-ai/dsh-typert-protocol/remote-methods'

/** Required Host services. */
export const inject = ['workspaceRegistry']

/**
 * Install the session-delete service for the lifetime of this plugin.
 * @param ctx - Host Cordis context.
 */
export function apply(ctx) {
  const prototype = Object.create(Object.prototype)

  /**
   * Release one root Session's live Agent before permanent deletion. DSH's
   * workspace deletion stops running work, but a resident Session Controller
   * Agent keeps its persistence write handle open after its turn ends, even
   * after `workspace/session-stop`. The Agent loop owns the complete teardown
   * (cancel, drain, close the writer, detach) as a Cordis effect; invoke that
   * effect's disposer first. Descendant subagents remain owned by their
   * subagent runtime, whose own stop listener releases them.
   * @param sessionId - root Session being deleted.
   */
  async function releaseLiveAgent(sessionId) {
    const agents = ctx.get('agents')
    if (agents === undefined || typeof agents.get !== 'function') return
    const agent = agents.get(sessionId)
    if (agent === undefined) return
    // The Agent loop registers its complete teardown as the
    // `agentLoop.scope(<id>)` Cordis effect on its loop Context. Calling
    // Scope.dispose() alone unwinds scoped services but not that outer effect,
    // leaving the Agent and its write handle alive. Invoke the effect disposer
    // itself so the loop cancels, drains, closes the Session data writer, and
    // detaches the Agent before the registry takes its deletion reservation.
    const loopCtx = agent.loopCtx
    const disposer = [...(loopCtx?.fiber?._disposables ?? [])]
      .find(effect => effect?.[Symbol.for('cordis.effect')]?.label === `agentLoop.scope(${sessionId})`)
    if (disposer === undefined) {
      throw new Error(`session "${sessionId}" is live but its Agent lifecycle effect is unavailable`)
    }
    await disposer()
  }

  Object.defineProperty(prototype, 'deleteSession', {
    configurable: true,
    writable: true,
    value: async function deleteSession(sessionId) {
      if (typeof sessionId !== 'string' || sessionId.length === 0) {
        return { ok: false, message: 'Session id must be a non-empty string' }
      }
      try {
        await releaseLiveAgent(sessionId)
        const deletedSessionIds = await ctx.workspaceRegistry.deleteSession(sessionId)
        return { ok: true, deletedSessionIds: [...deletedSessionIds] }
      } catch (error) {
        return {
          ok: false,
          message: error instanceof Error ? error.message : String(error),
        }
      }
    },
  })

  // Source-mode Remote marker read directly by the Typert Gateway.
  Object.defineProperty(prototype, REMOTE_METHODS, {
    configurable: true,
    value: Object.freeze({
      version: 1,
      methods: Object.freeze([
        Object.freeze({
          method: 'deleteSession',
          invocation: Object.freeze({ kind: 'direct' }),
        }),
      ]),
    }),
  })

  const service = Object.create(prototype)
  service.ctx = ctx
  service.typertRemote = Object.freeze({
    service,
    serviceKey: SERVICE,
    namespace: SERVICE,
  })
  ctx.provide(SERVICE, service)
}
