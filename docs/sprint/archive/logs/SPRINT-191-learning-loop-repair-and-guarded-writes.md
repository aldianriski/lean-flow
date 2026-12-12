---
sprint: 191
slug: learning-loop-repair-and-guarded-writes
owner: Maintainer
last_updated: 2026-12-12
status: closed
update_trigger: an Execution Log entry is appended
---

# SPRINT-191 — Execution Log

> Append-only companion to [`../SPRINT-191-learning-loop-repair-and-guarded-writes.md`](../SPRINT-191-learning-loop-repair-and-guarded-writes.md). Uncapped by design:
> this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> Rendered at promote, in the same commit as `plan locked`; its first entry is the `promote` entry
> carrying the signed governance checklist.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a
> `scope-change` entry — what broke · impact · re-confirm G2 — **before** § Plan is edited.
> Its heading names every `Tn` it changes, and every path the entry names sits in one of those tasks' `Layers:` or `Cites:`.

### 2026-12-12 | promote | plan locked, 5 members: TASK-720, TASK-718, TASK-719, TASK-721, TASK-722 (5 plan steps), no epic
Owner rulings, verbatim. At /triage: "Decompose all 5". After intake: "approve". Promote: "Promote all 5 as one sprint".
Governance: checklist "Sign (Recommended)".
Promote ran inline in the coordinator session, from the 2.29.1 cache, which matches the repo's 2.29.1.
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: one candidate with count >= 2 and `promoted: no` (L-255; the awk entry parse is right, and a grep-window
  cross-parse also caught L-235 by reading past its own entry, but L-235 is promoted). L-255 → retain, no new sighting (pointer
  line extended: again at SPRINT-191).
- ☑ TD aging: 117 open rows (row-header parse; severity parse agrees: 75 low · 24 minor · 11 medium · 7 trivial), none
  `severity: high`, nothing escalates. Every row but TD-328 (filed at SPRINT-189) is aged and held.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 109 PASS, 0 FAIL or WARN, token budget ~10978 of 11021. 9 TD rows were
  resolved at /triage today, so their deletion clock starts now and none is due. CHANGELOG rotation not due.
- ☑ epic rollup currency: EPIC-027 current (`check-epic-archive.ts`, 23 PASS, 0 FAIL). EPIC-025 closed and was archived at
  /triage today (D10).
