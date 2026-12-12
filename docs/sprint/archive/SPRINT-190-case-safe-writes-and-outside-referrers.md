---
sprint: 190
slug: case-safe-writes-and-outside-referrers
owner: Maintainer
last_updated: 2026-12-12
status: closed
plan_commit: f186ebde
gates_signed: G1,G2 @ f1ae0898
close_commit: d529d68d
update_trigger: sprint execute/close events
---

# SPRINT-190 — Case-Safe Writes and Outside Referrers

> **Theme:** the two keepers from the icm-architect scan. `/lean-doc-generator` breaks its own "never overwrites"
> contract when an adopter's file differs from its target only in case (a measured loss on Windows). And migrate
> never asks who outside the repo points at a path it is about to move. Both are procedure fixes in a shipped
> skill, proved on scratch repos through a pinned clone.

## Scope

**In:** TASK-715 and TASK-716: a case-only variant counts as the existing file on every host, in every `/lean-doc-generator` write, and each hit is listed · migrate asks which consumers outside the repo point at a path before a plan item stops it resolving, and holds a named item by default.
**Out (deferred):** a case check in any other skill · a link checker, quote checker or per-step token budget (the research's parked rows P1 to P5) · migrate's plain move without git beyond what T1's G2 finds · any new check, ledger or guard

## Members

- docs/work/todo/TASK-715-stop-doc-writes-over-case-only-name-variants.md
- docs/work/todo/TASK-716-ask-migrate-owner-for-outside-referrers-before-a-move.md

## Plan

### T1 — Stop /lean-doc-generator writing over or beside a file whose name differs only in case `[size: M · risk: med · class: execution · HITL · J2]`
Layers: `skills/lean-doc-generator/SKILL.md` · `skills/lean-doc-generator/references/init.md` · `skills/lean-doc-generator/references/migration-map.md` · `CHANGELOG.md` · `docs/work/evidence/TASK-715/`
Depends-on: none
Cites: TASK-715 · `docs/research/icm-architect-adaptation.md` · `context.md`
init promises it never overwrites a pre-existing file, and on a case-insensitive host that promise breaks for a case-only variant. The baseline run on the unfixed pin comes first; if the loss does not reproduce through the skill, the task is re-scoped at G2 before any edit. The skill's entry file sits at 138 lines, so G2 places the rule.

**Acceptance:** a seeded scratch repo run through init and migrate keeps every case-variant adopter file intact and lists each hit, while a truly absent target is still created.

### T2 — Make migrate ask which consumers outside the repo point at a path before a plan item stops it resolving `[size: S · risk: low · class: execution · HITL · J2]`
Layers: `skills/lean-doc-generator/references/migration-map.md` · `CHANGELOG.md` · `docs/work/evidence/TASK-716/`
Depends-on: none
Cites: TASK-716 · `docs/research/icm-architect-adaptation.md`
An in-repo grep cannot see another repo, CI configured elsewhere or a scheduled job. The owner's answer has to gate the move, not just be recorded.

**Acceptance:** in an attended migrate run, a named outside consumer holds its item, and an approved move carries an owner-action line naming that consumer.

## Owner-action checklist

- [x] Run the attended init and migrate legs of T1 and the attended migrate run of T2 on scratch repo copies (an approve and popups only a person can answer). ✓ three T1 baselines and two T2 runs, all attended by the owner; T1's fixed-version legs were never needed after the cancel.

## Decisions (pre-locked)

- **D1** — `skills/lean-doc-generator/references/migration-map.md` and `CHANGELOG.md` are shared: T1 owns them first and T2 second, never in parallel. There is no Depends-on between them, because the order comes from a shared file, not from one needing the other's result.
- **D2** — G2 review-round cap is 2 (the default).
- **D3** — Both are adopter-facing skill changes: Codex reviews each diff before its close (standing owner rule), and each proof runs through a pinned clone (L-284) on a scratch repo, never on a real project.
- **D4** — Release after close: T2 adds behaviour, so the sprint ships as a MINOR, by hand.

## Assumptions

- **A1** — The baseline leg measures whether the Write tool replaces a case-variant file; the shell measurement in the research may not carry over. *Confirm: T1's baseline box.*
- **A2** — The rule fits in a reference or replaces a line, so `SKILL.md` stays inside its ~140-line cap. *Confirm: T1's G2.*

## Execution Log

> **Lives in its own file** — [`logs/SPRINT-190-case-safe-writes-and-outside-referrers.md`](logs/SPRINT-190-case-safe-writes-and-outside-referrers.md),
> created at promote, its first entry the `promote` / `plan locked` record. Append there, never here.

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|
| `skills/lean-doc-generator/references/migration-map.md` | T2 | Plan step 2 asks once about outside consumers; hold by default; never "none" from the grep; an unnamed item counts as none | Med | four runs (two attended) · Codex R1 → R2 CLEAR → re-review CLEAR |
| `CHANGELOG.md` | T2 | `[Unreleased]` Added line | Low | read-through |
| `docs/work/evidence/TASK-716/` | T2 | proof of the four runs | Low | — |
| `docs/work/evidence/TASK-715/` | T1 | the three baselines behind the cancel | Low | — |

## Retro

**Retrieval check** — yes. L-261 (promoted; its placement was retained at this sprint's promote) was missed again the
same day: the T1 cancel entry backticked a file name init had quoted, and system verify failed on it (9th sighting).

**Cost** — one session, inline. Intake check: Fable reviewer ~126k tokens and Codex, two rounds; builder check, Sonnet
~95k tokens. Codex: T2 three rounds, plus the pre-close sprint review. Paid headless runs: 1.85 USD (1.01 and 0.84). Five
attended owner runs (three T1 baselines, two T2), not metered. Off-host gate: two runs (one red, one green). Delivered:
1 of 2 members shipped and 1 cancelled with evidence; 4 of 10 boxes (the other 6 belong to the cancelled task).

**Worked**
- Box 1's baseline-first clause stopped a fix for a defect that does not reproduce. Three short attended runs on the
  unfixed skill replaced a rule nobody needed.
- The attended proof runs caught two defects in T2's wording that reading alone missed: a "none" recommendation drawn
  from the in-repo grep (seen in the headless run, flagged by Codex) and an extra popup for the unnamed item.
- The builder check showed, before any build, that the frozen seed could not reach the headline symptom.

**Friction**
- The research measured the hazard with a plain shell write and filed it as a keeper; the skill never writes that
  way → L-336.
- In proof runs the owner sometimes took the recommended option instead of the scripted one (migrate instead of
  continue; hold instead of move), which cost two extra runs.
- System verify went red on the coordinator's own Log wording (L-261), and on a G2 consequence line left with no
  review line after the cancel → TD-329.

**Pattern candidate**
- L-336 (new, count 1): measure a hazard through the skill before filing it as a keeper.
- L-261 reaches count 9; its placement was retained at count 8 on the morning of this sprint.

**Filed** — Shipped: TASK-716, under CHANGELOG `[Unreleased]` › Added; TASK-715 cancelled, no entry. Tech debt: TD-329.
Follow-ups: none. Learnings: L-336; L-261 sighting (count 9). The research note's K1/K2 update follows the close,
outside the sprint's range.
