---
id: TASK-714
title: "After the push, measure the slim GitHub install and close the timed run"
type: feature
epic: EPIC-027
priority: P1
size: S
risk: low
autonomy: HITL
class: execution
tier: X
authority: J2
origin: decomposer
sprint: SPRINT-189
state: blocked
depends-on: [TASK-713]
---

# TASK-714 — After the push, measure the slim GitHub install and close the timed run

## Why

EPIC-027's slim-install condition is measured on a real GitHub install, which exists only after the owner pushes; and the short-path condition, if TASK-711 needed fixes, closes only on the released fix.

## Done when

- [x] A GitHub install into a fresh isolated config dir is measured with TASK-712's method: file count, size, and no node_modules, ledgers, evals or sprint archive; the result sits beside the baseline (3,024 files, 57 MB) in docs/work/evidence/TASK-714/ and is within 150 files / 2 MB. ✓ INSTALL.md's commands into a scratch CLAUDE_CONFIG_DIR after the owner's push: 100 files, 798,366 bytes, none of node_modules/ledgers/evals/sprint archive; recorded beside the baseline in evidence/TASK-714/github-install.md
- [x] TASK-713's named smoke operations rerun from the GitHub-installed cache in an unrelated throwaway repo pass; commands, resolved paths and results are saved. ✓ /prime, a lean-doc-generator review reading spec/STANDARD.md and /orchestrator quick intake, run headless from the owner's GitHub-updated 2.29.1 cache (skill base dirs read from the transcripts) in a throwaway repo; sessions 91cb6b28 · 24e8860e · bd48c649; repo clean after
- [x] If TASK-711 left C2 open: the owner repeats the timed short path on the released version on a fresh copy, and the timestamped transcript shows 30 minutes or less. ✓ not needed: TASK-711 met C2 in 4 min 54 s on published v2.29.0 (builder-check · T5, 2026-12-02)
- [x] Negative: if the install misses the cap or a required bundled dependency is missing, the task does not close and the failure is filed against TASK-713's change. ✓ not triggered: the install is inside the cap (100 files / 0.8 MB) and every smoke run found its files, so no failure goes against TASK-713

## Touches

docs/work/evidence/TASK-714/

## Assumes

- **blocked-by:** the owner's push of TASK-713's change (push is owner-reserved; unblock: the owner confirms the push).

## Tracker

EPIC-027 conditions "a GitHub install puts only what the plugin needs" and "one documented short path ... timed run" · owner popups 2026-12-02 (Q3, Q5, Q6)
