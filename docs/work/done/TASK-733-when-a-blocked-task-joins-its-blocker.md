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

- [x] Promote's co-promotion rule says a blocked task joins only when at least one predecessor task actually joins the ✓ 5339642e: promote's co-promotion rule needs a predecessor task that joins, every other open predecessor joining, and no open blocked-by condition; a cancelled predecessor is re-assessed (a00dfeaa: the generator row and triage agree); Codex re-check CLEAR
      same sprint, every other open predecessor joins too, and no `blocked-by:` condition remains open; a cancelled
      predecessor is re-assessed, never assumed delivered.
- [x] Exercised against TASK-723 and TASK-724: both stay out. ✓ applied by reading: TASK-723 (TASK-719 in done/, measurement condition open) and TASK-724 (TASK-722 in done/, condition open) both stay out
- [x] Negative: a task with an open `blocked-by:` measurement condition is never co-promoted, even when every ✓ the same pair: every depends-on task done, blocked-by open, kept out; a fixture with a joining predecessor and an open condition is kept out by the condition alone
      `depends-on` task is done.

## Touches

skills/lean-doc-generator/references/sprint-by-reference.md · CHANGELOG.md

## Assumes

- none

## Tracker

Codex review 2026-12-13 §4 "Start and resume", co-promotion paragraph
