---
id: TASK-705
title: "Add a before/after example of a gated session near the top of the README"
type: feature
priority: P3
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J2
origin: manual
state: ready
depends-on: []
sprint: SPRINT-187
---

# TASK-705 — Add a before/after example of a gated session near the top of the README

## Why

Reference idea I1 from `docs/research/i-have-adhd-adaptation.md` (owner ruling 2026-12-01). ayghri/i-have-adhd
opens its README with one side-by-side example of the change it makes. lean-flow's README (594 lines) reaches
Quickstart at line 84 and shows no concrete example of what a gated session changes. Not a measured defect: a
front-door clarity improvement for adopters.

## Done when

- [x] The README shows one short before/after example (an ungated agent session vs the same request through lean-flow's loop) above `## Quickstart`, in the hero or `## Why lean-flow`. ✓ table at README lines 50-83 under ## Why lean-flow; ## Quickstart at 119 (grep -n)
- [x] Every command, gate name and output line in the "after" side exists in a shipped skill today (checked against the skill files, not from memory). ✓ judgment tick: each After line checked against task-decomposer (frontier rounds, approve), lean-doc-generator promote (freeze), orchestrator G1/G2/Self-review, tdd (failing test first), dispatch.md rule 5 (tick with evidence); Codex R1 NOT CLEAR (missing self-review excerpt) then R2 CLEAR
- [x] Consumer check: the example names no lean-flow-internal path (`docs/work/…` ids, `scripts/…`) and reads correctly for an adopter on Claude Code; Codex/Kimi spelling differences are left to the Quickstart's existing note. ✓ grep for docs/work, scripts/, TASK-N in the inserted block: 0 hits; Claude Code spelling only
- [x] Negative: n/a: README prose only, no behaviour or check changes. ✓ n/a as declared: README prose and footer date only

## Touches

`README.md`

## Assumes

- **settled (G2 2026-12-01):** Which scenario the example shows (a bug fix through `/diagnose`, or a feature through G1/G2): owner ruled "Feature (Recommended)", the request "add password reset".
