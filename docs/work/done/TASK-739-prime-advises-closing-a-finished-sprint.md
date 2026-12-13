---
id: TASK-739
title: "Advise closing a finished sprint before new work"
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
depends-on: []
---

# TASK-739 — Advise closing a finished sprint before new work

## Why

`/flow` and mode-choice send a finished sprint to close, but prime's first-match rungs have no finished-sprint rung, so
an all-blocked backlog line can win. An ambiguity in the written rules; no live failure was reproduced.

## Done when

- [x] prime, `/flow` and mode-choice share one definition (a sprint is finished when every member sits in `done/` or ✓ prime, flow and mode-choice share one finished definition; prime's close rung leads the rungs, per stream (Codex R2 CLEAR)
      `cancel/`), and prime advises `/lean-doc-generator close` for it after uncertain-write reconciliation and any
      Questions digest, before every backlog rung, per stream.
- [x] Exercised on a scratch repo: a finished sprint (one done, one cancelled member) plus an all-blocked backlog → ✓ evidence/TASK-739 state A: Next names close with an all-blocked backlog
      prime's `Next:` names close; recorded in evidence.
- [x] Negative: on the same scratch repo, a member with every box ticked but still in `review/` gets mode advice, not ✓ evidence/TASK-739 states B and C on the same checkout: review/ member gets mode advice; no active sprint keeps the all-blocked line
      close; with no active sprint the all-blocked line is unchanged.

## Touches

skills/prime/SKILL.md · skills/flow/SKILL.md and skills/orchestrator/references/mode-choice.md (only where their wording
disagrees) · docs/work/evidence/TASK-739/ · CHANGELOG.md

## Assumes

- **settled (G2 2026-12-13):** `wc -l` = 132 at G2; T3 adds at most 2 net lines, leaving T4 room. prime SKILL.md (132 lines) stays within its ~140 cap together with TASK-740, which edits it next.

## Tracker

docs/research/second-session-review-prd.md § Findings D · EPIC-028 Closed-when 1
