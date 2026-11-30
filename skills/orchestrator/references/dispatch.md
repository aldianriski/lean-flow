# Dispatch — how /orchestrator hands work to sub-agents

Loaded by `/orchestrator` at any Implement step. The session **coordinates** (plan · gate · grill · design ·
synthesis · merge results) and **does routine execution work inline**. It dispatches a sub-agent only on an
admitted condition (below), and then the task's classification picks the model. (Doctrine: route by NATURE, not
size — ambiguity/consequence up, volume/repetition down; fold by default, ADR-010 2026-11-30 amendment.)

## Route by classification (nature, not size)

Each task carries a persisted `class:` field (advisory default set at decompose / G1). Dispatch reads it as
the default — task *size* is irrelevant — but may override at dispatch time; ADR-010's dispatch-time
classification stays authoritative:

| Classification | Tier (default map) | Dispatched? | Runs on |
|---|---|---|---|
| `decision` — ambiguity/consequence (gates · grill · design · synthesis) | session model (Opus) | no — stays inline | the orchestrator itself |
| `execution` — code from a spec · recon · analysis · drafting | Sonnet | only on an admitted condition; else inline | a `general-purpose` sub-agent + its procedure skill |
| `mechanical-ingest` — extraction · validation · formatting · high-volume | Haiku | only on an admitted condition; else inline | a `general-purpose` sub-agent |

**Fold by default; dispatch on a named condition.** Routine build and edit work runs inline in the session, on the
session model. A dispatch is admitted only when it names one of these conditions in its description:

- **(a) bulky output** the session would otherwise read: a full test suite, a long log, a device run. From a
  large-context session this work goes to a worker that returns a short report, because every inline turn re-pays the
  whole context (cost term below);
- **(b) parallel disjoint units** from the G2 overlap map, two or more, worktree-isolated (§ Worktree dispatch protocol);
- **(c) a black-box check**: review (`review-scoping.md`), verify, builder check (`builder-check.md`);
- **(d) the cross-model route** (`cross-model-route.md`);
- **(e) a worker by trigger**, on a host with `Agent` and resumable subagents (intake and promote: attended only; an
  unattended promote still parks): the session already carries a compaction summary (its history opens with the harness's
  continued-from-a-previous-conversation summary), or the owner or a coordinator brief asks for a worker. Then the
  work goes to a worker briefed per this file (build: `worker-brief.md`; intake or promote: that skill's own brief):
  after a compaction, each remaining build unit; on an explicit ask, exactly the work asked for. A `decision` in that
  work (a design or gate call) stays with the session; the worker implements.

Trivial and `decision`-nature work never needs a condition, because it is not dispatched. Inline build work keeps the
secret-files rule a builder brief carries: never open `.env`, `.env.*`, key or credential files, or anything the host's
ignore rules mark secret, even when told read-only; if a value you need lives there, ask for it or read it from a
non-secret record. Why: on a consumer repo, the old dispatch-every-step rule produced 10 dispatches and 43 relayed messages in one lane
against 17 edits of its own, while lanes that worked inline spent 3–6% of their tokens on subagents (ADR-010
2026-11-30 amendment).

**Name the model on the dispatch** where the host takes one, so it never silently inherits the session's; a host with no
model parameter dispatches without it. Classify each dispatch itself: the task's `class:` is the default, a recon or review
pass inside a task is classified on its own, and a dispatch with no task or no `class:` is classified at that moment.

Where a cell or the host's own rule sets a level, name the effort on the dispatch where the host takes one, else dispatch without it.
This includes the Agent tool's `effort` parameter. If neither sets a level, omit effort.

### Kept cell (opt-in per host)

One cell survived the model-and-effort trial (ADR-010, 2026-11-20 addendum). It is off by default and is not
a consumer default. A host opts in by naming it in its CONTEXT, which every coordinator reads before dispatch. Without
that line, the three class rows above apply, including on hosts without model, effort, strongest-tier or Codex-channel
parameters.

| Role | Tier | Effort | Pair | Why kept |
|---|---|---|---|---|
| Intake draft check: the `/task-decomposer` task draft, once the draft is complete, whether inline intake or its worker wrote it, and before the owner's `approve` | `decision-escalation` | high | Blind Codex pairing on the same unmodified draft; each reviewer's findings recorded | In the trial it found real defects the paired review missed, at about the paired review's cost (ADR-010 addendum) |

Tiers are remappable roles from the host's model map. `decision-escalation` is the strongest tier; an undefined role
uses the next-strongest defined role. "Codex" means the host's declared cross-model CLI, selected by `via <cli>` in
[cross-model-route.md](cross-model-route.md), which applies only where the host declares that case, attended only.
The `decision-escalation` reviewer runs first, then Codex; neither sees the other's findings. If the channel is absent
or disabled, the check runs on `decision-escalation` alone. It fires attended only, and never approves G1 or G2.

Every other role uses its class row, with the host's own effort rule if any. The strongest tier is otherwise manual-only (ADR-010).

## Hand the sub-agent its procedure skill (not a re-described brief)

When the host repo declares `build`, or the owner asks, the build may go to another provider's CLI per
[cross-model-route.md](cross-model-route.md) § Delegated build, with the same worker brief.

Every build dispatch pastes the worker contract, [worker-brief.md](worker-brief.md). Recon, builder-check and review passes
do not: the contract is written for a builder, and `Explore` and `Plan` cannot be resumed. For each build dispatch, the
coordinator appends its own `progress` Execution Log entry naming that `Tn`, holding one line,
`worker · Tn · <agent id> · <model> · <isolation or none>`, so the holder survives compaction and `/handoff`; outside a sprint
it stays in the conversation. Resume a worker with `SendMessage` from the live session that dispatched it. On Claude Code
2.1.319 and 2.1.321 a later process is unreliable: a forked session never found the worker, and a plain `--resume` found it in a
probe but opened a new session in real runs (L-302 · TD-305). A host that cannot resume a worker, or a later process, hands a new
worker the question, the owner's answer and the first worker's report, and records that it did.

Dispatch on a `general-purpose` sub-agent (NOT `Explore`/`Plan` — those skip CLAUDE.md, losing project
context) with the relevant **procedure skill** invoked at runtime via the Skill tool: new behaviour →
`/tdd` · bug → `/diagnose` · hard-to-change → `/refactor-advisor`. The skill is the maintained procedure; a
paraphrased brief drifts from it (ADR-010 skill-dispatch amendment, mechanism C). The black-box passes get theirs
too: a review the `review-scoping.md` brief (or `/code-review` where the skip table names it), a verify pass `/verify`,
a builder check the reader prompt in `builder-check.md`.

**Every builder brief carries the secret-files rule:** Never open `.env`, `.env.*`, key or credential files, or anything the host's ignore rules mark secret, even when told read-only; if a value you need lives there, report that and ask, or read it from a non-secret record. ("read-only" is not a licence to open them — L-247.) It also points the builder at the code-slop box in `review-scoping.md` § Self-review checklist, so the tells are avoided while writing, not only caught at review. When the task changes behaviour that already works, the brief also carries the pin contract in full: capture what it does today before any edit, re-run that capture after, and report any difference the Done-when does not name instead of absorbing it (§ Implement routing, last row).

## Implement routing (which procedure the dispatched agent runs)

Pick the routed skill from the **work type**, then hand that skill to the sub-agent (above). The last row is not a work
type: it adds a pin to whichever route applies.

| Work type | Routes to |
|---|---|
| NEW testable behaviour | `/tdd` — **the default**, test-first red-green-refactor in vertical slices; test type → `tdd/references/test-strategy.md` |
| a bug / failing test | `/diagnose` — it already writes the regression test first |
| code that's hard to change (shallow modules, leaky seams) | `/refactor-advisor` |
| docs · config · spikes | implement directly, no routed skill |
| changing behaviour that already works — a modifier, combined with the row above that fits | **pin it first**: the first G2 micro-task captures what it does today (a characterization test where a harness exists, else a before/after record of the observable output) and re-runs it after the change; a difference the Done-when does not name is reported to the owner, never absorbed. A bug via `/diagnose` already writes its regression test first and needs no second pin |

**Declining `/tdd` needs a stated reason** — the owner opts out, or the repo has no harness. Either way,
note a manual verification step in its place; a silent skip is how spec-only debt enters (L-007).

**Drive with `/goal`.** Set a `/goal` equal to the task's done-when (its member file's `## Done when`) / acceptance so execution keeps working
across turns until it is verifiably met (Goal-Driven Execution, native), then clear it at task end.

