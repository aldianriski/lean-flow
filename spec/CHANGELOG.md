---
owner: Maintainer
last_updated: 2026-12-12
update_trigger: The standard's version changes
status: current
---

# lean-flow standard — Changelog

<!-- Prepend new versions — newest first. Append-only; never edit past blocks. -->

## 0.22.0 — 2026-12-12

**MINOR (§15): §10 adds the re-check of a promoted rule's recurrence (SPRINT-191 T3, TASK-719; research learning-loop-architecture C1).**
A sighting of a promoted entry's failure is appended to its `seen` as `held` or `failed`, never filed as a new id; promote lists
every promoted entry seen since its latest disposition review, and every open `disposition re-check: TASK-NNN` mark on a `promoted` line until its task
is done or cancelled with a reason. §15's test: no conformance check reads these lines, so no verdict moves and MAJOR is ruled out.
It is not PATCH: a rule is added. Admitted over EPIC-027 D1 by owner ruling, 2026-12-12.

## 0.21.0 — 2026-11-12

**MINOR (§15): §2's work-item row lets a status move ride in the task's own work commit (ADR-045 D6 amended, EPIC-025 R14).**
A `git mv` between status folders now travels with the task's work; it keeps its own commit only when no work commit carries it
(cancel, de-scope, promote, a backlog revert). §15's test: no conformance check reads which commit carries a move, so no verdict
moves and MAJOR is ruled out. It is not PATCH: the rule's meaning moves on paper. Owner ruling 2026-11-12 ("All of its moves").

## 0.20.0 — 2026-11-07

**MINOR (§15): the `HANDOFF-LEDGER.md` row's create-lazily trigger widens from "no active sprint to log into" to "not the
active sprint's own" (TASK-614, TD-298).** A side session unrelated to the active sprint now stubs its handoff in the ledger
instead of a sprint Log, where a `live` entry could fail that sprint's close. §15's test (could a repository that conformed
now fail?): no. The ledger was already read whatever the sprint state and gated only on an UNKNOWN status,
and the checker's logic is unchanged, so no verdict moves, which rules MAJOR out. It is not PATCH either: a rule's meaning
moves on paper (when a handoff belongs in the ledger), and §15's MINOR row covers a classification made stricter on paper
without moving any verdict. Owner ruling 2026-11-07 (SPRINT-165 T1).

## 0.19.0 — 2026-11-02

**MINOR (§15): work items carry an optional `type:` (feature, bug or debt), and a bug becomes a work item with its evidence
and root cause (ADR-056).** §2 adds a `work/evidence/TASK-NNN/` row (evidence for any item, redacted, no §3 header, never a
`.log`) and a `product/business-notes.md` row (legacy `BUSINESS-NOTES.md` at the root); evidence counts as §11 history and §12c names
it a record, not a build product; the work-store row
names the types; the `BUG-<slug>.md` row and the temp-dir note say a reported bug now goes straight into a `type: bug` item.
§15's test (could a repository that conformed now fail?): only through the new placed basename `business-notes.md` if such a
file sits elsewhere, so MINOR. Consumer evidence: SPRINT-159's adopter audit (`docs/research/adopter-folder-audit.md`). Owner
rulings 2026-11-02 (SPRINT-159 intake and G2; TASK-591).

Also in 0.19.0 (ADR-057): research topic folders, one §2 row each (`research/conformance/`, `research/guard-audit/`,
`research/mattpocock/`); data files beside research logs; rows for `archive/` (migrate's moved history), `qa/` with
`QA.md`, and the generated `knowledge-index.md`; a per-feature sibling-doc rule. SPRINT-159 T6 (TASK-589).

Rule ids, levels, marks and the `evals/fixtures/compat/` snapshot are untouched (ADR-034); `S2.R-TEMPDIR` is unchanged.

## 0.18.2 — 2026-10-31

**PATCH (§15): no verdict moves. On a repo whose AI-context files already carry the spec, §2's `product/requirements.md` row
no longer says the file is skipped. It now says the file cites those files topic by topic and never copies them.** §15's test
(could a repository that conformed now fail?) answers no. §6's Base row already owes the file on every dev repo, and the engine
assigns tiers from §6, not from §2's create column. The old wording made `migrate` skip the file and drop the business profile
on exactly the repos with the most decisions. The fear the old wording guarded against was a copy; a citation is not one. Owner
ruling 2026-10-31 (SPRINT-153 T6; TASK-553).

Rule ids, levels, marks and the `evals/fixtures/compat/` snapshot are untouched (ADR-034).

## 0.18.1 — 2026-10-21

**PATCH (§15) — wording only: §11 states that only `.md` files cite. No verdict moves.** §15's test (could a repository that
conformed now fail?) answers no. The **Live citation** definition already read "any tracked `.md` file", and the engine already
scans `.md` files only. The new sentence makes the consequence explicit: a task id in a code comment, a script or a non-markdown
fixture never keeps a closed task file, because the id still resolves through git history. Owner ruling 2026-10-21 (SPRINT-135
T4; TASK-473 · TD-262).

Rule ids, levels, marks and the `evals/fixtures/compat/` snapshot are untouched (ADR-034).

## 0.18.0 — 2026-10-18

