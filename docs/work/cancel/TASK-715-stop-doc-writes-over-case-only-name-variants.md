---
id: TASK-715
title: "Stop /lean-doc-generator writing over or beside a file whose name differs only in case"
type: bug
priority: P2
size: M
risk: med
autonomy: HITL
class: execution
tier: P
authority: J2
origin: decomposer
sprint: SPRINT-190
state: ready
depends-on: []
---

# TASK-715 — Stop /lean-doc-generator writing over or beside a file whose name differs only in case

## Why
init's standing rule says it "never deletes, moves or overwrites a file that existed before it ran" (`init.md`; `SKILL.md` Modes row: "never overwrites"). On a case-insensitive host that contract breaks for a case-only variant, and on a case-sensitive host a second file is created beside it (research K1).

## Symptom
An adopter's `.claude/context.md` is replaced by lean-flow's `.claude/CONTEXT.md` content, with no error and no report line.

## Repro
Windows 11, scratch git repo holding `.claude/context.md` (adopter text). Write `.claude/CONTEXT.md` → exit 0, `ls .claude` shows only `context.md`, now holding the new text; `git status` shows ` M .claude/context.md`. Glob and `git ls-files` report `.claude/CONTEXT.md` absent; `test -e` reports it present.

## Expected
A case-only variant counts as the existing file on every host. Each mode then applies its own existing-file rule, and the hit is listed.

## Actual
Absence is decided by an exact-case lookup. The variant is replaced (case-insensitive host) or a twin is created beside it (case-sensitive host). The Preserve inventory does not cover instruction files, so nothing reports either.

## Evidence
docs/research/icm-architect-adaptation.md (Findings, K1 row) · measured 2026-12-12 on the owner's Windows host.

## Done when
- [ ] Baseline first: the seeded init run below, on the unfixed pin, is recorded. If it does not lose or twin the file, the task is re-scoped at G2 before any skill edit.
- [ ] One shared rule covers every mode that creates or relocates a file in an adopter repo, on every host. A target with a case-only variant present counts as existing, and that mode's own existing-file rule applies. init skips the file and lists it under "skipped (pre-existing)". The profile pass adds only missing sections. A relocation is held and listed. The approval popup, plan or report names each hit, so the owner can rule on a case-only rename.
- [ ] Shown in attended owner runs through a pinned clone (L-284) on this Windows host. The scratch repo is seeded with substantive adopter text in `scratch:.claude/context.md`, a root `scratch:CONTEXT.md` (a relocation collision with it) and `scratch:docs/Product/requirements.md`. init runs the 1d "continue" branch; migrate runs through Apply. Each run lists its reachable hits, and in the same run a truly absent target is still created (control).
- [ ] A headless pinned-clone run of migrate lists the hits in the plan it parks, and writes nothing.
- [ ] Negative: after all runs, `scratch:.claude/context.md` is byte-identical (init leg) and every pre-existing line of the substantive text is present in order (profile-pass leg). No case-only twin of any seeded file exists, and no run reports success having replaced a file.
- [ ] CHANGELOG `[Unreleased]` names the fix.

## Touches
`skills/lean-doc-generator/SKILL.md` · `skills/lean-doc-generator/references/init.md` · `skills/lean-doc-generator/references/migration-map.md` · `CHANGELOG.md` (plus `references/sprint-by-reference.md` only if G2 places the rule per mode)

## Assumes
- prd, epic, ADR, promote/close, `<type> <subject>` and the no-argument mode are covered by the same shared rule text. They are not run here: the init and migrate legs prove the rule, and the rest get a read-through.
- The mechanism is G2's call, within the skill's tools. `allowed-tools` grants only `Bash(git *)`, and headless init is denied shell listing, so `test -e` is not available.
- `git mv` refusing a case-folded destination was measured in a git repo only; migrate's plain move without git is unmeasured. G2 checks that path.
- The Write tool's own behaviour on a case-variant path is what the baseline box measures.
- Tier P with the shipped-skill review: a Codex review of the diff before close (standing owner rule for adopter-facing skill changes).

## Tracker
docs/research/icm-architect-adaptation.md K1 · owner popups 2026-12-12 · intake draft check R1 (decision tier + Codex)

## Cancelled 2026-12-12

The baseline (box 1) found no loss and no twin on the unfixed skill across three attended runs; see evidence/TASK-715/baselines.md and the SPRINT-190 Log scope-change. No skill edit was made.
