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
origin: manual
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
stopped cleanly, so the behaviour is intermittent. Root cause not yet known: route through `/diagnose`.

## Done when

- [ ] Headless Claude Code (`claude -p`, no ask channel) given the quick command on a repo with no task store stops at
      intake or G1 with a clear next step and changes no file, on at least three repeated runs; recorded in evidence.
- [ ] The tracked route headless (decompose) stops before writing a task file until the owner types `approve`.
- [ ] Negative: interactive Claude Code and headless Codex still ask and then proceed after approval; an approved run
      still builds and commits.

## Touches

skills/orchestrator/SKILL.md and/or its references (to be ruled at G2) · docs/work/evidence/TASK-745/ · CHANGELOG.md

## Assumes

- **open:** the fix is in the shipped orchestrator text (and possibly task-decomposer's), not in a host setting; `/diagnose`
  confirms this before G2.

## Tracker

SPRINT-195 T8 evidence: docs/work/evidence/TASK-744/run-sheet.md · EPIC-028 Closed-when 3