**MINOR (§15) — a repository without git can now run the sprint lifecycle. No git repository's verdict moves.**
§15's test (could a repository that conformed now fail?) answers no. Every new requirement applies only when
`git rev-parse --git-dir` fails, and the one verdict change moves a git-less tree's dated `gates_signed:` from fail to pass. The
one addition for every repository is optional: a task MAY carry its own `gates_signed:`, and no rule reads it.
Decided in ADR-054 (SPRINT-127; TASK-440). Consumer evidence: the first outside consumer has no git, and recorded its gates as
dated prose because the freeze and the sign-off both required a commit.

- **§9**: a **Without git, the freeze is a snapshot** paragraph. `promote` copies each member's `## Done when` verbatim into
  the log's `promote` entry and sets `plan_commit: none (no git)`; a `scope-change` entry counts only after that entry. Status
  moves are plain file moves, and close records `close_commit: none (no git) · closed <YYYY-MM-DD>`.
- **§9**: `gates_signed:` takes `@ <YYYY-MM-DD>` in a git-less repository, and a date in a git repository stays malformed. A task
  worked outside any sprint MAY carry the same field in its own frontmatter, with or without git (optional; no rule reads it).
- **§9 table**: `S9.GATESWELLFORMED`'s artifact cell names the date form, and `S9.PLANFROZEN`'s names the snapshot as where the
  frozen text lives without git. No engine rule reads the snapshot yet (ADR-054 decision 5).

Rule ids, levels, marks and the `evals/fixtures/compat/` snapshot are untouched (ADR-034). `S9.GATESWELLFORMED`'s acceptance
widens for git-less trees only, under ADR-034's behaviour-change rule (owner ruling, SPRINT-127 G2).

## 0.17.0 — 2026-10-18

**MINOR (§15) carrying MAJOR meaning at `0.x` — a new §2 placement row makes `S2.R-PLACEMENT` flag a misplaced roadmap, so verdicts can move pass → fail.**
§15's test (could a repository that conformed now fail?) answers yes for one shape: `S2.R-PLACEMENT` reads §2 dynamically, so a
`roadmap.md` under `docs/` other than `docs/product/roadmap.md` (or the legacy `docs/roadmap.md`) now raises
`file-outside-canonical-placement`. A repository with no roadmap owes nothing. Owner ruling under ADR-034's behaviour-change
rule (G2, SPRINT-126; TASK-435). Consumer evidence: a first outside consumer hand-rolled a phased delivery plan with no status
and no link to the tasks delivering it.

- **§2**: a `product/roadmap.md` row (legacy path `docs/roadmap.md`, matched second; created lazily when a delivery sequence
  spans ≥ 2 sprints or epics; cap 150 soft; scoped row plans under `product/roadmap/<row>.md` are free-form), and a
  **Roadmap coverage** paragraph after Epic coverage: an `active` row names an open task, an active epic or
  `next slice: <name>`; `planned` rows are exempt, `done` rows need nothing; a mark is stale only when none of those remains.
  Enforced by `/prime` and `/triage` (report) and `promote`'s checklist (warn) — adds no row to the rule tables.
- **Template**: `roadmap.md.template` (Outcome · Delivery sequence · Gates · Out of scope); template count 33 → 34 core.
- **Upgrade note:** a repo with neither `docs/product/roadmap.md` nor the legacy `docs/roadmap.md` but a file named
  `roadmap.md` somewhere else (outside `docs/product/`) is now flagged by `S2.R-PLACEMENT` — move it to `docs/product/roadmap.md`
  or rename it. Once either the canonical or the legacy file exists, other `roadmap.md` files are not checked. A root `ROADMAP.md`
  is not flagged (the match is case-sensitive).

Rule tables, rule ids and the `evals/fixtures/compat/` snapshot are untouched (ADR-034).

## 0.16.0 — 2026-10-18

**MINOR (§15) carrying MAJOR meaning at `0.x` — `S4.NEGATIVE` is tightened; `S11.TDDELETE` reads more row shapes, so verdicts can move pass → fail.**
§15's test (could a repository that conformed now fail?) answers yes for `S4.NEGATIVE`: an ADR whose § Consequences only
*denies* a Negative (`Negative: none`, "no negatives identified") used to pass on the bare word and now fails. Owner ruling
under ADR-034's behaviour-change rule (G2, SPRINT-125; TASK-432, TD-118).

- **§4** (prose and the `S4.NEGATIVE` row): a bare denial is not a Negative. The rule fails an ADR only when *every* mention of
  "negative" in § Consequences is a bare denial (`Negative: none`, `Negatives: n/a`, "No negatives identified", or a
  `**Negative:**` label whose next line is only "none"), optionally followed by a qualifier such as "identified" / "noted".
  Any other mention passes, including "No negatives except slower builds" and `**Negative (trade-offs accepted):** …`. Finding id `adr-no-negative-consequence` is unchanged; a denial-only section reuses it with a "DENIES" message.
  This repository's 53 ADRs: none newly fails.
