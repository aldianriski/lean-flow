---
sprint: 192
slug: crlf-safe-index-metadata
owner: Maintainer
last_updated: 2026-12-12
status: closed
plan_commit: d63dcf58
close_commit: a8b011d6
update_trigger: sprint execute/close events
---

# SPRINT-192 — CRLF-Safe Index Metadata

> **Theme:** Land SPRINT-157's lost T1 fix as a reproduced bug: the knowledge-index generator drops a file's metadata when the
> file has CRLF line endings. Reproduce it on today's main first, and cancel it if it does not reproduce.

## Scope

**In:** reproduce the CRLF metadata loss with SPRINT-157 T1's fixtures, then the two-line fix, green on the VPS gate and Windows.
**Out (deferred):** a version bump, tag or push · TD-330 (the prose-density mismatch) · TD-331 (the precheck's accepted Lows) ·
any other gen-index change.

## Members

- docs/work/todo/TASK-717-gen-index-drops-metadata-from-crlf-files.md

## Plan

### T1 — Keep index metadata on CRLF files `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `scripts/gen-index.sh` · `evals/run-gen-index-locale-fixtures.ts` · `evals/fixtures/gen-index-locale/`
Depends-on: none
Cites: TASK-717 · `docs/work/evidence/TASK-717/sprint-157-t1-07f65c74.patch` · `docs/knowledge-index.md`
Reproduce first: the bug is latent here (LF checkout), so the fixtures must redden the unfixed generator before the fix counts.

**Acceptance:** the patch's fixtures redden the unfixed generator and pass with the fix, while an LF checkout's index stays
byte-identical.

## Decisions (pre-locked)

- **D1** — A reproduction gates the fix: if the fixtures stay green on today's generator, TASK-717 is cancelled as not
  reproduced, not built (its own first box).

## Assumptions

- **A1** — SPRINT-157 T1's fixtures still apply to today's runner. *Confirm: T1's first step, applying the patch's eval hunks.*

## Execution Log

> **Lives in its own file** — [`logs/SPRINT-192-crlf-safe-index-metadata.md`](logs/SPRINT-192-crlf-safe-index-metadata.md).

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|
| `scripts/gen-index.sh` · `evals/run-gen-index-locale-fixtures.ts` · `evals/fixtures/gen-index-locale/` | T1 | strip one trailing CR per awk line so CRLF files keep their tags and domain; LF/CRLF/mixed + inner-CR fixtures | Low | red 19/2 → green 21/0; VPS gate 238/0 |

## Retro

**Retrieval check** — yes. D1's reproduce-first rule found the bug was real on main (19 / 2) before any fix went in. The
seeded wrong design (L-007 and the consequential-G seed rule) showed the new inner-CR case can fail, where its first two runs
had only passed. The memory note to ship seed edits as a script file was followed: a scratchpad TS seed with a match count of 2.
Edit-safety (c) caught L-339: the precheck's file count, not its PASS, showed the partial stage.

**Cost** — inline in one session, no dispatches. Four local fixture runs (about 1 min each) and one off-host full gate (about 2
min). Session token totals were not read.

**Worked**
- Keeping the dead branch's commit as a patch under `docs/work/evidence/` made the re-file cheap: two of three hunks applied
  as they stood, and the third conflicted on one import line.
- T1's binary-awk mode on Windows reproduced a bug this host's native awk hides, so "pass on Windows" meant something.

**Friction**
- A `git add` with one renamed-away path staged nothing, and the precheck then passed over 2 of 4 files (L-339).
- The installed plugin (2.29.1) was behind the repo (2.30.0). The skills used here matched the repo apart from line endings, so
  nothing changed, but each one needed a diff to know that.

**Pattern candidate**
- Read a precheck's staged-file count against the intended set before committing (L-339, count 1).
