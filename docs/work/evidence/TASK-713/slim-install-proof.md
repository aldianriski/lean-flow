# TASK-713 — slim install, proved locally before any push

Run 2026-12-02 by the coordinator, SPRINT-189 T4, Claude Code 2.1.334. Mechanism (owner pick at TASK-712): a plugin-only
branch the marketplace installs from, built by `bun scripts/build-release-branch.ts`. The branch is `dist`, not
`release`: the old side branch `release/2.0.0-rc.1` blocks that name (owner popup "Name it `dist` (Recommended)").

**Refs to publish, in this order:** `refs/heads/dist`, then `main`. A PATCH takes no tag (deployment-guide.md).

## Build

`bun scripts/build-release-branch.ts` on release commit `6fd9ec78` (2.29.1):
`dist -> b09712f8 (2.29.1, 100 files, 798366 bytes)`. Outside `skills/` it ships `.claude-plugin/plugin.json`,
`.gitattributes`, `LICENSE` and `spec/STANDARD.md`. Rerun on `c65c7a5e`: `dist already matches HEAD's plugin files`.
Fixtures: `bun test evals/build-release-branch.test.ts` 9 pass, 0 fail (allowlist, dirty tree, lockstep mismatch, missing
version, non-ASCII path, unreachable origin, a matching origin with no local branch, parenting, file mode).

## Isolated install and upgrade (scratch `CLAUDE_CONFIG_DIR`, never the owner's config)

Local directory marketplace named `lean-flow`, plugin `lean-flow`: the repo's own entry with only the URL swapped to
`file:///D:/Project/lean-flow`.

| Step | Source | Result |
|---|---|---|
| install 2.29.0 | `url` + `ref: v2.29.0` (the old full-repo shape) | 3,018 files, 52,422,771 bytes (1,977 tracked + 1,041 `node_modules`) |
| `marketplace update` + `plugin update` | `url` + `ref: dist`, version 2.29.1 | "updated from 2.29.0 to 2.29.1"; the 2.29.0 dir gets `.orphaned_at` |
| 2.29.1 cache dir | `<cfg>/plugins/cache/lean-flow/lean-flow/2.29.1` | **100 files, 798,366 bytes**; no `node_modules`, `evals/`, `docs/`, `scripts/`, `TECH-DEBT.md` |
| `claude plugin details` | | Skills (16), all present |

Counting: `find <dir> -type f | wc -l` (hidden files included) and `du -sb <dir>`, as in the TASK-712 note. Against the
epic baseline (3,024 files, 57 MB): −96.7% files, −98.6% bytes, inside the 150 files / 2 MB cap.

## Smoke operations from the slim install

The owner's lean-flow was disabled for the runs and re-enabled after (owner popup "Disable yours briefly (Recommended)");
`claude plugin list` shows it enabled again. Each run was headless `claude -p ... --plugin-dir <2.29.1 cache dir>` in an
unrelated throwaway repo (`README.md`, `calc.py`, one commit); every session's skill base directory was the 2.29.1 cache dir.

| Run | Prompt | Result | Session · cost |
|---|---|---|---|
| 1 | `/lean-flow:prime` | banner printed; `Skills: n/a (no local plugin repo; installed copy is 2.29.1)`; next step `/lean-doc-generator init` | `e159a174` · 0.24 USD |
| 2 | `/lean-flow:lean-doc-generator` review README.md against the standard, report only | read `<install>/spec/STANDARD.md` (v0.21.0) and `templates/README.md.template`; findings reported, nothing written | `a13406e7` · 0.39 USD |
| 3 | `/lean-flow:orchestrator quick "add a subtract function to calc.py with a test"` | loaded, ran intake recon, drafted G1 and parked: "it needs your approval, and this session can't ask for it"; no file changed | `89f4ca12` · 0.33 USD |
| neg | run 2 against a copy of the install with `spec/STANDARD.md` removed | "the standard this skill cites (`spec/STANDARD.md`) is missing from the skill copy", so the review was partial | `89744d41` · 0.32 USD |

Smoke repo `git status` after the runs: clean.

## Codex and Kimi

`.codex-plugin/plugin.json` and `.kimi-plugin/plugin.json` changed only in `version` (2.29.1); both keep
`"skills": "./skills/"` and install `main` from the repo root, as before. Their INSTALL.md sections are unchanged.
Not run on either agent (out of EPIC-027 scope beyond install text).

## Reviews

Codex R1 NOT CLEAR (2 blocking: rollback reused the bad version; T2 Layers lacked TECH-DEBT.md; 4 should-fix in the script),
all fixed in `ba3561b1`; R2 CLEAR.

## Off-host gate (2026-12-12)

`gate-remote.ts` on `fa6f57cc`: bun test 651 pass, 1 fail ("an executable file keeps its mode"). On Linux
(`core.fileMode=true`) the fixture's index-only chmod left the tree dirty, so the builder refused it as it should.
The fixture now sets the bit on disk too (`6e283534`); the script is unchanged. Rerun on `6e283534`:
**bun test 652 pass, 0 fail · QA-CHECK: 245 pass, 0 fail**, exit 0.
