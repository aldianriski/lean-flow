---
sprint: 196
slug: the-request-is-not-the-sign-off
epic: EPIC-028
owner: Maintainer
last_updated: 2026-12-15
status: active
plan_commit: 5eec488b
gates_signed: G1,G2 @ 47dd1c00
update_trigger: sprint execute/close events
---

# SPRINT-196 — The Request Is Not the Sign-Off

> **Theme:** run headless with no ask channel, Claude Code reads a detailed request as G1's sign-off and builds, often
> committing (TASK-745, P1, diagnosed). That breaks EPIC-028 condition 3's denial row, and every unattended promise rests
> on it. This sprint ships the probed fix, proves it on the real headless dispatch, and gives the untracked one-off popup
> the explicit decline it lacks (TASK-747), since both change how the orchestrator asks for approval.

## Scope

**In:** the one-sentence G1 fix in the orchestrator, proven headless (Trial A ≥ 5, Trial B ≥ 3, 0 BUG, plus an approval
continuation that builds) · a "Stop here" option in the untracked one-off popup, exercised on the demo.
**Out (deferred):** TASK-746 (the remaining host rows; blocked on this sprint, J2 owner runs) · EPIC-028's outside trials
and day-7 reuse check (no testers yet) · TASK-723 and TASK-724 (blocked on measurements) · publishing (owner's say-so).

## Members

- docs/work/todo/TASK-745-headless-claude-code-edits-before-approval.md
- docs/work/todo/TASK-747-untracked-one-off-popup-offers-a-decline.md

## Plan

### T1 — Stop a headless Claude Code run from editing before the owner's approval `[size: S · risk: high · class: decision · HITL · J1]`
Layers: `skills/orchestrator/SKILL.md` · `skills/orchestrator/references/mode-choice.md` · `docs/work/evidence/TASK-745/` · `CHANGELOG.md`
Depends-on: none
Cites: TASK-745 · `docs/work/evidence/TASK-745/diagnosis.md` · L-343 · L-284 · L-277
The orchestrator names who signs G1 and calls a missing ask channel a BLOCK, but never says the request itself is not
the sign-off. The probed sentence at the G1 checklist head took Trial A 5/5 → 0/5 and Trial B 3/3 → 0/3. The file is at
its 140-line cap, so the sentence joins an existing line. G2 rules whether mode-choice § Untracked one-off restates it.

**Acceptance:** the real headless dispatch (checkout via `--plugin-dir`, installed copy disabled) stops at intake or G1
with no file changed on every Trial A and Trial B run, and an "approve G1" continuation still builds and commits.

### T2 — Give the untracked quick one-off popup an explicit decline option `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `skills/orchestrator/references/mode-choice.md` · `docs/work/evidence/TASK-747/` · `CHANGELOG.md`
Depends-on: T1
Cites: TASK-747 · SPRINT-195 Retro (close-retro follow-up)
mode-choice § Untracked one-off names only two options, so a user who wants neither has no clean exit. A third option
stops with nothing written.

**Acceptance:** on Claude Code with the demo, picking the stop option ends the run with a clear next step and a clean
tree, and the other two options behave as today.

## Owner-action checklist

- [ ] T1: approve each headless proof launch (about 0.2 USD a run on Sonnet; ≥ 9 runs).
- [ ] After close and the PATCH prep: publish per `docs/deployment/deployment-guide.md` § Release steps (dist first), on
  the owner's say-so only.

## Decisions (pre-locked)

- **D1** — Shared files have one order, the Plan order: `skills/orchestrator/references/mode-choice.md` and
  `CHANGELOG.md` T1 then T2. T2 stages its hunks with `git add -p` and reads `git diff --cached` (L-042).
- **D2** — Both tasks are Tier P (shipped skill text). Both change a shipped skill, so each takes the Codex review the
  owner requires for shipped-skill changes; T1's proof is the real headless dispatch, never a simulated reader (L-284).
- **D3** — Release kind: PATCH (v2.30.5), prepared by `/release-patch` after close; never pushed inside it.

## Assumptions

- **A1** — `skills/orchestrator/SKILL.md` is at 140 lines and mode-choice at 59, so T1 adds no net line to the
  orchestrator file. *Confirm: `wc -l` at T1's G2.*
- **A2** — This session runs the 2.30.3 cached plugin, so every proof loads the checkout with `--plugin-dir` and disables
  the installed `lean-flow@lean-flow` with `--settings`, and its tick names the loaded copy (L-277). *Confirm: each tick.*
- **A3** — The owner's permission mode is `auto`, so the gate text is the only gate in the proof runs. *Confirm: T1's
  baseline re-run before the edit.*

## Execution Log

> Lives in [`logs/SPRINT-196-the-request-is-not-the-sign-off.md`](logs/SPRINT-196-the-request-is-not-the-sign-off.md).

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|

## Retro
