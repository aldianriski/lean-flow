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

- [ ] Every open debt row with `severity: low` reads `severity: minor`; resolved and closed rows keep their text.
- [ ] The close step that files debt rows names the vocabulary, on an existing line (the generator SKILL.md is at 139).
- [ ] A census before and after the edit (baseline taken at execution) shows 0 open rows outside the vocabulary and the
      same open-row total, cross-checked by a second selector.
- [ ] Negative: no row's id, status or summary changes.

## Touches

The debt ledger · the generator's close step (filing line, a shipped file) · CHANGELOG

## Assumes

- none

## Tracker

Codex review 2026-12-13 §4 bullet 4 · owner ruling 2026-12-13
