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

- [x] `.kimi-plugin/` is deleted, and a census finds zero `kimi` references outside CHANGELOG, `docs/**/archive/`, ✓ .kimi-plugin/ deleted; census with the ruled exclusions leaves only L-180 history in docs/LEARNINGS.md; layout loop, lockstep live-repo case, layers-observed exclusion, lockstep/QA comments and the LEARNINGS durable rule updated
      `docs/sprint/`, `docs/work/{done,cancel,evidence}/`, `docs/research/` history and `docs/strategy/` (the named
      exclusion list), plus the historical records `docs/changelog/`, `docs/adr/`, `docs/epic/`,
      `docs/product/governance-roadmap-2026-2027.md`, the `L-NNN` entries in `docs/LEARNINGS.md` and this task's own
      file (owner ruling, G2 2026-12-13). That includes the layout fixture's runtime-manifest loop, the lockstep fixture's
      live-repo case, the layers-observed exclusion, the lockstep/QA comments and the live manifest-lockstep durable rule
      in `docs/LEARNINGS.md`, which drops Kimi and points at the grep derivation.
- [x] CHANGELOG says Kimi support ended and names 2.30.3 as the last version that shipped it. ✓ CHANGELOG Unreleased: Removed, Kimi Code CLI support; 2.30.3 was the last version that shipped it
- [x] Negative: the layout and manifest-lockstep fixtures stay green, and their seeded must-FAIL cases still fail with ✓ layout-fixtures 40 pass 0 fail; MANIFEST-LOCKSTEP FIXTURES all green with seeded drift/no-version/one-manifest FAILs named; layers-observed 47 green; git diff .claude-plugin .codex-plugin empty
      their named findings once Kimi's cases are removed; the Claude Code and Codex manifests are unchanged.

## Touches

.kimi-plugin/ (delete) · README.md · INSTALL.md · GUIDE.md · docs/architecture/overview.md · docs/development/setup.md ·
scripts/lib/check-layers-observed.ts · scripts/lib/check-manifest-lockstep.sh (comment) · scripts/qa-check.sh (comment) ·
evals/run-layout-fixtures.ts · evals/run-manifest-lockstep-fixtures.sh · CHANGELOG.md

## Assumes

- none

## Tracker

EPIC-028 D4 · Closed-when 3