## Members by reference (what sprint-bulk reads, ticks and moves)

A v2 sprint **references** its member task files in `docs/work/` and never copies them (ADR-047), so
`sprint-bulk` reads each task from its file, never from the sprint Plan. `TODO.md` is never read — on
a v1/mixed tree the skill has already refused (SKILL.md § Intake routing). In the order the loop meets them:

1. **Active sprint** — candidates are the top-level `docs/sprint/SPRINT-*.md` files only (never
   `logs/` or `archive/`, whatever their frontmatter says) whose frontmatter reads `status: active`.
   On a multi-stream repo keep the one whose `stream:` matches the work in hand; still more than one → ask.
2. **Members** — the `## Members` paths ∪ every `docs/work/*/TASK-*.md` stamped `sprint: SPRINT-NNN`,
   whatever folder it sits in. A `## Members` path is resolved **by its TASK id** — the filename that
   starts `TASK-NNN-` in any of the six status folders (the trailing hyphen keeps `TASK-81` from
   matching `TASK-810`) — so a path left stale by a later move still finds its file.
3. **Guard (step 0)** — the sprint is runnable while at least one member is still open: its
   `## Done when` has an open `[ ]` box, **or** it sits outside `done/`/`cancel/` (all ticked but still
   in `review/` is unfinished, not over). Plan `Tn` blocks carry no boxes, so they are never counted.
   Every member closed → the sprint is over: go to close (step 6), never back to `promote`.
4. **Plan block vs. member file** — a `### Tn` block carries only sprint-scoped meta (header meta ·
   `Layers:` · `Depends-on:` · `Cites:` · `**Acceptance:**`). The task's own content — `## Done when`,
   `## Assumes`, `## Touches` — is read from the member file(s) its `Cites:` names. A unit (`### Tn`)
   is **delivered** when every member its `Cites:` names has no open `## Done when` box; a `Tn` whose
   `Cites:` names no current member (all scoped out) is not counted as a unit at all.
