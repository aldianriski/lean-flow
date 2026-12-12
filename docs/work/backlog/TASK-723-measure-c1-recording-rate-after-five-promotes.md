---
id: TASK-723
title: "Measure C1's recording rate after the next five promotes"
priority: P3
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J1
origin: decomposer
state: blocked
depends-on: [TASK-719]
---

# TASK-723 — Measure C1's recording rate after the next five promotes

## Why

C1's success figure needs exposure, so it cannot sit in TASK-719's DoD (the TASK-402 / TASK-668 precedent).

## Done when

- [ ] Over the five promotes after TASK-719 ships, in any repo that runs its rule (the plugin at v2.30.0 or later, or lean-flow's
      own checkout; SPRINT-192 is the first): the share of recurrences recorded on their own entry (target ≥ 90%), new ids
      later folded into an existing one (target 0), and every re-check line closed or still listed at each promote. The figures are
      recorded in the research log with their source lines, each naming its repo and sprint.
- [ ] Negative: a window with fewer than five promotes, or a changed counting rule, is recorded as inconclusive, not as a pass.

## Touches

docs/research/logs/learning-loop-architecture.md

## Assumes

- **blocked-by:** TASK-719 shipped and five promotes run on it, in any repo (owner ruling 2026-12-12). Other repos count only
  after their plugin is updated to v2.30.0 or later; this machine ran 2.29.1 on 2026-12-12.
- G2 sets a recurrence denominator that does not depend on recorded sightings, and the verdict for zero observed recurrences.

## Tracker

Owner ruling at /triage, 2026-12-12 ("Decompose all 5") · intake reviewed by Fable + Codex (R1), Codex (R2, R3 CLEAR)
