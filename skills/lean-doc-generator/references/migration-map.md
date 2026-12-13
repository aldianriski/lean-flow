# Migrate / adopt — align existing docs to the lean-flow standard

Used by `/lean-doc-generator migrate`. Brings an existing repo's documentation into lean-flow's
**placement · format · wiring** — whether the repo ran **dev-flow**, **adlc-flow**, or just has its
own ad-hoc docs — **and cleans house**: consolidates duplicates and retires dead docs. Goal: you
don't hand-reconcile, and you're not lost in your own existing code.

## Procedure (HITL · surgical)

1. **Detect** — scan for docs and identify the source pattern: dev-flow / adlc-flow footprint (known
   mappings below) or **generic** (any other layout). List what was found.
   - **Clean-sweep scan** — also flag **duplicates** (same content in two+ places), **orphans** (no
     inbound links from any doc/code), and **stale/superseded** (contradicts current code, or
     `last_updated` long past §3's 60-day flag). **Apply the out-of-scope filter first** — never flag an
     out-of-scope artifact (adlc-flow's, app-specific, generated) as a dupe/consolidate candidate; two
     *frameworks'* same-named files (e.g. a lean-flow `CONTEXT.md` beside an adlc-flow one) are
     coexistence, not a dupe. Heuristic only — flags for human judgment, never an auto-verdict.
   - **Boundary scan (§12)** — also scan the tracked tree for **STANDARD §12b** violations: committed
     secrets/dumps/backups by pattern (`.env`, `*.pem`, `id_rsa*`, `*.sql` dumps, `service-account*.json`)
     plus obvious PII fixtures. **Report-only** — list each hit with its §12 proper-home routing in the
     migrate plan; never auto-delete, never auto-rewrite git history. A committed secret additionally
     needs **rotation** (removing the file from the tree doesn't un-leak it) — surface that as an
     owner-action, not something migrate does. Purging the secret from git history is out of scope; point
     the user to the host's security process.
2. **Plan** — for *each* existing doc, propose one action: **keep · reformat · relocate · split ·
   index · archive · consolidate · retire · leave (out of scope)** — with its lean-flow target and a
   one-line why. Present the whole plan as text, then raise the approval and every ruling it needs as
   an `AskUserQuestion` popup, each with a recommended answer; **wait for approval**. Never start rewriting
   before the human signs off.
   - **Headless (no approval can arrive)** — you are headless when there is no ask channel: probe it
     (`ToolSearch select:AskUserQuestion` → *no matching deferred tools* means unregistered, and under
     `dontAsk` any prompting call is auto-denied). Verify before concluding either way; an interactive
     session asks by popup and waits, and that is correct. Once verified, waiting is not an option and neither is
     deciding, so the halt is *recorded* before it happens: write the proposed plan and what it waits on into a
     `/handoff` doc (there is no sprint file at this entry point) and name the unblock condition —
     "owner approves the per-file plan". Then halt. A prose-only "waiting on your approval" ends the
     session with **no artifact that migrate ran at all**, which is what an overnight owner wakes up
     to: the safety property held, and nothing recorded that it did (TD-017 · night-run.md Part 0).
   - **Outside consumers** — a grep finds only the links inside the repo; another repo, CI configured elsewhere, a
     scheduled job or an agent config with a hardcoded path breaks silently when a path stops resolving. So, in the
     plan-approval popup, ask **once** which plan items have such a consumer, for every item after which an old path
     no longer resolves (relocate, archive, consolidate, split, retire, `TODO.md` removal, evidence-folder moves).
     The grep cannot show that no outside consumer exists, so never recommend "none" from it: recommend that the
     owner check each listed path. The one question asks the owner to confirm the remaining paths clear, or to name
     each path with an outside reader (marking which readers are **critical**) and each path they don't know about.
     A path is "none" only when the owner confirms it clear. One left unanswered, or named as not known, is reported
     as **unknown**, never as clear, and holds like a critical one. A path with a critical or unknown reader stays at
     its old location until the owner confirms a coordinated change or a compatible transition (for example a stub
     left at the old path); an owner-action line alone does not release it. For a path with a named, non-critical
     reader, plan approval does not approve its move: a second round asks per item, **hold** (recommended: it stays
     where it is) or **move**, and a move adds an owner-action line to the report naming each consumer to update. A
     partly held consolidate or split holds as a whole. A critical or unknown reader of `TODO.md` pauses a v1
     conversion before its first write, because a held removal would leave the layout mixed: the report names the
     owner action that resumes it. A named, non-critical reader of `TODO.md` does not hold it: the removal proceeds
     and carries the owner-action line. An owner who confirms every path clear answers this one question and no
     more. Headless, the question goes into the `/handoff` plan with its unblock condition, never assumed "none".
     Nothing persists: a re-run asks again.
   - **Profile pass** and **Preserve inventory** (both below) — the plan carries the profile as **apply** items,
     approved with the plan; it adds sections and changes no existing text, so it is never listed DEFERRED. In a run
     that has an inventory, an inventory item may only be **kept**, **relocated** or **archived**, content
     unchanged. A reformat, split, consolidate, rich-ADR conversion or retire proposed for one (including the
     `DECISIONS.md` and decision-notes rows of the mappings below) is listed **DEFERRED**, not applied — the
     owner can run it later as a separate, explicitly approved change.
3. **Apply incrementally** — preserve **content**; change only format / placement / wiring. Update
   cross-references so the loop works (`DECISIONS` index ↔ `docs/adr/`, sprint `status: active` + `## Members`,
   `/prime` read-order). Flag anything ambiguous instead of guessing.
   - **After each relocate/rename**: `grep` the old filename/path across the repo and fix every inbound link before moving to the next file.
   - **After each apply action** — compare the inventory (§ Preserve inventory); the first difference stops all further writes.
4. **Verify** — `/prime` reads cleanly, no dangling references, ADR index resolves, every sprint `## Members` id resolves to a task file — a genuinely missing one is an owner-action in the report, not a failed run (§ v1 → v2, by-reference sprint).
   Verify by reading and grep only: never run the repo's build, test suite or generators, which can rewrite
   files outside the plan. A check that needs a runnable tool, and any gate the repo's DoD asks for, is reported
   unrun, for the owner to run.

## Profile pass (Plan/Apply — repo without the profile)

Adds the site-specific profile. It reuses init's procedure by pointer
(`${CLAUDE_SKILL_DIR}/references/init.md`) — do not restate it: **step 1** scan (Stack · Conventions in
use) · **1b** business evidence · **1c** question sets · the **step-3** business and conventions rounds + Standards question ·
the **step-5** citation rule. On entry from init 1d, reuse its already-gathered step 1/1b/1c inputs,
without re-scanning them; migrate's own Detect → Plan → approval still runs. Migrate's deltas only:

- **Targets** — `## Stack` (`docs/architecture/overview.md`), `## Conventions in use` and optional `## Standards adopted`
  (`docs/development/coding-standards.md`), and Business goal · Main flows · Invariants · Quality attributes ·
  Non-goals (`docs/product/requirements.md`). First milestone is init-only, not part of this pass. A repo whose
  `CONTEXT.md` / `CLAUDE.md` already carry the spec still gets `requirements.md`: each topic they settle is
  written as its heading plus a one-line `(from <path> § <heading>)`, never a copy and never "nothing added"; only
  the rest is asked.
- **Existing target file** — add the missing headings as **new** sections; never rewrite, reorder or reword
  existing text. **Absent** — create it from its template; coding-standards only when the repo has code (init's
  row).
- **Standards adopted** — keep an existing section verbatim and do not ask again, even if checks are undecided.
  Otherwise reuse init's Standards question and the citation rule below; a standard still without checks
  reads `checks: not decided yet (owner, migrate)`, with the citation on `checks` itself.
- **Heading match** ignores case and a trailing ` [CUSTOMIZE]`. Except for Standards adopted, a target section whose body is only template
  placeholders or a `Not decided yet (owner, …)` line is present-but-unfilled: the pass may fill it, asking that
  topic again. If another section in the same file already
  covers a topic (e.g. `## Problem` for Business goal, `## Non-functional requirements` for Quality
  attributes) **and passes init step 1b's settled test** (a heading naming the topic with real content, or a
  sentence stating it — a placeholder-only section never settles), add nothing and report the topic
  `settled (<path> § <heading>)`. Partial profile → add only
  the missing targets; all targets present → deltas only (§ Re-run).
- **Cite, don't copy** — a fact already in an existing doc is cited `(from <path> § <heading>)`. Answers given
  here cite `(owner, migrate)` for an edited or described answer, `(owner, migrate; suggested)` for an
  accepted suggestion, or `(owner, migrate; drafted from <path> § <heading>)` for an accepted evidence option.
  `checks:` stay owner-only and cite `(owner, migrate)`, never `suggested`.
- **Own home** — an existing section elsewhere that overlaps (e.g. a stack list in `CONTEXT.md`) stays
  untouched; propose a **consolidate** plan item, not applied in this pass.
- **Rounds** — the business and conventions rounds run after the plan is approved (no tier popup); ask only
  what nothing settles. Headless is unchanged: park with the plan; nothing is written.
- **Suggestions** — reuse init step 3's **Suggested option**, including its reviewer, slot and headless rules,
  for open business topics, conventions questions and Standards where it fires; First milestone stays init-only.
- **Report** — every profile topic (Stack, Conventions and optional Standards adopted included), labelled with exactly one of
  `settled (<source>)` · `asked (answered)` · `asked (not decided yet)` · `skipped (none)` for standards declined, in those words.
  Standards adopted whose every named standard lacks checks is `asked (not decided yet)`.

## Preserve inventory (backup before Apply, compared after each action)

**Backup point first.** In a git repo the working tree must be clean: ask the owner to commit first, never
commit for them. Without git, copy every inventory item to a backup folder **outside** the repo and report
its path.

**Record** on every run that applies anything (no Apply → no inventory), before the first write, item → sha256, and write that list to a file **outside** the repo
(report its path) so a second party can recompute. Hash input: LF line endings, trailing whitespace stripped
per line, trailing blank lines trimmed. Population:

- every file under `docs/adr/` — the whole file;
- every `docs/DECISIONS.md` row — each table data row (not header or separator) or list item, by its text;
- every requirements file — a doc whose path, folder included, names requirements / PRD / product / acceptance
  (so every file under `docs/prd/` or `docs/product/`; never the root `README`) — the whole file; if the profile pass adds sections to it, instead the preamble before the first
  heading, the section order, and each pre-existing section's heading text + body (a placeholder-only
  section is not adopter content — excluded, so filling it never trips the compare);
- every epic (`EPIC-*.md` under `docs/epic/`, `archive/` included) — the line set under a heading matching
  "Closed when" (case-insensitive).

An empty population reports 0/0.

**Compare after EACH apply action.** Each item is byte-identical (as hashed), or moved/archived by an approved
plan item with content unchanged. One exception: when an approved relocation requires updating a link
inside an inventory item, the edit is allowed only if the item differs from its recorded text solely in that
link target; re-hash with the old target substituted back, report it as "link updated", and continue. The
first other difference stops all further writes: report it item by item,
with how to restore from the backup point. No automatic rollback — the owner decides. Also check that every
pointer migrate wrote resolves (path and `§ heading` exist) and report the inventory counts before and
after. The profile pass never consolidates or moves an inventory item.

**Output rule** — nothing migrate writes into the adopter repo contains a path that resolves into the
plugin's own directory (`${CLAUDE_SKILL_DIR}`, the plugin's `skills/`, `references/`); the adopter's own
paths (e.g. `docs/references/x.md`) are fine.

