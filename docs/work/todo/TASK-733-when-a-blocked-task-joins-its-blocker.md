---
id: TASK-733
title: "State when a blocked task may join a sprint alongside its blocker"
priority: P3
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J1
sprint: SPRINT-194
origin: decomposer
state: ready
depends-on: []
---

# TASK-733 — State when a blocked task may join a sprint alongside its blocker

## Why

Promote lets a `blocked` dependent join with its blockers but speaks only of task dependencies; TASK-723 and TASK-724
are blocked on evidence conditions after their predecessor tasks are done. Codex review §4: a policy ambiguity, no
early build found.

## Done when

- [ ] Promote's co-promotion rule says a blocked task joins only when at least one predecessor task actually joins the
      same sprint, every other open predecessor joins too, and no `blocked-by:` condition remains open; a cancelled
      predecessor is re-assessed, never assumed delivered.
- [ ] Exercised against TASK-723 and TASK-724: both stay out.
- [ ] Negative: a task with an open `blocked-by:` measurement condition is never co-promoted, even when every
      `depends-on` task is done.

## Touches

skills/lean-doc-generator/references/sprint-by-reference.md · CHANGELOG.md

## Assumes

- none

## Tracker

Codex review 2026-12-13 §4 "Start and resume", co-promotion paragraph