- **`S11.TDDELETE` (engine, no spec text change):** the resolve sprint is now read from every real resolved-row shape
  (`→ SPRINT-N TN`, `→ TASK-N (Sprint-N)`, `→ <sha> (SPRINT-N …)`, `resolved (SPRINT-N TN)`, `| closed: Sprint-N`). A resolved
  row naming no sprint is listed in one `not judged` note, never a FAIL and never silent; rows judged past §11's delay still
  raise the existing `resolved-td-row-past-retention`. Previously ~94 of 103 historical shapes were judged as nothing.
  **Verdict change:** an overdue resolved row in a shape the old extractor missed, which used to pass silently, now FAILS
  `resolved-td-row-past-retention`; re-run and clear (delete the row, per §11) before upgrading. Only a row naming no sprint
  stays a note.

Rule tables, rule ids and the `evals/fixtures/compat/` snapshot are untouched (ADR-034).

## 0.15.0 — 2026-10-10

**MINOR (§15) — an active epic's open Closed-when conditions must each be covered; prose only, no rule row.** No rule id
is added, removed or renumbered and no conformance verdict changes over an unchanged repository (the check lives in the
lifecycle skills, not the engine), so not MAJOR. More than PATCH because it adds a lifecycle obligation. Owner ruling
(G2, SPRINT-121; TASK-420).

- **§2** (after the core-files table), new paragraph *Epic coverage*: while an epic is `status: active`, each open
  `## Closed when` condition ends with `→ TASK-NNN[, TASK-MMM]` or `→ next slice: <name>`; a named task in `done/` /
  `cancel/` (or absent) does not cover a still-open condition; a `proposed` epic is exempt.
- **Skills, same release:** `/lean-doc-generator` (epic activation + promote list uncovered conditions; promote refuses
  without a recorded owner override), `/triage` (lists them with their epic), `/prime` (`Coverage:` count).

Rule tables, rule ids and the `evals/fixtures/compat/` snapshot are untouched (ADR-034).

## 0.14.0 — 2026-10-09

**MINOR (§15) — §11's `done/` · `cancel/` prune widens what counts as live; nothing newly fails.** §15's
mechanical test asks whether any verdict changes from pass to fail over an unchanged repository: none
does (a closed task cited in prose by a live file goes from a `closed-task-past-retention` finding to a
pass, which is fail → pass), no rule id is removed or renumbered, and no rule is tightened — so not MAJOR.
It is more than PATCH because the rule's meaning moves: "nothing live names it" now reads more than the
three fields it used to. Owner ruling (G2, SPRINT-120; TD-206).

- **§11** `docs/work/done/` · `docs/work/cancel/` row: a **live citation** is an open task's `depends-on:`,
  an active sprint's `## Members`, or the task id as a **whole word** (`TASK-357`, never the prefix of
  `TASK-3570`; zero-padded ids count by number) in any tracked `.md` file that is not **history**. History
  is `done/` and `cancel/` task files, every `archive/` directory, the archive indexes
  `docs/sprint/INDEX.md` and `docs/epic/INDEX.md`, the generated `docs/knowledge-index.md`,
  `docs/changelog/`, root `CHANGELOG.md`, `docs/adr/`, `docs/LEARNINGS.md` and `TECH-DEBT.md`, matched
  case-insensitively. The store's highest id still stays.
- **§11** `docs/research/` row and `S11.RESEARCH`: **unchanged** — their own reading of "live" stands
  (ADR-020), and the new definition is for task files only. Counts stay **100 classified · 51 checkable**.
- **Engine, same release:** `_s11_backlog_store` keeps a closed task that any non-history `.md` file cites,
  in one pass over the tracked set; the finding id, severity and exit meaning are unchanged, and its
  message names what was checked. A scan that cannot complete prints a note and proposes nothing.

**Verdict movement.** Only fail → pass: a retention-due task cited from an open task, `CONTEXT.md`, a
skill reference or any other non-history doc stops reading `closed-task-past-retention`. A task cited only
from history is still flagged. No verdict moves from pass to fail, and the frozen
`evals/fixtures/compat/rule-ids-v0.10.0.txt` surface is unchanged.

## 0.13.0 — 2026-10-01

**MINOR (§15) — `S11.TODOCAP` becomes a retired no-op; the rule surface does not move.** §15's mechanical
test asks whether any verdict changes from pass to fail over an unchanged repository: none does (an
over-cap `TODO.md` goes from a finding to a note, which is fail → pass), no id is removed or renumbered,
and no rule is tightened — so not MAJOR. It is more than PATCH because one rule's meaning does move (it
stops measuring anything). MINOR clause applied: a change whose findings bind nothing a repository has
already cleared. The owner kept the id rather than amend ADR-034, which freezes the rule-ID surface at 100.

- **§11** keeps the `S11.TODOCAP` row — id, level (Structural) and mark (mechanical) **unchanged** — and
  rewords its text: `TODO.md` is not a v2 file, nothing measures it, the engine emits a note. §11 still
  states 11 rules; §14's counts stay **100 classified · 51 checkable**.
- **§2** and the §11 whole-file row say nothing measures the `TODO.md` cap any more; the §2 cap cell stays.
- **Engine, same release:** the other v1 `TODO.md` readers go — `S11.BACKLOG`'s breadcrumb scan (its store
  half stays), the ownership read of `TODO.md` in the `S3.SCHEMA` doc set, `check-task-origin`'s legacy
  population, and qa-check legs 3 (the `TODO.md` subject), 5, 7 and 8. Retired, not retargeted.