## Re-run (update sync — report-only)

migrate is **re-runnable**. On a repo already adopted, re-running it (e.g. after a plugin update)
switches from adopt to **sync**: detect what changed in the lean-flow *standard / templates* since
adoption and **report the deltas** — new template sections, changed doc shape, new conventions/wiring —
as a per-item plan, exactly like first adoption. Guarantees:

- **Idempotent** — nothing changed upstream → a no-op ("already current"); no churn, no diff.
- **Report-only, never clobber** — the sync **never auto-writes over an existing doc**; it surfaces
  each delta for the user to apply or skip under the same plan → approve → apply gate. A user's edits to
  their own docs are never overwritten — their content is theirs; only *their* approval applies a change.
- **What it compares** — the current plugin's standard/templates against the repo's docs' current
  *shape/convention* (a doc missing a new template section, an outdated wiring pointer), **not** the
  user's prose. Structure drift is flagged; wording is left alone.

A repo adopted before `## Standards adopted` existed sees a missing optional template section as a delta; applying it asks the Standards question, and `none` skips the section.

### Typed work items, bug items and evidence (spec 0.19.0, ADR-056)

A repo adopted before work items were typed has untyped tasks and may keep bug material and verification captures in folders
the standard did not place. The sync brings it across without rewriting it:

