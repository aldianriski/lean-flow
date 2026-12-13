# Sprint by reference — promote, the freeze, close

A v2 sprint (`docs/work/` store) **references** its member task files; it never copies them. Each
task's DoD lives in exactly one place — the member file's `## Done when` — so there is no second copy
to tick, mirror or drift (ADR-047). This file is the procedure behind the Sprint lifecycle table
and the Execution flow's writing step.

## Writing docs and commits

Use STANDARD §2's canonical placement. Pass generated prose through `/humanizer` embedded mode
(template or existing doc = voice sample) → `${CLAUDE_SKILL_DIR}/references/humanize-pass.md`, then
enforce the line cap and ownership header on every file touched. Every commit this skill composes
(promote, close) passes the same way, format `plain` → the humanizer skill's `references/embedded.md`
§ Commit messages and PR bodies.

If the project maintains a generated knowledge index, regenerate it **once after writing
metadata-carrying docs** (LEARNINGS · ADR · research), and include it **in the same commit as those
docs' content**. It is a derived view, never hand-edited (lean-flow itself:
`sh scripts/gen-index.sh` → `docs/knowledge-index.md`).

## Promote by reference

1. Pick the `state: ready` tasks from `docs/work/backlog/` (governance review and size-check first, as
   the lifecycle row says).
   **A dependent may join with its blockers.** A task still `blocked` may join too, with no state change, only when at
   least one task in its `depends-on:` actually joins this same sprint, every other open one (not yet in `done/`) joins
   too, and its file carries no open `blocked-by:` condition. A condition is ruled met only by `/triage` or the owner,
   who then re-states the task; until then it keeps the task out, even when every `depends-on:` task is done. A
   predecessor in `cancel/` is re-assessed, never assumed delivered: the dependent stays out until it is re-stated. Its Plan block's
   `Depends-on:` names those blockers, which places it in a later **wave** (topological rank, not a runtime barrier):
   a dependent starts once its own blockers are done and merged and ownership predecessors have committed, per `orchestrator/references/sprint-bulk-run.md` § Runtime. A blocker that is open but not joining (still in another sprint's
   `todo/` to `review/`, or left in the backlog) keeps the dependent out. If a blocker fails or is scoped out mid-sprint,
   each dependent waiting on it leaves the same way, by its own `scope-change` entry.
2. **Move** each member `backlog/ → todo/`. The git case: `git mv`, all moves in **their own commit** — a
   status change never shares a commit with a content edit (ADR-045). With no git: plain file moves.
   Git-less mode is detected, never declared: `git rev-parse --git-dir` fails at the repo root (ADR-054).
3. **Stamp** each member's frontmatter `sprint: SPRINT-NNN`, and write the sprint file from
   `templates/SPRINT.md.template`:
   - `## Members` — one path per member file, by reference.
   - `## Plan` — one `Tn` block per unit of work carrying **only sprint-scoped meta**: the header
     meta (`size · risk · class · HITL|AFK · J-class`), `Layers:`, `Depends-on:`, `Cites:` (naming
     the member `TASK-NNN` it delivers), one to three lines of WHY, and `**Acceptance:**`. **No DoD
     checkboxes** — those are the member file's, and a copy here drifts, because only one of the two
     ever gets ticked.
4. Render the sprint's Execution Log (`docs/sprint/logs/SPRINT-NNN-<slug>.md`, from `templates/sprint-log.md.template`) with the
   `promote` entry carrying the signed governance checklist, then commit the stamp + sprint file + that log as `sprint(N): plan locked`, then record **that commit's sha** as
   `plan_commit:` — the first commit in which both the Plan and the stamped members exist.
   **With no git** there is no commit: write each member's `## Done when` verbatim into the `promote` entry
   (one block per member, headed by its TASK id) and set `plan_commit: none (no git)`; sign the batch gates
   as `gates_signed: G1,G2 @ <YYYY-MM-DD>`. § Without git.

5. **Offer execution after promotion succeeds** — use `orchestrator/references/mode-choice.md` for the entry facts, recommendation and attended probe. Attended → mode popup, recommended first with reasons and **Stop here** last; return `<mode>` / `stop`. An explicitly named mode skips this chooser. Standalone invokes `/orchestrator <mode>` once; under flow/orchestrator, return to that caller to invoke it. Stop keeps the sprint promoted and ends the chain, nothing run. Unattended/headless → one `Next:` recommendation only, no execution. On the delegated path the worker returns `ready` after step 4; its coordinator owns step 5.

## What `plan locked` pins — the freeze

`plan_commit` **is** the frozen snapshot. No hash or copy is stored beside it: git already holds every
member exactly as approved, at that commit. What is frozen is each member's `## Done when` **text**:

- **Not an edit:** ticking a box (`[ ]` → `[x]`) and the ` ✓ <evidence>` a tick appends (placement: step 4) · moving the
  file between status folders · a `## Amended <date>` section (it sits outside `## Done when`) ·
  frontmatter changes · line endings.
- **An edit:** any other change to the `## Done when` body — a box added, removed or reworded.

