---
sprint: 189
slug: short-path-and-slim-install
epic: EPIC-027
owner: Maintainer
last_updated: 2026-12-02
status: active
plan_commit: 7ef3dd62
gates_signed: G1,G2 @ 6031c8f6
update_trigger: sprint execute/close events
---

# SPRINT-189 — Short Path and Slim Install

> **Theme:** EPIC-027's second and third conditions. A stranger needs one documented short path from install to a first
> verified change, timed, and a GitHub install that ships only what the plugin needs. The two lines are disjoint and run
> in parallel; the outside trials wait until both land.

## Scope

**In:** TASK-710 to TASK-714: the README Quickstart as one short path · the owner's timed run on v2.29.0 with its fixes · a research spike on how a GitHub install ships only the plugin · the owner-picked slim install in one PATCH release · the post-push measurement that closes both conditions.
**Out (deferred):** EPIC-027's outside trials · any new skill, check, ledger or feature MINOR (EPIC-027 D1) · Codex and Kimi parity beyond their install text

## Members

- docs/work/todo/TASK-710-rewrite-quickstart-as-the-short-path.md
- docs/work/todo/TASK-711-timed-short-path-run-on-a-code-only-repo.md
- docs/work/todo/TASK-712-spike-how-a-github-install-ships-only-the-plugin.md
- docs/work/todo/TASK-713-ship-the-slim-install-in-one-patch-release.md
- docs/work/todo/TASK-714-measure-the-github-install-and-close-the-timed-run.md

## Plan

### T1 — Rewrite the README Quickstart as the short path `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `README.md` · `GUIDE.md` · `skills/task-decomposer/SKILL.md` · `skills/orchestrator/references/mode-choice.md` · `docs/work/evidence/TASK-710/`
Depends-on: none
Cites: TASK-710 · `docs/work/evidence/TASK-708/fresh-reader.md` · `scripts/lib/check-count-claims.sh`
The Quickstart offers two ways and a fresh reader found four terms undefined on the first screen. Census every reader of README.md and GUIDE.md across `scripts/` and `evals/` before ticking, `scripts/lib/check-count-claims.sh` included (L-251, TD-327).

**Acceptance:** a reader of the README's first 60 lines can name the first command and each glossary term.

### T2 — Time the short path on a fresh code-only repo and fix what blocks it `[size: M · risk: med · class: execution · HITL · J2]`
Layers: `docs/work/evidence/TASK-711/` · `TECH-DEBT.md`
Depends-on: T1
Cites: TASK-711
The owner runs the clock on published v2.29.0. The files a blocking defect names are unknown until the run; each joins Layers by a logged correction naming the exact path, never a glob.

**Acceptance:** a recorded, timed run from install to one verified change, with each blocking friction fixed or filed.

### T3 — Research how a GitHub install can ship only what the plugin needs `[size: M · risk: low · class: decision · HITL · J1]`
Layers: `docs/research/`
Depends-on: none
Cites: TASK-712 · `docs/epic/EPIC-027-first-hour-for-an-outside-developer.md`
Today's install is 3,024 files and 57 MB while `skills/` is about 0.7 MB. The spike measures each viable mechanism in an isolated config dir; the real `~/.claude` stays untouched.

**Acceptance:** a research note with measured mechanisms and one recommendation, and the owner's pick at G2.

### T4 — Ship the owner-picked slim install mechanism in one PATCH release `[size: M · risk: high · class: execution · HITL · J2]`
Layers: `.claude-plugin/` · `.codex-plugin/` · `.kimi-plugin/` · `package.json` · `bun.lock` · `INSTALL.md` · `README.md` · `GUIDE.md` · `CHANGELOG.md` · `scripts/build-release-branch.ts` · `evals/build-release-branch.test.ts` · `docs/deployment/deployment-guide.md` · `docs/deployment/rollback-guide.md` · `docs/architecture/overview.md` · `docs/research/slim-plugin-install.md` · `evals/run-emitter-column-fixtures.ts` · `docs/work/evidence/TASK-713/`
Depends-on: T2, T3
Cites: TASK-713 · `docs/research/slim-plugin-install.md`
The other mechanism files (a release branch, a moved plugin tree) join or leave Layers by a logged correction once the owner has picked. The picked mechanism's effect on existing installs is public and irreversible, so the owner names it in writing.

**Acceptance:** an isolated local install of the changed tree measures at most 150 files and 2 MB, and the named smoke operations pass from it.

### T5 — After the push, measure the slim GitHub install and close the timed run `[size: S · risk: low · class: execution · HITL · J2]`
Layers: `docs/work/evidence/TASK-714/`
Depends-on: T4
Cites: TASK-714
Both conditions are proved on a real GitHub install, which exists only after the owner pushes.

**Acceptance:** a measured GitHub install is within the cap, its smoke operations pass, and the timed re-run is recorded if C2 is still open.

## Owner-action checklist

- [ ] Name the slim-install mechanism in writing at TASK-712's G2.
- [ ] Run the timed short path on v2.29.0 (T2), and again on the released fix if C2 stays open (T5).
- [ ] Push TASK-713's change; the push is owner-reserved and unblocks T5.
- [ ] Approve any public GitHub write at G2.

## Decisions (pre-locked)

- **D1** — Waves: W1 T1, T3 (disjoint files) · W2 T2 (after T1) · W3 T4 (after T2, T3 and the owner's pick) · W4 T5 (after T4 and the owner's push). Every `depends-on` blocker joins, so no state change; T4 and T5 stay `state: blocked` on the owner's pick and push.
- **D2** — `README.md` and `GUIDE.md` are shared by T1 and T4: T1 owns them first, T4 second, never in parallel.
- **D3** — T4 bumps a PATCH through `/release-patch` (it stops before push), already approved with the intake draft; EPIC-027 D1 allows packaging and defect fixes. `CHANGELOG.md` [Unreleased] is otherwise coordinator-written at close.
- **D4** — G2 review-round cap is 2 (the default).
- **D5** — T4 re-tiers to consequential G at G2 if it edits `conformance.sh` or an adopter-run script.
- **D6** — Two gate passes. Batch G1 and G2 for T1 to T3 are signed at sprint start; G2 for T4 and T5 is signed after the owner's mechanism pick. `gates_signed` is recorded only once all five are signed; its absence means NOT signed.

## Assumptions

- **A1** — `.claude/CONTEXT.md` sits at 150 of its 150-line cap and is in no Layers; if T4 changes how conformance is described, that is a G2 ruling with a matching cut. *Confirm: T4's G2.*
- **A2** — On a repo with no `docs/` at all, intake works inside 30 minutes. *Confirm: T2's timed run.*

## Execution Log

> **Lives in its own file** — [`logs/SPRINT-189-short-path-and-slim-install.md`](logs/SPRINT-189-short-path-and-slim-install.md),
> created at promote, its first entry the `promote` / `plan locked` record. Append there, never here.

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|
| — | — | filled during execution | — | — |

## Retro

Written at close.
