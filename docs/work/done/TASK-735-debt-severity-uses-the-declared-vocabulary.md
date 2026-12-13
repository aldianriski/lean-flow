---
id: TASK-735
title: "Normalise open debt rows from severity low to minor and have close write only the declared vocabulary"
priority: P3
size: S
risk: low
autonomy: AFK
class: mechanical-ingest
tier: P
authority: J1
sprint: SPRINT-194
origin: decomposer
state: ready
depends-on: []
---

# TASK-735 — Normalise open debt rows from severity low to minor and have close write only the declared vocabulary

## Why

The debt ledger declares `severity ∈ trivial · minor · medium · high`; 77 of 119 open rows use `low`, and new rows keep
arriving that way (TD-330, TD-331) because the close step that files them never names the vocabulary. Owner ruling
2026-12-13: `low` means `minor`.

## Done when

- [x] Every open debt row with `severity: low` reads `severity: minor`; resolved and closed rows keep their text. ✓ 3b47c09f: every open row with severity: low now reads severity: minor (78 rewritten by a script asserting 78 matches); the 6 resolved low rows keep their text
- [x] The close step that files debt rows names the vocabulary, on an existing line (the generator SKILL.md is at 139). ✓ skills/lean-doc-generator/SKILL.md:112, an existing line (file stays at 139): 'severity ∈ trivial · minor · medium · high, nothing else'; density 10 <= 11; Codex CLEAR
- [x] A census before and after the edit (baseline taken at execution) shows 0 open rows outside the vocabulary and the ✓ census at execution after T2, row-header grep and awk field split agree: before 121 open (78 low), after 121 open, 0 outside the vocabulary
      same open-row total, cross-checked by a second selector.
- [x] Negative: no row's id, status or summary changes. ✓ git diff --word-diff on TECH-DEBT.md: exactly 78 -low and 78 +minor, nothing else; no id, status or summary changed

## Touches

The debt ledger · the generator's close step (filing line, a shipped file) · CHANGELOG

## Assumes

- none

## Tracker

Codex review 2026-12-13 §4 bullet 4 · owner ruling 2026-12-13
