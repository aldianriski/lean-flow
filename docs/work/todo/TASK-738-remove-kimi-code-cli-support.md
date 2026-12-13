---
id: TASK-738
title: "Remove Kimi Code CLI support"
type: debt
epic: EPIC-028
priority: P1
size: S
risk: low
autonomy: HITL
class: execution
tier: X
authority: J1
sprint: SPRINT-195
origin: decomposer
state: ready
depends-on: []
---

# TASK-738 — Remove Kimi Code CLI support

## Why

Owner ruling EPIC-028 D4 (2026-12-13): Kimi support ends now, noted in CHANGELOG; no outside users are known. A deletion
with no unknowns, so it runs before the pitch task's census and the host additions.

## Done when

- [ ] `.kimi-plugin/` is deleted, and a census finds zero `kimi` references outside CHANGELOG, `docs/**/archive/`,
      `docs/sprint/`, `docs/work/{done,cancel,evidence}/`, `docs/research/` history and `docs/strategy/` (the named
      exclusion list). That includes the layout fixture's runtime-manifest loop, the lockstep fixture's live-repo case,
      the layers-observed exclusion and the lockstep/QA comments.
- [ ] CHANGELOG says Kimi support ended and names 2.30.3 as the last version that shipped it.
- [ ] Negative: the layout and manifest-lockstep fixtures stay green, and their seeded must-FAIL cases still fail with
      their named findings once Kimi's cases are removed; the Claude Code and Codex manifests are unchanged.

## Touches

.kimi-plugin/ (delete) · README.md · INSTALL.md · GUIDE.md · docs/architecture/overview.md · docs/development/setup.md ·
scripts/lib/check-layers-observed.ts · scripts/lib/check-manifest-lockstep.sh (comment) · scripts/qa-check.sh (comment) ·
evals/run-layout-fixtures.ts · evals/run-manifest-lockstep-fixtures.sh · CHANGELOG.md

## Assumes

- none

## Tracker

EPIC-028 D4 · Closed-when 3
