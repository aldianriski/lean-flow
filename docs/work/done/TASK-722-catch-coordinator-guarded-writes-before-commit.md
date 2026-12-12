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

- [x] Each class below gets the same finding the gate would give, before the commit lands, from the gate's existing checker. No new ✓ record-line precheck runs the gate's own checkers before commit: (a) layers-completeness and review-depth, (b) attribution and (c) staged Layers via check-layers-observed's exports (trailer path and sibling skip mirrored), (d) corpus refs via check-corpus-refs.ts, moved out of the gate leg; no new checker
      checker. (a) Record lines the coordinator writes, including tick notes and Log entries that carry path-shaped tokens (L-261).
      (b) A commit subject that sprint attribution would read as UNATTRIBUTED. (c) A staged file outside the task's `Layers:` (the
      S186 staging slip, L-332). (d) A corpus `related:` value the gate's corpus check would reject (the SPRINT-181 Retro failure).
- [x] One retained must-FAIL fixture per class reddens with the checker's named finding; one run on a real sprint artifact. ✓ one retained must-FAIL per class with the gate's exact text, plus trailer cases (record-line fixtures 106/0); real run on SPRINT-191 replays the T4 slip as the gate's own finding
- [x] Negative: a correct coordinator write passes with no extra prompt, and the gate's own verdict is unchanged. ✓ clean write passes with exit 0 and one PASS line; gate re-run matches the baseline leg by leg (only T5's then-owed review line differed); module and old leg identical on a seeded corpus; fail-closed fixture

## Touches

scripts/lib/record-line.ts · skills/orchestrator/references/coordinator.md · fixtures

## Assumes

- The route (writer, pre-commit check or both) is G2's. ADR-053: no new gate leg, ledger or field.

## Tracker

Owner ruling at /triage, 2026-12-12 ("Decompose all 5") · intake reviewed by Fable + Codex (R1), Codex (R2, R3 CLEAR)