- ☑ epic coverage: 1 open condition (EPIC-027), covered by `next slice:`, 0 uncovered. This sprint advances no epic.
- ☑ roadmap coverage: none (no roadmap file).
- ☑ handoff ledger: none live (the 2026-11-16 `live` stub has a `spent` entry with the same path).
Sprint number: 191, the maximum in use plus one (newest SPRINT-190, archived; filename and `sprint:` frontmatter parses agree).
Composition: 5 members, no epic, no stream. W1 T1 (TASK-720), T2 (TASK-718), T4 (TASK-721); W2 T3 (TASK-719) after T2, T5
(TASK-722) after T4. Sizes S and M, nothing to split. Intake: `/task-decomposer` with the blind decision-tier and Codex draft
check (R1 both NOT CLEAR, R2 Codex NOT CLEAR on one added class, R3 at the owner's request Codex CLEAR), owner `approve`; filed
in f2aaf041. Members moved in 97dd0160.
G2 notes: (1) T2: the count-1 rulings come as one batch popup. (2) T3: whether the §10 clause is a spec PATCH or MINOR (§15).
(3) T5: confirm a gate checker exists for each of the four classes before any build (A2). (4) TASK-723: a recurrence
denominator that does not depend on recorded sightings.
Before the freeze, promote-check read every Layers token as prose (unbackticked) and T1's WHY as depending on T3. The tokens are
now backticked and T1's WHY names the recurrence work in words. promote-check: 16 pass, 0 fail.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.
### 2026-12-12 | scope-change | T2/TASK-718 box 1 reads own home as promoted: no
What broke: box 1 assumes the 98 entries were promoted to a wrong home. The G2 probe shows all 98 were active with promoted: no before the paste (c52496fd: 0 copies before, 98 at it), so they have no promotion home. Impact: box text unchanged; for these entries "its own home" reads as "promoted: no", and the restored lines (with any later sighting carried by hand) count as the restored body under the Negative box. Owner ruling (G2 popup): "Restore as active (Recommended)" for the whole class. G2 re-confirmed.

### 2026-12-12 | scope-change | T3/TASK-719 exercise box evidence is a read-only promote scan
What broke: the box asks for a recurrence that "shows up at the next promote", and the next real promote comes after this sprint closes. Impact: box text unchanged; it is ticked by a real recurrence of a promoted rule during this sprint, recorded through /insights and listed by running promote's governance scan read-only. If none recurs, T3 parks at this box. Owner ruling (G2 popup): "Accept that reading (Recommended)". G2 re-confirmed.

### 2026-12-12 | scope-change | T5/TASK-722 Layers gain scripts/qa-check.sh and scripts/lib/check-corpus-refs.ts
What broke: class (d) reuses the gate's corpus related-ref check, which is an inline leg of the gate script, so the precheck can call it only after it moves unchanged into its own module. Impact: T5's Layers gain the gate script and the new module; proof is leg-by-leg identical gate output before and after the move. No new checker (ADR-053: repeated failure, L-261, L-332). Owner ruling (G2 popup): "Allow the move (Recommended)". G2 re-confirmed.

### 2026-12-12 | progress | G1 signed; G2 designs approved for T1 to T5, pending the G2 sign-off
Owner rulings, verbatim (G2 popup): T2 "Restore as active (Recommended)"; T3 "Accept that reading (Recommended)"; T5 "Allow the move (Recommended)"; G1 "Scope unchanged, G1 ok (Recommended)".
Designs (full records in the G2 packet; summarised here):
- T1: rerun Round 4's selector unchanged on S139–S148 (gate headings and bodies, `system verify FAIL` commit subjects; Cost line only where it agrees), written as Round 9. Any missed figure → the coordinator files one backlog task citing C3 (a coordinator write, outside T1's Layers). The Cost-line ruling is cited from TASK-720's Why and this log's promote entry.
- T2: a scratchpad script restores each of the 98 entries to its lines at c52496fd^ with status active; post-paste additions on L-170, L-098, L-093, L-135, L-129 and L-043 are carried by hand and named in the reviewed diff. Two selectors (pasted-line count 0; per-entry equality with c52496fd^) plus a whole-ledger diff census; the knowledge index is regenerated in the same commit.
- T3: insights step 3 appends a held/failed sighting to a matched promoted entry; one replaced line in the promote checklist lists recurrences since the last disposition review, asks for a ruling, and lists open re-check lines (format defined by T3; none exist today); a §10 clause; spec 0.21.0 → 0.22.0 (MINOR by §15: a rule added, no checker, no verdict moves). Host-neutral text; Codex review.
- T4: `record-line tick` takes several box/evidence pairs; tick-box writes all, then runs each checker once and prints every FAIL. Single-pair output unchanged. Timed on this Windows host with load recorded; the fixture asserts each checker's verdict line prints once.
- T5: `record-line precheck --task TASK-N` runs the gate's existing checkers over the staged tree for classes (a)–(d); (d)'s inline leg moves unchanged into its own module, proven by leg-by-leg identical gate output. Tier G, other (maintainer-only).
Ownership map (D2) unchanged, plus T5's new Layers tokens, which no other task declares.
builder-check · T1 · 1 contradictions · 3 questions · settled by coordinator: the miss task is a coordinator write; any missed figure files it; ruling cited from TASK-720 Why
builder-check · T2 · 2 contradictions · 3 questions · settled: owner ruling restore as active; the six later edits are carried as restored body (scope-change); c52496fd confirmed as the paste (0 then 98)
builder-check · T3 · 1 contradictions · 3 questions · settled: one replaced checklist line or a citation of the new clause; spec MINOR by §15; owner ruling on the exercise reading (scope-change)
builder-check · T4 · 1 contradictions · 2 questions · settled: this Windows host with load recorded; fixture asserts one verdict line per checker
builder-check · T5 · 2 contradictions · 3 questions · settled: precheck takes --task; leg-by-leg gate comparison; owner ruling allows the move (scope-change); tier G other
consequence · T1 · behaviour:low · governance:low

### 2026-12-12 | progress | T1 done: C3 missed (first-run red 7 of 10, 1.9 runs per sprint, merge-back figure inconclusive)
Round 9 is appended to the research log, and the C3 row is marked missed. Round 4's selector was rerun unchanged; the log and
commit-subject selectors agree on all 10 sprints. 6 of the 7 first-run reds were coordinator writes or Layers declarations,
written after any merge-back, so the merge-back check could not catch them; that is the cause T5 targets. Follow-up TASK-724
(blocked on TASK-722) is filed. Self-review only (consequence low/low); 4 of 4 boxes ticked, each tick's checkers green.
consequence · T2 · behaviour:low · governance:high
review · T2 · scoped-reviewer · behaviour:low · governance:high

### 2026-12-12 | progress | T2 done: the 98 falsely promoted learnings are restored as active
All 98 entries carrying the pasted pointer were active with promoted: no before c52496fd (0 copies before it, 98 at it). Each is
restored to its own lines at c52496fd^ with status active, per the owner's class ruling. Carried by hand: L-170's later Sprint-101
sighting (count 3, so it becomes a promotion candidate) and L-098/L-093's moved research path. Census: 236 to 138 promoted of 315
headers (two anchored selectors; an unanchored one reads 140 because L-114 and L-155 quote the status token in their text). A
dated note sits after F1 in the research doc. Scoped review: CLEAR. The script ran from the scratchpad and is not kept. 5 of 5
boxes ticked.
consequence · T4 · behaviour:material · governance:low
review · T4 · scoped-reviewer · behaviour:material · governance:low

