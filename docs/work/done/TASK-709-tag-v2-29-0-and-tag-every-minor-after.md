---
id: TASK-709
title: "Tag v2.29.0 with a GitHub release and make tagging part of every MINOR"
type: feature
epic: EPIC-027
priority: P2
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J2
origin: decomposer
state: ready
depends-on: []
sprint: SPRINT-188
---

# TASK-709 — Tag v2.29.0 with a GitHub release and make tagging part of every MINOR

## Why

the only tag is v2.0.0-rc.1 and the repo has no GitHub release, so an adopter cannot see what version is current or
what changed. `docs/deployment/deployment-guide.md` and `rollback-guide.md` state the repo does not tag releases (a
description of today, not a ruling).

## Done when

- [x] Tag `v2.29.0` on GitHub points at the v2.29.0 release commit, and a GitHub release `v2.29.0` carries that version's ✓ git ls-remote: refs/tags/v2.29.0^{} = 83e6eb39 (the v2.29.0 release commit); gh release view v2.29.0: published, not draft, notes = the CHANGELOG v2.29.0 block; Codex R1 CLEAR
  CHANGELOG block. *Verify: `git ls-remote --tags origin v2.29.0` and `gh release view v2.29.0`.*
- [x] `docs/deployment/deployment-guide.md`'s MINOR/MAJOR routine has a tag-and-release step after the push, and neither it ✓ deployment-guide.md step 4 Tag and release (every MINOR or MAJOR), Propagation now step 5; grep 'does not tag' / 'no release tags' in both guides: 0
  nor `rollback-guide.md` still says the repo has no tags.
- [x] Negative: v2.1–v2.28 stay untagged (owner ruling 2026-12-01), and the tagged commit's manifests read 2.29.0. ✓ git tag -l 'v2.*': v2.0.0-rc.1, v2.29.0 only; all four manifests at the tag read 2.29.0
  *Verify: `git show v2.29.0:.claude-plugin/plugin.json` version.*

## Touches

a git tag and a GitHub release (public) · docs/deployment/deployment-guide.md · docs/deployment/rollback-guide.md.

## Assumes

- none open.
