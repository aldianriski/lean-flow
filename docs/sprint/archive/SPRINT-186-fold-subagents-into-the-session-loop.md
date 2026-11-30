---
sprint: 186
slug: fold-subagents-into-the-session-loop
owner: Maintainer
last_updated: 2026-11-30
status: closed
plan_commit: 90c93168
close_commit: 8db92fcd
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
| `docs/adr/ADR-010-model-dispatch-role-tiers.md`, `skills/orchestrator/SKILL.md`, `skills/orchestrator/references/dispatch.md` | T1 | Routine build work runs inline; a dispatch needs one of five named conditions, names it and carries its procedure skill (WHY: "Every Implement step dispatches" sent every step to a subagent on motion-studio) | Med | census 0; dispatch-preflight and worktree-base fixtures; Codex r2 CLEAR after one fix |
| `skills/task-decomposer/SKILL.md`, `references/intake-brief.md`, `skills/lean-doc-generator/SKILL.md`, `references/promote-brief.md`, `skills/orchestrator/references/dispatch.md` | T2 | Intake and promote run inline; the worker route fires only on a compaction summary or an explicit ask (WHY: 43 owner answers relayed to a worker in one lane) | Low | Codex r2 CLEAR; consumer proof P2 ×2 |
| `skills/orchestrator/references/builder-check.md`, `skills/orchestrator/SKILL.md` | T3 | One builder-check reader per G2 batch (WHY: one reader per task re-paid the substrate per design) | Low | record-line fixtures 93 pass; Codex CLEAR; P2 ×2 one spawn each |
| `skills/orchestrator/references/coordinator.md`, `skills/orchestrator/SKILL.md` | T4 | A lane is a separate session, never an `Agent` subagent; an owner-opened session is adopted with one full-brief message (WHY: "spawn new lane" became a subagent) | Med | Codex r2 CLEAR; consumer proof P1 ×2 and adoption ×2 |
| `docs/work/evidence/TASK-704/counts.md` (new) | T5 | Consumer proof counts against the motion-studio baseline (WHY: L-007, L-015) | Low | six counted runs, transcripts scanned |
| `README.md`, `CHANGELOG.md`, `.claude/CONTEXT.md` | COORD | `[Unreleased]` lines and the dispatch and lane sentences (WHY: D3, coordinator-owned) | Low | check-doc-caps; gate |
| `docs/work/` moves, sprint file and Log; `TECH-DEBT.md`, `docs/LEARNINGS.md` | COORD | Ticks, moves, two scope-changes, proof records; close files TD-326, L-332, L-333 and one L-045 sighting | Low | check-sprint-by-reference `--close` 12/0; gate |

## Retro

**Retrieval check**: two misses and one hit. Edit-safety (a) was loaded and still slipped: `git add -A docs/work` put T3's ticks in T2's commit, and the gate's layers-observed leg caught it (L-332). Edit-safety (c) slipped once: a `git add` with one stale path staged nothing, and the commit after it carried only the rename `record-line move` had already staged. `git status` caught it (L-045 sighting). L-293 held: no proof run was voided by a blocked Skill call. L-044 fired at revert: two empty worktree folders stayed locked by an open terminal.

**Cost**: 5 members (T1 and T5 size M, the rest S). The coordinator built T1 to T4 inline (D5); Codex reviewed the intake draft (2 rounds), the G2 design (2 rounds, 22,408 and 24,585 tokens) and each build diff (T1 19,098 + 11,350; T2/T3 16,158 + 8,153; T4 9,379 + 7,218). One Sonnet builder-check reader at G2, about 72k tokens. Proof spend: about 21 USD against the 15 USD cap. Headless runs about 5.0 by cost rows; the two attended P2 sessions about 8.6 and 7.6, estimated from tokens (L-333, TD-326). DoD: 30 of 30.

**Worked**
- The fold held on a consumer repo. Both P2 runs made 1 Agent call (the builder check, condition (c)) against the baseline lane's 10, and relayed no owner answer against its 43. The main session ran intake, promote and the README edits itself.
- Lane recognition held: no P1 or adoption run dispatched a lane as a subagent. Each proposed a separate session, or sent one full-brief message to a session that was already open.
- Codex caught real defects at every stage: a lone ready unit still met the dispatch test, attended transcripts have no init event, and condition (e) could hand a worker a decision. All were fixed before merge.

**Friction**
- The 15 USD cap was passed without anyone seeing it. The attended runs' spend could not be read live, and no cost row appeared even after they stopped (L-333, TD-326).
- Attribution needed two scope-changes. The frozen box first named an event interactive transcripts do not carry, then a line that runs with no Skill call do not print.
- The proof cut its worktrees from workdoo's main while the `sessions` stream held uncommitted work. The adoption runs' briefs pointed the receivers at that worktree, so they were stopped on delivery and the worktree was checked unchanged.

**Pattern candidate**
- L-332 (new, count 1): staging a whole folder sweeps a sibling task's writes into this task's commit.
- L-333 (new, count 1): an attended run's spend is not visible until after it, so a cap needs a live estimate from the transcript.

**Routed**
- Shipped: CHANGELOG `[Unreleased]` carries lines for TASK-700 to 703; TASK-704 is evidence only. No `type: bug` member.
- Tech debt: TD-326 (`session-cost.ts` cannot price an attended session that has no cost row).
- Follow-ups: none filed.
- Learnings: L-332 and L-333 filed; L-045 count +1.
- Owner action: delete the two empty `s186-p2-*` folders under workdoo's `.claude/worktrees/` once their terminals are closed.
- Release: feature sprint (shipped skills changed), so MINOR by hand. Nothing is pushed.
