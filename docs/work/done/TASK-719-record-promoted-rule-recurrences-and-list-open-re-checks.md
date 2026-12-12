---
id: TASK-719
title: "Record a promoted rule's recurrence as held or failed, and list open re-checks at every promote"
priority: P2
size: M
risk: med
autonomy: HITL
class: decision
tier: P
authority: J2
sprint: SPRINT-191
origin: decomposer
state: ready
depends-on: [TASK-718]
---

# TASK-719 — Record a promoted rule's recurrence as held or failed, and list open re-checks at every promote

## Why

Research `learning-loop-architecture` C1 (ADR-053 admission: repeated failure, L-224 ×9, L-108 ×18). A promoted rule is never
looked at again when its failure recurs. Admitted over EPIC-027 D1's capability freeze by owner ruling, 2026-12-12. It ships to
adopters.

## Done when

- [x] `/insights` step 3: a recurrence that matches a `promoted` entry appends a held/failed sighting to that entry, and never ✓ insights step 3: a match already promoted gets its seen item ended with held or failed, never a new id; Codex CLEAR
      files a new id.
- [x] Promote's checklist lists each promoted entry with sightings since its latest disposition review, and asks for a ruling ✓ promote checklist's L-promotion line lists each promoted entry seen since its last disposition review, ruled keep or re-check task
      (re-check task, or keep).
- [x] Promote reads each `disposition re-check:` line's task and lists every open one at each promote, with or without new ✓ the same line lists each open disposition re-check line; STANDARD §10 closes one only when its task is in done/, or cancel/ with the reason on the line
      sightings. A line is closed only when its task is in `done/`, or in `cancel/` with the reason recorded on the line.
- [x] STANDARD §10 carries the one clause. `lean-doc-generator` SKILL.md stays at or under 140 lines (138 on 2026-12-12: replace ✓ §10 clause added; spec 0.22.0 (MINOR by §15); lean-doc-generator SKILL.md 139 lines (split, not squeezed: prose density 10 of 11)
      text, never add).
- [x] Exercised on real input (L-007): one real recurrence goes through `/insights` and shows up at the next promote. ✓ L-108 sighting recorded held through the new step 3 (0b7841c5); the read-only promote scan lists it (owner-ruled reading, scope-change)
- [x] README and CHANGELOG lines. ✓ README /insights row and CHANGELOG Unreleased entry; spec/CHANGELOG 0.22.0
- [x] Negative: a recurrence of a promoted rule never becomes a new L-id. An entry with no sightings and no open re-check line ✓ L-108's recurrence was appended to its seen, no new id; the scan lists entries only with a sighting or an open re-check line (none open today)
      adds no checklist line, but an open re-check line is listed even with no new sighting.

## Touches

skills/insights/ · skills/lean-doc-generator/ · spec/STANDARD.md §10 · README.md · CHANGELOG.md

## Assumes

- G2 rules whether the §10 clause is a spec PATCH or MINOR (§15). Shipping goes through the next release, with every versioned
  manifest and the README footer in lockstep.
- The effect measurement is TASK-723, not this task's DoD.

## Tracker

Owner ruling at /triage, 2026-12-12 ("Decompose all 5") · intake reviewed by Fable + Codex (R1), Codex (R2, R3 CLEAR)
