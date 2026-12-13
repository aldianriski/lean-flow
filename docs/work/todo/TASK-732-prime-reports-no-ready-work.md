---
id: TASK-732
title: "Make /prime report no ready work and name the owner's next action instead of defaulting to /triage"
priority: P2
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

# TASK-732 — Make /prime report no ready work and name the owner's next action instead of defaulting to /triage

## Why

On 2026-12-13, prime answered `/triage` straight after a triage commit: the backlog held two groomed `blocked` tasks
waiting on measurements, and the real next step was EPIC-027's next slice (an owner action). The rule "nothing is ready →
/triage" does not tell ungroomed work from groomed, blocked work. Codex review §4.

## Done when

- [ ] After prime's existing uncertain-write and Questions steps (unchanged), Next follows one precedence: active sprint → ready backlog → any item with no `state:` or `needs-info` (/triage) →
      every item `blocked` (on a task or a `blocked-by:` condition) → nothing tracked. Only the first matching rung fires.
- [ ] The all-blocked rung says "no ready work", names what each item waits on, then names an active epic's
      `next slice:` when one exists, else `/task-decomposer "<intent>"` for new work — never /triage.
- [ ] Exercised on this repo's 54afb06d state, where the expected Next is "no ready work — TASK-723 and TASK-724 wait on
      measurements; next slice: EPIC-027 outside trials (owner action)", and on fixtures with one ungroomed item (→ /triage),
      one ready plus one needs-info item (→ ready rung), and all-blocked with no epic (→ /task-decomposer).
- [ ] Negative: the active-sprint, ready-backlog and nothing-tracked Next lines are unchanged.

## Touches

skills/prime/SKILL.md · CHANGELOG.md

## Assumes

- none

## Tracker

Codex review 2026-12-13 §4 "Start and resume"
