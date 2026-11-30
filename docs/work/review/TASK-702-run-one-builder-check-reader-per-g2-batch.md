---
id: TASK-702
title: "Run one builder-check reader per G2 batch"
type: feature
priority: P1
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J2
origin: decomposer
sprint: SPRINT-186
state: ready
depends-on: []
---

# TASK-702 — Run one builder-check reader per G2 batch

## Why

Five parallel readers each re-pay the full substrate for one design (dispatch.md cost term; motion-studio SPRINT-004 and
SPRINT-005 each spawned one reader per task). Owner ruling (3), 2026-11-30. Buildable on its own; shared-file order is G2's.

## Done when

- [x] builder-check.md step 1: one fresh reader per G2 batch, handed every design record in the batch, with no per-size ✓ builder-check.md step 1: one reader per G2 batch, every design, no per-size split, mvp one reader; c214cacc
      split; mvp is one design, so one reader as today.
- [x] The reader prompt asks for each contradiction and question tagged with its `Tn`; the coordinator still records one ✓ reader prompt tags each item with its Tn; step 4 one builder-check · Tn line per task unchanged; record-line fixtures 93 pass
      `builder-check · Tn` line per task, in the existing format.
- [x] orchestrator SKILL.md's G2 builder-check line says per batch. ✓ orchestrator SKILL.md G2 line: 'one fresh reader per G2 batch, given every task design'; c214cacc
- [x] CHANGELOG `[Unreleased]` names the change. ✓ CHANGELOG [Unreleased] T3 entry, a8c5c963
- [x] Negative: a G2 missing a task's `builder-check · Tn` line still counts as unsigned, and an overnight pre-flight still ✓ night-run.md unchanged (git diff empty since plan_commit); per-task lines still required at G2 and pre-flight; Codex joint review T3 CLEAR
      checks for one line per task (night-run.md unchanged).

## Touches

skills/orchestrator/references/builder-check.md · skills/orchestrator/SKILL.md · CHANGELOG.md

## Assumes

- `scripts/lib/record-line.ts` and its fixtures need no change (format unchanged).
- One reader covers every design in the batch whenever the check runs; the existing `not run (no fresh reader)` fallback
  and disclosure stay as they are.

## Tracker

Owner ruling 2026-11-30 (3), popup.
