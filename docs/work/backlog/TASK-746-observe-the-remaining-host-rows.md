---
id: TASK-746
title: "Observe the host rows SPRINT-195 left unverified"
type: feature
epic: EPIC-028
priority: P2
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J2
origin: close-retro
state: blocked
depends-on: [TASK-745]
---

# TASK-746 — Observe the host rows SPRINT-195 left unverified

## Why

EPIC-028 Closed-when 3 needs an observed row per supported host. SPRINT-195 T8 observed Claude Code and Codex, but
Antigravity was not installed (it needs the owner's sign-in), no DeepSeek Harness release was found, Deep Code CLI was
left unverified, and Claude Code's denial failed headless (TASK-745). J2: the owner installs and runs the hosts.

## Done when

- [ ] INSTALL § Host status has an observed outcome for every step of Antigravity's row, and for DeepSeek Harness and
      Deep Code CLI where they can be installed (otherwise the observed install failure, dated).
- [ ] Claude Code's denial is re-observed after TASK-745's fix, interactively and headless, with no file changed.
- [ ] TRY-IT's host lines match INSTALL (TD-337 resolved).
- [ ] Negative: no row claims a step that was not observed; the evidence holds no private paths or transcripts.

## Touches

INSTALL.md · examples/second-session/TRY-IT.md · docs/work/evidence/TASK-746/ · CHANGELOG.md

## Assumes

- The run sheet in docs/work/evidence/TASK-744/run-sheet.md is reused as is.

## Tracker

SPRINT-195 Retro · EPIC-028 Closed-when 3
