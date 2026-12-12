---
id: TASK-724
title: "Re-measure first-run system-verify reds after the coordinator precheck ships"
priority: P3
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J1
origin: manual
state: blocked
depends-on: [TASK-722]
---

# TASK-724 — Re-measure first-run system-verify reds after the coordinator precheck ships

## Why

The C3 effect test missed (research log `learning-loop-architecture` Round 9, SPRINT-191 T1): first-run red stayed at 7 of 10
closes across S139–S148 (target ≤ 3, baseline 7), and runs per sprint fell to 1.9 (target ≤ 1.5). By C3's own rule a miss
reopens S138 T3's concern (the merge-back check). Round 9 found that 6 of the 7 reds were coordinator writes or Layers
declarations, written after any merge-back, so the merge-back check could not have caught them. TASK-722 targets that cause.
This task measures whether it worked.

## Done when

- [ ] Over the first 10 sprint closes after TASK-722 ships, first-run red and QA_FULL runs per sprint are counted by Round 9's
      selector and compared with C3's targets (≤ 3 of 10, ≤ 1.5), each red with its cause class. The result is appended to the
      research log.
- [ ] Negative: a window with fewer than 10 closes, or a changed selector, is recorded as inconclusive, not as a pass.

## Touches

docs/research/logs/learning-loop-architecture.md

## Assumes

- **blocked-by:** TASK-722 shipped, and 10 sprint closes after it. Only lean-flow's own closes count: `record-line precheck` is
  maintainer tooling that no other repo runs.
- **kill-switch (L-068, owner ruling 2026-12-12):** fewer than 10 closes by 2027-03-31 → record the closes that exist as
  inconclusive in the research log and cancel this task to `.out-of-scope/`, without re-litigating.

## Tracker

SPRINT-191 T1 (TASK-720) · research `learning-loop-architecture` C3 and log Round 9
