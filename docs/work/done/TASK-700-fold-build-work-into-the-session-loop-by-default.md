---
id: TASK-700
title: "Fold build work into the session loop by default and amend ADR-010"
type: feature
priority: P1
size: M
risk: med
autonomy: HITL
class: decision
tier: P
authority: J2
origin: decomposer
sprint: SPRINT-186
state: ready
depends-on: []
---

# TASK-700 — Fold build work into the session loop by default and amend ADR-010

## Why

Default-spawn sends routine build work to subagents. The claude.com article "Building agents: when to fold subagents into
your main agent loop" (2026-10-22), the Bloodlines lane record (subagents 3-6% of lane tokens) and EPIC-024's router figure
(about 4% router saving against about 3.5x worker cost) all say routine work belongs in the session loop. Owner ruling (1), 2026-11-30.

## Done when

- [x] ADR-010 carries a dated 2026-11-30 amendment that replaces default-spawn with fold-by-default: routine build and edit ✓ ADR-010 § Amendment (2026-11-30), e63fcc5a; Codex T1 review: Spec findings resolved at re-review
      work runs inline in the session; a dispatch is admitted only when it names one condition from a closed list:
      (a) bulky output the session would otherwise read (a full test suite, a long log, a device run);
      (b) parallel disjoint units from the G2 overlap map (worktree-isolated);
      (c) a black-box check: review, verify, builder check;
      (d) the cross-model route;
      (e) the session already carries a compaction summary, or the owner / a coordinator brief asks for a worker.
      It cites the article, the motion-studio trace, the Bloodlines record and the EPIC-024 router figure.
- [x] orchestrator SKILL.md § Phases and dispatch.md § Route by classification state that same rule and list; a census ✓ census 0 hits (6 selectors over skills/, CONTEXT, README) plus section reads; e63fcc5a, e75622d2
      over `skills/`, `.claude/CONTEXT.md` and `README.md` finds 0 lines that still say every Implement step dispatches,
      that the orchestrator does not do execution work inline, or that a step stays inline only with a stated reason
      (two selectors that must agree: the phrase grep and a read of each file's dispatch section).
- [x] When a dispatch is admitted, dispatch.md says the subagent is handed its procedure skill for that job (build → ✓ dispatch.md § Hand the sub-agent its procedure skill, black-box passes sentence, e63fcc5a
      `/tdd` · `/diagnose` · `/refactor-advisor` as routed; review → the review-scoping brief; verify → `/verify`), never a
      paraphrased procedure (ruling 5).
- [x] `.claude/CONTEXT.md` § Model tiers and § Built-in leverage say inline work runs on the session model and that the ✓ CONTEXT § Model tiers + § Built-in leverage, README, CHANGELOG: 8ef84a30, e168f3d2; token budget PASS ~10977/11021
      class row names the model only for an admitted dispatch; README and CHANGELOG `[Unreleased]` describe the change.
- [x] Inline build work carries the same secret-files rule a builder brief carries today: the shipped text that governs an ✓ dispatch.md § Route by classification inline secret-files sentence, e63fcc5a
      inline build says never open `.env`, `.env.*`, key or credential files, or anything the host's ignore rules mark
      secret, and to ask for or use a non-secret source instead.
- [x] orchestrator SKILL.md stays at or under 140 lines. ✓ wc -l skills/orchestrator/SKILL.md = 140; check-doc-caps 0 FAIL
- [x] Negative: each admitted condition keeps an affirmative route, not only a permission: a disjoint G2 overlap map still ✓ (a) bulky-output route and (b) parallel rule kept (dispatch-preflight + worktree-base fixtures green); (c) skip table and (d) cross-model route untouched; Codex re-review
      fans out to worktree agents (b); bulky output from a large-context session is still routed to a worker (a); the
      review skip table, `/verify` and builder check still fire as before (c); a host-declared cross-model case still fires
      under its existing conditions (d).

## Touches

docs/adr/ADR-010-model-dispatch-role-tiers.md · skills/orchestrator/SKILL.md · skills/orchestrator/references/dispatch.md ·
.claude/CONTEXT.md · README.md · CHANGELOG.md

## Assumes

- An amendment to ADR-010, not a new ADR (owner ruling 1).
- `class:` stays in the task schema: it still picks the model for an admitted dispatch.
- orchestrator SKILL.md is at 140 lines today, and TASK-702 and TASK-703 also edit it: each edit is net zero lines or moves
  text to a reference (ownership and order at G2).

## Tracker

Owner rulings 2026-11-30 (1, 5), popup; article above; motion-studio trace 2026-11-26 (sessions 7dda1538, 43c84d0d, 93732c4e).
