---
id: TASK-741
title: "Make the first promise and first command match what quick does"
type: bug
epic: EPIC-028
priority: P1
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J2
sprint: SPRINT-195
origin: decomposer
state: ready
depends-on: [TASK-738, TASK-740]
---

# TASK-741 — Make the first promise and first command match what quick does

## Why

The headline promises scope and design sign-off and a failing test, then offers a typo; quick gates scope only, and
ADR-011 leaves approvals to people and agents. Owner ruling EPIC-028 D2 sets the new line. J2: the GitHub About is the
owner's to change.

## Done when

- [x] D2's line is the README's first line under the title and the description in every `.*-plugin/*.json` manifest and ✓ evidence/TASK-741: D2's line once in README under the title and in all three manifest descriptions; JSON parses
      marketplace.json, as identical text.
- [x] The GitHub About reads D2's line, observed with `gh repo view --json description` after the owner approves the change. ✓ gh repo view --json description returns D2's line after the owner-approved gh repo edit (2026-12-14)
- [x] The first example is the fully qualified `/lean-flow:orchestrator quick "Export the CSV header even when there are ✓ README step 2 first example is the fully qualified /lean-flow:orchestrator quick command; /prime labelled shorthand; INSTALL Claude Code and Codex notes updated
      no orders. Keep nonempty output unchanged. Show the failing test first."`; shorter forms are labelled shorthand,
      and INSTALL's per-host notes describe the README examples correctly.
- [x] The opening says small fixes get scope approval, the proving check and a local commit, and larger ones a design ✓ README opening: scope approval, proving check, local commit for small fixes; design approval and task record for larger; no design gate promised on quick
      approval and a task record; nothing promises a design gate on quick.
- [x] Negative: a census of the old line finds zero copies outside CHANGELOG and archives (`docs/work/done/` and ✓ census of the old line outside CHANGELOG and archives (done/, evidence/ per G2 ruling): 0 files; TASK-740 TODO.md note survives
      `docs/work/evidence/` count as archives, owner ruling G2 2026-12-13), and TASK-740's TODO.md note
      survives the rewrite.

## Touches

README.md · INSTALL.md · GUIDE.md (if it repeats the line) · .claude-plugin/plugin.json · .claude-plugin/marketplace.json ·
.codex-plugin/plugin.json · CHANGELOG.md

## Assumes

- none

## Tracker

docs/research/second-session-review-prd.md § Findings B · EPIC-028 D2 · Closed-when 1