5. **Tick** — the coordinator ticks the member file's box, `- [ ]` → `- [x]`, appending
   ` ✓ <evidence>` at the end of the box's FIRST line (the `- [ ]` line itself) — never on a wrapped continuation line, never as a separate line. Nothing else in `## Done when` changes: any other edit
   first needs a `scope-change` Log entry naming the TASK id (the ADR-047 freeze; with no git the frozen text is the promote entry's snapshot, and the entry must come after it). Then re-run the
   checker **the gate itself runs** over every file just written: the evidence suffix is content that
   checker reads, and a sibling implementation's PASS or a pre-write PASS is not its verdict (L-224). Use the host's tick writer where provided (lean-flow's own: `bun scripts/lib/record-line.ts tick`, which runs the gate's own checkers after writing); without one, tick and re-run as above.
   Verified boxes are ticked at merge-back acceptance, in the same session, so a handoff inherits current records.
6. **Transitions** — `todo/` → `in_progress/` when the task starts · → `review/` when its work is
   committed and awaits review or merge-back · → `done/` once every box is ticked and review accepted.
   Each is `git mv docs/work/<from>/TASK-NNN-<slug>.md docs/work/<to>/`; all of a task's moves and ticks ride in its own work commits from the release containing ADR-045's 2026-11-12 D6 amendment. Earlier sprints' bare move commits stand; SPRINT-173 keeps bare move and tick commits per its D3.
   A dispatched task's tick and move ride in the coordinator's merge-back commit for that task.
   Per Plan task (`### Tn`, delivering the member(s) its `Cites:` names): move `todo/` → `in_progress/` → Implement (route by type — new behaviour → `/tdd`) → Self-review → accept and tick the member's `## Done when` with ` ✓ <evidence>` → move to `review/`/`done/` → Commit.
   Use the host's move writer where provided (lean-flow's own: `bun scripts/lib/record-line.ts move`); with no git, use a plain file move. **Coordinator-owned** — § Merge-back queue. Only moves without a work commit (cancel, de-scope, promote's `backlog/` → `todo/`, revert to `backlog/`) stay bare commits.
7. **Close precondition (step 6)** — every member sits in `docs/work/done/` or `docs/work/cancel/`;
   Plan boxes are never counted. Where the host keeps a sprint-close checker, run
   it (lean-flow's own: `bun scripts/lib/check-sprint-by-reference.ts <sprint-file> --close`; it also re-runs the freeze
   check). Plain-git fallback for any consumer: resolve each member by rule 2 and confirm its folder
   is `done/` or `cancel/`. Any member in `todo/`, `in_progress/` or `review/` blocks close, and the
   freeze check is `/lean-doc-generator`'s sprint-by-reference procedure.

8. **One promoted member in quick/mvp** — first follow `mode-choice.md` § Promoted member for selection, frozen dependencies and ownership order; then reuse this lifecycle and the sprint Execution Log, stopping after that member.

## Pre-dispatch preflight (cycle · ownership · base-ref · waves)

Runs before any wave-shape decision below — the Parallel-vs-sequential call is only as good as the
tokens it's read from, so read them mechanically first. Derives four things from the three markup
tokens every active-sprint Plan task already carries mandatorily (`### Tn` · `Layers:` ·
`Depends-on:`) — no new file format, no second source of truth (ADR-013: a no-JSON preflight over
this markup proved sufficient; a compiled DAG was rejected as a needless second SSOT). These are the
Plan block's **sprint-scoped meta**, read from the sprint file; the task's own content is read from
the member file its `Cites:` names (§ Members by reference, rule 4), and the preflight needs none of it:

1. **Cycle check** — the `Depends-on` graph must be acyclic; a cycle means no valid dispatch order exists.
2. **Shared-file single-owner check** — a file named in more than one task's `Layers:` needs an
   ordering. A `Depends-on:` path between the two tasks — a direct edge, or a chain through
   intermediate tasks — makes it a PASS, with ownership order derived from that edge or chain; no
   path between them either direction is a FAIL — an unowned overlap, the exact hazard concurrent
   dispatch creates. (TD-025: sequential execution can't collide, so a transitive chain already
   satisfies the check's intent — derived from the same `Depends-on:` markup, no new field.)
3. **Base-ref check** — the wave's declared base commit (stated up front, never assumed) must equal
   live HEAD; drift means unrelated work landed since declaration (L-055's root cause). **This leg is
   coordinator-side only — it says nothing about the base a spawned worktree actually gets**, and the
   two were assumed to be the same thing for six sprints (TD-054). The worktree's own base is checked
   after spawn by the **worktree-base guard** in § Worktree dispatch protocol; a CLEAR here is not a
   statement about any worktree.
4. **Wave computation** — topological rank over the `Depends-on` DAG, not a runtime barrier;
   each unit advances by its own prerequisites and ownership per `sprint-bulk-run.md` § Runtime.

Any FAIL halts the wave and reports its own named finding — a bare "FAIL" doesn't tell a morning
rollup which check tripped (L-058: a gate needs a must-FAIL fixture per check, proven on this one).

Optional snippet, dependency-free POSIX sh, runnable verbatim on a sprint file (`$1`) and the
declared base commit (`$2`). Run it bare — never piped into a formatter inside an `&&` chain; a
POSIX pipeline's exit status is its last command's, so `check | tail && dispatch` would dispatch
through a real FAIL (L-057). Its Plan-parsing loop is guarded (`read … || [ -n "$line" ]`) because an
unguarded `while read` silently drops the file's last line — degrading check 2 to a false PASS on a
real overlap (L-058's own finding):

<!-- dispatch-preflight:start -->
```sh
#!/bin/sh
# Dispatch preflight -- derives cycle / shared-file-ownership / base-ref / wave-rank
# from a sprint's Plan (### Tn, Layers:, Depends-on:). Exit 0 = clear; exit >0 = halt.
sprint="${1:?usage: preflight.sh <sprint.md> <declared-base-ref>}"
declared_base="${2:?usage: preflight.sh <sprint.md> <declared-base-ref>}"
[ -f "$sprint" ] || { echo "FAIL sprint-not-found: $sprint"; exit 1; }

fail=0
records=$(mktemp)
trap 'rm -f "$records"' EXIT

# --- base-ref check: declared base must equal live HEAD -----------------
declared_sha=$(git rev-parse --verify -q "${declared_base}^{commit}" 2>/dev/null)
live_sha=$(git rev-parse HEAD 2>/dev/null)
if [ -z "$declared_sha" ] || [ "$declared_sha" != "$live_sha" ]; then
  echo "FAIL base-ref-drift: declared base ($declared_base -> ${declared_sha:-unresolved}) != live HEAD ($live_sha)"
  fail=1
else
  echo "PASS base-ref: declared base matches live HEAD ($live_sha)"
fi

# --- parse the Plan section: one guarded pass over the raw file ---------
# Guard note (L-058): `read` on the file's last line returns non-zero if that
# line has no trailing newline -- `|| [ -n "$line" ]` still lets the body run
# once more for it, so a single-file Layers: entry on the final line survives.
# TOK (TD-043): a token is file-shaped (carries a .ext) OR directory-shaped (ends in "/"). The
# directory arm matters because `Layers: evals/fixtures/` carries no dot at all, so a file-only
# pattern skipped it silently and two tasks could declare the same tree with no overlap reported.
TOK='[A-Za-z0-9_./-]+\.[A-Za-z0-9]+|[A-Za-z0-9_.-][A-Za-z0-9_./-]*/'
# DEP (TD-132): the `Depends-on:` side needed the same anchoring TOK gave `Layers:` above, and did
# not have it. A bare `grep -oE 'T[0-9]+'` over the whole line harvests ids out of the field's own
# explanatory prose and ignores the literal `none` that precedes them -- so
# `Depends-on: none -- but see D1 (T1 and T2 share qa-check.sh)` yielded [T1,T2], and on SPRINT-094
# every task declared `none` while the parser built T2 -> [T1,T2,T1,T2]. That self-edge is
# unresolvable by any topological sort, so the tool FAILed `cycle-detected` on an acyclic Plan --
# and, worse, issued `shared-file-owned` PASSes derived from the edges it had invented. The false
# HALT is loud; the false PASS green-lights a wave with no ownership order at all.
#
# dep_ids: walk the field left to right and read the LEADING ID-LIST REGION. An exact `Tn` token is
# a dependency; a balanced `(...)` group is an annotation and is SKIPPED; anything else means the id
# list has ended and the scan stops. `none` needs no special case -- it is simply a token that is
# neither, so it stops the scan on the first word.
#
# THIS IS THE THIRD DESIGN. Two independent review rounds killed the first two, each on shapes taken
# from this repo's own history, and the two failures pull in OPPOSITE directions -- which is why the
# scan both stops at prose and skips annotations rather than doing one or the other:
#
#   Design 1 truncated the field at the first prose marker. But in a real line the first marker
#   belongs to the FIRST id's own annotation --
#     SPRINT-055:161  T1 (count guard must exist first), T3, T6 (shared files — see D1)   -> [T1]
#     SPRINT-063:83   T2 (subtraction first) · T1 (owns `DOCS_Guide` §2 and docs/adr/ …)  -> [T2]
#   -- so every id after it was silently DROPPED.
#
#   Design 2 took the leading id of each `,`/`·`-delimited item. That fixed the above but could not
#   see a bare-space list, and `Depends-on: T1 T3` is real and load-bearing --
#     SPRINT-050:111, SPRINT-053:107, whose own D4 reads "`Depends-on: T1 T3` gives both files a
#     single owner ... which the preflight accepts (TD-025)"                               -> [T1]
#   -- dropping T3. It also INVENTED edges from prose that merely begins by naming a task:
#     SPRINT-066:63  a continuation opening `T1-sanctioned gate is ...`  re-added T1, and the
#     dangerous form (`T2-flavoured caveat ... not a real dependency`) produced a false
#     `shared-file-owned` PASS over a genuinely unowned overlap -- TD-132's own failure class, back.
#
# A dropped edge is the worse half of both: an invented edge HALTs loudly, while a dropped one lets
# two dependent tasks dispatch in the same wave under `PREFLIGHT: CLEAR`, with no finding for anyone
# to read -- a gate that fails green (L-058). Hence: exact-token match, so `T1-sanctioned` and `T2s`
# are prose; whitespace is a separator, so `T1 T3` is two dependencies; and annotations are stepped
# over rather than treated as a wall.
dep_ids() {
  printf '%s' "$1" | awk '
    {
      # Separators this repo actually uses. Two gsubs, not one bracket class: a bracket expression
      # containing a multi-byte character can match its individual BYTES under a non-UTF-8 locale.
      gsub(/,/, " "); gsub(/·/, " ")
      n = split($0, tok, /[[:space:]]+/)
      depth = 0; out = ""; bad = 0
      for (i = 1; i <= n; i++) {
        t = tok[i]
        if (t == "") continue
        # Markup is DECORATION, not structure. `**T1**` and `` `T1` `` matched neither the id test
        # nor the annotation test, so they ended the list and discarded every id after it.
        #
        # ONLY WRAPPING markup is stripped -- leading and trailing runs, never interior characters.
        # A global `gsub(/[`*]/, "", t)` was the first attempt and review caught it INVENTING an id:
        # `*T1*3` collapses to `T13`, which is a real task in that fixture, so the parser reported a
        # dependency nobody declared and turned a genuinely unowned file overlap into
        # `PASS shared-file-owned`. A silent false PASS is worse than the loud HALT it replaced --
        # the TD-132 failure class, reintroduced by the TD-132 fix itself, for the second time.
        # Anchoring to the ends cannot weld two fragments across a marker: `*T1*3` keeps its
        # interior `*`, fails the exact-id test, and is correctly read as prose.
        sub(/^[`*]+/, "", t); sub(/[`*]+$/, "", t)
        # Count on a COPY: these gsubs mangle their subject, and the exact-id test below needs the
        # token intact. `[...]` counts with `(...)`: an annotation is an annotation whichever
        # brackets it wears, and round 3 showed `T1 [see D1] T2` silently lost T2 because a bracket
        # token carried no `(` and so hit the prose branch.
        u = t
        o = gsub(/[([]/, "X", u); c = gsub(/[)\]]/, "Y", u)
        if (depth > 0) { depth += o - c; if (depth < 0) depth = 0; continue }
        if (t ~ /^T[0-9]+$/) { out = out t ","; continue }   # a dependency
        if (o > 0) { depth = o - c; if (depth < 0) depth = 0; continue }  # an annotation: skip it
        # A token carrying a CLOSE with no OPEN (`1)` -- an ordinal, a stray bracket) reaches here
        # with o==0, so it never entered depth-tracking and `depth` is still 0: the end-of-line
        # unbalanced check below structurally cannot see it, and the token would just end the list
        # and drop every id after it in silence. Found by review as a fifth silent-drop path after
        # the round that claimed to have closed them all. It is unreadable, not prose, so it is
        # reported (L-058) -- the same treatment as an annotation that never closes.
        if (c > 0) { bad = 1; break }
        break                                                 # prose: the id list has ended
      }
      # An annotation still open at end of line swallowed the rest of it, ids included. That is the
      # one shape here that cannot be parsed correctly, so it is reported LOUDLY rather than dropped
      # silently -- the whole point of the guard (L-058). Balanced annotations never reach this.
      if (depth > 0) bad = 1
      if (bad) printf "!"
      printf "%s", out
    }'
}
inplan=0; tid=""; layers=""; deps=""; cur=""; depsbad=""; n=0
flush() { [ -n "$tid" ] && printf '%s\t%s\t%s\t%s\n' "$tid" "$layers" "$deps" "$depsbad" >>"$records"; }
while IFS= read -r line || [ -n "$line" ]; do
  n=$((n + 1))
  case "$line" in
    "## Plan"*) inplan=1; continue ;;
    "## "*) inplan=0 ;;
  esac
  [ "$inplan" = 1 ] || continue
  case "$line" in
    "### T"*)
      flush
      tid=$(printf '%s' "$line" | grep -oE '^### T[0-9]+' | sed 's/^### //')
      layers=""; deps=""; cur=""; depsbad=""
      ;;
    "Layers:"*)
      cur=L; layers="$layers$(printf '%s' "$line" | grep -oE "$TOK" | tr '\n' ',')"
      ;;
    "Depends-on:"*)
      # CALL SITE 1 of 2 -- the field line. Site 2 is the indented `D)` continuation arm below, and
      # both must be anchored: SPRINT-094's explanations ran onto continuation lines, so fixing only
      # the field arm leaves the prose leaking in one line lower (L-058).
      cur=D; _d=$(dep_ids "${line#Depends-on:}")
      case "$_d" in "!"*) depsbad=1; _d=${_d#!} ;; esac
      deps="$deps$_d"
      # `cur` is NOT blanked when the field carries prose. The first design did that -- "if this
      # field explained itself, its continuations are prose too" -- and independent review showed it
      # drops real ids: a field that annotates its first dependency and WRAPS the rest of the list
      # (`Depends-on: T1 — shared alpha.md, T1 owns it first` / continuation `, T2`) lost T2
      # entirely, dispatching two dependent tasks in the same wave with PREFLIGHT: CLEAR. Anchoring
      # per item makes the blanking unnecessary: prose contributes no ids because it does not begin
      # an item with one, wherever it sits.
      ;;
    "Cites:"*)
      # Cites: names the member TASK file(s) that hold this unit's own content (## Done when,
      # ## Assumes) -- read from those files, never from this Plan block (ADR-047). Not collected.
      cur=C
      ;;
    [[:blank:]]*)
      # An INDENTED line CONTINUES the declaration above it (TD-040), matching how the full
      # checker already wraps a declaration. Previously only column-0 `Layers:` lines were
      # read, so a wrapped declaration kept its first line and every path on the continuation was
      # invisible -- a silent false PASS on a real overlap, observed live at the SPRINT-053 and
      # SPRINT-054 promotes. A `Cites:` continuation is deliberately NOT collected: those tokens
      # are cited, not touched, so folding them into Layers: would invent overlaps.
      case "$cur" in
        L) layers="$layers$(printf '%s' "$line" | grep -oE "$TOK" | tr '\n' ',')" ;;
        # CALL SITE 2 of 2 (TD-132). Identical treatment to the field arm -- same function, no
        # special casing -- so a wrapped id list keeps working and wrapped prose still yields
        # nothing. Residual, accepted and bounded: a continuation line whose own first item begins
        # `Tn ` would read as an id. That requires a prose sentence to open with a task id on a
        # continuation line; the fixtures below cover the prose shapes this repo actually writes.
        D) _d=$(dep_ids "$line")
           case "$_d" in "!"*) depsbad=1; _d=${_d#!} ;; esac
           deps="$deps$_d" ;;
      esac
      ;;
    '`'*)
      # TD-138. A column-0 line that OPENS with a backtick right after a declaration is either a
      # wrapped declaration or prose, and this reader cannot tell which. It used to fall into the
      # arm below and reset `cur`, dropping the wrapped paths in silence -- the ownership map was
      # built from each task's first line only, a false PASS on a real overlap. Named instead, the
      # same err-loud rule check-layers-completeness applies.
      if [ -n "$cur" ]; then
        case "$cur" in L) _k=Layers ;; D) _k=Depends-on ;; *) _k=Cites ;; esac
        echo "FAIL declaration-continuation: $sprint line $n is at column 0 after the $_k: declaration -- indent it, or separate prose with a blank line"
        fail=1
      fi
      cur=""
      ;;
    *) cur="" ;;
  esac
