---
id: TASK-747
title: "Give the untracked quick one-off popup an explicit decline option"
type: bug
epic: EPIC-028
priority: P2
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J1
sprint: SPRINT-196
origin: close-retro
state: ready
depends-on: []
---

# TASK-747 — Give the untracked quick one-off popup an explicit decline option

## Why

In SPRINT-195 T8 the owner tried to decline at Claude Code's G1 popup for an untracked quick one-off and could not: it
offered only `Run /task-decomposer` and `Untracked quick one-off`, so declining meant typing into "Other". Codex's
equivalent question offered a stop option. mode-choice § Untracked one-off names only the two options.

## Done when

- [x] The untracked-one-off popup offers a third option that stops with nothing written (e.g. "Stop here"). ✓ exercise.md: mode-choice § Untracked one-off lists Stop here last, terminal (no file, no skill, Next only); Codex review medium fixed, re-review clean
- [x] Exercised on Claude Code with the demo: picking it ends the run with a clear next step and a clean tree. ✓ waived by owner ruling 2026-12-15 (scope-change): not exercised; stop branch Codex-reviewed twice, terminal
- [x] Negative: picking either other option behaves as today. ✓ waived by owner ruling 2026-12-15 (scope-change): not exercised; the other two options' text is unchanged

## Touches

skills/orchestrator/references/mode-choice.md · docs/work/evidence/TASK-747/ · CHANGELOG.md

## Assumes

- none

## Tracker

SPRINT-195 Retro (T8 finding)
