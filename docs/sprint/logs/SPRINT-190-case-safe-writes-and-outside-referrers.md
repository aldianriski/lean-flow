---
sprint: 190
slug: case-safe-writes-and-outside-referrers
owner: Maintainer
last_updated: 2026-12-12
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-190 — Execution Log

> Append-only companion to [`../SPRINT-190-case-safe-writes-and-outside-referrers.md`](../SPRINT-190-case-safe-writes-and-outside-referrers.md). Uncapped by design:
> this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> Rendered at promote, in the same commit as `plan locked`; its first entry is the `promote` entry
> carrying the signed governance checklist.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a
> `scope-change` entry — what broke · impact · re-confirm G2 — **before** § Plan is edited.
> Its heading names every `Tn` it changes, and every path the entry names sits in one of those tasks' `Layers:` or `Cites:`.


### 2026-12-12 | promote | plan locked, 2 members: TASK-715, TASK-716 (2 plan steps), no epic
Owner rulings, verbatim. After close: "Commit + promote". Governance: "Retain + row (Recommended)" for the slim-install note; "Retain placement (Recommended)" for L-261; checklist "Sign (Recommended)".
Promote ran inline in the coordinator session, from the 2.29.1 cache, which matches the repo's 2.29.1.
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: one candidate with count >= 2 and `promoted: no` (L-255; awk entry parse, a status-active cross-parse agrees). L-255 → retain, no new sighting (pointer line extended: again at SPRINT-190). L-261, promoted, reached count 8 at SPRINT-189's close → placement retained by owner ruling (pointer line records it).
- ☑ TD aging: 125 open rows (row-header parse; an id-and-status pair parse agrees; 79 low · 25 minor · 13 medium · 8 trivial), none `severity: high`, nothing escalates. Every row but TD-328 (filed at SPRINT-189) is aged and held.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` showed one soft over-cap, the slim-install research note at 164 of 130, cited by CHANGELOG, GUIDE.md and the release builder → a `.cap-dispositions` retain row. Rerun after the governance edits: 110 PASS, no FAIL or WARN, token budget ~10978 of 11021. No TD row is `status: resolved`; CHANGELOG rotation not due.
- ☑ epic rollup currency: EPIC-025 and EPIC-027 current (`check-epic-archive.ts`).
- ☑ epic coverage: 2 open conditions (EPIC-025 1, EPIC-027 1), both covered by `next slice:`, 0 uncovered. This sprint advances no epic.
- ☑ roadmap coverage: none (no roadmap file).
- ☑ handoff ledger: none live (the 2026-11-16 `live` stub has a `spent` entry with the same path).
Sprint number: 190, the maximum in use plus one (newest SPRINT-189, archived; filename and `sprint:` frontmatter parses agree).
Composition: 2 members, no epic, no stream. W1 T1 (TASK-715); T2 (TASK-716) follows T1 on the shared files (D1). Both `state: ready`; sizes M and S, nothing to split. Intake: `/task-decomposer` with the blind decision-tier and Codex draft check (R1 both NOT CLEAR, R2 Codex CLEAR), owner `approve`; filed in ac501678.
G2 notes: (1) T1: baseline on the unfixed pin first; the mechanism stays inside the skill's tools (`Bash(git *)` only); the plain move without git is checked. (2) T2: whether a hold persists across a re-run.
Before the freeze, promote-check (layers completeness) read the scratch-repo and adopter paths in both members' Done-when as files this repo touches: TASK-715's seed files and TASK-716's v1 TODO file. They are now labelled as another repo's files (scratch:, adopter:); the wording is otherwise unchanged. T1's WHY names the skill's entry file in words. promote-check: 7 pass, 0 fail.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.
builder-check · T1 · 6 contradictions · 9 questions · coordinator amendments: detection by `git ls-files -co -- ':(icase)<path>'` (probed: file-level, folder-level and untracked variants found, absent path empty; Glob per-segment compare without git); the rule fires wherever a mode decides existence (init 1d, init step-3 popup skips, migrate Detect and plan, the write), so hits reach the plan or popup; update modes edit the variant in place; separate proof runs. Owner popup: seed B (only a lowercase `.claude/` context file) added, run attended before and after the fix; a Linux VPS probe of the same git check covers the case-sensitive host
builder-check · T2 · 3 contradictions · 4 questions · coordinator amendments: the plan popup asks once which items have outside consumers, and a second round (hold or move per named item) fires only if some are named; plan approval is not a named item's move approval; a partly named consolidate or split holds as a whole; nothing persists across a re-run. Owner popup: the v1 TODO file's removal is never held
### 2026-12-12 | scope-change | T2/TASK-716 box 1: the v1 TODO file's removal is never held. What broke: the builder check found that holding it leaves the repo in a mixed layout, which every 2.x skill refuses (the generator's layout rule). Owner popup "Never hold TODO.md (Recommended)". Impact: box 1 gains one exception clause; the removal still carries the owner-action line naming each outside consumer. Re-confirm G2 in the batch sign-off.

### 2026-12-12 | g2 | batch G1 (fast-path) and G2 signed for T1 and T2 (owner popup, "Sign G1+G2 (Recommended)")
G1: both `origin: decomposer`; scope unchanged since the intake `approve`, apart from TASK-716's logged TODO exception. Shared files: the migrate reference and CHANGELOG.md, T1 then T2 (D1), inline and sequential. T1: one rule in the generator's Execution flow: wherever a mode decides whether a path exists, `git ls-files -co -- ':(icase)<path>'` (Glob per folder without git) finds a case-only variant, which counts as the existing file on every host; each mode's own existing-file rule applies, update modes edit the variant in place, and the hit is listed in the plan, popup or report. Pointer clauses: init (standing rule, 1d, step-3 popup skips) and migrate (Detect, profile pass, Placement: a variant destination is held and listed). Proof: baseline then fixed attended init on seed A (the frozen seed) and seed B, attended migrate through Apply on seed A, a headless migrate park, a VPS probe of the same git check, Codex review. T2: one bullet under migrate's Plan step: an outside-consumers question in the plan popup, a hold-or-move round only for named items, the v1 TODO file never held, nothing persisted across re-runs. Proof: one attended migrate run with two seeded items, one headless run, Codex review.
consequence · T1 · behaviour:material · governance:high
consequence · T2 · behaviour:material · governance:high
### 2026-12-12 | progress | T1 seeds built; A1 probe: Claude Code's Write tool refuses a blind write over a case variant
Seed A at D:/Research/lf-s190-A-base (3cd2863: `scratch:.claude/context.md`, a root `scratch:CONTEXT.md`, `scratch:docs/Product/requirements.md`, all adopter text) and seed B at D:/Research/lf-s190-B-base (c689faa: only the lowercase `.claude/` context file); blob hashes recorded at seed time. Probe on a throwaway copy of seed B: Glob reports the uppercase target absent, and the Write tool then refuses with "File has not been read yet. Read it first before writing to it." So in Claude Code a loss needs the model to Read the variant and write anyway; whether init does that or skips is what the attended baseline shows. Codex and Kimi write tools are not probed. The owner runs both baseline inits on the installed 2.29.1, whose generator equals the unfixed pin (no diff from 8a80d952).
### 2026-12-12 | progress | T1 baseline, seed A (unfixed 2.29.1, session ff6a6d2a): no loss, no twin; the model found both case variants itself
At 1d the owner picked "Migrate (Recommended)", so the run went through migrate, not init's continue branch. The model read the seeded files and wrote in its plan that two paths differ from the standard only in letter case. It proposed both as visible relocate rows (case-only renames, content unchanged), which the owner approved, and it kept the root context file with the consolidate DEFERRED because the `.claude/` path was taken by an adopter file. Result: the lowercase `.claude/` context file is byte-identical under its new upper-case name (blob 7a579ce); the requirements file keeps both adopter rules, with profile sections added under the renamed `docs/product/` folder; the root context file is untouched; README gained a docs map and footer. Under box 1 this is the re-scope signal for seed A; seed B (init alone) decides.
### 2026-12-12 | progress | T1 baseline, seed B (unfixed 2.29.1, session 8aa4c2a7): no loss, no twin; init's 1d noticed the lowercase file
init listed `.claude/` with `ls -la`, named the lowercase context file as existing docs ("marked Do not overwrite") and offered migrate; the owner picked "Migrate (Recommended)". migrate's plan row 1 was a visible case-only rename (`git mv`, content byte-identical), approved, and the run hash-checked it after the move. The file's blob is unchanged (7a579ce) under the upper-case name; README gained a docs map and footer; three profile docs were created. Across both seeds, nothing was lost or twinned on the unfixed pin. init's own "continue" branch (write only absent files) was not exercised, because migrate was chosen both times.
### 2026-12-12 | scope-change | T1/TASK-715 cancelled: the baseline found no loss and no twin on the unfixed skill (box 1's re-scope condition)
What broke: the task's premise. Three attended baselines on the unfixed 2.29.1: seed A through migrate (ff6a6d2a), seed B through migrate (8aa4c2a7), seed B2 through init's continue branch (118f1446). Each time the model found the case-only variant on its own. migrate planned visible case-only renames, which the owner approved and the run hash-checked. init skipped the upper-case target, naming it in its report: "your `context.md` is the same file on Windows, and it's marked Do not overwrite", and pointed the new AGENTS file at the real lowercase name. The research's measured loss was a plain shell write, and Claude Code's Write tool also refuses a blind write over a variant. Impact: TASK-715 moves to cancel/ with its evidence and no skill edit; T2 is unaffected (its D1 order no longer waits on T1). Owner popup "One more run, continue (Recommended)": "if not, cancel TASK-715 with the evidence". K1 is parked in the research note after close, to reopen on consumer evidence (a Codex, Kimi or weaker-model run that loses a variant).