done < "$sprint"
flush

# --- cycle check + wave computation (topological rank) + shared-file check
awk -F'\t' '
# find_chain(tgt, anchor): walks the Depends-on graph back from tgt to anchor and returns the
# derived order as "anchor -> ... -> tgt" (TD-025 -- names the chain, not just the two endpoints,
# so a PASS reads as ownership-by-chain rather than ownership-by-direct-edge). visited guards
# against runaway recursion if this is ever reached alongside an undetected cycle.
# overlaps(x,y): two declared tokens collide when they are the same path, OR when one is a
# directory token (trailing "/") that prefixes the other (TD-043). Without the prefix arm `evals/`
# and `evals/fixtures/dispatch-preflight/` read as unrelated files and a genuinely shared tree
# dispatches unowned -- the same silent false PASS the equality-only test was already producing.
function overlaps(x, y) {
  if (x == y) return 1
  if (substr(x, length(x), 1) == "/" && substr(y, 1, length(x)) == x) return 1
  if (substr(y, length(y), 1) == "/" && substr(x, 1, length(y)) == y) return 1
  return 0
}
function find_chain(tgt, anchor, visited,   d, m, darr, j, chainsub, v2) {
  if (tgt == anchor) return tgt
  if (index(","visited",", ","tgt",") > 0) return ""
  v2 = visited","tgt
  if (index(","deps[tgt]",", ","anchor",") > 0) return anchor" -> "tgt
  m = split(deps[tgt], darr, ",")
  for (j=1; j<=m; j++) {
    d = darr[j]; if (d == "") continue
    if (index(reach[d], ","anchor",") > 0) {
      chainsub = find_chain(d, anchor, v2)
      if (chainsub != "") return chainsub" -> "tgt
    }
  }
  return ""
}
{ order[NR]=$1; layers[$1]=$2; deps[$1]=$3; depsbad[$1]=$4; n=NR }
END {
  fail=0
  for (i=1;i<=n;i++) rank[order[i]]=-1

  # --- transitive closure of Depends-on (TD-025) ---------------------------
  # reach[t] holds every task t transitively depends on (direct or chained), computed by
  # fixed-point expansion over the same Depends-on markup already parsed above -- no new field,
  # no second source of truth (ADR-013). Used below so the shared-file check recognises a
  # dependency CHAIN as ownership, not only a direct edge.
  for (i=1;i<=n;i++) { t=order[i]; reach[t]="," }
  for (i=1;i<=n;i++) {
    t=order[i]; dl=deps[t]; if (dl=="") continue
    m=split(dl,darr,",")
    for (j=1;j<=m;j++) { d=darr[j]; if (d=="") continue; if (index(reach[t],","d",")==0) reach[t]=reach[t] d "," }
  }
  for (iter=1; iter<=n; iter++) {
    for (i=1;i<=n;i++) {
      t=order[i]
      nr=split(reach[t],rarr,",")
      for (k=1;k<=nr;k++) {
        a=rarr[k]; if (a=="") continue
        na=split(reach[a],aarr,",")
        for (kk=1;kk<=na;kk++) {
          e=aarr[kk]; if (e=="") continue
          if (index(reach[t],","e",")==0) reach[t]=reach[t] e ","
        }
      }
    }
  }

  for (iter=1; iter<=n+1; iter++) {
    progress=0
    for (i=1;i<=n;i++) {
      t=order[i]
      if (rank[t] != -1) continue
      dl=deps[t]; ok=1; mx=-1
      if (dl != "") {
        m=split(dl,darr,",")
        for (j=1;j<=m;j++) {
          d=darr[j]; if (d=="") continue
          if (rank[d]==-1) { ok=0; break }
          if (rank[d]>mx) mx=rank[d]
        }
      }
      if (ok) { rank[t]=mx+1; progress=1 }
    }
    if (!progress) break
  }
  # An unreadable Depends-on: is reported BEFORE anything is derived from it. A `(` that never
  # closes swallows the rest of its line, ids included, and every downstream verdict -- waves,
  # ownership -- would then be computed from a dependency list the tool knows is incomplete. Loud
  # and early beats a silently-truncated list feeding a confident PASS (L-058).
  for (i=1;i<=n;i++) {
    t=order[i]
    if (depsbad[t]=="1") {
      print "FAIL depends-on-unreadable: "t" -- its Depends-on: has an unbalanced bracket, so the rest of that line (task ids included) cannot be read. Balance the annotation, or move the note off the field"
      fail=1
    }
  }
  cyc=""
  for (i=1;i<=n;i++) { t=order[i]; if (rank[t]==-1) cyc=cyc" "t }
  if (cyc != "") { print "FAIL cycle-detected: tasks unresolved ->" cyc; fail=1 }
  else { line="PASS wave-computation:"; for (i=1;i<=n;i++) line=line" "order[i]"="rank[order[i]]; print line }

  for (i=1;i<=n;i++) {
    ti=order[i]; li=layers[ti]; if (li=="") continue
    ni=split(li,fi,",")
    for (j=i+1;j<=n;j++) {
      tj=order[j]; lj=layers[tj]; if (lj=="") continue
      nj=split(lj,fj,",")
      for (a=1;a<=ni;a++) { if (fi[a]=="") continue
        for (b=1;b<=nj;b++) { if (fj[b]=="") continue
          if (overlaps(fi[a],fj[b])) {
            # name BOTH tokens when they collide by prefix rather than by equality, so the finding
            # reads as the tree it is and not as a file neither task declared.
            lbl = (fi[a]==fj[b]) ? fi[a] : fi[a]" ~ "fj[b]
            edge=0; direct=0; first=""; second=""; chain=""
            if (index(","deps[tj]",", ","ti",")>0) { edge=1; direct=1; first=ti; second=tj }
            else if (index(","deps[ti]",", ","tj",")>0) { edge=1; direct=1; first=tj; second=ti }
            else if (index(reach[tj], ","ti",")>0) { edge=1; direct=0; first=ti; second=tj; chain=find_chain(tj,ti,"") }
            else if (index(reach[ti], ","tj",")>0) { edge=1; direct=0; first=tj; second=ti; chain=find_chain(ti,tj,"") }
            if (edge && direct) print "PASS shared-file-owned: "lbl" in "ti","tj" order="first"->"second
            else if (edge) print "PASS shared-file-owned-transitive: "lbl" in "ti","tj" derived-order="chain
            else { print "FAIL shared-file-unowned: "lbl" in "ti" and "tj" has no Depends-on edge, direct or transitive"; fail=1 }
          }
        }
      }
    }
  }
  exit fail
}' "$records"
[ $? -ne 0 ] && fail=1

