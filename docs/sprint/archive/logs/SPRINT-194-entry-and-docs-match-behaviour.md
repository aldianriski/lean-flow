---
sprint: 194
slug: entry-and-docs-match-behaviour
owner: Maintainer
last_updated: 2026-12-13
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-194 — Execution Log

> Append-only companion to [`../SPRINT-194-entry-and-docs-match-behaviour.md`](../SPRINT-194-entry-and-docs-match-behaviour.md). Uncapped by design:
> this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> Rendered at promote, in the same commit as `plan locked`; its first entry is the `promote` entry
> carrying the signed governance checklist.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a
> `scope-change` entry — what broke · impact · re-confirm G2 — **before** § Plan is edited.
> Its heading names every `Tn` it changes, and every path the entry names sits in one of those tasks' `Layers:` or `Cites:`.

<!-- Newest entries at the BOTTOM. Event is one of: promote · progress · surprise · scope-change · park · blocker ·
     run-complete · close · handoff. -->

### 2026-12-13 | promote | plan locked, 6 members: TASK-730 to TASK-735 (6 plan steps), no epic
Owner rulings (popups): L-339 "Merge into edit-safety (Recommended)"; L-219 "Keep (Recommended)"; members "All six
(Recommended)". Promote ran inline from the 2.30.1 cache in the session that published v2.30.2 (installed copy updated, not
yet loaded); the one promote change in 2.30.2, T6 of SPRINT-193 (`retain` never defers a count-2 learning), was applied.
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: one candidate, L-339 at count 2, which a second selector agrees on. Promoted, disposition merge, as a new
  line under § Durable rules › edit-safety beside trap (c); no CLAUDE.md line (at its 80-line cap).
- ☑ Re-checks (§10): L-219, promoted, a failed sighting at SPRINT-193 (its third since promotion). Ruled keep and recorded
  on its pointer line. L-261's open `disposition re-check: TASK-725` mark closed: TASK-725 is in done/. No other promoted
  entry has a sighting since its review.
- ☑ TD aging: 122 open (119 at SPRINT-193 promote, plus TD-332 to TD-335, minus TD-282), none `severity: high`; nothing
  escalates.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 0 FAIL; token budget 11,014 of 11,021. CHANGELOG rotation current. The
  10 resolved debt rows were all resolved on 2026-12-12, short of the three-sprint deletion age.
- ☑ epic rollup currency and coverage: EPIC-027 current; 1 open condition, covered by `next slice:`. This sprint advances
  no epic.
