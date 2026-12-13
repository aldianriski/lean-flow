---
id: TASK-727
title: "Refuse a tick when the task's sprint stamp resolves to zero or several sprint files"
type: bug
priority: P2
size: S
risk: low
autonomy: HITL
class: execution
tier: G
authority: J1
sprint: SPRINT-193
origin: decomposer
state: ready
depends-on: []
---

# TASK-727 — Refuse a tick when the task's sprint stamp resolves to zero or several sprint files

## Why

Codex review 2026-12-13 §2 (Medium), reproduced. Tier G, other (maintainer-only).

## Symptom

A DoD box is ticked while its freeze and layers checks never ran.

## Repro

Stamp a member `sprint: SPRINT-901`; remove the sprint file (0 matches) or add a second `SPRINT-901-*.md` (2 matches);
run `record-line tick TASK-901 1 <evidence>`.

## Expected

A named refusal, exit non-zero, task file unchanged.

## Actual

`box 1 ticked`, then `resolves to 0 (or 2) top-level file(s) -- checks skipped`, exit 0: the write happens before the
sprint is resolved.

## Evidence

Codex probe cases 5–6, reproduced 2026-12-13 on Bun 1.3.14 at 54afb06d.

## Done when

- [x] A stamped task's sprint resolves to exactly one file before anything is written; with 0 or ≥2 matches tick-box ✓ 53c03873: the sprint resolves before any write; 0 or 2 matches refuse with exit 2, the count and nothing written, hash unchanged (record-line harness)
      exits non-zero with a named refusal and the task file is byte-identical (`git hash-object` unchanged).
- [x] Retained must-FAIL fixtures for 0 and 2 matches in the record-line fixture harness; one run on a real member. ✓ the 0 and 2 cases fail on the unchanged tick-box and pass now (126 of 126); real member: this tick of TASK-727 resolved SPRINT-193 to one file, wrote, and ran both checks
- [x] Negative: a task with no `sprint:` stamp still ticks and skips the checks as today; a stamped task with one match ✓ no-stamp, one-match and the L-338 after-tick policy fixtures stay green; scoped reviewer CLEAR
      ticks and reaches both freeze and layers checks; a checker failure after a valid tick keeps its current policy.

## Touches

scripts/lib/tick-box.ts · evals/run-record-line-fixtures.ts + fixtures

## Assumes

- none

## Tracker

Codex review 2026-12-13 §2 "A task checkbox can change even when its sprint is ambiguous"; probe cases 5–6