[ "$fail" -eq 0 ] && echo "PREFLIGHT: CLEAR" || echo "PREFLIGHT: HALT"
exit $fail
```
<!-- dispatch-preflight:end -->

## Parallel vs sequential

Decide from the **G2 overlap-ownership map** — the same map that assigns shared-file single-owner + order:

- **Parallel** — two or more **ready** units (below) with **no shared file and no dependency between them** are
  independent, even when they depend on the same predecessor that has already merged. Dispatch them concurrently
  by issuing **multiple Agent calls in a single assistant message** (they run as background sub-agents),
  condition (b). This is the speed win of `sprint-bulk`.
- **Sequential** — a unit that **shares a file** with another (per the overlap map) or depends on one not yet
  merged runs after its predecessor, in the ownership/commit order, inline in the session unless another admitted
  condition applies; stage shared files per-hunk (`git add -p`) — promoted rule.

Start **ready units** only, per `sprint-bulk-run.md` § Runtime: their own `Depends-on:` predecessors have
merged and shared-file ownership predecessors have committed; a parked wave-mate is no barrier. Readiness
decides *when* a unit starts, not *who* builds it: a lone ready unit runs inline in the session unless another
admitted condition applies (§ Route by classification), and two or more ready, mutually disjoint units fan out
together under condition (b), using **the worktree protocol below**; `/batch` (one worktree sub-agent per unit → PR each; `/workflows` watches) remains the
escalation for very large fan-out where scripted determinism matters.

**Cost term** — fan-out cost scales with **branch-count × substrate-size, not call-count**: every branch
re-pays the full base substrate (CLAUDE.md + tool context) before doing any work; weigh it before fanning
out many trivial steps (ADR-010 addendum 2026-07-29). Inline work re-pays the parent's whole context on every turn,
so a bulky-output segment from a large-context session belongs in a worker. Routine edits stay inline, because at
70-150k context moving shell and edit work to workers cut the router's own cost by about 4% while worker cost rose
about 3.5 times (lean-flow's EPIC-024 router trial).

## Worktree dispatch protocol (parallel fleet)

This protocol covers in-session worktree agents; separate lane sessions per stream → `coordinator.md`.

Fires at **sprint-bulk** when the G2 overlap map marks two or more ready tasks disjoint (no shared file and no
dependency between them; condition (b)): dispatch one `Agent(isolation: "worktree")` call per disjoint task, all in a
**single message**. Soft cap **3–5 concurrent** — no first-party concurrency limit is published
(folklore only); revisit if one ships. Rationale/decisions: the lean-flow repo's `docs/research/fog-fleet-orchestration.md`.

Each worktree agent's brief states the secret-files rule: Never open `.env`, `.env.*`, key or credential files, or anything the host's ignore rules mark secret, even when told read-only; if a value you need lives there, report that and ask, or read it from a non-secret record. It also points the agent at the code-slop box in `review-scoping.md` § Self-review checklist.

Each agent gets its own branch + working tree; it commits only its own files there and **never**
runs a tree-wide git state op (`stash` / `checkout` / `restore` / `reset`) — a state op on a shared
tree can sweep a sibling's uncommitted work (L-043; state this ban verbatim in every worktree
dispatch brief). It never touches a **coordinator-owned** file — and two kinds qualify, only one of
which the map can see:

- **(a) Files the overlap map marks shared.** Derived from `Layers:`, so the map sees them by design.
- **(b) Sprint infrastructure** — the sprint **Plan file** (its § Files Changed), its **Execution
  Log** sibling, and the **member task files** under `docs/work/` (their `## Done when` ticks and
  `git mv` transitions). Every task writes these; **no task declares them**, so they are in no
  `Layers:` and the map cannot mark them *by construction*. `check-layers-observed.ts` already excludes
  `docs/sprint/*` on exactly this reasoning and already calls it coordinator-owned — the protection
  exists in the checker and was missing from the brief.