- ☑ roadmap coverage: none (no roadmap file). Handoff ledger: none live.
Sprint number: 194, the maximum in use plus one (newest SPRINT-193, archived; filename and frontmatter parses agree).
Composition: 6 members, no epic, no stream, all size S, no dependencies, 23 open Done-when boxes. All are `origin:
decomposer`, intake reviewed with Sprint A's batch, so G1 takes the fast-path confirm. Members moved in 669b1d2c.
G2 notes: (1) D1's shared-file order; (2) T2 and T6 add no net line to a SKILL.md at its cap (A1); (3) T6's census is
taken at execution and cross-checked by a second selector; (4) T3's 54afb06d exercise reads that commit's tree.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.
### 2026-12-13 | progress | G1 and G2 signed for T1 to T6; built inline, Codex reviews T2 to T6
Owner rulings, verbatim (popups): T5 "Hold it (Recommended)"; build route "Inline + Codex review (Recommended)"; gates
"Sign and build (Recommended)". G1 took the fast path: all six members are origin decomposer and their scope is unchanged
since the intake approval.
Designs (full records in the G2 packet; summarised here):
- T1: the maintainer prerequisites list git, POSIX sh, Bun at the engines version, and `bun install --frozen-lockfile`
  (TypeScript 7's native type checker, so no Node); validate adds `bun run gate` and `bun test`; SECURITY.md's dependency
  pair is rewritten whole. Box 2 runs on a fresh clone on the off-host gate machine.
- T2: orchestrator's no-tracked-task line names its one exception by pointer, no net line; mode-choice.md gains the rule:
  only under a named quick, attended, on a repo with neither docs/work nor TODO.md, one low-risk S task the owner picks in
  a popup that states size and risk; G1 only, recorded in the commit body; README narrowed to match; TD-328 resolved.
- T3: prime's Next follows one precedence, first rung fires; the all-blocked rung emits one line in the frozen form and
  never names /triage; prime reads the declared state and never re-derives it.
- T4: a blocked task joins only when a predecessor task joins, every other open predecessor joins, and no blocked-by
  condition stays open (open while the task reads `state: blocked`); a cancelled predecessor is re-assessed.
- T5: one batch question; an unanswered or unknown path is reported unknown and held, like a critical one, until the owner
  confirms it clear; a critical reader holds its path until a confirmed transition; a v1 conversion pauses on an
  unresolved critical TODO.md reader; an all-clear answer still takes one question.
- T6: census at execution after T2 (78 open low rows expected), a scripted rewrite with a match count, word-diff proof;
  the close line names the vocabulary, on a shorter existing line if the density ratchet trips.
Shared files (D1): CHANGELOG.md T2 to T6 in order; TECH-DEBT.md T2 before T6. Consequence lines are written at each task's
review.
builder-check · T1 · 1 contradictions · 1 questions · by coordinator: SECURITY.md pair rewritten whole; no-Node is a judgment from the native tsc
builder-check · T2 · 0 contradictions · 2 questions · by coordinator: offered only under a named quick, popup states size and risk; no other text offers it
builder-check · T3 · 2 contradictions · 1 questions · by coordinator: one line in the frozen form; rung 1 needs an open member; declared state only
builder-check · T4 · 1 contradictions · 1 questions · by coordinator: blocked-by open while state blocked; a fixture isolates (c)
builder-check · T5 · 1 contradictions · 0 questions · owner ruling: an unknown path is held
builder-check · T6 · 0 contradictions · 2 questions · by coordinator: census after T2, 78 open low rows; resolved rows untouched
### 2026-12-13 | progress | T1 done: the maintainer setup lists Bun and its install step
TASK-730, built inline in 8d5221ab. The setup doc now lists git, POSIX sh, Bun at the engines version and `bun install
--frozen-lockfile`, and validates with `bun run gate` and `bun test`; SECURITY.md's dependency pair names the two dev-only
packages and the lockfile. Box 2 on a fresh clone of 8d5221ab on the off-host machine, which had no node_modules: the
install added 6 packages and the bare gate read QA-CHECK 235 pass, 0 fail. That machine also has Node, so "no Node needed"
stays a judgment from TypeScript 7's native type checker. Read-through review, per D2.
consequence · T1 · behaviour:low · governance:low
review · T1 · self-review · behaviour:low · governance:low
### 2026-12-13 | progress | T2 built and reviewed twice; parked on one finding outside its Layers
TASK-731, built inline in 885bba39: the routing exception, mode-choice.md § Untracked one-off, the README line and
TD-328 resolved; exercised on three scratch repos plus a med-risk request (offered only on the no-store repo, its commit
carrying a `G1:` body and no task file). Codex R1 NOT CLEAR: quick's G1 step always wrote G1 into a task file (fixed in
93a2df48, the one bounded retry); the second R1 item was exercise evidence, recorded at the tick. Codex R2: that fix holds,
and GUIDE.md's "Plan-mode approvals" line says the same thing, outside T2's Layers. Parked T2 pending an owner ruling on
GUIDE.md (fix it under a scope-change, or file it as debt); its boxes stay open, and nothing else waits on it.
consequence · T2 · behaviour:material · governance:high
review · T2 · scoped-reviewer · behaviour:material · governance:high
### 2026-12-13 | progress | T3 built and reviewed twice; parked on one finding outside its Layers
TASK-732, built inline in 995b525f: prime's Next follows one precedence, and the all-blocked rung emits one line naming
what each item waits on and the epic's next slice. Exercised by reading: the 54afb06d tree gives the box's expected line,
and the three fixtures give /triage, the ready rung and /task-decomposer; the other three Next bullets are byte-identical.
Codex R1 NOT CLEAR, two Meds fixed in 03afb977 (the one bounded retry): slot 5 now reads a blocked item's blocked-by line,
and the coverage bullet adds no /triage after the all-blocked rung. Codex R2: both hold, and skills/flow/SKILL.md's Feed
stage still sends an all-blocked backlog to /triage, outside T3's Layers. Parked T3 pending an owner ruling on the flow
line (fix it under a scope-change, or file it as debt); its boxes stay open, and nothing else waits on it.
consequence · T3 · behaviour:material · governance:low
review · T3 · scoped-reviewer · behaviour:material · governance:low
### 2026-12-13 | progress | T4 built and reviewed; parked on two findings outside its Layers
TASK-733, built inline in 5339642e: a blocked task joins only when a predecessor task joins, every other open predecessor
joins, and no blocked-by condition stays open; a cancelled predecessor is re-assessed. Exercised by reading: TASK-723 and
TASK-724 (predecessors TASK-719 and TASK-722 in done/, measurement conditions open) both stay out, and a fixture where a
predecessor joins while a condition stays open is kept out by the condition alone. Layout and work-store harnesses green.
Codex R1 NOT CLEAR, two Meds, both outside T4's Layers: the generator SKILL.md lifecycle row still summarises co-promotion
as "every open blocker joins", and the triage skill treats a cancelled dependency as satisfied. No in-Layers retry fixes
either. Parked T4 pending an owner ruling on those two lines (fix under a scope-change, or file as debt); its boxes stay
open, and nothing else waits on it.
consequence · T4 · behaviour:low · governance:high
review · T4 · scoped-reviewer · behaviour:low · governance:high
### 2026-12-13 | progress | T5 done: migrate keeps a path in place until its outside readers are clear
TASK-734, built inline in 83f8b432. Migrate's one question now asks for a clear confirmation, named readers with critical
ones marked, and unknown ones; an unanswered or unknown path is reported unknown and held like a critical one (owner ruling
at G2), and only a confirmed transition releases it; a critical or unknown reader of TODO.md pauses a v1 conversion before
its first write. Exercised by reading on three scratch repos (installed plugin serves 2.30.2, D3): a deploy-read setup doc
stays put, a v1 repo whose CI reads TODO.md pauses, a clear repo proceeds on one question. v1-to-v2 fixtures 101 pass, 0
fail; the gate's headless-cue leg reads cues this edit left alone. Codex CLEAR in one round.
consequence · T5 · behaviour:material · governance:high
review · T5 · scoped-reviewer · behaviour:material · governance:high
### 2026-12-13 | progress | T6 done: open debt rows read minor, and close names the severity vocabulary
TASK-735, built inline in 3b47c09f. Census at execution, after T2 resolved TD-328, by a row-header grep and an awk field
split that agree: 121 open, 78 of them low; after the scripted rewrite (78 matches asserted), 121 open and none outside
trivial · minor · medium · high; the word-diff holds exactly 78 low-to-minor changes and nothing else; the 6 resolved low
rows keep their text. Close's tech-debt line names the vocabulary on its existing line (SKILL.md stays at 139; density 10
of 11). Codex CLEAR in one round, after re-running the count itself.
consequence · T6 · behaviour:low · governance:high
review · T6 · scoped-reviewer · behaviour:low · governance:high
### 2026-12-13 | progress | open questions at exit
- Parked T2 (TASK-731): GUIDE.md "Plan-mode approvals" says quick records G1 on the task file, which the untracked one-off
  has none of. Recommend: fix it under a scope-change adding GUIDE.md to T2's Layers, one clause, then one Codex re-check.
  Unblock: the owner's ruling.
