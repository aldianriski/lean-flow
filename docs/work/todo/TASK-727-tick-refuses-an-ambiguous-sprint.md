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

- [ ] A stamped task's sprint resolves to exactly one file before anything is written; with 0 or ≥2 matches tick-box
      exits non-zero with a named refusal and the task file is byte-identical (`git hash-object` unchanged).
- [ ] Retained must-FAIL fixtures for 0 and 2 matches in the record-line fixture harness; one run on a real member.
- [ ] Negative: a task with no `sprint:` stamp still ticks and skips the checks as today; a stamped task with one match
      ticks and reaches both freeze and layers checks; a checker failure after a valid tick keeps its current policy.

## Touches

scripts/lib/tick-box.ts · evals/run-record-line-fixtures.ts + fixtures

## Assumes

- none

## Tracker

Codex review 2026-12-13 §2 "A task checkbox can change even when its sprint is ambiguous"; probe cases 5–6