### 2026-12-12 | progress | T4 done: a task's boxes tick in one call, with each checker run once
`record-line tick` takes several box/evidence pairs, validates all before any write, and runs the freeze and layers checkers once.
Timed on this host in a scratch clone: one box 9.98 s, five boxes 10.01 s, CPU load 4-6%. T4's own four boxes were ticked in one
9 s call. The typecheck caught a stale single-box variable in the FAIL message: the must-FAIL fixture had passed only because the
crash also exits 1, so both FAIL fixtures now assert the closing line. L-326's durable rule is rewritten. Scoped review CLEAR;
record-line fixtures 99 pass, 0 fail; tsc clean.
consequence · T3 · behaviour:material · governance:high
review · T3 · scoped-reviewer · behaviour:material · governance:high

### 2026-12-12 | progress | T3 done: a promoted rule's recurrence is recorded held or failed and comes back at promote
`/insights` step 3 marks a promoted match's sighting held or failed and never files a new id; promote's L-promotion line lists
every promoted entry seen since its last disposition review and every open re-check line; STANDARD §10 states the rule, spec
0.22.0 (MINOR by §15). The checklist line was split rather than squeezed (prose density 10 of 11; SKILL.md 139 lines). Exercise:
L-108's recurrence from T2's census selector was recorded through the new step (0b7841c5), and the read-only promote scan lists
it with candidates L-170, L-255 and L-332. Codex review CLEAR, no findings. 7 of 7 boxes ticked in one call.
Coordinator slip, recorded: while checking prose density, a stray stash command in a shell loop stashed T3's uncommitted edits.
It was popped back at once; all seven changed files were verified by content, and the stash list is empty.
### 2026-12-12 | scope-change | T5/TASK-722 Layers gain evals/run-gen-index-locale-fixtures.ts
What broke: the gate re-run after the move turned one harness red. That fixture lifts the gate's corpus leg as text into a temp repo
and runs it there; the leg now calls the moved module, which the temp repo does not have, so the leg reports no verdict. Impact:
the fixture must supply the module the leg calls, which is a file outside T5's declared Layers. Box text unchanged; the gate's
verdict must still match the baseline once fixed. G2 re-confirmed: same design, one more Layers token.

consequence · T5 · behaviour:material · governance:high
review · T5 · scoped-reviewer · behaviour:material · governance:high

### 2026-12-12 | progress | T5 done: a coordinator write gets the gate's finding before it is committed
`record-line precheck TASK-N --subject "<s>" [--trailer TASK-N]` runs the gate's own checks on the staged write: record lines
(layers-completeness, review-depth), attribution and staged Layers (check-layers-observed's exports, in its path-1 order, trailer
and sibling skip included), and corpus refs through the new check-corpus-refs.ts, the dangling-ref part of the gate's leg 4 moved
out unchanged (identical output to the old leg on a seeded corpus). Replayed on today's T4 slip it prints the gate's own finding.
The gate re-run first caught a regression in this move: the locale harness runs the extracted leg in a temp repo without the
module. It was fixed under the Layers scope-change above, and the re-run then matched the baseline leg by leg (only T5's
then-owed review line differed). Scoped review: NOT CLEAR on two Mediums (trailer path not mirrored; no fail-closed fixture).
Both were fixed in one retry and re-reviewed CLEAR. Accepted Lows: the sibling skip has no fixture (it only skips more); CRLF
corpus docs and Unicode spaces parse in the module where the old leg skipped them; the fallback order differs only outside git.
Fixtures: record-line 106/0, locale 13/0; tsc clean. 3 of 3 boxes ticked in one call.

### 2026-12-12 | system-verify | the integrated tree passes both declared stages off-host, at b188cdaf
`gate-remote.ts` on the VPS: `bun test: 652 pass, 0 fail (rc 0)` · `qa-check: QA-CHECK: 244 pass, 0 fail (rc 0)`, 122 s.
Close preconditions: check-sprint-by-reference --close 12 pass, 0 fail; layers observed PASS; every member in done/.
run · 23 of 23 DoD ticked · terminal state PLAN_EXHAUSTED · 5 of 5 members done · non-green: none.

### 2026-12-12 | close | SPRINT-191 closed: 5 of 5 delivered, 23 of 23 DoD, PLAN_EXHAUSTED; Retro and buckets in the sprint file
Every member is in done/ (close check 12 pass, 0 fail). System verify off-host at b188cdaf: 652/0 and 244/0. No handoff entry was
taken, so none needs reconciling. Buckets: CHANGELOG Unreleased (T3 Added; T2, T4 and T5 under maintainer tooling); TD-330 and
TD-331; follow-ups TASK-723 and TASK-724, already filed; learnings L-337 and L-338 new, L-251 seen (failed), with L-108 and L-332
recorded during the sprint. Retro → the sprint file.
