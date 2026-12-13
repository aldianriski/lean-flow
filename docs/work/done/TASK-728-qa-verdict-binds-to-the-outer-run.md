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

- [x] qa-verdict passes only when the outer run printed its own summary, exited 0 and was not signalled; the ✓ 25892310: the wrapper passes only on the bound verdict with exit 0 and no signal; nested green then exit 7 fails with the exit reason (qa-verdict test)
      nested-green-then-exit-7 case fails with a named reason.
- [x] A nested green line from a run that ends (rc 0) without its own verdict fails; TD-282 closed. ✓ 25892310: nested green at rc 0 without the outer verdict fails as not bound; TD-282 resolved to TASK-728
- [x] The remote runner fails the same rc-0 nested-green case (no own verdict) that TD-282 names for it. ✓ 25892310: the remote runner passes the run id and fails the rc-0 nested-green case as not bound (gate-remote test)
- [x] Retained must-FAIL cases in evals/qa-verdict.test.ts (exit 7 after nested green; rc 0 without own verdict) and in ✓ 109 of 109 targeted tests; on the unchanged scripts the same tests fail 16, all TASK-728 cases; bun run gate 236 pass 0 fail, bound, after 63343e9b fixed two reds T4 introduced
      evals/gate-remote.test.ts (rc 0 without own verdict); one real `bun run gate` run.
- [x] Negative: a normal green run passes, and missing, red and truncated outcomes keep their current distinct reports. ✓ green, red, missing and truncated keep their reports (qa-verdict test); the scoped reviewer checked all four

## Touches

scripts/qa-verdict.ts · scripts/gate-remote.ts · scripts/qa-check.sh (only if an end-of-run marker is the binding) ·
evals/qa-verdict.test.ts · evals/gate-remote.test.ts · TECH-DEBT.md (TD-282)

## Assumes

- The binding (an end-of-run marker per TD-282's hypothesis, or another rule) is G2's.

## Tracker

Codex review 2026-12-13 §2 "A failed QA process can look successful locally"; probe case 7 · TD-282
