---
owner: Maintainer
last_updated: 2026-12-12
update_trigger: The icm-architect repository changes, or a parked row's reopen fact appears
status: current
id: icm-architect-adaptation
tags: [process, docs]
domain: skills
related: [structarmed-adaptation]
---

# Research — what does icm-architect add over lean-flow's existing surface?

> **Question.** Which techniques in [RinDig/icm-architect](https://github.com/RinDig/icm-architect)
> (MIT, commit `8bc2f56`, 2026-10-23) are missing from lean-flow, and worth adopting (L-017: judge the delta, not standalone merit)?
> **Verdict.** K2 shipped in SPRINT-190 (TASK-716): migrate asks the owner which consumers outside the tree point at a
> path before it moves one. K1, a case-folded destination check, is **parked**: three baselines on the unfixed skill
> found no loss or twin (§ Outcome). Park 6 with a named reopen fact; reject the rest.

## Why this matters
icm-architect is one Agent Skills skill (`SKILL.md` 122 lines, 4 references, 14 templates, 4 stdlib Python
scripts) that turns a process or an existing folder into an "ICM workspace": folders as agent architecture.
It overlaps lean-flow's doc standard and `migrate` heavily. Copying it wholesale repeats dev-flow's mistake (ADR-001). Ignoring it would miss two Restructure-mode safety steps that lean-flow lacks.

## Options considered
- **A — Adopt the delta only** (the procedure lines lean-flow lacks). *Trade-off:* small, unfrozen skill work; no new machinery.
- **B — Adopt a form** (System map or Knowledge bundle as a new skill). *Trade-off:* new surface with no consumer asking; a stored System map conflicts with CONTEXT § Orientation.
- **C — Adopt nothing.** *Trade-off:* leaves a measured silent-overwrite path open on case-insensitive hosts.

## Findings — technique → lean-flow match
| icm-architect technique | lean-flow today | Verdict |
|---|---|---|
| Restructure step 6: check the destination **case-folded** before any copy or rename | Nothing in `/lean-doc-generator`. **Measured on Windows with a shell write (2026-12-12), not through the skill:** `git mv CONTEXT.md .claude/CONTEXT.md` over an existing `.claude/context.md` refuses (`fatal: destination exists`). A plain write of `.claude/CONTEXT.md` exits 0 and **replaces `context.md`'s content**; the only sign is a ` M` line in `git status`. The absence checks also disagree: Glob and `git ls-files` say `.claude/CONTEXT.md` is absent, while `test -e` says it exists. init ("writing only absent files", `init.md` 1d) and the profile pass ("Absent — create it from its template") both decide by absence | **PARKED (K1)**: did not reproduce through the skill (§ Outcome) |
| Restructure step 4: referrers **outside** the tree (other repos, CI elsewhere, scheduled jobs, agent configs with hardcoded paths) are invisible in-tree, so ask the owner. A file with a live referrer is held, or moved only with every referrer updated | `migrate` greps the old path **across the repo** after each relocate (`migration-map.md` § Procedure 3); nothing asks about consumers outside it | **KEEP (K2)**, shipped as TASK-716 (SPRINT-190) |
| Invariants: templates · status on disk · generated indexes · one home per fact | STANDARD §2 + templates · status = folder (`docs/work/`) · `gen-index.sh` · CLAUDE.md/CONTEXT.md pointer rules | covered |
| Invariant 4: an Inputs/Process/Outputs/Check **contract in every working folder** | none: lean-flow is a repo dev loop, not a workspace builder; its "stages" are skills, each with its own procedure | partial: reject the remainder (out of domain) |
| "Every step ends at a check"; a non-person check writes `check.md`, first line `pass`/`fail` | G1/G2 gates; G2 micro-tasks name a mechanical check whose FAIL blocks a silent tick (CONTEXT § Gates) | partial: reject the `check.md` format (no use) |
| ~8k-token budget for **each step** (entry + contract + refs + inputs); "Do NOT load" lists | `/prime`'s declared slots + red flag · ADR-048 budgets **only** the always-loaded pair | partial: park the per-step budget (P1) |
| Build mode: extract the structure from dialogue | `/task-decomposer` grill by frontier round | covered |
| Restructure: classify catalog/contract/factory/product/dead; propose a map; get approval | `migrate` Detect (dupes · orphans · stale) → Plan popup → Apply | covered |
| Restructure: copy → **parity of every migrated file** (count + hash) → remove | relocation is `git mv` on a clean tree; the hash inventory covers **only** ADRs, `DECISIONS` rows, requirements and epics (§ Preserve inventory) | partial: park migration-wide parity (P2) |
| Walk test: a cold agent orients from the entry + ≤2 reads, finds a contract, spots payload in a routing file | `migrate` Verify requires "`/prime` reads cleanly": a prescribed load, **not** a discovery test | not covered: park (P3) |
| `AGENTS.md` as entry, `CLAUDE.md` as `@AGENTS.md` pointer | inverted on purpose: `AGENTS.md` is the thin pointer to `.claude/CLAUDE.md` (STANDARD §2); same one-home rule | reject: reversing it moves every adopter's layout |
| System map: `objects/`·`processes/`·`effects/` change-impact index | blast radius computed at review (`review-scoping.md`) · `/diagram` · graphify on demand; a stored codemap rots (CONTEXT § Orientation) | reject |
| Forms: Pipeline · Record library · Knowledge bundle · Context map | lean-flow is one form; its task store already is a record library | reject: out of domain |
| `links.py` · `index.py` · `viz.py` (Python) | `migrate` Verify + grep · `gen-index.sh` · `/diagram`; new executables here are Bun/TS | reject |
| Guardrail ladder: chat → prompt → workspace | CLAUDE.md "Climb the *laziness ladder* … stop at the first working rung" | covered |

**Parked.** Each row names the fact that would reopen it (L-094).
- **P1 per-step token budget.** Reopen on a *measured cost*: a skill step whose load overruns and degrades a run.
- **P2 migration-wide parity.** Reopen on a *measured defect*: a migrate run that loses content outside the inventory. The one loss path measured so far, K1's shell write, did not reproduce through the skill.
- **P3 walk test as init/migrate Verify.** Reopen on *consumer evidence*: an adopter session that cannot orient after init or migrate. An EPIC-027 outside trial is the natural place to see it.
- **P4 `quotes.py`.** It has two functions. (a) Verbatim quote check: reopen on a *measured defect*, a research or verdict doc misquoting its source. It cannot judge a paraphrase. (b) Keep-out phrase filter: reopen on *security* or *consumer evidence*, an adopter needing names kept out of docs.
- **P5 portability and "universes".** For Gemini CLI, Cursor and Copilot via `~/.agents/skills`: reopen on *consumer evidence*, an outside trial installing from another client. For marking live/leftover/ghost boxes in `/diagram`: reopen on *consumer evidence*, a `/diagram` reader misled by an unwired box. Detecting an unwired box (L-172) and showing it are different functions.

## Recommendation
*As decided before SPRINT-190; § Outcome records what the build found.* **Option A.** K1 and K2 are procedure lines in `/lean-doc-generator` (migrate and init). They count as skill work, which ADR-053 does not freeze, and they add no checker or ledger. The reason is the consumer side. These steps run
on adopters' repos, and Windows and macOS hosts are case-insensitive by default. On such a host, a write to `.claude/CONTEXT.md` replaces an adopter's
`context.md`. Root and `.claude/` instruction files are outside the hash inventory, so nothing reports the loss. Not an ADR: both changes are easy to reverse.

## Outcome (SPRINT-190, 2026-12-12)
- **K2 shipped** as TASK-716. migrate's plan popup asks once which items have an outside consumer. A named item is held
  unless the owner approves its move, which adds an owner-action line. The in-repo grep never yields a recommended
  "none", an unnamed item counts as none, and `TODO.md` removal is never held. Proved on four runs, two of them attended.
- **K1 parked** (TASK-715 cancelled). Three attended baselines on the unfixed 2.29.1 found no loss or twin. The model
  found each case variant: migrate planned visible case-only renames, and init skipped the upper-case target and said
  why. Claude Code's Write tool also refuses a blind write over a variant. The shell measurement stands, but the skill
  never writes that way (L-336). Reopen on *consumer evidence*: a Codex, Kimi or weaker-model run, or a case-sensitive
  host, that loses or twins a case variant. Evidence: `docs/work/evidence/TASK-715/baselines.md`.

## Out of scope / open questions
- K1's detection mechanism, had it shipped: `git ls-files -co -- ':(icase)<path>'` (probed at SPRINT-190's G2: it finds
  file-level, folder-level and untracked variants). Where K2's question sits was settled at that G2.
- No form, script or template is imported; MIT attribution is needed only if text is copied verbatim.
- Review: Codex (`gpt-6-astra`) R1 NOT CLEAR. It found 4 High, all relabels of "covered" and none a new keeper. All 4 are applied above.
  K1's hazard was then measured. R2 returned CLEAR. Its one note: the two ladders match in principle, not step by step.
