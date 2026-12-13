---
id: TASK-728
title: "Make the QA wrapper fail when the run exits non-zero or its verdict came from nested output"
type: debt
priority: P2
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

# TASK-728 — Make the QA wrapper fail when the run exits non-zero or its verdict came from nested output

## Why

Codex review 2026-12-13 §2 (Medium), reproduced: qa-verdict.ts records the child's exit code and signal but its final
exit follows only the parsed output, so a nested green `QA-CHECK:` line followed by exit 7 reads green. TD-282 is the
rc-0 sibling: a run that dies before its own verdict after nested fixture output printed a green line. gate-remote.ts
already rejects contradictory exit codes. Tier G, other. Defect fix, ADR-053.

## Done when

- [ ] qa-verdict passes only when the outer run printed its own summary, exited 0 and was not signalled; the
      nested-green-then-exit-7 case fails with a named reason.
- [ ] A nested green line from a run that ends (rc 0) without its own verdict fails; TD-282 closed.
- [ ] The remote runner fails the same rc-0 nested-green case (no own verdict) that TD-282 names for it.
- [ ] Retained must-FAIL cases in evals/qa-verdict.test.ts (exit 7 after nested green; rc 0 without own verdict) and in
      evals/gate-remote.test.ts (rc 0 without own verdict); one real `bun run gate` run.
- [ ] Negative: a normal green run passes, and missing, red and truncated outcomes keep their current distinct reports.

## Touches

scripts/qa-verdict.ts · scripts/gate-remote.ts · scripts/qa-check.sh (only if an end-of-run marker is the binding) ·
evals/qa-verdict.test.ts · evals/gate-remote.test.ts · TECH-DEBT.md (TD-282)

## Assumes

- The binding (an end-of-run marker per TD-282's hypothesis, or another rule) is G2's.

## Tracker

Codex review 2026-12-13 §2 "A failed QA process can look successful locally"; probe case 7 · TD-282
