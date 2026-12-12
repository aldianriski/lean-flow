---
id: TASK-722
title: "Catch a coordinator's guarded write before it is committed, using the checkers the gate already runs"
priority: P2
size: M
risk: med
autonomy: HITL
class: execution
tier: G
authority: J1
sprint: SPRINT-191
origin: decomposer
state: ready
depends-on: [TASK-721]
---

# TASK-722 — Catch a coordinator's guarded write before it is committed, using the checkers the gate already runs

## Why

Research `loop-audit-2026-11` #1 (repeated failure: L-261 ×9, L-234 ×5, L-229 ×3, L-257 ×3). Coordinator writes to guarded fields
reach the gate uncaught: a gate run went red on one in 4 of 6 sprints before the audit, and in 3 of 6 since (S186 at a mid-sprint
gate, S189, S190). Depends on TASK-721, which changes the same writer and tick path. Tier G, other (maintainer-only).

## Done when

- [ ] Each class below gets the same finding the gate would give, before the commit lands, from the gate's existing checker. No new
      checker. (a) Record lines the coordinator writes, including tick notes and Log entries that carry path-shaped tokens (L-261).
      (b) A commit subject that sprint attribution would read as UNATTRIBUTED. (c) A staged file outside the task's `Layers:` (the
      S186 staging slip, L-332). (d) A corpus `related:` value the gate's corpus check would reject (the SPRINT-181 Retro failure).
- [ ] One retained must-FAIL fixture per class reddens with the checker's named finding; one run on a real sprint artifact.
- [ ] Negative: a correct coordinator write passes with no extra prompt, and the gate's own verdict is unchanged.

## Touches

scripts/lib/record-line.ts · skills/orchestrator/references/coordinator.md · fixtures

## Assumes

- The route (writer, pre-commit check or both) is G2's. ADR-053: no new gate leg, ledger or field.

## Tracker

Owner ruling at /triage, 2026-12-12 ("Decompose all 5") · intake reviewed by Fable + Codex (R1), Codex (R2, R3 CLEAR)
