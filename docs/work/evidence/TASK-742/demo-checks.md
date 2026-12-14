# TASK-742 — Second-session demo checks

SPRINT-195 T6 · 2026-12-14 · Windows PowerShell · Node.js v24.16.0 · Bun 1.3.14

## Independent acceptance checks

From the worktree root, I copied the example into a new system temp directory
outside the worktree using `Copy-Item -LiteralPath examples/second-session -Destination $tempPath -Recurse`.
I entered the copy with `Push-Location (Join-Path $tempPath 'second-session/orders')`
and ran `node --test ../acceptance.test.mjs` at each step.

**Original.** Only the base check passed. Node exited 1.

```text
ℹ tests 4
ℹ suites 0
ℹ pass 1
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 98.0805
```

**Header fix.** I replaced the empty-input branch in the copy of `orders.mjs` with the line below.
The base and empty-input checks passed. Node exited 1.

```js
  if (orders.length === 0) return 'id,cents';
```

```text
ℹ tests 4
ℹ suites 0
ℹ pass 2
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 126.8473
```

**Cancelled-order fix.** I kept the header fix and replaced the row expression with the following.
Filtering preserves input order, and the existing join leaves out the trailing newline.
The mixed batch kept paid and pending orders, and the all-cancelled batch produced exactly `id,cents`.
Node exited 0.

```js
  const rows = orders
    .filter(order => order.status !== 'cancelled')
    .map(order => order.id + ',' + order.cents);
```

```text
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 123.0549
```

I deleted the temp copy with `Remove-Item -LiteralPath $resolvedTemp -Recurse`
after checking its resolved path and confirmed its removal with `Test-Path`.
The worktree's `orders.mjs`, both test files and the orders README match the
owner's bundle by SHA-256. TRY-IT matches after the single Kimi sentence deletion.

## Repository test discovery

From the worktree root, I ran `bun test` and searched its complete combined
output with `rg -in -F examples`. The search exited 1 with zero matches.
No demo test file appeared in the output.

```text
 659 pass
 4 fail
 2 errors
 1567 expect() calls
Ran 663 tests across 22 files. [150.95s]
```

That run was inside the builder's sandbox, which could not read the parent checkout (`EPERM`), so the coordinator re-ran it outside the sandbox (2026-12-14):

- Worktree root, `bun test`: 663 pass, 1 fail, 2 errors; `examples` appears 0 times in the output. The 2 errors are `Module not found "node_modules/typescript/lib/tsc.js"` (a worktree has no `node_modules`).
- Main checkout at bb0ff9a2 (before this change), `bun test`: 670 pass, 1 fail. The one failure is the same in both: `check-epic-archive.ts matches check-epic-archive.sh (differential parity)` on `evals/fixtures/epic-state/`. It predates this task and is unrelated to `examples/`.

So the demo's tests are not executed by the repo's own test run.

## QA gate inspection

This command exited 1 with zero matches. `scripts/qa-check.sh` runs no test
discovery of its own. The fixture wrappers that invoke Bun select explicit
test files under `evals/`. I inspected the script and wrappers and left the
full gate unrun as requested.

```sh
rg -n '^[^#]*(bun[[:space:]]+test|node[[:space:]]+--test)|examples/|\.test\.mjs' scripts/qa-check.sh
```

## Plugin payload

I ran `bun scripts/build-release-branch.ts --dry-run` before editing, while
the worktree was clean. The script requires a clean tree and emits a count
and byte total.

```text
dry run: 100 files, 809685 bytes
```

For the path listing, I applied the script's `SHIP_FILES` and `SHIP_PREFIXES`
to `git ls-files --cached` plus all five new demo paths, then included the
generated `.gitattributes`. The selected tracked paths also matched
`git ls-files -- .claude-plugin/plugin.json spec/STANDARD.md LICENSE skills/`.

```powershell
$tracked = @(git ls-files --cached)
$demoFiles = @(Get-ChildItem -LiteralPath 'examples/second-session' -Recurse -File |
  Resolve-Path -Relative | ForEach-Object { $_.Substring(2).Replace('\','/') })
$selected = @($tracked + $demoFiles | Where-Object {
  $_ -cmatch '^(\.claude-plugin/plugin\.json|spec/STANDARD\.md|LICENSE)$|^skills/'
})
$selected + '.gitattributes' | rg -n -F 'examples/'
```

The listing had 99 tracked paths plus the generated file, matching the
dry-run total. The grep exited 1 with zero `examples/` matches.
