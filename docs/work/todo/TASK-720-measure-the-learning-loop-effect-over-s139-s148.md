---
id: TASK-720
title: "Measure the learning loop's effect over S139-S148 from the Execution Logs and record the verdict"
priority: P2
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J1
sprint: SPRINT-191
origin: decomposer
state: ready
depends-on: []
---

# TASK-720 — Measure the learning loop's effect over S139-S148 from the Execution Logs and record the verdict

## Why

Research `learning-loop-architecture` C3. The S148 log round it promised was never appended. Owner ruling 2026-12-12: measure from
the Execution Logs, as the baseline was ("21 stated, 24 by logs"), and drop C3's Cost-line half (per-sprint fields that never
shipped), because it would add a record step.

## Done when

- [ ] A round in `docs/research/logs/learning-loop-architecture.md` gives, for the pre-registered window S139–S148, each of C3's
      three figures against its target: first-run reds (≤ 3 of 10, baseline 7), gate runs per sprint (≤ 1.5, baseline 2.4), reds on
      a leg the command passed on that revision (0). Each figure names its source log lines and is counted by the baseline's rules.
- [ ] The research doc's C3 row is marked met, missed or inconclusive, with the figures, and records that its Cost-line half was
      dropped by owner ruling.
- [ ] A missed target files a backlog task that reopens S138 T3's concern, as C3 states.
- [ ] Negative: a figure the logs cannot establish (a missing gate line, an unknown revision or leg) is recorded as inconclusive,
      never as a pass.

## Touches

docs/research/logs/learning-loop-architecture.md · docs/research/learning-loop-architecture.md

## Tracker

Owner ruling at /triage, 2026-12-12 ("Decompose all 5") · intake reviewed by Fable + Codex (R1), Codex (R2, R3 CLEAR)