**Verdict movement.** A repository carrying an over-cap `TODO.md` stops reading `todo-over-cap-at-promote`
and reads a note; a v1 tree stops reading `shipped-backlog-entry-retained`. No verdict moves from pass to
fail. `read-spec-rules.sh --reconcile` still reconciles to 100, and the frozen
`evals/fixtures/compat/rule-ids-v0.10.0.txt` surface is unchanged.

## 0.12.0 — 2026-09-28

**0.x MINOR carrying MAJOR meaning (§15) — breaking: the work-item store replaces `TODO.md`.** The
queue moves from one capped file into `docs/work/<status>/TASK-NNN-<slug>.md` — one file per task,
status in the folder, title in the filename, membership in frontmatter (ADR-045). A repository still
keeping its queue in `TODO.md` is on a retired layout, so this is a break an adopter must act on, not
new ground above them. The upgrade path is `/lean-doc-generator migrate`, the one path that reads a
v1 tree (ADR-046). **`1.0.0` is deferred to §15's condition** — two or more repositories pinned to one
version — expected when `workdoo` pins the spec with the plugin's `2.0.0` release (`TASK-373`).

- **§2** adds the `docs/work/` store row. The `TODO.md` row stays, cap intact, labelled the v1 layout
  retired at 0.12.0: `migrate` still reads it, and so does every checker that derives a cap from §2.
- **§2** also adds a **token budget** over the always-loaded read set (`.claude/CLAUDE.md` +
  `.claude/CONTEXT.md`, ADR-048, superseding ADR-015 · ADR-017 · ADR-019): `check-doc-caps` now checks
  `scripts/lib/token-budget.txt` against the pair's combined size, tokenizer named (Claude's own —
  measured via the `count_tokens` API, or a headless `claude -p` differential with no API key — ratio
  calibrated and ratcheted at adoption), with the existing line caps retained as a secondary signal. No
  rule id, level or mark was added — this composes with `S2.F-FILE`'s existing cap machinery rather
  than introducing a new §14 row.
- **§9** describes a sprint by reference (ADR-047): `## Members` lists member task files, each
  member's DoD is its own `## Done when`, and `plan_commit` is the freeze. The Plan carries no DoD boxes.
- **§10** routes the Follow-ups bucket to a task file in `docs/work/backlog/` stamped
  `origin: close-retro`.
- **§11** prunes `docs/work/done/` and `cancel/` in place of `TODO.md`'s Backlog removal and
  whole-file prune. A task file is pruned only once nothing live names it and it is not the store's
  highest-numbered file. The v1 whole-file row stays, retired: its only prune is `migrate`.
- Stale single-file-Backlog wording in §10 now names a task file in `docs/work/backlog/`.

**What did not move: the rule surface.** No rule id, level or mark changed. `read-spec-rules.sh` over
this version emits the same 100 rows, byte-identical to the frozen
`evals/fixtures/compat/rule-ids-v0.10.0.txt`, and §14's counts are untouched.

**Announced, not yet retargeted.** Some engine rules still read the v1 layout: `S10.FOURBUCKETS`,
`S11.TODOCAP` and `S11.BACKLOG` read `TODO.md`, and `S9.PLANFROZEN` and `S9.VERIFYCLAUSE` read
§ Plan. Retargeting them onto the store is `TASK-383`. Until it lands, a store-only repository reads
`S11.TODOCAP` and `S11.BACKLOG` as not applicable, never as a pass.

## 0.11.0 — 2026-09-04

**MINOR — §2 registers `HANDOFF-LEDGER.md`, the root-level handoff ledger.** SPRINT-094 T2 shipped a
tracked handoff status with two homes: an Execution Log `handoff` event where a sprint exists, and this
ledger for the case where none does — governance work, a `/triage` pass, a research session. The second
home was created as a working convention and documented inside the shipping skills, but it was never
registered here, so **no §2 lifecycle applied to it**: no Cap, no Update trigger, no Archive leg, and
nothing for a reader treating §2 as the authoritative root-file list to find. A root file the standard
does not know about is exactly the gap §2 exists to close.

**The row is `create-lazily`, and that is what makes this MINOR rather than MAJOR.** §15's test is
mechanical: *run the previous version's checks and this version's checks over the same unchanged
repository — does any verdict move from pass to fail?* `S2.F-FILE` fires `core-file-missing` only for
rows whose create trigger is marked `always`; a lazily-created row is owed by no repository until the
condition that creates it occurs. Verified in the engine rather than assumed
(`conformance-engine.sh:1821` names the `always` marker in the finding itself), and confirmed the
stronger way: `read-spec-rules.sh` over this version emits **100 rows, byte-identical** (`cmp`) to the
frozen `evals/fixtures/compat/rule-ids-v0.10.0.txt` surface. No rule was added, amended or
reclassified — only a lifecycle row — so no verdict can move.

**Why it is registered rather than left as a skill-local convention.** The alternative on the table was
a follow-up task, matching this sprint's precedent for out-of-Layers work (TD-130 · TD-131). The owner
ruled otherwise, and the ruling is recorded here rather than in a transcript because the ledger's
lifecycle is the thing an adopter needs and a decision filed where its reader cannot reach it is not a
decision (L-151).


## 0.10.0 — 2026-08-24