- **Untyped tasks read as `feature`.** The sync never adds `type: feature` to a task; it reports the optional `type:` field, the
  evidence row (`docs/work/evidence/TASK-NNN/`) and the business-facts row (`docs/product/business-notes.md`) as standard deltas.
- **Bug material is proposed as bug items, one proposal per item**, each applied only on approval:
  - an existing task that describes a defect (its title or body names a bug, a regression or a wrong result) → `type: bug` added;
    its text stays as written, and the bug sections it lacks are listed for the owner, never invented;
  - an ad-hoc bugs folder (`docs/bugs/`, `bugs/`) or a committed `BUG-*.md` → evidence of the task that cites it, or, when no task
    does, a new `type: bug` item (id derived as `/task-decomposer` derives it) holding what the file says;
  - a verification-capture folder (screenshots, captured JSON, a review README) whose README or tasks cite task ids → evidence of
    those tasks; a folder no task cites stays where it is and is listed, never guessed onto a task.
- **Moves keep history and links**: `git mv` (a plain move without git) into `docs/work/evidence/TASK-NNN/`, every live link to the
  old path updated in the same apply; a `.log` file moves as `.txt` (S12).
  Frozen history keeps its old links (changelogs, archived sprints and logs, decided ADRs): a link there still resolves
  through history, and history is never rewritten. A moved README's own relative links are rebased to its new depth.
