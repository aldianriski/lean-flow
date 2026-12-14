---
id: TASK-742
title: "Ship the second-session demo as an in-repo example outside the plugin payload"
type: feature
epic: EPIC-028
priority: P2
size: S
risk: low
autonomy: HITL
class: execution
tier: X
authority: J1
sprint: SPRINT-195
origin: decomposer
state: ready
depends-on: [TASK-741]
---

# TASK-742 — Ship the second-session demo as an in-repo example outside the plugin payload

## Why

The review's orders fixture rehearses the second-session promise without a client codebase, and gives outside testers
a safe first try.

## Done when

- [x] examples/second-session/ holds orders/ (README, orders.mjs, orders.test.mjs), TRY-IT.md and acceptance.test.mjs ✓ examples/second-session/ holds orders/ (README, orders.mjs, orders.test.mjs), TRY-IT.md, acceptance.test.mjs; four byte-identical to the bundle, TRY-IT minus its Kimi sentence (Claude Code and Codex only)
      from the owner's bundle, each read before commit; TRY-IT's host lines name only supported hosts.
- [x] The four independent checks, re-run in a disposable copy, pass 1/4 on the original, 2/4 after the header fix and ✓ evidence/TASK-742: node --test ../acceptance.test.mjs in a disposable copy: 1/4 original, 2/4 after the header fix, 4/4 after filtering
      4/4 after filtering, recorded in evidence.
- [x] The README links the demo. ✓ README 'Try it.' line links examples/second-session/TRY-IT.md
- [x] Negative: the dist dry-run's file listing contains no `examples/` path, and the repo's own test run and gate do not ✓ bun test lists no examples/ file (pathIgnorePatterns; 0 hits, coordinator run); qa-check runs no test discovery; dist dry-run 100 files, no examples/ path
      execute the demo's tests (observed).

## Touches

examples/second-session/ · README.md · docs/work/evidence/TASK-742/ · CHANGELOG.md

## Assumes

- **settled (G2 2026-12-13):** present (4,026 bytes) and extracted cleanly at G2: the five files named in Done when. The owner bundle is at `C:\Users\HYPE AMD\Downloads\Lean-Flow-Second-Session-Demo.zip`, reachable by absolute path
  from a worktree.
- TASK-743 adds the new hosts' lines to TRY-IT.

## Tracker

docs/research/second-session-review-prd.md § Findings Demo · EPIC-028 Closed-when 2
