---
id: TASK-717
title: "gen-index.sh drops a file's metadata when the file has CRLF line endings"
type: bug
priority: P3
size: S
risk: low
autonomy: HITL
class: execution
tier: G
authority: J1
sprint: SPRINT-192
origin: triage-bug
state: ready
depends-on: []
gates_signed: G1 @ b52210ed
---

# TASK-717 — gen-index.sh drops a file's metadata when the file has CRLF line endings

## Symptom
`scripts/gen-index.sh` matches the learning headings and the `---` frontmatter delimiters against whole lines. A CRLF file's
lines end in `\r`, so the delimiters never match: that file's tags and domain drop out of `docs/knowledge-index.md`, and with
mixed endings a body field can overwrite a frontmatter one.

- **Severity:** low. The script is maintainer-only; no consumer runs it.
- **Blast radius:** the generated knowledge index and its `--check` leg in `qa-check.sh`. Latent on this host, where the
  checkout is LF and `gen-index.sh --check` passes (2026-12-12). A POSIX awk reading CRLF input shows it, and so does a fresh
  `core.autocrlf=true` clone; Windows' native text-mode awk masks it.
- **Reported:** 2026-11-02 by SPRINT-157 T1 (TASK-577), on a branch that never merged. Re-filed by the TASK-699 ruling, 2026-12-12.

## Repro
1. Apply the fixtures (not the `scripts/gen-index.sh` hunk) from `docs/work/evidence/TASK-717/sprint-157-t1-07f65c74.patch` to main.
2. Run `bun evals/run-gen-index-locale-fixtures.ts`.
3. T1 recorded RED on the unfixed generator: `9 pass / 2 fail`, both failures on CRLF and mixed-ending metadata rows.

## Expected
The same index rows for LF, CRLF and mixed-ending inputs.

## Actual
CRLF and mixed inputs lose their metadata rows (T1's pristine run, above).

## Evidence
- `docs/work/evidence/TASK-717/sprint-157-t1-07f65c74.patch`: SPRINT-157 T1's full commit. It has the two-line fix (strip one
  trailing `\r` before each awk match, keeping any internal CR), the LF/CRLF/mixed fixtures and the fixture-runner change.
  T1 recorded GREEN at `11 pass / 0 fail`. The branch that held it was deleted by the TASK-699 ruling.

## Done when
- [x] Re-run on today's main first: the patch's fixtures redden the unfixed generator. If they stay green, record "not ✓ reproduced on main b52210ed: 19 pass / 2 fail, binary-crlf + binary-mixed (LF controls green, no re-baseline)
      reproduced" here and cancel this item.
- [x] With the fix, the fixtures pass on the VPS gate and on Windows. ✓ 68c788e8: Windows 21/0 (native + binary); VPS gate qa-check 238/0 incl. run-gen-index-locale-fixtures.ts PASS, bun test 652/0
- [x] Negative: on an LF checkout, `docs/knowledge-index.md` stays byte-identical (`gen-index.sh --check` PASS), and a CR ✓ repo gen-index.sh --check PASS, knowledge-index.md unchanged; inner-cr case reddens 2 of 21 under a seeded gsub(/\r/), restored hash 28ec0105
      inside a line is kept, not stripped. T1's commit names both as must-keep.

## Touches
`scripts/gen-index.sh` · `evals/run-gen-index-locale-fixtures.ts` · `evals/fixtures/gen-index-locale/metadata/`

## Assumes
- Known cause, trivial fix: the T1 commit names both. This is not a new `.sh` file; the no-new-shell-scripts rule does not apply.

## Tracker
TASK-699 ruling (2026-12-12) · SPRINT-157 T1 (TASK-577), commit `07f65c74`