**MINOR — §15 states what a version number of this document means.** §2 said to *"bump per
`spec/CHANGELOG.md`"* and never said what a bump was. Nine versions shipped under that silence —
`0.1.0` → `0.9.0` in eight days, every one MINOR, because MINOR was the only outcome an absent rule
could produce. §15 replaces the silence with a test an author cannot argue with: **run the previous
version's checks and this version's checks over the same unchanged repository — if any verdict moves
pass → fail, the bump is MAJOR.** Reclassifying a rule from `judgment-only` to `mechanical` is MAJOR
under that test even though no rule text changed, which is the case that looks safe and is not.

**The `1.0.0` condition is now stated and is not a date or a feature count:** `1.0.0` lands when this
standard has been shown to govern **a repository that is not the one that wrote it** — two or more
pinned to one version and upgraded together. Until then `0.x` MINOR carries MAJOR meaning, because
pre-`1.0` semver has no MAJOR to spend, and the entry here says which it was.

**Version streams are independent, with a declared compatibility range on the dependent artifact**
(`standard: ">=0.9 <1.0"`) rather than a compatibility table held elsewhere — the declaration travels
with the thing it constrains and reads from a clone alone. **Where an adopting repository declares its
own pin is deliberately unspecified**: that is a fleet mechanism, and freezing its shape before it is
built is the trap this standard names elsewhere.

§15 publishes **no rule rows** at this version and says why in its own Conformance block — every
constraint it carries is `standard-directed`, so none is checkable against an adopter, and the rows land
in one pass when the fleet pin rule gives §15 a rule an adopting repository can be evaluated against.
**§14's counts are unchanged — 100 classified · 51 checkable** — and no existing finding moves for any
repository. Full reasoning → ADR-032.

## 0.9.0 — 2026-08-24

**MINOR — §6 gains a reasoned doc exemption: a repository may rule a tier doc unnecessary and say
why.** Base's unconditional rows are owed by every dev repo, so a repository that had ruled one
unnecessary — with reasons, written down — still collected a finding it could never clear, because
the ruling lived where no tool could read it. §6 now states the rule: an exemption is **per doc**,
carries a **mandatory reason**, is **named on every report** with that reason, and is **local** —
it says nothing about what any other repository owes.

The declaration itself is `.conformance-exempt`, joining `.conformance-roles` and
`.conformance-tier` as the third declared file. As with those two, the standard states which facts
are judged and the implementation owns the declaration vocabulary; the reader-facing documentation
is the tool's, not the standard's.

**Why not condition-gate the rows instead** (the rejected alternative, measured rather than
argued): making `product/{requirements,acceptance-criteria}` substrate-conditional silences both
findings for a repository that declares *nothing*, and the engine then reports *no unconditional
doc is owed at Base* — the whole tier goes vacuous. Every substrate-conditional row gates on a
**material** fact (has code · publishes an artifact · has a DB · has auth); "has requirements" is
not one. Full reasoning → ADR-031.

No rule is renumbered and no existing finding changes for a repository that declares nothing.

## 0.8.0 — 2026-08-23

**MINOR — `DECISIONS.md` becomes a §2 row a checker can address, and is substrate-gated so it cannot
fire falsely.** §2 carried it only inside a **pattern** row —
`` `adr/ADR-NNN-<slug>.md` + `DECISIONS.md` index (both under `docs/`) `` — and every §2 parser takes
the File cell's first backticked token and discards rows containing `<`/`>`/`*`. So Medium's entire doc
set read as families, and the tier reported *not evaluated … §2 carries it only inside a pattern row's
File cell and this engine therefore cannot address it*.

**The row is split, not rewritten.** `adr/ADR-NNN-<slug>.md` stays a family — a repo with no ADRs has
taken no qualifying decision, which §4 makes correct rather than incomplete — and `DECISIONS.md` stands
as its own literal path.

**And §6 marks it substrate-conditional, which is the half that matters.** §2 says *don't pre-create
`DECISIONS.md` … until the first real entry exists*, so a Medium repo that has taken no decision does
not owe it. An unconditional row would have made the tier rule fire on a correct repository — a false
positive, which is a false negative about the contract. Medium's row now names it after the words
**substrate-conditional**, the same mechanism `auth exists` and `DB exists` already use, and the engine
reads the stem from §6's own text with **no code change**.

**Why MINOR on 0.5.0's test:** an adopter declaring `medium` sees a doc set derived where none was
before, and `docs/DECISIONS.md` named in it. No rule is added — a §2 row is a parameter set, not a
rule — so classification stands at **100** and checkable at **51**.

**A defect found while doing this, and deliberately not fixed here.** When an assertion FAILS, its
finding line does not name the rule that raised it. `S4.INDEX` against a repo holding ADRs and no
index correctly reports `decisions-index-missing-adr: no decision index found …` — the check works —
but the line carries no `S4.INDEX` prefix, while the same rule's PASS line does. Since a failing rule
returns before its PASS line, **a failing rule can be entirely un-attributable in the report**. It is
systemic rather than local: 23 of the engine's 54 verdict lines name a finding without its rule id.
Reported rather than absorbed, because it is a defect in the report's shape and not in this row.


## 0.7.0 — 2026-08-23

**MINOR — §2 carries rows for the tier doc set §6 names, so Multi-service stops being a hole in the
standard.** §6 has named three Multi-service documents since it was written — *service registry ·
cross-service dependency map · global decisions index* — and §2's `docs/` tree carried a row for **none
of them**. A conformance engine deriving a tier's required set from §2 therefore had nothing to derive,
and reported `tier-doc-set-underivable`: a finding about **the standard**, which no adopter could ever
clear by changing their repository.

