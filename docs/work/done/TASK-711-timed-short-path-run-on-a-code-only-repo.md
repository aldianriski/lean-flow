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

- [x] A new throwaway repo exists, copied from a small real codebase with its docs/ and agent files removed. ✓ D:/Research/lf-trial-clinic-1: git archive of clinic-ab @ e8acc6c, docs/ removed (no agent files present), seed commit 4ea1ba8
- [x] The owner follows TASK-710's Quickstart on the published v2.29.0 from the install command to one verified change on that repo; the intake questions and the G1 sign-off are inside the clock. ✓ owner ruling Hybrid (scope-change logged before the run): README install prompt run headless 04:46:25-04:47:14 (v2.29.0 from GitHub), the owner's /orchestrator quick 04:48:47 to commit 8db9848 04:52:52, G1 popup answered 04:49:54 inside the clock
- [x] A timestamped transcript and the elapsed time are saved under docs/work/evidence/TASK-711/, with each friction the run hit and whether it blocked. ✓ docs/work/evidence/TASK-711/run-1.md: timeline from both transcripts, elapsed 4 min 54 s run time (6 min 27 s wall), frictions F1-F3 each marked non-blocking
- [x] Each blocking friction is fixed in the repo (a defect fix, listed in the evidence with the commit) or, if not fixable under D1, filed as a TD; the fixes are proven on a local candidate (a --plugin-dir run on a fresh copy, timed and saved). ✓ no blocking friction, so no fix or local-candidate run was needed; non-blocking F1 filed as TD-328, F2/F3 routed in run-1.md
- [x] The evidence states whether C2 is met now (the v2.29.0 run took 30 minutes or less with no blocking friction) or waits for TASK-714's re-run on the released fix. After three runs that all miss, the task stops and the owner rules on the path; stopping never ticks C2. ✓ run-1.md § Verdict: C2 met now on published v2.29.0 (4:54 run time <= 30 min, no blocking friction); one run, so the three-run stop never applied
- [x] Negative: no real project directory is modified by any run, and no fix adds a skill, check, ledger or feature (D1). ✓ clinic-ab: git status clean, HEAD e8acc6c unchanged; only the new trial repo was written; no fix was made, so nothing to check against D1

## Touches

docs/work/evidence/TASK-711/ · any skill or reference a blocking defect names, surgically, each fix listed in the evidence.

## Assumes

- Open: on a repo with no docs/ at all, whether intake (layout check, unprofiled advice) works inside 30 minutes. The run is the test; defects are fixed (D1 allows). On a fresh repo `quick` routes through /task-decomposer to write one task file (skills/orchestrator/SKILL.md:25), then G1 only (SKILL.md:19).
- The owner's run is an insider run; outside proof is the later trials slice.
- C2 in the Done-when above is the epic's short-path condition.

## Tracker

EPIC-027 condition "one documented short path ... timed run" · owner popups 2026-12-02 (Q1, Q2, Q2b, Q3)
