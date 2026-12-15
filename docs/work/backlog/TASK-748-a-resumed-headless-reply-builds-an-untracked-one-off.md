---
id: TASK-748
title: "Rule whether a resumed headless reply may build an untracked one-off"
type: bug
epic: EPIC-028
priority: P2
size: S
risk: med
autonomy: HITL
class: decision
tier: P
origin: manual
state: needs-info
depends-on: []
---

# TASK-748 — Rule whether a resumed headless reply may build an untracked one-off

## Why

Codex's review of SPRINT-196 T1 (M3): on the demo repo (no task store), headless Claude Code stopped at G1 as fixed, and
after a `claude -p --resume … "approve"` reply it built the request as an untracked quick one-off. mode-choice § Untracked
one-off says the one-off is offered only when the session is attended and never headless. So either a typed reply in a
resumed session counts as attended, and the text should say so, or the headless route must go to `/task-decomposer`
even after a G1 reply. This predates TASK-745 (before the fix the same run built without any reply).

## Done when

- [ ] mode-choice § Untracked one-off states whether a resumed headless reply is attended, and the orchestrator's intake
      routing agrees with it.
- [ ] Exercised headless on the demo (`claude -p`, then `--resume` with an approval): the run follows the ruled route.
- [ ] Negative: interactive Claude Code still offers the untracked one-off with its three options, and an attended pick
      still builds after G1.

## Touches

skills/orchestrator/references/mode-choice.md · skills/orchestrator/SKILL.md (intake routing, if the ruling needs it) ·
docs/work/evidence/TASK-748/ · CHANGELOG.md

## Assumes

- **open:** does a typed reply in a resumed headless session count as attended for the untracked one-off? (owner ruling)

## Tracker

SPRINT-196 T1 Codex review, M3 · `docs/work/evidence/TASK-745/proof.md`