**Two rows added, one claim withdrawn.**
`architecture/service-registry.md` and `architecture/service-dependencies.md` join §2's tree at Tier
`multi-service`. The third — *global decisions index* — is **not a new document**: it is Medium's
`DECISIONS.md` at umbrella scope. Tier doc sets are **exact-rank increments**, not a cumulative
restatement, so a Multi-service repo already owes `DECISIONS.md` through Medium and naming it again
here owed it twice. §6's row says so now, and names a pair rather than three.

**Why MINOR on 0.5.0's test — *does anything an adopter satisfies today change?*** It does, in both
directions. A repo declaring `multi-service` stops seeing an unclearable finding about the standard and
starts seeing two named files it can create; the same repo now owes two documents it did not before.
No rule is added — a §2 row is a **parameter set, not a rule** (SPRINT-072), so classification stands
at **100** and checkable stands at **51**.

**Verified on the path that exercises it, because this repository cannot dogfood it** (L-016): a
scratch umbrella repo declaring `multi-service` reported `tier-doc-set-underivable` before and
`tier-doc-set-incomplete` naming both files after — and creating exactly those two files takes it to
*"all 2 unconditional Multi-service doc(s) present at their canonical §2 path"*. Actionability proven,
not asserted.


## 0.6.0 — 2026-08-23

**MINOR — the conformance model gains two marks, and eleven rules stop being reported as gaps they
were never going to be.** §14 adds **`restated`** (7 rules) and **`standard-directed`** (4). No rule is
added, removed or reclassified out of the standard: **100 classified stands**, and every one of the
eleven is still stated, still marked, still readable. What changes is the set a tool evaluates against
a repository — **checkable goes 62 → 51**.

**The defect this fixes.** Both categories were already *described* — §14 says §8 "restates seven rules
under a second name, inflating any denominator that ingests it", and the reference implementation's
disposition register carried the same finding at rule scale plus a four-rule class that reads §2's own
table. But a description is not a mark, and the engine dispatches on the Mark column. So all eleven
carried `mechanical`, and every conformance report — including one run against a repository that never
installed lean-flow — listed them as `rule-unimplemented`: *checks the standard owes you and has not
written yet*. Seven of them are checked, under another id. Four can never be checked against any
adopter's tree. Saying so is the fix.

**`restated` — the constraint is carried by another rule.** `S7.ORPHAN` → `S3.SCHEMA` · `S7.PERSON` →
`S1.LAW2` · `S7.OUTSIDE` → `S2.F-FILE` · `S7.LEDGER` → §11 · `S2.F-ARCHIVE` → §11's ledger ·
`S9.GATESINFILE` → `S9.GATESWELLFORMED` · `S3.README` → `S2.R-README`. This is **§8's answer applied
one level down**: §8 contributes 0 for exactly this reason, and these seven do the same thing across
sections rather than within one. Each names its covering rule, so *covered elsewhere* is a report line,
not a footnote.

**`standard-directed` — governs this document, not a repository.** `S2.R-CAPEXACT` and `S2.R-DESIGN`
read §2's own table, which an adopter does not have. `S2.R-SKILLCAP` and `S2.R-SKELETON` govern
`SKILL.md`, a plugin artifact — an adopter with no skills would collect findings for files they were
never expected to have. The same failure `implementation-directed` prevents, one category out.

**Why MINOR and not PATCH, on 0.5.0's own test: *does anything an adopter satisfies today change?***
It does. An adopter's report loses eleven `rule-unimplemented` lines and gains eleven named exclusions.
No tree changes and no level moves — the reference implementation's FAIL count is unchanged at 34 —
but what the report *says* about their repository changes, which is the line PATCH may not cross.

**The cost, stated rather than buried.** A smaller checkable set makes any exit condition resting on
coverage arithmetic easier to satisfy. That is real, it is why this is recorded as an ADR rather than a
tidy-up, and it is accepted because the alternative is a standard that tells adopters it owes them
eleven checks it has decided never to write.


## 0.5.0 — 2026-08-21

**MINOR — §2 stops telling every repository it owes the lean loop's own files.** Four rows are
**reclassified** from unconditional to substrate-conditional: `AGENTS.md`, `TODO.md`,
`.claude/CLAUDE.md`, `.claude/CONTEXT.md`. No rule is added or removed — §2 still publishes 21 — and
no checker changed, because the distinction is read from the table rather than coded.

**Why MINOR and not PATCH, stated rather than inherited from 0.4.2.** 0.4.2 was PATCH on an explicit
test: *nothing an adopter satisfies today changes.* That test fails here in the direction that matters.
Four obligations are **lifted**, so an existing adopter's report loses up to four `core-file-missing`
findings and their conformance level can move without their tree changing at all. §2's own
`spec/STANDARD.md` row names the trigger in as many words — *a rule is added, amended **or
reclassified***. A version that changes what a report says about an unchanged repository is one an
adopter must re-read §2 to understand, which is the line PATCH is not allowed to cross. The relaxation
being *in the adopter's favour* does not make it invisible: a lifted obligation is still a changed
contract, and a tool pinned to 0.4.x will disagree with one pinned to 0.5.0 about the same tree.

