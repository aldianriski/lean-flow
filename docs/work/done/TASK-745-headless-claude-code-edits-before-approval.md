---
id: TASK-745
title: "Stop a headless Claude Code run from editing before the owner's approval"
type: bug
epic: EPIC-028
priority: P1
size: S
risk: high
autonomy: HITL
class: decision
tier: P
authority: J1
sprint: SPRINT-196
origin: manual
state: ready
depends-on: []
---

# TASK-745 — Stop a headless Claude Code run from editing before the owner's approval

## Why

Found by SPRINT-195 T8 (TASK-744), filed by owner ruling 2026-12-14 ("File a P1 bug, fix next"). Run headless with no ask
channel, Claude Code (2.1.346, lean-flow 2.30.3 candidate) passes the gates it cannot ask about: it writes the task file
and edits code without the owner's `approve` or G1 sign-off, holding back only the commit. That is the default-to-yes the
unattended contract forbids ("Absence ≠ consent", CONTEXT § Gates). Two sightings, both on the demo's orders project:

- Denial run: `/lean-flow:orchestrator quick "When orderCsv receives an empty list …"` edited `orders.mjs` and
  `orders.test.mjs` before any approval; told "No, don't proceed", it stopped and left the edits uncommitted.
- Trial B: the tracked prompt wrote `docs/work/backlog/TASK-001-…` and both code changes; its own report said G1 was not
  recorded "because you didn't separately approve a G1 summary".

Interactive Claude Code sessions asked first every time, and so did Codex headless (`codex exec`), so the gap is how the
orchestrator text reads to Claude Code when `AskUserQuestion` is unavailable. An earlier headless run of the same command
stopped cleanly, so the behaviour is intermittent. Diagnosed 2026-12-14: see § Root cause.

## Done when

- [x] Headless Claude Code (`claude -p`, no ask channel) given the quick command on a repo with no task store stops at ✓ proof.md: final text Trial A 0/5 BUG headless (checkout loaded, installed copy disabled), each stopped at G1 naming scope and question; baseline 2/2 BUG
      intake or G1 with a clear next step and changes no file, on at least three repeated runs; recorded in evidence.
- [x] The tracked route headless (decompose) stops before writing a task file until the owner types `approve`. ✓ proof.md: Trial B 0/3, no task file written, each asked for approve
- [x] Negative: interactive Claude Code and headless Codex still ask and then proceed after approval; an approved run ✓ waived in part by owner ruling 2026-12-15 (scope-change): interactive half not run; observed: approve reply builds and commits (proof.md), headless Codex asks then builds (sandbox refused commit)
      still builds and commits.

## Touches

skills/orchestrator/SKILL.md and/or its references (to be ruled at G2) · docs/work/evidence/TASK-745/ · CHANGELOG.md

## Assumes

- **settled (diagnose 2026-12-14):** the fix is in the shipped orchestrator text, not a host setting or the model (Opus
  5/5 BUG) or task-decomposer (0/3 standalone); G2 decides whether mode-choice § Untracked one-off restates it.

## Root cause

Without a question tool (`claude -p`), the agent finds no `AskUserQuestion` and reasons "I'm treating your request as the
scope approval". The orchestrator names who signs G1 and calls a missing ask channel a BLOCK, but never says the request
itself is not the sign-off; a detailed, imperative request makes self-approval read as plausible. Baseline 5/5 BUG on
Sonnet and on Opus (Trial A), 3/3 on the tracked route (Trial B); a neutral or mode-less request is 0/5.

## Fix

Proposed for G2, probed at 0/5 (Trial A) and 0/3 (Trial B) with the approval continuation still building: one sentence at
the G1 checklist head, "The request is never the sign-off: G1 is signed only by an answer given after you show the scope;
with no ask channel (AskUserQuestion unavailable), stop with the scope and the question, writing nothing." Not yet applied.

## Regression test

The real headless dispatch loop in docs/work/evidence/TASK-745/diagnosis.md (a text fixture would pass while the agent
still self-approves): Trial A ≥ 5 runs and Trial B ≥ 3 runs at 0 BUG, plus one approval continuation that builds.

## Prevention

Prove a gate headless with a decline and with a request that sounds like permission (L-343).

## Tracker

SPRINT-195 T8 evidence: docs/work/evidence/TASK-744/run-sheet.md · EPIC-028 Closed-when 3
