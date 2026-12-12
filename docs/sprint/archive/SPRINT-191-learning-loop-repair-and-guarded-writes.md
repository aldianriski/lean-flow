---
sprint: 191
slug: learning-loop-repair-and-guarded-writes
owner: Maintainer
last_updated: 2026-12-12
status: closed
plan_commit: ceaea789
gates_signed: G1,G2 @ 2983ce5e
close_commit: 6bcb6308
update_trigger: sprint execute/close events
---

# SPRINT-191 — Learning-Loop Repair and Guarded Writes

> **Theme:** Act on five research recommendations nobody had acted on. First, measure whether the learning loop works and repair
> the 98 false promotion pointers it reads. Then teach it to notice when a promoted rule fails again. Separately, make ticks fit one
> tool call and catch a coordinator's guarded write before the gate does.

## Scope

**In:** the learning loop's effect verdict over S139–S148 (C3) · the 98 pasted pointers restored (C4) · held/failed recurrences
and open re-checks at promote (C1) · multi-box ticks within 120 s, with no hidden failure (loop-audit #2) · coordinator guarded
writes checked before commit (loop-audit #1).
**Out (deferred):** C1's effect measurement (TASK-723, blocked on T3 and five promotes) · C3's Cost-line half (dropped by owner
ruling) · TASK-717 (CRLF metadata in the index generator) · a version bump, tag or push · any new checker, gate leg or ledger field.

## Members

- docs/work/todo/TASK-720-measure-the-learning-loop-effect-over-s139-s148.md
- docs/work/todo/TASK-718-restore-the-98-pasted-promotion-pointers.md
- docs/work/todo/TASK-719-record-promoted-rule-recurrences-and-list-open-re-checks.md
- docs/work/todo/TASK-721-fit-multi-box-ticks-in-one-call-and-never-hide-a-tick-failure.md
- docs/work/todo/TASK-722-catch-coordinator-guarded-writes-before-commit.md

## Plan

### T1 — Measure the learning loop's effect over S139–S148 from the Execution Logs `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `docs/research/logs/learning-loop-architecture.md` · `docs/research/learning-loop-architecture.md`
Depends-on: none
Cites: TASK-720 · research learning-loop-architecture C3
Measures today's loop before the recurrence work changes it, so that work's design starts from a number, not a guess. Counted by the baseline's
own rules, from the logs.

**Acceptance:** C3's three figures for S139–S148 are recorded against their targets, and the C3 row is marked met, missed or
inconclusive.

### T2 — Restore the 98 pasted promotion pointers `[size: M · risk: med · class: execution · HITL · J2]`
Layers: `docs/LEARNINGS.md` · `docs/knowledge-index.md` · `docs/research/learning-loop-architecture.md`
Depends-on: none
Cites: TASK-718 · research learning-loop-architecture C4 (F6)
A measured defect that C1 depends on: every promoted entry must name its true home before recurrences can be filed against it.
J2 because each count-1 entry needs an owner ruling.

**Acceptance:** 0 copies of the pasted pointer remain (two selectors), each of the 98 names its own or an owner-ruled home, and
nothing else in the ledger changed.

### T3 — Record a promoted rule's recurrence and list open re-checks at promote `[size: M · risk: med · class: decision · HITL · J2]`
Layers: `skills/insights/` · `skills/lean-doc-generator/` · `spec/STANDARD.md` · `spec/CHANGELOG.md` · `README.md` · `CHANGELOG.md`
Depends-on: T2
Cites: TASK-719 · research learning-loop-architecture C1 · EPIC-027 D1 (overridden, D1 below)
Gives a promoted rule a trigger for revision. It ships to adopters, so a consumer-side check and a Codex review apply.

**Acceptance:** one real recurrence goes through `/insights` and shows up, with any open re-check line, at the next promote.

### T4 — Fit multi-box ticks in one call and never hide a tick's failure `[size: M · risk: med · class: execution · HITL · J1]`
Layers: `scripts/lib/tick-box.ts` · `scripts/lib/record-line.ts` · `evals/run-record-line-fixtures.ts` · `evals/fixtures/record-line/` · `docs/LEARNINGS.md` · `docs/knowledge-index.md`
Depends-on: none
Cites: TASK-721 · research loop-audit-2026-11 #2 · L-326
A recurring defect (L-326 ×3). The fix runs each checker once per call and keeps every red visible.

**Acceptance:** ticking a 5-box task in one call finishes under 120 s here, and a checker FAIL still exits non-zero.

### T5 — Catch a coordinator's guarded write before commit `[size: M · risk: med · class: execution · HITL · J1]`
Layers: `scripts/lib/record-line.ts` · `evals/run-record-line-fixtures.ts` · `evals/fixtures/record-line/` · `skills/orchestrator/references/coordinator.md` · `scripts/qa-check.sh` · `scripts/lib/check-corpus-refs.ts` · `evals/run-gen-index-locale-fixtures.ts`
Depends-on: T4
Cites: TASK-722 · research loop-audit-2026-11 #1 · L-261 · L-332
Coordinator writes still redden gates (3 of the last 6 sprints). It reuses the gate's own checkers, with no new one (ADR-053).

**Acceptance:** each of the four classes gets the gate's finding before the commit lands, with one must-FAIL fixture per class.

## Decisions (pre-locked)

- **D1** — T3 (C1) goes ahead over EPIC-027 D1's capability freeze, by owner ruling at /triage on 2026-12-12 ("Decompose all 5").
  The other four are a measurement or defect fixes, which D1 leaves open.
- **D2** — Shared files, single owner and commit order. `docs/research/learning-loop-architecture.md`: T1 commits before T2.
  `docs/LEARNINGS.md` and `docs/knowledge-index.md`: T2 commits before T4, and the index is regenerated in each task's own commit.
  `scripts/lib/record-line.ts` and the record-line fixtures: T4 commits before T5 (also a Depends-on). Stage shared files per hunk.
- **D3** — One sprint, two independent chains (owner ruling: "Promote all 5 as one sprint"): T1 → T2 → T3 for the learning loop,
  and T4 → T5 for ticks and guarded writes.

## Assumptions

- **A1** — C3's three figures can be counted from the S139–S148 Execution Logs by the baseline's rules. *Confirm: T1; any figure
  the logs cannot establish is recorded as inconclusive.*
- **A2** — The gate already has a checker for each of T5's four classes. *Settled at G2 (2026-12-12): (a)–(c) are standalone checkers; (d) is an inline gate leg, moved unchanged into its own module by owner ruling.*

## Execution Log

> **Lives in its own file** — [`logs/SPRINT-191-learning-loop-repair-and-guarded-writes.md`](logs/SPRINT-191-learning-loop-repair-and-guarded-writes.md).

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|
| `docs/research/logs/learning-loop-architecture.md` · `docs/research/learning-loop-architecture.md` | T1 | Round 9: C3 missed (7 of 10, 1.9 runs) | Low | two selectors agree on all 10 sprints |
| `docs/LEARNINGS.md` · `docs/research/learning-loop-architecture.md` | T2 | 98 falsely promoted entries restored as active | Med | two selectors; scoped review CLEAR |
| `skills/insights/` · `skills/lean-doc-generator/` · `spec/STANDARD.md` · `spec/CHANGELOG.md` · `README.md` · `CHANGELOG.md` | T3 | a promoted rule's recurrence is re-checked at promote; spec 0.22.0 | Med | real L-108 sighting; Codex CLEAR |
| `scripts/lib/tick-box.ts` · `scripts/lib/record-line.ts` · `evals/run-record-line-fixtures.ts` · `docs/LEARNINGS.md` | T4 | several boxes per tick call, checkers once | Med | fixtures 99/0 then 106/0; timed 10.01 s for 5 boxes |
| `scripts/lib/record-line.ts` · `scripts/lib/check-corpus-refs.ts` · `scripts/qa-check.sh` · `evals/` (two harnesses) · `skills/orchestrator/references/coordinator.md` | T5 | precheck a coordinator write; corpus refs moved out of the gate | Med | must-FAIL per class; baseline gate diff; review CLEAR after one retry |

## Retro

**Retrieval check** — yes, four rules were met again. L-108 held: the census selector matched a status token by substring,
and the second selector caught it. L-251 failed: the gate leg moved without a search of `evals/` for its text readers, and the
gate re-run caught it. L-332 recurred: T4's commit swept T3's staged move. L-338 is new but sits beside L-215 (a missing verdict
line). Each is recorded on its entry, the first under T3's new held/failed rule.

**Cost** — inline in one coordinator session. Dispatches: one Sonnet builder check (~66k tokens), three Sonnet scoped reviews
(T2 ~64k, T4 ~59k, T5 ~87k plus a ~10k re-review), and one Codex review (T3). Gates: three bare local runs (380-435 s) and one
off-host full run (122 s). Session token totals were not read.

**Worked**
- Two selectors caught two real errors before they shipped: the census read 140 for 138, and the restored path was stale.
- The baseline gate diff found the extraction regression on its first re-run; the typecheck found T4's crash-masked FAIL path.
- The new precheck replays the sprint's own T4 slip with the gate's exact finding; the multi-box tick ticked T3, T4 and T5 in one
  call each.

**Friction**
- Three coordinator slips, all commit or staging shaped: an incomplete T1 commit, T4's sweep of a sibling move, and a stray stash.
  That is the class T5 now prechecks.
- Each local bare gate run took six to seven minutes, three times.

**Pattern candidate**
- Run the precheck before every coordinator commit; L-332 is now at count 2 and comes up at the next promote.
