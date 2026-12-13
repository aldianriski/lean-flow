---
sprint: 194
slug: entry-and-docs-match-behaviour
owner: Maintainer
last_updated: 2026-12-13
status: active
plan_commit: b70df94a
gates_signed: G1,G2 @ 278b054f
update_trigger: sprint execute/close events
---

# SPRINT-194 — Entry and Docs Match Behaviour

> **Theme:** Codex's 2026-12-13 review found six places where an entry point or a doc says one thing and the loop does
> another: the maintainer setup denies the Bun install the gate needs, quick mode builds untracked where intake says it
> never does, prime sends groomed blocked work to /triage, co-promotion ignores evidence conditions, migrate reads an
> unanswered path as clear, and the debt ledger writes a severity its own vocabulary lacks. Sprint A fixed the checks;
> this sprint fixes what a reader is told.

## Scope

**In:** maintainer setup lists Bun and the install step · one narrow untracked quick one-off on a repo with no store
(TD-328) · prime's no-ready-work rung · the co-promotion rule names `blocked-by:` conditions · migrate holds a path with a
critical outside reader · open debt rows read `minor`, and close files only the declared vocabulary.
**Out (deferred):** EPIC-027's outside trials · TASK-723 and TASK-724 (blocked on measurements) · a context-budget cap ·
any change to consumer install steps (README · INSTALL) beyond TASK-731's Quickstart line.

## Members

- docs/work/todo/TASK-730-maintainer-setup-lists-bun.md
- docs/work/todo/TASK-731-quick-one-off-on-a-repo-with-no-store.md
- docs/work/todo/TASK-732-prime-reports-no-ready-work.md
- docs/work/todo/TASK-733-when-a-blocked-task-joins-its-blocker.md
- docs/work/todo/TASK-734-keep-a-moved-path-until-readers-are-clear.md
- docs/work/todo/TASK-735-debt-severity-uses-the-declared-vocabulary.md

## Plan

### T1 — List what a maintainer needs to run the gate `[size: S · risk: low · class: execution · AFK · J1]`
Layers: `docs/development/setup.md` · `SECURITY.md`
Depends-on: none
Cites: TASK-730 · `package.json`
The setup doc says there is no Node, no package manager and no install step, while the gate needs Bun and its installed
type checker. Maintainer-only; consumer install text stays as it is.

**Acceptance:** a clean clone that follows only the setup doc reaches a green bare gate.

### T2 — Allow one untracked quick one-off on a repo with no task store `[size: S · risk: med · class: execution · HITL · J1]`
Layers: `skills/orchestrator/SKILL.md` · `skills/orchestrator/references/mode-choice.md` · `README.md` · `CHANGELOG.md` · `TECH-DEBT.md` · `GUIDE.md`
Depends-on: none
Cites: TASK-731 · TD-328 · `TODO.md`
The SPRINT-189 timed run built untracked while intake routing says it never does; the owner ruled to allow it narrowly.
The orchestrator SKILL.md is at its cap, so the rule's detail lives in mode-choice.md.

**Acceptance:** on a repo with neither `docs/work/` nor `TODO.md`, a low-risk single task the owner picks runs as an
untracked one-off with G1 in its commit message; any other repo or request is never offered it.

### T3 — Make prime say "no ready work" for groomed, blocked backlogs `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `skills/prime/SKILL.md` · `CHANGELOG.md` · `skills/flow/SKILL.md` · `skills/orchestrator/references/night-run.md`
Depends-on: none
Cites: TASK-732
Prime answered /triage right after a triage pass because "nothing ready" did not separate ungroomed from blocked work.

**Acceptance:** an all-blocked backlog reports what each item waits on and names the epic's next slice or
`/task-decomposer`; the other Next lines are unchanged.

### T4 — State when a blocked task may join its blocker `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `skills/lean-doc-generator/references/sprint-by-reference.md` · `CHANGELOG.md` · `skills/lean-doc-generator/SKILL.md` · `skills/triage/SKILL.md`
Depends-on: none
Cites: TASK-733
The co-promotion rule speaks only of task dependencies; TASK-723 and TASK-724 wait on evidence conditions instead.

**Acceptance:** a task with an open `blocked-by:` condition never co-promotes, and TASK-723 and TASK-724 stay out.

### T5 — Keep a migrated path in place until its outside readers are clear `[size: S · risk: med · class: execution · HITL · J1]`
Layers: `skills/lean-doc-generator/references/migration-map.md` · `CHANGELOG.md`
Depends-on: none
Cites: TASK-734 · TASK-716
Migrate reads a path the owner's answer leaves out as having no outside reader; TASK-716's trial moved a doc a deploy
job still read.

**Acceptance:** a path with a critical outside reader stays put until the owner confirms the transition, and an owner
who confirms every path clear still answers one question.

### T6 — Write debt severity in the declared vocabulary `[size: S · risk: low · class: mechanical-ingest · AFK · J1]`
Layers: `TECH-DEBT.md` · `skills/lean-doc-generator/SKILL.md` · `CHANGELOG.md`
Depends-on: none
Cites: TASK-735
The ledger declares trivial, minor, medium and high, yet most open rows say `low`, and close keeps filing it (SPRINT-193
filed TD-332 and TD-333 that way). Owner ruling: `low` means `minor`.

**Acceptance:** no open row sits outside the vocabulary, the open total is unchanged, and close's filing line names the
vocabulary.

## Owner-action checklist

- [ ] After close and the release prep: publish per `docs/deployment/deployment-guide.md` § Release steps (dist first).

## Decisions (pre-locked)

- **D1** — Shared files have one order. `CHANGELOG.md`: T2, T3, T4, T5, then T6. `TECH-DEBT.md`: T2 (closes TD-328)
  before T6 (rewrites every open `low` row), so TD-328 is already resolved and keeps its text. A later task stages its
  hunks with `git add -p` and reads `git diff --cached` before it commits (L-042).
- **D2** — All six are Tier P. T2 to T6 change shipped skills, so each takes the Codex review the owner requires for
  shipped-skill changes; T1 is maintainer-only and takes a read-through. Each task's review depth follows its
  consequence line (G2).
- **D3** — Shipped-skill behaviour is exercised on scratch repos, as each member's Done-when names. The installed plugin
  serves the 2.30.2 text, so an exercise applies the edited text by reading it, and its tick says so.

## Assumptions

- **A1** — `skills/orchestrator/SKILL.md` is at 140 lines and `skills/lean-doc-generator/SKILL.md` at 139, so T2 and T6
  add no net line there. *Confirm: `wc -l` at each task's G2.*
- **A2** — 122 open debt rows at promote, 79 of them `severity: low` (77 at intake plus TD-332 and TD-333). *Confirm: T6's
  own census at execution, which is its baseline.*

## Execution Log

> **Lives in its own file** — [`logs/SPRINT-194-entry-and-docs-match-behaviour.md`](logs/SPRINT-194-entry-and-docs-match-behaviour.md).

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|

## Retro
