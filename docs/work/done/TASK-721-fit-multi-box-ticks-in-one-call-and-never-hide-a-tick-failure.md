---
id: TASK-721
title: "Make ticking several boxes fit in one tool call, and never hide a tick's failure"
type: bug
priority: P2
size: M
risk: med
autonomy: HITL
class: execution
tier: X
authority: J1
sprint: SPRINT-191
origin: decomposer
state: ready
depends-on: []
---

# TASK-721 — Make ticking several boxes fit in one tool call, and never hide a tick's failure

## Symptom

`record-line tick` runs the freeze and layers checkers on every call, so a loop of ticks overruns the 120 s tool timeout, and a
chained tick with silenced output hid a real red.

## Repro

SPRINT-181 T3: TASK-674's last tick ran past 120 s. SPRINT-182 T2: TASK-677's tick was backgrounded past 120 s. SPRINT-182 T3:
TASK-678's tick chain sent its output to /dev/null and hid a `check-layers-completeness` red.

## Expected

Ticking a task's boxes completes within one tool call, and every red is shown.

## Actual

As in the repro.

## Evidence

L-326 ×3 · research `loop-audit-2026-11` #2 · commits `46295349`, `c9a755ef`.

## Done when

- [x] Ticking all boxes of a 5-box task in one call finishes under 120 s on this host and runs each checker once. A single tick's ✓ 5-box tick 10.01 s vs single tick 9.98 s on this Windows host at 4-6% CPU load (scratch clone, probe members); each checker's verdict line printed once
      time and the host load are recorded beside it.
- [x] A checker FAIL during a multi-box tick still prints its FAIL line and exits non-zero, shown by a retained must-FAIL fixture. ✓ retained fixture multi-box tick FAIL stays visible: exit 1, FAIL line and the boxes-stay-ticked line (99 pass, 0 fail)
- [x] L-326's durable rule (`docs/LEARNINGS.md` § Durable rules › host-tooling) is rewritten to the new behaviour and says never to ✓ L-326's durable rule rewritten (one call per task, never redirect a tick's output); no shipped line changed
      redirect a tick's output. Any shipped line stays host-neutral, naming no lean-flow script path.
- [x] Negative: a single-box tick behaves exactly as today (same output lines, same exit code), shown by the existing fixtures. ✓ existing single-tick fixtures unchanged and green (99 pass, 0 fail); scoped review CLEAR on byte-identical single-box output

## Touches

scripts/lib/tick-box.ts · scripts/lib/record-line.ts · their fixtures · docs/LEARNINGS.md (durable rule)

## Tracker

Owner ruling at /triage, 2026-12-12 ("Decompose all 5") · intake reviewed by Fable + Codex (R1), Codex (R2, R3 CLEAR)