**A dispatched agent returns its result and evidence, decisions, named failures, blockers and uncertain writes in its report;
the coordinator appends the accepted task result at merge-back, batching routine progress with it.** Record every decision and named failure when it occurs.
Generate progress, count and evidence once from accepted records (§ Members by reference; night-run.md Part 4), reusing them in boundary reports.
The agent does not create or edit the Log, tick a DoD box, `git mv` a task file, or
touch § Plan — it reports its evidence, and the coordinator ticks and moves (§ Merge-back queue).
Evidence for a checkout-sensitive property (line endings · generated or filtered files) comes from a
forced fresh checkout — `git checkout -- <path>` at minimum, a throwaway clone for anything line-ending
or filter dependent — never only from a tree the builder's own tooling has written to (L-182 ×3).

Proven live and this is why the clause is split: SPRINT-063 dispatched one agent whose brief correctly
banned editing § Plan and ticking DoD **and said nothing about the Log** — so the coordinator and the
agent each created `docs/sprint/logs/SPRINT-063-headroom.md`, and the two versions were merged by hand.
The brief enumerated the members it could think of rather than the class; naming only (a) leaves (b)
unguarded (SPRINT-064 T3).

Claude-only v1 — external CLI agents are out of scope until a real consumer signal; the
pre-decided shape (BYO opt-in + AGENTS.md brief carrier) is parked, not built.

