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

- [x] The README Quickstart is one path: install (per INSTALL.md), then `/orchestrator quick "<one small change>"`, which first asks a few intake questions and writes one task file, then asks you to sign G1, then makes one verified change. It names no sprint or promote step. ✓ Quickstart = Install · Your first change (/orchestrator quick → approve → Build it now → G1 → change, check, local commit) · Words you'll see; grep of the Quickstart: no sprint/promote; the Build it now hand-off added to task-decomposer step 7 + mode-choice.md (scope-change, owner ruling); Codex R2 CLEAR end-to-end trace
- [x] A glossary of at most 3 lines in the Quickstart defines skill, G1 / G2 and TASK-NNN in plain words, and the Quickstart uses no other undefined lean-flow term (sprint-bulk, governed close). ✓ 3-line glossary (skill, G1/G2, TASK-NNN); grep of the Quickstart: sprint-bulk and governed close absent; Codex R1 box 2 met
- [x] The conducted (`/flow`) and à-la-carte blocks leave the Quickstart for GUIDE.md (or a later README section), linked from the Quickstart; none is deleted. ✓ README old lines 25-44 in GUIDE.md § Run the whole loop: 15 of 15 non-blank lines verbatim; linked from the Quickstart (#run-the-whole-loop resolves, Codex R1)
- [x] README.md is at most 200 lines; the pitch sentence (README line 5) and every manifest description are unchanged. ✓ wc -l README.md = 163; README line 5 cmp-identical to HEAD; git diff of the four manifests empty
- [x] A fresh-reader sub-agent given only the README's first 60 lines states what each glossary term means and what the first command is; its answer is saved under docs/work/evidence/TASK-710/. ✓ fresh Sonnet reader on head -60 of the final text named the first command and all four terms → docs/work/evidence/TASK-710/fresh-reader.md
- [x] Negative: the qa-check legs that read README.md (footer ownership, footer version, the count-claims check) stay green. ✓ check-count-claims: tmpl-core/tmpl-total README 34/36 PASS; qa-check legs: ownership README.md (footer line) PASS, README footer version 2.29.0 PASS; census (L-251): the two evals use README.md as a fixture string only (not proof); check-prose-density reads skills/task-decomposer/SKILL.md: 5 dense lines before and after (pre-existing, unchanged; the leg is not in qa-check)

## Touches

README.md · GUIDE.md (receives the two moved blocks).

## Assumes

- none open (Q2, Q2b, Q4 settled at intake, 2026-12-02)

## Tracker

EPIC-027 condition "one documented short path ... timed run" · owner popups 2026-12-02 (Q2, Q2b, Q4)
