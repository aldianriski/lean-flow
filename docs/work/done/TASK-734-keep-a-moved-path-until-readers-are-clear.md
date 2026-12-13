---
id: TASK-734
title: "Keep a migrated path in place until its outside readers are confirmed clear"
priority: P2
size: S
risk: med
autonomy: HITL
class: execution
tier: P
authority: J1
sprint: SPRINT-194
origin: decomposer
state: ready
depends-on: []
---

# TASK-734 — Keep a migrated path in place until its outside readers are confirmed clear

## Why

The migration procedure treats a path the owner's batch answer omits as having no external consumer, and gives an
outside reader no hold. TASK-716's trial moved the setup doc while a deploy job still read the old path. Codex review §3.

## Done when

- [x] The outside-consumer question asks the owner to confirm the remaining paths are clear or name the unknown ones, and ✓ migration-map.md § Outside consumers at 83f8b432: the one question asks to confirm the remaining paths clear or name readers (critical marked) and unknown ones; unanswered or not known is reported unknown, never clear; Codex CLEAR
      which named readers are critical; a path left unanswered is reported as unknown, never as clear.
- [x] Any path with a critical outside reader (the owner's answer decides which) stays at its old location until the ✓ same section: a critical or unknown reader holds the path until the owner confirms a coordinated change or a compatible transition; an owner-action line alone does not release it
      owner confirms a coordinated change or a compatible transition; an assigned owner action alone does not release it.
- [x] A v1 conversion pauses before writing while a critical outside reader of TODO.md is unresolved, and names the ✓ same section + § TODO.md removal: a critical or unknown reader of TODO.md pauses the v1 conversion before its first write and the report names the owner action that resumes it
      owner action that resumes it.
- [x] Exercised on scratch repos: a moved setup doc read by a deploy job (the doc stays put) · a v1 repo with a CI job ✓ scratch repos, applied by reading (installed plugin serves 2.30.2, D3): setup doc read by a deploy job (critical) stays put · v1 repo with CI reading TODO.md pauses · neither proceeds
      reading TODO.md (pauses) · neither (proceeds).
- [x] Negative: a repo whose owner confirms every path clear migrates with the same single batch question, no extra round. ✓ neither-case above: an owner confirming every path clear answers the one batch question and no more (text: 'answers this one question and no more')

## Touches

skills/lean-doc-generator/references/migration-map.md · CHANGELOG.md

## Assumes

- none

## Tracker

Codex review 2026-12-13 §3 "Live references during moves" + "Incomplete migration answers"
