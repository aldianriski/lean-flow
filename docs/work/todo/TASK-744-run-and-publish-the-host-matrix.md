---
id: TASK-744
title: "Run and publish the host matrix, with a same-machine second-session run"
type: feature
epic: EPIC-028
priority: P1
size: M
risk: low
autonomy: HITL
class: execution
tier: P
authority: J2
sprint: SPRINT-195
origin: decomposer
state: ready
depends-on: [TASK-743]
---

# TASK-744 — Run and publish the host matrix, with a same-machine second-session run

## Why

The epic asks for a tested status per host and an observed second session, not a claim. J2: the owner runs each host.

## Done when

- [ ] The sprint candidate is installable by the owner on each host through its documented route (a pushed branch or a
      local path, named in evidence).
- [ ] INSTALL.md § Host status has one row each for Claude Code, Codex, Antigravity, DeepSeek Harness and Deep Code CLI:
      host version, lean-flow version, date, and the observed outcome for install, discovery, approval, denial, first
      commit and resume. "Unverified" is allowed only for Deep Code CLI, or for a step blocked by an observed earlier
      failure, which is recorded.
- [ ] Where a host has no ask channel, the run observes it stop with a clear next step; an observed default-to-yes is a
      defect, fixed or filed.
- [ ] TRY-IT Trial B on Claude Code: the fresh session names the approved scope, what passed, the failing check and the
      next step without a re-brief; the time is recorded; the independent checks end 4/4; evidence in
      docs/work/evidence/TASK-744/.
- [ ] Negative: no row claims a step it did not observe, and the evidence holds no private paths or transcripts.

## Touches

INSTALL.md · README.md (link) · docs/work/evidence/TASK-744/ · CHANGELOG.md

## Assumes

- none

## Tracker

docs/research/second-session-review-prd.md § Host set, § The 60-second demonstration · EPIC-028 Closed-when 2 and 3
