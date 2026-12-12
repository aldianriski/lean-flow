---
sprint: 192
slug: crlf-safe-index-metadata
owner: Maintainer
last_updated: 2026-12-12
status: active
plan_commit: d63dcf58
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

**Retrieval check** — [at close]

**Cost** — [at close]

**Worked**
- [at close]

**Friction**
- [at close]

**Pattern candidate**
- [at close]