- Parked T3 (TASK-732): skills/flow/SKILL.md's Feed stage sends an all-blocked backlog to /triage, overriding prime's new
  no-ready-work line. Recommend: fix it under a scope-change adding that file to T3's Layers, then one Codex re-check.
  Unblock: the owner's ruling.
- Parked T4 (TASK-733): the generator SKILL.md lifecycle row still summarises co-promotion as "every open blocker joins",
  and skills/triage/SKILL.md treats a cancelled dependency as satisfied. Recommend: fix both under a scope-change adding
  them to T4's Layers (the generator SKILL.md after T6's committed edit), then one Codex re-check. Unblock: the owner's ruling.
### 2026-12-13 | questions answered
Owner rulings, verbatim (popup): T2 "Fix under scope-change (Recommended)"; T3 "Fix under scope-change (Recommended)"; T4
"Fix both (Recommended)". Each parked task resumes under its own scope-change below, with one Codex re-check of the fix.
### 2026-12-13 | scope-change | T2/TASK-731 Layers gain GUIDE.md
What broke: Codex R2 found `GUIDE.md`'s "Plan-mode approvals" line telling quick to record G1 on the task file, which the
untracked one-off does not have. Impact: one clause in that file; no criterion changes. Owner ruling above; G2 re-confirmed.
### 2026-12-13 | scope-change | T3/TASK-732 Layers gain the flow skill
What broke: Codex R2 found `skills/flow/SKILL.md`'s Feed stage sending an all-blocked backlog to /triage, overriding prime's
new no-ready-work line. Impact: Feed follows prime's precedence; no criterion changes. Owner ruling above; G2 re-confirmed.
### 2026-12-13 | scope-change | T4/TASK-733 Layers gain the generator skill and the triage skill
What broke: Codex R1 found `skills/lean-doc-generator/SKILL.md`'s lifecycle row summarising co-promotion as "every open
blocker joins" and `skills/triage/SKILL.md` treating a cancelled dependency as satisfied. Impact: the row points to the
reference's rule, and triage re-assesses a cancelled dependency; no criterion changes. T4 edits the generator skill after
T6's committed edit. Owner ruling above; G2 re-confirmed.
### 2026-12-13 | scope-change | T3/TASK-732 Layers gain the night-run reference
What broke: the Codex re-check of the sibling fixes cleared T2 and T4 and found `skills/orchestrator/references/night-run.md`'s
entry table sending a backlog with nothing ready to /triage, so a night run on a groomed, all-blocked backlog re-grooms it.
A census of every routing line that sends unready work to /triage finds no other. Owner ruling (popup): "Fix under
scope-change (Recommended)". Impact: one table row; no criterion changes. G2 re-confirmed.
### 2026-12-13 | progress | T2, T3 and T4 done after the owner-ruled sibling fixes
Each parked task resumed under its scope-change. T2: GUIDE.md now says an untracked one-off records G1 in its commit body
(c0af8217). T3: flow's Feed (616b5a48) and the night-run entry table (7e197e1b) send an all-blocked backlog to prime's
no-ready-work line, never /triage; a census of every routing line that sends unready work to /triage finds no other. T4:
the generator's lifecycle row defers to the co-promotion rule, and triage re-assesses a cancelled dependency (a00dfeaa).
Codex re-checks: T2 and T4 CLEAR on the first; T3 CLEAR after the night-run row. Splits kept every touched file at its old
dense-line count; one store-readers text contract pinned flow's lead-in phrase, which stays verbatim (21 pass, 0 fail).
### 2026-12-13 | run-complete | sprint-bulk exhausted the Plan: 6 of 6 units, 23 of 23 DoD, system verify green
run · 23 of 23 DoD ticked
outcome · DELIVERED · derived from terminal PLAN_EXHAUSTED
terminal · PLAN_EXHAUSTED · every unit delivered after the owner's exit rulings on three parks
tasks · 6 attempted / 6 completed / 6 total
parks · 3
repair-cycles · 2
verification · QA-CHECK: 245 pass, 0 fail at 8b1fd2ac (off-host, QA_FULL); bun test 671 pass, 0 fail
warnings · system verify on 3995cb1c was red (244/1, a text contract pinning night-run's row-2 phrase), fixed in 8b1fd2ac; a54b5265 was committed past a failing precheck, repaired in d2e00727
T1 · done · none
T2 · done · none
T3 · done · none
T4 · done · none
T5 · done · none
T6 · done · none
run · cost unavailable · turns unavailable · wall unavailable · 6 of 6 units · coordinator inline + 1 Sonnet builder-check + 9 Codex reviews (about 400k Codex tokens)
### 2026-12-13 | close | SPRINT-194 closed: 6 of 6 delivered, 23 of 23 DoD, PLAN_EXHAUSTED; Retro and buckets in the sprint file
System verify at 8b1fd2ac (VPS, QA_FULL): QA-CHECK 245 pass, 0 fail; `bun test` 671 pass, 0 fail. `check-sprint-by-reference
--close`: 14 pass, 0 fail. Buckets: Shipped → CHANGELOG [Unreleased] (T1 to T6 under Changed) · Tech debt → none new ·
Follow-ups → none · Learnings → L-339 and L-251 failed sightings, L-341 (count 1). No handoff entries to reconcile; no epic.
