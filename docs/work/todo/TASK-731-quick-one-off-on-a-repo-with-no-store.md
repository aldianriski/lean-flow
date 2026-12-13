---
id: TASK-731
title: "Allow one documented untracked quick one-off on a repo with no task store"
type: debt
priority: P2
size: S
risk: med
autonomy: HITL
class: execution
tier: P
authority: J1
sprint: SPRINT-194
origin: decomposer
state: ready
depends-on: []
---

# TASK-731 — Allow one documented untracked quick one-off on a repo with no task store

## Why

TD-328: on a repo with no lean-flow docs, `/orchestrator quick` built untracked (the SPRINT-189 timed run) while intake
routing says untracked work goes to /task-decomposer first. Owner ruling 2026-12-13: allow it narrowly.

## Done when

- [ ] Intake routing names one exception: on a repo with neither docs/work/ nor TODO.md, a low-risk single task the owner
      explicitly picks as an untracked quick one-off runs G1 only, and G1 is recorded in the commit message. README
      Quickstart says the same.
- [ ] Exercised on three scratch repos: no docs/work and no TODO.md (one-off offered, G1 in the commit) · docs/work
      present (not offered) · TODO.md only, a v1 layout (not offered; migrate named, as today).
- [ ] TD-328 closed.
- [ ] Negative: on a repo with docs/work/ or TODO.md, quick never builds untracked; a med/high-risk or multi-task request
      is never offered the one-off.

## Touches

skills/orchestrator/SKILL.md (replace the line, no net lines: at cap) · skills/orchestrator/references/mode-choice.md ·
README.md · CHANGELOG.md · TECH-DEBT.md (TD-328)

## Assumes

- orchestrator SKILL.md is at 140 lines: the rule's detail lives in mode-choice.md.

## Tracker

TD-328 · owner ruling 2026-12-13 · Codex review §4 bullet 1