- **Secrets before anything else**: a file carrying a token, an auth header, a key or a password is flagged and deferred before
  it is moved, copied, quoted or summarised into any item; nothing from it enters a task or evidence until the owner redacts it.
- **Kept, not moved**: a root `BUSINESS-NOTES.md` is the business-facts row's accepted legacy location; it is reported, not moved.
- **Nothing is deleted.** An approved run changes only what was approved; every other file is left byte-identical.

## Surgical rules

- **Never delete pre-existing content silently** — reformat/relocate/archive it, or surface it and ask. Content is the user's; format is ours. The **only** sanctioned deletion is `retire`-by-hard-delete, and only on **explicit per-item approval** (below) — never a batch "delete all".
- WHY/WHERE only — if a migrated doc explains HOW, that line moves to a code comment (STANDARD §5).
- **Out-of-scope artifacts stay untouched + noted** — anything lean-flow doesn't own (adlc-flow's ADLC artifacts, app-specific docs, generated files). Don't "tidy" them.
- One doc at a time; show the before→after shape for each.

## Consolidate & retire (the clean sweep)

Adoption isn't only alignment — a long-lived repo accrues dead and duplicated docs. Two actions clean
that up, both **HITL and per-item** (never silent, never batched):

- **consolidate** — two+ docs cover the same ground → merge into one canonical file, fold in any unique
  content, fix inbound links to point at the survivor. Nothing is lost; the duplicates collapse.
- **retire** — a doc is dead (orphaned · superseded · contradicted by current code). Default is
  **archive** (move → `docs/archive/`, content intact). **Hard-delete is offered only when the user
  explicitly approves that item** — the one sanctioned deletion; git keeps the history regardless.

Detection (step 1) is heuristic — duplicate-content match · inbound-link graph · `last_updated` age ·
code contradiction — and only ever **proposes**; the human decides consolidate vs retire vs keep.

## Placement — relocate to the canonical layout (STANDARD §2, ADR-012)

Applies to **any** source pattern. A relocation is a `git mv` + inbound-link fixes (grep the
filename) — content untouched. Propose these in the per-file plan like any other action:

| Found at | Relocate to |
|---|---|
| `docs/CHANGELOG.md` (pre-ADR-012 lean placement — now legacy) | `CHANGELOG.md` (root — **direction reversed from before ADR-012**: root is now canonical, always-core; `docs/CHANGELOG.md` is the legacy source `/prime` still matches second) |
| `LEARNINGS.md` (root) | `docs/LEARNINGS.md` |
| `DECISIONS.md` (root) | `docs/DECISIONS.md` (stays the thin index; ADRs already `docs/adr/`) |
| `ARCHITECTURE.md` (root) or `docs/ARCHITECTURE.md` (pre-ADR-012 lean placement) | `docs/architecture/overview.md` |
| `SETUP.md` (root) or `docs/SETUP.md` (pre-ADR-012 lean placement) | `docs/development/setup.md` |
| `DEPLOY.md` / `deploy/` (root) or `docs/DEPLOY.md` (pre-ADR-012 lean placement) | `docs/deployment/deployment-guide.md` — **split out** any rollback-specific content into `docs/deployment/rollback-guide.md` (present source) rather than folding it into the guide |
| `CONTEXT.md` / `CLAUDE.md` (root) | `.claude/CONTEXT.md` / `.claude/CLAUDE.md` |
| `README.md` · `TECH-DEBT.md` | stay at root (front-door · daily working files) — never relocate |

## Legacy-lean layout → TemiDev layout (ADR-012 re-run)

A repo already adopted under the **pre-ADR-012 lean standard** — `docs/ARCHITECTURE.md` ·
`docs/SETUP.md` · `docs/DEPLOY.md` · `docs/CHANGELOG.md` — is not stale or wrong; `/prime` still
matches all four (legacy, second). It gets a **relocation proposal on its next `migrate` re-run**,
exactly like any other re-run delta (see "Re-run" above): report-only until approved, never
auto-applied.

