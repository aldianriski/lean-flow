---
id: TASK-740
title: "Explain a lone TODO.md and offer a standalone route before migrate"
type: bug
epic: EPIC-028
priority: P2
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J1
sprint: SPRINT-195
origin: decomposer
state: ready
depends-on: [TASK-739]
---

# TASK-740 — Explain a lone TODO.md and offer a standalone route before migrate

## Why

A root TODO.md with no `docs/work/` reads as a v1 store by existence, so a personal checklist sends a first-time user to
migrate. Owner ruling (C1, 2026-12-13): keep the existence-only rule, and add an explanation and a standalone route.

## Done when

- [ ] Every surface that refuses on a v1/mixed layout (prime, `/orchestrator` including quick, `/flow`,
      `/task-decomposer` and mode-choice) says a lone root TODO.md reads as a lean-flow v1 store and, if it is the
      user's own checklist, offers standalone skills that run on that layout and leave it untouched; migrate still needs
      the owner's approval.
- [ ] README or INSTALL says this before the first command.
- [ ] Exercised on four shapes, each meeting its expected route: true v1 and mixed → migrate offered; unrelated
      checklist → the explanation shown through the documented quick command, one offered standalone skill actually
      run, and TODO.md byte-identical afterwards; empty repo → the normal no-store route.
- [ ] Negative: the classification rule and its canonical line are unchanged (layout, store-readers, store-writers and
      orchestrator-store fixtures green), and TODO.md is never read, edited or moved without an explicit migrate approval.

## Touches

skills/prime/SKILL.md · skills/orchestrator/SKILL.md · skills/orchestrator/references/mode-choice.md ·
skills/flow/SKILL.md · skills/task-decomposer/SKILL.md · README.md or INSTALL.md · docs/work/evidence/TASK-740/ ·
CHANGELOG.md

## Assumes

- **settled (G2 2026-12-13):** `wc -l` = 140 at G2, so the refusal line is rewritten in place, net 0; lean-doc-generator SKILL.md is at 139, also net 0. skills/orchestrator/SKILL.md is at its 140-line cap: its line gains a pointer only, and the detail goes to mode-choice.
- **settled (G2 2026-12-13):** rechecked with `wc -l` at this task's build. prime SKILL.md stays within ~140 after TASK-739's edit.

## Tracker

docs/research/second-session-review-prd.md § Findings C1 · EPIC-028 Closed-when 1
