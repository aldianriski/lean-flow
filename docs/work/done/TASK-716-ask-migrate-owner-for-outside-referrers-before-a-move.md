---
id: TASK-716
title: "Make migrate ask which consumers outside the repo point at a path before a plan item stops it resolving"
type: feature
priority: P2
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J2
origin: decomposer
sprint: SPRINT-190
state: ready
depends-on: []
---

# TASK-716 — Make migrate ask which consumers outside the repo point at a path before a plan item stops it resolving

## Why
migrate greps the old path across the repo after each relocate (`migration-map.md` § Procedure 3). Consumers outside the repo stay invisible to that search: another repo, CI configured elsewhere, a scheduled job, an agent config with a hardcoded path. They break whenever an old path stops resolving (research K2).

## Done when
- [x] migrate's plan asks the owner once per run which consumers outside the repo point at the paths of its plan items. That covers every item after which an old path no longer resolves: relocate, archive, consolidate, split, retire, `adopter:TODO.md` removal, evidence-folder moves. An item the owner names is held in place unless the owner approves its move, and an approved move adds an owner-action line to the report naming each outside consumer to update. The exception is the `adopter:TODO.md` removal: it is never held, because a held one leaves the layout mixed, and it always carries that owner-action line. ✓ rule at `bc95450b`; run A2 (cd385b65): one question, ARCHITECTURE held, SETUP moved with the owner-action line; evidence/TASK-716/proof.md. The TODO exception and the other item kinds are judged from the rule text, not run
- [x] Shown in one attended owner run through a pinned clone (L-284), on a scratch repo copy with two seeded items whose outside consumer the owner names. One stays held, and the other is approved and moves with its owner-action line present. ✓ run A2 on pin bc95450b, two seeded items named, one held, one approved and moved with its owner-action line
- [x] Negative: items with no named outside consumer relocate exactly as before, with no extra per-item popup. A headless pinned-clone migrate run records the question in its handoff plan with the unblock condition and never assumes "none". ✓ A2: LEARNINGS unnamed, moved as before, no per-item popup (A1's extra popup was the defect fixed in bc95450b); H2 (5cb489fa): the handoff records the question with its unblock condition and says none is never assumed
- [x] CHANGELOG `[Unreleased]` names the change. ✓ 8b985996

## Touches
`skills/lean-doc-generator/references/migration-map.md` · `CHANGELOG.md`

## Assumes
- The question joins migrate's existing plan-approval popup round rather than a new step; placement and wording are G2's call.
- Whether a hold persists across a re-run (§ Re-run) is a G2 note.
- Shares `migration-map.md` with TASK-715: build after it, never in parallel (overlap rule).
- Tier P; Codex review of the diff before close (same standing rule as TASK-715).

## Tracker
docs/research/icm-architect-adaptation.md K2 · owner popups 2026-12-12 · intake draft check R1
