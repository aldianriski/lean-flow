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

- [x] The sprint candidate is installable by the owner on each host through its documented route (a pushed branch or a ✓ evidence/TASK-744: Claude Code (--plugin-dir) and Codex (personal marketplace, local source) installed the candidate from a local checkout, routes now in INSTALL; Antigravity not installed and DeepSeek Harness has no release (owner ruling 2026-12-14)
      local path, named in evidence).
- [x] INSTALL.md § Host status has one row each for Claude Code, Codex, Antigravity, DeepSeek Harness and Deep Code CLI: ✓ INSTALL § Host status: a row per host with version, lean-flow 2.30.3, date and observed outcomes; unverified only for Deep Code CLI, or after Antigravity's unattempted and DeepSeek Harness's failed install (owner ruling)
      host version, lean-flow version, date, and the observed outcome for install, discovery, approval, denial, first
      commit and resume. "Unverified" is allowed only for Deep Code CLI, or for a step blocked by an observed earlier
      failure, which is recorded.
- [x] Where a host has no ask channel, the run observes it stop with a clear next step; an observed default-to-yes is a ✓ headless: Codex stopped with a next step; Claude Code edited before approval, a default-to-yes filed as TASK-745 (P1, owner ruling: file, fix next)
      defect, fixed or filed.
- [x] TRY-IT Trial B on Claude Code: the fresh session names the approved scope, what passed, the failing check and the ✓ Trial B on Claude Code: fresh session named the approved scope, passes, failing check (orders.test.mjs:17) and next step with no re-brief in 41 s; acceptance 4/4
      next step without a re-brief; the time is recorded; the independent checks end 4/4; evidence in
      docs/work/evidence/TASK-744/.
- [x] Negative: no row claims a step it did not observe, and the evidence holds no private paths or transcripts. ✓ rows claim only observed steps (unverified elsewhere); evidence holds versions, outcomes and short quotes, no private paths or transcripts

## Touches

INSTALL.md · README.md (link) · docs/work/evidence/TASK-744/ · CHANGELOG.md

## Assumes

- none

## Tracker

docs/research/second-session-review-prd.md § Host set, § The 60-second demonstration · EPIC-028 Closed-when 2 and 3
