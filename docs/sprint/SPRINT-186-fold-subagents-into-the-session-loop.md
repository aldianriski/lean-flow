---
sprint: 186
slug: fold-subagents-into-the-session-loop
owner: Maintainer
last_updated: 2026-11-30
status: active
plan_commit: 90c93168
gates_signed: G1,G2 @ 94f1869b
update_trigger: sprint execute/close events
---

# SPRINT-186 — Fold Subagents into the Session Loop

> **Theme:** On a consumer repo (motion-studio, 2026-11-26, plugin 2.28.0), lanes dispatched nearly every step to subagents. "Spawn new lane" also became an
> `Agent` subagent, and owner answers were relayed to workers 43 times in one lane. The shipped text told them to: "Every Implement step dispatches".
> Following the claude.com article on folding subagents into the main loop, the session now does routine work itself and dispatches only for a named reason.

## Scope

**In:** TASK-700 to TASK-704: fold-by-default for build work and the ADR-010 amendment · inline intake and promote · one builder-check reader per G2 batch · a lane recognised as a separate session · the consumer proof in a workdoo snapshot.
**Out (deferred):** any workdoo product work and EPIC-025's open condition · a version bump, tag or push · new hooks, agents, gate legs, scripts or ledger fields · removing the worker briefs (they stay for the triggered case) · re-measuring lane token cost (TASK-668).

## Members

- docs/work/todo/TASK-700-fold-build-work-into-the-session-loop-by-default.md
- docs/work/todo/TASK-701-run-intake-and-promote-inline-by-default.md
- docs/work/todo/TASK-702-run-one-builder-check-reader-per-g2-batch.md
- docs/work/todo/TASK-703-recognise-a-lane-as-a-separate-session-never-a-subagent.md
- docs/work/todo/TASK-704-prove-the-fold-on-a-consumer-repo.md

## Plan

### T1 — Fold build work into the session loop and amend ADR-010 `[size: M · risk: med · class: decision · HITL · J2]`
Layers: `docs/adr/ADR-010-model-dispatch-role-tiers.md` · `skills/orchestrator/SKILL.md` · `skills/orchestrator/references/dispatch.md`
Depends-on: none
Cites: TASK-700 · `.claude/CONTEXT.md` · `README.md` (coordinator-written, D3) · `skills/orchestrator/references/worker-brief.md` · `skills/orchestrator/references/review-scoping.md` · `skills/orchestrator/references/cross-model-route.md`
Default-spawn sends routine work to subagents, and the article, Bloodlines and EPIC-024's router figure all say it belongs in the loop. First writer of the orchestrator skill body and of dispatch.md.

**Acceptance:** the ADR-010 amendment, SKILL.md § Phases and dispatch.md state one closed list of admitted dispatch conditions, and the old default-spawn wording census reads 0.

### T2 — Run intake and promote inline by default `[size: S · risk: low · class: execution · HITL · J2]`
Layers: `skills/task-decomposer/SKILL.md` · `skills/task-decomposer/references/intake-brief.md` · `skills/lean-doc-generator/SKILL.md` · `skills/lean-doc-generator/references/promote-brief.md` · `skills/orchestrator/references/dispatch.md` · `docs/work/review/TASK-702-run-one-builder-check-reader-per-g2-batch.md`
Depends-on: T1
Cites: TASK-701 · `skills/orchestrator/references/mode-choice.md`
The worker route relays each frontier round by SendMessage. Second writer of dispatch.md (§ Kept cell), after T1.

**Acceptance:** intake and promote read inline unless a compaction summary or an explicit ask triggers the worker route, and the kept draft check fires on either route's draft.

### T3 — Run one builder-check reader per G2 batch `[size: S · risk: low · class: execution · HITL · J2]`
Layers: `skills/orchestrator/references/builder-check.md` · `skills/orchestrator/SKILL.md`
Depends-on: T1
Cites: TASK-702 · `skills/orchestrator/references/sprint-bulk-run.md` · `skills/orchestrator/references/night-run.md` · `scripts/lib/record-line.ts`
One reader per task re-pays the substrate per design. The `Depends-on: T1` is a shared-file sequence on the orchestrator skill body, not a logical one.

**Acceptance:** one fresh reader covers every design in a batch, and one `builder-check · Tn` line per task is still recorded.

### T4 — Recognise a lane as a separate session, never a subagent `[size: S · risk: med · class: execution · HITL · J2]`
Layers: `skills/orchestrator/references/coordinator.md` · `skills/orchestrator/SKILL.md`
Depends-on: T1 T3
Cites: TASK-703 · `skills/flow/SKILL.md`
"Spawn new lane" became a subagent because coordinator.md loads only once two sessions run. T1 is logical (the brief cites its list); T3 is a shared-file sequence on the orchestrator skill body.

**Acceptance:** a lane request or a hand-opened session reaches coordinator.md, and the full lane brief carries the inline work rule.

### T5 — Prove the fold on a consumer repo `[size: M · risk: med · class: execution · HITL · J2]`
Layers: `docs/work/evidence/TASK-704/`
Depends-on: T1 T2 T3 T4
Cites: TASK-704 · `docs/LEARNINGS.md`
A behaviour lean-flow cannot dogfood is proved on the consumer path (L-007, L-015), after merge, from the candidate checkout.

**Acceptance:** P1 and P2 each run twice in a workdoo snapshot with attributable transcripts, and the evidence file sets the counts against the motion-studio baseline.

## Owner-action checklist

- [ ] Approve each headless proof launch in T5 (15 USD cap for the sprint).

## Decisions (pre-locked)

- **D1** — Waves: W1 T1 · W2 T2, T3 · W3 T4 · W4 T5. Every blocker joins, so no state change.
- **D2** — Shared-file order, single writer at a time: `orchestrator/SKILL.md` T1 then T3 then T4 · `dispatch.md` T1 then T2. W2 runs T2 and T3 one after the other, inline.
- **D3** — README, CHANGELOG and `.claude/CONTEXT.md` are coordinator-owned, written in bare `sprint(186):` commits and in no Tn's Layers.
- **D4** — No epic and no stream: none of the five tasks advances EPIC-025.
- **D5** — Builders: the coordinator builds T1 to T4 inline in this session (owner ruling); Codex reviews each diff on the cross-model route, at most two rounds. T5's launches are the coordinator's, each owner-approved.
- **D6** — Proof spend cap: 15 USD for the sprint (owner ruling); stop and report when reached.

## Assumptions

- **A1** — Edits to `orchestrator/SKILL.md` (140 of 140) net to zero lines, and edits to `.claude/CONTEXT.md` (150 of 150, always-loaded token budget about 80 tokens under) net to zero lines and tokens. *Confirm: `check-doc-caps.ts` after each write.*
- **A2** — No eval or gate leg pins the wording being replaced; the dispatch preflight and worktree-base fixtures extract fenced blocks between anchors in dispatch.md, which T1 and T2 leave intact. *Confirm: grep of `evals/` and `scripts/qa-check.sh` before each build (L-316).*

## Execution Log

> **Lives in its own file** — [`logs/SPRINT-186-fold-subagents-into-the-session-loop.md`](logs/SPRINT-186-fold-subagents-into-the-session-loop.md). Append there, never here.

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|

## Retro