| Legacy-lean file | Proposed relocation | Note |
|---|---|---|
| `docs/ARCHITECTURE.md` | `docs/architecture/overview.md` | content untouched; split into siblings only if already past the 150-line cap |
| `docs/SETUP.md` | `docs/development/setup.md` | content untouched |
| `docs/DEPLOY.md` | `docs/deployment/deployment-guide.md` | split out rollback content → `docs/deployment/rollback-guide.md` if present |
| `docs/CHANGELOG.md` | `CHANGELOG.md` (root) | **direction reversed** — root is now canonical; propose moving *up*, not down |

Same guarantees as any sync re-run: **propose → approve → apply**, never clobber an existing
canonical file, and `git mv` + inbound-link fixes only — content is never rewritten by the move
itself.

## Known mappings — dev-flow / adlc-flow → lean-flow

| Existing | Action | lean-flow target |
|---|---|---|
| `DECISIONS.md` (single ADR log) | split + index | one rich ADR per file `docs/adr/ADR-NNN-<slug>.md` + `docs/DECISIONS.md` as the index |
| `docs/codemap/CODEMAP.md` (3-tier) | fold + drop | structure into `docs/architecture/overview.md`; lean-flow has no codemap |
| `.claude/CONTEXT.md` (dev-flow vocab · gates · agent roster) | reformat | lean-flow `CONTEXT.md` (loop · gates · modes · roster) |
| `.claude/CLAUDE.md` | reformat | `CLAUDE.md.template` shape (Behavioral Guidelines incl. concise-reporting) |
| sprint files | reformat | `SPRINT.md.template` (Retro → §10 routing) |
| `TODO.md` | reformat | one task file per row in `docs/work/<status>/` — mapping in § v1 → v2 work-item store; a § Tech Debt inside it **splits out** (next row) |
| tech debt inside `TODO.md` (or an ad-hoc debt list) | split + relocate | root `TECH-DEBT.md` via `TECH-DEBT.md.template` — `TD-NNN` rows move verbatim |
| `CHANGELOG.md` | keep / align | Keep-a-Changelog; sprint-close feeds it |
| ad-hoc deploy doc · `deploy/` · `RELEASE.md` | reformat + relocate | `docs/deployment/deployment-guide.md` via `deployment-guide.md.template` (operational runbook; code-HOW → comments); split rollback steps → `docs/deployment/rollback-guide.md` via `deployment-rollback.md.template` |
| research · spike · decision write-ups · `notes/` | reformat | `docs/research/<slug>.md` via `RESEARCH.md.template` (desk synthesis → feeds an ADR) |
| `graphify-out/` + graphify mentions | **flag, don't delete** | lean-flow no longer integrates graphify (on-demand only) — note it's inert under the loop; leave the artifact, offer to clean the mentions, **never auto-delete** |
| existing `LEARNINGS.md` lacking `related:` | keep as-is | the `related:` field is **optional + additive** — never backfill; entries without it stay conforming |
| `docs/bugs/` · `bugs/` · committed `BUG-*.md` · bug-flavoured tasks · verification-capture folders | **propose** | `type: bug` items and `docs/work/evidence/TASK-NNN/` — § Typed work items, bug items and evidence |
| `agents/`, `hooks/` | **flag, don't delete** | lean-flow ships none — the loop dispatches built-ins; tell the user these are now inert under lean-flow |
| adlc-flow `HYPOTHESIS.md` · `EVAL-SUITE/` · `GOLDEN-DATASET/` · `OBSERVABILITY.md` … | **leave untouched + note** | out of lean-flow scope (those are adlc-flow's domain) |

## Generic existing docs (no dev-flow/adlc-flow)

- Existing `README` → align to `README.md.template` sections; keep the content.
- Existing architecture / design doc → `docs/architecture/overview.md` format (`architecture-overview.md.template`).
- Existing deploy / release runbook → `docs/deployment/deployment-guide.md` (`deployment-guide.md.template`) + `docs/deployment/rollback-guide.md` (`deployment-rollback.md.template`) if rollback content exists; keep the steps, move code-HOW to comments.
- Existing research / spike / decision write-up → `docs/research/<slug>.md` (`RESEARCH.md.template`).
- Existing decision notes / ADRs (any shape) → rich `docs/adr/ADR-NNN-<slug>.md` + `DECISIONS.md` index.
- Existing changelog → keep; align to Keep-a-Changelog if it diverges.
- Existing backlog / issues file → one task file per item in `docs/work/backlog/` (§ v1 → v2 work-item store for the field mapping).
- Existing `CONTEXT`/`CLAUDE`/agent-instruction file → lean-flow `CONTEXT.md` / `CLAUDE.md` format.
- Existing bug notes, bug screenshots or verification captures → proposed as bug items and evidence (§ Typed work items, bug items and evidence).
- **Unrecognized docs** → leave untouched, list them, ask where they belong (don't force a mapping).

## v1 → v2 work-item store (2.0)

Carries a v1 `TODO.md` (Backlog + an active sprint's Plan) onto `docs/work/<status>/
TASK-NNN-slug.md` (schema: `docs/work/README.md`, `ADR-045`, `ADR-046`). **Agent-run procedure —
no Bun/TS script ships to consumers** (ADR-043's consumer contract); an agent reads this section
and performs the steps by hand, same plan → approve → apply gate as any other migrate action.
Detection that gates entry to this path is existence-only (`TODO.md` present / `docs/work/`
present — `SKILL.md` § above); this section is what runs once that gate has already let a v1 or
mixed tree through.

**WHY.** The hard cut (ADR-046) makes `migrate` the only 2.x path onto the store — every other
queue skill refuses a v1/mixed tree by name. **WHERE.** `docs/work/<status>/TASK-NNN-slug.md` per
task; `TODO.md` itself, once empty of tasks.

### Field-by-field mapping

| v1 (`TODO.md` Backlog row) | v2 frontmatter / section | Note |
|---|---|---|
| `TASK-NNN` (the row's id) | `id:` + filename `TASK-NNN-kebab-slug.md` | id never changes |
| title (after the em dash) | `title:` + filename slug | kebab-case the slug, `[a-z0-9-]` only (apostrophes dropped, not hyphenated) |
| which `### P0`–`P3` heading the row sits under | `priority:` | `P0`/`P1`/`P2`/`P3` |
| `[size: X]` | `size:` | verbatim |
| `[risk: X]` | `risk:` | verbatim |
| `[HITL]` / `[AFK]` tag | `autonomy:` | verbatim |
| `class:` | `class:` | verbatim; if absent, flag in the plan — never guess |
| `tier:` | `tier:` | verbatim; if absent, flag in the plan (ADR-029: declared, never inferred) |
| `authority:` | `authority:` | verbatim |
| `origin:` | `origin:` | defaults `manual` if absent |
| `state:` | `state:` | defaults `ready` if absent (an undecorated Backlog row is assumed ready) |
| `depends-on:` | `depends-on:` | prose list → array; `none` → omit |
| an `EPIC-NNN` cited in `tracker:` | `epic:` | set only on an explicit citation — never inferred from theme/wording |
| — | `sprint:` | absent for a pure-Backlog row (see Plan mapping below) |
| `done-when:` prose | `## Done when` | one `- [ ]` per criterion (split on `;`/numbered clauses if the prose itemizes more than one; otherwise a single box); starts unticked — a Backlog row has no Plan tick state to inherit |
| `why:` | `## Why` (optional) | prose, verbatim |
| `touches:` | `## Touches` | bullet per item |
| `assumes:` | `## Assumes` | prose/bullet, verbatim |
| `tracker:` | `## Tracker` | bullet per item, verbatim |

Prose is carried **verbatim** — never re-capitalised or re-punctuated. Any v1 field the table does not
name (`pair-with:` · `carried:` · `guardrail:` …) → a `- key: value` bullet under `## Tracker`; free prose
under the row → `## Why`. "Verbatim" in the table's Note column means the *value*; the field-shape rules below decide the rest.

**Field-shape rules** (each one was an agent stop on the first run; owner-ruled, SPRINT-111):

1. **Enums are plain.** Frontmatter carries the bare value only (`class: execution`, `tier: G`; `tier:G(x)` with no space is the same field). Any inline `# comment`,
   trailing qualifier or parenthetical moves **verbatim** to `## Why` as a `- <field>: <text>` bullet (to `## Assumes` where
   the text is an assumption).
2. **Missing `class:` / `tier:` / `authority:`** → flag the row in the plan; the owner supplies the value before apply. The
   file is **withheld** until then — never guessed, never defaulted (the post-write checklist in § Verification enforces it).
3. **Slugs are full.** Use the whole slug the title rule produces — never shortened to task-file.md's ≈6 words. On Windows a
   long slug can exceed `MAX_PATH` (260) with the repo path; the owner shortens it by hand, migrate does not.
4. **No `done-when:`** → one placeholder box, flagged for the owner. Prefer a box written from the row's own text with the owner's
   approval; otherwise `- [ ] TODO: owner`.
5. **Lettered clauses** — a `done-when:` written `(a) … ; (b) … ; (c) …` (also `(A)` and `a)`) → one `- [ ]` box per lettered
   clause, label and clause text kept verbatim, each clause its own box.
6. **`depends-on:` with a qualifier.** Omit the field **only** for a qualified `none` (`none — but …`). An id list with an
   annotation (`TASK-1 — after its rollout`) keeps its ids in the array. Either way the annotation moves verbatim to one
   `## Assumes` line `- depends-on: <original value>`. A bare id list or bare `none` needs no line.
7. **`state: needs-info`** → add `- **open:** <the question, from the row's own text>` to `## Assumes`.

### Plan-task mapping (active sprint)

**By-reference sprint — skipped.** A sprint file with a `## Members` section is by-reference: its
members already live in `docs/work/`, so its `### Tn` are **not mapped** (they hold sprint-scoped meta,
never a DoD). Resolve each member **by id in any status folder** — a `## Members` path whose file moved
folder (`todo/` → `done/`) is found, not missing. Only an id with no file in any folder is reported in the
plan; that is an **owner-action in the report**, not a migration failure: success does not depend on it, and the sprint stays skipped either way. Member files are
**never written or modified**: the run leaves every pre-existing `docs/work/**` file byte-identical.

Each `### Tn — title `[size · risk · class · HITL · Jn]`` block in the sprint file's § Plan:

| Plan element | v2 field |
|---|---|
| `Cites:` naming a `TASK-NNN` | that id (filename + `id:`) — **a `Tn` naming none gets the next free id**, derived as the max in use across `docs/work/**` with `evals/fixtures/` and `.claude/worktrees/` excluded (never incremented from memory) |
| `[size · risk · class · HITL · Jn]` | `size:` · `risk:` · `class:` · `autonomy: HITL` · `authority: Jn` |
| `Layers:` | `## Touches` |
| `Depends-on:` | `depends-on:` |
| `Cites:` (the rest) | `## Tracker` |
| the sprint's `sprint:`/`epic:` frontmatter | `sprint:` / `epic:` on the task file |
| each DoD `- [ ]`/`- [x]` line | one `## Done when` box, **tick state preserved exactly** |

**Status folder** (readiness `state:` stays a field, never a folder — `docs/work/README.md`):
a Backlog-only task → `backlog/`. A Plan task → `todo/`, unless every one of its mapped
`## Done when` boxes is ticked, in which case → `done/`.

**Plan-only task (no Backlog row) — the common v1 case.** A v1 `TODO.md` has a promoted task
*leave* the Backlog, so a `Tn` citing an id with no matching Backlog row is normal, not an error.
Nothing in the Plan block supplies `priority:`, `state:`, `origin:` (or `tier:`, unless the `Tn` declares
one) — the Plan carries no P0–P3 tier, no readiness, no filing provenance. These fields have **no v1 source** for a Plan-only
task: list them in the migrate plan for **owner input**, exactly like an absent `class:`/`tier:`
above — **never guessed, never defaulted.** (Only when the id *also* has a Backlog row — the
overlap case below — do `priority:`/`state:`/`origin:` come from that row as usual.) The file is
not written until the owner supplies them; an unanswered one is the same kind of open item a
missing `class:`/`tier:` already is.

Only an **active** sprint is read this way — a closed/archived sprint's Plan is never migrated
(an archived sprint file is never rewritten).

### Overlap rule

A `TASK-NNN` present both as a Backlog row and as a Plan `Tn`'s `Cites:` becomes **one file**, not
two: the Plan mapping wins wherever the two disagree — DoD tick state, `class:`/`tier:`/
`authority:` (frozen at G2), `sprint:` set — and any Backlog-only field the Plan block doesn't
restate (`why:`, `assumes:`) is filled in from the Backlog row. Producing two files for one id is
a defect, not a variant. **This rule decides what content to generate — it runs before checking
whether a file already exists.** What happens to an existing file is the next rule's job, not
this one's.

### Resume / conflict rule (and precedence between the two rules above)

Once the overlap rule has decided what content an id *should* have, check `docs/work/**/
TASK-NNN-*.md` by id (any status folder) before writing anything:

- **No file exists** → write the mapped content. This is the common case (a fresh id).
- **File exists, content identical** to what this mapping would produce → **skip, not rewritten**
  — this is what makes an interrupted run resumable: re-running it lands on the same tree.
- **File exists, content differs** → **report the conflict, never overwrite.** The file is left
  exactly as it stood.

**A reported conflict is not auto-resolved by reporting it.** It is shown to the owner in the
migrate plan as a per-file delta (what the mapping would write vs. what is already there) with
**three choices**: **apply the delta** (write the mapped content, replacing the existing file) ·
**keep the existing file** (the mapped content is discarded, the id is considered settled as-is) ·
**edit by hand** (owner reconciles the file themselves outside migrate). The id stays
**unresolved** until the owner picks one — migrate does not guess, and does not treat "reported"
as "done."

A run killed mid-way and re-run therefore reproduces the same final tree: every id already
written is a no-op, every unresolved conflict is reported again identically, and everything after
the kill point that has no existing file still gets created.

### `TODO.md` removal + non-task prose disposition

A critical or unknown outside reader of `TODO.md` pauses the whole conversion before its first write (§ Outside
consumers, above). Otherwise `migrate` **removes `TODO.md`** only once **every** Backlog row and every Plan `Tn` resolves to a
file with no open conflict — written this run, or already present with content the mapping agrees
with. **An id still sitting at a reported, owner-unresolved conflict blocks the removal entirely**
— `TODO.md` stays exactly as it was, unpruned, until that last conflict is chosen one of the three
ways above. (Owner ruling, superseding an earlier "tombstone" design — a tombstone would itself
classify as `mixed` and be refused by every other 2.x skill, ADR-046 — but "no tombstone" is not
"remove unconditionally": a blocked removal is not a tombstone, it is the run not being done yet.)
Non-task prose in `TODO.md` — the ownership header, the "how to use this file" blurb, the
Active-Sprint pointer block, any "Standing facts" narrative, section headings — is **never
silently dropped**: list each block in the migrate plan with a proposed disposition
(`relocate: <target>` or `drop`) and apply only on the owner's per-item approval, same as any
other `retire`/`consolidate` action (§ Surgical rules above). A later 1.x write that recreates
`TODO.md` makes the tree classify `mixed` again — `/prime` reports it, and a `migrate` re-run
ingests the stray task.

### Verification (run every time, plan and apply alike)

- **Required-field checklist, after the write (mandatory; in plan mode, against the planned set).** Apply mode: open every `docs/work/*/TASK-*.md` this run wrote.
  Plan mode: no file exists yet, so check the planned frontmatter of each file the run would write. Tick, per file:
  `id` · `title` · `priority` · `size` · `risk` · `autonomy` · `class` · `tier` · `authority` · `origin` · `state` are each present **and non-empty**, and `id` equals the id in the filename.
  A file failing any tick is **withheld**: delete it from the write set (apply: remove the file this run just created),
  name it in the report with its missing fields, and raise its owner-input row — never left on disk, never defaulted.
  A withheld id is `pending` below. Run it by reading the files, not by trusting the write step's own account of them.
- **Id set, diffed both ways.** `meant` = the id of every Backlog task **row header** (`- [ ] TASK-NNN — …`; an id merely
  mentioned in prose never counts) + every by-value Plan `Tn`'s `Cites:` id + each id newly allocated this run, taken before the
  run (by-reference sprints contribute none). `output` = the ids of store files that exist after the run and did not exist before it —
  derived from the store, never from `meant`. `kept` = `meant` ids that already had a file before the run and still do: identical
  (resumed) or differing with the owner's "keep the existing file" choice; Preservation holds for them. `replaced` = `meant` ids whose
  differing pre-existing file the owner approved replacing ("apply the delta"); reported, and the only files Preservation exempts. `pending` = `meant` ids with
  no file yet (withheld for a flagged field, or at an unresolved conflict) — listed in the report, never an inequality. Require
  `output ⊆ meant` (a stray id is a defect) and `meant = output ∪ kept ∪ replaced ∪ pending`; a count alone proves neither. A pre-existing store
  file outside `meant` (a by-reference member, an unrelated task) is none of the five; Preservation covers it.
- **Ticked-box count, before vs. after.** Sum of `- [x]` under every by-value Plan `Tn`'s DoD (before) must
  equal the sum of `- [x]` under `## Done when` across the files those `Tn`s mapped to (after,
  including resumed files whose count was never touched by this run). A mismatch on a *resumed*
  file (pre-existing content this run correctly left alone) is reported, not silently passed —
  it means that file's tick state and the Plan's tick state have already drifted apart, a fact
  worth surfacing even though fixing it is outside `migrate`'s write path (never-overwrite still
  holds).
- **Preservation.** Every `docs/work/**` file present before the run is byte-identical after —
  by-reference members and any other pre-existing file. (A run may only add files, or — on an owner's
  explicit "apply the delta" — replace a conflicted one: exactly the `replaced` ids, nothing else.)
- **Re-run is report-only.** A second run against an already-migrated tree produces zero writes
  and zero new conflicts (`git status` clean) — every id resolves to "already present, identical."
