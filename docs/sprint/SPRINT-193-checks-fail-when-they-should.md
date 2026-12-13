---
sprint: 193
slug: checks-fail-when-they-should
owner: Maintainer
last_updated: 2026-12-13
status: active
plan_commit: 77500005
update_trigger: sprint execute/close events
---

# SPRINT-193 — Checks Fail When They Should

> **Theme:** Four maintainer checks pass work they should fail: the precheck reads disk instead of the staged snapshot, the
> review-depth check trusts a review's own classes, a tick writes before its sprint resolves, and the QA wrapper ignores the
> run's exit. Codex's 2026-12-13 review found them and its probes reproduced all seven gaps. The sprint also fixes two
> hand-offs that let a step look done when it was not: the release push gate and promote's `retain` disposition.

## Scope

**In:** the four check fixes, each with retained must-FAIL fixtures and one real-artifact run · the release-patch push gate
hands off to a repo's runbook and reports "prepared" · promote never defers a count-2 learning under `retain`.
**Out (deferred):** Sprint B, TASK-730 to TASK-735 (entry and docs), promoted after this sprint closes · a version bump, tag or
push · EPIC-027's outside trials · a context-budget cap · the owner-question probe on non-Claude clients.

## Members

- docs/work/todo/TASK-725-precheck-judges-the-staged-snapshot.md
- docs/work/todo/TASK-726-review-depth-compares-review-to-its-consequence.md
- docs/work/todo/TASK-727-tick-refuses-an-ambiguous-sprint.md
- docs/work/todo/TASK-728-qa-verdict-binds-to-the-outer-run.md
- docs/work/todo/TASK-729-release-patch-hands-off-to-the-runbook.md
- docs/work/todo/TASK-736-retain-never-defers-a-count-2-learning.md

## Plan

### T1 — Judge the staged snapshot in the coordinator precheck `[size: M · risk: med · class: execution · HITL · J1]`
Layers: `scripts/lib/record-line.ts` · `scripts/lib/check-corpus-refs.ts` · `evals/run-record-line-fixtures.ts` · `evals/fixtures/record-line/`
Depends-on: none
Cites: TASK-725 · TASK-722 · L-261 · L-339
Precheck takes staged names but reads content from disk, so an unstaged correction hides a staged defect. The snapshot's form
is G2's; this task is also L-261's open re-check.

**Acceptance:** a staged defect stays a finding after an unstaged correction, and a clean staged write still passes.

### T2 — Compare a review with its task's latest consequence line `[size: M · risk: med · class: execution · HITL · J1]`
Layers: `scripts/lib/check-review-depth.sh` · `scripts/lib/record-line.ts` · `evals/run-review-depth-fixtures.sh` · `evals/fixtures/review-depth/` · `TECH-DEBT.md` · `skills/orchestrator/references/review-scoping.md` · `CHANGELOG.md`
Depends-on: none
Cites: TASK-726 · TD-320
A self-review is judged by the classes on its own line, so a downgrade passes; an unknown depth counts as superseding. A
cancelled member owes no review line.

**Acceptance:** a downgrading or unknown-type review fails with a named finding, while a reclassified task and a cancelled
member pass.

### T3 — Refuse a tick whose sprint stamp is ambiguous `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `scripts/lib/tick-box.ts` · `evals/run-record-line-fixtures.ts` · `evals/fixtures/record-line/`
Depends-on: none
Cites: TASK-727
The box is written before the sprint resolves; zero or two matches skip the checks and exit 0.

**Acceptance:** zero or two matching sprint files refuse with the task file byte-identical; one match ticks and checks.

### T4 — Bind the QA verdict to the outer run `[size: M · risk: med · class: execution · HITL · J1]`
Layers: `scripts/qa-verdict.ts` · `scripts/gate-remote.ts` · `scripts/qa-check.sh` · `evals/qa-verdict.test.ts` · `evals/gate-remote.test.ts` · `TECH-DEBT.md`
Depends-on: none
Cites: TASK-728 · TD-282 · TD-143
A nested green line plus a non-zero exit reads green locally; the rc-0 sibling (TD-282) reads green both locally and remotely.
The binding is G2's.

**Acceptance:** both cases fail locally and remotely with a named reason, and green, red, missing and truncated runs keep
their reports.

### T5 — Hand release-patch's push gate to the repo's runbook `[size: S · risk: med · class: execution · HITL · J1]`
Layers: `skills/release-patch/SKILL.md` · `CHANGELOG.md`
Depends-on: none
Cites: TASK-729 · `docs/deployment/deployment-guide.md`
dist sat at 2.29.1 while main advertised 2.30.1: the gate printed a generic push and named the runbook only as an aside.

**Acceptance:** with a runbook the gate points to its release steps and says "prepared, not published"; without one it is
unchanged.

### T6 — Keep `retain` from deferring a count-2 learning `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `skills/lean-doc-generator/SKILL.md` · `CHANGELOG.md`
Depends-on: none
Cites: TASK-736 · L-255 · `spec/STANDARD.md`
L-255 stayed unpromoted through eight promotes because the disposition list never tied `retain` to a promoted entry.

**Acceptance:** the promote review rejects `disposition: retain` on a `promoted: no` line and still accepts it on a promoted
entry and on a cap row.

## Owner-action checklist

- [ ] After close and the release prep: push `dist` first, then `main`, then tag if MINOR (the runbook's order).

## Decisions (pre-locked)

- **D1** — Shared files have one order. `scripts/lib/record-line.ts`: T1 commits before T2. `evals/run-record-line-fixtures.ts`
  and `evals/fixtures/record-line/`: T1 before T3. `TECH-DEBT.md`: T2 before T4. `CHANGELOG.md`: T5, T6, then T2 if it edits
  review-scoping.md. A later task stages its hunks with `git add -p` and reads `git diff --cached` before it commits (L-042).
- **D2** — T1 to T4 are Tier G, other: `scripts/` and `evals/` never ship (build-release-branch.ts SHIP_*), so the bar is a
  retained must-FAIL fixture per case plus one real-artifact run. T5 and T6 are Tier P in shipped skills, so they take the
  Codex review the owner requires for shipped-skill changes. Each task's review depth follows its consequence line (G2).
- **D3** — Reproduce before fixing. Each of T1 to T4 first shows its Codex probe case failing on the unchanged code, and the
  tick records that run (L-255, promoted at this promote).
- **D4** — T1 changes the precheck TASK-724 measures, inside its ten-close window: T1's done entry says so, so TASK-724's count
  can annotate it. TASK-724's file is not edited here.

## Assumptions

- **A1** — The seven gaps still reproduce at `plan_commit`. Commits since 54afb06d touch docs, ledgers and task files only.
  *Confirm: each task's first step, its probe case on the unchanged code.*
- **A2** — `scripts/` and `evals/` stay out of `dist`. *Confirm: build-release-branch.ts SHIP_FILES and SHIP_PREFIXES.*

## Execution Log

> **Lives in its own file** — [`logs/SPRINT-193-checks-fail-when-they-should.md`](logs/SPRINT-193-checks-fail-when-they-should.md).

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|

## Retro