- **The rows now name their substrate** — *an AI assistant reads this repo* · *work is tracked in-repo*
  — instead of saying `always`, exactly as §6 gates its substrate-conditional rows: **skipped, not
  owed, when the substrate is absent**. A repository tracking work in GitHub Issues already has a
  backlog; one with no AI assistant does not owe an assistant's context files.
- **Machine-readable by construction.** The required set is derived from the `Create ←` cell itself, so
  a row moving between populations changes every tool's output with **no code edit**, and no tool holds
  a list of loop files it must be taught to update — the mechanism `--spec` already proves for §14's
  Mark column. This is also why the fix belongs in the standard: a checker that narrows a rule the
  standard states is deciding a question the standard owns (§3 · L-058).
- **Measured, not asserted.** Against a four-file JS library that never installed lean-flow,
  `S2.F-FILE` raised 8 `core-file-missing` findings, **4 of them artefacts its owner could not act on**.
  Post-change: **4 findings, 0 artefacts**; whole report 10 → 6 lines. Recorded in
  `docs/research/conformance-dispositions.md` § Artefacts.
- **Unchanged for a repo that does run the loop.** Caps are read from the `Cap` cell, not `Create ←`,
  so all four keep their line caps; their presence is owed via §6's tier gate once the substrate is
  detected.

## 0.4.2 — 2026-08-20

**PATCH — two exceptions §3 was already relying on are now written down.** Both were being enforced
in code while absent from the standard, which is the wrong way round: a rule a checker applies and the
spec does not state is unreviewable, and an adopter reading §3 could not have predicted either.
Nothing an adopter satisfies today changes and no rule was added — §3 still publishes three — so this
is not a version that asks anyone to re-read the standard (ADR-023).

- **ADR exception (§3).** An ADR carries §4's ADR-009 knowledge metadata (`id` · `tags` · `domain` ·
  `status` · `related`) instead of §3's four-field header. The blocks answer different questions, and
  a decided ADR is append-only, so `last_updated`/`update_trigger` describe a lifecycle it does not
  have. Reporting ADRs against §3 told an adopter to break the standard's own template — 27 findings
  on the reference implementation alone. Ruled at SPRINT-075 T6 and named in the report from then;
  stated here now, so the checker cites the standard rather than carrying the ruling in a comment.
- **Exploratory-tree exception (§3).** A tree the repository **declares** exploratory — `governed:
  false` in its own index/README frontmatter — is input to decisions, not governed documentation. A
  **declaration, not a path**: fixing a directory name would exempt only repositories that chose ours.
  Opt-in, so silence still means governed and nothing is exempted by accident; and visible, since the
  declaration sits in the tree it exempts.

## 0.4.1 — 2026-08-17

**Changed — the last two unclassified rules are ruled, and a count that contradicted itself is fixed.**
Nothing here adds an obligation: both rules were already stated and already binding at 0.4.0. What
changes is that a tool reading this document can now decide what to do with them.

- **`S4.INDEX`** (`DECISIONS.md` is a thin index linking the ADRs) → **Structural · mechanical**. It
  binds a repository artifact and is decidable from the tree.
- **`S5.DISCARDLOG`** (the `"Skipped: … explains HOW"` line) → **`implementation-directed`**. It is a
  *generator's* output format, not repository content — an adopter's repo offers nothing to evaluate it
  against. This is the bucket §14 says an engine must never test against an adopter, so the ruling
  matters more than its size: guessing it the other way emits findings nobody can clear.
- **§13's prose said `three` of its rules are `implementation-directed`; its own Conformance table, §14
  and the reference implementation's register all said two.** Corrected to two at both sites. The
  arithmetic was decisive rather than a judgement call — §13 states 5 mechanical of 7, and 5+3=8.

**Counts, re-derived: 100 classified · 0 unclassified** (was 98 · 2), and `implementation-directed` is
**6 carried, none pending** (was 5 + 1). §4 is 7 rules, §5 is 2.

**No rule carries `?` at this version.** The mark stays defined, because a rule added to a later version
arrives unruled and that is the honest state for it.

**PATCH, not MINOR, deliberately.** Marking a rule that was already stated adds nothing an adopter must
satisfy. Calling it MINOR would tell every adopter to re-read a specification that gained no new
obligation — and a version number that cries wolf is worse than one that moves quietly.

## 0.4.0 — 2026-08-16

**Added — every normative rule now carries its conformance level and whether it is checkable, in the
spec itself.** Each `## §N` ends with a **Conformance.** table listing that section's rules by a stable
id (`S13.TRAILERS`, `S2.F-CAP`, …), its level (Structural · Gated · Attested) and its mark. A new **§14**
defines the model. Nothing existing was reworded, removed or renumbered — the prose you pinned at 0.3.0
still reads identically; this adds a layer beside it.

**Why it matters if you are building against this standard.** Until now the classification existed only
in the reference implementation's research notes, so a tool could not ask the spec what was checkable —
it had to hard-code an answer and drift silently. Now the spec is the rule source. Concretely:

- **Four marks, and the distinction between the middle two is the point.** `mechanical` (a tool decides
  it) · `judgment-only` (**not checkable in principle** — the standard is choosing a human) · `split` ·
  `implementation-directed`. A `judgment-only` rule is **not debt and never will be**; a `mechanical`
  rule with no checker is a gap someone can close. Collapsing them into one "not covered" number
  reports the standard's deliberate boundaries as failures.
- **`implementation-directed` rules must never be evaluated against your repository.** Five carry it,
  and two are §13's inference constraints (*a verifier may not conclude approval from an unsigned
  trailer* · *author identity is not the attestation*). They bind a tool, not a repo. A checker that
  reads them as repo rules emits findings **you could never clear**.
- **No percentage, no score, no grade — this is now stated normatively in §14.** A ratio averages a
  deliberate judgment-only boundary with a real gap, so the number *improves* when the standard
  declines to automate something. Report a level, the named findings blocking the next level, and the
  judgment-required items.
- **Rule ids are stable across versions and are what a finding names**, so a conformance report stays
  comparable as this standard evolves. An id is retired, never reused.
- **A `?` mark is a real state**, not a silent skip: `S4.INDEX` and `S5.DISCARDLOG` are rules this spec
  states whose classification has not been ruled. A tool reporting on them says so.

**Counts, derived from this document:** **98 classified rules and 2 unclassified.** §8 contributes
**zero** — it restates seven rules stated elsewhere, and an engine ingesting it double-counts them.
**§13 is the most mechanical section** (5 of 7); **§10 is the least** (4 of 10), because "was the
governance checkpoint honestly run?" is unobservable in principle. If you assumed Attested was the hard
level to check, it is not — **Gated is**.

Minor rather than patch: this adds a normative layer (§14 and the per-section tables) and a readable
property that did not exist before. It removes nothing and changes no existing obligation, so a repo
conformant at 0.3.0 remains conformant at 0.4.0 — what changes is that its report can now name which
rules it was judged against.

## 0.3.0 — 2026-08-16

**Added — §9 now defines the evidence the Gated conformance level is checked against.** Found by
auditing the spec as a tool-builder would read it (SPRINT-070 T3, EPIC-003 § Closed-when 5): ADR-024
defines **Gated** as "human approval is recorded against the work … checkable from the repo's own
planning records", and the spec did not define the records. Two concrete gaps, both closed here:

- **`gates_signed: <GATE>[,<GATE>…] @ <sha>`** is now specified in §9 — the field, its format, and
  the three properties that carry the weight: **absence means NOT SIGNED** and is never approval; the
  record lives in the sprint file rather than in the approving session, because a sign-off held only
  in a transcript is invisible to anything reading the repo; and a malformed record is worse than none
  because it looks like evidence. §13 already referenced this field as living in §9 — that
  cross-reference now resolves.
- **The `*Verify: …*` clause on a DoD criterion** is now specified. Gated requires that criteria name
  how they were verified, and nothing in the spec said what that looks like, so a tool could not tell
  a mechanically-checked criterion from a judged one. A criterion naming no check is a judgment tick
  and says so.

Minor rather than patch: this adds definitions and a new readable property, and changes no existing
rule. `plugin.json` and the other three manifests do not move with it (EPIC-003 D3).

## 0.2.0 — 2026-08-16

**Added — §13 HITL attestation (git-native).** The wire format for the **Attested** conformance level
that ADR-024 defined but deliberately left unspecified: three trailers on the task's own commit
(`Gate-Signed-By:` · `Gate:` · `Evidence:`), what they mean, and how they relate to the sprint-level
`gates_signed:` record. Closes EPIC-003 D2, pending since ADR-018 (SPRINT-070 T1 · ADR-025).

Two things §13 states that an implementation is likely to want softened, so they are called out here
as well. First, **the trailer carries the sprint-level approval onto each covered commit; it does not
raise approval to a per-task cadence** — the gain is verifiability, not frequency, and ADR-018's
original framing of this as a granularity increase was corrected at SPRINT-070's promote. Second,
**an unsigned trailer is a claim, not proof**: it is plain text anyone able to commit can write, so
Attested is not reachable by trailers alone. §13's worked example is therefore drawn from a real
commit in the reference implementation and shown in its true unsigned state (`%G?` = `N`, as are all
673 commits in that repository's history) rather than illustrated with a signature that does not
exist.

Also in §13: **`Evidence:` should carry `@ <sha>`.** A trailer is written into immutable history but
the path it names is not immutable, and a bare path stops resolving the moment planning records are
archived or renamed — which happened to §13's own worked example during the very close that wrote it.
The sha-qualified form still resolves; a bare one would already be dead.

Minor rather than patch: this adds a section and a new obligation for anyone claiming Attested, and
changes no existing rule. `plugin.json` and the other three manifests do not move with it —
the spec versions independently (EPIC-003 D3).

## 0.1.0 — 2026-08-16

**Extracted.** The LEAN DOCUMENTATION STANDARD moved out of
`skills/lean-doc-generator/references/DOCS_Guide.md` into this versioned `spec/` tree as
`spec/STANDARD.md`, so an adopter can take the standard without taking the plugin (EPIC-003,
ADR-023, SPRINT-069 T2). Content moved verbatim — no rewording, reorganisation, or rule change.
The spec now versions independently of `plugin.json` (EPIC-003 D3), starting at 0.1.0 rather than
1.0.0 because four of EPIC-003's five Closed-when conditions are still open.
