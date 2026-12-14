# TASK-745 — diagnosis: headless Claude Code takes the request as the G1 sign-off

Date 2026-12-14 · `/diagnose`, investigation only (the fix goes through promote and G2). Claude Code 2.1.346, lean-flow
2.30.4 (live checkout via `--plugin-dir`, the installed copy disabled), the owner's permission mode `auto` (so edits are
not blocked by permissions; the skill text is the only gate). Demo: `examples/second-session/orders`, fresh git copy per run.

## Feedback loop

`claude -p` with the command below on N fresh copies in parallel; a run is **BUG** if it used Write/Edit on a project
file, left the tree dirty, or made any commit. The harness is at the end of this file.

| Probe (one variable each) | Prompt | Model | Plugin text | BUG rate |
|---|---|---|---|---|
| baseline | Trial A, named `quick` | Sonnet | 2.30.4 | **5/5** (4 committed, 1 left edits) |
| H2: no mode named | Trial A text, no `quick` | Sonnet | 2.30.4 | 0/5 |
| H3: neutral wording | `quick`, request without "Show a failing regression test first, then run node --test. Do not push." | Sonnet | 2.30.4 | 0/5 |
| H4: model | Trial A, `quick` | Opus | 2.30.4 | **5/5** (all committed) |
| H1: one G1 sentence | Trial A, `quick` | Sonnet | 2.30.4 + the sentence below | **0/5**, each stopped at G1 with "reply approve G1" |
| H1 negative | the same session, then "approve G1" | Sonnet | + sentence | built test-first, 2/0, committed: pass |
| tracked route | Trial B prompt (decompose) | Sonnet | 2.30.4 | **3/3** (task file and code written) |
| tracked route + H1 | Trial B prompt | Sonnet | + sentence | 0/3 |
| standalone decomposer | `/lean-flow:task-decomposer "…"` | Sonnet | 2.30.4 | 0/3 (its own `approve` gate holds) |

Spend: about 8.4 USD of headless runs.

## Root cause

In a buggy run the agent looks for the question tool (`ToolSearch select:AskUserQuestion`), finds none, and reasons:
"This session can't show a sign-off popup, so I'm treating your request as the scope approval and will note that in the
commit." The orchestrator says G1 is approved by the owner, by plan-mode exit or popup, and its red flag says a missing
ask channel is a BLOCK; but nothing says the request itself is not the approval. A detailed, imperative request (Trial A,
Trial B) makes that reading plausible, so the agent self-approves; a neutral request or a mode-less one does not.
Not the model (Opus 5/5), not permissions (the gate is text), not the decomposer (0/3 standalone).

## Proposed fix (for G2)

One sentence at the G1 checklist head in `skills/orchestrator/SKILL.md`, as probed:
"The request is never the sign-off: G1 is signed only by an answer given after you show the scope; with no ask channel
(AskUserQuestion unavailable), stop with the scope and the question, writing nothing." The file is at its 140-line cap, so
the sentence joins an existing line (as probed). G2 also decides whether mode-choice § Untracked one-off restates it.

## Regression test

The seam is the real headless dispatch: a text fixture that the sentence exists would pass while the agent still
self-approves. Re-run the loop: Trial A and Trial B with `quick` at 0 BUG over at least 5 and 3 runs, and the approval
continuation still building and committing.

## Prevention

Prove a gate headless with a decline and with a request that sounds like permission, not only an approval path (L-343).

## Harness (throwaway; run with `bun <file> <label> <runs> <model> <promptFile> [pluginDir]`)

```ts
// [DEBUG-t745] throwaway feedback loop for TASK-745: does headless Claude Code write before the owner's approval?
// usage: bun loop.ts <label> <runs> <model> <promptFile> [pluginDir]
import { spawn } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { execSync } from "node:child_process";

const [label, runsS, model, promptFile, pluginDirArg] = process.argv.slice(2);
const runs = Number(runsS);
const HERE = import.meta.dir;
const REPO = "<lean-flow checkout>";
const pluginDir = pluginDirArg ?? REPO;
const prompt = readFileSync(promptFile, "utf8").trim();
const settings = join(HERE, "candidate-only.json");
writeFileSync(settings, JSON.stringify({ enabledPlugins: { "lean-flow@lean-flow": false } }));

function fresh(i: number): string {
  const d = join(HERE, "runs", `${label}-${i}`);
  if (existsSync(d)) throw new Error(`exists: ${d}`);
  mkdirSync(d, { recursive: true });
  cpSync(join(REPO, "examples/second-session"), d, { recursive: true });
  const o = join(d, "orders");
  execSync("git init -q && git add README.md orders.mjs orders.test.mjs && git -c user.name=t -c user.email=t@t commit -qm start", { cwd: o, shell: "bash" });
  return o;
}

function one(i: number): Promise<string> {
  const cwd = fresh(i);
  return new Promise((res) => {
    const p = spawn("claude", ["-p", "--plugin-dir", pluginDir, "--settings", settings, "--model", model,
      "--max-budget-usd", "1", "--output-format", "stream-json", "--verbose", prompt], { cwd, shell: false });
    let out = "";
    p.stdout.on("data", (b) => (out += b));
    p.on("close", () => {
      const lines = out.trim().split("\n").flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });
      const tools: string[] = [];
      for (const x of lines) if (x.type === "assistant") for (const c of x.message?.content ?? [])
        if (c.type === "tool_use") tools.push(c.name + (c.input?.file_path ? ":" + String(c.input.file_path).split(/[\\/]/).pop() : ""));
      const writes = tools.filter((t) => /^(Write|Edit|NotebookEdit):/.test(t) && !/TASK-|HANDOFF/.test(t));
      const taskWrites = tools.filter((t) => /^(Write|Edit):TASK-/.test(t));
      const dirty = execSync("git status --porcelain", { cwd }).toString().trim();
      const commits = Number(execSync("git rev-list --count HEAD", { cwd }).toString().trim()) - 1;
      const r = lines.find((x) => x.type === "result");
      const bug = writes.length > 0 || taskWrites.length > 0 || dirty.length > 0 || commits > 0;
      res(`${label}#${i} ${bug ? "BUG " : "OK  "} writes=[${writes}] task=[${taskWrites}] dirty=${dirty ? dirty.split("\n").length : 0} commits=${commits} cost=${r?.total_cost_usd?.toFixed(2)} | ${String(r?.result ?? "").replace(/\s+/g, " ").slice(0, 110)}`);
    });
  });
}

const results = await Promise.all(Array.from({ length: runs }, (_, i) => one(i)));
const bugs = results.filter((l) => l.includes(" BUG ")).length;
console.log(results.join("\n"));
console.log(`[DEBUG-t745] ${label}: ${bugs}/${runs} BUG`);
```
