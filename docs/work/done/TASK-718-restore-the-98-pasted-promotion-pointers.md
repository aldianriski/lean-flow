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

- [x] Each of the 98 pointer lines names its entry's own home, or a home the owner ruled (shared homes allowed), verified against ✓ all 98 restored to their own lines at c52496fd^ (own home = promoted: no, owner ruling and scope-change); seen/count/related restored; verified against c52496fd^ and 825fac01^, scoped review CLEAR
      the entry at `c52496fd^` and at `825fac01^`. The seen, count and related data on the pointer line survives the rewrite.
- [x] Each entry at count 1 is ruled `active` or `retain` by the owner in one batch popup. An `active` entry gets its body back ✓ owner class ruling in one G2 popup: Restore as active; all 98 headers active with promoted: no
      from `825fac01^` and its status reset; a `retain` entry keeps its corrected pointer.
- [x] Two selectors agree that 0 copies of the pasted pointer remain: the exact-line count, and a per-entry comparison with the ✓ pasted line count 0 (script) and per-entry comparison with c52496fd^ by an independent parser (only L-170's named carry differs) agree
      pre-paste text.
- [x] One reviewed diff. The promoted census is re-counted (236 of 315 headers on 2026-12-12), and the dated 213 in the research ✓ scoped-reviewer diff review CLEAR; census 236 to 138 of 315 by two anchored selectors; dated note after F1 in the research doc
      doc gets a dated note, never an edit.
- [x] Negative: only the 98 entries change. In each, only the pointer line changes, plus, for an `active` entry, its restored ✓ whole-ledger census: only the 98 entries changed (pointer line, restored lines, header status, L-170 and L-098/L-093 carries); preamble and durable rules byte-equal
      body and its header's status (a diff census over the whole ledger shows nothing else).

## Touches

docs/LEARNINGS.md · docs/knowledge-index.md (regenerated) · docs/research/learning-loop-architecture.md (one dated note)

## Assumes

- One script file (TypeScript under Bun, never `.sh`), run once and not kept. The repair method is G2's.

## Tracker

Owner ruling at /triage, 2026-12-12 ("Decompose all 5") · intake reviewed by Fable + Codex (R1), Codex (R2, R3 CLEAR)
