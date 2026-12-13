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

- [x] After prime's existing uncertain-write and Questions steps (unchanged), Next follows one precedence: active sprint → ready backlog → any item with no `state:` or `needs-info` (/triage) → ✓ 995b525f: prime step 6 keeps uncertain-write and Questions first, then first-matching-rung precedence: active sprint, ready backlog, no state: or needs-info (/triage), all blocked, nothing tracked
      every item `blocked` (on a task or a `blocked-by:` condition) → nothing tracked. Only the first matching rung fires.
- [x] The all-blocked rung says "no ready work", names what each item waits on, then names an active epic's ✓ 995b525f + 03afb977: the all-blocked rung emits one no-ready-work line naming what each item waits on, then the epic's next slice or /task-decomposer, never /triage (the coverage bullet adds none); flow (616b5a48) and night-run (7e197e1b) route the same; Codex CLEAR
      `next slice:` when one exists, else `/task-decomposer "<intent>"` for new work — never /triage.
- [x] Exercised on this repo's 54afb06d state, where the expected Next is "no ready work — TASK-723 and TASK-724 wait on ✓ applied by reading: the 54afb06d tree (no active sprint; TASK-723, TASK-724 blocked on measurements; EPIC-027 next slice outside trials) gives the expected line; fixtures: ungroomed -> /triage, ready + needs-info -> ready rung, all-blocked no epic -> /task-decomposer
      measurements; next slice: EPIC-027 outside trials (owner action)", and on fixtures with one ungroomed item (→ /triage),
      one ready plus one needs-info item (→ ready rung), and all-blocked with no epic (→ /task-decomposer).
- [x] Negative: the active-sprint, ready-backlog and nothing-tracked Next lines are unchanged. ✓ the active-sprint, ready-backlog and nothing-tracked bullets are byte-identical before and after (grep compare at 995b525f)

## Touches

skills/prime/SKILL.md · CHANGELOG.md

## Assumes

- none

## Tracker

Codex review 2026-12-13 §4 "Start and resume"
