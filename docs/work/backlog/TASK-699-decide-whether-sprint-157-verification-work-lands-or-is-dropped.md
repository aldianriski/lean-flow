---
id: TASK-699
title: "Decide whether SPRINT-157's verification work lands or is dropped"
priority: P3
size: S
risk: low
autonomy: HITL
class: decision
tier: P
authority: J2
origin: close-retro
state: needs-info
depends-on: []
---

# TASK-699 — Decide whether SPRINT-157's verification work lands or is dropped

## Why

SPRINT-157 ran as a parallel stream and never merged to main. Its three local branches hold the work:
`sprint-157-reusable-verification` (21 commits whose patches are not on main; on that branch SPRINT-157 is still `active`,
with TASK-577 and 578 done and TASK-579 and 580 in progress), `sprint157-t1-index` and `sprint157-t4-docs`. Main has no
TASK-577 to 580 files and no SPRINT-157 plan. SPRINT-185's close removed the stream's worktree directories after a Codex
check; the branches were kept, since removing a directory decides nothing about the work (owner ruling at close, 2026-11-22).

## Done when

- [x] Each of the three branches has a recorded owner ruling: land (as new tasks against current main), drop, or keep, with the reason. ✓ § Decision
- [x] A ruling to drop deletes that branch only after its commits are named in the ruling; a ruling to land files the follow-up tasks in `docs/work/backlog/`. ✓ § Decision · TASK-717

## Decision

2026-12-12, the owner at /triage: **land T1 only; drop T2, T3 and T4; delete all three branches.**

- The two smaller branches are contained in the big one. `sprint157-t1-index` (tip `07f65c74`) and `sprint157-t4-docs`
  (tip `6d922d78`) are both reachable from `sprint-157-reusable-verification` (tip `23678c02`), which merged T1 and T4.
  Commits not on main (`main..sprint-157-reusable-verification`): 23678c02 e7174212 7f9f55fb c0c7aeda 39c84774 19fdaf1c
  0a20307d 6d922d78 ee06fd47 52ff5b49 78604198 9e55eb42 a17535aa 2aa8cc2c 9c42d332 07f65c74 5e939ceb 545bc858 5f53ad84
  e78efcc4 0c01f5c9 9f094bea 3f03f0a4. Merge base `712968f4`.
- **T1** (`07f65c74`, CRLF metadata in `scripts/gen-index.sh`): still missing on main. It lands as **TASK-717** (`type: bug`),
  and its full patch is kept in `docs/work/evidence/TASK-717/` so the repro outlives the branch.
- **T2** (`9c42d332` · `c0c7aeda`, `app-verification.md`) and **T3** (`19fdaf1c`, `visual-reference-review.md`): dropped.
  Main never got these references, and nothing on main would call them.
- **T4** (`6d922d78`, eval and tooling onboarding docs): dropped. `docs/development/setup.md` has moved on since (SPRINT-188).

## Touches

none (a decision; any follow-up work is filed as its own task)

## Assumes


## Tracker

- SPRINT-185 close (TD-246 worktree sweep) · `docs/sprint/archive/SPRINT-159-work-types-and-bug-items.md` · branches listed above
