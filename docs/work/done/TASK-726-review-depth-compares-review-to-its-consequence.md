---
id: TASK-726
title: "Make the review-depth check compare a task's review against its own consequence classification"
type: debt
priority: P1
size: M
risk: med
autonomy: HITL
class: execution
tier: G
authority: J1
sprint: SPRINT-193
origin: decomposer
state: ready
depends-on: []
---

# TASK-726 — Make the review-depth check compare a task's review against its own consequence classification

## Why

Codex review 2026-12-13 §2 (High), reproduced: a task whose `consequence ·` line is behaviour:material/governance:high
passes with a `review · Tn · self-review · behaviour:low · governance:low` line, because the checker judges a self-review
by the classes written on the review line itself. A hand-written `self-reveiw` passes with 0 self-reviews examined,
because an unknown depth counts as superseding. TD-320: a member cancelled before build forces a hand-written
`review · Tn · not-built` (SPRINT-184 T9, SPRINT-190 T1). Codex found all 63 comparable pairs in Sprints 173–192 agreed,
so this closes a hole, not a live false pass. Tier G, other. Defect fix, ADR-053.

## Done when

- [x] A review line whose behaviour or governance class is lower than the task's latest `consequence ·` line fails with a ✓ 95a26290: the latest review is compared with the latest consequence line, a lower or missing class fails as a downgrade naming both lines; a later consequence line reclassifies (downgrade, later-consequence and reclassified fixtures)
      named finding; a later appended `consequence ·` line for the same task (an explicit reclassification) is the one
      the review is compared against.
- [x] A review line whose depth is not one of the four documented types (self-review · scoped-reviewer · code-review · ✓ 95a26290: a depth outside the four types fails review-depth-unknown-type, superseded lines included, and is not graded further
      security-review) fails with a named finding instead of counting as superseding.
- [x] A Plan member sitting in docs/work/cancel/ with no attributed commit owes no review line; TD-320 is narrowed to its ✓ 95a26290: a cancelled member with no attributed commit owes no review in either absent branch, failing closed; TD-320 narrowed to its Layers half
      remaining check-layers-observed half (or closed, if G2 takes that half too).
- [x] Retained must-FAIL fixtures in the review-depth fixture harness for the downgrade and the unknown type; green ✓ 14 new cases fail on the unchanged checker and pass now, then 11 more after the reviewer retry; live run on this log passes with 4 review records
      controls for a legitimate reclassification and a cancelled member; one run on a live sprint log.
- [x] Negative: every existing review-depth fixture keeps its verdict, and a correctly classified independent review ✓ every pre-existing review-depth fixture keeps its verdict, under sh and dash; the independent-passes fixture stays green
      still passes.

## Touches

scripts/lib/check-review-depth.sh · evals/run-review-depth-fixtures.sh + fixtures · TECH-DEBT.md (TD-320) ·
skills/orchestrator/references/review-scoping.md (one line, if the reclassification rule needs stating) · CHANGELOG.md
(only if review-scoping.md, a shipped file, changes)

## Assumes

- Reclassification = a later `consequence ·` line; its reason is a free Log note, not a checked field (owner ruling
  2026-12-13, ADR-053). The hole closes because a review that contradicts the latest classification now fails.
- Leg 2b scans only live sprint logs, so archived `not-built` lines are not re-judged.
- Whether the record writer also refuses a contradicting review at write time is G2's (shares record-line.ts with TASK-725).

## Tracker

Codex review 2026-12-13 §2 "Review records can contradict the impact assessment"; probe cases 3–4 · TD-320
