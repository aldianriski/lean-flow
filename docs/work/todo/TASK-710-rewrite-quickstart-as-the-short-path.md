---
id: TASK-710
title: "Rewrite the README Quickstart as the short path to a first verified change"
type: feature
epic: EPIC-027
priority: P1
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J1
origin: decomposer
sprint: SPRINT-189
state: ready
depends-on: []
---

# TASK-710 — Rewrite the README Quickstart as the short path to a first verified change

## Why

EPIC-027's short-path condition needs one documented short path. The Quickstart today offers two ways (conducted /flow and the à-la-carte five-command loop), and a fresh reader found "Skill", "G1 / G2", "sprint-bulk" and "TASK-NNN" undefined on the first screen (docs/work/evidence/TASK-708/fresh-reader.md).

## Done when

- [ ] The README Quickstart is one path: install (per INSTALL.md), then `/orchestrator quick "<one small change>"`, which first asks a few intake questions and writes one task file, then asks you to sign G1, then makes one verified change. It names no sprint or promote step.
- [ ] A glossary of at most 3 lines in the Quickstart defines skill, G1 / G2 and TASK-NNN in plain words, and the Quickstart uses no other undefined lean-flow term (sprint-bulk, governed close).
- [ ] The conducted (`/flow`) and à-la-carte blocks leave the Quickstart for GUIDE.md (or a later README section), linked from the Quickstart; none is deleted.
- [ ] README.md is at most 200 lines; the pitch sentence (README line 5) and every manifest description are unchanged.
- [ ] A fresh-reader sub-agent given only the README's first 60 lines states what each glossary term means and what the first command is; its answer is saved under docs/work/evidence/TASK-710/.
- [ ] Negative: the qa-check legs that read README.md (footer ownership, footer version, the count-claims check) stay green.

## Touches

README.md · GUIDE.md (receives the two moved blocks).

## Assumes

- none open (Q2, Q2b, Q4 settled at intake, 2026-12-02)

## Tracker

EPIC-027 condition "one documented short path ... timed run" · owner popups 2026-12-02 (Q2, Q2b, Q4)