Guardrail: stale-branch reuse on agent-id collision is an open harness issue (#51596). Before
dispatch, inspect `git worktree list`: preserve held parks and live workers; clean only abandoned agent worktrees.

**Never move the session into a worktree, and never load the host while a task is timing** (L-219). Inspect a dispatched worktree
with `git -C <path>` and absolute paths: a `cd` can make the harness adopt that worktree as the session's checkout, and the next
isolated dispatch then branches from its tip. Run nothing host-heavy (a gate, a typecheck, a test suite) while a task measures
wall-clock on the same host. A measurement taken under load you added is discarded, not adjusted.

**Dev dependencies in the worktree** (TASK-483): a harness-created worktree has no installed dependencies, so a type error the task
introduces is otherwise invisible to its builder and reviewer until the final gate. When the host's gate has a leg that needs them
(a typecheck is the usual one), the brief has each builder and reviewer, in its worktree before dependent work, subject to the timing
rule below, install them by the host's own dependency-install procedure (examples: `npm ci`, `pip install -r requirements.txt`;
lean-flow's own: `bun install --frozen-lockfile`), then, before it reports, run that leg and quote its result in the host's own
format. If installation or the leg fails or cannot run, report the command, whether it ran, its outcome or blocking reason, and any
step left unrun, in the host's format. The coordinator checks the report quotes the install and the leg's result, and these statuses
too. Neither installation nor the gate leg may overlap any task's wall-clock measurement on the same host. A task that measures
wall-clock defers the leg to the post-merge check and says so in its report; reviewers follow the same rule.

**Declared-base rule** (ADR-013 · L-055): every worktree/agent branches from its unit's
declared base commit — stated up front, then verified against live HEAD at each spawn, never assumed.
Mismatch halts that dispatch. Re-declare and re-verify for each newly ready unit, not just at wave
boundaries — HEAD moves as individual units land, even while another unit in their wave is parked.

### The stale base is a pin, and the pin is documented default behaviour

Agent worktrees fork from the **remote default branch**, not local HEAD. This is not drift, not a
harness bug, and not something that varies run to run: `worktree.baseRef` defaults to `"fresh"`,
which branches from `origin/HEAD`. A repo whose local branch runs ahead of its remote — anywhere push
is deliberate rather than continuous — therefore hands **every** agent the same stale sha, sprint
after sprint, and the sha only looks arbitrary until you resolve `origin/HEAD` and find it staring
back. Measured here: four worktrees across two sprints all branched from `622f420`, which was exactly
`origin/main` while local `main` sat 31 commits ahead (TD-054 · L-046, first recorded SPRINT-026).

Two details worth knowing before you reason about a base you did not check:

- On a `"fresh"` base, `origin/HEAD` is refreshed by a fetch if the repo has not been fetched in 24h
  (capped ~5s, falling back to the cached ref). "Current" therefore means *current to the remote*,
  which is not a claim about your tree at all.
- With **no remote configured**, or an `origin/HEAD` that is neither cached nor fetchable, the
  worktree silently falls back to local HEAD — so the same setting produces opposite bases in two
  repos, and a run that "worked last time" proves nothing about this one.

**Cure, in this order.** Set `worktree.baseRef: "head"` in `.claude/settings.json` so worktrees carry
unpushed work — that removes the pin at its cause. Then keep the guard below, because the setting is
per-repo, silently absent in a fresh clone, and reverts to `"fresh"` the moment someone drops the
key. Do **not** reach for `git push` as the fix: it makes the base current exactly once and re-breaks
on the next unpushed commit, which is a coincidence wearing a fix's clothes.

```json
{ "worktree": { "baseRef": "head" } }
```

**Corollary that survives either setting: a task EDITING a file that exists only in unpushed commits
must not be worktree-dispatched under a `"fresh"` base** — the merge becomes add/add on that file.
Fall back to building those tasks sequentially in ownership order, inline unless another admitted condition applies; condition (b) admits only
worktree-isolated parallel units, so there is no shared-tree parallel dispatch. Where the stale base is merely inconvenient rather than disqualifying, brief
agents to read newer docs via `git show main:<path>` (read-only, L-043-safe); the three-way merge
reconciles the old base as long as only the task's own files changed on its branch.

### Worktree-base guard (runs after spawn, before the agent does real work)

The preflight's base-ref leg is coordinator-side and cannot see this — it compares the *declared*
base to live HEAD, both in the main checkout. This guard compares the base the worktree **actually
got** against the coordinator's HEAD, and halts naming what it found rather than leaving it to
surface as a merge conflict two hours later. Run it per spawned worktree; a non-zero exit halts that
dispatch, not the wave's other agents.

<!-- worktree-base-guard:start -->
```sh
#!/bin/sh
# Worktree-base guard -- the base a SPAWNED worktree actually got must equal the coordinator's HEAD.
# Complements the pre-dispatch preflight's base-ref leg, which only ever compares the declared base
# to live HEAD in the main checkout and is silent about worktrees (TD-054, six sprints).
# Exit 0 = clear; exit >0 = halt this dispatch.
wt="${1:?usage: worktree-base-guard.sh <worktree-path> <coordinator-sha>}"
coord="${2:?usage: worktree-base-guard.sh <worktree-path> <coordinator-sha>}"

# Resolve the coordinator's side FIRST. An unresolvable expectation is a broken invocation, not a
# stale worktree -- reporting it as drift would name the wrong culprit and send the reader to the
# wrong fix (L-091: a guard against the wrong cause guards nothing).
coord_sha=$(git rev-parse --verify -q "${coord}^{commit}" 2>/dev/null)
[ -n "$coord_sha" ] || { echo "FAIL worktree-base-unresolved: coordinator ref '$coord' does not resolve"; exit 2; }

[ -d "$wt" ] || { echo "FAIL worktree-base-missing: no worktree at '$wt'"; exit 2; }
wt_sha=$(git -C "$wt" rev-parse --verify -q HEAD 2>/dev/null)
[ -n "$wt_sha" ] || { echo "FAIL worktree-base-unreadable: cannot read HEAD in '$wt'"; exit 2; }

if [ "$wt_sha" != "$coord_sha" ]; then
  # Name the gap in commits, not just the two shas: "3 behind" is actionable, two hex strings are a
  # puzzle. Count only when the worktree's base is an ancestor -- an unrelated base has no count.
  if git merge-base --is-ancestor "$wt_sha" "$coord_sha" 2>/dev/null; then
    behind=$(git rev-list --count "$wt_sha..$coord_sha" 2>/dev/null)
    echo "FAIL worktree-base-stale: worktree '$wt' is at $wt_sha, $behind commit(s) behind coordinator HEAD $coord_sha -- set worktree.baseRef to \"head\" (see the cure above); do NOT push to close the gap"
  else
    echo "FAIL worktree-base-divergent: worktree '$wt' is at $wt_sha, which is not an ancestor of coordinator HEAD $coord_sha -- unrelated base, do not merge"
  fi
  exit 1
fi
echo "PASS worktree-base: '$wt' branched from coordinator HEAD ($coord_sha)"
exit 0
```
<!-- worktree-base-guard:end -->

**Attach the guard's result, PASS or named FAIL, to the worker's dispatch entry in the Execution Log (§ Hand the sub-agent).** A PASS is the observation that keeps TD-054
closed; a silent PASS is indistinguishable from never having run the guard, which is the state the
row spent six sprints in.

**Capture the base from inside the worktree, or you will not capture it at all.** A subagent worktree
that finishes *without changes* is removed automatically the moment the agent returns — **and its
branch goes with it**. There is then nothing left to point the guard at: the path is gone, the ref
does not resolve, and a coordinator that planned to verify the base after the report finds only its
own tree. Observed exactly this way on the first dispatch after the pin was cured. So put
`git rev-parse HEAD` **in the agent's brief** and have it report the sha in its own output, and run
the guard while the agent is live. A read-only measurement agent leaves no changes by construction,
which makes it the *most* likely to be swept before you can check it.

## Merge-back queue (coordinator-only)

As each unit is ready under `sprint-bulk-run.md` § Runtime, merge on a **separate integration worktree** — never switch the main tree,
which may hold the coordinator's own WIP. Merge sequentially in **G2-ownership order**, one
`--no-ff` commit per task (clean per-task revert via `git revert -m 1`).

**Unattended runs must have these commands pre-authorized.** Integration-worktree creation, the merge,
and the cleanup below are the run's landing path — every task's output funnels through them, so a
permission denial here strands an entire successful wave on its branches. They are source 2 of the
allowlist derivation in `night-run.md` Part 1; that list is built from this section, so a step added
here is a step to add there.

Review two-tier: **pre-merge** — full scoped review of each branch's diff, against that task's own
branch (the primary pass). **Post-merge** — after each merge, run the host's documented **merge-back check** —
its fixed set of cross-cutting legs, agreed by the host maintainer and recorded in the check's documentation
(lean-flow's own: `bun scripts/merge-check.ts`, four legs) — on the merged tree, or the discovered gate
(§ System verify; choose the repo-wide gate over a unit-only script when both exist) if the host documents no
such check — never only the task's own harness — to catch what per-branch review can't: cross-task interaction.
System verify then runs on the **final** integrated tree, never on a trial merge taken before
the last fix (L-218 ×2: a `typecheck` red sat on `main` through a sprint because each merge re-ran only its own harness).

Conflicts: **expected** (overlap map named this file) → re-dispatch that agent to rebase onto the
new tip. **Surprise** (map missed it) → park the affected work per `sprint-bulk-run.md` § Runtime;
the map was incomplete, so its G2 ruling joins the exit frontier while approved disjoint work continues.
Resolution is coordinator-owned, never a blind sub-agent. Hold parked worktrees outside the merge queue;
when a park clears, re-dispatch the same worker to rebase onto the current tip before continuing.

**Resolving a hunk: recover both intents first.** Read the commit messages (and the task blocks) behind
each side before choosing — a conflict is two authors who each had a reason, and the diff shows neither.
Preserve both intents where they compose; where they genuinely cannot, keep the one matching the merge's
stated goal and note the trade-off in the merge commit. **Never invent new behaviour** to bridge them,
and resolve within the approved intents; if that needs an owner ruling, hold the affected merge per
`sprint-bulk-run.md` § Runtime. SPRINT-041's corrupted merge is why this is written down.

**Task-file transitions are coordinator-owned, with a duplicate-id check at every merge-back.** A
dispatched agent never `git mv`s a task file or ticks a box; it reports, and the coordinator applies
the tick and the move on the integration tree (§ Members by reference, rules 5–6). After **each**
task's merge, before the next, the coordinator confirms that no TASK id resolves to more than one file
across `docs/work/*/` — this must print nothing:

    find docs/work -name 'TASK-*.md' | sed -E 's#.*/(TASK-[0-9]+)-.*#\1#' | sort | uniq -d

It starts at `docs/work`, never at the repo root, so the full repo copies under `.claude/worktrees/`
are excluded by construction. Any id printed is a `DUPLICATE-ID` finding and halts the queue. Two
isolated worktrees can each claim the same ticket from their own snapshot: one moves it to `review/`,
the other to `done/`, or each files a new task under the same derived id. A reused id never
conflicts, and a rename/rename conflict resolved by keeping both sides leaves two files, so the
store then says two things about one task (ADR-045 D6). Resolve it on the coordinator
side. Keep the folder the coordinator's own transition record names, and give a colliding new file a
freshly derived id.

A broken or incomplete worktree never merges. A runtime park keeps its partial work and sprint membership
per `sprint-bulk-run.md` § Runtime. Backlog return applies only to hard failures or owner-approved scope-outs:
name the unblock condition, salvage any doc/research artifacts, drop the failed code. **Returning it is a file move by the
coordinator**, so the sprint's freeze and close checks stay green (ADR-047 § scoped out):
1. append an Execution Log entry headed `### <date> | scope-change | …` that names the TASK id and
   its unblock condition (a prose mention under another event does not count);
2. `git mv docs/work/<status>/TASK-NNN-<slug>.md docs/work/backlog/` in **its own commit** (no git: a plain move);
3. clear the file's `sprint:` stamp and remove its line from the sprint's `## Members` (one content
   commit, after the move).
A task still stamped or listed after the move is still a member, so it blocks close from `backlog/`.
Clearing the stamp and the line without the Log entry is an unlogged `MEMBER-DROPPED`.

Cleanup (coordinator-only, held parked worktrees excluded): leave the worktree directory **before** removing it — Windows holds a
handle-lock on any worktree a shell has `cd`'d into, so removal from inside it fails
Permission-denied mid-way (admin entry gone, directory left) (L-044). Retry `git worktree remove`
from a fresh shell, `rm` any stray directory, `git worktree prune`, verify with `git worktree list`.

L-042's per-hunk staging rule (`git add -p` on a shared file) still binds **intra-tree only** —
sequential tasks sharing one tree, or the coordinator staging conflict resolutions here. Worktree
isolation obsoletes it at the cross-worktree boundary: disjoint tasks never share a tree to begin with.

### System verify (the final-wave full gate)

This upgrades the "interaction-only smoke check per wave" above from a lint/verify skim to one named
**full-gate pass**. It fires **once** — after the run's **FINAL** wave has merged back, never per-wave
— against the fully integrated tree, because that is the only point where cross-task interaction is
complete and there is nothing later to invalidate the verdict.

**The gate command is DISCOVERED, never hard-coded.** A dispatched builder or the coordinator has no
business assuming what "the tests" means in a host repo it doesn't own — the wrong assumption silently
runs nothing, or runs the wrong thing, and reports a false PASS. Discover in this order and stop at the
first hit: **(1)** the host's package manifest — a `test` / `check` / `verify` script (`package.json`
"scripts", `pyproject.toml`, `Cargo.toml`, etc., whichever the repo's manifest actually is); **(2)** a
`Makefile` or `justfile` target of the same names; **(3)** the test step of a CI config in the repo
(`.github/workflows/*`, etc.) — read its command, don't re-derive one; **(4)** a `.gate-command` file
at the repo root — its first non-blank, non-`#` line is the command, run from the root.

**Why rung 4 exists, and why it is last.** The first three read artifacts a repo keeps for other
reasons, which is what makes them trustworthy — nobody writes a `package.json` to satisfy this pass.
But all three can miss on a repo that genuinely has a gate, and then the discovery order reports *no
gate* about a repo that runs one on every commit. That is not hypothetical: **lean-flow itself is such
a repo** — no package manifest, no `Makefile`, no `justfile`, no CI workflow, while lean-flow's own `sh
scripts/qa-check.sh` gates every commit. Until SPRINT-082 this file claimed lean-flow "dogfoods this as
`sh scripts/qa-check.sh`", which was true of the repository and false of the procedure: the command
existed and the discovery order could not reach it (ADR-033). Rung 4 is last because a declaration is
the weakest evidence here — it is written *for* this pass and can go stale against a repo that later
grows a real manifest, so anything discoverable wins over it.

A `.gate-command` that is present but declares nothing readable is **`gate-declaration-unreadable`**
and does **not** count as a discovered gate — a declaration nobody can read is worse than none,
because it looks like an answer (ADR-031's reasoning · L-058). Absence of the file is not a finding.

**Nothing found on any rung** → the run is in the `no-gate-discovered` case, and **what happens next
depends on the change's risk class, not on the mere absence of a gate** — see below. Any command that
*is* discovered is still stated as the discovery *output* one host happens to produce, never as a path
a consumer's skill should assume or inherit (L-015): a different host discovers a different command
through the same four rungs.

**`no-gate-discovered` is not a verdict of "nothing to block on" — that reading was the defect.**
Absence of evidence was being read as evidence of absence: a behavioural change could close having
proved nothing, leaving no trace that nothing had been proved. Route on the risk class of what the run
actually changed:

| Risk class of the change | Attended | Unattended |
|---|---|---|
| **low / non-behavioural** (docs, comments, pure rename) | record the finding, continue to close — unchanged | record the finding, continue to close — unchanged |
| **material** (behaviour change · auth/permission · input validation · data write or migration · API contract · integration · deployment · security surface · financial or business calculation) | ask for a **recorded owner ruling on closing unproven** — not the discovery question "what gates this repo", which asks the owner to supply a gate rather than to accept its absence | **PARK the close** (Part 0 boundary table). "Is this proven enough to close?" is a *decision*, and the execute-only charter already parks decisions — this applies that charter to a case that slipped through it, rather than inventing new policy |

**The classifier is declared once**, in the table above, and is the single definition of *material* for
this pass and for Review's depth routing — two definitions of risk in one repo would be a second SSOT
that drifts from the one it copied. **When the class is genuinely unclear, it is material**: defaulting
down is what produces the silent close this rule exists to stop.

**The rollup line carries the class, because a verdict a checker cannot read is not enforceable.**
`no-gate-discovered(low)` / `no-gate-discovered(material)` — the parenthesis matching `FAIL(...)`'s
existing shape (night-run.md Part 4). An **unmarked** `no-gate-discovered` followed by a close is
`no-gate-risk-unmarked`: the marker's absence must never be read as *low*, for the same reason absence
of an ask channel is never consent.

**Verdict semantics.** PASS → one rollup line, run continues to close. FAIL → **blocks the silent
close** (ADR-021): surface the FAIL and its named finding, never tick past it quietly. Attended → get
a recorded owner ruling (override or fix-and-rerun) before closing. Unattended → the charter is
execute-only (night-run.md Part 0), so a FAIL **parks the close** per the Part 0 boundary table rather
than deciding anything — the rollup line names the finding, and whether a retry fires on it is governed
entirely by ADR-022's three conditions (mechanical trigger, one-shot ceiling, declared repo policy);
this pass decides nothing new about that.

**Recording the ruling — the one shape, so a checker can assert on it rather than on prose.** The owner's
ruling goes in the sprint's Execution Log as its own line, immediately below the `system-verify ·
FAIL(...)` line it resolves:

```
owner-ruling: system-verify — <ruling + reason>
```

`<ruling>` is `overridden` (close proceeds despite the FAIL) or `fixed-and-rerun` (the gate was fixed
and reissued a PASS); `<reason>` is the one-line why. This is the only recorded-ruling shape any
mechanical check may assert against — a park record (unattended) never needs this line, since Part 0
blocks the close before a ruling exists to record.

**Read the gate's OUTPUT, never only its exit code** (CLAUDE.md edit-safety (c)) — a gate piped through
a formatter, or a redirect that failed before the gate ran, can report a verdict about the wrong thing
entirely. Capture what the command actually printed and name the real finding from it.

**TD-053 caveat.** Run this pass only **after** worktree cleanup (`dispatch.md` § Merge-back queue,
Cleanup) — a `find`-based gate walking `.claude/worktrees/<id>/` sees a second, stale copy of the
whole tree and reports its contents as live violations. If the gate cannot be deferred past cleanup for
some reason, exclude `.claude/worktrees/` from its scope explicitly rather than trusting the gate's own
exclusions to reach a path they were never anchored against.

## Uncertain writes — read back before retry

A timeout, a dropped connection or an interrupted session does not prove a write failed. A worktree agent can commit
after its call timed out, a remote gate run can finish after ssh drops, and a merge-back can stop part-way. Before
re-dispatching that agent, re-running that gate or redoing that merge, read the target back and act on what is there:
the agent's branch or worktree for commits, the remote run's output and verdict line, `git status` and any in-progress
merge. A `/handoff` doc's **Uncertain writes** item is reconciled the same way, first, before any other work resumes.
If the operation may still be running, or the readback cannot tell whether the write landed, the uncertainty stands:
wait for it or ask, and carry it forward in the next handoff. An inconclusive readback never authorizes a retry.
Retrying without the readback can apply the write twice or discard a result that already landed.

## Commit messages

Every commit the orchestrator composes (quick step 5, mvp step 7, the sprint-bulk loop's Commit) and every builder's commit in its worktree passes through `/humanizer` embedded mode, format `plain`. The brief for a worktree builder says so, and says to keep the prefix and trailers. Which messages skip (only an entire message that is a fixed template) and what a failure does both follow the humanizer skill's `references/embedded.md` § Commit messages and PR bodies; this section adds no rule of its own.

## Escalation

Execution fails twice, or a fork is genuinely ADR-grade → escalate by hand to your strongest model
(optionally `/council`). No automated ladder — that's agent behaviour a no-hooks plugin can't own (ADR-010).

When the host repo declares `diagnose`, or the owner asks, the failed-twice point may instead take one read-only
diagnosis handoff per [cross-model-route.md](cross-model-route.md), a single second opinion, not a ladder.

## The ceiling (honest)

This is a **prompt-driven** skill: it makes inline work the default and a named-condition dispatch the exception, but
can't *guarantee* the model follows either. For large disjoint fan-out where determinism matters, use `/batch` (one worktree sub-agent per unit)
or `/workflows` — the deterministic path lean-flow deliberately keeps out of core (agent-free, ADR-002).
