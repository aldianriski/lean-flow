---
id: TASK-729
title: "Make /release-patch hand off to the repo's own release steps and report a prepared, not published, version"
priority: P2
size: S
risk: med
autonomy: HITL
class: execution
tier: P
authority: J1
sprint: SPRINT-193
origin: decomposer
state: ready
depends-on: []
---

# TASK-729 — Make /release-patch hand off to the repo's own release steps and report a prepared, not published, version

## Why

2.30.0 and 2.30.1 reached main while the `dist` branch installs read stayed at 2.29.1 (fixed 2026-12-13: dist c625bc7f
pushed, v2.30.0 tagged). The push gate prints a generic `Run manually: git push origin <branch>` and names the runbook
only as "Deploy steps"; this repo's runbook needs `dist` pushed before main. The CHANGELOG also says "released" at
preparation. Codex review §1. Shipped skill: consumer-facing. Recovery evidence: this host updated 2.29.1 → 2.30.1 on
2026-12-13 and the cached copy matches the repo, so no corrective patch is needed.

## Done when

- [x] When the repo has a deployment runbook, the push gate's manual step points to the runbook's release steps in ✓ 0686c8c8: with a runbook the gate's manual step is the runbook's release section by its own heading (bundled template: Deploy flow); without one the push command is unchanged; Codex R1 found the fixed heading, fixed, R2 CLEAR
      place of the generic single-branch push; with no runbook its push command is unchanged.
- [x] The push gate labels the result "prepared, not published" and names the runbook's verify step (or, with no ✓ 0686c8c8: Status prepared, not published; Verify names the runbook's Verify heading, or says publishing is the owner's step; step 4 forbids released
      runbook, says publishing is the owner's step); the CHANGELOG entry the skill writes does not say "released".
- [x] Exercised on a scratch repo with a runbook and one without; CHANGELOG entry for the user-visible change. ✓ scratch repos in the session scratchpad: the bundled template as runbook rendered Deploy flow and its Verify heading; no runbook rendered git push origin main; CHANGELOG Unreleased entry
- [x] Negative: release-patch still never runs `git push`, and a repo without a runbook gets the same push command as ✓ the never-invokes-git-push rule and red flag stay; the no-runbook push line equals the old one; Codex R1 and R2 checked
      today.

## Touches

skills/release-patch/SKILL.md · CHANGELOG.md

## Assumes

- No builder or gate change: this repo's runbook already carries the remote dist verify; the miss was the hand-off text.

## Tracker

Codex review 2026-12-13 §1 "What actually shipped" + release recovery item 4
