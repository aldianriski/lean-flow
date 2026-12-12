---
id: TASK-718
title: "Restore each of the 98 pasted promotion pointers in LEARNINGS to its own record"
priority: P2
size: M
risk: med
autonomy: HITL
class: execution
tier: P
authority: J2
sprint: SPRINT-191
origin: decomposer
state: ready
depends-on: []
---

# TASK-718 — Restore each of the 98 pasted promotion pointers in LEARNINGS to its own record

## Why

Research `learning-loop-architecture` C4 (F6; a measured defect, so a fix, unfrozen under ADR-053). Commit `c52496fd` set one
pointer on 98 entries and `825fac01` collapsed them, so 98 entries name one unrelated rule as their promotion home. The promoted
census is false, and C1 (TASK-719) cannot read a true home.

## Done when

- [ ] Each of the 98 pointer lines names its entry's own home, or a home the owner ruled (shared homes allowed), verified against
      the entry at `c52496fd^` and at `825fac01^`. The seen, count and related data on the pointer line survives the rewrite.
- [ ] Each entry at count 1 is ruled `active` or `retain` by the owner in one batch popup. An `active` entry gets its body back
      from `825fac01^` and its status reset; a `retain` entry keeps its corrected pointer.
- [ ] Two selectors agree that 0 copies of the pasted pointer remain: the exact-line count, and a per-entry comparison with the
      pre-paste text.
- [ ] One reviewed diff. The promoted census is re-counted (236 of 315 headers on 2026-12-12), and the dated 213 in the research
      doc gets a dated note, never an edit.
- [ ] Negative: only the 98 entries change. In each, only the pointer line changes, plus, for an `active` entry, its restored
      body and its header's status (a diff census over the whole ledger shows nothing else).

## Touches

docs/LEARNINGS.md · docs/knowledge-index.md (regenerated) · docs/research/learning-loop-architecture.md (one dated note)

## Assumes

- One script file (TypeScript under Bun, never `.sh`), run once and not kept. The repair method is G2's.

## Tracker

Owner ruling at /triage, 2026-12-12 ("Decompose all 5") · intake reviewed by Fable + Codex (R1), Codex (R2, R3 CLEAR)
