---
id: TASK-711
title: "Time the short path on a fresh code-only repo and fix what blocks it"
type: feature
epic: EPIC-027
priority: P1
size: M
risk: med
autonomy: HITL
class: execution
tier: X
authority: J2
origin: decomposer
sprint: SPRINT-189
state: ready
depends-on: [TASK-710]
---

# TASK-711 — Time the short path on a fresh code-only repo and fix what blocks it

## Why

EPIC-027's short-path condition requires a recorded, timed run of 30 minutes or less from install to a useful result on a fresh code-only repo. This task makes the first measurement on the published release and repairs what blocks it.

## Done when

- [ ] A new throwaway repo exists, copied from a small real codebase with its docs/ and agent files removed.
- [ ] The owner follows TASK-710's Quickstart on the published v2.29.0 from the install command to one verified change on that repo; the intake questions and the G1 sign-off are inside the clock.
- [ ] A timestamped transcript and the elapsed time are saved under docs/work/evidence/TASK-711/, with each friction the run hit and whether it blocked.
- [ ] Each blocking friction is fixed in the repo (a defect fix, listed in the evidence with the commit) or, if not fixable under D1, filed as a TD; the fixes are proven on a local candidate (a --plugin-dir run on a fresh copy, timed and saved).
- [ ] The evidence states whether C2 is met now (the v2.29.0 run took 30 minutes or less with no blocking friction) or waits for TASK-714's re-run on the released fix. After three runs that all miss, the task stops and the owner rules on the path; stopping never ticks C2.
- [ ] Negative: no real project directory is modified by any run, and no fix adds a skill, check, ledger or feature (D1).

## Touches

docs/work/evidence/TASK-711/ · any skill or reference a blocking defect names, surgically, each fix listed in the evidence.

## Assumes

- Open: on a repo with no docs/ at all, whether intake (layout check, unprofiled advice) works inside 30 minutes. The run is the test; defects are fixed (D1 allows). On a fresh repo `quick` routes through /task-decomposer to write one task file (skills/orchestrator/SKILL.md:25), then G1 only (SKILL.md:19).
- The owner's run is an insider run; outside proof is the later trials slice.
- C2 in the Done-when above is the epic's short-path condition.

## Tracker

EPIC-027 condition "one documented short path ... timed run" · owner popups 2026-12-02 (Q1, Q2, Q2b, Q3)
