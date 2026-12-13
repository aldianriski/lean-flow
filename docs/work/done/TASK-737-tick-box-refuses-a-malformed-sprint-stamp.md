---
id: TASK-737
title: "Refuse an empty, malformed or duplicate sprint stamp before tick-box writes"
type: bug
epic: EPIC-028
priority: P1
size: S
risk: med
autonomy: HITL
class: execution
tier: G
authority: J1
sprint: SPRINT-195
origin: decomposer
state: ready
depends-on: []
---

# TASK-737 — Refuse an empty, malformed or duplicate sprint stamp before tick-box writes

## Why

tick-box matches only a valid `sprint:` value, so `sprint: SPRINT-90X`, an empty `sprint:` or two `sprint:` lines read
as "no stamp": it ticks the box, skips the freeze and layers checks, and exits 0. Reproduced by the v2.30.3 review.
Tier G, other G: maintainer-only tooling, not shipped in the plugin payload.

## Done when

- [x] tick-box exits 2 with "nothing written" for a malformed (`SPRINT-90X`), an empty and a duplicate top-level ✓ record-line fixtures: tick typo/empty/duplicate FAIL by name on the unchanged writer (126 pass, 3 fail), then 131 pass 0 fail; exit 2, nothing written, byte-identical
      `sprint:` field (the duplicate case uses two individually valid lines), and the task file stays byte-identical;
      the three fixtures run red on the unchanged writer first, then green.
- [x] A stamp in either accepted spelling (`SPRINT-NNN` or bare digits) that resolves to exactly one sprint file still ✓ bare-digit and SPRINT-NNN stamps reach check-sprint-by-reference and check-layers-completeness; 0-match, 2-match and unstamped scenarios green, native Bun on main
      reaches the freeze and layers checks; the existing 0-match and 2-match refusals and the standalone unstamped tick
      stay green on a native Bun run.
- [x] Run once on a real artifact: a copy of a real member task with a malformed stamp is refused. ✓ a copy of TASK-738 with sprint: SPRINT-19X refused by record-line tick, exit 2, byte-identical (Codex build report)
- [x] Negative: a single, well-formed stamp is never refused on its form alone (only the existing resolve rule, 0 or ✓ valid-stamp, bare-digit and unstamped scenarios stay green: only the resolve rule refuses a well-formed stamp
      2+ sprint files, refuses it), and an unstamped task never needs a sprint.

## Touches

scripts/lib/tick-box.ts · evals/run-record-line-fixtures.ts · CHANGELOG.md

## Assumes

- The review's `sprint-stamp.patch` (owner bundle `C:\Users\HYPE AMD\Downloads\Lean-Flow-v2.30.3-Checks.zip`) is a
  starting point, reviewed and not trusted; it applies cleanly at `6d0a3b33`.
- The staged record-line precheck is unchanged; TD-334 (filename issue) is out of scope.
- The review's shell probe script is not vendored: its cases live in the TS fixture harness.

## Tracker

docs/research/second-session-review-prd.md § Findings A · EPIC-028 Closed-when 1
