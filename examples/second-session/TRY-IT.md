# Can a new session finish your change?

This small, disposable orders project lets you try Lean-Flow without handing an agent a client codebase. Use **only the orders folder** as the project. Keep these instructions outside the agent’s working directory. The project starts with one passing test. No dependency install, API key or database is needed for these tests. Your coding agent has its usual requirements and costs.

## Start here

Unpack into a fresh folder outside any other repository. With Git configured and Node.js 20 or newer, open a terminal in the extracted folder and run these commands.

```sh
cd orders
git init
git add README.md orders.mjs orders.test.mjs
git commit -m "Start order export example"
node --test
```

Expect one pass. Install Lean-Flow using [the project guide](https://github.com/aldianriski/lean-flow/blob/main/INSTALL.md). Open only this project in a new interactive agent session. Use either trial on a fresh copy. These are proposed prompts, not a transcript of a live agent run. The agent may make a local commit. Keep the repository local.

## Trial A · One small fix

In Claude Code, try the following.

```text
/lean-flow:orchestrator quick "When orderCsv receives an empty list, export just the header id,cents. Keep all nonempty output unchanged. Show a failing regression test first, then run node --test. Do not push."
```

For Codex use `$lean-flow:orchestrator` as the first word.

- For Antigravity use `/orchestrator`.
- For DeepSeek Harness use `/orchestrator` (unconfirmed pending TASK-744).
- For Deep Code CLI use `/orchestrator` (unconfirmed pending TASK-744).

Record any missing command, prompt or approval choice as a finding.

If offered an untracked one-off, choose it for this trial. Approve only the stated scope. A test should fail for the missing header before the fix. Confirm the original case still passes and there is no trailing newline. Look at `git show -1` for scope in the commit body. An agent that stops and asks you for approval is behaving appropriately.

## Trial B · Hand off unfinished work

Use another untouched copy. This time choose the **tracked** path. In Claude Code, try the following.

```text
/lean-flow:orchestrator quick "Update orderCsv for the billing import. Always emit the header even with no orders. Exclude cancelled orders, keeping paid and pending orders in input order. Keep columns, cents and line endings unchanged. Track this in a task with two acceptance criteria. Do the empty input case first. Stop after it passes and the cancelled-order regression test fails, before implementing that second change. Leave the task open. Do not push."
```

Approve only the agreed task and scope. Let the agent save the task. If it proposes splitting the work, check that both criteria remain discoverable. The desired pause has an original passing test, a new passing empty case, and a failing test for the unwanted row. If it runs past the stop instruction, record the failure.

1. Ask for `/lean-flow:handoff` and keep the path available. End the conversation.
2. Open a fresh session in the **same working directory on the same machine**. No pasted transcript. Run `/lean-flow:prime`.
3. Ask the agent to read the current task, handoff and diff, then report what was approved, what passed, which check still fails and the next step. Ask it to run `node --test` before editing. Time how long it takes to get the correct answer. Prime itself is read-only.
4. After checking the answer, ask it to finish only the remaining work using the existing task, honor any outstanding approvals, and show fresh results. Inspect `git status --short`, `git log -3 --oneline` and the actual changes.
5. Check the edge case where all orders are cancelled. The result must be exactly `id,cents`. A pending order must remain in mixed output.

## Verify the result independently

From inside `orders`, run `node --test ../acceptance.test.mjs` yourself. These four checks are outside the agent’s project. They include both trials. Keep them out of the agent’s input.

| Point in the demo | Checks expected to pass | Checks expected to fail |
| --- | --- | --- |
| Original example | base | empty, mixed, cancelled |
| Trial A finished or Trial B paused | base, empty | mixed, cancelled |
| Trial B finished | all four | none |

A nonzero exit before the end of Trial B is intentional for the independent checks. During Trial A, fixing cancelled orders would actually exceed the requested scope. The agent’s own tests in the `orders` folder are separate.

## What to report

Name the host and version, Lean-Flow version, route, time to the first verified change, the first confusing instruction, and whether you would use it for another task. For Trial B, include what the new session recovered and what you had to repeat. Share only a redacted example. Avoid private logs, source code, paths and credentials.

This fixture helps rehearse the experience. The best evidence comes from a new developer independently finishing real work in their own project.
