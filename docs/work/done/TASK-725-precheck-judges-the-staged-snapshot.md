---
id: TASK-725
title: "Make the coordinator precheck judge the staged snapshot, not the working copy"
type: bug
priority: P1
size: M
risk: med
autonomy: HITL
class: execution
tier: G
authority: J1
sprint: SPRINT-193
origin: decomposer
state: ready
depends-on: []
---

# TASK-725 — Make the coordinator precheck judge the staged snapshot, not the working copy

## Why

Codex review 2026-12-13 §2 (High), reproduced: `record-line precheck` takes staged file NAMES from the index but reads
task, Plan, Log and corpus CONTENT from disk. A staged task naming an undeclared path, or a staged research note with a
dangling `related:`, passes once the working copy is corrected without re-staging. Partial staging is by design (a lane
stages per hunk, coordinator.md §6; shared files use `git add -p`, L-042), so index and disk can differ when precheck
runs. Tier G, other (maintainer-only). Defect fix, ADR-053.

## Symptom

`record-line precheck: PASS` on a commit whose staged content the gate would reject.

## Repro

Stage a member task naming an undeclared path (or a research note with a dangling `related:`); precheck fails. Correct the
working copy without `git add`; precheck passes while `git write-tree` is unchanged. Restore the staged file; it fails again.

## Expected

The verdict follows the staged content: the second run still fails.

## Actual

The second run passes: content is read from disk, names from the index.

## Evidence

Codex probe cases 1–2, reproduced 2026-12-13 on Bun 1.3.14 at 54afb06d.

## Done when

- [x] precheck evaluates every content check (Layers-completeness, review-depth, attribution/staged Layers, corpus refs) ✓ 25e5d4ac: precheck copies the index's docs tree to a temporary root and runs layers-completeness, review-depth, attribution, staged Layers and corpus refs there; the member and corpus cases stay findings after an unstaged correction
      against one snapshot of the git index: a staged defect stays a finding after an unstaged correction, for both the
      Layers case and the corpus-ref case.
- [x] Unstaged edits unrelated to the staged set do not change the verdict on a clean staged snapshot. ✓ the unrelated-unstaged-edit control in the record-line harness: identical output, one PASS line
- [x] One retained must-FAIL fixture per case (staged defect + unstaged fix) in the record-line fixture harness, each ✓ 7 new harness cases fail on the unchanged code and pass now (119 of 119); real run on the SPRINT-193 log: a staged owed review plus an unstaged review line, new precheck FAIL, d1669026 precheck PASS
      failing with the checker's named finding; one run on a real sprint artifact.
- [x] Negative: a correct, fully staged coordinator write still passes with exit 0 and one PASS line, and the gate's own ✓ precheck on 25e5d4ac: exit 0, one PASS line; bun run gate 236 pass 0 fail both before and after T1 landed
      verdict on the resulting commit is unchanged.

## Touches

scripts/lib/record-line.ts · scripts/lib/check-corpus-refs.ts (if its read path moves) · evals/run-record-line-fixtures.ts + fixtures

## Assumes

- How the snapshot is materialised (index checked out to a temp prefix, or `git show :<path>` reads) is G2's.
- Codex's "an index change after validation invalidates the result" would need stored state (a tree id); out of scope
  unless G2 finds it free — no new ledger or field (ADR-053).
- Shares record-line.ts with TASK-726: one owner at G2, this task first.
- This changes the precheck TASK-724 measures, inside its ten-close window: the sprint that ships it logs that, so
  TASK-724's count can annotate the mid-window fix (its own rule). TASK-724's file is not edited at intake.

## Tracker

Codex review 2026-12-13 §2 "The staged commit and the checked files can differ"; probe cases 1–2.