**Before any edit to `## Done when`**, append a **`scope-change` entry** to the sprint's Execution Log
(its `logs/` file, or the sprint file's own `## Execution Log`). Its
`### date | scope-change [| summary]` heading uses `scope-change` as the event field. The entry must
be **new since `plan_commit`** and name that TASK id, or name a `Tn` **in its heading** whose frozen
Plan block `Cites:` it. These do not count:
- a prose mention of the id under another event;
- an entry inside an HTML comment;
- an entry that was already in the log at the baseline.

Use the host's writer when available; lean-flow's own: `bun scripts/lib/record-line.ts scope-change`.

The log is append-only. "New" means **appended after** the baseline's text. If an old entry is
reworded, or the baseline text is no longer a prefix of today's log, that is a finding
(`LOG-REWRITTEN`), and it excuses nothing. The log's frontmatter is metadata, so bumping
`last_updated` is not a rewrite. Naming is lexical: an entry that mentions an id counts as
naming it, whatever the prose around it says. The same holds for the ` ✓ …` tail on a ticked box (placement: step 4).
The reader of the log is the check on both.

**The freeze point is fixed too.** `plan_commit` must be an ancestor of `HEAD` and must already
contain the sprint file. It may be no later than any sign that the sprint had started:
- the sprint file first set to `status: active`;
- the sprint file first listing a member;
- the sprint file first recording a `plan_commit`;
- a member file first stamped with the sprint.

A repair that points it **earlier** is fine. Pointing it **later** is not, and neither is recording it
late, because either one re-freezes the edits in between. Every read at an older commit resolves the
sprint file and its log **at that commit**, so archiving or renaming either file changes nothing. A
log that was not renamed with its sprint is found through its own `sprint:` frontmatter. Create the
sprint file **at** promote. A draft committed earlier that already lists members makes any later
`plan_commit` read as late.

**Membership can change, but only on the record.** A member present at `plan_commit` (on
`## Members` or stamped) that has since left both indices is **scoped out**. That needs a
`scope-change` entry naming it. A task that joins after `plan_commit` needs one too, and its
baseline is the first commit that stamps or lists it, so its later edits need a newer entry.

## Detecting a post-promote edit (plain git — run it anywhere)

1. **Population** — every TASK id on `## Members` (any line shape) or stamped `sprint:` with this
   sprint (`SPRINT-NNN`, `NNN`, quoted, with a `# comment`), read **both** at `plan_commit`
   (`git show <plan_commit>:<sprint file>`) and now. Apply the membership rule above to any id in
   only one of the two.
2. Find each member **by id** in its baseline tree so that folder moves do not matter:
   `git ls-tree -r -z --name-only <baseline> docs/work/` gives the one path whose filename starts
   with `TASK-NNN-`. The trailing hyphen keeps `TASK-36` from matching `TASK-360`.
3. Read it at the baseline (`git show <baseline>:<path>`) and from disk now. **A5 (owner ruling): the
   checker stops modelling inline Markdown — it does not track code spans, so a comment is a comment
   whatever backticks surround it. Wherever the reading is uncertain it takes whichever one produces
   a finding: over-matching a heading only widens a compared section, over-stripping a comment can
   only remove an excuse, and over-including a Members id can only add a member to check — all loud,
   never a silent miss.** So a level-2 heading name is normalized before matching (0–3 spaces indent,
   exactly `## `; every `<!-- … -->` on the line removed, an unclosed `<!--` to end of line; one
   optional closing `#+` run stripped; internal whitespace collapsed to one space; trimmed;
   case-insensitive) — take **every** `## Done when` section this way, still ignoring `## ` lines
   inside code fences (CommonMark: a fence opens or closes only at 0–3 spaces indent; it closes on a
   line of the same character, a run at least as long as the opener's, and nothing but whitespace
   after). **Only the heading boundary is ever normalized — the Done-when and Members BODY stays raw**
   (an edit inside a comment still counts, D1; a commented-out Members id still selects the member).
   A scope-change entry's event field and every id/`Tn` match likewise read the entry (heading and
   body) with every comment span removed, entry-wide, no exception for backticks; an unclosed `<!--`
   removes the rest of the entry. If the sprint's own `## Execution Log` heading is unrecognizable at
   the baseline but recognizable now, that is its own finding (`LOG-HEADING-CHANGED`) — never license
   to treat every earlier entry as new. If there is no `## Done when` on either side, that is a
   finding, never a pass.
4. Compare line by line, ignoring blank lines, trailing space, line endings, the tick state of
   `[ ]`/`[x]` boxes (`-`, `*`, `+` or numbered), and the ` ✓ …` tail that a tick appends at the end of a box's FIRST line (the `- [ ]` line itself). A tail on a
   wrapped continuation line, or on a line of its own, is not that tail: the continuation no longer equals its
   frozen counterpart, or the line count changes, so it is an edit.
5. Equal means the member holds the freeze. Different passes only under the scope-change rule
   above. Otherwise it is an **unlogged post-promote edit**, and the sprint cannot close on it.
