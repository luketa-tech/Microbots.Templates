import { Plugin } from "@opencode/plugin"
import { execFile } from "node:child_process"
import { promisify } from "node:util"

const run = promisify(execFile)
const MAX_RETRIES = 2

async function runTests(cwd: string, signal?: AbortSignal) {
  try {
    await run("dotnet", ["test"], { cwd, signal, timeout: 600_000, maxBuffer: 20_000_000 })
    return { ok: true, log: "All tests passed." }
  } catch (e: any) {
    const log = `${e.stdout ?? ""}\n${e.stderr ?? ""}\n${e.message ?? ""}`
    return { ok: false, log: log.slice(-4000) }
  }
}

async function hasCodeChanges(cwd: string) {
  const { stdout } = await run("git", ["status", "--porcelain", "--untracked-files=all"], { cwd })
  return /\.(cs|csproj|razor)"?$/m.test(stdout)
}

export default Plugin.define({
  id: "microbots.harness",
  async setup(ctx) {
    const cwd = ctx.location.directory
    const controller = new AbortController()
    const retries = new Map<string, number>()

    // Tool: the agent can call this whenever it wants to check its work
    await ctx.tool.transform((editor) => {
      editor.add({
        name: "run_tests",
        description: "Build and run all Microbots tests. Use after changing code.",
        input: { type: "object", properties: {}, additionalProperties: false },
        options: { codemode: false },
        execute: async (_input, context) => ({ content: (await runTests(cwd, context.signal)).log }),
      })
    })

    // Stop hook: when the agent finishes, verify; if it fails, send it back to work
    void (async () => {
      const events = ctx.event.subscribe({ types: ["session.execution.succeeded"], signal: controller.signal })
      for await (const event of events) {
        try {
          const { sessionID } = event.data
          if (!(await hasCodeChanges(cwd))) continue

          const result = await runTests(cwd, controller.signal)
          if (result.ok) {
            retries.delete(sessionID)
            continue
          }

          const count = retries.get(sessionID) ?? 0
          if (count >= MAX_RETRIES) continue // avoid an endless loop
          retries.set(sessionID, count + 1)

          await ctx.session.prompt({
            sessionID,
            text: `Stop hook: "dotnet test" failed. Fix the cause and do not weaken the tests.\n\n${result.log}`,
          })
        } catch (error) {
          console.error("harness stop hook:", error)
        }
      }
    })().catch((error) => {
      if (!controller.signal.aborted) console.error("harness events:", error)
    })

    return () => controller.abort()
  },
})
