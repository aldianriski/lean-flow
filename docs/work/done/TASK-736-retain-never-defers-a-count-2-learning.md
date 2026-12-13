---
id: TASK-736
title: "Make promote treat retain as where a promoted rule stays, never a way to leave a count-2 learning unpromoted"
type: bug
priority: P2
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J1
sprint: SPRINT-193
origin: decomposer
state: ready
depends-on: []
---

# TASK-736 — Make promote treat retain as where a promoted rule stays, never a way to leave a count-2 learning unpromoted

## Why

L-255 sat at count 2 as `promoted: no — retained · disposition: retain` through eight promotes (SPRINT-185 to
SPRINT-192), while STANDARD §10 says a second occurrence never passes unpromoted. The generator's promote review lists
`retain + justification` among the dispositions without saying it belongs to a promoted entry, so it read as a way to
defer. Owner ruling at SPRINT-193 promote, verdict matched by Codex. Shipped skill: consumer-facing.

## Symptom

A count ≥ 2 learning stays unpromoted across promotes, each signed checklist recording `retain`.

## Repro

Run promote's governance review over a ledger holding a count-2, `promoted: no` entry; the review's disposition list
offers `retain`, and nothing in the procedure says it cannot apply to an unpromoted entry.

## Expected

The entry is promoted at this promote; `retain` is offered only as the placement of an entry being promoted.

## Actual

`retain` was accepted as a reason to leave it unpromoted, eight times (SPRINT-185 to SPRINT-192).

## Evidence

`c6c0ea5a:docs/LEARNINGS.md` line 845 (L-255's former `promoted:` line); the promote checklists in
docs/sprint/archive/logs/SPRINT-185 to SPRINT-192 (SPRINT-186's records "Disposition: retain, as ruled at SPRINT-185").

## Done when

- [x] The promote governance review says a count ≥ 2 entry is promoted at that promote (`promoted: yes → <where>` with a ✓ 155e435c: the promote review line promotes every count-2 learning at that promote and forbids disposition retain on a promoted no line; 139 lines, one line replaced
      disposition), and that for a learning `retain` keeps a promoted rule where it already sits; a `promoted: no` line
      never carries `disposition: retain`. The generator SKILL.md stays at or under 140 lines (139 now: replace text, never add a line).
- [x] Exercised on real input: the clause read against L-255's pre-SPRINT-193 line rejects it, and against L-170's ✓ Codex read the clause against L-255's line at c6c0ea5a (rejected) and L-170's promoted line (accepted); Codex CLEAR
      SPRINT-192 ruling (`promoted` + `disposition: retain`) accepts it.
- [x] CHANGELOG line for the user-visible change. ✓ CHANGELOG Unreleased entry
- [x] Negative: an entry with count 1 is still never promoted on that single occurrence, a promoted entry may still ✓ the count-2 threshold and STANDARD 10 keep count 1 unpromoted; L-170's promoted retain and a cap-dispositions retain row are accepted (Codex exercise)
      keep `retain` as its disposition, and a soft cap breach's `retain` row in `.cap-dispositions` stays valid (the same
      line governs it; check-doc-caps reads it).

## Touches

skills/lean-doc-generator/SKILL.md (the governance-review line only) · CHANGELOG.md

## Assumes

- No new check, checklist line or ledger field: the promote review's existing L-promotion line is the matcher (ADR-053).
- STANDARD §10 needs no edit: it already says a second occurrence never passes unpromoted; the gap is the skill's list.

## Tracker

Owner request at SPRINT-193 promote (2026-12-13): "make sure the SOP for promoting learnings improves like that" · L-255