6. A member that resolves to no file (or to two) at its baseline or now is itself a finding.

## During execution

Tick the member file's `## Done when` `[x]` as each passes; rewording needs a `scope-change` entry
**before** the edit, per the freeze above. Append `progress` to the Execution Log sibling
(`docs/sprint/logs/`, exists since promote), never edit § Plan (the plan is frozen). Keep `surprise`
recognised for old logs; fold new surprise findings into the task's `progress` entry, retaining the
finding. At each progress entry, derive the Files Changed table's rows from the accepted diff.

## Close by reference

`close` verifies **every member sits in `docs/work/done/` or `docs/work/cancel/`** — it never counts
Plan boxes (there are none to count) — and re-runs the freeze check above. A member still in
`todo/`, `in_progress/` or `review/` blocks close; first finish it, move it to `cancel/` (`git mv` in the git case), or
scope it out (a `scope-change` entry, then its `sprint:` cleared and its `## Members` line removed).

1. After your pre-close verification, **sweep the full session** (Execution Log + any TD/follow-up
   surfaced mid-run but not yet filed). Write the **Retro**, route its buckets (STANDARD §10), and
   append a `close` Log entry pointing to the Retro, without a second narrative. Set `status: closed`.
2. If the sprint carries `epic:`, roll up before committing: complete its § Member sprints row's
   status and *what it contributed*, not a restatement of the theme; re-check the epic's § Closed
   when and close it only when **every** condition is `[x]`. A member sprint closing is not an epic
   closing. The row's sha is filled in step 4.
3. Commit the Retro, routed buckets, `close` entry and `status: closed` together as
   `sprint(N): <summary>` — **one close commit**. Regenerate any knowledge index with its source
   docs in this commit (§ Writing docs and commits).
   **`close_commit` is the sha of this close commit itself**, the commit carrying those four things.
4. **Run §11 retention as one propose→approve pass.** Apply only on owner approval:
   - **Archive:** move the closed sprint → `docs/sprint/archive/` **and its log →
     `docs/sprint/archive/logs/` in the same commit**, adding a line in `docs/sprint/INDEX.md`.
     Write `close_commit` and the epic rollup row's **same sha** in this archive commit, alongside
     the moves and INDEX line. This uses the archive commit close already makes; no record-only
     commit is added. **If archival is not approved in this same pass** (declined, still pending, or
     parked by an unattended run), record the same pin and the epic row's sha right away in their own
     small follow-up commit, so a closed sprint never sits without its pin. Either way the pin commit
     follows the close commit in the same pass, before any gate run.
   - If the rolled-up epic has every member sprint closed **and** every § Closed when `[x]`, move
     it → `docs/epic/archive/`, keep its `INDEX.md` row, and re-base relative links one level deeper.
     Never archive on member-sprint count alone. Verify CHANGELOG rotation links resolve.
   - **Compaction sweep** (periodic, same gate): promoted `L-NNN` bodies → one-line pointers;
     superseded/duplicated research → set `status: superseded`, then move → `docs/research/archive/`
     **only once nothing live still cites it** (§11). Report the measured line delta.
5. **Doc-freshness check:** map Files Changed against §2 update triggers and propose refreshes for
   affected docs (propose→approve, never silent).
6. Then **fixes-only → `/release-patch` (PATCH) · feature sprint → MINOR by hand** (release-patch is
   PATCH-only).

**The rollup is checked, not trusted:** an active epic whose member closed without a row, whose row
carries no `close_commit`, or whose header now predates that close is drift reported by the
promote-time governance review. With no git, there is no commit to make; retain
`close_commit: none (no git) · closed <YYYY-MM-DD>`, and use that date for the archive moves and
INDEX line (§ Without git).

## Without git — the snapshot (ADR-054)

The freeze above is the git case. With no git (`git rev-parse --git-dir` fails at the repo root), the
approved text is a **snapshot in the `promote` entry** and every git step takes a plain form:

- **Promote.** Copy each member's `## Done when` verbatim into the Execution Log's `promote` entry, one
  block per member headed `#### TASK-NNN`; set `plan_commit: none (no git)`. Status moves are plain file
  moves — with no commit to bound them, the move is the record.
- **Tick and close.** Compare each member's live `## Done when` to its block with the normalisation of
  step 4 above (tick state, the ` ✓ <evidence>` tail, line endings ignored). A difference needs a
  `scope-change` entry naming the id that comes **after** the `promote` entry — in an append-only log,
  entry order stands in for commit order. A task that joins later needs its own entry and snapshot.
- **Sign-off and close.** `gates_signed: G1,G2 @ <YYYY-MM-DD>`; at close, `close_commit: none (no git) ·
  closed <YYYY-MM-DD>`, and the archive moves and the `docs/sprint/INDEX.md` line carry the same date.

No conformance rule reads the snapshot yet; `S9.PLANFROZEN` reports "history unavailable" and names it.
The freeze holds only if this procedure is followed.

A project that keeps an automated gate can run steps 1–5 and the folder check as one command; the
procedure above is the contract that command implements.
